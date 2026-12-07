from csv import Error
from pathlib import Path
from qdrant_client import QdrantClient
from dotenv import load_dotenv
import os 
import logging

load_dotenv(dotenv_path=Path(__file__).resolve().parents[3] / ".env", override=True)

QDRANT_URL = os.getenv("QDRANT_CLUSTER_ENDPOINT")
QDRANT_API_KEY = os.getenv("QDRANT_API_KEY")
if not QDRANT_URL or not QDRANT_API_KEY:
    raise Error("Qdrant credentials not found")

print("Qdrant API Keys Loaded....")


try:
    client = QdrantClient(
    url=QDRANT_URL,
    api_key=QDRANT_API_KEY,
    cloud_inference=True,
    )
    print("Qdrant client initialized..")
except Exception as e:
    logging.critical(f"Qdrant client initialization error: {e}")

