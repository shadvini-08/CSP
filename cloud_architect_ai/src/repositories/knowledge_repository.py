import json
import os
from typing import Dict, Any, List

class KnowledgeRepository:
    """Repository for loading and retrieving deterministic JSON knowledge rulesets."""

    def __init__(self, knowledge_dir: str = None):
        if knowledge_dir is None:
            base_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
            knowledge_dir = os.path.join(base_dir, "knowledge")
        self.knowledge_dir = knowledge_dir

    def load_json(self, filename: str) -> Dict[str, Any]:
        filepath = os.path.join(self.knowledge_dir, filename)
        if not os.path.exists(filepath):
            return {}
        with open(filepath, "r", encoding="utf-8") as f:
            return json.load(f)

    def get_patterns(self) -> List[Dict[str, Any]]:
        return self.load_json("patterns.json").get("patterns", [])

    def get_validation_rules(self) -> List[Dict[str, Any]]:
        return self.load_json("validation_rules.json").get("rules", [])

    def get_cloud_mappings(self) -> Dict[str, Any]:
        return self.load_json("cloud_mappings.json").get("mappings", {})

    def get_tradeoffs(self) -> List[Dict[str, Any]]:
        return self.load_json("tradeoffs.json").get("tradeoffs", [])

    def get_evolution_rules(self) -> List[Dict[str, Any]]:
        return self.load_json("evolution_rules.json").get("stages", [])

    def get_scoring_profiles(self) -> Dict[str, Any]:
        return self.load_json("scoring_profiles.json").get("profiles", {})
