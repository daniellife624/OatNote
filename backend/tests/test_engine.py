import random
from itertools import combinations

import pytest
from fastapi.testclient import TestClient

from app.data import BLACKLIST, EXCLUSIONS, TOPPINGS, WHITELIST, pair
from app.engine import Combo, EngineError, FeedbackRequest, Note, apply_feedback, is_blocked, make_plan
from app.main import app

client = TestClient(app)


def total(plan) -> int:
    return sum(c.packs for c in plan.combos)


def test_matrix_is_16_plus_29():
    assert len(BLACKLIST) == 16
    assert len(WHITELIST) == 29


def test_xiaomei_example():
    """企劃書的範例：小美，高纖、雙吃法、4 種配料、三分糖、不吃肉桂、留一格驚喜。"""
    plan = make_plan(
        Note(
            need="fiber",
            ritual="both",
            toppings=["red_oolong", "cocoa", "blueberry", "almond"],
            sweetness=1,
            exclude=["cinnamon"],
            surprise=True,
        )
    )
    assert plan.box_type == "rotation"
    assert [c.packs for c in plan.combos] == [4, 4, 4, 4, 4]
    assert all(c.base == "fiber" for c in plan.combos)
    surprise = plan.combos[-1]
    assert surprise.kind == "surprise"
    assert surprise.toppings == ("red_oolong", "strawberry")
    assert "脆脆念私心隱藏版" in plan.memo


def test_two_toppings_is_one_combo_of_20():
    plan = make_plan(Note(need="protein", toppings=["cocoa", "almond"]))
    assert plan.box_type == "single"
    assert len(plan.combos) == 1 and plan.combos[0].packs == 20
    assert "整盒 20 包" in plan.memo


def test_two_blacklisted_toppings_is_rejected_with_reason():
    with pytest.raises(EngineError, match="台式鹹香隔離區"):
        make_plan(Note(need="protein", toppings=["edamame", "strawberry"]))


def test_three_toppings_is_rejected():
    with pytest.raises(EngineError, match="2 種"):
        make_plan(Note(need="protein", toppings=["cocoa", "almond", "strawberry"]))


def test_dual_base_splits_10_and_10():
    plan = make_plan(Note(need="dual", toppings=["cocoa", "almond"]))
    assert [(c.base, c.packs) for c in plan.combos] == [("fiber", 10), ("protein", 10)]

    plan = make_plan(Note(need="dual", toppings=["cocoa", "almond", "strawberry", "blueberry"]))
    assert [c.packs for c in plan.combos] == [5, 5, 5, 5]
    assert [c.base for c in plan.combos] == ["fiber", "fiber", "protein", "protein"]


def test_nut_exclusion_moves_classic_to_fiber_and_drops_almond():
    plan = make_plan(
        Note(need="classic", toppings=["almond", "strawberry", "blueberry", "cocoa", "cranberry"], exclude=["nuts"])
    )
    assert plan.base_switched and plan.bases == ["fiber"]
    assert plan.removed == ["almond"]
    assert all("almond" not in c.toppings for c in plan.combos)
    assert total(plan) == 20


def test_shortfall_is_filled_with_almond():
    # 毛豆只能配杏仁，這 4 種只配得出 3 組白名單
    plan = make_plan(Note(need="protein", toppings=["edamame", "strawberry", "blueberry", "cocoa"]))
    assert len(plan.combos) == 5
    filled = [c for c in plan.combos if c.kind == "filled"]
    assert filled and all("almond" in c.toppings for c in filled)


def test_random_notes_always_obey_the_rules():
    rng = random.Random(7)
    keys = list(TOPPINGS)
    for _ in range(400):
        note = Note(
            need=rng.choice(["protein", "fiber", "classic", "dual"]),
            ritual=rng.choice(["dry", "soak", "both"]),
            toppings=rng.sample(keys, rng.choice([2, 4, 5, 6])),
            sweetness=rng.choice([0, 1, 2]),
            exclude=rng.sample(list(EXCLUSIONS), rng.randint(0, 2)),
            surprise=rng.random() < 0.5,
        )
        try:
            plan = make_plan(note)
        except EngineError:
            continue
        assert total(plan) == 20
        assert len({pair(*c.toppings) for c in plan.combos if c.kind != "surprise"}) == len(
            [c for c in plan.combos if c.kind != "surprise"]
        ) or plan.box_type == "dual"
        for c in plan.combos:
            assert pair(*c.toppings) in WHITELIST
            assert not any(is_blocked(t, note.exclude) for t in c.toppings)
            if "nuts" in note.exclude:
                assert c.base != "classic"


def test_feedback_favorite_doubles_and_box_stays_20():
    plan = make_plan(Note(need="protein", toppings=["cocoa", "almond", "strawberry", "blueberry"]))
    res = apply_feedback(FeedbackRequest(combos=plan.combos, favorite=1))
    assert sum(c.packs for c in res.combos) == 20
    fav = [c for c in res.combos if c.status == "favorite"]
    assert len(fav) == 1 and fav[0].packs == 8
    assert fav[0].toppings == plan.combos[1].toppings
    assert len(res.dropped) == 1


def test_feedback_too_sweet_swaps_out_the_sweetest_combo():
    combos = [
        Combo(base="fiber", toppings=("strawberry", "cinnamon_apple"), packs=4, reason=""),
        Combo(base="fiber", toppings=("red_oolong", "blueberry"), packs=4, reason=""),
        Combo(base="fiber", toppings=("blueberry", "cranberry"), packs=4, reason=""),
        Combo(base="fiber", toppings=("strawberry", "blueberry"), packs=4, reason=""),
        Combo(base="fiber", toppings=("red_oolong", "cranberry"), packs=4, reason=""),
    ]
    res = apply_feedback(FeedbackRequest(combos=combos, sweet=2))
    labels = [c.toppings for c in res.combos]
    assert ("strawberry", "cinnamon_apple") not in labels
    assert any(c.status == "new" for c in res.combos)
    assert sum(c.packs for c in res.combos) == 20


def test_feedback_hungry_with_nut_allergy_boosts_protein_base():
    combos = [Combo(base="fiber", toppings=("strawberry", "blueberry"), packs=20, reason="")]
    res = apply_feedback(FeedbackRequest(combos=combos, exclude=["nuts"], full=-2))
    assert res.combos[0].base == "protein" and res.combos[0].status == "boosted"


def test_api_catalog_and_pairing():
    cat = client.get("/api/catalog").json()
    assert len(cat["toppings"]) == 10
    assert len(cat["whitelist"]) == 29 and len(cat["blacklist"]) == 16
    every = {frozenset(p["pair"]) for p in cat["whitelist"] + cat["blacklist"]}
    assert every == {frozenset(p) for p in combinations(TOPPINGS, 2)}

    ok = client.post("/api/pairing", json={"need": "fiber", "toppings": ["cocoa", "almond"]})
    assert ok.status_code == 200 and ok.json()["combos"][0]["packs"] == 20

    bad = client.post("/api/pairing", json={"need": "fiber", "toppings": ["edamame", "coffee"]})
    assert bad.status_code == 422 and "隔離區" in bad.json()["detail"]

    fb = client.post("/api/feedback", json={"combos": ok.json()["combos"], "sweet": 1})
    assert fb.status_code == 200 and fb.json()["season_notes"]
