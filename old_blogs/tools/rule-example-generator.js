// Rule Page Example Generators
// 1. generateRuleDisplayExample(rule, id): WinOutput format Array<Array<tile>> (for rule.html display)
// 2. generateRuleCalcExample(rule, id, displayGroups): splitTiles input string (for ?hand=... in main calculator)

(function (global) {
    "use strict";

    const makeGuse = (entries) => {
        const g = guseall.slice();
        for (const [i, v] of entries) g[i] = v;
        return g;
    };
    const GUSE_TANYAO = makeGuse(Orphan13Array.map((i) => [i, Infinity]));
    const SIMPLE_TILES = ArraySeq(0, 27).filter((t) => !Orphan13Array.includes(t));
    const GUSE_NO_DRAGONS = makeGuse([[31, Infinity], [32, Infinity], [33, Infinity]]);
    const CHANTA_SEQS = [0, 6, 9, 15, 18, 24];
    const TERMINAL_TRIS = [0, 8, 9, 17, 18, 26];
    const GUSE_HONRO = makeGuse(ArraySeq(0, 27).filter((i) => !TERMINAL_TRIS.includes(i)).map((i) => [i, Infinity]));
    const GUSE_CHINITSU = [0, 1, 2].map((c) => makeGuse(ArraySeq(0, sizeUT).filter((i) => ColorArray[i] !== c).map((i) => [i, Infinity])));
    const GUSE_SC_LACK = [0, 1, 2].map((c) => makeGuse([...ArraySeq(c * 9, c * 9 + 9), ...ArraySeq(27, sizeUT)].map((i) => [i, Infinity])));
    const GUSE_SC_TANYAO = [0, 1, 2].map((c) => makeGuse(ArraySeq(0, sizeUT).filter((i) => i >= 27 || ColorArray[i] === c || Orphan13Array.includes(i)).map((i) => [i, Infinity])));
    const GUSE_GB_LACK = [0, 1, 2].map((c) => makeGuse(ArraySeq(c * 9, c * 9 + 9).map((i) => [i, Infinity])));
    const EVEN_TRIS = ArraySeq(0, 27).filter((t) => (t % 9) % 2 === 1);
    const FIVE_TRIS = [4, 13, 22];
    const FIVE_SEQS = [2, 3, 4, 11, 12, 13, 20, 21, 22];
    const GB_GUSE_MAP = {
        25: makeGuse(ArraySeq(0, sizeUT).filter((i) => i >= 27 || i % 9 < 6).map((i) => [i, Infinity])),             // 全大 (7/8/9)
        26: makeGuse(ArraySeq(0, sizeUT).filter((i) => i >= 27 || i % 9 < 3 || i % 9 > 5).map((i) => [i, Infinity])), // 全中 (4/5/6)
        27: makeGuse(ArraySeq(0, sizeUT).filter((i) => i >= 27 || i % 9 > 2).map((i) => [i, Infinity])),             // 全小 (1/2/3)
        36: makeGuse(ArraySeq(0, sizeUT).filter((i) => i >= 27 || i % 9 < 5).map((i) => [i, Infinity])),             // 大于五 (6/7/8/9)
        37: makeGuse(ArraySeq(0, sizeUT).filter((i) => i >= 27 || i % 9 > 3).map((i) => [i, Infinity])),             // 小于五 (1/2/3/4)
        40: makeGuse(ArraySeq(0, sizeUT).filter((i) => ![9, 10, 11, 12, 13, 16, 17, 19, 21, 22, 23, 25, 26, 31].includes(i)).map((i) => [i, Infinity])), // 推不倒
        76: guseSuitsOnly,                                                                                            // 无字
        90: makeGuse(ArraySeq(0, sizeUT).filter((i) => !((i >= 9 && i <= 17) || i === 32)).map((i) => [i, Infinity])), // 荷包鼓鼓
        91: makeGuse(ArraySeq(0, sizeUT).filter((i) => !((i >= 18 && i <= 26) || i === 31 || i === 33)).map((i) => [i, Infinity])) // 万紫千红
    };
    const GUSE_ALL_GREEN = makeGuse(ArraySeq(0, sizeUT).filter((i) => ![19, 20, 21, 23, 25, 32].includes(i)).map((i) => [i, Infinity]));
    const GUSE_ALL_GREEN_PURE = makeGuse(ArraySeq(0, sizeUT).filter((i) => ![19, 20, 21, 23, 25].includes(i)).map((i) => [i, Infinity]));
    const WHEEL_BASE = [9, 18, 0]; // 54/57: 筒(9), 55/58: 条(18), 56/59: 万(0)

    function completeCalcHand(ex, baseGuse = guseall, target = 14) {
        const flat = (Array.isArray(ex) ? ex : ex.groups).flat();
        if (flat.length === target) return joinHand(pickWinningTile(flat));
        const cnt = baseGuse.slice();
        for (const t of flat) ++cnt[t];
        return joinHand(pickWinningTile([...flat, ...generateWinningGroups(target - flat.length, cnt).flat()]));
    }

    function genShiftedPairs(base, shift = random(3)) {
        const b = base + shift;
        return ArraySeq(b, b + 7).map((t) => [t, t]);
    }

    function genMixedSuitedSpan(offsets, reqSuits, isTri = false) {
        const maxStart = (isTri ? 8 : 6) - offsets[offsets.length - 1];
        const n = random(maxStart + 1);
        const suits = reqSuits === 3
            ? shuffle([0, 1, 2, random(3)])
            : (() => {
                const s = shuffle([0, 1, 2]);
                return shuffle([s[0], s[0], s[1]]);
            })();
        return offsets.map((o, i) => {
            const st = suits[i] * 9 + n + o;
            return isTri ? [st, st, st] : [st, st + 1, st + 2];
        }).sort((a, b) => a[0] - b[0]);
    }

    // 生成 n 个顺子或刻子：sameSuit 为 true 时同花色，false 时不同花色；q 为起始序数公差（或等概率候选数组）
    function genShiftMeld(n, q, sameSuit = true, isTri = false) {
        const step = Array.isArray(q) ? q[random(q.length)] : q;
        const s = random((isTri ? 9 : 7) - (n - 1) * step);
        const cols = sameSuit
            ? Array(n).fill(ColorFirstArray[random(3)])
            : shuffle(ColorFirstArray.slice(0, 3)).slice(0, n);
        const groups = ArrayMap(n, (_, i) => {
            const st = cols[i] + s + i * step;
            return isTri ? [st, st, st] : [st, st + 1, st + 2];
        });
        return sameSuit ? groups : groups.sort((a, b) => a[0] - b[0]);
    }
    const genShiftSeq = (n, q, sameSuit = true) => genShiftMeld(n, q, sameSuit, false);

    function genPinfuExample() {
        const groups = generateWinningGroups(14, GUSE_NO_DRAGONS, { tris: [] });
        const idx = random(4);
        const [a, , c] = groups[idx];
        const win = a % 9 === 0 ? a : a % 9 === 6 ? c : [a, c][random(2)];
        groups[idx].splice(groups[idx].indexOf(win), 1);
        groups.push([win]);
        const pair = groups[4][0];
        if (pair < 27) return { groups };
        const others = [27, 28, 29, 30].filter((w) => w !== pair);
        const gw = others[random(others.length)], mw = others[random(others.length)];
        return {
            groups,
            gw,
            mw,
            note: [["jp_prevailing_wind", `card_wind_${gw}`], ["jp_seat_wind", `card_wind_${mw}`]]
        };
    }

    function makeOpenMeld(tiles, pos) {
        const d = tiles.slice();
        const rloc = getRotatedLocation(pos, d.length);
        d[rloc] = { id: d[rloc], rot: true };
        return { display: d, open: Object.assign(tiles.slice(), { type: pos }) };
    }

    function makeKongMeld(t, r = Math.random()) {
        if (r < 0.25) return { display: [-1, t, t, -1], open: Object.assign([t, t, t, t], { type: 0 }) };
        const pos = random(3) + 1;
        if (r < 0.6) return makeOpenMeld([t, t, t, t], pos);
        const d = [t, t, t];
        d[pos - 1] = [t, t];
        return { display: d, open: Object.assign([t, t, t, t], { type: pos + 4 }) };
    }

    function makeToitoiMeld(t, allowConcealed = true) {
        const r = Math.random();
        if (allowConcealed && r < 0.23) return { display: [t, t, t], closed: [t, t, t] };
        if (r < 0.88) return makeOpenMeld([t, t, t], random(3) + 1);
        return makeKongMeld(t, (r - 0.88) / 0.12);
    }

    function genToitoiExample(pool = default_tris, allowConcealed = true, nMelds = 4, mustOpenOne = false) {
        const picked = shuffle(pool.slice()).slice(0, nMelds + 1);
        const pair = picked[nMelds];
        const sorted = picked.slice(0, nMelds).sort((a, b) => a - b);
        const melds = sorted.map((t) => makeToitoiMeld(t, allowConcealed));
        if (mustOpenOne && melds.every((m) => m.closed || m.open?.type === 0)) {
            const idx = random(melds.length);
            melds[idx] = makeOpenMeld([sorted[idx], sorted[idx], sorted[idx]], random(3) + 1);
        }
        const closed = melds.filter((m) => m.closed);
        const opened = melds.filter((m) => m.open);
        return {
            groups: [...closed.map((m) => m.display), [pair, pair], ...opened.map((m) => m.display)],
            closedTiles: [...closed.flatMap((m) => m.closed), pair, pair],
            opens: opened.map((m) => m.open),
            pair
        };
    }

    function genSanankoExample() {
        const mode = Math.random();
        const picked = shuffle(default_tris.slice()).slice(0, mode < 0.45 ? 3 : mode < 0.85 ? 4 : 5);
        const pungs = picked.slice(0, mode >= 0.85 ? 4 : 3).sort((a, b) => a - b);
        const groups = pungs.map((t) => [t, t, t]);
        if (mode < 0.45) return { groups, pungs, mode: 0 };
        const pair = picked[picked.length - 1];
        const idx = random(pungs.length);
        const win = groups[idx][0];
        groups[idx] = [win, win];
        groups.push([pair, pair], [win]);
        return { groups, pungs, pair, win, mode: mode >= 0.85 ? 2 : 1, note: mode >= 0.85 ? "ui_ron" : "ui_draw" };
    }

    function genSanankoCalc(ex) {
        const cnt = makeGuse(ex.pungs.map((t) => [t, 3]));
        const availTris = default_tris.filter((t) => !cnt[t]);
        const pair = ex.pair ?? availTris[random(availTris.length)];
        if (ex.mode === 2) {
            return `${joinHand(pickWinningTile([...ex.pungs.flatMap((t) => [t, t, t]), pair, pair], false, ex.win))}=0`;
        }
        cnt[pair] = 2;
        const { closedMelds, opens } = pickAnkoSupportMelds(cnt, 1);
        const m4Closed = closedMelds[0];
        const closedTiles = [...ex.pungs.flatMap((t) => [t, t, t]), ...(m4Closed || []), pair, pair];
        const win = ex.mode === 1 ? ex.win : (m4Closed && Math.random() < 0.7 ? m4Closed[random(3)] : pair);
        return `${joinHand(pickWinningTile(closedTiles, false, win))}${joinSubtiles(opens)}${ex.mode === 1 ? "=3" : ""}`;
    }

    function pickSupportMeld(cnt, { seqProb, closedSeqProb = 0, kongProb, maxTriCnt = 1, addedKong = false, excludeSeqTile = -1 }) {
        const r = Math.random();
        const seqs = r < seqProb ? default_seqs.filter((s) => cnt[s] < 4 && cnt[s + 1] < 4 && cnt[s + 2] < 4 && !(r < closedSeqProb && excludeSeqTile >= s && excludeSeqTile <= s + 2)) : [];
        if (seqs.length) {
            const s = seqs[random(seqs.length)];
            (++cnt[s], ++cnt[s + 1], ++cnt[s + 2]);
            if (r < closedSeqProb) return { closed: [s, s + 1, s + 2] };
            return makeOpenMeld([s, s + 1, s + 2], 1);
        }
        const tris4 = r >= 1 - kongProb ? default_tris.filter((t) => cnt[t] === 0) : [];
        if (tris4.length) {
            const t = tris4[random(tris4.length)];
            cnt[t] += 4;
            return addedKong ? makeKongMeld(t, 0.25 + Math.random() * 0.75) : makeOpenMeld([t, t, t, t], random(3) + 1);
        }
        const tris3 = default_tris.filter((t) => cnt[t] <= maxTriCnt);
        const t = tris3[random(tris3.length)];
        cnt[t] += 3;
        return makeOpenMeld([t, t, t], random(3) + 1);
    }

    function pickAnkoSupportMelds(cnt, n, excludeTile = -1) {
        const closedMelds = [], opens = [];
        for (let i = 0; i < n; ++i) {
            const m = pickSupportMeld(cnt, { seqProb: 0.65, closedSeqProb: 0.45, kongProb: 0.05, maxTriCnt: 0, excludeSeqTile: excludeTile });
            if (m.closed) closedMelds.push(m.closed);
            else opens.push(m.open);
        }
        return { closedMelds, opens };
    }

    function genLiangankoCalc(pungs) {
        const cnt = makeGuse(pungs.map((t) => [t, 3]));
        const mode = Math.random();
        const isRon3rd = mode >= 0.85;
        let p3;
        if (isRon3rd) {
            const avail = default_tris.filter((t) => !cnt[t]);
            p3 = avail[random(avail.length)];
            cnt[p3] = 3;
        }
        const availPairs = default_tris.filter((t) => !cnt[t]);
        const pair = availPairs[random(availPairs.length)];
        cnt[pair] = 2;
        const { closedMelds, opens } = pickAnkoSupportMelds(cnt, isRon3rd ? 1 : 2, isRon3rd ? p3 : -1);
        const closedTiles = [...pungs.flatMap((t) => [t, t, t]), ...(isRon3rd ? [p3, p3, p3] : []), ...closedMelds.flat(), pair, pair];
        const win = isRon3rd ? p3 : (mode >= 0.45 ? pungs[random(2)] : (closedMelds.length && Math.random() < 0.7 ? closedMelds[random(closedMelds.length)][random(3)] : pair));
        return `${joinHand(pickWinningTile(closedTiles, false, win))}${joinSubtiles(opens)}${isRon3rd ? "=0" : mode >= 0.45 ? "=3" : ""}`;
    }

    function genKongsExample(n, modes) {
        const kongs = shuffle(default_tris.slice()).slice(0, n).sort((a, b) => a - b);
        const melds = kongs.map((t, i) => makeKongMeld(t, modes ? (modes[i] ? 0.25 + Math.random() * 0.75 : 0) : Math.random()));
        return { groups: melds.map((m) => m.display), opens: melds.map((m) => m.open), kongs };
    }

    function genKongsCalc(ex, target = 14) {
        const rest = generateWinningGroups(target - ex.kongs.length * 3, makeGuse(ex.kongs.map((t) => [t, 4]))).flat();
        return joinHand(pickWinningTile(rest)) + joinSubtiles(ex.opens);
    }

    function genSuuankouExample(isTanki) {
        const picked = shuffle(default_tris.slice()).slice(0, 5);
        const pungs = picked.slice(0, 4).sort((a, b) => a - b);
        const pair = picked[4];
        if (isTanki) return { groups: [...pungs.map((t) => [t, t, t]), [pair], [pair]], win: pair };
        const idx = random(4);
        const win = pungs[idx];
        const groups = pungs.map((t, i) => (i === idx ? [t, t] : [t, t, t]));
        groups.push([pair, pair], [win]);
        return { groups, win, note: "ui_draw" };
    }

    function genChuurenExample(isTrue) {
        const c = ColorFirstArray[random(3)];
        const base = [c, c, c, c + 1, c + 2, c + 3, c + 4, c + 5, c + 6, c + 7, c + 8, c + 8, c + 8];
        const extra = c + random(9);
        if (isTrue) return { groups: [base, [extra]], win: extra };
        const hand = [...base, extra].sort((a, b) => a - b);
        const win = c + random(9);
        hand.splice(hand.indexOf(win), 1);
        return { groups: [hand, [win]], win };
    }

    function genPairsGroups(guse = guseall, disjoint = 1) {
        const hand = generateWinningPairs(disjoint, guse).sort((a, b) => a - b);
        return ArrayMap(7, (_, i) => [hand[i * 2], hand[i * 2 + 1]]);
    }

    function pickHonorGroups(k = random(4) + 1, hasPair = Math.random() < 0.5) {
        const honors = shuffle(ArraySeq(27, 34)).slice(0, k);
        return {
            melds: honors.slice(hasPair ? 1 : 0).sort((a, b) => a - b).map((h) => [h, h, h]),
            head: hasPair ? [honors[0], honors[0]] : null
        };
    }

    function fillGroups(melds, head, guse = guseall, opts = {}, target = 14) {
        const rem = target - melds.length * 3 - (head ? 2 : 0);
        if (rem === 0) return [...melds.slice().sort((a, b) => a[0] - b[0]), head];
        const rest = generateWinningGroups(rem, guse, opts);
        const allMelds = [...rest.slice(0, Math.floor(rem / 3)), ...melds].sort((a, b) => a[0] - b[0]);
        return [...allMelds, head || rest[rest.length - 1]];
    }

    function genJunchanExample(melds = [], head = null, allowSeq = true) {
        return fillGroups(melds, head, guseall, {
            seqs: allowSeq ? CHANTA_SEQS : [],
            tris: TERMINAL_TRIS,
            pairs: TERMINAL_TRIS
        });
    }

    function genChantaExample(allowSeq = true) {
        const { melds, head } = pickHonorGroups(allowSeq ? random(3) + 1 : random(4) + 1);
        if (allowSeq) {
            const s = CHANTA_SEQS[random(CHANTA_SEQS.length)];
            melds.push([s, s + 1, s + 2]);
        }
        return genJunchanExample(melds, head, allowSeq);
    }

    function genTileWinCalc(win, patterns, flag, { pairsRate = 0, opens = [], extraGuse = [] } = {}) {
        if (pairsRate && Math.random() < pairsRate) {
            const others = shuffle(ArraySeq(0, sizeUT).filter((t) => t !== win)).slice(0, 6);
            return `${joinHand(pickWinningTile([...others.flatMap((t) => [t, t]), win, win], false, win))}${flag}`;
        }
        const pat = patterns[random(patterns.length)];
        const cnt = makeGuse(extraGuse);
        for (const t of pat) cnt[t] = Math.min(4, cnt[t] + 1);
        const closedTarget = 14 - opens.length * 3;
        const rest = generateWinningGroups(closedTarget - pat.length, cnt).flat();
        return `${joinHand(pickWinningTile([...pat, ...rest], false, win))}${joinSubtiles(opens)}${flag}`;
    }

    const genWinHand = (pairsRate = 0.05) =>
        pairsRate && Math.random() < pairsRate ? generateWinningPairs(true) : generateWinningGroups(14).flat();

    function genHonitsuPairs(c) {
        const base = c * 9;
        const pool = [...ArraySeq(base, base + 9), ...ArraySeq(27, 34)];
        while (true) {
            const picked = shuffle(pool.slice()).slice(0, 7).sort((a, b) => a - b);
            if (picked[0] < 27 && picked[6] >= 27) return picked.map((t) => [t, t]);
        }
    }

    function genFiveColorsExample(setting = [], allowPairs = true) {
        const noPairs = !allowPairs || Boolean(setting[41] || setting[42] || setting[43]);
        const toitoiOnly = Boolean(setting[42]);
        const seatPairOnly = Boolean(setting[43]);
        const pools = [ArraySeq(0, 9), ArraySeq(9, 18), ArraySeq(18, 27), ArraySeq(27, 31), ArraySeq(31, 34)];
        if (!noPairs && Math.random() < 0.05) {
            const core = pools.map((p) => p[random(p.length)]);
            const used = new Set(core);
            const remPool = pools.flat().filter((t) => !used.has(t));
            return [...core, ...shuffle(remPool).slice(0, 2)].sort((a, b) => a - b).map((t) => [t, t]);
        }
        const pairType = seatPairOnly ? 3 : random(5);
        const melds = [];
        let pair = null;
        for (let type = 0; type < 5; ++type) {
            if (type === pairType) {
                const t = pools[type][random(pools[type].length)];
                pair = [t, t];
            } else if (type < 3 && !toitoiOnly) {
                const b = type * 9;
                melds.push(getMeld(ArraySeq(b, b + 7), pools[type]));
            } else {
                const t = pools[type][random(pools[type].length)];
                melds.push([t, t, t]);
            }
        }
        melds.sort((a, b) => a[0] - b[0]);
        if (seatPairOnly) {
            const mw = pair[0];
            return { groups: [...melds, pair], mw, note: ["jp_seat_wind", `card_wind_${mw}`] };
        }
        return [...melds, pair];
    }

    function genJuuNiRakudaiExample(addedKong = true, nMelds = 4) {
        const cnt = guseall.slice();
        const melds = ArrayMap(nMelds, () => pickSupportMeld(cnt, { seqProb: 0.55, kongProb: 0.12, maxTriCnt: 1, addedKong }));
        const avail = default_tris.filter((t) => cnt[t] <= 2);
        const pair = avail[random(avail.length)];
        return { groups: [[pair, pair], ...melds.map((m) => m.display)], opens: melds.map((m) => m.open), pair };
    }

    function genSanfuukoExample(setting = []) {
        const banSeat = Boolean(setting[55]);
        const banPrev = Boolean(setting[56]);
        const dealerOnly = Boolean(setting[57]);
        const omit = banSeat && dealerOnly ? 27 : 27 + random(4);
        const pungs = [27, 28, 29, 30].filter((w) => w !== omit);
        const gw = banPrev ? omit : undefined;
        const mw = dealerOnly ? 27 : banSeat ? omit : undefined;
        const note = [];
        if (gw !== undefined) note.push(["jp_prevailing_wind", `card_wind_${gw}`]);
        if (mw !== undefined) note.push(["jp_seat_wind", `card_wind_${mw}`]);
        return {
            groups: pungs.map((w) => [w, w, w]),
            pungs,
            gw,
            mw,
            ...(note.length ? { note } : {}),
            ...(banSeat && dealerOnly ? { fixed: true } : {})
        };
    }

    function genWindPungExample(noteKey) {
        const w = 27 + random(4);
        return { groups: [[w, w, w]], note: [noteKey, `card_wind_${w}`] };
    }

    function generateJPDisplayExample(id, ruleData, allowPairs = true) {
        switch (id) {
            case 4: // 断幺九
                return allowPairs && Math.random() < 0.05 ? genPairsGroups(GUSE_TANYAO) : generateWinningGroups(14, GUSE_TANYAO);
            case 5: // 役牌-场风牌
                return genWindPungExample("jp_prevailing_wind");
            case 6: // 役牌-自风牌
                return genWindPungExample("jp_seat_wind");
            case 7: // 白
            case 8: // 发
            case 9: { // 中
                const d = 24 + id;
                return { groups: [[d, d, d]], fixed: true };
            }
            case 10: // 平和
                return genPinfuExample();
            case 11: // 一杯口
                return genShiftSeq(2, 0, true);
            case 17: // 七对子
                return genPairsGroups();
            case 18: // 对对和
                return genToitoiExample();
            case 19: // 三色同顺
                return genShiftSeq(3, 0, false);
            case 20: // 三色同刻
                return genShiftMeld(3, 0, false, true);
            case 21: // 一气通贯
                return genShiftSeq(3, 3, true);
            case 22: // 三暗刻
                return genSanankoExample();
            case 23: // 三杠子
                return genKongsExample(3);
            case 24: // 混全带幺九
                return genChantaExample(true);
            case 25: // 混老头
                return allowPairs && Math.random() < 0.05 ? genPairsGroups(GUSE_HONRO) : genChantaExample(false);
            case 26: { // 小三元
                const pair = 31 + random(3);
                return [...[31, 32, 33].filter((d) => d !== pair).map((d) => [d, d, d]), [pair, pair]];
            }
            case 27: // 纯全带幺九
                return genJunchanExample();
            case 28: { // 混一色
                const c = random(3);
                if (allowPairs && Math.random() < 0.05) return genHonitsuPairs(c);
                const { melds, head } = pickHonorGroups();
                return fillGroups(melds, head, GUSE_CHINITSU[c]);
            }
            case 29: { // 两杯口
                const s = [0, 1].map(() => default_seqs[random(default_seqs.length)]).sort((a, b) => a - b);
                return s.flatMap((x) => [[x, x + 1, x + 2], [x, x + 1, x + 2]]);
            }
            case 31: { // 清一色
                const guse = GUSE_CHINITSU[random(3)];
                return allowPairs && Math.random() < 0.05 ? genPairsGroups(guse) : generateWinningGroups(14, guse);
            }
            case 34: // 四暗刻
            case 35: // 四暗刻单骑
                return genSuuankouExample(id === 35 || Math.random() < 0.05);
            case 36: { // 国士无双
                if (Math.random() < 0.05) return generateJPDisplayExample(37);
                const pair = Orphan13Array[random(13)];
                const win = Orphan13Array.filter((t) => t !== pair)[random(12)];
                return { groups: [Orphan13Array.filter((t) => t !== win).concat(pair).sort((a, b) => a - b), [win]], win };
            }
            case 37: { // 国士无双十三面
                const win = Orphan13Array[random(13)];
                return { groups: [Orphan13Array.slice(), [win]], win };
            }
            case 38: // 大三元
                return { groups: [[31, 31, 31], [32, 32, 32], [33, 33, 33]], fixed: true };
            case 39: { // 字一色
                if (allowPairs && Math.random() < 0.05) return ArraySeq(27, 34).map((t) => [t, t]);
                const { melds, head } = pickHonorGroups(5, true);
                return [...melds, head];
            }
            case 40: // 大七星
                return { groups: ArraySeq(27, 34).map((t) => [t, t]), fixed: true };
            case 41: // 大四喜
                return { groups: [[27, 27, 27], [28, 28, 28], [29, 29, 29], [30, 30, 30]], fixed: true };
            case 42: { // 小四喜
                const pair = 27 + random(4);
                return [...[27, 28, 29, 30].filter((w) => w !== pair).map((w) => [w, w, w]), [pair, pair]];
            }
            case 43: // 四杠子
                return genKongsExample(4);
            case 44: // 绿一色
                return generateWinningGroups(14, GUSE_ALL_GREEN);
            case 45: // 清老头
                return genJunchanExample([], null, false);
            case 46: // 九莲宝灯
            case 47: // 纯正九莲宝灯
                return genChuurenExample(id === 47);
            case 48: // 三色通贯
                return genShiftSeq(3, 3, false);
            case 49: // 无发绿一色
                return generateWinningGroups(14, GUSE_ALL_GREEN_PURE);
            case 50: // 三连刻
            case 51: // 四连刻
                return genShiftMeld(id === 51 ? 4 : 3, 1, true, true);
            case 52: // 一色三同顺
            case 53: // 一色四同顺
                return genShiftSeq(id === 53 ? 4 : 3, 0, true);
            case 54: // 大车轮
            case 55: // 大竹林
            case 56: // 大数邻
                return { groups: genShiftedPairs(WHEEL_BASE[id - 54], 1), fixed: true };
            case 57: // 小车轮
            case 58: // 小竹林
            case 59: // 小数邻
                return genShiftedPairs(WHEEL_BASE[id - 57]);
            case 62: // 一筒摸月
                return { groups: [[9]], fixed: true };
            case 63: // 九筒捞鱼
                return { groups: [[17]], fixed: true };
            case 64: // 五筒开花
                return { groups: [[-1, -1, -1, -1], [13]], sep: "→", fixed: true };
            case 65: { // 二索抢杠
                const d = [19, 19, 19];
                d[random(3)] = [{ id: 19, mask: "red" }, 19];
                return [d];
            }
            case 67: // 五门齐
                return genFiveColorsExample(ruleData?.setting, allowPairs);
            case 68: // 十二落抬
                return genJuuNiRakudaiExample();
            case 69: // 役牌-北
                return { groups: [[30, 30, 30]], fixed: true };
            case 70: // 三风刻
                return genSanfuukoExample(ruleData?.setting);
            case 72: { // 百万石
                const s = ruleData?.setting;
                const suits = s ? [0, 1, 2].filter((c) => s[60 + c]) : [0];
                if (!suits.length) return [];
                const c = suits[random(suits.length)] * 9;
                if (s?.[63] && !s?.[64] && Math.random() < 0.3) {
                    const kong = makeKongMeld(c + 8, Math.random());
                    const h = 27 + random(7);
                    const rest = [[c + 7, c + 7, c + 7], [c + 6, c + 6, c + 6], [c + 5, c + 6, c + 7], [h, h]];
                    return { groups: [...rest, kong.display], closedTiles: rest.flat(), opens: [kong.open] };
                }
                const g = makeGuse(ArraySeq(0, sizeUT).filter((i) => i < c + 4 || i > c + 8).map((i) => [i, Infinity]));
                for (;;) {
                    const groups = generateWinningGroups(14, g);
                    if (groups.flat().reduce((acc, t) => acc + (t % 9) + 1, 0) >= 100) return groups;
                }
            }
            case 73: // 清杯口
                return genShiftSeq(2, 0, false).flatMap((g) => [g, g.slice()]);
            default:
                return [];
        }
    }

    function generateJPCalcExample(id, displayExample, ruleData, allowPairs = true) {
        const displayGroups = Array.isArray(displayExample) ? displayExample : displayExample?.groups;
        const pairsRate = allowPairs ? 0.05 : 0;
        switch (id) {
            case 1: // 立直
                return `${joinHand(pickWinningTile(genWinHand(pairsRate)))}!R`;
            case 2: // 门前清自摸和
                return `${joinHand(pickWinningTile(genWinHand(pairsRate)))}=3`;
            case 3: // 一发
                return `${joinHand(pickWinningTile(genWinHand(pairsRate)))}!R!I`;
            case 5: // 役牌-场风牌
            case 6: { // 役牌-自风牌
                const w = displayGroups?.[0]?.[0] ?? (27 + random(4));
                const hand = joinHand(pickWinningTile([...generateWinningGroups(11, makeGuse([[w, 3]])).flat(), w, w, w]));
                return `${hand}${id === 5 ? "+" : "-"}${WIND_REV[w]}`;
            }
            case 7: // 白
            case 8: // 发
            case 9: { // 中
                const d = 24 + id;
                return joinHand(pickWinningTile([...generateWinningGroups(11, makeGuse([[d, 3]])).flat(), d, d, d]));
            }
            case 10: { // 平和
                const ex = displayGroups?.length ? displayExample : genPinfuExample();
                const win = ex.groups[5][0];
                const windCmd = ex.gw !== undefined ? `+${WIND_REV[ex.gw]}-${WIND_REV[ex.mw]}` : "";
                return `${joinHand(pickWinningTile(ex.groups.flat(), false, win))}${windCmd}`;
            }
            case 12: { // 岭上开花
                const t = random(sizeUT);
                const kong = makeKongMeld(t);
                const cnt = guseall.slice();
                cnt[t] = 4;
                return `${joinHand(pickWinningTile(generateWinningGroups(11, cnt).flat()))}${joinSubtiles([kong.open])}~K=3`;
            }
            case 13: // 海底摸月
                return `${joinHand(pickWinningTile(genWinHand(pairsRate)))}~L=3`;
            case 14: // 河底捞鱼
                return `${joinHand(pickWinningTile(genWinHand(pairsRate)))}~L=0`;
            case 15: // 抢杠
                return `${joinHand(pickWinningTile(genWinHand(pairsRate)))}~R=0`;
            case 16: // 两立直
                return `${joinHand(pickWinningTile(genWinHand(pairsRate)))}!W`;
            case 18: { // 对对和
                const ex = displayGroups?.length ? displayExample : genToitoiExample();
                return joinHand(pickWinningTile(ex.closedTiles.slice())) + joinSubtiles(ex.opens);
            }
            case 22: // 三暗刻
                return genSanankoCalc(displayGroups?.length ? displayExample : genSanankoExample());
            case 23: // 三杠子
            case 43: // 四杠子
                return genKongsCalc(displayGroups?.length ? displayExample : genKongsExample(id === 43 ? 4 : 3));
            case 30: // 人和
                return `${joinHand(pickWinningTile(genWinHand(pairsRate)))}~F=0-${WIND_REV[28 + random(3)]}`;
            case 32: // 天和
                return `${joinHand(pickWinningTile(genWinHand(pairsRate)))}~F=3-E`;
            case 33: // 地和
                return `${joinHand(pickWinningTile(genWinHand(pairsRate)))}~F=3-${WIND_REV[28 + random(3)]}`;
            case 34: // 四暗刻
            case 35: { // 四暗刻单骑
                const ex = displayGroups?.length ? displayExample : generateJPDisplayExample(id);
                return `${joinHand(pickWinningTile(ex.groups.flat(), false, ex.win))}${ex.note === "ui_draw" ? "=3" : ""}`;
            }
            case 36: // 国士无双
            case 37: // 国士无双十三面
            case 46: // 九莲宝灯
            case 47: { // 纯正九莲宝灯
                const ex = displayGroups?.length ? displayExample : generateJPDisplayExample(id);
                return joinHand([...ex.groups[0], ex.win]);
            }
            case 4: // 断幺九
            case 11: // 一杯口
            case 17: // 七对子
            case 19: // 三色同顺
            case 20: // 三色同刻
            case 21: // 一气通贯
            case 24: // 混全带幺九
            case 25: // 混老头
            case 26: // 小三元
            case 27: // 纯全带幺九
            case 28: // 混一色
            case 29: // 两杯口
            case 31: // 清一色
            case 38: // 大三元
            case 39: // 字一色
            case 40: // 大七星
            case 41: // 大四喜
            case 42: // 小四喜
            case 44: // 绿一色
            case 45: // 清老头
            case 48: // 三色通贯
            case 49: // 无发绿一色
            case 50: // 三连刻
            case 51: // 四连刻
            case 52: // 一色三同顺
            case 53: // 一色四同顺
            case 54: // 大车轮
            case 55: // 大竹林
            case 56: // 大数邻
            case 57: // 小车轮
            case 58: // 小竹林
            case 59: // 小数邻
            case 73: // 清杯口
                return completeCalcHand(displayGroups?.length ? displayExample : generateJPDisplayExample(id, ruleData, allowPairs));
            case 60: // 燕返
                return `${joinHand(pickWinningTile(genWinHand(pairsRate)))}~C=0`;
            case 61: // 杠振
                return `${joinHand(pickWinningTile(genWinHand(pairsRate)))}~S=0`;
            case 62: // 一筒摸月
                return genTileWinCalc(9, [[9, 10, 11], [9, 9, 9], [9, 9]], "~L=3", { pairsRate });
            case 63: // 九筒捞鱼
                return genTileWinCalc(17, [[15, 16, 17], [17, 17, 17], [17, 17]], "~L=0", { pairsRate });
            case 64: { // 五筒开花
                const t = default_tris.filter((x) => x !== 13)[random(default_tris.length - 1)];
                const kong = makeKongMeld(t);
                const pats = [[11, 12, 13], [12, 13, 14], [13, 14, 15], [13, 13, 13], [13, 13]].filter((p) => !p.includes(t));
                return genTileWinCalc(13, pats, "~K=3", { opens: [kong.open], extraGuse: [[t, 4]] });
            }
            case 65: // 二索抢杠
                return genTileWinCalc(19, [[18, 19, 20], [19, 20, 21]], "~R=0", { extraGuse: [[19, 4]] });
            case 66: // 石上三年
                return `${joinHand(pickWinningTile(genWinHand(pairsRate)))}!W~L`;
            case 67: { // 五门齐
                const ex = displayGroups?.length ? displayExample : genFiveColorsExample(ruleData?.setting, allowPairs);
                const groups = Array.isArray(ex) ? ex : ex.groups;
                return `${joinHand(pickWinningTile(groups.flat()))}${ex.mw !== undefined ? `-${WIND_REV[ex.mw]}` : ""}`;
            }
            case 68: { // 十二落抬
                const ex = displayGroups?.length ? displayExample : genJuuNiRakudaiExample();
                return `${joinHand([ex.pair, ex.pair])}${joinSubtiles(ex.opens)}`;
            }
            case 69: { // 役牌-北
                const cnt = guse3p.slice();
                cnt[30] = 3;
                return joinHand(pickWinningTile([...generateWinningGroups(11, cnt).flat(), 30, 30, 30]));
            }
            case 70: { // 三风刻
                const ex = displayGroups?.length ? displayExample : genSanfuukoExample(ruleData?.setting);
                const cnt = guseall.slice();
                for (let w = 27; w <= 30; ++w) cnt[w] = 4;
                const windCmd = `${ex.gw !== undefined ? `+${WIND_REV[ex.gw]}` : ""}${ex.mw !== undefined ? `-${WIND_REV[ex.mw]}` : ""}`;
                return `${joinHand(pickWinningTile([...ex.pungs.flatMap((w) => [w, w, w]), ...generateWinningGroups(5, cnt).flat()]))}${windCmd}`;
            }
            case 71: // 开立直
                return `${joinHand(pickWinningTile(genWinHand(pairsRate)))}!O`;
            case 72: { // 百万石
                const s = ruleData?.setting;
                if (s && !s[60] && !s[61] && !s[62]) return null;
                const ex = displayExample?.opens || displayGroups?.length ? displayExample : generateJPDisplayExample(72, ruleData);
                if (ex?.opens) return joinHand(pickWinningTile(ex.closedTiles.slice())) + joinSubtiles(ex.opens);
                return completeCalcHand(ex);
            }
            default:
                return null;
        }
    }

    function genJPFuMeldExample(id) {
        const pool = id & 1 ? Orphan13Array : SIMPLE_TILES;
        const t = pool[random(pool.length)];
        const isConcealed = Boolean(id & 2);
        const isKong = Boolean(id & 4);
        if (isKong) {
            const meld = makeKongMeld(t, isConcealed ? 0 : (Math.random() < 0.5 ? 0.3 : 0.8));
            return { groups: [meld.display], open: meld.open, tile: t };
        }
        if (isConcealed) return { groups: [[t, t, t]], tile: t };
        const meld = makeOpenMeld([t, t, t], random(3) + 1);
        return { groups: [meld.display], open: meld.open, tile: t };
    }

    function generateJPFuDisplayExample(id) {
        if (id >= 0 && id <= 7) return genJPFuMeldExample(id);
        switch (id) {
            case 10: // 七对子
                return genPairsGroups();
            case 12: // 雀头-场风牌
            case 13: { // 雀头-自风牌
                const w = 27 + random(4);
                return {
                    groups: [[w, w]],
                    note: [id === 12 ? "jp_prevailing_wind" : "jp_seat_wind", `card_wind_${w}`]
                };
            }
            case 14: // 雀头-白
            case 15: // 雀头-发
            case 16: { // 雀头-中
                const d = 17 + id;
                return { groups: [[d, d]], fixed: true };
            }
            case 17: { // 边张
                const c = ColorFirstArray[random(3)];
                if (random(2)) return { groups: [[c + 7, c + 8], [c + 6]], seq: [c + 6, c + 7, c + 8], win: c + 6 };
                return { groups: [[c, c + 1], [c + 2]], seq: [c, c + 1, c + 2], win: c + 2 };
            }
            case 18: { // 坎张
                const s = default_seqs[random(default_seqs.length)];
                return { groups: [[s, s + 2], [s + 1]], seq: [s, s + 1, s + 2], win: s + 1 };
            }
            case 19: { // 单骑
                const t = default_tris[random(default_tris.length)];
                return { groups: [[t], [t]], win: t };
            }
            default:
                return [];
        }
    }

    function generateJPFuCalcExample(id, displayExample) {
        if (id >= 0 && id <= 7) {
            const ex = displayExample?.tile !== undefined ? displayExample : genJPFuMeldExample(id);
            if (ex.open) {
                const rest = generateWinningGroups(11, makeGuse([[ex.tile, id & 4 ? 4 : 3]])).flat();
                return joinHand(pickWinningTile(rest)) + joinSubtiles([ex.open]);
            }
            const rest = generateWinningGroups(11, makeGuse([[ex.tile, 4]])).flat();
            const win = rest[random(rest.length)];
            return joinHand(pickWinningTile([...rest, ex.tile, ex.tile, ex.tile], false, win));
        }
        const displayGroups = Array.isArray(displayExample) ? displayExample : displayExample?.groups;
        switch (id) {
            case 8: // 底符
                return `${joinHand(pickWinningTile(generateWinningGroups(14).flat()))}=3`;
            case 9: // 门前清荣和
                return `${joinHand(pickWinningTile(generateWinningGroups(14).flat()))}=0`;
            case 10: { // 七对子
                const ex = displayGroups?.length ? displayExample : genPairsGroups();
                return joinHand(pickWinningTile((Array.isArray(ex) ? ex : ex.groups).flat()));
            }
            case 11: { // 自摸
                const t = default_tris[random(default_tris.length)];
                const rest = generateWinningGroups(11, makeGuse([[t, 4]])).flat();
                return `${joinHand(pickWinningTile([...rest, t, t, t]))}=3`;
            }
            case 12: // 雀头-场风牌
            case 13: { // 雀头-自风牌
                const w = displayGroups?.[0]?.[0] ?? (27 + random(4));
                const others = [27, 28, 29, 30].filter((x) => x !== w);
                const other = others[random(others.length)];
                const hand = joinHand(pickWinningTile([...generateWinningGroups(12, makeGuse([[w, 4]])).flat(), w, w]));
                return id === 12 ? `${hand}+${WIND_REV[w]}-${WIND_REV[other]}` : `${hand}+${WIND_REV[other]}-${WIND_REV[w]}`;
            }
            case 14: // 雀头-白
            case 15: // 雀头-发
            case 16: { // 雀头-中
                const d = 17 + id;
                return joinHand(pickWinningTile([...generateWinningGroups(12, makeGuse([[d, 4]])).flat(), d, d]));
            }
            case 17: // 边张
            case 18: { // 坎张
                const ex = displayExample?.seq ? displayExample : generateJPFuDisplayExample(id);
                const s = ex.seq[0], c = s - (s % 9);
                const ban = ArraySeq(Math.max(c, s - 2), Math.min(c + 8, s + 4) + 1);
                const rest = generateWinningGroups(11, makeGuse(ban.map((x) => [x, 4]))).flat();
                return joinHand(pickWinningTile([...ex.seq, ...rest], false, ex.win));
            }
            case 19: { // 单骑
                const ex = displayExample?.win !== undefined ? displayExample : generateJPFuDisplayExample(19);
                const t = ex.win;
                const ban = t < 27 ? ArraySeq(Math.max(t - (t % 9), t - 2), Math.min(t - (t % 9) + 8, t + 2) + 1) : [t];
                const rest = generateWinningGroups(12, makeGuse(ban.map((x) => [x, 4]))).flat();
                return joinHand(pickWinningTile([...rest, t, t], false, t));
            }
            default:
                return null;
        }
    }

    // 国标番种与立直麻将役种严格同义映射（复用定义与示例生成器）
    const GB_JP_REF_MAP = {
        1: 41,  // 大四喜 -> JP #41 大四喜
        2: 38,  // 大三元 -> JP #38 大三元
        3: 44,  // 绿一色 -> JP #44 绿一色
        4: 47,  // 九莲宝灯 -> JP #47 纯正九莲宝灯 (九门听牌)
        7: 36,  // 十三幺 -> JP #36 国士无双
        8: 45,  // 清幺九 -> JP #45 清老头
        9: 42,  // 小四喜 -> JP #42 小四喜
        10: 26, // 小三元 -> JP #26 小三元
        11: 39, // 字一色 -> JP #39 字一色
        12: 34, // 四暗刻 -> JP #34 四暗刻
        14: 53, // 一色四同顺 -> JP #53 一色四同顺
        15: 51, // 一色四节高 -> JP #51 四连刻
        18: 25, // 混幺九 -> JP #25 混老头
        22: 31, // 清一色 -> JP #31 清一色
        23: 52, // 一色三同顺 -> JP #52 一色三同顺
        24: 50, // 一色三节高 -> JP #50 三连刻
        28: 21, // 清龙 -> JP #21 一气通贯
        32: 20, // 三同刻 -> JP #20 三色同刻
        33: 22, // 三暗刻 -> JP #22 三暗刻
        38: 70, // 三风刻 -> JP #70 三风刻
        39: 48, // 花龙 -> JP #48 三色通贯
        41: 19, // 三色三同顺 -> JP #19 三色同顺
        44: 13, // 妙手回春 -> JP #13 海底摸月
        48: 18, // 碰碰和 -> JP #18 对对和
        49: 28, // 混一色 -> JP #28 混一色
        51: 67, // 五门齐 -> JP #67 五门齐
        55: 24, // 全带幺 -> JP #24 混全带幺九
        56: 2,  // 不求人 -> JP #2 门前清自摸和
        68: 4,  // 断幺 -> JP #4 断幺九
        69: 11, // 一般高 -> JP #11 一杯口
        86: 32, // 天和 -> JP #32 天和
        89: 33  // 一巡自摸 -> JP #33 地和
    };
    const GB_JP_EXAMPLE_MAP = { 5: 43, 17: 23, 45: 14, 46: 12, 47: 15, 52: 68, 88: 30 }; // 仅复用牌例、拥有独立 GB_FANDESC_* 文案
    const GB_JP_FU_REF_MAP = { 77: 17, 78: 18, 79: 19 }; // 复用日麻符数定义与例牌生成器
    const GB_KONG_MODES = {
        53: () => [0, 0],         // 双暗杠
        57: () => [1, 1],         // 双明杠
        67: () => [0],            // 暗杠
        74: () => [1],            // 明杠
        82: () => shuffle([0, 1]) // 明暗杠
    };
    const GB_SHIFT_SPECS = {
        16: [4, [1, 2], true],       // 一色四步高
        30: [3, [1, 2], true],       // 一色三步高
        42: [3, 1, false, true],     // 三色三节高
        50: [3, 1, false],           // 三色三步高
        65: [2, 0, false, true],     // 双同刻
        70: [2, 0, false],           // 喜相逢
        71: [2, 3, true],            // 连六
        72: [2, 6, true]             // 老少副
    };

    const GB_MIXED_SPAN_SPECS = {
        94: [[0, 1, 2, 3], 3, true],  // 混四节
        95: [[0, 1, 2, 3], 3, false], // 混四步
        96: [[0, 1, 2], 2, true],     // 混三节
        97: [[0, 1, 2], 2, false],    // 混三步
        98: [[0, 3, 6], 2, false]     // 混龙
    };
    const GB_FLAG_CALC_CMDS = {
        58: () => "~Q",
        62: () => "=0",
        84: () => "!R",
        87: () => `~E=0-${WIND_REV[28 + random(3)]}`,
        93: () => "!H"
    };
    const GB_COMPLETE14_IDS = new Set([6, 13, 19, 20, 29, 31, 34, 35, 54, 59, 63, 64, 75, 85, 92, 94, 95]);

    function generateGBDisplayExample(id) {
        const jpId = GB_JP_REF_MAP[id] ?? GB_JP_EXAMPLE_MAP[id];
        if (jpId !== undefined) return generateJPDisplayExample(jpId, undefined, false);
        const jpFuId = GB_JP_FU_REF_MAP[id];
        if (jpFuId !== undefined) return generateJPFuDisplayExample(jpFuId);
        if (GB_SHIFT_SPECS[id]) return genShiftMeld(...GB_SHIFT_SPECS[id]);
        if (GB_MIXED_SPAN_SPECS[id]) return genMixedSuitedSpan(...GB_MIXED_SPAN_SPECS[id]);
        if (GB_GUSE_MAP[id]) return generateWinningGroups(14, GB_GUSE_MAP[id]);
        if (GB_KONG_MODES[id]) {
            const modes = GB_KONG_MODES[id]();
            return genKongsExample(modes.length, modes);
        }
        switch (id) {
            case 6: // 连七对
                return genShiftedPairs(ColorFirstArray[random(3)]);
            case 13: { // 一色双龙会
                const c = ColorFirstArray[random(3)];
                return [[c, c + 1, c + 2], [c, c + 1, c + 2], [c + 6, c + 7, c + 8], [c + 6, c + 7, c + 8], [c + 4, c + 4]];
            }
            case 19: // 七对
                return genPairsGroups(guseall, 2);
            case 20: // 七星不靠
                return [[...shuffle(KnitDragonSave[random(6)].slice()).slice(0, 7).sort((a, b) => a - b), ...ArraySeq(27, 34)]];
            case 21: // 全双刻
                return genToitoiExample(EVEN_TRIS);
            case 29: { // 三色双龙会
                const cols = shuffle(ColorFirstArray.slice(0, 3));
                const seqCols = cols.slice(0, 2).sort((a, b) => a - b);
                return [...seqCols.flatMap((c) => [[c, c + 1, c + 2], [c + 6, c + 7, c + 8]]), [cols[2] + 4, cols[2] + 4]];
            }
            case 31: // 全带五
                return generateWinningGroups(14, guseall, { seqs: FIVE_SEQS, tris: FIVE_TRIS, pairs: FIVE_TRIS });
            case 34: // 全不靠
                return [shuffle([...KnitDragonSave[random(6)], ...ArraySeq(27, 34)]).slice(0, 14).sort((a, b) => a - b)];
            case 35: { // 组合龙
                const k = KnitDragonSave[random(6)];
                return [k.slice(0, 3), k.slice(3, 6), k.slice(6, 9)];
            }
            case 54: // 双箭刻
                return shuffle([31, 32, 33]).slice(0, 2).sort((a, b) => a - b).map((d) => [d, d, d]);
            case 59: { // 箭刻
                const d = 31 + random(3);
                return [[d, d, d]];
            }
            case 60: // 圈风刻
                return genWindPungExample("gb_prevalent_wind");
            case 61: // 门风刻
                return genWindPungExample("gb_seat_wind");
            case 63: // 平和
                return generateWinningGroups(14, guseSuitsOnly, { tris: [] });
            case 64: { // 四归一
                const t = random(27);
                const suit = t - (t % 9);
                const seqs = default_seqs.filter((s) => s >= suit && s <= suit + 6 && t >= s && t <= s + 2);
                const mode = random(seqs.length >= 2 ? 3 : 2);
                if (mode === 2) {
                    let picked;
                    do {
                        picked = ArrayMap(4, () => seqs[random(seqs.length)]);
                    } while (new Set(picked).size < 2);
                    return picked.sort((a, b) => a - b).map((s) => [s, s + 1, s + 2]);
                }
                if (mode === 1) {
                    const picked = ArrayMap(2, () => seqs[random(seqs.length)]).sort((a, b) => a - b);
                    return [...picked.map((s) => [s, s + 1, s + 2]), [t, t]];
                }
                const s = seqs[random(seqs.length)];
                return [[t, t, t], [s, s + 1, s + 2]].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
            }
            case 66: // 双暗刻
                return shuffle(default_tris.slice()).slice(0, 2).sort((a, b) => a - b).map((t) => [t, t, t]);
            case 73: { // 幺九刻（不生成箭刻）
                const pool = [...TERMINAL_TRIS, 27, 28, 29, 30];
                const t = pool[random(pool.length)];
                return [[t, t, t]];
            }
            case 75: // 缺一门
                return generateWinningGroups(14, GUSE_GB_LACK[random(3)]);
            case 81: // 花牌
                return [[34 + random(8)]];
            case 85: { // 二五八将
                const t = ColorFirstArray[random(3)] + [1, 4, 7][random(3)];
                return [[t, t]];
            }
            case 92: // 四方大发财
                return { groups: [[27, 27, 27], [28, 28, 28], [29, 29, 29], [30, 30, 30], [32, 32]], fixed: true };
            case 99: { // 幺九头
                const t = TERMINAL_TRIS[random(TERMINAL_TRIS.length)];
                return [[t, t]];
            }
            case 100: // 八仙过海
                return { groups: [[34, 35, 36, 37], [38, 39, 40, 41]], fixed: true };
            case 101: { // 七抢一
                const r = 34 + random(8);
                return { groups: [ArraySeq(34, 42).filter((t) => t !== r), [r]], sep: "+" };
            }
            case 102: // 梅兰菊竹
                return { groups: [[38, 39, 40, 41]], fixed: true };
            case 103: // 春夏秋冬
                return { groups: [[34, 35, 36, 37]], fixed: true };
            case 104: { // 季花
                const w = random(4);
                return { groups: [[34 + w, 38 + w]], note: ["gb_seat_wind", `card_wind_${27 + w}`] };
            }
            case 105: // 混杠
                return { groups: [[42, 42, 42, 42]], fixed: true };
            default:
                return [];
        }
    }

    function generateGBCalcExample(id, displayExample, ruleData) {
        if (id === 52) {
            const noAddedKong = Boolean(ruleData?.setting?.[36]);
            const hasAddedKong = noAddedKong && displayExample?.opens?.some((o) => o.type > 4);
            const ex = (displayExample?.opens && !hasAddedKong) ? displayExample : genJuuNiRakudaiExample(!noAddedKong);
            return `${joinHand([ex.pair, ex.pair])}${joinSubtiles(ex.opens)}=0`;
        }
        const jpId = GB_JP_REF_MAP[id] ?? GB_JP_EXAMPLE_MAP[id] ?? (id === 60 ? 5 : id === 61 ? 6 : undefined);
        if (jpId !== undefined) return generateJPCalcExample(jpId, displayExample, undefined, false);
        const jpFuId = GB_JP_FU_REF_MAP[id];
        if (jpFuId !== undefined) return generateJPFuCalcExample(jpFuId, displayExample);
        if (id === 21) {
            const ex = displayExample?.closedTiles ? displayExample : genToitoiExample(EVEN_TRIS);
            return joinHand(pickWinningTile(ex.closedTiles.slice())) + joinSubtiles(ex.opens);
        }
        if (GB_KONG_MODES[id]) {
            const modes = GB_KONG_MODES[id]();
            return genKongsCalc(displayExample?.kongs ? displayExample : genKongsExample(modes.length, modes));
        }
        if (GB_FLAG_CALC_CMDS[id]) return `${joinHand(pickWinningTile(generateWinningGroups(14).flat()))}${GB_FLAG_CALC_CMDS[id]()}`;
        if (id === 80) {
            const groups = generateWinningGroups(14);
            const oi = random(4);
            const open = Object.assign(groups[oi].slice(), { type: random(3) + 1 });
            return `${joinHand(pickWinningTile(groups.filter((_, i) => i !== oi).flat()))}${joinSubtiles([open])}=3`;
        }
        if (id === 81) {
            const first = displayExample?.[0]?.[0];
            const pool = shuffle(ArraySeq(34, 42).filter((t) => t !== first));
            const flowers = (first !== undefined ? [first, ...pool.slice(0, random(8))] : pool.slice(0, random(8) + 1)).sort((a, b) => a - b);
            return `${joinHand(pickWinningTile(generateWinningGroups(14).flat()))}(${joinHand(flowers)})`;
        }
        if (id === 66) return genLiangankoCalc((displayExample?.length ? displayExample : generateGBDisplayExample(66)).map((g) => g[0]));
        if (id === 73) {
            const ex = displayExample?.length ? displayExample : generateGBDisplayExample(73);
            const t = ex[0][0];
            if (t < 27) return completeCalcHand(ex);
            const others = [27, 28, 29, 30].filter((w) => w !== t);
            return `${completeCalcHand(ex)}+${WIND_REV[others[random(others.length)]]}-${WIND_REV[others[random(others.length)]]}`;
        }
        if (id === 96 || id === 97 || id === 98) {
            const ex = displayExample?.length ? displayExample : generateGBDisplayExample(id);
            const flat = ex.flat();
            const cnt = guseall.slice();
            for (const t of flat) ++cnt[t];
            const minR = Math.min(...ex.map((g) => g[0] % 9));
            const opts = id === 96
                ? { tris: default_tris.filter((t) => t >= 27 || t % 9 < minR - 1 || t % 9 > minR + 3) }
                : { seqs: default_seqs.filter((sq) => (id === 98 ? (sq % 9 !== 0 && sq % 9 !== 3 && sq % 9 !== 6) : (sq % 9 < minR - 1 || sq % 9 > minR + 3))) };
            return joinHand(pickWinningTile([...flat, ...generateWinningGroups(14 - flat.length, cnt, opts).flat()]));
        }
        if (id === 99) {
            const ex = displayExample?.length ? displayExample : generateGBDisplayExample(99);
            const t = ex[0][0];
            return joinHand(pickWinningTile(fillGroups([], [t, t], makeGuse([[t, 2]]), { tris: SIMPLE_TILES }).flat()));
        }
        if (id === 100 || id === 102 || id === 103) {
            const fls = id === 100 ? ArraySeq(34, 42) : id === 102 ? ArraySeq(38, 42) : ArraySeq(34, 38);
            return `${joinHand(pickWinningTile(generateWinningGroups(14).flat()))}(${joinHand(fls)})`;
        }
        if (id === 104) {
            const f0 = displayExample?.groups?.[0]?.[0];
            const w = f0 !== undefined ? (f0 - 34) & 3 : random(4);
            const fls = Math.random() < 0.5 ? [34 + w, 38 + w] : [Math.random() < 0.5 ? 34 + w : 38 + w];
            return `${joinHand(pickWinningTile(generateWinningGroups(14).flat()))}(${joinHand(fls)})-${WIND_REV[27 + w]}`;
        }
        if (id === 105) return `${joinHand(pickWinningTile(generateWinningGroups(11).flat()))}[1j1j1j1j]`;
        if (id === 106) return joinHand(pickWinningTile(generateWinningGroups(14).flat()));
        if (GB_COMPLETE14_IDS.has(id) || GB_SHIFT_SPECS[id] || GB_GUSE_MAP[id]) {
            return completeCalcHand(displayExample?.length ? displayExample : generateGBDisplayExample(id));
        }
        return null;
    }

    function generateSCDisplayExample(id) {
        if (id === 1) return generateJPDisplayExample(31, undefined, true);
        if (id === 2) {
            const lack = random(3);
            return genToitoiExample(ArraySeq(0, 27).filter((t) => ColorArray[t] !== lack && [1, 4, 7].includes(t % 9)));
        }
        if (id === 3) {
            const lack = random(3);
            const tris = TERMINAL_TRIS.filter((t) => ColorArray[t] !== lack);
            const t = tris[random(tris.length)];
            return fillGroups([[t, t, t]], null, GUSE_SC_LACK[lack], {
                seqs: CHANTA_SEQS.filter((s) => ColorArray[s] !== lack),
                tris,
                pairs: tris
            });
        }
        if (id === 4) return genPairsGroups(GUSE_SC_LACK[random(3)], 2);
        if (id === 5 || id === 6) {
            const lack = random(3);
            return genToitoiExample(ArraySeq(0, 27).filter((t) => ColorArray[t] !== lack), id === 5);
        }
        if (id === 7) {
            if (Math.random() < 0.4) {
                const t = random(27);
                const kong = makeKongMeld(t, Math.random());
                return { groups: [kong.display], opens: [kong.open], kongTile: t };
            }
            return generateGBDisplayExample(64);
        }
        if (id === 15) {
            const g = GUSE_SC_TANYAO[random(3)];
            return Math.random() < 0.05 ? genPairsGroups(g, 2) : generateWinningGroups(14, g);
        }
        return [];
    }

    const genSCWinHand = (pairsRate = 0.05) => {
        const g = GUSE_SC_LACK[random(3)];
        return pairsRate && Math.random() < pairsRate ? generateWinningPairs(2, g) : generateWinningGroups(14, g).flat();
    };

    const SC_FLAG_CALC_CMDS = {
        8: ["~K=3", 0],
        9: ["~S=0", 0.05],
        10: ["~R=0", 0.05],
        12: ["~F=E=3", 0.05],
        13: ["~F=e=0", 0.05],
        14: ["", 0.05]
    };

    const scSuitPool = (c) => ArraySeq(c * 9, c * 9 + 9);
    const scLackPool = (lack) => ArraySeq(0, 27).filter((t) => ColorArray[t] !== lack);
    const scGeneralPool = (lack) => ArraySeq(0, 27).filter((t) => ColorArray[t] !== lack && [1, 4, 7].includes(t % 9));

    function genSCDragonPairs(pool) {
        let picked;
        do {
            picked = shuffle(pool.slice());
        } while (pool.length === 9 && picked.slice(0, 6).every((t) => t % 9 <= 2 || t % 9 >= 6));
        const q = picked[0];
        return [[q, q], [q, q], ...picked.slice(1, 6).map((t) => [t, t])].sort((a, b) => a[0] - b[0]);
    }

    function genSCKongs4(pool) {
        const picked = shuffle(pool.slice()).slice(0, 5);
        const melds = picked.slice(0, 4).sort((a, b) => a - b).map((t) => makeKongMeld(t, Math.random()));
        const pair = picked[4];
        return { groups: [[pair, pair], ...melds.map((m) => m.display)], closedTiles: [pair, pair], opens: melds.map((m) => m.open) };
    }

    function generateSCComboDisplayExample(id) {
        switch (id) {
            case 1: return genToitoiExample(scSuitPool(random(3)));
            case 2: return genToitoiExample(scGeneralPool(random(3)));
            case 3: {
                const c = random(3) * 9, tris = [c, c + 8], t = tris[random(2)];
                return fillGroups([[t, t, t]], null, GUSE_CHINITSU[c / 9], { seqs: [c, c + 6], tris, pairs: tris });
            }
            case 4: return genSCDragonPairs(scLackPool(random(3)));
            case 5: return genPairsGroups(GUSE_CHINITSU[random(3)], 1);
            case 6:
            case 8: return genSCDragonPairs(scGeneralPool(random(3)));
            case 7: return genSCDragonPairs(scSuitPool(random(3)));
            case 9: return genToitoiExample(scSuitPool(random(3)), false);
            case 10: return genToitoiExample(scGeneralPool(random(3)), false);
            case 11: return genSCKongs4(scLackPool(random(3)));
            case 12: return genSCKongs4(scSuitPool(random(3)));
            case 13: return genSCKongs4(scGeneralPool(random(3)));
            default: return [];
        }
    }

    function generateSCComboCalcExample(id, displayExample) {
        const ex = (Array.isArray(displayExample) ? displayExample.length : displayExample?.groups?.length) ? displayExample : generateSCComboDisplayExample(id);
        if (ex.closedTiles) return joinHand(pickWinningTile(ex.closedTiles.slice())) + joinSubtiles(ex.opens);
        return completeCalcHand(ex);
    }

    function generateSCCalcExample(id, displayExample) {
        if (id === 1) return generateJPCalcExample(31, displayExample);
        if (id === 3 || id === 4 || id === 7 || id === 15) {
            const ex = (Array.isArray(displayExample) ? displayExample : displayExample?.groups)?.length ? displayExample : generateSCDisplayExample(id);
            if (id === 7 && ex.opens?.length) {
                const lack = (Math.floor(ex.kongTile / 9) + 1 + random(2)) % 3;
                const cnt = GUSE_SC_LACK[lack].slice();
                cnt[ex.kongTile] = 4;
                const rest = generateWinningGroups(11, cnt).flat();
                return joinHand(pickWinningTile(rest)) + joinSubtiles(ex.opens);
            }
            const g = id === 7 ? GUSE_SC_LACK[(Math.floor((Array.isArray(ex) ? ex : ex.groups)[0][0] / 9) + 1 + random(2)) % 3] : guseall;
            return completeCalcHand(ex, g);
        }
        if (id === 2 || id === 5 || id === 6) {
            const ex = displayExample?.closedTiles ? displayExample : generateSCDisplayExample(id);
            return joinHand(pickWinningTile(ex.closedTiles.slice())) + joinSubtiles(ex.opens);
        }
        if (id === 11) return `${joinHand(pickWinningTile(genSCWinHand()))}~L=${random(2) ? 3 : 0}`;
        if (SC_FLAG_CALC_CMDS[id]) {
            const [cmd, pairsRate] = SC_FLAG_CALC_CMDS[id];
            return `${joinHand(pickWinningTile(genSCWinHand(pairsRate)))}${cmd}`;
        }
        return null;
    }

    const GUSE_NO_WINDS = makeGuse([[27, Infinity], [28, Infinity], [29, Infinity], [30, Infinity]]);

    function genTWPinfuExample(ruleData) {
        const needOpen = ruleData?.setting?.[7] === 0;
        const wc = random(3);
        const c = wc * 9 + random(7);
        const w = c % 9 === 0 ? c : c % 9 === 6 ? c + 2 : (Math.random() < 0.5 ? c : c + 2);
        const noWcGuse = makeGuse([
            ...ArraySeq(wc * 9, wc * 9 + 9).map((i) => [i, Infinity]),
            ...ArraySeq(27, sizeUT).map((i) => [i, Infinity])
        ]);
        const rest = generateWinningGroups(14, noWcGuse, { tris: [] });
        let opens = [];
        let closedMelds = rest.slice(0, 4);
        const waitSeq = [c, c + 1, c + 2];
        waitSeq.splice(waitSeq.indexOf(w), 1);
        if (needOpen) {
            const openMeld = makeOpenMeld(closedMelds[0], 1);
            closedMelds = closedMelds.slice(1);
            opens = [openMeld.open];
        }
        return {
            groups: [...closedMelds, waitSeq, rest[4], [w], ...(opens.length ? [makeOpenMeld(opens[0].slice(), opens[0].type).display] : [])],
            closedTiles: [...closedMelds.flat(), c, c + 1, c + 2, ...rest[4]],
            opens,
            win: w,
            note: "ui_claim"
        };
    }

    function generateTWDisplayExample(id, ruleData) {
        switch (id) {
            case 7:
                return genWindPungExample("gb_seat_wind");
            case 8:
                return genWindPungExample("gb_prevalent_wind");
            case 9: {
                const f = 34 + random(8);
                return { groups: [[f]], note: ["gb_seat_wind", `card_wind_${27 + ((f - 34) & 3)}`] };
            }
            case 11: {
                const d = 31 + random(3);
                return { groups: [[d, d, d]] };
            }
            case 12: {
                const mode = random(3);
                if (mode === 0) {
                    const base = random(3) * 9 + (random(2) ? 0 : 6);
                    const win = base % 9 === 0 ? base + 2 : base;
                    const pair = base % 9 === 0 ? [base, base + 1] : [base + 1, base + 2];
                    return { groups: [pair, [win]], waitMode: mode, waitBase: base, win };
                }
                if (mode === 1) {
                    const base = random(3) * 9 + random(7);
                    return { groups: [[base, base + 2], [base + 1]], waitMode: mode, waitBase: base, win: base + 1 };
                }
                const p = default_tris[random(default_tris.length)];
                return { groups: [[p], [p]], waitMode: mode, win: p };
            }
            case 13:
            case 18:
                return Object.assign(genJuuNiRakudaiExample(true, 5), { note: id === 13 ? "ui_draw" : "ui_claim" });
            case 14:
                return Object.assign(genKongsExample(1, [true]), { note: "ui_draw" });
            case 17:
                return genTWPinfuExample(ruleData);
            case 19:
                return { groups: [Math.random() < 0.5 ? [34, 35, 36, 37] : [38, 39, 40, 41]] };
            case 20:
                return shuffle(default_tris.slice()).slice(0, 3).sort((a, b) => a - b).map((t) => [t, t, t]);
            case 22:
                return genToitoiExample(default_tris, true, 5, true);
            case 23: {
                const pairD = 31 + random(3);
                const melds = [31, 32, 33].filter((d) => d !== pairD).map((d) => [d, d, d]);
                return fillGroups(melds, [pairD, pairD], GUSE_NO_DRAGONS, {}, 17);
            }
            case 24: {
                const { melds, head } = pickHonorGroups(random(3) + 1);
                return fillGroups(melds, head, GUSE_CHINITSU[random(3)], {}, 17);
            }
            case 25:
                return shuffle(default_tris.slice()).slice(0, 4).sort((a, b) => a - b).map((t) => [t, t, t]);
            case 27: {
                const picked = shuffle(default_tris.slice()).slice(0, 6);
                const pungs = picked.slice(0, 5).sort((a, b) => a - b);
                const pair = picked[5];
                return { groups: [...pungs.map((t) => [t, t, t]), [pair], [pair]], pungs, pair };
            }
            case 28:
                return [[31, 31, 31], [32, 32, 32], [33, 33, 33]];
            case 29: {
                const pairW = 27 + random(4);
                const melds = [27, 28, 29, 30].filter((w) => w !== pairW).map((w) => [w, w, w]);
                return fillGroups(melds, [pairW, pairW], GUSE_NO_WINDS, {}, 17);
            }
            case 30:
                return generateWinningGroups(17, GUSE_CHINITSU[random(3)]);
            case 31:
                return genToitoiExample(ArraySeq(27, 34), true, 5);
            case 32:
                if (ruleData?.setting && !ruleData.setting[36] && !ruleData.setting[37]) return [];
                return { groups: [[34, 35, 36, 37], [38, 39, 40, 41]], fixed: true };
            case 36:
                return [[27, 27, 27], [28, 28, 28], [29, 29, 29], [30, 30, 30]];
            case 37: {
                const picks = shuffle(ArraySeq(0, sizeUT)).slice(0, 8);
                return [[picks[0], picks[0], picks[0]], ...picks.slice(1).map((t) => [t, t])].sort((a, b) => a[0] - b[0]);
            }
            case 39: {
                const r = 34 + random(8);
                return { groups: [ArraySeq(34, 42).filter((t) => t !== r), [r]], sep: "+" };
            }
            case 41:
                return genKongsExample(4);
            case 42:
                return generateWinningGroups(17, guseSuitsOnly);
            case 43:
                return genKongsExample(1, [true]);
            case 44:
                return genKongsExample(1, [false]);
            case 45:
                return { groups: [[34, 35, 36, 37], [38, 39, 40, 41]], fixed: true, note: "ui_first_turn" };
            default:
                return [];
        }
    }

    function genTWSingleWaitCalc(ex) {
        const win = ex.win ?? default_tris[random(default_tris.length)];
        const seed = ex.waitMode === 0
            ? [ex.waitBase, ex.waitBase + 1, ex.waitBase + 2]
            : ex.waitMode === 1
                ? [ex.waitBase, ex.waitBase + 2, ex.waitBase + 1]
                : [win, win];
        const forbid = makeGuse(seed.map((t) => [t, t < 27 ? 4 : 3]));
        if (seed.length === 3) {
            const c = ColorArray[win] * 9;
            for (let i = c; i < c + 9; ++i) forbid[i] = Infinity;
        }
        for (let tries = 0; tries < 20; ++tries) {
            const rem = 17 - seed.length;
            const useOpen = seed.length === 2 || tries >= 10;
            const cnt = forbid.slice();
            const opens = [];
            let closedRest;
            if (useOpen) {
                const melds = ArrayMap(Math.floor(rem / 3), () => pickSupportMeld(cnt, { seqProb: 0.6, kongProb: 0.1, maxTriCnt: 1 }));
                melds.forEach((m) => opens.push(m.open));
                closedRest = rem % 3 ? (() => {
                    const avail = default_tris.filter((t) => cnt[t] <= 2 && t !== win);
                    const p = avail[random(avail.length)];
                    return [p, p];
                })() : [];
            } else {
                closedRest = generateWinningGroups(rem, cnt).flat();
            }
            const hand = [...closedRest, ...seed];
            const t16 = guseall.slice();
            for (let i = 0; i < hand.length - 1; ++i) ++t16[hand[i]];
            const waits = TWWaiting(t16, 0, [0, Infinity, Infinity, Infinity], hand.length - 1).ans;
            if (waits.length === 1 && waits[0] === win) {
                return `${joinHand(pickWinningTile(hand, false, win))}${joinSubtiles(opens)}=0`;
            }
        }
        const fbCnt = makeGuse([[win, 4]]);
        return `${joinHand([win, win])}${joinSubtiles(ArrayMap(5, () => pickSupportMeld(fbCnt, { seqProb: 0.6, kongProb: 0, maxTriCnt: 0 }).open))}=0`;
    }

    function genTWConcealedPungsCalc(pungs) {
        const cnt = makeGuse(pungs.map((t) => [t, 3]));
        const opens = ArrayMap(5 - pungs.length, () => pickSupportMeld(cnt, { seqProb: 0.65, kongProb: 0, maxTriCnt: 0 }).open);
        const availPairs = default_tris.filter((t) => cnt[t] === 0);
        const pair = availPairs[random(availPairs.length)];
        return `${joinHand(pickWinningTile([...pungs.flatMap((t) => [t, t, t]), pair, pair], false, pair))}${joinSubtiles(opens)}`;
    }

    const TW_FLAG_CALC_CMDS = {
        1: () => "=E",
        4: () => "=0",
        5: () => "=3",
        10: () => "~R=0",
        15: () => "~L=0",
        16: () => "~L=3",
        21: () => "!W=e",
        26: () => "!H",
        33: () => "~F=E=3",
        34: () => "~F=e=0",
        35: () => "~F=e=3",
        38: () => "!W!I=e",
        40: () => "!R"
    };

    const TW_COMPLETE17_GUSE = {
        11: GUSE_NO_DRAGONS,
        28: GUSE_NO_DRAGONS,
        36: GUSE_NO_WINDS
    };

    function generateTWCalcExample(id, displayExample, ruleData) {
        if (TW_FLAG_CALC_CMDS[id]) return `${joinHand(pickWinningTile(generateWinningGroups(17).flat()))}${TW_FLAG_CALC_CMDS[id]()}`;
        if (id === 2 || id === 3) return null;
        if (id === 6) {
            const groups = generateWinningGroups(17);
            const oi = random(5);
            const open = Object.assign(groups[oi].slice(), { type: random(3) + 1 });
            return `${joinHand(pickWinningTile(groups.filter((_, i) => i !== oi).flat()))}${joinSubtiles([open])}=3`;
        }
        if (id === 7 || id === 8) {
            const ex = displayExample?.groups?.length ? displayExample : generateTWDisplayExample(id, ruleData);
            const w = ex.groups[0][0];
            const others = [27, 28, 29, 30].filter((x) => x !== w);
            const other = others[random(others.length)];
            const hand = pickWinningTile([...generateWinningGroups(14, makeGuse([[w, 3]])).flat(), w, w, w]);
            return id === 7
                ? `${joinHand(hand)}+${WIND_REV[other]}-${WIND_REV[w]}`
                : `${joinHand(hand)}+${WIND_REV[w]}-${WIND_REV[other]}`;
        }
        if (id === 9) {
            const ex = displayExample?.groups?.length ? displayExample : generateTWDisplayExample(9, ruleData);
            const f0 = ex.groups[0][0];
            const w = (f0 - 34) & 3;
            const fls = Math.random() < 0.5 ? [f0] : [34 + w, 38 + w];
            return `${joinHand(pickWinningTile(generateWinningGroups(17).flat()))}(${joinHand(fls)})-${WIND_REV[27 + w]}`;
        }
        if (id === 12) return genTWSingleWaitCalc(displayExample?.win !== undefined ? displayExample : generateTWDisplayExample(12, ruleData));
        if (id === 13 || id === 18) {
            const ex = displayExample?.opens ? displayExample : generateTWDisplayExample(id, ruleData);
            return `${joinHand([ex.pair, ex.pair])}${joinSubtiles(ex.opens)}${id === 13 ? "=3" : "=0"}`;
        }
        if (id === 14) return `${genKongsCalc(displayExample?.kongs ? displayExample : generateTWDisplayExample(14, ruleData), 17)}~K=3`;
        if (id === 17) {
            const ex = (displayExample?.closedTiles && Boolean(displayExample.opens?.length) === (ruleData?.setting?.[7] === 0))
                ? displayExample
                : genTWPinfuExample(ruleData);
            return `${joinHand(pickWinningTile(ex.closedTiles.slice(), false, ex.win))}${joinSubtiles(ex.opens)}=0`;
        }
        if (id === 19) {
            const ex = displayExample?.groups?.length ? displayExample : generateTWDisplayExample(19, ruleData);
            return `${joinHand(pickWinningTile(generateWinningGroups(17).flat()))}(${joinHand(ex.groups[0])})`;
        }
        if (id === 20 || id === 25) {
            const ex = displayExample?.length === (id === 20 ? 3 : 4) ? displayExample : generateTWDisplayExample(id, ruleData);
            return genTWConcealedPungsCalc(ex.map((g) => g[0]));
        }
        if (id === 22) {
            const ex = displayExample?.closedTiles && displayExample?.opens?.length ? displayExample : generateTWDisplayExample(22, ruleData);
            return joinHand(pickWinningTile(ex.closedTiles.slice())) + joinSubtiles(ex.opens);
        }
        if (id === 27) {
            const ex = displayExample?.pungs ? displayExample : generateTWDisplayExample(27, ruleData);
            return joinHand(pickWinningTile([...ex.pungs.flatMap((t) => [t, t, t]), ex.pair, ex.pair], false, ex.pair));
        }
        if (id === 31) {
            const ex = displayExample?.closedTiles ? displayExample : generateTWDisplayExample(31, ruleData);
            return joinHand(pickWinningTile(ex.closedTiles.slice())) + joinSubtiles(ex.opens);
        }
        if (id === 32) {
            const s = ruleData?.setting;
            if (s && !s[36] && !s[37]) return null;
            const flStr = `(${joinHand(ArraySeq(34, 42))})=3`;
            return s && !s[37]
                ? `147m258p369s1234567z1m${flStr}`
                : `${joinHand(pickWinningTile(generateWinningGroups(17).flat()))}${flStr}`;
        }
        if (id === 37) {
            const ex = Array.isArray(displayExample) && displayExample.length === 8 ? displayExample : generateTWDisplayExample(37, ruleData);
            return joinHand(pickWinningTile(ex.flat()));
        }
        if (id === 39) return `147m258p369s1234567z1m(${joinHand(ArraySeq(34, 42))})=0`;
        if (id === 45) {
            const can32 = !ruleData?.fans || (ruleData.fans[32] > 0 && ruleData.setting?.[36] > 0);
            const can39 = !ruleData?.fans || ruleData.fans[39] > 0;
            if (!can32 && !can39) return null;
            return `147m258p369s1234567z1m(${joinHand(ArraySeq(34, 42))})~F=${can32 ? 3 : 0}`;
        }
        if (id === 41 || id === 43 || id === 44) return genKongsCalc(displayExample?.kongs ? displayExample : generateTWDisplayExample(id, ruleData), 17);
        if (id === 42) {
            const ex = Array.isArray(displayExample) && displayExample.length ? displayExample : generateTWDisplayExample(42, ruleData);
            return joinHand(pickWinningTile(ex.flat()));
        }
        if ([11, 23, 24, 28, 29, 30, 36].includes(id)) {
            const ex = (Array.isArray(displayExample) ? displayExample.length : displayExample?.groups?.length)
                ? displayExample
                : generateTWDisplayExample(id, ruleData);
            return completeCalcHand(ex, TW_COMPLETE17_GUSE[id] ?? guseall, 17);
        }
        return null;
    }

    global.GB_JP_REF_MAP = GB_JP_REF_MAP;
    global.GB_JP_FU_REF_MAP = GB_JP_FU_REF_MAP;
    global.genShiftSeq = genShiftSeq;

    global.generateRuleDisplayExample = function (rule, id, ruleData) {
        if (rule === "jp") return generateJPDisplayExample(id, ruleData);
        if (rule === "gb") return generateGBDisplayExample(id);
        if (rule === "sc") return generateSCDisplayExample(id);
        if (rule === "sc-combo") return generateSCComboDisplayExample(id);
        if (rule === "tw") return generateTWDisplayExample(id, ruleData);
        if (rule === "jp-fu") return generateJPFuDisplayExample(id);
        return [];
    };

    global.generateRuleCalcExample = function (rule, id, displayGroups, ruleData) {
        if (rule === "jp") return generateJPCalcExample(id, displayGroups, ruleData);
        if (rule === "gb") return generateGBCalcExample(id, displayGroups, ruleData);
        if (rule === "sc") return generateSCCalcExample(id, displayGroups);
        if (rule === "sc-combo") return generateSCComboCalcExample(id, displayGroups);
        if (rule === "tw") return generateTWCalcExample(id, displayGroups, ruleData);
        if (rule === "jp-fu") return generateJPFuCalcExample(id, displayGroups);
        return null;
    };

    global.hasRuleCalcExample = function (rule, id) {
        return (
            (rule === "jp" && id !== 0) ||
            (rule === "gb" && (GB_COMPLETE14_IDS.has(id) || [21, 60, 61, 66, 73, 80, 81, 96, 97, 98, 99, 100, 102, 103, 104, 105, 106].includes(id) || Boolean(GB_FLAG_CALC_CMDS[id] || GB_SHIFT_SPECS[id] || GB_GUSE_MAP[id] || GB_KONG_MODES[id] || GB_JP_EXAMPLE_MAP[id]) || GB_JP_REF_MAP[id] !== undefined || GB_JP_FU_REF_MAP[id] !== undefined)) ||
            (rule === "sc" && id >= 1 && id <= 15) ||
            (rule === "sc-combo" && id >= 1 && id <= 13) ||
            (rule === "tw" && id >= 1 && id <= 45 && id !== 2 && id !== 3) ||
            rule === "jp-fu"
        );
    };
})(typeof globalThis !== "undefined" ? globalThis : window);
