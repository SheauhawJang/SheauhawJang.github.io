// Standalone 1:1 archival JS translation of Tencent QQGame GB Mahjong scorer
// Source: mjrpg.exe (C++ CMJFan) & MJNew Assembly-CSharp.dll (C# CMJFanCounter / CMJFanGuoBiao)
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

    // Win flag enum in ENVIRONMENT.byFlag:
    //   0 = Self-drawn (ZIMO), 1 = Normal discard win (RON), 2 = Kong draw (GANG_KAI),
    //   3 = Robbing a kong (QIANG_GANG), 4 = Discard win? (checked alongside 1 in Check44/51/57/61/11)
    const TENCENT_FLAG = Object.freeze({ ZIMO: 0, RON: 1, GANG_KAI: 2, QIANG_GANG: 3, RON_ALT: 4 });

    // Meld type enum in ENVIRONMENT.tSet[chair][i][0]:
    //   1 = Chi, 7 = Pon, 9 = Concealed Kong (AnGang), 10 = Melded Kong (MingGang), 11 = Added Kong (BuGang)
    const TENCENT_SET = Object.freeze({ CHI: 1, PON: 7, AN_GANG: 9, MING_GANG: 10, BU_GANG: 11 });

    // Map calculator internal tile ID (0..33) <-> Tencent tile ID:
    //   1..9: 1m..9m, 11..19: 1s..9s, 21..29: 1p..9p, 31..34: E/S/W/N, 35: R(中), 36: G(發), 37: Wh(白)
    function tileToTencentId(t) {
        if (t < 9) return t + 1;
        if (t < 18) return t - 9 + 21;
        if (t < 27) return t - 18 + 11;
        if (t <= 30) return t - 27 + 31;
        if (t === 31) return 37;
        if (t === 32) return 36;
        if (t === 33) return 35;
        return t;
    }

    function tencentIdToTile(id) {
        if (id >= 1 && id <= 9) return id - 1;
        if (id >= 11 && id <= 19) return id - 11 + 18;
        if (id >= 21 && id <= 29) return id - 21 + 9;
        if (id >= 31 && id <= 34) return id - 31 + 27;
        if (id === 35) return 33;
        if (id === 36) return 32;
        if (id === 37) return 31;
        return -1;
    }

    // Map Tencent node index -> calculator GBScoreArray / GB_FANNAME_* index (1..81)
    function nodeToCalcFanId(n) {
        if (n === 22) return 24;
        if (n === 23) return 23;
        if ((n >= 0 && n <= 41) || (n >= 43 && n <= 79)) return n + 1;
        if (n === 82) return 43;
        if (n === 100 || n === 101) return 81;
        return -n - 1000;
    }

    // Knit-dragon base sets (6 permutations across m/s/p) shared by CheckWinChaos, CheckWinAssemble, Check19, Check33, Check34
    const TENCENT_KNIT_BASES = [
        [1, 4, 7, 12, 15, 18, 23, 26, 29],
        [1, 4, 7, 22, 25, 28, 13, 16, 19],
        [2, 5, 8, 11, 14, 17, 23, 26, 29],
        [2, 5, 8, 21, 24, 27, 13, 16, 19],
        [3, 6, 9, 11, 14, 17, 22, 25, 28],
        [3, 6, 9, 21, 24, 27, 12, 15, 18],
    ];

    const TENCENT_HONORS = [31, 32, 33, 34, 35, 36, 37];

    // --- UnityStaticTool helpers (1:1 semantics on sorted int[] arrays) ---
    function sortTiles(list) {
        return list.sort((a, b) => a - b);
    }

    function addTile(list, id) {
        list.push(id);
    }

    function addTiles(dst, src) {
        for (let i = 0; i < src.length; ++i) dst.push(src[i]);
    }

    function addTriplet(list, id) {
        list.push(id, id, id);
    }

    function addCollect(list, id) {
        list.push(id, id + 1, id + 2);
    }

    function delTile(list, id) {
        const idx = list.indexOf(id);
        if (idx !== -1) list.splice(idx, 1);
    }

    function delTiles(list, sub) {
        for (let i = 0; i < sub.length; ++i) delTile(list, sub[i]);
    }

    function isHave(list, id) {
        return list.indexOf(id) !== -1;
    }

    function isSubSet(sub, sup) {
        const used = new Uint8Array(sup.length);
        for (let i = 0; i < sub.length; ++i) {
            const target = sub[i];
            let found = false;
            for (let j = 0; j < sup.length; ++j) {
                if (!used[j] && sup[j] === target) {
                    used[j] = 1;
                    found = true;
                    break;
                }
            }
            if (!found) return false;
        }
        return true;
    }

    function getOtherMj(sub, list) {
        const res = list.slice();
        delTiles(res, sub);
        return res;
    }

    function is1(t) {
        return t === 1 || t === 9 || t === 11 || t === 19 || t === 21 || t === 29 || (t >= 31 && t <= 37);
    }

    // --- Win / Decomposition Helpers (1:1 translation) ---
    function checkWinNoJiang(tilesHand) {
        if (tilesHand.length < 0 || tilesHand.length > 14 || tilesHand.length % 3 !== 0) return false;
        if (tilesHand.length === 0) return true;
        sortTiles(tilesHand);
        for (let i = 0; i < tilesHand.length - 2; ++i) {
            const id = tilesHand[i];
            if (id > 29) break;
            if (isHave(tilesHand, id + 1) && isHave(tilesHand, id + 2)) {
                const tmp = tilesHand.slice();
                delTile(tmp, id);
                delTile(tmp, id + 1);
                delTile(tmp, id + 2);
                if (checkWinNoJiang(tmp)) return true;
            }
        }
        for (let i = 0; i < tilesHand.length - 2; ++i) {
            if (i > 0 && tilesHand[i] === tilesHand[i - 1]) continue;
            const tri = [tilesHand[i], tilesHand[i], tilesHand[i]];
            if (isSubSet(tri, tilesHand)) {
                const tmp = tilesHand.slice();
                delTiles(tmp, tri);
                if (checkWinNoJiang(tmp)) return true;
            }
        }
        return false;
    }

    function checkWinNormal(tilesHand, state) {
        if (tilesHand.length < 2 || tilesHand.length > 17 || tilesHand.length % 3 !== 2) return false;
        if (tilesHand.length === 2) {
            if (tilesHand[0] !== tilesHand[1]) return false;
            if (state) state.m_unJiang = tilesHand[0];
            return true;
        }
        sortTiles(tilesHand);
        for (let i = 0; i < tilesHand.length - 2; ++i) {
            const id = tilesHand[i];
            if (id > 29) break;
            const tmp = tilesHand.slice();
            const idx1 = tmp.indexOf(id + 1);
            const idx2 = tmp.indexOf(id + 2);
            if (idx1 !== -1 && idx2 !== -1) {
                const v1 = tmp[idx1];
                const v2 = tmp[idx2];
                tmp.splice(i, 1);
                delTile(tmp, v1);
                delTile(tmp, v2);
                if (checkWinNormal(tmp, state)) return true;
            }
        }
        for (let i = 0; i < tilesHand.length - 2; ++i) {
            if (i > 0 && tilesHand[i] === tilesHand[i - 1]) continue;
            const tri = [tilesHand[i], tilesHand[i], tilesHand[i]];
            if (isSubSet(tri, tilesHand)) {
                const tmp = tilesHand.slice();
                delTiles(tmp, tri);
                if (checkWinNormal(tmp, state)) return true;
            }
        }
        return false;
    }

    function checkWinWith1(tilesHand) {
        if (tilesHand.length < 2 || tilesHand.length > 14 || tilesHand.length % 3 !== 2) return false;
        if (tilesHand.length === 2) return tilesHand[0] === tilesHand[1] && is1(tilesHand[0]);
        sortTiles(tilesHand);
        for (let i = 0; i < tilesHand.length - 2; ++i) {
            const id = tilesHand[i];
            if (id > 29) break;
            // Preserves original bug: checks (id % 10 <= 3 || id >= 7) rather than (id % 10 >= 7)
            if (id % 10 <= 3 || id >= 7) {
                if (is1(id) || is1(id + 1) || is1(id + 2)) {
                    const tmp = tilesHand.slice();
                    const idx1 = tmp.indexOf(id + 1);
                    const idx2 = tmp.indexOf(id + 2);
                    if (idx1 !== -1 && idx2 !== -1) {
                        const v1 = tmp[idx1];
                        const v2 = tmp[idx2];
                        tmp.splice(i, 1);
                        delTile(tmp, v1);
                        delTile(tmp, v2);
                        if (checkWinWith1(tmp)) return true;
                    }
                }
            }
        }
        for (let i = 0; i < tilesHand.length - 2; ++i) {
            if (i > 0 && tilesHand[i] === tilesHand[i - 1]) continue;
            if (!is1(tilesHand[i])) continue;
            const tri = [tilesHand[i], tilesHand[i], tilesHand[i]];
            if (isSubSet(tri, tilesHand)) {
                const tmp = getOtherMj(tri, tilesHand);
                if (checkWinWith1(tmp)) return true;
            }
        }
        return false;
    }

    function checkWinWith5(tilesHand) {
        if (tilesHand.length < 2 || tilesHand.length > 14 || tilesHand.length % 3 !== 2) return false;
        if (tilesHand.length === 2) return tilesHand[0] === tilesHand[1] && tilesHand[0] % 10 === 5 && tilesHand[0] < 29;
        sortTiles(tilesHand);
        for (let i = 0; i < tilesHand.length - 2; ++i) {
            const id = tilesHand[i];
            if (id > 29) break;
            if (id % 10 < 3 || id % 10 > 5) continue;
            const tmp = tilesHand.slice();
            const idx1 = tmp.indexOf(id + 1);
            const idx2 = tmp.indexOf(id + 2);
            if (idx1 !== -1 && idx2 !== -1) {
                const v1 = tmp[idx1];
                const v2 = tmp[idx2];
                tmp.splice(i, 1);
                delTile(tmp, v1);
                delTile(tmp, v2);
                if (checkWinWith5(tmp)) return true;
            }
        }
        for (let i = 0; i < tilesHand.length - 2; ++i) {
            if (i > 0 && tilesHand[i] === tilesHand[i - 1]) continue;
            const id = tilesHand[i];
            if (id !== 5 && id !== 15 && id !== 25) continue;
            const tri = [id, id, id];
            if (isSubSet(tri, tilesHand)) {
                const tmp = getOtherMj(tri, tilesHand);
                if (checkWinWith5(tmp)) return true;
            }
        }
        return false;
    }

    function checkWin19Triplet(tiles, byRoundWind, byPlayerWind, nodes) {
        if (tiles.length < 3) return 0;
        for (let s = 0; s < 3; ++s) {
            const t1 = [1 + s * 10, 1 + s * 10, 1 + s * 10];
            if (isSubSet(t1, tiles)) {
                const rem = getOtherMj(t1, tiles);
                if (checkWinNormal(rem)) {
                    if (!nodes[22].bFan) return 1 + checkWin19Triplet(rem, byRoundWind, byPlayerWind, nodes);
                    const s3 = [1 + s * 10, 1 + s * 10, 1 + s * 10, 2 + s * 10, 2 + s * 10, 2 + s * 10, 3 + s * 10, 3 + s * 10, 3 + s * 10];
                    if (!isSubSet(s3, tiles)) return 1 + checkWin19Triplet(rem, byRoundWind, byPlayerWind, nodes);
                }
            }
            const t9 = [9 + s * 10, 9 + s * 10, 9 + s * 10];
            if (isSubSet(t9, tiles)) {
                const rem = getOtherMj(t9, tiles);
                if (checkWinNormal(rem)) {
                    if (!nodes[22].bFan) return 1 + checkWin19Triplet(rem, byRoundWind, byPlayerWind, nodes);
                    const s3 = [9 + s * 10, 9 + s * 10, 9 + s * 10, 8 + s * 10, 8 + s * 10, 8 + s * 10, 7 + s * 10, 7 + s * 10, 7 + s * 10];
                    if (!isSubSet(s3, tiles)) return 1 + checkWin19Triplet(rem, byRoundWind, byPlayerWind, nodes);
                }
            }
        }
        if (nodes[0].bFan || nodes[8].bFan || nodes[37].bFan) return 0;
        for (let w = 0; w < 4; ++w) {
            if (w === byRoundWind || w === byPlayerWind) continue;
            const tw = [31 + w, 31 + w, 31 + w];
            if (isSubSet(tw, tiles)) {
                const rem = getOtherMj(tw, tiles);
                if (checkWinNormal(rem)) return 1 + checkWin19Triplet(rem, byRoundWind, byPlayerWind, nodes);
            }
        }
        return 0;
    }

    function checkWinTriplet(tilesHand) {
        if (tilesHand.length < 2 || tilesHand.length > 14 || tilesHand.length % 3 !== 2) return false;
        if (tilesHand.length === 2) return tilesHand[0] === tilesHand[1];
        sortTiles(tilesHand);
        for (let i = 0; i < tilesHand.length - 2; ++i) {
            if (i > 0 && tilesHand[i] === tilesHand[i - 1]) continue;
            const tri = [tilesHand[i], tilesHand[i], tilesHand[i]];
            if (isSubSet(tri, tilesHand)) {
                const tmp = getOtherMj(tri, tilesHand);
                if (checkWinTriplet(tmp)) return true;
            }
        }
        return false;
    }

    function checkWinGoodMeet(tiles) {
        if (tiles.length < 7) return 0;
        sortTiles(tiles);
        for (let i = 0; i < tiles.length; ++i) {
            if (i > 0 && tiles[i] === tiles[i - 1]) continue;
            const id = tiles[i];
            if (id > 29) break;
            if (id % 10 > 7) continue;
            const pair = [];
            addCollect(pair, id);
            addCollect(pair, (id + 10) % 30);
            if (!isSubSet(pair, tiles)) continue;
            const tri = [];
            addCollect(tri, id % 10);
            addCollect(tri, (id % 10) + 10);
            addCollect(tri, (id % 10) + 20);
            if (isSubSet(tri, tiles) && checkWinNormal(getOtherMj(tri, tiles))) continue;
            const rem = getOtherMj(pair, tiles);
            if (checkWinNormal(rem)) return 1 + checkWinGoodMeet(rem);
        }
        return 0;
    }

    function checkWinCollect(tilesHand) {
        if (tilesHand.length < 2 || tilesHand.length > 14 || tilesHand.length % 3 !== 2) return false;
        if (tilesHand.length === 2) return tilesHand[0] === tilesHand[1] && tilesHand[0] <= 29;
        sortTiles(tilesHand);
        for (let i = 0; i < tilesHand.length - 2; ++i) {
            const id = tilesHand[i];
            if (id > 29) break;
            if (isHave(tilesHand, id + 1) && isHave(tilesHand, id + 2)) {
                const tmp = tilesHand.slice();
                delTile(tmp, id);
                delTile(tmp, id + 1);
                delTile(tmp, id + 2);
                if (checkWinCollect(tmp)) return true;
            }
        }
        return false;
    }

    // --- 81 Fan Nodes (exact Check0..Check80 logic) ---
    const TENCENT_FAN_SPECS = [
        [0, "大四喜", 88], [1, "大三元", 88], [2, "绿一色", 88], [3, "九莲宝灯", 88], [4, "四杠", 88],
        [5, "连七对", 88], [6, "十三幺", 88], [7, "清幺九", 64], [8, "小四喜", 64], [9, "小三元", 64],
        [10, "字一色", 64], [11, "四暗刻", 64], [12, "一色双龙会", 64], [13, "一色四节高", 48], [14, "一色四同顺", 48],
        [15, "一色四步高", 32], [16, "三杠", 32], [17, "混幺九", 32], [18, "七对", 24], [19, "七星不靠", 24],
        [20, "全双刻", 24], [21, "清一色", 24], [22, "一色三节高", 24], [23, "一色三同顺", 24], [24, "全大", 24],
        [25, "全中", 24], [26, "全小", 24], [27, "清龙", 16], [28, "三色双龙会", 16], [29, "一色三步高", 16],
        [30, "全带五", 16], [31, "三同刻", 16], [32, "三暗刻", 16], [33, "全不靠", 12], [34, "组合龙", 12],
        [35, "大于五", 12], [36, "小于五", 12], [37, "三风刻", 12], [38, "花龙", 8], [39, "推不倒", 8],
        [40, "三色三同顺", 8], [41, "三色三节高", 8], [43, "妙手回春", 8], [44, "海底捞月", 8], [45, "杠上开花", 8],
        [46, "抢杠和", 8], [47, "碰碰和", 6], [48, "混一色", 6], [49, "三色三步高", 6], [50, "五门齐", 6],
        [51, "全求人", 6], [52, "双暗杠", 6], [53, "双箭刻", 6], [54, "全带幺", 4], [55, "不求人", 4],
        [56, "双明杠", 4], [57, "和绝张", 4], [58, "箭刻", 2], [59, "圈风刻", 2], [60, "门风刻", 2],
        [61, "门前清", 2], [62, "平和", 2], [63, "四归一", 2], [64, "双同刻", 2], [65, "双暗刻", 2],
        [66, "暗杠", 2], [67, "断幺", 2], [68, "一般高", 1], [69, "喜相逢", 1], [70, "连六", 1],
        [71, "老少副", 1], [72, "幺九刻", 1], [73, "明杠", 1], [74, "缺一门", 1], [75, "无字", 1],
        [76, "边张", 1], [77, "坎张", 1], [78, "单钓将", 1], [79, "自摸", 1], [82, "无番和", 8],
        [100, "花牌", 1],
    ];

    function collectHandTile(env) {
        return env.hand.slice();
    }

    // Open sets convert Chi -> [t, t+1, t+2], Pon/AnGang/MingGang/BuGang -> [t, t, t] (always 14 tiles total!)
    function collectAllTile(env) {
        const res = env.hand.slice();
        for (let i = 0; i < env.sets.length; ++i) {
            const [type, tile] = env.sets[i];
            if (type === TENCENT_SET.CHI) res.push(tile, tile + 1, tile + 2);
            else if (type === TENCENT_SET.PON || type === TENCENT_SET.AN_GANG || type === TENCENT_SET.MING_GANG || type === TENCENT_SET.BU_GANG)
                res.push(tile, tile, tile);
        }
        return sortTiles(res);
    }

    function createCheckFns(variant) {
        const isCSharpPort = variant === "csharp";
        const fns = {};
        const noCheck = (nodes, idx) => {
            if (!nodes[idx]) nodes[idx] = { idx, szFanName: "", byFanNumber: 0, bFan: false, bCheck: false, byCount: 1 };
            nodes[idx].bCheck = false;
        };
        const doCheck = (nodes, idx) => {
            if (!nodes[idx]) nodes[idx] = { idx, szFanName: "", byFanNumber: 0, bFan: false, bCheck: true, byCount: 1 };
            nodes[idx].bCheck = true;
        };

        // Check0: 大四喜
        fns[0] = (env, nodes) => {
            const wind = [0, 0, 0, 0];
            for (const [type, tile] of env.sets) {
                if ((type === 7 || type === 9 || type === 10 || type === 11) && tile >= 31 && tile <= 34) wind[tile - 31] = 1;
            }
            const hand = collectHandTile(env);
            for (let w = 0; w < 4; ++w) if (isSubSet([31 + w, 31 + w, 31 + w], hand)) wind[w] = 1;
            if (!wind.every(Boolean)) return;
            nodes[0].bFan = true;
            for (const x of [37, 47, 59, 60, 8, 72, 74]) noCheck(nodes, x);
        };

        // Check1: 大三元
        fns[1] = (env, nodes) => {
            const drag = [0, 0, 0];
            for (const [type, tile] of env.sets) {
                if ((type === 7 || type === 9 || type === 10 || type === 11) && tile >= 35 && tile <= 37) drag[tile - 35] = 1;
            }
            const hand = collectHandTile(env);
            for (let d = 0; d < 3; ++d) if (isSubSet([35 + d, 35 + d, 35 + d], hand)) drag[d] = 1;
            if (!drag.every(Boolean)) return;
            nodes[1].bFan = true;
            for (const x of [9, 53, 58, 74]) noCheck(nodes, x);
        };

        // Check2: 绿一色
        fns[2] = (env, nodes) => {
            const pool = [];
            for (let i = 0; i < 4; ++i) pool.push(12, 13, 14, 16, 18, 36);
            const all = collectAllTile(env);
            if (!isSubSet(all, pool)) return;
            nodes[2].bFan = true;
            noCheck(nodes, 48);
            noCheck(nodes, 74);
        };

        // Check3: 九莲宝灯
        fns[3] = (env, nodes) => {
            const hand = collectHandTile(env);
            if (hand.length !== 14) return;
            const base = Math.floor(hand[0] / 10) * 10;
            const gate = [base + 1, base + 1, base + 1, base + 2, base + 3, base + 4, base + 5, base + 6, base + 7, base + 8, base + 9, base + 9, base + 9];
            if (!isSubSet(gate, hand)) return;
            delTiles(hand, gate);
            if (!isSubSet(hand, gate)) return;
            nodes[3].bFan = true;
            for (const x of [21, 55, 61, 72, 74, 75, 48]) noCheck(nodes, x);
        };

        // Check4: 四杠
        fns[4] = (env, nodes) => {
            if (env.sets.length !== 4) return;
            for (let i = 0; i < 4; ++i) if (env.sets[i][0] !== 9 && env.sets[i][0] !== 10 && env.sets[i][0] !== 11) return;
            nodes[4].bFan = true;
            for (const x of [16, 47, 52, 56, 66, 73, 78]) noCheck(nodes, x);
        };

        // Check5: 连七对
        fns[5] = (env, nodes) => {
            const hand = collectHandTile(env);
            if (hand.length !== 14) return;
            sortTiles(hand);
            if (hand[hand.length - 1] > 29) return;
            for (let i = 0; i < 7; ++i) if (hand[i * 2] !== hand[i * 2 + 1]) return;
            for (let i = 0; i < 7; ++i) if (hand[i * 2] !== hand[0] + i) return;
            nodes[5].bFan = true;
            for (const x of [21, 55, 78, 61, 18, 74, 75, 68, 70, 62]) noCheck(nodes, x);
        };

        // Check6: 十三幺
        fns[6] = (env, nodes) => {
            const hand = collectHandTile(env);
            if (hand.length !== 14) return;
            const req = [1, 9, 11, 19, 21, 29, 31, 32, 33, 34, 35, 36, 37];
            if (!isSubSet(req, hand)) return;
            delTiles(hand, req);
            if (!isSubSet(hand, req)) return;
            nodes[6].bFan = true;
            for (const x of [50, 55, 78, 61, 54]) noCheck(nodes, x);
            for (let i = 7; i < 80; ++i) noCheck(nodes, i);
            for (const x of [43, 44, 46, 57, 79]) doCheck(nodes, x);
        };

        // Check7: 清幺九
        fns[7] = (env, nodes) => {
            const all = collectAllTile(env);
            const pool = [];
            for (let i = 0; i < 4; ++i) pool.push(1, 9, 11, 19, 21, 29);
            if (!isSubSet(all, pool) || !checkWinNormal(all)) return;
            nodes[7].bFan = true;
            for (const x of [47, 31, 64, 75, 17, 54, 72]) noCheck(nodes, x);
        };

        // Check8: 小四喜
        fns[8] = (env, nodes) => {
            const all = collectAllTile(env);
            const fourWinds = [];
            for (let w = 0; w < 4; ++w) fourWinds.push(31 + w, 31 + w, 31 + w);
            for (let w = 0; w < 4; ++w) {
                const sub = fourWinds.slice();
                delTile(sub, 31 + w);
                if (!isSubSet(sub, all)) continue;
                const rem = all.slice();
                delTile(rem, 31 + w);
                delTile(rem, 31 + w);
                if (checkWinNoJiang(rem)) {
                    nodes[8].bFan = true;
                    for (const x of [37, 72, 74]) noCheck(nodes, x);
                    return;
                }
            }
        };

        // Check9: 小三元
        fns[9] = (env, nodes) => {
            const all = collectAllTile(env);
            const threeDrags = [];
            for (let d = 0; d < 3; ++d) threeDrags.push(35 + d, 35 + d, 35 + d);
            for (let d = 0; d < 3; ++d) {
                const sub = threeDrags.slice();
                delTile(sub, 35 + d);
                if (!isSubSet(sub, all)) continue;
                const rem = all.slice();
                delTile(rem, 35 + d);
                delTile(rem, 35 + d);
                if (checkWinNoJiang(rem)) {
                    nodes[9].bFan = true;
                    for (const x of [53, 58, 74]) noCheck(nodes, x);
                    return;
                }
            }
        };

        // Check10: 字一色
        fns[10] = (env, nodes) => {
            const all = collectAllTile(env);
            const pool = [];
            for (let h = 0; h < 7; ++h) for (let k = 0; k < 4; ++k) pool.push(31 + h);
            if (!isSubSet(all, pool)) return;
            nodes[10].bFan = true;
            for (const x of [47, 17, 54, 72, 74]) noCheck(nodes, x);
        };

        // Check11: 四暗刻
        fns[11] = (env, nodes) => {
            const hand = collectHandTile(env);
            for (const [type] of env.sets) if (type !== 9) return;
            const rem = hand.slice();
            sortTiles(hand);
            for (let i = 0; i < hand.length; ++i) {
                const tri = [hand[i], hand[i], hand[i]];
                if (isSubSet(tri, rem)) delTiles(rem, tri);
            }
            if (rem.length !== 2 || rem[0] !== rem[1]) return;
            if ((env.byFlag === 3 || env.byFlag === 4 || env.byFlag === 1) && rem[0] !== env.tLast) return;
            nodes[11].bFan = true;
            for (const x of [47, 55, 61, 32, 65, 23]) noCheck(nodes, x);
        };

        // Check12: 一色双龙会
        fns[12] = (env, nodes) => {
            const all = collectAllTile(env);
            if (all.length !== 14) return;
            let ok = false;
            for (let s = 0; s < 3; ++s) {
                const b = s * 10;
                const target = [b + 1, b + 1, b + 2, b + 2, b + 3, b + 3, b + 7, b + 7, b + 8, b + 8, b + 9, b + 9, b + 5, b + 5];
                if (isSubSet(target, all) && isSubSet(all, target)) { ok = true; break; }
            }
            if (!ok) return;
            nodes[12].bFan = true;
            for (const x of [21, 18, 62, 68, 71, 74, 75]) noCheck(nodes, x);
        };

        // Check13: 一色四节高 (preserves exact bug: assumes pair is only at index 0..1 or 12..13!)
        fns[13] = (env, nodes) => {
            const all = collectAllTile(env);
            if (all.length !== 14) return;
            for (const [type] of env.sets) if (type === 1) return;
            sortTiles(all);
            if (all[0] !== all[1]) return;
            if (all[0] !== all[2]) {
                if (all[2] > 29) return;
                for (let g = 0; g < 4; ++g) for (let k = 0; k < 3; ++k) if (all[2 + g * 3 + k] !== all[2] + g) return;
            } else {
                if (all[0] > 29) return;
                for (let g = 0; g < 4; ++g) for (let k = 0; k < 3; ++k) if (all[g * 3 + k] !== all[0] + g) return;
            }
            nodes[13].bFan = true;
            for (const x of [14, 22, 23, 47, 68, 63, 74, 18, 72, 62, 54, 30, 69]) noCheck(nodes, x);
        };

        // Check14: 一色四同顺 (preserves exact bug: assumes pair is only at index 0..1 or 12..13!)
        fns[14] = (env, nodes) => {
            const all = collectAllTile(env);
            if (all.length !== 14) return;
            sortTiles(all);
            for (const [type] of env.sets) if (type === 7) return;
            if (all[0] !== all[1]) return;
            if (all[0] !== all[2]) {
                for (let g = 0; g < 3; ++g) for (let k = 0; k < 4; ++k) {
                    const v = all[2 + g * 4 + k];
                    if (v !== all[2] + g || v > 29) return;
                }
            } else {
                for (let g = 0; g < 3; ++g) for (let k = 0; k < 4; ++k) {
                    const v = all[g * 4 + k];
                    if (v !== all[0] + g || v > 29) return;
                }
            }
            nodes[14].bFan = true;
            for (const x of [22, 23, 68, 63, 74, 18, 72]) noCheck(nodes, x);
        };

        // Check15: 一色四步高
        fns[15] = (env, nodes) => {
            const all = collectAllTile(env);
            if (all.length !== 14) return;
            sortTiles(all);
            const start = all[0] !== all[1] ? all[0] : all[2];
            const s1 = [], s2 = [];
            for (let g = 0; g < 4; ++g) for (let k = 0; k < 3; ++k) (s1.push(start + g + k), s2.push(start + g * 2 + k));
            let ok = false;
            if (isSubSet(s2, all)) {
                const rem = getOtherMj(s2, all);
                if (rem.length === 2 && rem[0] === rem[1]) ok = true;
            }
            if (isSubSet(s1, all)) {
                const rem = getOtherMj(s1, all);
                if (rem.length === 2 && rem[0] === rem[1]) ok = true;
            }
            if (!ok) return;
            nodes[15].bFan = true;
            for (const x of [29, 70, 74, 18]) noCheck(nodes, x);
        };

        // Check16: 三杠
        fns[16] = (env, nodes) => {
            let kongs = 0;
            for (const [type] of env.sets) if (type === 11 || type === 10 || type === 9) ++kongs;
            if (kongs !== 3) return;
            nodes[16].bFan = true;
            for (const x of [52, 56, 66, 73, 18]) noCheck(nodes, x);
        };

        // Check17: 混幺九
        fns[17] = (env, nodes) => {
            const all = collectAllTile(env);
            sortTiles(all);
            if (all[all.length - 1] <= 29) return;
            const pool = [];
            for (let i = 0; i < 4; ++i) pool.push(1, 9, 11, 19, 21, 29, 31, 32, 33, 34, 35, 36, 37);
            if (!isSubSet(all, pool) || !checkWinNormal(all)) return;
            nodes[17].bFan = true;
            for (const x of [47, 72, 54]) noCheck(nodes, x);
        };

        // Check18: 七对
        fns[18] = (env, nodes) => {
            const hand = collectHandTile(env);
            if (hand.length !== 14) return;
            sortTiles(hand);
            for (let i = 0; i < 7; ++i) if (hand[i * 2] !== hand[i * 2 + 1]) return;
            nodes[18].bFan = true;
            for (const x of [
                55, 78, 61, 19, 20, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37,
                38, 40, 41, 45, 47, 49, 51, 52, 53, 54, 56, 58, 59, 60, 61, 62, 64, 65, 66, 68, 69, 70, 71, 72, 73, 76, 77
            ]) noCheck(nodes, x);
        };

        // Check19: 七星不靠
        fns[19] = (env, nodes) => {
            const hand = collectHandTile(env);
            if (hand.length !== 14) return;
            if (!isSubSet(TENCENT_HONORS, hand)) return;
            delTiles(hand, TENCENT_HONORS);
            if (!TENCENT_KNIT_BASES.some((b) => isSubSet(hand, b))) return;
            nodes[19].bFan = true;
            for (const x of [50, 55, 78, 61, 33]) noCheck(nodes, x);
        };

        // Check20: 全双刻
        fns[20] = (env, nodes) => {
            const all = collectAllTile(env);
            if (all.length !== 14) return;
            const pool = [];
            for (let i = 0; i < 4; ++i) pool.push(2, 4, 6, 8, 12, 14, 16, 18, 22, 24, 26, 28);
            if (!isSubSet(all, pool)) return;
            nodes[20].bFan = true;
            for (const x of [47, 67, 75]) noCheck(nodes, x);
        };

        // Check21: 清一色
        fns[21] = (env, nodes) => {
            const all = collectAllTile(env);
            if (all.length !== 14) return;
            let ok = false;
            for (let s = 0; s < 3; ++s) {
                const pool = [];
                for (let r = 0; r < 9; ++r) for (let k = 0; k < 4; ++k) pool.push(1 + s * 10 + r);
                if (isSubSet(all, pool)) { ok = true; break; }
            }
            if (!ok) return;
            nodes[21].bFan = true;
            for (const x of [75, 74, 48]) noCheck(nodes, x);
        };

        // Check22: 一色三节高
        fns[22] = (env, nodes) => {
            const all = collectAllTile(env);
            if (all.length !== 14) return;
            sortTiles(all);
            const openChis = [];
            for (const [type, tile] of env.sets) if (type === 1) addCollect(openChis, tile);
            let ok = false;
            for (let i = 0; i < all.length - 2; ++i) {
                if (i > 0 && all[i] === all[i - 1]) continue;
                const id = all[i];
                if (id > 29) break;
                if (id % 10 >= 8) continue;
                const rem = all.slice();
                delTiles(rem, openChis);
                let stepOk = true;
                for (let step = 0; step < 3; ++step) {
                    const tri = [id + step, id + step, id + step];
                    if (!isSubSet(tri, rem)) { stepOk = false; break; }
                    delTiles(rem, tri);
                    if (!checkWinNormal(rem)) { stepOk = false; break; }
                }
                if (stepOk) { ok = true; break; }
            }
            if (!ok) return;
            nodes[22].bFan = true;
            for (const x of [68, 62, 23, 54, 30, 69]) noCheck(nodes, x);
        };

        // Check23: 一色三同顺
        fns[23] = (env, nodes) => {
            const all = collectHandTile(env);
            for (const [type, tile] of env.sets) if (type === 1) addCollect(all, tile);
            sortTiles(all);
            let ok = false;
            for (let i = 0; i < all.length - 2; ++i) {
                if (i > 0 && all[i] === all[i - 1]) continue;
                const id = all[i];
                if (id % 10 >= 8 || id > 29) continue;
                const rem = all.slice();
                const seq = [id, id + 1, id + 2];
                let stepOk = true;
                for (let step = 0; step < 3; ++step) {
                    if (!isSubSet(seq, rem)) { stepOk = false; break; }
                    delTiles(rem, seq);
                    if (!checkWinNormal(rem)) { stepOk = false; break; }
                }
                if (stepOk) { ok = true; break; }
            }
            if (!ok) return;
            nodes[23].bFan = true;
            for (const x of [68, 47, 64]) noCheck(nodes, x);
        };

        // Check24: 全大
        fns[24] = (env, nodes) => {
            const all = collectAllTile(env);
            if (all.length !== 14) return;
            const pool = [];
            for (let i = 0; i < 4; ++i) pool.push(7, 8, 9, 17, 18, 19, 27, 28, 29);
            if (!isSubSet(all, pool)) return;
            nodes[24].bFan = true;
            noCheck(nodes, 35);
            noCheck(nodes, 75);
        };

        // Check25: 全中
        fns[25] = (env, nodes) => {
            const all = collectAllTile(env);
            if (all.length !== 14) return;
            const pool = [];
            for (let i = 0; i < 4; ++i) pool.push(4, 5, 6, 14, 15, 16, 24, 25, 26);
            if (!isSubSet(all, pool)) return;
            nodes[25].bFan = true;
            noCheck(nodes, 67);
            noCheck(nodes, 75);
        };

        // Check26: 全小
        fns[26] = (env, nodes) => {
            const all = collectAllTile(env);
            if (all.length !== 14) return;
            const pool = [];
            for (let i = 0; i < 4; ++i) pool.push(1, 2, 3, 11, 12, 13, 21, 22, 23);
            if (!isSubSet(all, pool)) return;
            nodes[26].bFan = true;
            noCheck(nodes, 36);
            noCheck(nodes, 75);
        };

        // Check27: 清龙
        fns[27] = (env, nodes) => {
            const all = collectAllTile(env);
            if (all.length !== 14) return;
            let ok = false;
            for (let s = 0; s < 3; ++s) {
                const nine = [];
                for (let r = 0; r < 9; ++r) nine.push(s * 10 + 1 + r);
                if (isSubSet(nine, all)) {
                    delTiles(all, nine);
                    if (checkWinNormal(all)) ok = true;
                    break;
                }
            }
            if (!ok) return;
            nodes[27].bFan = true;
            noCheck(nodes, 70);
            noCheck(nodes, 71);
        };

        // Check28: 三色双龙会
        fns[28] = (env, nodes) => {
            const all = collectAllTile(env);
            if (all.length !== 14) return;
            const hands = [
                [5, 5, 11, 12, 13, 17, 18, 19, 21, 22, 23, 27, 28, 29],
                [15, 15, 1, 2, 3, 7, 8, 9, 21, 22, 23, 27, 28, 29],
                [25, 25, 1, 2, 3, 7, 8, 9, 11, 12, 13, 17, 18, 19],
            ];
            if (!hands.some((h) => isSubSet(h, all))) return;
            nodes[28].bFan = true;
            for (const x of [68, 69, 62, 71, 75]) noCheck(nodes, x);
        };

        // Check29: 一色三步高
        fns[29] = (env, nodes) => {
            const all = collectAllTile(env);
            if (all.length !== 14) return;
            sortTiles(all);
            for (let i = 0; i < all.length - 8; ++i) {
                if (i > 0 && all[i] === all[i - 1]) continue;
                const id = all[i];
                if (id % 10 > 5 || id > 29) continue;
                const s1 = [id, id + 1, id + 1, id + 2, id + 2, id + 2, id + 3, id + 3, id + 4];
                if (isSubSet(s1, all) && checkWinNormal(getOtherMj(s1, all))) { nodes[29].bFan = true; return; }
                if (id % 10 <= 3) {
                    const s2 = [id, id + 1, id + 2, id + 2, id + 3, id + 4, id + 4, id + 5, id + 6];
                    if (isSubSet(s2, all) && checkWinNormal(getOtherMj(s2, all))) { nodes[29].bFan = true; return; }
                }
            }
        };

        // Check30: 全带五
        fns[30] = (env, nodes) => {
            const all = collectAllTile(env);
            if (all.length !== 14 || !checkWinWith5(all)) return;
            nodes[30].bFan = true;
            noCheck(nodes, 67);
            noCheck(nodes, 75);
        };

        // Check31: 三同刻
        fns[31] = (env, nodes) => {
            const all = collectAllTile(env);
            if (all.length !== 14) return;
            sortTiles(all);
            for (let i = 0; i < all.length - 2; ++i) {
                if (i > 0 && all[i] === all[i - 1]) continue;
                if (all[i] > 9) return;
                const r = all[i] % 10;
                const tris = [r, r, r, r + 10, r + 10, r + 10, r + 20, r + 20, r + 20];
                if (isSubSet(tris, all) && checkWinNormal(getOtherMj(tris, all))) {
                    nodes[31].bFan = true;
                    return;
                }
            }
        };

        // Check32: 三暗刻
        fns[32] = (env, nodes) => {
            const hand = collectHandTile(env);
            let cnt = 0;
            for (const [type] of env.sets) if (type === 9) ++cnt;
            sortTiles(hand);
            const usedTri = [];
            for (let i = 0; i < hand.length - 2; ++i) {
                const id = hand[i];
                if (i > 0 && hand[i] === hand[i - 1]) continue;
                if (hand[i] === hand[i + 1] && hand[i] === hand[i + 2]) {
                    usedTri.push(id, id, id);
                    const rem = getOtherMj(usedTri, hand);
                    if (!checkWinNormal(rem)) { usedTri.pop(); usedTri.pop(); usedTri.pop(); continue; }
                    if ((env.byFlag === 1 || env.byFlag === 2 || env.byFlag === 3) && !isHave(rem, env.tLast)) {
                        usedTri.pop(); usedTri.pop(); usedTri.pop(); continue;
                    }
                    ++cnt;
                }
            }
            if (cnt < 3) return;
            nodes[32].bFan = true;
            noCheck(nodes, 65);
        };

        // Check33: 全不靠
        fns[33] = (env, nodes) => {
            const hand = collectHandTile(env);
            if (hand.length !== 14) return;
            const pools = TENCENT_KNIT_BASES.map((b) => b.concat(TENCENT_HONORS));
            if (!pools.some((p) => isSubSet(hand, p))) return;
            nodes[33].bFan = true;
            for (const x of [50, 55, 61, 78]) noCheck(nodes, x);
        };

        // Check34: 组合龙 (IL skips if Check33 全不靠 already set bFan)
        fns[34] = (env, nodes) => {
            if (nodes[33].bFan) return;
            const hand = collectHandTile(env);
            if (hand.length < 11) return;
            for (let i = 0; i < 6; ++i) {
                if (isSubSet(TENCENT_KNIT_BASES[i], hand) && checkWinNormal(getOtherMj(TENCENT_KNIT_BASES[i], hand))) {
                    nodes[34].bFan = true;
                    return;
                }
            }
        };

        // Check35: 大于五
        fns[35] = (env, nodes) => {
            const all = collectAllTile(env);
            if (all.length !== 14) return;
            const pool = [];
            for (let i = 0; i < 4; ++i) for (let s = 0; s < 3; ++s) pool.push(6 + s * 10, 7 + s * 10, 8 + s * 10, 9 + s * 10);
            if (!isSubSet(all, pool)) return;
            nodes[35].bFan = true;
            noCheck(nodes, 75);
        };

        // Check36: 小于五
        fns[36] = (env, nodes) => {
            const all = collectAllTile(env);
            if (all.length !== 14) return;
            const pool = [];
            for (let i = 0; i < 4; ++i) for (let s = 0; s < 3; ++s) pool.push(1 + s * 10, 2 + s * 10, 3 + s * 10, 4 + s * 10);
            if (!isSubSet(all, pool)) return;
            nodes[36].bFan = true;
            noCheck(nodes, 75);
        };

        // Check37: 三风刻 (allows duplicate wind pungs if any? Wait checks 3 distinct of 31..34)
        fns[37] = (env, nodes) => {
            const all = collectAllTile(env);
            if (all.length !== 14) return;
            let cnt = 0;
            for (let w = 0; w < 4; ++w) if (isSubSet([31 + w, 31 + w, 31 + w], all)) ++cnt;
            if (cnt !== 3) return;
            nodes[37].bFan = true;
            noCheck(nodes, 74);
        };

        // Check38: 花龙
        fns[38] = (env, nodes) => {
            const all = collectAllTile(env);
            if (all.length !== 14) return;
            const combos = [
                [1, 2, 3, 14, 15, 16, 27, 28, 29],
                [1, 2, 3, 17, 18, 19, 24, 25, 26],
                [4, 5, 6, 11, 12, 13, 27, 28, 29],
                [4, 5, 6, 17, 18, 19, 21, 22, 23],
                [7, 8, 9, 11, 12, 13, 24, 25, 26],
                [7, 8, 9, 14, 15, 16, 21, 22, 23],
            ];
            for (const c of combos) {
                if (isSubSet(c, all) && checkWinNormal(getOtherMj(c, all))) { nodes[38].bFan = true; return; }
            }
        };

        // Check39: 推不倒
        fns[39] = (env, nodes) => {
            const all = collectAllTile(env);
            if (all.length !== 14) return;
            const pool = [];
            for (let i = 0; i < 4; ++i) pool.push(21, 22, 23, 24, 25, 28, 29, 12, 14, 15, 16, 18, 19, 37);
            if (!isSubSet(all, pool)) return;
            nodes[39].bFan = true;
            noCheck(nodes, 74);
        };

        // Check40: 三色三同顺
        fns[40] = (env, nodes) => {
            const all = collectAllTile(env);
            if (all.length !== 14) return;
            sortTiles(all);
            for (let i = 0; i < all.length; ++i) {
                if (i > 0 && all[i] === all[i - 1]) continue;
                if (all[i] > 7) break;
                const id = all[i];
                if (!isHave(all, id + 1) || !isHave(all, id + 2)) continue;
                const seq3 = [id, id + 1, id + 2, id + 10, id + 11, id + 12, id + 20, id + 21, id + 22];
                if (isSubSet(seq3, all) && checkWinNormal(getOtherMj(seq3, all))) {
                    nodes[40].bFan = true;
                    noCheck(nodes, 69);
                    return;
                }
            }
        };

        // Check41: 三色三节高
        fns[41] = (env, nodes) => {
            const all = collectAllTile(env);
            if (all.length !== 14) return;
            sortTiles(all);
            for (let i = 0; i < all.length; ++i) {
                if (i > 0 && all[i] === all[i - 1]) continue;
                if (all[i] > 9) break;
                const id = all[i];
                if (!isSubSet([id, id, id], all)) continue;
                const offsets = [[-1, -2], [-2, -1], [-1, 1], [1, -1], [1, 2], [2, 1]];
                for (const [d1, d2] of offsets) {
                    const tris = [id, id, id, id + d1 + 10, id + d1 + 10, id + d1 + 10, id + d2 + 20, id + d2 + 20, id + d2 + 20];
                    if (isSubSet(tris, all) && checkWinNormal(getOtherMj(tris, all))) {
                        nodes[41].bFan = true;
                        return;
                    }
                }
            }
        };

        // Check42 (node 82): 无番和
        fns[82] = (env, nodes) => {
            let sum = 0;
            for (let i = 0; i < 128; ++i) if (nodes[i] && nodes[i].bFan) sum += nodes[i].byFanNumber;
            if (sum === 0) nodes[82].bFan = true;
        };

        // Check43: 妙手回春 (C++ sets bFan + NOCHECK(79); C# MJNew omitted bFan=true!)
        fns[43] = (env, nodes) => {
            if (env.byTilesLeft !== 0) return;
            if (env.byFlag === 2 || env.byFlag === 0) {
                if (!isCSharpPort) {
                    nodes[43].bFan = true;
                    noCheck(nodes, 79);
                }
            }
        };

        // Check44: 海底捞月
        fns[44] = (env, nodes) => {
            if (env.byTilesLeft !== 0) return;
            if (env.byFlag === 1 || env.byFlag === 4) nodes[44].bFan = true;
        };

        // Check45: 杠上开花
        fns[45] = (env, nodes) => {
            if (env.byFlag !== 2) return;
            nodes[45].bFan = true;
            noCheck(nodes, 79);
        };

        // Check46: 抢杠和
        fns[46] = (env, nodes) => {
            if (env.byFlag !== 3) return;
            nodes[46].bFan = true;
            noCheck(nodes, 57);
        };

        // Check47: 碰碰和
        fns[47] = (env, nodes) => {
            const hand = collectHandTile(env);
            sortTiles(hand);
            for (const [type] of env.sets) if (type === 1) return;
            if (checkWinTriplet(hand)) nodes[47].bFan = true;
        };

        // Check48: 混一色
        fns[48] = (env, nodes) => {
            const all = collectAllTile(env);
            if (all.length !== 14) return;
            sortTiles(all);
            if (all[0] > 29 || all[all.length - 1] <= 29) return;
            const suit = Math.floor(all[0] / 10);
            const pool = [];
            for (let k = 0; k < 4; ++k) {
                for (let r = 0; r < 9; ++r) pool.push(1 + suit * 10 + r);
                for (let h = 0; h < 7; ++h) pool.push(31 + h);
            }
            if (isSubSet(all, pool)) nodes[48].bFan = true;
        };

        // Check49: 三色三步高
        fns[49] = (env, nodes) => {
            const all = collectAllTile(env);
            if (all.length !== 14) return;
            sortTiles(all);
            for (let i = 0; i < all.length; ++i) {
                if (i > 0 && all[i] === all[i - 1]) continue;
                if (all[i] > 7) break;
                const id = all[i];
                if (!isSubSet([id, id + 1, id + 2], all)) continue;
                const offsets = [[-1, -2], [-2, -1], [-1, 1], [1, -1], [1, 2], [2, 1]];
                for (const [d1, d2] of offsets) {
                    const seqs = [];
                    addCollect(seqs, id);
                    addCollect(seqs, id + d1 + 10);
                    addCollect(seqs, id + d2 + 20);
                    if (isSubSet(seqs, all) && checkWinNormal(getOtherMj(seqs, all))) { nodes[49].bFan = true; return; }
                }
            }
        };

        // Check50: 五门齐
        fns[50] = (env, nodes) => {
            const all = collectAllTile(env);
            if (all.length !== 14) return;
            const has = [0, 0, 0, 0, 0];
            for (const id of all) {
                if (id >= 1 && id <= 9) has[0] = 1;
                else if (id >= 11 && id <= 19) has[1] = 1;
                else if (id >= 21 && id <= 29) has[2] = 1;
                else if (id >= 31 && id <= 34) has[3] = 1;
                else if (id >= 35 && id <= 37) has[4] = 1;
            }
            if (has.every(Boolean)) nodes[50].bFan = true;
        };

        // Check51: 全求人
        fns[51] = (env, nodes) => {
            const hand = collectHandTile(env);
            for (const [type] of env.sets) if (type === 9) return;
            if (hand.length !== 2 || hand[0] !== hand[1]) return;
            if (env.byFlag === 1 || env.byFlag === 3 || env.byFlag === 4) {
                nodes[51].bFan = true;
                noCheck(nodes, 78);
            }
        };

        // Check52: 双暗杠
        fns[52] = (env, nodes) => {
            let ck = 0;
            for (const [type] of env.sets) if (type === 9) ++ck;
            if (ck === 2) nodes[52].bFan = true;
        };

        // Check53: 双箭刻
        fns[53] = (env, nodes) => {
            const all = collectAllTile(env);
            if (all.length !== 14) return;
            let cnt = 0;
            for (let d = 0; d < 3; ++d) if (isSubSet([35 + d, 35 + d, 35 + d], all)) ++cnt;
            if (cnt === 2) nodes[53].bFan = true;
        };

        // Check54: 全带幺
        fns[54] = (env, nodes) => {
            const all = collectAllTile(env);
            if (all.length !== 14) return;
            if (checkWinWith1(all)) nodes[54].bFan = true;
        };

        // Check55: 不求人
        fns[55] = (env, nodes) => {
            for (const [type] of env.sets) if (type !== 9) return;
            if (env.byFlag === 0 || env.byFlag === 2) {
                nodes[55].bFan = true;
                noCheck(nodes, 79);
            }
        };

        // Check56: 双明杠
        fns[56] = (env, nodes) => {
            let ek = 0;
            for (const [type] of env.sets) if (type === 11 || type === 10) ++ek;
            if (ek === 2) nodes[56].bFan = true;
        };

        // Check57: 和绝张 (preserves bug: pons count 4 visible copies when visible melds use 9/10/11? No, pon is 7->+3, kong 9/10/11->+4; chi->+1)
        fns[57] = (env, nodes) => {
            if (env.byFlag === 3) return;
            const tLast = env.tLast;
            let seen = 0;
            for (let p = 0; p < 4; ++p) {
                for (const g of env.gives[p]) if (g === tLast) ++seen;
            }
            for (let p = 0; p < 4; ++p) {
                for (const [type, tile] of env.allSets[p]) {
                    if (type === 1) {
                        if (Math.floor(tLast / 10) === Math.floor(tile / 10) && (tLast === tile || tLast === tile + 1 || tLast === tile + 2)) ++seen;
                    } else if (type === 7) {
                        if (tLast === tile) seen += 3;
                    } else if (type === 11 || type === 9 || type === 10) {
                        if (tLast === tile) seen += 4;
                    }
                }
            }
            if (env.byFlag === 1 || env.byFlag === 4) --seen;
            if (seen === 3) nodes[57].bFan = true;
        };

        // Check58: 箭刻
        fns[58] = (env, nodes) => {
            const all = collectAllTile(env);
            if (all.length !== 14) return;
            let cnt = 0;
            for (let d = 0; d < 3; ++d) if (isSubSet([35 + d, 35 + d, 35 + d], all)) ++cnt;
            if (cnt === 1) nodes[58].bFan = true;
        };

        // Check59: 圈风刻
        fns[59] = (env, nodes) => {
            const all = collectAllTile(env);
            if (all.length !== 14) return;
            const rw = 31 + env.byRoundWind;
            if (isSubSet([rw, rw, rw], all)) nodes[59].bFan = true;
        };

        // Check60: 门风刻
        fns[60] = (env, nodes) => {
            const all = collectAllTile(env);
            if (all.length !== 14) return;
            const pw = 31 + env.byPlayerWind;
            if (isSubSet([pw, pw, pw], all)) nodes[60].bFan = true;
        };

        // Check61: 门前清
        fns[61] = (env, nodes) => {
            for (const [type] of env.sets) if (type !== 9) return;
            if (env.byFlag === 1 || env.byFlag === 3 || env.byFlag === 4) nodes[61].bFan = true;
        };

        // Check62: 平和
        fns[62] = (env, nodes) => {
            const hand = collectHandTile(env);
            sortTiles(hand);
            for (const [type] of env.sets) if (type !== 1) return;
            if (!checkWinCollect(hand)) return;
            nodes[62].bFan = true;
            noCheck(nodes, 75);
            noCheck(nodes, 72);
        };

        // Check63: 四归一
        fns[63] = (env, nodes) => {
            const all = collectAllTile(env);
            let cnt = 0;
            sortTiles(all);
            for (let i = 0; i < all.length - 3; ++i) {
                if (i > 0 && all[i] === all[i - 1]) continue;
                if (all[i] === all[i + 1] && all[i] === all[i + 2] && all[i] === all[i + 3]) ++cnt;
            }
            if (cnt > 0 && cnt <= 3) {
                nodes[63].bFan = true;
                nodes[63].byCount = cnt;
            }
        };

        // Check64: 双同刻 (preserves IL index bug `all[j + suitIdx] === id`!)
        fns[64] = (env, nodes) => {
            const all = collectAllTile(env);
            if (all.length !== 14) return;
            sortTiles(all);
            let ok = false;
            let cnt = 0;
            for (let suitIdx = 0; suitIdx < 3; ++suitIdx) {
                for (let j = 0; j < all.length - 2; ++j) {
                    if (j > 0 && all[j] === all[j - 1]) continue;
                    const id = all[j];
                    if (id <= suitIdx * 10 || id > suitIdx * 10 + 9) continue;
                    if (id !== all[j + suitIdx] || id !== all[j + 2]) continue;
                    const twoTris = [id, id, id, (id + 10) % 30, (id + 10) % 30, (id + 10) % 30];
                    if (!isSubSet(twoTris, all) || !checkWinNormal(getOtherMj(twoTris, all))) continue;
                    const threeTris = [id, id, id, (id + 10) % 30, (id + 10) % 30, (id + 10) % 30, (id + 20) % 30, (id + 20) % 30, (id + 20) % 30];
                    if (isSubSet(threeTris, all) && checkWinNormal(getOtherMj(threeTris, all))) continue;
                    ++cnt;
                    ok = true;
                }
            }
            if (ok) {
                nodes[64].bFan = true;
                nodes[64].byCount = cnt;
            }
        };

        // Check65: 双暗刻 (note: skips if concealed kongs ck === 2!)
        fns[65] = (env, nodes) => {
            const hand = collectHandTile(env);
            let cnt = 0, ck = 0;
            for (const [type] of env.sets) if (type === 9) { ++cnt; ++ck; }
            sortTiles(hand);
            const usedTri = [];
            for (let i = 0; i < hand.length - 2; ++i) {
                const id = hand[i];
                if (i > 0 && hand[i] === hand[i - 1]) continue;
                if (hand[i] === hand[i + 1] && hand[i] === hand[i + 2]) {
                    usedTri.push(id, id, id);
                    const rem = getOtherMj(usedTri, hand);
                    if (!checkWinNormal(rem)) { usedTri.pop(); usedTri.pop(); usedTri.pop(); continue; }
                    if ((env.byFlag === 1 || env.byFlag === 2 || env.byFlag === 3) && !isHave(rem, env.tLast)) {
                        usedTri.pop(); usedTri.pop(); usedTri.pop(); continue;
                    }
                    ++cnt;
                }
            }
            if (cnt >= 2 && ck !== 2) nodes[65].bFan = true;
        };

        // Check66: 暗杠
        fns[66] = (env, nodes) => {
            let ck = 0;
            for (const [type] of env.sets) if (type === 9) ++ck;
            if (ck === 1) nodes[66].bFan = true;
        };

        // Check67: 断幺
        fns[67] = (env, nodes) => {
            const all = collectAllTile(env);
            if (all.length !== 14) return;
            for (const x of [1, 9, 11, 19, 21, 29, ...TENCENT_HONORS]) if (isHave(all, x)) return;
            nodes[67].bFan = true;
            noCheck(nodes, 75);
        };

        // Check68: 一般高
        fns[68] = (env, nodes) => {
            const all = collectAllTile(env);
            if (all.length !== 14) return;
            let cnt = 0, ok = false;
            sortTiles(all);
            for (let i = 0; i < all.length - 5; ++i) {
                if (i > 0 && all[i] === all[i - 1]) continue;
                const id = all[i];
                if (id > 29 || id % 10 > 7) continue;
                const pair = [id, id + 1, id + 2, id, id + 1, id + 2];
                if (isSubSet(pair, all) && checkWinNormal(getOtherMj(pair, all))) {
                    ok = true;
                    ++cnt;
                    delTiles(all, pair);
                    break;
                }
            }
            if (!ok) return;
            sortTiles(all);
            for (let i = 0; i < all.length - 5; ++i) {
                if (i > 0 && all[i] === all[i - 1]) continue;
                const id = all[i];
                if (id > 29 || id % 10 > 7) continue;
                const pair = [id, id + 1, id + 2, id, id + 1, id + 2];
                if (isSubSet(pair, all) && checkWinNormal(getOtherMj(pair, all))) {
                    ++cnt;
                    break;
                }
            }
            nodes[68].bFan = true;
            nodes[68].byCount = cnt;
        };

        // Check69: 喜相逢
        fns[69] = (env, nodes) => {
            const all = collectAllTile(env);
            if (all.length !== 14) return;
            const cnt = checkWinGoodMeet(all);
            if (!cnt) return;
            nodes[69].bFan = true;
            nodes[69].byCount = cnt;
        };

        // Check70: 连六
        fns[70] = (env, nodes) => {
            const all = collectAllTile(env);
            if (all.length !== 14) return;
            let cnt = 0;
            for (let pass = 0; pass < 2; ++pass) {
                sortTiles(all);
                for (let i = 0; i < all.length - 5; ++i) {
                    if (i > 0 && all[i] === all[i - 1]) continue;
                    const id = all[i];
                    if (id > 24) break;
                    if (id % 10 > 4) continue;
                    const six = [id, id + 1, id + 2, id + 3, id + 4, id + 5];
                    if (isSubSet(six, all) && checkWinNormal(getOtherMj(six, all))) {
                        ++cnt;
                        delTiles(all, six);
                        break;
                    }
                }
            }
            if (!cnt) return;
            nodes[70].bFan = true;
            nodes[70].byCount = cnt;
        };

        // Check71: 老少副
        fns[71] = (env, nodes) => {
            const all = collectAllTile(env);
            if (all.length !== 14) return;
            let cnt = 0;
            for (let s = 0; s < 3; ++s) {
                for (let k = 0; k < 2; ++k) {
                    if (all.length < 7) break;
                    const pair = [1 + s * 10, 2 + s * 10, 3 + s * 10, 7 + s * 10, 8 + s * 10, 9 + s * 10];
                    if (!isSubSet(pair, all) || !checkWinNormal(getOtherMj(pair, all))) break;
                    ++cnt;
                    delTiles(all, pair);
                }
            }
            if (!cnt) return;
            nodes[71].bFan = true;
            nodes[71].byCount = cnt;
        };

        // Check72: 幺九刻
        fns[72] = (env, nodes) => {
            const all = collectAllTile(env);
            if (all.length !== 14) return;
            let cnt = checkWin19Triplet(all, env.byRoundWind, env.byPlayerWind, nodes);
            if (nodes[3].bFan) --cnt;
            if (cnt <= 0) return;
            nodes[72].bFan = true;
            nodes[72].byCount = cnt;
        };

        // Check73: 明杠
        fns[73] = (env, nodes) => {
            let ek = 0;
            for (const [type] of env.sets) if (type === 11 || type === 10) ++ek;
            if (ek === 1) nodes[73].bFan = true;
        };

        // Check74: 缺一门
        fns[74] = (env, nodes) => {
            const all = collectAllTile(env);
            if (all.length !== 14) return;
            let suits = 0;
            if (all.some((id) => id >= 1 && id <= 9)) ++suits;
            if (all.some((id) => id >= 11 && id <= 19)) ++suits;
            if (all.some((id) => id >= 21 && id <= 29)) ++suits;
            if (suits === 2) nodes[74].bFan = true;
        };

        // Check75: 无字
        fns[75] = (env, nodes) => {
            const all = collectAllTile(env);
            if (all.length !== 14) return;
            for (const h of TENCENT_HONORS) if (isHave(all, h)) return;
            nodes[75].bFan = true;
        };

        // Check76: 边张
        fns[76] = (env, nodes) => {
            const hand = collectHandTile(env);
            if (hand.length < 3) return;
            const id = env.tLast;
            if (id > 29 || (id % 10 !== 3 && id % 10 !== 7)) return;
            if (id % 10 === 3) {
                const s3 = [id - 2, id - 1, id];
                if (!isSubSet(s3, hand) || !checkWinNormal(getOtherMj(s3, hand))) return;
                if (checkWinNormal(getOtherMj([id - 1, id, id + 1], hand))) return;
                if (checkWinNormal(getOtherMj([id, id + 1, id + 2], hand))) return;
            }
            if (id % 10 === 7) {
                const s7 = [id, id + 1, id + 2];
                if (!isSubSet(s7, hand) || !checkWinNormal(getOtherMj(s7, hand))) return;
                if (checkWinNormal(getOtherMj([id - 1, id, id + 1], hand))) return;
                if (checkWinNormal(getOtherMj([id - 2, id - 1, id], hand))) return;
            }
            const tri = [id, id, id];
            if (isSubSet(tri, hand) && checkWinNormal(getOtherMj(tri, hand))) return;
            nodes[76].bFan = true;
        };

        // Check77: 坎张
        fns[77] = (env, nodes) => {
            const hand = collectHandTile(env);
            if (hand.length < 3) return;
            const id = env.tLast;
            if (id > 29 || id % 10 === 1 || id % 10 === 9) return;
            const mid = [id - 1, id, id + 1];
            if (!isSubSet(mid, hand) || !checkWinNormal(getOtherMj(mid, hand))) return;
            if (id % 10 > 2 && checkWinNormal(getOtherMj([id - 2, id - 1, id], hand))) return;
            if (id % 10 < 8 && checkWinNormal(getOtherMj([id, id + 1, id + 2], hand))) return;
            const tri = [id, id, id];
            if (isSubSet(tri, hand) && checkWinNormal(getOtherMj(tri, hand))) return;
            nodes[77].bFan = true;
        };

        // Check78: 单钓将
        fns[78] = (env, nodes) => {
            const hand = collectHandTile(env);
            const id = env.tLast;
            const pair = [id, id];
            if (!isSubSet(pair, hand) || !checkWinNoJiang(getOtherMj(pair, hand))) return;
            const tri = [id, id, id];
            if (isSubSet(tri, hand) && checkWinNormal(getOtherMj(tri, hand))) return;
            if (id <= 29 && id % 10 > 2 && isSubSet([id - 2, id - 1, id], hand) && checkWinNormal(getOtherMj([id - 2, id - 1, id], hand))) return;
            if (id <= 29 && id % 10 > 1 && id % 10 < 9 && isSubSet([id - 1, id, id + 1], hand) && checkWinNormal(getOtherMj([id - 1, id, id + 1], hand))) return;
            if (id <= 29 && id % 10 < 8 && isSubSet([id, id + 1, id + 2], hand) && checkWinNormal(getOtherMj([id, id + 1, id + 2], hand))) return;
            if (id <= 29 && id % 10 > 3) {
                const sub = [id - 3, id - 2, id - 1, id, id];
                if (isSubSet(sub, hand) && checkWinNoJiang(getOtherMj(sub, hand))) return;
            }
            if (id <= 29 && id % 10 < 7) {
                const sub = [id + 1, id + 2, id + 3, id, id];
                if (isSubSet(sub, hand) && checkWinNoJiang(getOtherMj(sub, hand))) return;
            }
            nodes[78].bFan = true;
        };

        // Check79: 自摸 (C++ sets bFan; C# MJNew omitted bFan=true!)
        fns[79] = (env, nodes) => {
            if (env.byFlag !== 0) return;
            if (!isCSharpPort) nodes[79].bFan = true;
        };

        // Check80 (node 100 in C#, 101 in C++): 花牌
        const flowerNodeIdx = isCSharpPort ? 100 : 101;
        fns[flowerNodeIdx] = (env, nodes) => {
            if (!env.byFlowerCount) return;
            nodes[flowerNodeIdx].bFan = true;
            nodes[flowerNodeIdx].byCount = env.byFlowerCount;
        };

        return fns;
    }

    function normalizeTencentEnv(input, opts = {}) {
        if (input && typeof input === "object" && !Array.isArray(input) && Array.isArray(input.hand) && Array.isArray(input.sets)) {
            return {
                hand: input.hand.slice(),
                sets: input.sets.map((s) => s.slice()),
                allSets: input.allSets || [input.sets, [], [], []],
                gives: input.gives || [[], [], [], []],
                tLast: input.tLast ?? input.hand[input.hand.length - 1],
                byRoundWind: input.byRoundWind ?? 0,
                byPlayerWind: input.byPlayerWind ?? 0,
                byTilesLeft: input.byTilesLeft ?? 20,
                byFlowerCount: input.byFlowerCount ?? 0,
                byFlag: input.byFlag ?? TENCENT_FLAG.ZIMO,
            };
        }
        const aids = typeof input === "string" ? _splitTiles(input) : input;
        const cmd = aids.cmd || aids[6] || {};
        const hand = aids[0].map((o) => tileToTencentId(o.id));
        const convertMelds = (sublist) => (sublist || []).map((m) => {
            if (m.length === 4) {
                const ut = _getUnifiedType ? _getUnifiedType(m) : (m.type || 0);
                const type = m.type % 4 === 0 ? TENCENT_SET.AN_GANG : (ut > 4 ? TENCENT_SET.BU_GANG : TENCENT_SET.MING_GANG);
                return [type, tileToTencentId(m[0].id)];
            }
            const sorted = m.map((o) => tileToTencentId(o.id)).sort((a, b) => a - b);
            const isSeq = sorted[0] !== sorted[1];
            return [isSeq ? TENCENT_SET.CHI : TENCENT_SET.PON, sorted[0]];
        });
        const players = aids[5] || [];
        const sets = convertMelds(aids[1]);
        const allSets = [sets, convertMelds(players[1]?.subtiles), convertMelds(players[2]?.subtiles), convertMelds(players[3]?.subtiles)];
        const gives = [0, 1, 2, 3].map((p) => (players[p]?.kawa || []).map((o) => tileToTencentId(o.id)));
        const zimo = opts.zimo !== undefined ? opts.zimo : (cmd.wintype === 1 || cmd.wintype === 3 || cmd.wintype === undefined);
        let byFlag = opts.byFlag;
        if (byFlag === undefined) {
            if (cmd.flags?.[4]) byFlag = TENCENT_FLAG.GANG_KAI;
            else if (cmd.flags?.[5]) byFlag = TENCENT_FLAG.QIANG_GANG;
            else byFlag = zimo ? TENCENT_FLAG.ZIMO : TENCENT_FLAG.RON;
        }
        const byTilesLeft = opts.byTilesLeft !== undefined ? opts.byTilesLeft : (cmd.flags?.[3] ? 0 : 20);
        if (cmd.flags?.[7] && !zimo && gives[1].length === 0) {
            // Convenience for "+last tile" calc strings when using ~Q without explicit kawa
            const tLastId = opts.tLast !== undefined ? opts.tLast : hand[hand.length - 1];
            const visibleInSets = sets.reduce((acc, [tp, tid]) => acc + (tp === 1 && (tLastId >= tid && tLastId <= tid + 2) ? 1 : tp === 7 && tid === tLastId ? 3 : 0), 0);
            for (let k = visibleInSets; k < 4; ++k) gives[1].push(tLastId);
        }
        return {
            hand,
            sets,
            allSets,
            gives,
            tLast: opts.tLast !== undefined ? opts.tLast : hand[hand.length - 1],
            byRoundWind: opts.byRoundWind ?? ((cmd.gw ?? 27) - 27),
            byPlayerWind: opts.byPlayerWind ?? ((cmd.mw ?? 27) - 27),
            byTilesLeft,
            byFlowerCount: opts.byFlowerCount ?? (aids[2] ? aids[2].length : 0),
            byFlag,
        };
    }

    function scoreTencentGB(input, opts = {}) {
        const variant = opts.variant === "csharp" ? "csharp" : "cpp";
        const checkFns = createCheckFns(variant);
        const env = normalizeTencentEnv(input, opts);
        const nodes = Array(128).fill(null);
        for (const [idx, szFanName, byFanNumber] of TENCENT_FAN_SPECS) {
            const nodeIdx = idx === 100 && variant === "cpp" ? 101 : idx;
            nodes[nodeIdx] = {
                idx: nodeIdx,
                fanId: nodeToCalcFanId(nodeIdx),
                szFanName,
                byFanNumber,
                bFan: false,
                bCheck: true,
                byCount: 1,
                check: checkFns[nodeIdx],
            };
        }
        for (let i = 0; i < 128; ++i) {
            const nd = nodes[i];
            if (nd && nd.check && nd.bCheck) nd.check(env, nodes);
        }
        // Engine loop only sums i < 100 (excluding 花牌 at node 100/101); C# loop also omitted `* byCount`.
        let engineTotal = 0;
        let actualSum = 0;
        const hits = [];
        for (let i = 0; i < nodes.length; ++i) {
            const nd = nodes[i];
            if (!nd || !nd.bFan) continue;
            if (i < 100) engineTotal += variant === "csharp" ? nd.byFanNumber : nd.byFanNumber * nd.byCount;
            actualSum += nd.byFanNumber * nd.byCount;
            hits.push({
                nodeIdx: i,
                fanId: nd.fanId,
                name: nd.szFanName,
                score: nd.byFanNumber,
                count: nd.byCount,
            });
        }
        return {
            variant,
            totalFan: engineTotal,
            totalWithFlowers: actualSum,
            fans: hits,
            env,
        };
    }

    const exported = {
        TENCENT_FLAG,
        TENCENT_SET,
        TENCENT_FAN_SPECS,
        tileToTencentId,
        tencentIdToTile,
        nodeToCalcFanId,
        checkWinNormal,
        checkWinNoJiang,
        checkWinWith1,
        checkWinWith5,
        checkWinTriplet,
        checkWinCollect,
        scoreTencentGB,
    };

    if (typeof root !== "undefined") Object.assign(root, exported);
    if (typeof module !== "undefined" && module.exports) module.exports = exported;

    if (typeof require === "function" && typeof module !== "undefined" && require.main === module) {
        const arg = process.argv[2];
        if (!arg) {
            console.log("Usage: node mahjong-score-tencent.js \"123m456p789s111z22z+E=1\" [--csharp]");
            process.exit(0);
        }
        const res = scoreTencentGB(arg, { variant: process.argv.includes("--csharp") ? "csharp" : "cpp" });
        console.log(JSON.stringify({ variant: res.variant, totalFan: res.totalFan, totalWithFlowers: res.totalWithFlowers, fans: res.fans }, null, 2));
    }
})(typeof globalThis !== "undefined" ? globalThis : this);
