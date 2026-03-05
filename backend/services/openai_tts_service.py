from emergentintegrations.llm.openai import OpenAITextToSpeech
import os
from dotenv import load_dotenv
import logging
import base64

load_dotenv()
logger = logging.getLogger(__name__)

class TTSService:
    def __init__(self):
        self.tts = OpenAITextToSpeech(api_key=os.getenv("EMERGENT_LLM_KEY"))
    
    async def generate_speech(
        self,
        text: str,
        voice: str = "nova",
        speed: float = 1.0,
        model: str = "tts-1"
    ) -> bytes:
        """Generate speech from text"""
        try:
            audio_bytes = await self.tts.generate_speech(
                text=text,
                model=model,
                voice=voice,
                speed=speed,
                response_format="mp3"
            )
            return audio_bytes
        except Exception as e:
            logger.error(f"Error generating speech: {e}")
            raise
    
    async def generate_speech_base64(
        self,
        text: str,
        voice: str = "nova",
        speed: float = 1.0
    ) -> str:
        """Generate speech and return as base64"""
        try:
            audio_bytes = await self.generate_speech(text, voice, speed)
            return base64.b64encode(audio_bytes).decode('utf-8')
        except Exception as e:
            logger.error(f"Error generating speech base64: {e}")
            raise

    def get_available_voices(self) -> list:
        """Return list of available voices"""
        return [
            {"id": "alloy", "name": "Alloy", "description": "Neutral, balanced"},
            {"id": "ash", "name": "Ash", "description": "Clear, articulate"},
            {"id": "coral", "name": "Coral", "description": "Warm, friendly"},
            {"id": "echo", "name": "Echo", "description": "Smooth, calm"},
            {"id": "fable", "name": "Fable", "description": "Expressive, storytelling"},
            {"id": "nova", "name": "Nova", "description": "Energetic, upbeat"},
            {"id": "onyx", "name": "Onyx", "description": "Deep, authoritative"},
            {"id": "sage", "name": "Sage", "description": "Wise, measured"},
            {"id": "shimmer", "name": "Shimmer", "description": "Bright, cheerful"}
        ]