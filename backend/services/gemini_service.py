import os
from pathlib import Path
from dotenv import load_dotenv
from google import genai
from google.genai import types

# Load environment variables from backend/.env
# Resolves path relative to this file: backend/services/gemini_service.py -> backend/.env
current_file_dir = Path(__file__).resolve().parent
backend_dir = current_file_dir.parent
dotenv_path = backend_dir / ".env"

if dotenv_path.exists():
    load_dotenv(dotenv_path=dotenv_path)
else:
    load_dotenv()  # Fallback to current working directory loading

class GeminiService:
    """
    Service client for communicating with Google Gemini API using the official google-genai SDK.
    Preserves original class structure and signature for drop-in compatibility.
    """
    def __init__(self):
        self.api_key = os.environ.get("GEMINI_API_KEY")
        self.model = "gemini-2.5-flash"
        self.client = None
        
        if self.api_key:
            # Initialize official Google Gen AI SDK client
            self.client = genai.Client(api_key=self.api_key)
        else:
            print("WARNING: GEMINI_API_KEY not configured. Running in offline/mock fallback mode.")

    def generate_content(self, system_prompt: str, user_prompt: str, response_json: bool = False) -> str:
        """
        Send a generation request to the Gemini API using the google-genai SDK.
        If GEMINI_API_KEY is not configured or client creation fails, returns None to trigger offline mocks.
        """
        # Re-verify client initialization (in case key was set dynamically post-init)
        if not self.client and not self.api_key:
            self.api_key = os.environ.get("GEMINI_API_KEY")
            if self.api_key:
                self.client = genai.Client(api_key=self.api_key)

        if not self.client:
            return None

        try:
            # Configure request parameters using types config
            config = types.GenerateContentConfig(
                system_instruction=system_prompt,
                response_mime_type="application/json" if response_json else None
            )

            # Generate content using official model interface
            response = self.client.models.generate_content(
                model=self.model,
                contents=user_prompt,
                config=config
            )
            
            return response.text
        except Exception as e:
            print(f"Gemini SDK API request failed: {e}. Falling back to mock responses.")
            return None

# Singleton client instance
gemini_client = GeminiService()
