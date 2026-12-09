function realdvd(tiles, full_tcnt, guse) {
    const nm = Math.floor(full_tcnt / 3);
    const np = full_tcnt % 3 ? 1 : 0;
    const { dvd, ldDvd } = prepareDvd(nm, np, tiles);
    const cnt = kernelRealDvd(tiles, nm, np, dvd, ldDvd, guse);
    return { cnt, dvd, ldDvd };
}
function kernelRealDvd(tiles, nm, np, dvd, ldDvd, guse, em = 0, ep = 0, i = 0, ui = 0, uj = 0, aj = 0, bj = 0, cj = 0) {
    if (i >= sizeUT)
        if (em === nm && ep === np) return 1;
        else return 0;
    const dpi = indexDvd(ldDvd, em, ep, i, ui, uj, aj, bj, cj);
    if (dvd[dpi] !== null) return dvd[dpi].cnt;
    let nxti;
    for (nxti = i + 1; nxti < sizeUT; ++nxti) if (guse[nxti] !== Infinity) break;
    if (guse[i] === Infinity) {
        // only when i === 0, which means all usage should be 0
        const ans = kernelRealDvd(tiles, nm, np, dvd, ldDvd, guse, em, ep, nxti, 0, 0, 0, 0, 0);
        if (ans) dvd[dpi] = { cnt: ans, nxt: [{ p: 0, s: 0, k: 0, nxti, dpi: indexDvd(ldDvd, em, ep, nxti, 0, 0, 0, 0, 0) }] };
        return ans;
    }
    dvd[dpi] = { cnt: 0, nxt: [] };
    let [ra, rb, rc] = [tiles[JokerA[i]] - aj, tiles[JokerB[i]] - bj, tiles[JokerC] - cj];
    let ei = tiles[i];
    if (JokerA[i] !== JokerA[nxti]) ((ei += ra), (ra = aj = 0));
    if (JokerB[i] !== JokerB[nxti]) ((ei += rb), (rb = bj = 0));
    if (i >= sizeUT) ((ei += rc), (rc = cj = 0));
    const rsum = ra + rb + rc;
    const mp = np - ep;
    const ms = SeqCheck(i) && guse[i + 1] !== Infinity && guse[i + 2] !== Infinity;
    for (let p = 0; p <= mp; ++p)
        for (let s = 0; !s || ms; ++s) {
            let [ti, tj, tk] = [s + ui + p * 2, s + uj, s];
            let es = 0;
            if (s) {
                ((es += Math.max(tj - tiles[i + 1], 0)), (tj = Math.min(tj, tiles[i + 1])));
                ((es += Math.max(tk - tiles[i + 2], 0)), (tk = Math.min(tk, tiles[i + 2])));
            }
            const jk = rsum - es - Math.max(ti - ei, 0); // jokers can used in Kezi
            if (jk < 0) break; // joker used exceed by seq and pair
            const rk = Math.max(ei - ti, 0); // cnt of remain real tiles
            const mmk = Math.ceil(rk / 3); // all remain real tiles show be used in Kezi
            const rmk = Math.floor((rk + jk) / 3);
            for (let k = mmk; k <= rmk; ++k) {
                let e = Math.max(ti + k * 3 - ei, 0) + es;
                const uaj = Math.min(ra, e);
                const ubj = Math.min(rb, e - uaj);
                const ucj = Math.min(rc, e - uaj - ubj);
                const ans = kernelRealDvd(tiles, nm, np, dvd, ldDvd, guse, em + s + k, ep + p, nxti, tj, tk, aj + uaj, bj + ubj, cj + ucj);
                if (ans) {
                    dvd[dpi].cnt += ans;
                    dvd[dpi].nxt.push({ p, s, k, nxti, dpi: indexDvd(ldDvd, em + s + k, ep + p, nxti, tj, tk, aj + uaj, bj + ubj, cj + ucj) });
                }
            }
        }
    return dvd[dpi].cnt;
}
function cartesianProduct(g, arrays, prefix = Array(arrays.length).fill(null), i = 0) {
    if (arrays.length === i) {
        g(prefix);
        return;
    }
    const currect = arrays[i];
    for (let j = 0; j < currect.length; ++j) {
        prefix[i] = currect[j];
        cartesianProduct(g, arrays, prefix, i + 1);
    }
}
function MeldsPermutation(aids, tiles = getTiles(aids[0]), full_tcnt = aids[0].length, ota = Array(sizeUT).fill(0), guse = guseall, openseq = true) {
    let submeld = ArrayMap(aids[1].length, () => []);
    let [ek, ck] = [0, 0];
    let nsubots = 1;
    for (let i = 0; i < aids[1].length; ++i) {
        let wfc = aids[1][i].map((x) => x.id);
        if (wfc.length === 3) wfc = wfc.sort((a, b) => a - b);
        if (openseq && isSeq(wfc))
            if (wfc[2] < sizeUT) submeld[i].push(wfc);
            else {
                const [a, b] = wfc;
                if (isSeq([a - 1, a, b])) submeld[i].push([a - 1, a, b]);
                if (isSeq([a, b, b + 1])) submeld[i].push([a, b, b + 1]);
                if (isSeq([a, a + 1, b])) submeld[i].push([a, a + 1, b]);
            }
        else {
            for (let j = 0; j < sizeUT; ++j)
                if (canBeReal(j, wfc)) {
                    submeld[i].push(wfc.length === 3 ? tri[j] : quad[j]);
                    if (wfc.length === 3 && wfc[1] >= sizeUT && SeqCheck(j)) submeld[i].push(seq[j]);
                }
            if (wfc.length === 4)
                if (aids[1][i].type % 4 === 0) ++ck;
                else ++ek;
        }
        let reduce = [];
        for (let j = 0; j < submeld[i].length; ++j) {
            let skip = false;
            for (let k = 0; k < submeld[i][j].length; ++k) {
                if (guse[submeld[i][j][k]] === Infinity) {
                    skip = true;
                    break;
                }
            }
            if (!skip) reduce.push(submeld[i][j]);
        }
        submeld[i] = reduce;
        nsubots *= submeld[i].length;
    }
    const { cnt, dvd } = realdvd(tiles, full_tcnt, guse);
    const nmp = Math.floor(full_tcnt / 3) + (full_tcnt % 3 ? 1 : 0);
    let melds = Array(nmp).fill(null);
    let msze = 0;
    function dfs(f, i = 0, dpi = 0) {
        if (msze === nmp) {
            f(melds, ota);
            return;
        }
        const ans = dvd[dpi];
        for (let j = 0; j < ans.nxt.length; ++j) {
            const n = ans.nxt[j];
            for (let p = 0; p < n.p; ++p) melds[msze++] = pair[i];
            for (let s = 0; s < n.s; ++s) melds[msze++] = seq[i];
            for (let k = 0; k < n.k; ++k) melds[msze++] = tri[i];
            ota[i] += n.p * 2 + n.s + n.k * 3;
            if (n.s) ((ota[i + 1] += n.s), (ota[i + 2] += n.s));
            dfs(f, n.nxti, n.dpi);
            msze -= n.p + n.s + n.k;
            ota[i] -= n.p * 2 + n.s + n.k * 3;
            if (n.s) ((ota[i + 1] -= n.s), (ota[i + 2] -= n.s));
        }
    }
    return { itsubots: (g) => cartesianProduct(g, submeld), itots: dfs, nsubots, nots: cnt, ck, ek };
}
// ============================================================================
// Guobiao Fan Score Definitions & Helpers
// ============================================================================
const GBScoreArray = [
    undefined, 88, 88, 88, 88, 88, 88, 88, 64, 64, 64, 64, 64, 64, 48, 48, 32, 32, 32,
    24, 24, 24, 24, 24, 24, 24, 24, 24, 16, 16, 16, 16, 16, 16, 12, 12, 12, 12, 12,
    8, 8, 8, 8, 8, 8, 8, 8, 8, 6, 6, 6, 6, 6, 6, 6, 4, 4, 4, 4, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2,
    1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0.01, 5, undefined, 0, 0, 0, 8, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
    0, undefined, 0, 0, 0, 0, 0
];

function GBGetFanValue(id) {
    if (id === 83) return (GBScoreArray[60] ?? 2) + (GBScoreArray[61] ?? 2);
    return GBScoreArray[id] ?? 0;
}

function GBUpdateFan(ans, id, n = 1) {
    if (n === 0) return 0;
    const nv = GBGetFanValue(id);
    if (!(nv > 0)) return 0;
    if (ans.val !== undefined) ans.val += nv * n;
    if (ans.v !== undefined) ans.v += nv * n;
    const targetFan = ans.fan ?? ans.f;
    if (targetFan) {
        if (n === 1) targetFan.push(id);
        else if (n > 1) targetFan.push(...Array(n).fill(id));
        else if (n === -1) targetFan.push(-id);
        else if (n < -1) targetFan.push(...Array(-n).fill(-id));
    }
    return n;
}

// ============================================================================
// Guobiao Meld-Binding Hypergraph Solver (GBSeqBind / GBTriBind)
// ============================================================================
const seqsave = new Map(), trisave = new Map();
let [seq_miss, seq_total, tri_miss, tri_total] = [0, 0, 0, 0];

function GetHeadFromId(id) { return (id + 1) * sizeAT; }
function GetIdFromHead(head) { return head / sizeAT - 1; }
function Get19KFan(osid) {
    if (osid === 83) return GBGetFanValue(83);
    if (osid === 183) return GBGetFanValue(83) - (GBScoreArray[73] ?? 1);
    if (osid === 59 || osid === 60 || osid === 61) return GBScoreArray[osid] ?? 2;
    if (osid === 73) return GBScoreArray[73] ?? 1;
    return (osid >= 159 && osid <= 161) ? (GBScoreArray[osid - 100] ?? 2) - (GBScoreArray[73] ?? 1) : 0;
}
function saveBindCache(cache, name, key, ans) {
    try { cache.set(key, ans); } catch { (cache.clear(), console.warn(`${name} cleared`)); }
    return ans;
}
function packBindAns(res) {
    const fan = [];
    for (const it of res.chosen) fan.push(...it.fan);
    return { val: res.val, fan };
}
function getJumpRanks(sp, lim = sp.length - 1) {
    const arr = [0], end = Math.min(lim, sp.length - 1);
    for (let r = 1; r <= end; ++r) if (sp[r] > sp[r - 1]) arr.push(r);
    return arr;
}
function applyBindEdge(compId, compSize, usedType, vs, tmsk) {
    const target = compId[vs[0]], n = compId.length;
    for (let j = 1; j < vs.length; ++j) {
        const oldC = compId[vs[j]];
        if (compSize) ((compSize[target] += compSize[oldC]), (compSize[oldC] = 0));
        for (let u = 0; u < n; ++u) if (compId[u] === oldC) compId[u] = target;
    }
    for (let j = 0; j < vs.length; ++j) usedType[vs[j]] |= tmsk;
}

// --- 1. Declarative Hyperedge Catalogs & Unified Deduction Instantiation ---
const BIND_OP_CODE = new Uint8Array(200);
[59, 60, 61, 73, 83, 159, 160, 161, 183].forEach((v, i) => (BIND_OP_CODE[v] = i + 1));
const BIND_SUIT_PERMS = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]];
const BIND_SUIT_PAIRS = [[0, 1], [0, 2], [1, 2]];
const [BIND_MIX3_2SUIT, BIND_MIX4_3SUIT] = [[], []];
for (let x = 0; x < 81; ++x) {
    const t = [x % 3, ((x / 3) | 0) % 3, ((x / 9) | 0) % 3, ((x / 27) | 0) % 3];
    if (x < 27) {
        const m3 = (1 << t[0]) | (1 << t[1]) | (1 << t[2]);
        if (m3 === 3 || m3 === 5 || m3 === 6) BIND_MIX3_2SUIT.push(t.slice(0, 3));
    }
    if (((1 << t[0]) | (1 << t[1]) | (1 << t[2]) | (1 << t[3])) === 7) BIND_MIX4_3SUIT.push(t);
}

function makeBindPat(tiles, tmsk, baseVal, baseFan, opts) {
    const groups = [];
    for (const tile of tiles)
        if (groups.length && groups[groups.length - 1].tile === tile) ++groups[groups.length - 1].cnt;
        else groups.push({ tile, cnt: 1 });
    return {
        tiles, groups, k: tiles.length, rank: tiles.length - 1, tmsk, baseVal, baseFan,
        suit: -1, hunIdx: -1, queIdx: -1, pon1: 0, opMode: 0, opSkipIdx: -1, dupReqs: null, ...opts,
    };
}

const CROSS_TUPLES = { 3: BIND_SUIT_PERMS, 4: BIND_MIX4_3SUIT, 5: BIND_MIX3_2SUIT };

// Spec: [scope (1=single-suit, 2=2-suit pair, 3=3-suit, 4=3-suit k=4, 5=2-suit k=3), maxN, k, step, baseVal, baseFan, tmsk, queIdx, pon1, dupReqs?]
function buildSuitedCatalog(specs) {
    const pats = [];
    for (const [scope, maxN, k, d, baseVal, baseFan, tmsk, queIdx, pon1, dupReqs = null] of specs)
        if (scope === 1)
            for (let st = 0; st < 3; ++st)
                for (let n = 0; n <= maxN; ++n)
                    pats.push(makeBindPat(Array.from({ length: k }, (_, j) => st * 9 + n + j * d), tmsk, baseVal, baseFan, { suit: st, queIdx, pon1, dupReqs }));
        else
            for (let n = 0; n <= maxN; ++n)
                if (scope === 2)
                    for (const [s0, s1] of BIND_SUIT_PAIRS)
                        if (k === 2) pats.push(makeBindPat([s0 * 9 + n, s1 * 9 + n], tmsk, baseVal, baseFan, { queIdx, pon1, dupReqs }));
                        else {
                            pats.push(makeBindPat([s0 * 9 + n, s0 * 9 + n, s1 * 9 + n], tmsk, baseVal, baseFan, { queIdx, pon1, dupReqs, twoSuitCross: true }));
                            pats.push(makeBindPat([s0 * 9 + n, s1 * 9 + n, s1 * 9 + n], tmsk, baseVal, baseFan, { queIdx, pon1, dupReqs, twoSuitCross: true }));
                        }
                else if (scope === 3 && d === 0)
                    pats.push(makeBindPat([n, 9 + n, 18 + n], tmsk, baseVal, baseFan, { queIdx, pon1, dupReqs }));
                else {
                    const extra = scope === 5 ? { queIdx, pon1, dupReqs, twoSuitCross: true } : { queIdx, pon1, dupReqs };
                    for (const p of CROSS_TUPLES[scope])
                        pats.push(makeBindPat(p.map((st, j) => st * 9 + n + j * d).sort((a, b) => a - b), tmsk, baseVal, baseFan, extra));
                }
    return pats;
}

let SEQ_STATIC_CATALOG, TRI_SUITED_CATALOG, HONOR_BIND_SPECS, TRI_WIND_CATALOG, TRI_DRAGON_CATALOG;
function buildHonorCatalog(m, bigMsk, bigKind, smallMsk, smallKind, subMsk, subKind, bigDupIdx, smallDupIdx, subDupIdx) {
    const pats = [];
    const add = (tiles, tmsk, kind, dupReqs = null) => {
        const [baseVal, fanId, hunIdx, queIdx, pon1, opMode, opSkipIdx] = HONOR_BIND_SPECS[kind];
        pats.push(makeBindPat(tiles, tmsk, baseVal, [fanId], { kind, hunIdx, queIdx, pon1, opMode, opSkipIdx, dupReqs }));
    };
    const genComb = (len, cb) => {
        const cur = [];
        (function dfs(start) {
            if (cur.length === len) { cb(cur); return; }
            for (let i = start; i < m; ++i) (cur.push(i), dfs(i), cur.pop());
        })(0);
    };
    genComb(m, (cur) => add(cur.slice(), bigMsk, bigKind, new Set(cur).size === m ? null : [bigDupIdx]));
    genComb(m - 1, (cur) => {
        const subDist = new Set(cur).size === m - 1;
        add(cur.slice(), subMsk, subKind, subDist ? null : [subDupIdx]);
        for (let p = 0; p < m; ++p) {
            const isDist = subDist && !cur.includes(p);
            add([...cur, p + m], smallMsk, smallKind, isDist ? null : [smallDupIdx]);
        }
    });
    for (let i = 0; i < m; ++i) {
        add([i, i], 1024, 6, [84, 85]);
        add([i, i, i], 64, 7, [83, 85]);
    }
    return pats;
}
function rebuildGBStaticCatalogs() {
    SEQ_STATIC_CATALOG = buildSuitedCatalog([
        [1, 6, 4, 0, GBScoreArray[14] - 3 * GBScoreArray[64], [14, -64, -64, -64], 1, 16, 0], [1, 6, 3, 0, GBScoreArray[23], [23], 4, -1, 0], [1, 6, 2, 0, GBScoreArray[69], [69], 128, -1, 0],
        [1, 6, 2, 0, GBScoreArray[70], [70], 128 | 256, -1, 0],
        [1, 3, 4, 1, GBScoreArray[16], [16], 2, 44, 0], [1, 0, 4, 2, GBScoreArray[16], [16], 2, 44, 0], [1, 0, 3, 3, GBScoreArray[28], [28], 8, -1, 0],
        [1, 4, 3, 1, GBScoreArray[30], [30], 2048, -1, 0], [1, 2, 3, 2, GBScoreArray[30], [30], 2048, -1, 0],
        [1, 3, 2, 3, GBScoreArray[71], [71], 1024, -1, 0], [1, 0, 2, 6, GBScoreArray[72], [72], 512, -1, 0],
        [3, 0, 3, 3, GBScoreArray[39], [39], 16, -1, 0], [3, 6, 3, 0, GBScoreArray[41], [41], 32, -1, 0], [3, 4, 3, 1, GBScoreArray[50], [50], 64, -1, 0],
        [2, 6, 2, 0, GBScoreArray[70], [70], 256, -1, 0],
        [4, 3, 4, 1, GBScoreArray[95], [95], 4096, -1, 0], [5, 4, 3, 1, GBScoreArray[97], [97], 8192, -1, 0], [5, 0, 3, 3, GBScoreArray[98], [98], 16384, -1, 0],
    ]);
    TRI_SUITED_CATALOG = buildSuitedCatalog([
        [1, 5, 4, 1, GBScoreArray[15], [15], 1, 17, 1], [1, 6, 3, 1, GBScoreArray[24], [24], 32, -1, 0],
        [1, 8, 3, 0, GBScoreArray[32], [32], 64, -1, 0, [83]], [2, 8, 3, 0, GBScoreArray[32], [32], 64, -1, 0, [83]],
        [1, 8, 2, 0, GBScoreArray[65], [65], 1024, -1, 0, [84]],
        [3, 8, 3, 0, GBScoreArray[32], [32], 64, -1, 0], [3, 6, 3, 1, GBScoreArray[42], [42], 256, -1, 0], [2, 8, 2, 0, GBScoreArray[65], [65], 1024, -1, 0],
        [4, 5, 4, 1, GBScoreArray[94], [94], 2, -1, 0], [5, 6, 3, 1, GBScoreArray[96], [96], 4, -1, 0],
    ]);
    // Spec: [baseVal, fanId, hunIdx, queIdx, pon1, opMode, opSkipIdx]
    HONOR_BIND_SPECS = [
        [GBScoreArray[1], 1, 20, -1, 1, 1, -1], [GBScoreArray[9], 9, 21, -1, 0, 2, 35], [GBScoreArray[38], 38, -1, 15, 0, 2, 34],
        [GBScoreArray[2], 2, -1, 13, 0, 3, -1], [GBScoreArray[10], 10, -1, 14, 0, 3, -1], [GBScoreArray[54], 54, -1, -1, 0, 3, -1],
        [GBScoreArray[65], 65, -1, -1, 0, 0, -1], [GBScoreArray[32], 32, -1, -1, 0, 0, -1],
    ];
    [TRI_WIND_CATALOG, TRI_DRAGON_CATALOG] = [
        buildHonorCatalog(4, 2, 0, 4, 1, 128, 2, 77, 78, 79),
        buildHonorCatalog(3, 8, 3, 16, 4, 512, 5, 80, 81, 82),
    ];
    seqsave.clear();
    trisave.clear();
    refreshGBPredictBounds();
}

function instantiateBindCatalog(catalog, s, ma, numTiles, pon, setting) {
    const tileCnt = new Int32Array(numTiles), out = [];
    let commonMa = -1;
    for (let i = 0; i < s.length; ++i) (++tileCnt[s[i]], (commonMa &= ma[i]));
    for (const p of catalog) {
        if (commonMa & p.tmsk || (p.dupReqs && p.dupReqs.some((idx) => !setting[idx])) || p.groups.some((g) => tileCnt[g.tile] < g.cnt)) continue;
        let val = p.baseVal;
        const extraFan = [];
        if (p.hunIdx >= 0 && !setting[p.hunIdx] && pon & 2) ((val -= GBScoreArray[49]), extraFan.push(-49));
        if (p.queIdx >= 0 && !setting[p.queIdx] && pon & 4) ((val -= GBScoreArray[75]), extraFan.push(-75));
        if (p.pon1 && pon & 1) ((val -= GBScoreArray[48]), extraFan.push(-48));
        if (val <= 0) continue;
        const fan = extraFan.length ? p.baseFan.concat(extraFan) : p.baseFan;
        const opMode = p.opSkipIdx >= 0 && setting[p.opSkipIdx] ? 0 : p.opMode;
        out.push({ ...p, val, fan, extraFan, opMode, density: val / p.rank });
    }
    return out;
}

// --- 2. Suited Relaxation Upper-Bounder (Kruskal Rank + 7-Subset Submodular DP) ---
function solveBindRankDP(items, capRank) {
    const dp = new Int32Array(capRank + 1);
    let maxR = 0;
    for (const { rank: rk, capCount: cnt, val, cumKruskalCap } of items) {
        const kCap = cumKruskalCap !== undefined ? Math.min(capRank, cumKruskalCap) : capRank;
        if (cnt <= 0 || rk > kCap) continue;
        for (let rem = cnt, step = 1; rem > 0; step <<= 1) {
            const take = Math.min(step, rem), w = rk * take, v = val * take;
            if (w <= kCap) {
                const lim = Math.min(kCap, maxR + w);
                for (let r = lim; r >= w; --r) if (dp[r - w] + v > dp[r]) dp[r] = dp[r - w] + v;
                if (lim > maxR) maxR = lim;
            }
            rem -= take;
        }
        for (let r = 1; r <= maxR; ++r) if (dp[r - 1] > dp[r]) dp[r] = dp[r - 1];
    }
    for (let r = 1; r <= capRank; ++r) if (dp[r - 1] > dp[r]) dp[r] = dp[r - 1];
    return dp;
}

function maxCrossRankVal(leftG, u0, u1, u2, profM3, profM4, c2Cap, c2Val, allowTwoSuitM3 = false) {
    if (leftG <= 0) return 0;
    let cap01 = leftG, cap02 = leftG, cap12 = leftG;
    const sub = u0 >= 0 && !allowTwoSuitM3;
    if (sub) {
        cap01 = u0 > 0 && u1 > 0 ? u0 + u1 - 1 : 0;
        cap02 = u0 > 0 && u2 > 0 ? u0 + u2 - 1 : 0;
        cap12 = u1 > 0 && u2 > 0 ? u1 + u2 - 1 : 0;
    }
    const m4Lim = profM4 ? Math.min(Math.floor(leftG / 3), profM4.length - 1, sub && (u0 <= 0 || u1 <= 0 || u2 <= 0) ? 0 : leftG) : 0;
    let best = 0;
    for (let m4 = 0; m4 <= m4Lim; ++m4) {
        const remG = leftG - 3 * m4;
        const useSub = sub && m4 === 0;
        const m3Lim = Math.min(remG >> 1, profM3.length - 1, useSub ? Math.min(cap01, cap02, cap12) : remG);
        const base4 = profM4 ? profM4[m4] : 0;
        for (let m3 = 0; m3 <= m3Lim; ++m3) {
            const pairCap = useSub ? Math.max(0, cap01 - m3) + Math.max(0, cap02 - m3) + Math.max(0, cap12 - m3) : remG;
            const v = base4 + profM3[m3] + Math.min(remG - 2 * m3, c2Cap, pairCap) * c2Val;
            if (v > best) best = v;
        }
    }
    return best;
}

function createSuitedBounder(s, tileVerts, compId, usedType, activePats, extProfiles) {
    const n = s.length, mPat = activePats.length;
    const ubParent = new Int32Array(n), seenComp = new Int32Array(n);
    const suitParents = [new Int32Array(n), new Int32Array(n), new Int32Array(n)];
    const activeTileFlag = new Uint8Array(27), availByTile = new Int32Array(27), usedSuitRanks = [0, 0, 0];
    let stamp = 0;
    const findP = (arr, x) => { while (arr[x] !== x) ((arr[x] = arr[arr[x]]), (x = arr[x])); return x; };

    function computeTightProfile(pIdx, remRank) {
        for (let v = 0; v < n; ++v)
            ubParent[v] = suitParents[0][v] = suitParents[1][v] = suitParents[2][v] = compId[v];
        let rGlobal = 0;
        const rSuit = [0, 0, 0], suitItems = [[], [], []], crossItems = [], globalItems = [];
        for (let i = pIdx; i < mPat; ) {
            const { val, tmsk, rank: rk, k } = activePats[i];
            (availByTile.fill(0), activeTileFlag.fill(0));
            for (let v = 0; v < n; ++v) if (!(usedType[v] & tmsk)) ++availByTile[s[v]];
            const copiesSuit = [0, 0, 0];
            let crossCopies = 0, cross3Suit = true;
            for (; i < mPat && activePats[i].val === val && activePats[i].tmsk === tmsk && activePats[i].rank === rk; ++i) {
                const pat = activePats[i];
                if (pat.rank > remRank) continue;
                let copies = n;
                for (const { tile, cnt: need } of pat.groups) {
                    const av = availByTile[tile];
                    if (av < need) { copies = 0; break; }
                    ++stamp;
                    let cCnt = 0;
                    for (const v of tileVerts[tile])
                        if (!(usedType[v] & tmsk) && seenComp[compId[v]] !== stamp) ((seenComp[compId[v]] = stamp), ++cCnt);
                    if (cCnt < need) { copies = 0; break; }
                    copies = Math.min(copies, need === 1 ? av : Math.min((av / need) | 0, ((cCnt - 1) / (need - 1)) | 0));
                }
                if (copies <= 0) continue;
                pat.suit >= 0 ? (copiesSuit[pat.suit] += copies) : ((crossCopies += copies), pat.twoSuitCross && (cross3Suit = false));
                let rootG = -1, rootS = -1;
                for (const { tile } of pat.groups) {
                    activeTileFlag[tile] = 1;
                    for (const v of tileVerts[tile]) {
                        if (usedType[v] & tmsk) continue;
                        const rg = findP(ubParent, v);
                        rootG === -1 ? (rootG = rg) : rg !== rootG && ((ubParent[rg] = rootG), ++rGlobal);
                        if (pat.suit >= 0) {
                            const sp = suitParents[pat.suit], rs = findP(sp, v);
                            rootS === -1 ? (rootS = rs) : rs !== rootS && ((sp[rs] = rootS), ++rSuit[pat.suit]);
                        }
                    }
                }
            }
            const suitAv = [0, 0, 0];
            for (let t = 0; t < 27; ++t) if (activeTileFlag[t]) suitAv[ColorArray[t]] += availByTile[t];
            const totAv = suitAv[0] + suitAv[1] + suitAv[2];
            let sumCap = 0;
            for (let st = 0; st < 3; ++st) {
                const sCap = Math.min(copiesSuit[st], (suitAv[st] / k) | 0, (rSuit[st] / rk) | 0);
                if (sCap > 0) (suitItems[st].push({ rank: rk, capCount: sCap, val, cumKruskalCap: rSuit[st] }), (sumCap += sCap));
            }
            if (crossCopies > 0) {
                const is3Suit = cross3Suit && k !== 2;
                const cCap = Math.min(
                    crossCopies,
                    (totAv / k) | 0,
                    (rGlobal / rk) | 0,
                    is3Suit ? Math.min(suitAv[0], suitAv[1], suitAv[2]) : totAv - Math.max(suitAv[0], suitAv[1], suitAv[2]),
                );
                if (cCap > 0) (crossItems.push({ rank: rk, capCount: cCap, val, twoSuit: !cross3Suit }), (sumCap += cCap));
            }
            if (sumCap > 0) {
                const gCap = Math.min(sumCap, (totAv / k) | 0, (rGlobal / rk) | 0);
                if (gCap > 0) globalItems.push({ rank: rk, capCount: gCap, val, cumKruskalCap: rGlobal });
            }
        }
        const dpGlobal = rGlobal > 0 && remRank > 0 ? solveBindRankDP(globalItems, remRank) : new Int32Array(remRank + 1);
        return { dpGlobal, suitItems, crossItems, rSuit, rGlobal };
    }

    function scalarUB(pIdx, remRank, curVal, touchedMask) {
        const { dpGlobal, suitItems, crossItems, rSuit, rGlobal } = computeTightProfile(pIdx, remRank);
        if (rGlobal === 0) return curVal;
        const capR = Math.min(remRank, rGlobal);
        const profS = [0, 1, 2].map((st) =>
            extProfiles && !(touchedMask & (1 << st)) ? extProfiles[st] : solveBindRankDP(suitItems[st], Math.min(capR, rSuit[st])),
        );
        const c4Items = [], c3Items = [];
        let c2Cap = 0, c2Val = 0, hasTwoSuitM3 = false;
        for (const it of crossItems)
            if (it.rank === 3) c4Items.push({ rank: 1, capCount: it.capCount, val: it.val });
            else if (it.rank === 2) (c3Items.push({ rank: 1, capCount: it.capCount, val: it.val }), it.twoSuit && (hasTwoSuitM3 = true));
            else ((c2Cap += it.capCount), (c2Val = Math.max(c2Val, it.val)));
        const profM4 = c4Items.length ? solveBindRankDP(c4Items, Math.floor(capR / 3)) : null;
        const profM3 = solveBindRankDP(c3Items, capR >> 1);
        const jS = [0, 1, 2].map((st) => getJumpRanks(profS[st], capR));
        const submod = Boolean(extProfiles && !(touchedMask & 8));
        const [c0, c1, c2] = submod ? [0, 1, 2].map((st) => extProfiles.ns[st] - usedSuitRanks[st]) : [0, 0, 0];

        let bestSplit = 0;
        for (const dr0 of jS[0])
            for (const dr1 of jS[1]) {
                if (dr0 + dr1 > capR) break;
                for (const dr2 of jS[2]) {
                    const leftG = capR - (dr0 + dr1 + dr2);
                    if (leftG < 0) break;
                    const cross = submod
                        ? maxCrossRankVal(leftG, c0 - dr0, c1 - dr1, c2 - dr2, profM3, profM4, c2Cap, c2Val, hasTwoSuitM3)
                        : maxCrossRankVal(leftG, -1, -1, -1, profM3, profM4, c2Cap, c2Val, hasTwoSuitM3);
                    const v = profS[0][dr0] + profS[1][dr1] + profS[2][dr2] + cross;
                    if (v > bestSplit) bestSplit = v;
                }
            }
        return curVal + Math.min(dpGlobal[remRank], bestSplit);
    }

    return { usedSuitRanks, computeTightProfile, scalarUB };
}

// --- 3. Unified Quotient-Hypergraph Branch-and-Bound Engine ---
function solveQuotientBB(s, initMa, activePats, cfg) {
    const n = s.length, mPat = activePats.length, maxRank = cfg.maxRank, profileMode = Boolean(cfg.profileMode);
    if (n < 2 || mPat === 0 || maxRank <= 0)
        return profileMode
            ? { profile: new Int32Array(maxRank + 1), forests: Array.from({ length: maxRank + 1 }, () => []) }
            : { val: cfg.seedVal || 0, chosen: cfg.seedChosen || [] };

    const numTiles = cfg.numTiles || 27, set33 = Boolean(cfg.setting33);
    const relMask = new Int32Array(mPat + 1);
    for (let i = mPat - 1; i >= 0; --i) relMask[i] = relMask[i + 1] | activePats[i].tmsk;

    const tileVerts = Array.from({ length: numTiles }, () => []);
    const compId = new Int32Array(n), compSize = new Int32Array(n), usedType = new Int32Array(n);
    const curOp = cfg.initOp ? Int32Array.from(cfg.initOp) : null;
    for (let v = 0; v < n; ++v) {
        tileVerts[s[v]].push(v);
        compId[v] = cfg.initCompId ? cfg.initCompId[v] : v;
        usedType[v] = initMa[v];
        ++compSize[compId[v]];
    }
    const bounder = curOp ? null : createSuitedBounder(s, tileVerts, compId, usedType, activePats, cfg.extProfiles || null);

    const triedKeys = [new Int32Array(n), new Int32Array(n), new Int32Array(n), new Int32Array(n)];
    const pickV = new Int32Array(4), pickC = new Int32Array(4), pickCEnc = new Int32Array(4), pickSK = new Int32Array(4);
    let keyHi = 0, keyLo = 0, bestVal = cfg.seedVal || 0, bestChosen = (cfg.seedChosen || []).slice();
    const curChosen = [];
    const bestProfile = profileMode ? new Int32Array(maxRank + 1) : null;
    const bestForests = profileMode ? Array.from({ length: maxRank + 1 }, () => []) : null;

    function findCanonical(pat, rMask, fArr) {
        const { k, tmsk, tiles } = pat, fLen = fArr ? fArr.length : 0;
        const step = (slot) => {
            if (slot === k) {
                const hi = pickSK[0] * 8388608 + pickSK[1], lo = (k > 2 ? pickSK[2] : 0) * 8388608 + (k > 3 ? pickSK[3] : 0);
                for (let fi = 0; fi < fLen; fi += 6) if (fArr[fi + 4] === hi && fArr[fi + 5] === lo) return false;
                ((keyHi = hi), (keyLo = lo));
                return true;
            }
            const t = tiles[slot], vs = tileVerts[t], tried = triedKeys[slot];
            const minSK = slot > 0 && tiles[slot - 1] === t ? pickSK[slot - 1] : -1;
            let tLen = 0;
            for (const v of vs) {
                if (usedType[v] & tmsk) continue;
                const cid = compId[v];
                let clash = false;
                for (let p = 0; p < slot; ++p) if (pickC[p] === cid) { clash = true; break; }
                if (clash) continue;
                const cEnc = compSize[cid] === 1 ? 0 : cid + 1;
                const sKey = curOp
                    ? cEnc * 32768 + (((usedType[v] & rMask) << 4) | BIND_OP_CODE[curOp[v]])
                    : cEnc * 32768 + (usedType[v] & rMask);
                if (sKey < minSK) continue;
                let dup = false;
                for (let ti = 0; ti < tLen; ++ti) if (tried[ti] === sKey) { dup = true; break; }
                if (dup) continue;
                ((tried[tLen++] = sKey), (pickV[slot] = v), (pickC[slot] = cid), (pickCEnc[slot] = cEnc), (pickSK[slot] = sKey));
                if (step(slot + 1)) return true;
            }
            return false;
        };
        return step(0);
    }

    function evalEdge(pat, vs) {
        if (!curOp || !pat.opMode) return { v: pat.val, f: pat.fan };
        let v = pat.val;
        const f = pat.baseFan.slice();
        for (const u of vs) {
            const o = curOp[u];
            if (pat.opMode === 1 && o) ((v -= Get19KFan(o)), f.push(-o), (curOp[u] = 0));
            else if (pat.opMode === 2 && o === 73) ((v -= GBScoreArray[73]), f.push(-73), (curOp[u] = 0));
            else if (pat.opMode === 2 && set33 && o && o < 100 && GBScoreArray[73] > 0) {
                const ov = Get19KFan(o);
                if (ov > GBScoreArray[73]) ((v -= GBScoreArray[73]), f.push(-73), (curOp[u] = o + 100));
                else ((v -= ov), f.push(-o), (curOp[u] = 0));
            } else if (pat.opMode === 3 && (o === 59 || o === 159 || o === 73)) ((v -= Get19KFan(o)), f.push(-o), (curOp[u] = 0));
        }
        if (pat.extraFan.length) f.push(...pat.extraFan);
        return { v, f };
    }

    function dfs(pIdx, fArr, curVal, usedRank, touchedMask) {
        if (profileMode) {
            if (curVal > bestProfile[usedRank]) {
                ((bestProfile[usedRank] = curVal), (bestForests[usedRank] = curChosen.slice()));
                for (let r = usedRank + 1; r <= maxRank; ++r)
                    if (curVal > bestProfile[r]) ((bestProfile[r] = curVal), (bestForests[r] = bestForests[usedRank]));
            }
        } else if (curVal > bestVal) ((bestVal = curVal), (bestChosen = curChosen.slice()));

        const remRank = maxRank - usedRank;
        if (remRank <= 0 || pIdx >= mPat) return;

        let ubNode = Infinity;
        if (curOp) {
            ubNode = curVal + (((remRank * activePats[pIdx].val) / activePats[pIdx].rank) | 0);
            if (ubNode <= bestVal) return;
        } else if (profileMode) {
            const { dpGlobal, rGlobal } = bounder.computeTightProfile(pIdx, remRank);
            let ok = false;
            for (let dr = 1; rGlobal > 0 && dr <= remRank; ++dr)
                if (curVal + dpGlobal[dr] > bestProfile[usedRank + dr]) { ok = true; break; }
            if (!ok) return;
        } else {
            ubNode = bounder.scalarUB(pIdx, remRank, curVal, touchedMask);
            if (ubNode <= bestVal) return;
        }

        for (let idx = pIdx; idx < mPat; ++idx) {
            const pat = activePats[idx];
            if (pat.rank > remRank) continue;
            if (curOp && (ubNode = curVal + (((remRank * pat.val) / pat.rank) | 0)) <= bestVal) return;
            const curF = idx === pIdx ? fArr : null;
            if (!findCanonical(pat, relMask[idx], curF)) continue;

            const k = pat.k, vs = Array.from(pickV.subarray(0, k));
            const [c0, c1, c2, c3, hi, lo] = [pickCEnc[0], pickCEnc[1], k > 2 ? pickCEnc[2] : 0, k > 3 ? pickCEnc[3] : 0, keyHi, keyLo];
            const [m0, m1, m2, m3] = [compId[vs[0]] + 1, compId[vs[1]] + 1, k > 2 ? compId[vs[2]] + 1 : -1, k > 3 ? compId[vs[3]] + 1 : -1];
            const savedComp = compId.slice(), savedSize = compSize.slice();
            const savedUsed = vs.map((v) => usedType[v]), savedOp = curOp ? vs.map((v) => curOp[v]) : null;

            applyBindEdge(compId, compSize, usedType, vs, pat.tmsk);
            const { v: edgeVal, f: edgeFan } = evalEdge(pat, vs);
            curChosen.push({ pat, verts: vs, fan: edgeFan });
            if (bounder && pat.suit >= 0) bounder.usedSuitRanks[pat.suit] += pat.rank;

            let incF = null;
            if (curF && curF.length) {
                incF = [];
                for (let fi = 0; fi < curF.length; fi += 6) {
                    let hit = false;
                    for (let q = 0; q < 4; ++q)
                        if (curF[fi + q] && (curF[fi + q] === m0 || curF[fi + q] === m1 || curF[fi + q] === m2 || curF[fi + q] === m3)) { hit = true; break; }
                    if (!hit) incF.push(curF[fi], curF[fi + 1], curF[fi + 2], curF[fi + 3], curF[fi + 4], curF[fi + 5]);
                }
            }
            const nextMask = bounder && pat.suit >= 0 ? touchedMask | (1 << pat.suit) : touchedMask | 15;
            dfs(idx, incF, curVal + edgeVal, usedRank + pat.rank, nextMask);

            if (bounder && pat.suit >= 0) bounder.usedSuitRanks[pat.suit] -= pat.rank;
            curChosen.pop();
            for (let j = 0; j < k; ++j) ((usedType[vs[j]] = savedUsed[j]), curOp && (curOp[vs[j]] = savedOp[j]));
            (compId.set(savedComp), compSize.set(savedSize));

            if (!profileMode && ubNode <= bestVal) return;
            const exclF = curF ? curF.slice() : [];
            exclF.push(c0, c1, c2, c3, hi, lo);
            dfs(idx, exclF, curVal, usedRank, touchedMask);
            return;
        }
    }

    dfs(0, null, 0, 0, 0);
    return profileMode ? { profile: bestProfile, forests: bestForests } : { val: bestVal, chosen: bestChosen };
}

// --- 4. Two-Stage Suit Decomposition, Honor Wrapper & Entrypoints ---
function solveSuitedTwoStage(s, initMa, feasible) {
    const n = s.length;
    if (n < 2 || feasible.length === 0) return { val: 0, fan: [] };
    const byDens = (a, b) => b.density - a.density || a.tmsk - b.tmsk || b.val - a.val;
    const suitVerts = [[], [], []];
    for (let v = 0; v < n; ++v) suitVerts[ColorArray[s[v]]].push(v);

    const suitProfiles = [null, null, null], suitForests = [null, null, null];
    for (let st = 0; st < 3; ++st) {
        const vMap = suitVerts[st];
        if (vMap.length < 2) { ((suitProfiles[st] = new Int32Array(1)), (suitForests[st] = [[]])); continue; }
        const sub = solveQuotientBB(
            vMap.map((v) => s[v]), vMap.map((v) => initMa[v]),
            feasible.filter((p) => p.suit === st).sort(byDens), { maxRank: vMap.length - 1, profileMode: true },
        );
        suitProfiles[st] = sub.profile;
        suitForests[st] = sub.forests.map((f) => f.map((it) => ({ pat: it.pat, verts: it.verts.map((lv) => vMap[lv]), fan: it.fan })));
    }

    const crossPats = feasible.filter((p) => p.suit === -1).sort(byDens);
    if (crossPats.length === 0) {
        const chosen = [];
        let val = 0;
        for (let st = 0; st < 3; ++st) {
            const maxR = suitProfiles[st].length - 1;
            ((val += suitProfiles[st][maxR]), chosen.push(...suitForests[st][maxR]));
        }
        return packBindAns({ val, chosen });
    }

    suitProfiles.ns = [suitVerts[0].length, suitVerts[1].length, suitVerts[2].length];
    const [c0, c1, c2] = suitProfiles.ns, jumps = [0, 1, 2].map((st) => getJumpRanks(suitProfiles[st]));
    let maxC4Val = 0, maxC3Val = 0, maxC2Val = 0, hasTwoSuitM3 = false;
    for (const p of crossPats)
        if (p.rank === 3) maxC4Val = Math.max(maxC4Val, p.val);
        else if (p.rank === 2) ((maxC3Val = Math.max(maxC3Val, p.val)), p.twoSuitCross && (hasTwoSuitM3 = true));
        else maxC2Val = Math.max(maxC2Val, p.val);
    const stageProfM4 = maxC4Val ? Int32Array.from({ length: Math.floor((n - 1) / 3) + 1 }, (_, m) => m * maxC4Val) : null;
    const stageProfM3 = Int32Array.from({ length: ((n - 1) >> 1) + 1 }, (_, m) => m * maxC3Val), candidates = [];

    for (const r0 of jumps[0])
        for (const r1 of jumps[1])
            for (const r2 of jumps[2]) {
                const leftG = n - 1 - (r0 + r1 + r2);
                if (leftG < 0) break;
                const base = suitProfiles[0][r0] + suitProfiles[1][r1] + suitProfiles[2][r2];
                const opt = base + maxCrossRankVal(leftG, c0 - r0, c1 - r1, c2 - r2, stageProfM3, stageProfM4, n, maxC2Val, hasTwoSuitM3);
                candidates.push({ r0, r1, r2, base, leftG, opt });
            }
    candidates.sort((a, b) => b.opt - a.opt || b.base - a.base);

    let bestVal = 0, bestChosen = [];
    const wsComp = new Int32Array(n), wsUsed = new Int32Array(n);
    for (const { r0, r1, r2, base, leftG, opt } of candidates) {
        if (opt <= bestVal) break;
        for (let v = 0; v < n; ++v) ((wsComp[v] = v), (wsUsed[v] = initMa[v]));
        const picks = [...suitForests[0][r0], ...suitForests[1][r1], ...suitForests[2][r2]];
        for (const pk of picks) applyBindEdge(wsComp, null, wsUsed, pk.verts, pk.pat.tmsk);
        if (leftG > 0) {
            const cRes = solveQuotientBB(s, wsUsed, crossPats, { maxRank: leftG, seedVal: Math.max(0, bestVal - base), initCompId: wsComp });
            if (cRes.chosen.length && base + cRes.val > bestVal) ((bestVal = base + cRes.val), (bestChosen = picks.concat(cRes.chosen)));
            else if (base > bestVal) ((bestVal = base), (bestChosen = picks));
        } else if (base > bestVal) ((bestVal = base), (bestChosen = picks));
    }

    const suitOrder = [0, 0, 0], maxCrossDens = crossPats[0].density;
    [0, 1, 2].sort((a, b) => suitVerts[a].length - suitVerts[b].length).forEach((st, idx) => (suitOrder[st] = idx));
    const globalPats = feasible.slice().sort((a, b) => {
        const aH = a.suit >= 0 && a.density > maxCrossDens ? 1 : 0, bH = b.suit >= 0 && b.density > maxCrossDens ? 1 : 0;
        return aH !== bH ? bH - aH : aH && a.suit !== b.suit ? suitOrder[a.suit] - suitOrder[b.suit] : byDens(a, b);
    });
    return packBindAns(solveQuotientBB(s, initMa, globalPats, { maxRank: n - 1, seedVal: bestVal, seedChosen: bestChosen, extProfiles: suitProfiles }));
}

function solveHonorBind(localS, initOp, initMa, pon, setting, catalog, numTiles) {
    if (localS.length < 2) return { val: 0, fan: [] };
    const pats = instantiateBindCatalog(catalog, localS, initMa, numTiles, pon, setting)
        .sort((a, b) => b.density - a.density || a.tmsk - b.tmsk);
    return packBindAns(solveQuotientBB(localS, initMa, pats, { maxRank: localS.length - 1, numTiles, initOp, setting33: setting[33] }));
}

function GBSeqBind(s, ma, que = false, setting = []) {
    ++seq_total;
    if (s.length < 2) return { val: 0, fan: [] };
    const key = `${s.join(",")}|${ma.join(",")}|${que ? 1 | (setting[16] ? 2 : 0) | (setting[44] ? 4 : 0) : 0}`;
    if (seqsave.has(key)) return seqsave.get(key);
    ++seq_miss;
    const feasible = instantiateBindCatalog(SEQ_STATIC_CATALOG, s, ma, 27, que ? 4 : 0, setting);
    return saveBindCache(seqsave, "seqsave", key, solveSuitedTwoStage(s, ma, feasible));
}

function GBTriBind(s, op, ma, pon = 0, setting = []) {
    ++tri_total;
    if (s.length < 2) return { val: 0, fan: [] };
    const sBits = [13, 14, 15, 17, 20, 21, 33, 34, 35, 77, 78, 79, 80, 81, 82, 83, 84, 85].reduce((acc, idx, b) => acc | (setting[idx] ? 1 << b : 0), 0);
    const key = `${s.join(",")}|${op.join(",")}|${ma.join(",")}|${pon}|${sBits}`;
    if (trisave.has(key)) return trisave.get(key);
    ++tri_miss;

    const suitS = [], suitMa = [], windS = [], windOp = [], windMa = [], dragS = [], dragOp = [], dragMa = [];
    for (let i = 0; i < s.length; ++i) {
        const x = s[i];
        if (x < 27) (suitS.push(x), suitMa.push(ma[i]));
        else if (x <= 30) (windS.push(x - 27), windOp.push(op[i]), windMa.push(ma[i]));
        else if (x < sizeUT) (dragS.push(x - 31), dragOp.push(op[i]), dragMa.push(ma[i]));
        else if (x >= sizeAT) {
            const hid = GetIdFromHead(x);
            if (hid >= 27 && hid <= 30) (windS.push(hid - 27 + 4), windOp.push(op[i]), windMa.push(ma[i]));
            else if (hid >= 31 && hid < sizeUT) (dragS.push(hid - 31 + 3), dragOp.push(op[i]), dragMa.push(ma[i]));
        }
    }
    const [wRes, dRes] = [solveHonorBind(windS, windOp, windMa, pon, setting, TRI_WIND_CATALOG, 8), solveHonorBind(dragS, dragOp, dragMa, pon, setting, TRI_DRAGON_CATALOG, 6)];
    const sRes = suitS.length < 2
        ? { val: 0, fan: [] }
        : solveSuitedTwoStage(suitS, suitMa, instantiateBindCatalog(TRI_SUITED_CATALOG, suitS, suitMa, 27, pon, setting));
    return saveBindCache(trisave, "trisave", key, { val: wRes.val + dRes.val + sRes.val, fan: [...wRes.fan, ...dRes.fan, ...sRes.fan] });
}
const GreenArray = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 0, 1, 0, 1, 0, 0, 0, 0, 0, 0, 1, 0];
const PureGreenArray = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 0, 1, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0];
const SymmeArray = [0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 0, 0, 1, 1, 0, 1, 0, 1, 1, 1, 0, 1, 1, 0, 0, 0, 0, 1, 0, 0];
const WalletArray = [0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0];
const PurpleArray = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 1, 0, 1];
const OrphanArray = [1, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1];
const NoOrphanArray = OrphanArray.map((x) => 1 - x);
const TerminalArray = [1, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0];
const BigArray = [0, 0, 0, 0, 0, 0, 1, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0];
const MidArray = [0, 0, 0, 1, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
const LowArray = [1, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
const G5Array = [0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0];
const L5Array = [1, 1, 1, 1, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
const EvenArray = [0, 1, 0, 1, 0, 1, 0, 1, 0, 0, 1, 0, 1, 0, 1, 0, 1, 0, 0, 1, 0, 1, 0, 1, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0];
const HonorArray = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1];
const NoHonorArray = HonorArray.map((x) => 1 - x);
function flattenMelds(melds) {
    let ans = [];
    for (let i = 0; i < melds.length; ++i)
        if (melds[i].length !== 3) ans.push(melds[i][0]);
        else for (let j = 0; j < melds[i].length; ++j) ans.push(melds[i][j]);
    return ans;
}
function isMask(marr, mask) {
    for (let i = 0; i < marr.length; ++i) if (!mask[marr[i]]) return false;
    return true;
}
function isSameColor(melds) {
    let color = -1;
    for (let i = 0; i < melds.length; ++i) {
        if (melds[i][0] >= 27) return false;
        if (color < 0) color = ColorArray[melds[i][0]];
        else if (ColorArray[melds[i][0]] !== color) return false;
    }
    return true;
}
function isMillionKoku(melds, setting) {
    const allow = [setting[60], setting[61], setting[62]];
    const needPure = Boolean(setting[64]);
    const needHalf = Boolean(setting[63]);
    const sums = [0, 0, 0];
    let suitMask = 0;
    for (let i = 0; i < melds.length; ++i) {
        const m = melds[i];
        const t = m[0];
        if (t >= 27) {
            if (needPure) return false;
            continue;
        }
        const c = ColorArray[t];
        suitMask |= 1 << c;
        if (!allow[c]) {
            if (needPure || needHalf) return false;
            continue;
        }
        sums[c] += m.length === 3 ? NumberArray[t] * 3 + 6 : (NumberArray[t] + 1) * (m.length === 1 ? 3 : m.length);
    }
    if ((needPure || needHalf) && (suitMask === 0 || (suitMask & (suitMask - 1)) !== 0)) return false;
    return Math.max(sums[0], sums[1], sums[2]) >= 100;
}
function isContains5(melds, five = 4) {
    for (let i = 0; i < melds.length; ++i) {
        let contains = false;
        for (let j = 0; !contains && j < melds[i].length; ++j) {
            if (melds[i][j] >= 27) return false;
            if (NumberArray[melds[i][j]] === five) contains = true;
        }
        if (!contains) return false;
    }
    return true;
}
function isSameColorWithHonor(melds) {
    let color = -1;
    for (let i = 0; i < melds.length; ++i) {
        if (melds[i][0] >= 27) continue;
        if (color < 0) color = ColorArray[melds[i][0]];
        else if (ColorArray[melds[i][0]] !== color) return false;
    }
    return true;
}
function isFiveColors(melds) {
    let arr = Array(5).fill(false);
    for (let i = 0; i < melds.length; ++i) arr[ColorArray[melds[i][0]]] = true;
    return arr.every(Boolean);
}
function isContains19(melds) {
    for (let i = 0; i < melds.length; ++i) {
        let contains = false;
        for (let j = 0; !contains && j < melds[i].length; ++j) if (OrphanArray[melds[i][j]]) contains = true;
        if (!contains) return false;
    }
    return true;
}
function countLack(melds) {
    let arr = Array(3).fill(false);
    for (let i = 0; i < melds.length; ++i) if (melds[i][0] < 27) arr[ColorArray[melds[i][0]]] = true;
    return 3 - arr.filter(Boolean).length;
}
function ninegateListen(color, tiles, wintile) {
    if (wintile === undefined) return true;
    for (let i = 0; i < 9; ++i) {
        let cnt = tiles[i + color];
        if (i === NumberArray[wintile]) --cnt;
        if (i === 0 || i === 8) {
            if (cnt > 3) return false;
        } else if (cnt > 1) return false;
    }
    return true;
}
function ninegate(melds, tiles, wintile) {
    if (!isSameColor(melds)) return false;
    const color = ColorFirstArray[ColorArray[melds[0][0]]];
    if (!ninegateListen(color, tiles, wintile)) return false;
    const light = Array(9).fill(0);
    for (let i = 0; i < melds.length; ++i)
        if (melds[i].length === 1) light[NumberArray[melds[i][0]]] += 3;
        else for (let j = 0; j < melds[i].length; ++j) ++light[NumberArray[melds[i][j]]];
    if (light[0] < 3 || light[8] < 3) return false;
    for (let i = 1; i < 8; ++i) if (light[i] !== 1 && light[i] !== 2) return false;
    return true;
}
let seq = Array.from({ length: 25 }, (_, i) => [i, i + 1, i + 2]);
let tri = Array.from({ length: sizeUT }, (_, i) => [i]);
let quad = Array.from({ length: sizeUT }, (_, i) => [i, i, i, i]);
let pair = Array.from({ length: sizeUT }, (_, i) => [i, i]);
// 雙龍會組件在整數中的 bit 起始位（每種組件含 3 個花色，每花色各佔 2 bits）
const [SEQ1_SHIFT, SEQ9_SHIFT, PAIR5_SHIFT] = [0, 6, 12];

const countWeight = (shift, color, count) => count << (shift + (color << 1));

// 一色雙龍會目標：某門花色的 123 順子 x2, 789 順子 x2, 55 雀頭 x1
const PURE_DD_MASKS = [0, 1, 2].map((c) =>
    countWeight(SEQ1_SHIFT, c, 2) |
    countWeight(SEQ9_SHIFT, c, 2) |
    countWeight(PAIR5_SHIFT, c, 1)
);

// 三色雙龍會目標：c1, c2 花色各出 123x1, 789x1，c3 花色出 55x1
const MIXED_DD_MASKS = [
    [0, 1, 2], // 萬+筒順, 條55
    [0, 2, 1], // 萬+條順, 筒55
    [1, 2, 0], // 筒+條順, 萬55
].map(([c1, c2, c3]) =>
    countWeight(SEQ1_SHIFT, c1, 1) | countWeight(SEQ1_SHIFT, c2, 1) |
    countWeight(SEQ9_SHIFT, c1, 1) | countWeight(SEQ9_SHIFT, c2, 1) |
    countWeight(PAIR5_SHIFT, c3, 1)
);

function checkDoubleDragonFast(melds) {
    if (melds.length !== 5) return 0;
    let mask = 0;
    for (let i = 0; i < 5; ++i) {
        const [m, head] = [melds[i], melds[i][0]];
        if (head >= 27) return 0;
        const [color, num] = [ColorArray[head], NumberArray[head]];
        if (m.length === 3) {
            if (m[1] !== head + 1 || m[2] !== head + 2) return 0;
            if (num === 0) mask += (1 << (SEQ1_SHIFT + (color << 1)));
            else if (num === 6) mask += (1 << (SEQ9_SHIFT + (color << 1)));
            else return 0;
        } else if (m.length === 2) {
            if (m[1] !== head || num !== 4) return 0;
            mask += (1 << (PAIR5_SHIFT + (color << 1)));
        } else {
            return 0;
        }
    }
    if (mask === PURE_DD_MASKS[0] || mask === PURE_DD_MASKS[1] || mask === PURE_DD_MASKS[2]) return 1;
    if (mask === MIXED_DD_MASKS[0] || mask === MIXED_DD_MASKS[1] || mask === MIXED_DD_MASKS[2]) return 2;
    return 0;
}
function isPureDoubleDragon(melds) {
    return checkDoubleDragonFast(melds) === 1;
}
function isMixedDoubleDragon(melds) {
    return checkDoubleDragonFast(melds) === 2;
}
function isAllSeq(melds) {
    for (let i = 0; i < melds.length; ++i)
        if (melds[i].length === 2) {
            if (melds[i][0] >= 27) return false;
        } else if (melds[i].length !== 3) return false;
    return true;
}
function isAllTri(melds) {
    for (let i = 0; i < melds.length; ++i) if (melds[i].length === 3) return false;
    return true;
}
function countHog(melds) {
    let cnt = 0;
    let tiles = Array(sizeUT).fill(0);
    for (let i = 0; i < melds.length; ++i)
        if (melds[i].length < 4)
            if (melds[i].length === 1) tiles[melds[i][0]] += 3;
            else if (melds[i].length === 2) tiles[melds[i][0]] += 2;
            else for (let j = 0; j < melds[i].length; ++j) ++tiles[melds[i][j]];
    for (let i = 0; i < sizeUT; ++i) cnt += Math.floor(tiles[i] / 4);
    return cnt;
}
function predictHog(melds) {
    let cnt = 0;
    for (let i = 0; i < melds.length; ++i)
        if (melds[i].length < 4)
            if (melds[i].length === 1) cnt += 3;
            else cnt += melds[i].length;
    return Math.floor(cnt / 4);
}
// ============================================================================
// Hand-Composition Mutual Exclusion Solver (13-bit dynamic MWIS)
// Physical conflicts always hold; rule-based exclusions apply only when their
// controlling fan is enabled (> 0), keeping PREDICT_HUCHI_MAX valid under any
// custom fan configuration (including 0-fan or inverted state weights).
// ============================================================================
const HUCHI_ALL_IDS = [76, 63, 68, 55, 48, 75, 51, 49, 40, 31, 22, 21, 18];
const HUCHI_IDX = Object.fromEntries(HUCHI_ALL_IDS.map((id, i) => [id, i]));
const HUCHI_PHYS_CONFLICTS = [
    [63, 48], [63, 51], [63, 21], [63, 18], [68, 55], [68, 51], [68, 18],
    [55, 31], [55, 21], [31, 51], [31, 21], [31, 18], [21, 51], [21, 18],
    [76, 51], [51, 75], [51, 49], [51, 40], [51, 22],
];
const HUCHI_RULE_CONFLICTS = [
    [18, [[18, 48], [18, 55]]],
    [21, [[21, 48], [21, 68], [21, 76]]],
    [22, [[22, 49], [22, 75], [22, 76], [49, 76]]],
    [31, [[31, 68], [31, 76]]],
    [49, [[49, 75]]],
    [63, [[63, 76]]],
    [68, [[68, 76]]],
    [8, [[18, 76], [18, 22]]],
];
const HUCHI_PHYS_MASK = new Uint16Array(HUCHI_ALL_IDS.length);
for (const [a, b] of HUCHI_PHYS_CONFLICTS) {
    const [ia, ib] = [HUCHI_IDX[a], HUCHI_IDX[b]];
    ((HUCHI_PHYS_MASK[ia] |= 1 << ib), (HUCHI_PHYS_MASK[ib] |= 1 << ia));
}
const HUCHI_BIT_75 = 1 << HUCHI_IDX[75];
const HUCHI_NO_HONOR_MASK = [76, 63, 68, 31, 21].reduce((m, id) => m | (1 << HUCHI_IDX[id]), 0);
const HUCHI_SUITED_MASK = HUCHI_NO_HONOR_MASK | (1 << HUCHI_IDX[22]);

function calcMaxHuchiScore() {
    const conflict = HUCHI_PHYS_MASK.slice();
    for (const [ctrl, pairs] of HUCHI_RULE_CONFLICTS) {
        if (!(GBScoreArray[ctrl] > 0)) continue;
        for (const [a, b] of pairs) {
            const [ia, ib] = [HUCHI_IDX[a], HUCHI_IDX[b]];
            ((conflict[ia] |= 1 << ib), (conflict[ib] |= 1 << ia));
        }
    }
    const w = HUCHI_ALL_IDS.map((id) => (GBScoreArray[id] > 0 ? GBScoreArray[id] : 0));
    const lackVal = w[HUCHI_IDX[75]];
    const [has49, has22, has11] = [GBScoreArray[49] > 0, GBScoreArray[22] > 0, GBScoreArray[11] > 0];
    const size = 1 << HUCHI_ALL_IDS.length;
    const ok = new Uint8Array(size);
    const sum = new Int32Array(size);
    ok[0] = 1;
    let max = 0;
    for (let mask = 1; mask < size; ++mask) {
        const lsb = mask & -mask;
        const bit = 31 - Math.clz32(lsb);
        const prev = mask ^ lsb;
        if (!(w[bit] > 0 && ok[prev] && (conflict[bit] & prev) === 0)) continue;
        ok[mask] = 1;
        sum[mask] = sum[prev] + w[bit];
        let total = sum[mask];
        if (mask & HUCHI_BIT_75) {
            const lackMult = has49 || (has22 && (mask & HUCHI_NO_HONOR_MASK)) ? 1 : has11 || (mask & HUCHI_SUITED_MASK) ? 2 : 3;
            total += (lackMult - 1) * lackVal;
        }
        if (total > max) max = total;
    }
    return max;
}
let PREDICT_HUCHI_MAX = 0;

function calcDynamicHonorMax() {
    const [lfk, stk, t3k, sfk, dsx, xsx] = [Math.max(GBScoreArray[60] + GBScoreArray[61], GBScoreArray[73]), GBScoreArray[65], GBScoreArray[32], GBScoreArray[38], GBScoreArray[1], GBScoreArray[9]];
    const [jk, sjk, dsy, xsy] = [GBScoreArray[59] > 0 ? GBScoreArray[59] : GBScoreArray[73], GBScoreArray[54], GBScoreArray[2], GBScoreArray[10]];
    const windmax = [0, lfk, lfk * 2 + stk, Math.max(sfk, stk, t3k) + lfk * 3, Math.max(dsx, xsx + lfk * 3, Math.max(sfk, t3k) + stk + lfk * 4, stk * 2 + lfk * 4)];
    const dragonmax = [0, jk, Math.max(sjk, stk + jk * 2), Math.max(dsy, xsy, sjk + stk + jk, Math.max(stk, t3k) + jk * 3)];
    const [wind_slope, dragon_slope] = [
        Math.ceil(Math.max(...TRI_WIND_CATALOG.map((p) => p.baseVal / p.rank + (p.baseFan[0] === 1 ? 0 : lfk)))),
        Math.ceil(Math.max(...TRI_DRAGON_CATALOG.map((p) => p.baseVal / p.rank + ([2, 10, 54].includes(p.baseFan[0]) ? 0 : jk)))),
    ];
    return [windmax, dragonmax, wind_slope, dragon_slope];
}
let [windmax, dragonmax, wind_slope, dragon_slope] = [[], [], 0, 0];

function getWindPredict(x) {
    return x <= 4 ? windmax[x] : windmax[4] + (x - 4) * wind_slope;
}
function getDragonPredict(x) {
    return x <= 3 ? dragonmax[x] : dragonmax[3] + (x - 3) * dragon_slope;
}
function calcSuitedMaxDensity() {
    return [
        Math.max(...SEQ_STATIC_CATALOG.map((p) => p.baseVal / p.rank)),
        Math.max(...TRI_SUITED_CATALOG.map((p) => p.baseVal / p.rank)),
    ];
}
let [seq_max_density, tri_max_density] = [0, 0];

function refreshGBPredictBounds() {
    PREDICT_HUCHI_MAX = calcMaxHuchiScore();
    [windmax, dragonmax, wind_slope, dragon_slope] = calcDynamicHonorMax();
    [seq_max_density, tri_max_density] = calcSuitedMaxDensity();
}
rebuildGBStaticCatalogs();

function predictBind(melds) {
    let [sq, nt, wt, dt] = [0, 0, 0, 0];
    for (let i = 0; i < melds.length; ++i)
        if (melds[i].length === 3) ++sq;
        else if (melds[i][0] >= 31) ++dt;
        else if (melds[i][0] >= 27) ++wt;
        else if (melds[i].length !== 2) ++nt;
    return Math.max(sq - 1, 0) * seq_max_density + Math.max(nt - 1, 0) * tri_max_density + nt * GBScoreArray[73] + getWindPredict(wt) + getDragonPredict(dt);
}
function calculateBind(seq, tri, wind60, wind61, has48 = false, has49 = false, has75 = false, can32 = true, can65 = true, can73 = true, setting = []) {
    let v = 0;
    seq = seq.sort((a, b) => a - b);
    tri = tri.sort((a, b) => a - b);
    let orphan = Array(tri.length).fill(0);
    for (let i = 0; i < orphan.length; ++i)
        if (OrphanArray[tri[i]]) {
            if (tri[i] >= 27 && wind61 === wind60 && wind61 === tri[i] && GBGetFanValue(83) > 0) ((orphan[i] = 83), (v += GBGetFanValue(83)));
            else if (tri[i] >= 27 && wind61 === tri[i] && GBScoreArray[61] > 0) ((orphan[i] = 61), (v += GBScoreArray[61]));
            else if (tri[i] >= 27 && wind60 === tri[i] && GBScoreArray[60] > 0) ((orphan[i] = 60), (v += GBScoreArray[60]));
            else if (tri[i] >= 31 && GBScoreArray[59] > 0) ((orphan[i] = 59), (v += GBScoreArray[59]));
            else if (can73 && GBScoreArray[73] > 0) ((orphan[i] = 73), (v += GBScoreArray[73]));
            if (setting[33] && !can73 && orphan[i] && GBScoreArray[73] > 0) {
                const ov = Get19KFan(orphan[i]);
                if (ov > GBScoreArray[73]) ((orphan[i] += 100), (v -= GBScoreArray[73]));
                else ((v -= ov), (orphan[i] = 0));
            }
        }
    const [seqans, trians] = [
        GBSeqBind(seq, Array(seq.length).fill(0), has75, setting),
        GBTriBind(tri, orphan, Array(tri.length).fill((can32 ? 0 : 64) | (can65 ? 0 : 1024)), has48 | (has49 ? 2 : 0) | (has75 ? 4 : 0), setting),
    ];
    let fan = [...seqans.fan, ...trians.fan, ...orphan.filter(Boolean)];
    for (let i = 0; i < fan.length; ++i)
        if (fan[i] > 100) (fan.push(fan[i] - 100, -73), (fan[i] = 0));
        else if (fan[i] < -100) (fan.push(fan[i] + 100, 73), (fan[i] = 0));
    return { val: seqans.val + trians.val + v, fan };
}
let filter_cnt = 0;
function buildHand(tiles, ta, wint) {
    if (wint < sizeUT) return undefined;
    let tb = Array(7).fill(0);
    for (let i = 0; i < sizeUT; ++i) tb[ColorArray[i]] += ta[i] - tiles[i];
    ((tb[0] -= tiles[43]), (tb[1] -= tiles[44]), (tb[2] -= tiles[45]));
    ((tb[3] -= tiles[47]), (tb[4] -= tiles[48]));
    tb[5] = tb[0] + tb[1] + tb[2] - tiles[46];
    tb[6] = tb[3] + tb[4] - tiles[49];
    return tb;
}
function canBeListen(tiles, ta, tb, x, wint) {
    if (wint < sizeUT) return x === wint;
    switch (wint) {
        case 42:
            return ta[x] > tiles[x] && tb[ColorArray[x]] && tb[5 + HonorArray[x]];
        case 43:
        case 44:
        case 45:
        case 47:
        case 48:
            return JokerA[x] === wint && ta[x] > tiles[x];
        case 46:
        case 49:
            return JokerB[x] === wint && ta[x] > tiles[x] && tb[ColorArray[x]];
    }
    return false;
}
function GBKPC(ck, ek, cp, setting, fourteen_type, info) {
    let ans = { val: 0, fan: [] };
    const update = (id, n = 1) => GBUpdateFan(ans, id, n);
    let [must_pengpeng, must_menqing, must_2anke] = [false, false, false];
    let [has_single_ck, has_single_ek] = [false, false];
    const addKongSub = () => {
        if (ck === 2 && update(53)) must_2anke = true;
        else if (ck === 2) update(67, 2);
        else if (ck === 1 && update(67)) has_single_ck = true;
    };
    let [rck, rek] = [ck, ek];
    if (ck + ek >= 4 && update(5)) {
        must_pengpeng = fourteen_type;
        if (setting[30]) addKongSub();
        rck = rek = 0;
    } else if (ck + ek >= 3 && update(17)) {
        if (setting[30]) addKongSub();
        rck = rek = 0;
    } else if (ck + ek === 2) {
        if (rck === 2 && update(53)) ((rck -= 2), (must_2anke = true));
        else if (rek === 2 && update(57)) rek -= 2;
        else if (rck === 1 && rek === 1) {
            if (setting[24] === 0 && update(82)) rck = rek = 0;
            else if (setting[24] === 3 && update(57)) rek = 0;
        }
    }
    if (rck && update(67, rck) && rck === 1) has_single_ck = true;
    if (rek && update(74, rek) && rek === 1) has_single_ek = true;
    if (ck + cp >= 4 && update(12)) ((must_pengpeng = fourteen_type), (must_menqing = fourteen_type));
    else if (ck + cp >= 3 && update(33)) ;
    else if (!must_2anke && ck + cp >= 2) update(66);
    if (has_single_ek && info.fan.includes(46) && setting[31]) update(74, -1);
    else if (has_single_ck && info.fan.includes(46) && setting[31] === 2 && GBScoreArray[74] > 0) update(GBScoreArray[67] > GBScoreArray[74] ? 74 : 67, -1);
    return { v: ans.val, f: ans.fan, val: ans.val, fan: ans.fan, must_menqing, must_pengpeng };
}
function settingBless(fan, setting) {
    let res = [true, true];
    if (fan.includes(86)) res = [setting[47], setting[48]];
    else if (fan.includes(87)) res = [setting[51]];
    else if (fan.includes(88)) res = [setting[53]];
    else if (fan.includes(89)) res = [setting[56], setting[57]];
    if (fan.includes(93)) res[0] = false;
    return res;
}
function GBZimo(setting, zimo, ans, bless, menqing = true, must_menqing = true) {
    const update = (id, n = 1) => GBUpdateFan(ans, id, n);
    if (menqing)
        if ((setting || !must_menqing) && zimo && bless[1] && update(56)) zimo = 56;
        else if (!must_menqing && bless[0]) update(62);
    if (zimo === 80) update(80);
    return { val: ans.val, fan: ans.fan, zimo };
}
function GeneralPair(melds, f = (x) => GeneralArray[x]) {
    for (let i = 0; i < melds.length; ++i) if (melds[i].length === 2) return f(melds[i][0]);
    return false;
}
function isBigFourWindsGreenPair(melds) {
    if (!melds.some((m) => m.length === 2 && m[0] === 32)) return false;
    let mask = 0;
    for (let i = 0; i < melds.length; ++i) {
        const t = melds[i][0];
        if (melds[i].length === 1 && t >= 27 && t <= 30) mask |= 1 << (t - 27);
    }
    return mask === 15;
}
function GBKernel(melds, gans, aids, ck, ek, cp, wind60, wind61, zimo, info, tiles, setting, wint = aids[0].at(-1)?.id) {
    let [must_hunyise, must_qingyise, must_quandai, must_hun19, must_pinghe, must_duan1, must_wuzi, must_quemen] = Array(8).fill(false);
    let [yaojiuke, can_2tong, can_3tong, skip_bind] = [true, true, true, false];
    const fourteen_type = melds.length === 5 && aids[0].length % 3 !== 0;
    let { val, fan, must_menqing, must_pengpeng } = GBKPC(ck, ek, cp, setting, fourteen_type, info);
    let ans = { val, fan };
    const update = (id, n = 1) => GBUpdateFan(ans, id, n);
    ((ans.val += info.val), ans.fan.push(...info.fan));
    const marr = flattenMelds(melds);
    if (melds.length >= 5 && isMask(marr, GreenArray) && update(3)) must_hunyise ||= !setting[22];
    if (melds.length >= 5 && isMask(marr, WalletArray) && update(90)) must_hunyise ||= !setting[72];
    if (melds.length >= 5 && isMask(marr, PurpleArray) && update(91)) must_hunyise ||= !setting[73];
    if (aids[0].length === 14 && aids[1].length === 0 && ninegate(melds, tiles, wint) && update(4)) ((must_qingyise = true), (must_menqing = true), setting[27] ? (yaojiuke = false) : update(73, -1));
    ({ val: ans.val, fan: ans.fan, zimo } = GBZimo(setting[19], zimo, ans, settingBless(info.fan, setting), melds.length >= 5 && aids[1].length === ck, must_menqing));
    const has_4wind_green = Boolean(fourteen_type && isBigFourWindsGreenPair(melds) && update(92));
    if (has_4wind_green) ((must_hun19 = true), (must_hunyise = true), (skip_bind = true));
    const has_terminal_all = Boolean(melds.length >= 5 && isMask(marr, TerminalArray) && update(8));
    if (has_terminal_all) ((must_hun19 = true), (must_wuzi = true), (can_2tong &&= setting[28]), (can_3tong &&= setting[29]));
    if (melds.length >= 5 && !has_4wind_green && isMask(marr, HonorArray) && update(11)) ((must_hun19 = true), (must_hunyise = true));
    if (melds.length >= 5)
        if (isMask(marr, BigArray) && update(25)) must_wuzi = true;
        else if (isMask(marr, G5Array) && update(36)) must_wuzi = true;
    if (melds.length >= 5 && isMask(marr, MidArray) && update(26)) must_duan1 = true;
    if (melds.length >= 5)
        if (isMask(marr, LowArray) && update(27)) must_wuzi = true;
        else if (isMask(marr, L5Array) && update(37)) must_wuzi = true;
    if (GeneralPair(melds)) update(85);
    if (!has_terminal_all && GeneralPair(melds, (x) => Boolean(TerminalArray[x]))) update(99);
    let predict_v = PREDICT_HUCHI_MAX + predictHog(melds) * GBScoreArray[64];
    if (!skip_bind) predict_v += predictBind(melds);
    predict_v = Math.max(predict_v, GBScoreArray[13], GBScoreArray[29]);
    if (ans.val + predict_v <= gans) return { val: 0, fan: [] };
    ++filter_cnt;
    if (fourteen_type) {
        const dd = checkDoubleDragonFast(melds);
        if (dd === 1 && update(13)) ((must_qingyise = true), (must_pinghe = true), (skip_bind = true));
        else if (dd === 2 && update(29)) ((must_pinghe = true), (skip_bind = true));
    }
    if (melds.length >= 5 && !must_hun19 && isMask(marr, OrphanArray) && update(18)) must_hun19 = true;
    if (must_hun19) ((must_pengpeng = true), (must_quandai = true), (yaojiuke = false));
    if (melds.length >= 5 && isMask(marr, EvenArray) && update(21)) ((must_pengpeng = true), (must_duan1 = true));
    if (melds.length >= 5 && !must_qingyise && isSameColor(melds) && update(22)) must_qingyise = true;
    if (must_qingyise) ((must_hunyise = true), (must_wuzi = true));
    if (melds.length >= 5 && isContains5(melds) && update(31)) must_duan1 = true;
    if (melds.length >= 5 && isMask(marr, SymmeArray) && update(40)) must_quemen ||= !setting[18];
    let has_pengpeng = false;
    if (melds.length >= 5 && !must_pengpeng && isAllTri(melds) && update(48)) has_pengpeng = true;
    let has_hunyise = false;
    if (melds.length >= 5 && !must_hunyise && isSameColorWithHonor(melds) && update(49)) ((must_hunyise = true), (has_hunyise = true));
    if (must_hunyise) must_quemen = true;
    if (isFiveColors(melds)) update(51);
    if (melds.length >= 5 && !must_quandai && isContains19(melds)) update(55);
    if (melds.length >= 5 && !must_pinghe && isAllSeq(melds) && update(63)) must_pinghe = true;
    if (must_pinghe) must_wuzi = true;
    if (melds.length >= 5 && !must_duan1 && isMask(marr, NoOrphanArray) && update(68)) must_duan1 = true;
    if (must_duan1) must_wuzi = true;
    let has_quemen = false;
    if (melds.length >= 5 && !must_quemen) {
        const n = countLack(melds);
        if (n && update(75, n)) has_quemen = true;
    }
    if (melds.length >= 5 && !must_wuzi && isMask(marr, NoHonorArray)) update(76);
    const hog = countHog(melds);
    if (hog) update(64, hog);
    if (!skip_bind) {
        let [seq, tri] = [[], []];
        for (let i = 0; i < melds.length; ++i)
            if (melds[i].length === 3) seq.push(melds[i][0]);
            else if (melds[i].length === 2) tri.push(GetHeadFromId(melds[i][0]));
            else tri.push(melds[i][0]);
        const bind = calculateBind(seq, tri, wind60, wind61, fourteen_type && has_pengpeng, melds.length === 5 && has_hunyise, melds.length === 5 && has_quemen, can_3tong, can_2tong, yaojiuke, setting);
        ((ans.val += bind.val), (ans.fan = [...ans.fan, ...bind.fan]));
    }
    return ans;
}
function GBKnitDragon(melds, gans, aids, ck, ek, cp, wind60, wind61, zimo, info, _, setting) {
    let { val, fan } = GBKPC(ck, ek, cp, setting, false, info);
    let ans = { val, fan };
    const update = (id, n = 1) => GBUpdateFan(ans, id, n);
    ((ans.val += info.val), ans.fan.push(...info.fan));
    update(35);
    let [must_pinghe, must_wuzi] = [false, false];
    ({ val: ans.val, fan: ans.fan, zimo } = GBZimo(undefined, zimo, ans, settingBless(info.fan, setting), melds.length >= 5 && aids[1].length === ck, false));
    if (GeneralPair(melds)) update(85);
    if (GeneralPair(melds, (x) => Boolean(TerminalArray[x]))) update(99);
    let predict_v = Math.max(GBScoreArray[51], GBScoreArray[63] + GBScoreArray[76]) + predictHog(melds) * GBScoreArray[64];
    predict_v += predictBind(melds);
    if (ans.val + predict_v <= gans) return { val: 0, fan: [] };
    ++filter_cnt;
    const marr = flattenMelds(melds);
    if (isFiveColors(melds)) update(51);
    if (melds.length >= 5 && !must_pinghe && isAllSeq(melds) && update(63)) must_pinghe = true;
    if (must_pinghe) must_wuzi = true;
    if (melds.length >= 5 && !must_wuzi && isMask(marr, NoHonorArray)) update(76);
    const hog = countHog(melds);
    if (hog) update(64, hog);
    let [seq, tri] = [[], []];
    for (let i = 0; i < melds.length; ++i)
        if (isSeq(melds[i])) seq.push(melds[i][0]);
        else if (melds[i].length === 2) tri.push(GetHeadFromId(melds[i][0]));
        else if (melds[i].length !== 3) tri.push(melds[i][0]);
    const bind = calculateBind(seq, tri, wind60, wind61, false, false, false, true, true, true, setting);
    ((ans.val += bind.val), (ans.fan = [...ans.fan, ...bind.fan]));
    return ans;
}
function isShiftPairs(cot) {
    let c = -1;
    let nbs = Array(9).fill(0);
    for (let i = 0; i < cot.length; ++i) {
        let tc = -1;
        if (cot[i] < sizeUT) ((tc = ColorArray[cot[i]]), ++nbs[NumberArray[cot[i]]]);
        else if (cot[i] in JokerColor) tc = JokerColor[cot[i]];
        else if (cot[i] === 46 || cot[i] === JokerC) continue;
        else if (cot[i] === 49) return null;
        if (tc >= 3) return null;
        if (c === -1) c = tc;
        else if (c !== tc) return null;
    }
    let [maxp, minp] = [-1, 9];
    for (let i = 0; i < 9; ++i)
        if (nbs[i] > 1) return null;
        else if (nbs[i]) ((maxp = Math.max(maxp, i)), (minp = Math.min(minp, i)));
    if (maxp - minp >= 7) return null;
    return { color: c, large: minp > 0 && maxp < 8, minp, maxp };
}
function PairFiveColorArray(cot) {
    let c5ot = cot.slice();
    let c5cnt = Array(5).fill(0);
    for (let i = 0; i < c5ot.length; ++i)
        if (c5ot[i] < sizeUT) ++c5cnt[ColorArray[c5ot[i]]];
        else if (c5ot[i] in JokerColor) ++c5cnt[JokerColor[c5ot[i]]];
    for (let i = 0; i < c5ot.length; ++i)
        if (c5ot[i] === 46) {
            let u = false;
            for (let j = 0; !u && j < 3; ++j) if (!c5cnt[j]) (++c5cnt[j], (u = true), (c5ot[i] = CJokerA[j]));
        } else if (c5ot[i] === 49) {
            let u = false;
            for (let j = 3; !u && j < 5; ++j) if (!c5cnt[j]) (++c5cnt[j], (u = true), (c5ot[i] = CJokerA[j]));
        } else if (c5ot[i] === JokerC) {
            let u = false;
            for (let j = 0; !u && j < 5; ++j) if (!c5cnt[j]) (++c5cnt[j], (u = true), (c5ot[i] = CJokerA[j]));
        }
    return { c5ot, c5cnt };
}
function pairLeastProduct(ot, f, guse = guseall, prefix = Array(7).fill(-1), count = Array(sizeUT).fill(0), i = 0) {
    if (i === 7) {
        f(prefix, count);
        return;
    }
    function next(j) {
        if (guse[j] == Infinity) return;
        prefix[i] = j;
        ++count[j];
        pairLeastProduct(ot, f, guse, prefix, count, i + 1);
        --count[j];
    }
    if (ot[i] < sizeUT) {
        next(ot[i]);
        return;
    }
    const [l, r] = JokerRange[ot[i]];
    let shadow = -1;
    for (let j = l; j < r; ++j) {
        if (guse[j] === Infinity) continue;
        if (count[j]) shadow = j;
        if (count[j] & 1) break;
    }
    if (shadow >= 0) next(shadow);
    else for (let j = l; j < r; ++j) if (guse[j] !== Infinity) next(j);
}
function GB7Pairs(tids, setting) {
    const ot = PairOutput(getTiles(tids)).map((x) => x[0]);
    let gans = { val: 0, fan: [] };
    function pairKernel(finalot, tilesbar) {
        let ans = { val: 0, fan: [] };
        const update = (id, n = 1) => GBUpdateFan(ans, id, n);
        update(19);
        let [must_hunyise, must_qingyise, must_quandai, must_hun19, must_duan1, must_wuzi, must_quemen] = Array(7).fill(false);
        const melds = finalot.map((x) => [x]);
        let hog = 0;
        if (setting[1] && isMask(finalot, GreenArray) && update(3)) ((must_hunyise ||= !setting[22]), --hog);
        if (setting[71] && isMask(finalot, WalletArray) && update(90)) must_hunyise ||= !setting[72];
        if (setting[74] && isMask(finalot, PurpleArray) && update(91)) must_hunyise ||= !setting[73];
        if (setting[2] && isMask(finalot, TerminalArray) && update(8)) ((must_hun19 = true), (must_wuzi = true), --hog);
        if (setting[3] && isMask(finalot, HonorArray) && update(11)) ((must_hun19 = true), (must_hunyise = true));
        if (setting[4] && !must_hun19 && isMask(finalot, OrphanArray) && update(18)) must_hun19 = true;
        if (must_hun19) must_quandai = true;
        if (setting[12] && isMask(finalot, EvenArray) && update(21)) must_duan1 = true;
        if (setting[5] && !must_qingyise && isSameColor(melds) && update(22)) must_qingyise = true;
        if (must_qingyise) ((must_hunyise = true), (must_wuzi = true));
        if (setting[6] && isMask(finalot, BigArray) && update(25)) must_wuzi = true;
        else if (setting[7] && isMask(finalot, G5Array) && update(36)) must_wuzi = true;
        if (setting[6] && isMask(finalot, MidArray) && update(26)) must_duan1 = true;
        if (setting[6] && isMask(finalot, LowArray) && update(27)) must_wuzi = true;
        else if (setting[7] && isMask(finalot, L5Array) && update(37)) must_wuzi = true;
        if (setting[8] && isContains5(melds) && update(31)) ((must_duan1 = true), (hog -= 2));
        if (setting[9] && isMask(finalot, SymmeArray) && update(40)) must_quemen ||= !setting[18];
        if (setting[10] && !must_hunyise && isSameColorWithHonor(melds) && update(49)) must_hunyise = true;
        if (must_hunyise) must_quemen = true;
        if (setting[40] && !must_quandai && isMask(finalot, OrphanArray)) update(55);
        if (!must_duan1 && isMask(finalot, NoOrphanArray) && update(68)) must_duan1 = true;
        if (must_duan1) must_wuzi = true;
        if (!must_quemen) {
            const n = countLack(melds);
            if (n) update(75, n);
        }
        if (!must_wuzi && isMask(finalot, NoHonorArray)) update(76);
        if (setting[45]) hog = 0;
        for (let i = 0; i < sizeUT; ++i) hog += Math.floor(tilesbar[i] / 2);
        if (hog > 0) update(64, hog);
        if (ans.val > gans.val) ((gans.val = ans.val), (gans.fan = ans.fan));
    }
    pairLeastProduct(ot, pairKernel);
    const spr = isShiftPairs(ot);
    if (spr) {
        let sp = { val: 0, fan: [] };
        const updateSp = (id, n = 1) => GBUpdateFan(sp, id, n);
        if (updateSp(6)) {
            if (spr.large) updateSp(68);
            if (setting[71] && (spr.color === -1 || spr.color === 1)) updateSp(90);
            if (setting[74] && (spr.color === -1 || spr.color === 2)) updateSp(91);
            if (sp.val > gans.val) gans = sp;
        }
    }
    // Five Color. Must be at end because of cot change.
    const { c5ot, c5cnt } = PairFiveColorArray(ot);
    if (setting[11] && c5cnt.every(Boolean)) {
        let ans = { val: 0, fan: [] };
        const update = (id, n = 1) => GBUpdateFan(ans, id, n);
        update(19);
        update(51);
        let hun19 = true;
        for (let i = 0; hun19 && i < c5ot.length; ++i) if (c5ot[i] < sizeUT && !OrphanArray[c5ot[i]]) hun19 = false;
        if (hun19)
            if (setting[4] && update(18)) ;
            else if (setting[40]) update(55);
        let tiles = Array(sizeUT).fill(0);
        for (let i = 0; i < c5ot.length; ++i)
            if (c5ot[i] < sizeUT) ++tiles[c5ot[i]];
            else {
                let u = false;
                const [l, r] = JokerRange[c5ot[i]];
                for (let j = l; !u && j < r; ++j) if (tiles[j] & 1) (++tiles[j], (u = true));
                if (!u) ++tiles[l];
            }
        let hog = 0;
        for (let i = 0; i < sizeUT; ++i) hog += Math.floor(tiles[i] / 2);
        if (hog) update(64, hog);
        if (ans.val > gans.val) ((gans.val = ans.val), (gans.fan = ans.fan));
    }
    return gans;
}
const eans_jp = { val: 0, valfan: 0, fan: [], valfus: 0, fus: [], yakuman: 0, realyakuman: 0, realfus: 0, dora: 0, ura: 0 };
let use_time = 0;
function JPGetFusMain(melds, aids, ck, wind5, wind6, tsumo, tiles, ta, setting, mq = melds.length >= 5 && aids[1].length === ck, wint = aids[0].at(-1)?.id ?? -1, tb = buildHand(tiles, ta, wint)) {
    const hcnt = Math.ceil(aids[0].length / 3);
    let [valfus, fus] = [20, [8]];
    if (mq && !tsumo) ((valfus += 10), (fus = [9]));
    let head = -1;
    let listen_type = 0;
    let [epmid, ep19] = [-1, -1];
    let bilisten = false;
    let koutsufu = [];
    for (let i = 0; i < hcnt; ++i)
        if (melds[i].length === 2) {
            if (canBeListen(tiles, ta, tb, melds[i][0], wint)) listen_type = 19;
            head = melds[i][0];
        } else if (melds[i].length === 3) {
            if (canBeListen(tiles, ta, tb, melds[i][0], wint))
                if (NumberArray[melds[i][0]] === 6) listen_type ||= 17;
                else bilisten = true;
            if (canBeListen(tiles, ta, tb, melds[i][1], wint)) listen_type ||= 18;
            if (canBeListen(tiles, ta, tb, melds[i][2], wint))
                if (NumberArray[melds[i][2]] === 2) listen_type ||= 17;
                else bilisten = true;
        } else {
            const o = OrphanArray[melds[i][0]];
            if (!o && epmid === -1 && canBeListen(tiles, ta, tb, melds[i][0], wint)) epmid = koutsufu.length;
            if (o && epmid === -1 && ep19 === -1 && canBeListen(tiles, ta, tb, melds[i][0], wint)) ep19 = koutsufu.length;
            koutsufu.push(o ? 3 : 2);
        }
    let cp = koutsufu.length;
    if (epmid === -1) epmid = ep19;
    if (!tsumo && !listen_type && !bilisten && koutsufu.length > 0) ((koutsufu[epmid] ^= 2), --cp);
    for (let i = hcnt; i < melds.length; ++i)
        if (melds[i].length === 1) koutsufu.push(OrphanArray[melds[i][0]] ? 1 : 0);
        else if (melds[i].length === 4) koutsufu.push((OrphanArray[melds[i][0]] ? 1 : 0) | 4 | (aids[1][i - hcnt].type % 4 === 0 ? 2 : 0));
    for (let i = 0; i < koutsufu.length; ++i) valfus += JPFuArray[koutsufu[i]];
    fus.push(...koutsufu);
    if (setting[5] && head === wind5 && head === wind6) ((valfus += 2), fus.push(20));
    else {
        if (head === wind5) ((valfus += 2), fus.push(12));
        if (head === wind6) ((valfus += 2), fus.push(13));
    }
    if (head === 31) ((valfus += 2), fus.push(14));
    if (head === 32) ((valfus += 2), fus.push(15));
    if (head === 33) ((valfus += 2), fus.push(16));
    return { head, listen_type, cp, bilisten, valfus, fus };
}
function JPGetFusRemain(yakuman, infoans, tsumo, fus, valfus, listen_type, bilisten, setting, mq) {
    let pinfu = false;
    if ((setting[6] || !tsumo) && fus.length === 1 && bilisten && (yakuman === 0 || infoans) && JPGetActiveFan(10, yakuman, setting, mq)) pinfu = true;
    else {
        if (listen_type) ((valfus += 2), fus.push(listen_type));
        if (tsumo && !(setting[16] && yakuman === 0 && (infoans.fan.includes(12) || infoans.fan.includes(64)))) ((valfus += 2), fus.push(11));
    }
    if (!setting[25] && !mq && valfus <= 20) valfus += 2;
    const realfus = valfus;
    if (setting[14]) valfus = Math.ceil(valfus / 10) * 10;
    return { fus, valfus, realfus, pinfu };
}
function JPGetFanValue(id, mq = true) {
    return mq ? JPScoreArray0[id] : JPScoreArray1[id];
}
function JPGetActiveFan(id, yakuman, setting, mq = true) {
    const nv = JPGetFanValue(id, mq);
    if (!nv || (nv < 0 ? !setting[46] : yakuman > 0)) return 0;
    return nv;
}
const JPMaxYakuman = [null, null];
function rebuildJPMaxYakuman() {
    for (let mq = 0; mq <= 1; ++mq) {
        const y = (mq ? JPScoreArray0 : JPScoreArray1).map((v) => (v < 0 ? -v : 0));
        JPMaxYakuman[mq] = {
            y,
            yYakuhai: Math.max(y[5] + y[6], y[7], y[8], y[9]),
            yYakuhaiMax: Math.max(y[5], y[6], y[7], y[8], y[9]),
            ySeq4: Math.max(y[53], y[29]),
            ySeq3: Math.max(y[52], y[21], y[19], y[48]),
            hasSeqY: !!(y[53] || y[29] || y[52] || y[21] || y[19] || y[48] || y[11]),
            hasStage4: !!(y[31] || y[28] || y[25] || y[27] || y[24] || y[4] || y[2] || y[68] || y[10]),
        };
    }
}
function jpKnap43(n, v4, v3, comp) {
    if (n < 3 || (!v4 && !v3)) return 0;
    if (n === 3) return v3;
    if (!comp || n === 4) return Math.max(v4, v3);
    let best = 0;
    for (let j4 = 0; j4 * 4 <= n; ++j4) best = Math.max(best, j4 * v4 + Math.floor((n - 4 * j4) / 3) * v3);
    return best;
}
function predictJPYakuman(stage, M, comp, setting, M5, mq, tsumo, aids, ck, kongs, seqCnt, triCnt, C, head, has46 = false, has45 = false, has44 = false, has39 = false) {
    if (!setting[46]) return 0;
    const y = M.y;
    let rem = 0;
    if (stage < 1) {
        const y34 = C >= 4 ? (head !== -1 ? Math.max(y[34], y[35]) : y[34]) : 0;
        const kMax = jpKnap43(kongs, y[43], y[23], comp);
        const wMax = triCnt >= 3 && (y[41] || y[42]) ? Math.max(triCnt >= 4 ? (comp ? Math.floor(triCnt / 4) * y[41] : y[41]) : 0, head >= 27 && head <= 30 ? y[42] + (comp ? Math.floor((triCnt - 3) / 4) * y[41] : 0) : 0) : 0;
        const dMax = triCnt >= 2 && (y[38] || y[26]) ? Math.max(triCnt >= 3 ? (comp ? Math.floor(triCnt / 3) * y[38] : y[38]) : 0, head >= 31 && head <= 33 ? y[26] + (comp ? Math.floor((triCnt - 2) / 3) * y[38] : 0) : 0) : 0;
        const wdMax = comp && triCnt >= 6 ? wMax + dMax : Math.max(wMax, dMax);
        const tMax = jpKnap43(triCnt, y[51], y[50], comp);
        const y69 = setting[49] && setting[52] ? y[69] : 0;
        rem = comp
            ? Math.max(Math.floor(C / 4) * y34, Math.floor(C / 3) * y[22]) + kMax + wdMax + tMax + Math.floor(triCnt / 3) * Math.max(y[20], y[70]) + triCnt * (M.yYakuhai + y69)
            : Math.max(y34, kMax, wdMax, tMax, triCnt >= 3 ? Math.max(y[20], y[70]) : 0, C >= 3 ? y[22] : 0, triCnt ? Math.max(M.yYakuhaiMax, y69) : 0);
    }
    if (stage < 2 && seqCnt >= 2 && M.hasSeqY) {
        let s = y[11];
        if (seqCnt === 3) s = Math.max(M.ySeq3, y[11]);
        else if (seqCnt === 4) s = comp ? Math.max(M.ySeq4, M.ySeq3 + y[11], 2 * y[11]) : Math.max(M.ySeq4, M.ySeq3, y[11]);
        else if (seqCnt >= 5)
            s = comp
                ? jpKnap43(seqCnt, y[53], y[52], true) + Math.max((seqCnt >> 2) * y[29] + ((seqCnt >> 1) & 1) * y[11], (seqCnt >> 1) * y[11]) + Math.floor(seqCnt / 3) * (y[21] + y[19] + y[48])
                : Math.max(M.ySeq4, M.ySeq3, y[11]);
        rem = comp ? rem + s : Math.max(rem, s);
    }
    if (stage < 3) {
        const y46 = head < 27 && seqCnt >= 2 && aids[0].length === 14 && aids[1].length === 0 ? Math.max(y[46], y[47]) : 0;
        const allow = [setting[60], setting[61], setting[62]];
        const y72 = M5 && (allow[0] || allow[1] || allow[2]) && (head === -1 || (head < 27 ? allow[ColorArray[head]] || (!setting[63] && !setting[64]) : !setting[64])) ? y[72] : 0;
        const y44 = M5 && (head === -1 || GreenArray[head]) ? (setting[18] !== 1 && head !== 32 ? Math.max(y[44], y[49]) : y[44]) : 0;
        const y45 = head === -1 || TerminalArray[head] ? y[45] : 0;
        const y39 = head === -1 || HonorArray[head] ? y[39] : 0;
        const y67 = M5 && !(seqCnt > 0 && setting[42]) ? y[67] : 0;
        const s3 = seqCnt > 0
            ? (comp ? Math.max(y46, y44, y67) + y72 : Math.max(y46, y72, y44, y67))
            : M5 ? (comp ? Math.max(y45, y39 + y44, y67) + y72 + y[18] : Math.max(y45, y72, y39, y44, y67, y[18])) : 0;
        rem = comp ? rem + s3 : Math.max(rem, s3);
    }
    if (M.hasStage4) {
        const s3 = stage < 3;
        const y31_28 = M5 && (s3 || (!has46 && !has39)) ? Math.max(y[31], s3 || !has44 ? y[28] : 0) : 0;
        const y25 = M5 && seqCnt === 0 && (s3 || (!has45 && !has39)) ? y[25] : 0;
        const y27 = M5 && (s3 || !has45) ? y[27] : 0;
        const yTerm = M5 ? Math.max(comp ? y25 + y27 : Math.max(y25, y27), s3 || (!has45 && !has39) ? y[24] : 0, y[4]) : 0;
        const y2 = mq && tsumo ? y[2] : 0;
        const y68 = aids[0].length === 2 && aids[1].length >= 4 && ck === 0 ? y[68] : 0;
        const y10 = (setting[6] || !tsumo) && seqCnt > 0 && triCnt === 0 ? y[10] : 0;
        rem = comp ? rem + y31_28 + yTerm + y2 + y68 + y10 : Math.max(rem, y31_28, yTerm, y2, y68, y10);
    }
    return rem;
}
function jpTuple(pairs, setting, initY = 0, initR = 0) {
    let [Y, R, H] = [initY, initR, 0];
    for (const [v, cnt] of pairs)
        if (cnt > 0 && v !== 0)
            if (v < 0) ((R += -v * cnt), (Y = setting[2] ? Y + -v * cnt : Math.max(Y, -v)));
            else H += v * cnt;
    return [Y, R, Y > 0 ? 0 : H];
}
function cmpJPTuple(a, b) {
    return a[0] - b[0] || a[1] - b[1] || a[2] - b[2];
}
function JPUpdateFan(ans, setting, id, n = 1, mq = true) {
    if (n === 0) return 0;
    const nv = JPGetActiveFan(id, ans.yakuman, setting, mq);
    if (!nv) return 0;
    if (nv < 0) {
        if (ans.yakuman === 0) ((ans.fan.length = 0), (ans.valfan = 0));
        if (setting[2]) ans.realyakuman = ans.yakuman += -nv * n;
        else ((ans.yakuman = Math.max(ans.yakuman, -nv)), (ans.realyakuman += -nv * n));
    } else ans.valfan += nv * n;
    ans.fan.push(...Array(n).fill(id));
    return n;
}
function ansCopy(x) {
    return { ...x, fan: x.fan.slice() };
}
function getDoras(vaildora, doras, uras) {
    let [d, u] = [0, 0];
    for (let i = 0; i < sizeAT; ++i) if (vaildora[i]) ((d += vaildora[i] * doras[i]), (u += vaildora[i] * uras[i]));
    for (let i = 42; i < 50; ++i) {
        if (doras[i] === 0 && uras[i] == 0) continue;
        const [l, r] = JokerRange[i];
        let cnt = 0;
        for (let j = l; j < r; ++j) if (vaildora[j] > cnt) cnt = vaildora[j];
        ((d += cnt * doras[i]), (u += cnt * uras[i]));
    }
    return [d, u];
}
const JP3PArray = guse3p.map((x) => (x === Infinity ? 0 : 1));
function JPKernel(melds, infoans, gans, aids, ck, ek, wind5, wind6, tsumo, tiles, ta, doras, uras, nuki, setting, wint = aids[0].at(-1)?.id ?? -1) {
    const M5 = melds.length >= 5, mq = M5 && aids[1].length === ck;
    const hcnt = melds.length - aids[1].length, kongs = ck + ek;
    let seqCnt = 0, triCnt = 0, rawCp = 0, head = -1;
    for (let i = 0; i < melds.length; ++i) {
        const len = melds[i].length;
        if (len === 3) ++seqCnt;
        else if (len === 2) {
            if (i < hcnt) head = melds[i][0];
        } else {
            ++triCnt;
            if (len === 1 && i < hcnt) ++rawCp;
        }
    }
    const C = ck + rawCp, M = JPMaxYakuman[mq ? 1 : 0], comp = Boolean(setting[2]);
    let rem0 = 0;
    if (gans.yakuman > 0 || infoans.yakuman > 0) {
        rem0 = predictJPYakuman(0, M, comp, setting, M5, mq, tsumo, aids, ck, kongs, seqCnt, triCnt, C, head);
        if (gans.yakuman > 0 && (comp ? infoans.yakuman + rem0 : Math.max(infoans.yakuman, rem0)) < gans.yakuman) return eans_jp;
    }
    let ans = ansCopy(infoans);
    const update = (id, n) => JPUpdateFan(ans, setting, id, n, mq);
    const hit = (id, n = 1) => (n > 0 && JPGetFanValue(id, mq) !== 0 ? (update(id, n), true) : false);
    let fusInited = false, tb, listen_type, cp, bilisten, valfus, fus;
    const init_fus = () => {
        if (fusInited) return;
        fusInited = true;
        tb = buildHand(tiles, ta, wint);
        ({ head, listen_type, cp, bilisten, valfus, fus } = JPGetFusMain(melds, aids, ck, wind5, wind6, tsumo, tiles, ta, setting, mq, wint, tb));
    };
    const retYakuman = () => {
        init_fus();
        const { fus: rfus, valfus: rvalfus, realfus } = JPGetFusRemain(ans.yakuman, infoans, tsumo, fus, valfus, listen_type, bilisten, setting, mq);
        return getJPAnsUnion(setting, ans, rfus, rvalfus, realfus);
    };
    if (rem0 === 0 && ans.yakuman > 0) return retYakuman();
    let has46 = false, has45 = false, has44 = false, has39 = false;
    const checkPrune = (stage) => {
        if (!gans.yakuman && !ans.yakuman) return null;
        const rem = predictJPYakuman(stage, M, comp, setting, M5, mq, tsumo, aids, ck, kongs, seqCnt, triCnt, C, head, has46, has45, has44, has39);
        if (gans.yakuman > 0 && (comp ? ans.yakuman + rem : Math.max(ans.yakuman, rem)) < gans.yakuman) return eans_jp;
        if (rem === 0 && ans.yakuman > 0) return retYakuman();
        return null;
    };

    // Stage 1: kongs / anko / wind / dragon / tri-based yakus (#35/#34, #43/#23, #41/#42, #38/#26, #51/#50, #20, #70, #22, #5..#9, #69)
    let has34 = false;
    if (C >= 4) {
        const try35 = head !== -1 && JPGetFanValue(35, mq);
        if (JPGetFanValue(34, mq) || try35) {
            if (!tsumo || try35) init_fus();
            const anko = ck + (tsumo ? rawCp : cp);
            if (anko >= 4) has34 = (try35 && canBeListen(tiles, ta, tb, head, wint) && hit(35, Math.floor(anko / 4))) || hit(34, Math.floor(anko / 4));
        }
    }
    if (kongs >= 3) {
        const [v43, v23] = [JPGetActiveFan(43, ans.yakuman, setting, mq), JPGetActiveFan(23, ans.yakuman, setting, mq)];
        if (v43 || v23) {
            let [b4, b3, bsc] = [0, 0, [ans.yakuman, ans.realyakuman, 0]];
            const max4 = v43 ? Math.floor(kongs / 4) : 0;
            for (let j4 = 0; j4 <= max4; ++j4) {
                const j3 = v23 ? Math.floor((kongs - 4 * j4) / 3) : 0;
                const sc = jpTuple([[v43, j4], [v23, j3]], setting, ans.yakuman, ans.realyakuman);
                if (cmpJPTuple(sc, bsc) > 0) [b4, b3, bsc] = [j4, j3, sc];
            }
            (update(43, b4), update(23, b3));
        }
    }
    if (triCnt > 0) {
        const tri = Array(sizeUT).fill(0);
        for (let i = 0; i < melds.length; ++i) if (melds[i].length !== 3 && melds[i].length !== 2) ++tri[melds[i][0]];
        const max41 = Math.min(tri[27], tri[28], tri[29], tri[30]);
        const has41 = hit(41, max41);
        const bgwind = has41 ? max41 : 0;
        let has41_42 = has41;
        if (ColorArray[head] === 3) {
            ++tri[head];
            if (Math.min(tri[27], tri[28], tri[29], tri[30]) > bgwind && hit(42)) has41_42 = true;
            --tri[head];
        }
        const max38 = Math.min(tri[31], tri[32], tri[33]);
        const bgdragon = hit(38, max38) ? max38 : 0;
        if (ColorArray[head] === 4) {
            ++tri[head];
            if (Math.min(tri[31], tri[32], tri[33]) > bgdragon) update(26);
            --tri[head];
        }
        if (triCnt >= 3) {
            const [v51, v50] = [JPGetActiveFan(51, ans.yakuman, setting, mq), JPGetActiveFan(50, ans.yakuman, setting, mq)];
            if (v51 || v50) {
                let [t51, t50] = [0, 0];
                for (let st = 0; st < 3; ++st) {
                    const t = tri.slice(st * 9, st * 9 + 9);
                    let [b4, b3, bsc] = [0, 0, jpTuple([[v51, t51], [v50, t50]], setting, ans.yakuman, ans.realyakuman)];
                    function dfsTri(pos, c4, c3) {
                        if (pos > 6) {
                            const sc = jpTuple([[v51, t51 + c4], [v50, t50 + c3]], setting, ans.yakuman, ans.realyakuman);
                            if (cmpJPTuple(sc, bsc) > 0) [b4, b3, bsc] = [c4, c3, sc];
                            return;
                        }
                        if (!t[pos]) return dfsTri(pos + 1, c4, c3);
                        const max4 = v51 && pos <= 5 ? Math.min(t[pos], t[pos + 1], t[pos + 2], t[pos + 3]) : 0;
                        for (let k4 = 0; k4 <= max4; ++k4) {
                            if (k4) for (let d = 0; d < 4; ++d) t[pos + d] -= k4;
                            const max3 = v50 ? Math.min(t[pos], t[pos + 1], t[pos + 2]) : 0;
                            for (let k3 = 0; k3 <= max3; ++k3) {
                                if (k3) for (let d = 0; d < 3; ++d) t[pos + d] -= k3;
                                dfsTri(pos + 1, c4 + k4, c3 + k3);
                                if (k3) for (let d = 0; d < 3; ++d) t[pos + d] += k3;
                            }
                            if (k4) for (let d = 0; d < 4; ++d) t[pos + d] += k4;
                        }
                    }
                    dfsTri(0, 0, 0);
                    ((t51 += b4), (t50 += b3));
                }
                (update(51, t51), update(50, t50));
            }
            let toukou = 0;
            for (let i = 0; i < 9; ++i) toukou += Math.min(tri[i], tri[i + 9], tri[i + 18]);
            update(20, toukou);
            if (!has41_42 && JPGetFanValue(70, mq)) {
                let winds = 0;
                for (let i = 27; i <= 30; ++i) {
                    if (setting[55] && i === wind6) continue;
                    if (setting[56] && i === wind5) continue;
                    if (setting[57] && wind6 !== 27) continue;
                    winds += tri[i];
                }
                update(70, Math.floor(winds / 3));
            }
        }
        update(5, tri[wind5]);
        update(6, tri[wind6]);
        update(7, tri[31]);
        update(8, tri[32]);
        update(9, tri[33]);
        if (setting[49] && setting[52]) update(69, tri[30]);
    }
    if (!has34 && C >= 3 && JPGetActiveFan(22, ans.yakuman, setting, mq)) {
        if (!tsumo) init_fus();
        const anko = ck + (tsumo ? rawCp : cp);
        if (anko >= 3) update(22, Math.floor(anko / 3));
    }
    let pruned;
    if ((pruned = checkPrune(1)) !== null) return pruned;

    // Stage 2: sequence-based yakus (#53, #52, #29, #11, #21, #19, #48)
    if (seqCnt >= 2 && (ans.yakuman === 0 || M.hasSeqY)) {
        const seq = Array(25).fill(0);
        for (let i = 0; i < melds.length; ++i) if (melds[i].length === 3) ++seq[melds[i][0]];
        const [v4, v3, v29, v11] = [JPGetActiveFan(53, ans.yakuman, setting, mq), JPGetActiveFan(52, ans.yakuman, setting, mq), JPGetActiveFan(29, ans.yakuman, setting, mq), JPGetActiveFan(11, ans.yakuman, setting, mq)];
        if (v4 || v3 || v29 || v11) {
            const scoreSame = (c) => jpTuple([[v4, c[0]], [v3, c[1]], [v29, c[2]], [v11, c[3]]], setting, ans.yakuman, ans.realyakuman);
            const use29 = cmpJPTuple(scoreSame([0, 0, 1, 0]), scoreSame([0, 0, 0, 2])) > 0;
            let dp = [[0, 0, 0, 0], null];
            for (let i = 0; i < 25; ++i) {
                const n = seq[i];
                if (n < 2) continue;
                const opts = [[0, 0, n >> 1]];
                if (v3 && n >= 3) opts.push([0, Math.floor(n / 3), Math.min(n >> 1, n - 3)]);
                if (v4 && n >= 4) {
                    let [bj4, bj3, bsc] = [1, v3 ? Math.floor((n - 4) / 3) : 0, null];
                    bsc = jpTuple([[v4, bj4], [v3, bj3]], setting, ans.yakuman, ans.realyakuman);
                    for (let j4 = 2; j4 <= Math.floor(n / 4); ++j4) {
                        const j3 = v3 ? Math.floor((n - 4 * j4) / 3) : 0;
                        const sc = jpTuple([[v4, j4], [v3, j3]], setting, ans.yakuman, ans.realyakuman);
                        if (cmpJPTuple(sc, bsc) > 0) [bj4, bj3, bsc] = [j4, j3, sc];
                    }
                    opts.push([bj4, bj3, Math.min(n >> 1, n - 4)]);
                }
                let ndp = [null, null];
                for (const [j4, j3, s] of opts)
                    for (let par = 0; par < 2; ++par) {
                        const cur = dp[par];
                        if (!cur) continue;
                        const tot = par + s, npar = use29 ? tot & 1 : 0;
                        const cand = [cur[0] + j4, cur[1] + j3, cur[2] + (use29 ? tot >> 1 : 0), use29 ? cur[3] : cur[3] + s];
                        if (!ndp[npar] || cmpJPTuple(scoreSame(cand), scoreSame(ndp[npar])) > 0) ndp[npar] = cand;
                    }
                dp = ndp;
            }
            let best = dp[0];
            if (dp[1]) {
                const fin1 = [dp[1][0], dp[1][1], dp[1][2], dp[1][3] + 1];
                if (!best || cmpJPTuple(scoreSame(fin1), scoreSame(best)) > 0) best = fin1;
            }
            (update(53, best[0]), update(52, best[1]), update(29, best[2]), update(11, best[3]));
        }
        if (seqCnt >= 3) {
            let itsu = 0;
            for (let i = 0; i < 3; ++i) itsu += Math.min(seq[i * 9], seq[i * 9 + 3], seq[i * 9 + 6]);
            update(21, itsu);
            let sanshoku = 0;
            for (let i = 0; i < 7; ++i) sanshoku += Math.min(seq[i], seq[i + 9], seq[i + 18]);
            update(19, sanshoku);
            if (JPGetFanValue(48, mq)) {
                const r = [seq[0] + seq[3] + seq[6], seq[9] + seq[12] + seq[15], seq[18] + seq[21] + seq[24]];
                const c = [seq[0] + seq[9] + seq[18], seq[3] + seq[12] + seq[21], seq[6] + seq[15] + seq[24]];
                const tot = r[0] + r[1] + r[2];
                let santsu = Math.min(r[0], r[1], r[2], c[0], c[1], c[2]);
                for (let i = 0; i < 3; ++i) for (let j = 0; j < 3; ++j) santsu = Math.min(santsu, tot - r[i] - c[j] + seq[i * 9 + j * 3]);
                update(48, santsu);
            }
        }
    }
    if ((pruned = checkPrune(2)) !== null) return pruned;

    // Stage 3: rare structural yakuman & mutual-exclusion flags (#47/#46, #72, #45, #49/#44, #39, #67, #18)
    const marr = M5 ? flattenMelds(melds) : null;
    has46 = seqCnt >= 2 && aids[0].length === 14 && aids[1].length === 0 && ninegate(melds) && ((ninegateListen(ColorFirstArray[ColorArray[melds[0][0]]], tiles, wint) && hit(47)) || hit(46));
    if (M5 && isMillionKoku(melds, setting)) hit(72);
    has45 = M5 && seqCnt === 0 && isMask(marr, TerminalArray) && hit(45);
    if (M5 && isMask(marr, GreenArray)) {
        const pureG = isMask(marr, PureGreenArray);
        has44 = !(pureG && setting[18] === 1) && ((pureG && hit(49)) || hit(44));
    }
    has39 = M5 && seqCnt === 0 && isMask(marr, HonorArray) && hit(39);
    let alltri = M5 && seqCnt === 0;
    if (JPGetFanValue(67, mq) && M5 && isFiveColors(melds))
        if ((!setting[42] || alltri) && (!setting[43] || head === wind6))
            if (hit(67) && setting[42] && JPGetFanValue(67, mq) > 2) alltri = false;
    if (alltri) update(18);
    if ((pruned = checkPrune(3)) !== null) return pruned;

    // Stage 4: suit/terminal/simple conditions & final fu + #10 pinfu (#31, #28, #25, #27, #24, #4, #2, #68, #10)
    const has31 = !has46 && !has39 && M5 && isSameColor(melds) && hit(31, 1);
    if (!has46 && !has39 && !has44 && !has31 && M5 && isSameColorWithHonor(melds)) update(28, 1);
    const has25 = !has45 && !has39 && M5 && isMask(marr, OrphanArray) && hit(25);
    const has27 = !has45 && M5 && isContains19(melds) && isMask(marr, NoHonorArray) && hit(27, 1);
    if (!has45 && !has39 && !has25 && !has27 && M5 && isContains19(melds)) update(24, 1);
    if (M5 && isMask(marr, NoOrphanArray)) update(4);
    if (mq && tsumo) update(2);
    if (aids[0].length === 2 && aids[1].length >= 4 && ck === 0) update(68);
    init_fus();
    let realfus, pinfu;
    ({ fus, valfus, realfus, pinfu } = JPGetFusRemain(ans.yakuman, infoans, tsumo, fus, valfus, listen_type, bilisten, setting, mq));
    if (pinfu) update(10);
    if (has31 && JPFuArray[22] > 0) {
        fus.push(22);
        valfus += JPFuArray[22];
        realfus += JPFuArray[22];
    }
    if (ans.yakuman > 0) return getJPAnsUnion(setting, ans, fus, valfus, realfus);
    let vaildora = nuki.slice();
    for (let i = 0; i < melds.length; ++i)
        if (melds[i].length === 3) for (let j = 0; j < 3; ++j) ++vaildora[melds[i][j]];
        else vaildora[melds[i][0]] += melds[i].length === 1 ? 3 : melds[i].length;
    let [gd, gu] = getDoras(vaildora, doras, uras);
    ans.valfan += gd + gu;
    return getJPAnsUnion(setting, ans, fus, valfus, realfus, gd, gu);
}
function PairSelect(cot, ad, au, mask) {
    let [d, u] = [0, 0];
    let backup = Array(7).fill([-1, 0, 0]);
    for (let i = 0; i < 7; ++i) if (cot[i] < sizeUT) ((d += ad[cot[i]]), (u += au[cot[i]]), (backup[i] = [cot[i], ad[cot[i]], au[cot[i]]]), (ad[cot[i]] = au[cot[i]] = -Infinity));
    for (let i = 0; i < 7; ++i)
        if (cot[i] >= sizeUT) {
            let [sj, sdu] = [-1, -Infinity];
            const [jl, jr] = JokerRange[cot[i]];
            for (let j = jl; j < jr; ++j) if (!mask || mask[j]) if (ad[j] + au[j] > sdu) ((sj = j), (sdu = ad[j] + au[j]));
            if (sj >= 0) ((d += ad[sj]), (u += au[sj]), (backup[i] = [sj, ad[sj], au[sj]]), (ad[sj] = au[sj] = -Infinity));
            else [d, u] = [-Infinity, -Infinity];
        }
    for (let i = 0; i < 7; ++i) {
        const [j, d, u] = backup[i];
        if (j >= 0) [ad[j], au[j]] = [d, u];
    }
    ((d *= 2), (u *= 2));
    return [d, u];
}
function PairSameColor(cot) {
    let color = -1;
    for (let i = 0; i < 7; ++i) {
        let tcolor = -1;
        if (cot[i] < sizeUT) {
            if (HonorArray[cot[i]]) return null;
            tcolor = ColorArray[cot[i]];
        } else if (cot[i] >= 47) return null;
        else if (cot[i] in JokerColor) tcolor = JokerColor[cot[i]];
        if (tcolor === -1) continue;
        if (color === -1) color = tcolor;
        else if (color !== tcolor) return null;
    }
    return color;
}
function PairSameColorWithHonor(cot) {
    let color = -1;
    for (let i = 0; i < 7; ++i) {
        let tcolor = -1;
        if (cot[i] < sizeUT) {
            if (HonorArray[cot[i]]) continue;
            tcolor = ColorArray[cot[i]];
        } else if (cot[i] >= 47) continue;
        else if (cot[i] in JokerColor) tcolor = JokerColor[cot[i]];
        if (tcolor === -1) continue;
        if (color === -1) color = tcolor;
        else if (color !== tcolor) return null;
    }
    return color;
}
function PairHun19Array(cot) {
    let count19 = Array(3).fill(0);
    let numcnt = 0;
    for (let i = 0; i < 7; ++i)
        if (cot[i] < sizeUT) {
            if (HonorArray[cot[i]]) continue;
            if (NumberArray[cot[i]] === 0 || NumberArray[cot[i]] === 8) ++count19[ColorArray[cot[i]]];
            else return undefined;
        } else if (cot[i] >= 47) continue;
        else if (cot[i] in JokerColor) ++count19[JokerColor[cot[i]]];
        else if (cot[i] === 46) ++numcnt;
    return [...count19, numcnt];
}
function getPointedDora(x) {
    if (x >= sizeUT) return x;
    if (ColorArray[x] === ColorArray[x + 1]) return x + 1;
    return ColorFirstArray[ColorArray[x]];
}
function getDoraPointer(x) {
    if (x >= sizeUT) return x;
    if (ColorArray[x] === ColorArray[x - 1]) return x - 1;
    return ColorFirstArray[ColorArray[x] + 1] - 1;
}
const SameColorArray = [0, 1, 2].map((j) => ColorArray.map((x) => (x === j ? 1 : 0)));
const SameColorWithHonorsArray = [0, 1, 2].map((j) => ColorArray.map((x, i) => (x === j || HonorArray[i] ? 1 : 0)));
const SameColorNoOrphanArray = [0, 1, 2].map((j) => ColorArray.map((x, i) => (x === j && !OrphanArray[i] ? 1 : 0)));
const SameColorAllOrphansArray = [0, 1, 2].map((j) => SameColorWithHonorsArray[j].map((x, i) => x && OrphanArray[i]));
const Shift17Array = [0, 1, 2].map((j) => ColorArray.map((x, i) => (x === j && NumberArray[i] <= 6 ? 1 : 0)));
const Shift39Array = [0, 1, 2].map((j) => ColorArray.map((x, i) => (x === j && NumberArray[i] >= 2 ? 1 : 0)));
const JP_WHEEL_DEFS = [
    [54, 1, true], [55, 2, true], [56, 0, true],
    [57, 1, false], [58, 2, false], [59, 0, false],
];
function JP7Pairs(tids, infoans, tsumo, doras, uras, nuki, setting) {
    if (setting[49] && PairStep(getTiles(tids), true, guse3p) !== -1) return eans_jp;
    const ot = PairOutput(getTiles(tids)).map((x) => x[0]);
    let gans = ansCopy(infoans);
    let [valfus, realfus, fus] = [JPFuArray[10], JPFuArray[10], [10]];
    let tsuiso = true;
    for (let i = 0; tsuiso && i < 7; ++i)
        if (ot[i] < sizeUT && NoHonorArray[ot[i]]) tsuiso = false;
        else if (ot[i] >= 43 && ot[i] <= 46) tsuiso = false;
    const sp = isShiftPairs(ot);
    const wheels = sp
        ? JP_WHEEL_DEFS.filter(([id, c, large]) => !(setting[49] && c === 0) && (sp.color === -1 || sp.color === c) && (!large || sp.large) && JPGetActiveFan(id, 0, setting, true) !== 0)
        : [];
    const { c5ot, c5cnt } = PairFiveColorArray(ot);
    let c5check = !setting[41] && !setting[42] && !setting[43] && c5cnt.every(Boolean);
    if (tsumo) JPUpdateFan(gans, setting, 2);
    let tan19 = true;
    for (let i = 0; tan19 && i < 7; ++i)
        if (ot[i] < sizeUT && OrphanArray[ot[i]]) tan19 = false;
        else if (ot[i] >= 47) tan19 = false;
    const sc = PairSameColor(ot);
    const scwh = PairSameColorWithHonor(ot);
    const arr19 = PairHun19Array(ot);
    const hun19 = arr19 && arr19[0] <= 2 && arr19[1] <= 2 && arr19[2] <= 2 && arr19[0] + arr19[1] + arr19[2] + arr19[3] <= 6;
    const hunhun = arr19 && arr19[0] + arr19[1] + arr19[2] + arr19[3] <= 2;
    c5check &&= JPGetActiveFan(67, 0, setting, true) !== 0;
    const infoDel = infoans.delete ?? 0;
    let [bestAns, bestYaku] = [null, false];
    let selected = Array(7).fill(0);
    const doraf = [
        { id: 43, range: [0, 9], joker: [0, 9], fid: (i) => i },
        { id: 44, range: [9, 18], joker: [9, 18], fid: (i) => i },
        { id: 45, range: [18, 27], joker: [18, 27], fid: (i) => i },
        { id: 46, range: [0, 3], joker: [0, 27], fid: (i) => selected[i], frange: (i) => i },
        { id: 47, range: [27, 31], joker: [27, 31], fid: (i) => i },
        { id: 48, range: [31, 34], joker: [31, 34], fid: (i) => i },
        { id: 49, range: [4, 6], joker: [27, 34], fid: (i) => selected[i], frange: (i) => i },
        { id: 42, range: [0, 2], fid: (i) => [selected[3], selected[6]][i], frange: (i) => [3, 6][i] },
    ];
    function dorakernel(depth = 0) {
        if (depth === 8) {
            let [nd, nu] = [0, 0];
            for (let i = 0; i < sizeUT; ++i) if (nuki[i]) ((nd += nuki[i] * doras[i]), (nu += nuki[i] * uras[i]));
            let limit = setting[0];
            if (setting[11]) {
                const cyHan = getCountedYakumanHan(setting);
                limit = cyHan > 0 ? Math.max(limit, cyHan) : Infinity;
            }
            function update(af, ad, au) {
                if (ad + au === -Infinity) return;
                ((ad += nd), (au += nu));
                const cand = ansCopy(gans);
                for (let i = 0; i < af.length; ++i) JPUpdateFan(cand, setting, af[i], 1, true);
                if (!cand.yakuman) cand.valfan += ad + au;
                const hasChinitsuFu = JPFuArray[22] > 0 && cand.fan.includes(31);
                const cfus = hasChinitsuFu ? [...fus, 22] : fus;
                const cvalfus = valfus + (hasChinitsuFu ? JPFuArray[22] : 0);
                const crealfus = realfus + (hasChinitsuFu ? JPFuArray[22] : 0);
                const res = cand.yakuman ? getJPAnsUnion(setting, cand, cfus, cvalfus, crealfus) : getJPAnsUnion(setting, cand, cfus, cvalfus, crealfus, ad, au);
                const yakuAri = Boolean(res.yakuman) || res.valfan - (setting[12] ? 0 : res.dora) - res.ura - infoDel >= limit;
                const better =
                    !bestAns ||
                    (yakuAri && !bestYaku) ||
                    (yakuAri === bestYaku &&
                        (res.val > bestAns.val ||
                            (res.val === bestAns.val &&
                                (res.yakuman > bestAns.yakuman ||
                                    (res.yakuman === bestAns.yakuman &&
                                        (res.realyakuman > bestAns.realyakuman || (res.realyakuman === bestAns.realyakuman && res.valfan > bestAns.valfan)))))));
                if (better) ((bestAns = res), (bestYaku = yakuAri));
            }
            if (tsuiso) {
                const hdu = PairSelect(ot, doras, uras, HonorArray);
                if (JPGetActiveFan(40, 0, setting, true) !== 0) update([17, 40], ...hdu);
                if (JPGetActiveFan(39, 0, setting, true) !== 0) update([17, 39], ...hdu);
            }
            for (const [id, c, large] of wheels) {
                if (sp.large) update([id, 4], ...PairSelect(ot, doras, uras, SameColorNoOrphanArray[c]));
                if (!large) {
                    if (sp.maxp <= 6) update([id], ...PairSelect(ot, doras, uras, Shift17Array[c]));
                    if (sp.minp >= 2) update([id], ...PairSelect(ot, doras, uras, Shift39Array[c]));
                }
            }
            update([17], ...PairSelect(ot, doras, uras));
            if (tan19) update([17, 4], ...PairSelect(ot, doras, uras, NoOrphanArray));
            if (sc !== null) {
                const [l, r] = sc !== -1 ? [sc, sc + 1] : [0, 3];
                for (let i = l; i < r; ++i) {
                    update([17, 31], ...PairSelect(ot, doras, uras, SameColorArray[i]));
                    if (tan19) update([17, 4, 31], ...PairSelect(ot, doras, uras, SameColorNoOrphanArray[i]));
                }
            }
            const id25 = JPGetActiveFan(25, 0, setting, true) !== 0 ? 25 : 24;
            if (scwh !== null) {
                const [l, r] = scwh !== -1 ? [scwh, scwh + 1] : [0, 3];
                for (let i = l; i < r; ++i) {
                    update([17, 28], ...PairSelect(ot, doras, uras, SameColorWithHonorsArray[i]));
                    if (hunhun) update([17, id25, 28], ...PairSelect(ot, doras, uras, SameColorAllOrphansArray[i]));
                }
            }
            if (hun19) update([17, id25], ...PairSelect(ot, doras, uras, OrphanArray));
            if (c5check) {
                update([17, 67], ...PairSelect(c5ot, doras, uras));
                if (hun19) update([17, id25, 67], ...PairSelect(c5ot, doras, uras, OrphanArray));
            }
            return;
        }
        const { id, range, fid, frange } = doraf[depth];
        if (doras[id] + uras[id] === 0) {
            selected[depth] = -1;
            dorakernel(depth + 1);
        } else {
            const [l, r] = range;
            for (let i = l; i < r; ++i) {
                const fix = fid(i);
                const [fl, fr] = fix === -1 ? doraf[frange(i)].joker : [fix, fix + 1];
                for (let i = fl; i < fr; ++i) {
                    selected[depth] = i;
                    ((doras[i] += doras[id]), (uras[i] += uras[id]));
                    dorakernel(depth + 1);
                    ((doras[i] -= doras[id]), (uras[i] -= uras[id]));
                }
            }
        }
    }
    dorakernel();
    return bestAns ?? getJPAnsUnion(setting, gans, fus, valfus, realfus);
}
function getJPAnsUnion(setting, ans, fus, valfus, realfus, dora = 0, ura = 0) {
    return getJPAns(setting, ans.fan, ans.valfan, dora, ura, fus, valfus, realfus, ans.yakuman, ans.realyakuman);
}
const JP_CAP_TIER_NAMES = ["mangan", "haneman", "baiman", "sanbaiman", "counted_yakuman"];
let JPCap = null;
function getCountedYakumanHan(setting) {
    if (JPCap) {
        const [han, , outBase] = JPCap.tiers[4];
        return outBase > 0 && han > 0 ? han : 0;
    }
    return setting[3] ? 13 : 0;
}
function getJPAns(setting, fan, valfan, dora, ura, fus, valfus, realfus, yakuman = 0, realyakuman = 0) {
    let ans = { yakuman, realyakuman, valfan, fan, dora, ura, valfus, realfus, fus };
    const baseHan = JPCap ? JPCap.baseHan : 2;
    if (yakuman > 0) {
        const yakumanBase = JPCap ? JPCap.yakumanBase : 8000;
        const val = yakumanBase > 0 ? yakumanBase * yakuman : valfus * Math.pow(2, baseHan + 13 * yakuman);
        return { val, ...ans, dora: 0, ura: 0 };
    }
    const pt = valfus * Math.pow(2, baseHan + valfan);
    const tiers = JPCap
        ? JPCap.tiers
        : [[5, setting[7] ? 1920 : 2000, 2000], [6, 0, 3000], [8, 0, 4000], [11, 0, 6000], setting[3] ? [13, 0, 8000] : [0, 0, 0]];
    for (let i = 4; i >= 0; --i) {
        const [han, ptCond, outBase] = tiers[i];
        if ((han <= 0 && ptCond <= 0) || outBase <= 0) continue;
        const byHan = han > 0 && valfan >= han;
        const byPt = ptCond > 0 && pt >= ptCond;
        if (!byHan && !byPt) continue;
        const print = i === 0 && !byHan && pt < outBase ? "kiri_mangan" : JP_CAP_TIER_NAMES[i];
        return { val: outBase, ...ans, print };
    }
    return { val: pt, ...ans };
}
const JPPrintSeq = [1, 16, 71, 60, 61, 68, 3, 15, 65, 12, 64, 13, 62, 14, 63, 2, 10, 11, 29, 52, 17, 7, 8, 9, 6, 5, 69, 4, 24, 21, 48, 19, 20, 50, 70, 23, 18, 22, 26, 25, 67, 27, 28, 31, 32, 33, 30, 66, 53, 38, 51, 34, 39, 44, 45, 36, 42, 43, 46, 72, 54, 55, 56, 57, 58, 59, 35, 40, 49, 37, 41, 47, 96, 98, 100, 99, 97];
const JPScoreArray0 = [0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 3, 3, 3, 5, 6, -1, -1, -1, -2, -1, -2, -1, -1, -2, -2, -1, -1, -1, -1, -1, -2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0];
const JPScoreArray1 = [0, 1, 0, 1, 1, 1, 1, 1, 1, 1, 0, 0, 1, 1, 1, 1, 2, 0, 2, 1, 2, 1, 2, 2, 1, 2, 2, 2, 2, 0, 5, 5, -1, -1, -1, -2, 0, 0, -1, -1, 0, -2, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0];
const JPFuArray = [2, 4, 4, 8, 8, 16, 16, 32, 20, 30, 25, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 20, 0];
rebuildJPMaxYakuman();
const GeneralArray = [0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0];
function SichuanZeroAns() {
    return { val: 0, fan: Array(18).fill(0) };
}
function SichuanKernel(melds, sp, aids, infoans, ck, ek, setting) {
    const n = countLack(melds);
    const ans = SichuanZeroAns();
    const update = (b, n = 1) => (SCScoreArray[b] > 0 ? ((ans.val += SCScoreArray[b] * n), (ans.fan[b] += n)) : undefined);
    if (n === 2) update(1);
    const marr = flattenMelds(melds);
    let g = false;
    if (SCScoreArray[2] > 0 && isMask(marr, GeneralArray)) {
        if (!sp && setting[1]) (update(2), (g = true));
        if (sp && setting[2]) (update(2), (g = true));
    }
    if (SCScoreArray[3] > 0 && isContains19(melds) && (!sp || setting[5])) update(3);
    if (sp) update(4);
    if (!sp && isAllTri(melds)) update(5);
    if (aids[0].length <= 2) update(6, g && !setting[3] ? 0 : 1);
    update(7, countHog(melds) + ck + ek);
    infoans.forEach((x) => {
        if (x >= 8 && x <= 11) update(x);
    });
    if (infoans.includes(12)) update(12);
    if (infoans.includes(13)) update(13);
    if (aids[1].length === ck && SCScoreArray[14] > 0 && !(sp && !setting[14])) update(14);
    if (isMask(marr, NoOrphanArray) && SCScoreArray[15] > 0 && !(g && !setting[10])) update(15);
    return ans;
}
const SCScoreArray = [0, 2, 2, 0, 2, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 1];


