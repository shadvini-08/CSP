from typing import Dict, Any, List

class CloudMapper:
    """Engine responsible for mapping generic architecture components to target cloud provider services."""

    def __init__(self, repository=None):
        self.repository = repository

    def map_services(self, provider: str, generic_services: List[str]) -> Dict[str, Any]:
        """Maps generic architecture services to cloud-specific services."""
        cloud_mappings = self.repository.get_cloud_mappings() if self.repository else {}
        provider_mappings = cloud_mappings.get(provider.lower(), {})

        mapped_services = {}
        for service in generic_services:
            mapped_services[service] = provider_mappings.get(service, service)

        return {
            "provider": provider,
            "mapped_services": mapped_services
        }
