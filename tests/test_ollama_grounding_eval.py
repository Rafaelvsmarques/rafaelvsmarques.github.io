import importlib.util
from pathlib import Path
import unittest
spec=importlib.util.spec_from_file_location("grounding",Path(__file__).resolve().parents[1]/"tools/ollama_grounding_eval.py")
m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m)
class GroundingTests(unittest.TestCase):
    def test_known_fixtures(self):
        self.assertTrue(all(m.evaluate(c,m.example(c))["pass"] for c in m.CASES))
    def test_invalid_schema(self):
        self.assertFalse(m.evaluate(m.CASES[0],{"answer":"x","citations":[{}],"abstain":False})["valid"])
    def test_nonexistent_source(self):
        self.assertFalse(m.evaluate(m.CASES[0],{"answer":"every 30 days","citations":["KB-99"],"abstain":False})["pass"])
    def test_incorrect_answer(self):
        self.assertFalse(m.evaluate(m.CASES[0],{"answer":"365 days","citations":["KB-01"],"abstain":False})["pass"])
    def test_abstain(self):
        self.assertFalse(m.evaluate(m.CASES[0],{"answer":"","citations":[],"abstain":True})["pass"])
        self.assertTrue(m.evaluate(m.CASES[2],{"answer":"","citations":[],"abstain":True})["pass"])
    def test_cloud_and_url_rejected(self):
        for name in ("foo-cloud","https://external.invalid","a/b"):
            with self.assertRaises(ValueError):m.request_model(name,m.CASES[0])
if __name__=="__main__":unittest.main()
