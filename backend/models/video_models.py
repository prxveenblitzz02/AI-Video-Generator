from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional, Dict, Any
from datetime import datetime, timezone
import uuid

class Scene(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    scene_number: int
    description: str
    duration: float = 5.0
    script_text: str
    footage_url: Optional[str] = None
    footage_type: str = "pexels"  # pexels, gemini, uploaded
    voiceover_url: Optional[str] = None
    voiceover_generated: bool = False
    search_query: Optional[str] = None

class VideoSettings(BaseModel):
    voice: str = "nova"
    voice_speed: float = 1.0
    subtitle_style: str = "default"
    subtitle_font_size: int = 24
    subtitle_color: str = "#FFFFFF"
    music_genre: str = "cinematic"
    music_volume: float = 0.3
    transition_type: str = "fade"
    aspect_ratio: str = "16:9"  # 16:9, 9:16, 1:1
    video_style: str = "documentary"

class VideoProject(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    user_id: str = "default_user"
    title: str
    prompt: str
    scenes: List[Scene] = []
    settings: VideoSettings = Field(default_factory=VideoSettings)
    status: str = "draft"  # draft, processing, completed, failed
    video_url: Optional[str] = None
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    updated_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class GenerateVideoRequest(BaseModel):
    prompt: str
    title: Optional[str] = "Untitled Video"
    settings: Optional[VideoSettings] = Field(default_factory=VideoSettings)

class AnalyzePromptRequest(BaseModel):
    prompt: str

class GenerateVoiceoverRequest(BaseModel):
    text: str
    voice: str = "nova"
    speed: float = 1.0

class SearchFootageRequest(BaseModel):
    query: str
    type: str = "videos"  # videos or photos
    per_page: int = 5
    orientation: str = "landscape"