from fastapi import APIRouter, HTTPException, Depends
from motor.motor_asyncio import AsyncIOMotorDatabase
from ..models.video_models import (
    VideoProject,
    GenerateVideoRequest,
    AnalyzePromptRequest,
    GenerateVoiceoverRequest,
    SearchFootageRequest,
    Scene
)
from ..services.openai_tts_service import TTSService
from ..services.gemini_image_service import GeminiImageService
from ..services.pexels_service import PexelsService
import logging
import os
import base64
from pathlib import Path
import re

logger = logging.getLogger(__name__)
router = APIRouter(prefix="/video", tags=["video"])

# Service instances
tts_service = TTSService()
gemini_service = GeminiImageService()
pexels_service = PexelsService()

def get_db():
    from motor.motor_asyncio import AsyncIOMotorClient
    client = AsyncIOMotorClient(os.environ['MONGO_URL'])
    return client[os.environ['DB_NAME']]

@router.post("/analyze-prompt")
async def analyze_prompt(request: AnalyzePromptRequest):
    """Analyze prompt and break it down into scenes"""
    try:
        # Simple scene extraction based on sentences or line breaks
        prompt = request.prompt.strip()
        
        # Split by periods, exclamation marks, or line breaks
        sentences = re.split(r'[.!\n]+', prompt)
        sentences = [s.strip() for s in sentences if s.strip()]
        
        scenes = []
        for idx, sentence in enumerate(sentences[:10], 1):  # Max 10 scenes
            if len(sentence) < 10:  # Skip very short sentences
                continue
            
            # Extract keywords for search query
            words = sentence.lower().split()
            search_words = [w for w in words if len(w) > 3][:3]  # Top 3 words
            search_query = " ".join(search_words) if search_words else sentence[:30]
            
            scene = Scene(
                scene_number=idx,
                description=sentence,
                script_text=sentence,
                search_query=search_query,
                duration=max(5.0, len(sentence) / 15)  # Rough duration estimate
            )
            scenes.append(scene)
        
        if not scenes:
            # Create a single scene from the entire prompt
            scene = Scene(
                scene_number=1,
                description=prompt[:200],
                script_text=prompt,
                search_query=prompt[:50],
                duration=10.0
            )
            scenes.append(scene)
        
        return {
            "success": True,
            "scenes": [s.model_dump() for s in scenes],
            "total_scenes": len(scenes)
        }
    except Exception as e:
        logger.error(f"Error analyzing prompt: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/voiceover")
async def generate_voiceover(request: GenerateVoiceoverRequest):
    """Generate voiceover for text"""
    try:
        audio_base64 = await tts_service.generate_speech_base64(
            text=request.text,
            voice=request.voice,
            speed=request.speed
        )
        
        return {
            "success": True,
            "audio_data": audio_base64,
            "format": "mp3"
        }
    except Exception as e:
        logger.error(f"Error generating voiceover: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/voices")
async def get_voices():
    """Get available voice options"""
    return {
        "voices": tts_service.get_available_voices()
    }

@router.post("/footage/search")
async def search_footage(request: SearchFootageRequest):
    """Search for footage on Pexels"""
    try:
        if request.type == "videos":
            result = await pexels_service.search_videos(
                query=request.query,
                per_page=request.per_page,
                orientation=request.orientation
            )
        else:
            result = await pexels_service.search_photos(
                query=request.query,
                per_page=request.per_page,
                orientation=request.orientation
            )
        
        return result
    except Exception as e:
        logger.error(f"Error searching footage: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/generate-image")
async def generate_image(prompt: dict):
    """Generate AI image using Gemini"""
    try:
        result = await gemini_service.generate_image(prompt.get("prompt", ""))
        return result
    except Exception as e:
        logger.error(f"Error generating image: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/projects")
async def create_project(request: GenerateVideoRequest, db: AsyncIOMotorDatabase = Depends(get_db)):
    """Create a new video project"""
    try:
        project = VideoProject(
            title=request.title,
            prompt=request.prompt,
            settings=request.settings
        )
        
        doc = project.model_dump()
        doc['created_at'] = doc['created_at'].isoformat()
        doc['updated_at'] = doc['updated_at'].isoformat()
        
        await db.video_projects.insert_one(doc)
        
        return {
            "success": True,
            "project": project.model_dump()
        }
    except Exception as e:
        logger.error(f"Error creating project: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/projects")
async def get_projects(db: AsyncIOMotorDatabase = Depends(get_db)):
    """Get all video projects"""
    try:
        projects = await db.video_projects.find({}, {"_id": 0}).sort("created_at", -1).to_list(100)
        return {
            "success": True,
            "projects": projects
        }
    except Exception as e:
        logger.error(f"Error fetching projects: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/projects/{project_id}")
async def get_project(project_id: str, db: AsyncIOMotorDatabase = Depends(get_db)):
    """Get specific project"""
    try:
        project = await db.video_projects.find_one({"id": project_id}, {"_id": 0})
        if not project:
            raise HTTPException(status_code=404, detail="Project not found")
        
        return {
            "success": True,
            "project": project
        }
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error fetching project: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@router.put("/projects/{project_id}")
async def update_project(project_id: str, project_data: dict, db: AsyncIOMotorDatabase = Depends(get_db)):
    """Update project"""
    try:
        from datetime import datetime, timezone
        project_data['updated_at'] = datetime.now(timezone.utc).isoformat()
        
        result = await db.video_projects.update_one(
            {"id": project_id},
            {"$set": project_data}
        )
        
        if result.matched_count == 0:
            raise HTTPException(status_code=404, detail="Project not found")
        
        return {
            "success": True,
            "message": "Project updated"
        }
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error updating project: {e}")
        raise HTTPException(status_code=500, detail=str(e))