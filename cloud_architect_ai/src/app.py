import json
from .routes.analyze_route import handle_analyze_request
from .utilities.response_builder import build_response

def lambda_handler(event, context):
    """Main Lambda handler entry point for CloudCompass AI API Gateway requests.
    
    Parameters
    ----------
    event: dict, required
        API Gateway Lambda Proxy Input Format
    context: object, required
        Lambda Context runtime methods and attributes
    """
    http_method = event.get("httpMethod", "POST")
    path = event.get("path", "/analyze")

    # Handle CORS preflight OPTIONS request
    if http_method == "OPTIONS":
        return build_response(200, {"status": "ok"})

    # Route POST /analyze
    if path == "/analyze" or path.endswith("/analyze"):
        return handle_analyze_request(event)

    # Fallback for unhandled paths
    return build_response(404, {"error": f"Resource not found: {http_method} {path}"})
