(function () {
    "use strict";

    const RULE_MODES = ["gb", "jp", "sc", "tw"];
    const LOCALE_TAB_ORDERS = {
        cn: ["gb", "jp", "sc", "tw"],
        en: ["gb", "jp", "sc", "tw"],
        tw: ["tw", "jp", "gb", "sc"],
        hk: ["jp", "gb", "sc", "tw"],
        ja: ["jp", "gb", "sc", "tw"]
    };

    function getLocaleTabOrder(lang) {
        return LOCALE_TAB_ORDERS[lang] || RULE_MODES;
    }
    const RULE_TABLES = {
        gb: ["fan-table-gb"],
        jp: ["fan-table-jp", "fan-table-jp-fu"],
        sc: ["fan-table-sc", "fan-table-sc-combo"],
        tw: ["fan-table-tw"]
    };
    const SETTING_INPUT_SELECTOR = 'input[name^="score-"], input[id^="score-"]';
    const GB_HIDDEN_SETTINGS = [
        [71, "gb-wallet-pairs"],
        [72, "gb-wallet-flush"],
        [73, "gb-purple-flush"],
        [74, "gb-purple-pairs"]
    ];
    const JP_CAP_TIER_KEYS = ["mangan", "haneman", "baiman", "sanbaiman", "counted_yakuman", "yakuman"];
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
        [23, "rule_name_jp_101"],
        [8, "rule_name_jp_ema"],
        [33, "rule_name_jp_mil_cn"],
        [20, "rule_name_jp_wrc"],
        [26, "rule_name_jp_hkma"],
        [9, "rule_name_jp_mjsoul"],
        [11, "rule_name_jp_tenhou"],
        [16, "rule_name_jp_ff14"],
        [27, "rule_name_jp_mahjongo"]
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
        sc: loadActiveRule("sc"),
        tw: loadActiveRule("tw")
    };
    const FAN_STORE = {
        gb: { mode: "gb", get: (id) => activeRules.gb.fans[id], set: (id, v) => (activeRules.gb.fans[id] = v) },
        jp: { mode: "jp", get: (id, variant) => activeRules.jp[variant === "open" ? "fan1" : "fan0"][id], set: (id, v, variant) => (activeRules.jp[variant === "open" ? "fan1" : "fan0"][id] = variant === "open" && JP_CONCEALED_ONLY_SET.has(id) ? 0 : v) },
        "jp-fu": { mode: "jp", get: (id) => activeRules.jp.fus[id], set: (id, v) => (activeRules.jp.fus[id] = v) },
        sc: { mode: "sc", get: (id) => activeRules.sc.fans[id], set: (id, v) => (activeRules.sc.fans[id] = v) },
        tw: { mode: "tw", get: (id) => activeRules.tw.fans[id], set: (id, v) => (activeRules.tw.fans[id] = v) }
    };
    const unsetTracker = { gb: new Set(), jp: new Set(), sc: new Set(), tw: new Set() };
    const fanExampleHands = new Map();
    const renderedFanTables = new Set();
    const tabHelperState = new Map();
    let activeRuleMode = "gb";
    let currentScope = "single";
    let lastStatus = null;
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
        "sc-combo": { step: 4, score: 3 },
        tw: { step: 3, score: 4 }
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
        row.querySelector(".fan-calc-btn").hidden = !hasRuleCalcExample(row.dataset.fanRule, Number(row.dataset.fanId));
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
        window.location.href = getCalcPageUrl(lang, handStr);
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

    function syncFieldReadoutCount(input) {
        const readout = input.closest(".fan-score-field")?.querySelector(".fan-score-readout[data-i18n]");
        if (!readout) return;
        readout.setAttribute("data-i18n-count", input.value);
        translateNode(readout);
    }

    function createScoreFieldHtml({ rule, index, nameKey, variant, labelKey, value, min, unitKey, readonly, disabled }) {
        const labelHtml = labelKey ? `<span data-i18n="${labelKey}"></span>` : "";
        const readoutHtml = unitKey ? `<span class="fan-score-readout" data-i18n="${unitKey}" data-i18n-count="${value}"></span>` : "";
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
        },
        72: {
            sig: (s) => `${Number(Boolean(s[60]))}${Number(Boolean(s[61]))}${Number(Boolean(s[62]))}${Number(Boolean(s[63]))}${Number(Boolean(s[64]))}`,
            descKey: (s) => (!s[60] && !s[61] && !s[62] ? "JP_YAKUDESC_72_NONE" : "JP_YAKUDESC_72"),
            defHtml: (s) => {
                const suits = [[60, "suit_m"], [61, "suit_p"], [62, "suit_s"]].filter(([idx]) => s[idx]).map(([, k]) => `<span data-i18n="${k}"></span>`);
                if (suits.length === 0 || (suits.length === 1 && s[60] && s[64])) return undefined;
                const fmt = (k) => resolveI18nText(k).replace("%1", suits[0]).replace("%2", suits[1] || "");
                if (!s[63] && !s[64]) return fmt(`JP_YAKUDESC_72_ANY_${suits.length}`);
                const mode = s[64] ? "PURE" : "HALF";
                const pred = suits.length === 3 ? `JP_YAKUDESC_72_PRED_3_${mode}` : `JP_YAKUDESC_72_PRED_${suits.length}`;
                return `<span data-i18n="JP_YAKUDESC_72_SUBJ_${mode}"></span>${fmt(pred)}<span data-i18n="JP_YAKUDESC_72_TAIL_${mode}"></span>`;
            }
        }
    };

    function createFanRowElement({ rule, index, displayIndex = index, nameKey, sepKey, noteKey, descKey, defHtml, ruleSig, titleRef, titleKey, fields, scoreHtml }) {
        const row = document.createElement("div");
        row.className = "fan-row";
        row.dataset.fanRule = rule;
        row.dataset.fanId = String(index);
        if (ruleSig !== undefined) row.dataset.ruleSig = ruleSig;

        const fieldsHtml = scoreHtml !== undefined
            ? scoreHtml
            : fields.map((f) => createScoreFieldHtml({ ...f, rule, index, nameKey })).join("");
        const titleRefAttr = (titleRef ? ` data-title-ref="${titleRef}"` : "") + (titleKey ? ` data-i18n-title="${titleKey}"` : "");
        const defTextHtml = defHtml !== undefined
            ? `<div class="fan-row-def-text"${titleRefAttr}>${defHtml}</div>`
            : noteKey
                ? `<div class="fan-row-def-text"${titleRefAttr}><span data-i18n="${descKey}"></span>${createDefNoteHtml(noteKey)}</div>`
                : `<div class="fan-row-def-text" data-i18n="${descKey}"${titleRefAttr}></div>`;
        const calcHidden = hasRuleCalcExample(rule, index) ? "" : " hidden";

        row.innerHTML =
            `<div class="fan-row-left">` +
                `<div class="fan-row-title"><small class="fan-row-index">#${displayIndex}</small><span class="fan-row-name-wrap"><span class="fan-row-name">${createTitleHtml(nameKey, sepKey)}</span><span class="fan-row-reading" hidden></span></span></div>` +
                `<div class="output-option-group fan-score-group">${fieldsHtml}</div>` +
            `</div>` +
            `<div class="fan-row-right">` +
                `${defTextHtml}` +
                `<div class="card-container fan-row-tiles"></div>` +
            `</div>` +
            `<div class="output-option-group fan-row-actions">` +
                `<button type="button" class="toggle-button toggle-button--icon fan-expand-btn" aria-expanded="false" data-no-ref data-i18n-title="toggle_expand" data-i18n-aria-label="toggle_expand"></button>` +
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
        syncScoreFilterOptions(containerId);
        filterFanTable(containerId);
    }

    function renderSingleFieldTable(containerId, { rule, unitKey, readonly = false, items }) {
        renderFanTable(containerId, items.map(({ index, displayIndex, nameKey, noteKey, ruleSig, descKey, defHtml, titleKey, value, readonly: itemReadonly }) => ({
            rule,
            index,
            ...(displayIndex !== undefined ? { displayIndex } : {}),
            nameKey,
            ...(noteKey ? { noteKey } : {}),
            ...(ruleSig !== undefined ? { ruleSig } : {}),
            ...(titleKey ? { titleKey } : {}),
            ...(defHtml !== undefined ? { defHtml } : { descKey }),
            fields: [{ value, min: 0, unitKey, readonly: itemReadonly ?? readonly }]
        })), { single: true });
    }

    function renderGBFanTable() {
        const setting = activeRules.gb.setting;
        const order = [...ArraySeq(1, 83), 86, 87, 88, 89, 84, 93, 85, 99, 90, 91, 92, 94, 95, 96, 97, 98, ...ArraySeq(100, 107)];
        const items = order.map((i, idx) => {
            const jpRef = GB_JP_REF_MAP[i];
            const jpFuRef = GB_JP_FU_REF_MAP[i];
            const spec = GB_DYNAMIC_ROW_SPECS[i];
            return {
                index: i,
                displayIndex: idx + 1,
                nameKey: GB_FAN_NAME_KEYS[i] || ("GB_FANNAME_" + i),
                ...(spec?.noteKey ? { noteKey: spec.noteKey(setting) } : {}),
                ...(spec ? { ruleSig: spec.sig(setting) } : {}),
                descKey: jpRef !== undefined ? ("JP_YAKUDESC_" + jpRef) : jpFuRef !== undefined ? ("JP_FUDESC_" + jpFuRef) : ("GB_FANDESC_" + i),
                value: i === 81 ? 1 : activeRules.gb.fans[i],
                readonly: i === 81
            };
        });
        renderSingleFieldTable("fan-table-gb", { rule: "gb", unitKey: "GB_FAN_unit", items });
    }

    function renderJPFanTable() {
        const setting = activeRules.jp.setting;
        // 依 mahjong-score.js JPPrintSeq 語音／輸出順序排列（#0 流局滿貫置於最前），並將不常用地方役移至表尾
        const order = [0, 1, 16, 3, 15, 12, 13, 14, 2, 10, 11, 29, 17, 7, 8, 9, 6, 5, 69, 4, 24, 52, 21, 48, 19, 20, 50, 23, 18, 22, 26, 25, 27, 28, 31, 32, 33, 30, 53, 38, 51, 34, 39, 44, 45, 36, 42, 43, 46, 35, 40, 37, 41, 47, 71, 60, 61, 68, 65, 64, 62, 63, 73, 70, 67, 66, 54, 55, 56, 57, 58, 59, 72, 49];
        const items = order.map((i, displayIndex) => {
            const spec = JP_DYNAMIC_ROW_SPECS[i];
            const defHtml = spec?.defHtml?.(setting);
            return {
                rule: "jp",
                index: i,
                displayIndex,
                nameKey: spec?.nameKey ? spec.nameKey(setting) : "JP_YAKUNAME_" + i,
                ...(defHtml !== undefined ? { defHtml } : { descKey: spec?.descKey ? spec.descKey(setting) : "JP_YAKUDESC_" + i }),
                ...(i === 30 ? { titleRef: "rule-jp-renhou-note" } : {}),
                ...(spec ? { ruleSig: spec.sig(setting) } : {}),
                fields: [
                    { variant: "closed", labelKey: "rule_fan_menzen", value: activeRules.jp.fan0[i] },
                    { variant: "open", labelKey: "rule_fan_furo", value: JP_CONCEALED_ONLY_SET.has(i) ? 0 : activeRules.jp.fan1[i], disabled: JP_CONCEALED_ONLY_SET.has(i) }
                ]
            };
        });
        renderFanTable("fan-table-jp", items);
    }

    function renderJPFuTable() {
        const order = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 21, 11, 12, 13, 14, 15, 16, 17, 18, 19, 22];
        const items = order.map((i, displayIndex) => ({
            index: i,
            displayIndex,
            nameKey: i === 21 ? "JP_YAKUNAME_36" : i === 22 ? "JP_YAKUNAME_31" : i < 8
                ? [
                    i & 1 ? "JP_FUNAME_0_1" : "JP_FUNAME_0_0",
                    i & 2 ? "JP_FUNAME_1_1" : "JP_FUNAME_1_0",
                    i & 4 ? "JP_FUNAME_2_1" : "JP_FUNAME_2_0"
                ]
                : "JP_FUNAME_" + i,
            descKey: i === 21 ? "JP_YAKUDESC_36" : i === 22 ? "JP_YAKUDESC_31" : "JP_FUDESC_" + i,
            value: activeRules.jp.fus[i],
            readonly: i !== 8 && i !== 9 && i !== 10 && i !== 21 && i !== 22
        }));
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
        12: "JP_YAKUDESC_32",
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
                ...(i === 12 || i === 13 ? { titleKey: "sc_first_turn_note" } : {}),
                ...(descKey === "" ? { defHtml: "" } : { descKey }),
                value: activeRules.sc.fans[i]
            });
        }
        renderSingleFieldTable("fan-table-sc", { rule: "sc", unitKey: "SC_FAN_unit", items });
    }

    const TW_REF_DESC_KEYS = {
        4: "GB_FANDESC_62",
        5: "JP_YAKUDESC_2",
        6: "GB_FANDESC_80",
        7: "GB_FANDESC_61",
        8: "GB_FANDESC_60",
        10: "GB_FANDESC_47",
        11: "GB_FANDESC_59",
        14: "JP_YAKUDESC_12",
        15: "GB_FANDESC_45",
        16: "JP_YAKUDESC_13",
        18: "GB_FANDESC_52",
        20: "JP_YAKUDESC_22",
        22: "JP_YAKUDESC_18",
        23: "JP_YAKUDESC_26",
        24: "JP_YAKUDESC_28",
        25: "JP_YAKUDESC_34",
        26: "GB_FANDESC_93",
        28: "JP_YAKUDESC_38",
        29: "JP_YAKUDESC_42",
        30: "JP_YAKUDESC_31",
        31: "JP_YAKUDESC_39",
        33: "JP_YAKUDESC_32",
        35: "JP_YAKUDESC_33",
        36: "JP_YAKUDESC_41",
        39: "GB_FANDESC_101",
        40: "GB_FANDESC_84",
        41: "GB_FANDESC_5",
        43: "GB_FANDESC_74",
        44: "GB_FANDESC_67"
    };

    const TW_DYNAMIC_ROW_SPECS = {
        7: { sig: (s) => String(s[35] ? 1 : 0), descKey: (s) => (s[35] ? "TW_FANDESC_7_ANY" : "GB_FANDESC_61") },
        9: { sig: (s) => String(s[34] ? 1 : 0), descKey: (s) => (s[34] ? "TW_FANDESC_9_ANY" : "TW_FANDESC_9") },
        17: { sig: (s) => String(s[7] ? 1 : 0), refreshExample: true },
        32: {
            sig: (s) => `${s[36] ? 1 : 0}${s[37] ? 1 : 0}`,
            descKey: (s) => (s[36] && s[37] ? "TW_FANDESC_32" : s[36] ? "TW_FANDESC_32_PURE" : s[37] ? "GB_FANDESC_100" : "TW_FANDESC_32_NONE")
        }
    };

    function renderTWFanTable() {
        const setting = activeRules.tw.setting;
        const order = [1, 2, 3, 6, 4, 5, 13, 18, 12, 9, 7, 8, 11, 10, 14, 16, 15, 43, 44, 41, 42, 17, 22, 20, 25, 27, 24, 30, 31, 23, 28, 29, 36, 19, 32, 39, 45, 40, 26, 21, 33, 35, 34, 38, 37];
        const items = order.map((i, idx) => {
            const spec = TW_DYNAMIC_ROW_SPECS[i];
            return {
                index: i,
                displayIndex: idx + 1,
                nameKey: "TW_FAN_NAME_" + i,
                descKey: (spec?.descKey ? spec.descKey(setting) : null) ?? TW_REF_DESC_KEYS[i] ?? ("TW_FANDESC_" + i),
                ...(spec ? { ruleSig: spec.sig(setting) } : {}),
                value: activeRules.tw.fans[i]
            };
        });
        renderSingleFieldTable("fan-table-tw", { rule: "tw", unitKey: "TW_FAN_unit", items });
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
        return `<span class="fan-score-field"><span class="fan-score-value">${res.sum}</span> <span class="fan-score-readout" data-i18n="SC_FAN_unit" data-i18n-count="${res.sum}"></span></span>`;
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
            const isJp = row.dataset.fanRule === "jp";
            if (isJp && targetLang === "ja") {
                nameSpan.innerHTML = buildRubyHtml(RULE_READING_DATA.jp[key].ruby);
            }
            if (targetLang === "en") {
                const reading = isJp ? RULE_READING_DATA.jp[key].romaji : RULE_READING_DATA.gb[key];
                subEl.innerHTML = `<span class="fan">${reading}</span>`;
                subEl.hidden = false;
            } else {
                subEl.textContent = "";
                subEl.hidden = true;
            }
        });
    }

    const SCORE_FILTER_UNIT_KEYS = {
        "fan-table-gb": "GB_FAN_unit",
        "fan-table-tw": "TW_FAN_unit"
    };

    function formatScoreFilterLabel(containerId, val) {
        if (val < 0) {
            const mult = -val;
            if (mult === 1) return loc.yakuman;
            if (mult <= 12 && loc[`times_${mult}`]) return `${loc[`times_${mult}`]}${loc.yakuman}`;
            return `${mult} ${loc.times_n}${loc.yakuman}`;
        }
        const unit = formatUnit(SCORE_FILTER_UNIT_KEYS[containerId] || "JP_FAN_unit", val);
        if (val === 0) return `0 ${unit}${loc.brace_left}${loc.rule_opt_off}${loc.brace_right}`;
        return `${val} ${unit}`;
    }

    function syncScoreFilterTrigger(filterEl) {
        const trigger = filterEl.querySelector(".select-trigger");
        const all = Array.from(filterEl.querySelectorAll('input[type="checkbox"]'));
        const checked = all.filter((cb) => cb.checked);
        if (checked.length === 0 || checked.length === all.length) {
            trigger.textContent = loc.rule_filter_all;
            return;
        }
        const checkedVals = new Set(checked.map((cb) => Number(cb.value)));
        const allVals = all.map((cb) => Number(cb.value));
        const isPreset = (pred) => {
            const target = allVals.filter(pred);
            return target.length > 0 && target.length === checkedVals.size && target.every((v) => checkedVals.has(v));
        };
        if (isPreset((v) => v !== 0)) {
            trigger.textContent = loc.rule_filter_nonzero;
        } else if (filterEl.dataset.filterTarget === "fan-table-jp" && isPreset((v) => v > 0)) {
            trigger.textContent = loc.rule_filter_normal_yaku;
        } else {
            trigger.textContent = checked.map((cb) => cb.nextElementSibling.textContent).join(", ");
        }
    }

    function syncScoreFilterOptions(containerId) {
        const filterEl = document.querySelector(`.fan-score-filter[data-filter-target="${containerId}"]`);
        if (!filterEl) return;
        const unitLabel = loc[SCORE_FILTER_UNIT_KEYS[containerId] || "JP_FAN_unit"];
        filterEl.querySelector(".select-trigger").setAttribute("aria-label", loc.rule_filter_by_score.replace("%s", unitLabel));
        const prevSelected = new Set(Array.from(filterEl.querySelectorAll('input[type="checkbox"]:checked'), (cb) => cb.value));
        const vals = new Set();
        document.querySelectorAll(`#${containerId} .fan-row .fan-score-field input[type="number"]`).forEach((input) => {
            vals.add(input.disabled ? 0 : Number(input.value));
        });
        const sorted = Array.from(vals).sort((a, b) => {
            if (a === 0 || b === 0) return a === 0 ? 1 : -1;
            if (a < 0 && b < 0) return b - a; // -1, -2, ...
            if (a < 0 || b < 0) return a < 0 ? -1 : 1;
            return b - a;
        });
        const optionsBox = filterEl.querySelector(".select-options");
        const quickBtns = [
            `<button type="button" data-filter-preset="nonzero">${loc.rule_filter_nonzero}</button>`,
            ...(containerId === "fan-table-jp" ? [`<button type="button" data-filter-preset="normal">${loc.rule_filter_normal_yaku}</button>`] : []),
            `<button type="button" data-filter-preset="all">${loc.rule_filter_all}</button>`
        ].join("");
        optionsBox.innerHTML = `<div class="fan-filter-actions">${quickBtns}</div>` + sorted
            .map((v) => {
                const checked = prevSelected.has(String(v)) ? " checked" : "";
                return `<label class="select-option"><input type="checkbox" value="${v}"${checked} /><span>${formatScoreFilterLabel(containerId, v)}</span></label>`;
            })
            .join("");
        syncScoreFilterTrigger(filterEl);
    }

    function filterFanTable(containerId) {
        const searchInput = document.querySelector(`.fan-search-input[data-search-target="${containerId}"]`);
        const scoreFilter = document.querySelector(`.fan-score-filter[data-filter-target="${containerId}"]`);
        const q = searchInput ? normalizeSearchText(searchInput.value.trim()) : "";
        const selectedScores = scoreFilter
            ? Array.from(scoreFilter.querySelectorAll('input[type="checkbox"]:checked'), (cb) => Number(cb.value))
            : [];
        document.querySelectorAll(`#${containerId} .fan-row`).forEach((row) => {
            let textMatch = true;
            if (q) {
                const nameSpan = row.querySelector(".fan-row-name [data-i18n]");
                const baseName = nameSpan ? resolveI18nText(nameSpan.dataset.i18n) : "";
                const rtText = Array.from(row.querySelectorAll(".fan-row-name rt"), (rt) => rt.textContent).join("");
                const readingText = row.querySelector(".fan-row-reading").textContent;
                const titleText = row.querySelector(".fan-row-title").textContent;
                const defText = row.querySelector(".fan-row-def-text").textContent;
                textMatch = normalizeSearchText(`#${row.dataset.fanId} ${baseName} ${rtText} ${readingText} ${titleText} ${defText}`).includes(q);
            }
            let scoreMatch = true;
            if (selectedScores.length > 0) {
                const inputs = Array.from(row.querySelectorAll('.fan-score-field input[type="number"]'));
                const effScore = (inp) => (inp.disabled ? 0 : Number(inp.value));
                scoreMatch = selectedScores.some((targetScore) =>
                    targetScore === 0
                        ? inputs.length > 0 && inputs.every((inp) => effScore(inp) === 0)
                        : inputs.some((inp) => effScore(inp) === targetScore)
                );
            }
            row.hidden = !textMatch || !scoreMatch;
        });
    }

    function syncDynamicFanRows(mode, specs, tableId, forceLocaleOnly = false) {
        const setting = activeRules[mode].setting;
        let changed = false;
        for (const [idStr, spec] of Object.entries(specs)) {
            const id = Number(idStr);
            const row = document.querySelector(`.fan-row[data-fan-rule="${mode}"][data-fan-id="${id}"]`);
            if (!row) continue;
            const sig = spec.sig(setting);
            const sigChanged = row.dataset.ruleSig !== sig;
            if (!sigChanged && !(forceLocaleOnly && spec.defHtml)) continue;
            if (sigChanged) {
                changed = true;
                row.dataset.ruleSig = sig;
            }
            if (sigChanged && spec.nameKey) {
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
            } else if (spec.defHtml || spec.descKey) {
                const defHtml = spec.defHtml?.(setting);
                if (defHtml !== undefined) {
                    delete defEl.dataset.i18n;
                    defEl.innerHTML = defHtml;
                } else {
                    defEl.dataset.i18n = spec.descKey(setting);
                }
                replacei18n(defEl);
            }
            if (sigChanged && (spec.refreshExample || (!spec.noteKey && (spec.defHtml || spec.descKey)))) {
                const cardContainer = row.querySelector(".card-container");
                if (fanExampleHands.has(cardContainer)) refreshExampleContainer(cardContainer);
            }
        }
        if (changed) {
            syncScoreFilterOptions(tableId);
            filterFanTable(tableId);
        }
    }

    function syncFanTableInputs(mode) {
        if (!renderedFanTables.has(mode)) return;
        if (mode === "gb") syncDynamicFanRows("gb", GB_DYNAMIC_ROW_SPECS, "fan-table-gb");
        if (mode === "jp") syncDynamicFanRows("jp", JP_DYNAMIC_ROW_SPECS, "fan-table-jp");
        if (mode === "tw") syncDynamicFanRows("tw", TW_DYNAMIC_ROW_SPECS, "fan-table-tw");
        const lockedFans = getInactiveRuleSlots(mode, activeRules[mode]).fans;
        RULE_TABLES[mode].forEach((containerId) => {
            if (containerId === "fan-table-sc-combo") return;
            const rowLocks = containerId === "fan-table-jp-fu" ? null : lockedFans;
            document.querySelectorAll(`#${containerId} .fan-row`).forEach((row) => {
                row.querySelectorAll('.fan-score-field input[type="number"]').forEach((input) => {
                    const ruleKey = input.dataset.fanRule;
                    input.value = FAN_STORE[ruleKey].get(Number(input.dataset.fanId), input.dataset.fanVariant);
                    syncFieldReadoutCount(input);
                });
                syncRowOff(row, rowLocks);
            });
            syncScoreFilterOptions(containerId);
            filterFanTable(containerId);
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

    function renderJPCapEditor() {
        const container = document.getElementById("jp-cap-editor");
        const rowsHtml = JP_CAP_TIER_KEYS.map((key, i) => {
            const isYm = i === 5;
            const condCols = isYm
                ? `<td colspan="3"></td>`
                : `<td><span class="jp-cap-cell"><input type="number" min="0" step="1" data-cap-r="${i}" data-cap-c="0" /><span class="jp-cap-unit" data-i18n="JP_FAN_unit"></span></span></td>` +
                  `<td class="jp-cap-or" data-i18n="rule_jp_cap_or"></td>` +
                  `<td><span class="jp-cap-cell"><input type="number" min="0" step="10" data-cap-r="${i}" data-cap-c="1" /><span class="jp-cap-unit" data-i18n="rule_jp_cap_pt_unit"></span></span></td>`;
            const outInput = isYm
                ? `<input type="number" min="0" step="100" id="jp-cap-yakuman-base" />`
                : `<input type="number" min="0" step="100" data-cap-r="${i}" data-cap-c="2" />`;
            const tierLabel = i === 0
                ? `<td><span data-i18n="${key}"></span><a href="#rule-comparison-title" data-no-ref data-i18n-title="rule_comparison_link_title" onclick="openRuleComparison()"><sup class="reference-sup" data-static-ref="1">[↓]</sup></a></td>`
                : `<td data-i18n="${key}"></td>`;
            return `<tr data-cap-row="${i}">` +
                `${tierLabel}${condCols}` +
                `<td><span class="jp-cap-cell">${outInput}<span class="jp-cap-unit" data-i18n="rule_jp_cap_pt_unit"></span></span></td>` +
                `<td class="jp-cap-mono" data-cap-ko="${i}"></td>` +
                `<td class="jp-cap-mono" data-cap-oya="${i}"></td>` +
            `</tr>`;
        }).join("");
        container.innerHTML =
            `<div class="jp-cap-params">` +
                `<div class="jp-cap-param-row"><span data-i18n="rule_jp_cap_base_han"></span><span class="jp-cap-cell"><input type="number" min="0" step="1" id="jp-cap-base-han" /><span class="jp-cap-unit" data-i18n="JP_FAN_unit"></span></span></div>` +
                `<div class="jp-cap-param-row"><span data-i18n="rule_jp_cap_yakuman_han"></span><span class="jp-cap-cell"><input type="number" min="0" step="1" id="jp-cap-yakuman-han" /><span class="jp-cap-unit" data-i18n="JP_FAN_unit"></span></span></div>` +
            `</div>` +
            `<div class="jp-cap-table-wrap"><table class="jp-cap-table">` +
                `<thead><tr>` +
                    `<th data-i18n="rule_jp_cap_col_tier"></th>` +
                    `<th data-i18n="rule_jp_cap_col_han"></th>` +
                    `<th></th>` +
                    `<th data-i18n="base_value"></th>` +
                    `<th data-i18n="rule_jp_cap_col_out"></th>` +
                    `<th data-i18n="rule_jp_cap_col_ko"></th>` +
                    `<th data-i18n="rule_jp_cap_col_oya"></th>` +
                `</tr></thead>` +
                `<tbody>${rowsHtml}</tbody>` +
            `</table></div>`;
    }

    function syncJPCapDOM(skipTarget = null) {
        const container = document.getElementById("jp-cap-editor");
        const cap = activeRules.jp.cap;
        const setVal = (el, v) => { if (el !== skipTarget) el.value = v; };
        setVal(document.getElementById("jp-cap-base-han"), cap.baseHan);
        setVal(document.getElementById("jp-cap-yakuman-han"), cap.yakumanHan > 0 ? cap.yakumanHan : "");
        setVal(document.getElementById("jp-cap-yakuman-base"), cap.yakumanBase);
        for (let i = 0; i < 5; ++i) {
            const [han, ptCond, outBase] = cap.tiers[i];
            const row = container.querySelector(`tr[data-cap-row="${i}"]`);
            setVal(row.querySelector('[data-cap-c="0"]'), han);
            setVal(row.querySelector('[data-cap-c="1"]'), ptCond);
            setVal(row.querySelector('[data-cap-c="2"]'), outBase);
            const off = (han === 0 && ptCond === 0) || outBase === 0;
            row.classList.toggle("is-off", off);
            row.querySelector(`[data-cap-ko="${i}"]`).textContent = off ? "0" : String(outBase * 4);
            row.querySelector(`[data-cap-oya="${i}"]`).textContent = off ? "0" : String(outBase * 6);
        }
        const ymRow = container.querySelector('tr[data-cap-row="5"]');
        const ymOff = cap.yakumanBase === 0;
        ymRow.classList.toggle("is-off", ymOff);
        ymRow.querySelector('[data-cap-ko="5"]').textContent = String(cap.yakumanBase * 4);
        ymRow.querySelector('[data-cap-oya="5"]').textContent = String(cap.yakumanBase * 6);
    }

    function updateJPCapFromInput(target, normalize) {
        const raw = target.value.trim();
        const isYmHan = target.id === "jp-cap-yakuman-han";
        if (!normalize && raw === "" && !isYmHan) return;
        const val = Math.max(0, Math.trunc(Number(raw) || 0));
        if (normalize) target.value = isYmHan && val === 0 ? "" : val;
        const rule = activeRules.jp;
        const cap = rule.cap;
        if (target.id === "jp-cap-base-han") cap.baseHan = val;
        else if (isYmHan) cap.yakumanHan = val;
        else if (target.id === "jp-cap-yakuman-base") cap.yakumanBase = val;
        else {
            const r = Number(target.dataset.capR), c = Number(target.dataset.capC);
            cap.tiers[r][c] = val;
            if (r === 4) {
                rule.setting[3] = (cap.tiers[4][0] > 0 || cap.tiers[4][1] > 0) && cap.tiers[4][2] > 0 ? 1 : 0;
            } else if (r === 0) {
                rule.setting[7] = cap.tiers[0][1] > 0 && cap.tiers[0][2] > 0 && cap.tiers[0][1] < cap.tiers[0][2] ? 1 : 0;
            }
        }
        rule.id = "custom";
        saveActiveRule("jp", rule);
        renderCustomSlots("jp");
        syncJPCapDOM(normalize ? null : target);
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
            cb.checked = mode === "gb" && a === 38 ? setting[38] >= 0 : setting[a] === (b || 1);
        });
        RULE_RADIO_MAP[mode].forEach(([rIdx, slot]) => {
            panel.querySelectorAll(`input[name="score-${mode}-setting-${rIdx}"]`).forEach((r) => {
                r.checked = parseRuleRadioVal(r.value, slot) === setting[slot];
            });
        });
        syncRulePanelVisibility(mode);
        panel.querySelectorAll("[data-i18n-count-for]").forEach(translateNode);
        if (mode === "jp") syncJPCapDOM();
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
                resolveI18nText("rule_unset_banner_msg", count).replace("%d", String(count));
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
        const loaded = migrateRuleData(mode, { ...entry.rule, id: `custom:${name}` });
        activeRules[mode] = saveActiveRule(mode, loaded);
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
            if (el.type === "checkbox" || a) setting[a] = b || 1;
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
        const slot = target && getSettingSlotFromTarget(mode, target);
        ruleData.id = "custom";
        saveActiveRule(mode, ruleData);
        renderCustomSlots(mode);
        if (slot !== undefined) clearUnsetKey(mode, `s:${slot}`);
        pruneInactiveUnsetWarnings(mode);
        syncFanTableInputs(mode);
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
        syncRowOff(target.closest(".fan-row"), ruleKey === "jp-fu" ? null : getInactiveRuleSlots(store.mode, activeRules[store.mode]).fans);
        activeRules[store.mode].id = "custom";
        saveActiveRule(store.mode, activeRules[store.mode]);
        syncFieldReadoutCount(target);
        renderCustomSlots(store.mode);
        clearUnsetKey(store.mode, `f:${ruleKey}:${id}`);
        if (store.mode === "gb") syncRulePanelVisibility("gb");
        pruneInactiveUnsetWarnings(store.mode);
        if (store.mode === "sc") syncSCComboTable();
        const tableId = target.closest(".fan-table").id;
        syncScoreFilterOptions(tableId);
        filterFanTable(tableId);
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
        } else if (rule === "tw") renderTWFanTable();
        else return;
        renderedFanTables.add(rule);
        tabHelperState.set(rule, useHelper());
        if (rule !== "sc") syncFanTableInputs(rule);
        if (rule === "jp" || rule === "sc") addReferenceMark();
    }

    function syncRuleLocaleUi(norm) {
        const tabList = document.getElementById("rule-mode-tabs");
        getLocaleTabOrder(norm).forEach((mode) => {
            tabList.appendChild(document.getElementById(`tab-rule-${mode}`));
        });
        document.getElementById("rule-comparison-table").classList.toggle("abbr-wrap", norm === "en");
        syncCustomSelect(document.getElementById("rule-scope-select"), currentScope);
        addReferenceMark();
        loadReferenceTable(norm);
        RULE_MODES.forEach((m) => {
            syncUnsetBanner(m);
            renderCustomSlots(m);
        });
        renderActionStatus();
        if (renderedFanTables.has("jp")) syncDynamicFanRows("jp", JP_DYNAMIC_ROW_SPECS, "fan-table-jp", true);
        renderedFanTables.forEach((rule) => {
            RULE_TABLES[rule].forEach((containerId) => {
                const container = document.getElementById(containerId);
                syncFanRowReadings(container, norm);
                syncFanInputAriaLabels(container);
            });
        });
        document.querySelectorAll(".fan-score-filter").forEach((select) => {
            syncScoreFilterOptions(select.dataset.filterTarget);
        });
        document.querySelectorAll(".fan-search-input").forEach((input) => {
            filterFanTable(input.dataset.searchTarget);
        });
        const nextHelperEnabled = useHelper();
        if (renderedFanTables.has(activeRuleMode) && tabHelperState.get(activeRuleMode) !== nextHelperEnabled) {
            syncCardHelpers(document.getElementById(`panel-${activeRuleMode}`));
            tabHelperState.set(activeRuleMode, nextHelperEnabled);
        }
    }

    function getInitialRuleMode() {
        const raw = new URLSearchParams(window.location.search).get("rule")?.trim().toLowerCase();
        return RULE_MODES.includes(raw) ? raw : getLocaleTabOrder(getInitialAppLang())[0];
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
        const curHelper = useHelper();
        if (tabHelperState.get(rule) !== curHelper) {
            syncCardHelpers(document.getElementById(`panel-${rule}`));
            tabHelperState.set(rule, curHelper);
        }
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
        updateCardSkin(getInitialCardSkin());
        loadAllQuickStarts();
        renderJPComparisonTable();
        renderJPCapEditor();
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
        const toggleFanRow = (row) => {
            if (!window.matchMedia("(width <= 768px)").matches) return;
            const expanded = row.classList.toggle("is-open");
            setFoldBtn(row.querySelector(".fan-expand-btn"), expanded);
            if (expanded) {
                const cardContainer = row.querySelector(".card-container");
                if (!fanExampleHands.has(cardContainer)) refreshExampleContainer(cardContainer);
            }
        };
        const clickRoutes = [
            ["[data-preset-mode]", (b) => applyQuickStartPreset(b.dataset.presetMode, Number(b.dataset.presetId))],
            [".fan-expand-btn", (b) => toggleFanRow(b.closest(".fan-row"))],
            [".fan-refresh-btn", (b) => refreshExampleContainer(b.closest(".fan-row").querySelector(".card-container"))],
            [".fan-calc-btn", (b) => openExampleInCalculator(b.closest(".fan-row"))],
            [".fan-row-tiles", (el) => {
                if (!fanExampleHands.get(el)?.fixed) refreshExampleContainer(el);
            }],
            [".rule-slot-load", (b) => handleSlotLoad(b.dataset.slotMode, b.dataset.slotName)],
            [".rule-slot-del", (b) => handleSlotDelete(b.dataset.slotMode, b.dataset.slotName)],
            ["button[data-unset-dismiss]", (b) => clearUnsetWarnings(b.dataset.unsetDismiss)],
            [".fan-row", (row, e) => {
                if (!e.target.closest("input, label, a, button, .fan-row-right")) toggleFanRow(row);
            }]
        ];
        mainBox.addEventListener("click", (e) => {
            for (const [sel, fn] of clickRoutes) {
                const hit = e.target.closest(sel);
                if (hit) {
                    trackMahjongEngage(`rule:${activeRuleMode}`);
                    return fn(hit, e);
                }
            }
        });
        mainBox.addEventListener("keydown", (e) => {
            if (e.key !== "Tab" || e.ctrlKey || e.altKey || e.metaKey) return;
            if (!e.target.matches('.fan-score-field input[type="number"]')) return;
            const table = e.target.closest(".fan-table");
            const inputs = Array.from(table.querySelectorAll('.fan-score-field input[type="number"]'))
                .filter((inp) => !inp.disabled && !inp.closest(".fan-row").hidden);
            const next = inputs[inputs.indexOf(e.target) + (e.shiftKey ? -1 : 1)];
            if (!next) return;
            e.preventDefault();
            next.focus();
            next.select();
        });
        mainBox.addEventListener("input", (e) => {
            if (e.target.matches('.fan-score-field input[type="number"]')) {
                updateFanScoreFromInput(e.target, false);
            } else if (e.target.matches('#jp-cap-editor input[type="number"]')) {
                updateJPCapFromInput(e.target, false);
            } else if (e.target.matches(".fan-search-input")) {
                filterFanTable(e.target.dataset.searchTarget);
            } else if (e.target.id && e.target.matches(SETTING_INPUT_SELECTOR)) {
                document.querySelectorAll(`[data-i18n-count-for="${e.target.id}"]`).forEach(translateNode);
            }
        });
        mainBox.addEventListener("click", (e) => {
            if (e.target.closest(".fan-score-filter .select-options")) e.stopPropagation();
            const presetBtn = e.target.closest(".fan-filter-actions button[data-filter-preset]");
            if (presetBtn) {
                const scoreFilter = presetBtn.closest(".fan-score-filter");
                const mode = presetBtn.dataset.filterPreset;
                scoreFilter.querySelectorAll('input[type="checkbox"]').forEach((cb) => {
                    const v = Number(cb.value);
                    cb.checked = mode === "nonzero" ? v !== 0 : mode === "normal" ? v > 0 : false;
                });
                syncScoreFilterTrigger(scoreFilter);
                filterFanTable(scoreFilter.dataset.filterTarget);
            }
        });
        mainBox.addEventListener("change", (e) => {
            trackMahjongEngage(`rule:${activeRuleMode}`);
            const target = e.target;
            const scoreFilter = target.closest(".fan-score-filter");
            if (scoreFilter && target.matches('input[type="checkbox"]')) {
                syncScoreFilterTrigger(scoreFilter);
                filterFanTable(scoreFilter.dataset.filterTarget);
                return;
            }
            if (target.matches('.fan-score-field input[type="number"]')) {
                updateFanScoreFromInput(target, true);
                return;
            }
            if (target.matches('#jp-cap-editor input[type="number"]')) {
                updateJPCapFromInput(target, true);
                return;
            }
            if (target.matches(SETTING_INPUT_SELECTOR)) {
                syncRuleSettingsFromDOM(target.closest(".tab-panel").id.slice(6), target);
                if (target.id) document.querySelectorAll(`[data-i18n-count-for="${target.id}"]`).forEach(translateNode);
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
