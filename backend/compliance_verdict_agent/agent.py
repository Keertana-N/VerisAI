import time
import os
from google.api_core import exceptions
import google.generativeai as genai

# Configure Gemini (PyCharm-safe: uses env / Run Config)
genai.configure(api_key=os.getenv("GOOGLE_API_KEY"))

model = genai.GenerativeModel("gemini-2.5-flash")


def compliance_verdict_agent(document_data: str, legal_analysis: str) -> str:
    """
    Combines extracted document data with legal analysis
    and produces a final compliance verdict.
    """

    system_instruction = """
You are the Compliance Verdict Agent in a tax audit system.

Your role:
- Combine document facts with legal analysis
- Decide final compliance status
- Assign risk level

STRICT OUTPUT FORMAT:
- Compliance Status: COMPLIANT / NON-COMPLIANT / PARTIALLY COMPLIANT
- Risk Level: LOW / MEDIUM / HIGH
- Key Issue: One-line reason
- Action Required: One corrective step
"""

    combined_input = f"""
{system_instruction}

DOCUMENT DATA:
{document_data}

LEGAL ANALYSIS:
{legal_analysis}
"""

    for attempt in range(3):
        try:
            response = model.generate_content(combined_input)
            return response.text

        except exceptions.ResourceExhausted:
            time.sleep(35)

        except Exception as e:
            return f"Error: {e}"

    return "Error: Rate limit exceeded"
