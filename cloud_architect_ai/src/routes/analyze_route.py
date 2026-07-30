import json
from typing import Dict, Any
from ..models.domain_models import AnalysisRequest
from ..services.analyze_service import AnalyzeService
from ..utilities.response_builder import build_response
from ..utilities.logger import get_logger

logger = get_logger("AnalyzeRoute")

def handle_analyze_request(event: Dict[str, Any]) -> Dict[str, Any]:
    """Route handler for POST /analyze request."""
    try:
        body = event.get("body", {})
        if isinstance(body, str):
            body = json.loads(body) if body else {}

        workload_type = body.get("workload_type", "web")
        requirements = body.get("requirements", {})
        preferences = body.get("preferences", {})

        request = AnalysisRequest(
            workload_type=workload_type,
            requirements=requirements,
            preferences=preferences
        )

        service = AnalyzeService()
        result = service.analyze(request)

        return build_response(200, result)
    except json.JSONDecodeError as e:
        logger.error(f"Invalid JSON payload: {e}")
        return build_response(400, {"error": f"Invalid JSON payload: {str(e)}"})
    except Exception as e:
        logger.error(f"Error handling analyze request: {e}")
        return build_response(500, {"error": f"Internal server error: {str(e)}"})
