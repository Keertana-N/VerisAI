import pandas as pd
from pathlib import Path
import pdfplumber
from docx import Document
from dotenv import load_dotenv

# Load environment variables (.env)
load_dotenv()

# --------------------------
# Import agents (NO changes)
# --------------------------
from document_reader_agent.agent import document_reader_agent
from legal_knowledge_agent.agent import legal_knowledge_agent
from compliance_verdict_agent.agent import compliance_verdict_agent
from explanation_agent.agent import explanation_agent

# --------------------------
# Data directory
# --------------------------
DATA_DIR = Path(__file__).parent / "data"


def read_document(file_path: Path):
    """
    Reads Excel, CSV, PDF, or DOCX documents and returns
    a list of payloads to be processed.
    """
    suffix = file_path.suffix.lower()

    # -------- Excel --------
    if suffix == ".xlsx":
        df = pd.read_excel(file_path)
        return df.to_dict(orient="records")

    # -------- CSV --------
    elif suffix == ".csv":
        df = pd.read_csv(file_path)
        return df.to_dict(orient="records")

    # -------- PDF --------
    elif suffix == ".pdf":
        text = ""
        with pdfplumber.open(file_path) as pdf:
            for page in pdf.pages:
                extracted = page.extract_text()
                if extracted:
                    text += extracted + "\n"
        return [text]

    # -------- DOCX --------
    elif suffix in [".doc", ".docx"]:
        doc = Document(file_path)
        text = "\n".join(p.text for p in doc.paragraphs)
        return [text]

    else:
        raise ValueError("❌ Unsupported file format")


def run_pipeline():
    print("🚀 VerisAI Compliance Pipeline Started")

    # Enforce single-file rule
    files = list(DATA_DIR.iterdir())

    if len(files) != 1:
        raise ValueError("❌ Please place EXACTLY ONE file in the data folder")

    data_path = files[0]
    print(f"📂 Processing file: {data_path.name}")

    documents = read_document(data_path)

    for idx, document in enumerate(documents):
        print("\n" + "=" * 60)
        print(f"📄 Processing Document #{idx + 1}")

        # ---- Agent 1: Document Reader (deterministic ingestion) ----
        document_output = document

        # ---- Agent 2: Legal Knowledge ----
        print("⚖️ Running Legal Knowledge Agent...")
        legal_output = legal_knowledge_agent(document_output)
        print("✅ Legal Knowledge Agent completed")

        # ---- Agent 3: Compliance Verdict ----
        print("🧠 Running Compliance Verdict Agent...")
        verdict_output = compliance_verdict_agent(
            document_data=document_output,
            legal_analysis=legal_output
        )
        print("✅ Compliance Verdict Agent completed")

        # ---- Agent 4: Explanation ----
        print("📝 Running Explanation Agent...")
        explanation_output = explanation_agent(verdict_output)
        print("✅ Explanation Agent completed")

        # ---- Final Output ----
        print("\n🧾 FINAL EXPLANATION")
        print("-" * 60)
        print(explanation_output)
        print("-" * 60)

    print("\n✅ Pipeline Completed")


if __name__ == "__main__":
    run_pipeline()
