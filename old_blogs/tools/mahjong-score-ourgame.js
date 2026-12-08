// Standalone 1:1 archival JS translation of Ourgame (联众) PC GB Mahjong scorer
// Source: MajiangZS.exe (CMahJongObj, 101 fans + wildcards) & MaJiangM.exe (20031, 81 fans, m_bAllowExt=0) + fans.dat
// Not wired into calculator HTML; references mahjong.js (splitTiles / getUnifiedType) when available.
"use strict";

(function (root) {
    let _splitTiles = typeof splitTiles === "function" ? splitTiles : null;
    let _getUnifiedType = typeof getUnifiedType === "function" ? getUnifiedType : null;
    if (!_splitTiles && typeof require === "function") {
        const fs = require("fs");
        const path = require("path");
        const vm = require("vm");
        const exportsFromMj = vm.runInNewContext(
            fs.readFileSync(path.join(__dirname, "mahjong.js"), "utf8") + "\n;({ splitTiles, getUnifiedType });",
            { Math, Array, Object, Number, String, Boolean, JSON, RegExp, Date, Set, Map, Int32Array, Uint8Array, Uint16Array, Error }
        );
        _splitTiles = exportsFromMj.splitTiles;
        _getUnifiedType = exportsFromMj.getUnifiedType;
    }

    // TagInput.flags (+0x254) bitmask constants
    const OURGAME_FLAG = Object.freeze({
        KONG_DRAW: 0x01,    // 杠上开花
        ROB_KONG: 0x02,     // 抢杠和
        JUE_ZHANG: 0x04,    // 和绝张
        LAST_TILE: 0x08,    // 牌墙最后一张 (+ZIMO => 妙手回春, !ZIMO => 海底捞月)
        ZIMO: 0x10,         // 自摸
        TIAN_HU: 0x20,      // 天和 (ext only)
        DI_HU: 0x40,        // 地和 (ext only)
        REN_HU: 0x80,       // 人和 (ext only)
        TIAN_TING: 0x100,   // 天听 (ext only)
        QI_QIANG_YI: 0x200, // 七抢一 (ext only)
        LI_ZHI: 0x400,      // 立直 (ext only, openMeldCount === 0)
    });

    // CMeld / TagMeld type constants
    const OURGAME_MELD = Object.freeze({
        CHI: 1,
        PUNG: 2,
        PAIR: 3,
        MING_GANG: 4,
        AN_GANG: 5,
        KNIT: 6,
    });

    // 101 fans (0..80 MCR base, 81..100 Ourgame / MajiangZS extensions)
    // [ourgameId, szFanName, score, calcFanId]
    // calcFanId: 1..81 maps to GBScoreArray / GB_FANNAME_*; >81 or negative = MajiangZS ext
    const OURGAME_FAN_SPECS = [
        [0, "大四喜", 88, 1],
        [1, "大三元", 88, 2],
        [2, "绿一色", 88, 3],
        [3, "九莲宝灯", 88, 4],
        [4, "四杠", 88, 5],
        [5, "连七对", 88, 6],
        [6, "十三幺", 88, 7],
        [7, "清幺九", 64, 8],
        [8, "小四喜", 64, 9],
        [9, "小三元", 64, 10],
        [10, "字一色", 64, 11],
        [11, "四暗刻", 64, 12],
        [12, "一色双龙会", 64, 13],
        [13, "一色四同顺", 48, 14],
        [14, "一色四节高", 48, 15],
        [15, "一色四步高", 32, 16],
        [16, "三杠", 32, 17],
        [17, "混幺九", 32, 18],
        [18, "七小对", 24, 19],
        [19, "七星不靠", 24, 20],
        [20, "全双刻", 24, 21],
        [21, "清一色", 24, 22],
        [22, "一色三同顺", 24, 23],
        [23, "一色三节高", 24, 24],
        [24, "全大", 24, 25],
        [25, "全中", 24, 26],
        [26, "全小", 24, 27],
        [27, "青龙", 16, 28],
        [28, "三色双龙会", 16, 29],
        [29, "一色三步高", 16, 30],
        [30, "全带五", 16, 31],
        [31, "三同刻", 16, 32],
        [32, "三暗刻", 16, 33],
        [33, "全不靠", 12, 34],
        [34, "组合龙", 12, 35],
        [35, "大于五", 12, 36],
        [36, "小于五", 12, 37],
        [37, "三风刻", 12, 38],
        [38, "花龙", 8, 39],
        [39, "推不倒", 8, 40],
        [40, "三色三同顺", 8, 41],
        [41, "三色三节高", 8, 42],
        [42, "无番和", 8, 43],
        [43, "妙手回春", 8, 44],
        [44, "海底捞月", 8, 45],
        [45, "杠上开花", 8, 46],
        [46, "抢杠和", 8, 47],
        [47, "碰碰和", 6, 48],
        [48, "混一色", 6, 49],
        [49, "三色三步高", 6, 50],
        [50, "五门齐", 6, 51],
        [51, "全求人", 6, 52],
        [52, "双暗杠", 6, 53],
        [53, "双箭刻", 6, 54],
        [54, "全带幺", 4, 55],
        [55, "不求人", 4, 56],
        [56, "双明杠", 4, 57],
        [57, "和绝张", 4, 58],
        [58, "箭刻", 2, 59],
        [59, "圈风刻", 2, 60],
        [60, "门风刻", 2, 61],
        [61, "门前清", 2, 62],
        [62, "平和", 2, 63],
        [63, "四归一", 2, 64],
        [64, "双同刻", 2, 65],
        [65, "双暗刻", 2, 66],
        [66, "暗杠", 2, 67],
        [67, "断幺九", 2, 68],
        [68, "一般高", 1, 69],
        [69, "喜相逢", 1, 70],
        [70, "连六", 1, 71],
        [71, "老少配", 1, 72],
        [72, "幺九刻", 1, 73],
        [73, "明杠", 1, 74],
        [74, "缺一门", 1, 75],
        [75, "无字", 1, 76],
        [76, "边张", 1, 77],
        [77, "坎张", 1, 78],
        [78, "单钓将", 1, 79],
        [79, "自摸", 1, 80],
        [80, "花牌", 1, 81],
        [81, "四方大发财", 168, 82],
        [82, "天和", 168, 83],
        [83, "地和", 158, 84],
        [84, "人和", 108, 85],
        [85, "混杠", 88, 86],
        [86, "八仙过海", 88, 87],
        [87, "七抢一", 32, 88],
        [88, "天听", 32, 89],
        [89, "混四节", 6, 90],
        [90, "混四步", 4, 91],
        [91, "混三节", 4, 92],
        [92, "无混", 2, 93],
        [93, "混龙", 2, 94],
        [94, "混三步", 2, 95],
        [95, "立直", 2, 96],
        [96, "二五八将", 1, 97],
        [97, "梅兰竹菊", 1, 98],
        [98, "春夏秋冬", 1, 99],
        [99, "季花", 1, 100],
        [100, "么九头", 1, 101],
    ];

    // Exact fans.dat decision table ([mode 0..8][color 0..5])
    const FANS_DAT = [
        // mode0 (chi=4, pung=0)
        [
            [2, 12, 13, 15, 21, 22, 24, 25, 26, 27, 29, 30, 35, 36, 39, 51, 55, 54, 61, 62, 63, 67, 68, 70, 71, 76, 77, 78],
            [],
            [2, 13, 15, 22, 27, 29, 39, 48, 51, 54, 55, 61, 63, 68, 70, 71, 76, 77, 78],
            [22, 27, 29, 38, 39, 40, 49, 51, 54, 55, 61, 63, 68, 69, 70, 71, 74, 76, 77, 78, 90, 93, 94],
            [13, 15, 22, 24, 25, 26, 27, 28, 29, 30, 35, 36, 38, 39, 40, 49, 51, 54, 55, 61, 62, 63, 67, 68, 69, 70, 71, 74, 75, 76, 77, 78, 90, 93, 94],
            [],
        ],
        // mode1 (chi=3, pung=1)
        [
            [2, 3, 21, 22, 24, 25, 26, 27, 29, 30, 35, 36, 39, 51, 54, 55, 61, 63, 66, 67, 68, 70, 71, 72, 73, 76, 77, 78],
            [],
            [2, 22, 27, 29, 39, 48, 51, 54, 55, 58, 59, 60, 61, 63, 66, 68, 70, 71, 72, 73, 76, 77, 78],
            [22, 27, 29, 38, 39, 40, 49, 51, 54, 55, 58, 59, 60, 61, 63, 66, 68, 69, 70, 71, 72, 73, 74, 75, 76, 77, 78, 93, 94],
            [22, 24, 25, 26, 27, 29, 30, 35, 36, 38, 39, 40, 49, 51, 54, 55, 61, 63, 66, 67, 68, 69, 70, 71, 72, 73, 74, 75, 76, 77, 78, 93, 94],
            [38, 40, 49, 50, 51, 54, 55, 58, 59, 60, 61, 63, 66, 69, 71, 72, 73, 76, 77, 78],
        ],
        // mode2 (chi=2, pung=2)
        [
            [2, 3, 21, 24, 25, 26, 30, 35, 36, 39, 51, 52, 54, 55, 56, 61, 63, 65, 66, 67, 68, 70, 71, 72, 73, 76, 77, 78],
            [],
            [2, 9, 39, 48, 51, 52, 53, 54, 55, 56, 58, 59, 60, 61, 63, 65, 66, 68, 70, 71, 72, 73, 76, 77, 78],
            [9, 39, 51, 52, 53, 54, 55, 56, 58, 59, 60, 61, 63, 64, 65, 66, 68, 69, 70, 71, 72, 73, 74, 76, 77, 78],
            [24, 25, 26, 30, 35, 36, 39, 51, 52, 54, 55, 56, 61, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72, 73, 74, 75, 76, 77, 78],
            [50, 51, 52, 54, 55, 56, 58, 59, 60, 61, 63, 64, 65, 66, 69, 71, 72, 73, 76, 77, 78],
        ],
        // mode3 (chi=1, pung=3)
        [
            [2, 16, 21, 24, 25, 26, 23, 32, 35, 36, 39, 51, 52, 55, 56, 61, 63, 65, 66, 67, 72, 73, 76, 77, 78],
            [],
            [1, 2, 8, 9, 16, 23, 32, 37, 39, 48, 51, 52, 53, 54, 55, 56, 58, 59, 60, 61, 63, 65, 66, 72, 73, 76, 77, 78],
            [1, 8, 9, 16, 23, 31, 32, 37, 39, 41, 51, 52, 53, 54, 55, 56, 58, 59, 60, 61, 63, 64, 65, 66, 71, 72, 73, 74, 76, 77, 78, 91],
            [16, 23, 24, 25, 26, 30, 31, 32, 35, 36, 39, 41, 51, 52, 54, 55, 56, 61, 63, 64, 65, 66, 67, 71, 72, 73, 74, 75, 76, 77, 78, 91],
            [16, 31, 32, 41, 50, 51, 52, 54, 55, 56, 58, 59, 60, 61, 63, 64, 65, 66, 71, 72, 73, 76, 77, 78],
        ],
        // mode4 (chi=0, pung=4)
        [
            [2, 4, 11, 14, 16, 20, 21, 23, 24, 25, 26, 35, 36, 39, 47, 51, 52, 55, 61, 63, 65, 66, 67, 32, 72, 78],
            [81, 0, 1, 4, 8, 9, 10, 11, 16, 32, 37, 47, 51, 52, 53, 54, 55, 56, 58, 59, 60, 61, 63, 65, 66, 73, 78],
            [0, 1, 2, 4, 8, 9, 11, 14, 16, 17, 23, 32, 37, 39, 47, 48, 51, 52, 53, 55, 56, 58, 59, 60, 61, 63, 65, 66, 72, 73, 78],
            [0, 1, 4, 8, 9, 11, 16, 17, 23, 31, 32, 37, 39, 41, 47, 51, 52, 53, 54, 55, 56, 58, 59, 60, 61, 63, 64, 65, 66, 71, 72, 73, 74, 78, 89, 91],
            [4, 7, 11, 14, 16, 20, 23, 24, 25, 26, 30, 31, 32, 35, 36, 39, 41, 47, 51, 52, 54, 55, 56, 61, 63, 64, 65, 66, 67, 71, 72, 73, 74, 75, 78, 89, 91],
            [4, 11, 16, 17, 31, 32, 41, 47, 50, 51, 52, 54, 55, 56, 58, 59, 60, 61, 63, 64, 65, 66, 71, 72, 73, 78, 89],
        ],
        // mode5 (Seven Pairs)
        [
            [2, 5, 12, 18, 21, 24, 25, 26, 30, 35, 36, 39, 63, 67],
            [5, 10, 18, 63],
            [2, 5, 17, 18, 39, 48, 63],
            [5, 17, 18, 39, 63, 74],
            [5, 7, 18, 24, 25, 26, 35, 36, 39, 63, 67, 74, 75],
            [5, 17, 18, 50, 63],
        ],
        // mode6 (Thirteen Orphans)
        [[], [], [], [], [], [6]],
        // mode7 (All Unrelated / Greater Honors & Knitted)
        [[], [], [], [], [], [19, 34, 33]],
        // mode8 (Knit Dragon)
        [
            [],
            [],
            [],
            [34, 55, 58, 59, 60, 61, 63, 66, 72, 73, 76, 77, 78],
            [34, 55, 61, 62, 63, 66, 72, 73, 75, 76, 77, 78],
            [34, 50, 55, 58, 59, 60, 61, 63, 66, 72, 73, 76, 77, 78],
        ],
    ];

    // 6 Knit-Dragon 27-bit masks (bits 0..8=m, 9..17=s, 18..26=p) from 0x44af66
    const KNIT_MASKS = [0x04912449, 0x024a4849, 0x04909292, 0x01264892, 0x02489324, 0x01252524];

    // Linear tile index (0..42) from (suit, rank) matching 0x44c620
    function linearTileIdx(suit, rank) {
        if (suit < 4) return suit * 9 + rank;
        if (suit === 4) return 31 + rank;
        if (suit === 5) return 34 + rank;
        if (suit === 6) return 38 + rank;
        return 42;
    }

    // Standard calculator ID (0..41) -> Ourgame { suit, rank }
    // Calc: 0..8=m, 9..17=p, 18..26=s, 27..30=E/S/W/N, 31=白, 32=發, 33=中, 34..37=1h..4h(春夏秋冬), 38..41=5h..8h(梅兰竹菊)
    // Ourgame: suit 0=m, 1=s, 2=p, 3=wind(0..3), 4=dragon(0=中,1=發,2=白), 5=梅兰竹菊(0..3), 6=春夏秋冬(0..3)
    function calcIdToOurgame(id) {
        if (id >= 0 && id <= 8) return { suit: 0, rank: id };
        if (id >= 9 && id <= 17) return { suit: 2, rank: id - 9 };
        if (id >= 18 && id <= 26) return { suit: 1, rank: id - 18 };
        if (id >= 27 && id <= 30) return { suit: 3, rank: id - 27 };
        if (id === 31) return { suit: 4, rank: 2 };
        if (id === 32) return { suit: 4, rank: 1 };
        if (id === 33) return { suit: 4, rank: 0 };
        if (id >= 34 && id <= 37) return { suit: 6, rank: id - 34 };
        if (id >= 38 && id <= 41) return { suit: 5, rank: id - 38 };
        return { suit: 0, rank: 0 };
    }

    function makeTile(suit, rank, copy = 1) {
        return { id: ((suit & 0xf) << 8) | ((rank & 0xf) << 4) | (copy & 0xf), suit, rank };
    }

    function makeMeld(type, tiles) {
        return { type, tiles: tiles.slice() };
    }

    // Table of all 34 non-flower tiles
    const ALL_34_TILES = [];
    for (let s = 0; s < 3; ++s) for (let r = 0; r < 9; ++r) ALL_34_TILES.push({ suit: s, rank: r });
    for (let r = 0; r < 4; ++r) ALL_34_TILES.push({ suit: 3, rank: r });
    for (let r = 0; r < 3; ++r) ALL_34_TILES.push({ suit: 4, rank: r });

    function isWildcard(obj, tile) {
        if (!obj.wildcardMode || !tile || !tile.id) return false;
        if (obj.wildcardMode === 1) return ((tile.id >> 8) & 0xf) === obj.wildcardVal;
        if (obj.wildcardMode === 2) return ((tile.id ^ obj.wildcardVal) & 0xff0) === 0;
        return false;
    }

    function sortTiles(tiles, obj) {
        tiles.sort((a, b) => {
            const wa = obj ? isWildcard(obj, a) : false;
            const wb = obj ? isWildcard(obj, b) : false;
            if (wa !== wb) return wa ? 1 : -1;
            return ((a.suit << 4) + a.rank) - ((b.suit << 4) + b.rank);
        });
    }

    // 0x44c200: Find winTileId inside res.melds -> { meldIdx, pos, suit, rank }
    function findMeldOfWinTile(winTileId, melds) {
        for (let m = 0; m < melds.length; ++m) {
            const meld = melds[m];
            for (let k = 0; k < meld.tiles.length; ++k) {
                if (meld.tiles[k].id === winTileId) {
                    return { meldIdx: m, pos: k, suit: meld.tiles[k].suit, rank: meld.tiles[k].rank };
                }
            }
        }
        return null;
    }

    // 0x44c290 / 0x44c490: Fill stats from res.melds (for modes 0..4, 8) or res.handTiles (for modes 5..7)
    function fillStats(res) {
        const stats = {
            chiCount: 0,
            pungCount: 0,
            chiFirstCount: [new Int32Array(7), new Int32Array(7), new Int32Array(7)],
            pungRankCount: [
                new Int32Array(9), new Int32Array(9), new Int32Array(9),
                new Int32Array(9), new Int32Array(9),
            ],
            handTileCount: 0,
            suitCount: 0,
            tilesPerSuit: new Int32Array(5),
            tileCounts: new Int32Array(43),
        };

        const addTile = (t) => {
            if (stats.tilesPerSuit[t.suit] === 0 && t.suit < 5) ++stats.suitCount;
            if (t.suit < 5) ++stats.tilesPerSuit[t.suit];
            ++stats.tileCounts[linearTileIdx(t.suit, t.rank)];
        };

        if (res.mode >= 5 && res.mode <= 7) {
            // 0x44c490 special modes: scan res.handTiles
            for (let i = 0; i < res.handTiles.length; ++i) addTile(res.handTiles[i]);
            return stats;
        }

        // Standard (mode 0..4) or Knit Dragon (mode 8): scan res.melds
        for (let i = 0; i < res.melds.length; ++i) {
            const meld = res.melds[i];
            const t0 = meld.tiles[0];
            if (stats.tilesPerSuit[t0.suit] === 0) ++stats.suitCount;
            if (meld.type === OURGAME_MELD.CHI) {
                ++stats.chiCount;
                ++stats.chiFirstCount[t0.suit][t0.rank];
                stats.tilesPerSuit[t0.suit] += 3;
                ++stats.tileCounts[linearTileIdx(t0.suit, t0.rank)];
                ++stats.tileCounts[linearTileIdx(t0.suit, t0.rank + 1)];
                ++stats.tileCounts[linearTileIdx(t0.suit, t0.rank + 2)];
            } else if (meld.type === OURGAME_MELD.PUNG) {
                ++stats.pungCount;
                ++stats.pungRankCount[t0.suit][t0.rank];
                stats.tilesPerSuit[t0.suit] += 3;
                stats.tileCounts[linearTileIdx(t0.suit, t0.rank)] += 3;
            } else if (meld.type === OURGAME_MELD.PAIR) {
                stats.tilesPerSuit[t0.suit] += 2;
                stats.tileCounts[linearTileIdx(t0.suit, t0.rank)] += 2;
            } else if (meld.type === OURGAME_MELD.MING_GANG || meld.type === OURGAME_MELD.AN_GANG) {
                ++stats.pungCount;
                ++stats.pungRankCount[t0.suit][t0.rank];
                stats.tilesPerSuit[t0.suit] += 4;
                stats.tileCounts[linearTileIdx(t0.suit, t0.rank)] += 4;
            } else if (meld.type === OURGAME_MELD.KNIT) {
                stats.tilesPerSuit[t0.suit] += 3;
                ++stats.tileCounts[linearTileIdx(t0.suit, t0.rank)];
                ++stats.tileCounts[linearTileIdx(t0.suit, t0.rank + 3)];
                ++stats.tileCounts[linearTileIdx(t0.suit, t0.rank + 6)];
            }
        }
        return stats;
    }

    // 0x44c690: compute (tableMode, color) for fans.dat lookup
    function calcModeAndColor(res, stats) {
        let mode;
        if (res.mode > 4) {
            mode = res.mode;
            if (res.mode === 6) return { mode: 6, color: 5 };
        } else {
            mode = stats.pungCount;
        }
        const sc = stats.suitCount;
        const w = stats.tilesPerSuit[3];
        const d = stats.tilesPerSuit[4];
        let color;
        if (sc === 1) {
            color = w !== 0 ? 1 : 0;
        } else if (sc === 2) {
            if (w !== 0 && d !== 0) color = 1;
            else if (w === 0 && d === 0) color = 4;
            else color = 2;
        } else if (sc === 3) {
            if (w !== 0 && d !== 0) color = 2;
            else if (w === 0 && d === 0) color = 4;
            else color = 3;
        } else {
            color = sc === 4 ? 3 : 5;
        }
        return { mode, color };
    }

    // --- 96 Check Functions (0..100, exact assembly fidelity) ---
    function createCheckFns() {
        const f = new Array(101).fill(null);

        // 0: 大四喜
        f[0] = (o, s, nc) => {
            for (let i = 0; i < 4; ++i) if (s.pungRankCount[3][i] !== 1) return 0;
            nc[59] = nc[60] = nc[37] = nc[47] = nc[8] = nc[72] = 0;
            return 1;
        };
        // 1: 大三元
        f[1] = (o, s, nc) => {
            for (let i = 0; i < 3; ++i) if (s.pungRankCount[4][i] !== 1) return 0;
            nc[58] = nc[53] = nc[9] = 0;
            return 1;
        };
        // 2: 绿一色
        f[2] = (o, s, nc) => {
            const allow = new Int32Array(34);
            allow[10] = allow[11] = allow[12] = allow[14] = allow[16] = allow[32] = 8;
            for (let i = 0; i < 34; ++i) if (s.tileCounts[i] > allow[i]) return 0;
            nc[48] = 0;
            return 1;
        };
        // 3: 九莲宝灯
        f[3] = (o, s, nc, res) => {
            if (o.input.openMelds.length > 0) return 0;
            const winTile = o.input.handTiles[0];
            let suit, rank;
            if (isWildcard(o, winTile)) {
                const found = findMeldOfWinTile(winTile.id, res.melds);
                suit = found ? found.suit : winTile.suit;
                rank = found ? found.rank : winTile.rank;
            } else {
                suit = winTile.suit;
                rank = winTile.rank;
            }
            for (let r = 0; r < 9; ++r) {
                const need = (r === 0 || r === 8 ? 3 : 1) + (r === rank ? 1 : 0);
                if (s.tileCounts[suit * 9 + r] !== need) return 0;
            }
            nc[21] = nc[75] = nc[55] = nc[61] = nc[74] = nc[72] = 0;
            return 1;
        };
        // 4: 四杠
        f[4] = (o, s, nc) => {
            if (o.input.anGangCount + o.input.mingGangCount !== 4) return 0;
            nc[16] = nc[56] = nc[52] = nc[66] = nc[73] = nc[78] = nc[47] = 0;
            return 1;
        };
        // 5: 连七对
        f[5] = (o, s, nc) => {
            let suit = 0;
            while (suit < 3 && s.tilesPerSuit[suit] === 0) ++suit;
            if (suit >= 3) return 0;
            let r = 0;
            while (r < 3 && s.tileCounts[suit * 9 + r] !== 2) ++r;
            if (r === 3) return 0;
            for (let k = 1; k < 7; ++k) if (s.tileCounts[suit * 9 + r + k] !== 2) return 0;
            nc[21] = nc[18] = nc[55] = nc[78] = nc[61] = 0;
            return 1;
        };
        // 6: 十三幺
        f[6] = (o, s, nc) => { nc[50] = nc[55] = nc[78] = nc[61] = 0; return 1; };
        // 7: 清幺九
        f[7] = (o, s, nc) => {
            for (let i = 0; i < 27; ++i) {
                const r = i % 9;
                if (r !== 0 && r !== 8 && s.tileCounts[i] !== 0) return 0;
            }
            for (let i = 27; i < 34; ++i) if (s.tileCounts[i] !== 0) return 0;
            nc[47] = nc[64] = nc[75] = nc[17] = nc[54] = nc[72] = nc[100] = 0;
            return 1;
        };
        // 8: 小四喜
        f[8] = (o, s, nc, res) => {
            let cnt = 0;
            for (let w = 0; w < 4; ++w) if (s.tileCounts[27 + w] !== 0) ++cnt;
            if (cnt !== 4 || res.melds[4].tiles[0].suit !== 3) return 0;
            nc[37] = 0;
            return 1;
        };
        // 9: 小三元
        f[9] = (o, s, nc, res) => {
            let cnt = 0;
            for (let d = 0; d < 3; ++d) if (s.pungRankCount[4][d] !== 0) ++cnt;
            if (cnt !== 2) return 0;
            const pairTile = res.melds[res.melds.length - 1].tiles[0];
            if (pairTile.suit !== 4 || s.pungRankCount[4][pairTile.rank] !== 0) return 0;
            nc[58] = nc[53] = 0;
            return 1;
        };
        // 10: 字一色
        f[10] = (o, s, nc) => { nc[47] = nc[17] = nc[54] = nc[72] = nc[74] = 0; return 1; };
        // 11: 四暗刻
        f[11] = (o, s, nc, res) => {
            if (s.pungCount !== 4) return 0;
            const inp = o.input;
            if (inp.anGangCount !== inp.openMelds.length) return 0;
            if (!(inp.flags & OURGAME_FLAG.ZIMO)) {
                const winId = inp.handTiles[0].id;
                if (winId !== res.melds[4].tiles[0].id && winId !== res.melds[4].tiles[1].id) return 0;
            }
            nc[61] = nc[47] = nc[55] = nc[32] = nc[65] = 0;
            if (!(inp.flags & OURGAME_FLAG.ZIMO)) nc[78] = 0;
            return 1;
        };
        // 12: 一色双龙会
        f[12] = (o, s, nc) => {
            if (s.suitCount !== 1) return 0;
            let suit = 0;
            while (suit < 3 && s.tilesPerSuit[suit] === 0) ++suit;
            for (let r = 0; r < 9; ++r) {
                const need = (r === 3 || r === 5) ? 0 : 2;
                if (s.tileCounts[suit * 9 + r] !== need) return 0;
            }
            nc[18] = nc[21] = nc[75] = nc[74] = nc[62] = nc[68] = nc[71] = 0;
            return 1;
        };
        // 13: 一色四同顺
        f[13] = (o, s, nc, res) => {
            if (s.chiCount !== 4) return 0;
            const t0 = res.melds[0].tiles[0];
            if (s.chiFirstCount[t0.suit][t0.rank] !== 4) return 0;
            nc[23] = nc[68] = nc[63] = 0;
            return 1;
        };
        // 14: 一色四节高
        f[14] = (o, s, nc, res) => {
            if (s.pungCount !== 4) return 0;
            const suit = res.melds[0].tiles[0].suit;
            if (suit > 2) return 0;
            let r = 0;
            while (r < 9 && s.pungRankCount[suit][r] === 0) ++r;
            if (r > 5) return 0;
            for (let k = 0; k < 4; ++k) if (s.pungRankCount[suit][r + k] === 0) return 0;
            nc[23] = nc[22] = nc[47] = 0;
            return 1;
        };
        // 15: 一色四步高
        f[15] = (o, s, nc, res) => {
            if (s.chiCount !== 4) return 0;
            const suit = res.melds[0].tiles[0].suit;
            let r = 0;
            while (r < 4 && s.chiFirstCount[suit][r] === 0) ++r;
            if (r === 4) return 0;
            const cf = s.chiFirstCount[suit];
            const ok1 = cf[r] === 1 && cf[r + 1] === 1 && cf[r + 2] === 1 && cf[r + 3] === 1;
            const ok2 = r === 0 && cf[2] === 1 && cf[4] === 1 && cf[6] === 1;
            if (!ok1 && !ok2) return 0;
            nc[29] = nc[70] = 0;
            return 1;
        };
        // 16: 三杠
        f[16] = (o, s, nc) => {
            if (o.input.anGangCount + o.input.mingGangCount !== 3) return 0;
            nc[56] = nc[52] = nc[73] = nc[66] = 0;
            return 1;
        };
        // 17: 混幺九
        f[17] = (o, s, nc) => {
            for (let i = 0; i < 27; ++i) {
                const r = i % 9;
                if (r !== 0 && r !== 8 && s.tileCounts[i] !== 0) return 0;
            }
            nc[47] = nc[72] = nc[54] = 0;
            return 1;
        };
        // 18: 七小对
        f[18] = (o, s, nc) => { nc[61] = nc[55] = nc[78] = 0; return 1; };
        // 19: 七星不靠
        f[19] = (o, s, nc, res) => {
            if (res.mode !== 7) return 0;
            let honors = 0;
            for (let i = 0; i < res.handTiles.length; ++i) if (res.handTiles[i].suit >= 3) ++honors;
            if (honors !== 7) return 0;
            nc[61] = nc[55] = nc[78] = nc[50] = nc[33] = 0;
            return 1;
        };
        // 20: 全双刻
        f[20] = (o, s, nc, res) => {
            if (s.pungCount !== 4) return 0;
            for (let i = 0; i < res.melds.length; ++i) {
                if ((res.melds[i].tiles[0].rank + 1) % 2 !== 0) return 0;
            }
            nc[47] = nc[67] = nc[75] = 0;
            return 1;
        };
        // 21: 清一色
        f[21] = (o, s, nc) => {
            if (s.suitCount !== 1) return 0;
            nc[74] = nc[75] = 0;
            return 1;
        };
        // 22: 一色三同顺
        f[22] = (o, s) => {
            let suit = 0;
            while (suit < 3 && s.tilesPerSuit[suit] < 9) ++suit;
            if (suit === 3) return 0;
            for (let r = 0; r < 7; ++r) if (s.chiFirstCount[suit][r] === 3) return 1;
            return 0;
        };
        // 23: 一色三节高
        f[23] = (o, s) => {
            let suit = 0;
            while (suit < 3 && s.tilesPerSuit[suit] < 9) ++suit;
            if (suit === 3) return 0;
            for (let r = 0; r < 7; ++r) {
                if (s.pungRankCount[suit][r] && s.pungRankCount[suit][r + 1] && s.pungRankCount[suit][r + 2]) return 1;
            }
            return 0;
        };
        // 24: 全大
        f[24] = (o, s, nc) => {
            for (let suit = 0; suit < 3; ++suit) for (let r = 0; r < 6; ++r) if (s.tileCounts[suit * 9 + r] !== 0) return 0;
            for (let i = 27; i < 34; ++i) if (s.tileCounts[i] !== 0) return 0;
            nc[35] = nc[75] = 0;
            return 1;
        };
        // 25: 全中
        f[25] = (o, s, nc) => {
            for (let suit = 0; suit < 3; ++suit) {
                for (let r = 0; r < 9; ++r) {
                    if (r !== 3 && r !== 4 && r !== 5 && s.tileCounts[suit * 9 + r] !== 0) return 0;
                }
            }
            for (let i = 27; i < 34; ++i) if (s.tileCounts[i] !== 0) return 0;
            nc[67] = nc[75] = 0;
            return 1;
        };
        // 26: 全小
        f[26] = (o, s, nc) => {
            for (let suit = 0; suit < 3; ++suit) for (let r = 3; r <= 8; ++r) if (s.tileCounts[suit * 9 + r] !== 0) return 0;
            for (let i = 27; i < 34; ++i) if (s.tileCounts[i] !== 0) return 0;
            nc[36] = nc[75] = 0;
            return 1;
        };
        // 27: 青龙
        f[27] = (o, s, nc) => {
            let suit = 0;
            while (suit < 3 && s.tilesPerSuit[suit] < 9) ++suit;
            if (suit === 3) return 0;
            const cf = s.chiFirstCount[suit];
            if (cf[0] >= 1 && cf[3] >= 1 && cf[6] >= 1) {
                nc[70] = nc[71] = nc[93] = 0;
                return 1;
            }
            return 0;
        };
        // 28: 三色双龙会
        f[28] = (o, s, nc, res) => {
            if (s.chiCount !== 4) return 0;
            const pair = res.melds[4].tiles[0];
            if (pair.rank !== 4 || s.tilesPerSuit[pair.suit] !== 2) return 0;
            for (let suit = 0; suit < 3; ++suit) {
                if (suit === pair.suit) continue;
                if (s.chiFirstCount[suit][0] !== 1 || s.chiFirstCount[suit][6] !== 1) return 0;
            }
            nc[69] = nc[71] = nc[75] = nc[62] = 0;
            return 1;
        };
        // 29: 一色三步高
        f[29] = (o, s) => {
            let suit = 0;
            while (suit < 3 && s.tilesPerSuit[suit] < 9) ++suit;
            if (suit === 3) return 0;
            const cf = s.chiFirstCount[suit];
            for (let r = 0; r < 5; ++r) {
                if (!cf[r]) continue;
                if (cf[r + 1] && cf[r + 2]) return 1;
                if (r < 3 && cf[r + 2] && cf[r + 4]) return 1;
            }
            return 0;
        };
        // 30: 全带五 (0x44d530: uses hardcoded 5-meld slots [ebp+0x1a8], fails on mode 5..7)
        f[30] = (o, s, nc, res) => {
            if (res.mode === 5 || res.mode === 6 || res.mode === 7) return 0;
            for (let i = 0; i < res.melds.length; ++i) {
                const meld = res.melds[i];
                let ok = false;
                for (let k = 0; k < meld.tiles.length; ++k) {
                    if (meld.tiles[k].rank === 4) { ok = true; break; }
                }
                if (!ok) return 0;
            }
            nc[67] = nc[75] = 0;
            return 1;
        };
        // 31: 三同刻
        f[31] = (o, s, nc) => {
            for (let r = 0; r <= 8; ++r) {
                if (s.pungRankCount[0][r] && s.pungRankCount[1][r] && s.pungRankCount[2][r]) {
                    nc[64] = 0;
                    return 1;
                }
            }
            return 0;
        };
        // 32: 三暗刻
        f[32] = (o, s, nc, res) => {
            const inp = o.input;
            let cnt = 0;
            const winId = inp.handTiles[0].id;
            const isZimo = !!(inp.flags & OURGAME_FLAG.ZIMO);
            for (let i = inp.openMelds.length; i < res.melds.length; ++i) {
                const m = res.melds[i];
                if (m.type === OURGAME_MELD.PUNG) {
                    if (isZimo || (m.tiles[0].id !== winId && m.tiles[1].id !== winId && m.tiles[2].id !== winId)) ++cnt;
                }
            }
            cnt += inp.anGangCount;
            if (cnt < 3) return 0;
            nc[65] = 0;
            return 1;
        };
        // 33: 全不靠
        f[33] = (o, s, nc) => { nc[50] = nc[55] = nc[78] = nc[61] = 0; return 1; };
        // 34: 组合龙
        f[34] = (o, s, nc, res) => {
            if (res.mode !== 7) return 1;
            let honors = 0;
            for (let i = 0; i < res.handTiles.length; ++i) if (res.handTiles[i].suit >= 3) ++honors;
            return honors <= 5 ? 1 : 0;
        };
        // 35: 大于五
        f[35] = (o, s, nc) => {
            for (let suit = 0; suit < 3; ++suit) for (let r = 0; r < 5; ++r) if (s.tileCounts[suit * 9 + r] !== 0) return 0;
            for (let i = 27; i < 34; ++i) if (s.tileCounts[i] !== 0) return 0;
            nc[75] = 0;
            return 1;
        };
        // 36: 小于五
        f[36] = (o, s, nc) => {
            for (let suit = 0; suit < 3; ++suit) for (let r = 4; r <= 8; ++r) if (s.tileCounts[suit * 9 + r] !== 0) return 0;
            for (let i = 27; i < 34; ++i) if (s.tileCounts[i] !== 0) return 0;
            nc[75] = 0;
            return 1;
        };
        // 37: 三风刻
        f[37] = (o, s, nc, res) => {
            let cnt = 0;
            for (let i = 0; i < res.melds.length - 1; ++i) if (res.melds[i].tiles[0].suit === 3) ++cnt;
            return cnt === 3 ? 1 : 0;
        };
        // 38: 花龙
        f[38] = (o, s, nc) => {
            for (let i = 0; i < 3; ++i) {
                if (!s.chiFirstCount[i][0]) continue;
                const s1 = (i + 1) % 3, s2 = (i + 2) % 3;
                if ((s.chiFirstCount[s1][3] && s.chiFirstCount[s2][6]) || (s.chiFirstCount[s2][3] && s.chiFirstCount[s1][6])) {
                    nc[93] = 0;
                    return 1;
                }
            }
            return 0;
        };
        // 39: 推不倒
        f[39] = (o, s, nc) => {
            const allow = new Int32Array(34);
            for (const idx of [10, 12, 13, 14, 16, 17, 18, 19, 20, 21, 22, 25, 26]) allow[idx] = 8;
            allow[33] = 4;
            for (let i = 0; i < 34; ++i) if (s.tileCounts[i] > allow[i]) return 0;
            nc[74] = 0;
            return 1;
        };
        // 40: 三色三同顺
        f[40] = (o, s) => {
            for (let r = 0; r < 7; ++r) {
                if (s.chiFirstCount[0][r] && s.chiFirstCount[1][r] && s.chiFirstCount[2][r]) return 1;
            }
            return 0;
        };
        // 41: 三色三节高 (exact 0x44d9a0: looks for suit with tilesPerSuit === 3 or 4)
        f[41] = (o, s, nc) => {
            let suit = 0;
            while (suit < 3) {
                const cnt = s.tilesPerSuit[suit];
                if (cnt === 3 || cnt === 4) break;
                if (cnt === 0) return 0;
                ++suit;
            }
            if (suit === 3) return 0;
            const s1 = (suit + 1) % 3, s2 = (suit + 2) % 3;
            let r = 0;
            while (r <= 8 && s.pungRankCount[suit][r] === 0) ++r;
            if (r > 8) return 0;
            const pairs = [];
            if (r + 2 <= 8) pairs.push([r + 1, r + 2]);
            if (r - 1 >= 0 && r + 1 <= 8) pairs.push([r - 1, r + 1]);
            if (r - 2 >= 0) pairs.push([r - 2, r - 1]);
            for (const [a, b] of pairs) {
                if ((s.pungRankCount[s1][a] && s.pungRankCount[s2][b]) || (s.pungRankCount[s2][a] && s.pungRankCount[s1][b])) {
                    nc[91] = 0;
                    return 1;
                }
            }
            return 0;
        };
        f[42] = () => 0;
        f[43] = () => 0;
        f[44] = () => 0;
        // 45: 杠上开花
        f[45] = (o, s, nc) => {
            if (!(o.input.flags & OURGAME_FLAG.KONG_DRAW)) return 0;
            nc[79] = 0;
            return 1;
        };
        // 46: 抢杠和
        f[46] = (o, s, nc) => {
            if (!(o.input.flags & OURGAME_FLAG.ROB_KONG)) return 0;
            nc[57] = 0;
            return 1;
        };
        f[47] = () => 1; // 碰碰和 (filtered by mode4)
        f[48] = () => 1; // 混一色 (filtered by color2)
        // 49: 三色三步高 (exact 0x44dbc0: looks for suit with tilesPerSuit === 3)
        f[49] = (o, s, nc) => {
            let suit = 0;
            while (suit < 3) {
                const cnt = s.tilesPerSuit[suit];
                if (cnt === 3) break;
                if (cnt === 0) return 0;
                ++suit;
            }
            if (suit === 3) return 0;
            const s1 = (suit + 1) % 3, s2 = (suit + 2) % 3;
            let r = 0;
            while (r <= 6 && s.chiFirstCount[suit][r] === 0) ++r;
            if (r > 6) return 0;
            const pairs = [];
            if (r + 2 <= 6) pairs.push([r + 1, r + 2]);
            if (r - 1 >= 0 && r + 1 <= 6) pairs.push([r - 1, r + 1]);
            if (r - 2 >= 0) pairs.push([r - 2, r - 1]);
            for (const [a, b] of pairs) {
                if ((s.chiFirstCount[s1][a] && s.chiFirstCount[s2][b]) || (s.chiFirstCount[s2][a] && s.chiFirstCount[s1][b])) {
                    nc[94] = 0;
                    return 1;
                }
            }
            return 0;
        };
        f[50] = () => 1; // 五门齐 (filtered by color5)
        // 51: 全求人
        f[51] = (o, s, nc) => {
            const inp = o.input;
            if (inp.openMelds.length !== 4 || inp.anGangCount !== 0 || (inp.flags & OURGAME_FLAG.ZIMO)) return 0;
            nc[78] = 0;
            return 1;
        };
        // 52: 双暗杠
        f[52] = (o, s, nc) => { if (o.input.anGangCount !== 2) return 0; nc[65] = 0; return 1; };
        // 53: 双箭刻
        f[53] = (o, s, nc) => {
            if (s.pungRankCount[4][0] + s.pungRankCount[4][1] + s.pungRankCount[4][2] !== 2) return 0;
            nc[58] = 0;
            return 1;
        };
        // 54: 全带幺 (0x44ddf0: uses hardcoded 5-meld slots [ebp+0x1a8])
        f[54] = (o, s, nc, res) => {
            if (res.mode === 5 || res.mode === 6 || res.mode === 7) return 0;
            for (let i = 0; i < res.melds.length; ++i) {
                const m = res.melds[i];
                const nCheck = m.type === OURGAME_MELD.CHI ? 3 : 1;
                let ok = false;
                for (let k = 0; k < nCheck; ++k) {
                    const t = m.tiles[k];
                    if (t.suit >= 3 || t.rank === 0 || t.rank === 8) { ok = true; break; }
                }
                if (!ok) return 0;
            }
            return 1;
        };
        // 55: 不求人
        f[55] = (o, s, nc) => {
            const inp = o.input;
            if (inp.openMelds.length !== inp.anGangCount || !(inp.flags & OURGAME_FLAG.ZIMO)) return 0;
            nc[61] = nc[79] = 0;
            return 1;
        };
        // 56: 双明杠
        f[56] = (o, s, nc) => { if (o.input.mingGangCount !== 2) return 0; nc[73] = 0; return 1; };
        // 57: 和绝张
        f[57] = (o) => (o.input.flags & OURGAME_FLAG.JUE_ZHANG) >> 2;
        // 58: 箭刻
        f[58] = (o, s) => (s.pungRankCount[4][0] || s.pungRankCount[4][1] || s.pungRankCount[4][2]) ? 1 : 0;
        // 59: 圈风刻
        f[59] = (o, s) => s.pungRankCount[3][(o.input.roundWindBits >> 4) & 0xf] !== 0 ? 1 : 0;
        // 60: 门风刻
        f[60] = (o, s) => s.pungRankCount[3][(o.input.seatWindBits >> 4) & 0xf] !== 0 ? 1 : 0;
        // 61: 门前清
        f[61] = (o) => (o.input.openMelds.length === o.input.anGangCount) ? 1 : 0;
        // 62: 平和
        f[62] = (o, s, nc, res) => {
            for (let i = 27; i < 34; ++i) if (s.tileCounts[i] !== 0) return 0;
            for (let i = 0; i < res.melds.length; ++i) if (res.melds[i].type === OURGAME_MELD.PUNG) return 0;
            nc[75] = 0;
            return 1;
        };
        // 63: 四归一
        f[63] = (o, s) => {
            let cnt = 0;
            for (let i = 0; i < 34; ++i) if (s.tileCounts[i] >= 4) ++cnt;
            return cnt - o.input.anGangCount - o.input.mingGangCount;
        };
        // 64: 双同刻
        f[64] = (o, s, nc) => {
            let cnt = 0;
            for (let r = 0; r < 9; ++r) {
                if (s.pungRankCount[0][r] + s.pungRankCount[1][r] + s.pungRankCount[2][r] >= 2) ++cnt;
            }
            if (cnt > 0) nc[64] = 0;
            return cnt;
        };
        // 65: 双暗刻
        f[65] = (o, s, nc, res) => {
            const inp = o.input;
            let cnt = 0;
            const winId = inp.handTiles[0].id;
            const isZimo = !!(inp.flags & OURGAME_FLAG.ZIMO);
            for (let i = inp.openMelds.length; i < res.melds.length; ++i) {
                const m = res.melds[i];
                if (m.type === OURGAME_MELD.PUNG) {
                    if (isZimo || (m.tiles[0].id !== winId && m.tiles[1].id !== winId && m.tiles[2].id !== winId)) ++cnt;
                }
            }
            return (cnt + inp.anGangCount === 2) ? 1 : 0;
        };
        // 66: 暗杠
        f[66] = (o) => o.input.anGangCount === 1 ? 1 : 0;
        // 67: 断幺九
        f[67] = (o, s, nc) => {
            for (let suit = 0; suit < 3; ++suit) {
                if (s.tileCounts[suit * 9] !== 0 || s.tileCounts[suit * 9 + 8] !== 0) return 0;
            }
            if (s.tilesPerSuit[3] !== 0 || s.tilesPerSuit[4] !== 0) return 0;
            nc[75] = 0;
            return 1;
        };
        // 68: 一般高
        f[68] = (o, s) => {
            let cnt = 0;
            for (let suit = 0; suit < 3; ++suit) for (let r = 0; r < 7; ++r) if (s.chiFirstCount[suit][r] === 2) ++cnt;
            return cnt;
        };
        // 69: 喜相逢
        f[69] = (o, s) => {
            let cnt = 0;
            for (let r = 0; r < 7; ++r) {
                const n = (s.chiFirstCount[0][r] ? 1 : 0) + (s.chiFirstCount[1][r] ? 1 : 0) + (s.chiFirstCount[2][r] ? 1 : 0);
                if (n === 2) ++cnt;
            }
            return cnt;
        };
        // 70: 连六
        f[70] = (o, s) => {
            let cnt = 0;
            for (let suit = 0; suit < 3; ++suit) {
                for (let r = 0; r <= 3; ++r) if (s.chiFirstCount[suit][r] && s.chiFirstCount[suit][r + 3]) ++cnt;
            }
            return cnt;
        };
        // 71: 老少配
        f[71] = (o, s) => {
            let cnt = 0;
            for (let suit = 0; suit < 3; ++suit) if (s.chiFirstCount[suit][0] && s.chiFirstCount[suit][6]) ++cnt;
            return cnt;
        };
        // 72: 幺九刻
        f[72] = (o, s, nc, res) => {
            let cnt = 0;
            for (let suit = 0; suit < 3; ++suit) cnt += s.pungRankCount[suit][0] + s.pungRankCount[suit][8];
            let windPungs = 0;
            for (let i = 0; i < res.melds.length - 1; ++i) if (res.melds[i].tiles[0].suit === 3) ++windPungs;
            if (windPungs >= 3) return cnt;
            const rw = (o.input.roundWindBits >> 4) & 0xf;
            const sw = (o.input.seatWindBits >> 4) & 0xf;
            for (let w = 0; w < 4; ++w) {
                if (w !== rw && w !== sw) cnt += s.pungRankCount[3][w];
            }
            return cnt;
        };
        // 73: 明杠
        f[73] = (o) => o.input.mingGangCount === 1 ? 1 : 0;
        // 74: 缺一门
        f[74] = (o, s) => {
            let empty = 0;
            for (let suit = 0; suit < 3; ++suit) if (s.tilesPerSuit[suit] === 0) ++empty;
            return empty === 1 ? 1 : 0;
        };
        // 75: 无字
        f[75] = (o, s) => (s.tilesPerSuit[3] + s.tilesPerSuit[4]) === 0 ? 1 : 0;
        // 76: 边张
        f[76] = (o, s, nc, res) => {
            if (o.input.flags & OURGAME_FLAG.TIAN_HU) return 0;
            const found = findMeldOfWinTile(o.input.handTiles[0].id, res.melds);
            if (!found || res.melds[found.meldIdx].type !== OURGAME_MELD.CHI) return 0;
            let checkChiRank;
            if (found.rank === 2 && found.pos === 2) checkChiRank = 2;
            else if (found.rank === 6 && found.pos === 0) checkChiRank = 4;
            else return 0;
            for (let i = res.openMeldCount; i < res.melds.length - 1; ++i) {
                const m = res.melds[i];
                if (m.type === OURGAME_MELD.CHI && m.tiles[0].suit === found.suit && m.tiles[0].rank === checkChiRank) return 0;
            }
            nc[77] = nc[78] = 0;
            return 1;
        };
        // 77: 坎张
        f[77] = (o, s, nc, res) => {
            if (o.input.flags & OURGAME_FLAG.TIAN_HU) return 0;
            const found = findMeldOfWinTile(o.input.handTiles[0].id, res.melds);
            if (!found || res.melds[found.meldIdx].type !== OURGAME_MELD.CHI || found.pos !== 1) return 0;
            const r = found.rank;
            let a, b;
            if (r >= 2 && r <= 6) { a = r - 2; b = r; }
            else if (r === 1) { a = 1; b = 1; }
            else if (r === 7) { a = 5; b = 5; }
            else return 0;
            for (let i = res.openMeldCount; i < res.melds.length - 1; ++i) {
                const m = res.melds[i];
                if (m.type === OURGAME_MELD.CHI && m.tiles[0].suit === found.suit && (m.tiles[0].rank === a || m.tiles[0].rank === b)) return 0;
            }
            nc[76] = nc[78] = 0;
            return 1;
        };
        // 78: 单钓将
        f[78] = (o, s, nc, res) => {
            if (o.input.flags & OURGAME_FLAG.TIAN_HU) return 0;
            const winId = o.input.handTiles[0].id;
            return (winId === res.melds[4].tiles[0].id || winId === res.melds[4].tiles[1].id) ? 1 : 0;
        };
        f[79] = () => 0;
        f[80] = () => 0;
        // 81: 四方大发财
        f[81] = (o, s, nc) => {
            for (let i = 0; i < 4; ++i) if (s.pungRankCount[3][i] !== 1) return 0;
            if (s.tileCounts[32] !== 2) return 0;
            nc[0] = nc[8] = nc[10] = nc[59] = nc[60] = nc[37] = nc[47] = nc[17] = nc[54] = nc[72] = 0;
            return 1;
        };
        f[82] = f[83] = f[84] = () => 0;
        // 85: 混杠
        f[85] = (o) => {
            if (o.input.anGangCount + o.input.mingGangCount === 0) return 0;
            for (let i = 0; i < o.input.openMelds.length; ++i) {
                if (isWildcard(o, o.input.openMelds[i].tiles[0])) return 1;
            }
            return 0;
        };
        // 86: 八仙过海
        f[86] = (o) => o.input.flowers.length === 8 ? 1 : 0;
        f[87] = f[88] = () => 0;
        // 89: 混四节
        f[89] = (o, s, nc) => {
            let r0 = 0;
            while (r0 < 6) {
                if (s.pungRankCount[0][r0] === 1 || s.pungRankCount[1][r0] === 1 || s.pungRankCount[2][r0] === 1) break;
                ++r0;
            }
            if (r0 === 6) return 0;
            let sum = 0;
            for (let k = 0; k < 4; ++k) {
                const v = (s.pungRankCount[2][r0 + k] << 8) + (s.pungRankCount[1][r0 + k] << 4) + s.pungRankCount[0][r0 + k];
                if (v === 0) return 0;
                sum += v;
            }
            if (!(sum & 0xf00) || !(sum & 0x0f0) || !(sum & 0x00f)) return 0;
            nc[91] = 0;
            return 1;
        };
        // 90: 混四步
        f[90] = (o, s, nc) => {
            let r0 = 0;
            while (r0 < 4) {
                if (s.chiFirstCount[0][r0] === 1 || s.chiFirstCount[1][r0] === 1 || s.chiFirstCount[2][r0] === 1) break;
                ++r0;
            }
            if (r0 === 4) return 0;
            let sum = 0;
            for (let k = 0; k < 4; ++k) {
                const v = (s.chiFirstCount[2][r0 + k] << 8) + (s.chiFirstCount[1][r0 + k] << 4) + s.chiFirstCount[0][r0 + k];
                if (v === 0) return 0;
                sum += v;
            }
            if (!(sum & 0xf00) || !(sum & 0x0f0) || !(sum & 0x00f)) return 0;
            nc[94] = 0;
            return 1;
        };
        // 91: 混三节
        f[91] = (o, s, nc, res) => {
            if (res.fanCounts[14] || res.fanCounts[23] || res.fanCounts[41]) return 0;
            for (let r = 0; r < 7; ++r) {
                const a = s.pungRankCount[0][r] || s.pungRankCount[1][r] || s.pungRankCount[2][r];
                const b = s.pungRankCount[0][r + 1] || s.pungRankCount[1][r + 1] || s.pungRankCount[2][r + 1];
                const c = s.pungRankCount[0][r + 2] || s.pungRankCount[1][r + 2] || s.pungRankCount[2][r + 2];
                if (a && b && c) return 1;
            }
            return 0;
        };
        // 92: 无混
        f[92] = (o) => {
            for (let i = 0; i < o.input.handTiles.length; ++i) if (isWildcard(o, o.input.handTiles[i])) return 0;
            return 1;
        };
        // 93: 混龙
        f[93] = (o, s) => {
            if (s.chiFirstCount[0][0] + s.chiFirstCount[1][0] + s.chiFirstCount[2][0] === 0) return 0;
            if (s.chiFirstCount[0][3] + s.chiFirstCount[1][3] + s.chiFirstCount[2][3] === 0) return 0;
            if (s.chiFirstCount[0][6] + s.chiFirstCount[1][6] + s.chiFirstCount[2][6] === 0) return 0;
            return 1;
        };
        // 94: 混三步
        f[94] = (o, s, nc, res) => {
            if (res.fanCounts[49] || res.fanCounts[29]) return 0;
            for (let r = 0; r < 5; ++r) {
                const a = s.chiFirstCount[0][r] || s.chiFirstCount[1][r] || s.chiFirstCount[2][r];
                const b = s.chiFirstCount[0][r + 1] || s.chiFirstCount[1][r + 1] || s.chiFirstCount[2][r + 1];
                const c = s.chiFirstCount[0][r + 2] || s.chiFirstCount[1][r + 2] || s.chiFirstCount[2][r + 2];
                if (a && b && c) return 1;
            }
            return 0;
        };
        // 95: 立直
        f[95] = (o) => ((o.input.flags & OURGAME_FLAG.LI_ZHI) && o.input.openMelds.length === 0) ? 1 : 0;
        // 96: 二五八将
        f[96] = (o, s, nc, res) => {
            const p = res.melds[4].tiles[0];
            if (p.suit >= 3) return 0;
            return (p.rank === 1 || p.rank === 4 || p.rank === 7) ? 1 : 0;
        };
        // 97: 梅兰竹菊
        f[97] = (o) => {
            let cnt = 0;
            for (const fl of o.input.flowers) if (fl.suit === 5) ++cnt;
            return cnt === 4 ? 1 : 0;
        };
        // 98: 春夏秋冬
        f[98] = (o) => {
            let cnt = 0;
            for (const fl of o.input.flowers) if (fl.suit === 6) ++cnt;
            return cnt === 4 ? 1 : 0;
        };
        // 99: 季花
        f[99] = (o) => {
            const sw = (o.input.seatWindBits >> 4) & 0xf;
            let cnt = 0;
            for (const fl of o.input.flowers) if (fl.rank === sw) ++cnt;
            return cnt;
        };
        // 100: 么九头
        f[100] = (o, s, nc, res) => {
            const p = res.melds[4].tiles[0];
            if (p.suit >= 3) return 0;
            return (p.rank === 0 || p.rank === 8) ? 1 : 0;
        };

        return f;
    }

    const CHECK_FNS = createCheckFns();

    // 0x44a5d0: Score a candidate decomposition (res); mutates res.{totalScore, fanCounts}
    // Returns 0 if valid (>= minFan), 1 if below minFan
    function calcResultScore(obj, res) {
        const inp = obj.input;
        res.totalScore = 0;
        res.fanCounts.fill(0);
        const nc = new Uint8Array(128).fill(1);
        const stats = fillStats(res);
        const { mode, color } = calcModeAndColor(res, stats);
        const list = FANS_DAT[mode][color];

        for (let i = 0; i < list.length; ++i) {
            const fanId = list[i];
            if (!obj.ext && fanId > 80) continue;
            if (!nc[fanId]) continue;
            const fn = CHECK_FNS[fanId];
            if (!fn) continue;
            const cnt = fn(obj, stats, nc, res);
            if (cnt) {
                res.fanCounts[fanId] = cnt;
                res.totalScore += OURGAME_FAN_SPECS[fanId][2] * cnt;
            }
        }

        const addFan = (fanId, cnt = 1) => {
            res.fanCounts[fanId] = cnt;
            res.totalScore += OURGAME_FAN_SPECS[fanId][2] * cnt;
        };
        const subFan = (fanId) => {
            if (res.fanCounts[fanId]) {
                res.totalScore -= OURGAME_FAN_SPECS[fanId][2] * res.fanCounts[fanId];
                res.fanCounts[fanId] = 0;
            }
        };

        if (inp.flags & OURGAME_FLAG.LAST_TILE) {
            if (inp.flags & OURGAME_FLAG.ZIMO) {
                addFan(43);
                nc[79] = 0;
            } else {
                addFan(44);
            }
        }
        if (inp.flags & OURGAME_FLAG.KONG_DRAW) {
            addFan(45);
            nc[79] = 0;
        }
        if (inp.flags & OURGAME_FLAG.ROB_KONG) {
            addFan(46);
            nc[57] = 0;
        }
        if (nc[57] && (inp.flags & OURGAME_FLAG.JUE_ZHANG)) addFan(57);
        if (nc[79] && (inp.flags & OURGAME_FLAG.ZIMO)) addFan(79);

        if (obj.ext) {
            if (inp.flags & OURGAME_FLAG.TIAN_HU) {
                addFan(82);
                nc[88] = 0;
                subFan(79);
                subFan(55);
            }
            if (inp.flags & OURGAME_FLAG.DI_HU) {
                addFan(83);
                subFan(79);
                subFan(55);
            }
            if (inp.flags & OURGAME_FLAG.REN_HU) addFan(84);
            if (nc[88] && (inp.flags & OURGAME_FLAG.TIAN_TING)) addFan(88);
            if (res.fanCounts[88] || res.fanCounts[82] || res.fanCounts[83] || res.fanCounts[84]) {
                subFan(61);
            }
            if (CHECK_FNS[86](obj, stats, nc, res)) addFan(86);
            if (inp.flags & OURGAME_FLAG.QI_QIANG_YI) addFan(87);
            if (CHECK_FNS[85](obj, stats, nc, res)) addFan(85);
            if (res.mode === 0 || res.mode === 8) {
                if (CHECK_FNS[96](obj, stats, nc, res)) addFan(96);
                if (nc[100] && CHECK_FNS[100](obj, stats, nc, res)) addFan(100);
            }
        }

        if (res.totalScore === 0) addFan(42);
        if (res.totalScore < inp.minFan) return 1;

        if (inp.flowers.length > 0) addFan(80, inp.flowers.length);
        if (obj.ext) {
            if (obj.wildcardMode !== 0 && CHECK_FNS[92](obj, stats, nc, res)) addFan(92);
            if (CHECK_FNS[95](obj, stats, nc, res)) addFan(95);
            if (CHECK_FNS[98](obj, stats, nc, res)) addFan(98);
            if (CHECK_FNS[97](obj, stats, nc, res)) addFan(97);
            const jf = CHECK_FNS[99](obj, stats, nc, res);
            if (jf !== 0) addFan(99, jf);
        }
        return 0;
    }

    function newResult(inp) {
        return {
            totalScore: 0,
            fanCounts: new Int32Array(101),
            mode: 0,
            melds: inp.openMelds.map((m) => makeMeld(m.type, m.tiles)),
            handTiles: [],
            openMeldCount: inp.openMelds.length,
        };
    }

    function commitBest(best, cand) {
        if (cand.totalScore > best.totalScore) {
            best.totalScore = cand.totalScore;
            best.fanCounts.set(cand.fanCounts);
            best.mode = cand.mode;
            best.melds = cand.melds.map((m) => makeMeld(m.type, m.tiles));
            best.handTiles = cand.handTiles.slice();
            best.openMeldCount = cand.openMeldCount;
        }
    }

    // Standard decomposer + wildcard handler (0x44bb00 + 0x44a3e0)
    // Decomposes remaining handTiles (sorted non-wild first, wildcards at end) into `needMelds` + 1 pair
    function tryStandardDecompose(obj, sortedHand, baseMelds, needMelds, best, resMode = 0) {
        const wilds = [];
        const regulars = [];
        for (const t of sortedHand) {
            if (isWildcard(obj, t)) wilds.push(t);
            else regulars.push(t);
        }

        // Expand any wild pair or WILD3 meld placeholders, then score
        const scoreSolved = (melds, wildPairIndices, wild3Indices) => {
            const pairChoices = wildPairIndices ? ALL_34_TILES : [null];
            for (const pc of pairChoices) {
                const pairMeld = melds[melds.length - 1];
                if (pc) {
                    pairMeld.tiles[0] = makeTile(pc.suit, pc.rank);
                    pairMeld.tiles[1] = makeTile(pc.suit, pc.rank);
                }
                const expandWild3 = (wi) => {
                    if (wi === wild3Indices.length) {
                        const cand = newResult(obj.input);
                        cand.mode = resMode;
                        cand.melds = melds;
                        calcResultScore(obj, cand);
                        commitBest(best, cand);
                        return;
                    }
                    const m = melds[wild3Indices[wi]];
                    for (let s = 0; s < 3; ++s) {
                        for (let r = 0; r < 7; ++r) {
                            m.type = OURGAME_MELD.CHI;
                            m.tiles[0] = makeTile(s, r);
                            m.tiles[1] = makeTile(s, r + 1);
                            m.tiles[2] = makeTile(s, r + 2);
                            expandWild3(wi + 1);
                        }
                    }
                    for (const t of ALL_34_TILES) {
                        m.type = OURGAME_MELD.PUNG;
                        m.tiles[0] = makeTile(t.suit, t.rank);
                        m.tiles[1] = makeTile(t.suit, t.rank);
                        m.tiles[2] = makeTile(t.suit, t.rank);
                        expandWild3(wi + 1);
                    }
                };
                expandWild3(0);
            }
        };

        // Group regular tiles by linear idx 0..33; put winTile LAST in its bucket so pop() prioritizes winTile in pair/first meld
        const buckets = Array.from({ length: 34 }, () => []);
        for (let i = regulars.length - 1; i >= 0; --i) {
            const t = regulars[i];
            buckets[linearTileIdx(t.suit, t.rank)].push(t);
        }
        const remWild = wilds.slice();

        const meldPool = []; // built melds before adding pair at end

        const takeIdx = (idx) => buckets[idx].pop();
        const giveIdx = (idx, t) => buckets[idx].push(t);
        const takeOneOrWild = (idx) => {
            if (buckets[idx].length > 0) return { tile: buckets[idx].pop(), fromWild: false };
            if (remWild.length > 0) return { tile: makeTile(idx < 27 ? Math.floor(idx / 9) : idx < 31 ? 3 : 4, idx < 27 ? idx % 9 : idx < 31 ? idx - 27 : idx - 31), wild: remWild.pop(), fromWild: true };
            return null;
        };
        const undoTake = (idx, res) => {
            if (res.fromWild) remWild.push(res.wild);
            else buckets[idx].push(res.tile);
        };

        let foundAny = false;
        const winId = obj.input.handTiles[0].id;
        const winIdx = linearTileIdx(obj.input.handTiles[0].suit, obj.input.handTiles[0].rank);

        const solveRecursive = (firstIdx, curPair, wildUsedInPair, needCount) => {
            if (meldPool.length === needCount) {
                foundAny = true;
                const finalMelds = baseMelds.concat(meldPool, [curPair]);
                const wild3Idx = [];
                for (let k = baseMelds.length; k < finalMelds.length - 1; ++k) {
                    if (finalMelds[k].isWild3) wild3Idx.push(k);
                }
                scoreSolved(finalMelds, wildUsedInPair === 2, wild3Idx);
                return;
            }
            while (firstIdx < 34 && buckets[firstIdx].length === 0) ++firstIdx;
            if (firstIdx === 34) {
                const wild3 = [];
                while (remWild.length >= 3) {
                    const m = { type: OURGAME_MELD.PUNG, tiles: [remWild.pop(), remWild.pop(), remWild.pop()], isWild3: true };
                    wild3.push(m);
                    meldPool.push(m);
                }
                if (meldPool.length === needCount && remWild.length === 0) {
                    solveRecursive(34, curPair, wildUsedInPair, needCount);
                }
                for (const m of wild3) {
                    meldPool.pop();
                    remWild.push(...m.tiles);
                }
                return;
            }

            const cnt = buckets[firstIdx].length;
            const t0 = buckets[firstIdx][cnt - 1];
            const suit = t0.suit;
            const rank = t0.rank;

            // Try Pung using firstIdx (0, 1, or 2 wildcards)
            if (cnt >= 3) {
                const a = takeIdx(firstIdx), b = takeIdx(firstIdx), c = takeIdx(firstIdx);
                meldPool.push(makeMeld(OURGAME_MELD.PUNG, [a, b, c]));
                solveRecursive(firstIdx, curPair, wildUsedInPair, needCount);
                meldPool.pop();
                giveIdx(firstIdx, c); giveIdx(firstIdx, b); giveIdx(firstIdx, a);
            } else if (cnt === 2 && remWild.length >= 1) {
                const a = takeIdx(firstIdx), b = takeIdx(firstIdx), w = remWild.pop();
                meldPool.push(makeMeld(OURGAME_MELD.PUNG, [a, b, makeTile(suit, rank, w.id & 0xf)]));
                solveRecursive(firstIdx, curPair, wildUsedInPair, needCount);
                meldPool.pop();
                remWild.push(w);
                giveIdx(firstIdx, b); giveIdx(firstIdx, a);
            } else if (cnt === 1 && remWild.length >= 2) {
                const a = takeIdx(firstIdx), w1 = remWild.pop(), w2 = remWild.pop();
                meldPool.push(makeMeld(OURGAME_MELD.PUNG, [a, makeTile(suit, rank, w1.id & 0xf), makeTile(suit, rank, w2.id & 0xf)]));
                solveRecursive(firstIdx, curPair, wildUsedInPair, needCount);
                meldPool.pop();
                remWild.push(w2, w1);
                giveIdx(firstIdx, a);
            }

            // Try Chi starting at firstIdx (or containing firstIdx when wildcards can fill earlier/later)
            if (suit < 3) {
                if (rank <= 6) {
                    const a = takeIdx(firstIdx);
                    const b = takeOneOrWild(firstIdx + 1);
                    if (b) {
                        const c = takeOneOrWild(firstIdx + 2);
                        if (c) {
                            meldPool.push(makeMeld(OURGAME_MELD.CHI, [a, b.tile, c.tile]));
                            solveRecursive(firstIdx, curPair, wildUsedInPair, needCount);
                            meldPool.pop();
                            undoTake(firstIdx + 2, c);
                        }
                        undoTake(firstIdx + 1, b);
                    }
                    giveIdx(firstIdx, a);
                }
                if (rank >= 1 && rank <= 7 && buckets[firstIdx - 1].length === 0 && remWild.length >= 1) {
                    const a = takeIdx(firstIdx);
                    const w = remWild.pop();
                    const b = takeOneOrWild(firstIdx + 1);
                    if (b) {
                        meldPool.push(makeMeld(OURGAME_MELD.CHI, [makeTile(suit, rank - 1), a, b.tile]));
                        solveRecursive(firstIdx, curPair, wildUsedInPair, needCount);
                        meldPool.pop();
                        undoTake(firstIdx + 1, b);
                    }
                    remWild.push(w);
                    giveIdx(firstIdx, a);
                }
                if (rank >= 2 && buckets[firstIdx - 2].length === 0 && buckets[firstIdx - 1].length === 0 && remWild.length >= 2) {
                    const a = takeIdx(firstIdx);
                    const w1 = remWild.pop(), w2 = remWild.pop();
                    meldPool.push(makeMeld(OURGAME_MELD.CHI, [makeTile(suit, rank - 2), makeTile(suit, rank - 1), a]));
                    solveRecursive(firstIdx, curPair, wildUsedInPair, needCount);
                    meldPool.pop();
                    remWild.push(w2, w1);
                    giveIdx(firstIdx, a);
                }
            }
        };

        const runPairSearch = () => {
            for (let i = 0; i < 34; ++i) {
                if (buckets[i].length >= 2) {
                    const p1 = takeIdx(i), p2 = takeIdx(i);
                    solveRecursive(0, makeMeld(OURGAME_MELD.PAIR, [p1, p2]), 0, needMelds);
                    giveIdx(i, p2); giveIdx(i, p1);
                }
                if (buckets[i].length >= 1 && remWild.length >= 1) {
                    const p1 = takeIdx(i), w = remWild.pop();
                    solveRecursive(0, makeMeld(OURGAME_MELD.PAIR, [p1, makeTile(p1.suit, p1.rank, w.id & 0xf)]), 1, needMelds);
                    remWild.push(w);
                    giveIdx(i, p1);
                }
            }
            if (remWild.length >= 2) {
                const w1 = remWild.pop(), w2 = remWild.pop();
                solveRecursive(0, makeMeld(OURGAME_MELD.PAIR, [w1, w2]), 2, needMelds);
                remWild.push(w2, w1);
            }
        };

        // Single pass matching C++ sortTiles order (winTile at top of stack -> prioritized into pair / first meld)
        runPairSearch();
        return foundAny;
    }

    // 0x44b350: Mode 5 (Seven Pairs)
    function tryMode5(obj, sortedHand, best) {
        if (sortedHand.length !== 14 || obj.input.openMelds.length !== 0) return;
        const counts = new Int32Array(34);
        const wilds = [];
        const regulars = [];
        for (const t of sortedHand) {
            if (isWildcard(obj, t)) wilds.push(t);
            else {
                ++counts[linearTileIdx(t.suit, t.rank)];
                regulars.push(t);
            }
        }
        let needWild = 0;
        for (let i = 0; i < 34; ++i) needWild += counts[i] % 2;
        if (needWild > wilds.length || (wilds.length - needWild) % 2 !== 0) return;

        // Fill odd slots with 1 wild each; any extra wild pair tries all 34 tiles (only matters when color/fan depends on it)
        const baseTiles = regulars.slice();
        for (let i = 0; i < 34; ++i) {
            if (counts[i] % 2 === 1) {
                const suit = i < 27 ? Math.floor(i / 9) : i < 31 ? 3 : 4;
                const rank = i < 27 ? i % 9 : i < 31 ? i - 27 : i - 31;
                baseTiles.push(makeTile(suit, rank));
            }
        }
        const extraPairs = (wilds.length - needWild) >> 1;
        const assignExtra = (depth, tiles) => {
            if (depth === extraPairs) {
                const cand = newResult(obj.input);
                cand.mode = 5;
                cand.handTiles = tiles;
                calcResultScore(obj, cand);
                commitBest(best, cand);
                return;
            }
            for (const c of ALL_34_TILES) {
                tiles.push(makeTile(c.suit, c.rank), makeTile(c.suit, c.rank));
                assignExtra(depth + 1, tiles);
                tiles.pop();
                tiles.pop();
            }
        };
        assignExtra(0, baseTiles);
    }

    // 0x44b5d0: Mode 6 (Thirteen Orphans)
    function tryMode6(obj, sortedHand, best) {
        if (sortedHand.length !== 14 || obj.input.openMelds.length !== 0) return;
        const orphanIdx = [0, 8, 9, 17, 18, 26, 27, 28, 29, 30, 31, 32, 33];
        const isOrphan = new Uint8Array(34);
        for (const i of orphanIdx) isOrphan[i] = 1;
        const counts = new Int32Array(34);
        let wildCount = 0;
        const regulars = [];
        for (const t of sortedHand) {
            if (isWildcard(obj, t)) ++wildCount;
            else {
                const idx = linearTileIdx(t.suit, t.rank);
                if (!isOrphan[idx]) return;
                ++counts[idx];
                regulars.push(t);
            }
        }
        let missing = 0;
        let hasPair = false;
        for (const i of orphanIdx) {
            if (counts[i] === 0) ++missing;
            else if (counts[i] === 2) {
                if (hasPair) return;
                hasPair = true;
            } else if (counts[i] > 2) return;
        }
        if (wildCount < missing) return;
        const cand = newResult(obj.input);
        cand.mode = 6;
        cand.handTiles = regulars.slice();
        for (const i of orphanIdx) {
            if (counts[i] === 0) {
                const suit = i < 27 ? Math.floor(i / 9) : i < 31 ? 3 : 4;
                const rank = i < 27 ? i % 9 : i < 31 ? i - 27 : i - 31;
                cand.handTiles.push(makeTile(suit, rank));
            }
        }
        if (cand.handTiles.length < 14) cand.handTiles.push(makeTile(0, 0));
        calcResultScore(obj, cand);
        commitBest(best, cand);
    }

    // 0x44b7a0: Mode 7 (All Unrelated / Greater Honors and Knitted)
    function tryMode7(obj, sortedHand, best) {
        if (sortedHand.length !== 14 || obj.input.openMelds.length !== 0) return;
        const counts = new Int32Array(34);
        let wildCount = 0;
        const regulars = [];
        for (const t of sortedHand) {
            if (isWildcard(obj, t)) ++wildCount;
            else {
                const idx = linearTileIdx(t.suit, t.rank);
                if (counts[idx] >= 1) return;
                ++counts[idx];
                regulars.push(t);
            }
        }
        let regSuitMask = 0;
        for (let i = 0; i < 27; ++i) if (counts[i]) regSuitMask |= (1 << i);

        for (const mask of KNIT_MASKS) {
            if ((regSuitMask & ~mask) !== 0) continue;
            // Wildcards can fill unused slots (preferring honors or suit bits)
            const candHonors = [];
            for (let i = 27; i < 34; ++i) if (counts[i] === 0) candHonors.push(i);
            const candNums = [];
            for (let i = 0; i < 27; ++i) if (((mask >> i) & 1) && counts[i] === 0) candNums.push(i);
            const maxH = Math.min(wildCount, candHonors.length);
            for (let nh = 0; nh <= maxH; ++nh) {
                const nn = wildCount - nh;
                if (nn > candNums.length) continue;
                const tiles = regulars.slice();
                for (let k = 0; k < nh; ++k) {
                    const idx = candHonors[k];
                    tiles.push(makeTile(idx < 31 ? 3 : 4, idx < 31 ? idx - 27 : idx - 31));
                }
                for (let k = 0; k < nn; ++k) {
                    const idx = candNums[k];
                    tiles.push(makeTile(Math.floor(idx / 9), idx % 9));
                }
                const cand = newResult(obj.input);
                cand.mode = 7;
                cand.handTiles = tiles;
                calcResultScore(obj, cand);
                commitBest(best, cand);
            }
        }
    }

    // 0x44af10: Mode 8 (Knit Dragon)
    function tryMode8(obj, sortedHand, best) {
        if (sortedHand.length < 9) return;
        for (const mask of KNIT_MASKS) {
            const avail = sortedHand.slice();
            const knitMelds = [];
            let ok = true;
            for (let suit = 0; suit < 3 && ok; ++suit) {
                const m9 = (mask >> (suit * 9)) & 0x1ff;
                const startRank = m9 === 0x49 ? 0 : m9 === 0x92 ? 1 : 2;
                const meldTiles = [];
                for (let r = startRank; r < 9; r += 3) {
                    let pos = avail.findIndex((t) => !isWildcard(obj, t) && t.suit === suit && t.rank === r);
                    if (pos !== -1) {
                        meldTiles.push(avail.splice(pos, 1)[0]);
                    } else {
                        pos = avail.findIndex((t) => isWildcard(obj, t));
                        if (pos === -1) { ok = false; break; }
                        avail.splice(pos, 1);
                        meldTiles.push(makeTile(suit, r));
                    }
                }
                if (ok) knitMelds.push(makeMeld(OURGAME_MELD.KNIT, meldTiles));
            }
            if (!ok) continue;
            const openAndKnit = obj.input.openMelds.map((m) => makeMeld(m.type, m.tiles)).concat(knitMelds);
            const needMelds = 4 - obj.input.openMelds.length - 3;
            tryStandardDecompose(obj, avail, openAndKnit, needMelds, best, 8);
        }
    }

    // 0x449bc0: Main entry point
    function calcOurgameScore(tagInput, opts = {}) {
        const obj = {
            input: tagInput,
            ext: opts.ext !== false,
            wildcardMode: opts.wildcardMode || 0,
            wildcardVal: opts.wildcardVal || 0,
        };
        const handCount = tagInput.handTiles.length;
        if (handCount % 3 !== 2) return { isWin: false, totalFan: 0, fans: [], mode: -1, result: null };
        for (const t of tagInput.handTiles) {
            if (t.suit >= 5 || t.id === 0) return { isWin: false, totalFan: 0, fans: [], mode: -1, result: null };
        }

        const sortedHand = tagInput.handTiles.slice();
        sortTiles(sortedHand, obj);

        const best = newResult(tagInput);
        best.totalScore = -1;

        tryMode6(obj, sortedHand, best);
        tryMode7(obj, sortedHand, best);
        tryMode8(obj, sortedHand, best);
        tryMode5(obj, sortedHand, best);
        const needMelds = 4 - tagInput.openMelds.length;
        const openBase = tagInput.openMelds.map((m) => makeMeld(m.type, m.tiles));
        tryStandardDecompose(obj, sortedHand, openBase, needMelds, best, 0);

        if (best.totalScore < tagInput.minFan) {
            return { isWin: false, totalFan: 0, fans: [], mode: -1, result: null };
        }

        const fans = [];
        for (let i = 0; i < 101; ++i) {
            const cnt = best.fanCounts[i];
            if (cnt > 0) {
                const [, name, score, calcFanId] = OURGAME_FAN_SPECS[i];
                fans.push({ ourgameId: i, fanId: calcFanId, name, score, count: cnt });
            }
        }
        return {
            isWin: true,
            ext: obj.ext,
            totalFan: best.totalScore,
            mode: best.mode,
            fans,
            melds: best.melds,
            result: best,
        };
    }

    // Adapter: accepts calculator notation string (`splitTiles`) OR pre-built `TagInput`
    function normalizeOurgameInput(input, opts = {}) {
        if (input && typeof input === "object" && !Array.isArray(input) && Array.isArray(input.handTiles)) {
            return {
                handTiles: input.handTiles.map((t) => ({ id: t.id, suit: t.suit, rank: t.rank })),
                openMelds: (input.openMelds || []).map((m) => makeMeld(m.type, m.tiles)),
                flowers: (input.flowers || []).map((f) => ({ id: f.id, suit: f.suit, rank: f.rank })),
                mingGangCount: input.mingGangCount || 0,
                anGangCount: input.anGangCount || 0,
                flags: input.flags || 0,
                minFan: input.minFan ?? opts.minFan ?? 1,
                roundWindBits: input.roundWindBits ?? 0,
                seatWindBits: input.seatWindBits ?? 0,
            };
        }

        const aids = typeof input === "string" ? _splitTiles(input) : input;
        const cmd = aids.cmd || aids[6] || {};
        const usedCopies = new Int32Array(43);
        const nextTile = (calcId) => {
            const { suit, rank } = calcIdToOurgame(calcId);
            const idx = linearTileIdx(suit, rank);
            const copy = ++usedCopies[idx];
            return makeTile(suit, rank, copy);
        };

        // Put winning tile (last tile in calc hand) FIRST as TagInput.handTiles[0]
        const rawHand = aids[0] || [];
        const handTiles = [];
        if (rawHand.length > 0) {
            handTiles.push(nextTile(rawHand[rawHand.length - 1].id));
            for (let i = 0; i < rawHand.length - 1; ++i) handTiles.push(nextTile(rawHand[i].id));
        }

        const openMelds = [];
        let mingGangCount = 0;
        let anGangCount = 0;
        for (const m of (aids[1] || [])) {
            if (m.length === 4) {
                const isAn = m.type % 4 === 0;
                if (isAn) ++anGangCount;
                else ++mingGangCount;
                openMelds.push(makeMeld(isAn ? OURGAME_MELD.AN_GANG : OURGAME_MELD.MING_GANG, m.map((o) => nextTile(o.id))));
            } else {
                const tiles = m.map((o) => nextTile(o.id)).sort((a, b) => a.rank - b.rank);
                const isSeq = tiles[0].rank !== tiles[1].rank;
                openMelds.push(makeMeld(isSeq ? OURGAME_MELD.CHI : OURGAME_MELD.PUNG, tiles));
            }
        }

        const flowers = (aids[2] || []).map((f) => nextTile(f.id));
        const zimo = opts.zimo !== undefined ? opts.zimo : (cmd.wintype === 1 || cmd.wintype === 3 || cmd.wintype === undefined);

        let flags = opts.flags;
        if (flags === undefined) {
            flags = 0;
            if (zimo) flags |= OURGAME_FLAG.ZIMO;
            if (cmd.flags?.[3]) flags |= OURGAME_FLAG.LAST_TILE;
            if (cmd.flags?.[4]) flags |= OURGAME_FLAG.KONG_DRAW;
            if (cmd.flags?.[5]) flags |= OURGAME_FLAG.ROB_KONG;
            if (cmd.flags?.[7]) flags |= OURGAME_FLAG.JUE_ZHANG;
            if (cmd.flags?.[0]) flags |= zimo ? OURGAME_FLAG.TIAN_HU : OURGAME_FLAG.DI_HU;
            if (cmd.flags?.[8]) flags |= OURGAME_FLAG.REN_HU;
            if (cmd.riichi?.[0]) flags |= OURGAME_FLAG.LI_ZHI;
            if (cmd.riichi?.[1]) flags |= OURGAME_FLAG.TIAN_TING;
            if (opts.qiQiangYi) flags |= OURGAME_FLAG.QI_QIANG_YI;
        }

        const rw = opts.roundWind ?? ((cmd.gw ?? 27) - 27);
        const sw = opts.seatWind ?? ((cmd.mw ?? 27) - 27);

        return {
            handTiles,
            openMelds,
            flowers,
            mingGangCount,
            anGangCount,
            flags,
            minFan: opts.minFan ?? 1,
            roundWindBits: (rw & 0xf) << 4,
            seatWindBits: (sw & 0xf) << 4,
        };
    }

    function scoreOurgameGB(input, opts = {}) {
        const tagInput = normalizeOurgameInput(input, opts);
        return calcOurgameScore(tagInput, opts);
    }

    const exported = {
        OURGAME_FLAG,
        OURGAME_MELD,
        OURGAME_FAN_SPECS,
        FANS_DAT,
        linearTileIdx,
        calcIdToOurgame,
        makeTile,
        makeMeld,
        calcResultScore,
        calcOurgameScore,
        normalizeOurgameInput,
        scoreOurgameGB,
    };

    if (typeof root !== "undefined") Object.assign(root, exported);
    if (typeof module !== "undefined" && module.exports) module.exports = exported;

    if (typeof require === "function" && typeof module !== "undefined" && require.main === module) {
        const arg = process.argv[2];
        if (!arg) {
            console.log("Usage: node mahjong-score-ourgame.js \"123m456p789s111z22z+E=1\" [--no-ext]");
            process.exit(0);
        }
        const ext = !process.argv.includes("--no-ext");
        const res = scoreOurgameGB(arg, { ext });
        console.log(JSON.stringify({
            ext: res.ext,
            isWin: res.isWin,
            totalFan: res.totalFan,
            mode: res.mode,
            fans: res.fans,
        }, null, 2));
    }
})(typeof globalThis !== "undefined" ? globalThis : this);
