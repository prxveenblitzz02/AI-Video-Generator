import httpx
import os
from dotenv import load_dotenv
import logging
from typing import Optional, Dict, Any

load_dotenv()
logger = logging.getLogger(__name__)

class PexelsService:
    def __init__(self):
        self.api_key = os.getenv("PEXELS_API_KEY", "")
        self.base_url = "https://api.pexels.com/v1"
        self.headers = {"Authorization": self.api_key} if self.api_key else {}
    
    async def search_videos(
        self,
        query: str,
        per_page: int = 5,
        orientation: str = "landscape"
    ) -> Dict[str, Any]:
        """Search for videos on Pexels"""
        if not self.api_key:
            return {"error": "Pexels API key not configured"}
        
        try:
            async with httpx.AsyncClient() as client:
                params = {
                    "query": query,
                    "per_page": per_page,
                    "orientation": orientation
                }
                
                response = await client.get(
                    f"{self.base_url}/videos/search",
                    headers=self.headers,
                    params=params,
                    timeout=30.0
                )
                response.raise_for_status()
                return response.json()
        except Exception as e:
            logger.error(f"Error searching videos: {e}")
            return {"error": str(e)}
    
    async def search_photos(
        self,
        query: str,
        per_page: int = 5,
        orientation: str = "landscape"
    ) -> Dict[str, Any]:
        """Search for photos on Pexels"""
        if not self.api_key:
            return {"error": "Pexels API key not configured"}
        
        try:
            async with httpx.AsyncClient() as client:
                params = {
                    "query": query,
                    "per_page": per_page,
                    "orientation": orientation
                }
                
                response = await client.get(
                    f"{self.base_url}/search",
                    headers=self.headers,
                    params=params,
                    timeout=30.0
                )
                response.raise_for_status()
                return response.json()
        except Exception as e:
            logger.error(f"Error searching photos: {e}")
            return {"error": str(e)}