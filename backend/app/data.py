"""OatNote Engine 的產品資料：3 大基底、10 款配料、忌口、16 組避雷黑名單、29 組白名單、5 款驚喜池。

內容依《產品企劃書》整理。配料的 id（英文）要和前端 content.ts 的 toppings 一致。
"""

from itertools import combinations
from typing import Literal

BaseKey = Literal["protein", "fiber", "classic"]
ExclusionKey = Literal["nuts", "caffeine", "cinnamon", "sesame"]

BASES: dict[str, dict] = {
    "protein": {
        "name": "高蛋白控醣脆",
        "short": "高蛋白脆",
        "allergens": [],
        "nutrition": {"protein": 12, "fiber": 4, "net_carbs": 11.5},
    },
    "fiber": {
        "name": "高纖順暢脆",
        "short": "高纖脆",
        "allergens": [],
        "nutrition": {"protein": 5, "fiber": 8.5, "net_carbs": 15},
    },
    "classic": {
        "name": "經典慢釋脆",
        "short": "經典脆",
        # 內含扁桃仁（杏仁）片
        "allergens": ["nuts"],
        "nutrition": {"protein": 5.5, "fiber": 4.5, "net_carbs": 19},
    },
}

SERIES: dict[str, str] = {
    "tea": "台灣茶韻與穀香系",
    "fruit": "在地酸甜果香系",
    "bold": "濃郁大人提神系",
    "crunch": "香脆堅果與台式鹹香系",
}

# style：dry＝適合直接抓著吃、soak＝適合泡豆漿／鮮奶／優格、both＝都可以
# sweet：0 幾乎無甜、1 微甜、2 香甜
TOPPINGS: dict[str, dict] = {
    "red_oolong": {"name": "鹿野紅烏龍", "series": "tea", "tags": ["caffeine"], "style": "soak", "sweet": 0},
    "black_sesame": {"name": "焙炒黑芝麻", "series": "tea", "tags": ["sesame"], "style": "soak", "sweet": 0},
    "strawberry": {"name": "大湖凍乾草莓", "series": "fruit", "tags": [], "style": "dry", "sweet": 2},
    "blueberry": {"name": "無加糖藍莓", "series": "fruit", "tags": [], "style": "both", "sweet": 1},
    "cranberry": {"name": "無加糖蔓越莓", "series": "fruit", "tags": [], "style": "both", "sweet": 1},
    "cinnamon_apple": {"name": "肉桂蜜蘋果", "series": "fruit", "tags": ["cinnamon"], "style": "dry", "sweet": 2},
    "cocoa": {"name": "70% 黑可可", "series": "bold", "tags": [], "style": "soak", "sweet": 0},
    "coffee": {"name": "深焙咖啡", "series": "bold", "tags": ["caffeine"], "style": "soak", "sweet": 0},
    "almond": {"name": "杏仁脆片", "series": "crunch", "tags": ["nuts"], "style": "dry", "sweet": 0},
    "edamame": {"name": "椒鹽毛豆脆粒", "series": "crunch", "tags": [], "style": "dry", "sweet": 0},
}

EXCLUSIONS: dict[str, dict] = {
    "nuts": {"label": "堅果類", "hint": "杏仁脆片、經典慢釋脆內含扁桃仁片", "memo": "要避開堅果"},
    "caffeine": {"label": "咖啡因", "hint": "深焙咖啡、鹿野紅烏龍", "memo": "不碰咖啡因"},
    "cinnamon": {"label": "肉桂香氣", "hint": "肉桂蜜蘋果", "memo": "不喜歡肉桂"},
    "sesame": {"label": "芝麻", "hint": "焙炒黑芝麻", "memo": "不吃芝麻"},
}

Pair = frozenset[str]


def pair(a: str, b: str) -> Pair:
    return frozenset((a, b))


# ── 規則 2：16 組避雷黑名單 ─────────────────────────────────────
BLACKLIST_GROUPS: list[dict] = [
    {
        "key": "savory",
        "title": "台式鹹香隔離區",
        "reason": "椒鹽毛豆帶蒜香與白胡椒鹹味，和甜果乾、茶粉、可可／咖啡會產生嚴重味覺衝突；毛豆只和杏仁脆片配對。",
        "pairs": [
            ("edamame", t)
            for t in [
                "strawberry",
                "blueberry",
                "cranberry",
                "cinnamon_apple",
                "cocoa",
                "coffee",
                "red_oolong",
                "black_sesame",
            ]
        ],
    },
    {
        "key": "acid",
        "title": "咖啡高酸互斥區",
        "reason": "深焙咖啡的焦苦尾韻遇上高酸、帶澀感的莓果乾，容易出現尖銳的酸苦雜味。",
        "pairs": [("coffee", "cranberry"), ("coffee", "blueberry")],
    },
    {
        "key": "roast",
        "title": "雙重焙火／粉感互搶",
        "reason": "重焙火和高存在感的粉末同袋，風味混濁互搶又容易口乾。",
        "pairs": [
            ("red_oolong", "black_sesame"),
            ("red_oolong", "coffee"),
            ("black_sesame", "coffee"),
            ("black_sesame", "cocoa"),
        ],
    },
    {
        "key": "spice",
        "title": "強烈香料衝突區",
        "reason": "肉桂香氣極具侵略性，會蓋掉紅烏龍的清雅茶韻和黑芝麻的炭焙香。",
        "pairs": [("cinnamon_apple", "red_oolong"), ("cinnamon_apple", "black_sesame")],
    },
]

BLACKLIST: dict[Pair, str] = {
    pair(a, b): group["key"] for group in BLACKLIST_GROUPS for a, b in group["pairs"]
}

# ── 29 組安全白名單與每組的一句話 ───────────────────────────────
WHITELIST: dict[Pair, str] = {
    pair("red_oolong", "strawberry"): "還原手搖飲「草莓烏龍」的層次，茶香襯酸甜",
    pair("red_oolong", "blueberry"): "焙火茶韻配藍莓微酸，清爽回甘",
    pair("red_oolong", "cranberry"): "茶香壓住蔓越莓的澀，酸甜更圓潤",
    pair("red_oolong", "cocoa"): "茶香生巧特調，烏龍中和可可厚苦",
    pair("red_oolong", "almond"): "茶韻配杏仁薄脆，溫潤耐吃",
    pair("black_sesame", "strawberry"): "黑白紅撞色，炭焙香配酸甜",
    pair("black_sesame", "blueberry"): "芝麻濃香配藍莓，養生系早餐",
    pair("black_sesame", "cranberry"): "芝麻香氣襯蔓越莓，越嚼越香",
    pair("black_sesame", "almond"): "雙重籽實香氣，泡豆漿最對味",
    pair("strawberry", "blueberry"): "雙莓果酸甜，倒進優格就是莓果碗",
    pair("strawberry", "cranberry"): "紅色莓果雙拼，酸甜解膩",
    pair("strawberry", "cinnamon_apple"): "草莓配肉桂蘋果，像咬一口水果派",
    pair("strawberry", "cocoa"): "草莓巧克力，減醣期的甜點解藥",
    pair("strawberry", "coffee"): "草莓拿鐵感，微苦裡帶果香",
    pair("strawberry", "almond"): "酥鬆 × 薄脆雙重咬感，百搭不出錯",
    pair("blueberry", "cranberry"): "雙莓果微酸，清爽系早餐",
    pair("blueberry", "cinnamon_apple"): "藍莓蘋果派的香氣，溫暖不膩",
    pair("blueberry", "cocoa"): "莓果黑巧，微酸遇上微苦",
    pair("blueberry", "almond"): "藍莓配杏仁，優格的經典好朋友",
    pair("cranberry", "cinnamon_apple"): "蔓越莓蘋果，秋天的酸甜",
    pair("cranberry", "cocoa"): "蔓越莓黑巧，大人系酸甜",
    pair("cranberry", "almond"): "果乾配杏仁，「脆 × Q」雙重咬感",
    pair("cinnamon_apple", "cocoa"): "可可包裹肉桂蘋果，像歐式手工甜點",
    pair("cinnamon_apple", "coffee"): "肉桂拿鐵感，下午三點的咖啡館",
    pair("cinnamon_apple", "almond"): "蘋果杏仁塔，香甜酥脆",
    pair("cocoa", "coffee"): "摩卡雙倍提神，下午三點救星",
    pair("cocoa", "almond"): "微苦可可配杏仁香，滿足甜食渴望",
    pair("coffee", "almond"): "咖啡配杏仁，像一杯杏仁拿鐵",
    pair("almond", "edamame"): "台式鹹香雙脆，打破燕麥只能吃甜",
}

# 企劃書與三大客群推薦的招牌組合：配對時優先
SIGNATURE: set[Pair] = {
    pair("cocoa", "almond"),
    pair("edamame", "almond"),
    pair("red_oolong", "strawberry"),
    pair("coffee", "cinnamon_apple"),
    pair("black_sesame", "almond"),
    pair("red_oolong", "blueberry"),
    pair("red_oolong", "cranberry"),
}

# ── 規則 3：5 款脆脆念私心跨界驚喜池 ─────────────────────────────
SURPRISE_POOL: list[dict] = [
    {
        "pair": ("red_oolong", "strawberry"),
        "title": "草莓烏龍",
        "story": "台灣高山焙火烏龍遇上酥鬆酸甜的凍乾草莓，還原手搖飲的層次感。",
    },
    {
        "pair": ("cocoa", "cinnamon_apple"),
        "title": "歐式蘋果可可",
        "story": "濃郁苦甜可可包裹肉桂焦糖蘋果脆片，像一塊歐式手工甜點。",
    },
    {
        "pair": ("red_oolong", "cocoa"),
        "title": "茶香生巧",
        "story": "白名單裡唯一的「茶 × 可可」雙主調，烏龍茶韻中和可可厚苦，尾韻回甘。",
    },
    {
        "pair": ("black_sesame", "strawberry"),
        "title": "黑白紅撞色",
        "story": "炭焙黑芝麻配酸甜凍乾草莓，開箱的瞬間就很好拍。",
    },
    {
        "pair": ("edamame", "almond"),
        "title": "台式鹹香雙脆",
        "story": "外銷級椒鹽毛豆的鹹香硬脆配杏仁薄脆，午後追劇神級零嘴。",
    },
]


def _check_matrix() -> None:
    """10 款配料共 45 組：16 組黑名單 + 29 組白名單，不能重疊也不能漏。"""
    everything = {pair(a, b) for a, b in combinations(TOPPINGS, 2)}
    assert len(BLACKLIST) == 16, len(BLACKLIST)
    assert len(WHITELIST) == 29, len(WHITELIST)
    assert not (BLACKLIST.keys() & WHITELIST.keys())
    assert BLACKLIST.keys() | WHITELIST.keys() == everything
    assert SIGNATURE <= WHITELIST.keys()
    assert all(pair(*s["pair"]) in WHITELIST for s in SURPRISE_POOL)


_check_matrix()
