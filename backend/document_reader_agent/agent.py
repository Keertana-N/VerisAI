import pandas as pd
from pathlib import Path
from google.adk.agents.llm_agent import Agent
import pdfplumber
import docx
import os

api_key = os.getenv("GOOGLE_API_KEY")

DATA_PATH = Path(__file__).resolve().parents[1] / "data"

# ------------------ AGENT ------------------

document_reader_agent = Agent(
    name="document_reader_agent",
    model="gemini-2.5-flash",
    description="Reads financial documents and extracts structured data.",
    instruction="""
You are Agent 1: Document Reader Agent for a tax compliance system.

Extract the following fields if present:
- date
- amount
- payment_mode
- vendor_name
- description
- document_type

Rules:
- Do NOT perform tax calculations
- Do NOT make compliance decisions
- If a field is missing, return null
- Output STRICT JSON only
"""
)

# ------------------ READERS ------------------

def run_agent(text: str):
    return document_reader_agent.run(text)


def read_excel(file_path: Path):
    df = pd.read_excel(file_path)
    df = df.where(pd.notnull(df), None)

    for _, row in df.iterrows():
        text = row.to_string()
        print(run_agent(text))


def read_csv(file_path: Path):
    df = pd.read_csv(file_path)
    df = df.where(pd.notnull(df), None)

    for _, row in df.iterrows():
        text = row.to_string()
        print(run_agent(text))


def read_pdf(file_path: Path):
    text = ""
    with pdfplumber.open(file_path) as pdf:
        for page in pdf.pages:
            text += page.extract_text() or ""

    print(run_agent(text))


def read_docx(file_path: Path):
    document = docx.Document(file_path)
    text = "\n".join(p.text for p in document.paragraphs)
    print(run_agent(text))


# ------------------ ROUTER ------------------

ALLOWED_SUFFIXES = {".xlsx", ".csv", ".pdf", ".docx"}


def read_documents():
    if not DATA_PATH.exists():
        raise FileNotFoundError(f"Data folder not found: {DATA_PATH}")

    for file in DATA_PATH.iterdir():
        if file.suffix not in ALLOWED_SUFFIXES:
            raise ValueError(f"Unsupported file type: {file.name}")

        if file.suffix == ".xlsx":
            read_excel(file)
        elif file.suffix == ".csv":
            read_csv(file)
        elif file.suffix == ".pdf":
            read_pdf(file)
        elif file.suffix == ".docx":
            read_docx(file)


if __name__ == "__main__":
    read_documents()
