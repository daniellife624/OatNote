"""智慧飲食筆記 API：目錄、配對、回饋。配對與回饋的規則都在 app/engine.py。

配料、過敏原與相容規則依《產品企劃書》整理，屬網站示意資料，實際產品請以研發與營養標示為準。
"""

from fastapi import APIRouter, HTTPException

from app.data import BASES, BLACKLIST, BLACKLIST_GROUPS, EXCLUSIONS, SERIES, SURPRISE_POOL, TOPPINGS, WHITELIST
from app.engine import EngineError, FeedbackRequest, FeedbackResult, Note, Plan, apply_feedback, make_plan

router = APIRouter(tags=["pairing"])


@router.get("/catalog")
def catalog() -> dict:
    order = list(TOPPINGS)

    def ordered(p: frozenset[str]) -> list[str]:
        return sorted(p, key=order.index)

    return {
        "bases": [{"key": k, **v} for k, v in BASES.items()],
        "series": [{"key": k, "name": v} for k, v in SERIES.items()],
        "toppings": [{"key": k, **v} for k, v in TOPPINGS.items()],
        "exclusions": [{"key": k, "label": v["label"], "hint": v["hint"]} for k, v in EXCLUSIONS.items()],
        "whitelist": [{"pair": ordered(p), "reason": r} for p, r in WHITELIST.items()],
        "blacklist": [{"pair": ordered(p), "group": g} for p, g in BLACKLIST.items()],
        "blacklist_groups": [
            {"key": g["key"], "title": g["title"], "reason": g["reason"]} for g in BLACKLIST_GROUPS
        ],
        "surprise_pool": [{"pair": list(s["pair"]), "title": s["title"]} for s in SURPRISE_POOL],
    }


@router.post("/pairing", response_model=Plan)
def pairing(note: Note) -> Plan:
    try:
        return make_plan(note)
    except EngineError as e:
        raise HTTPException(status_code=422, detail=str(e)) from e


@router.post("/feedback", response_model=FeedbackResult)
def feedback(req: FeedbackRequest) -> FeedbackResult:
    try:
        return apply_feedback(req)
    except EngineError as e:
        raise HTTPException(status_code=422, detail=str(e)) from e
