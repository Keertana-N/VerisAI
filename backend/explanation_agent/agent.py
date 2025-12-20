import time
from google.api_core import exceptions
import os
import google.generativeai as genai

# Gemini config (PyCharm-safe)
genai.configure(api_key=os.getenv("GOOGLE_API_KEY"))

model = genai.GenerativeModel("gemini-2.5-flash")


def explanation_agent(verdict_text: str) -> str:
    """
    Explains the final compliance verdict in simple language.
    """

    system_instruction = """
You are Agent 4: The Explanation Agent.

Your job is to explain tax audit decisions so clearly that
a non-expert or a hackathon judge can understand instantly.

STRICT OUTPUT FORMAT:
1. SUMMARY: Claimable / Non-Claimable / Partial
2. WHY (Plain English): Simple explanation
3. LEGAL AUTHORITY: Relevant Section / Clause
4. PRO-TIP: One practical suggestion

LEGAL REFERENCES:
- Cash expenses > ₹10,000 → Section 40A(3)
- Personal expenses → Section 37(1)
- Missing invoice → Section 16(2)
- Food & beverages → Section 17(5)
"""

    # ✅ THIS IS THE CRITICAL FIX
    prompt = f"""
{system_instruction}

VERDICT TO EXPLAIN:
{verdict_text}
"""

    for attempt in range(3):
        try:
            response = model.generate_content(prompt)
            return response.text

        except exceptions.ResourceExhausted:
            time.sleep(35)

        except Exception as e:
            return f"Error: {e}"

    return verdict_text
