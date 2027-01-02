function prepareRevDvd(nm, np, tiles) {
    const revLd = Array(sizeUT * 7);
    let sizeDvd = 0;
    for (let i = sizeUT - 1; i >= 0; --i) {
        const ldi = i * 7;
        revLd[ldi] = sizeDvd;
        revLd[ldi + 1] = tiles[JokerC] + 1;
        revLd[ldi + 2] = revLd[ldi + 1] * (tiles[JokerB[i]] + 1);
        revLd[ldi + 3] = revLd[ldi + 2] * (tiles[JokerA[i]] + 1);
        let mui = 0, muj = 0;
        if (SeqCheck(i - 1)) ((mui = tiles[i]), (muj = tiles[i - 1]));
        if (SeqCheck(i)) mui = tiles[i];
        revLd[ldi + 4] = revLd[ldi + 3] * (muj + 1);
        revLd[ldi + 5] = revLd[ldi + 4] * (mui + 1);
        revLd[ldi + 6] = revLd[ldi + 5] * (np + 1);
        sizeDvd += revLd[ldi + 6] * (nm + 1);
    }
    return { dvd: Array(sizeDvd).fill(null), ldDvd: revLd };
}
function realdvd(tiles, full_tcnt, guse) {
    const nm = Math.floor(full_tcnt / 3);
    const np = full_tcnt % 3 ? 1 : 0;
    const { dvd, ldDvd } = prepareRevDvd(nm, np, tiles);
    const cnt = kernelRealDvd(tiles, nm, np, dvd, ldDvd, guse);
    return { cnt, dvd, ldDvd };
}
function kernelRealDvd(tiles, nm, np, dvd, ldDvd, guse, em = 0, ep = 0, i = sizeUT - 1, ui = 0, uj = 0, aj = 0, bj = 0, cj = 0) {
    if (i < 0) return em === nm && ep === np ? 1 : 0;
    const dpi = indexDvd(ldDvd, em, ep, i, ui, uj, aj, bj, cj);
    if (dvd[dpi] !== null) return dvd[dpi].cnt;
    let nxti;
    for (nxti = i - 1; nxti >= 0; --nxti) if (guse[nxti] !== Infinity) break;
    if (guse[i] === Infinity) {
        const ans = kernelRealDvd(tiles, nm, np, dvd, ldDvd, guse, em, ep, nxti, 0, 0, 0, 0, 0);
        if (ans) dvd[dpi] = { cnt: ans, nxt: [{ p: 0, s: 0, k: 0, nxti, dpi: nxti >= 0 ? indexDvd(ldDvd, em, ep, nxti, 0, 0, 0, 0, 0) : -1 }] };
        return ans;
    }
    dvd[dpi] = { cnt: 0, nxt: [] };
    let [ra, rb, rc] = [tiles[JokerA[i]] - aj, tiles[JokerB[i]] - bj, tiles[JokerC] - cj];
    let ei = tiles[i];
    const nextA = nxti >= 0 ? JokerA[nxti] : -1, nextB = nxti >= 0 ? JokerB[nxti] : -1;
    if (JokerA[i] !== nextA) ((ei += ra), (ra = aj = 0));
    if (JokerB[i] !== nextB) ((ei += rb), (rb = bj = 0));
    const rsum = ra + rb + rc;
    const mp = np - ep;
    const ms = i >= 2 && SeqCheck(i - 2) && guse[i - 1] !== Infinity && guse[i - 2] !== Infinity;
    for (let p = mp; p >= 0; --p)
        for (let s = 0; !s || ms; ++s) {
            let [ti, tj, tk] = [s + ui + p * 2, s + uj, s];
            let es = 0;
            if (s) {
                ((es += Math.max(tj - tiles[i - 1], 0)), (tj = Math.min(tj, tiles[i - 1])));
                ((es += Math.max(tk - tiles[i - 2], 0)), (tk = Math.min(tk, tiles[i - 2])));
            }
            const jk = rsum - es - Math.max(ti - ei, 0); // jokers can used in Kezi
            if (jk < 0) break; // joker used exceed by seq and pair
            const rk = Math.max(ei - ti, 0); // cnt of remain real tiles
            const mmk = Math.ceil(rk / 3); // all remain real tiles show be used in Kezi
            const rmk = Math.floor((rk + jk) / 3);
            for (let k = rmk; k >= mmk; --k) {
                let e = Math.max(ti + k * 3 - ei, 0) + es;
                const uaj = Math.min(ra, e);
                const ubj = Math.min(rb, e - uaj);
                const ucj = Math.min(rc, e - uaj - ubj);
                const nextDpi = nxti >= 0 ? indexDvd(ldDvd, em + s + k, ep + p, nxti, tj, tk, aj + uaj, bj + ubj, cj + ucj) : -1;
                const ans = kernelRealDvd(tiles, nm, np, dvd, ldDvd, guse, em + s + k, ep + p, nxti, tj, tk, aj + uaj, bj + ubj, cj + ucj);
                if (ans) {
                    dvd[dpi].cnt += ans;
                    dvd[dpi].nxt.push({ p, s, k, nxti, dpi: nextDpi });
                }
            }
        }
    return dvd[dpi].cnt;
}
const PROGRESS_MIN_MS = 50;
function makeProgressTicker(emit) {
    let lastMs = 0, ticks = 0;
    return () => {
        if (!emit || (++ticks & 63)) return;
        const now = Date.now();
        if (now - lastMs < PROGRESS_MIN_MS) return;
        lastMs = now;
        emit();
    };
}
let DVD_PRUNE_THRESHOLD = 2048;
const [DVD_F19, DVD_FTERM, DVD_F5, DVD_FDD, DVD_FALL] = [1, 2, 4, 8, 15];

function dvdEdgeFlags(i, p, s, k, si = i) {
    if (!(p + s + k)) return DVD_FALL;
    if (i >= 27) return DVD_F19;
    const pk = p + k > 0, num = NumberArray[i], numS = NumberArray[si];
    const ok19 = (!pk || OrphanArray[i]) && (!s || numS === 0 || numS === 6);
    const ok5 = (!pk || num === 4) && (!s || (numS >= 2 && numS <= 4));
    const okDD = !k && (!p || num === 4) && (!s || numS === 0 || numS === 6);
    return (ok19 ? 3 : 0) | (ok5 ? 4 : 0) | (okDD ? 8 : 0);
}

function buildDvdSummary(dvd) {
    const len = dvd.length;
    const vis = new Uint8Array(len);
    const mayLo = new Int32Array(len), mayHi = new Int32Array(len);
    const mustLo = new Int32Array(len), mustHi = new Int32Array(len);
    const pairLo = new Int32Array(len), pairHi = new Int32Array(len);
    const maxSeq = new Uint8Array(len), maxTri = new Uint8Array(len);
    const maxSuitTri = new Uint8Array(len), maxWindTri = new Uint8Array(len), maxDragTri = new Uint8Array(len);
    const flags = new Uint8Array(len), mustCat = new Uint8Array(len);

    function rec(i, dpi) {
        vis[dpi] = 1;
        const node = dvd[dpi];
        if (!node || !node.nxt.length) return;
        let uMayLo = 0, uMayHi = 0, iMustLo = 0x7fffffff, iMustHi = 0x7fffffff, uPairLo = 0, uPairHi = 0;
        let mSeq = 0, mTri = 0, mSTri = 0, mWTri = 0, mDTri = 0, flg = 0, iMustCat = 0x0f;
        const nxt = node.nxt;
        for (let j = 0; j < nxt.length; ++j) {
            const n = nxt[j], cdpi = n.dpi, leaf = n.nxti < 0;
            if (!leaf && !vis[cdpi]) rec(n.nxti, cdpi);
            const pk = n.p + n.k > 0;
            const eLo = (n.s ? SEQ_LO[i - 2] : 0) | (pk ? TILE_LO[i] : 0);
            const eHi = pk ? TILE_HI[i] : 0;
            const eCat = catFromLoHi(eLo, eHi);
            const eFlg = dvdEdgeFlags(i, n.p, n.s, n.k, n.s ? i - 2 : i);
            uMayLo |= leaf ? eLo : eLo | mayLo[cdpi];
            uMayHi |= leaf ? eHi : eHi | mayHi[cdpi];
            iMustLo &= leaf ? eLo : eLo | mustLo[cdpi];
            iMustHi &= leaf ? eHi : eHi | mustHi[cdpi];
            iMustCat &= leaf ? eCat : eCat | mustCat[cdpi];
            uPairLo |= (n.p ? TILE_LO[i] : 0) | (leaf ? 0 : pairLo[cdpi]);
            uPairHi |= (n.p ? TILE_HI[i] : 0) | (leaf ? 0 : pairHi[cdpi]);
            const sq = n.s + (leaf ? 0 : maxSeq[cdpi]), tr = n.k + (leaf ? 0 : maxTri[cdpi]);
            const st = (i < 27 ? n.k : 0) + (leaf ? 0 : maxSuitTri[cdpi]);
            const wt = (i >= 27 && i <= 30 ? n.k : 0) + (leaf ? 0 : maxWindTri[cdpi]);
            const dt = (i >= 31 ? n.k : 0) + (leaf ? 0 : maxDragTri[cdpi]);
            if (sq > mSeq) mSeq = sq;
            if (tr > mTri) mTri = tr;
            if (st > mSTri) mSTri = st;
            if (wt > mWTri) mWTri = wt;
            if (dt > mDTri) mDTri = dt;
            flg |= leaf ? eFlg : eFlg & flags[cdpi];
        }
        ((mayLo[dpi] = uMayLo), (mayHi[dpi] = uMayHi), (mustLo[dpi] = iMustLo), (mustHi[dpi] = iMustHi));
        ((pairLo[dpi] = uPairLo), (pairHi[dpi] = uPairHi));
        ((maxSeq[dpi] = mSeq), (maxTri[dpi] = mTri), (maxSuitTri[dpi] = mSTri), (maxWindTri[dpi] = mWTri), (maxDragTri[dpi] = mDTri));
        ((flags[dpi] = flg), (mustCat[dpi] = iMustCat));
    }
    if (dvd[0]) rec(sizeUT - 1, 0);
    return { dvd, mayLo, mayHi, mustLo, mustHi, pairLo, pairHi, maxSeq, maxTri, maxSuitTri, maxWindTri, maxDragTri, flags, mustCat };
}

function sameSubCandidates(a, b) {
    if (a.length !== b.length) return false;
    for (let i = 0; i < a.length; ++i) if (a[i].length !== b[i].length || a[i][0] !== b[i][0]) return false;
    return true;
}

function multisetCount(choices, slots) {
    if (slots <= 0) return 1;
    if (choices <= 0) return 0;
    let res = 1;
    for (let q = 1; q <= slots; ++q) res = (res * (choices + q - 1)) / q;
    return res;
}

function buildSubSlotSuffixes(submeld) {
    return submeld.map((alts) => {
        const K = alts.length;
        const mayLo = new Int32Array(K), mayHi = new Int32Array(K), mustLo = new Int32Array(K), mustHi = new Int32Array(K);
        const mustCat = new Uint8Array(K), triMayHi = new Uint8Array(K), flags = new Uint8Array(K);
        const maxSeq = new Uint8Array(K), maxTri = new Uint8Array(K);
        const hasST = new Uint8Array(K), hasWT = new Uint8Array(K), hasDT = new Uint8Array(K), maxNq = new Uint8Array(K);
        for (let q = K - 1; q >= 0; --q) {
            const m = alts[q], t = m[0], seqM = m.length === 3;
            const cLo = seqM ? SEQ_LO[t] : TILE_LO[t], cHi = seqM ? 0 : TILE_HI[t];
            const cCat = catFromLoHi(cLo, cHi), cFlg = seqM ? dvdEdgeFlags(t, 0, 1, 0) : dvdEdgeFlags(t, 0, 0, 1);
            const isSeq = seqM ? 1 : 0, isTri = 1 - isSeq;
            const isST = isTri && t < 27 ? 1 : 0, isWT = isTri && t >= 27 && t <= 30 ? 1 : 0, isDT = isTri && t >= 31 ? 1 : 0;
            const cTriHi = isTri ? cHi : 0, cNq = m.length === 4 ? 0 : 3;
            if (q === K - 1) {
                ((mayLo[q] = mustLo[q] = cLo), (mayHi[q] = mustHi[q] = cHi), (mustCat[q] = cCat), (triMayHi[q] = cTriHi), (flags[q] = cFlg));
                ((maxSeq[q] = isSeq), (maxTri[q] = isTri), (hasST[q] = isST), (hasWT[q] = isWT), (hasDT[q] = isDT), (maxNq[q] = cNq));
            } else {
                ((mayLo[q] = cLo | mayLo[q + 1]), (mayHi[q] = cHi | mayHi[q + 1]));
                ((mustLo[q] = cLo & mustLo[q + 1]), (mustHi[q] = cHi & mustHi[q + 1]));
                ((mustCat[q] = cCat & mustCat[q + 1]), (triMayHi[q] = cTriHi | triMayHi[q + 1]), (flags[q] = cFlg | flags[q + 1]));
                ((maxSeq[q] = isSeq | maxSeq[q + 1]), (maxTri[q] = isTri | maxTri[q + 1]));
                ((hasST[q] = isST | hasST[q + 1]), (hasWT[q] = isWT | hasWT[q + 1]), (hasDT[q] = isDT | hasDT[q + 1]));
                maxNq[q] = cNq > maxNq[q + 1] ? cNq : maxNq[q + 1];
            }
        }
        return { mayLo, mayHi, mustLo, mustHi, mustCat, triMayHi, flags, maxSeq, maxTri, hasST, hasWT, hasDT, maxNq };
    });
}

function MeldsPermutation(aids, tiles = getTiles(aids[0]), full_tcnt = aids[0].length, ota = Array(sizeUT).fill(0), guse = guseall, openseq = true) {
    let submeld = ArrayMap(aids[1].length, () => []);
    let [ek, ck] = [0, 0];
    let hasEmptySub = false;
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
            for (let j = sizeUT - 1; j >= 0; --j)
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
        if (!reduce.length) hasEmptySub = true;
    }
    const S = submeld.length;
    const prevSame = new Int32Array(S).fill(-1), slotGroup = new Int32Array(S);
    const grpKinds = [], grpAlts = [], grpLen = [], grpCnt = [], grpLast = [];
    for (let i = 0; i < S; ++i) {
        const kind = aids[1][i].length === 4 ? (aids[1][i].type % 4 === 0 ? 1 : 0) : -1;
        let g = 0;
        while (g < grpKinds.length && !(grpKinds[g] === kind && sameSubCandidates(grpAlts[g], submeld[i]))) ++g;
        if (g === grpKinds.length) {
            grpKinds.push(kind);
            grpAlts.push(submeld[i]);
            grpLen.push(submeld[i].length);
            grpCnt.push(1);
            grpLast.push(i);
        } else {
            prevSame[i] = grpLast[g];
            grpLast[g] = i;
            ++grpCnt[g];
        }
        slotGroup[i] = g;
    }
    const G = grpKinds.length;
    let nsubots = hasEmptySub ? 0 : 1;
    for (let g = 0; !hasEmptySub && g < G; ++g) nsubots *= multisetCount(grpLen[g], grpCnt[g]);

    function itsubots(cb) {
        if (!nsubots) return;
        if (!S) return cb([]);
        const subots = Array(S), chosenIdx = new Int32Array(S);
        function rec(k) {
            if (k === S) return cb(subots);
            const alts = submeld[k], start = prevSame[k] >= 0 ? chosenIdx[prevSame[k]] : 0;
            for (let q = start; q < alts.length; ++q) {
                subots[k] = alts[q];
                chosenIdx[k] = q;
                rec(k + 1);
            }
        }
        rec(0);
    }

    const { cnt, dvd } = realdvd(tiles, full_tcnt, guse);
    const nm = Math.floor(full_tcnt / 3), np = full_tcnt % 3 ? 1 : 0;
    const nmp = nm + np;
    let melds = Array(nmp).fill(null);
    let msze = 0;
    let summary = null, subSuffixes = null, remGrpCnt = null, prevGrpSlot = null;
    function dfs(f, i = sizeUT - 1, dpi = 0) {
        if (msze === nmp) {
            f(melds, ota);
            return;
        }
        const ans = dvd[dpi];
        for (let j = 0; j < ans.nxt.length; ++j) {
            const n = ans.nxt[j];
            for (let p = 0; p < n.p; ++p) melds[msze++] = pair[i];
            for (let s = 0; s < n.s; ++s) melds[msze++] = seq[i - 2];
            for (let k = 0; k < n.k; ++k) melds[msze++] = tri[i];
            ota[i] += n.p * 2 + n.s + n.k * 3;
            if (n.s) ((ota[i - 1] += n.s), (ota[i - 2] += n.s));
            dfs(f, n.nxti, n.dpi);
            msze -= n.p + n.s + n.k;
            ota[i] -= n.p * 2 + n.s + n.k * 3;
            if (n.s) ((ota[i - 1] -= n.s), (ota[i - 2] -= n.s));
        }
    }
    function search(makePruner, onLeaf, onSkip) {
        if (!cnt || !nsubots) return;
        if (cnt * nsubots < DVD_PRUNE_THRESHOLD) {
            dfs((ots, ta) => itsubots((subots) => onLeaf(ots, ta, subots)));
            return;
        }
        if (nmp > 0 && !dvd[0]) return;
        const s = (summary ??= buildDvdSummary(dvd));
        const subSuf = (subSuffixes ??= buildSubSlotSuffixes(submeld));
        if (!remGrpCnt) {
            remGrpCnt = new Uint8Array((S + 1) * G);
            for (let k = S - 1; k >= 0; --k) {
                for (let g = 0; g < G; ++g) remGrpCnt[k * G + g] = remGrpCnt[(k + 1) * G + g];
                ++remGrpCnt[k * G + slotGroup[k]];
            }
            prevGrpSlot = new Int32Array((S + 1) * G).fill(-1);
            for (let k = 0; k < S; ++k) {
                for (let g = 0; g < G; ++g) prevGrpSlot[(k + 1) * G + g] = prevGrpSlot[k * G + g];
                prevGrpSlot[(k + 1) * G + slotGroup[k]] = k;
            }
        }
        let initOtaSum = 0;
        for (let t = 0; t < sizeUT; ++t) initOtaSum += ota[t];
        const subots = Array(S), chosenIdx = new Int32Array(S), minQs = new Int32Array(S);
        const nqCounts = new Int32Array(sizeUT), triCounts = new Int32Array(sizeUT), openSeqCounts = new Uint8Array(25);
        const curTri = new Int32Array(sizeUT);
        const subInfo = {
            k: 0, ver: 0, remOpen: S, subots, minQs,
            mustLo: 0, mustHi: 0, mayLo: 0, mayHi: 0, mustCat: 0, flags: DVD_FALL,
            chosenSeq: 0, chosenSuitTri: 0, chosenWindTri: 0, chosenDragTri: 0, chosenTri: 0,
            minSeq: 0, minTri: 0,
            remMaxSeq: 0, remMaxTri: 0, remMaxSuitTri: 0, remMaxWindTri: 0, remMaxDragTri: 0, remMaxHonorTri: 0,
            remTriMayHi: 0, maxNqTotal: 0,
            nqCounts, triCounts, openSeqCounts,
        };
        const st = {
            i: 0, msze: 0, melds, remM: nm, remP: np, curLo: 0, curHi: 0, curCat: 0, curHead: -1,
            curSeq: 0, curSuitTri: 0, curWindTri: 0, curDragTri: 0, curCp: 0,
            curFlags: DVD_FALL, maxHog: 0, curTri,
        };
        const canPrune = makePruner(subInfo, s);
        let totalNQTiles = 0;

        function syncSubInfo(k, cLo, cHi, cCat, cFlags, cSeq, cST, cWT, cDT, cNq) {
            let rMayLo = 0, rMayHi = 0, rMustLo = 0, rMustHi = 0, rMustCat = 0, rTriHi = 0, rFlags = DVD_FALL;
            let rMinSeq = 0, rMaxSeq = 0, rMinTri = 0, rMaxTri = 0, rST = 0, rWT = 0, rDT = 0, rHT = 0, rNq = 0;
            const base = k * G;
            for (let r = k; r < S; ++r) {
                const ps = prevGrpSlot[base + slotGroup[r]];
                const mq = ps >= 0 ? chosenIdx[ps] : 0;
                minQs[r] = mq;
                const sf = subSuf[r];
                rMayLo |= sf.mayLo[mq];
                rMayHi |= sf.mayHi[mq];
                rMustLo |= sf.mustLo[mq];
                rMustHi |= sf.mustHi[mq];
                rMustCat |= sf.mustCat[mq];
                rTriHi |= sf.triMayHi[mq];
                rFlags &= sf.flags[mq];
                const mSq = sf.maxSeq[mq], mTr = sf.maxTri[mq], mW = sf.hasWT[mq], mD = sf.hasDT[mq];
                rMaxSeq += mSq;
                rMinTri += 1 - mSq;
                rMaxTri += mTr;
                rMinSeq += 1 - mTr;
                rST += sf.hasST[mq];
                rWT += mW;
                rDT += mD;
                rHT += mW | mD;
                rNq += sf.maxNq[mq];
            }
            const cTri = cST + cWT + cDT;
            subInfo.k = k;
            ++subInfo.ver;
            subInfo.remOpen = S - k;
            subInfo.mustLo = cLo | rMustLo;
            subInfo.mustHi = cHi | rMustHi;
            subInfo.mayLo = cLo | rMayLo;
            subInfo.mayHi = cHi | rMayHi;
            subInfo.mustCat = cCat | rMustCat;
            subInfo.flags = cFlags & rFlags;
            subInfo.chosenSeq = cSeq;
            subInfo.chosenSuitTri = cST;
            subInfo.chosenWindTri = cWT;
            subInfo.chosenDragTri = cDT;
            subInfo.chosenTri = cTri;
            subInfo.minSeq = cSeq + rMinSeq;
            subInfo.minTri = cTri + rMinTri;
            subInfo.remMaxSeq = rMaxSeq;
            subInfo.remMaxTri = rMaxTri;
            subInfo.remMaxSuitTri = rST;
            subInfo.remMaxWindTri = rWT;
            subInfo.remMaxDragTri = rDT;
            subInfo.remMaxHonorTri = rHT;
            subInfo.remTriMayHi = rTriHi;
            subInfo.maxNqTotal = cNq + rNq;
            totalNQTiles = initOtaSum + subInfo.maxNqTotal + 3 * nm + 2 * np;
        }

        function stepPruned(i, dpi, hogDone, usedBeforeI) {
            if (msze === nmp) {
                onLeaf(melds, ota, subots);
                return;
            }
            st.i = i;
            st.msze = msze;
            st.maxHog = hogDone + ((totalNQTiles - usedBeforeI) >> 2);
            if (canPrune(st, dpi)) {
                if (onSkip) onSkip(dvd[dpi].cnt);
                return;
            }
            const nxt = dvd[dpi].nxt;
            const prevLo = st.curLo, prevHi = st.curHi, prevCat = st.curCat, prevHead = st.curHead, prevFlags = st.curFlags;
            for (let j = 0; j < nxt.length; ++j) {
                const n = nxt[j], pk = n.p + n.k > 0;
                for (let p = 0; p < n.p; ++p) melds[msze++] = pair[i];
                for (let sq = 0; sq < n.s; ++sq) melds[msze++] = seq[i - 2];
                for (let k = 0; k < n.k; ++k) melds[msze++] = tri[i];
                ota[i] += n.p * 2 + n.s + n.k * 3;
                if (n.s) ((ota[i - 1] += n.s), (ota[i - 2] += n.s));

                const eLo = (n.s ? SEQ_LO[i - 2] : 0) | (pk ? TILE_LO[i] : 0), eHi = pk ? TILE_HI[i] : 0;
                st.remM -= n.s + n.k;
                st.remP -= n.p;
                st.curLo = prevLo | eLo;
                st.curHi = prevHi | eHi;
                st.curCat = prevCat | catFromLoHi(eLo, eHi);
                st.curHead = n.p ? i : prevHead;
                st.curSeq += n.s;
                if (n.k) {
                    st.curCp += n.k;
                    curTri[i] = n.k;
                    if (i < 27) st.curSuitTri += n.k;
                    else if (i <= 30) st.curWindTri += n.k;
                    else st.curDragTri += n.k;
                }
                st.curFlags = prevFlags & dvdEdgeFlags(i, n.p, n.s, n.k, n.s ? i - 2 : i);

                let nextHog = hogDone, nextUsed = usedBeforeI;
                const lim = n.nxti >= 0 ? n.nxti : -1;
                for (let t = i; t > lim; --t) {
                    const c = ota[t] + nqCounts[t];
                    nextUsed += c;
                    nextHog += c >> 2;
                }
                stepPruned(n.nxti, n.dpi, nextHog, nextUsed);

                if (n.k) {
                    st.curCp -= n.k;
                    curTri[i] = 0;
                    if (i < 27) st.curSuitTri -= n.k;
                    else if (i <= 30) st.curWindTri -= n.k;
                    else st.curDragTri -= n.k;
                }
                st.curSeq -= n.s;
                st.remM += n.s + n.k;
                st.remP += n.p;
                msze -= n.p + n.s + n.k;
                ota[i] -= n.p * 2 + n.s + n.k * 3;
                if (n.s) ((ota[i - 1] -= n.s), (ota[i - 2] -= n.s));
            }
            ((st.curLo = prevLo), (st.curHi = prevHi), (st.curCat = prevCat), (st.curHead = prevHead), (st.curFlags = prevFlags));
        }

        function stepSub(k, cLo, cHi, cCat, cFlags, cSeq, cST, cWT, cDT, cNq) {
            syncSubInfo(k, cLo, cHi, cCat, cFlags, cSeq, cST, cWT, cDT, cNq);
            if (k === S) {
                stepPruned(sizeUT - 1, 0, 0, 0);
                return;
            }
            st.i = sizeUT - 1;
            st.msze = 0;
            st.maxHog = totalNQTiles >> 2;
            if (canPrune(st, 0)) {
                if (onSkip) {
                    let subWays = 1;
                    const base = k * G;
                    for (let g = 0; g < G; ++g) {
                        const r = remGrpCnt[base + g];
                        if (!r) continue;
                        const ps = prevGrpSlot[base + g];
                        subWays *= multisetCount(grpLen[g] - (ps >= 0 ? chosenIdx[ps] : 0), r);
                    }
                    onSkip(subWays * cnt);
                }
                return;
            }
            const alts = submeld[k], start = prevSame[k] >= 0 ? chosenIdx[prevSame[k]] : 0;
            for (let q = start; q < alts.length; ++q) {
                const m = alts[q], t = m[0];
                subots[k] = m;
                chosenIdx[k] = q;
                if (m.length === 3) {
                    const eLo = SEQ_LO[t];
                    ++openSeqCounts[t];
                    ++nqCounts[t];
                    ++nqCounts[t + 1];
                    ++nqCounts[t + 2];
                    stepSub(k + 1, cLo | eLo, cHi, cCat | catFromLoHi(eLo, 0), cFlags & dvdEdgeFlags(t, 0, 1, 0), cSeq + 1, cST, cWT, cDT, cNq + 3);
                    --openSeqCounts[t];
                    --nqCounts[t];
                    --nqCounts[t + 1];
                    --nqCounts[t + 2];
                } else {
                    const eLo = TILE_LO[t], eHi = TILE_HI[t], addNq = m.length === 1 ? 3 : 0;
                    ++triCounts[t];
                    if (addNq) nqCounts[t] += 3;
                    stepSub(
                        k + 1,
                        cLo | eLo,
                        cHi | eHi,
                        cCat | catFromLoHi(eLo, eHi),
                        cFlags & dvdEdgeFlags(t, 0, 0, 1),
                        cSeq,
                        cST + (t < 27 ? 1 : 0),
                        cWT + (t >= 27 && t <= 30 ? 1 : 0),
                        cDT + (t >= 31 ? 1 : 0),
                        cNq + addNq,
                    );
                    --triCounts[t];
                    if (addNq) nqCounts[t] -= 3;
                }
            }
        }

        stepSub(0, 0, 0, 0, DVD_FALL, 0, 0, 0, 0, 0);
    }
    return { itsubots, itots: dfs, search, dvd, nmp, nsubots, nots: cnt, ck, ek, submeld, getSummary: () => (summary ??= buildDvdSummary(dvd)) };
}
// ============================================================================
// Guobiao Fan Score Definitions & Helpers
// ============================================================================
const GBScoreArray = [
    undefined, 88, 88, 88, 88, 88, 88, 88, 64, 64, 64, 64, 64, 64, 48, 48, 32, 32, 32,
    24, 24, 24, 24, 24, 24, 24, 24, 24, 16, 16, 16, 16, 16, 16, 12, 12, 12, 12, 12,
    8, 8, 8, 8, 8, 8, 8, 8, 8, 6, 6, 6, 6, 6, 6, 6, 4, 4, 4, 4, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2,
    1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0.01, 5, undefined, 0, 0, 0, 8, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
    0, 0, 0, 0, 0, 0, 0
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

// Spec: [scope (1=single-suit, 2=2-suit pair, 3=3-suit, 4=3-suit k=4, 5=2-suit k=3), maxN, k, step, baseVal, baseFan, tmsk, queIdx, pon1, dupReqs?, comboFn?]
function buildSuitedCatalog(specs) {
    const pats = [];
    for (const [scope, maxN, k, d, baseVal, baseFan, tmsk, queIdx, pon1, dupReqs = null, comboFn = null] of specs)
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
                    for (const p of CROSS_TUPLES[scope]) {
                        const [val, fan] = comboFn ? comboFn(p) : [baseVal, baseFan];
                        if (comboFn && !(val > 0)) continue;
                        pats.push(makeBindPat(p.map((st, j) => st * 9 + n + j * d).sort((a, b) => a - b), tmsk, val, fan, extra));
                    }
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
function resolveMixCombo(primaryId, subIds) {
    if (!(GBScoreArray[primaryId] > 0)) return [0, []];
    const fan = [primaryId, ...subIds.filter((id) => GBScoreArray[id] > 0)];
    return [fan.reduce((s, id) => s + GBScoreArray[id], 0), fan];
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
        [4, 3, 4, 1, 0, [95], 4096, -1, 0, null, (p) => resolveMixCombo(95, p[1] === p[2] ? [] : p[0] === p[3] ? [50, 71] : [50])],
        [5, 4, 3, 1, GBScoreArray[97], [97], 8192, -1, 0],
        [5, 0, 3, 3, 0, [98], 16384, -1, 0, null, (p) => resolveMixCombo(98, [p[0] === p[2] ? 72 : 71])],
    ]);
    TRI_SUITED_CATALOG = buildSuitedCatalog([
        [1, 5, 4, 1, GBScoreArray[15], [15], 1, 17, 1], [1, 6, 3, 1, GBScoreArray[24], [24], 32, -1, 0],
        [1, 8, 3, 0, GBScoreArray[32], [32], 64, -1, 0, [83]], [2, 8, 3, 0, GBScoreArray[32], [32], 64, -1, 0, [83]],
        [1, 8, 2, 0, GBScoreArray[65], [65], 1024, -1, 0, [84]],
        [3, 8, 3, 0, GBScoreArray[32], [32], 64, -1, 0], [3, 6, 3, 1, GBScoreArray[42], [42], 256, -1, 0], [2, 8, 2, 0, GBScoreArray[65], [65], 1024, -1, 0],
        [4, 5, 4, 1, 0, [94], 2, -1, 0, null, (p) => resolveMixCombo(94, p[1] === p[2] ? [] : [42])],
        [5, 6, 3, 1, GBScoreArray[96], [96], 4, -1, 0],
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
const GeneralArray = [0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0];
const [SUIT0_LO, SUIT1_LO, SUIT2_LO, WIND_HI, DRAG_HI] = [0x1ff, 0x1ff << 9, 0x1ff << 18, 0x0f, 0x70];
const SUIT_LO_MASKS = [SUIT0_LO, SUIT1_LO, SUIT2_LO];
const TILE_LO = Int32Array.from({ length: sizeUT }, (_, t) => (t < 27 ? 1 << t : 0));
const TILE_HI = Int32Array.from({ length: sizeUT }, (_, t) => (t >= 27 ? 1 << (t - 27) : 0));
const SEQ_LO = Int32Array.from({ length: 25 }, (_, t) => (1 << t) | (1 << (t + 1)) | (1 << (t + 2)));
function tileArrayToMask(arr) {
    let lo = 0, hi = 0;
    for (let t = 0; t < 27; ++t) if (arr[t]) lo |= 1 << t;
    for (let t = 27; t < sizeUT; ++t) if (arr[t]) hi |= 1 << (t - 27);
    return [lo, hi];
}
const POP3 = [0, 1, 1, 2, 1, 2, 2, 3];
function catFromLoHi(lo, hi) {
    return ((lo & SUIT0_LO) ? 1 : 0) | ((lo & SUIT1_LO) ? 2 : 0) | ((lo & SUIT2_LO) ? 4 : 0) | (hi ? 8 : 0);
}
const [GREEN_LO, GREEN_HI] = tileArrayToMask(GreenArray);
const [SYMME_LO, SYMME_HI] = tileArrayToMask(SymmeArray);
const [WALLET_LO, WALLET_HI] = tileArrayToMask(WalletArray);
const [PURPLE_LO, PURPLE_HI] = tileArrayToMask(PurpleArray);
const [ORPHAN_LO] = tileArrayToMask(OrphanArray);
const [TERMINAL_LO] = tileArrayToMask(TerminalArray);
const [BIG_LO] = tileArrayToMask(BigArray);
const [MID_LO] = tileArrayToMask(MidArray);
const [LOW_LO] = tileArrayToMask(LowArray);
const [G5_LO] = tileArrayToMask(G5Array);
const [L5_LO] = tileArrayToMask(L5Array);
const [EVEN_LO] = tileArrayToMask(EvenArray);
const [GENERAL_LO] = tileArrayToMask(GeneralArray);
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
function isAllSeq(melds, allowPair = (t) => t < 27) {
    for (let i = 0; i < melds.length; ++i)
        if (melds[i].length === 2) {
            if (!allowPair(melds[i][0])) return false;
        } else if (melds[i].length !== 3) return false;
    return true;
}
function resolveWinTiles(aids, report, wt, wintMode = 0) {
    const lastid = aids[0].at(-1)?.id;
    const mode = report && wt ? (wintMode ?? 0) : 0;
    if (mode === 3) return { mode, wints: [aids[0].at(0)?.id] };
    if ((mode === 1 || mode === 2) && lastid !== undefined) return { mode, wints: [...new Set(aids[0].map((a) => a.id))] };
    return { mode, wints: [lastid] };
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

const HUCHI_SUBSET_MAX = new Int32Array(1 << HUCHI_ALL_IDS.length);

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
    const nBits = HUCHI_ALL_IDS.length, size = 1 << nBits;
    const ok = new Uint8Array(size);
    const sum = new Int32Array(size);
    HUCHI_SUBSET_MAX.fill(0);
    ok[0] = 1;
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
        HUCHI_SUBSET_MAX[mask] = total;
    }
    for (let b = 0; b < nBits; ++b) {
        const bit = 1 << b;
        for (let mask = bit; mask < size; ++mask) {
            if ((mask & bit) && HUCHI_SUBSET_MAX[mask ^ bit] > HUCHI_SUBSET_MAX[mask]) {
                HUCHI_SUBSET_MAX[mask] = HUCHI_SUBSET_MAX[mask ^ bit];
            }
        }
    }
    return HUCHI_SUBSET_MAX[size - 1];
}
let PREDICT_HUCHI_MAX = 0;

let [windmax, dragonmax, wind_slope, dragon_slope] = [[], [], 0, 0];
let [windPredictFn, dragonPredictFn] = [null, null];

function calcHonorLP(base, orph, pairV, pairK, bigRaw, bigDed, subV, subK, t3k, stk) {
    const pairR = pairK - 1, bigNet = Math.max(0, bigRaw - bigDed);
    const classes = [[bigNet, pairK, pairR], [subV, subK, subK - 1], [t3k, 3, 2], [stk, 2, 1]]
        .filter((c) => c[0] > 0)
        .sort((a, b) => b[0] / b[2] - a[0] / a[2]);
    let rem12 = 12, slope72 = 72 * orph;
    for (const [v, k, r] of classes) {
        const take12 = Math.min(rem12, (12 * r) / k);
        slope72 += take12 * v * (6 / r);
        rem12 -= take12;
    }
    const cache = base.slice();
    const predict = (x) => {
        for (let i = cache.length; i <= x; ++i) {
            let best = cache[i - 1];
            for (let cp = 0; cp <= (pairV > 0 && i >= pairK ? 1 : 0); ++cp) {
                const nTri = i - cp;
                let remR = i - 1 - cp * pairR, val6 = 6 * (nTri * orph + cp * pairV);
                for (const [v, k, r] of classes) {
                    const takeR = Math.min(remR, Math.floor(nTri / k) * r);
                    if (takeR > 0) ((val6 += takeR * v * (6 / r)), (remR -= takeR));
                }
                const iv = Math.ceil(val6 / 6);
                if (iv > best) best = iv;
            }
            cache[i] = best;
        }
        return cache[x];
    };
    return [Math.ceil(slope72 / 72), predict];
}

function calcDynamicHonorMax() {
    const g = (id) => (GBScoreArray[id] > 0 ? GBScoreArray[id] : 0);
    const qfk = g(60), mfk = g(61), w73 = g(73), w59 = g(59);
    const [lfk, stk, t3k, sfk, dsx, xsx] = [Math.max(qfk + mfk, w73), g(65), g(32), g(38), g(1), g(9)];
    const [jk, sjk, dsy, xsy] = [w59 > 0 ? w59 + qfk : Math.max(qfk, w73), g(54), g(2), g(10)];
    const wMax = [0, lfk, lfk * 2 + stk, Math.max(sfk, stk, t3k) + lfk * 3, Math.max(dsx, xsx + lfk * 3, Math.max(sfk, t3k) + stk + lfk * 4, stk * 2 + lfk * 4)];
    const dMax = [0, jk, Math.max(sjk + qfk * 2, stk + jk * 2), Math.max(dsy + qfk * 3, xsy + qfk * 2, sjk + qfk * 2 + stk + jk, Math.max(stk, t3k) + jk * 3)];
    const [wSlope, wPred] = calcHonorLP(wMax, lfk, xsx, 4, dsx, 4 * lfk, sfk, 3, t3k, stk);
    const [dSlope, dPred] = calcHonorLP(dMax, jk, xsy, 3, dsy, 3 * (jk - qfk), sjk, 2, t3k, stk);
    ((windPredictFn = wPred), (dragonPredictFn = dPred));
    return [wMax, dMax, wSlope, dSlope];
}

function getWindPredict(x) {
    return windPredictFn(x);
}
function getDragonPredict(x) {
    return dragonPredictFn(x);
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
    let extra60 = [];
    for (let i = 0; i < orphan.length; ++i)
        if (OrphanArray[tri[i]]) {
            const isDragWind = tri[i] >= 31 && wind60 === tri[i] && GBScoreArray[60] > 0;
            if (tri[i] >= 27 && wind61 === wind60 && wind61 === tri[i] && GBGetFanValue(83) > 0) ((orphan[i] = 83), (v += GBGetFanValue(83)));
            else if (tri[i] >= 27 && wind61 === tri[i] && GBScoreArray[61] > 0) ((orphan[i] = 61), (v += GBScoreArray[61]));
            else if (tri[i] >= 27 && tri[i] <= 30 && wind60 === tri[i] && GBScoreArray[60] > 0) ((orphan[i] = 60), (v += GBScoreArray[60]));
            else if (tri[i] >= 31 && GBScoreArray[59] > 0) ((orphan[i] = 59), (v += GBScoreArray[59]));
            else if (isDragWind) ((orphan[i] = 60), (v += GBScoreArray[60]));
            else if (can73 && GBScoreArray[73] > 0) ((orphan[i] = 73), (v += GBScoreArray[73]));
            if (setting[33] && !can73 && orphan[i] && GBScoreArray[73] > 0) {
                const ov = Get19KFan(orphan[i]);
                if (ov > GBScoreArray[73]) ((orphan[i] += 100), (v -= GBScoreArray[73]));
                else ((v -= ov), (orphan[i] = 0));
            }
            if (isDragWind && GBScoreArray[59] > 0) {
                extra60.push(60);
                v += GBScoreArray[60];
            }
        }
    const [seqans, trians] = [
        GBSeqBind(seq, Array(seq.length).fill(0), has75, setting),
        GBTriBind(tri, orphan, Array(tri.length).fill((can32 ? 0 : 64) | (can65 ? 0 : 1024)), has48 | (has49 ? 2 : 0) | (has75 ? 4 : 0), setting),
    ];
    let fan = [...seqans.fan, ...trians.fan, ...orphan.filter(Boolean), ...extra60];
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
function scanClosedWait(melds, hcnt, tiles, ta, wint, tb = buildHand(tiles, ta, wint), localExcl = false) {
    let head = -1, cp = 0;
    let canPair = false, canEdge = false, canMid = false, canTwoSided = false;
    let triMid = -1, tri19 = -1;
    const hasSeqEdge = localExcl ? (x, atEnd) => {
        for (let j = 0; j < hcnt; ++j) if (melds[j].length === 3 && (atEnd ? melds[j][2] === x : melds[j][0] === x)) return true;
        return false;
    } : null;
    for (let i = 0; i < hcnt; ++i) {
        const m = melds[i];
        if (m.length === 1) {
            const o = OrphanArray[m[0]];
            if (triMid === -1 && (!o || tri19 === -1) && canBeListen(tiles, ta, tb, m[0], wint)) {
                if (!o) triMid = cp;
                else tri19 = cp;
            }
            ++cp;
        } else if (m.length === 2) {
            head = m[0];
            if (canBeListen(tiles, ta, tb, m[0], wint)) canPair = true;
        } else {
            if (canBeListen(tiles, ta, tb, m[0], wint)) {
                if (NumberArray[m[0]] === 6 && (!hasSeqEdge || !hasSeqEdge(m[0], true))) canEdge = true;
                else canTwoSided = true;
            }
            if (canBeListen(tiles, ta, tb, m[1], wint)) {
                if (!hasSeqEdge || (!hasSeqEdge(m[1], false) && !hasSeqEdge(m[1], true))) canMid = true;
                else canTwoSided = true;
            }
            if (canBeListen(tiles, ta, tb, m[2], wint)) {
                if (NumberArray[m[2]] === 2 && (!hasSeqEdge || !hasSeqEdge(m[2], false))) canEdge = true;
                else canTwoSided = true;
            }
        }
    }
    return { head, cp, canPair, canEdge, canMid, canTwoSided, triMid, tri19, tb };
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
function jpOpenMeldFuIdx(m, isCk) {
    if (m.length === 3) return -1;
    return (OrphanArray[m[0]] ? 1 : 0) | (m.length === 4 ? 4 | (isCk ? 2 : 0) : 0);
}
function jpHeadFu(head, wind5, wind6, setting, fus = null) {
    let f = 0;
    if (setting[5] && head === wind5 && head === wind6) ((f += 2), fus && fus.push(20));
    else {
        if (head === wind5 && !(setting[5] && head >= 31)) ((f += 2), fus && fus.push(12));
        if (head === wind6) ((f += 2), fus && fus.push(13));
    }
    if (head >= 31) ((f += 2), fus && fus.push(head - 17));
    return f;
}
function jpMeldDora(m, du) {
    return m.length === 3 ? du[m[0]] + du[m[1]] + du[m[2]] : (m.length === 1 ? 3 : m.length) * du[m[0]];
}
function JPGetFusMain(melds, aids, ck, wind5, wind6, tsumo, tiles, ta, setting, mq = melds.length >= 5 && aids[1].length === ck, wint = aids[0].at(-1)?.id ?? -1, tb = buildHand(tiles, ta, wint)) {
    const hcnt = Math.ceil(aids[0].length / 3);
    let [valfus, fus] = mq && !tsumo && JPFuArray[9] > 0 ? [JPFuArray[9], [9]] : [JPFuArray[8], [8]];
    const scan = scanClosedWait(melds, hcnt, tiles, ta, wint, tb);
    let { head, cp, canTwoSided: bilisten } = scan;
    const listen_type = scan.canPair ? 19 : scan.canEdge ? 17 : scan.canMid ? 18 : 0;
    let koutsufu = [];
    for (let i = 0; i < hcnt; ++i) if (melds[i].length === 1) koutsufu.push(OrphanArray[melds[i][0]] ? 3 : 2);
    const ep = scan.triMid !== -1 ? scan.triMid : scan.tri19;
    if (!tsumo && !listen_type && !bilisten && ep !== -1) ((koutsufu[ep] ^= 2), --cp);
    for (let i = hcnt; i < melds.length; ++i) {
        const fi = jpOpenMeldFuIdx(melds[i], aids[1][i - hcnt].type % 4 === 0);
        if (fi >= 0) koutsufu.push(fi);
    }
    for (let i = 0; i < koutsufu.length; ++i) valfus += JPFuArray[koutsufu[i]];
    fus.push(...koutsufu);
    valfus += jpHeadFu(head, wind5, wind6, setting, fus);
    return { head, listen_type, cp, bilisten, valfus, fus };
}
function JPGetFusRemain(yakuman, infoans, tsumo, fus, valfus, listen_type, bilisten, setting, mq) {
    let pinfu = false;
    if ((setting[6] || !tsumo) && fus.length === 1 && bilisten && (yakuman === 0 || infoans) && JPGetActiveFan(10, yakuman, setting, mq)) pinfu = true;
    else {
        if (listen_type) ((valfus += 2), fus.push(listen_type));
        if (tsumo && !(setting[16] && yakuman === 0 && (infoans.fan.includes(12) || infoans.fan.includes(64)))) ((valfus += 2), fus.push(11));
    }
    if (!setting[25] && !mq && valfus <= JPFuArray[8]) valfus += 2;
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
const JPMaxHan = [null, null];
function makeJPYakuProfile(y) {
    return {
        y,
        yYakuhai: y[5] + Math.max(y[6], y[7], y[8], y[9]),
        yYakuhaiMax: Math.max(y[5], y[6], y[7], y[8], y[9]),
        ySeq4: Math.max(y[53], y[29], y[73]),
        ySeq3: Math.max(y[52], y[21], y[19], y[48]),
        hasSeqY: !!(y[53] || y[29] || y[73] || y[52] || y[21] || y[19] || y[48] || y[11]),
        hasStage4: !!(y[31] || y[28] || y[25] || y[27] || y[24] || y[4] || y[2] || y[68] || y[10]),
    };
}
function rebuildJPMaxYakuman() {
    for (let mq = 0; mq <= 1; ++mq) {
        const src = mq ? JPScoreArray0 : JPScoreArray1;
        JPMaxYakuman[mq] = makeJPYakuProfile(src.map((v) => (v < 0 ? -v : 0)));
        JPMaxHan[mq] = makeJPYakuProfile(src.map((v) => (v > 0 ? v : 0)));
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
function jpSameSeqMax(n, prof, comp) {
    if (n < 2) return 0;
    const y = prof.y;
    if (!comp) return Math.max(n >= 4 ? prof.ySeq4 : 0, n >= 3 ? y[52] : 0, y[11]);
    if (n === 2) return y[11];
    if (n === 3) return Math.max(y[52], y[11]);
    if (n === 4) return Math.max(prof.ySeq4, y[52] + y[11], 2 * y[11]);
    return jpKnap43(n, y[53], y[52], true) + Math.max((n >> 2) * Math.max(y[29], y[73]) + ((n >> 1) & 1) * y[11], (n >> 1) * y[11]);
}
const JP_HONOR_UB = new Int32Array(32);
const JP_SUIT_UB = new Int32Array(32);
function predictJPTreeYaku(prof, comp, setting, M5, mq, tsumo, aids, ck, kongs, subInfo, pst, s, dpi, gw, mw, wintLo, wintHi) {
    const t = prof.y, remM = pst.remM, remOpen = subInfo.remOpen, remTot = remM + remOpen;
    const fMustLo = subInfo.mustLo | pst.curLo | s.mustLo[dpi], fMustHi = subInfo.mustHi | pst.curHi | s.mustHi[dpi];
    const fMayLo = subInfo.mayLo | pst.curLo | s.mayLo[dpi], fMayHi = subInfo.mayHi | pst.curHi | s.mayHi[dpi];
    const mustCat = subInfo.mustCat | pst.curCat | s.mustCat[dpi];
    const pLo = pst.curHead >= 0 ? TILE_LO[pst.curHead] : s.pairLo[dpi];
    const pHi = pst.curHead >= 0 ? TILE_HI[pst.curHead] : s.pairHi[dpi];
    const hasPairSlot = pst.remP > 0 || pst.curHead >= 0;
    const suitCnt = POP3[mustCat & 7];
    const maySuitMask = ((fMayLo & SUIT0_LO) ? 1 : 0) | ((fMayLo & SUIT1_LO) ? 2 : 0) | ((fMayLo & SUIT2_LO) ? 4 : 0);
    const canOneSuit = suitCnt <= 1, canMultiSuit = POP3[maySuitMask] >= 2;
    const all3SuitsMay = maySuitMask === 7;
    const anyFullSuitMay = (fMayLo & SUIT0_LO) === SUIT0_LO || (fMayLo & SUIT1_LO) === SUIT1_LO || (fMayLo & SUIT2_LO) === SUIT2_LO;
    const jointFlags = subInfo.flags & pst.curFlags & s.flags[dpi];
    const baseSeq = subInfo.chosenSeq + pst.curSeq, baseTri = subInfo.chosenTri + pst.curCp;
    const bS = subInfo.chosenSuitTri + pst.curSuitTri;
    const bW = subInfo.chosenWindTri + pst.curWindTri, bD = subInfo.chosenDragTri + pst.curDragTri;
    const kMax = jpKnap43(kongs, t[43], t[23], comp);
    const t69 = setting[49] && setting[52] ? t[69] : 0;
    const v2 = mq && tsumo ? t[2] : 0;
    const v68 = aids[0].length === 2 && aids[1].length >= 4 && ck === 0 ? t[68] : 0;
    const vConst = comp ? kMax + v2 + v68 : Math.max(kMax, v2, v68);
    const hasHonorWind = gw >= 27 && mw >= 27;

    let deadSeq = -1;
    function getSeqVal(seqCnt, v21, v19, v48) {
        if (seqCnt < 2 || !prof.hasSeqY) return 0;
        if (deadSeq < 0) {
            deadSeq = 0;
            const melds = pst.melds, msze = pst.msze, oSeq = subInfo.openSeqCounts;
            for (let q = 0; q < msze; ++q) {
                const m = melds[q];
                if (m.length === 3 && !oSeq[m[0]] && (q === 0 || melds[q - 1] !== m) && (q + 1 >= msze || melds[q + 1] !== m)) ++deadSeq;
            }
        }
        const samePool = seqCnt - deadSeq;
        const distMax = Math.max(v21, v19, v48);
        const sameVal = jpSameSeqMax(samePool, prof, comp);
        if (!comp) return Math.max(distMax, sameVal);
        if (seqCnt <= 3) return Math.max(sameVal, distMax);
        if (seqCnt === 4) return Math.max(sameVal, distMax + (samePool >= 2 ? t[11] : 0));
        return sameVal + Math.floor(seqCnt / 3) * (v21 + v19 + v48);
    }

    const oSeqCap = subInfo.remMaxSeq, oSTCap = subInfo.remMaxSuitTri, oTriCap = subInfo.remMaxTri;
    const oWTCap = subInfo.remMaxWindTri, oDTCap = subInfo.remMaxDragTri, oHTCap = subInfo.remMaxHonorTri;
    const cSeqCap = Math.min(remM, s.maxSeq[dpi]), cSTCap = Math.min(remM, s.maxSuitTri[dpi]), cTriCap = Math.min(remM, s.maxTri[dpi]);
    const cWTCap = Math.min(remM, s.maxWindTri[dpi]), cDTCap = Math.min(remM, s.maxDragTri[dpi]), cHTCap = Math.min(remM, s.maxWindTri[dpi] + s.maxDragTri[dpi]);

    function evalBucket(withHonor, withSeq) {
        if (!withHonor) {
            if ((mustCat & 8) !== 0 || (hasPairSlot && pLo === 0) || cSeqCap + cSTCap < remM || oSeqCap + oSTCap < remOpen) return -1;
        } else if (fMayHi === 0) return -1;

        const capOTri = withHonor ? oTriCap : oSTCap, capCTri = withHonor ? cTriCap : cSTCap;
        const sCapAll = Math.min(oSTCap, capOTri) + Math.min(cSTCap, capCTri);
        const wCapAll = withHonor ? Math.min(oWTCap, capOTri) + Math.min(cWTCap, capCTri) : 0;
        const dCapAll = withHonor ? Math.min(oDTCap, capOTri) + Math.min(cDTCap, capCTri) : 0;
        const hCapAll = withHonor ? Math.min(Math.min(oHTCap, capOTri) + Math.min(cHTCap, capCTri), wCapAll + dCapAll) : 0;

        let minTriLeft = 0, maxTriLeft = 0;
        if (!withSeq) {
            if (baseSeq > 0 || capOTri < remOpen || capCTri < remM || sCapAll + hCapAll < remTot) return -1;
            minTriLeft = maxTriLeft = remTot;
        } else {
            if (baseSeq + oSeqCap + cSeqCap < 1) return -1;
            minTriLeft = Math.max(0, remM - cSeqCap) + Math.max(0, remOpen - oSeqCap);
            maxTriLeft = Math.min(capCTri + capOTri, sCapAll + hCapAll, remTot - (baseSeq > 0 ? 0 : 1));
            if (minTriLeft > maxTriLeft) return -1;
        }

        const effPHi = withHonor ? pHi : 0;
        const minHReq = withHonor && (mustCat & 8) === 0 && (!hasPairSlot || effPHi === 0) ? 1 : 0;
        const maxH = Math.min(maxTriLeft, hCapAll);
        if (minHReq > maxH) return -1;
        if (minTriLeft < minHReq) minTriLeft = minHReq;
        if (minTriLeft > maxTriLeft) return -1;

        const honorVal = JP_HONOR_UB;
        if (withHonor) {
            const allWMay = (fMayHi & WIND_HI) === WIND_HI, allDMay = (fMayHi & DRAG_HI) === DRAG_HI;
            const hasWP = (effPHi & WIND_HI) !== 0, hasDP = (effPHi & DRAG_HI) !== 0;
            const evalW0 = (tw) => (allWMay && tw >= 4 ? (comp ? (tw >> 2) * t[41] : t[41]) : 0);
            const evalW1 = (tw, w0) => (allWMay && hasWP && tw >= 3 ? Math.max(w0, t[42] + (comp && tw >= 7 ? ((tw - 3) >> 2) * t[41] : 0)) : w0);
            const evalD0 = (td) => (allDMay && td >= 3 ? (comp ? Math.floor(td / 3) * t[38] : t[38]) : 0);
            const evalD1 = (td, d0) => (allDMay && hasDP && td >= 2 ? Math.max(d0, t[26] + (comp && td >= 5 ? Math.floor((td - 2) / 3) * t[38] : 0)) : d0);
            let lockedYh = 0, maxWindYh = 0, maxDragYh = 0;
            if (hasHonorWind) {
                const oTri = subInfo.triCounts, cTri = pst.curTri, mayHi = s.mayHi[dpi], rTriHi = subInfo.remTriMayHi;
                for (let hi = 27; hi < sizeUT; ++hi) {
                    const tv = (hi === gw ? t[5] : 0) + (hi === mw ? t[6] : 0) + (hi >= 31 ? t[hi - 24] : 0) + (hi === 30 ? t69 : 0);
                    if (!tv) continue;
                    const cnt = oTri[hi] + cTri[hi];
                    if (cnt) lockedYh = comp ? lockedYh + cnt * tv : tv > lockedYh ? tv : lockedYh;
                    const bit = 1 << (hi - 27);
                    if (((rTriHi & bit) && capOTri > 0) || (hi <= pst.i && (mayHi & bit) && capCTri > 0)) {
                        if (hi < 31) {
                            if (tv > maxWindYh) maxWindYh = tv;
                        } else if (tv > maxDragYh) maxDragYh = tv;
                    }
                }
            }
            for (let h = 0; h <= maxH; ++h) {
                const dwLo = Math.max(0, h - dCapAll), dwHi = Math.min(h, wCapAll);
                let bestH = 0;
                for (let dw = dwLo; dw <= dwHi; ++dw) {
                    const dd = h - dw, tw = bW + dw, td = bD + dd;
                    const w0 = evalW0(tw), w1 = evalW1(tw, w0), d0 = evalD0(td), d1 = evalD1(td, d0);
                    const v70 = tw >= 3 ? (comp ? Math.floor(tw / 3) * t[70] : t[70]) : 0;
                    let v;
                    if (comp) {
                        const wd = w1 + d0 > w0 + d1 ? w1 + d0 : w0 + d1;
                        v = wd + v70 + (hasHonorWind ? lockedYh + dw * maxWindYh + dd * maxDragYh : 0);
                    } else {
                        const yh = hasHonorWind ? Math.max(lockedYh, dw > 0 ? maxWindYh : 0, dd > 0 ? maxDragYh : 0) : 0;
                        v = Math.max(w1, d1, v70, yh);
                    }
                    if (v > bestH) bestH = v;
                }
                honorVal[h] = bestH;
            }
        }

        const hasWintPair = ((pLo & wintLo) | (effPHi & wintHi)) !== 0;
        const t34Val = hasWintPair ? Math.max(t[34], t[35]) : t[34];
        const canPinfu = withSeq && (setting[6] || !tsumo) && baseTri === 0 && minTriLeft === 0 && cSeqCap >= remM ? t[10] : 0;
        const maxS = Math.min(maxTriLeft, sCapAll);
        const needPure72 = Boolean(setting[64]), needHalf72 = Boolean(setting[63]);
        const can44Base = M5 && (fMustLo & ~GREEN_LO) === 0 && (!withHonor || (fMustHi & ~GREEN_HI) === 0)
            ? (!withHonor ? (setting[18] !== 1 ? Math.max(t[44], t[49]) : 0) : (fMayHi & 32) !== 0 ? t[44] : 0)
            : 0;
        const v46Base = !withHonor && withSeq && aids[0].length === 14 && aids[1].length === 0 && anyFullSuitMay ? Math.max(t[46], t[47]) : 0;
        const v45 = !withHonor && !withSeq && M5 && (fMustLo & ~TERMINAL_LO) === 0 ? t[45] : 0;
        const v39 = withHonor && !withSeq && M5 && (mustCat & 7) === 0 ? t[39] : 0;
        const headCanMw = mw < 27 ? (pLo & TILE_LO[mw]) !== 0 : (effPHi & TILE_HI[mw]) !== 0;
        const v67Base = withHonor && M5 && t[67] && (!setting[42] || !withSeq) && (!setting[43] || headCanMw) && all3SuitsMay && (fMayHi & WIND_HI) !== 0 && (fMayHi & DRAG_HI) !== 0 ? t[67] : 0;
        let vTerm = 0;
        if (prof.hasStage4) {
            const v25 = !withSeq && M5 && (fMustLo & ~ORPHAN_LO) === 0 ? t[25] : 0;
            const v27 = !withHonor && M5 && (jointFlags & DVD_FTERM) !== 0 ? t[27] : 0;
            const v24 = M5 && (jointFlags & DVD_F19) !== 0 ? t[24] : 0;
            const v4 = !withHonor && M5 && (fMustLo & ORPHAN_LO) === 0 ? t[4] : 0;
            vTerm = Math.max(comp ? v25 + v27 : Math.max(v25, v27), v24, v4);
        }

        function evalSuitMode(oneSuit) {
            const allow3Suits = !oneSuit && all3SuitsMay;
            let v72 = 0;
            if (M5 && t[72] && !(needPure72 && withHonor) && (!(needPure72 || needHalf72) || oneSuit)) {
                for (let c = 0; c < 3; ++c) {
                    if (!setting[60 + c] || !(fMayLo & SUIT_LO_MASKS[c])) continue;
                    if (oneSuit && suitCnt === 1 && !(mustCat & (1 << c))) continue;
                    v72 = t[72];
                    break;
                }
            }
            const v44 = oneSuit ? can44Base : 0;
            const v67 = oneSuit ? 0 : v67Base;
            const v39Mode = oneSuit ? v39 : 0;
            const vSuit = prof.hasStage4 && M5 && oneSuit ? (!withHonor ? Math.max(t[31], t[28]) : t[28]) : 0;

            const hasSTriY = !!(t[51] || t[50] || (allow3Suits && t[20]));
            const sTriVal = JP_SUIT_UB;
            if (hasSTriY) {
                for (let u = 0; u <= maxS; ++u) {
                    const totST = bS + u;
                    if (totST < 3) {
                        sTriVal[u] = 0;
                        continue;
                    }
                    const tMax = jpKnap43(totST, t[51], t[50], comp);
                    const v20 = allow3Suits ? (comp ? Math.floor(totST / 3) * t[20] : t[20]) : 0;
                    sTriVal[u] = comp ? tMax + v20 : Math.max(tMax, v20);
                }
            }

            let bestMode = -1;
            for (let totTriLeft = minTriLeft; totTriLeft <= maxTriLeft; ++totTriLeft) {
                const hLo = Math.max(minHReq, totTriLeft - sCapAll), hHi = Math.min(totTriLeft, maxH);
                if (hLo > hHi) continue;
                let bestTri = 0;
                if (!withHonor) {
                    bestTri = hasSTriY ? sTriVal[totTriLeft] : 0;
                } else if (!hasSTriY) {
                    for (let h = hLo; h <= hHi; ++h) if (honorVal[h] > bestTri) bestTri = honorVal[h];
                } else {
                    for (let h = hLo; h <= hHi; ++h) {
                        const sv = sTriVal[totTriLeft - h], hv = honorVal[h];
                        const tv = comp ? sv + hv : sv > hv ? sv : hv;
                        if (tv > bestTri) bestTri = tv;
                    }
                }
                const cTriMax = Math.min(capCTri, totTriLeft);
                const maxC = ck + pst.curCp + cTriMax;
                const ankoVal = comp
                    ? Math.max((maxC >> 2) * (maxC >= 4 ? t34Val : 0), Math.floor(maxC / 3) * t[22])
                    : Math.max(maxC >= 4 ? t34Val : 0, maxC >= 3 ? t[22] : 0);
                const extraYh = hasHonorWind
                    ? 0
                    : comp
                      ? (baseTri + totTriLeft) * (prof.yYakuhai + t69)
                      : baseTri + totTriLeft
                        ? Math.max(prof.yYakuhaiMax, t69)
                        : 0;

                let tot;
                if (!withSeq) {
                    const s3 = M5 ? (comp ? Math.max(v45, v39Mode + v44, v67) + v72 + t[18] : Math.max(v45, v72, v39Mode, v44, v67, t[18])) : 0;
                    tot = comp
                        ? vConst + ankoVal + bestTri + extraYh + s3 + vSuit + vTerm
                        : Math.max(vConst, ankoVal, bestTri, extraYh, s3, vSuit, vTerm);
                } else {
                    const seqCnt = baseSeq + remTot - totTriLeft;
                    const v21 = seqCnt >= 3 && anyFullSuitMay ? t[21] : 0;
                    const v19 = allow3Suits && seqCnt >= 3 ? t[19] : 0;
                    const v48 = allow3Suits && seqCnt >= 3 ? t[48] : 0;
                    const v46 = oneSuit && seqCnt >= 2 ? v46Base : 0;
                    const v10 = totTriLeft === 0 ? canPinfu : 0;
                    if (comp) {
                        const s3A = Math.max(v46, v44, v67) + v72;
                        const s3B = Math.max(v46, v67) + v72;
                        const seqA = getSeqVal(seqCnt, 0, v19, 0) + s3A + vTerm;
                        const seqPart = v21 || v48 ? Math.max(seqA, getSeqVal(seqCnt, v21, v19, v48) + s3B) : seqA;
                        tot = vConst + ankoVal + bestTri + extraYh + seqPart + vSuit + v10;
                    } else {
                        const seqVal = getSeqVal(seqCnt, v21, v19, v48);
                        const s3 = Math.max(v46, v72, v44, v67);
                        tot = Math.max(vConst, ankoVal, bestTri, extraYh, seqVal, s3, vSuit, vTerm, v10);
                    }
                }
                if (tot > bestMode) bestMode = tot;
            }
            return bestMode;
        }

        let bestB = -1;
        if (canOneSuit) {
            const v = evalSuitMode(true);
            if (v > bestB) bestB = v;
        }
        if (canMultiSuit) {
            const v = evalSuitMode(false);
            if (v > bestB) bestB = v;
        }
        return bestB;
    }

    let best = 0;
    const b0 = evalBucket(false, false);
    if (b0 > best) best = b0;
    const b1 = evalBucket(false, true);
    if (b1 > best) best = b1;
    const b2 = evalBucket(true, false);
    if (b2 > best) best = b2;
    const b3 = evalBucket(true, true);
    if (b3 > best) best = b3;
    return best;
}
function buildDvdDoraUB(dvd, du) {
    const len = dvd.length, vis = new Uint8Array(len), maxD = new Int32Array(len);
    function rec(i, dpi) {
        vis[dpi] = 1;
        const node = dvd[dpi];
        if (!node || !node.nxt.length) return;
        let best = 0;
        const nxt = node.nxt;
        for (let j = 0; j < nxt.length; ++j) {
            const n = nxt[j], leaf = n.nxti < 0;
            if (!leaf && !vis[n.dpi]) rec(n.nxti, n.dpi);
            const v = (n.p * 2 + n.k * 3) * du[i] + (n.s ? n.s * (du[i] + du[i - 1] + du[i - 2]) : 0) + (leaf ? 0 : maxD[n.dpi]);
            if (v > best) best = v;
        }
        maxD[dpi] = best;
    }
    if (dvd[0]) rec(sizeUT - 1, 0);
    return maxD;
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
        const same = jpSameSeqMax(seqCnt, M, comp);
        const s = !comp
            ? Math.max(same, seqCnt >= 3 ? M.ySeq3 : 0)
            : seqCnt === 3
              ? Math.max(same, M.ySeq3)
              : seqCnt === 4
                ? Math.max(same, M.ySeq3 + y[11])
                : seqCnt >= 5
                  ? same + Math.floor(seqCnt / 3) * (y[21] + y[19] + y[48])
                  : same;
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
const DORA_LEAVES = [[43, 0, 9], [44, 9, 18], [45, 18, 27], [47, 27, 31], [48, 31, 34]];
const isBetterDU = (d, u, bd, bu) => d + u > bd + bu || (d + u === bd + bu && d > bd);
function getConcreteNukiJokerDoras(nuki, doras, uras) {
    let d = 0, u = 0;
    for (let i = 42; i < 50; ++i) {
        if (!nuki[i]) continue;
        const [l, r] = JokerRange[i];
        let bd = i === 42 ? doras[50] : -1, bu = i === 42 ? uras[50] : 0;
        for (let t = l; t < r; ++t) if (doras[t] >= 0 && isBetterDU(doras[t], uras[t], bd, bu)) ((bd = doras[t]), (bu = uras[t]));
        ((d += nuki[i] * bd), (u += nuki[i] * bu));
    }
    return [d, u];
}
function getDoras(vaildora, doras, uras) {
    let baseD = 0, baseU = 0, hF = vaildora[50] || 0;
    for (let i = 0; i < sizeUT; ++i) if (vaildora[i]) ((baseD += vaildora[i] * doras[i]), (baseU += vaildora[i] * uras[i]));
    for (let i = 34; i < 42; ++i) if (vaildora[i]) hF += vaildora[i];
    const [dF, uF] = [doras[50] || 0, uras[50] || 0];
    if (hF) ((baseD += hF * dF), (baseU += hF * uF));

    let hasN = false, hasI = false;
    for (let i = 42; i < 50; ++i) ((hasN ||= vaildora[i] > 0), (hasI ||= doras[i] + uras[i] > 0));
    if (!hasN) {
        for (let i = 42; hasI && i < 50; ++i) {
            if (!doras[i] && !uras[i]) continue;
            const [l, r] = JokerRange[i];
            let cnt = i === 42 ? hF : 0;
            for (let j = l; j < r; ++j) if (vaildora[j] > cnt) cnt = vaildora[j];
            ((baseD += cnt * doras[i]), (baseU += cnt * uras[i]));
        }
        return [baseD, baseU];
    }
    if (!hasI) {
        const [jd, ju] = getConcreteNukiJokerDoras(vaildora, doras, uras);
        return [baseD + jd, baseU + ju];
    }

    const [n42, d42, u42] = [vaildora[42], doras[42], uras[42]];
    const leaf = DORA_LEAVES.map(([jid, l, r], g) => {
        const pid = g < 3 ? 46 : 49, cache = Array(16);
        let maxH = 0, maxWD = -1, maxWU = 0;
        for (let t = l; t < r; ++t) {
            if (doras[t] < 0) continue;
            if (vaildora[t] > maxH) maxH = vaildora[t];
            if (isBetterDU(doras[t], uras[t], maxWD, maxWU)) ((maxWD = doras[t]), (maxWU = uras[t]));
        }
        return (bx, by) => {
            const k = bx * 4 + by;
            if (cache[k]) return cache[k];
            const X = vaildora[jid] + (bx & 1 ? vaildora[pid] : 0) + (bx & 2 ? n42 : 0);
            const Yd = doras[jid] + (by & 1 ? doras[pid] : 0) + (by & 2 ? d42 : 0);
            const Yu = uras[jid] + (by & 1 ? uras[pid] : 0) + (by & 2 ? u42 : 0);
            let bd = X * maxWD + Yd * maxH, bu = X * maxWU + Yu * maxH;
            if (X && Yd + Yu)
                for (let t = l; t < r; ++t) {
                    if (doras[t] < 0) continue;
                    const ht = vaildora[t] + X, cd = X * doras[t] + Yd * ht, cu = X * uras[t] + Yu * ht;
                    if (isBetterDU(cd, cu, bd, bu)) ((bd = cd), (bu = cu));
                }
            return (cache[k] = [bd, bu]);
        };
    });
    const solveSub = (s, e, pid, gx, gy) => {
        const [pxL, pxR] = vaildora[pid] ? [s, e] : [-1, 0];
        const [pyL, pyR] = doras[pid] + uras[pid] ? [s, e] : [-1, 0];
        let bd = -1, bu = 0;
        for (let px = pxL; px < pxR; ++px)
            for (let py = pyL; py < pyR; ++py) {
                let cd = 0, cu = 0;
                for (let g = s; g < e; ++g) {
                    const [ld, lu] = leaf[g]((px === g ? 1 : 0) | (gx === g ? 2 : 0), (py === g ? 1 : 0) | (gy === g ? 2 : 0));
                    ((cd += ld), (cu += lu));
                }
                if (isBetterDU(cd, cu, bd, bu)) ((bd = cd), (bu = cu));
            }
        return [bd, bu];
    };
    const [txL, txR] = n42 ? [0, 6] : [-1, 0];
    const [tyL, tyR] = d42 + u42 ? [0, 6] : [-1, 0];
    let bd = -1, bu = 0;
    for (let tx = txL; tx < txR; ++tx)
        for (let ty = tyL; ty < tyR; ++ty) {
            const [sd, su] = solveSub(0, 3, 46, tx, ty);
            const [hd, hu] = solveSub(3, 5, 49, tx, ty);
            const [fx, fyd, fyu] = [tx === 5 ? n42 : 0, ty === 5 ? d42 : 0, ty === 5 ? u42 : 0];
            const cd = sd + hd + fx * dF + fyd * (hF + fx), cu = su + hu + fx * uF + fyu * (hF + fx);
            if (isBetterDU(cd, cu, bd, bu)) ((bd = cd), (bu = cu));
        }
    return [baseD + bd, baseU + bu];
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

    // Stage 2: sequence-based yakus (#53, #52, #73, #29, #11, #21, #19, #48)
    if (seqCnt >= 2 && (ans.yakuman === 0 || M.hasSeqY)) {
        const seq = Array(25).fill(0);
        for (let i = 0; i < melds.length; ++i) if (melds[i].length === 3) ++seq[melds[i][0]];
        const [v4, v3, v73, v29, v11] = [
            JPGetActiveFan(53, ans.yakuman, setting, mq),
            JPGetActiveFan(52, ans.yakuman, setting, mq),
            JPGetActiveFan(73, ans.yakuman, setting, mq),
            JPGetActiveFan(29, ans.yakuman, setting, mq),
            JPGetActiveFan(11, ans.yakuman, setting, mq),
        ];
        if (v4 || v3 || v73 || v29 || v11) {
            const scoreSame = (c) => jpTuple([[v4, c[0]], [v3, c[1]], [v73, c[2]], [v29, c[3]], [v11, c[4]]], setting, ans.yakuman, ans.realyakuman);
            const sc29 = scoreSame([0, 0, 0, 1, 0]), sc11x2 = scoreSame([0, 0, 0, 0, 2]);
            const use29 = Boolean(v29) && cmpJPTuple(sc29, sc11x2) >= 0;
            const use73 = Boolean(v73) && cmpJPTuple(scoreSame([0, 0, 1, 0, 0]), use29 ? sc29 : sc11x2) >= 0;
            const putDp = (arr, idx, cand) => {
                if (!arr[idx] || cmpJPTuple(scoreSame(cand), scoreSame(arr[idx])) > 0) arr[idx] = cand;
            };
            const putGlobal = (arr, pg, cur, j4, j3, s) => {
                const tg = pg + s, npg = use29 ? tg & 1 : 0;
                putDp(arr, npg << 1, [cur[0] + j4, cur[1] + j3, cur[2], cur[3] + (use29 ? tg >> 1 : 0), use29 ? cur[4] : cur[4] + s]);
            };
            let dp = [[0, 0, 0, 0, 0], null, null, null];
            for (let p = 0; p < 7; ++p) {
                for (let c = 0; c < 3; ++c) {
                    const n = seq[c * 9 + p];
                    if (n < 2) continue;
                    const opts = [];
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
                    if (v3 && n >= 3) opts.push([0, Math.floor(n / 3), Math.min(n >> 1, n - 3)]);
                    opts.push([0, 0, n >> 1]);
                    const ndp = [null, null, null, null];
                    for (const [j4, j3, s] of opts)
                        for (let idx = 0; idx < 4; ++idx) {
                            const cur = dp[idx];
                            if (!cur) continue;
                            const pg = idx >> 1;
                            if (use73) {
                                const tp = (idx & 1) + s;
                                putDp(ndp, (pg << 1) | (tp & 1), [cur[0] + j4, cur[1] + j3, cur[2] + (tp >> 1), cur[3], cur[4]]);
                            } else putGlobal(ndp, pg, cur, j4, j3, s);
                        }
                    dp = ndp;
                }
                if (dp[1] || dp[3]) {
                    const ndp = [dp[0], null, dp[2], null];
                    for (let pg = 0; pg < 2; ++pg) if (dp[(pg << 1) | 1]) putGlobal(ndp, pg, dp[(pg << 1) | 1], 0, 0, 1);
                    dp = ndp;
                }
            }
            let best = dp[0];
            if (dp[2]) {
                const fin1 = [dp[2][0], dp[2][1], dp[2][2], dp[2][3], dp[2][4] + 1];
                if (!best || cmpJPTuple(scoreSame(fin1), scoreSame(best)) > 0) best = fin1;
            }
            (update(53, best[0]), update(52, best[1]), update(73, best[2]), update(29, best[3]), update(11, best[4]));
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
function PairSameColor(cot, allowHonor = false) {
    let color = -1;
    for (let i = 0; i < cot.length; ++i) {
        let tcolor = -1;
        if (cot[i] < sizeUT) {
            if (HonorArray[cot[i]]) {
                if (allowHonor) continue;
                return null;
            }
            tcolor = ColorArray[cot[i]];
        } else if (cot[i] >= 47) {
            if (allowHonor) continue;
            return null;
        } else if (cot[i] in JokerColor) tcolor = JokerColor[cot[i]];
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
    const noCompound = Boolean(setting[65]);
    const doraBase = infoans.doraBase ?? 0;
    const doraDel = setting[12] ? 0 : doraBase;
    let gans = noCompound ? { fan: [], valfan: doraBase, yakuman: 0, realyakuman: 0, delete: doraDel } : ansCopy(infoans);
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
    if (tsumo && !noCompound) JPUpdateFan(gans, setting, 2);
    let tan19 = true;
    for (let i = 0; tan19 && i < 7; ++i)
        if (ot[i] < sizeUT && OrphanArray[ot[i]]) tan19 = false;
        else if (ot[i] >= 47) tan19 = false;
    const sc = PairSameColor(ot);
    const scwh = PairSameColor(ot, true);
    const arr19 = PairHun19Array(ot);
    const hun19 = arr19 && arr19[0] <= 2 && arr19[1] <= 2 && arr19[2] <= 2 && arr19[0] + arr19[1] + arr19[2] + arr19[3] <= 6;
    const hunhun = arr19 && arr19[0] + arr19[1] + arr19[2] + arr19[3] <= 2;
    c5check &&= JPGetActiveFan(67, 0, setting, true) !== 0;
    const infoDel = noCompound ? doraDel : (infoans.delete ?? 0);
    let [bestAns, bestYaku] = noCompound && infoans.yakuman > 0
        ? [getJPAnsUnion(setting, ansCopy(infoans), fus, valfus, realfus), true]
        : [null, false];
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
    let nukiFlower = nuki[50], hasNukiJoker = false;
    for (let i = 34; i < 42; ++i) nukiFlower += nuki[i];
    for (let i = 42; i < 50; ++i) if (nuki[i]) { hasNukiJoker = true; break; }
    const useFlower42 = nukiFlower > 0 || doras[50] + uras[50] > 0;
    function dorakernel(depth = 0) {
        if (depth === 8) {
            let [nd, nu] = [nukiFlower * doras[50], nukiFlower * uras[50]];
            for (let i = 0; i < sizeUT; ++i) if (nuki[i]) ((nd += nuki[i] * doras[i]), (nu += nuki[i] * uras[i]));
            if (hasNukiJoker) {
                const [jd, ju] = getConcreteNukiJokerDoras(nuki, doras, uras);
                ((nd += jd), (nu += ju));
            }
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
                if (noCompound && !res.yakuman) res.infoDel = doraDel;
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
                if (JPGetActiveFan(40, 0, setting, true) !== 0) update(noCompound ? [40] : [17, 40], ...hdu);
                else if (!noCompound && JPGetActiveFan(39, 0, setting, true) !== 0) update([17, 39], ...hdu);
            }
            for (const [id, c, large] of wheels) {
                if (sp.large) update(noCompound ? [id] : [id, 4], ...PairSelect(ot, doras, uras, SameColorNoOrphanArray[c]));
                if (!large) {
                    if (sp.maxp <= 6) update([id], ...PairSelect(ot, doras, uras, Shift17Array[c]));
                    if (sp.minp >= 2) update([id], ...PairSelect(ot, doras, uras, Shift39Array[c]));
                }
            }
            update([17], ...PairSelect(ot, doras, uras));
            if (noCompound) return;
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
                for (let j = fl; j < fr; ++j) {
                    if (doras[j] < 0) continue;
                    selected[depth] = j;
                    ((doras[j] += doras[id]), (uras[j] += uras[id]));
                    dorakernel(depth + 1);
                    ((doras[j] -= doras[id]), (uras[j] -= uras[id]));
                }
            }
            if (id === 42 && useFlower42) {
                ((doras[50] += doras[42]), (uras[50] += uras[42]));
                dorakernel(depth + 1);
                ((doras[50] -= doras[42]), (uras[50] -= uras[42]));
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
function getJPCapTiers(setting) {
    return JPCap
        ? JPCap.tiers
        : [[5, setting[7] ? 1920 : 2000, 2000], [6, 0, 3000], [8, 0, 4000], [11, 0, 6000], setting[3] ? [13, 0, 8000] : [0, 0, 0]];
}
function maxJPCapVal(tiers, baseHan, ubHan, ubValfus) {
    const ptMax = ubValfus * Math.pow(2, baseHan + ubHan);
    let bestVal = 0, uncapHan = ubHan, uncapPt = ptMax;
    for (let i = 4; i >= 0; --i) {
        const [han, ptCond, outBase] = tiers[i];
        if ((han <= 0 && ptCond <= 0) || outBase <= 0) continue;
        if ((han > 0 && ubHan >= han) || (ptCond > 0 && ptMax >= ptCond)) {
            if (outBase > bestVal) bestVal = outBase;
        }
        if (han > 0 && han - 1 < uncapHan) uncapHan = han - 1;
        if (ptCond > 0 && ptCond < uncapPt) uncapPt = ptCond;
    }
    if (uncapHan >= 0 && ubValfus > 0) {
        const u = Math.min(uncapPt, ubValfus * Math.pow(2, baseHan + uncapHan));
        if (u > bestVal) bestVal = u;
    }
    return bestVal;
}
function getJPAns(setting, fan, valfan, dora, ura, fus, valfus, realfus, yakuman = 0, realyakuman = 0) {
    let ans = { yakuman, realyakuman, valfan, fan, dora, ura, valfus, realfus, fus };
    const baseHan = JPCap ? JPCap.baseHan : 2;
    if (yakuman > 0) {
        const yakumanBase = JPCap ? JPCap.yakumanBase : 8000;
        return { val: yakumanBase * yakuman, ...ans, dora: 0, ura: 0 };
    }
    const pt = valfus * Math.pow(2, baseHan + valfan);
    const tiers = getJPCapTiers(setting);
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
const JPPrintSeq = [1, 16, 71, 60, 61, 68, 3, 15, 65, 12, 64, 13, 62, 14, 63, 2, 10, 11, 29, 73, 17, 7, 8, 9, 6, 5, 69, 4, 24, 52, 21, 48, 19, 20, 50, 70, 23, 18, 22, 26, 25, 67, 27, 28, 31, 32, 33, 30, 66, 53, 38, 51, 34, 39, 44, 45, 36, 42, 43, 46, 54, 55, 56, 57, 58, 59, 72, 35, 40, 49, 37, 41, 47, 96, 98, 100, 99, 97];
const JPScoreArray0 = [0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 3, 3, 3, 5, 6, -1, -1, -1, -2, -1, -2, -1, -1, -2, -2, -1, -1, -1, -1, -1, -2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0];
const JPScoreArray1 = [0, 1, 0, 1, 1, 1, 1, 1, 1, 1, 0, 0, 1, 1, 1, 1, 2, 0, 2, 1, 2, 1, 2, 2, 1, 2, 2, 2, 2, 0, 5, 5, -1, -1, -1, -2, 0, 0, -1, -1, 0, -2, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0];
const JPFuArray = [2, 4, 4, 8, 8, 16, 16, 32, 20, 30, 25, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 20, 0];
rebuildJPMaxYakuman();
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
function applyGBFans(fans) {
    for (let i = 0; i < GBScoreArray.length; ++i) GBScoreArray[i] = fans[i] ?? undefined;
    GBScoreArray[81] = 0.01;
    rebuildGBStaticCatalogs();
}
function applyJPScores(fan0, fan1, fus, setting, cap = null) {
    if (fan0) for (let i = 0; i < JPScoreArray0.length; ++i) JPScoreArray0[i] = fan0[i] ?? 0;
    if (fan1) for (let i = 0; i < JPScoreArray1.length; ++i) JPScoreArray1[i] = fan1[i] ?? 0;
    if (fus) for (let i = 0; i < JPFuArray.length; ++i) JPFuArray[i] = fus[i] ?? (i === 21 ? 20 : 0);
    JPCap = cap ?? null;
    if (!setting[46] || (JPCap && !(JPCap.yakumanHan > 0) && !(JPCap.yakumanBase > 0))) {
        for (let i = 0; i < JPScoreArray0.length; ++i) ((JPScoreArray0[i] = Math.max(0, JPScoreArray0[i])), (JPScoreArray1[i] = Math.max(0, JPScoreArray1[i])));
    } else if (JPCap && JPCap.yakumanHan > 0) {
        for (let i = 0; i < JPScoreArray0.length; ++i) {
            if (JPScoreArray0[i] < 0) JPScoreArray0[i] = -JPScoreArray0[i] * JPCap.yakumanHan;
            if (JPScoreArray1[i] < 0) JPScoreArray1[i] = -JPScoreArray1[i] * JPCap.yakumanHan;
        }
    }
    rebuildJPMaxYakuman();
}
function applySCFans(fans) {
    for (let i = 0; i < SCScoreArray.length; ++i) SCScoreArray[i] = fans[i] ?? 0;
}
// prettier-ignore
const TWScoreArray = [0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 4, 4, 4, 4, 5, 8, 8, 8, 8, 8, 8, 8, 16, 16, 16, 16, 0, 0, 0, 0, 0, 0, 0, 0, 0];
function applyTWFans(fans) {
    for (let i = 0; i < TWScoreArray.length; ++i) TWScoreArray[i] = fans[i] ?? 0;
}
function TWUpdateFan(ans, id, n = 1) {
    if (!(TWScoreArray[id] > 0) || n <= 0) return 0;
    ans.val += TWScoreArray[id] * n;
    for (let i = 0; i < n; ++i) ans.fan.push(id);
    return n;
}
function TaiwanKernel(melds, aids, ck, gw, mw, wt, setting, waitInfo, ctx) {
    const { infov, infof, blockMenqing, blockBuqiu, blockZimo, hasAnyFlower, hasScoringFlower, allowPair } = ctx;
    const { cp, head, isSingleWait, canTwoSided, strictAllTwoSided, listen_cnt } = waitInfo;
    const ans = { val: infov, fan: infof.slice() };
    const update = (id, n = 1) => TWUpdateFan(ans, id, n);
    const concealedTri = cp + ck;
    const M6 = melds.length >= 6;
    const seventeen_type = melds.length === 6 && aids[0].length % 3 !== 0;
    const isMenqing = M6 && aids[1].length === ck;
    let must_hunyise = false, must_pengpeng = false, must_menqing = false, must_buqiu = false;
    if (M6 && melds.every((m) => HonorArray[m[0]]) && update(31)) {
        must_hunyise = true;
        if (!setting[5]) must_pengpeng = true;
    }
    if (M6 && !must_hunyise && isSameColor(melds) && update(30)) must_hunyise = true;
    if (M6 && !must_hunyise && isSameColorWithHonor(melds)) update(24);
    if (!hasAnyFlower && melds.every((m) => !HonorArray[m[0]])) update(42);
    if (concealedTri >= 5 && update(27)) {
        if (seventeen_type) {
            if (!setting[4]) must_pengpeng = true;
            if (!setting[12]) must_menqing = true;
            if (!setting[16]) must_buqiu = true;
        }
    } else if (concealedTri >= 4 && update(25)) ;
    else if (concealedTri >= 3) update(20);
    if (M6 && !must_pengpeng && isAllTri(melds)) update(22);

    const tri = Array(sizeUT).fill(0);
    for (let i = 0; i < melds.length; ++i) if (melds[i].length !== 3 && melds[i].length !== 2) ++tri[melds[i][0]];

    const max36 = Math.min(tri[27], tri[28], tri[29], tri[30]);
    const bgwind = update(36, max36);
    let smwind = 0;
    if (ColorArray[head] === 3) {
        ++tri[head];
        if (Math.min(tri[27], tri[28], tri[29], tri[30]) > bgwind) smwind = update(29);
        --tri[head];
    }
    if (bgwind && !setting[15]) for (let i = 27; i <= 30; ++i) tri[i] -= bgwind;
    if (smwind && !setting[1]) for (let i = 27; i <= 30; ++i) if (i !== head) --tri[i];
    if (setting[35]) update(7, tri[27] + tri[28] + tri[29] + tri[30]);
    else {
        update(7, tri[mw]);
        if (gw >= 27) update(8, tri[gw]);
    }

    const max28 = Math.min(tri[31], tri[32], tri[33]);
    const bgdragon = update(28, max28);
    let smdragon = 0;
    if (ColorArray[head] === 4) {
        ++tri[head];
        if (Math.min(tri[31], tri[32], tri[33]) > bgdragon) smdragon = update(23);
        --tri[head];
    }
    if (!setting[0]) {
        if (bgdragon) for (let i = 31; i <= 33; ++i) tri[i] -= bgdragon;
        if (smdragon) for (let i = 31; i <= 33; ++i) if (i !== head) --tri[i];
    }
    update(11, tri[31] + tri[32] + tri[33]);

    let suppressSingleWait = false, suppressZimo = blockZimo;
    if (aids[0].length === 2 && ck === 0 && aids[1].length >= 5) {
        if (!wt && update(18) && !setting[3]) suppressSingleWait = true;
        else if (wt && update(13)) {
            if (!setting[3]) suppressSingleWait = true;
            if (!setting[20]) suppressZimo = true;
        }
    }
    if (!suppressSingleWait && isSingleWait) update(12);
    if (isMenqing && !must_menqing && !blockMenqing) update(4);
    if (wt) {
        if (isMenqing && !must_buqiu && !blockBuqiu && update(5) && !setting[19]) suppressZimo = true;
        if (!suppressZimo) update(6);
    }
    if (M6 && !wt && !isSingleWait && (setting[10] === 2 ? listen_cnt >= 2 : canTwoSided && (setting[10] || strictAllTwoSided)) && (setting[7] || !isMenqing) && (setting[9] ? !hasScoringFlower : !hasAnyFlower) && isAllSeq(melds, allowPair)) {
        update(17);
    }
    return ans;
}
function getJPSubsteps(tiles, tcnt, subcnt, guse = guseall) {
    const s = [Step(tiles, tcnt, tcnt, 4, guse), Infinity, Infinity];
    if (tcnt === 14 && subcnt === 0) {
        s[1] = PairStep(tiles, true, guse);
        s[2] = OrphanStep(tiles);
    }
    return s;
}
function GBScore(aids, tiles, substeps, gw, mw, wt, info, setting, wintMode, opts = {}) {
    const { report = true, onProgress = null } = opts;
    function GBFanArray(fan) {
        let fans = new Array(GBScoreArray.length).fill(0);
        for (let i = 0; i < fan.length; ++i)
            if (fan[i] > 0) ++fans[fan[i]];
            else --fans[-fan[i]];
        ((fans[60] += fans[83]), (fans[61] += fans[83]));
        return fans;
    }
    function GBFanRows(fan) {
        const fans = GBFanArray(fan);
        const GBPrintSeq = ArraySeq(0, GBScoreArray.length)
            .filter((x) => GBScoreArray[x] !== undefined)
            .sort((a, b) => GBScoreArray[b] - GBScoreArray[a]);
        const rows = [];
        for (const i of GBPrintSeq) if (fans[i] && GBScoreArray[i]) {
            const pts = Math.max(GBScoreArray[i], 1);
            let nameKey = `GB_FANNAME_${i}`;
            if (i === 89) nameKey = setting[55] ? "GB_FANNAME_8A" : "GB_FANNAME_88";
            else if (i === 87) nameKey = setting[62] === 1 ? "GB_FANNAME_8A" : setting[62] === 2 ? "GB_FANNAME_88" : "GB_FANNAME_87";
            rows.push({ id: i, nameKey, pts, count: Math.abs(fans[i]), negative: fans[i] < 0 });
        }
        return rows;
    }
    let [infov, infof] = [0, []];
    const updateInfo = (id) => {
        if (!(GBScoreArray[id] > 0)) return false;
        ((infov += GBScoreArray[id]), infof.push(id));
        return true;
    };
    if (info.includes(46) && wt && updateInfo(46)) wt = 46;
    if (info.includes(44))
        if (!wt) updateInfo(45);
        else if ((setting[32] || wt !== 46) && updateInfo(44)) wt = 44;
    if (info.includes(47) && !wt && updateInfo(47)) ;
    else if (info.includes(58)) updateInfo(58);
    if (!(info.includes(93) && updateInfo(93)) && info.includes(84)) updateInfo(84);
    for (const m of aids[1]) if (m.length === 4 && m.every((t) => t.id >= 42 && t.id < 50)) updateInfo(105);
    if (wt) {
        if (mw === 27 && GBScoreArray[86] > 0 && (info.includes(86) || (setting[62] && GBScoreArray[87] > 0 && info.includes(87)))) {
            updateInfo(86);
            if (!setting[49]) wt = 86;
        } else if (GBScoreArray[89] > 0 && info.includes(86)) {
            updateInfo(89);
            if (!setting[58]) wt = 89;
        }
    } else {
        if (mw !== 27 && setting[62] && GBScoreArray[87] > 0 && info.includes(87)) {
            updateInfo(87);
        } else if (GBScoreArray[88] > 0 && info.includes(86)) {
            updateInfo(88);
        }
    }
    const bless = settingBless(infof, setting);
    let [cm, m] = [0, 0];
    let p = Array(7).fill(null);
    if (substeps[0] === -1 && setting[65]) p[6] = MeldsPermutation(aids, tiles);
    if (substeps[1] === -1 && setting[66]) ++m;
    if (substeps[2] === -1 && setting[67]) ++m;
    if (substeps[3] === -1 && setting[68]) ++m;
    if (substeps[4] === -1 && setting[69])
        for (let i = 0; i < 6; ++i) {
            let tcp = tiles.slice();
            let win = true;
            let ota = Array(sizeUT).fill(0);
            for (let j = 0; j < 9; ++j) {
                const id = KnitDragonSave[i][j];
                let rid = getRealId(tcp, id);
                if (rid === -1) {
                    win = false;
                    break;
                }
                --tcp[rid];
                ++ota[id];
            }
            if (!win) continue;
            p[i] = MeldsPermutation(aids, tcp, aids[0].length - 9, ota);
        }
    for (let i = 0; i < 7; ++i) if (p[i]) m += p[i].nots * p[i].nsubots;
    // 和牌張候選：0 = 取最右側(最後一張)，3 = 取最左側(第一張)，1 = 遍歷取最大值，2 = 遍歷取最小值(防止選手迷惑和牌張犯規)
    // 僅自摸(wt)且非聽牌試算(report)時才考慮 wint mode，點和時和牌張明確來自點炮張，不考慮迷惑情況
    const { mode: wint_mode, wints } = resolveWinTiles(aids, report, wt, wintMode ?? setting[75]);
    m *= wints.length; // 每個候選和牌張都會完整計算一遍，進度總量隨之放大(cm 跨候選累加)
    const st = new Date();
    const [base_infov, base_infof] = [infov, infof];
    function GBScoreByWint(wint) {
        let infov = base_infov;
        const infof = base_infof.slice();
        let listen_cnt = 0;
        if (wint === undefined) listen_cnt = 999;
        else {
            --tiles[wint];
            listen_cnt = GBWaiting(
                tiles,
                0,
                substeps.map((s, idx) => (setting[65 + idx] ? Math.max(0, s) : Infinity)),
                aids[0].length,
            ).ans.length;
            ++tiles[wint];
        }
        let must_single_listen = listen_cnt === 999;
        let gans = { val: 0, fan: [] };
        const postDebugInfo = (always = false) => {
            if (!onProgress || (!report && !always)) return;
            if (!report) return onProgress(st, m, cm, null);
            const previewTotal = gans.val + aids[2].length;
            const previewRows = GBFanRows([...gans.fan, ...Array(aids[2].length).fill(81)]);
            onProgress(st, m, cm, { kind: "gb-score", isPreview: true, capped: false, wrongWin: false, total: previewTotal, rows: previewRows, settle: null });
        };
        const tickProgress = makeProgressTicker(onProgress ? () => postDebugInfo(true) : null);
        function inMelds(melds, ta, tb, x) {
            for (let i = 0; i < melds.length; ++i) for (let j = 0; j < melds[i].length; ++j) if (canBeListen(tiles, ta, tb, melds[i][j], x)) return true;
            return false;
        }
        const allowWaitFan = !(infof.includes(86) && !setting[76]);
        function cal(ots, ota, subots, ck, ek, f, others = []) {
            const scan = scanClosedWait(ots, ots.length, tiles, ota, wint, undefined, setting[26] === 2 && listen_cnt >= 2);
            let cp = scan.cp;
            let wintf = 0;
            if (scan.canEdge) wintf = 77;
            if (scan.canMid && (!wintf || GBScoreArray[78] > GBScoreArray[wintf])) wintf = 78;
            if (scan.canPair && (!wintf || GBScoreArray[79] > GBScoreArray[wintf])) wintf = 79;
            const bilisten = scan.canTwoSided;
            if (wint !== undefined && !wt && !wintf && !bilisten && !inMelds(others, ota, scan.tb, wint)) --cp;
            if (setting[25] && wint !== undefined && inMelds(others, ota, scan.tb, wint)) wintf = 0;
            let info = { val: infov, fan: infof.slice() };
            if (allowWaitFan && !must_single_listen && (listen_cnt < 2 || setting[26]) && wintf && GBScoreArray[wintf] > 0) ((info.val += GBScoreArray[wintf]), info.fan.push(wintf));
            let ans = f([...ots, ...subots, ...others], gans.val, aids, ck, ek, cp, gw, mw, wt, info, tiles, setting, wint);
            if (ans.val > gans.val) gans = ans;
            ++cm;
            tickProgress();
        }
        if (substeps[1] === -1 && setting[66]) {
            let pans = GB7Pairs(aids[0], setting);
            ((pans.val += infov), pans.fan.push(...infof));
            GBZimo(setting[41], wt, pans, bless);
            if (pans.val > gans.val) gans = pans;
            ++cm;
            postDebugInfo();
        }
        if (substeps[2] === -1 && setting[67]) {
            let pans = { val: infov, fan: infof.slice() };
            const has7 = Boolean(GBUpdateFan(pans, 7));
            if (!has7) {
                if (!GBUpdateFan(pans, 18)) GBUpdateFan(pans, 55);
                GBUpdateFan(pans, 51);
            }
            GBZimo(setting[42], wt, pans, bless, true, has7);
            if (pans.val > gans.val) gans = pans;
            ++cm;
            postDebugInfo();
        }
        if (substeps[3] === -1 && setting[68]) {
            let pans = { val: 0, fan: [] };
            let tcp = getTileBuf(tiles, 0);
            let seven_stars = true;
            for (let i = 27; i < 34; ++i) {
                let rid = getRealId(tcp, i);
                if (rid === -1) {
                    seven_stars = false;
                    break;
                }
                --tcp[rid];
            }
            const has20 = Boolean(seven_stars && GBUpdateFan(pans, 20));
            let has34 = false;
            if (!has20) {
                has34 = Boolean(GBUpdateFan(pans, 34));
                for (let i = 0; i < 6; ++i) {
                    let tcp = getTileBuf(tiles, 0);
                    let win = true;
                    for (let j = 0; j < 9; ++j) {
                        const id = KnitDragonSave[i][j];
                        let rid = getRealId(tcp, id);
                        if (rid === -1) {
                            win = false;
                            break;
                        }
                        --tcp[rid];
                    }
                    if (win) {
                        GBUpdateFan(pans, 35);
                        break;
                    }
                }
                if (!has34) {
                    let c5 = [0, 0, 0, 0, 0];
                    for (let t = 0; t < sizeUT; ++t) if (tiles[t]) c5[ColorArray[t]] = 1;
                    for (const j of [43, 44, 45, 47, 48]) if (tiles[j]) c5[JokerColor[j]] = 1;
                    const rem = Math.max(0, 3 - c5[0] - c5[1] - c5[2] - tiles[46]) + Math.max(0, 2 - c5[3] - c5[4] - tiles[49]);
                    if (rem <= tiles[42]) GBUpdateFan(pans, 51);
                }
            }
            ((pans.val += infov), pans.fan.push(...infof));
            GBZimo(setting[43], wt, pans, bless, true, has20 || has34);
            if (pans.val > gans.val) gans = pans;
            ++cm;
            postDebugInfo();
        }
        const gbW = (id) => (GBScoreArray[id] > 0 ? GBScoreArray[id] : 0);
        const smd = Math.max(0, seq_max_density), tmd = Math.max(0, tri_max_density), w73 = gbW(73), w64 = gbW(64);
        const buildKpcMax = (ck, ek, nmClosed, fourteenType) => {
            const arr = new Float64Array(nmClosed + 1), kpcInfo = { fan: infof };
            for (let c = 0; c <= nmClosed; ++c) {
                const kv = GBKPC(ck, ek, c, setting, fourteenType, kpcInfo).val;
                arr[c] = c > 0 && arr[c - 1] > kv ? arr[c - 1] : kv;
            }
            return arr;
        };
        const evalGBBestBind = (subInfo, pst, s, dpi, pHi) => {
            const remM = pst.remM, totRemM = subInfo.remOpen + remM;
            const bSq = subInfo.chosenSeq + pst.curSeq, bNt = subInfo.chosenSuitTri + pst.curSuitTri;
            const bWt = subInfo.chosenWindTri + pst.curWindTri, bDt = subInfo.chosenDragTri + pst.curDragTri;
            const capSq = subInfo.remMaxSeq + Math.min(remM, s.maxSeq[dpi]);
            const capNt = subInfo.remMaxSuitTri + Math.min(remM, s.maxSuitTri[dpi]);
            const capWt = subInfo.remMaxWindTri + Math.min(remM, s.maxWindTri[dpi]);
            const capDt = subInfo.remMaxDragTri + Math.min(remM, s.maxDragTri[dpi]);
            const capHt = subInfo.remMaxHonorTri + Math.min(remM, s.maxWindTri[dpi] + s.maxDragTri[dpi]);
            const wp = (pHi & WIND_HI) !== 0 ? 1 : 0, dp = (pHi & DRAG_HI) !== 0 ? 1 : 0;
            let bestBind = 0;
            for (let dw = 0; dw <= capWt; ++dw) {
                const w0 = getWindPredict(bWt + dw), w1 = wp ? getWindPredict(bWt + dw + 1) : w0;
                const limD = Math.min(totRemM - dw, capHt - dw, capDt);
                for (let dd = 0; dd <= limD; ++dd) {
                    const remL = totRemM - dw - dd;
                    if (remL > capSq + capNt) continue;
                    const d0 = getDragonPredict(bDt + dd), d1 = dp ? getDragonPredict(bDt + dd + 1) : d0;
                    const hdVal = Math.max(w1 + d0, w0 + d1);
                    const loSq = remL > capNt ? remL - capNt : 0, hiSq = remL < capSq ? remL : capSq;
                    const sq0 = bSq + loSq, nt0 = bNt + remL - loSq;
                    let v = hdVal + (sq0 > 1 ? (sq0 - 1) * smd : 0) + (nt0 > 1 ? (nt0 - 1) * tmd : 0) + nt0 * w73;
                    if (v > bestBind) bestBind = v;
                    if (hiSq !== loSq) {
                        const sq1 = bSq + hiSq, nt1 = bNt + remL - hiSq;
                        v = hdVal + (sq1 > 1 ? (sq1 - 1) * smd : 0) + (nt1 > 1 ? (nt1 - 1) * tmd : 0) + nt1 * w73;
                        if (v > bestBind) bestBind = v;
                    }
                }
            }
            return bestBind;
        };
        const skipCm = (skipped) => {
            cm += skipped;
            tickProgress();
        };
        if (substeps[0] === -1 && setting[65]) {
            const nmp = Math.ceil(aids[0].length / 3) + aids[1].length;
            const perm = p[6];
            const { ek, ck } = perm;
            let addk = false;
            for (let i = 0; i < aids[1].length; ++i) if (getUnifiedType(aids[1][i]) > 4) addk = true;
            if (aids[0].length === 2 && ck === 0 && !wt && nmp >= 5 && !(setting[36] && addk) && GBScoreArray[52] > 0) ((must_single_listen = true), (infov += GBScoreArray[52]), infof.push(52));
            if (aids[0].length === 2 && aids[1].length === 4 && ck + ek === 4 && GBScoreArray[5] > 0) must_single_listen = true;
            const M = perm.nmp + aids[1].length, M5 = M >= 5, fourteen_type = M === 5 && aids[0].length % 3 !== 0;
            const menqing = M5 && aids[1].length === ck;
            const maxWaitFan = allowWaitFan && !must_single_listen && (listen_cnt < 2 || setting[26]) ? Math.max(gbW(77), gbW(78), gbW(79)) : 0;
            const maxZimoVal = Math.max(
                GBZimo(setting[19], wt, { val: 0, fan: [] }, bless, menqing, false).val,
                GBZimo(setting[19], wt, { val: 0, fan: [] }, bless, menqing, true).val,
            );
            const kpcMax = buildKpcMax(ck, ek, Math.floor(aids[0].length / 3), fourteen_type);
            const baseConst = infov + maxWaitFan + maxZimoVal;
            perm.search(
                (subInfo, s) => (pst, dpi) => {
                    const remM = pst.remM, maxRemTri = Math.min(remM, s.maxTri[dpi]);
                    const fMustLo = subInfo.mustLo | pst.curLo | s.mustLo[dpi], fMustHi = subInfo.mustHi | pst.curHi | s.mustHi[dpi];
                    const fMayLo = subInfo.mayLo | pst.curLo | s.mayLo[dpi], fMayHi = subInfo.mayHi | pst.curHi | s.mayHi[dpi];
                    const mustCat = subInfo.mustCat | pst.curCat | s.mustCat[dpi];
                    const noHonor = (mustCat & 8) === 0, suitCnt = POP3[mustCat & 7];
                    const pLo = pst.curHead >= 0 ? TILE_LO[pst.curHead] : s.pairLo[dpi];
                    const pHi = pst.curHead >= 0 ? TILE_HI[pst.curHead] : s.pairHi[dpi];
                    const jointFlags = subInfo.flags & pst.curFlags & s.flags[dpi];

                    let ubTop = baseConst + kpcMax[pst.curCp + maxRemTri];
                    if (M5) {
                        if ((fMustLo & ~GREEN_LO) === 0 && (fMustHi & ~GREEN_HI) === 0) ubTop += gbW(3);
                        if ((fMustLo & ~WALLET_LO) === 0 && (fMustHi & ~WALLET_HI) === 0) ubTop += gbW(90);
                        if ((fMustLo & ~PURPLE_LO) === 0 && (fMustHi & ~PURPLE_HI) === 0) ubTop += gbW(91);
                        if (
                            aids[0].length === 14 &&
                            aids[1].length === 0 &&
                            noHonor &&
                            suitCnt <= 1 &&
                            ((fMayLo & SUIT0_LO) === SUIT0_LO || (fMayLo & SUIT1_LO) === SUIT1_LO || (fMayLo & SUIT2_LO) === SUIT2_LO)
                        )
                            ubTop += gbW(4);
                        const can92 =
                            fourteen_type &&
                            subInfo.minSeq === 0 &&
                            pst.curSeq === 0 &&
                            (pHi & 32) !== 0 &&
                            (fMayHi & WIND_HI) === WIND_HI &&
                            subInfo.chosenWindTri + subInfo.remMaxWindTri + pst.curWindTri + Math.min(remM, s.maxWindTri[dpi]) >= 4;
                        ubTop += Math.max(can92 ? gbW(92) : 0, (mustCat & 7) === 0 ? gbW(11) : 0);
                        if (noHonor) {
                            if ((fMustLo & ~TERMINAL_LO) === 0) ubTop += gbW(8);
                            ubTop += Math.max((fMustLo & ~BIG_LO) === 0 ? gbW(25) : 0, (fMustLo & ~G5_LO) === 0 ? gbW(36) : 0);
                            if ((fMustLo & ~MID_LO) === 0) ubTop += gbW(26);
                            ubTop += Math.max((fMustLo & ~LOW_LO) === 0 ? gbW(27) : 0, (fMustLo & ~L5_LO) === 0 ? gbW(37) : 0);
                        }
                    }
                    ubTop += Math.max((pLo & GENERAL_LO) ? gbW(85) : 0, (pLo & TERMINAL_LO) ? gbW(99) : 0);

                    let alive = 0;
                    if (M5) {
                        if (noHonor) {
                            alive |= 1;
                            if ((fMustLo & ORPHAN_LO) === 0) alive |= 4;
                            if (suitCnt <= 1) alive |= 1024;
                            if ((fMustLo & ~EVEN_LO) === 0) alive |= 2048;
                        }
                        if (subInfo.minTri === 0 && pst.curCp === 0 && s.maxSeq[dpi] >= remM && ((pst.remP === 0 && pst.curHead === -1) || pLo !== 0)) alive |= 2;
                        if (jointFlags & DVD_F19) alive |= 8;
                        if (subInfo.minSeq === 0 && pst.curSeq === 0 && maxRemTri >= remM) alive |= 16;
                        if (suitCnt < 3) alive |= 32;
                        if (suitCnt <= 1) alive |= 128;
                        if ((fMustLo & ~SYMME_LO) === 0 && (fMustHi & ~SYMME_HI) === 0) alive |= 256;
                        if (jointFlags & DVD_F5) alive |= 512;
                        if ((fMustLo & ~ORPHAN_LO) === 0) alive |= 4096;
                    }
                    if ((fMayLo & SUIT0_LO) && (fMayLo & SUIT1_LO) && (fMayLo & SUIT2_LO) && (fMayHi & WIND_HI) && (fMayHi & DRAG_HI)) alive |= 64;

                    const bestBind = evalGBBestBind(subInfo, pst, s, dpi, pHi);
                    const ubDD = fourteen_type && (jointFlags & DVD_FDD) ? Math.max(noHonor && suitCnt <= 1 ? gbW(13) : 0, gbW(29)) : 0;
                    return ubTop + HUCHI_SUBSET_MAX[alive] + Math.max(pst.maxHog * w64 + bestBind, ubDD) <= gans.val;
                },
                (ots, ota, subots) => cal(ots, ota, subots, ck, ek, GBKernel),
                skipCm,
            );
            if (gans.val === 0 && nmp >= 5 && GBScoreArray[43] > 0) ((gans.val = GBScoreArray[43]), (gans.fan = [43]));
            postDebugInfo();
        }
        if (substeps[4] === -1 && setting[69]) {
            const maxWaitFanKD = allowWaitFan && !must_single_listen && (listen_cnt < 2 || setting[26]) ? Math.max(gbW(77), gbW(78), gbW(79)) : 0;
            const nmClosedKD = Math.floor((aids[0].length - 9) / 3);
            const w35 = gbW(35), w51 = gbW(51), w63 = gbW(63), w76 = gbW(76), w85 = gbW(85), w99 = gbW(99);
            let kpcMaxKD = null, baseConstKD = 0, M5KD = false;
            for (let i = 0; i < 6; ++i) {
                const perm = p[i];
                if (!perm) continue;
                const { ek, ck } = perm;
                if (!kpcMaxKD) {
                    M5KD = perm.nmp + aids[1].length + 3 >= 5;
                    const zimoKD = GBZimo(undefined, wt, { val: 0, fan: [] }, bless, M5KD && aids[1].length === ck, false).val;
                    baseConstKD = infov + maxWaitFanKD + w35 + zimoKD;
                    kpcMaxKD = buildKpcMax(ck, ek, nmClosedKD, false);
                }
                const other = [KnitDragonSave[i].slice(0, 3), KnitDragonSave[i].slice(3, 6), KnitDragonSave[i].slice(6, 9)];
                perm.search(
                    (subInfo, s) => (pst, dpi) => {
                        const remM = pst.remM, maxRemTri = Math.min(remM, s.maxTri[dpi]);
                        const fMayHi = subInfo.mayHi | pst.curHi | s.mayHi[dpi];
                        const noHonor = ((subInfo.mustCat | pst.curCat | s.mustCat[dpi]) & 8) === 0;
                        const pLo = pst.curHead >= 0 ? TILE_LO[pst.curHead] : s.pairLo[dpi];
                        const pHi = pst.curHead >= 0 ? TILE_HI[pst.curHead] : s.pairHi[dpi];
                        const ubPair = Math.max((pLo & GENERAL_LO) ? w85 : 0, (pLo & TERMINAL_LO) ? w99 : 0);
                        const can51 = (fMayHi & WIND_HI) !== 0 && (fMayHi & DRAG_HI) !== 0;
                        const can63 = M5KD && noHonor && subInfo.minTri === 0 && pst.curCp === 0 && s.maxSeq[dpi] >= remM && ((pst.remP === 0 && pst.curHead === -1) || pLo !== 0);
                        const ubHuchi = Math.max(can51 ? w51 : 0, can63 ? w63 : 0, M5KD && noHonor ? w76 : 0);
                        return baseConstKD + kpcMaxKD[pst.curCp + maxRemTri] + ubPair + ubHuchi + pst.maxHog * w64 + evalGBBestBind(subInfo, pst, s, dpi, pHi) <= gans.val;
                    },
                    (ots, ota, subots) => cal(ots, ota, subots, ck, ek, GBKnitDragon, other),
                    skipCm,
                );
                postDebugInfo();
            }
        }
        return gans;
    }
    let gans = null;
    for (const w of wints) {
        const ans = GBScoreByWint(w);
        if (gans === null || (wint_mode === 2 ? ans.val < gans.val : ans.val > gans.val)) gans = ans;
    }
    (seqsave.clear(), trisave.clear());
    filter_cnt = 0;
    const flStats = getFlowerStats(aids[2]);
    const sw = mw - 27;
    const w100 = Math.max(0, GBScoreArray[100] ?? 0);
    const w102 = Math.max(0, GBScoreArray[102] ?? 0);
    const w103 = Math.max(0, GBScoreArray[103] ?? 0);
    const w104 = Math.max(0, GBScoreArray[104] ?? 0);
    const extraK = [];
    if (w100 > 0) {
        if (setting[0] > gans.val) extraK.push(Math.ceil((setting[0] - gans.val) / w100));
        if (setting[38] >= 0 && setting[38] > gans.val) {
            extraK.push(Math.floor((setting[38] - gans.val) / w100), Math.ceil((setting[38] - gans.val) / w100));
        }
    }
    let bestGBFl = null;
    visitFlowerCandidates(flStats.cnt, flStats.jokers, sw, extraK, (nA, nB, maxS) => {
        const k = w100 > 0 ? Math.min(nA, nB) : 0;
        const flMin = k * w100;
        const flNonMin = (w102 > 0 ? nB * w102 : 0) + (w103 > 0 ? nA * w103 : 0) + (w104 > 0 ? maxS * w104 : 0);
        const ok = gans.val + flMin >= setting[0] ? 1 : 0;
        const cappedMin = setting[38] >= 0 ? Math.min(setting[38], gans.val + flMin) : gans.val + flMin;
        const eff = cappedMin + flNonMin;
        const tot = gans.val + flMin + flNonMin;
        if (!bestGBFl || ok > bestGBFl.ok || (ok === bestGBFl.ok && (eff > bestGBFl.eff || (eff === bestGBFl.eff && tot > bestGBFl.tot)))) {
            bestGBFl = { ok, eff, tot, k, nA, nB, maxS };
        }
    });
    let flNonMin = aids[2].length;
    let flMin = 0;
    const flFan = Array(aids[2].length).fill(81);
    const addBonus = (id, n = 1, countMin = false) => {
        if (!(GBScoreArray[id] > 0) || n <= 0) return;
        const v = GBScoreArray[id] * n;
        if (countMin) flMin += v;
        else flNonMin += v;
        flFan.push(...Array(n).fill(id));
    };
    addBonus(100, bestGBFl.k, true);
    addBonus(102, bestGBFl.nB);
    addBonus(103, bestGBFl.nA);
    addBonus(104, bestGBFl.maxS);
    if (m > 0 && isNoJoker(tiles) && aids[1].every((meld) => meld.every((t) => t.id < 42 || t.id >= 50))) addBonus(106);
    let basept = (setting[38] >= 0 ? Math.min(setting[38], gans.val + flMin) : gans.val + flMin) + flNonMin;
    ((gans.val += flMin + flNonMin), gans.fan.push(...flFan));
    const capped = gans.val > basept;
    if (setting[39] && wt) basept = Math.ceil(basept / 3);
    let settleItems = wt
        ? [
              { labelKey: "winner", parts: [{ amt: `+${(basept + setting[37]) * 3}` }], cls: "plus" },
              { labelKey: "other_player", parts: [{ amt: `-${basept + setting[37]}` }], cls: "minus" },
          ]
        : [
              { labelKey: "winner", parts: [{ amt: `+${basept + setting[37] * 3}` }], cls: "plus" },
              { labelKey: "loser", parts: [{ amt: `-${basept + setting[37]}` }], cls: "minus" },
              { labelKey: "observer", parts: [{ amt: `-${setting[37]}` }], cls: "minus" },
          ];
    if (setting[59])
        if (wt)
            settleItems = mw === 27
                ? [
                      { labelKey: "winner", parts: [{ amt: `+${(basept * 2 + setting[37]) * 3}` }], cls: "plus" },
                      { labelKey: "other_player", parts: [{ amt: `-${basept * 2 + setting[37]}` }], cls: "minus" },
                  ]
                : [
                      { labelKey: "winner", parts: [{ amt: `+${basept * 4 + setting[37] * 3}` }], cls: "plus" },
                      {
                          labelKey: "other_player",
                          parts: [
                              { amt: `-${basept * 2 + setting[37]}`, subKey: "note_dealer" },
                              { amt: `-${basept + setting[37]}`, subKey: "note_non_dealer" },
                          ],
                          cls: "minus",
                      },
                  ];
        else if (mw === 27 || (!wt && info.includes(-1)))
            settleItems = [
                { labelKey: "winner", parts: [{ amt: `+${basept * 2 + setting[37] * 3}` }], cls: "plus" },
                { labelKey: "loser", parts: [{ amt: `-${basept * 2 + setting[37]}` }], cls: "minus" },
                { labelKey: "observer", parts: [{ amt: `-${setting[37]}` }], cls: "minus" },
            ];
    const pureFlWin = m === 0 && bestGBFl.k >= 1;
    const hasWin = m > 0 || pureFlWin;
    const wrongWin = !hasWin || gans.val < setting[0] + flNonMin;
    const rows = GBFanRows(gans.fan);
    const data = {
        kind: "gb-score",
        isPreview: false,
        capped: hasWin && capped,
        wrongWin,
        noHand: !hasWin,
        total: gans.val,
        rows,
        settle: wrongWin ? null : settleItems,
    };
    return { data };
}
function JPScore(aids, tiles, substeps, gw, mw, tsumo, info, setting, wintMode, opts = {}) {
    const { report = true, onProgress = null, honba = 0 } = opts;
    const [saved71, saved71_1] = [JPScoreArray0[71], JPScoreArray1[71]];
    function JPGetFanEntry(mq, i) {
        const JPScoreArray = mq ? JPScoreArray0 : JPScoreArray1;
        if (i >= JPScoreArray.length) return { fanVal: 1, yakumanMult: 0 };
        const s = JPScoreArray[i];
        return s < 0 ? { fanVal: 0, yakumanMult: -s } : { fanVal: s, yakumanMult: 0 };
    }
    function JPGetFuKeys(i) {
        if (i === 21) return ["JP_YAKUNAME_36"];
        if (i === 22) return ["JP_YAKUNAME_31"];
        if (i >= 8) return [`JP_FUNAME_${i}`];
        return [i & 1 ? "JP_FUNAME_0_1" : "JP_FUNAME_0_0", i & 2 ? "JP_FUNAME_1_1" : "JP_FUNAME_1_0", i & 4 ? "JP_FUNAME_2_1" : "JP_FUNAME_2_0"];
    }
    function JPFanFuData(fan, fus, mq, d, u, aka, nuki = 0, north = 0) {
        let fans = JPFanArray(fan);
        fans.push(d, u, aka, nuki, north);
        const yakuRows = [];
        for (let i = 0; i < JPPrintSeq.length; ++i) {
            const id = JPPrintSeq[i];
            if (!fans[id]) continue;
            const entry = JPGetFanEntry(mq, id);
            const nameKey = id === 70 && setting[55] ? "JP_YAKUNAME_70_EX" : `JP_YAKUNAME_${id}`;
            yakuRows.push({ id, nameKey, ...entry, count: fans[id], isBonus: id >= 96 });
        }
        const fuRows = fus.map((i) => ({ fuId: i, nameKeys: JPGetFuKeys(i), val: JPFuArray[i] }));
        return { yakuRows, fuRows };
    }
    function JPFanArray(fan) {
        let fans = new Array(96).fill(0);
        for (let i = 0; i < fan.length; ++i) if (fan[i] > 0) ++fans[fan[i]];
        return fans;
    }
    let base_infoans = { ...eans_jp, fan: [], delete: 0 };
    let riichi = false;
    function getSpecial(f) {
        let aka = 0;
        for (let i = 0; i < aids[0].length; ++i) if (f(aids[0][i])) ++aka;
        for (let i = 0; i < aids[1].length; ++i) for (let j = 0; j < aids[1][i].length; ++j) if (f(aids[1][i][j])) ++aka;
        for (let i = 0; i < aids[2].length; ++i) if (f(aids[2][i])) ++aka;
        return aka;
    }
    let aka = getSpecial((x) => x.sp);
    let north = setting[49] && setting[53] ? getSpecial((x) => x.id === 30) : 0;
    let nukicnt = aids[2].length;
    const guse = setting[49] ? guse3p : guseall;
    const p = MeldsPermutation(aids, undefined, undefined, undefined, guse);
    const nmp = Math.ceil(aids[0].length / 3) + aids[1].length;
    const init_mq = nmp >= 5 && p.ck === aids[1].length;
    const infoupdate = (id) => JPUpdateFan(base_infoans, setting, id, 1, init_mq);
    let renhou = 0;
    if (info.includes(32))
        if (tsumo)
            if (mw === 27) infoupdate(32);
            else infoupdate(33);
        else {
            renhou = JPGetFanValue(30, init_mq);
            if (renhou && !(renhou > 0 && setting[39])) infoupdate(30);
        }
    const has66 = Boolean(JPGetFanValue(66, init_mq) && info.includes(16) && info.includes(13) && infoupdate(66));
    if (has66) riichi = true;
    const openRiichi = JPScoreArray0[71];
    let has71 = false;
    if (setting[46] && openRiichi && info.includes(71) && info.includes(-71) && !tsumo) {
        if (JPCap && JPCap.yakumanHan > 0) {
            JPScoreArray0[71] = JPScoreArray1[71] = JPCap.yakumanHan;
            has71 = Boolean(infoupdate(71));
        } else if (!JPCap || JPCap.yakumanBase > 0) {
            JPScoreArray0[71] = JPScoreArray1[71] = Math.min(-1, openRiichi);
            has71 = Boolean(infoupdate(71));
        }
    }
    if (has71) riichi = true;
    function canBeFixWin(t, wint) {
        if (wint === undefined) return false;
        return [t, JokerA[t], JokerB[t], JokerC].includes(wint);
    }
    if (!base_infoans.yakuman) {
        if (info.includes(16)) ((!has66 && infoupdate(16)), (riichi = true), !has71 && openRiichi > 0 && (JPScoreArray0[71] = JPScoreArray1[71] = setting[59] === 2 ? openRiichi : Math.max(0, openRiichi - Math.max(0, JPGetFanValue(1, init_mq)))));
        if (!has71 && openRiichi && info.includes(71)) (infoupdate(71), (riichi = true));
        if (!riichi && info.includes(1)) (infoupdate(1), (riichi = true));
        if (riichi && info.includes(3)) {
            const v3 = JPGetFanValue(3, init_mq);
            if (infoupdate(3) && v3 > 0 && !setting[13]) base_infoans.delete += v3;
        }
        if (info.includes(12) && tsumo) infoupdate(12);
        else if (!has66 && info.includes(13))
            if (tsumo) infoupdate(13);
            else infoupdate(14);
        if (info.includes(15) && !tsumo) infoupdate(15);
        if (JPGetFanValue(60, init_mq) && info.includes(60) && !tsumo) infoupdate(60);
        if (JPGetFanValue(61, init_mq) && info.includes(61) && !tsumo) infoupdate(61);
        if (!base_infoans.yakuman) {
            base_infoans.doraBase = aka + north + nukicnt;
            base_infoans.valfan += base_infoans.doraBase;
            base_infoans.delete += setting[12] ? 0 : base_infoans.doraBase;
        }
    }
    // 和牌張候選：0 = 取最右側(最後一張)，3 = 取最左側(第一張)，1 = 遍歷取最大值，2 = 遍歷取最小值(防止選手迷惑和牌張犯規)
    // 僅自摸(tsumo)且非聽牌試算(report)時才考慮 wint mode，點和時和牌張明確來自點炮張，不考慮迷惑情況
    const { mode: wint_mode, wints } = resolveWinTiles(aids, report, tsumo, wintMode);
    const allowNormalForm = !setting[58] && JPFuArray[8] > 0;
    let [cm, m] = [0, 0];
    if (substeps[0] === -1 && allowNormalForm) m += p.nots * p.nsubots;
    if (substeps[1] === -1 && JPFuArray[10] > 0) ++m;
    if (substeps[2] === -1 && !setting[58] && JPFuArray[21] > 0) ++m;
    m *= wints.length;
    let mq = nmp >= 5 && aids[1].length === 0;
    const nukis = getTiles(aids[2]);
    let [doras, uras] = [getTiles(aids[3]), getTiles(riichi ? aids[4] : [])];
    doras = doras.map((_, i) => doras[getDoraPointer(i)]);
    uras = uras.map((_, i) => uras[getDoraPointer(i)]);
    let [df, uf] = [doras[50], uras[50]];
    for (let i = 34; i < 42; ++i) ((df += doras[i]), (uf += uras[i]));
    for (let i = 34; i < 42; ++i) [doras[i], uras[i]] = [df, uf];
    [doras[50], uras[50]] = [df, uf];
    if (setting[49]) {
        [doras[8], uras[8]] = [doras[1], uras[1]];
        for (let i = 1; i < 8; ++i) (([doras[i], uras[i]] = [-Infinity, -Infinity]), (nukis[i] = 0));
    }
    const st = new Date();
    function buildJPData(ans, isPreview = false) {
        const [a, no, nk] = ans.yakuman || ans.fix ? [0, 0, 0] : [aka, north, nukicnt];
        const [score, exParts] = JPScoreCal(getJPAnsExactBase(ans), setting[45], setting[15], tsumo, mw === 27, setting[49] ? [setting[50], setting[51]] : undefined, honba);
        const yakuAri = ansYakuAri(ans);
        const { yakuRows, fuRows } = JPFanFuData(ans.fan, ans.fus, init_mq, ans.dora ?? 0, ans.ura ?? 0, a, nk, no);
        return {
            kind: "jp-score",
            isPreview,
            wrongWin: ans === eans_jp,
            noYaku: ans !== eans_jp && !yakuAri,
            yakuman: ans.yakuman,
            titleKey: ans.yakuman ? "" : (ans.print || ""),
            valfan: ans.valfan,
            valfus: ans.valfus,
            yakuRows,
            fuRows,
            score: String(score),
            exParts: tsumo ? exParts : null,
        };
    }
    let outerGans = null;
    const postDebugInfo = (curAns, always = false) => {
        if (!onProgress || m <= 0 || cm <= 0 || (!report && !always)) return;
        if (!report || (wint_mode === 2 && wints.length > 1)) return onProgress(st, m, cm, null);
        const best = outerGans && compareJPAns(outerGans, curAns, 1) ? outerGans : curAns;
        onProgress(st, m, cm, best && best !== eans_jp ? buildJPData(best, true) : null);
    };
    function ansYakuAri(ans) {
        let limit = setting[0];
        if (!ans.yakuman && setting[11]) {
            const cyHan = getCountedYakumanHan(setting);
            if (cyHan <= 0) return false;
            limit = Math.max(limit, cyHan);
        }
        return ans.yakuman || ans.valfan - (ans.fix ? 0 : (setting[12] ? 0 : ans.dora) + ans.ura + (ans.infoDel ?? base_infoans.delete)) >= limit;
    }
    function compareJPAns(a, b, mode) {
        if (!b) return true;
        const yakuA = ansYakuAri(a), yakuB = ansYakuAri(b);
        if (mode === 2) {
            if (!yakuA && yakuB) return true;
            if (yakuA && !yakuB) return false;
            if (a.val < b.val) return true;
            if (a.val > b.val) return false;
            if (a.yakuman < b.yakuman) return true;
            if (a.yakuman > b.yakuman) return false;
            if (a.realyakuman < b.realyakuman) return true;
            if (a.realyakuman > b.realyakuman) return false;
            if (a.valfan < b.valfan) return true;
            if (a.valfan > b.valfan) return false;
            if (a.realfus < b.realfus) return true;
            return false;
        } else {
            if (yakuA && !yakuB) return true;
            if (!yakuA && yakuB) return false;
            if (a.val > b.val) return true;
            if (a.val < b.val) return false;
            if (a.yakuman > b.yakuman) return true;
            if (a.yakuman < b.yakuman) return false;
            if (a.realyakuman > b.realyakuman) return true;
            if (a.realyakuman < b.realyakuman) return false;
            if (a.valfan > b.valfan) return true;
            if (a.valfan < b.valfan) return false;
            if (a.realfus > b.realfus) return true;
            return false;
        }
    }
    const duConcrete = Int32Array.from({ length: sizeUT }, (_, t) => (doras[t] > 0 ? doras[t] : 0) + (uras[t] > 0 ? uras[t] : 0));
    let nukiDoraConst = 0, nukiFlowers = nukis[50] || 0, indJokers = 0;
    for (let t = 0; t < sizeUT; ++t) if (nukis[t]) nukiDoraConst += nukis[t] * duConcrete[t];
    for (let t = 34; t < 42; ++t) nukiFlowers += nukis[t];
    if (nukiFlowers) nukiDoraConst += nukiFlowers * ((doras[50] > 0 ? doras[50] : 0) + (uras[50] > 0 ? uras[50] : 0));
    for (let k = 42; k < 50; ++k) {
        if (nukis[k]) {
            const [jd, ju] = getConcreteNukiJokerDoras(nukis, doras, uras);
            nukiDoraConst += Math.max(0, jd + ju);
            break;
        }
    }
    for (let k = 42; k < 50; ++k) indJokers += (doras[k] > 0 ? doras[k] : 0) + (uras[k] > 0 ? uras[k] : 0);
    const headFuTable = Int32Array.from({ length: sizeUT }, (_, h) => jpHeadFu(h, gw, mw, setting));
    const headFuCandidates = [...new Set([gw, mw, 31, 32, 33])].filter((t) => t >= 0 && t < sizeUT && headFuTable[t] > 0);
    const closedTriFu0 = !tsumo ? Math.max(0, JPFuArray[0], JPFuArray[2]) : Math.max(0, JPFuArray[2]);
    const closedTriFu1 = !tsumo ? Math.max(0, JPFuArray[1], JPFuArray[3]) : Math.max(0, JPFuArray[3]);
    const closedTriFuMaxAll = Math.max(closedTriFu0, closedTriFu1);
    const doraUBMap = new WeakMap(), jpSubUBMap = new WeakMap();
    const capTiers = getJPCapTiers(setting), capBaseHan = JPCap ? JPCap.baseHan : 2, capYmBase = JPCap ? JPCap.yakumanBase : 8000;
    let totalSubCards = 0;
    for (let i = 0; i < aids[1].length; ++i) totalSubCards += aids[1][i].length === 4 ? 4 : 3;

    function getJPSubSlotUB(perm) {
        let res = jpSubUBMap.get(perm.submeld);
        if (res) return res;
        const S = perm.submeld.length, sufFu = Array(S), sufDora = Array(S);
        for (let i = 0; i < S; ++i) {
            const alts = perm.submeld[i], K = alts.length, isCk = aids[1][i].type % 4 === 0;
            const sf = (sufFu[i] = new Int32Array(K)), sd = (sufDora[i] = new Int32Array(K));
            for (let q = K - 1; q >= 0; --q) {
                const m = alts[q], fi = jpOpenMeldFuIdx(m, isCk);
                const fu = fi >= 0 ? JPFuArray[fi] : 0, dr = jpMeldDora(m, duConcrete);
                sf[q] = q + 1 < K && sf[q + 1] > fu ? sf[q + 1] : fu;
                sd[q] = q + 1 < K && sd[q + 1] > dr ? sd[q + 1] : dr;
            }
        }
        res = { sufFu, sufDora };
        jpSubUBMap.set(perm.submeld, res);
        return res;
    }

    function makeJPFuBounder(perm, subInfo, s, mqLocal, M5Local) {
        const baseFu = mqLocal && !tsumo && JPFuArray[9] > 0 ? JPFuArray[9] : JPFuArray[8];
        const { sufFu } = getJPSubSlotUB(perm), S = perm.submeld.length;
        const hasChinitsuFu = JPFuArray[22] > 0 && M5Local && JPGetFanValue(31, mqLocal) !== 0;
        let cachedVer = -1, ubOpenFu = 0;
        return (pst, dpi, noHonor, suitCnt, pLo, pHi) => {
            if (subInfo.ver !== cachedVer) {
                cachedVer = subInfo.ver;
                ubOpenFu = 0;
                const k = subInfo.k, subots = subInfo.subots, minQs = subInfo.minQs;
                for (let i = 0; i < k; ++i) {
                    const fi = jpOpenMeldFuIdx(subots[i], aids[1][i].type % 4 === 0);
                    if (fi >= 0) ubOpenFu += JPFuArray[fi];
                }
                for (let i = k; i < S; ++i) ubOpenFu += sufFu[i][minQs[i]];
            }
            const remM = pst.remM, maxTriLeft = Math.min(remM, s.maxTri[dpi]), maxSeqLeft = Math.min(remM, s.maxSeq[dpi]);
            let curClosedFu = 0;
            for (let q = 0; q < pst.msze; ++q) {
                const m = pst.melds[q];
                if (m.length === 1) curClosedFu += OrphanArray[m[0]] ? closedTriFu1 : closedTriFu0;
            }
            const hasYaoMay = (s.mayLo[dpi] & ORPHAN_LO) !== 0 || s.mayHi[dpi] !== 0;
            const remClosedFu = maxTriLeft * (hasYaoMay ? closedTriFuMaxAll : closedTriFu0);
            let headFu = 0;
            if (pst.curHead >= 0) headFu = headFuTable[pst.curHead];
            else {
                for (let q = 0; q < headFuCandidates.length; ++q) {
                    const h = headFuCandidates[q];
                    if ((h < 27 ? pLo & TILE_LO[h] : pHi & TILE_HI[h]) && headFuTable[h] > headFu) headFu = headFuTable[h];
                }
            }
            const waitTsumoFu = ((pLo | pHi) !== 0 || pst.curSeq + maxSeqLeft > 0 ? 2 : 0) + (tsumo ? 2 : 0);
            let rawFu = baseFu + ubOpenFu + curClosedFu + remClosedFu + headFu + waitTsumoFu;
            if (!setting[25] && !mqLocal) rawFu = rawFu <= JPFuArray[8] ? rawFu + 2 : Math.max(rawFu, JPFuArray[8] + 2);
            let valfus = setting[14] ? Math.ceil(rawFu / 10) * 10 : rawFu, realfus = rawFu;
            if (hasChinitsuFu && noHonor && suitCnt <= 1) ((valfus += JPFuArray[22]), (realfus += JPFuArray[22]));
            return [valfus, realfus];
        };
    }

    function JPScoreByWint(wint) {
        let gans = eans_jp;
        let infoans = ansCopy(base_infoans);
        function updateAns(ans) {
            if (compareJPAns(ans, gans, 1)) gans = ans;
        }
        const tickProgress = makeProgressTicker(onProgress ? () => postDebugInfo(gans, true) : null);
        function cal(ots, ota, subots, ck, ek) {
            updateAns(JPKernel([...ots, ...subots], infoans, gans, aids, ck, ek, gw, mw, tsumo, tiles, ota, doras, uras, nukis, setting, wint));
            ++cm;
            tickProgress();
        }

        function normalSearch(substeps, p, wint) {
            if (substeps[1] === -1 && JPFuArray[10] > 0) {
                updateAns(JP7Pairs(aids[0], infoans, tsumo, doras, uras, nukis, setting));
                ++cm;
                postDebugInfo(gans);
            }
            if (substeps[2] === -1 && !setting[58] && JPFuArray[21] > 0) {
                let tcp = getTileBuf(tiles, 0);
                if (wint !== undefined) --tcp[wint];
                let listen_13 = JPGetFanValue(37, true) !== 0;
                for (let i = 0; listen_13 && i < Orphan13Array.length; ++i) {
                    const rid = getRealId(tcp, Orphan13Array[i]);
                    if (rid === -1) listen_13 = false;
                    else --tcp[rid];
                }
                let kksans = { ...infoans, fan: infoans.fan.slice() };
                const hitKks = (id) => (JPGetFanValue(id, true) !== 0 ? (JPUpdateFan(kksans, setting, id), true) : false);
                const has36 = (listen_13 && hitKks(37)) || hitKks(36);
                if (!has36) {
                    if (!hitKks(25)) hitKks(24);
                    if (!setting[42] && !setting[43]) hitKks(67);
                }
                if (tsumo) JPUpdateFan(kksans, setting, 2);
                const kfu = JPFuArray[21];
                if (kksans.yakuman > 0) updateAns(getJPAnsUnion(setting, kksans, [21], kfu, kfu));
                else {
                    let [gd, gu] = [0, 0];
                    let vaildora = nukis.slice();
                    for (let i = 0; i < Orphan13Array.length; ++i) ++vaildora[Orphan13Array[i]];
                    const head = OrphanOutput(tiles).at(-1)[0];
                    for (let i = 0; i < Orphan13Array.length; ++i) {
                        if (!isJokerEqual(head, Orphan13Array[i])) continue;
                        ++vaildora[Orphan13Array[i]];
                        let [d, u] = getDoras(vaildora, doras, uras);
                        if (isBetterDU(d, u, gd, gu)) [gd, gu] = [d, u];
                        --vaildora[Orphan13Array[i]];
                    }
                    kksans.valfan += gd + gu;
                    updateAns(getJPAnsUnion(setting, kksans, [21], kfu, kfu, gd, gu));
                }
                ++cm;
                postDebugInfo(gans);
            }
            if (substeps[0] === -1 && allowNormalForm) {
                const { ek, ck } = p;
                const kongs = ck + ek, M = p.nmp + aids[1].length, M5 = M >= 5;
                mq = M5 && ck === aids[1].length;
                const ymProf = JPMaxYakuman[mq ? 1 : 0], hanProf = JPMaxHan[mq ? 1 : 0];
                let wintLo = 0, wintHi = 0;
                if (wint >= 0 && wint < sizeUT) ((wintLo = TILE_LO[wint]), (wintHi = TILE_HI[wint]));
                else if (wint >= 42 && wint <= 49) {
                    const [wl, wr] = JokerRange[wint];
                    for (let x = wl; x < wr; ++x) ((wintLo |= TILE_LO[x]), (wintHi |= TILE_HI[x]));
                }
                let maxRemDora = null;
                p.search(
                    (subInfo, s) => {
                        if (!maxRemDora) {
                            maxRemDora = doraUBMap.get(p.dvd);
                            if (!maxRemDora) {
                                maxRemDora = buildDvdDoraUB(p.dvd, duConcrete);
                                doraUBMap.set(p.dvd, maxRemDora);
                            }
                        }
                        const { sufDora } = getJPSubSlotUB(p), S = p.submeld.length;
                        const constDoraBase = nukiDoraConst + indJokers * (aids[0].length + totalSubCards + nukicnt);
                        const boundFu = makeJPFuBounder(p, subInfo, s, mq, M5);
                        const ubAns = { val: 0, yakuman: 0, realyakuman: 0, valfan: 0, dora: 0, ura: 0, valfus: 0, realfus: 0, fix: false };
                        let cachedDoraVer = -1, ubFixedDora = constDoraBase;
                        return (pst, dpi) => {
                            if (gans === eans_jp) return false;
                            const mustCat = subInfo.mustCat | pst.curCat | s.mustCat[dpi];
                            const noHonor = (mustCat & 8) === 0, suitCnt = POP3[mustCat & 7];
                            const pLo = pst.curHead >= 0 ? TILE_LO[pst.curHead] : s.pairLo[dpi];
                            const pHi = pst.curHead >= 0 ? TILE_HI[pst.curHead] : s.pairHi[dpi];
                            let ubFuPair = null;

                            if (setting[46] && capYmBase > 0) {
                                const remSumYm = predictJPTreeYaku(ymProf, true, setting, M5, mq, tsumo, aids, ck, kongs, subInfo, pst, s, dpi, gw, mw, wintLo, wintHi);
                                const ubRealYm = infoans.realyakuman + remSumYm;
                                const ubYm = setting[2]
                                    ? infoans.yakuman + remSumYm
                                    : Math.max(infoans.yakuman, predictJPTreeYaku(ymProf, false, setting, M5, mq, tsumo, aids, ck, kongs, subInfo, pst, s, dpi, gw, mw, wintLo, wintHi));
                                if (ubYm > 0) {
                                    ubFuPair = boundFu(pst, dpi, noHonor, suitCnt, pLo, pHi);
                                    ubAns.yakuman = ubYm;
                                    ubAns.realyakuman = ubRealYm;
                                    ubAns.valfan = 0;
                                    ubAns.dora = 0;
                                    ubAns.valfus = ubFuPair[0];
                                    ubAns.realfus = ubFuPair[1];
                                    ubAns.val = capYmBase * ubYm;
                                    if (compareJPAns(ubAns, gans, 1)) return false;
                                }
                            }
                            if (infoans.yakuman === 0) {
                                if (subInfo.ver !== cachedDoraVer) {
                                    cachedDoraVer = subInfo.ver;
                                    let openDora = 0;
                                    const k = subInfo.k, subots = subInfo.subots, minQs = subInfo.minQs;
                                    for (let i = 0; i < k; ++i) openDora += jpMeldDora(subots[i], duConcrete);
                                    for (let i = k; i < S; ++i) openDora += sufDora[i][minQs[i]];
                                    ubFixedDora = constDoraBase + openDora;
                                }
                                const ubYakuHan = predictJPTreeYaku(hanProf, true, setting, M5, mq, tsumo, aids, ck, kongs, subInfo, pst, s, dpi, gw, mw, wintLo, wintHi);
                                let curClosedDora = 0;
                                for (let q = 0; q < pst.msze; ++q) curClosedDora += jpMeldDora(pst.melds[q], duConcrete);
                                const ubDora = ubFixedDora + curClosedDora + maxRemDora[dpi];
                                const ubTotalHan = infoans.valfan + ubYakuHan + ubDora;
                                if (!ubFuPair) ubFuPair = boundFu(pst, dpi, noHonor, suitCnt, pLo, pHi);
                                ubAns.yakuman = 0;
                                ubAns.realyakuman = 0;
                                ubAns.valfan = ubTotalHan;
                                ubAns.dora = ubDora;
                                ubAns.valfus = ubFuPair[0];
                                ubAns.realfus = ubFuPair[1];
                                ubAns.val = maxJPCapVal(capTiers, capBaseHan, ubTotalHan, ubFuPair[0]);
                                if (compareJPAns(ubAns, gans, 1)) return false;
                            }
                            return true;
                        };
                    },
                    (ots, ota, subots) => cal(ots, ota, subots, ck, ek),
                    (skipped) => {
                        cm += skipped;
                        tickProgress();
                    },
                );
                postDebugInfo(gans);
            }
        }
        function fixYakuSearch(fan, valfan, wint) {
            const allowNormal = substeps[0] === -1 && allowNormalForm;
            const allowPair7 = substeps[1] === -1 && JPFuArray[10] > 0;
            const allowKokushi = substeps[2] === -1 && !setting[58] && JPFuArray[21] > 0;
            if (!allowNormal && !allowPair7 && !allowKokushi) return;
            const kfu = JPFuArray[21];
            let [gf, gvf, grf] = allowKokushi ? [[21], kfu, kfu] : [[], 0, 0];
            function calfu(ots, ota, subots, ck, ek) {
                const mq = ots.length + subots.length >= 5 && subots.length === ck;
                let { listen_type, bilisten, valfus, fus } = JPGetFusMain([...ots, ...subots], aids, ck, gw, mw, tsumo, tiles, ota, setting, mq, wint);
                let realfus = 0;
                ({ valfus, fus, realfus } = JPGetFusRemain(1, undefined, tsumo, fus, valfus, listen_type, bilisten, setting, mq));
                if (realfus > grf) ((gf = fus), (gvf = valfus), (grf = realfus));
            }
            if (allowNormal) {
                const { ck, ek } = p;
                const M = p.nmp + aids[1].length, M5 = M >= 5, mqFix = M5 && aids[1].length === ck;
                p.search(
                    (subInfo, s) => {
                        const boundFu = makeJPFuBounder(p, subInfo, s, mqFix, false);
                        return (pst, dpi) => {
                            if (grf === 0) return false;
                            const pLo = pst.curHead >= 0 ? TILE_LO[pst.curHead] : s.pairLo[dpi];
                            const pHi = pst.curHead >= 0 ? TILE_HI[pst.curHead] : s.pairHi[dpi];
                            const [, ubRealfus] = boundFu(pst, dpi, false, 3, pLo, pHi);
                            return ubRealfus <= grf;
                        };
                    },
                    (ots, ota, subots) => calfu(ots, ota, subots, ck, ek),
                );
            }
            if (allowPair7) {
                const sf = JPFuArray[10];
                if (grf === 0 || sf >= gvf) ((gvf = grf = sf), (gf = [10]));
            }
            const ans = getJPAns(setting, [fan], valfan, 0, 0, gf, gvf, grf);
            ans.fix = true;
            updateAns(ans);
        }
        function fixWinTileSearch(t, sf, tf, wint) {
            const saved = ansCopy(infoans);
            const i = infoans.fan.findIndex((e) => e === sf);
            if (i !== -1) (infoans.fan.splice(i, 1), (infoans.valfan -= JPGetFanValue(sf, init_mq)));
            if (JPUpdateFan(infoans, setting, tf, 1, init_mq)) {
                const s = wint;
                (--tiles[s], ++tiles[t]);
                let idx = aids[0].findLastIndex((a) => a.id === s);
                if (idx !== -1) aids[0][idx].id = t;
                normalSearch(getJPSubsteps(tiles, aids[0].length, aids[1].length, guse), MeldsPermutation(aids, undefined, undefined, undefined, guse), t);
                if (idx !== -1) aids[0][idx].id = s;
                (++tiles[s], --tiles[t]);
            }
            Object.assign(infoans, saved);
        }
        let searchList = [() => normalSearch(substeps, p, wint)];
        if (!tsumo && renhou > 0 && setting[39]) searchList.push(() => fixYakuSearch(30, renhou, wint));
        if (!base_infoans.yakuman) {
            if (info.includes(12) && tsumo && JPGetFanValue(64, init_mq) && canBeFixWin(13, wint)) searchList.push(() => fixWinTileSearch(13, 12, 64, wint));
            if (info.includes(13) && tsumo && JPGetFanValue(62, init_mq) && canBeFixWin(9, wint)) searchList.push(() => fixWinTileSearch(9, 13, 62, wint));
            if (info.includes(13) && !tsumo && JPGetFanValue(63, init_mq) && canBeFixWin(17, wint)) searchList.push(() => fixWinTileSearch(17, 14, 63, wint));
            if (info.includes(15) && !tsumo && JPGetFanValue(65, init_mq) && canBeFixWin(19, wint)) searchList.push(() => fixWinTileSearch(19, 15, 65, wint));
        }
        searchList.forEach((f) => f());
        return gans;
    }
    for (const w of wints) {
        const ans = JPScoreByWint(w);
        if (compareJPAns(ans, outerGans, wint_mode)) outerGans = ans;
    }
    const gans = outerGans ?? eans_jp;
    if (gans.yakuman || gans.fix) aka = north = nukicnt = 0;
    const data = buildJPData(gans, false);
    let audio = [];
    const vf = JPFanArray(gans.fan);
    for (let i = 0; i < JPPrintSeq.length; ++i)
        if (vf[JPPrintSeq[i]])
            switch (JPPrintSeq[i]) {
                case 6:
                    audio.push(`JP_W${mw}.mp3`);
                    break;
                case 5:
                    if (gw === mw) audio.push(`JP_WD${gw}.mp3`);
                    else if (gw >= 27 && gw <= 30) audio.push(`JP_W${gw}.mp3`);
                    break;
                case 70:
                    if (setting[55]) audio.push(`JP_70_EX.mp3`);
                    else audio.push(`JP_70.mp3`);
                    break;
                case 71:
                    if (JPScoreArray0[71] < 0) audio.push(`JP_71_EX.mp3`);
                    else audio.push(`JP_71.mp3`);
                    break;
                case 72:
                case 73:
                    break;
                default:
                    audio.push(`JP_${JPPrintSeq[i]}.mp3`);
            }
    [gans.dora ?? 0, aka, north, nukicnt, gans.ura ?? 0].forEach((d) => {
        if (d <= 0) return;
        if (d >= 13) audio.push(`JP_DI.mp3`);
        else audio.push(`JP_D${d}.mp3`);
    });
    audio.push(300);
    if (gans.yakuman > 6) audio.push(`JP_Y1.mp3`);
    else if (gans.yakuman > 0) audio.push(`JP_Y${gans.yakuman}.mp3`);
    else if (gans.print) audio.push(`JP_${gans.print}.mp3`);
    ((JPScoreArray0[71] = saved71), (JPScoreArray1[71] = saved71_1));
    return { audio, data };
}
function getJPAnsExactBase(gans) {
    if (gans === eans_jp || gans.print) return BigInt(Math.round(gans.val));
    const baseHan = JPCap ? JPCap.baseHan : 2;
    if (gans.yakuman > 0) {
        const yakumanBase = JPCap ? JPCap.yakumanBase : 8000;
        return BigInt(yakumanBase) * BigInt(gans.yakuman);
    }
    return BigInt(gans.valfus) << BigInt(baseHan + gans.valfan);
}
function JPScoreCal(base, sbase, spt, tsumo, oya, s3p = undefined, honba = 0) {
    base = typeof base === "bigint" ? base : BigInt(Math.round(base));
    if (sbase === 1) base = ((base + 5n) / 10n) * 10n;
    else if (sbase === 2) base = ((base + 99n) / 100n) * 100n;
    const hb = base > 0n && honba > 0 ? BigInt(Math.floor(honba)) : 0n;
    const fpt = spt
        ? (num, den = 1n) => ((num + 100n * den - 1n) / (100n * den)) * 100n
        : (num, den = 1n) => (num + den / 2n) / den;
    let [score, exParts] = [0n, null];
    function tsumopt(oyaAmt, koAmt, numko, f = (x) => x) {
        const addHb = 100n * hb;
        const fk = f(koAmt) + addHb;
        if (oyaAmt === undefined) return [fk * numko, { all: String(fk) }];
        const fo = f(oyaAmt) + addHb;
        if (fo === fk) return [fk * (numko + 1n), { all: String(fk) }];
        return [fo + fk * numko, { ko: String(fk), oya: String(fo) }];
    }
    if (s3p === undefined)
        if (tsumo) [score, exParts] = oya ? tsumopt(undefined, [base * 2n], 3n, ([n, d = 1n]) => fpt(n, d)) : tsumopt([base * 2n], [base], 2n, ([n, d = 1n]) => fpt(n, d));
        else score = (oya ? fpt(base * 6n) : fpt(base * 4n)) + 300n * hb;
    else if (tsumo) {
        let pt3 = [];
        switch (s3p[0]) {
            case 0:
            case 4:
                pt3 = oya ? [undefined, [base * 2n], 2n, ([n, d = 1n]) => fpt(n, d)] : [[base * 2n], [base], 1n, ([n, d = 1n]) => fpt(n, d)];
                break;
            case 1:
                pt3 = oya ? [undefined, fpt(base * 2n) + fpt(base), 2n] : [fpt(base * 2n) + fpt(base, 2n), fpt(base) + fpt(base, 2n), 1n];
                break;
            case 3:
                pt3 = oya ? [undefined, fpt(base * 2n) + fpt(base), 2n] : [fpt(base * 2n) + fpt(base), fpt(base), 1n];
                break;
            case 2:
                pt3 = oya ? [undefined, [base * 3n], 2n, ([n, d = 1n]) => fpt(n, d)] : [[base * 2n], [base * 2n], 1n, ([n, d = 1n]) => fpt(n, d)];
                break;
            case 5:
                pt3 = oya ? [undefined, [base * 3n], 2n, ([n, d = 1n]) => fpt(n, d)] : [[base * 5n, 2n], [base * 3n, 2n], 1n, ([n, d = 1n]) => fpt(n, d)];
                break;
            case 6:
                pt3 = oya ? [undefined, [base * 3n], 2n, ([n, d = 1n]) => fpt(n, d)] : [[base * 8n, 3n], [base * 4n, 3n], 1n, ([n, d = 1n]) => fpt(n, d)];
                break;
            case 8:
                pt3 = oya ? [undefined, [base * 3n], 2n, ([n, d = 1n]) => fpt(n, d)] : [[fpt(base * 4n) * 2n, 3n], [fpt(base * 4n), 3n], 1n, ([n, d = 1n]) => fpt(n, d)];
                break;
            case 7:
                pt3 = oya ? [undefined, [base * 3n], 2n, ([n, d = 1n]) => fpt(n, d)] : [[base * 3n], [base], 1n, ([n, d = 1n]) => fpt(n, d)];
                break;
        }
        if (s3p[1]) {
            const add1k = (x) => (Array.isArray(x) ? [x[0] + 1000n * (x[1] ?? 1n), x[1] ?? 1n] : x + 1000n);
            pt3[0] = pt3[0] !== undefined ? add1k(pt3[0]) : undefined;
            pt3[1] = add1k(pt3[1]);
        }
        [score, exParts] = tsumopt(...pt3);
    } else score = (oya ? (s3p[0] === 4 ? fpt(base * 4n) : fpt(base * 6n)) : s3p[0] === 4 ? fpt(base * 3n) : fpt(base * 4n)) + 200n * hb;
    return [score, exParts];
}
function SCScore(aids, tiles, substeps, tsumo, info, setting, opts = {}) {
    const { onProgress = null } = opts;
    info = tsumo ? info.filter((x) => ![9, 10].includes(x)) : info.filter((x) => x !== 8);
    let gans = SichuanZeroAns();
    let [cm, m] = [0, 0];
    const st = new Date();
    const postDebugInfo = () => {
        if (onProgress) onProgress(st, m, cm);
    };
    let ps = Array(3).fill(null);
    for (let i = 0; i < 3; ++i) {
        if (substeps[i][0] === -1) {
            ps[i] = MeldsPermutation(aids, undefined, undefined, undefined, guseque[i], false);
            const { nots, nsubots } = ps[i];
            m += nots * nsubots;
        }
        if (substeps[i][1] === -1) ++m;
    }
    const tickProgress = makeProgressTicker(onProgress ? postDebugInfo : null);
    function update(f) {
        const ans = f();
        if (ans.val > gans.val) gans = ans;
        ++cm;
        tickProgress();
    }
    function skipCm(skipped) {
        cm += skipped;
        tickProgress();
    }
    const isDealer = info.includes(-1);
    const scInfo = info.filter((x) => x >= 8 && x <= 11);
    if (info.includes(12)) scInfo.push(isDealer && tsumo > 0 ? 12 : 13);
    else if (info.includes(13)) scInfo.push(13);
    const scW = (id) => (SCScoreArray[id] > 0 ? SCScoreArray[id] : 0);
    let scFixedInfo = 0;
    for (let i = 0; i < scInfo.length; ++i) if (scInfo[i] >= 8 && scInfo[i] <= 13) scFixedInfo += scW(scInfo[i]);
    const sp = PairOutput(tiles).map((x) => x[0]);
    const rsp = (x) => [x, x];
    for (let i = 0; i < 3; ++i) {
        if (substeps[i][0] === -1) {
            const p = ps[i];
            const { ek, ck } = p;
            const baseFixed = scFixedInfo + (aids[0].length <= 2 ? scW(6) : 0) + (aids[1].length === ck ? scW(14) : 0) + (ck + ek) * scW(7);
            p.search(
                (subInfo, s) => (st, dpi) => {
                    const fMustLo = subInfo.mustLo | st.curLo | s.mustLo[dpi];
                    const mustCat = subInfo.mustCat | st.curCat | s.mustCat[dpi];
                    const remM = st.remM, noSeq = subInfo.minSeq === 0 && st.curSeq === 0 && s.maxTri[dpi] >= remM;
                    let ub = baseFixed + st.maxHog * scW(7);
                    if (POP3[mustCat & 7] <= 1) ub += scW(1);
                    if (noSeq) {
                        ub += scW(5);
                        if (setting[1] && (fMustLo & ~GENERAL_LO) === 0) ub += scW(2);
                    }
                    if (subInfo.flags & st.curFlags & s.flags[dpi] & DVD_FTERM) ub += scW(3);
                    if ((fMustLo & ORPHAN_LO) === 0) ub += scW(15);
                    return ub <= gans.val;
                },
                (ots, _ta, subots) => update(() => SichuanKernel([...ots, ...subots], false, aids, scInfo, ck, ek, setting)),
                skipCm,
            );
        }
        if (substeps[i][1] === -1) pairLeastProduct(sp, (sot) => update(() => SichuanKernel(sot.map(rsp), true, aids, scInfo, 0, 0, setting)), guseque[i]);
    }
    let [adjKeys, mfs] = [[], {}];
    const updateMainFan = (...args) => args.forEach((x) => ((mfs[x] = (mfs[x] ?? 0) + 1), --gans.fan[x]));
    if (gans.fan[2]) (adjKeys.push("SC_FAN_ADJ_2"), updateMainFan(2));
    else if (gans.fan[1]) (adjKeys.push("SC_FAN_ADJ_1"), updateMainFan(1));
    if (gans.fan[3]) (adjKeys.push("SC_FAN_ADJ_3"), updateMainFan(3));
    else if (gans.fan[4]) {
        if (gans.fan[7]) (adjKeys.push("SC_FAN_ADJ_6"), updateMainFan(7));
        (adjKeys.push("SC_FAN_ADJ_4"), updateMainFan(4));
    } else if (gans.fan[5])
        if (gans.fan[6])
            if (aids[1].filter((item) => item.length === 4).length >= 4) (adjKeys.push("SC_FAN_ADJ_9"), updateMainFan(5, 6, ...(SCScoreArray[7] > 0 ? [7, 7, 7, 7] : [])));
            else (adjKeys.push("SC_FAN_NAME_6"), updateMainFan(5, 6));
        else (adjKeys.push("SC_FAN_ADJ_5"), updateMainFan(5));
    const dataRows = [];
    if (adjKeys.length > 1 || adjKeys.includes("SC_FAN_ADJ_9")) {
        const mfe = Object.entries(mfs);
        const vmf = mfe.reduce((p, [x, cnt]) => (p += SCScoreArray[x] * cnt), 0);
        dataRows.push({ isMain: true, adjKeys, fan: vmf, mult: 1 << vmf });
        mfe.sort(([a], [b]) => a - b).forEach(([i, cnt]) => {
            const val = SCScoreArray[i] * cnt;
            dataRows.push({ isSub: true, fanId: +i, fan: val, mult: 1 << val });
        });
    } else Object.entries(mfs).forEach(([x, n]) => (gans.fan[x] += n));
    for (let i = 0; i < gans.fan.length; ++i)
        if (gans.fan[i]) {
            const val = SCScoreArray[i] * gans.fan[i];
            dataRows.push({ fanId: i, fan: val, mult: 1 << val });
        }
    if (tsumo && setting[11] === 1 && SCScoreArray[16] > 0) {
        dataRows.push({ fanId: 16, fan: SCScoreArray[16], mult: 1 << SCScoreArray[16] });
        gans.val += SCScoreArray[16];
    }
    let v = 1 << gans.val;
    let capped = false;
    if (gans.val >= 0 && setting[12] && gans.val > setting[0] && setting[0] >= 0) {
        capped = true;
        v = 1 << setting[0];
        if (setting[16] && setting[15] > 0) v += (gans.val - setting[0]) * setting[15];
    }
    if (tsumo && setting[11] === 2) ++v;
    const data = {
        kind: "sc-score",
        capped,
        totalFan: gans.val,
        rows: dataRows,
        pts: tsumo > 1 ? v * tsumo : v,
        perPlayer: tsumo > 1 ? v : null,
    };
    return { data };
}
function TWScore(aids, tiles, substeps, gw, mw, wt, info, setting, wintMode, opts = {}) {
    const { report = true, onProgress = null, renchan = 0 } = opts;
    const isDealer = info.includes(1);
    let renchanCnt = Math.max(0, Math.floor(renchan));
    for (let i = 0; i < info.length; ++i) if (info[i] === 2) ++renchanCnt;
    const seqIds = ArraySeq(1, TWScoreArray.length).sort((a, b) => TWScoreArray[b] - TWScoreArray[a] || a - b);
    function TWFanRows(fan) {
        const counts = new Array(TWScoreArray.length).fill(0);
        for (let i = 0; i < fan.length; ++i) ++counts[fan[i]];
        if (isDealer && renchanCnt > 0) {
            counts[2] += renchanCnt;
            counts[3] += renchanCnt;
        }
        const rows = [];
        for (const i of seqIds) if (counts[i] && TWScoreArray[i] > 0) {
            rows.push({ id: i, pts: TWScoreArray[i], count: counts[i] });
        }
        return rows;
    }
    const flStats = getFlowerStats(aids[2]);
    const sw = mw - 27;
    function solveTWFlowers(cnt, jokers, leadId = 0, minFull8 = 0, allow32 = true) {
        const w32 = allow32 ? Math.max(0, TWScoreArray[32] ?? 0) : 0;
        const wLead = leadId ? Math.max(0, TWScoreArray[leadId] ?? 0) : 0;
        const w19 = Math.max(0, TWScoreArray[19] ?? 0);
        const w9 = Math.max(0, TWScoreArray[9] ?? 0);
        const s2 = setting[2], s38 = !minFull8 && setting[38], anyFlMode = Boolean(setting[34]);
        const validSw = sw >= 0 && sw < 4;
        let totFl = jokers;
        for (let i = 0; i < 8; ++i) totFl += cnt[i];
        let best = null;
        visitFlowerCandidates(cnt, jokers, sw, [1], (nA, nB, maxS) => {
            const m8 = Math.min(nA, nB);
            const kLead = wLead > 0 && m8 >= 1 ? 1 : 0;
            const k32 = w32 > 0 ? m8 - kLead : 0;
            const k = kLead + k32;
            if (k < minFull8) return;
            const a = w19 > 0 ? nA - k : 0;
            const b = w19 > 0 ? nB - k : 0;
            const pos = w9 > 0
                ? (anyFlMode
                    ? totFl - 8 * kLead - (s38 ? 0 : 8 * k32) - (s2 ? 0 : 4 * (a + b))
                    : validSw ? maxS - 2 * kLead - (s38 ? 0 : 2 * k32) - (s2 ? 0 : a + b) : 0)
                : 0;
            const val = kLead * wLead + k32 * w32 + (a + b) * w19 + pos * w9;
            if (!best || val > best.val || (val === best.val && (k > best.k || (k === best.k && a + b > best.setCnt)))) {
                best = { val, k, kLead, k32, setCnt: a + b, pos };
            }
        });
        const ans = { val: 0, fan: [] };
        if (!best) return ans;
        if (best.kLead > 0) TWUpdateFan(ans, leadId, best.kLead);
        if (best.k32 > 0) TWUpdateFan(ans, 32, best.k32);
        if (best.setCnt > 0) TWUpdateFan(ans, 19, best.setCnt);
        if (best.pos > 0) TWUpdateFan(ans, 9, best.pos);
        return ans;
    }
    const dealerFixed = { val: 0, fan: [] };
    if (isDealer) {
        TWUpdateFan(dealerFixed, 1);
        if (renchanCnt > 0) {
            if (TWScoreArray[2] > 0) dealerFixed.val += TWScoreArray[2] * renchanCnt;
            if (TWScoreArray[3] > 0) dealerFixed.val += TWScoreArray[3] * renchanCnt;
        }
    }
    const canNormal = substeps[0] === -1;
    const isValidNicoPairs = ([, ...pairs]) =>
        setting[28] || !pairs.some((pr, i) => pr[0] < sizeUT && pairs.some((q, j) => j < i && q[0] === pr[0]));
    const nicoOts = TWScoreArray[37] > 0 && substeps[1] === -1 ? NiconicoOutput(tiles).filter(isValidNicoPairs) : [];
    const canNico = nicoOts.length > 0;
    if (!canNormal && !canNico) {
        const allowPure32 = Boolean(setting[36]);
        const leadId = wt ? 0 : 39;
        const canPureFull8 = leadId ? TWScoreArray[leadId] > 0 : allowPure32 && TWScoreArray[32] > 0;
        if (canPureFull8 && maxFlowerSets(flStats.cnt, flStats.jokers, 0, 8) >= 1) {
            const pureFl = solveTWFlowers(flStats.cnt, flStats.jokers, leadId, 1, allowPure32);
            if (info.includes(33)) TWUpdateFan(pureFl, 45);
            return { data: { kind: "tw-score", isPreview: false, noHand: true, total: pureFl.val + dealerFixed.val, rows: TWFanRows([...pureFl.fan, ...dealerFixed.fan]) } };
        }
        return { data: { kind: "tw-score", isPreview: false, wrongWin: true, noHand: true, total: 0, rows: [] } };
    }
    const allowHand32 = Boolean(setting[37]);
    const bestFl = solveTWFlowers(flStats.cnt, flStats.jokers, 0, 0, allowHand32);
    const canZeroFlForPinfu = Boolean(setting[9]) && !setting[34] && flStats.jokers > 0 && bestFl.val > 0 && TWScoreArray[17] > 0 && solveTWFlowers(flStats.cnt, 0, 0, 0, allowHand32).val === 0;
    const flVariants = canZeroFlForPinfu
        ? [
              { val: bestFl.val + dealerFixed.val, fan: [...bestFl.fan, ...dealerFixed.fan], hasScoringFlower: true },
              { val: dealerFixed.val, fan: dealerFixed.fan.slice(), hasScoringFlower: false },
          ]
        : [{ val: bestFl.val + dealerFixed.val, fan: [...bestFl.fan, ...dealerFixed.fan], hasScoringFlower: bestFl.val > 0 }];

    const infoAns = { val: 0, fan: [] };
    const updateInfo = (id, n = 1) => TWUpdateFan(infoAns, id, n);
    let ekCnt = 0, ckCnt = 0;
    for (let i = 0; i < aids[1].length; ++i) {
        if (aids[1][i].length === 4) {
            if (aids[1][i].type % 4 === 0) ++ckCnt;
            else ++ekCnt;
        }
    }
    if (ekCnt + ckCnt >= 4) updateInfo(41);
    if (ekCnt > 0) updateInfo(43, ekCnt);
    if (ckCnt > 0) updateInfo(44, ckCnt);
    let blockMenqing = false, blockBuqiu = false, blockZimo = false, blockTenDiTing = false, hasTenDiTing = false, isTenhou = false;
    if (info.includes(33)) {
        if (wt && isDealer && updateInfo(33)) {
            blockTenDiTing = isTenhou = true;
            if (!setting[30]) blockMenqing = true;
            if (!setting[23]) blockZimo = true;
            if (!setting[17]) blockBuqiu = true;
        } else if (wt && !isDealer && updateInfo(35)) {
            blockTenDiTing = true;
            if (!setting[31]) blockMenqing = true;
            if (!setting[14]) blockZimo = true;
            if (!setting[18]) blockBuqiu = true;
        } else if (!wt && updateInfo(34)) {
            blockTenDiTing = true;
            if (!setting[32]) blockMenqing = true;
        }
    }
    if (!blockTenDiTing) {
        if (info.includes(26)) {
            if (info.includes(38) && updateInfo(34)) {
                hasTenDiTing = true;
                if (!setting[32]) blockMenqing = true;
                if (!setting[13]) blockBuqiu = true;
            } else if (updateInfo(26)) {
                hasTenDiTing = true;
                if (!setting[33]) blockMenqing = true;
                if (!setting[13]) blockBuqiu = true;
            }
        } else if (info.includes(21) && ((info.includes(38) && updateInfo(38)) || updateInfo(21))) {
            hasTenDiTing = true;
            if (!setting[33]) blockMenqing = true;
            if (!setting[13]) blockBuqiu = true;
        }
    }
    if (!blockTenDiTing && !hasTenDiTing && info.includes(40)) updateInfo(40);
    let hasRinshan = false;
    if (wt && info.includes(14) && updateInfo(14)) {
        hasRinshan = true;
        if (!setting[21]) blockZimo = true;
    }
    if (info.includes(16)) {
        if (wt) {
            if ((setting[29] || !hasRinshan) && updateInfo(16) && !setting[22]) blockZimo = true;
        } else updateInfo(15);
    }
    if (!wt && info.includes(10)) updateInfo(10);

    const allowPair = (t) => t < 27 || (setting[8] && !setting[35] && t <= 30 && t !== gw && t !== mw);
    const ctx = {
        infov: infoAns.val,
        infof: infoAns.fan,
        blockMenqing,
        blockBuqiu,
        blockZimo,
        hasAnyFlower: aids[2].length > 0,
        hasScoringFlower: flVariants[0].hasScoringFlower,
        allowPair,
    };
    const p = canNormal ? MeldsPermutation(aids, tiles) : null;
    const { mode: wint_mode, wints } = resolveWinTiles(aids, report, wt, wintMode);
    let [cm, m] = [0, p ? p.nots * p.nsubots * wints.length : 0];
    const st = new Date();
    const needStrictPinfu =
        canNormal &&
        !setting[10] &&
        !wt &&
        TWScoreArray[17] > 0 &&
        (setting[9] ? flVariants.some((v) => !v.hasScoringFlower) : aids[2].length === 0) &&
        p.submeld.every((alts) => alts.some((m) => m.length === 3));

    function hasDvdTwoSided(perm, tArr, targetWint, onlyAllSeqPairFn, localExcl) {
        if (targetWint === undefined || (targetWint < sizeUT && targetWint >= 27)) return false;
        const { dvd, nmp } = perm;
        if (!perm.nots || (nmp > 0 && !dvd[0])) return false;
        const melds = Array(nmp), ta = new Int32Array(sizeUT);
        let msze = 0, curSeq = 0, found = false;
        function walk(i, dpi) {
            if (found) return;
            if (msze === nmp) {
                if (curSeq > 0 && scanClosedWait(melds, msze, tArr, ta, targetWint, undefined, localExcl).canTwoSided) found = true;
                return;
            }
            const nxt = dvd[dpi].nxt;
            for (let j = nxt.length - 1; j >= 0 && !found; --j) {
                const n = nxt[j];
                if (onlyAllSeqPairFn && (n.k > 0 || (n.p > 0 && !onlyAllSeqPairFn(i)))) continue;
                for (let q = 0; q < n.p; ++q) melds[msze++] = pair[i];
                for (let q = 0; q < n.s; ++q) melds[msze++] = seq[i - 2];
                for (let q = 0; q < n.k; ++q) melds[msze++] = tri[i];
                ta[i] += n.p * 2 + n.s + n.k * 3;
                if (n.s) ((ta[i - 1] += n.s), (ta[i - 2] += n.s));
                curSeq += n.s;
                walk(n.nxti, n.dpi);
                curSeq -= n.s;
                msze -= n.p + n.s + n.k;
                ta[i] -= n.p * 2 + n.s + n.k * 3;
                if (n.s) ((ta[i - 1] -= n.s), (ta[i - 2] -= n.s));
            }
        }
        walk(sizeUT - 1, 0);
        return found;
    }

    function checkStrictAllTwoSided(wint, listenList) {
        if (!needStrictPinfu || listenList.length < 2) return true;
        for (let idx = 0; idx < listenList.length; ++idx) if (listenList[idx] >= 27) return false;
        --tiles[wint];
        let okAll = true;
        for (let idx = 0; idx < listenList.length; ++idx) {
            const cand = listenList[idx];
            ++tiles[cand];
            const pc = MeldsPermutation([aids[0], []], tiles);
            const candOk = hasDvdTwoSided(pc, tiles, cand, allowPair, false);
            --tiles[cand];
            if (!candOk) {
                okAll = false;
                break;
            }
        }
        ++tiles[wint];
        return okAll;
    }

    function evalTWNiconico(wint, listen_cnt, normalHasTwoSided) {
        let best = { val: 0, fan: [] };
        for (const [head, ...pairs] of nicoOts) {
            const wintInPairs = pairs.some((pr) => pr.includes(wint));
            const [kl, kr] = head[0] < sizeUT ? [head[0], head[0] + 1] : JokerRange[head[0]];
            const ot = [kl, ...pairs.map((pr) => pr[0])];
            for (let k = kl; k < kr; ++k) {
                ot[0] = k;
                const hasSingleShape = !isTenhou && (wintInPairs || (head.includes(wint) && pairs.some(([a, b]) =>
                    (isJokerEqual(k, a) && isJokerEqual(wint, b)) || (isJokerEqual(k, b) && isJokerEqual(wint, a))
                )));
                const isSingleWait = setting[25] && hasSingleShape && (setting[6] === 1 || (setting[6] === 2 ? !normalHasTwoSided : listen_cnt === 1));
                const ans = { val: infoAns.val, fan: infoAns.fan.slice() };
                const update = (id) => TWUpdateFan(ans, id);
                update(37);
                const allHonor = ot.every((x) => (x < sizeUT ? HonorArray[x] : !(x >= 43 && x <= 46)));
                const noHonor = ot.every((x) => (x < sizeUT ? !HonorArray[x] : x < 47));
                const usedAllHonor = allHonor && update(31);
                if (usedAllHonor) ;
                else if (PairSameColor(ot) !== null && update(30)) ;
                else if (PairSameColor(ot, true) !== null) update(24);
                if (!usedAllHonor && !ctx.hasAnyFlower && noHonor) update(42);
                if (setting[27]) {
                    if (setting[35]) {
                        if (k >= 27 && k <= 30) update(7);
                    } else {
                        if (k === mw) update(7);
                        if (gw >= 27 && k === gw) update(8);
                    }
                    if (k >= 31) update(11);
                }
                if (isSingleWait) update(12);
                if (setting[24] && !blockMenqing) update(4);
                if (wt) {
                    let suppressZimo = blockZimo;
                    if (setting[26] && !blockBuqiu && update(5) && !setting[19]) suppressZimo = true;
                    if (!suppressZimo) update(6);
                }
                if (ans.val > best.val) best = ans;
            }
        }
        return best;
    }

    function TWScoreByWint(wint) {
        let gans = { val: -1, fan: [] };
        let waitList = [];
        let listen_cnt = 999;
        if (wint !== undefined) {
            --tiles[wint];
            waitList = TWWaiting(
                tiles,
                0,
                [Math.max(0, substeps[0]), TWScoreArray[37] > 0 ? Math.max(0, substeps[1]) : Infinity, Infinity, Infinity],
                aids[0].length,
            ).ans;
            if (TWScoreArray[37] > 0 && !setting[28] && substeps[1] <= 0) {
                waitList = waitList.filter((cand) => {
                    ++tiles[cand];
                    const ok = StepCheck(tiles, 0, aids[0].length, aids[0].length) || NiconicoOutput(tiles).some(isValidNicoPairs);
                    --tiles[cand];
                    return ok;
                });
            }
            ++tiles[wint];
            listen_cnt = waitList.length;
        }
        let normalHasTwoSided = false;
        if (canNormal) {
            const strictAllTwoSided = checkStrictAllTwoSided(wint, waitList);
            const { ck } = p;
            const twW = (id) => (TWScoreArray[id] > 0 ? TWScoreArray[id] : 0);
            const M = p.nmp + aids[1].length, M6 = M >= 6, isMenqing = M6 && aids[1].length === ck;
            const zimoUB = wt
                ? Math.max(
                      isMenqing && !blockBuqiu && twW(5) > 0 ? twW(5) + (!blockZimo && setting[19] ? twW(6) : 0) : 0,
                      !blockZimo ? twW(6) : 0,
                  )
                : 0;
            const baseFixed =
                ctx.infov +
                flVariants[0].val +
                (aids[0].length === 2 && ck === 0 && aids[1].length >= 5 ? (!wt ? twW(18) : twW(13)) : 0) +
                (isMenqing && !blockMenqing ? twW(4) : 0) +
                zimoUB;
            const canAnySingle = !isTenhou && (Boolean(setting[6]) || listen_cnt === 1) && twW(12) > 0;
            let allowPairLo = 0, allowPairHi = 0;
            for (let t = 0; t < sizeUT; ++t) if (allowPair(t)) ((allowPairLo |= TILE_LO[t]), (allowPairHi |= TILE_HI[t]));
            const canPinfuPre =
                M6 &&
                !wt &&
                twW(17) > 0 &&
                (setting[10] === 2 ? listen_cnt >= 2 : Boolean(setting[10]) || strictAllTwoSided) &&
                (Boolean(setting[7]) || !isMenqing) &&
                (setting[9] ? flVariants.some((v) => !v.hasScoringFlower) : !ctx.hasAnyFlower);
            const vwArr = setting[35]
                ? [twW(7), twW(7), twW(7), twW(7)]
                : [0, 1, 2, 3].map((u) => (27 + u === mw ? twW(7) : 0) + (27 + u === gw ? twW(8) : 0));
            const vwSum4 = vwArr[0] + vwArr[1] + vwArr[2] + vwArr[3];
            const w36 = twW(36), w29 = twW(29), w28 = twW(28), w23 = twW(23), w11 = twW(11), w8Drag = !setting[35] && gw >= 31 && gw <= 33 ? twW(8) : 0;
            const vdArr = [w11, w11, w11], vdSum3 = 3 * w11;
            function evalTWHonorGroup(rem, n, cArr, aArr, wArr, wSum, maxAddW, baseW, wBig, wSmall, pHi, pShift, keepBigW, keepSmallW) {
                const mv = rem > 0 ? maxAddW : 0;
                let best = baseW + rem * mv, totC = rem;
                for (let u = 0; u < n; ++u) totC += cArr[u];
                const maxB = wBig > 0 || wSmall > 0 ? Math.floor(totC / n) : 0;
                const pMask = ((1 << n) - 1) << pShift;
                for (let b = 0; b <= maxB; ++b) {
                    if (b > 0) {
                        let needB = 0, addWB = 0, okB = true;
                        for (let u = 0; u < n; ++u) {
                            if (cArr[u] < b) {
                                if (!aArr[u]) { okB = false; break; }
                                const d = b - cArr[u];
                                ((needB += d), (addWB += d * wArr[u]));
                            }
                        }
                        if (!okB || needB > rem) break;
                        if (wBig > 0) {
                            const ded = !keepBigW ? b * wSum : 0;
                            const v = b * wBig + baseW + addWB + (rem - needB) * mv - ded;
                            if (v > best) best = v;
                        }
                    }
                    if (wSmall > 0 && (pHi & pMask)) {
                        for (let h = 0; h < n; ++h) {
                            if (!(pHi & (1 << (h + pShift))) || (cArr[h] < b && !aArr[h])) continue;
                            let needS = cArr[h] < b ? b - cArr[h] : 0;
                            let addWS = needS * wArr[h], okS = true;
                            for (let u = 0; u < n; ++u) {
                                if (u === h) continue;
                                if (cArr[u] < b + 1) {
                                    if (!aArr[u]) { okS = false; break; }
                                    const d = b + 1 - cArr[u];
                                    ((needS += d), (addWS += d * wArr[u]));
                                }
                            }
                            if (!okS || needS > rem) continue;
                            const ded = (b > 0 && wBig > 0 && !keepBigW ? b * wSum : 0) + (!keepSmallW ? wSum - wArr[h] : 0);
                            const v = (wBig > 0 ? b * wBig : 0) + wSmall + baseW + addWS + (rem - needS) * mv - ded;
                            if (v > best) best = v;
                        }
                    }
                }
                return best;
            }
            const localExcl = setting[6] === 2 && listen_cnt >= 2;
            const reportProgress = () => {
                if (onProgress) onProgress(st, m, cm, report ? { kind: "tw-score", isPreview: true, total: gans.val, rows: TWFanRows(gans.fan) } : null);
            };
            const tickProgress = makeProgressTicker(onProgress ? reportProgress : null);
            p.search(
                (subInfo, s) => {
                    const oTri = subInfo.triCounts;
                    return (pst, dpi) => {
                        if (gans.val < 0) return false;
                        const remM = pst.remM, curTri = pst.curTri;
                        const mustCat = subInfo.mustCat | pst.curCat | s.mustCat[dpi];
                        const noHonor = (mustCat & 8) === 0, suitCnt = POP3[mustCat & 7];
                        const ubSuit = M6 ? Math.max((mustCat & 7) === 0 ? twW(31) : 0, noHonor && suitCnt <= 1 ? twW(30) : 0, suitCnt <= 1 ? twW(24) : 0) : 0;
                        const ubNoHonor = !ctx.hasAnyFlower && noHonor ? twW(42) : 0;
                        const maxRemTri = Math.min(remM, s.maxTri[dpi]);
                        const maxCT = ck + pst.curCp + maxRemTri;
                        const ubAnko = Math.max(maxCT >= 5 ? twW(27) : 0, maxCT >= 4 ? twW(25) : 0, maxCT >= 3 ? twW(20) : 0);
                        const ubPeng = M6 && subInfo.minSeq === 0 && pst.curSeq === 0 && maxRemTri >= remM ? twW(22) : 0;
                        const pLo = pst.curHead >= 0 ? TILE_LO[pst.curHead] : s.pairLo[dpi];
                        const pHi = pst.curHead >= 0 ? TILE_HI[pst.curHead] : s.pairHi[dpi];
                        const can17 = canPinfuPre && subInfo.minTri === 0 && pst.curCp === 0 && s.maxSeq[dpi] >= remM && ((pst.remP === 0 && pst.curHead === -1) || (((pLo & allowPairLo) | (pHi & allowPairHi)) !== 0));
                        const ubWait = Math.max(canAnySingle ? twW(12) : 0, can17 ? twW(17) : 0);

                        const remWMax = subInfo.remMaxWindTri + Math.min(remM, s.maxWindTri[dpi]);
                        const remDMax = subInfo.remMaxDragTri + Math.min(remM, s.maxDragTri[dpi]);
                        const remHMax = subInfo.remMaxHonorTri + Math.min(remM, s.maxWindTri[dpi] + s.maxDragTri[dpi]);
                        const mayHi = s.mayHi[dpi], rTriHi = subInfo.remTriMayHi;
                        const cW0 = oTri[27] + curTri[27], cW1 = oTri[28] + curTri[28], cW2 = oTri[29] + curTri[29], cW3 = oTri[30] + curTri[30];
                        const baseVw = cW0 * vwArr[0] + cW1 * vwArr[1] + cW2 * vwArr[2] + cW3 * vwArr[3];
                        const aW0 = (rTriHi & 1) !== 0 || (27 <= pst.i && (mayHi & 1) !== 0), aW1 = (rTriHi & 2) !== 0 || (28 <= pst.i && (mayHi & 2) !== 0);
                        const aW2 = (rTriHi & 4) !== 0 || (29 <= pst.i && (mayHi & 4) !== 0), aW3 = (rTriHi & 8) !== 0 || (30 <= pst.i && (mayHi & 8) !== 0);
                        let maxAddVw = 0;
                        if (aW0 && vwArr[0] > maxAddVw) maxAddVw = vwArr[0];
                        if (aW1 && vwArr[1] > maxAddVw) maxAddVw = vwArr[1];
                        if (aW2 && vwArr[2] > maxAddVw) maxAddVw = vwArr[2];
                        if (aW3 && vwArr[3] > maxAddVw) maxAddVw = vwArr[3];

                        const cD0 = oTri[31] + curTri[31], cD1 = oTri[32] + curTri[32], cD2 = oTri[33] + curTri[33];
                        const baseVd = (cD0 + cD1 + cD2) * w11;
                        const aD0 = (rTriHi & 16) !== 0 || (31 <= pst.i && (mayHi & 16) !== 0), aD1 = (rTriHi & 32) !== 0 || (32 <= pst.i && (mayHi & 32) !== 0), aD2 = (rTriHi & 64) !== 0 || (33 <= pst.i && (mayHi & 64) !== 0);
                        const cW = [cW0, cW1, cW2, cW3], aW = [aW0, aW1, aW2, aW3];
                        const cD = [cD0, cD1, cD2], aD = [aD0, aD1, aD2];

                        let ubHonor = 0;
                        const giDrag = gw - 31;
                        for (let dw = 0; dw <= remWMax; ++dw) {
                            const dd = Math.min(remHMax - dw, remDMax);
                            let v =
                                evalTWHonorGroup(dw, 4, cW, aW, vwArr, vwSum4, maxAddVw, baseVw, w36, w29, pHi, 0, setting[15], setting[1]) +
                                evalTWHonorGroup(dd, 3, cD, aD, vdArr, vdSum3, w11, baseVd, w28, w23, pHi, 4, setting[0], setting[0]);
                            if (w8Drag > 0) v += (cD[giDrag] + (dd > 0 && aD[giDrag] ? dd : 0)) * w8Drag;
                            if (v > ubHonor) ubHonor = v;
                        }
                        return baseFixed + ubSuit + ubNoHonor + ubAnko + ubPeng + ubWait + ubHonor <= gans.val;
                    };
                },
                (ots, ota, subots) => {
                    const scan = scanClosedWait(ots, ots.length, tiles, ota, wint, undefined, localExcl);
                    if (scan.canTwoSided) normalHasTwoSided = true;
                    let cp = scan.cp;
                    if (!wt && wint !== undefined && !scan.canPair && !scan.canEdge && !scan.canMid && !scan.canTwoSided) --cp;
                    const hasSingleShape = !isTenhou && (scan.canPair || scan.canEdge || scan.canMid);
                    const singleWaitModes = setting[6]
                        ? (hasSingleShape && (scan.canTwoSided || (setting[10] === 2 && listen_cnt >= 2)) ? [false, true] : [hasSingleShape])
                        : [hasSingleShape && listen_cnt === 1];
                    const melds = [...ots, ...subots];
                    for (const isSingleWait of singleWaitModes) {
                        for (const fv of flVariants) {
                            ctx.hasScoringFlower = fv.hasScoringFlower;
                            const ans = TaiwanKernel(melds, aids, ck, gw, mw, wt, setting, { cp, head: scan.head, isSingleWait, canTwoSided: scan.canTwoSided, strictAllTwoSided, listen_cnt }, ctx);
                            if (ans.val + fv.val > gans.val) gans = { val: ans.val + fv.val, fan: [...ans.fan, ...fv.fan] };
                        }
                    }
                    ++cm;
                    tickProgress();
                },
                (skipped) => {
                    cm += skipped;
                    tickProgress();
                },
            );
            reportProgress();
            if (!normalHasTwoSided && canNico && setting[25] && setting[6] === 2) {
                normalHasTwoSided = hasDvdTwoSided(p, tiles, wint, null, localExcl);
            }
        }
        if (canNico) {
            const nicoAns = evalTWNiconico(wint, listen_cnt, normalHasTwoSided);
            const fv0 = flVariants[0];
            if (nicoAns.val + fv0.val > gans.val) gans = { val: nicoAns.val + fv0.val, fan: [...nicoAns.fan, ...fv0.fan] };
        }
        return gans;
    }
    let gans = null;
    for (const w of wints) {
        const ans = TWScoreByWint(w);
        if (gans === null || (wint_mode === 2 ? ans.val < gans.val : ans.val > gans.val)) gans = ans;
    }
    return { data: { kind: "tw-score", isPreview: false, total: gans.val, rows: TWFanRows(gans.fan) } };
}
function runListenScore(aids, tiles, scoreFn, stepFn, fake = true, mode = "jp", onProgress = null) {
    const waits = [];
    for (let i = 0; i < sizeUT; ++i) {
        if (!fake && tiles[i] >= 4) continue;
        (aids[0].push({ id: i }), ++tiles[i]);
        const substeps = stepFn(aids, tiles);
        if (Math.min(...substeps.flat()) === -1) waits.push({ tile: i, substeps });
        (aids[0].pop(), --tiles[i]);
    }
    const items = [];
    const total = waits.length;
    const st = new Date();
    if (onProgress && total > 0) onProgress(st, total, 0, null, 0);
    for (let idx = 0; idx < total; ++idx) {
        const { tile, substeps } = waits[idx];
        (aids[0].push({ id: tile }), ++tiles[tile]);
        const subProgress = onProgress
            ? (_st, m, cm) => onProgress(st, total, idx + (m > 0 ? Math.min(cm / m, 1) : 0), null, idx)
            : null;
        const ans = scoreFn(substeps, subProgress);
        const added = !ans.data.noHand;
        if (added) items.push({ tile, scoreData: ans.data });
        (aids[0].pop(), --tiles[tile]);
        if (onProgress) onProgress(st, total, idx + 1, added ? { kind: "listen-score", mode, items: items.slice() } : null, idx + 1);
    }
    return { data: { kind: "listen-score", mode, items } };
}


