from typing import Dict, Any

class TerraformGenerator:
    """Engine responsible for generating HCL / Terraform infrastructure code templates."""

    def __init__(self, repository=None):
        self.repository = repository

    def generate_iac(self, provider: str, pattern_id: str, mapped_services: Dict[str, Any]) -> str:
        """Produces Terraform code template for recommended services."""
        if provider.lower() == "aws":
            return """# Terraform Infrastructure Blueprint
provider "aws" {
  region = "us-east-1"
}

module "serverless_backend" {
  source = "./modules/serverless"
  
  environment = "production"
}
"""
        return f"# Terraform starter template for provider: {provider}"
