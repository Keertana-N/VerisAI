import time
from google.api_core import exceptions
import os
import google.generativeai as genai

# Configure Gemini (reads from env / PyCharm Run Config)
genai.configure(api_key=os.getenv("GOOGLE_API_KEY"))

model = genai.GenerativeModel("gemini-2.5-flash")


def legal_knowledge_agent(transaction_text: str) -> str:
    """
    Takes structured transaction info and returns a legal compliance decision.
    """

    system_instruction = """
You are the Legal Knowledge Agent for a tax compliance system.

Apply ONLY these rules:

1. FOOD & BEVERAGES: ITC is blocked (Section 17(5), CGST Act)
2. CASH PAYMENTS > 10,000: Not deductible (Section 40A(3), IT Act)
3. PERSONAL EXPENSES: Not allowed (Section 37(1), IT Act)
4. MISSING INVOICE: Disallowed (Section 16(2), CGST Act)

STRICT RESPONSE FORMAT:
- Overall Claimable: YES / NO / PARTIALLY
- Status: Allowed / Disallowed / Blocked ITC
- Reasoning: Short and clear
- Law Applied: Exact section reference
"""

    # ✅ CRITICAL FIX: agent embedded into prompt
    prompt = f"""
{system_instruction}

TRANSACTION DETAILS:
{transaction_text}
"""

    for attempt in range(3):
        try:
            response = model.generate_content(prompt)
            return response.text

        except exceptions.ResourceExhausted:
            time.sleep(35)

        except Exception as e:
            return f"Error: {e}"

    return "Error: Rate limit exceeded"
