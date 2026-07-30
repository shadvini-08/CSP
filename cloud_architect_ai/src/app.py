import json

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
        return {
            "statusCode": 200,
            "headers": {
                "Content-Type": "application/json",
                "Access-Control-Allow-Origin": "*",
                "Access-Control-Allow-Headers": "Content-Type,X-Amz-Date,Authorization,X-Api-Key,X-Amz-Security-Token",
                "Access-Control-Allow-Methods": "POST,OPTIONS",
            },
            "body": json.dumps({"status": "ok"}),
        }

    # Route POST /analyze
    if path == "/analyze" or path.endswith("/analyze"):
        return {
            "statusCode": 200,
            "headers": {
                "Content-Type": "application/json",
                "Access-Control-Allow-Origin": "*",
                "Access-Control-Allow-Headers": "Content-Type,X-Amz-Date,Authorization,X-Api-Key,X-Amz-Security-Token",
                "Access-Control-Allow-Methods": "POST,OPTIONS",
            },
            "body": json.dumps({
                "message": "CloudCompass backend initialized successfully."
            }),
        }

    # Fallback for unhandled paths
    return {
        "statusCode": 404,
        "headers": {
            "Content-Type": "application/json",
            "Access-Control-Allow-Origin": "*",
        },
        "body": json.dumps({"error": f"Resource not found: {http_method} {path}"}),
    }
