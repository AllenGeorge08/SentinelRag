import os 
from pathlib import Path
from dotenv import load_dotenv
import uvicorn

load_dotenv(dotenv_path=Path(__file__).resolve().parents[2] / ".env", override=True)
from .server import app
 
def main():
    uvicorn.run(app,port=8000,host="0.0.0.0")


main()
