"""智慧飲食筆記：把顧客勾選的配料兩兩配對成 4–5 種組合，並排除過敏原與忌口。

配料的風味分類、過敏原與相容分數是網站示範用的資料，實際產品請以研發與營養標示為準。
"""

from itertools import combinations
from typing import Literal

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, Field

router = APIRouter(tags=["pairing"])

BaseKey = Literal["protein", "fiber", "classic"]

BASES: dict[str, dict] = {
    "protein": {
        "name": "高蛋白控醣脆",
        "allergens": ["大豆"],
        "nutrition": {"protein": 12, "fiber": 4, "net_carbs": 11.5},
    },
    "fiber": {
        "name": "高纖順暢脆",
        "allergens": [],
        "nutrition": {"protein": 5, "fiber": 8.5, "net_carbs": 15},
    },
    "classic": {
        "name": "經典慢釋脆",
        "allergens": ["堅果"],
        "nutrition": {"protein": 5.5, "fiber": 4.5, "net_carbs": 19},
    },
}

# 名稱: (系列, 風味分類, 過敏原／忌口)
TOPPINGS: dict[str, tuple[str, str, list[str]]] = {
    "鹿野紅烏龍": ("台灣茶韻系", "tea", []),
    "木柵鐵觀音": ("台灣茶韻系", "tea", []),
    "客家擂茶": ("台灣茶韻系", "tea", ["花生", "芝麻"]),
    "烤玄米粒": ("台灣茶韻系", "grain", []),
    "焙炒黑芝麻": ("台灣茶韻系", "seed", ["芝麻"]),
    "綜合五穀脆": ("台灣茶韻系", "grain", []),
    "大湖凍乾草莓丁": ("在地果香系", "fruit", []),
    "無糖愛文芒果乾丁": ("在地果香系", "fruit", []),
    "肉桂蜜蘋果脆片": ("在地果香系", "fruit", ["肉桂"]),
    "野生藍莓": ("在地果香系", "fruit", []),
    "70% 黑可可碎粒": ("濃郁提神系", "bitter", []),
    "杏仁脆片": ("濃郁提神系", "nut", ["堅果"]),
    "深焙阿拉比卡咖啡脆豆": ("濃郁提神系", "bitter", []),
    "海鹽黑胡椒腰果碎": ("鹹甜涮嘴系", "savory", ["堅果"]),
    "椒鹽酥脆毛豆仁": ("鹹甜涮嘴系", "savory", ["大豆"]),
}

EXCLUSIONS = ["堅果", "花生", "芝麻", "大豆", "肉桂"]

# 品牌風味庫裡的經典組合
GOLDEN_PAIRS = {
    frozenset(p)
    for p in [
        ("鹿野紅烏龍", "烤玄米粒"),
        ("木柵鐵觀音", "焙炒黑芝麻"),
        ("客家擂茶", "綜合五穀脆"),
        ("肉桂蜜蘋果脆片", "野生藍莓"),
        ("70% 黑可可碎粒", "杏仁脆片"),
    ]
}

# 風味相容矩陣：分數越高越合；負分代表會打架，不配在同一包
_COMPAT: dict[frozenset[str], tuple[int, str]] = {
    frozenset({"tea"}): (-1, ""),
    frozenset({"tea", "grain"}): (2, "茶香配穀物脆，烘焙回甘"),
    frozenset({"tea", "seed"}): (2, "茶韻與焙炒香氣互相襯托"),
    frozenset({"tea", "nut"}): (1, "茶香加堅果，溫潤順口"),
    frozenset({"tea", "fruit"}): (0, "茶香帶一點果酸，清爽不膩"),
    frozenset({"tea", "bitter"}): (-1, ""),
    frozenset({"tea", "savory"}): (-1, ""),
    frozenset({"grain"}): (0, "雙重穀物脆，口感最紮實"),
    frozenset({"grain", "seed"}): (1, "穀香加芝麻，越嚼越香"),
    frozenset({"grain", "fruit"}): (1, "穀物脆配果乾，經典早餐組"),
    frozenset({"grain", "bitter"}): (1, "穀物脆中和微苦，大人味剛剛好"),
    frozenset({"grain", "nut"}): (1, "穀物加堅果，飽足感加倍"),
    frozenset({"grain", "savory"}): (1, "穀物脆配鹹香，涮嘴不膩"),
    frozenset({"seed", "fruit"}): (0, "芝麻香配果香，甜鹹交織"),
    frozenset({"seed", "bitter"}): (1, "焙炒香氣配微苦，層次豐富"),
    frozenset({"seed", "nut"}): (1, "籽實加堅果，香氣濃郁"),
    frozenset({"seed", "savory"}): (1, "芝麻配鹹香，越吃越涮嘴"),
    frozenset({"fruit"}): (1, "雙果香，酸甜解膩"),
    frozenset({"fruit", "bitter"}): (1, "果酸配可可微苦，像一片莓果巧克力"),
    frozenset({"fruit", "nut"}): (1, "果乾配堅果，酸甜又有嚼勁"),
    frozenset({"fruit", "savory"}): (-1, ""),
    frozenset({"bitter"}): (0, "雙倍提神，下午三點救星"),
    frozenset({"bitter", "nut"}): (2, "微苦配堅果香，滿足甜食渴望"),
    frozenset({"bitter", "savory"}): (0, "鹹甜苦三重奏，重口味首選"),
    frozenset({"nut"}): (0, "雙堅果，香脆有飽足感"),
    frozenset({"nut", "savory"}): (1, "堅果配鹹香，追劇零嘴"),
    frozenset({"savory"}): (1, "雙鹹香，取代洋芋片"),
}

PACKS_PER_BOX = 20


class PairingRequest(BaseModel):
    base: BaseKey
    toppings: list[str] = Field(min_length=4, max_length=6)
    exclude: list[str] = []


class Combo(BaseModel):
    toppings: tuple[str, str]
    packs: int
    reason: str
    golden: bool


class PairingResponse(BaseModel):
    base: str
    nutrition: dict[str, float]
    combos: list[Combo]
    removed: list[str]
    warnings: list[str]


@router.get("/catalog")
def catalog() -> dict:
    return {
        "bases": [{"key": k, "name": v["name"]} for k, v in BASES.items()],
        "toppings": [
            {"name": name, "series": series, "allergens": allergens}
            for name, (series, _, allergens) in TOPPINGS.items()
        ],
        "exclusions": EXCLUSIONS,
    }


def _score(a: str, b: str) -> tuple[int, str, bool]:
    if frozenset({a, b}) in GOLDEN_PAIRS:
        return 5, "品牌風味庫的經典黃金組合", True
    score, reason = _COMPAT[frozenset({TOPPINGS[a][1], TOPPINGS[b][1]})]
    return score, reason, False


def _pick_pairs(names: list[str], target: int) -> list[tuple[str, str, int, str, bool]]:
    candidates = []
    for a, b in combinations(names, 2):
        score, reason, golden = _score(a, b)
        if score >= 0:
            candidates.append((a, b, score, reason, golden))
    candidates.sort(key=lambda c: -c[2])

    chosen: list[tuple[str, str, int, str, bool]] = []
    used: set[str] = set()
    # 先讓每種配料都出場，再用分數最高的補滿
    for min_new in (2, 1, 0):
        for c in candidates:
            if len(chosen) >= target:
                break
            if c in chosen:
                continue
            if len({c[0], c[1]} - used) >= min_new:
                chosen.append(c)
                used.update((c[0], c[1]))
    return chosen


@router.post("/pairing", response_model=PairingResponse)
def pairing(req: PairingRequest) -> PairingResponse:
    unknown = [t for t in req.toppings if t not in TOPPINGS]
    if unknown:
        raise HTTPException(status_code=422, detail=f"未知的配料：{'、'.join(unknown)}")

    excluded = set(req.exclude)
    base = BASES[req.base]
    warnings = []
    base_hits = excluded.intersection(base["allergens"])
    if base_hits:
        warnings.append(f"{base['name']}含有{'、'.join(sorted(base_hits))}，建議改選其他基底。")

    selected = list(dict.fromkeys(req.toppings))
    removed = [t for t in selected if excluded.intersection(TOPPINGS[t][2])]
    usable = [t for t in selected if t not in removed]
    if len(usable) < 2:
        raise HTTPException(status_code=422, detail="排除忌口後剩下的配料不到 2 種，請再多勾幾種。")

    target = 5 if len(usable) >= 5 else 4
    picked = _pick_pairs(usable, target)
    if not picked:
        raise HTTPException(status_code=422, detail="這幾種配料彼此風味衝突，請換幾種試試。")
    if len(picked) < 4:
        warnings.append(f"這幾種配料只配得出 {len(picked)} 種組合，多勾幾種會更豐富。")

    per, extra = divmod(PACKS_PER_BOX, len(picked))
    combos = [
        Combo(toppings=(a, b), packs=per + (1 if i < extra else 0), reason=reason, golden=golden)
        for i, (a, b, _, reason, golden) in enumerate(picked)
    ]
    return PairingResponse(
        base=base["name"],
        nutrition=base["nutrition"],
        combos=combos,
        removed=removed,
        warnings=warnings,
    )
