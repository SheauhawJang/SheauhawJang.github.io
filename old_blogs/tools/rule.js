(function () {
    "use strict";

    const RULE_MODES = ["gb", "jp", "sc"];
    const RULE_TABLES = {
        gb: ["fan-table-gb"],
        jp: ["fan-table-jp", "fan-table-jp-fu"],
        sc: ["fan-table-sc", "fan-table-sc-combo"]
    };
    const SETTING_INPUT_SELECTOR = 'input[name^="score-"], input[id^="score-"]';
    const GB_HIDDEN_SETTINGS = [
        [71, "gb-wallet-pairs"],
        [72, "gb-wallet-flush"],
        [73, "gb-purple-flush"],
        [74, "gb-purple-pairs"]
    ];
    const JP_COMPARISON_COLS = [
        [0, "rule_name_jp_xjtu"],
        [1, "rule_name_jp_xjtu7"],
        [12, "rule_name_jp_shinhouchi"],
        [4, "rule_name_jp_saikouisen"],
        [5, "rule_name_jp_saikouisen_classic_short"],
        [2, "rule_name_jp_jpml"],
        [3, "rule_name_jp_jpml_wrc"],
        [13, "rule_name_jp_mu"],
        [6, "rule_name_jp_clubnpm"],
        [14, "rule_name_jp_rmu"],
        [15, "rule_name_jp_zendanshin"],
        [17, "rule_name_jp_kenko"],
        [18, "rule_name_jp_student"],
        [7, "rule_name_jp_mleague"],
        [19, "rule_name_jp_saikyosen"],
        [22, "rule_name_jp_mondo"],
        [21, "rule_name_jp_jmf"],
        [8, "rule_name_jp_ema"],
        [20, "rule_name_jp_wrc"],
        [9, "rule_name_jp_mjsoul"],
        [11, "rule_name_jp_tenhou"],
        [16, "rule_name_jp_ff14"]
    ];
    const yesNoCell = (on) => (on ? `<span class="badge-yes" data-i18n="rule_opt_on"></span>` : `<span class="badge-no" data-i18n="rule_opt_off"></span>`);
    const JP_COMPARISON_ROWS = [
        [`<span data-i18n="times_2"></span><span data-i18n="yakuman"></span>`, (s) => yesNoCell(s[1] > 0)],
        [`<span data-i18n="rule_jp_opt_cumulative_yakuman"></span>`, (s) => yesNoCell(s[2] > 0)],
        [`<span data-i18n="counted_yakuman"></span>`, (s) => yesNoCell(s[3] > 0)],
        [`<span data-i18n="rule_cmp_double_wind"></span>`, (s) => (s[5] ? `<span class="badge-fu-2" data-i18n="rule_cmp_fu2"></span>` : `<span class="badge-fu-4" data-i18n="rule_cmp_fu4"></span>`)],
        [`<span data-i18n="kiri_mangan"></span>`, (s) => yesNoCell(s[7] > 0)]
    ];
    const GB_FAN_NAME_KEYS = {
        87: "ui_earth_win",
        88: "rule_gb_r17_label",
        89: "rule_gb_r18_label"
    };
    const SC_COMBO_DEFS = [
        [[1, 5], [1, 5]],
        [[2, 5], [2, 5], [1]],
        [[1, 3], [1, 3]],
        [[6, 4], [7, 4]],
        [[1, 4], [1, 4]],
        [[2, 4], [2, 4], [2]],
        [[1, 6, 4], [1, 7, 4]],
        [[2, 6, 4], [2, 7, 4], [2]],
        [[1, "NAME_6"], [1, 5, 6]],
        [[2, "NAME_6"], [2, 5, 6], [1, 3]],
        [[9], [5, 6, 7, 7, 7, 7]],
        [[1, 9], [1, 5, 6, 7, 7, 7, 7]],
        [[2, 9], [2, 5, 6, 7, 7, 7, 7], [1, 3]]
    ].map(([adj, parts, reqSetting]) => ({
        adj: adj.map((k) => (typeof k === "string" ? `SC_FAN_${k}` : `SC_FAN_ADJ_${k}`)),
        parts,
        ...(reqSetting ? { reqSetting } : {})
    }));
    const SLOT_MAPS = Object.fromEntries(RULE_MODES.map((mode) => {
        const radioSlotToIdx = new Map(), radioIdxToSlot = new Map();
        for (const [rIdx, slot, ...targets] of RULE_RADIO_MAP[mode]) {
            const firstSetting = targets.length ? targets.find(([k]) => k === "setting")?.[1] : slot;
            if (firstSetting !== undefined) radioIdxToSlot.set(rIdx, firstSetting);
            if (!targets.length) radioSlotToIdx.set(slot, rIdx);
            else for (const [k, idx] of targets) if (k === "setting") radioSlotToIdx.set(idx, rIdx);
        }
        const inputSlotToSuf = new Map(), inputIdToSlot = new Map();
        for (const [idx, suf] of RULE_MODE_META[mode].inputs) {
            const slot = idx >= 0 ? idx : 38;
            inputSlotToSuf.set(slot, suf);
            inputIdToSlot.set(`score-${mode}-setting-${suf}`, slot);
        }
        return [mode, { radioSlotToIdx, radioIdxToSlot, inputSlotToSuf, inputIdToSlot }];
    }));

    const activeRules = {
        gb: loadActiveRule("gb"),
        jp: loadActiveRule("jp"),
        sc: loadActiveRule("sc")
    };
    const FAN_STORE = {
        gb: { mode: "gb", get: (id) => activeRules.gb.fans[id], set: (id, v) => (activeRules.gb.fans[id] = v) },
        jp: { mode: "jp", get: (id, variant) => activeRules.jp[variant === "open" ? "fan1" : "fan0"][id], set: (id, v, variant) => (activeRules.jp[variant === "open" ? "fan1" : "fan0"][id] = variant === "open" && JP_CONCEALED_ONLY_SET.has(id) ? 0 : v) },
        "jp-fu": { mode: "jp", get: (id) => activeRules.jp.fus[id], set: (id, v) => (activeRules.jp.fus[id] = v) },
        sc: { mode: "sc", get: (id) => activeRules.sc.fans[id], set: (id, v) => (activeRules.sc.fans[id] = v) }
    };
    const unsetTracker = { gb: new Set(), jp: new Set(), sc: new Set() };
    const fanExampleHands = new Map();
    const renderedFanTables = new Set();
    let activeRuleMode = "gb";
    let currentScope = "single";
    let lastStatus = null;
    let lastHelperEnabled = null;
    let tileObserver = null;

    function evalSCCombo(combo, scRule) {
        const { setting, fans } = scRule;
        if (combo.reqSetting && !combo.reqSetting.every((s) => setting[s] > 0)) return { active: false, sum: 0 };
        const isArhats = combo.adj.includes("SC_FAN_ADJ_9");
        for (const id of new Set(combo.parts)) {
            if (!(isArhats && id === 7) && !(fans[id] > 0)) return { active: false, sum: 0 };
        }
        const sum = combo.parts.reduce((acc, id) => acc + (fans[id] > 0 ? fans[id] : 0), 0);
        return { active: true, sum };
    }

    window.SC_COMBO_DEFS = SC_COMBO_DEFS;
    window.evalSCCombo = evalSCCombo;

    const RULE_CALC_TABS = {
        gb: { step: 1, score: 0 },
        jp: { step: 2, score: 1 },
        "jp-fu": { step: 2, score: 1 },
        sc: { step: 4, score: 3 },
        "sc-combo": { step: 4, score: 3 }
    };

    function renderTileItem(group, i) {
        const tile = group[i];
        if (tile === -1 || tile?.back) return outputCardImageBack();
        if (Array.isArray(tile)) return outputCardImageRotated(tile);
        return outputCardImage(group, i);
    }

    function renderHandTiles(cardContainer, example) {
        const groups = Array.isArray(example) ? example : example?.groups;
        const sep = Array.isArray(example) ? null : example?.sep;
        const note = Array.isArray(example) ? null : example?.note;
        const hasTiles = Boolean(groups && groups.length);
        const sepHtml = sep ? `<span class="fan-row-tile-sep">${sep}</span>` : outputCardImageEmpty();
        let html = hasTiles
            ? groups.map((group) => group.map((_, i) => renderTileItem(group, i)).join("")).join(sepHtml)
            : "";
        if (hasTiles && note) {
            const pairs = Array.isArray(note) ? (Array.isArray(note[0]) ? note : [note]) : [[note]];
            const inner = pairs
                .map(([k, v]) => v ? `<span data-i18n="${k}"></span><span data-i18n="colon"></span><span data-i18n="${v}"></span>` : `<span data-i18n="${k}"></span>`)
                .join(`<span data-i18n="comma"></span>`);
            html += `<span class="fan-row-tile-note"><span data-i18n="brace_left"></span>${inner}<span data-i18n="brace_right"></span></span>`;
        }
        cardContainer.innerHTML = html;
        cardContainer.classList.toggle("is-fixed", Boolean(example?.fixed));
        if (hasTiles && note) replacei18n(cardContainer);
        const row = cardContainer.closest(".fan-row");
        row.querySelector(".fan-refresh-btn").hidden = !hasTiles || Boolean(example?.fixed);
        row.querySelector(".fan-calc-btn").hidden = !(hasTiles || hasRuleCalcExample(row.dataset.fanRule, Number(row.dataset.fanId)));
    }

    function refreshExampleContainer(cardContainer) {
        const row = cardContainer.closest(".fan-row");
        const rule = row.dataset.fanRule;
        const example = generateRuleDisplayExample(rule, Number(row.dataset.fanId), activeRules[FAN_STORE[rule]?.mode || rule]);
        fanExampleHands.set(cardContainer, example);
        renderHandTiles(cardContainer, example);
    }

    function openExampleInCalculator(row) {
        const rule = row.dataset.fanRule;
        const id = Number(row.dataset.fanId);
        const example = fanExampleHands.get(row.querySelector(".card-container"));
        let handStr = generateRuleCalcExample(rule, id, example, activeRules[FAN_STORE[rule]?.mode || rule]);
        if (!handStr) {
            const groups = Array.isArray(example) ? example : example?.groups;
            if (!groups || !groups.length) return;
            handStr = joinHand(groups.flat().filter((t) => t !== -1 && !t?.back));
        }
        const tabs = RULE_CALC_TABS[rule];
        if (tabs) {
            localStorage.setItem("steptab", tabs.step);
            localStorage.setItem("scoretab_usr", tabs.score);
        }
        const baseUrl = getCalcPageUrl(lang);
        const sep = baseUrl.includes("?") ? "&" : "?";
        window.open(`${baseUrl}${sep}hand=${encodeURIComponent(handStr)}`, "_blank", "noopener");
    }

    function createTitleHtml(nameKey, sepKey) {
        const keys = Array.isArray(nameKey) ? nameKey : [nameKey];
        if (keys.length === 1) return `<span class="fan" data-i18n="${keys[0]}"></span>`;
        const sepHtml = sepKey ? `<span data-i18n="${sepKey}"></span>` : "";
        return `<span class="fan">${keys.map((k) => `<span data-i18n="${k}"></span>`).join(sepHtml)}</span>`;
    }

    function createDefNoteHtml(noteKey) {
        return noteKey ? `<span class="fan-row-note"><span data-i18n="brace_left"></span><span class="fan" data-i18n="${noteKey}"></span><span data-i18n="brace_right"></span></span>` : "";
    }

    function syncFanInputAriaLabels(root) {
        root.querySelectorAll('.fan-score-field input[type="number"][data-fan-name-key]').forEach((input) => {
            const nameText = input.dataset.fanNameKey.split(",").map(resolveI18nText).join("");
            const labelKey = input.dataset.fanLabelKey;
            input.setAttribute("aria-label", labelKey ? `${nameText} - ${resolveI18nText(labelKey)}` : nameText);
        });
    }

    function createScoreFieldHtml({ rule, index, nameKey, variant, labelKey, value, min, unitKey, readonly, disabled }) {
        const labelHtml = labelKey ? `<span data-i18n="${labelKey}"></span>` : "";
        const readoutHtml = unitKey ? `<span class="fan-score-readout" data-i18n="${unitKey}"></span>` : "";
        if (readonly) {
            return `<span class="fan-score-field">${labelHtml}<span class="fan-score-value">${value}</span>${readoutHtml ? ` ${readoutHtml}` : ""}</span>`;
        }
        const minAttr = min !== undefined ? ` min="${min}"` : "";
        const variantAttr = variant ? ` data-fan-variant="${variant}"` : "";
        const labelKeyAttr = labelKey ? ` data-fan-label-key="${labelKey}"` : "";
        const disabledAttr = disabled ? ' data-always-locked="1" disabled' : "";
        const nameKeyAttr = Array.isArray(nameKey) ? nameKey.join(",") : nameKey;
        return `<label class="fan-score-field">${labelHtml}<input type="number" step="1"${minAttr} value="${value}" data-fan-rule="${rule}" data-fan-id="${index}" data-fan-name-key="${nameKeyAttr}"${labelKeyAttr}${variantAttr}${disabledAttr} />${readoutHtml}</label>`;
    }

    const GB_DYNAMIC_ROW_SPECS = {
        87: {
            sig: (s) => String(s[62]),
            noteKey: (s) => (s[62] === 1 ? "GB_FANNAME_8A" : s[62] === 2 ? "GB_FANNAME_88" : null)
        },
        88: {
            sig: () => "1",
            noteKey: () => "GB_FANNAME_88"
        },
        89: {
            sig: (s) => String(Number(s[55] > 0)),
            noteKey: (s) => (s[55] > 0 ? "GB_FANNAME_8A" : "GB_FANNAME_88")
        }
    };

    const JP_DYNAMIC_ROW_SPECS = {
        67: {
            sig: (s) => `${Number(Boolean(s[41]))}${Number(Boolean(s[42]))}${Number(Boolean(s[43]))}`,
            descKey: (s) => {
                if (s[42] && s[43]) return "JP_YAKUDESC_67_TOI_SEAT";
                if (s[42]) return "JP_YAKUDESC_67_TOI";
                if (s[43]) return "JP_YAKUDESC_67_SEAT";
                return s[41] ? "JP_YAKUDESC_67_NO7" : "JP_YAKUDESC_67";
            }
        },
        70: {
            sig: (s) => `${Number(Boolean(s[55]))}${Number(Boolean(s[56]))}${Number(Boolean(s[57]))}`,
            nameKey: (s) => (s[55] ? "JP_YAKUNAME_70_EX" : "JP_YAKUNAME_70"),
            descKey: (s) => `JP_YAKUDESC_70${s[55] ? "_NS" : ""}${s[56] ? "_NP" : ""}${s[57] ? "_D" : ""}`
        }
    };

    function createFanRowElement({ rule, index, nameKey, sepKey, noteKey, descKey, defHtml, ruleSig, titleRef, fields, scoreHtml }) {
        const row = document.createElement("div");
        row.className = "fan-row";
        row.dataset.fanRule = rule;
        row.dataset.fanId = String(index);
        if (ruleSig !== undefined) row.dataset.ruleSig = ruleSig;

        const fieldsHtml = scoreHtml !== undefined
            ? scoreHtml
            : fields.map((f) => createScoreFieldHtml({ ...f, rule, index, nameKey })).join("");
        const titleRefAttr = titleRef ? ` data-title-ref="${titleRef}"` : "";
        const defTextHtml = defHtml !== undefined
            ? `<div class="fan-row-def-text"${titleRefAttr}>${defHtml}</div>`
            : noteKey
                ? `<div class="fan-row-def-text"${titleRefAttr}><span data-i18n="${descKey}"></span>${createDefNoteHtml(noteKey)}</div>`
                : `<div class="fan-row-def-text" data-i18n="${descKey}"${titleRefAttr}></div>`;
        const calcHidden = hasRuleCalcExample(rule, index) ? "" : " hidden";

        row.innerHTML =
            `<div class="fan-row-left">` +
                `<div class="fan-row-title"><small class="fan-row-index">#${index}</small><span class="fan-row-name-wrap"><span class="fan-row-name">${createTitleHtml(nameKey, sepKey)}</span><span class="fan-row-reading" hidden></span></span></div>` +
                `<div class="output-option-group fan-score-group">${fieldsHtml}</div>` +
            `</div>` +
            `<div class="fan-row-right">` +
                `${defTextHtml}` +
                `<div class="card-container fan-row-tiles"></div>` +
            `</div>` +
            `<div class="output-option-group fan-row-actions">` +
                `<button type="button" class="fan-calc-btn"${calcHidden} data-no-ref data-i18n-title="rule_fan_calc" data-i18n-aria-label="rule_fan_calc">🧮</button>` +
                `<button type="button" class="fan-refresh-btn" hidden data-no-ref data-i18n-title="rule_fan_refresh" data-i18n-aria-label="rule_fan_refresh">↻</button>` +
            `</div>`;

        syncRowOff(row);
        return row;
    }

    function syncRowOff(row, lockedFans) {
        const inputs = row.querySelectorAll('.fan-score-field input[type="number"]');
        const locked = Boolean(lockedFans && lockedFans.has(Number(row.dataset.fanId)));
        inputs.forEach((i) => (i.disabled = locked || i.dataset.alwaysLocked === "1"));
        const isOff = locked || (inputs.length > 0
            ? Array.from(inputs).every((i) => Number(i.value) === 0)
            : Boolean(row.querySelector(".fan-score-off")));
        row.classList.toggle("is-off", isOff);
    }

    function renderFanTable(containerId, items, { single = false } = {}) {
        const container = document.getElementById(containerId);
        container.classList.toggle("fan-table--single", single);
        container.innerHTML = "";
        const frag = document.createDocumentFragment();
        items.forEach((item) => frag.appendChild(createFanRowElement(item)));
        container.appendChild(frag);
        replacei18n(container);
        syncFanRowReadings(container);
        syncFanInputAriaLabels(container);
        if (tileObserver) {
            container.querySelectorAll(".fan-row").forEach((el) => tileObserver.observe(el));
        }
        const searchInput = document.querySelector(`.fan-search-input[data-search-target="${containerId}"]`);
        if (searchInput && searchInput.value.trim()) filterFanTable(containerId, searchInput.value);
    }

    function renderSingleFieldTable(containerId, { rule, unitKey, readonly = false, items }) {
        renderFanTable(containerId, items.map(({ index, nameKey, noteKey, ruleSig, descKey, defHtml, value, readonly: itemReadonly }) => ({
            rule,
            index,
            nameKey,
            ...(noteKey ? { noteKey } : {}),
            ...(ruleSig !== undefined ? { ruleSig } : {}),
            ...(defHtml !== undefined ? { defHtml } : { descKey }),
            fields: [{ value, min: 0, unitKey, readonly: itemReadonly ?? readonly }]
        })), { single: true });
    }

    function renderGBFanTable() {
        const setting = activeRules.gb.setting;
        const items = [];
        for (let i = 1; i < DEFAULT_GB_FANS.length; i++) {
            if (DEFAULT_GB_FANS[i] === undefined) continue;
            const jpRef = GB_JP_REF_MAP[i];
            const jpFuRef = GB_JP_FU_REF_MAP[i];
            const spec = GB_DYNAMIC_ROW_SPECS[i];
            items.push({
                index: i,
                nameKey: GB_FAN_NAME_KEYS[i] || ("GB_FANNAME_" + i),
                ...(spec?.noteKey ? { noteKey: spec.noteKey(setting) } : {}),
                ...(spec ? { ruleSig: spec.sig(setting) } : {}),
                descKey: jpRef !== undefined ? ("JP_YAKUDESC_" + jpRef) : jpFuRef !== undefined ? ("JP_FUDESC_" + jpFuRef) : ("GB_FANDESC_" + i),
                value: i === 81 ? 1 : activeRules.gb.fans[i],
                readonly: i === 81
            });
        }
        renderSingleFieldTable("fan-table-gb", { rule: "gb", unitKey: "GB_FAN_unit", items });
    }

    function renderJPFanTable() {
        const setting = activeRules.jp.setting;
        const items = [];
        for (let i = 0; i < DEFAULT_JP_FAN0.length; i++) {
            const spec = JP_DYNAMIC_ROW_SPECS[i];
            items.push({
                rule: "jp",
                index: i,
                nameKey: spec?.nameKey ? spec.nameKey(setting) : "JP_YAKUNAME_" + i,
                descKey: spec?.descKey ? spec.descKey(setting) : "JP_YAKUDESC_" + i,
                ...(i === 30 ? { titleRef: "rule-jp-renhou-note" } : {}),
                ...(spec ? { ruleSig: spec.sig(setting) } : {}),
                fields: [
                    { variant: "closed", labelKey: "rule_fan_menzen", value: activeRules.jp.fan0[i] },
                    { variant: "open", labelKey: "rule_fan_furo", value: JP_CONCEALED_ONLY_SET.has(i) ? 0 : activeRules.jp.fan1[i], disabled: JP_CONCEALED_ONLY_SET.has(i) }
                ]
            });
        }
        renderFanTable("fan-table-jp", items);
    }

    function renderJPFuTable() {
        const items = [];
        for (let i = 0; i < 20; i++) {
            items.push({
                index: i,
                nameKey: i < 8
                    ? [
                        i & 1 ? "JP_FUNAME_0_1" : "JP_FUNAME_0_0",
                        i & 2 ? "JP_FUNAME_1_1" : "JP_FUNAME_1_0",
                        i & 4 ? "JP_FUNAME_2_1" : "JP_FUNAME_2_0"
                    ]
                    : "JP_FUNAME_" + i,
                descKey: "JP_FUDESC_" + i,
                value: activeRules.jp.fus[i],
                readonly: i !== 10
            });
        }
        renderSingleFieldTable("fan-table-jp-fu", { rule: "jp-fu", unitKey: "JP_FU_unit", items });
    }

    const SC_REF_DESC_KEYS = {
        1: "JP_YAKUDESC_31",
        3: "JP_YAKUDESC_27",
        4: "GB_FANDESC_19",
        5: "JP_YAKUDESC_18",
        8: "JP_YAKUDESC_12",
        9: "SC_FANDESC_9",
        10: "GB_FANDESC_47",
        12: "",
        13: "",
        14: "GB_FANDESC_62",
        15: "JP_YAKUDESC_4"
    };

    function renderSCFanTable() {
        const items = [];
        for (let i = 1; i <= 15; i++) {
            const descKey = SC_REF_DESC_KEYS[i] ?? ("SC_FANDESC_" + i);
            items.push({
                index: i,
                nameKey: "SC_FAN_NAME_" + i,
                ...(descKey === "" ? { defHtml: "" } : { descKey }),
                value: activeRules.sc.fans[i]
            });
        }
        renderSingleFieldTable("fan-table-sc", { rule: "sc", unitKey: "SC_FAN_unit", items });
    }

    function createSCComboDefHtml(combo, scRule) {
        const omitRoot = combo.adj.includes("SC_FAN_ADJ_9") && !(scRule.fans[7] > 0);
        const grouped = [];
        for (const id of combo.parts) {
            if (omitRoot && id === 7) continue;
            const last = grouped[grouped.length - 1];
            if (last && last[0] === id) ++last[1];
            else grouped.push([id, 1]);
        }
        const chips = grouped
            .map(([id, cnt]) => `<span class="sc-combo-part"><span class="fan" data-i18n="SC_FAN_NAME_${id}"></span>${cnt > 1 ? `<small class="sc-combo-mult">×${cnt}</small>` : ""}</span>`)
            .join("");
        return `<span class="sc-combo-parts">${chips}</span>`;
    }

    function createSCComboReadoutHtml(res) {
        if (!res.active) {
            return `<span class="fan-score-field"><span class="fan-score-readout fan-score-off" data-i18n="rule_opt_off"></span></span>`;
        }
        return `<span class="fan-score-field"><span class="fan-score-value">${res.sum}</span> <span class="fan-score-readout" data-i18n="SC_FAN_unit"></span></span>`;
    }

    function renderSCComboTable() {
        const items = SC_COMBO_DEFS.map((combo, idx) => ({
            rule: "sc-combo",
            index: idx + 1,
            nameKey: combo.adj,
            sepKey: "SC_separator",
            defHtml: createSCComboDefHtml(combo, activeRules.sc),
            scoreHtml: createSCComboReadoutHtml(evalSCCombo(combo, activeRules.sc))
        }));
        renderFanTable("fan-table-sc-combo", items, { single: true });
    }

    function syncSCComboTable() {
        if (!renderedFanTables.has("sc")) return;
        document.querySelectorAll("#fan-table-sc-combo .fan-row").forEach((row, idx) => {
            const combo = SC_COMBO_DEFS[idx];
            if (combo.adj.includes("SC_FAN_ADJ_9")) {
                const omitRoot = !(activeRules.sc.fans[7] > 0);
                if (row.dataset.omitRoot !== String(omitRoot)) {
                    row.dataset.omitRoot = String(omitRoot);
                    const defText = row.querySelector(".fan-row-def-text");
                    defText.innerHTML = createSCComboDefHtml(combo, activeRules.sc);
                    replacei18n(defText);
                }
            }
            const group = row.querySelector(".fan-score-group");
            group.innerHTML = createSCComboReadoutHtml(evalSCCombo(combo, activeRules.sc));
            replacei18n(group);
            syncRowOff(row);
        });
    }

    const normalizeSearchText = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

    function syncFanRowReadings(root, targetLang = lang) {
        const rows = root.matches?.('.fan-row[data-fan-rule="jp"], .fan-row[data-fan-rule="gb"]')
            ? [root]
            : root.querySelectorAll('.fan-row[data-fan-rule="jp"], .fan-row[data-fan-rule="gb"]');
        rows.forEach((row) => {
            const nameSpan = row.querySelector(".fan-row-name [data-i18n]");
            const subEl = row.querySelector(".fan-row-reading");
            const key = nameSpan.dataset.i18n;
            if (row.dataset.fanRule === "jp") {
                const entry = RULE_READING_DATA.jp[key];
                if (targetLang === "ja") {
                    nameSpan.innerHTML = buildRubyHtml(entry.ruby);
                    subEl.textContent = "";
                    subEl.hidden = true;
                } else if (targetLang === "en") {
                    subEl.innerHTML = `<span class="fan">${entry.romaji}</span>`;
                    subEl.hidden = false;
                } else {
                    subEl.textContent = "";
                    subEl.hidden = true;
                }
            } else {
                if (targetLang === "en") {
                    subEl.textContent = RULE_READING_DATA.gb[key];
                    subEl.hidden = false;
                } else {
                    subEl.textContent = "";
                    subEl.hidden = true;
                }
            }
        });
    }

    function filterFanTable(containerId, query) {
        const q = normalizeSearchText(query.trim());
        document.querySelectorAll(`#${containerId} .fan-row`).forEach((row) => {
            const nameSpan = row.querySelector(".fan-row-name [data-i18n]");
            const baseName = nameSpan ? resolveI18nText(nameSpan.dataset.i18n) : "";
            const rtText = Array.from(row.querySelectorAll(".fan-row-name rt"), (rt) => rt.textContent).join("");
            const readingText = row.querySelector(".fan-row-reading").textContent;
            const titleText = row.querySelector(".fan-row-title").textContent;
            const defText = row.querySelector(".fan-row-def-text").textContent;
            row.hidden = Boolean(q) && !normalizeSearchText(`#${row.dataset.fanId} ${baseName} ${rtText} ${readingText} ${titleText} ${defText}`).includes(q);
        });
    }

    function syncDynamicFanRows(mode, specs, tableId) {
        const setting = activeRules[mode].setting;
        let changed = false;
        for (const [idStr, spec] of Object.entries(specs)) {
            const id = Number(idStr);
            const row = document.querySelector(`.fan-row[data-fan-rule="${mode}"][data-fan-id="${id}"]`);
            if (!row) continue;
            const sig = spec.sig(setting);
            if (row.dataset.ruleSig === sig) continue;
            changed = true;
            row.dataset.ruleSig = sig;
            if (spec.nameKey) {
                const nameKey = spec.nameKey(setting);
                const titleEl = row.querySelector(".fan-row-name");
                titleEl.innerHTML = createTitleHtml(nameKey);
                replacei18n(titleEl);
                syncFanRowReadings(row);
                row.querySelectorAll('.fan-score-field input[type="number"][data-fan-name-key]').forEach((input) => {
                    input.dataset.fanNameKey = nameKey;
                });
                syncFanInputAriaLabels(row);
            }
            const defEl = row.querySelector(".fan-row-def-text");
            if (spec.noteKey) {
                const baseDescKey = spec.descKey ? spec.descKey(setting) : (defEl.dataset.i18n || defEl.firstElementChild.dataset.i18n);
                delete defEl.dataset.i18n;
                defEl.innerHTML = `<span data-i18n="${baseDescKey}"></span>${createDefNoteHtml(spec.noteKey(setting))}`;
                replacei18n(defEl);
            } else if (spec.descKey) {
                defEl.dataset.i18n = spec.descKey(setting);
                replacei18n(defEl);
                const cardContainer = row.querySelector(".card-container");
                if (fanExampleHands.has(cardContainer)) refreshExampleContainer(cardContainer);
            }
        }
        if (changed) {
            const searchInput = document.querySelector(`.fan-search-input[data-search-target="${tableId}"]`);
            if (searchInput && searchInput.value.trim()) filterFanTable(tableId, searchInput.value);
        }
    }

    function syncFanTableInputs(mode) {
        if (!renderedFanTables.has(mode)) return;
        if (mode === "gb") syncDynamicFanRows("gb", GB_DYNAMIC_ROW_SPECS, "fan-table-gb");
        if (mode === "jp") syncDynamicFanRows("jp", JP_DYNAMIC_ROW_SPECS, "fan-table-jp");
        const lockedFans = getInactiveRuleSlots(mode, activeRules[mode]).fans;
        RULE_TABLES[mode].forEach((containerId) => {
            if (containerId === "fan-table-sc-combo") return;
            const rowLocks = containerId === "fan-table-jp-fu" ? null : lockedFans;
            document.querySelectorAll(`#${containerId} .fan-row`).forEach((row) => {
                row.querySelectorAll('.fan-score-field input[type="number"]').forEach((input) => {
                    const ruleKey = input.dataset.fanRule;
                    input.value = FAN_STORE[ruleKey].get(Number(input.dataset.fanId), input.dataset.fanVariant);
                });
                syncRowOff(row, rowLocks);
            });
        });
        if (mode === "sc") syncSCComboTable();
    }

    function syncRulePanelVisibility(mode) {
        if (mode !== "gb") return;
        const rule = activeRules.gb;
        document.getElementById("gb-earth-options").style.display = rule.setting[62] > 0 ? "" : "none";
        const inactive = getInactiveRuleSlots("gb", rule).setting;
        GB_HIDDEN_SETTINGS.forEach(([slot, id]) => {
            document.getElementById(id).style.display = inactive.has(slot) ? "none" : "";
        });
    }

    function syncRuleSettingsDOM(mode) {
        const panel = document.getElementById(`panel-${mode}`);
        const setting = activeRules[mode].setting;
        RULE_MODE_META[mode].inputs.forEach(([idx, suf]) => {
            document.getElementById(`score-${mode}-setting-${suf}`).value =
                idx >= 0 ? setting[idx] : (setting[38] >= 0 ? setting[38] : 88);
        });
        panel.querySelectorAll(`input[name="score-${mode}-setting"]`).forEach((cb) => {
            const [a, b] = parseRuleSettingPair(cb.value);
            cb.checked = a === 38 ? setting[38] >= 0 : setting[a] === (b || 1);
        });
        RULE_RADIO_MAP[mode].forEach(([rIdx, slot]) => {
            panel.querySelectorAll(`input[name="score-${mode}-setting-${rIdx}"]`).forEach((r) => {
                r.checked = parseRuleRadioVal(r.value, slot) === setting[slot];
            });
        });
        syncRulePanelVisibility(mode);
    }

    // --- Unset Warning System ---
    function markUnsetElement(el, unsetKey) {
        el.classList.add("rule-unset-warn");
        el.dataset.unsetKey = unsetKey;
    }

    function unmarkUnsetElement(el) {
        el.classList.remove("rule-unset-warn");
        delete el.dataset.unsetKey;
    }

    function syncUnsetBanner(mode) {
        const count = unsetTracker[mode].size;
        const banner = document.getElementById(`rule-unset-banner-${mode}`);
        banner.hidden = count === 0;
        if (count > 0) {
            banner.querySelector(".rule-unset-banner-text").textContent =
                resolveI18nText("rule_unset_banner_msg").replace("%d", String(count));
        }
    }

    function clearUnsetWarnings(mode) {
        unsetTracker[mode].clear();
        document.getElementById(`panel-${mode}`).querySelectorAll(".rule-unset-warn").forEach(unmarkUnsetElement);
        syncUnsetBanner(mode);
    }

    function clearUnsetKey(mode, key) {
        if (!unsetTracker[mode].delete(key)) return;
        document.getElementById(`panel-${mode}`).querySelectorAll(`[data-unset-key="${key}"]`).forEach(unmarkUnsetElement);
        syncUnsetBanner(mode);
    }

    function pruneInactiveUnsetWarnings(mode) {
        if (unsetTracker[mode].size === 0) return;
        const inactive = getInactiveRuleSlots(mode, activeRules[mode]);
        inactive.setting.forEach((slot) => clearUnsetKey(mode, `s:${slot}`));
        inactive.fans.forEach((id) => clearUnsetKey(mode, `f:${mode}:${id}`));
    }

    function applyUnsetWarnings(mode, unset) {
        clearUnsetWarnings(mode);
        const panel = document.getElementById(`panel-${mode}`);
        const { radioSlotToIdx, inputSlotToSuf } = SLOT_MAPS[mode];
        for (const slot of unset.setting) {
            const key = `s:${slot}`;
            const els = [];
            panel.querySelectorAll(`input[name="score-${mode}-setting"]`).forEach((cb) => {
                if (parseRuleSettingPair(cb.value)[0] === slot) els.push(cb.closest("label"));
            });
            if (radioSlotToIdx.has(slot)) {
                panel.querySelectorAll(`input[name="score-${mode}-setting-${radioSlotToIdx.get(slot)}"]`).forEach((r) => els.push(r.closest("label")));
            }
            if (inputSlotToSuf.has(slot)) {
                els.push(document.getElementById(`score-${mode}-setting-${inputSlotToSuf.get(slot)}`).closest("label"));
            }
            if (els.length) {
                els.forEach((el) => markUnsetElement(el, key));
                unsetTracker[mode].add(key);
            }
        }
        for (const { key: fKey, id } of unset.fans) {
            const ruleKey = fKey === "fus" ? "jp-fu" : mode;
            const row = panel.querySelector(`.fan-row[data-fan-rule="${ruleKey}"][data-fan-id="${id}"]`);
            if (row) {
                const uKey = `f:${ruleKey}:${id}`;
                markUnsetElement(row, uKey);
                unsetTracker[mode].add(uKey);
            }
        }
        syncUnsetBanner(mode);
    }

    function getSettingSlotFromTarget(mode, target) {
        if (SLOT_MAPS[mode].inputIdToSlot.has(target.id)) return SLOT_MAPS[mode].inputIdToSlot.get(target.id);
        if (target.name === `score-${mode}-setting`) return Number(target.value.split(",")[0]);
        const prefix = `score-${mode}-setting-`;
        if (target.name?.startsWith(prefix)) return SLOT_MAPS[mode].radioIdxToSlot.get(Number(target.name.slice(prefix.length)));
        return undefined;
    }

    // --- Status Feedback & Custom Slots ---
    function renderActionStatus() {
        const el = document.getElementById("rule-action-status");
        el.hidden = !lastStatus;
        el.classList.toggle("is-error", Boolean(lastStatus?.isError));
        if (!lastStatus) return (el.textContent = "");
        const msg = resolveI18nText(lastStatus.key);
        el.textContent = lastStatus.arg !== undefined ? msg.replace("%s", () => String(lastStatus.arg)) : msg;
    }

    function showActionStatus(key, arg, isError = false) {
        lastStatus = { key, arg, isError };
        renderActionStatus();
    }

    function renderCustomSlots(mode) {
        const list = loadCustomRules(mode);
        const label = document.querySelector(`[data-slot-label="${mode}"]`);
        const group = document.querySelector(`.rule-slot-group[data-slot-group="${mode}"]`);
        label.hidden = group.hidden = list.length === 0;
        group.innerHTML = "";
        const frag = document.createDocumentFragment();
        const delLabel = resolveI18nText("rule_slot_delete");
        for (const { name } of list) {
            const chip = document.createElement("span");
            chip.className = "rule-slot-chip";
            const loadBtn = document.createElement("button");
            loadBtn.type = "button";
            loadBtn.className = "rule-slot-load";
            loadBtn.dataset.slotMode = mode;
            loadBtn.dataset.slotName = name;
            loadBtn.textContent = name;
            const isActive = activeRules[mode].id === `custom:${name}`;
            loadBtn.classList.toggle("active", isActive);
            loadBtn.setAttribute("aria-pressed", String(isActive));
            const delBtn = document.createElement("button");
            delBtn.type = "button";
            delBtn.className = "rule-slot-del";
            delBtn.dataset.slotMode = mode;
            delBtn.dataset.slotName = name;
            delBtn.setAttribute("data-no-ref", "");
            delBtn.setAttribute("data-i18n-aria-label", "rule_slot_delete");
            delBtn.setAttribute("aria-label", delLabel);
            delBtn.textContent = "×";
            chip.appendChild(loadBtn);
            chip.appendChild(delBtn);
            frag.appendChild(chip);
        }
        group.appendChild(frag);
    }

    function getNextUnusedSlotName(modes) {
        const used = new Set(modes.flatMap((m) => loadCustomRules(m).map((e) => e.name)));
        const prefix = resolveI18nText("rule_custom_slot_prefix");
        let n = 1;
        while (used.has(`${prefix}-${n}`)) ++n;
        return `${prefix}-${n}`;
    }

    function getDefaultSlotName(mode) {
        const id = activeRules[mode].id;
        const existing = typeof id === "string" && id.startsWith("custom:") ? id.slice(7).trim() : "";
        return existing || getNextUnusedSlotName(currentScope === "all" ? RULE_MODES : [mode]);
    }

    function refreshModeUI(mode, unset = null) {
        syncRuleSettingsDOM(mode);
        syncFanTableInputs(mode);
        if (unset) applyUnsetWarnings(mode, unset);
        else clearUnsetWarnings(mode);
        renderCustomSlots(mode);
    }

    function handleSlotLoad(mode, name) {
        const entry = loadCustomRules(mode).find((e) => e.name === name);
        if (!entry) return;
        activeRules[mode] = saveActiveRule(mode, { ...entry.rule, id: `custom:${name}` });
        refreshModeUI(mode);
        showActionStatus("rule_status_slot_loaded", name);
    }

    function handleSlotDelete(mode, name) {
        deleteCustomRule(mode, name);
        if (activeRules[mode].id === `custom:${name}`) {
            activeRules[mode].id = "custom";
            saveActiveRule(mode, activeRules[mode]);
        }
        renderCustomSlots(mode);
        showActionStatus("rule_status_slot_deleted", name);
    }

    function handleRuleSave() {
        const raw = window.prompt(resolveI18nText("rule_slot_prompt"), getDefaultSlotName(activeRuleMode));
        if (raw === null || !raw.trim()) return;
        const name = raw.trim();
        (currentScope === "all" ? RULE_MODES : [activeRuleMode]).forEach((m) => {
            activeRules[m].id = saveCustomRule(m, name, activeRules[m]).id;
            saveActiveRule(m, activeRules[m]);
            renderCustomSlots(m);
        });
        showActionStatus(currentScope === "all" ? "rule_status_saved_all" : "rule_status_saved_single", name);
    }

    function handleRuleExport() {
        const blob = new Blob([JSON.stringify(exportRulesPayload(currentScope, activeRuleMode), null, 2)], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `mahjong-rules-${currentScope === "all" ? "all" : activeRuleMode}.json`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(url);
        showActionStatus("rule_status_exported");
    }

    function handleRuleImportFile(file) {
        const reader = new FileReader();
        reader.onload = () => {
            try {
                const parsed = JSON.parse(String(reader.result));
                const updatedModes = importRulesPayload(parsed, currentScope, activeRuleMode);
                const topName = typeof parsed.name === "string" ? parsed.name.trim() : "";
                const fileStem = file.name.replace(/\.json$/i, "").trim();
                let fallbackName = "";
                updatedModes.forEach((m) => {
                    const imported = loadActiveRule(m);
                    const idName = typeof imported.id === "string" && imported.id.startsWith("custom:") ? imported.id.slice(7).trim() : "";
                    const slotName = topName || idName || fileStem || (fallbackName ||= getNextUnusedSlotName(updatedModes));
                    activeRules[m] = saveActiveRule(m, saveCustomRule(m, slotName, imported));
                    refreshModeUI(m);
                });
                showActionStatus("rule_status_imported");
            } catch (err) {
                showActionStatus(err?.code === "MODE_MISMATCH" ? "rule_status_import_mismatch" : "rule_status_import_invalid", undefined, true);
            }
        };
        reader.onerror = () => showActionStatus("rule_status_import_invalid", undefined, true);
        reader.readAsText(file);
    }

    function handleRuleReset() {
        const targetModes = currentScope === "all" ? RULE_MODES : [activeRuleMode];
        targetModes.forEach((m) => {
            activeRules[m] = saveActiveRule(m, createDefaultRuleData(m));
            refreshModeUI(m);
        });
        showActionStatus(currentScope === "all" ? "rule_status_reset_all" : "rule_status_reset_single");
    }

    // --- DOM <-> Rule Data Sync ---
    function syncRuleSettingsFromDOM(mode, target) {
        const panel = document.getElementById(`panel-${mode}`);
        const ruleData = activeRules[mode];
        const setting = ruleData.setting;
        if ((target?.value === "31,1" || target?.value === "31,2") && target.checked) {
            panel.querySelector(`input[value="${target.value === "31,1" ? "31,2" : "31,1"}"]`).checked = false;
        }
        setting.fill(0);
        panel.querySelectorAll('input[name^="score-"]:checked').forEach((el) => {
            const [a, b] = parseRuleSettingPair(el.value);
            if (a) setting[a] = b || 1;
        });
        RULE_MODE_META[mode].inputs.forEach(([idx, suf]) => {
            const el = document.getElementById(`score-${mode}-setting-${suf}`);
            const v = Math.max(0, Math.trunc(Number(el.value) || 0));
            el.value = v;
            if (idx >= 0) setting[idx] = v;
            else setting[38] = setting[38] ? v : -1;
        });
        if (mode === "gb" && repairGBWinTypes(ruleData)) {
            syncRuleSettingsDOM("gb");
        } else {
            syncRulePanelVisibility(mode);
        }
        ruleData.id = "custom";
        saveActiveRule(mode, ruleData);
        renderCustomSlots(mode);
        const slot = target && getSettingSlotFromTarget(mode, target);
        if (slot !== undefined) clearUnsetKey(mode, `s:${slot}`);
        pruneInactiveUnsetWarnings(mode);
        if (mode === "gb" || mode === "jp") syncFanTableInputs(mode);
        if (mode === "sc") syncSCComboTable();
    }

    function updateFanScoreFromInput(target, normalize) {
        const ruleKey = target.dataset.fanRule, store = FAN_STORE[ruleKey];
        const raw = target.value.trim();
        if (!normalize && (raw === "" || raw === "-")) return;
        let val = Math.trunc(Number(raw) || 0);
        if (ruleKey !== "jp") val = Math.max(0, val);
        const id = Number(target.dataset.fanId);
        if (ruleKey === "jp" && target.dataset.fanVariant === "open" && JP_CONCEALED_ONLY_SET.has(id)) val = 0;
        if (normalize) target.value = val;
        store.set(id, val, target.dataset.fanVariant);
        syncRowOff(target.closest(".fan-row"), getInactiveRuleSlots(store.mode, activeRules[store.mode]).fans);
        activeRules[store.mode].id = "custom";
        saveActiveRule(store.mode, activeRules[store.mode]);
        renderCustomSlots(store.mode);
        clearUnsetKey(store.mode, `f:${ruleKey}:${id}`);
        if (store.mode === "gb") syncRulePanelVisibility("gb");
        pruneInactiveUnsetWarnings(store.mode);
        if (store.mode === "sc") syncSCComboTable();
    }

    function applyQuickStartPreset(mode, id) {
        applyRulePresetToData(activeRules[mode], getRulePreset(mode, id));
        saveActiveRule(mode, activeRules[mode]);
        refreshModeUI(mode, getPresetUnsetSlots(mode, id, activeRules[mode]));
    }

    function reloadRuleMode(mode) {
        activeRules[mode] = loadActiveRule(mode);
        refreshModeUI(mode);
    }

    function renderJPComparisonTable() {
        const table = document.getElementById("rule-comparison-table");
        const presets = JP_COMPARISON_COLS.map(([id, key]) => ({ key, setting: getRulePreset("jp", id).setting }));
        const headHtml = presets.map(({ key }) => `<th class="th-angle"><div class="th-angle-inner" data-i18n="${key}"></div></th>`).join("");
        const bodyHtml = JP_COMPARISON_ROWS.map(([labelHtml, cellFn]) =>
            `<tr><td class="sticky-col">${labelHtml}</td>${presets.map(({ setting }) => `<td>${cellFn(setting)}</td>`).join("")}</tr>`
        ).join("");
        table.innerHTML = `<thead><tr><th class="sticky-col"></th>${headHtml}</tr></thead><tbody>${bodyHtml}</tbody>`;
    }

    function ensureFanTableRendered(rule) {
        if (renderedFanTables.has(rule)) return;
        if (rule === "gb") renderGBFanTable();
        else if (rule === "jp") {
            renderJPFanTable();
            renderJPFuTable();
        } else if (rule === "sc") {
            renderSCFanTable();
            renderSCComboTable();
        } else return;
        renderedFanTables.add(rule);
        if (rule === "gb" || rule === "jp") {
            syncFanTableInputs(rule);
            if (rule === "jp") addReferenceMark();
        }
        lastHelperEnabled = useHelper();
    }

    function syncRuleLocaleUi(norm) {
        document.getElementById("rule-comparison-table").classList.toggle("abbr-wrap", norm === "en");
        syncCustomSelect(document.getElementById("rule-scope-select"), currentScope);
        addReferenceMark();
        loadReferenceTable(norm);
        RULE_MODES.forEach((m) => {
            syncUnsetBanner(m);
            renderCustomSlots(m);
        });
        renderActionStatus();
        renderedFanTables.forEach((rule) => {
            RULE_TABLES[rule].forEach((containerId) => {
                const container = document.getElementById(containerId);
                syncFanRowReadings(container, norm);
                syncFanInputAriaLabels(container);
            });
        });
        document.querySelectorAll(".fan-search-input").forEach((input) => {
            if (input.value.trim()) filterFanTable(input.dataset.searchTarget, input.value);
        });
        const nextHelperEnabled = useHelper();
        if (fanExampleHands.size > 0 && nextHelperEnabled !== lastHelperEnabled) {
            fanExampleHands.forEach((hand, cardContainer) => {
                renderHandTiles(cardContainer, hand);
            });
            lastHelperEnabled = nextHelperEnabled;
        }
    }

    function getInitialRuleMode() {
        const raw = new URLSearchParams(window.location.search).get("rule")?.trim().toLowerCase();
        return RULE_MODES.includes(raw) ? raw : "gb";
    }

    function switchRuleTab(rule, updateUrl = true) {
        const idx = RULE_MODES.indexOf(rule);
        if (idx === -1) return;
        activeRuleMode = rule;
        switchTab("rule", idx, RULE_MODES.map((m) => `panel-${m}`));
        document.querySelectorAll("#rule-mode-tabs .tab[data-rule]").forEach((tab) => {
            tab.setAttribute("aria-selected", tab.dataset.rule === rule ? "true" : "false");
        });
        ensureFanTableRendered(rule);
        if (updateUrl) updateAppUrlParams({ rule });
    }

    function applyLanguage(rawLang, updateUrl = true) {
        applyAppLanguage(rawLang, {
            updateUrl,
            onApplied: syncRuleLocaleUi
        });
    }

    function initRulePage() {
        tileObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                const row = entry.target;
                tileObserver.unobserve(row);
                const cardContainer = row.querySelector(".card-container");
                if (!fanExampleHands.has(cardContainer)) refreshExampleContainer(cardContainer);
            });
        }, { rootMargin: "300px 0px" });
        initThemeSwitcher();
        initCustomSelects();
        updateCardSkin(localStorage.getItem("cardskin") || "jp");
        renderJPComparisonTable();
        applyLanguage(getInitialAppLang(), false);
        RULE_MODES.forEach(syncRuleSettingsDOM);
        switchRuleTab(getInitialRuleMode(), false);
        bindLangButtons(applyLanguage);
        document.querySelectorAll("#rule-mode-tabs .tab[data-rule]").forEach((tab) => {
            tab.addEventListener("click", () => {
                switchRuleTab(tab.dataset.rule, true);
            });
        });
        document.getElementById("rule-scope-select").addEventListener("change", (e) => {
            currentScope = e.detail.value;
        });
        document.getElementById("btn-rule-save").addEventListener("click", handleRuleSave);
        document.getElementById("btn-rule-export").addEventListener("click", handleRuleExport);
        const importInput = document.getElementById("rule-import-file");
        document.getElementById("btn-rule-import").addEventListener("click", () => importInput.click());
        importInput.addEventListener("change", () => {
            const file = importInput.files[0];
            if (file) handleRuleImportFile(file);
            importInput.value = "";
        });
        document.getElementById("btn-rule-reset").addEventListener("click", handleRuleReset);
        const mainBox = document.getElementById("rule-main-box");
        const clickRoutes = [
            ["[data-preset-mode]", (b) => applyQuickStartPreset(b.dataset.presetMode, Number(b.dataset.presetId))],
            [".fan-refresh-btn", (b) => refreshExampleContainer(b.closest(".fan-row").querySelector(".card-container"))],
            [".fan-calc-btn", (b) => openExampleInCalculator(b.closest(".fan-row"))],
            [".fan-row-tiles", (el) => {
                if (!fanExampleHands.get(el)?.fixed) refreshExampleContainer(el);
            }],
            [".rule-slot-load", (b) => handleSlotLoad(b.dataset.slotMode, b.dataset.slotName)],
            [".rule-slot-del", (b) => handleSlotDelete(b.dataset.slotMode, b.dataset.slotName)],
            ["button[data-unset-dismiss]", (b) => clearUnsetWarnings(b.dataset.unsetDismiss)]
        ];
        mainBox.addEventListener("click", (e) => {
            for (const [sel, fn] of clickRoutes) {
                const hit = e.target.closest(sel);
                if (hit) return fn(hit);
            }
        });
        mainBox.addEventListener("input", (e) => {
            if (e.target.matches('.fan-score-field input[type="number"]')) {
                updateFanScoreFromInput(e.target, false);
            } else if (e.target.matches(".fan-search-input")) {
                filterFanTable(e.target.dataset.searchTarget, e.target.value);
            }
        });
        mainBox.addEventListener("change", (e) => {
            const target = e.target;
            if (target.matches('.fan-score-field input[type="number"]')) {
                updateFanScoreFromInput(target, true);
                return;
            }
            if (target.matches(SETTING_INPUT_SELECTOR)) {
                syncRuleSettingsFromDOM(target.closest(".tab-panel").id.slice(6), target);
            }
        });
        window.addEventListener("storage", (e) => {
            if (e.key === null) {
                RULE_MODES.forEach(reloadRuleMode);
            } else if (e.key.startsWith(RULE_STORAGE_PREFIX)) {
                const mode = e.key.slice(RULE_STORAGE_PREFIX.length);
                if (RULE_MODES.includes(mode)) reloadRuleMode(mode);
            } else if (e.key.startsWith(RULE_CUSTOM_PREFIX)) {
                const mode = e.key.slice(RULE_CUSTOM_PREFIX.length);
                if (RULE_MODES.includes(mode)) renderCustomSlots(mode);
            }
        });
        window.addEventListener("pageshow", (e) => {
            if (e.persisted) RULE_MODES.forEach(reloadRuleMode);
        });
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initRulePage);
    } else {
        initRulePage();
    }
})();
