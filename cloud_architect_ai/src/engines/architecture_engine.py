from typing import Dict, Any, Optional
from ..models.domain_models import ArchitectureRecommendation

class ArchitectureEngine:
    """Engine responsible for evaluating architectural patterns based on user requirements."""

    def __init__(self, repository=None):
        self.repository = repository

    def recommend_architecture(self, workload_type: str, requirements: Dict[str, Any]) -> ArchitectureRecommendation:
        """Evaluates requirements and selects recommended architectural pattern."""
        patterns = self.repository.get_patterns() if self.repository else []
        
        # Default pattern selection logic
        selected_pattern = "serverless_web_app"
        provider = requirements.get("provider", "aws")
        
        for pattern in patterns:
            if pattern.get("workload_type") == workload_type:
                selected_pattern = pattern.get("id", selected_pattern)
                break

        return ArchitectureRecommendation(
            pattern_id=selected_pattern,
            provider=provider,
            services=["API Gateway", "Lambda", "DynamoDB"],
            iac_template="terraform",
            reasoning=f"Selected pattern '{selected_pattern}' based on workload type '{workload_type}'."
        )
