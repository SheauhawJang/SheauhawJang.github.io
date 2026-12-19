importScripts("mahjong.js?v=202612191842");
importScripts("mahjong-score.js?v=202612191842");
const MAX_OUTPUT_LENGTH = 12;
let aids = undefined;
let tiles, subtiles;
let tcnt, full_tcnt, subcnt;
const maskMultiply = (result, mask) => result.map((x, i) => (mask[i] ? x : Infinity));
function buildWaitEntry({ cnt, gcnt, bcnt }, saveObj, extra = {}) {
    if (gcnt !== undefined) return { ...extra, cnt, gcnt, bcnt, gans: saveObj.gans.slice(), ans: saveObj.ans.slice() };
    return { ...extra, cnt, ans: saveObj.ans.slice() };
}
function printWaiting(step, getWaiting, getSubchecks, fstep, seqCheck) {
    if (full_tcnt !== tcnt) {
        const save = getWaiting(step, undefined, undefined, (s) => s);
        const { ans, gans } = save;
        const bcnt = CountWaitingCards(tiles, subtiles, ans);
        const gcnt = gans !== undefined ? CountWaitingCards(tiles, subtiles, gans) : undefined;
        const waitRow = buildWaitEntry({ cnt: (gcnt ?? 0) + bcnt, gcnt, bcnt }, save);
        let opentip = [];
        function updateopen(i, j, verbKey) {
            (--tiles[i], --tiles[j], (subtiles[i] += 3), (full_tcnt -= 3), (tcnt -= 2), ++subcnt, aids[1].push([{ id: i }, { id: j }, { id: JokerC }]));
            const openstep = fstep().step;
            if (openstep < step && openstep >= 0) opentip.push({ hand: [i, j], verbKey });
            (++tiles[i], ++tiles[j], (subtiles[i] -= 3), (full_tcnt += 3), (tcnt += 2), --subcnt, aids[1].pop());
        }
        for (let i = 0; i < sizeUT; ++i) if (tiles[i] >= 2) updateopen(i, i, "pong");
        for (let i = 0; i < sizeUT; ++i) {
            if ((seqCheck(i) || seqCheck(i - 1)) && tiles[i] >= 1 && tiles[i + 1] >= 1) updateopen(i, i + 1, "chi");
            if (seqCheck(i) && tiles[i] >= 1 && tiles[i + 2] >= 1) updateopen(i, i + 2, "chi");
        }
        return { data: { mode: "wait", waitRow, melds: opentip }, ans: { waiting: save } };
    } else {
        const [save, nxt_save, kang_save] = [Array(sizeAT), Array(sizeAT), Array(sizeUT)];
        const [cnts, nxt_cnts, kang_cnts] = [[], [], []];
        const subchecks = getSubchecks();
        const { dischecks, getchecks } = subchecks;
        for (let i = 0; i < sizeAT; ++i) {
            if (!tiles[i]) continue;
            (--tiles[i], ++subtiles[i]);
            save[i] = getWaiting(step, dischecks[i], getchecks, (s) => s?.[i]);
            const { ans, gans, checked } = save[i];
            if (checked) {
                const cnt = CountWaitingCards(tiles, subtiles, ans);
                if (gans !== undefined) {
                    const gcnt = CountWaitingCards(tiles, subtiles, gans);
                    cnts.push({ cnt: cnt + gcnt, bcnt: cnt, gcnt, id: i });
                } else cnts.push({ cnt, id: i });
            } else {
                nxt_save[i] = getWaiting(step + 1, undefined, undefined, () => undefined);
                const { ans, gans } = nxt_save[i];
                const cnt = CountWaitingCards(tiles, subtiles, ans);
                if (gans !== undefined) {
                    const gcnt = CountWaitingCards(tiles, subtiles, gans);
                    if (ans.length + gans.length > 0) nxt_cnts.push({ cnt: cnt + gcnt, bcnt: cnt, gcnt, id: i });
                } else if (ans.length > 0) nxt_cnts.push({ cnt, id: i });
            }
            (++tiles[i], --subtiles[i]);
            if (i < sizeUT && tiles[i] >= 4) {
                (((tiles[i] -= 4), (subtiles[i] += 4), (full_tcnt -= 3), (tcnt -= 4), ++subcnt), aids[1].push(Array(4).fill({ id: i })));
                const { step: stepk, discheck } = fstep();
                kang_save[i] = getWaiting(stepk, discheck, undefined, () => undefined);
                const pushf = stepk === step ? (u, id) => cnts.push({ ...u, id: id + sizeAT }) : (u, id) => kang_cnts.push({ ...u, id, step: stepk });
                const { ans, gans } = kang_save[i];
                const cnt = CountWaitingCards(tiles, subtiles, ans);
                if (gans !== undefined) {
                    const gcnt = CountWaitingCards(tiles, subtiles, gans);
                    pushf({ cnt: cnt + gcnt, bcnt: cnt, gcnt }, i);
                } else pushf({ cnt }, i);
                (((tiles[i] += 4), (subtiles[i] -= 4), (full_tcnt += 3), (tcnt += 4), --subcnt), aids[1].pop());
            }
        }
        const cmp = (a, b) => {
            if ("step" in a && "step" in b && a.step !== b.step) return a.step - b.step;
            if (b.cnt !== a.cnt) return b.cnt - a.cnt;
            if ("gcnt" in a && "gcnt" in b) return b.gcnt - a.gcnt;
            return 0;
        };
        cnts.sort(cmp);
        nxt_cnts.sort(cmp);
        kang_cnts.sort(cmp);
        const rows = cnts.map((entry) => {
            const rid = entry.id >= sizeAT ? entry.id - sizeAT : entry.id;
            const verbKey = rid !== entry.id ? "kang" : isFlower(rid) ? "bu" : "da";
            return buildWaitEntry(entry, rid !== entry.id ? kang_save[rid] : save[rid], { verbKey, tile: rid });
        });
        const backtrack = nxt_cnts.length
            ? { step: step + 1, rows: nxt_cnts.map((entry) => buildWaitEntry(entry, nxt_save[entry.id], { verbKey: isFlower(entry.id) ? "bu" : "da", tile: entry.id })) }
            : null;
        const kangs = kang_cnts.map((entry) => buildWaitEntry(entry, kang_save[entry.id], { verbKey: "kang", tile: entry.id, step: entry.step }));
        return { data: { mode: "discard", rows, backtrack, kangs }, ans: { waiting: save, subchecks } };
    }
}
function pushNormalDecomp(odvd, tiles, full_tcnt, dvd, maxSlots) {
    if (BigInt(maxSlots) < dvd.cnt) {
        odvd.unshift({ formKey: "normal", overflowCnt: String(dvd.cnt) });
        return 1n;
    }
    const ots = WinOutput(tiles, full_tcnt, dvd.dvd, Math.max(maxSlots, 1));
    const items = ots.map((groups) => ({ formKey: "normal", groups }));
    odvd.unshift(...items);
    return dvd.cnt;
}
function makeStepData(patch) {
    return { kind: "step", bestStep: null, bestForms: [], forms: [], kyushukyuhai: null, decomp: null, waitings: null, swap3: null, ...patch };
}
function createFormPusher(forms) {
    return (key, step) => {
        forms.push({ key, step });
        postMessage({ data: makeStepData({ forms: forms.slice() }) });
        return step;
    };
}
function buildJPDecomp(substep, dvds) {
    const odvd = [];
    if (substep[1] === -1) odvd.push({ formKey: "pair7", groups: (dvds[1] ??= PairOutput(tiles)) });
    if (substep[2] === -1) odvd.push({ formKey: "kokushi", groups: (dvds[2] ??= OrphanOutput(tiles)) });
    if (substep[0] === -1) pushNormalDecomp(odvd, tiles, full_tcnt, (dvds[0] ??= windvd(tiles, full_tcnt)), MAX_OUTPUT_LENGTH - odvd.length);
    return { titleKey: "windvd", items: odvd, elseCount: null, elseTailKey: "windvd_else_tail" };
}
function normalStep() {
    let step = Step(tiles, tcnt, full_tcnt);
    const base = makeStepData({ bestStep: step });
    postMessage({ data: base });
    let dvd = undefined;
    let win = step === -1 && full_tcnt > 0;
    let ready = step === 0 && full_tcnt === tcnt + 1;
    let decomp = null;
    if (win || ready) {
        if (ready) ++tiles[JokerC];
        dvd = windvd(tiles, full_tcnt);
        const ots = WinOutput(tiles, full_tcnt, dvd.dvd, MAX_OUTPUT_LENGTH);
        const rem = BigInt(ots.length) < dvd.cnt ? String(dvd.cnt - BigInt(ots.length)) : null;
        decomp = {
            titleKey: ready ? "readydvd" : "windvd",
            items: ots.map((groups) => ({ formKey: null, groups })),
            elseCount: rem,
            elseTailKey: ready ? "readydvd_else_tail" : "windvd_else_tail",
        };
        if (ready) --tiles[JokerC];
    }
    const r = printWaiting(
        step,
        (s, d, g) => NormalWaiting(tiles, s, full_tcnt, d, g),
        () => NormalPrecheck(tiles, step, full_tcnt),
        () => ({ step: Step(tiles, tcnt, full_tcnt), discheck: 1 }),
        SeqCheck,
    );
    return { data: { ...base, decomp, waitings: r.data }, step, save: r.ans, dvd };
}
function getKyushukyuhaiInfo() {
    const count = OrphanCount(tiles).count;
    let statusKey = "unavailable";
    if (count >= 9) statusKey = "available";
    else if (count === 8 && full_tcnt !== tcnt) statusKey = "waiting";
    return { statusKey, count };
}
const JP_FORM_KEYS = ["normal", "pair7", "kokushi"];
function JPStep(mask, rsubstep = Array(3).fill(Infinity), dvds = Array(3)) {
    const forms = [];
    let substep = Array(3).fill(Infinity);
    const pushForm = createFormPusher(forms);
    if (rsubstep[0] === Infinity) rsubstep[0] = Step(tiles, tcnt, full_tcnt, 4);
    if (mask && mask[0]) substep[0] = pushForm("normal", rsubstep[0]);
    if (full_tcnt === 14 && subcnt === 0) {
        if (rsubstep[1] === Infinity) rsubstep[1] = PairStep(tiles, true);
        if (mask && mask[1]) substep[1] = pushForm("pair7", rsubstep[1]);
        if (rsubstep[2] === Infinity) rsubstep[2] = OrphanStep(tiles);
        if (mask && mask[2]) substep[2] = pushForm("kokushi", rsubstep[2]);
    }
    if (!mask) return rsubstep;
    const stepJP = Math.min(...substep);
    if (stepJP === Infinity) return { data: null, substep: rsubstep, dvds };
    const bestForms = JP_FORM_KEYS.filter((_, idx) => substep[idx] === stepJP);
    const kyushukyuhai = rsubstep[2] !== Infinity ? getKyushukyuhaiInfo() : null;
    const base = makeStepData({ bestStep: stepJP, bestForms, forms, kyushukyuhai });
    postMessage({ data: base });
    const decomp = stepJP === -1 && full_tcnt > 0 ? buildJPDecomp(substep, dvds) : null;
    const r = printWaiting(
        stepJP,
        (s, d, g) => JPWaiting(tiles, s, substep, full_tcnt, d, g),
        () => JPPrecheck(tiles, stepJP, substep, full_tcnt),
        () => {
            const ans = maskMultiply(JPStep(), mask);
            return { step: Math.min(...ans), discheck: ans.map((x) => x !== Infinity) };
        },
        SeqCheck,
    );
    return { data: { ...base, decomp, waitings: r.data }, substep: rsubstep, dvds };
}
function JP3pStep(mask, rsubstep = Array(3).fill(Infinity), dvds = Array(3)) {
    const forms = [];
    let substep = Array(3).fill(Infinity);
    const pushForm = createFormPusher(forms);
    if (rsubstep[0] === Infinity) rsubstep[0] = Step(tiles, tcnt, full_tcnt, 4, guse3p);
    if (mask && mask[0]) substep[0] = pushForm("normal", rsubstep[0]);
    if (full_tcnt === 14 && subcnt === 0) {
        if (rsubstep[1] === Infinity) rsubstep[1] = PairStep(tiles, true, guse3p);
        if (mask && mask[1]) substep[1] = pushForm("pair7", rsubstep[1]);
        if (rsubstep[2] === Infinity) rsubstep[2] = OrphanStep(tiles);
        if (mask && mask[2]) substep[2] = pushForm("kokushi", rsubstep[2]);
    }
    if (!mask) return rsubstep;
    const step3p = Math.min(...substep);
    if (step3p === Infinity) return { data: null, substep: rsubstep, dvds };
    const bestForms = JP_FORM_KEYS.filter((_, idx) => substep[idx] === step3p);
    const kyushukyuhai = rsubstep[2] !== Infinity ? getKyushukyuhaiInfo() : null;
    const base = makeStepData({ bestStep: step3p, bestForms, forms, kyushukyuhai });
    postMessage({ data: base });
    const decomp = step3p === -1 && full_tcnt > 0 ? buildJPDecomp(substep, dvds) : null;
    const r = printWaiting(
        step3p,
        (s, d, g) => JP3pWaiting(tiles, s, substep, full_tcnt, d, g),
        () => JP3pPrecheck(tiles, step3p, substep, full_tcnt),
        () => {
            const ans = maskMultiply(JP3pStep(), mask);
            return { step: Math.min(...ans), discheck: ans.map((x) => x !== Infinity) };
        },
        () => false,
    );
    return { data: { ...base, decomp, waitings: r.data }, substep: rsubstep, dvds };
}
function GBStep(mask, save, rsubstep = Array(5).fill(Infinity), dvds = Array(5)) {
    const forms = [];
    let substep = Array(5).fill(Infinity);
    const pushForm = createFormPusher(forms);
    if (rsubstep[0] === Infinity) rsubstep[0] = Step(tiles, tcnt, full_tcnt);
    if (mask && mask[0]) substep[0] = pushForm("normal", rsubstep[0]);
    if (full_tcnt === 14 && subcnt === 0) {
        if (rsubstep[1] === Infinity) rsubstep[1] = PairStep(tiles, false);
        if (mask && mask[1]) substep[1] = pushForm("pair7", rsubstep[1]);
        if (rsubstep[2] === Infinity) rsubstep[2] = OrphanStep(tiles, false);
        if (mask && mask[2]) substep[2] = pushForm("orphan13", rsubstep[2]);
        if (rsubstep[3] === Infinity) rsubstep[3] = full_tcnt - 1 - Bukao16Count(tiles);
        if (mask && mask[3]) substep[3] = pushForm("quanbukaoxing", rsubstep[3]);
    }
    if (full_tcnt >= 9) {
        if (rsubstep[4] === Infinity) rsubstep[4] = KnitDragonStep(tiles, full_tcnt);
        if (mask && mask[4]) substep[4] = pushForm("zuhelongxing", rsubstep[4]);
    }
    if (!mask) return rsubstep;
    const stepGB = Math.min(...substep);
    if (stepGB === Infinity) return { data: null, substep: rsubstep, dvds };
    const gbKeys = ["normal", "pair7", "orphan13", "quanbukaoxing", "zuhelongxing"];
    const bestForms = gbKeys.filter((_, idx) => substep[idx] === stepGB);
    const base = makeStepData({ bestStep: stepGB, bestForms, forms });
    postMessage({ data: base });
    let decomp = null;
    if (stepGB === -1 && full_tcnt > 0) {
        const odvd = [];
        let cnt = 0n;
        if (substep[1] === -1) (++cnt, odvd.push({ formKey: "pair7", groups: (dvds[1] ??= PairOutput(tiles)) }));
        if (substep[2] === -1) (++cnt, odvd.push({ formKey: "orphan13", groups: (dvds[2] ??= OrphanOutput(tiles)) }));
        if (substep[3] === -1) {
            dvds[3] ??= Bukao16Output(tiles);
            cnt += BigInt(dvds[3].length);
            odvd.push(...dvds[3].map((groups) => ({ formKey: "quanbukaoxing", groups })));
        }
        if (substep[4] === -1) {
            let opt_size = MAX_OUTPUT_LENGTH - odvd.length;
            if (substep[0] === -1) --opt_size;
            const ans = KnitDragonOutput(tiles, full_tcnt, opt_size, dvds[4]);
            dvds[4] ??= ans.save;
            cnt += ans.cnt;
            odvd.push(...ans.ots.map((groups) => ({ formKey: "zuhelongxing", groups })));
        }
        if (substep[0] === -1) cnt += pushNormalDecomp(odvd, tiles, full_tcnt, (dvds[0] ??= windvd(tiles, full_tcnt)), MAX_OUTPUT_LENGTH - odvd.length);
        decomp = {
            titleKey: "windvd",
            items: odvd,
            elseCount: BigInt(odvd.length) < cnt ? String(cnt - BigInt(odvd.length)) : null,
            elseTailKey: "windvd_else_tail",
        };
    }
    const r = printWaiting(
        stepGB,
        (s, d, g, f) => GBWaiting(tiles, s, substep, full_tcnt, f(save.waiting), d, g),
        () => GBPrecheck(tiles, stepGB, substep, full_tcnt, save.subchecks),
        () => {
            const ans = maskMultiply(GBStep(), mask);
            return { step: Math.min(...ans), discheck: ans.map((x) => x !== Infinity) };
        },
        SeqCheck,
    );
    return { data: { ...base, decomp, waitings: r.data }, substep: rsubstep, dvds };
}
function TWStep(mask, save, rsubstep = Array(4).fill(Infinity), dvds = Array(4), nicoDisjoint = false) {
    const forms = [];
    let substep = Array(4).fill(Infinity);
    const pushForm = createFormPusher(forms);
    if (rsubstep[0] === Infinity) rsubstep[0] = Step(tiles, tcnt, full_tcnt);
    if (mask && mask[0]) substep[0] = pushForm("normal", rsubstep[0]);
    if (full_tcnt === 17 && subcnt === 0) {
        if (rsubstep[1] === Infinity) rsubstep[1] = NiconicoStep(tiles, undefined, nicoDisjoint);
        if (mask && mask[1]) substep[1] = pushForm("niconico", rsubstep[1]);
        if (rsubstep[2] === Infinity) rsubstep[2] = OrphanMeldStep(tiles);
        if (mask && mask[2]) substep[2] = pushForm("orphan13", rsubstep[2]);
        if (rsubstep[3] === Infinity) rsubstep[3] = Buda16Step(tiles);
        if (mask && mask[3]) substep[3] = pushForm("shiliubudaxing", rsubstep[3]);
    }
    if (!mask) return rsubstep;
    const stepTW = Math.min(...substep);
    if (stepTW === Infinity) return { data: null, substep: rsubstep, dvds };
    const twKeys = ["normal", "niconico", "orphan13", "shiliubudaxing"];
    const bestForms = twKeys.filter((_, idx) => substep[idx] === stepTW);
    const base = makeStepData({ bestStep: stepTW, bestForms, forms });
    postMessage({ data: base });
    let decomp = null;
    if (stepTW === -1 && full_tcnt > 0) {
        const odvd = [];
        let cnt = 0n;
        if (substep[1] === -1) {
            dvds[1] ??= NiconicoOutput(tiles, nicoDisjoint);
            cnt += BigInt(dvds[1].length);
            odvd.push(...dvds[1].map((groups) => ({ formKey: "niconico", groups })));
        }
        if (substep[2] === -1) {
            dvds[2] ??= OrphanMeldOutput(tiles);
            cnt += BigInt(dvds[2].length);
            odvd.push(...dvds[2].map((groups) => ({ formKey: "orphan13", groups })));
        }
        if (substep[3] === -1) (++cnt, odvd.push({ formKey: "shiliubudaxing", groups: (dvds[3] ??= Buda16Output(tiles)) }));
        if (substep[0] === -1) cnt += pushNormalDecomp(odvd, tiles, full_tcnt, (dvds[0] ??= windvd(tiles, full_tcnt)), MAX_OUTPUT_LENGTH - odvd.length);
        decomp = {
            titleKey: "windvd",
            items: odvd,
            elseCount: BigInt(odvd.length) < cnt ? String(cnt - BigInt(odvd.length)) : null,
            elseTailKey: "windvd_else_tail",
        };
    }
    const r = printWaiting(
        stepTW,
        (s, d, g, f) => TWWaiting(tiles, s, substep, full_tcnt, f(save.waiting), d, g, nicoDisjoint),
        () => TWPrecheck(tiles, stepTW, substep, full_tcnt, save.subchecks, undefined, nicoDisjoint),
        () => {
            const ans = maskMultiply(TWStep(undefined, undefined, undefined, undefined, nicoDisjoint), mask);
            return { step: Math.min(...ans), discheck: ans.map((x) => x !== Infinity) };
        },
        SeqCheck,
    );
    return { data: { ...base, decomp, waitings: r.data }, substep: rsubstep, dvds };
}
function SCStep(mask, rsubstep = Array(3).fill(Infinity), dvds = Array(2)) {
    const forms = [];
    const pushForm = createFormPusher(forms);
    let substep = Array(3).fill(Infinity);
    const locarr = ["quewan", "quetong", "quetiao"];
    let sublimit = Array(3).fill(true);
    for (let i = 0; i < aids[1].length; ++i) {
        for (let j = 0; j < aids[1][i].length; ++j) {
            let [id, c] = [aids[1][i][j].id, -1];
            if (id < 27) c = ColorArray[id];
            else if (id >= 43 && id <= 45) c = id - 43;
            if (c >= 0 && c < 3) sublimit[c] = false;
        }
    }
    for (let i = 0; i < 3; ++i) {
        if (rsubstep[i] === Infinity) rsubstep[i] = sublimit[i] ? SCStepArray(tiles, full_tcnt, subcnt, i) : [Infinity, Infinity];
        if (mask && mask[i] && sublimit[i]) substep[i] = pushForm(locarr[i], Math.min(...rsubstep[i]));
    }
    if (!mask) return rsubstep;
    const stepsc = Math.min(...substep);
    if (stepsc === Infinity) return { data: null, substep: rsubstep, dvds };
    const bestForms = locarr.filter((_, i) => substep[i] === stepsc);
    const base = makeStepData({ bestStep: stepsc, bestForms, forms });
    postMessage({ data: base });
    let decomp = null;
    if (stepsc === -1 && full_tcnt > 0) {
        const odvd = [];
        if (Math.min(...rsubstep.map((x) => x[1])) === -1) odvd.push({ formKey: "pair7", groups: (dvds[1] ??= PairOutput(tiles)) });
        if (Math.min(...rsubstep.map((x) => x[0])) === -1) pushNormalDecomp(odvd, tiles, full_tcnt, (dvds[0] ??= windvd(tiles, full_tcnt)), MAX_OUTPUT_LENGTH - odvd.length);
        decomp = { titleKey: "windvd", items: odvd, elseCount: null, elseTailKey: "windvd_else_tail" };
    }
    const flatten = () => SCStep().map((x) => Math.min(...x));
    const r = printWaiting(
        stepsc,
        (s, d, g) => SCWaiting(tiles, s, substep, full_tcnt, subcnt, d, g),
        () => SCPrecheck(tiles, stepsc, substep, full_tcnt, subcnt),
        () => {
            const ans = maskMultiply(flatten(), mask);
            return { step: Math.min(...ans), discheck: ans.map((x) => x !== Infinity) };
        },
        () => false,
    );
    const baseDone = { ...base, decomp, waitings: r.data };
    postMessage({ data: baseDone });
    let swap3 = null;
    if (full_tcnt === 14 && subcnt === 0) {
        let change = new Map();
        function dfs(color, seleted = [], number = 0) {
            if (number === 9) {
                if (seleted.length !== 3) return;
                const step = Math.min(...maskMultiply(flatten(), mask));
                if (!change.has(step)) change.set(step, []);
                change.get(step).push(seleted.slice());
            }
            const id = ColorFirstArray[color] + number;
            for (let i = Math.min(3 - seleted.length, tiles[id]); i >= 0; --i) {
                ((tiles[id] -= i), seleted.push(...Array(i).fill(id)));
                dfs(color, seleted, number + 1);
                ((tiles[id] += i), (seleted.length -= i));
            }
        }
        for (let i = 0; i < 3; ++i) dfs(i);
        if (change.size > 0) swap3 = [...change.entries()].sort((a, b) => a[0] - b[0]).map(([step, combos]) => ({ step, combos }));
    }
    return { data: { ...baseDone, swap3 }, substep: rsubstep, dvds };
}
let lastProgressPost = 0;
function postDebugInfoGlobal(st, m, cm, data = null, done = null) {
    const now = Date.now();
    if (!(data && data.kind === "listen-score") && now - lastProgressPost < PROGRESS_MIN_MS) return;
    lastProgressPost = now;
    const t = now - st;
    const predict_t = cm > 0 ? Math.round((t * m) / cm) : 0;
    const rate = m > 0 ? (cm / m) * 100 : 0;
    const debug = { rate: rate.toFixed(2), used: t, est: predict_t, rem: Math.max(0, predict_t - t) };
    if (done !== null) ((debug.done = done), (debug.total = m));
    postMessage({ debug, data });
}
function listenScore(run, stepFn, mode, fake = true, onProgress = postDebugInfoGlobal) {
    tcnt = full_tcnt;
    return runListenScore(aids, tiles, (s, onSub) => run(s, { report: false, onProgress: onSub }), stepFn, fake, mode, onProgress);
}
self.onmessage = function (e) {
    const st = new Date();
    lastProgressPost = 0;
    let task = e.data.task;
    let result;
    if (e.data.aids !== undefined) {
        ({ aids, tiles, subtiles } = e.data);
        full_tcnt = tcnt = aids[0].length;
        if (tcnt % 3 === 1) ++full_tcnt;
        subcnt = aids[1].length;
    }
    switch (task) {
        case 0: {
            result = normalStep();
            break;
        }
        case 1: {
            let { mask, dvds } = e.data;
            result = JPStep(mask, undefined, dvds);
            break;
        }
        case 2: {
            let { mask, steps, save, dvds } = e.data;
            result = GBStep(mask, save, steps, dvds);
            break;
        }
        case 3: {
            let { mask, steps, save, dvds, nicoDisjoint = false } = e.data;
            result = TWStep(mask, save, steps, dvds, nicoDisjoint);
            break;
        }
        case 4: {
            let { mask, steps, dvds } = e.data;
            result = JP3pStep(mask, steps, dvds);
            break;
        }
        case 5: {
            let { mask, steps, dvds } = e.data;
            result = SCStep(mask, steps, dvds);
            break;
        }
        case "gb-score": {
            const { substeps, gw, mw, wt, info, setting, fans, wintMode } = e.data;
            if (fans) applyGBFans(fans);
            const run = (s, o) => GBScore(aids, tiles, s, gw, mw, wt, info, setting, wintMode, o);
            const activeMin = Math.min(...maskMultiply(substeps, setting.slice(65, 70)));
            if (full_tcnt === tcnt || activeMin !== 0) {
                result = run(substeps, { onProgress: postDebugInfoGlobal });
            } else {
                const fw = GBScoreArray[100] > 0 && hasFull8Flowers(aids[2]) ? run(substeps, { report: false }).data : null;
                const flowerWin = fw && !fw.wrongWin ? fw : null;
                const onProg = flowerWin ? (st, m, cm, d, done) => postDebugInfoGlobal(st, m, cm, d ? { ...d, flowerWin } : null, done) : postDebugInfoGlobal;
                result = listenScore(run, () => maskMultiply(GBStep(), setting.slice(65, 70)), "gb", true, onProg);
                if (flowerWin) result.data.flowerWin = flowerWin;
            }
            break;
        }
        case "jp-score": {
            const { substeps, gw, mw, wt, info, setting, fan0, fan1, fus, cap, wintMode, honba = 0 } = e.data;
            applyJPScores(fan0, fan1, fus, setting, cap);
            const run = (s, o) => JPScore(aids, tiles, s, gw, mw, wt, info, setting, wintMode, { ...o, honba });
            result = full_tcnt === tcnt ? run(substeps, { onProgress: postDebugInfoGlobal }) : listenScore(run, () => maskMultiply((setting[49] ? JP3pStep : JPStep)(), [!setting[58] && JPFuArray[8] > 0, JPFuArray[10] > 0, !setting[58] && JPFuArray[21] > 0]), "jp");
            break;
        }
        case "sc-score": {
            const { substeps, wt, info, setting, fans } = e.data;
            if (fans) applySCFans(fans);
            const run = (s, o) => SCScore(aids, tiles, s, wt, info, setting, o);
            result = full_tcnt === tcnt ? run(substeps, { onProgress: postDebugInfoGlobal }) : listenScore(run, () => SCStep(), "sc", setting[13]);
            break;
        }
        case "tw-score": {
            const { substeps, gw, mw, wt, info, setting, fans, wintMode, renchan = 0 } = e.data;
            if (fans) applyTWFans(fans);
            const run = (s, o) => TWScore(aids, tiles, s, gw, mw, wt, info, setting, wintMode, { ...o, renchan });
            const twMin = Math.min(substeps[0], TWScoreArray[37] > 0 ? substeps[1] : Infinity);
            if (full_tcnt === tcnt || twMin !== 0) {
                result = run(substeps, { onProgress: postDebugInfoGlobal });
            } else {
                const fw = hasFull8Flowers(aids[2]) ? run(substeps, { report: false }).data : null;
                const flowerWin = fw && !fw.wrongWin ? fw : null;
                const onProg = flowerWin ? (st, m, cm, d, done) => postDebugInfoGlobal(st, m, cm, d ? { ...d, flowerWin } : null, done) : postDebugInfoGlobal;
                result = listenScore(run, () => maskMultiply(TWStep(), [true, TWScoreArray[37] > 0, false, false]), "tw", true, onProg);
                if (flowerWin) result.data.flowerWin = flowerWin;
            }
            break;
        }
    }
    const ed = new Date();
    postMessage({ result, time: ed - st });
};
