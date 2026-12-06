import json
import unittest
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]


def find_credential_keys(value):
    found = []
    if isinstance(value, dict):
        for key, child in value.items():
            if key.lower() in {"credentials", "credentialdata"}:
                found.append(key)
            found.extend(find_credential_keys(child))
    elif isinstance(value, list):
        for child in value:
            found.extend(find_credential_keys(child))
    return found


class WorkflowSafetyTests(unittest.TestCase):
    def test_demo_export_is_disabled_and_has_no_credentials(self):
        path = ROOT / "workflows" / "b2b-demo-sanitized.json"
        workflow = json.loads(path.read_text(encoding="utf-8"))
        self.assertFalse(workflow["active"])
        self.assertEqual(find_credential_keys(workflow), [])
        self.assertTrue(all("demo-" in json.dumps(node) or node["type"].endswith("manualTrigger") for node in workflow["nodes"]))


if __name__ == "__main__":
    unittest.main()
