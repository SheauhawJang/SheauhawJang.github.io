// Mahjong Winning Hand Generators (Pure Functions)
// Independent of DOM, providing procedural generation of winning hand profiles
// across multiple rule variants (Standard, 7 Pairs, 13 Orphans, Knitted Dragon, etc.)

(function (global) {
    function rand(l, r) {
        if (typeof random === "function") return random(l, r);
        if (r === undefined) { r = l; l = 0; }
        return l + Math.floor(Math.random() * (r - l));
    }

    const C4 = [1, 4, 6, 4, 1];
    const W1 = [4, 1.5, 2 / 3, 0.25]; // C(4, c+1) / C(4, c)
    const W3 = [4, 0.25];             // C(4, c+3) / C(4, c)

    function getMeld(seqs = default_seqs, tris = default_tris, cnt = guseall) {
        const ws = seqs.map((s) => (cnt[s] > 3 || cnt[s + 1] > 3 || cnt[s + 2] > 3 ? 0 : W1[cnt[s]] * W1[cnt[s + 1]] * W1[cnt[s + 2]]));
        const wt = tris.map((t) => (cnt[t] > 1 ? 0 : W3[cnt[t]]));
        const tot = ws.reduce((a, b) => a + b, 0) + wt.reduce((a, b) => a + b, 0);
        if (!tot) return null;
        let r = Math.random() * tot;
        for (let i = 0; i < seqs.length; ++i) if ((r -= ws[i]) < 0) return [seqs[i], seqs[i] + 1, seqs[i] + 2];
        for (let i = 0; i < tris.length; ++i) if ((r -= wt[i]) < 0) return [tris[i], tris[i], tris[i]];
        return null;
    }

    function generateWinningTiles(n = 14, seqs = default_seqs, tris = default_tris) {
        const tiles = Array(sizeUT).fill(0);
        for (const g of generateWinningGroups(n, guseall, { seqs, tris, pairs: tris, allowOverflow: true })) {
            for (const t of g) ++tiles[t];
        }
        return tiles;
    }

    function generateWinningHand(n = 14, seqs = default_seqs, tris = default_tris) {
        const tiles = generateWinningTiles(n, seqs, tris);
        let jokercount = 0;
        for (let i = 0; i < sizeUT; ++i) if (tiles[i] > 4) ((jokercount += tiles[i] - 4), (tiles[i] = 4));
        let hand = tiles.flatMap((count, i) => Array(count).fill(i));
        if (jokercount > 0) {
            const jc = typeof JokerC !== "undefined" ? JokerC : 42;
            hand.unshift(...Array(jokercount).fill(jc));
        }
        return hand;
    }

    function generateWinningPairs(disjoint = 0, guse = guseall) {
        if (disjoint === true) disjoint = 1;
        let arr = [];
        for (let i = 0; i < sizeUT; ++i) if (guse[i] !== Infinity) arr.push(i);
        let hand = [];
        if (disjoint) {
            let plot = arr.flatMap((x) => Array(disjoint).fill(x));
            shuffle(plot);
            for (let i = 0; i < 7; ++i) hand.push(plot[i], plot[i]);
        } else {
            for (let i = 0; i < 7; ++i) hand.push(...Array(2).fill(arr[rand(arr.length)]));
        }
        return hand;
    }

    function generateWinningOrphan() {
        let hand = Orphan13Array.slice();
        hand.push(hand[rand(13)]);
        return hand;
    }

    function generateWinningBukao() {
        let hand = [...KnitDragonSave[rand(6)], ...ArraySeq(27, sizeUT)];
        shuffle(hand);
        return [...hand.slice(0, 13).sort((a, b) => a - b), hand[13]];
    }

    function generateWinningKDragon(n = 14) {
        let tiles = generateWinningTiles(n - 9);
        KnitDragonSave[rand(6)].forEach((x) => ++tiles[x]);
        let hand = [];
        tiles.forEach((x, i) => hand.push(...Array(x).fill(i)));
        return hand;
    }

    function generateWinningNiconico() {
        let hand = [];
        for (let i = 0; i < 7; ++i) hand.push(...Array(2).fill(rand(sizeUT)));
        hand.push(...Array(3).fill(rand(sizeUT)));
        return hand;
    }

    function generateWinningOrphanMeld() {
        let hand = Orphan13Array.slice();
        hand.push(hand[rand(13)], ...getMeld());
        return hand;
    }

    function generateWinningBuda() {
        let buda = [];
        for (let a = 0; a < 3; ++a) for (let b = a + 3; b < 6; ++b) for (let c = b + 3; c < 9; ++c) buda.push([a, b, c]);
        let hand = ArraySeq(27, sizeUT);
        for (let i = 0; i < 3; ++i) hand.push(...buda[rand(buda.length)].map((x) => x + ColorFirstArray[i]));
        hand.push(hand[rand(hand.length)]);
        return hand;
    }

    function generateWinningSC(i) {
        if (i === undefined) i = rand(3);
        if (Math.random() < 0.1) return generateWinningPairs(2, guseque[i]);
        const seqs = default_seqs.filter((_, idx) => idx < i * 7 || idx >= (i + 1) * 7);
        const tris = ArraySeq(0, 27).filter((_, idx) => idx < i * 9 || idx >= (i + 1) * 9);
        return generateWinningHand(14, seqs, tris);
    }

    // --- Exact Suit-Block Minimized DFA + Counting DP Sampler ---
    // (c1, c2) with c1 + c2 <= 4 has 15 states; combined with pair-used bit p in {0,1} -> 30-bit NFA mask.
    const PAIR_IDX = Array.from({ length: 5 }, () => Array(5).fill(-1));
    const IDX_C1 = [], IDX_C2 = [];
    for (let c1 = 0, idx = 0; c1 <= 4; ++c1) {
        for (let c2 = 0; c2 <= 4 - c1; ++c2) {
            PAIR_IDX[c1][c2] = idx++;
            IDX_C1.push(c1);
            IDX_C2.push(c2);
        }
    }
    const suitDFACache = new Map();

    function stepSuitMask(mask, u, canSeq, canTri, canPair) {
        let next = 0;
        for (let p = 0; p <= 1; ++p) {
            const base = p * 15;
            for (let idx = 0; idx < 15; ++idx) {
                if (!((mask >>> (base + idx)) & 1)) continue;
                const c1 = IDX_C1[idx], c2 = IDX_C2[idx], rem0 = u - c1 - c2;
                if (rem0 < 0) continue;
                const maxPair = canPair && p === 0 && rem0 >= 2 ? 1 : 0;
                for (let pair = 0; pair <= maxPair; ++pair) {
                    const rem1 = rem0 - 2 * pair, np = p + pair;
                    const maxTri = canTri && rem1 >= 3 ? 1 : 0;
                    for (let tri = 0; tri <= maxTri; ++tri) {
                        const s = rem1 - 3 * tri;
                        if ((s > 0 && !canSeq) || s + c1 > 4) continue;
                        next |= 1 << (np * 15 + PAIR_IDX[s][c1]);
                    }
                }
            }
        }
        return next;
    }

    // Builds and bottom-up minimizes the 9-rank DFA for one suit rule signature (independent of guse and n).
    function getSuitDFA(canSeq, canTri, canPair, base) {
        let key = 0;
        for (let k = 0; k < 7; ++k) if (canSeq[base + k]) key |= 1 << k;
        for (let k = 0; k < 9; ++k) if (canTri[base + k]) key |= 1 << (7 + k);
        for (let k = 0; k < 9; ++k) if (canPair[base + k]) key |= 1 << (16 + k);
        let cached = suitDFACache.get(key);
        if (cached) return cached;

        const layers = [[1]], trans = [];
        for (let k = 0; k < 9; ++k) {
            const cur = layers[k], map = new Map(), nextList = [], tr = new Int32Array(cur.length * 5).fill(-1);
            for (let s = 0; s < cur.length; ++s) {
                for (let u = 0; u <= 4; ++u) {
                    const nm = stepSuitMask(cur[s], u, canSeq[base + k], canTri[base + k], canPair[base + k]);
                    if (!nm) continue;
                    let ni = map.get(nm);
                    if (ni === undefined) { ni = nextList.length; map.set(nm, ni); nextList.push(nm); }
                    tr[s * 5 + u] = ni;
                }
            }
            layers.push(nextList);
            trans.push(tr);
        }
        // Layer 9 accepting classes: bit 0 = valid without pair (N%3==0), bit 15 = valid with pair (N%3==2).
        const idMap9 = new Map();
        let numStates = 0;
        let curId = layers[9].map((m) => {
            const cls = (m & 1 ? 1 : 0) | (m & (1 << 15) ? 2 : 0);
            if (!cls) return -1;
            if (!idMap9.has(cls)) idMap9.set(cls, numStates++);
            return idMap9.get(cls);
        });
        const sizes = Array(10).fill(0);
        sizes[9] = numStates;
        const minTrans = Array(9);
        for (let k = 8; k >= 0; --k) {
            const tr = trans[k], sigMap = new Map(), newId = new Int32Array(layers[k].length).fill(-1), list = [];
            let nextNum = 0;
            for (let s = 0; s < layers[k].length; ++s) {
                const o = s * 5;
                const t0 = tr[o] >= 0 ? curId[tr[o]] : -1, t1 = tr[o + 1] >= 0 ? curId[tr[o + 1]] : -1;
                const t2 = tr[o + 2] >= 0 ? curId[tr[o + 2]] : -1, t3 = tr[o + 3] >= 0 ? curId[tr[o + 3]] : -1;
                const t4 = tr[o + 4] >= 0 ? curId[tr[o + 4]] : -1;
                if ((t0 & t1 & t2 & t3 & t4) === -1) continue;
                const sig = `${t0},${t1},${t2},${t3},${t4}`;
                let id = sigMap.get(sig);
                if (id === undefined) { id = nextNum++; sigMap.set(sig, id); list.push(t0, t1, t2, t3, t4); }
                newId[s] = id;
            }
            minTrans[k] = new Int32Array(list);
            sizes[k] = nextNum;
            curId = newId;
        }
        cached = { sizes, minTrans, key };
        suitDFACache.set(key, cached);
        return cached;
    }

    // Backward counting DP over the minimized suit DFA: bdp[k][s * stride + rem] = exact sum of W(u_k..u_8).
    function buildSuitDP(dfa, guse, base, maxTiles) {
        const maxU = new Int8Array(9), sufMax = new Int8Array(10);
        for (let k = 8; k >= 0; --k) {
            const g = guse[base + k];
            maxU[k] = g >= 4 ? 0 : 4 - g;
            sufMax[k] = Math.min(maxTiles, sufMax[k + 1] + maxU[k]);
        }
        const totalMax = sufMax[0];
        if (totalMax === 0) return { bdp: [new Float64Array([1])], stride: 1, maxU, totalMax: 0 };
        const stride = totalMax + 1, bdp = Array(10);
        const last = new Float64Array(dfa.sizes[9] * stride);
        for (let s = 0; s < dfa.sizes[9]; ++s) last[s * stride] = 1;
        bdp[9] = last;
        for (let k = 8; k >= 0; --k) {
            const sz = dfa.sizes[k], tr = dfa.minTrans[k], nxt = bdp[k + 1], cur = new Float64Array(sz * stride);
            const g = guse[base + k], mu = maxU[k], baseW = g <= 4 ? C4[g] : 1;
            const wArr = [1, 0, 0, 0, 0];
            for (let u = 1; u <= mu; ++u) wArr[u] = C4[g + u] / baseW;
            const lim = sufMax[k], nxtLim = sufMax[k + 1];
            for (let s = 0; s < sz; ++s) {
                const trBase = s * 5, curBase = s * stride;
                for (let u = 0; u <= mu; ++u) {
                    const ns = tr[trBase + u];
                    if (ns < 0) continue;
                    const w = wArr[u], nxtBase = ns * stride, hi = Math.min(lim, nxtLim + u);
                    for (let rem = u; rem <= hi; ++rem) {
                        const nv = nxt[nxtBase + rem - u];
                        if (nv !== 0) cur[curBase + rem] += w * nv;
                    }
                }
            }
            bdp[k] = cur;
        }
        return { bdp, stride, maxU, totalMax };
    }

    // Reservoir-samples one valid meld/pair decomposition uniformly for a sampled 9-tile suit multiset.
    function decomposeSuitUniform(suitTiles, base, cp, canSeq, canTri, canPair) {
        let count = 0, chosenMelds = null, chosenHead = null, curHead = null;
        const curMelds = [];
        function dfs(k, c1, c2, pL) {
            if (k === 9) {
                if (c1 === 0 && c2 === 0 && pL === 0 && Math.random() * ++count < 1) {
                    chosenMelds = curMelds.slice();
                    chosenHead = curHead;
                }
                return;
            }
            const rem0 = suitTiles[k] - c1 - c2;
            if (rem0 < 0) return;
            const maxPair = canPair[base + k] && pL && rem0 >= 2 ? 1 : 0;
            for (let pair = 0; pair <= maxPair; ++pair) {
                const rem1 = rem0 - 2 * pair;
                if (pair) curHead = [base + k, base + k];
                const maxTri = canTri[base + k] && rem1 >= 3 ? 1 : 0;
                for (let tri = 0; tri <= maxTri; ++tri) {
                    const sq = rem1 - 3 * tri;
                    if (sq > 0 && !canSeq[base + k]) continue;
                    const prevLen = curMelds.length;
                    for (let x = 0; x < sq; ++x) curMelds.push([base + k, base + k + 1, base + k + 2]);
                    if (tri) curMelds.push([base + k, base + k, base + k]);
                    dfs(k + 1, sq, c1, pL - pair);
                    curMelds.length = prevLen;
                }
                if (pair) curHead = null;
            }
        }
        dfs(0, 0, 0, cp);
        return { melds: chosenMelds, head: chosenHead };
    }

    function generateWinningGroups(n = 14, guse = guseall, opts = {}) {
        const M = Math.floor(n / 3), P = n % 3 !== 0 ? 1 : 0;
        const maxTiles = 3 * M + 2 * P, strideP = P + 1;
        const seqs = opts.seqs ?? default_seqs;
        const tris = opts.tris ?? default_tris;
        const pairs = opts.pairs ?? default_tris;
        const overflowFallback = () => {
            const melds = ArrayMap(M, () => getMeld(seqs, tris, guseall));
            melds.sort((a, b) => a[0] - b[0]);
            if (!P) return melds;
            const pair = pairs[rand(pairs.length)];
            return [...melds, [pair, pair]];
        };
        let totalCap = 0;
        for (let i = 0; i < sizeUT; ++i) if (guse[i] < 4) totalCap += 4 - guse[i];
        if (totalCap < maxTiles) return opts.allowOverflow ? overflowFallback() : null;

        const canSeq = new Uint8Array(sizeUT), canTri = new Uint8Array(sizeUT), canPair = new Uint8Array(sizeUT);
        for (const s of seqs) if (s >= 0 && s < 27 && s % 9 <= 6) canSeq[s] = 1;
        for (const t of tris) if (t >= 0 && t < sizeUT) canTri[t] = 1;
        for (const p of pairs) if (p >= 0 && p < sizeUT) canPair[p] = 1;

        // 1. Suit DPs (reuse DP across suits sharing the same rule signature and guse profile)
        const dfas = Array(3), suitDPs = Array(3), blockW = Array(4);
        for (let c = 0; c < 3; ++c) {
            const base = c * 9;
            dfas[c] = getSuitDFA(canSeq, canTri, canPair, base);
            let reused = -1;
            for (let prev = 0; prev < c; ++prev) {
                if (dfas[prev].key !== dfas[c].key) continue;
                let same = true;
                for (let k = 0; k < 9; ++k) {
                    if (Math.min(4, guse[prev * 9 + k]) !== Math.min(4, guse[base + k])) { same = false; break; }
                }
                if (same) { reused = prev; break; }
            }
            if (reused >= 0) {
                suitDPs[c] = suitDPs[reused];
                blockW[c] = blockW[reused];
            } else {
                suitDPs[c] = buildSuitDP(dfas[c], guse, base, maxTiles);
                const bw = new Float64Array((M + 1) * strideP), root = suitDPs[c].bdp[0], tmax = suitDPs[c].totalMax;
                for (let m = 0; m <= M && 3 * m <= tmax; ++m) {
                    bw[m * strideP] = root[3 * m];
                    if (P && 3 * m + 2 <= tmax) bw[m * strideP + 1] = root[3 * m + 2];
                }
                blockW[c] = bw;
            }
        }
        // 2. Honors DP (tiles 27..33: triplets and pair only)
        const hdp = Array(8);
        hdp[7] = new Float64Array((M + 1) * strideP);
        hdp[7][0] = 1;
        for (let k = 6; k >= 0; --k) {
            const i = 27 + k, cur = new Float64Array((M + 1) * strideP), nxt = hdp[k + 1];
            const g = guse[i], maxU = g >= 4 ? 0 : 4 - g, baseW = g <= 4 ? C4[g] : 1;
            const w2 = canPair[i] && maxU >= 2 ? C4[g + 2] / baseW : 0;
            const w3 = canTri[i] && maxU >= 3 ? C4[g + 3] / baseW : 0;
            for (let m = 0; m <= M; ++m) {
                for (let p = 0; p <= P; ++p) {
                    let sum = nxt[m * strideP + p];
                    if (w2 && p > 0) sum += w2 * nxt[m * strideP + p - 1];
                    if (w3 && m > 0) sum += w3 * nxt[(m - 1) * strideP + p];
                    cur[m * strideP + p] = sum;
                }
            }
            hdp[k] = cur;
        }
        blockW[3] = hdp[0];
        // 3. Convolve the 4 independent blocks (m, p, s, z)
        const conv = Array(5);
        conv[4] = new Float64Array((M + 1) * strideP);
        conv[4][0] = 1;
        for (let b = 3; b >= 0; --b) {
            const cur = new Float64Array((M + 1) * strideP), nxt = conv[b + 1], bw = blockW[b];
            for (let m = 0; m <= M; ++m) {
                for (let p = 0; p <= P; ++p) {
                    let sum = 0;
                    for (let mb = 0; mb <= m; ++mb) {
                        for (let pb = 0; pb <= p; ++pb) {
                            const w = bw[mb * strideP + pb];
                            if (w !== 0) sum += w * nxt[(m - mb) * strideP + (p - pb)];
                        }
                    }
                    cur[m * strideP + p] = sum;
                }
            }
            conv[b] = cur;
        }
        if (conv[0][M * strideP + P] === 0) return opts.allowOverflow ? overflowFallback() : null;

        // 4. Exact forward sampling (0 resampling, 0 rejection)
        const melds = [];
        let head = null, mLeft = M, pLeft = P;
        for (let b = 0; b < 4; ++b) {
            const bw = blockW[b], nxt = conv[b + 1];
            let r = Math.random() * conv[b][mLeft * strideP + pLeft], cm = 0, cp = 0;
            outer:
            for (let mb = 0; mb <= mLeft; ++mb) {
                for (let pb = 0; pb <= pLeft; ++pb) {
                    const w = bw[mb * strideP + pb] * nxt[(mLeft - mb) * strideP + (pLeft - pb)];
                    if (w === 0) continue;
                    cm = mb;
                    cp = pb;
                    if ((r -= w) < 0) break outer;
                }
            }
            mLeft -= cm;
            pLeft -= cp;
            if (b < 3 && (cm > 0 || cp > 0)) {
                const base = b * 9, dfa = dfas[b], { bdp, stride, maxU } = suitDPs[b];
                const suitTiles = new Uint8Array(9);
                let s = 0, rem = 3 * cm + 2 * cp;
                for (let k = 0; k < 9; ++k) {
                    const g = guse[base + k], mu = Math.min(maxU[k], rem), baseW = g <= 4 ? C4[g] : 1;
                    const tr = dfa.minTrans[k], nxtB = bdp[k + 1];
                    let rs = Math.random() * bdp[k][s * stride + rem], cu = 0, cns = -1;
                    for (let u = 0; u <= mu; ++u) {
                        const ns = tr[s * 5 + u];
                        if (ns < 0) continue;
                        const nv = nxtB[ns * stride + rem - u];
                        if (nv === 0) continue;
                        cu = u;
                        cns = ns;
                        if ((rs -= (u ? C4[g + u] / baseW : 1) * nv) < 0) break;
                    }
                    suitTiles[k] = cu;
                    s = cns;
                    rem -= cu;
                }
                const dec = decomposeSuitUniform(suitTiles, base, cp, canSeq, canTri, canPair);
                for (const md of dec.melds) melds.push(md);
                if (dec.head) head = dec.head;
            } else if (b === 3) {
                let hm = cm, hp = cp;
                for (let k = 0; k < 7 && (hm > 0 || hp > 0); ++k) {
                    const i = 27 + k, g = guse[i], maxU = g >= 4 ? 0 : 4 - g, baseW = g <= 4 ? C4[g] : 1;
                    const nxtH = hdp[k + 1], w0 = nxtH[hm * strideP + hp];
                    const w2 = canPair[i] && maxU >= 2 && hp > 0 ? (C4[g + 2] / baseW) * nxtH[hm * strideP + hp - 1] : 0;
                    const w3 = canTri[i] && maxU >= 3 && hm > 0 ? (C4[g + 3] / baseW) * nxtH[(hm - 1) * strideP + hp] : 0;
                    const rh = Math.random() * (w0 + w2 + w3);
                    if (rh < w0) continue;
                    if (rh < w0 + w2) { head = [i, i]; --hp; }
                    else { melds.push([i, i, i]); --hm; }
                }
            }
        }
        return head ? [...melds, head] : melds;
    }

    const root = typeof globalThis !== "undefined" ? globalThis : (typeof window !== "undefined" ? window : (typeof self !== "undefined" ? self : this));
    root.getMeld = getMeld;
    root.generateWinningTiles = generateWinningTiles;
    root.generateWinningHand = generateWinningHand;
    root.generateWinningGroups = generateWinningGroups;
    root.generateWinningPairs = generateWinningPairs;
    root.generateWinningOrphan = generateWinningOrphan;
    root.generateWinningBukao = generateWinningBukao;
    root.generateWinningKDragon = generateWinningKDragon;
    root.generateWinningNiconico = generateWinningNiconico;
    root.generateWinningOrphanMeld = generateWinningOrphanMeld;
    root.generateWinningBuda = generateWinningBuda;
    root.generateWinningSC = generateWinningSC;
    if (typeof window !== "undefined" && root !== window) {
        window.getMeld = getMeld;
        window.generateWinningTiles = generateWinningTiles;
        window.generateWinningHand = generateWinningHand;
        window.generateWinningGroups = generateWinningGroups;
        window.generateWinningPairs = generateWinningPairs;
        window.generateWinningOrphan = generateWinningOrphan;
        window.generateWinningBukao = generateWinningBukao;
        window.generateWinningKDragon = generateWinningKDragon;
        window.generateWinningNiconico = generateWinningNiconico;
        window.generateWinningOrphanMeld = generateWinningOrphanMeld;
        window.generateWinningBuda = generateWinningBuda;
        window.generateWinningSC = generateWinningSC;
    }
})(typeof globalThis !== "undefined" ? globalThis : (typeof window !== "undefined" ? window : (typeof self !== "undefined" ? self : this)));
