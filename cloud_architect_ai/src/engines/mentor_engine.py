from typing import Dict, Any, List

class MentorEngine:
    """Engine responsible for synthesizing trade-offs, explanations, and architectural mentorship guidance."""

    def __init__(self, repository=None):
        self.repository = repository

    def synthesize_guidance(self, pattern_id: str, requirements: Dict[str, Any]) -> Dict[str, Any]:
        """Provides trade-off advice and architectural guidance."""
        tradeoffs = self.repository.get_tradeoffs() if self.repository else []
        
        return {
            "summary": f"Selected pattern '{pattern_id}' provides optimal balance of operational simplicity and scalability.",
            "tradeoffs": tradeoffs or [
                {"factor": "Cost vs Complexity", "note": "Serverless reduces fixed idle costs but may increase latency for cold starts."}
            ],
            "advice": "Ensure proper distributed tracing and structured logging are enabled from day 1."
        }
