from typing import Dict, Any
from ..repositories.knowledge_repository import KnowledgeRepository
from ..models.domain_models import AnalysisRequest, AnalysisResponse
from ..engines.requirement_validator import RequirementValidator
from ..engines.conflict_detector import ConflictDetector
from ..engines.architecture_engine import ArchitectureEngine
from ..engines.cloud_mapper import CloudMapper
from ..engines.roadmap_engine import RoadmapEngine
from ..engines.terraform_generator import TerraformGenerator
from ..engines.mentor_engine import MentorEngine
from ..utilities.logger import get_logger

logger = get_logger("AnalyzeService")

class AnalyzeService:
    """Service layer orchestrator executing the full CloudCompass AI architectural analysis pipeline."""

    def __init__(self, knowledge_repository: KnowledgeRepository = None):
        self.repository = knowledge_repository or KnowledgeRepository()
        
        # Initialize engines
        self.validator = RequirementValidator(self.repository)
        self.conflict_detector = ConflictDetector(self.repository)
        self.architecture_engine = ArchitectureEngine(self.repository)
        self.cloud_mapper = CloudMapper(self.repository)
        self.roadmap_engine = RoadmapEngine(self.repository)
        self.terraform_generator = TerraformGenerator(self.repository)
        self.mentor_engine = MentorEngine(self.repository)

    def analyze(self, request: AnalysisRequest) -> Dict[str, Any]:
        """Orchestrates validation, conflict detection, pattern selection, cloud mapping, roadmap, IaC, and mentor advice."""
        logger.info(f"Starting analysis for workload_type={request.workload_type}")
        
        # Step 1: Validate Requirements
        validation_result = self.validator.validate(request.requirements)
        
        # Step 2: Detect Conflicts
        conflict_result = self.conflict_detector.detect_conflicts(request.requirements)
        
        # Step 3: Recommend Architecture Pattern
        recommendation = self.architecture_engine.recommend_architecture(
            request.workload_type,
            request.requirements
        )
        
        # Step 4: Map Cloud Services
        cloud_mapping = self.cloud_mapper.map_services(
            recommendation.provider,
            recommendation.services
        )
        
        # Step 5: Generate Roadmap
        roadmap = self.roadmap_engine.generate_roadmap(
            recommendation.pattern_id,
            request.requirements
        )
        
        # Step 6: Generate Terraform IaC Code
        iac_code = self.terraform_generator.generate_iac(
            recommendation.provider,
            recommendation.pattern_id,
            cloud_mapping
        )
        recommendation.iac_template = iac_code
        
        # Step 7: Mentor Insights
        mentor_guidance = self.mentor_engine.synthesize_guidance(
            recommendation.pattern_id,
            request.requirements
        )

        response = {
            "message": "Analysis completed successfully.",
            "validation": {
                "is_valid": validation_result.is_valid,
                "errors": validation_result.errors,
                "warnings": validation_result.warnings
            },
            "conflicts": {
                "has_conflicts": conflict_result.has_conflicts,
                "conflicts": conflict_result.conflicts
            },
            "recommendation": {
                "pattern_id": recommendation.pattern_id,
                "provider": recommendation.provider,
                "services": recommendation.services,
                "iac_template": recommendation.iac_template,
                "reasoning": recommendation.reasoning
            },
            "cloud_mapping": cloud_mapping,
            "roadmap": roadmap,
            "mentor_guidance": mentor_guidance
        }
        
        logger.info("Analysis successfully completed.")
        return response
