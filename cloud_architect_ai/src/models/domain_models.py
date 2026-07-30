from dataclasses import dataclass, field
from typing import Dict, List, Any, Optional

@dataclass
class AnalysisRequest:
    workload_type: str = "web"
    requirements: Dict[str, Any] = field(default_factory=dict)
    preferences: Dict[str, Any] = field(default_factory=dict)

@dataclass
class ValidationResult:
    is_valid: bool = True
    errors: List[str] = field(default_factory=list)
    warnings: List[str] = field(default_factory=list)

@dataclass
class ConflictResult:
    has_conflicts: bool = False
    conflicts: List[Dict[str, Any]] = field(default_factory=list)

@dataclass
class ArchitectureRecommendation:
    pattern_id: str = "serverless_web_app"
    provider: str = "aws"
    services: List[str] = field(default_factory=list)
    iac_template: Optional[str] = None
    reasoning: str = ""

@dataclass
class AnalysisResponse:
    message: str
    validation: Optional[ValidationResult] = None
    conflicts: Optional[ConflictResult] = None
    recommendation: Optional[ArchitectureRecommendation] = None
