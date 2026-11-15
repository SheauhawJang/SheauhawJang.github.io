let aids, tiles, subtiles;
let worker = null;
const TASK_NUM = 6;
let save_normal = undefined;
let worker_dvds = Array(TASK_NUM).fill(null);
let worker_substeps = Array(TASK_NUM).fill(null);
let lastmask = Array(TASK_NUM).fill(null);
const document_element_ids = ["output-std", "output-jp", "output-gb", "output-tw", "output-jp3p", "output-sc"];
const CARDSIZEW = 80;
const CARDSIZEH = 129;
const CARDSIZEWR = 118;
const CARDSIZEHR = 91;
const CARDSIZEHRR = 168;
function sf(f) {
    try {
        f();
    } catch {}
}
function random(l, r) {
    if (r === undefined) ((r = l), (l = 0));
    let len = r - l;
    let off = Math.floor(Math.random() * len);
    return l + off;
}
const ui_debounce_delay = 500;
let updateTaskOutput = ArrayMap(TASK_NUM, (_, i) =>
    debounce((text, needFixLang) => {
        const el = document.getElementById(document_element_ids[i]);
        sf(() => {
            el.innerHTML = text;
            if (needFixLang) replacei18n(el);
        });
        if (useHelper()) addWorkerCardHelper();
        updateCardSkin();
    }, ui_debounce_delay),
);
let updateTaskBrief = ArrayMap(TASK_NUM, (_, i) =>
    debounce((text, needFixLang) => {
        const el = document.getElementById("brief-" + document_element_ids[i]);
        sf(() => {
            el.innerHTML = text;
            if (needFixLang) replacei18n(el);
        });
    }, ui_debounce_delay),
);
function putWorkerResult(e, task) {
    const needFixLang = Boolean(e.data?.lang && e.data.lang !== lang);
    // partial result
    if ("brief" in e.data) updateTaskBrief[task].immediate(e.data.brief, needFixLang);
    if ("output" in e.data) {
        updateTaskOutput[task](e.data.output, needFixLang);
        return true; // all known results has been put
    }
    // full result
    const { result, time } = e.data;
    updateTaskOutput[task].immediate(result.output, needFixLang);
    sf(() => (document.getElementById("time-" + document_element_ids[task]).textContent = `Used ${time} ms`));
    return false; // remain results need to be put
}
function opencheck(openids, seq = true) {
    for (let i = 0; i < openids.length; ++i) {
        let wfc = openids[i].map((x) => x.id);
        if (wfc.length > 4 || wfc.length < 3) return false;
        if (wfc.length === 3) wfc = wfc.sort((a, b) => a - b);
        if (isTri(wfc) || isQuad(wfc)) continue;
        if (seq && isSeq(wfc)) continue;
        return false;
    }
    return true;
}
const document_scores_ids = ["score-gb", "score-jp", "score-qingque", "score-sc"];
let score_enabled = Array(document_scores_ids.length).fill(false);
const updateScoreVisiableBar = ArrayMap(document_scores_ids.length, (_, id) =>
    debounce((visiable) => {
        const tab = document.querySelector(`.tab[data-scoretabid="${id}"]`);
        if (!tab) return;
        tab.style.display = visiable;
    }, ui_debounce_delay),
);
const updateScoreVisiableUI = debounce(function (visiable) {
    let vid = [];
    for (let i = 0; i < document_scores_ids.length; ++i) {
        const se = document.getElementById(document_scores_ids[i]);
        const te = document.querySelector(`.tab[data-scoretabid="${i}"]`);
        if (se && score_enabled[i] && te) vid.push([i, se, te]);
    }
    vid.sort((a, b) => (a[2] === b[2] ? 0 : a[2].compareDocumentPosition(b[2]) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1));
    if (vid.length === 0) {
        document.getElementById("score-global").style.display = "none";
        switchScoreTab(-1, true);
    } else {
        document.getElementById("score-global").style.display = "block";
        if (vid.some((e) => e[0] === scoretab_usr)) switchScoreTab(scoretab_usr, true);
        else switchScoreTab(vid[0][0], true);
    }
}, ui_debounce_delay);
function updateScoreVisiable(id, visiable = "none", immediate = false) {
    score_enabled[id] = visiable !== "none";
    const b = document.getElementById(`${document_scores_ids[id]}-button`);
    if (b) b.disabled = visiable === "none";
    const utab = document.querySelector(`.tab[data-scoretabid="${id}"]`);
    if (immediate || (utab && utab.style.display === "none" && visiable !== "none")) {
        updateScoreVisiableBar[id].immediate(visiable);
    } else {
        updateScoreVisiableBar[id](visiable);
    }
    if (immediate || (score_enabled[scoretab_usr] && visiable !== "none")) {
        updateScoreVisiableUI.immediate(visiable);
    } else {
        updateScoreVisiableUI(visiable);
    }
}
const RIICHI_UI_TARGETS = [
    { jp: "1", gb: "84" }, // R: 立直 / 報聽
    { jp: "16" },          // W: 雙立直
    { jp: "71" },          // O: 開立直
    { jp: "3" }            // I: 一發
];

const FLAG_UI_TARGETS = [
    { jp: "32", gb: "86", qingque: "*" }, // F: 第一巡目
    { sc: "12" },                         // A: 川麻天和
    { sc: "13" },                         // B: 川麻地和
    { jp: "13", gb: "44", sc: "11", qingque: "&" }, // L: 最後一張
    { jp: "12", gb: "46", sc: "8", qingque: "^" },  // K: 槓上開花
    { jp: "15", gb: "47", sc: "10" },     // R: 搶槓
    { jp: "61", sc: "9" },                // S: 槓上炮 / 槓振
    { gb: "58" },                         // Q: 和絕張
    { gb: "87" },                         // E: 地牌和
    { jp: "60" }                          // C: 燕返
];

const QINGQUE_WINDS = { 27: "!", 28: "@", 29: "#", 30: "$" };

const QINGQUE_REV = { "!": 27, "@": 28, "#": 29, "$": 30 };
const EQUIV_WININFO_TARGETS = [...RIICHI_UI_TARGETS, ...FLAG_UI_TARGETS];

let isSyncingEquivalentUI = false;

function setLock(el, locked) {
    el.disabled = locked;
    el.closest("label")?.classList.toggle("disabled", locked);
}

function setCheckbox(name, val, checked, locked) {
    const el = document.querySelector(`input[name="${name}"][value="${val}"]`);
    if (!el) return;
    if (checked !== undefined && el.checked !== checked && !(locked === undefined && el.disabled)) {
        el.checked = checked;
        el.dispatchEvent(new Event("change", { bubbles: true }));
    }
    if (locked !== undefined) setLock(el, locked);
}

function setRadio(name, val, locked) {
    const inputs = document.querySelectorAll(`input[name="${name}"]`);
    if (!inputs.length) return;
    let target = null;
    if (val !== undefined) {
        for (const el of inputs) {
            if (String(el.value) === String(val)) { target = el; break; }
        }
    }
    if (target) {
        if (!target.checked && !(locked === undefined && target.disabled)) {
            for (const el of inputs) if (el !== target) el.checked = false;
            target.checked = true;
            target.dispatchEvent(new Event("change", { bubbles: true }));
        }
        if (locked !== undefined) for (const el of inputs) setLock(el, locked);
    } else if (locked !== undefined) {
        for (const el of inputs) setLock(el, false);
    }
}

// 统一跨规则联动：表目标 (wininfo) 与单选组 (gw, mw, wintype, winpos)
function setEquiv(target, checked, locked) {
    for (const mode in target) setCheckbox(`score-${mode}-wininfo`, target[mode], checked, locked);
}

function syncGroup(type, val, locked) {
    if (type === "gw" || type === "mw") {
        const isGlobal = type === "gw";
        for (const m of ["gb", "jp"]) setRadio(`score-${m}-${isGlobal ? "global" : "local"}-wind`, val, locked);
        if (!isGlobal) setRadio("score-qingque-local-wind", val !== undefined ? QINGQUE_WINDS[val] : undefined, locked);
    } else if (type === "wintype") {
        const claim = val !== undefined ? val <= 0 : undefined;
        setRadio("score-gb-wintype", claim === undefined ? undefined : claim ? 0 : 80, locked);
        setRadio("score-jp-wintype", claim === undefined ? undefined : claim ? 0 : 1, locked);
        let scVal = claim === undefined ? undefined : claim ? 0 : (val || 1);
        if (locked === undefined && claim === false) {
            const curSC = document.querySelector('input[name="score-sc-wintype"]:checked');
            if (curSC && curSC.value !== "0") scVal = curSC.value;
        }
        setRadio("score-sc-wintype", scVal, locked);
        setRadio("score-qingque-wintype", claim === undefined ? undefined : claim ? "" : "%", locked);
    } else if (type === "winpos") {
        for (const [name, prefix] of [["score-gb-setting-16", 75], ["score-jp-setting-25", 61]]) {
            setRadio(name, val === undefined ? undefined : val === 0 ? "0" : `${prefix},${val}`, locked);
        }
    }
}

// 函数 1: Command -> UI（解析指令并锁定对应控件）
function syncCmdToUI(cmd) {
    if (typeof document === "undefined" || !cmd) return;
    isSyncingEquivalentUI = true;
    try {
        for (const k of ["gw", "mw", "wintype", "winpos"]) syncGroup(k, cmd[k], cmd[k] !== undefined);
        setCheckbox("score-gb-dealer", "-1", cmd.dealer, cmd.dealer !== undefined);

        for (const [arr, targets] of [[cmd.riichi, RIICHI_UI_TARGETS], [cmd.flags, FLAG_UI_TARGETS]]) {
            for (let i = 0; i < targets.length; ++i) setEquiv(targets[i], arr?.[i], arr?.[i] !== undefined);
        }
    } finally {
        isSyncingEquivalentUI = false;
    }
}

// 函数 2: UI Click -> UI（人工点击选项时查表联动同步其他规则）
function syncUIEquivalent(el) {
    if (isSyncingEquivalentUI || !el || (el.type === "radio" && !el.checked)) return;
    isSyncingEquivalentUI = true;
    try {
        const name = el.name;
        if (name.endsWith("-wininfo")) {
            const mode = name.split("-")[1];
            const target = EQUIV_WININFO_TARGETS.find((t) => t[mode] === el.value);
            if (target) setEquiv(target, el.checked);
        } else if (name.endsWith("-global-wind") && el.value !== "0") {
            syncGroup("gw", el.value);
        } else if (name.endsWith("-local-wind")) {
            syncGroup("mw", QINGQUE_REV[el.value] || el.value);
        } else if (name.endsWith("-wintype")) {
            const isTsumo = el.value === "1" || el.value === "80" || el.value === "%" || (name === "score-sc-wintype" && el.value !== "0");
            syncGroup("wintype", !isTsumo ? 0 : name === "score-sc-wintype" ? Number(el.value) : 1);
        } else if (name === "score-gb-setting-16" || name === "score-jp-setting-25") {
            syncGroup("winpos", el.value === "0" ? 0 : Number(el.value.split(",")[1]));
        }
    } finally {
        isSyncingEquivalentUI = false;
    }
}

function bindCrossRuleSyncListener() {
    if (typeof document === "undefined") return;
    const names = [
        ...["jp", "gb", "sc", "qingque"].map((m) => `score-${m}-wininfo`),
        ...["gb", "jp"].map((m) => `score-${m}-global-wind`),
        ...["gb", "jp", "qingque"].map((m) => `score-${m}-local-wind`),
        ...["gb", "jp", "sc", "qingque"].map((m) => `score-${m}-wintype`),
        "score-gb-setting-16", "score-jp-setting-25"
    ];
    for (const name of names) {
        document.querySelectorAll(`input[name="${name}"]`).forEach((el) => {
            if (el._crossRuleBound) return;
            el._crossRuleBound = true;
            el.addEventListener("change", () => syncUIEquivalent(el));
        });
    }
}
function tilesInfo(tcnt) {
    const meld = Math.floor(tcnt / 3);
    const mod = tcnt % 3;
    const pair = mod === 0 ? 0 : 1;
    const countLine = loc.tiles_info_count.replace("{cnt}", tcnt);
    const typeLabel = (mod === 0 ? "3n" : `3n+${mod}`) + " " + loc.tiles_info_type;
    const reqLine = loc.tiles_info_req.replace("{meld}", meld).replace("{pair}", pair);
    return `${countLine}\n${typeLabel}: ${reqLine}`;
}
window.tilesInfo = tilesInfo;
function prepareInputUI(input = document.getElementById("inputText").value) {
    sessionStorage.setItem("inputText", input);
    aids = splitTiles(input);
    syncCmdToUI(aids.cmd || aids[6]);
    const tids = aids[0];
    const bids = aids[2];
    tiles = getTiles(tids);
    subtiles = getTiles([...aids[2], ...aids[3], ...aids[4]]);
    for (let i = 0; i < aids[1].length; ++i) {
        const ids = aids[1][i];
        for (let j = 0; j < ids.length; ++j) ++subtiles[ids[j].id];
    }
    const players = aids.players || aids[5];
    if (players) {
        players.forEach((pl, i) => {
            pl.kawa.forEach((t) => ++subtiles[t.id]);
            if (i > 0) {
                pl.bonus.forEach((t) => ++subtiles[t.id]);
                pl.subtiles.forEach((st) => st.forEach((t) => ++subtiles[t.id]));
            }
        });
    }
    const tcnt = tids.length;
    document.getElementById("output-cnt").textContent = tilesInfo(tcnt);
    document.getElementById("output-pic").innerHTML = tilesImage(tids) + subtilesImage(aids[1], tcnt);
    document.getElementById("output-pic-bonus").innerHTML = tilesImage(bids, 1);
    document.getElementById("output-pic-doras").innerHTML = tilesImage(aids[3], 2);
    document.getElementById("output-pic-uras").innerHTML = tilesImage(aids[4], 2);
    document.getElementsByClassName("output-box-head")[0].style.display = "block";
    drawInputCards();
    syncStickyHeadHeight();
}
function startWorkerCalculation() {
    if (worker) {
        worker.terminate();
        worker = null;
    }
    for (let i = 0; i < TASK_NUM; ++i) {
        updateTaskOutput[i]("");
        updateTaskBrief[i]("");
        sf(() => (document.getElementById("time-" + document_element_ids[i]).textContent = `Waiting......`));
        getStepMask(i, true);
    }
    const workers_scores = [gb_worker, jp_worker, null, sc_worker];
    for (let i = 0; i < workers_scores.length; ++i) {
        updateScoreVisiable(i);
        if (workers_scores[i]) workers_scores[i].terminate();
    }
    if (!aids) prepareInputUI();
    const tids = aids[0];
    const tcnt = tids.length;
    const full_tcnt = tcnt + (tcnt % 3 === 1 ? 1 : 0);
    worker = new Worker("mahjong-worker.js?v=202611121110");
    let task = 0;
    save_normal = undefined;
    worker_substeps = Array(TASK_NUM);
    worker.onmessage = function (e) {
        if (putWorkerResult(e, task)) return;
        const result = e.data.result;
        if (task === 0) {
            save_normal = result.save;
            worker_dvds[0] = result.dvd;
            worker_substeps[0] = result.step;
        } else {
            worker_dvds[task] = result.dvds;
            worker_substeps[task] = result.substep;
        }
        switch (task) {
            case 1:
                const newstepjp = worker_substeps[task].slice();
                if (worker_substeps[0] === -1) newstepjp[0] = -1;
                if (Math.min(...newstepjp) <= -1 + full_tcnt - tcnt && opencheck(aids[1])) {
                    updateJPOutput.immediate("");
                    updateJPBrief.immediate("");
                    document.getElementById("time-output-score-jp").textContent = "Ready to start!";
                    sf(() => (document.getElementById("voice-button-jp").disabled = true));
                    if (currentAudioController) (currentAudioController.abort(), (currentAudioController = null));
                    updateScoreVisiable(1, "block");
                    jp_worker = null;
                    jp_worker_info = newstepjp;
                }
                break;
            case 2:
                if (Math.min(...worker_substeps[task]) <= -1 + full_tcnt - tcnt && opencheck(aids[1])) {
                    updateGBOutput.immediate("");
                    updateGBBrief.immediate("");
                    document.getElementById("time-output-score-gb").textContent = "Ready to start!";
                    updateScoreVisiable(0, "block");
                    gb_worker = null;
                    gb_worker_info = worker_substeps[task];
                }
                if (Math.min(worker_substeps[1][0], worker_substeps[2][1]) === -1 && opencheck(aids[1])) {
                    let show_qingque = Boolean(document.getElementById("score-qingque"));
                    if (aids[0].length + aids[1].length * 3 !== 14) show_qingque = false;
                    for (let i = 0; show_qingque && i < aids[0].length; ++i) if (aids[0][i].id >= sizeUT) show_qingque = false;
                    let stiles = tiles.slice();
                    for (let i = 0; show_qingque && i < aids[1].length; ++i)
                        for (let j = 0; j < aids[1][i].length; ++j)
                            if (aids[1][i][j].id >= sizeUT) show_qingque = false;
                            else ++stiles[aids[1][i][j].id];
                    for (let i = 0; show_qingque && i < sizeUT; ++i) if (stiles[i] > 4) show_qingque = false;
                    if (show_qingque) {
                        document.getElementById("output-score-qingque").textContent = "";
                        document.getElementById("brief-output-score-qingque").textContent = "";
                        document.getElementById("time-output-score-qingque").textContent = "Ready to start!";
                        updateScoreVisiable(2, "block");
                    }
                }
                break;
            case 5:
                if (Math.min(...worker_substeps[5].flat()) <= -1 + full_tcnt - tcnt && opencheck(aids[1], false) && document.getElementById("score-sc")) {
                    updateSCOutput.immediate("");
                    updateSCBrief.immediate("");
                    document.getElementById("time-output-score-sc").textContent = "Ready to start!";
                    updateScoreVisiable(3, "block");
                    sc_worker = null;
                    sc_worker_info = worker_substeps[task];
                }
        }
        getStepMask(task, false);
        do ++task;
        while (task < TASK_NUM && !document.getElementById(document_element_ids[task]));
        let mask = getStepMask(task, true);
        lastmask[task] = mask;
        switch (task) {
            case 1:
                sf(() => (document.getElementById("time-" + document_element_ids[task]).textContent = `Calculating......`));
                worker.postMessage({ mask, task, dvds: [worker_dvds[0], undefined, undefined] });
                break;
            case 2:
                sf(() => (document.getElementById("time-" + document_element_ids[task]).textContent = `Calculating......`));
                worker.postMessage({ mask, task, save: save_normal, steps: [worker_substeps[0], Infinity, worker_substeps[1][2], Infinity, Infinity], dvds: [worker_dvds[0], worker_dvds[1][1], worker_dvds[1][2], undefined, undefined] });
                break;
            case 3:
                sf(() => (document.getElementById("time-" + document_element_ids[task]).textContent = `Calculating......`));
                worker.postMessage({ mask, task, steps: [worker_substeps[0], Infinity, Infinity, Infinity], save: save_normal, dvds: [worker_dvds[0], undefined, undefined] });
                break;
            case 4:
                sf(() => (document.getElementById("time-" + document_element_ids[task]).textContent = `Calculating......`));
                worker.postMessage({ mask, task, steps: [Infinity, Infinity, worker_substeps[1][2]], dvds: [worker_dvds[0], worker_dvds[1][1], worker_dvds[1][2]] });
                break;
            case 5:
                sf(() => (document.getElementById("time-" + document_element_ids[task]).textContent = `Calculating......`));
                worker.postMessage({ mask, task, steps: [Infinity, Infinity, Infinity], dvds: [worker_dvds[0], worker_dvds[2][1]] });
                break;
            default:
                worker.terminate();
                worker = null;
                break;
        }
    };
    sf(() => (document.getElementById("time-" + document_element_ids[task]).textContent = `Calculating......`));
    worker.postMessage({ task, aids, tiles, subtiles, lang });
}
function processInput() {
    prepareInputUI();
    startWorkerCalculation();
}
let reworkers = Array(TASK_NUM).fill(null);
function getStepMask(task, lock) {
    const size = [undefined, 3, 5, 4, 3, 3];
    const name = [undefined, "jp", "gb", "tw", "jp", "sc"];
    if (size[task] === undefined) return [];
    let mask = Array(size[task]).fill(true);
    let boxes = document.querySelectorAll(`input[name="step-${name[task]}-types"]`);
    boxes.forEach((i) => (mask[Number(i.value)] = i.checked));
    if (lock !== undefined) boxes.forEach((i) => (i.disabled = lock));
    return mask;
}
function restartInput(i) {
    if (!worker_substeps[i]) return;
    const mask = getStepMask(i);
    function m() {
        for (let j = 0; j < mask.length; ++j) if (mask[j] !== lastmask[i][j] && worker_substeps[i][j] !== Infinity) return true;
        return false;
    }
    if (!m()) return;
    lastmask[i] = mask;
    if (reworkers[i]) {
        reworkers[i].terminate();
        reworkers[i] = null;
    }
    updateTaskOutput[i]("");
    updateTaskBrief[i]("");
    sf(() => (document.getElementById("time-" + document_element_ids[i]).textContent = `Re-Calculating......`));
    reworkers[i] = new Worker("mahjong-worker.js?v=202611121110");
    reworkers[i].onmessage = function (e) {
        if (putWorkerResult(e, i)) return;
        const result = e.data.result;
        worker_dvds[i] = result.dvds;
        worker_substeps[i] = result.substep;
        reworkers[i].terminate();
        reworkers[i] = null;
    };
    reworkers[i].postMessage({ mask, task: i, aids, tiles, subtiles, lang, steps: worker_substeps[i], dvds: worker_dvds[i], save: save_normal });
}
function updateInput(s, auto = true) {
    const e = document.getElementById("inputText");
    e.value = s;
    if (auto) subkey_info = "";
    //e.dispatchEvent(new Event("change"));
}
function shuffle(array, front = array.length) {
    for (let i = 0; i < front; ++i) {
        const j = random(i, array.length);
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}
function randomInputText(n = parseInt(document.getElementById("randomCardCount").value), m = 136) {
    let mount = new Array(m);
    for (let i = 0; i < mount.length; ++i) mount[i] = Math.floor(i / 4);
    shuffle(mount);
    n = Math.min(n, mount.length);
    let hand = [];
    for (let i = 0; i < n; ++i) hand.push(mount[i]);
    hand.sort((a, b) => a - b);
    updateInput(joinHand(hand));
}
function isInputListening() {
    return aids?.[0] ? aids[0].length % 3 === 1 : false;
}

function randomWinning(local, seqs = default_seqs, tris = default_tris) {
    const el = document.getElementById("randomWinningCardCount");
    const n = local !== undefined ? local : (el ? parseInt(el.value, 10) : 14);
    const tiles = generateWinningTiles(n, seqs, tris);
    if (local !== undefined) return tiles;
    submitjokerhand(tiles, n % 3 == 1);
}
function submitjokerhand(tiles, listen) {
    let jokercount = 0;
    for (let i = 0; i < sizeUT; ++i) if (tiles[i] > 4) ((jokercount += tiles[i] - 4), (tiles[i] = 4));
    let hand = tiles.flatMap((count, i) => Array(count).fill(i));
    if (listen)
        if (jokercount) --jokercount;
        else hand.splice(random(hand.length), 1);
    else if (hand.length > 0) {
        const j = random(hand.length);
        const id = hand[j];
        (hand.splice(j, 1), hand.push(id));
    }
    updateInput("J".repeat(jokercount) + joinHand(hand));
    drawInputCards();
    processInput();
}
function submithand(hand, listen) {
    hand.sort((a, b) => a - b);
    const j = random(hand.length);
    const id = hand[j];
    hand.splice(j, 1);
    if (!listen) hand.push(id);
    updateInput(joinHand(hand));
    drawInputCards();
    processInput();
}
function randomWinningPairs(disjoint = 0, guse = guseall) {
    submithand(generateWinningPairs(disjoint, guse), isInputListening());
}
function randomWinningOrphan() {
    submithand(generateWinningOrphan(), isInputListening());
}
function randomWinningBukao() {
    let hand = generateWinningBukao();
    if (isInputListening()) hand.pop();
    updateInput(joinHand(hand));
    drawInputCards();
    processInput();
}
function randomWinningKDragon() {
    const n = (typeof aids !== "undefined" && aids && aids[0] && aids[1]) ? Math.max(aids[0].length + aids[1].length * 3, 9) : 14;
    submithand(generateWinningKDragon(n), isInputListening());
}
function randomWinningNiconico() {
    submithand(generateWinningNiconico(), isInputListening());
}
function randomWinningOrphanMeld() {
    submithand(generateWinningOrphanMeld(), isInputListening());
}
function randomWinningBuda() {
    submithand(generateWinningBuda(), isInputListening());
}
function randomWinningSC(i) {
    if (Math.random() < 0.1) return randomWinningPairs(2, guseque[i]);
    const seqs = default_seqs.filter((_, idx) => idx < i * 7 || idx >= (i + 1) * 7);
    const tris = ArraySeq(0, 27).filter((_, idx) => idx < i * 9 || idx >= (i + 1) * 9);
    const n = (typeof aids !== "undefined" && aids && aids[0] && aids[1]) ? (aids[0].length + aids[1].length * 3) : 14;
    const tiles = generateWinningTiles(n, seqs, tris);
    submitjokerhand(tiles, isInputListening());
}
function randomInput(n = parseInt(document.getElementById("randomCardCount").value), m = 136) {
    randomInputText(n, m);
    drawInputCards();
    processInput();
}
function sakiSpecialInput() {
    const now = new Date();
    const mm = String(now.getMonth() + 1).padStart(2, "0");
    const dd = String(now.getDate()).padStart(2, "0");
    switch (`${mm}-${dd}`) {
        case "12-15":
            return "東東南南西西北白白発発中中北";
        case "10-27":
            return "4445p0p[1111p,1][2222p][3333p]";
        case "04-08":
            return "222s444m西西西66p88m6p";
        case "02-18":
            return "1112345678999m9m";
    }
    return null;
}
function getUrlHandInput() {
    try {
        const search = window.location.search ? window.location.search.slice(1).split("#")[0] : "";
        if (!search) return null;

        const safeDecode = (str) => {
            try {
                return decodeURIComponent(str.replace(/\+/g, "%20"));
            } catch (err) {
                return str;
            }
        };

        const keys = ["hand", "input", "q", "tiles", "cards", "h"];
        for (const key of keys) {
            const regex = new RegExp("(?:^|&)" + key + "=([^&]*)", "i");
            const match = search.match(regex);
            if (match && match[1] !== undefined) {
                const val = safeDecode(match[1]).trim();
                if (val !== "") return val;
            }
        }

        if (!search.includes("=")) {
            const raw = search.split("&")[0];
            const val = safeDecode(raw).trim();
            if (val !== "") return val;
        }
    } catch (e) {}
    return null;
}
function loadInput() {
    try { localStorage.removeItem("inputText"); } catch (e) {}
    const u = getUrlHandInput();
    const t = sessionStorage.getItem("inputText");
    const e = document.getElementById("inputText");
    const s = sakiSpecialInput();
    //e.addEventListener("change", () => sessionStorage.setItem("inputText", e.value));
    if (u !== null) subkey_info = e.value = u;
    else if (t !== null) subkey_info = e.value = t;
    else if (s !== null) subkey_info = e.value = s;
    else randomInputText();

    drawInputCards();
    processInput();
}
function getCardHelperFontSize(width, unit) {
    const bodyWidth = document.body.clientWidth || document.documentElement.clientWidth;
    let fontSize = width * 0.3;
    if (unit === "%") fontSize *= bodyWidth / 100;
    return fontSize;
}
function useHelper() {
    return Boolean(loc?.card_helper);
}
function useRightHelper(id) {
    if (typeof card_helper_right !== "undefined" && card_helper_right) return true;
    else
        switch (localStorage.getItem("cardskin")) {
            case "qq":
                return id >= sizeUT && id < JokerC;
            case "gb":
            case "hk":
            case "tw":
            default:
                return id >= 38 && id < JokerC;
            case "nn":
                return false;
        }
}
function getCardHelperDiv(tile, width, unit = "%", t = "") {
    if (!useHelper()) return "";
    const id = typeof tile === "number" ? tile : (tile && tile.id);
    if (id === undefined) return "";
    const helper = (HelperArray[id] !== undefined) ? HelperArray[id] : "";
    const fontSize = (width !== undefined && !isNaN(width)) ? getCardHelperFontSize(width, unit) : null;
    const rh = useRightHelper(id) ? " card-helper-right" : "";
    const styleAttr = fontSize ? ` style="font-size: ${fontSize}px"` : "";
    if (t === "r") return `<span class="card-helper-r${rh}"${styleAttr}>${helper}</span>`;
    return `<span class="card-helper${rh}"${styleAttr}>${helper}</span>`;
}
let cardskin = "jp";
function hasGBCard(id) {
    if (id.id > 27 && id.sp) return false;
    if (id.id >= JokerC) return false;
    return true;
}
function hasJPCard(id) {
    if (id.id >= sizeUT) return false;
    if (id.id >= 27 && id.sp) return false;
    return true;
}
function hasQQCard(id) {
    if (id.id === JokerC) return true;
    if (id.id === JokerC + 7) return true;
    if (id.sp) return false;
    if (id.id >= JokerC + 4) return false;
    return true;
}
function getOverlay(path, t, class_suffix = "") {
    const isArr = Array.isArray(path);
    const render = (cls, suf = "") => {
        const fullCls = `${cls}${class_suffix ? ` ${class_suffix}${suf}` : ""}`;
        return isArr ? `<div class="${fullCls}" data-src="${path[0]}">${path.slice(1).map(p => `<img src="${p}">`).join("")}</div>` : `<img src="${path}" class="${fullCls}">`;
    };
    if (t === "r") return render("card-img-overlay-r", "-r");
    return render("card-img-overlay");
}
function getCardImage(id, t = "", onclick = "") {
    let [name, overlay] = [cardName(id), null];
    if (cardskin === "qq" && (hasQQCard(id) || (id.sp && id.id < 27))) overlay = getOverlay(`./qqcards/${name}.png`, t);
    if (cardskin === "qqold" && hasGBCard(id)) overlay = getOverlay(`./qqolds/${name}.gif`, t);
    if (cardskin === "gb" && hasGBCard(id)) overlay = getOverlay(`./gbcards/${name}.gif`, t);
    if (cardskin === "hk" && hasGBCard(id)) overlay = getOverlay(`./hkcards/${name}.png`, t);
    if (cardskin === "op" && hasJPCard(id)) overlay = getOverlay(`./opcards/${name}.png`, t);
    if (cardskin === "tw" && hasGBCard(id)) overlay = getOverlay(`./twcards/${name}.png`, t);
    if (cardskin === "nn" && (hasQQCard(id) || (id.sp && id.id < 27))) overlay = getOverlay(`./nncards/${name}.png`, t, "card-img-overlay-nikki");
    if (cardskin === "saki-zenkoku" && (hasJPCard(id) || (id.id >= 34 && id.id < 38))) overlay = getOverlay(`./saki-zenkoku/${name}.png`, t, "card-img-overlay-saki-zenkoku");
    if (cardskin === "saki-ver2.0" && (hasJPCard(id) || (id.id >= 34 && id.id < 38))) overlay = getOverlay(`./saki-ver2.0/${name}.png`, t, "card-img-overlay-saki-2");
    if (cardskin === "dm" && hasJPCard(id)) overlay = getOverlay(`./dmcards/${name}.png`, t);
    // prettier-ignore
    if (cardskin === "qq")
        switch (id.id) {
            case 46: overlay = getOverlay(`./qqcards/5j.png`, t); break;
            case 47: overlay = getOverlay([`./cards/${name}.png`, `./qqcards/1z.png`, `./qqcards/2z.png`, `./qqcards/3z.png`, `./qqcards/4z.png`], t); break;
            case 48: overlay = getOverlay([`./cards/${name}.png`, `./qqcards/7z.png`, `./qqcards/6z.png`, `./qqcards/5z.png`], t); break;
        }
    // prettier-ignore
    if (cardskin === "nn")
        switch (id.id) {
            case 46: overlay = getOverlay([`./cards/${name}.png`, `./nncards/0j.png`, `./nncards/2j.png`, `./nncards/3j.png`, `./nncards/4j.png`], t, "card-img-overlay-nikki"); break;
            case 47: overlay = getOverlay([`./cards/${name}.png`, `./nncards/1z.png`, `./nncards/2z.png`, `./nncards/3z.png`, `./nncards/4z.png`], t, "card-img-overlay-nikki"); break;
            case 48: overlay = getOverlay([`./cards/${name}.png`, `./nncards/0j.png`, `./nncards/7z.png`, `./nncards/6z.png`, `./nncards/5z.png`], t, "card-img-overlay-nikki"); break;
        }
    // prettier-ignore
    if (cardskin === "jp")
        switch (id.id) {
            case 42: name = id.sp ? "0j" : "ij"; break;
            case 43: overlay = getOverlay(`./mscards/im.png`, t); break;
            case 44: overlay = getOverlay(`./mscards/ip.png`, t); break;
            case 45: overlay = getOverlay(`./mscards/is.png`, t); break;
            case 46: overlay = getOverlay(`./mscards/5j.png`, t); break;
            case 47: overlay = getOverlay(`./mscards/8z.png`, t); break;
            case 48: overlay = getOverlay(`./mscards/9z.png`, t); break;
            case 49: overlay = getOverlay(`./mscards/8j.png`, t); break;
        }
    if (!overlay && id.id === 31 && id.sp) overlay = getOverlay(`./cards/0z.png`, t);
    if (!overlay && id.id > JokerC && id.id <= 50) overlay = getOverlay(`./cards/${name}.png`, t);
    const mask = `<img src="./cards/${t}ff.png" class="card-tile-mask">`;
    if (overlay) 
        if (overlay.includes("card-img-overlay-nikki")) return `${overlay}${mask}<img src="./nncards/${t}b.png"${onclick === "" ? "" : ` onclick="${onclick}" class="clickable card-tile-mask-nikki"`}>`; 
        else return `${overlay}${mask}<img src="./cards/${t}5z.png"${onclick === "" ? "" : ` onclick="${onclick}" class="clickable"`}>`;
    return `${mask}<img src="./cards/${t}${name}.png"${onclick === "" ? "" : ` onclick="${onclick}" class="clickable"`}>`;
}
function outputCardImage(tids, i, width, link) {
    return `<div class="card-div" style="width: ${width}%;">${link ? `<div class="card-overlay"></div>` : ""}${getCardHelperDiv(tids[i], width)}${getCardImage(tids[i], "", link ? `discard(${i})` : "")}</div>`;
}
function outputCardImageRotated(id, width) {
    const w = (width * CARDSIZEWR) / CARDSIZEW;
    if (Array.isArray(id) && id.length === 2) {
        const [uId, lId] = id;
        return `<div class="kong-container" style="width: ${w}%;">` +
            `<div class="card-div rotated-tile" style="width: 100%;">${getCardHelperDiv(uId, width, undefined, "r")}${getCardImage(uId, "r")}</div>` +
            `<div class="card-div rotated-tile" style="width: 100%;">${getCardHelperDiv(lId, width, undefined, "r")}${getCardImage(lId, "r")}</div>` +
        `</div>`;
    }
    const singleId = Array.isArray(id) ? id[0] : id;
    return `<div class="card-div rotated-tile" style="width: ${w}%;">${getCardHelperDiv(singleId, width, undefined, "r")}${getCardImage(singleId, "r")}</div>`;
}
function outputCardImageBack(width) {
    const styleAttr = (width !== undefined && !isNaN(width)) ? ` style="width: ${width}%;"` : "";
    return `<div class="card-div"${styleAttr}><img src="./cards/fb.png" class="card-tile-mask"><img src="./cards/b.png"></div>`;
}
function outputCardImageEmpty(width) {
    return `<div class="card-div" style="width: ${width / 5}%;"></div>`;
}
function joinHand(ids) {
    let handname = [];
    for (let i = 0; i < ids.length; ++i) {
        let name = typeof ids[i] === "string" ? ids[i] : cardName(ids[i]);
        if (ids[i] && ids[i].rot) name += "*";
        handname.push(name);
        if (handname.length >= 2) {
            const pSuit = handname[i - 1][1];
            const cSuit = handname[i][1];
            if (!(ids[i - 1] && ids[i - 1].rot) && pSuit && cSuit && pSuit === cSuit) {
                handname[i - 1] = handname[i - 1][0];
            }
        }
    }
    return handname.join("");
}
function discard(i) {
    let tids = aids[0];
    console.log(tids[i]);
    let river = aids[5][0].kawa;
    let mount = [];
    for (let i = 0; i < sizeUT; ++i) for (let j = 0; j < 4 - tiles[i] - subtiles[i]; ++j) mount.push(i);
    if (mount.length === 0) return;
    river.push(tids[i]);
    tids.splice(i, 1);
    tids.sort((a, b) => a.id - b.id);
    tids.push({ id: mount[random(mount.length)] });
    remakeInput(aids);
    drawInputCards();
    processInput();
}
function tilesImage(tids, bonus) {
    let output = "";
    let width = 5;
    let max_card = 35;
    if (window.matchMedia("(width <= 512px)").matches) ((width = 7), (max_card = 20));
    if (tids.length >= max_card) width = 100 / max_card;
    else if (tids.length >= 100 / width) width = 100 / tids.length;
    if (bonus === 1) width *= 0.5;
    if (bonus === 2 && !window.matchMedia("(width <= 512px)").matches) width *= 0.5;
    for (let i = 0; i < tids.length; ++i) output += outputCardImage(tids, i, width, !bonus);
    if (bonus === 2) for (let i = tids.length; i < 5; ++i) output += outputCardImageBack(width);
    return output;
}
function getRotatedLocation(t, l) {
    let rloc = t % 4;
    if (rloc === 3) {
        rloc = l;
        if (t > 3) --rloc;
    }
    --rloc;
    return rloc;
}
function subtilesImage(sids, tcnt) {
    let output = "";
    let width = 5;
    let max_card = 35;
    if (window.matchMedia("(width <= 512px)").matches) {
        width = 7;
        max_card = 20;
    }
    if (tcnt >= max_card) width = 100 / max_card;
    else if (tcnt >= 100 / width) width = 100 / tcnt;
    for (let i = 0; i < sids.length; ++i) {
        output += outputCardImageEmpty(width);
        let t = getUnifiedType(sids[i]);
        if (t % 4 === 0)
            for (let j = 0; j < sids[i].length; ++j)
                if (j === 0 || j === sids[i].length - 1) output += outputCardImageBack(width);
                else output += outputCardImage(sids[i], j, width, false);
        else {
            let rloc = getRotatedLocation(t, sids[i].length);
            let seq = isSeq(sids[i].map((a) => a.id).sort((a, b) => a - b));
            if (seq) output += outputCardImageRotated(sids[i][rloc], width);
            for (let j = 0; j < sids[i].length; ++j)
                if (j === rloc)
                    if (seq) continue;
                    else if (t > 3) {
                        output += outputCardImageRotated([sids[i][j], sids[i][j + 1]], width);
                        j++;
                    } else output += outputCardImageRotated(sids[i][j], width);
                else output += outputCardImage(sids[i], j, width, false);
        }
    }
    return output;
}
// Input Panel Functions
let ipids;
function inputCardImage(ids, i, j, width, unit) {
    const cls = j < 0 ? " removable-tile" : "";
    return `<div class="card-div${cls}" style="width: ${width}${unit};"><div class="card-overlay"></div>${getCardHelperDiv(ids[i], width, unit)}${getCardImage(ids[i], "", `removeInput(${i}, ${j}, 0)`)}</div>`;
}
function inputCardImageRotated(ids, i, j, width, unit) {
    const w = (width * CARDSIZEWR) / CARDSIZEW;
    if (Array.isArray(i) && i.length === 2) {
        const [uIdx, lIdx] = i;
        return `<div class="kong-container" style="width: ${w}${unit};">` +
            `<div class="card-div rotated-tile" style="width: 100%;"><div class="card-overlay"></div>${getCardHelperDiv(ids[uIdx], width, unit, "r")}${getCardImage(ids[uIdx], "r", `removeInput(${uIdx}, ${j}, 1)`)}</div>` +
            `<div class="card-div rotated-tile" style="width: 100%;"><div class="card-overlay"></div>${getCardHelperDiv(ids[lIdx], width, unit, "r")}${getCardImage(ids[lIdx], "r", `removeInput(${lIdx}, ${j}, 1)`)}</div>` +
        `</div>`;
    }
    const singleIdx = Array.isArray(i) ? i[0] : i;
    return `<div class="card-div rotated-tile" style="width: ${w}${unit};"><div class="card-overlay"></div>${getCardHelperDiv(ids[singleIdx], width, unit, "r")}${getCardImage(ids[singleIdx], "r", `removeInput(${singleIdx}, ${j}, 1)`)}</div>`;
}
function inputCardImageBack(i, j, width, unit) {
    return `<div class="card-div" style="width: ${width}${unit};"><div class="card-overlay"></div><img src="./cards/fb.png" class="card-tile-mask"><img src="./cards/b.png" onclick="removeInput(${i}, ${j}, 0)" class="clickable"></div>`;
}
function inputCardImageEmpty(width, unit) {
    return `<div class="card-div" style="width: ${width / 5}${unit};"></div>`;
}
function drawInputCards() {
    ipids = splitTiles(document.getElementById("inputText").value);
    const div = document.getElementById("input-pic");
    let output = "";
    let width = 400 / 14;
    let height = (400 * CARDSIZEHRR) / 14 / CARDSIZEW;
    let unit = "px";
    if (window.matchMedia("(width <= 512px)").matches) {
        width = div.clientWidth / 20;
        height = (div.clientWidth * CARDSIZEHRR) / 20 / CARDSIZEW;
        unit = "px";
    }
    const tids = ipids[0];
    for (let i = 0; i < tids.length; ++i) output += inputCardImage(tids, i, -1, width, unit);
    const sids = ipids[1];
    for (let i = 0; i < sids.length; ++i) {
        output += inputCardImageEmpty(width, unit);
        let t = getUnifiedType(sids[i]);
        if (t % 4 === 0) {
            output += `<div class="meld-group closed-meld">`;
            for (let j = 0; j < sids[i].length; ++j)
                if (j === 0 || j === sids[i].length - 1) output += inputCardImageBack(j, i, width, unit);
                else output += inputCardImage(sids[i], j, i, width, unit);
            output += `</div>`;
        } else {
            output += `<div class="meld-group open-meld">`;
            let rloc = getRotatedLocation(t, sids[i].length);
            let seq = isSeq(sids[i].map((a) => a.id).sort((a, b) => a - b));
            if (seq) output += inputCardImageRotated(sids[i], rloc, i, width, unit);
            for (let j = 0; j < sids[i].length; ++j)
                if (j === rloc)
                    if (seq) continue;
                    else if (t > 3) {
                        output += inputCardImageRotated(sids[i], [j, j + 1], i, width, unit);
                        j++;
                    } else output += inputCardImageRotated(sids[i], j, i, width, unit);
                else output += inputCardImage(sids[i], j, i, width, unit, false);
            output += `</div>`;
        }
    }
    div.style.height = `${height + 10}${unit}`;
    div.style.paddingTop = "";
    div.innerHTML = output;
    output = "";
    const bonusd = document.getElementById("input-pic-bonus");
    const bids = ipids[2];
    for (let i = 0; i < bids.length; ++i) output += inputCardImage(bids, i, -2, width, unit);
    bonusd.innerHTML = output;
    if (bids.length === 0) bonusd.innerHTML = `<div class="card-div" style="width: ${width}${unit};"><img src="./cards/e.png"></div>`;
    output = "";
    const dorap = document.getElementById("input-pic-dorap");
    const dorapids = ipids[3];
    for (let i = 0; i < dorapids.length; ++i) output += inputCardImage(dorapids, i, -3, width, unit);
    for (let i = dorapids.length; i < 5; ++i) output += inputCardImageBack(i, -3, width, unit);
    dorap.innerHTML = output;
    output = "";
    const urap = document.getElementById("input-pic-urap");
    const urapids = ipids[4];
    for (let i = 0; i < urapids.length; ++i) output += inputCardImage(urapids, i, -4, width, unit);
    for (let i = urapids.length; i < 5; ++i) output += inputCardImageBack(i, -4, width, unit);
    urap.innerHTML = output;
    document.getElementById("subkey_chi").disabled = !isSeq(
        tids
            .slice(-3)
            .map((a) => a.id)
            .sort((a, b) => a - b),
    );
    const noflower = document.getElementsByClassName("enabled-no-flower");
    for (let i = 0; i < noflower.length; ++i) noflower[i].disabled = tids.length === 0 || isFlower(tids.at(-1).id);
    const noempty = document.getElementsByClassName("enable-no-empty");
    for (let i = 0; i < noempty.length; ++i) noempty[i].disabled = tids.length === 0;
}
function joinCmd(cmd) {
    if (!cmd) return "";
    let s = "";
    if (cmd.gw !== undefined && WIND_REV[cmd.gw]) s += "+" + WIND_REV[cmd.gw];
    if (cmd.mw !== undefined && WIND_REV[cmd.mw]) s += "-" + WIND_REV[cmd.mw];
    if (Array.isArray(cmd.riichi)) cmd.riichi.forEach((v, i) => { if (v !== undefined) s += "!" + (v ? RIICHI_CODES[i] : RIICHI_CODES[i].toLowerCase()); });
    if (cmd.dealer !== undefined) s += "=" + (cmd.dealer ? "E" : "e");
    if (cmd.wintype !== undefined) s += "=" + cmd.wintype;
    if (cmd.winpos !== undefined && WINPOS_REV[cmd.winpos]) s += "^" + WINPOS_REV[cmd.winpos];
    if (Array.isArray(cmd.flags)) cmd.flags.forEach((v, i) => { if (v !== undefined) s += "~" + (v ? FLAG_CODES[i] : FLAG_CODES[i].toLowerCase()); });
    return s;
}
function joinSubtiles(subtiles) {
    return (subtiles || []).map((st) => `[${joinHand(st)}${st.type ? `,${st.type}` : ""}]`).join("");
}
function joinPlayers(players) {
    if (!players || players.length === 0) return "";
    let s = "";
    if (players[0] && players[0].kawa && players[0].kawa.length > 0) {
        s += `{${joinHand(players[0].kawa)}}`;
    }
    for (let p = 1; p < 4; ++p) {
        const pl = players[p];
        if (!pl) continue;
        let pContent = joinHand(pl.kawa || []) + joinSubtiles(pl.subtiles);
        if (pl.bonus && pl.bonus.length > 0) {
            pContent += `(${joinHand(pl.bonus)})`;
        }
        if (pContent.length > 0) {
            s += `{p${p}:${pContent}}`;
        }
    }
    return s;
}
function remakeInput(ipids, prefix, sep = "|") {
    let newInput = joinHand(ipids[0]) + joinSubtiles(ipids[1]);
    if (ipids[2].length > 0) newInput += `(${joinHand(ipids[2])})`;
    if (ipids[3].length > 0 || ipids[4].length > 0) newInput += `<${joinHand(ipids[3])},${joinHand(ipids[4])}>`;
    const cmdStr = joinCmd(ipids.cmd || ipids[6]);
    if (cmdStr.length > 0) newInput += `${cmdStr}`;
    const playersStr = joinPlayers(ipids.players || ipids[5]);
    if (playersStr.length > 0) newInput += `${playersStr}`;
    if (prefix === undefined) prefix = subkey_info = "";
    updateInput(`${prefix}${Math.min(prefix.length, newInput.length) === 0 ? "" : sep}${newInput}`, false);
}
let subkey_info = "";
function subkeySplitLeftRight() {
    let v = document.getElementById("inputText").value;
    if (!v.startsWith(subkey_info)) {
        subkey_info = v;
        return { left: splitTiles(subkey_info), right: splitTiles("") }
    }
    v = v.slice(subkey_info.length);
    return { left: splitTiles(subkey_info), right: splitTiles(v) }
}
function addInput(i) {
    if (typeof i === "number") i = { id: i };
    let lr = subkeySplitLeftRight();
    lr.right[0].push(i);
    remakeInput(lr.right, subkey_info);
    drawInputCards();
}
function spliceLeftRight(i, j, lr, f = (i, j, ids) => ids[i].splice(j, 1)) {
    const ll = lr.left[i].length;
    if (j >= ll) f(i, j - ll, lr.right);
    else f(i, j, ipids);
    return j >= ll;
}
function removeInput(i, j, k) {
    let lr = subkeySplitLeftRight();
    let lru = false;
    if (j === -1) lru = spliceLeftRight(0, i, lr);
    else if (j <= -2) lru = spliceLeftRight(-j, i, lr);
    else {
        let t = getUnifiedType(ipids[1][j]);
        if (t % 4 === 0 || k === 1) lru = spliceLeftRight(1, j, lr);
        else {
            let nt = 2;
            if (i < 1) nt = 1;
            else if (i === ipids[1][j].length - 1) nt = 3;
            if (t > 3) nt += 4;
            lru = spliceLeftRight(1, j, lr, (i, j, ipids) => ipids[i][j].type = nt);
        }
    }
    if (!lru) remakeInput(ipids);
    else remakeInput(lr.right, subkey_info);
    drawInputCards();
}
function clearInput() {
    let l = splitTiles(subkey_info);
    let keepleft = true;
    for (const arr of l) if (arr.length) keepleft = false;
    if (!keepleft) subkey_info = "";
    updateInput(subkey_info, false);
    drawInputCards();
}
function sortInput() {
    let lr = subkeySplitLeftRight();
    let sorter = ipids;
    if (!lr.left[0].length) sorter = lr.right;
    sorter[0].sort((a, b) => a.id - b.id);
    if (sorter === ipids) remakeInput(ipids);
    else remakeInput(sorter, subkey_info);
    drawInputCards();
}
function spliceAppendRight(i, sub, n, lr) {
    let appender = ipids;
    if (lr.right[0].length >= n) appender = lr.right;
    appender[i].push(sub);
    appender[0].splice(-n);
    return appender !== ipids;
}
function subtileInput(t, k) {
    let lr = subkeySplitLeftRight();
    let lru = false;
    let sub, n;
    switch (t) {
        default:
            sub = ipids[0].slice(-3), n = 3;
            lru = spliceAppendRight(1, sub, n, lr);
            break;
        case 1:
            sub = ipids[0].slice(-3), n = 3;
            if (!isTri(sub.map((a) => a.id))) sub = Array(3).fill(ipids[0].at(-1)), n = 1;
            lru = spliceAppendRight(1, sub, n, lr);
            break;
        case 2:
            sub = ipids[0].slice(-4), n = 4;
            if (!isQuad(sub.map((a) => a.id))) sub = Array(4).fill(ipids[0].at(-1)), n = 1;
            sub.type = k;
            lru = spliceAppendRight(1, sub, n, lr);
            break;
        case 3:
        case 4:
        case 5:
            lru = spliceAppendRight(t - 1, ipids[0].at(-1), 1, lr);
            break;
    }
    if (!lru) remakeInput(ipids);
    else remakeInput(lr.right, subkey_info);
    drawInputCards();
}

function hoverSubtileInput(btn, t, isHover) {
    const allClasses = ["hover-preview-meld", "hover-preview-transfer"];
    document.querySelectorAll("#input-pic .removable-tile").forEach((tile) => {
        tile.classList.remove(...allClasses);
    });
    document.querySelectorAll("#input-pic .ghost-tile").forEach((g) => g.remove());
    if (!isHover) return;
    if (btn && btn.disabled) return; // 如果按鈕處於禁用狀態，不執行任何效果

    const handTiles = document.querySelectorAll("#input-pic .removable-tile");
    if (handTiles.length === 0) return;

    const tids = ipids[0];
    let count = 1; // 預設只高亮最後 1 張
    let ghostCount = 0; // 需要補的虛擬牌數量
    // t=0,1,2 → 副露（→）；t=3,4,5 → 轉移（↓）
    const cls = t <= 2 ? "hover-preview-meld" : "hover-preview-transfer";

    if (t === 0) {
        // 吃：固定抬起最後 3 張牌
        count = 3;
    } else if (t === 1) {
        // 碰：如果是刻子抬起三張；否則一張 + 補 2 張虛擬牌
        if (tids.length >= 3 && isTri(tids.slice(-3).map((a) => a.id))) {
            count = 3;
        } else {
            count = 1;
            ghostCount = 2;
        }
    } else if (t === 2) {
        // 槓：如果是槓子抬起四張；否則一張 + 補 3 張虛擬牌
        if (tids.length >= 4 && isQuad(tids.slice(-4).map((a) => a.id))) {
            count = 4;
        } else {
            count = 1;
            ghostCount = 3;
        }
    }

    count = Math.min(count, handTiles.length);

    for (let idx = handTiles.length - 1; idx >= handTiles.length - count; --idx) {
        handTiles[idx].classList.add(cls);
    }

    // 補虛擬牌：複製最後一張牌，加上 ghost-tile 屬性
    if (ghostCount > 0) {
        const lastTile = handTiles[handTiles.length - 1];
        for (let i = 0; i < ghostCount; ++i) {
            const ghost = lastTile.cloneNode(true);
            ghost.classList.remove("removable-tile", ...allClasses);
            ghost.classList.add("ghost-tile");
            lastTile.after(ghost);
            // 延一幀再加 class，讓 CSS transition 有初始狀態可以過渡
            requestAnimationFrame(() => ghost.classList.add(cls));
        }
    }
}

function hoverDeleteInput(btn, isHover) {
    document.querySelectorAll("#input-pic .removable-tile").forEach((tile) => {
        tile.classList.remove("backspace-hover");
    });
    if (!isHover) return;
    if (btn && btn.disabled) return; // 如果按鈕處於禁用狀態，不執行任何效果

    const handTiles = document.querySelectorAll("#input-pic .removable-tile");
    if (handTiles.length > 0) {
        handTiles[handTiles.length - 1].classList.add("backspace-hover");
    }
}

function hoverClearInput(btn, isHover) {
    const targets = document.querySelectorAll("#input-pic .card-div, .removable-tile");
    targets.forEach((tile) => {
        tile.classList.remove("backspace-hover");
    });
    if (!isHover) return;
    if (btn && btn.disabled) return; // 如果按鈕處於禁用狀態，不執行任何效果

    targets.forEach((tile) => {
        tile.classList.add("backspace-hover");
    });
}

function hoverSortInput(btn, isHover) {
    document.querySelectorAll("#input-pic .removable-tile").forEach((tile) => {
        tile.classList.remove("hover-preview-sort");
    });
    if (!isHover) return;
    if (btn && btn.disabled) return; // 如果按鈕處於禁用狀態，不執行任何效果

    document.querySelectorAll("#input-pic .removable-tile").forEach((tile) => {
        tile.classList.add("hover-preview-sort");
    });
}

// Score workers
let gb_worker = null;
let gb_worker_info;
const GB_RADIO_MAX = 16;
const GB_SETTING_SIZE = 76;
const updateScoreDiv = (id, text, needFixLang) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.innerHTML = text;
    if (needFixLang) replacei18n(el);
};
const updateGBOutput = debounce((text, needFix) => updateScoreDiv("output-score-gb", text, needFix), ui_debounce_delay, ui_debounce_delay);
const updateGBBrief = debounce((text, needFix) => updateScoreDiv("brief-output-score-gb", text, needFix), ui_debounce_delay, ui_debounce_delay);
function processGBScore() {
    updateScoreTabUser(0);
    if (gb_worker) {
        gb_worker.terminate();
        gb_worker = null;
    }
    updateGBOutput("");
    updateGBBrief("");
    document.getElementById("time-output-score-gb").textContent = "Calculating......";
    const gw = Number(document.querySelector('input[name="score-gb-global-wind"]:checked').value);
    const mw = Number(document.querySelector('input[name="score-gb-local-wind"]:checked').value);
    let wt = Number(document.querySelector('input[name="score-gb-wintype"]:checked')?.value ?? 0);
    let info = Array.from(document.querySelectorAll('input[name="score-gb-wininfo"]:checked')).map((x) => Number(x.value));
    if (document.querySelector('input[name="score-gb-dealer"]:checked')) info.push(-1);
    let sq = Array.from(document.querySelectorAll('input[name="score-gb-setting"]:checked'));
    for (let i = 0; i <= GB_RADIO_MAX; ++i) sq.push(...Array.from(document.querySelectorAll(`input[name="score-gb-setting-${i}"]:checked`)));
    let setting = Array(GB_SETTING_SIZE).fill(0);
    for (let i = 0; i < sq.length; ++i) {
        const [a, b] = sq[i].value.split(",");
        if (Number(a) === 0 && b === undefined) continue;
        setting[a] = Number(b ?? 1);
    }
    const force = [65, 66, 67, 68, 69];
    if (force.every((x) => !setting[x])) {
        force.forEach((x) => (setting[x] = 1));
        if (!setting[70] && !setting[63] && !setting[64]) setting[70] = 1;
    }
    setting[0] = Number(document.getElementById("score-gb-setting-fan")?.value ?? 8);
    setting[37] = Number(document.getElementById("score-gb-setting-blind")?.value ?? 8);
    setting[38] = setting[38] ? Number(document.getElementById("score-gb-setting-maxfan")?.value ?? 88) : -1;
    gb_worker = new Worker("mahjong-worker.js?v=202611121110");
    gb_worker.onmessage = function (e) {
        const needFix = Boolean(e.data?.lang && e.data.lang !== lang);
        if ("debug" in e.data) {
            document.getElementById("time-output-score-gb").textContent = e.data.debug;
            updateGBOutput(e.data.output, needFix);
            return;
        }
        gb_worker.terminate();
        gb_worker = null;
        updateGBOutput.immediate(e.data.result.output, needFix);
        updateGBBrief.immediate(e.data.result.brief, needFix);
        document.getElementById("time-output-score-gb").textContent = `Used ${e.data.time} ms`;
    };
    gb_worker.postMessage({ task: "gb-score", aids, tiles, substeps: gb_worker_info, gw, mw, wt, info, lang, setting });
}
let jp_worker = null;
let jp_worker_info;
const JP_RADIO_MAX = 25;
const JP_SETTING_SIZE = 63;
const updateJPOutput = debounce((text, needFix) => updateScoreDiv("output-score-jp", text, needFix), ui_debounce_delay, ui_debounce_delay);
const updateJPBrief = debounce((text, needFix) => updateScoreDiv("brief-output-score-jp", text, needFix), ui_debounce_delay, ui_debounce_delay);
let JPResult = [];
function processJPScore() {
    updateScoreTabUser(1);
    if (jp_worker) {
        jp_worker.terminate();
        jp_worker = null;
    }
    updateJPOutput("");
    updateJPBrief("");
    document.getElementById("time-output-score-jp").textContent = "Calculating......";
    sf(() => (document.getElementById("voice-button-jp").disabled = true));
    if (currentAudioController) (currentAudioController.abort(), (currentAudioController = null));
    const gw = Number(document.querySelector('input[name="score-jp-global-wind"]:checked').value);
    const mw = Number(document.querySelector('input[name="score-jp-local-wind"]:checked').value);
    const wt = Number(document.querySelector('input[name="score-jp-wintype"]:checked').value);
    let info = document.querySelectorAll('input[name="score-jp-wininfo"]:checked');
    info = Array.from(info).map((x) => Number(x.value));
    let sq = Array.from(document.querySelectorAll('input[name="score-jp-setting"]:checked'));
    for (let i = 0; i <= JP_RADIO_MAX; ++i) sq.push(...Array.from(document.querySelectorAll(`input[name="score-jp-setting-${i}"]:checked`)));
    let setting = Array(JP_SETTING_SIZE).fill(0);
    for (let i = 0; i < sq.length; ++i) {
        const [a, b] = sq[i].value.split(",");
        setting[a] = Number(b ?? 1);
    }
    setting[0] = Number(document.getElementById("score-jp-setting-fan").value);
    jp_worker = new Worker("mahjong-worker.js?v=202611121110");
    jp_worker.onmessage = function (e) {
        const needFix = Boolean(e.data?.lang && e.data.lang !== lang);
        if ("debug" in e.data) {
            document.getElementById("time-output-score-jp").textContent = e.data.debug;
            updateJPOutput(e.data.output, needFix);
            return;
        }
        jp_worker.terminate();
        jp_worker = null;
        updateJPOutput.immediate(e.data.result.output, needFix);
        updateJPBrief.immediate(e.data.result.brief, needFix);
        JPResult = e.data.result.audio;
        if (JPResult) sf(() => (document.getElementById("voice-button-jp").disabled = false));
        document.getElementById("time-output-score-jp").textContent = `Used ${e.data.time} ms`;
    };
    jp_worker.postMessage({ task: "jp-score", aids, tiles, substeps: jp_worker_info, gw, mw, wt, info, setting, lang });
}
let sc_worker = null;
let sc_worker_info;
const SC_RADIO_MAX = 7;
const SC_SETTING_SIZE = 17;
const updateSCOutput = debounce((text, needFix) => updateScoreDiv("output-score-sc", text, needFix), ui_debounce_delay, ui_debounce_delay);
const updateSCBrief = debounce((text, needFix) => updateScoreDiv("brief-output-score-sc", text, needFix), ui_debounce_delay, ui_debounce_delay);
function processSCScore() {
    updateScoreTabUser(3);
    if (sc_worker) {
        sc_worker.terminate();
        sc_worker = null;
    }
    updateSCOutput("");
    updateSCBrief("");
    document.getElementById("time-output-score-sc").textContent = "Calculating......";
    const wt = Number(document.querySelector('input[name="score-sc-wintype"]:checked').value);
    let info = document.querySelectorAll('input[name="score-sc-wininfo"]:checked');
    info = Array.from(info).map((x) => Number(x.value));
    let sq = Array.from(document.querySelectorAll('input[name="score-sc-setting"]:checked'));
    for (let i = 0; i <= SC_RADIO_MAX; ++i) {
        const ssq = Array.from(document.querySelectorAll(`input[name="score-sc-setting-${i}"]:checked`));
        sq.push(...ssq);
    }
    let setting = Array(SC_SETTING_SIZE).fill(0);
    for (let i = 0; i < sq.length; ++i) {
        const [a, b] = sq[i].value.split(",");
        if (Number(a) === 0 && b === undefined) continue;
        setting[a] = Number(b ?? 1);
    }
    setting[0] = Number(document.getElementById("score-sc-setting-maxfan")?.value ?? -1);
    setting[15] = Number(document.getElementById("score-sc-setting-fan-linear")?.value ?? 0);
    sc_worker = new Worker("mahjong-worker.js?v=202611121110");
    sc_worker.onmessage = function (e) {
        const needFix = Boolean(e.data?.lang && e.data.lang !== lang);
        if ("debug" in e.data) {
            document.getElementById("time-output-score-sc").textContent = e.data.debug;
            updateSCOutput(e.data.output, needFix);
            return;
        }
        sc_worker.terminate();
        sc_worker = null;
        updateSCOutput.immediate(e.data.result.output, needFix);
        updateSCBrief.immediate(e.data.result.brief, needFix);
        document.getElementById("time-output-score-sc").textContent = `Used ${e.data.time} ms`;
    };
    sc_worker.postMessage({ task: "sc-score", aids, tiles, substeps: sc_worker_info, wt, info, lang, setting });
}
function getFixedImage(div) {
    return Array.from(div.querySelectorAll(":scope > img")).find((img) => getComputedStyle(img).position !== "absolute");
}
function getNamedImage(div) {
    return div.querySelector(".card-img-overlay, .card-img-overlay-r") ?? getFixedImage(div);
}
function getImageId(img, withtype = false) {
    const src = img.src ?? img.getAttribute("data-src");
    const filenameWithExt = src.substring(src.lastIndexOf("/") + 1);
    const filename = filenameWithExt.split(".")[0];
    if (!withtype) return id(filename).id;
    return { idx: id(filename.slice(-2)), type: filename.at(-3) ?? "" }
}
function createCardHelperSpan(idx) {
    const displayNumber = HelperArray[idx];
    const numberSpan = document.createElement("span");
    numberSpan.className = "card-helper";
    if (useRightHelper(idx)) numberSpan.className += " card-helper-right";
    numberSpan.textContent = displayNumber;
    return numberSpan;
}
function adjustButtonsFontSize() {
    const baseBtn = document.getElementById("subkey_chi");
    if (!baseBtn) return;
    const targetHeight = baseBtn.clientHeight;
    const buttons = document.getElementsByClassName("subkey-button");
    for (let i = 0; i < buttons.length; i++) {
        let btn = buttons[i];
        if (btn === baseBtn) continue;
        let style = window.getComputedStyle(btn);
        let fontSize = parseFloat(style.fontSize);
        btn.style.fontSize = fontSize + "px";
        while (btn.scrollHeight > targetHeight && fontSize > 8) {
            fontSize--;
            btn.style.fontSize = fontSize + "px";
        }
        btn.style.height = targetHeight + "px";
    }
    if (useHelper()) {
        const divs = document.querySelectorAll(".input-card-button");
        divs.forEach((div) => {
            let numberSpan = div.querySelector("span.card-helper");
            if (!numberSpan) {
                const idx = getImageId(getNamedImage(div));
                if (idx === undefined) return;
                div.appendChild(numberSpan = createCardHelperSpan(idx));
            }
            numberSpan.style.fontSize = `${getCardHelperFontSize(div.offsetWidth, "px")}px`;
        });
    }
}
function addWorkerCardHelper() {
    const imgs = document.querySelectorAll(".no-helper");
    imgs.forEach((img) => {
        const idx = getImageId(img);
        if (idx === undefined) return;
        const div = img.parentNode;
        img.classList.remove("no-helper");
        if (img.offsetWidth === 0) return;
        let numberSpan = createCardHelperSpan(idx);
        numberSpan.style.fontSize = `${getCardHelperFontSize(img.offsetWidth, "px")}px`;
        div.appendChild(numberSpan);
    });
}
function removeFanSpans(htmlString) {
    const container = document.createElement("div");
    container.innerHTML = htmlString;
    return container.textContent;
}
function addReferenceMark() {
    const ref = document.querySelectorAll("[title]:not(.reference-sup):not([data-no-ref]), [data-title-ref]:not(.reference-sup):not([data-no-ref])");
    const box = document.getElementById("title-box");
    if (!box) return;
    let notes = [];
    const titleMap = new Map();
    ref.forEach((e) => {
        let t = e.getAttribute("title");
        const refId = e.getAttribute("data-title-ref");
        if (!t && refId) {
            const target = document.getElementById(refId);
            if (target) t = target.getAttribute("title");
        }
        if (!t) return;
        let n;
        if (titleMap.has(t)) {
            n = titleMap.get(t);
        } else {
            n = notes.length + 1;
            titleMap.set(t, n);
            notes.push(`[${n}] ${t}`);
        }
        const sup = document.createElement("sup");
        sup.className = "reference-sup";
        sup.textContent = `[${n}]`;
        e.appendChild(sup);
        e.setAttribute("title", removeFanSpans(t));
    });
    box.innerHTML = notes.join("<br/>");
    if (window.matchMedia("(width <= 512px)").matches) box.closest('details').open = true;
}
function openRuleComparison() {
    const d = document.getElementById("rule-comparison-title")?.closest("details");
    if (d) d.open = true;
}
const resolveI18nStr = (str) => {
    if (typeof str !== "string" || (str.indexOf("{") === -1 && str.indexOf("$") === -1)) return str;
    return str.replace(/(\$)?\{([A-Za-z0-9_]+)\}/g, (match, prefix, refKey) => loc[refKey] ?? match);
};
const stripHtml = (s) => (s || "").replace(/<[^>]*>/g, "");

function translateNode(el) {
    const key = el.getAttribute("data-i18n");
    let text = loc[key];
    if (!text) return;
    text = resolveI18nStr(text);
    switch (el.getAttribute("data-i18n-case")) {
        case "lower":
            text = text.toLowerCase();
            break;
        case "upper":
            text = text.toUpperCase();
            break;
        case "capitalize":
            text = text.charAt(0).toUpperCase() + text.slice(1);
            break;
        case "title":
            text = text
                .split(" ")
                .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
                .join(" ");
            break;
    }
    el.innerHTML = text;
    if (el.tagName === "TITLE") {
        document.title = stripHtml(text);
    }
}

function replacei18n(root = document, targetLang = lang) {
    if (root === document) {
        setLoc(targetLang);
    }

    if (root !== document && root.hasAttribute && root.hasAttribute("data-i18n")) {
        translateNode(root);
    }
    root.querySelectorAll("[data-i18n]").forEach(translateNode);

    const useFanCss = Boolean(loc?.fan_css);
    root.querySelectorAll(".fan, .fan-normal").forEach((el) => {
        el.className = useFanCss ? "fan" : "fan-normal";
    });

    ["title", "placeholder", "aria-label"].forEach((attr) => {
        root.querySelectorAll(`[data-i18n-${attr}]`).forEach((el) => {
            const key = el.getAttribute(`data-i18n-${attr}`);
            if (loc[key]) el.setAttribute(attr, stripHtml(resolveI18nStr(loc[key])));
        });
    });
}
function initKeyboard() {
    const boardInput = document.getElementById("boardInput");
    if (!boardInput) return;

    let id = 0, rows = "";
    const btn = (f, v) => `<div class="card-div input-card-button"><img src="./cards/${f}.png" onclick="addInput(${v})" /></div>`;
    for (const [s, len, red] of [["m", 9, 1], ["p", 9, 1], ["s", 9, 1], ["z", 7, 1], ["h", 8, 0], ["j", 9, 0]]) {
        let cols = "", base = id;
        for (let i = 1; i <= len; i++) cols += btn(`${i}${s}`, id++);
        if (red) cols += btn(`0${s}`, `{ id: ${base + 4}, sp: 1 }`);
        rows += `\t\t<div class="input-row"><div></div>${cols}<div></div></div>\n`;
    }

    boardInput.innerHTML = `<div class="card-container" id="input-pic"></div>
<div class="input-keyboard">
	<div class="input-mainkey">
${rows}\t\t<div class="card-container" id="input-pic-bonus"></div>
		<div class="output-grid-div">
			<span><span data-i18n="JP_YAKUNAME_96"></span><span data-i18n="kb_indicator_suffix">指示牌</span></span>
			<div class="card-container" id="input-pic-dorap"></div>
			<span><span data-i18n="JP_YAKUNAME_97"></span><span data-i18n="kb_indicator_suffix">指示牌</span></span>
			<div class="card-container" id="input-pic-urap"></div>
		</div>
	</div>
	<div class="input-subkeys">
		<button onclick="clearInput(); hoverClearInput(this, true)" onmouseenter="hoverClearInput(this, true)" onmouseleave="hoverClearInput(this, false)" class="subkey-button" data-i18n="kb_clear">清空</button>
		<button onclick="sortInput(); hoverSortInput(this, true)" onmouseenter="hoverSortInput(this, true)" onmouseleave="hoverSortInput(this, false)" class="subkey-button" data-i18n="kb_sort">理牌</button>
		<button onclick="removeInput(ipids[0].length - 1, -1); hoverDeleteInput(this, true)" onmouseenter="hoverDeleteInput(this, true)" onmouseleave="hoverDeleteInput(this, false)" class="subkey-button enable-no-empty" data-i18n="kb_delete">退格</button>
		<button onclick="subtileInput(0); hoverSubtileInput(this, 0, true)" onmouseenter="hoverSubtileInput(this, 0, true)" onmouseleave="hoverSubtileInput(this, 0, false)" class="subkey-button" id="subkey_chi" data-i18n="chi">吃</button>
		<button onclick="subtileInput(1); hoverSubtileInput(this, 1, true)" onmouseenter="hoverSubtileInput(this, 1, true)" onmouseleave="hoverSubtileInput(this, 1, false)" class="subkey-button enabled-no-flower" data-i18n="pong">碰</button>
		<button onclick="subtileInput(2, 1); hoverSubtileInput(this, 2, true)" onmouseenter="hoverSubtileInput(this, 2, true)" onmouseleave="hoverSubtileInput(this, 2, false)" class="subkey-button enabled-no-flower" data-i18n="kb_expose_kong">明杠</button>
		<button onclick="subtileInput(2, 5); hoverSubtileInput(this, 2, true)" onmouseenter="hoverSubtileInput(this, 2, true)" onmouseleave="hoverSubtileInput(this, 2, false)" class="subkey-button enabled-no-flower" data-i18n="kb_extend_kong">加杠</button>
		<button onclick="subtileInput(2, 0); hoverSubtileInput(this, 2, true)" onmouseenter="hoverSubtileInput(this, 2, true)" onmouseleave="hoverSubtileInput(this, 2, false)" class="subkey-button enabled-no-flower" data-i18n="kb_conceal_kong">暗杠</button>
		<button onclick="subtileInput(3); hoverSubtileInput(this, 3, true)" onmouseenter="hoverSubtileInput(this, 3, true)" onmouseleave="hoverSubtileInput(this, 3, false)" class="subkey-button enable-no-empty" data-i18n="kb_bonus">补花</button>
		<button onclick="subtileInput(4); hoverSubtileInput(this, 4, true)" onmouseenter="hoverSubtileInput(this, 4, true)" onmouseleave="hoverSubtileInput(this, 4, false)" class="subkey-button enable-no-empty"><span data-i18n="JP_YAKUNAME_96"></span><span data-i18n="kb_indicate">指示</span></button>
		<button onclick="subtileInput(5); hoverSubtileInput(this, 5, true)" onmouseenter="hoverSubtileInput(this, 5, true)" onmouseleave="hoverSubtileInput(this, 5, false)" class="subkey-button enable-no-empty"><span data-i18n="JP_YAKUNAME_97"></span><span data-i18n="kb_indicate">指示</span></button>
	</div>
</div>`;
}
const gboverlays = new Set(["card-img-overlay", "card-img-overlay-r", "card-tile-mask"]);
function updateCardSkin(skin) {
    if (skin) localStorage.setItem("cardskin", (cardskin = skin));
    const customSelect = document.querySelector(".custom-select");
    if (customSelect && skin) {
        const trigger = customSelect.querySelector(".select-trigger");
        const options = customSelect.querySelectorAll(".select-option");
        options.forEach((opt) => {
            const isSelected = opt.getAttribute("data-value") === skin;
            opt.classList.toggle("selected", isSelected);
            if (isSelected && trigger) {
                trigger.textContent = opt.textContent;
            }
        });
    }
    const divs = document.querySelectorAll(".card-div");
    divs.forEach((div) => {
        const i = getNamedImage(div);
        if (!i) return;
        let { idx, type } = getImageId(i, true);
        if (idx.id === undefined) return;
        if (div.querySelector("img.card-img-overlay-r")) type = "r";
        const onclick = getFixedImage(div).getAttribute("onclick");
        const imgs = div.querySelectorAll(":scope > *");
        imgs.forEach((img) => {
            if (Array.from(img.classList).some((cls) => gboverlays.has(cls))) div.removeChild(img);
        });
        div.removeChild(getFixedImage(div));
        const tmpdiv = document.createElement("div");
        tmpdiv.innerHTML = getCardImage(idx, type, onclick ?? "");
        while (tmpdiv.firstChild) div.appendChild(tmpdiv.firstChild);
        div.querySelectorAll("[class*='card-helper']").forEach((span) => {
            span.classList.toggle("card-helper-right", useRightHelper(idx.id));
        });
    });
}
function debounce(f, delay = 20, maxdelay = Infinity) {
    let timer = null;
    let lasts = null;
    let rf = function (...args) {
        let rdelay = delay;
        if (timer) (clearTimeout(timer), (rdelay = Math.min(rdelay, lasts + maxdelay - Date.now())));
        else lasts = Date.now();
        timer = setTimeout(() => {
            f.apply(this, args);
            timer = null;
            lasts = null;
        }, rdelay);
    };
    rf.immediate = function (...args) {
        if (timer) clearTimeout(timer);
        timer = null;
        f.apply(this, args);
    };
    return rf;
}
function loadCheckbox(key, st = localStorage) {
    const cbs = document.querySelectorAll(`input[name="${key}"]`);
    const cvstorage = st.getItem(key);
    const cvrange = st.getItem("max-" + key);
    if (cvstorage !== null) {
        const cvs = new Set(JSON.parse(cvstorage));
        const maxIdx = cvrange === null ? Infinity : Number(cvrange);
        cbs.forEach((cb) => {
            if (Number(cb.value.split(",")[0]) < maxIdx) cb.checked = cvs.has(cb.value);
            cb.dispatchEvent(new Event("change"));
        });
    }

    const cf = debounce(() => {
        const cvstorage = Array.from(cbs)
            .filter((cb) => cb.checked)
            .map((cb) => cb.value);
        st.setItem(key, JSON.stringify(cvstorage));
    });
    cbs.forEach((cb) => cb.addEventListener("change", cf));
    for (let i = 0; i < document_scores_ids.length; ++i) if (key.startsWith(document_scores_ids[i])) cbs.forEach((cb) => cb.addEventListener("change", (e) => { if (e.isTrusted) updateScoreTabUser(i); }));
}
function loadRadio(key, st = localStorage) {
    const rds = document.querySelectorAll(`input[name="${key}"]`);
    const sv = st.getItem(key);
    if (sv !== null && Array.from(rds).some((r) => r.value === sv)) rds.forEach((r) => ((r.checked = r.value === sv), r.dispatchEvent(new Event("change"))));

    const rf = debounce(() => {
        const s = Array.from(rds).find((r) => r.checked);
        if (s) st.setItem(key, s.value);
        else st.removeItem(key);
    });
    rds.forEach((r) => r.addEventListener("change", rf));
    for (let i = 0; i < document_scores_ids.length; ++i) if (key.startsWith(document_scores_ids[i])) rds.forEach((r) => r.addEventListener("change", (e) => { if (e.isTrusted) updateScoreTabUser(i); }));
}
function loadInputbox(key, st = localStorage) {
    const e = document.getElementById(key);
    if (!e) return;
    const s = st.getItem(key);
    if (s !== null) e.value = s;

    e.addEventListener("change", () => st.setItem(key, e.value));
    for (let i = 0; i < document_scores_ids.length; ++i) if (key.startsWith(document_scores_ids[i])) e.addEventListener("change", (ev) => { if (ev.isTrusted) updateScoreTabUser(i); });
}
function loadGBStorage() {
    if (localStorage.getItem("max-score-gb-setting") === null) localStorage.setItem("max-score-gb-setting", 45);
    loadCheckbox("score-gb-setting");
    for (let i = 0; i <= GB_RADIO_MAX; ++i) loadRadio(`score-gb-setting-${i}`);
    localStorage.setItem("max-score-gb-setting", GB_SETTING_SIZE);

    loadInputbox("score-gb-setting-fan");
    loadInputbox("score-gb-setting-blind");
    loadInputbox("score-gb-setting-maxfan");

    loadRadio("score-gb-global-wind", sessionStorage);
    loadRadio("score-gb-local-wind", sessionStorage);
    loadRadio("score-gb-wintype", sessionStorage);
    loadCheckbox("score-gb-dealer", sessionStorage);
    loadCheckbox("score-gb-wininfo", sessionStorage);
}
function loadJPStorage() {
    if (localStorage.getItem("max-score-jp-setting") === null) localStorage.setItem("max-score-jp-setting", 61);
    loadCheckbox("score-jp-setting");
    for (let i = 0; i <= JP_RADIO_MAX; ++i) loadRadio(`score-jp-setting-${i}`);
    localStorage.setItem("max-score-jp-setting", JP_SETTING_SIZE);

    loadInputbox("score-jp-setting-fan");
    loadInputbox("score-jp-voice-char");

    loadRadio("score-jp-global-wind", sessionStorage);
    loadRadio("score-jp-local-wind", sessionStorage);
    loadRadio("score-jp-wintype", sessionStorage);
    loadCheckbox("score-jp-wininfo", sessionStorage);
}
function loadSCStorage() {
    loadCheckbox("score-sc-setting");
    for (let i = 0; i <= SC_RADIO_MAX; ++i) loadRadio(`score-sc-setting-${i}`);

    loadInputbox("score-sc-setting-maxfan");
    loadInputbox("score-sc-setting-fan-linear");

    loadRadio("score-sc-wintype", sessionStorage);
    loadCheckbox("score-sc-wininfo", sessionStorage);
}
let customSelectDocBound = false;
function initCustomSelects() {
    const customSelects = document.querySelectorAll(".custom-select");
    customSelects.forEach((select) => {
        const trigger = select.querySelector(".select-trigger");
        const options = select.querySelectorAll(".select-option");

        trigger.addEventListener("click", (e) => {
            e.stopPropagation();
            document.querySelectorAll(".custom-select").forEach((other) => {
                if (other !== select) other.classList.remove("open");
            });
            select.classList.toggle("open");
        });

        options.forEach((opt) => {
            opt.addEventListener("click", (e) => {
                e.stopPropagation();
                const value = opt.getAttribute("data-value");
                updateCardSkin(value);
                select.classList.remove("open");
            });
        });
    });

    if (!customSelectDocBound) {
        customSelectDocBound = true;
        document.addEventListener("click", () => {
            document.querySelectorAll(".custom-select").forEach((select) => {
                select.classList.remove("open");
            });
        });
    }
}

const theme_colors = { green: "#f4faf6", pink: "#fff8fa", blue: "#f6f9fc", dark: "#151826" };
function setTheme(theme) {
    if (!Object.hasOwn(theme_colors, theme)) theme = "green";
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("mahjong-theme", theme);
    document.querySelectorAll(".theme-dot").forEach((dot) => dot.classList.toggle("active", dot.dataset.theme === theme));
    let meta = document.querySelector('meta[name="theme-color"]');
    if (!meta) {
        meta = document.createElement("meta");
        meta.setAttribute("name", "theme-color");
        document.head.appendChild(meta);
    }
    meta.setAttribute("content", theme_colors[theme]);
}
function initThemeSwitcher() {
    document.querySelectorAll(".theme-dot").forEach((dot) => {
        dot.addEventListener("click", () => setTheme(dot.dataset.theme));
    });
    setTheme(localStorage.getItem("mahjong-theme"));
}
function loadStorage() {
    initThemeSwitcher();
    initCustomSelects();
    updateCardSkin(localStorage.getItem("cardskin"));
    try {
        localStorage.setItem("mahjong-lang", lang);
    } catch (e) {}
    switchStepTab(Number(localStorage.getItem("steptab")));
    scoretab_usr = Number(localStorage.getItem("scoretab_usr") ?? -1);
    loadGBStorage();
    loadJPStorage();
    loadSCStorage();
}
function processGBSetting(id) {
    let positive = [],
        negative = [],
        radio = [];
    let score = [8, 8, undefined];
    switch (id) {
        default:
            positive = [5, 10, 1, 6, 7, 9, 11, 3, 2, 4, 32, 13, 14, 15, 16, 44, 17, 20, 21, 29, 70, ...ArraySeq(65, 70)];
            negative = [19, 41, 42, 43, 12, "31,1", "31,2", 33, 34, 35, 18, 22, 28, 38, 39, 59, 63, 64];
            radio = [undefined, 0, 0, 0, 0, 0, 0, 0, 0, undefined, 0, 0, undefined, 0, 0, 0];
            break;
        case 1:
            positive = [19, 41, 42, 43, 5, 10, 1, 6, 7, 9, 11, 32, 13, 14, 15, 16, 44, 17, 20, 21, 22, 28, 29, 70, ...ArraySeq(65, 70)];
            negative = [3, 2, 4, 40, 8, 12, "31,1", "31,2", 33, 34, 35, 18, 38, 39, 45, 59, 63, 64];
            radio = [undefined, 23, "24,1", 25, 0, undefined, "30,1", 0, 0, undefined, 0, 0, undefined, 0, 0, 0];
            break;
        case 2:
            positive = [5, 10, 1, 6, 7, 9, 3, 2, 4, 32, 38, 70, ...ArraySeq(65, 70)];
            negative = [19, 41, 42, 43, 11, 12, "31,1", "31,2", 33, 39, 59, 63, 64];
            radio = [undefined, 0, 0, undefined, undefined, undefined, 0, 0, 0, undefined, 0, 0, undefined, 0, 0, 0];
            score[2] = 88;
            break;
        case 3:
            positive = [5, 10, 1, 6, 7, 9, 11, 3, 2, 4, 32, 13, 14, 15, 16, 44, 17, 20, 21, 29, 45, 70, ...ArraySeq(65, 70)];
            negative = [19, 41, 42, 43, 12, "31,1", "31,2", 33, 34, 35, 18, 22, 28, 38, 39, 47, 48, 49, 51, 53, 56, 57, 58, 59, 63, 64];
            radio = [undefined, 0, 0, 0, 0, 0, 0, 0, "46,3", "50,3", "52,4", "54,5", 0, 0, 0, "62,1"];
            break;
        case 4:
            positive = [5, 10, 1, 6, 7, 9, 11, 3, 2, 4, 29, 38, 49, 58, 59, 63, 64, 65, 66, 67, 71, 74, 15];
            negative = [19, 41, 42, 43, 8, 12, "31,1", "31,2", 33, 34, 35, 14, 16, 44, 17, 18, 28, 47, 48, 51, 53, 56, 57, 70, 68, 69, 72, 73];
            radio = [undefined, 0, 0, undefined, 26, undefined, 0, 0, "46,1", "50,1", "52,2", "54,1", 55, "60,1", "61,1", "62,1"];
            score = [0, 0, 88];
            break;
    }
    if (score[0] !== undefined) {
        document.getElementById("score-gb-setting-fan").value = score[0];
        document.getElementById("score-gb-setting-fan").dispatchEvent(new Event("change"));
    }
    if (score[1] !== undefined) {
        document.getElementById("score-gb-setting-blind").value = score[1];
        document.getElementById("score-gb-setting-blind").dispatchEvent(new Event("change"));
    }
    if (score[2] !== undefined) {
        document.getElementById("score-gb-setting-maxfan").value = score[2];
        document.getElementById("score-gb-setting-maxfan").dispatchEvent(new Event("change"));
    }
    const cbs = document.querySelectorAll(`input[name="score-gb-setting"]`);
    const mpp = new Set(positive.map(String)),
        mpn = new Set(negative.map(String));
    cbs.forEach((cb) => {
        if (mpp.has(cb.value)) ((cb.checked = true), cb.dispatchEvent(new Event("change")));
        else if (mpn.has(cb.value)) ((cb.checked = false), cb.dispatchEvent(new Event("change")));
    });
    for (let i = 0; i <= GB_RADIO_MAX; ++i) {
        if (radio[i] == undefined) continue;
        const rds = document.querySelectorAll(`input[name="score-gb-setting-${i}"]`);
        rds.forEach((r) => ((r.checked = r.value == radio[i]), r.dispatchEvent(new Event("change"))));
    }
}
function processJPSetting(id) {
    const bigwheels = [26, 27, 28, 29, 30, 31];
    const luckylocals = [32, 33, 34, 35, 36, 37, 38];
    const localyaku0 = Array(9).fill(0);
    // prettier-ignore
    const rules = [
        [[1, 2, 3, 46], [39, 11, 24, 25, ...bigwheels, ...luckylocals, 41, 42, 43, 51, 52, 53, 58], [4, 0, 6, 0, 0, "9,1", 10, undefined, 14, 15, ...localyaku0, 0, 0, 0, 0, 0, 0]], // XJTU (0)
        [[3, 46], [1, 2, 39, 11, 24, 25, ...bigwheels, ...luckylocals, 41, 42, 43, 51, 52, 53, 58], [4, 0, 6, 0, 0, "9,1", 10, undefined, 14, 15, ...localyaku0, 0, 0, 0, 0, 0, 0]], // XJTU 7 Stars (1)
        [[2, 3, 39, 46], [1, 11, 24, 25, ...bigwheels, ...luckylocals, 41, 42, 43, 58], [4, 5, 6, 0, 0, "9,1", 0, undefined, 14, 15, ...localyaku0, 0, 0, 0, undefined, 0, 0]], // JPML (2)
        [[2, 3, 39, 46], [1, 11, 24, 25, ...bigwheels, ...luckylocals, 41, 42, 43, 58], [4, 5, 6, 7, 0, "9,1", 0, undefined, 14, 15, ...localyaku0, 0, 0, 0, undefined, 0, 0]], // JPML WRC (3)
        [[2, 46], [1, 3, 11, 24, 25, ...bigwheels, ...luckylocals, 41, 42, 43, 58], [4, 5, 6, 7, 0, 0, 0, undefined, 14, 15, ...localyaku0, 0, 0, 0, undefined, 0, 0]], // Saikouisen (4)
        [[2, 46], [1, 3, 11, 24, 25, ...bigwheels, ...luckylocals, 41, 42, 43, 58], [4, 5, 6, 0, 0, 0, 0, undefined, 14, 15, ...localyaku0, 0, 0, 0, undefined, 0, 0]], // Saikouisen Classic (5)
        [[2, 46], [1, 3, 11, 24, 25, ...bigwheels, ...luckylocals, 41, 42, 43, 58], [4, 5, 6, 7, 0, 0, 0, undefined, 14, 15, ...localyaku0, 0, 0, 0, undefined, 0, 0]], // ClubNPM (6=4)
        [[2, 46], [1, 3, 11, 24, 25, ...bigwheels, ...luckylocals, 41, 42, 43, 58], [4, 5, 6, 7, 0, 0, 0, undefined, 14, 15, ...localyaku0, 0, 0, 0, undefined, 0, 0]], // M.League (7=4)
        [[39, 46], [1, 2, 3, 11, 24, 25, ...bigwheels, ...luckylocals, 41, 42, 43, 58], [4, 0, 6, 0, 0, "9,1", 0, undefined, 14, 15, ...localyaku0, 0, 0, 0, undefined, 0, 0]], // EMA (8)
        [[1, 2, 3, 13, 46], [11, 24, 25, ...bigwheels, ...luckylocals, 41, 42, 43, 51, 52, 53, 58], [4, 0, 6, 0, 0, 0, 0, undefined, 14, 15, ...localyaku0, 0, 0, 0, 0, 0, 0]], // Mahjong Soul (9)
        [[1, 2, 3, 13, 26, 27, 28, 32, 33, 34, 35, 38, 46], [11, 24, 25, 29, 30, 31, 36, 37, 41, 42, 43, 51, 52, 53, 58], [4, 0, 6, 0, 0, "9,2", 10, undefined, 14, 15, 0, 0, 0, 19, 0, "21,3", 0, "40,2", "44", 0, 0, 0, undefined, 0, 0]], // Mahjong Soul Local Yaku (10)
        [[2, 3, 46], [1, 11, 24, 25, ...bigwheels, ...luckylocals, 41, 42, 43, 51, 52, 53, 58], [undefined, 0, 6, 0, 0, 0, 0, undefined, 14, 15, ...localyaku0, 0, 0, 0, 0, 0, 0]], // Tenhou (11)
        [[46], [1, 2, 3, 11, 24, 25, ...bigwheels, ...luckylocals, 41, 42, 43, 58], [4, 5, 6, 0, 0, 0, 0, undefined, 14, 15, ...localyaku0, 0, 0, 0, undefined, 0, 0]], // Shinhouchi (12)
        [[46], [1, 2, 3, 11, 24, 25, ...bigwheels, ...luckylocals, 41, 42, 43, 58], [4, 5, 6, 0, 0, 0, 0, undefined, 14, 15, ...localyaku0, 0, 0, 0, undefined, 0, 0]], // Mu (13=12)
        [[2, 46], [1, 3, 11, 24, 25, ...bigwheels, ...luckylocals, 41, 42, 43, 58], [4, 5, 6, 7, 0, 0, 0, undefined, 14, 15, ...localyaku0, 0, 0, 0, undefined, 0, 0]], // RMU (14=4)
        [[46], [1, 2, 3, 39, 11, 24, 25, ...bigwheels, ...luckylocals, 41, 42, 43, 58], [4, 5, 6, 0, 0, "9,3", 0, undefined, 14, 15, ...localyaku0, 0, 0, 0, undefined, 0, 0]], // Zendanshin (15)
        [[2, 3, 46], [1, 11, 24, 25, ...bigwheels, ...luckylocals, 41, 42, 43, 51, 52, 53, 58], [4, 0, 6, 0, 0, 0, 0, undefined, 14, 15, ...localyaku0, 0, 0, 0, 0, 0, 0]], // FF14 (16)
        [[46], [1, 2, 3, 39, 11, 24, 25, ...bigwheels, ...luckylocals, 41, 42, 43, 58], [4, 5, 6, 7, 0, 0, 0, undefined, 14, 15, ...localyaku0, 0, 0, 0, undefined, 0, 0]], // Kenko Mahjong (17)
        [[2, 46], [1, 3, 11, 24, 25, ...bigwheels, ...luckylocals, 41, 42, 43, 58], [4, 5, 6, 7, 0, 0, 0, undefined, 14, 15, ...localyaku0, 0, 0, 0, undefined, 0, 0]], // GakuJanren (18=7)
        [[2, 46], [1, 3, 11, 24, 25, ...bigwheels, ...luckylocals, 41, 42, 43, 58], [4, 5, 6, 7, 0, 0, 0, undefined, 14, 15, ...localyaku0, 0, 0, 0, undefined, 0, 0]], // Saikyosen (19=4)
        [[2, 3, 39, 46], [1, 11, 24, 25, ...bigwheels, ...luckylocals, 41, 42, 43, 58], [4, 5, 6, 7, 0, "9,1", 0, undefined, 14, 15, ...localyaku0, 0, 0, 0, undefined, 0, 0]], // WRC (20=3)
        [[46], [1, 2, 3, 39, 11, 24, 25, ...bigwheels, ...luckylocals, 41, 42, 43, 58], [4, 5, 6, 7, 0, 0, 0, undefined, 14, 15, ...localyaku0, 0, 0, 0, undefined, 0, 0]], // JMF / Nihon Majan (21=17)
        [[2, 46], [1, 3, 11, 24, 25, ...bigwheels, ...luckylocals, 41, 42, 43, 58], [4, 5, 6, 7, 0, 0, 0, undefined, 14, 15, ...localyaku0, 0, 0, 0, undefined, 0, 0]], // MONDO TV (22=4)
    ];
    const positive = rules[id][0],
        negative = rules[id][1],
        radio = rules[id][2];
    document.getElementById("score-jp-setting-fan").value = 1;
    document.getElementById("score-jp-setting-fan").dispatchEvent(new Event("change"));
    const cbs = document.querySelectorAll(`input[name="score-jp-setting"]`);
    const mpp = new Set(positive.map(String)),
        mpn = new Set(negative.map(String));
    cbs.forEach((cb) => {
        if (mpp.has(cb.value)) ((cb.checked = true), cb.dispatchEvent(new Event("change")));
        else if (mpn.has(cb.value)) ((cb.checked = false), cb.dispatchEvent(new Event("change")));
    });
    for (let i = 0; i <= JP_RADIO_MAX; ++i) {
        if (radio[i] == undefined) continue;
        const rds = document.querySelectorAll(`input[name="score-jp-setting-${i}"]`);
        rds.forEach((r) => ((r.checked = r.value == radio[i]), r.dispatchEvent(new Event("change"))));
    }
}
function processSCSetting(id) {
    // prettier-ignore
    const rules = [
        [[12], [1, 2, 3, 5, 16], [undefined, 2, 0, 0, 0, 0, 0, 0], 3], // MIL
        [[1, 12], [2, 3, 5, 16], [undefined, 2, 2, 5, 5, 0, 0, 0], 5], // Mahjong Soul
        [[1], [2, 3, 5, 12], [undefined, 2, 2, 5, 5, 0, 0, 0]], // Mahjong Pricess
        [[12, 16], [1, 2, 3, 5], [undefined, 1, 0, 0, 0, 0, 0, 13], 3, 4], // JJ
        [[12, 1, 2], [3, 5, 10, 16], [undefined, 1, 2, 5, 5, 0, 1, 13], 8], // QQ
        [[1, 2, 3, 10, 14], [5, 12], [undefined, 1, 3, 3, 2, 1, 1, 13]], // Wele
        [[1, 2, 3, 12], [5, 10, 16], [undefined, 0, 2, 5, 5, 0, 1, 13], 8], // Infinity Nikki
    ];
    const second = (s, t) => {
        if (s == t) return true;
        const arr = s.split(",");
        if (arr[0] == 0) return t == 0;
        return t == (arr[1] ?? 1);
    };
    const positive = rules[id][0],
        negative = rules[id][1],
        radio = rules[id][2];
    if (rules[id][3]) {
        document.getElementById("score-sc-setting-maxfan").value = rules[id][3];
        document.getElementById("score-sc-setting-maxfan").dispatchEvent(new Event("change"));
    }
    if (rules[id][4]) {
        document.getElementById("score-sc-setting-fan-linear").value = rules[id][4];
        document.getElementById("score-sc-setting-fan-linear").dispatchEvent(new Event("change"));
    }
    const cbs = document.querySelectorAll(`input[name="score-sc-setting"]`);
    const mpp = new Set(positive.map(String)),
        mpn = new Set(negative.map(String));
    cbs.forEach((cb) => {
        if (mpp.has(cb.value)) ((cb.checked = true), cb.dispatchEvent(new Event("change")));
        else if (mpn.has(cb.value)) ((cb.checked = false), cb.dispatchEvent(new Event("change")));
    });
    for (let i = 0; i <= SC_RADIO_MAX; ++i) {
        if (radio[i] == undefined) continue;
        const rds = document.querySelectorAll(`input[name="score-sc-setting-${i}"]`);
        rds.forEach((r) => ((r.checked = second(r.value, radio[i])), r.dispatchEvent(new Event("change"))));
    }
}
function toggleOutput(id) {
    const d = document.getElementById(id), b = document.getElementById("toggle-" + id), s = document.getElementById("brief-" + id), o = document.getElementById("options-" + id);
    const v = d.style.display !== "none";
    d.style.display = v ? "none" : "block";
    s.style.display = v ? "block" : "none";
    if (o) o.style.display = v ? "none" : "block";
    if (b) b.textContent = v ? loc.toggle_expand : loc.toggle_fold;
}
function toggleSwitch(e, on, off, f = () => {}) {
    const btn = e.currentTarget;
    const isOn = btn.getAttribute("aria-pressed") === "true";
    const newState = !isOn;
    btn.setAttribute("aria-pressed", String(newState));
    btn.classList.toggle("on", newState);
    const label = btn.querySelector(".label-text");
    const thumb = btn.querySelector(".thumb");
    if (label) label.textContent = newState ? on : off;
    if (label && thumb) btn.appendChild(newState ? thumb : label);
    f(newState);
}
function switchJP34(newState) {
    const e4 = document.getElementById("output-group-jp");
    const e3 = document.getElementById("output-group-jp3p");
    e4.style.display = newState ? "block" : "none";
    e3.style.display = newState ? "none" : "block";
}
function ptsToggle(el) {
    const collapsed = el.querySelector(".pts-brief");
    const expanded = el.querySelector(".pts-output");
    collapsed.style.display = el.open ? "none" : "";
    expanded.style.display = el.open ? "" : "none";
}
let optionMap = new Map();
function SwitchOption(es, id, rge = [true, false], reverse = false, group = 0) {
    if (!rge.includes(es.checked)) return;
    if (!Array.isArray(id)) id = [id];
    id.forEach((id) => {
        let signal = optionMap.get(id);
        if (!signal) optionMap.set(id, (signal = new Map()));
        signal.set(group, es.checked !== reverse);
        const et = document.getElementById(id);
        if (et !== null) et.style.display = Array.from(signal.values()).some(Boolean) ? "" : "none";
        optionMap.set(id, signal);
    });
}
function debugopen(id) {
    const e = document.getElementById(id);
    if (e) e.style.display = "";
}
function switchTab(group, activeIndex, panelIds) {
    document.querySelectorAll(`.tab[data-${group}tabid]`).forEach((tab) => {
        tab.classList.toggle("active", Number(tab.dataset[`${group}tabid`]) === activeIndex);
    });
    panelIds.forEach((id, idx) => {
        const el = document.getElementById(id);
        if (el) el.classList.toggle("active", idx === activeIndex);
    });
}
let steptab = -1;
const document_steps_ids = ["steps-std", "steps-gb", "steps-jp", "steps-tw", "steps-sc"];
function switchStepTab(i) {
    if (i < 0 || i >= document_steps_ids.length) return;
    steptab = i;
    switchTab("step", i, document_steps_ids);
    localStorage.setItem("steptab", i);
}
let scoretab = -1;
let scoretab_usr = -1;
function updateScoreTabUser(i) {
    scoretab_usr = i;
    localStorage.setItem("scoretab_usr", i);
}
function switchScoreTab(i, auto = false) {
    scoretab = i;
    switchTab("score", i, document_scores_ids);
    if (!auto) updateScoreTabUser(i);
}
let qingqueController = null;
async function getResultFromQingque(myInput) {
    const proxyUrl = `https://mmcr.sanbaiman.workers.dev/`;
    if (qingqueController) {
        qingqueController.abort();
        console.log("Previous request aborted.");
    }
    qingqueController = new AbortController();
    const { signal } = qingqueController;
    try {
        console.log("Sending Request......", myInput);
        const response = await fetch(proxyUrl, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ expression: myInput }),
            signal: signal,
        });
        if (!response.ok) throw new Error("Proxy request failed");
        const buffer = await response.arrayBuffer();
        const decoder = new TextDecoder("utf-8");
        const resultText = decoder.decode(buffer);
        return resultText;
    } catch (error) {
        if (error.name === "AbortError") {
            console.log("Request discarded. Result ignored.");
            return null;
        }
        document.getElementById("time-output-score-qingque").textContent = `Error: ${error}`;
    } finally {
        if (qingqueController?.signal === signal) {
            qingqueController = null;
        }
    }
}
async function convertQingque() {
    updateScoreTabUser(2);
    document.getElementById("output-score-qingque").textContent = "";
    document.getElementById("brief-output-score-qingque").textContent = "";
    const a = [...ArrayMap(27, (_, i) => cardName(i)), ..."ESWNCFP"];
    const f = (x) => a[x.id];
    let s = "";
    s += joinHand(aids[0].map(f));
    s += aids[1]
        .map((x) => {
            const k = joinHand(x.map(f));
            return x.length === 4 && x.type % 4 === 0 ? `[${k}]` : `(${k})`;
        })
        .join("");
    s += [document.querySelector('input[name="score-qingque-local-wind"]:checked').value, document.querySelector('input[name="score-qingque-wintype"]:checked').value, ...Array.from(document.querySelectorAll('input[name="score-qingque-wininfo"]:checked')).map((x) => x.value)].join("");
    document.getElementById("time-output-score-qingque").textContent = "Sending Request...";
    const now = new Date();
    const ans = await getResultFromQingque(s);
    if (ans) {
        document.getElementById("output-score-qingque").textContent = ans;
        document.getElementById("time-output-score-qingque").textContent = `Used ${new Date() - now} ms`;
    }
}
let currentAudioController = null;
async function playResultAudio(playList, character = "Ichihime") {
    console.log(playList, character);
    if (currentAudioController) (currentAudioController.abort(), (currentAudioController = null));
    const controller = new AbortController();
    currentAudioController = controller;
    const { signal } = controller;
    const audioPool = playList.map((item) => {
        if (typeof item === "number") return item;
        const audio = new Audio(`voices/${character}/${item}`);
        audio.preload = "auto";
        return audio;
    });
    for (const item of audioPool) {
        if (signal.aborted) break;
        if (typeof item === "number") {
            await new Promise((resolve) => {
                let timer = null;
                const finish = () => {
                    clearTimeout(timer);
                    signal.removeEventListener("abort", finish);
                    resolve();
                };
                signal.addEventListener("abort", finish);
                timer = setTimeout(finish, item);
            });
            continue;
        }
        await new Promise((resolve) => {
            const audio = item;
            const abortHandler = () => {
                audio.pause();
                audio.src = "";
                resolve();
            };
            const finish = () => {
                signal.removeEventListener("abort", abortHandler);
                resolve();
            };
            signal.addEventListener("abort", abortHandler);
            audio.onended = finish;
            audio.onerror = finish;
            audio.play().catch(finish);
        });
    }
    if (currentAudioController === controller) {
        currentAudioController = null;
    }
}
let stickyHeadObserver = null;
let observedStickyHead = null;
function syncStickyHeadHeight() {
    const head = document.querySelector(".output-box-head");
    const h = head ? Math.floor(head.getBoundingClientRect().height) : 0;
    document.documentElement.style.setProperty("--sticky-head-height", `${h}px`);
    if (head && head !== observedStickyHead && typeof ResizeObserver === "function") {
        if (stickyHeadObserver) stickyHeadObserver.disconnect();
        stickyHeadObserver = new ResizeObserver(syncStickyHeadHeight);
        stickyHeadObserver.observe(head);
        observedStickyHead = head;
    }
}
function bindListener() {
    syncStickyHeadHeight();
    const inputText = document.getElementById("inputText");
    if (inputText) {
        inputText.addEventListener("keydown", function (e) {
            if (e.key === "Enter" && !e.isComposing) processInput();
        });
        inputText.addEventListener("input", () => {
            subkey_info = inputText.value;
        });
        initCalculatorSpaRouter();
    }
    bindCrossRuleSyncListener();
}

function toggleBox(boxId, textId, btnId, openKey, closeKey, onOpen) {
    const box = document.getElementById(boxId), btn = document.getElementById(btnId);
    if (!box || !btn) return;
    const isVis = box.style.display !== "none";
    box.style.display = isVis ? "none" : "block";
    if (textId) {
        const text = document.getElementById(textId);
        if (text) text.style.display = isVis ? "block" : "none";
    }
    btn.textContent = isVis ? loc[openKey] : loc[closeKey];
    if (!isVis && onOpen) onOpen();
}
window.toggleInput = () => toggleBox("boardInput", "textInput", "inputButton", "toggle_in_open", "toggle_in_close", () => { drawInputCards(); adjustButtonsFontSize(); });
window.toggleNote = () => toggleBox("inputNote", null, "inputNoteButton", "toggle_nt_show", "toggle_nt_hide");

function snapshotCalculatorState() {
    const outputCache = {};
    document.querySelectorAll('[id^="output-"], [id^="brief-output-"], [id^="time-"]').forEach((el) => (outputCache[el.id] = el.innerHTML));
    return {
        outputCache,
        inputText: document.getElementById("inputText").value,
        isBoardVis: document.getElementById("boardInput").style.display !== "none",
    };
}

async function fetchAndSwapPageDOM(targetUrl, push) {
    const res = await fetch(targetUrl);
    const doc = new DOMParser().parseFromString(await res.text(), "text/html");

    const langScript = Array.from(doc.querySelectorAll("script")).find((s) => s.textContent.includes("var lang"));
    const targetLang = langScript ? eval(`(() => { ${langScript.textContent}; return lang; })()`) : lang;

    doc.querySelectorAll("script").forEach((s) => s.remove());
    document.body.innerHTML = doc.body.innerHTML;

    document.title = doc.title;
    document.documentElement.lang = doc.documentElement.lang;
    if (push) history.pushState(null, "", res.url);

    lang = targetLang;
    try { localStorage.setItem("mahjong-lang", lang); } catch (e) {}
    setLoc(lang);
    return targetLang;
}

function restoreCalculatorState(snapshot, targetLang) {
    initKeyboard();

    for (const [id, html] of Object.entries(snapshot.outputCache)) {
        const el = document.getElementById(id);
        if (el) el.innerHTML = html;
    }
    replacei18n(document, targetLang);

    document.getElementById("inputText").value = snapshot.inputText;
    optionMap.clear();
    loadStorage();
    bindListener();
    prepareInputUI(snapshot.inputText);

    for (let i = 0; i < document_scores_ids.length; ++i) {
        updateScoreVisiable(i, score_enabled[i] ? "block" : "none", true);
    }
    if (snapshot.isBoardVis) {
        document.getElementById("boardInput").style.display = "block";
        document.getElementById("textInput").style.display = "none";
    }

    const inBox = document.getElementById("boardInput");
    document.getElementById("inputButton").textContent = (inBox.style.display !== "none") ? loc.toggle_in_close : loc.toggle_in_open;
    const ntBox = document.getElementById("inputNote");
    document.getElementById("inputNoteButton").textContent = (ntBox.style.display !== "none") ? loc.toggle_nt_hide : loc.toggle_nt_show;

    if (!useHelper()) document.querySelectorAll(".card-helper").forEach((e) => e.remove());
    document.querySelectorAll(".reference-sup").forEach((e) => e.remove());
    addReferenceMark();
    adjustButtonsFontSize();
}

async function switchLanguage(targetUrl, push = true) {
    const snapshot = snapshotCalculatorState();
    try {
        const targetLang = await fetchAndSwapPageDOM(targetUrl, push);
        if (targetLang === lang && !push) return;
        restoreCalculatorState(snapshot, targetLang);
    } catch (err) {
        console.error("Language switch fallback:", err);
        window.location.href = targetUrl;
    }
}

let spaRouterInitialized = false;
function initCalculatorSpaRouter() {
    if (spaRouterInitialized) return;
    spaRouterInitialized = true;

    document.addEventListener("click", function (e) {
        const a = e.target.closest(".lang-group a");
        if (!a || a.classList.contains("lang-btn") || a.classList.contains("active")) return;
        const href = a.getAttribute("href");
        if (!href || href.startsWith("javascript:")) return;

        e.preventDefault();
        switchLanguage(href);
    });

    window.addEventListener("popstate", function () {
        switchLanguage(window.location.href, false);
    });
}
window.initCalculatorSpaRouter = initCalculatorSpaRouter;

