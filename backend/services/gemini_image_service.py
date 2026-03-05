from emergentintegrations.llm.chat import LlmChat, UserMessage
import os
from dotenv import load_dotenv
import logging
import base64
import uuid

load_dotenv()
logger = logging.getLogger(__name__)

class GeminiImageService:
    def __init__(self):
        self.api_key = os.getenv("EMERGENT_LLM_KEY")
    
    async def generate_image(self, prompt: str) -> dict:
        """Generate image using Gemini Nano Banana"""
        try:
            session_id = f"img-gen-{uuid.uuid4()}"
            chat = LlmChat(
                api_key=self.api_key,
                session_id=session_id,
                system_message="You are a helpful AI assistant that generates images."
            )
            
            chat.with_model("gemini", "gemini-3-pro-image-preview").with_params(
                modalities=["image", "text"]
            )
            
            msg = UserMessage(text=prompt)
            text, images = await chat.send_message_multimodal_response(msg)
            
            if images and len(images) > 0:
                return {
                    "success": True,
                    "image_data": images[0]['data'],
                    "mime_type": images[0]['mime_type'],
                    "text_response": text
                }
            else:
                return {
                    "success": False,
                    "error": "No image generated"
                }
                
        except Exception as e:
            logger.error(f"Error generating image: {e}")
            return {
                "success": False,
                "error": str(e)
            }