importScripts("mahjong.js?v=202612060635");
importScripts("mahjong-score.js?v=202612060635");
importScripts("mahjong-worker-lang.js?v=202612060635");
//console.log(JPPrintSeq.map((i) => loc_all[`JP_YAKUNAME_${i}`].ja).join("\n"));
//console.log(Array(69).fill(0).map((_,i)=>cn_loc[`JP_YAKUNAME_${i}`]).join('\n'));
const MAX_OUTPUT_LENGTH = 12;
const makeTable = (i) => `<table style="border-collapse: collapse; padding: 0px">${i}</table>`;
const makeTableLineLR = (l, r) => `<tr><td style="padding-left: 0px;">${l}</td><td>${r}</td></tr>`;
const makeTableLineLRs = (l, rs) => `<tr><td style="padding-left: 0px;">${l}</td>${rs.map((r) => `<td>${r}</td>`).join("")}</tr>`;
const makeGridDiv = (i) => `<div class="output-grid-div">${i}</div>`;
const makeTableFanLineLR = (l, r, n, s = "") => `<tr style="${s}"><td class="waiting-brief">${l}</td><td style="text-align: right; padding-left: 10px">${r}</td>${n !== undefined ? `<td>${n}</td>` : ""}</tr>`;
let currentWorkerLang = "cn";
const makeFanName = (x) => `<span class="${currentWorkerLang === 'en' ? 'fan' : 'fan-normal'}">${x}</span>`;
const _rawPostMessage = self.postMessage.bind(self);
self.postMessage = function (data, transfer) {
    if (data && typeof data === "object" && !("lang" in data)) {
        data.lang = currentWorkerLang;
    }
    return transfer !== undefined ? _rawPostMessage(data, transfer) : _rawPostMessage(data);
};
let aids = undefined;
let tiles, subtiles;
let tcnt, full_tcnt, subcnt;
function cardImage(id) {
    return `<img src="./cards/a${cardName(id)}.gif" style="vertical-align: middle;">`;
}
function cardImageDivide(id) {
    return `<div class="card-div"><img src="./cards/${cardName(id)}.gif" class="card-fixed-image no-helper"></div>`;
}
const maskMultiply = (result, mask) => result.map((x, i) => (mask[i] ? x : Infinity));
const divideSpace = `<div class="card-div card-padding"></div>`;
function printWaiting(step, getWaiting, getSubchecks, fstep, seqCheck) {
    if (full_tcnt !== tcnt) {
        let result = "";
        const save = getWaiting(step, undefined, undefined, (s) => s);
        const { ans, gans } = save;
        if (gans !== undefined) {
            const bcnt = CountWaitingCards(tiles, subtiles, ans);
            const gcnt = CountWaitingCards(tiles, subtiles, gans);
            const cnt = gcnt + bcnt;
            const ratio = (gcnt / cnt) * 100;
            result += `<div>${loc.wait} ${cnt} ${loc.counts}</div><div class="devided-waiting-td"><div class="devided-waiting-container"><div class="devided-waiting-brief">${loc.goodshape} ${gcnt} ${loc.counts}</div><div class="devided-waiting-cards">${gans.map(cardImage).join("")}</div></div><div class="devided-waiting-container"><div class="devided-waiting-brief">${loc.badshape} ${bcnt} ${loc.counts}</div><div class="devided-waiting-cards">${ans.map(cardImage).join("")}</div></div><div class="devided-waiting-brief">${loc.goodshaperate} ${ratio.toFixed(2)}%</div></div>`;
        } else {
            const cnt = CountWaitingCards(tiles, subtiles, ans);
            result += `<div>${loc.wait} ${cnt} ${loc.counts}</div><div>${ans.map(cardImage).join("")}</div>`;
        }
        let output = makeGridDiv(result);
        let opentip = [[], []];
        function updateopen(i, j, verb) {
            (--tiles[i], --tiles[j], (subtiles[i] += 3), (full_tcnt -= 3), (tcnt -= 2), ++subcnt, aids[1].push([{ id: i }, { id: j }, { id: JokerC }]));
            const openstep = fstep().step;
            if (openstep < step && openstep >= 0) opentip[0].push({ hand: [i, j], verb });
            else if (openstep === step) opentip[1].push({ hand: [i, j], verb });
            (++tiles[i], ++tiles[j], (subtiles[i] -= 3), (full_tcnt += 3), (tcnt += 2), --subcnt, aids[1].pop());
        }
        for (let i = 0; i < sizeUT; ++i) if (tiles[i] >= 2) updateopen(i, i, loc.pong);
        for (let i = 0; i < sizeUT; ++i) {
            if ((seqCheck(i) || seqCheck(i - 1)) && tiles[i] >= 1 && tiles[i + 1] >= 1) updateopen(i, i + 1, loc.chi);
            if (seqCheck(i) && tiles[i] >= 1 && tiles[i + 2] >= 1) updateopen(i, i + 2, loc.chi);
        }
        let openout = "";
        const optmap = (x) => `<div class="devided-waiting-brief">${x.verb} ${x.hand.map(cardImage).join("")}</div>`;
        if (opentip[0].length > 0) openout += `<div>${loc.goodopen}</div><div class="devided-waiting-td">${opentip[0].map(optmap).join("")}</div>`;
        //if (opentip[1].length > 0) openout += `<div>${loc.badopen}</div><div class="devided-waiting-td">${opentip[1].map(optmap).join("")}</div>`;
        if (openout !== "") output += makeGridDiv(openout);
        return { output, ans: { waiting: save } };
    } else {
        let [result, nxt_result, kang_result] = ["", "", ""];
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
        for (const { cnt, bcnt, gcnt, id } of cnts) {
            const rid = id >= sizeAT ? id - sizeAT : id;
            const verb = rid !== id ? loc.kang : isFlower(rid) ? loc.bu : loc.da;
            const rsave = rid !== id ? kang_save[rid] : save[rid];
            if (gcnt !== undefined) result += `<div>${verb} ${cardImage(rid)} ${loc.wait} ${cnt} ${loc.counts}</div><div class="devided-waiting-td"><div class="devided-waiting-container"><div class="devided-waiting-brief">${loc.goodshape} ${gcnt} ${loc.counts}</div><div class="devided-waiting-cards">${rsave.gans.map(cardImage).join("")}</div></div><div class="devided-waiting-container"><div class="devided-waiting-brief">${loc.badshape} ${bcnt} ${loc.counts}</div><div class="devided-waiting-cards">${rsave.ans.map(cardImage).join("")}</div></div><div class="devided-waiting-brief">${loc.goodshaperate} ${((gcnt / cnt) * 100).toFixed(2)}%</div></div>`;
            else result += `<div>${verb} ${cardImage(rid)} ${loc.wait} ${cnt} ${loc.counts}</div><div>${rsave.ans.map(cardImage).join("")}</div>`;
        }
        for (const { cnt, bcnt, gcnt, id } of nxt_cnts) {
            const verb = isFlower(id) ? loc.bu : loc.da;
            if (gcnt !== undefined) nxt_result += `<div>${verb} ${cardImage(id)} ${loc.wait} ${cnt} ${loc.counts}</div><div class="devided-waiting-td"><div class="devided-waiting-container"><div class="devided-waiting-brief">${loc.goodshape} ${gcnt} ${loc.counts}</div><div class="devided-waiting-cards">${nxt_save[id].gans.map(cardImage).join("")}</div></div><div class="devided-waiting-container"><div class="devided-waiting-brief">${loc.badshape} ${bcnt} ${loc.counts}</div><div class="devided-waiting-cards">${nxt_save[id].ans.map(cardImage).join("")}</div></div><div class="devided-waiting-brief">${loc.goodshaperate} ${((gcnt / cnt) * 100).toFixed(2)}%</div></div>`;
            else nxt_result += `<div>${verb} ${cardImage(id)} ${loc.wait} ${cnt} ${loc.counts}</div><div>${nxt_save[id].ans.map(cardImage).join("")}</div>`;
        }
        for (const { cnt, bcnt, gcnt, id, step } of kang_cnts) {
            const verb = loc.kang;
            if (gcnt !== undefined) kang_result += `<div>${verb} ${cardImage(id)} ${getWaitingType(step)} ${loc.wait} ${cnt} ${loc.counts}</div><div class="devided-waiting-td"><div class="devided-waiting-container"><div class="devided-waiting-brief">${loc.goodshape} ${gcnt} ${loc.counts}</div><div class="devided-waiting-cards">${kang_save[id].gans.map(cardImage).join("")}</div></div><div class="devided-waiting-container"><div class="devided-waiting-brief">${loc.badshape} ${bcnt} ${loc.counts}</div><div class="devided-waiting-cards">${kang_save[id].ans.map(cardImage).join("")}</div></div><div class="devided-waiting-brief">${loc.goodshaperate} ${((gcnt / cnt) * 100).toFixed(2)}%</div></div>`;
            else kang_result += `<div>${verb} ${cardImage(id)}${loc.auto_division}<span style="white-space: nowrap;">${getWaitingType(step)}</span> <span style="white-space: nowrap;">${loc.wait} ${cnt} ${loc.counts}</span></div><div>${kang_save[id].ans.map(cardImage).join("")}</div>`;
        }
        let output = makeGridDiv(result);
        if (nxt_result !== "") output += `<details><summary>${loc.tuixiang}${loc.brace_left}<span style="white-space: nowrap;">${getWaitingType(step + 1)}</span>${loc.brace_right}</summary>${makeGridDiv(nxt_result)}</details>`;
        if (kang_result !== "") output += `<details><summary>${loc.kang_list}</summary>${makeGridDiv(kang_result)}</details>`;
        return { output, ans: { waiting: save, subchecks } };
    }
}
function getWaitingType(step) {
    if (step === -1) return loc.win;
    else if (step === 0) return loc.ready;
    else return step + " " + loc.steps;
}
function getWinningLine(cards) {
    return cards.map((b) => b.map(cardImageDivide).join("")).join(divideSpace);
}
function normalStep() {
    let step = Step(tiles, tcnt, full_tcnt);
    let output = getWaitingType(step) + "\n";
    postMessage({ output, brief: getWaitingType(step) });
    let dvd = undefined;
    let win = step === -1 && full_tcnt > 0;
    let ready = step === 0 && full_tcnt === tcnt + 1;
    if (win || ready) {
        if (ready) ++tiles[JokerC];
        dvd = windvd(tiles, full_tcnt);
        const ots = WinOutput(tiles, full_tcnt, dvd.dvd, MAX_OUTPUT_LENGTH);
        output += (ready ? loc.readydvd : loc.windvd) + `${loc.colon}\n`;
        output += ots.map((a) => `<div class="card-container">${getWinningLine(a)}</div>`).join("");
        if (BigInt(ots.length) < dvd.cnt) output += `${loc.windvd_else_head} ${dvd.cnt - BigInt(ots.length)} ${ready ? loc.readydvd_else_tail : loc.windvd_else_tail}`;
        if (ready) --tiles[JokerC];
    }
    const r = printWaiting(
        step,
        (s, d, g) => NormalWaiting(tiles, s, full_tcnt, d, g),
        () => NormalPrecheck(tiles, step, full_tcnt),
        () => ({ step: Step(tiles, tcnt, full_tcnt), discheck: 1 }),
        SeqCheck,
    );
    output += r.output;
    return { output, step, save: r.ans, dvd };
}
function updateTableGeneral(table, info) {
    table += info;
    postMessage({ output: makeTable(table) });
    return table;
}
function JPStep(mask, rsubstep = Array(3).fill(Infinity), dvds = Array(3)) {
    let table = "";
    const updateTable = (l, r) => (table = updateTableGeneral(table, makeTableLineLR(l, r)));
    let substep = Array(3).fill(Infinity);
    if (rsubstep[0] === Infinity) rsubstep[0] = Step(tiles, tcnt, full_tcnt, 4);
    if (mask && mask[0]) {
        substep[0] = rsubstep[0];
        updateTable(`${loc.normal}${loc.colon}`, `${getWaitingType(substep[0])}`);
    }
    if (full_tcnt === 14 && subcnt === 0) {
        if (rsubstep[1] === Infinity) rsubstep[1] = PairStep(tiles, true);
        if (mask && mask[1]) {
            substep[1] = rsubstep[1];
            updateTable(`${loc.pair7}${loc.colon}`, `${getWaitingType(substep[1])}`);
        }
        if (rsubstep[2] === Infinity) rsubstep[2] = OrphanStep(tiles);
        if (mask && mask[2]) {
            substep[2] = rsubstep[2];
            updateTable(`${loc.kokushi}${loc.colon}`, `${getWaitingType(substep[2])}`);
        }
    }
    if (!mask) return rsubstep;
    const stepJP = Math.min(...substep);
    if (stepJP === Infinity) return { output: "", brief: "", substep: rsubstep, dvds };
    let output = getWaitingType(stepJP);
    let stepTypeJP = [];
    if (substep[0] === stepJP) stepTypeJP.push(loc.normal);
    if (substep[1] === stepJP) stepTypeJP.push(loc.pair7);
    if (substep[2] === stepJP) stepTypeJP.push(loc.kokushi);
    output += `${loc.brace_left}${stepTypeJP.join(loc.slash)}${loc.brace_right}\n`;
    let brief = output;
    postMessage({ output: output + makeTable(table), brief });
    if (rsubstep[2] !== Infinity) {
        const k = OrphanCount(tiles).count;
        let status = loc.unavailable;
        if (k >= 9) status = loc.available;
        else if (k === 8 && full_tcnt !== tcnt) status = loc.waiting;
        table += makeTableLineLR(`${loc.kyushukyuhai}${loc.colon}`, `${status}${loc.brace_left}${k} ${loc.shukyuhai}${loc.brace_right}`);
    }
    output += makeTable(table);
    postMessage({ output });
    if (stepJP === -1 && full_tcnt > 0) {
        let odvd = [];
        let cnt = 0n;
        if (substep[1] === -1) {
            dvds[1] ??= PairOutput(tiles);
            ++cnt;
            odvd.push(`<div class="waiting-brief">${loc.pair7}${loc.colon}</div><div class="card-container">${getWinningLine(dvds[1])}</div>`);
        }
        if (substep[2] === -1) {
            dvds[2] ??= OrphanOutput(tiles);
            ++cnt;
            odvd.push(`<div class="waiting-brief">${loc.kokushi}${loc.colon}</div><div class="card-container">${getWinningLine(dvds[2])}</div>`);
        }
        if (substep[0] === -1) {
            dvds[0] ??= windvd(tiles, full_tcnt);
            if (BigInt(MAX_OUTPUT_LENGTH - odvd.length) < dvds[0].cnt) {
                ++cnt;
                odvd = [`<div class="waiting-brief">${loc.normal}${loc.colon}</div><div class="card-container">${dvds[0].cnt} ${loc.windvd_else_tail}</div>`, ...odvd];
            } else {
                cnt += dvds[0].cnt;
                const ots = WinOutput(tiles, full_tcnt, dvds[0].dvd, MAX_OUTPUT_LENGTH - odvd.length);
                odvd = [...ots.map((a) => `<div class="waiting-brief">${loc.normal}${loc.colon}</div><div class="card-container">${getWinningLine(a)}</div>`), ...odvd];
            }
        }
        output += loc.windvd + `${loc.colon}\n`;
        output += `<div class="win-grid">${odvd.join("")}</div>`;
    }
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
    output += r.output;
    return { output, substep: rsubstep, dvds };
}
function JP3pStep(mask, rsubstep = Array(3).fill(Infinity), dvds = Array(3)) {
    let table = "";
    const updateTable = (l, r) => (table = updateTableGeneral(table, makeTableLineLR(l, r)));
    let substep = Array(3).fill(Infinity);
    if (rsubstep[0] === Infinity) rsubstep[0] = Step(tiles, tcnt, full_tcnt, 4, guse3p);
    if (mask && mask[0]) {
        substep[0] = rsubstep[0];
        updateTable(`${loc.normal}${loc.colon}`, `${getWaitingType(substep[0])}`);
    }
    if (full_tcnt === 14 && subcnt === 0) {
        if (rsubstep[1] === Infinity) rsubstep[1] = PairStep(tiles, true, guse3p);
        if (mask && mask[1]) {
            substep[1] = rsubstep[1];
            updateTable(`${loc.pair7}${loc.colon}`, `${getWaitingType(substep[1])}`);
        }
        if (rsubstep[2] === Infinity) rsubstep[2] = OrphanStep(tiles);
        if (mask && mask[2]) {
            substep[2] = rsubstep[2];
            updateTable(`${loc.kokushi}${loc.colon}`, `${getWaitingType(substep[2])}`);
        }
    }
    if (!mask) return rsubstep;
    const step3p = Math.min(...substep);
    if (step3p === Infinity) return { output: "", brief: "", substep: rsubstep, dvds };
    let output = getWaitingType(step3p);
    let stepTypeJP = [];
    if (substep[0] === step3p) stepTypeJP.push(loc.normal);
    if (substep[1] === step3p) stepTypeJP.push(loc.pair7);
    if (substep[2] === step3p) stepTypeJP.push(loc.kokushi);
    output += `${loc.brace_left}${stepTypeJP.join(loc.slash)}${loc.brace_right}\n`;
    let brief = output;
    postMessage({ output: output + makeTable(table), brief });
    if (rsubstep[2] !== Infinity) {
        const k = OrphanCount(tiles).count;
        let status = loc.unavailable;
        if (k >= 9) status = loc.available;
        else if (k === 8 && full_tcnt !== tcnt) status = loc.waiting;
        table += makeTableLineLR(`${loc.kyushukyuhai}${loc.colon}`, `${status}${loc.brace_left}${k} ${loc.shukyuhai}${loc.brace_right}`);
    }
    output += makeTable(table);
    postMessage({ output });
    if (step3p === -1 && full_tcnt > 0) {
        let odvd = [];
        let cnt = 0n;
        if (substep[1] === -1) {
            dvds[1] ??= PairOutput(tiles);
            ++cnt;
            odvd.push(`<div class="waiting-brief">${loc.pair7}${loc.colon}</div><div class="card-container">${getWinningLine(dvds[1])}</div>`);
        }
        if (substep[2] === -1) {
            dvds[2] ??= OrphanOutput(tiles);
            ++cnt;
            odvd.push(`<div class="waiting-brief">${loc.kokushi}${loc.colon}</div><div class="card-container">${getWinningLine(dvds[2])}</div>`);
        }
        if (substep[0] === -1) {
            dvds[0] ??= windvd(tiles, full_tcnt);
            if (BigInt(MAX_OUTPUT_LENGTH - odvd.length) < dvds[0].cnt) {
                ++cnt;
                odvd = [`<div class="waiting-brief">${loc.normal}${loc.colon}</div><div class="card-container">${dvds[0].cnt} ${loc.windvd_else_tail}</div>`, ...odvd];
            } else {
                cnt += dvds[0].cnt;
                const ots = WinOutput(tiles, full_tcnt, dvds[0].dvd, MAX_OUTPUT_LENGTH - odvd.length);
                odvd = [...ots.map((a) => `<div class="waiting-brief">${loc.normal}${loc.colon}</div><div class="card-container">${getWinningLine(a)}</div>`), ...odvd];
            }
        }
        output += loc.windvd + `${loc.colon}\n`;
        output += `<div class="win-grid">${odvd.join("")}</div>`;
    }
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
    output += r.output;
    return { output, substep: rsubstep, dvds };
}
function GBStep(mask, save, rsubstep = Array(5).fill(Infinity), dvds = Array(5)) {
    let table = "";
    const updateTable = (l, r) => (table = updateTableGeneral(table, makeTableLineLR(l, r)));
    let substep = Array(5).fill(Infinity);
    if (rsubstep[0] === Infinity) rsubstep[0] = Step(tiles, tcnt, full_tcnt);
    if (mask && mask[0]) {
        substep[0] = rsubstep[0];
        updateTable(`${loc.normal}${loc.colon}`, `${getWaitingType(rsubstep[0])}`);
    }
    if (full_tcnt === 14 && subcnt === 0) {
        if (rsubstep[1] === Infinity) rsubstep[1] = PairStep(tiles, false);
        if (mask && mask[1]) {
            substep[1] = rsubstep[1];
            updateTable(`${loc.pair7}${loc.colon}`, `${getWaitingType(rsubstep[1])}`);
        }
        if (rsubstep[2] === Infinity) rsubstep[2] = OrphanStep(tiles, false);
        if (mask && mask[2]) {
            substep[2] = rsubstep[2];
            updateTable(`${loc.orphan13}${loc.colon}`, `${getWaitingType(rsubstep[2])}`);
        }
        if (rsubstep[3] === Infinity) rsubstep[3] = full_tcnt - 1 - Bukao16Count(tiles);
        if (mask && mask[3]) {
            substep[3] = rsubstep[3];
            updateTable(`${loc.quanbukaoxing}${loc.colon}`, `${getWaitingType(rsubstep[3])}`);
        }
    }
    if (full_tcnt >= 9) {
        if (rsubstep[4] === Infinity) rsubstep[4] = KnitDragonStep(tiles, full_tcnt);
        if (mask && mask[4]) {
            substep[4] = rsubstep[4];
            updateTable(`${loc.zuhelongxing}${loc.colon}`, `${getWaitingType(rsubstep[4])}`);
        }
    }
    if (!mask) return rsubstep;
    const stepGB = Math.min(...substep);
    if (stepGB === Infinity) return { output: "", brief: "", substep: rsubstep, dvds };
    let output = getWaitingType(stepGB);
    let stepTypeGB = [];
    if (substep[0] === stepGB) stepTypeGB.push(loc.normal);
    if (substep[1] === stepGB) stepTypeGB.push(loc.pair7);
    if (substep[2] === stepGB) stepTypeGB.push(loc.orphan13);
    if (substep[3] === stepGB) stepTypeGB.push(loc.quanbukaoxing);
    if (substep[4] === stepGB) stepTypeGB.push(loc.zuhelongxing);
    output += `${loc.brace_left}${stepTypeGB.join(loc.slash)}${loc.brace_right}\n`;
    let brief = output;
    output += makeTable(table);
    postMessage({ output, brief });
    if (stepGB === -1 && full_tcnt > 0) {
        postMessage({ output });
        let odvd = [];
        let cnt = 0n;
        if (substep[1] === -1) {
            dvds[1] ??= PairOutput(tiles);
            ++cnt;
            odvd.push(`<div class="waiting-brief">${loc.pair7}${loc.colon}</div><div class="card-container">${getWinningLine(dvds[1])}</div>`);
        }
        if (substep[2] === -1) {
            dvds[2] ??= OrphanOutput(tiles);
            ++cnt;
            odvd.push(`<div class="waiting-brief">${loc.orphan13}${loc.colon}</div><div class="card-container">${getWinningLine(dvds[2])}</div>`);
        }
        if (substep[3] === -1) {
            dvds[3] ??= Bukao16Output(tiles);
            cnt += BigInt(dvds[3].length);
            odvd.push(...dvds[3].map((a) => `<div class="waiting-brief">${loc.quanbukaoxing}${loc.colon}</div><div class="card-container">${getWinningLine(a)}</div>`));
        }
        if (substep[4] === -1) {
            let opt_size = MAX_OUTPUT_LENGTH - odvd.length;
            if (substep[0] === -1) --opt_size;
            const ans = KnitDragonOutput(tiles, full_tcnt, opt_size, dvds[4]);
            dvds[4] ??= ans.save;
            cnt += ans.cnt;
            odvd.push(...ans.ots.map((a) => `<div class="waiting-brief">${loc.zuhelongxing}${loc.colon}</div><div class="card-container">${getWinningLine(a)}</div>`));
        }
        if (substep[0] === -1) {
            dvds[0] ??= windvd(tiles, full_tcnt);
            if (BigInt(MAX_OUTPUT_LENGTH - odvd.length) < dvds[0].cnt) {
                ++cnt;
                odvd = [`<div class="waiting-brief">${loc.normal}${loc.colon}</div><div class="card-container">${dvds[0].cnt} ${loc.windvd_else_tail}</div>`, ...odvd];
            } else {
                cnt += dvds[0].cnt;
                const ots = WinOutput(tiles, full_tcnt, dvds[0].dvd, Math.max(MAX_OUTPUT_LENGTH - odvd.length, 1));
                odvd = [...ots.map((a) => `<div class="waiting-brief">${loc.normal}${loc.colon}</div><div class="card-container">${getWinningLine(a)}</div>`), ...odvd];
            }
        }
        output += loc.windvd + `${loc.colon}\n`;
        output += `<div class="win-grid">${odvd.join("")}</div>`;
        if (BigInt(odvd.length) < cnt) output += `${loc.windvd_else_head} ${cnt - BigInt(odvd.length)} ${loc.windvd_else_tail}`;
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
    output += r.output;
    return { output, substep: rsubstep, dvds };
}
function TWStep(mask, save, rsubstep = Array(4).fill(Infinity), dvds = Array(4)) {
    let table = "";
    const updateTable = (l, r) => (table = updateTableGeneral(table, makeTableLineLR(l, r)));
    let substep = Array(4).fill(Infinity);
    if (rsubstep[0] === Infinity) rsubstep[0] = Step(tiles, tcnt, full_tcnt);
    if (mask && mask[0]) {
        substep[0] = rsubstep[0];
        updateTable(`${loc.normal}${loc.colon}`, `${getWaitingType(substep[0])}`);
    }
    if (full_tcnt === 17 && subcnt === 0) {
        if (rsubstep[1] === Infinity) rsubstep[1] = NiconicoStep(tiles);
        if (mask && mask[1]) {
            substep[1] = rsubstep[1];
            updateTable(`${loc.niconico}${loc.colon}`, `${getWaitingType(substep[1])}`);
        }
        if (rsubstep[2] === Infinity) rsubstep[2] = OrphanMeldStep(tiles);
        if (mask && mask[2]) {
            substep[2] = rsubstep[2];
            updateTable(`${loc.orphan13}${loc.colon}`, `${getWaitingType(substep[2])}`);
        }
        if (rsubstep[3] === Infinity) rsubstep[3] = Buda16Step(tiles);
        if (mask && mask[3]) {
            substep[3] = rsubstep[3];
            updateTable(`${loc.shiliubudaxing}${loc.colon}`, `${getWaitingType(substep[3])}`);
        }
    }
    if (!mask) return rsubstep;
    const stepTW = Math.min(...substep);
    if (stepTW === Infinity) return { output: "", brief: "", substep: rsubstep, dvds };
    let output = getWaitingType(stepTW);
    let stepTypeTW = [];
    if (substep[0] === stepTW) stepTypeTW.push(loc.normal);
    if (substep[1] === stepTW) stepTypeTW.push(loc.niconico);
    if (substep[2] === stepTW) stepTypeTW.push(loc.orphan13);
    if (substep[3] === stepTW) stepTypeTW.push(loc.shiliubudaxing);
    output += `${loc.brace_left}${stepTypeTW.join(loc.slash)}${loc.brace_right}\n`;
    let brief = output;
    output += makeTable(table);
    postMessage({ output, brief });
    if (stepTW === -1 && full_tcnt > 0) {
        postMessage({ output });
        let odvd = [];
        let cnt = 0n;
        if (substep[1] === -1) {
            dvds[1] ??= NiconicoOutput(tiles);
            cnt += BigInt(dvds[1].length);
            odvd = dvds[1].map((a) => `<div class="waiting-brief">${loc.niconico}${loc.colon}</div><div class="card-container">${getWinningLine(a)}</div>`);
        }
        if (substep[2] === -1) {
            dvds[2] ??= OrphanMeldOutput(tiles);
            cnt += BigInt(dvds[2].length);
            odvd.push(...dvds[2].map((a) => `<div class="waiting-brief">${loc.orphan13}${loc.colon}</div><div class="card-container">${getWinningLine(a)}</div>`));
        }
        if (substep[3] === -1) {
            dvds[3] ??= Buda16Output(tiles);
            ++cnt;
            odvd.push(`<div class="waiting-brief">${loc.shiliubudaxing}${loc.colon}</div><div class="card-container">${getWinningLine(dvds[3])}</div>`);
        }
        if (substep[0] === -1) {
            dvds[0] ??= windvd(tiles, full_tcnt);
            if (BigInt(MAX_OUTPUT_LENGTH - odvd.length) < dvds[0].cnt) {
                ++cnt;
                odvd = [`<div class="waiting-brief">${loc.normal}${loc.colon}</div><div class="card-container">${dvds[0].cnt} ${loc.windvd_else_tail}</div>`, ...odvd];
            } else {
                cnt += dvds[0].cnt;
                const ots = WinOutput(tiles, full_tcnt, dvds[0].dvd, Math.max(MAX_OUTPUT_LENGTH - odvd.length, 1));
                odvd = [...ots.map((a) => `<div class="waiting-brief">${loc.normal}${loc.colon}</div><div class="card-container">${getWinningLine(a)}</div>`), ...odvd];
            }
        }
        output += loc.windvd + `${loc.colon}\n`;
        output += `<div class="win-grid">${odvd.join("")}</div>`;
        if (BigInt(odvd.length) < cnt) output += `${loc.windvd_else_head} ${cnt - BigInt(odvd.length)} ${loc.windvd_else_tail}`;
    }
    const r = printWaiting(
        stepTW,
        (s, d, g, f) => TWWaiting(tiles, s, substep, full_tcnt, f(save.waiting), d, g),
        () => TWPrecheck(tiles, stepTW, substep, full_tcnt, save.subchecks),
        () => {
            const ans = maskMultiply(TWStep(), mask);
            return { step: Math.min(...ans), discheck: ans.map((x) => x !== Infinity) };
        },
        SeqCheck,
    );
    output += r.output;
    return { output, substep: rsubstep, dvds };
}
function SCStep(mask, rsubstep = Array(3).fill(Infinity), dvds = Array(2)) {
    let table = "";
    const updateTable = (l, r) => (table = updateTableGeneral(table, makeTableLineLR(l, r)));
    let substep = Array(3).fill(Infinity);
    const locarr = [loc.quewan, loc.quetong, loc.quetiao];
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
        if (mask && mask[i] && sublimit[i]) {
            substep[i] = Math.min(...rsubstep[i]);
            updateTable(`${locarr[i]}${loc.colon}`, `${getWaitingType(substep[i])}`);
        }
    }
    if (!mask) return rsubstep;
    const stepsc = Math.min(...substep);
    if (stepsc === Infinity) return { output: "", brief: "", substep: rsubstep, dvds };
    let output = getWaitingType(stepsc);
    let stepTypeSC = [];
    for (let i = 0; i < 3; ++i) if (substep[i] === stepsc) stepTypeSC.push(locarr[i]);
    output += `${loc.brace_left}${stepTypeSC.join(loc.slash)}${loc.brace_right}\n`;
    let brief = output;
    output += makeTable(table);
    postMessage({ output, brief });
    if (stepsc === -1 && full_tcnt > 0) {
        let odvd = [];
        let cnt = 0n;
        if (Math.min(...rsubstep.map((x) => x[1])) === -1) {
            dvds[1] ??= PairOutput(tiles);
            ++cnt;
            odvd.push(`<div class="waiting-brief">${loc.pair7}${loc.colon}</div><div class="card-container">${getWinningLine(dvds[1])}</div>`);
        }
        if (Math.min(...rsubstep.map((x) => x[0])) === -1) {
            dvds[0] ??= windvd(tiles, full_tcnt);
            if (BigInt(MAX_OUTPUT_LENGTH - odvd.length) < dvds[0].cnt) {
                ++cnt;
                odvd = [`<div class="waiting-brief">${loc.normal}${loc.colon}</div><div class="card-container">${dvds[0].cnt} ${loc.windvd_else_tail}</div>`, ...odvd];
            } else {
                cnt += dvds[0].cnt;
                const ots = WinOutput(tiles, full_tcnt, dvds[0].dvd, MAX_OUTPUT_LENGTH - odvd.length);
                odvd = [...ots.map((a) => `<div class="waiting-brief">${loc.normal}${loc.colon}</div><div class="card-container">${getWinningLine(a)}</div>`), ...odvd];
            }
        }
        output += loc.windvd + `${loc.colon}\n`;
        output += `<div class="win-grid">${odvd.join("")}</div>`;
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
    output += r.output;
    postMessage({ output });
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
        let changeout = "";
        [...change.entries()].sort((a, b) => a[0] - b[0]).forEach(([key, list]) => (changeout += `<div>${getWaitingType(key)}${loc.colon}</div><div class="devided-waiting-td">${list.map((x) => `<div class="devided-waiting-brief">${loc.change_verb} ${x.map(cardImage).join("")}</div>`).join("")}</div>`));
        if (changeout !== "") output += loc.change_tiles + makeGridDiv(changeout);
    }
    return { output, substep: rsubstep, dvds };
}
let report = true;
function postDebugInfoGlobal(st, m, cm, output) {
    if (!report) return;
    const t = new Date() - st;
    const predict_t = Math.round((t * m) / cm);
    const rate = (cm / m) * 100;
    let debug = `Calculating...... / Calculated ${rate.toFixed(2)}% / Used ${t} ms / Estimated ${predict_t} ms / Remaining ${predict_t - t} ms`;
    postMessage({ debug, output });
}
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
    if (!setting[46]) for (let i = 0; i < JPScoreArray0.length; ++i) ((JPScoreArray0[i] = Math.max(0, JPScoreArray0[i])), (JPScoreArray1[i] = Math.max(0, JPScoreArray1[i])));
    if (JPCap && JPCap.yakumanHan > 0) {
        for (let i = 0; i < JPScoreArray0.length; ++i) {
            if (JPScoreArray0[i] < 0) JPScoreArray0[i] = -JPScoreArray0[i] * JPCap.yakumanHan;
            if (JPScoreArray1[i] < 0) JPScoreArray1[i] = -JPScoreArray1[i] * JPCap.yakumanHan;
        }
    }
    rebuildJPMaxYakuman();
    if (setting[55]) loc.JP_YAKUNAME_70 = loc.JP_YAKUNAME_70_EX;
}
function applySCFans(fans) {
    for (let i = 0; i < SCScoreArray.length; ++i) SCScoreArray[i] = fans[i] ?? 0;
}
function GBScore(substeps, gw, mw, wt, info, setting, wintMode) {
    function GBFanArray(fan) {
        let fans = new Array(100).fill(0);
        for (let i = 0; i < fan.length; ++i)
            if (fan[i] > 0) ++fans[fan[i]];
            else --fans[-fan[i]];
        ((fans[60] += fans[83]), (fans[61] += fans[83]));
        return fans;
    }
    function GBFanDiv(fan) {
        const fans = GBFanArray(fan);
        let fanopt = [];
        const GBPrintSeq = ArraySeq(0, GBScoreArray.length)
            .filter((x) => GBScoreArray[x] !== undefined)
            .sort((a, b) => GBScoreArray[b] - GBScoreArray[a]);
        for (const i of GBPrintSeq) if (fans[i] && GBScoreArray[i]) fanopt.push(makeTableFanLineLR(makeFanName(loc[`GB_FANNAME_${i}`]), `${fans[i] < 0 ? "-" : ""}${Math.max(GBScoreArray[i], 1)} ${loc.GB_FAN_unit}`, Math.abs(fans[i]) > 1 ? `×${Math.abs(fans[i])}` : ""));
        return makeTable(fanopt.join(""));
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
    if (setting[55]) loc.GB_FANNAME_89 = loc.GB_FANNAME_8A;
    else loc.GB_FANNAME_89 = loc.GB_FANNAME_88;
    if (setting[62] === 1) loc.GB_FANNAME_87 = loc.GB_FANNAME_8A;
    else if (setting[62] === 2) loc.GB_FANNAME_87 = loc.GB_FANNAME_88;
    if (info.includes(84)) updateInfo(84);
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
    const lastid = aids[0].at(-1)?.id;
    const firstid = aids[0].at(0)?.id;
    const wint_mode = report && wt ? (wintMode ?? setting[75] ?? 0) : 0;
    let wints = [lastid];
    if (wint_mode === 3) wints = [firstid];
    else if (wint_mode === 1 || wint_mode === 2) {
        wints = lastid === undefined ? [lastid] : [...new Set(aids[0].map((a) => a.id))];
    }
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
                substeps.map((i) => Math.max(0, i)),
                aids[0].length,
            ).ans.length;
            ++tiles[wint];
        }
        let must_single_listen = listen_cnt === 999;
        let gans = { val: 0, fan: [] };
        const postDebugInfo = () => postDebugInfoGlobal(st, m, cm, `${loc.at_least} ${gans.val + aids[2].length} ${loc.GB_FAN_unit}\n${GBFanDiv([...gans.fan, ...Array(aids[2].length).fill(81)])}`);
        function inMelds(melds, ta, tb, x) {
            for (let i = 0; i < melds.length; ++i) for (let j = 0; j < melds[i].length; ++j) if (canBeListen(tiles, ta, tb, melds[i][j], x)) return true;
            return false;
        }
        function cal(ots, ota, subots, ck, ek, f, others = []) {
            let cp = 0;
            let wintf = 0;
            let bilisten = false;
            const otb = buildHand(tiles, ota, wint);
            for (let k = 0; k < ots.length; ++k)
                if (ots[k].length === 1) ++cp;
                else {
                    if (wintf) continue;
                    if (ots[k].length === 2) {
                        if (canBeListen(tiles, ota, otb, ots[k][0], wint)) wintf = 79;
                    } else if (canBeListen(tiles, ota, otb, ots[k][0], wint))
                        if (NumberArray[ots[k][0]] === 6) wintf = 77;
                        else bilisten = true;
                    else if (canBeListen(tiles, ota, otb, ots[k][1], wint)) wintf = 78;
                    else if (canBeListen(tiles, ota, otb, ots[k][2], wint))
                        if (NumberArray[ots[k][2]] === 2) wintf = 77;
                        else bilisten = true;
                }
            if (wint !== undefined && !wt && !wintf && !bilisten && !inMelds(others, ota, otb, wint)) --cp;
            if (setting[25] && wint !== undefined && inMelds(others, ota, otb, wint)) wintf = 0;
            let info = { val: infov, fan: infof.slice() };
            if (!must_single_listen && (listen_cnt < 2 || setting[26]) && wintf && GBScoreArray[wintf] > 0) ((info.val += GBScoreArray[wintf]), info.fan.push(wintf));
            let ans = f([...ots, ...subots, ...others], gans.val, aids, ck, ek, cp, gw, mw, wt, info, tiles, setting, wint);
            if (ans.val > gans.val) gans = ans;
            ++cm;
            if (!(cm & 1048575)) postDebugInfo();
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
        if (substeps[0] === -1 && setting[65]) {
            const nmp = Math.ceil(aids[0].length / 3) + aids[1].length;
            const { err, itots, itsubots, ek, ck } = p[6];
            let addk = false;
            for (let i = 0; i < aids[1].length; ++i) if (getUnifiedType(aids[1][i]) > 4) addk = true;
            if (aids[0].length === 2 && ck === 0 && !wt && nmp >= 5 && !(setting[36] && addk) && GBScoreArray[52] > 0) ((must_single_listen = true), (infov += GBScoreArray[52]), infof.push(52));
            if (aids[0].length === 2 && aids[1].length === 4 && ck + ek === 4 && GBScoreArray[5] > 0) must_single_listen = true;
            itots((ots, ota) => itsubots((subots) => cal(ots, ota, subots, ck, ek, GBKernel)));
            if (gans.val === 0 && nmp >= 5 && GBScoreArray[43] > 0) ((gans.val = GBScoreArray[43]), (gans.fan = [43]));
            postDebugInfo();
        }
        if (substeps[4] === -1 && setting[69])
            for (let i = 0; i < 6; ++i) {
                if (!p[i]) continue;
                const { err, itots, itsubots, ek, ck } = p[i];
                const other = [KnitDragonSave[i].slice(0, 3), KnitDragonSave[i].slice(3, 6), KnitDragonSave[i].slice(6, 9)];
                itots((ots, ota) => itsubots((subots) => cal(ots, ota, subots, ck, ek, GBKnitDragon, other)));
                postDebugInfo();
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
    let basept = (setting[38] >= 0 ? Math.min(setting[38], gans.val) : gans.val) + aids[2].length;
    ((gans.val += aids[2].length), gans.fan.push(...Array(aids[2].length).fill(81)));
    let fanreview = `${gans.val} ${loc.GB_FAN_unit}`;
    if (gans.val > basept) fanreview = `${loc.GB_max_fan}${loc.brace_left}${fanreview}${loc.brace_right}`;
    if (setting[39] && wt) basept = Math.ceil(basept / 3);
    let ptchange = wt ? `${loc.winner} +${(basept + setting[37]) * 3}${loc.comma}${loc.other_player} -${basept + setting[37]}` : `${loc.winner} +${basept + setting[37] * 3}${loc.comma}${loc.loser} -${basept + setting[37]}${loc.comma}${loc.observer} -${setting[37]}`;
    if (setting[59])
        if (wt)
            if (mw === 27) ptchange = `${loc.winner} +${(basept * 2 + setting[37]) * 3}${loc.comma}${loc.other_player} -${basept * 2 + setting[37]}`;
            else ptchange = `${loc.winner} +${basept * 4 + setting[37] * 3}${loc.comma}${loc.other_player} -${basept * 2 + setting[37]}${loc.note_dealer}${loc.slash}-${basept + setting[37]}${loc.note_non_dealer}`;
        else if (mw === 27 || (!wt && info.includes(-1))) ptchange = `${loc.winner} +${basept * 2 + setting[37] * 3}${loc.comma}${loc.loser} -${basept * 2 + setting[37]}${loc.comma}${loc.observer} -${setting[37]}`;
    if (gans.val < setting[0] + aids[2].length) ptchange = loc.wrong_win;
    if (m === 0) fanreview = "", ptchange = loc.wrong_win;
    outputs = [fanreview, "\n", GBFanDiv(gans.fan), ptchange];
    return { output: outputs.join(""), brief: `${outputs[0]}${loc.brace_left}${outputs[3]}${loc.brace_right}` };
}
function JPScore(substeps, gw, mw, tsumo, info, setting, wintMode) {
    const [saved71, saved71_1] = [JPScoreArray0[71], JPScoreArray1[71]];
    function JPPrintName(yakuman, printname) {
        if (yakuman > 12) return `${yakuman} ${loc.times_n}${loc.yakuman}`;
        if (yakuman >= 2) return `${loc[`times_${yakuman}`]}${loc.yakuman}`;
        if (yakuman === 1) return `${loc.yakuman}`;
        if (printname) return `${loc[printname]}`;
        return "";
    }
    function JPGetFanCount(mq, i) {
        const JPScoreArray = mq ? JPScoreArray0 : JPScoreArray1;
        if (i >= JPScoreArray.length) return `${1} ${loc.JP_FAN_unit}`;
        const s = JPScoreArray[i];
        if (s === -1) return `${loc.yakuman}`;
        if (s < -12) return `${-s} ${loc.times_n}${loc.yakuman}`;
        if (s <= -2) return `${loc[`times_${-s}`]}${loc.yakuman}`;
        return `${s} ${loc.JP_FAN_unit}`;
    }
    function JPGetFuName(i) {
        if (i === 21) return loc.JP_YAKUNAME_36;
        if (i === 22) return loc.JP_YAKUNAME_31;
        if (i >= 8) return loc[`JP_FUNAME_${i}`];
        let opts = [i & 1 ? loc.JP_FUNAME_0_1 : loc.JP_FUNAME_0_0, i & 2 ? loc.JP_FUNAME_1_1 : loc.JP_FUNAME_1_0, i & 4 ? loc.JP_FUNAME_2_1 : loc.JP_FUNAME_2_0];
        return opts.join("");
    }
    function JPFanFuDiv(fan, fus, mq, d, u, aka, nuki = 0, north = 0) {
        let fans = JPFanArray(fan);
        fans.push(d, u, aka, nuki, north);
        let fanopt = [];
        for (let i = 0; i < JPPrintSeq.length; ++i) if (fans[JPPrintSeq[i]]) fanopt.push(makeTableFanLineLR(makeFanName(loc[`JP_YAKUNAME_${JPPrintSeq[i]}`]), JPGetFanCount(mq, JPPrintSeq[i]), fans[JPPrintSeq[i]] > 1 ? `×${fans[JPPrintSeq[i]]}` : ""));
        let fusopt = fus.map((i) => makeTableFanLineLR(makeFanName(JPGetFuName(i)), `${JPFuArray[i]} ${loc.JP_FU_unit}`));
        let result = `<div style="display: flex; gap: 0 20px; align-items: flex-start; flex-wrap: wrap; padding: 0px;">${makeTable(fanopt.join(""))}${makeTable(fusopt.join(""))}</div>`;
        result.arr = fans;
        return result;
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
    if (openRiichi && info.includes(71) && info.includes(-71) && !tsumo) {
        JPScoreArray0[71] = JPScoreArray1[71] = JPCap && JPCap.yakumanHan > 0 ? JPCap.yakumanHan : Math.min(-1, openRiichi);
        infoupdate(71);
    }
    function canBeFixWin(t, wint) {
        if (wint === undefined) return false;
        return [t, JokerA[t], JokerB[t], JokerC].includes(wint);
    }
    if (!base_infoans.yakuman) {
        if (info.includes(16)) ((!has66 && infoupdate(16)), (riichi = true), openRiichi > 0 && (JPScoreArray0[71] = JPScoreArray1[71] = setting[59] === 2 ? openRiichi : Math.max(0, openRiichi - Math.max(0, JPGetFanValue(1, init_mq)))));
        if (openRiichi && info.includes(71)) (infoupdate(71), (riichi = true));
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
            base_infoans.valfan += aka + north + nukicnt;
            base_infoans.delete += setting[12] ? 0 : aka + north + nukicnt;
        }
    }
    // 和牌張候選：0 = 取最右側(最後一張)，3 = 取最左側(第一張)，1 = 遍歷取最大值，2 = 遍歷取最小值(防止選手迷惑和牌張犯規)
    // 僅自摸(tsumo)且非聽牌試算(report)時才考慮 wint mode，點和時和牌張明確來自點炮張，不考慮迷惑情況
    const lastid = aids[0].at(-1)?.id;
    const firstid = aids[0].at(0)?.id;
    const wint_mode = report && tsumo ? (wintMode ?? setting[61] ?? 0) : 0;
    let wints = [lastid];
    if (wint_mode === 3) wints = [firstid];
    else if (wint_mode === 1 || wint_mode === 2) {
        wints = lastid === undefined ? [lastid] : [...new Set(aids[0].map((a) => a.id))];
    }
    let [cm, m] = [0, 0];
    if (substeps[0] === -1 && !setting[58]) m = p.nots * p.nsubots * wints.length;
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
    const postDebugInfo = () => postDebugInfoGlobal(st, m, cm, ``);
    function ansYakuAri(ans) {
        let limit = setting[0];
        if (!ans.yakuman && setting[11]) {
            const cyHan = getCountedYakumanHan(setting);
            if (cyHan <= 0) return false;
            limit = Math.max(limit, cyHan);
        }
        return ans.yakuman || ans.valfan - (ans.fix ? 0 : (setting[12] ? 0 : ans.dora) + ans.ura + base_infoans.delete) >= limit;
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
    function JPScoreByWint(wint) {
        let gans = eans_jp;
        let infoans = ansCopy(base_infoans);
        function updateAns(ans) {
            if (compareJPAns(ans, gans, 1)) gans = ans;
        }
        function cal(ots, ota, subots, ck, ek) {
            updateAns(JPKernel([...ots, ...subots], infoans, gans, aids, ck, ek, gw, mw, tsumo, tiles, ota, doras, uras, nukis, setting, wint));
            ++cm;
            if (!(cm & 1048575)) postDebugInfo();
        }
        function normalSearch(substeps, p, wint) {
            if (substeps[1] === -1) updateAns(JP7Pairs(aids[0], infoans, tsumo, doras, uras, nukis, setting));
            if (substeps[2] === -1 && !setting[58]) {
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
                        if (d + u > gd + gu) [gd, gu] = [d, u];
                        --vaildora[Orphan13Array[i]];
                    }
                    kksans.valfan += gd + gu;
                    updateAns(getJPAnsUnion(setting, kksans, [21], kfu, kfu, gd, gu));
                }
            }
            if (substeps[0] === -1 && !setting[58]) {
                const { itots, itsubots, ek, ck } = p;
                mq = nmp >= 5 && ck === aids[1].length;
                itots((ots, ota) => itsubots((subots) => cal(ots, ota, subots, ck, ek)));
            }
        }
        function fixYakuSearch(fan, valfan, wint) {
            if (substeps[1] !== -1 && (setting[58] || (substeps[0] !== -1 && substeps[2] !== -1))) return;
            const kfu = JPFuArray[21];
            let [gf, gvf, grf] = substeps[2] === -1 && !setting[58] ? [[21], kfu, kfu] : [[], 0, 0];
            function calfu(ots, ota, subots, ck, ek) {
                const mq = ots.length + subots.length >= 5 && subots.length === ck;
                let { listen_type, bilisten, valfus, fus } = JPGetFusMain([...ots, ...subots], aids, ck, gw, mw, tsumo, tiles, ota, setting, mq, wint);
                let realfus = 0;
                ({ valfus, fus, realfus } = JPGetFusRemain(1, undefined, tsumo, fus, valfus, listen_type, bilisten, setting, mq));
                if (realfus > grf) ((gf = fus), (gvf = valfus), (grf = realfus));
            }
            if (substeps[0] === -1 && !setting[58]) {
                const { err, itots, itsubots, ck, ek } = p;
                itots((ots, ota) => itsubots((subots) => calfu(ots, ota, subots, ck, ek)));
            }
            if (substeps[1] === -1) {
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
                normalSearch(setting[49] ? JP3pStep() : JPStep(), MeldsPermutation(aids, undefined, undefined, undefined, guse), t);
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
    let gans = null;
    for (const w of wints) {
        const ans = JPScoreByWint(w);
        if (compareJPAns(ans, gans, wint_mode)) gans = ans;
    }
    if (!gans) gans = eans_jp;
    if (gans.yakuman || gans.fix) aka = north = nukicnt = 0;
    const name = JPPrintName(gans.yakuman, gans.print);
    if (setting[49]) {
        let sdebug = Array(5).fill("");
        for (let i = 1; i < 5; ++i) for (let j = 20; j <= 110; j += 10) if (j << (i + 2) < 2000) sdebug[i - 1] += `${JPScoreCal(j << (i + 2), setting[45], setting[15], 1, mw === 27, [setting[50], setting[51]])[1]}\t`;
        sdebug[4] = [2000, 3000, 4000, 6000, 8000].map((x) => `${JPScoreCal(x, setting[45], setting[15], 1, mw === 27, [setting[50], setting[51]])[1]}`).join("\t");
        console.log(sdebug.join("\n").replace(/<[^>]*>/g, ""));
    }
    let [score, exinfo] = JPScoreCal(getJPAnsExactBase(gans), setting[45], setting[15], tsumo, mw === 27, setting[49] ? [setting[50], setting[51]] : undefined);
    if (tsumo) exinfo = loc.brace_left + exinfo + loc.brace_right;
    const ptchange = ansYakuAri(gans) ? `+${score} ${exinfo}` : `${loc.wrong_win}`;
    const namebrace = name === "" ? name : `${loc.brace_left}${name}${loc.brace_right}`;
    const fanfuinfo = gans.yakuman ? name : `${gans.valfan} ${loc.JP_FAN_unit} ${gans.valfus} ${loc.JP_FU_unit}${namebrace}`;
    const fanfudiv = JPFanFuDiv(gans.fan, gans.fus, mq, gans.dora ?? 0, gans.ura ?? 0, aka, nukicnt, north);
    const opts = gans !== eans_jp ? [fanfuinfo, fanfudiv, ptchange] : [loc.wrong_win];
    const brief = gans !== eans_jp ? `${fanfuinfo}${loc.comma}${ptchange}` : loc.wrong_win;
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
                    else audio.push(`JP_W${gw}.mp3`);
                    break;
                case 70:
                    if (setting[55]) audio.push(`JP_70_EX.mp3`);
                    else audio.push(`JP_70.mp3`);
                    break;
                case 71:
                    if (JPScoreArray0[71] < 0) audio.push(`JP_71_EX.mp3`);
                    else audio.push(`JP_71.mp3`);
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
    return { output: opts.join(""), brief, audio };
}
function getJPAnsExactBase(gans) {
    if (gans === eans_jp || gans.print) return BigInt(Math.round(gans.val));
    const baseHan = JPCap ? JPCap.baseHan : 2;
    if (gans.yakuman > 0) {
        const yakumanBase = JPCap ? JPCap.yakumanBase : 8000;
        return yakumanBase > 0 ? BigInt(yakumanBase) * BigInt(gans.yakuman) : BigInt(gans.valfus) << BigInt(baseHan + 13 * gans.yakuman);
    }
    return BigInt(gans.valfus) << BigInt(baseHan + gans.valfan);
}
function JPScoreCal(base, sbase, spt, tsumo, oya, s3p = undefined) {
    base = typeof base === "bigint" ? base : BigInt(Math.round(base));
    if (sbase === 1) base = ((base + 5n) / 10n) * 10n;
    else if (sbase === 2) base = ((base + 99n) / 100n) * 100n;
    const fpt = spt
        ? (num, den = 1n) => ((num + 100n * den - 1n) / (100n * den)) * 100n
        : (num, den = 1n) => (num + den / 2n) / den;
    let [score, exinfo] = [0n, ""];
    function tsumopt(oyaAmt, koAmt, numko, f = (x) => x) {
        const fk = f(koAmt);
        if (oyaAmt === undefined) return [fk * numko, `${fk}∀`];
        const fo = f(oyaAmt);
        if (fo === fk) return [fk * (numko + 1n), `${fk}∀`];
        return [fo + fk * numko, `${fk}${loc.slash}${fo}`];
    }
    if (s3p === undefined)
        if (tsumo) [score, exinfo] = oya ? tsumopt(undefined, [base * 2n], 3n, ([n, d = 1n]) => fpt(n, d)) : tsumopt([base * 2n], [base], 2n, ([n, d = 1n]) => fpt(n, d));
        else score = oya ? fpt(base * 6n) : fpt(base * 4n);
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
        [score, exinfo] = tsumopt(...pt3);
    } else score = oya ? (s3p[0] === 4 ? fpt(base * 4n) : fpt(base * 6n)) : s3p[0] === 4 ? fpt(base * 3n) : fpt(base * 4n);
    return [score, exinfo];
}
function SCScore(substeps, tsumo, info, setting) {
    info = tsumo ? info.filter((x) => ![9, 10].includes(x)) : info.filter((x) => x !== 8);
    let gans = SichuanZeroAns();
    let [cm, m] = [0, 0];
    const st = new Date();
    const postDebugInfo = () => postDebugInfoGlobal(st, m, cm, ``);
    let ps = Array(3).fill(null);
    for (let i = 0; i < 3; ++i) {
        if (substeps[i][0] === -1) {
            ps[i] = MeldsPermutation(aids, undefined, undefined, undefined, guseque[i], false);
            const { nots, nsubots } = ps[i];
            m += nots * nsubots;
        }
        if (substeps[i][1] === -1) ++m;
    }
    function update(f) {
        const ans = f();
        if (ans.val > gans.val) gans = ans;
        ++cm;
        if (!(cm & 1048575)) postDebugInfo();
    }
    const sp = PairOutput(tiles).map((x) => x[0]);
    const rsp = (x) => [x, x];
    for (let i = 0; i < 3; ++i) {
        if (substeps[i][0] === -1) {
            const { itots, itsubots, ek, ck } = ps[i];
            itots((ots) => itsubots((subots) => update(() => SichuanKernel([...ots, ...subots], false, aids, info, ck, ek, setting))));
        }
        if (substeps[i][1] === -1) pairLeastProduct(sp, (sot) => update(() => SichuanKernel(sot.map(rsp), true, aids, info, 0, 0, setting)), guseque[i]);
    }
    let [adj, mfs] = [[], {}];
    const updateMainFan = (...args) => args.forEach((x) => ((mfs[x] = (mfs[x] ?? 0) + 1), --gans.fan[x]));
    if (gans.fan[2]) (adj.push(loc.SC_FAN_ADJ_2), updateMainFan(2));
    else if (gans.fan[1]) (adj.push(loc.SC_FAN_ADJ_1), updateMainFan(1));
    if (gans.fan[3]) (adj.push(loc.SC_FAN_ADJ_3), updateMainFan(3));
    else if (gans.fan[4]) {
        //if (gans.fan[7] === 3) adj.push(loc.SC_FAN_ADJ_8);
        //if (gans.fan[7] === 2) adj.push(loc.SC_FAN_ADJ_7);
        if (gans.fan[7]) (adj.push(loc.SC_FAN_ADJ_6), updateMainFan(7));
        (adj.push(loc.SC_FAN_ADJ_4), updateMainFan(4));
    } else if (gans.fan[5])
        if (gans.fan[6])
            if (aids[1].filter((item) => item.length === 4).length >= 4) (adj.push(loc.SC_FAN_ADJ_9), updateMainFan(5, 6, ...(SCScoreArray[7] > 0 ? [7, 7, 7, 7] : [])));
            else (adj.push(loc.SC_FAN_NAME_6), updateMainFan(5, 6));
        else (adj.push(loc.SC_FAN_ADJ_5), updateMainFan(5));
    let fanopt = [];
    const fan_times_union = (x) => [`${x} ${loc.SC_FAN_unit}`, `(×${1 << x})`];
    let mfn = "";
    if (adj.length > 1 || adj.includes(loc.SC_FAN_ADJ_9)) {
        mfn = adj.join(loc.SC_separator);
        const mfe = Object.entries(mfs);
        const vmf = mfe.reduce((p, [x, cnt]) => (p += SCScoreArray[x] * cnt), 0);
        fanopt.push(makeTableFanLineLR(`<b>${makeFanName(mfn)}</b>`, ...fan_times_union(vmf)));
        mfe.sort(([a], [b]) => a - b).forEach(([i, cnt]) => fanopt.push(makeTableFanLineLR(`<span style="padding-left: 1em;">* ${makeFanName(loc[`SC_FAN_NAME_${i}`])}</span>`, ...fan_times_union(SCScoreArray[i] * cnt), "font-size: small; color: #666;")));
    } else Object.entries(mfs).forEach(([x, n]) => (gans.fan[x] += n));
    for (let i = 0; i < gans.fan.length; ++i) if (gans.fan[i]) fanopt.push(makeTableFanLineLR(makeFanName(loc[`SC_FAN_NAME_${i}`]), ...fan_times_union(SCScoreArray[i] * gans.fan[i])));
    if (tsumo && setting[11] === 1 && SCScoreArray[16] > 0) (fanopt.push(makeTableFanLineLR(makeFanName(loc[`SC_FAN_NAME_16`]), ...fan_times_union(SCScoreArray[16]))), (gans.val += SCScoreArray[16]));
    let opthead = "";
    let v = 1 << gans.val;
    if (gans.val >= 0) {
        opthead = `${gans.val} ${loc.SC_FAN_unit}`;
        if (setting[12] && gans.val > setting[0] && setting[0] >= 0) {
            ((opthead += `${loc.brace_left}${loc.SC_max_fan}${loc.brace_right}`), (v = 1 << setting[0]));
            if (setting[16] && setting[15] > 0) v += (gans.val - setting[0]) * setting[15];
        }
    }
    if (tsumo && setting[11] === 2) ++v;
    let optable = makeTable(fanopt.join(""));
    let optend = tsumo > 1 ? `+${v * tsumo}${loc.brace_left}${v}∀${loc.brace_right}` : `+${v}`;
    return { output: [opthead, optable, optend].join(""), brief: [mfn, opthead, optend].filter((x) => x !== "").join(loc.comma) };
}
function ListenScore(f, sf, fake = true) {
    report = false;
    let output = "";
    for (let i = 0; i < sizeUT; ++i) {
        if (!fake && tiles[i] >= 4) continue;
        (aids[0].push({ id: i }), ++tiles[i], ++tcnt);
        const substeps = sf(false);
        const step = Math.min(...substeps.flat());
        if (step === -1) {
            const ans = f(substeps);
            output += `<details ontoggle="ptsToggle(this)"><summary><span class="pts-brief">${cardImage(i)}${loc.colon}${ans.brief}</span><span class="pts-output" style="display: none;">${cardImage(i)}${loc.colon}${ans.output}</span></summary></details>`;
            postMessage({ output, debug: "Calculating......" });
        }
        (aids[0].pop(), --tiles[i], --tcnt);
    }
    report = true;
    return output;
}
self.onmessage = function (e) {
    const st = new Date();
    if (e.data.lang || !loc) {
        currentWorkerLang = e.data.lang || currentWorkerLang;
        setLoc(currentWorkerLang);
        for (const [key, val] of Object.entries(loc)) if (key[0] !== "_") loc[key] = `<span data-i18n="${key}">${val}</span>`;
    }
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
            let { mask, steps, save, dvds } = e.data;
            result = TWStep(mask, save, steps, dvds);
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
            let { substeps, gw, mw, wt, info, setting, fans, wintMode } = e.data;
            if (fans) applyGBFans(fans);
            if (full_tcnt === tcnt) result = GBScore(substeps, gw, mw, wt, info, setting, wintMode);
            else result = { output: ListenScore((substeps) => GBScore(substeps, gw, mw, wt, info, setting, wintMode), GBStep), brief: "" };
            break;
        }
        case "jp-score": {
            let { substeps, gw, mw, wt, info, setting, fan0, fan1, fus, cap, wintMode } = e.data;
            applyJPScores(fan0, fan1, fus, setting, cap);
            if (full_tcnt === tcnt) result = JPScore(substeps, gw, mw, wt, info, setting, wintMode);
            else result = { output: ListenScore((substeps) => JPScore(substeps, gw, mw, wt, info, setting, wintMode), setting[49] ? JP3pStep : JPStep), brief: "" };
            break;
        }
        case "sc-score": {
            let { substeps, wt, info, setting, fans } = e.data;
            if (fans) applySCFans(fans);
            if (full_tcnt === tcnt) result = SCScore(substeps, wt, info, setting);
            else result = { output: ListenScore((substeps) => SCScore(substeps, wt, info, setting), SCStep, setting[13]), brief: "" };
            break;
        }
    }
    const ed = new Date();
    postMessage({ result, time: ed - st });
};


