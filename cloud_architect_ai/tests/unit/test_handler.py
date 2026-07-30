import json
import pytest
from src import app

@pytest.fixture()
def apigw_event():
    """Generates API GW Event for /analyze"""
    return {
        "body": json.dumps({"workload_type": "web", "requirements": {"provider": "aws"}}),
        "resource": "/analyze",
        "requestContext": {
            "resourceId": "123456",
            "apiId": "1234567890",
            "resourcePath": "/analyze",
            "httpMethod": "POST",
            "requestId": "c6af9ac6-7b61-11e6-9a41-93e8deadbeef",
            "accountId": "123456789012",
            "stage": "prod",
        },
        "headers": {
            "Content-Type": "application/json",
        },
        "httpMethod": "POST",
        "path": "/analyze",
    }

def test_lambda_handler(apigw_event):
    ret = app.lambda_handler(apigw_event, "")
    data = json.loads(ret["body"])

    assert ret["statusCode"] == 200
    assert "message" in data
    assert data["message"] == "Analysis completed successfully."
    assert "validation" in data
    assert "recommendation" in data
    assert "cloud_mapping" in data
    assert "roadmap" in data
    assert "mentor_guidance" in data
