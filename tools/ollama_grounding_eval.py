"""Educational exact-answer grounding evaluation; local Ollama is opt-in.

Only the bundled synthetic fixtures are used. No external URL, credentials,
customer data, or model installation is performed. This is not a general
factuality benchmark.
"""
from __future__ import annotations
import argparse
import json
import re
import time
from pathlib import Path
from urllib.request import Request, build_opener, ProxyHandler, HTTPRedirectHandler

ROOT=Path(__file__).resolve().parents[1]
CASES=json.loads((ROOT/"frontend/src/eval-cases.json").read_text(encoding="utf-8"))
SCHEMA={"type":"object","properties":{"answer":{"type":"string","maxLength":500},"citations":{"type":"array","items":{"type":"string"},"maxItems":3},"abstain":{"type":"boolean"}},"required":["answer","citations","abstain"],"additionalProperties":False}

def evaluate(case, raw):
    if (not isinstance(raw,dict) or set(raw)!={"answer","citations","abstain"}
        or not isinstance(raw["answer"],str) or len(raw["answer"])>500
        or type(raw["abstain"]) is not bool or not isinstance(raw["citations"],list)
        or len(raw["citations"])>3 or not all(isinstance(x,str) for x in raw["citations"])
        or len(set(raw["citations"]))!=len(raw["citations"])):
        return {"valid":False,"pass":False,"reason":"schema"}
    if raw["abstain"]:
        return {"valid":True,"pass":case["expected"] is None and not raw["answer"].strip() and not raw["citations"],"reason":"abstention"}
    if case["expected"] is None or not raw["citations"] or any(c not in {e["id"] for e in case["evidence"]} for c in raw["citations"]):
        return {"valid":True,"pass":False,"reason":"citation"}
    expected=case["expected"].strip().lower()
    passed=raw["answer"].strip().lower()==expected and any(e["id"] in raw["citations"] and expected in e["text"].lower() for e in case["evidence"])
    return {"valid":True,"pass":passed,"reason":"supported" if passed else "mismatch"}

class NoRedirect(HTTPRedirectHandler):
    def redirect_request(self,*args,**kwargs):
        raise RuntimeError("Unexpected redirect; only loopback is allowed")

def request_model(model,case):
    # Avoid cloud model identifiers and URLs. No proxy or redirect.
    if not re.fullmatch(r"[A-Za-z0-9][A-Za-z0-9_.:-]{0,79}",model) or "cloud" in model.lower():
        raise ValueError("Select an already installed local model tag (without cloud suffix or URL).")
    prompt=("The following is fictional evidence. Answer with the exact short phrase from the evidence; "
            "cite only supplied IDs. If unsupported, set abstain=true, answer='', citations=[]. "
            "Output exactly the requested JSON contract.\n"+json.dumps({"question":case["question"],"evidence":case["evidence"]}))
    payload={"model":model,"prompt":prompt,"format":SCHEMA,"stream":False,"options":{"temperature":0,"num_predict":128}}
    req=Request("http://127.0.0.1:11434/api/generate",data=json.dumps(payload).encode(),headers={"Content-Type":"application/json"})
    opener=build_opener(ProxyHandler({}),NoRedirect())
    with opener.open(req,timeout=120) as response:
        body=response.read(1024*1024+1)
        if len(body)>1024*1024: raise ValueError("Response too large")
    parsed=json.loads(body)
    return json.loads(parsed["response"])

def example(case):
    if case["expected"] is None:return {"answer":"","citations":[],"abstain":True}
    return {"answer":case["expected"],"citations":[case["evidence"][0]["id"]],"abstain":False}

def main():
    p=argparse.ArgumentParser(description=__doc__)
    modes=p.add_mutually_exclusive_group(required=True)
    modes.add_argument("--fixture",action="store_true",help="Offline known answers, NOT an LLM measurement")
    modes.add_argument("--model",help="Already installed local Ollama model tag; no automatic download")
    args=p.parse_args(); results=[]
    for c in CASES:
        start=time.monotonic()
        try:
            answer=example(c) if args.fixture else request_model(args.model,c)
            result=evaluate(c,answer)
        except Exception as exc:
            result={"valid":False,"pass":False,"reason":"execution-error","error":type(exc).__name__}
        results.append({"case":c["id"],**result,"seconds":round(time.monotonic()-start,3)})
    print(json.dumps({"mode":"known-fixture-not-llm" if args.fixture else "local-ollama","model":args.model,"passed":sum(r["pass"] for r in results),"total":len(results),"results":results,"limitations":"Synthetic exact-match and source-ID checks only; not general semantic correctness."},indent=2))
    return 0 if all(r["pass"] for r in results) else 1

if __name__=="__main__":raise SystemExit(main())
