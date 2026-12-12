"""OatNote Engine：依 6 題《OatNote 飲食筆記》配出 20 包，並依開箱回饋算出下個月的盒子。

四道規則（見《產品企劃書》）：
1. 硬性過敏原排除：忌口對應的配料直接移除；排除堅果時避開經典慢釋脆。
2. 16 組避雷黑名單／29 組安全白名單：只從白名單挑組合。
3. 雙軌裝盒：勾 2 種 → 1 組 × 20 包；勾 4–6 種 → 5 組 × 4 包（可留 1 格驚喜）；
   雙基底 → 10 包高纖 + 10 包高蛋白。組合不夠時自動補位。
4. 回饋閉環：最愛口味下期倍增、太甜就換低甜組合、容易餓就加高飽足組合。
"""

from itertools import combinations
from typing import Literal

from pydantic import BaseModel, Field

from app.data import (
    BASES,
    BLACKLIST,
    BLACKLIST_GROUPS,
    EXCLUSIONS,
    SIGNATURE,
    SURPRISE_POOL,
    TOPPINGS,
    WHITELIST,
    BaseKey,
    ExclusionKey,
    pair,
)

PACKS_PER_BOX = 20

Need = Literal["protein", "fiber", "classic", "dual"]
Ritual = Literal["dry", "soak", "both"]
Kind = Literal["picked", "filled", "surprise"]


class EngineError(ValueError):
    """顧客的選擇配不出一盒時丟出，訊息會直接顯示給顧客看。"""


# ── 資料模型 ──────────────────────────────────────────────────


class Note(BaseModel):
    need: Need
    ritual: Ritual = "both"
    toppings: list[str] = Field(min_length=1, max_length=6)
    sweetness: Literal[0, 1, 2] = 1
    exclude: list[ExclusionKey] = []
    surprise: bool = False


class Combo(BaseModel):
    base: BaseKey
    toppings: tuple[str, str]
    packs: int
    reason: str
    kind: Kind = "picked"
    surprise_title: str | None = None


class Plan(BaseModel):
    need: Need
    bases: list[BaseKey]
    base_switched: bool
    box_type: Literal["single", "rotation", "dual"]
    combos: list[Combo]
    removed: list[str]
    notes: list[str]
    warnings: list[str]
    memo: str


# ── 小工具 ────────────────────────────────────────────────────


def name(t: str) -> str:
    return TOPPINGS[t]["name"]


def combo_label(toppings: tuple[str, str] | list[str]) -> str:
    return f"{name(toppings[0])} × {name(toppings[1])}"


def is_blocked(topping: str, exclude: list[str]) -> bool:
    return any(tag in exclude for tag in TOPPINGS[topping]["tags"])


def _ordered(a: str, b: str) -> tuple[str, str]:
    """組合內的配料順序固定照配料表，畫面與測試才穩定。"""
    order = list(TOPPINGS)
    return (a, b) if order.index(a) < order.index(b) else (b, a)


def _score(a: str, b: str, ritual: Ritual, sweetness: int) -> float:
    score = 1.0
    if pair(a, b) in SIGNATURE:
        score += 1
    styles = [TOPPINGS[a]["style"], TOPPINGS[b]["style"]]
    if ritual in ("dry", "soak"):
        score += 0.5 * styles.count(ritual)
    sweet = TOPPINGS[a]["sweet"] + TOPPINGS[b]["sweet"]
    if sweetness == 0:
        score -= 0.4 * sweet
    elif sweetness == 2:
        score += 0.4 * sweet
    return score


def _select(
    toppings: list[str],
    k: int,
    ritual: Ritual,
    sweetness: int,
    taken: set = frozenset(),
    must_include: str | None = None,
) -> list[tuple[str, str]]:
    """從白名單挑 k 組：先讓每種配料都出場，再依分數補滿。"""
    candidates = [
        _ordered(a, b)
        for a, b in combinations(toppings, 2)
        if pair(a, b) in WHITELIST and pair(a, b) not in taken
    ]
    if must_include:
        candidates = [c for c in candidates if must_include in c]
    chosen: list[tuple[str, str]] = []
    used: set[str] = set()
    while candidates and len(chosen) < k:
        best = max(
            candidates,
            key=lambda c: _score(*c, ritual, sweetness) + 1.5 * len(set(c) - used),
        )
        chosen.append(best)
        used.update(best)
        candidates.remove(best)
    return chosen


def _suggest_partners(t: str, exclude: list[str]) -> list[str]:
    return [
        o for o in TOPPINGS if o != t and pair(t, o) in WHITELIST and not is_blocked(o, exclude)
    ]


def _split_packs(n: int) -> list[int]:
    per, extra = divmod(PACKS_PER_BOX, n)
    return [per + (1 if i < extra else 0) for i in range(n)]


RITUAL_NOTES = {
    "dry": "乾吃派：提高大顆粒脆塊、毛豆、杏仁與凍乾水果的比例，喀滋不沾手。",
    "soak": "沖泡派：提高茶韻、黑可可、黑芝麻這些耐泡、香氣容易融進奶類的組合。",
    "both": "乾吃、沖泡都愛：兩種吃法的組合均衡分配，看心情切換。",
}
SWEET_NOTES = {
    0: "幾乎無甜・原味控：果乾減量，甜味只留穀物烘焙的香氣。",
    1: "微甜剛好・三分糖：手搖飲微糖標準，果香與穀物甜味平衡。",
    2: "幸福微醺・五分甜：多一點龍眼蜜、微焦黑糖與草莓／肉桂蘋果的香甜。",
}
NEED_MEMO = {
    "protein": "正在減脂控醣、想把蛋白質補好補滿",
    "fiber": "工作日外食蔬菜吃不夠",
    "classic": "早上只有 3 分鐘可以出門",
    "dual": "早上想補纖維、下午想補蛋白",
}

# 驚喜格與自動補位的優先順序
FILLERS = ["almond", "strawberry", "blueberry", "cranberry"]


# ── 規則 1–3：配出一盒 ─────────────────────────────────────────


def make_plan(note: Note) -> Plan:
    exclude = list(dict.fromkeys(note.exclude))
    unknown = [t for t in note.toppings if t not in TOPPINGS]
    if unknown:
        raise EngineError(f"未知的配料：{'、'.join(unknown)}")

    picks = list(dict.fromkeys(note.toppings))
    removed = [t for t in picks if is_blocked(t, exclude)]
    usable = [t for t in picks if t not in removed]
    n = len(usable)
    if n not in (2, 4, 5, 6):
        prefix = f"排除忌口後剩下 {n} 種配料。" if removed else ""
        raise EngineError(f"{prefix}請勾 2 種（專一命定盒）或 4–6 種（多樣輪替盒）。")

    notes: list[str] = []
    warnings: list[str] = []

    # 規則 1：基底也要避開忌口
    base_switched = False
    if note.need == "dual":
        bases: list[BaseKey] = ["fiber", "protein"]
    else:
        base: BaseKey = note.need
        if any(a in exclude for a in BASES[base]["allergens"]):
            base, base_switched = "fiber", True
            notes.append("經典慢釋脆內含扁桃仁片，已幫你換成無堅果的「高纖順暢脆」。")
        bases = [base]

    notes.append(RITUAL_NOTES[note.ritual])
    notes.append(SWEET_NOTES[note.sweetness])

    combos: list[Combo] = []

    if n == 2:
        a, b = _ordered(*usable)
        if pair(a, b) in BLACKLIST:
            group = next(g for g in BLACKLIST_GROUPS if g["key"] == BLACKLIST[pair(a, b)])
            alt = "、".join(name(o) for o in _suggest_partners(a, exclude)[:3])
            raise EngineError(
                f"「{name(a)} × {name(b)}」屬於{group['title']}：{group['reason']}"
                f"可以改搭 {alt} 試試。"
            )
        reason = WHITELIST[pair(a, b)]
        for base, packs in zip(bases, _split_packs(len(bases))):
            combos.append(Combo(base=base, toppings=(a, b), packs=packs, reason=reason))
        box_type = "dual" if note.need == "dual" else "single"
        if note.surprise:
            notes.append("專一命定盒整盒同一口味，不另外塞驚喜包。")
    else:
        slots = 4 if note.need == "dual" else 5
        own_slots = slots - (1 if note.surprise else 0)
        chosen = _select(usable, own_slots, note.ritual, note.sweetness)
        kinds: list[Kind] = ["picked"] * len(chosen)

        # 組合不夠：以杏仁脆片（無堅果忌口時）或同色系果乾補齊
        if len(chosen) < own_slots:
            pool = list(usable)
            fillers_used = []
            for filler in FILLERS:
                if len(chosen) >= own_slots:
                    break
                if filler in pool or is_blocked(filler, exclude):
                    continue
                pool.append(filler)
                extra = _select(
                    pool,
                    own_slots - len(chosen),
                    note.ritual,
                    note.sweetness,
                    taken={pair(*c) for c in chosen},
                    must_include=filler,
                )
                if extra:
                    fillers_used.append(filler)
                    chosen += extra
                    kinds += ["filled"] * len(extra)
            if fillers_used:
                notes.append(
                    f"你勾的配料避開衝突後組合不夠，已用「{'、'.join(name(f) for f in fillers_used)}」補齊。"
                )

        surprise_pick = None
        if note.surprise:
            surprise_pick = _pick_surprise(usable, chosen, exclude, note.sweetness)
            if surprise_pick is None:
                warnings.append("驚喜池這次都撞到你的忌口，改成多配一組你勾的口味。")
                extra = _select(
                    usable, 1, note.ritual, note.sweetness, taken={pair(*c) for c in chosen}
                )
                chosen += extra
                kinds += ["picked"] * len(extra)

        if len(chosen) + (1 if surprise_pick else 0) < slots:
            warnings.append("能配的組合比較少，每組會多分幾包。")

        total = len(chosen) + (1 if surprise_pick else 0)
        packs = _split_packs(total)
        for i, (c, kind) in enumerate(zip(chosen, kinds)):
            combos.append(
                Combo(
                    base=bases[0] if len(bases) == 1 else bases[0 if i < total / 2 else 1],
                    toppings=c,
                    packs=packs[i],
                    reason=WHITELIST[pair(*c)],
                    kind=kind,
                )
            )
        if surprise_pick:
            sp = surprise_pick
            combos.append(
                Combo(
                    base=bases[-1],
                    toppings=_ordered(*sp["pair"]),
                    packs=packs[-1],
                    reason=sp["story"],
                    kind="surprise",
                    surprise_title=sp["title"],
                )
            )
        box_type = "dual" if note.need == "dual" else "rotation"

    return Plan(
        need=note.need,
        bases=bases,
        base_switched=base_switched,
        box_type=box_type,
        combos=combos,
        removed=removed,
        notes=notes,
        warnings=warnings,
        memo=_memo(note.need, exclude, combos),
    )


def _pick_surprise(
    usable: list[str], chosen: list[tuple[str, str]], exclude: list[str], sweetness: int
) -> dict | None:
    """從驚喜池挑 1 款顧客沒勾齊、又和他口味光譜互補的組合。"""
    taken = {pair(*c) for c in chosen}
    series = {TOPPINGS[t]["series"] for t in usable}
    best, best_score = None, -1.0
    for item in SURPRISE_POOL:
        a, b = item["pair"]
        if is_blocked(a, exclude) or is_blocked(b, exclude):
            continue
        if pair(a, b) in taken or (a in usable and b in usable):
            continue
        score = 0.0
        score += sum(1 for t in (a, b) if t in usable)  # 有一半是他愛的
        score += 0.5 * sum(1 for t in (a, b) if TOPPINGS[t]["series"] in series)
        if (a, b) == ("edamame", "almond") and "crunch" not in series:
            score += 1.5  # 只勾甜的人，帶他打開鹹甜燕麥
        sweet = TOPPINGS[a]["sweet"] + TOPPINGS[b]["sweet"]
        score += {0: -0.3, 1: 0.0, 2: 0.3}[sweetness] * sweet
        if score > best_score:
            best, best_score = item, score
    return best


def _memo(need: Need, exclude: list[str], combos: list[Combo]) -> str:
    """結果頁《OatNote 飲食備忘錄》的那段話。"""
    knows = NEED_MEMO[need]
    if exclude:
        knows += "、" + "、".join(EXCLUSIONS[e]["memo"] for e in exclude)
    visible = [c for c in combos if c.kind != "surprise"]
    hidden = [c for c in combos if c.kind == "surprise"]

    if len(visible) == 1:
        body = f"整盒 {visible[0].packs} 包都是你的命定組合『{combo_label(visible[0].toppings)}』"
    elif len({c.toppings for c in visible}) == 1:
        parts = "、".join(f"{BASES[c.base]['short']} {c.packs} 包" for c in visible)
        body = f"『{combo_label(visible[0].toppings)}』分成{parts}"
    else:
        names = "、".join(f"『{combo_label(c.toppings)}』" for c in visible)
        same = len({c.packs for c in visible}) == 1
        body = f"{names}各 {visible[0].packs} 包" if same else names
    text = f"好，都幫你記下來了！知道你{knows}——這個月我們依你的筆記配了{body}"
    if hidden:
        text += f"，另外還藏了 {hidden[0].packs} 包『脆脆念私心隱藏版（已避開你的忌口清單，開箱揭曉！）』"
    return text + "。吃完記得跟我們碎碎念，我們再幫你持續微調！"


# ── 規則 4：回饋閉環 ───────────────────────────────────────────


class FeedbackRequest(BaseModel):
    combos: list[Combo] = Field(min_length=1, max_length=6)
    exclude: list[ExclusionKey] = []
    sweet: int = Field(0, ge=-2, le=2)  # 負＝太淡、正＝太甜
    crunch: int = Field(0, ge=-2, le=2)  # 負＝想更酥鬆、正＝想更脆
    full: int = Field(0, ge=-2, le=2)  # 負＝容易餓、正＝太撐
    favorite: int | None = None  # 本月最愛的組合（combos 的索引）


class NextCombo(BaseModel):
    base: BaseKey
    toppings: tuple[str, str]
    packs: int
    status: Literal["favorite", "kept", "new", "boosted"]
    reason: str


class FeedbackResult(BaseModel):
    combos: list[NextCombo]
    dropped: list[str]
    next_notes: list[str]
    season_notes: list[str]


LOW_SWEET = [("cocoa", "almond"), ("edamame", "almond"), ("cocoa", "coffee"), ("coffee", "almond"), ("red_oolong", "cocoa")]
FILLING = [("edamame", "almond"), ("cocoa", "almond"), ("black_sesame", "almond")]


def apply_feedback(req: FeedbackRequest) -> FeedbackResult:
    if req.favorite is not None and not 0 <= req.favorite < len(req.combos):
        raise EngineError("找不到你標記的最愛口味。")
    exclude = list(req.exclude)
    items = [
        {"base": c.base, "toppings": c.toppings, "status": "kept", "reason": "持續輪替"}
        for c in req.combos
    ]
    if req.favorite is not None:
        items[req.favorite]["status"] = "favorite"
        items[req.favorite]["reason"] = "本月最愛，下期倍增成主力款"

    next_notes: list[str] = []
    season_notes: list[str] = []
    dropped: list[str] = []
    in_box = lambda p: any(pair(*i["toppings"]) == pair(*p) for i in items)  # noqa: E731
    sweetness = lambda i: sum(TOPPINGS[t]["sweet"] for t in i["toppings"])  # noqa: E731

    def swap_in(candidates, why: str, pick_out) -> str | None:
        """把 pick_out 選中的一組換成 candidates 裡第一個沒衝突的組合。"""
        new = next(
            (
                p
                for p in candidates
                if not in_box(p) and not any(is_blocked(t, exclude) for t in p)
            ),
            None,
        )
        victims = [i for i in items if i["status"] == "kept"]
        if new is None or not victims:
            return None
        out = pick_out(victims)
        dropped.append(combo_label(out["toppings"]))
        out.update(toppings=_ordered(*new), status="new", reason=why)
        return combo_label(new)

    multi = len(items) > 2 or (len(items) == 2 and items[0]["toppings"] != items[1]["toppings"])

    if req.sweet > 0:
        season_notes.append("次季調降果乾組合佔比，甜味劑比例往下調一階。")
        if multi and any(sweetness(i) >= 2 for i in items if i["status"] == "kept"):
            got = swap_in(LOW_SWEET, "你說太甜了，換一組低甜的大人味", lambda v: max(v, key=sweetness))
            if got:
                next_notes.append(f"太甜／會膩 → 換上低甜的「{got}」。")
    elif req.sweet < 0:
        season_notes.append("次季甜度往上調一階，多一點龍眼蜜與果乾香氣。")

    if req.full < 0:
        season_notes.append("次季提高高蛋白控醣脆與毛豆／杏仁這類高飽足組合的比例。")
        got = swap_in(FILLING, "你說下午還是容易餓，加一組高飽足的", lambda v: v[-1]) if multi else None
        if got:
            next_notes.append(f"下午容易餓 → 加入高飽足的「{got}」。")
        else:
            target = next((i for i in items if i["base"] != "protein" and i["status"] != "favorite"), None)
            if target:
                target.update(base="protein", status="boosted", reason="換成高蛋白控醣脆，多 7g 蛋白質")
                next_notes.append(f"下午容易餓 → 「{combo_label(target['toppings'])}」改用高蛋白控醣脆。")
    elif req.full > 0:
        season_notes.append("次季配料份量收斂一點，輕盈剛剛好。")

    if req.crunch > 0:
        season_notes.append("次季提高大顆粒脆塊比例，咬起來更喀滋。")
    elif req.crunch < 0:
        season_notes.append("次季把烘焙時間收短一點，口感更酥鬆。")

    # 最愛倍增：佔 2 格，擠掉一組最後面的一般輪替款
    if req.favorite is not None and multi:
        kept = [i for i in items if i["status"] == "kept"]
        if kept:
            out = kept[-1]
            dropped.append(combo_label(out["toppings"]))
            items.remove(out)
            fav = next(i for i in items if i["status"] == "favorite")
            next_notes.insert(0, f"本月最愛「{combo_label(fav['toppings'])}」下期倍增，佔 2 格。")

    # 分包數：最愛佔 2 格，其他各 1 格
    weights = [2 if i["status"] == "favorite" and multi else 1 for i in items]
    unit, extra = divmod(PACKS_PER_BOX, sum(weights))
    packs = [w * unit for w in weights]
    for k in range(extra):
        packs[k % len(packs)] += 1

    if not next_notes and not season_notes:
        next_notes.append("一切剛剛好！下個月維持這個配方。")

    return FeedbackResult(
        combos=[
            NextCombo(base=i["base"], toppings=i["toppings"], packs=p, status=i["status"], reason=i["reason"])
            for i, p in zip(items, packs)
        ],
        dropped=dropped,
        next_notes=next_notes,
        season_notes=season_notes,
    )
