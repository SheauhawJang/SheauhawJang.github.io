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
const ui_debounce_delay = 500;
let resultDataCache = Object.create(null);
let timeStateCache = Object.create(null);

function rTile(id) {
    return outputCardImage([id], 0);
}
function rTiles(ids, cls = "") {
    return `<span class="r-tiles${cls ? " " + cls : ""}">${ids.map(rTile).join("")}</span>`;
}
function rGroupTiles(groups, cls = "") {
    const html = groups.filter((g) => g.length).map((g) => `<span class="r-tile-grp">${g.map(rTile).join("")}</span>`).join("");
    return `<span class="r-tiles r-tiles-grouped${cls ? " " + cls : ""}">${html}</span>`;
}
function rFanSpan(html) {
    return `<span class="${loc.fan_css ? "fan" : "fan-normal"}">${html}</span>`;
}
function rStepInline(step) {
    if (step === -1) return loc.win;
    if (step === 0) return loc.ready;
    return `${step} ${formatUnit("steps", step)}`;
}
function rStepCell(step) {
    if (step === -1) return loc.win;
    if (step === 0) return loc.ready;
    return `${step}<small>${formatUnit("steps", step)}</small>`;
}
function rCountHtml(n) {
    return `<b>${n}</b> <small>${formatUnit("counts", n)}</small>`;
}
function renderGoodBadSplit(r) {
    const rate = r.cnt > 0 ? ((r.gcnt / r.cnt) * 100).toFixed(2) : "0.00";
    return `<div class="r-split"><span class="r-grp good"><span class="lb">${loc.goodshape} ${rCountHtml(r.gcnt)}</span>${rTiles(r.gans, "sm")}</span><span class="r-grp bad"><span class="lb">${loc.badshape} ${rCountHtml(r.bcnt)}</span>${rTiles(r.ans, "sm")}</span><span class="r-rate">${loc.goodshaperate} <b>${rate}%</b></span></div>`;
}
function renderStepRow(r, showStep = false) {
    const stepTag = showStep ? `<span class="r-step-tag">${rStepInline(r.step)}</span>` : "";
    const right = r.gcnt !== undefined ? renderGoodBadSplit(r) : rTiles(r.ans, "sm");
    return `<div class="r-row"><div class="r-row-head"><span class="verb">${loc[r.verbKey]}</span>${rTiles([r.tile])}${stepTag}<span class="r-count">${loc.wait} ${rCountHtml(r.cnt)}</span></div><div>${right}</div></div>`;
}
function renderStepData(d) {
    if (!d) return "";
    let html = "";
    const hasBest = d.bestStep !== null && d.bestStep !== undefined;
    if (hasBest || d.forms.length || d.kyushukyuhai) {
        let heroMain = "";
        if (hasBest) {
            const formStr = d.bestForms.length ? `${loc.brace_left}${d.bestForms.map((k) => loc[k]).join(loc.slash)}${loc.brace_right}` : "";
            heroMain = d.bestStep <= 0
                ? `<div class="r-hero-main"><span class="r-hero-word">${d.bestStep === -1 ? loc.win : loc.ready}</span>${formStr ? `<small>${formStr}</small>` : ""}</div>`
                : `<div class="r-hero-main">${d.bestStep}<small>${formatUnit("steps", d.bestStep)}${formStr}</small></div>`;
        }
        const formsHtml = d.forms.length
            ? `<div class="r-forms">${d.forms.map((f) => `<div><div class="k">${loc[f.key]}</div><div class="v">${rStepCell(f.step)}</div></div>`).join("")}</div>`
            : "";
        const kyushuHtml = d.kyushukyuhai
            ? `<div class="r-note">${loc.kyushukyuhai}${loc.colon}<b class="r-kyushu-${d.kyushukyuhai.statusKey}">${loc[d.kyushukyuhai.statusKey]}</b>${loc.brace_left}${d.kyushukyuhai.count} ${loc.shukyuhai}${loc.brace_right}</div>`
            : "";
        html += `<div class="r-hero">${heroMain}${formsHtml}${kyushuHtml}</div>`;
    }
    if (d.decomp) {
        const totalWays = d.decomp.items.reduce((acc, it) => acc + (it.overflowCnt ? BigInt(it.overflowCnt) : 1n), BigInt(d.decomp.elseCount || 0));
        const cntText = formatUnit("res_ways", totalWays).replace("{cnt}", totalWays);
        const rowsHtml = d.decomp.items.map((it) => {
            const kindHtml = it.formKey ? `<span class="kind">${loc[it.formKey]}</span>` : "";
            const body = it.overflowCnt
                ? `<span>${it.overflowCnt} ${formatUnit("windvd_else_tail", it.overflowCnt)}</span>`
                : rGroupTiles(it.groups, "sm");
            return `<div class="r-decomp-item">${kindHtml}${body}</div>`;
        }).join("");
        const moreHtml = d.decomp.elseCount
            ? `<div class="r-decomp-more">${loc.windvd_else_head} ${d.decomp.elseCount} ${formatUnit(d.decomp.elseTailKey, d.decomp.elseCount)}</div>`
            : "";
        html += `<div class="r-card"><div class="r-card-head">${loc[d.decomp.titleKey]}<span class="r-tag r-pill">${cntText}</span></div>${rowsHtml}${moreHtml}</div>`;
    }
    if (d.waitings) {
        const w = d.waitings;
        if (w.mode === "wait") {
            const wr = w.waitRow;
            const right = wr.gcnt !== undefined ? renderGoodBadSplit(wr) : rTiles(wr.ans, "sm");
            html += `<div class="r-card"><div class="r-card-head">${loc.res_wait_tiles}</div><div class="r-row compact-head"><div class="r-row-head"><span class="r-count">${loc.wait} ${rCountHtml(wr.cnt)}</span></div><div>${right}</div></div></div>`;
            if (w.melds.length) {
                html += `<div class="r-card"><div class="r-card-head">${loc.goodopen}</div><div class="r-line-row">${w.melds.map((m) => `<span class="r-grp"><span class="lb">${loc[m.verbKey]}</span>${rTiles(m.hand, "sm")}</span>`).join("")}</div></div>`;
            }
        } else if (w.rows.length || w.backtrack || w.kangs.length) {
            const rowsHtml = w.rows.map((r) => renderStepRow(r)).join("");
            const backHtml = w.backtrack
                ? `<details class="r-fold" data-fold-key="backtrack"><summary><span>${loc.tuixiang}${loc.brace_left}${rStepInline(w.backtrack.step)}${loc.brace_right}</span></summary>${w.backtrack.rows.map((r) => renderStepRow(r)).join("")}</details>`
                : "";
            const kangHtml = w.kangs.length
                ? `<details class="r-fold" data-fold-key="kangs"><summary>${loc.kang_list}</summary>${w.kangs.map((r) => renderStepRow(r, true)).join("")}</details>`
                : "";
            html += `<div class="r-card"><div class="r-card-head">${loc.res_discard_choices}</div>${rowsHtml}${backHtml}${kangHtml}</div>`;
        }
    }
    if (d.swap3 && d.swap3.length) {
        const swapRows = d.swap3.map((g) => `<div class="r-row compact-head"><div class="r-row-head"><span class="r-count">${rStepInline(g.step)}</span></div><div class="r-split">${g.combos.map((c) => `<span class="r-grp"><span class="lb">${loc.change_verb}</span>${rTiles(c, "sm")}</span>`).join("")}</div></div>`).join("");
        html += `<div class="r-card"><div class="r-card-head">${loc.change_tiles}</div>${swapRows}</div>`;
    }
    return html;
}
function renderStepBrief(d) {
    if (!d || d.bestStep === null || d.bestStep === undefined) return "";
    const formStr = d.bestForms.length ? `${loc.brace_left}${d.bestForms.map((k) => loc[k]).join(loc.slash)}${loc.brace_right}` : "";
    return `${rStepInline(d.bestStep)}${formStr}`;
}
function rReceiptLine(nameHtml, valHtml, mulHtml = "", cls = "", count = 1, prefixHtml = "") {
    const countTag = count > 1 ? `<span class="r-mul">${count}×</span>` : "";
    return `<div class="r-line${cls ? " " + cls : ""}"><span class="name">${prefixHtml}${rFanSpan(nameHtml)}</span><span class="dots"></span><span class="val">${countTag}${valHtml}</span>${mulHtml ? `<span class="mul">${mulHtml}</span>` : ""}</div>`;
}
function rReceiptBody({ labelHtml = "", rowsHtml, totalLabel, totalHtml, payHtml = "" }) {
    return `${labelHtml ? `<div class="r-section-lb">${labelHtml}</div>` : ""}<div class="r-lines-box">${rowsHtml}</div><div class="r-total"><span class="lb">${totalLabel}</span><span class="big">${totalHtml}</span></div>${payHtml}`;
}
function rReceiptCol({ titleHtml, badgeHtml = "", ...body }) {
    return `<div class="r-ticket"><div class="r-paper"><div class="r-receipt-head"><div class="r-receipt-title">${titleHtml}</div>${badgeHtml ? `<div class="r-receipt-sub">${badgeHtml}</div>` : ""}</div>${rReceiptBody(body)}</div></div>`;
}
function rWrongStamp() {
    return `<div class="r-stamp-wrap"><span class="r-stamp">${loc.wrong_win}</span></div>`;
}
function rWrongTray() {
    return `<div class="r-tray"><div class="r-receipts">${rReceiptCol({ titleHtml: loc.res_status, rowsHtml: rWrongStamp(), totalLabel: loc.res_status, totalHtml: `<small>${loc.wrong_win}</small>` })}</div></div>`;
}
function rPayBlock(items) {
    const lines = items.map((it) => {
        const val = it.parts.map((p) => `${p.amt}${p.subKey ? loc[p.subKey] : ""}`).join(loc.slash);
        return `<div class="r-line"><span class="name">${loc[it.labelKey]}</span><span class="dots"></span><span class="val ${it.cls}">${val}</span></div>`;
    }).join("");
    return `<div class="r-pay-wrap"><div class="r-section-lb">${loc.res_settle}</div><div class="r-pay">${lines}</div></div>`;
}
function rJPYakumanTitle(y) {
    if (y === 1) return loc.yakuman;
    if (y > 12) return `${y} ${loc.times_n}${loc.yakuman}`;
    return `${loc[`times_${y}`]}${loc.yakuman}`;
}
function rJPExInfo(exParts) {
    if (!exParts) return "";
    const body = exParts.all ? `${exParts.all}∀` : `${exParts.ko}${loc.slash}${exParts.oya}`;
    return `${loc.brace_left}${body}${loc.brace_right}`;
}
function rJPRowVal(r) {
    return r.yakumanMult > 0 ? rJPYakumanTitle(r.yakumanMult) : `${r.fanVal} ${loc.JP_FAN_unit}`;
}
function renderGBBody(d) {
    if (d.wrongWin && d.noHand) return { wrongOnly: true };
    const rowsHtml = d.rows.map((r) => rReceiptLine(loc[r.nameKey], `${r.negative ? "-" : ""}${r.pts} ${formatUnit("GB_FAN_unit", r.pts)}`, "", "", r.count)).join("");
    const payHtml = d.settle
        ? rPayBlock(d.settle)
        : d.wrongWin
            ? `<div class="r-pay-wrap">${rWrongStamp()}</div>`
            : "";
    return { wrongOnly: false, rowsHtml, payHtml };
}
function renderSCBody(d) {
    const rowsHtml = d.rows.map((r) => {
        const val = `${r.fan} ${formatUnit("SC_FAN_unit", r.fan)}`;
        const mul = `(×${r.mult})`;
        if (r.isMain) return rReceiptLine(`<b>${r.adjKeys.map((k) => loc[k]).join(loc.SC_separator)}</b>`, val, mul);
        if (r.isSub) return rReceiptLine(loc[`SC_FAN_NAME_${r.fanId}`], val, mul, "sub", 1, "* ");
        return rReceiptLine(loc[`SC_FAN_NAME_${r.fanId}`], val, mul);
    }).join("");
    const amt = d.perPlayer !== null ? `+${d.pts}${loc.brace_left}${d.perPlayer}∀${loc.brace_right}` : `+${d.pts}`;
    return { rowsHtml, payHtml: rPayBlock([{ labelKey: "winner", parts: [{ amt }], cls: "plus" }]) };
}
function renderTWBody(d) {
    const rowsHtml = d.rows.map((r) => rReceiptLine(loc[`TW_FAN_NAME_${r.id}`], `${r.pts} ${formatUnit("TW_FAN_unit", r.pts)}`, "", "", r.count)).join("");
    return { rowsHtml, payHtml: "" };
}
function renderJPReceipts(d) {
    const yakuHtml = d.yakuRows.map((r, i) => {
        const cls = r.isBonus ? `bonus${i && !d.yakuRows[i - 1].isBonus ? " gap" : ""}` : "";
        return rReceiptLine(loc[r.nameKey], rJPRowVal(r), "", cls, r.count);
    }).join("");
    const fuHtml = d.fuRows.map((r) => rReceiptLine(r.nameKeys.map((k) => loc[k]).join(""), `${r.val} ${formatUnit("JP_FU_unit", r.val)}`)).join("");
    const yakuTotal = d.yakuman > 0 ? `<small>${rJPYakumanTitle(d.yakuman)}</small>` : `${d.valfan}<small>${loc.JP_FAN_unit}</small>`;
    return `<div class="r-receipts">${rReceiptCol({ titleHtml: loc.res_section_yaku, rowsHtml: yakuHtml, totalLabel: loc.res_total, totalHtml: yakuTotal })}${rReceiptCol({ titleHtml: loc.res_section_fu, rowsHtml: fuHtml, totalLabel: loc.res_total, totalHtml: `${d.valfus}<small>${formatUnit("JP_FU_unit", d.valfus)}</small>` })}</div>`;
}
function renderScoreData(d) {
    if (!d) return "";
    if (d.kind === "gb-score") {
        const body = renderGBBody(d);
        if (body.wrongOnly) return rWrongTray();
        const badge = d.isPreview ? `<span class="r-pill">${loc.at_least}</span>` : d.capped ? `<span class="r-pill gold">${loc.GB_max_fan}</span>` : d.wrongWin ? `<span class="r-pill bad">${loc.wrong_win}</span>` : "";
        return `<div class="r-tray"><div class="r-receipts">${rReceiptCol({ titleHtml: loc.res_section_gb_fan, badgeHtml: badge, rowsHtml: body.rowsHtml, totalLabel: loc.res_total, totalHtml: `${d.total}<small>${formatUnit("GB_FAN_unit", d.total)}</small>`, payHtml: body.payHtml })}</div></div>`;
    }
    if (d.kind === "sc-score") {
        const body = renderSCBody(d);
        const badge = d.capped ? `<span class="r-pill gold">${loc.SC_max_fan}</span>` : "";
        return `<div class="r-tray"><div class="r-receipts">${rReceiptCol({ titleHtml: loc.res_section_sc_fan, badgeHtml: badge, rowsHtml: body.rowsHtml, totalLabel: loc.res_total, totalHtml: `${d.totalFan}<small>${formatUnit("SC_FAN_unit", d.totalFan)}</small>`, payHtml: body.payHtml })}</div></div>`;
    }
    if (d.kind === "tw-score") {
        if (d.wrongWin) return rWrongTray();
        const body = renderTWBody(d);
        const badge = d.isPreview ? `<span class="r-pill">${loc.at_least}</span>` : "";
        return `<div class="r-tray"><div class="r-receipts">${rReceiptCol({ titleHtml: loc.res_section_tw_fan, badgeHtml: badge, rowsHtml: body.rowsHtml, totalLabel: loc.res_total, totalHtml: `${d.total}<small>${formatUnit("TW_FAN_unit", d.total)}</small>`, payHtml: body.payHtml })}</div></div>`;
    }
    if (d.kind === "jp-score") {
        if (d.wrongWin) return rWrongTray();
        const titleHtml = d.yakuman > 0 ? rJPYakumanTitle(d.yakuman) : `${d.valfan}<small>${loc.JP_FAN_unit}</small>${d.valfus}<small>${formatUnit("JP_FU_unit", d.valfus)}</small>`;
        const previewBadge = d.isPreview ? `<span class="r-pill">${loc.at_least}</span>` : "";
        const badge = d.titleKey ? `<span class="r-pill gold">${loc[d.titleKey]}</span>` : "";
        const ptsHtml = d.noYaku
            ? `<span class="r-pill bad">${loc.wrong_win}</span>`
            : `+${d.score}${d.exParts ? `<small>${rJPExInfo(d.exParts)}</small>` : ""}`;
        const stampHtml = d.noYaku ? rWrongStamp() : "";
        return `<div class="r-tray"><div class="r-jp-sum">${previewBadge}<span class="t">${titleHtml}</span>${badge}<span class="arrow">→</span><span class="p">${ptsHtml}</span></div>${renderJPReceipts(d)}${stampHtml}</div>`;
    }
    if (d.kind === "listen-score") {
        if (d.mode === "jp") {
            const rows = d.items.map((it) => {
                const s = it.scoreData;
                const bad = s.wrongWin || s.noYaku;
                const fanFu = s.wrongWin ? "" : s.yakuman > 0 ? rJPYakumanTitle(s.yakuman) : `${s.valfan} ${loc.JP_FAN_unit} ${s.valfus} ${formatUnit("JP_FU_unit", s.valfus)}`;
                const badge = !s.wrongWin && s.titleKey ? ` <span class="r-pill gold">${loc[s.titleKey]}</span>` : "";
                const right = bad
                    ? `<span class="r-pill bad">${loc.wrong_win}</span>`
                    : `<span class="sum-pts">+${s.score}${s.exParts ? ` <small>${rJPExInfo(s.exParts)}</small>` : ""}</span>`;
                const stampHtml = s.noYaku ? rWrongStamp() : "";
                const detail = s.wrongWin ? "" : `<div class="detail">${renderJPReceipts(s)}${stampHtml}</div>`;
                return `<details data-fold-key="${it.tile}"><summary>${rTiles([it.tile])}${fanFu ? `<span>${fanFu}${badge}</span>` : ""}${right}</summary>${detail}</details>`;
            }).join("");
            return `<div class="r-card"><div class="r-card-head">${loc.ready}<span class="r-tag r-pill">${d.items.length}</span></div><div class="r-acc">${rows}</div></div>`;
        }
        const cols = d.items.map((it) => {
            const s = it.scoreData;
            const isGB = d.mode === "gb";
            const isTW = d.mode === "tw";
            const body = isGB ? renderGBBody(s) : isTW ? renderTWBody(s) : renderSCBody(s);
            const badgeHtml = s.capped
                ? `<span class="r-pill gold">${isGB ? loc.GB_max_fan : loc.SC_max_fan}</span>`
                : isGB && s.wrongWin ? `<span class="r-pill bad">${loc.wrong_win}</span>` : "";
            const total = isGB || isTW ? s.total : s.totalFan;
            const unitKey = isGB ? "GB_FAN_unit" : isTW ? "TW_FAN_unit" : "SC_FAN_unit";
            const headSum = isGB
                ? (s.wrongWin && s.noHand ? "" : `<span class="sum">${s.total}<small>${formatUnit("GB_FAN_unit", s.total)}</small></span>`)
                : isTW
                  ? `<span class="sum">${s.total}<small>${formatUnit("TW_FAN_unit", s.total)}</small></span>`
                  : `<span class="sum">+${s.pts}</span>`;
            const inner = body.wrongOnly
                ? rWrongStamp()
                : rReceiptBody({
                      labelHtml: isGB ? loc.res_section_gb_fan : isTW ? loc.res_section_tw_fan : loc.res_section_sc_fan,
                      rowsHtml: body.rowsHtml,
                      totalLabel: loc.res_total,
                      totalHtml: `${total}<small>${formatUnit(unitKey, total)}</small>`,
                      payHtml: body.payHtml,
                  });
            return `<details class="r-ticket r-fold-col" data-fold-key="${it.tile}" ontoggle="syncListenFoldBtn(this)"><summary class="r-fold-head">${rTiles([it.tile])}<span class="r-fold-score">${headSum}${badgeHtml}</span></summary><div class="r-fold-body">${inner}</div></details>`;
        }).join("");
        const barCount = formatUnit("res_listen_count", d.items.length).replace("{cnt}", d.items.length);
        const foldBtn = d.items.length ? `<button type="button" class="toggle-button" data-i18n="res_expand_all" aria-expanded="false" onclick="toggleAllListenCols(this)">${loc.res_expand_all}</button>` : "";
        const flowerHtml = d.flowerWin ? renderScoreData(d.flowerWin) : "";
        return `${flowerHtml}<div class="r-listen-bar"><span class="r-muted">${barCount}</span>${foldBtn}</div><div class="r-tray"><div class="r-receipts r-listen-cols">${cols}</div></div>`;
    }
    return "";
}
function renderScoreBrief(d) {
    if (!d) return "";
    if (d.kind === "gb-score") {
        if (d.wrongWin && d.noHand) return loc.wrong_win;
        const head = `${d.total} ${formatUnit("GB_FAN_unit", d.total)}`;
        const fanreview = d.capped ? `${loc.GB_max_fan}${loc.brace_left}${head}${loc.brace_right}` : head;
        const tail = d.settle
            ? d.settle.map((it) => `${loc[it.labelKey]} ${it.parts.map((p) => `${p.amt}${p.subKey ? loc[p.subKey] : ""}`).join(loc.slash)}`).join(loc.comma)
            : loc.wrong_win;
        return `${fanreview}${loc.brace_left}${tail}${loc.brace_right}`;
    }
    if (d.kind === "sc-score") {
        const head = `${d.totalFan} ${formatUnit("SC_FAN_unit", d.totalFan)}${d.capped ? `${loc.brace_left}${loc.SC_max_fan}${loc.brace_right}` : ""}`;
        const end = d.perPlayer !== null ? `+${d.pts}${loc.brace_left}${d.perPlayer}∀${loc.brace_right}` : `+${d.pts}`;
        return `${head}${loc.comma}${end}`;
    }
    if (d.kind === "tw-score") return d.wrongWin ? loc.wrong_win : `${d.total} ${formatUnit("TW_FAN_unit", d.total)}`;
    if (d.kind === "listen-score" && d.flowerWin) return renderScoreBrief(d.flowerWin);
    if (d.kind === "jp-score") {
        if (d.wrongWin) return loc.wrong_win;
        const head = d.yakuman > 0 ? rJPYakumanTitle(d.yakuman) : `${d.valfan} ${loc.JP_FAN_unit} ${d.valfus} ${formatUnit("JP_FU_unit", d.valfus)}${d.titleKey ? `${loc.brace_left}${loc[d.titleKey]}${loc.brace_right}` : ""}`;
        const pt = d.noYaku ? loc.wrong_win : `+${d.score}${d.exParts ? ` ${rJPExInfo(d.exParts)}` : ""}`;
        return `${head}${loc.comma}${pt}`;
    }
    return "";
}
function setFoldBtn(btn, expanded, foldKey = "toggle_fold", expandKey = "toggle_expand") {
    const key = expanded ? foldKey : expandKey;
    btn.setAttribute("aria-expanded", String(expanded));
    if (btn.classList.contains("toggle-button--icon")) {
        btn.dataset.i18nTitle = btn.dataset.i18nAriaLabel = key;
        btn.setAttribute("title", loc[key]);
        btn.setAttribute("aria-label", loc[key]);
        return;
    }
    btn.dataset.i18n = key;
    btn.textContent = loc[key];
}
function syncListenFoldBtn(node) {
    const panel = node.closest(".output-context");
    if (!panel) return;
    const btn = panel.querySelector(".r-listen-bar button");
    if (!btn) return;
    const ds = panel.querySelectorAll("details.r-fold-col");
    setFoldBtn(btn, Array.from(ds).some((d) => d.open), "res_fold_all", "res_expand_all");
}
function toggleAllListenCols(btn) {
    const panel = btn.closest(".output-context");
    const ds = panel.querySelectorAll("details.r-fold-col");
    const hasOpen = Array.from(ds).some((d) => d.open);
    const nextOpen = !hasOpen;
    panel.dataset.foldDefault = nextOpen ? "open" : "closed";
    ds.forEach((d) => (d.open = nextOpen));
    setFoldBtn(btn, nextOpen, "res_fold_all", "res_expand_all");
}
function renderResultById(id, data) {
    if (id.startsWith("brief-output-score-")) return renderScoreBrief(data);
    if (id.startsWith("brief-")) return renderStepBrief(data);
    if (id.startsWith("output-score-")) return renderScoreData(data);
    return renderStepData(data);
}
function clearResultFold(id) {
    const el = document.getElementById(id);
    if (el) delete el.dataset.foldDefault;
}
function applyResultToElement(id, payload) {
    const el = document.getElementById(id);
    if (!el) return;
    if (payload && typeof payload === "object") {
        const foldStates = new Map();
        el.querySelectorAll("details[data-fold-key]").forEach((d) => foldStates.set(d.dataset.foldKey, d.open));
        const defaultOpen = el.dataset.foldDefault === "open";
        resultDataCache[id] = payload;
        el.innerHTML = renderResultById(id, payload);
        el.querySelectorAll("details[data-fold-key]").forEach((d) => {
            const key = d.dataset.foldKey;
            if (foldStates.has(key)) d.open = foldStates.get(key);
            else if (defaultOpen && d.classList.contains("r-fold-col")) d.open = true;
        });
        syncListenFoldBtn(el);
        return;
    }
    delete el.dataset.foldDefault;
    delete resultDataCache[id];
    el.innerHTML = "";
}
const TIME_STATIC_TEXT = {
    ready: "Ready to start!",
    waiting: "Waiting......",
    calculating: "Calculating......",
    recalculating: "Re-Calculating......",
    sending: "Sending request...",
};
function setTimeOutputState(id, state) {
    const el = document.getElementById(id);
    if (!el) return;
    if (!state) {
        delete timeStateCache[id];
        el.innerHTML = "";
        return;
    }
    timeStateCache[id] = state;
    if (state.type === "progress") {
        const countPart = state.done !== undefined ? ` (${state.done}/${state.total})` : "";
        const estPart = state.est > 0 ? ` / Estimated ${state.est} ms / Remaining ${state.rem} ms` : "";
        const text = `Calculating...... / Calculated ${state.rate}%${countPart} / Used ${state.used} ms${estPart}`;
        el.innerHTML = `<div class="r-status"><span>${text}</span><div class="r-progress"><i style="width:${Math.min(100, Math.max(2, Number(state.rate) || 0))}%"></i></div></div>`;
        return;
    }
    if (state.type === "error") {
        el.textContent = state.msg;
        return;
    }
    el.textContent = state.type === "used" ? `Used ${state.ms} ms` : TIME_STATIC_TEXT[state.type];
}

let updateTaskOutput = ArrayMap(TASK_NUM, (_, i) =>
    debounce((payload) => {
        applyResultToElement(document_element_ids[i], payload);
    }, ui_debounce_delay),
);
let updateTaskBrief = ArrayMap(TASK_NUM, (_, i) =>
    debounce((payload) => {
        applyResultToElement("brief-" + document_element_ids[i], payload);
    }, ui_debounce_delay),
);
function putWorkerResult(e, task) {
    const timeId = "time-" + document_element_ids[task];
    if ("data" in e.data) {
        updateTaskBrief[task].immediate(e.data.data);
        updateTaskOutput[task](e.data.data);
        return true;
    }
    const { result, time } = e.data;
    updateTaskBrief[task].immediate(result.data);
    updateTaskOutput[task].immediate(result.data);
    setTimeOutputState(timeId, { type: "used", ms: time });
    return false;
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
const document_scores_ids = ["score-gb", "score-jp", "score-qingque", "score-sc", "score-tw"];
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
    syncResultViewUI(vid.length > 0);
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
    { jp: "1", gb: "84", tw: "40" }, // R: 立直 / 報聽
    { jp: "16", tw: "21" }, // W: 雙立直 / 地聽
    { jp: "71" },          // O: 開立直
    { jp: "3", tw: "38" }, // I: 一發
    { gb: "93", tw: "26" } // H: 天聽
];
const FLAG_UI_TARGETS = [
    { jp: "32", gb: "86", sc: "12", tw: "33", qingque: "*" }, // F: 第一巡目
    { jp: "13", gb: "44", sc: "11", tw: "16", qingque: "&" }, // L: 最後一張
    { jp: "12", gb: "46", sc: "8", tw: "14", qingque: "^" },  // K: 槓上開花
    { jp: "15", gb: "47", sc: "10", tw: "10" },               // R: 搶槓
    { jp: "61", sc: "9" },                                    // S: 槓上炮 / 槓振
    { gb: "58" },                                             // Q: 和絕張
    { gb: "87" },                                             // E: 地牌和
    { jp: "60" }                                              // C: 燕返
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
const HONBA_INPUTS = ["score-jp-honba", "score-tw-renchan"];
function setNumberInput(id, val, locked) {
    const el = document.getElementById(id);
    if (!el) return;
    if (val !== undefined && el.value !== String(val) && !(locked === undefined && el.disabled)) {
        el.value = String(val);
        el.dispatchEvent(new Event("change", { bubbles: true }));
    }
    if (locked !== undefined) setLock(el, locked);
}
// 统一跨规则联动：表目标 (wininfo) 与单选组 (gw, mw, wintype, winpos)
const WINPOS_CONTROLS = [["score-gb-setting-16", 75], ["score-jp-setting-25", 61], ["score-tw-wintmode", null]];
function setEquiv(target, checked, locked) {
    for (const mode in target) setCheckbox(`score-${mode}-wininfo`, target[mode], checked, locked);
}
function syncGroup(type, val, locked) {
    if (type === "gw" || type === "mw") {
        const isGlobal = type === "gw";
        for (const m of ["gb", "jp", "tw"]) setRadio(`score-${m}-${isGlobal ? "global" : "local"}-wind`, val, locked);
        if (!isGlobal) setRadio("score-qingque-local-wind", val !== undefined ? QINGQUE_WINDS[val] : undefined, locked);
    } else if (type === "wintype") {
        const claim = val !== undefined ? val <= 0 : undefined;
        setRadio("score-gb-wintype", claim === undefined ? undefined : claim ? 0 : 80, locked);
        setRadio("score-jp-wintype", claim === undefined ? undefined : claim ? 0 : 1, locked);
        setRadio("score-tw-wintype", claim === undefined ? undefined : claim ? 0 : 1, locked);
        let scVal = claim === undefined ? undefined : claim ? 0 : (val || 1);
        if (locked === undefined && claim === false) {
            const curSC = document.querySelector('input[name="score-sc-wintype"]:checked');
            if (curSC && curSC.value !== "0") scVal = curSC.value;
        }
        setRadio("score-sc-wintype", scVal, locked);
        setRadio("score-qingque-wintype", claim === undefined ? undefined : claim ? "" : "%", locked);
    } else if (type === "winpos") {
        for (const [name, prefix] of WINPOS_CONTROLS) {
            setRadio(name, val === undefined ? undefined : !prefix || val === 0 ? val : `${prefix},${val}`, locked);
        }
    }
}
// 函数 1: Command -> UI（解析指令并锁定对应控件）
function syncCmdToUI(cmd) {
    if (!cmd) return;
    isSyncingEquivalentUI = true;
    try {
        for (const k of ["gw", "mw", "wintype", "winpos"]) syncGroup(k, cmd[k], cmd[k] !== undefined);
        setCheckbox("score-gb-dealer", "-1", cmd.dealer, cmd.dealer !== undefined);
        setCheckbox("score-tw-dealer", "1", cmd.dealer, cmd.dealer !== undefined);
        setCheckbox("score-sc-dealer", "1", cmd.dealer, cmd.dealer !== undefined);
        for (const id of HONBA_INPUTS) setNumberInput(id, cmd.honba, cmd.honba !== undefined);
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
        const wp = WINPOS_CONTROLS.find(([n]) => n === name);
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
        } else if (wp) {
            syncGroup("winpos", wp[1] && el.value !== "0" ? Number(el.value.split(",")[1]) : Number(el.value));
        } else if (name === "score-gb-dealer" || name === "score-tw-dealer" || name === "score-sc-dealer") {
            setCheckbox("score-gb-dealer", "-1", el.checked);
            setCheckbox("score-tw-dealer", "1", el.checked);
            setCheckbox("score-sc-dealer", "1", el.checked);
        } else if (HONBA_INPUTS.includes(el.id)) {
            const normVal = String(Math.max(0, parseInt(el.value, 10) || 0));
            if (el.value !== normVal) el.value = normVal;
            for (const id of HONBA_INPUTS) setNumberInput(id, normVal);
        }
    } finally {
        isSyncingEquivalentUI = false;
    }
}
function bindCrossRuleSyncListener() {
    const names = [
        ...["jp", "gb", "sc", "tw", "qingque"].map((m) => `score-${m}-wininfo`),
        ...["gb", "jp", "tw"].map((m) => `score-${m}-global-wind`),
        ...["gb", "jp", "tw", "qingque"].map((m) => `score-${m}-local-wind`),
        ...["gb", "jp", "sc", "tw", "qingque"].map((m) => `score-${m}-wintype`),
        "score-gb-dealer", "score-tw-dealer", "score-sc-dealer",
        ...WINPOS_CONTROLS.map(([n]) => n)
    ];
    for (const name of names) {
        document.querySelectorAll(`input[name="${name}"]`).forEach((el) => {
            if (el._crossRuleBound) return;
            el._crossRuleBound = true;
            el.addEventListener("change", () => syncUIEquivalent(el));
        });
    }
    for (const id of HONBA_INPUTS) {
        const el = document.getElementById(id);
        if (!el || el._crossRuleBound) continue;
        el._crossRuleBound = true;
        el.addEventListener("change", () => syncUIEquivalent(el));
    }
}
function resetScoreState() {
    isSyncingEquivalentUI = true;
    try {
        setRadio("score-gb-global-wind", 0);
        for (const m of ["jp", "tw"]) setRadio(`score-${m}-global-wind`, 27);
        syncGroup("mw", 27);
        syncGroup("wintype", 0);
        for (const [name, val] of [["score-gb-dealer", "-1"], ["score-tw-dealer", "1"], ["score-sc-dealer", "1"]]) setCheckbox(name, val, false);
        for (const id of HONBA_INPUTS) setNumberInput(id, 0);
        document.querySelectorAll('#score-global input[name$="-wininfo"]').forEach((el) => {
            if (!el.disabled && el.checked) {
                el.checked = false;
                el.dispatchEvent(new Event("change", { bubbles: true }));
            }
        });
    } finally {
        isSyncingEquivalentUI = false;
    }
}
function tilesInfo(tcnt) {
    const meld = Math.floor(tcnt / 3);
    const mod = tcnt % 3;
    const pair = mod === 0 ? 0 : 1;
    const countLine = loc.tiles_info_count.replace("{cnt}", tcnt);
    const typeLabel = (mod === 0 ? "3n" : `3n+${mod}`) + " " + loc.tiles_info_type;
    let reqLine = loc.tiles_info_req.replace("{meld}", meld).replace("{pair}", pair);
    if (meld === 1) reqLine = reqLine.replace(/\b1 melds\b/, "1 meld");
    if (pair === 1) reqLine = reqLine.replace(/\b1 pairs\b/, "1 pair");
    return `<span class="hand-meta-count">${countLine}</span><span class="hand-meta-type">${typeLabel}</span><span class="hand-meta-req">${reqLine}</span>`;
}
window.tilesInfo = tilesInfo;
function renderOutputHand() {
    if (!aids) return;
    const totalCnt = getHandEquivCount(aids[0], aids[1]);
    document.getElementById("output-pic").innerHTML = tilesImage(aids[0], undefined, totalCnt) + subtilesImage(aids[1], totalCnt);
    document.getElementById("output-pic-bonus").innerHTML = tilesImage(aids[2], 1);
    document.getElementById("output-pic-doras").innerHTML = tilesImage(aids[3], 2);
    document.getElementById("output-pic-uras").innerHTML = tilesImage(aids[4], 2);
}
function prepareInputUI(input = document.getElementById("inputText").value) {
    sessionStorage.setItem("inputText", input);
    const nextSearch = getCalcSearch(input, false);
    if (nextSearch !== (window.location.search || "")) {
        const url = new URL(window.location.href);
        url.search = nextSearch;
        window.history.replaceState({}, "", url.toString());
        syncCrossPageLinks(lang);
    }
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
    document.getElementById("output-cnt").innerHTML = tilesInfo(tcnt);
    renderOutputHand();
    document.getElementsByClassName("output-box-head")[0].style.display = "block";
    drawInputCards();
    syncStickyHeadHeight();
    updateHeadCompact(true);
}
function startWorkerCalculation() {
    if (worker) {
        worker.terminate();
        worker = null;
    }
    for (let i = 0; i < TASK_NUM; ++i) {
        clearResultFold(document_element_ids[i]);
        updateTaskOutput[i]("");
        updateTaskBrief[i]("");
        setTimeOutputState("time-" + document_element_ids[i], { type: "waiting" });
        getStepMask(i, true);
    }
    for (let i = 0; i < 5; ++i) updateScoreVisiable(i);
    Object.keys(scoreWorkers).forEach((m) => {
        if (scoreWorkers[m]) {
            scoreWorkers[m].terminate();
            scoreWorkers[m] = null;
        }
    });
    if (!aids) prepareInputUI();
    const tids = aids[0];
    const tcnt = tids.length;
    const full_tcnt = tcnt + (tcnt % 3 === 1 ? 1 : 0);
    worker = new Worker("mahjong-worker.js?v=202701022359");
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
        const needStep = -1 + full_tcnt - tcnt;
        const tryShowJP = (is3p) => {
            const jpRule = loadActiveRule("jp");
            if (Boolean(jpRule.setting[49]) !== is3p) return;
            const newstepjp = getJPScoreSubsteps(is3p);
            const jpMask = [!jpRule.setting[58] && jpRule.fus[8] > 0, jpRule.fus[10] > 0, !jpRule.setting[58] && jpRule.fus[21] > 0];
            const jpMin = Math.min(...newstepjp.map((v, i) => (jpMask[i] ? v : Infinity)));
            if (jpMin <= needStep && opencheck(aids[1])) {
                resetScoreWorkerUI("jp", "ready");
                updateScoreVisiable(1, "block");
                scoreWorkerInfos.jp = newstepjp;
            }
        };
        switch (task) {
            case 1:
                tryShowJP(false);
                break;
            case 2: {
                const gbRule = loadActiveRule("gb");
                const gbMin = Math.min(...worker_substeps[task].map((v, i) => (gbRule.setting[65 + i] ? v : Infinity)));
                const gbFull8 = gbRule.fans[100] > 0 && hasFull8Flowers(aids[2]);
                if ((gbMin <= needStep || gbFull8) && opencheck(aids[1])) {
                    resetScoreWorkerUI("gb", "ready");
                    updateScoreVisiable(0, "block");
                    scoreWorkerInfos.gb = worker_substeps[task];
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
                        setTimeOutputState("time-output-score-qingque", { type: "ready" });
                        updateScoreVisiable(2, "block");
                    }
                }
                break;
            }
            case 3: {
                const twRule = loadActiveRule("tw");
                const twNicoStep = twRule.fans[37] > 0 && aids[1].length === 0 && full_tcnt === 17 ? NiconicoStep(tiles, undefined, !twRule.setting[28]) : Infinity;
                const twFull8 = ((twRule.fans[32] > 0 && twRule.setting[36] > 0) || twRule.fans[39] > 0) && hasFull8Flowers(aids[2]);
                if ((Math.min(worker_substeps[3][0], twNicoStep) <= needStep || twFull8) && opencheck(aids[1])) {
                    resetScoreWorkerUI("tw", "ready");
                    updateScoreVisiable(4, "block");
                    scoreWorkerInfos.tw = [worker_substeps[3][0], aids[1].length === 0 && full_tcnt === 17 ? NiconicoStep(tiles) : Infinity];
                }
                break;
            }
            case 4:
                tryShowJP(true);
                break;
            case 5:
                if (Math.min(...worker_substeps[5].flat()) <= needStep && opencheck(aids[1], false)) {
                    resetScoreWorkerUI("sc", "ready");
                    updateScoreVisiable(3, "block");
                    scoreWorkerInfos.sc = worker_substeps[task];
                }
        }
        getStepMask(task, false);
        do ++task;
        while (task < TASK_NUM && !document.getElementById(document_element_ids[task]));
        let mask = getStepMask(task, true);
        lastmask[task] = mask;
        if (task >= 1 && task <= 5) setTimeOutputState("time-" + document_element_ids[task], { type: "calculating" });
        switch (task) {
            case 1:
                worker.postMessage({ mask, task, dvds: [worker_dvds[0], undefined, undefined] });
                break;
            case 2:
                worker.postMessage({ mask, task, save: save_normal, steps: [worker_substeps[0], Infinity, worker_substeps[1][2], Infinity, Infinity], dvds: [worker_dvds[0], worker_dvds[1][1], worker_dvds[1][2], undefined, undefined] });
                break;
            case 3:
                worker.postMessage({ mask, task, steps: [worker_substeps[0], Infinity, Infinity, Infinity], save: save_normal, dvds: [worker_dvds[0], undefined, undefined, undefined], nicoDisjoint: twNicoDisjoint });
                break;
            case 4:
                worker.postMessage({ mask, task, steps: [Infinity, Infinity, worker_substeps[1][2]], dvds: [worker_dvds[0], worker_dvds[1][1], worker_dvds[1][2]] });
                break;
            case 5:
                worker.postMessage({ mask, task, steps: [Infinity, Infinity, Infinity], dvds: [worker_dvds[0], worker_dvds[2][1]] });
                break;
            default:
                worker.terminate();
                worker = null;
                for (let i = 0; i < 5; ++i) updateScoreVisiableBar[i].immediate(score_enabled[i] ? "block" : "none");
                updateScoreVisiableUI.immediate();
                break;
        }
    };
    setTimeOutputState("time-" + document_element_ids[task], { type: "calculating" });
    worker.postMessage({ task, aids, tiles, subtiles });
}
function processInput(auto = false) {
    if (!auto) trackMahjongEngage(`step:${STEP_TAB_RULES[steptab] || "std"}`);
    document.documentElement.dataset.hasResult = "1";
    prepareInputUI();
    startWorkerCalculation();
}
let reworkers = Array(TASK_NUM).fill(null);
let twNicoDisjoint = false;
function getStepMask(task, lock) {
    const size = [undefined, 3, 5, 4, 3, 3];
    const name = [undefined, "jp", "gb", "tw", "jp", "sc"];
    if (size[task] === undefined) return [];
    let mask = Array(size[task]).fill(true);
    let boxes = document.querySelectorAll(`input[name="step-${name[task]}-types"]`);
    boxes.forEach((i) => (mask[Number(i.value)] = i.checked));
    if (lock !== undefined) boxes.forEach((i) => (i.disabled = lock));
    if (task === 3) {
        const sw = document.getElementById("twNicoDupSwitch");
        if (sw) sw.disabled = Boolean(lock) || !mask[1];
    }
    return mask;
}
function restartInput(i, force = false) {
    const mask = getStepMask(i);
    if (!worker_substeps[i]) return;
    function m() {
        for (let j = 0; j < mask.length; ++j) if (mask[j] !== lastmask[i][j] && worker_substeps[i][j] !== Infinity) return true;
        return false;
    }
    if (!force && !m()) return;
    lastmask[i] = mask;
    if (reworkers[i]) {
        reworkers[i].terminate();
        reworkers[i] = null;
    }
    updateTaskOutput[i]("");
    updateTaskBrief[i]("");
    setTimeOutputState("time-" + document_element_ids[i], { type: "recalculating" });
    reworkers[i] = new Worker("mahjong-worker.js?v=202701022359");
    reworkers[i].onmessage = function (e) {
        if (putWorkerResult(e, i)) return;
        const result = e.data.result;
        worker_dvds[i] = result.dvds;
        worker_substeps[i] = result.substep;
        reworkers[i].terminate();
        reworkers[i] = null;
    };
    reworkers[i].postMessage({ mask, task: i, aids, tiles, subtiles, steps: worker_substeps[i], dvds: worker_dvds[i], save: save_normal, nicoDisjoint: twNicoDisjoint });
}
function updateInput(s, auto = true) {
    const e = document.getElementById("inputText");
    e.value = s;
    if (auto) subkey_info = "";
    //e.dispatchEvent(new Event("change"));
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
function pickWinningTile(hand, listen = false, winTile) {
    hand.sort((a, b) => a - b);
    if (hand.length > 0) {
        const j = winTile !== undefined ? hand.indexOf(winTile) : random(hand.length);
        const id = hand[j];
        hand.splice(j, 1);
        if (!listen) hand.push(id);
    }
    return hand;
}
function submithand(hand, listen) {
    updateInput(joinHand(pickWinningTile(hand, listen)));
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
    const n = Math.max(aids[0].length + aids[1].length * 3, 9);
    submithand(generateWinningKDragon(n), isInputListening());
}
function randomWinningNiconico() {
    submithand(generateWinningNiconico(twNicoDisjoint), isInputListening());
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
    const n = aids[0].length + aids[1].length * 3;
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
            return "東東南南西西北白白発発中中北+S-E";
        case "10-27":
            return "4445p0p[1111p,1][2222p][3333p]=3~K+S-N";
        //case "04-08":
            //return "222s444m西西西66p88m6p";
        case "02-18":
            return "1112345678999m9m";
    }
    return null;
}
const URL_HAND_KEYS = ["hand", "input", "q", "tiles", "cards", "h"];
function getUrlHandParam() {
    const search = (window.location.search || "").slice(1).split("#")[0];
    if (!search) return null;
    const decode = (s) => { try { return decodeURIComponent(s.replace(/\+/g, "%20")).trim(); } catch { return s.trim(); } };
    for (const k of URL_HAND_KEYS) {
        const m = search.match(new RegExp(`(?:^|&)(${k})=([^&]*)`, "i"));
        const val = m && decode(m[2]);
        if (val) return { key: m[1], val };
    }
    if (!search.includes("=")) {
        const val = decode(search.split("&")[0]);
        if (val) return { key: null, val };
    }
    return null;
}
const getUrlHandInput = () => getUrlHandParam()?.val ?? null;
function getCalcSearch(inputVal, stripLang = true) {
    let search = window.location.search || "";
    if (!search) return "";
    const match = getUrlHandParam();
    if (match && inputVal !== undefined && inputVal !== match.val) {
        if (!match.key) search = inputVal ? `?hand=${encodeURIComponent(inputVal)}` : "";
        else {
            const p = new URLSearchParams(search);
            inputVal ? p.set(match.key, inputVal) : p.delete(match.key);
            search = p.toString() ? `?${p}` : "";
        }
    }
    if (stripLang && /(?:^\?|&)lang=/i.test(search)) {
        const p = new URLSearchParams(search);
        p.delete("lang");
        search = p.toString() ? `?${p}` : "";
    }
    return search;
}
let langRedirecting = false;
function loadInput() {
    if (langRedirecting) return;
    localStorage.removeItem("inputText");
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
    if (!isMobileLayout() || u !== null) processInput(true);
    else document.documentElement.dataset.hasResult = "0";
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
    switch (cardskin) {
        case "tencent":
            return id >= sizeUT && id < JokerC;
        case "nikki":
            return false;
        default:
            return id >= 38 && id < JokerC;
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
const DEFAULT_CARDSKIN = "light";
const CARDSKIN_ALIASES = {
    gb: "common",
    jp: "light",
    tw: "taiwan",
    qq: "tencent",
    op: "tofu",
    nn: "nikki",
    dm: "ff14"
};
const VALID_CARDSKINS = new Set([
    "light", "dark", "common", "taiwan", "tofu",
    "majsoul", "tencent", "hk", "godgame", "tziakcha", "qqold", "lz", "nikki",
    "saki-zenkoku", "saki-ver2.0", "ff14", "ms-cat", "ms-mermaid",
    "jj", "jjnew", "weile", "star31"
]);
const CARDSKIN_I18N_KEYS = {
    light: "skin_light",
    dark: "skin_dark",
    common: "skin_common",
    taiwan: "skin_taiwan",
    tofu: "skin_op",
    "ms-cat": "skin_ms_cat",
    "ms-mermaid": "skin_ms_mermaid",
    tencent: "skin_qq",
    hk: "skin_hk",
    nikki: "skin_nn",
    "saki-zenkoku": "skin_saki_zenkoku",
    "saki-ver2.0": "skin_saki_ver2",
    ff14: "skin_dm"
};
let cardskin = DEFAULT_CARDSKIN;
function normalizeCardSkin(raw) {
    if (!raw) return null;
    const v = String(raw).trim().toLowerCase();
    const mapped = CARDSKIN_ALIASES[v] || v;
    return VALID_CARDSKINS.has(mapped) ? mapped : null;
}
function getUrlCardSkin() {
    return normalizeCardSkin(new URLSearchParams(window.location.search).get("skin"));
}
function getInitialCardSkin() {
    return getUrlCardSkin() || normalizeCardSkin(localStorage.getItem("cardskin")) || DEFAULT_CARDSKIN;
}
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
    if (cardskin === "tencent" && (hasQQCard(id) || (id.sp && id.id < 27))) overlay = getOverlay(`./qqcards/${name}.png`, t);
    if (cardskin === "qqold" && hasGBCard(id)) overlay = getOverlay(`./qqolds/${name}.gif`, t);
    if (cardskin === "lz" && hasGBCard(id)) overlay = getOverlay(`./lzcards/${name}.png`, t);
    if (cardskin === "tziakcha" && hasGBCard(id)) overlay = getOverlay(`./gbcards/${name}.gif`, t);
    if (cardskin === "hk" && hasGBCard(id)) overlay = getOverlay(`./hkcards/${name}.png`, t);
    if (cardskin === "light" && hasJPCard(id)) overlay = getOverlay(`./lightcards/${name}.png`, t);
    if (cardskin === "common" && hasGBCard(id) && !id.sp) overlay = getOverlay(`./commoncards/${name}.png`, t);
    if (cardskin === "taiwan" && hasGBCard(id) && !id.sp) overlay = getOverlay(`./taiwancards/${name}.png`, t);
    if (cardskin === "tofu" && hasJPCard(id)) overlay = getOverlay(`./opcards/${name}.png`, t);
    if (cardskin === "godgame" && hasGBCard(id)) overlay = getOverlay(`./twcards/${name}.png`, t);
    if (cardskin === "star31" && hasGBCard(id)) overlay = getOverlay(`./star31cards/${name}.png`, t);
    if (cardskin === "nikki" && (hasQQCard(id) || (id.sp && id.id < 27))) overlay = getOverlay(`./nncards/${name}.png`, t, "card-img-overlay-nikki");
    if (cardskin === "saki-zenkoku" && (hasJPCard(id) || (id.id >= 34 && id.id < 38))) overlay = getOverlay(`./saki-zenkoku/${name}.png`, t, "card-img-overlay-saki-zenkoku");
    if (cardskin === "saki-ver2.0" && (hasJPCard(id) || (id.id >= 34 && id.id < 38))) overlay = getOverlay(`./saki-ver2.0/${name}.png`, t, "card-img-overlay-saki-2");
    if (cardskin === "ff14" && hasJPCard(id)) overlay = getOverlay(`./dmcards/${name}.png`, t);
    if (cardskin === "dark" && hasJPCard(id)) overlay = getOverlay(`./darkcards/${name}.png`, t);
    if (cardskin === "jj" && hasGBCard(id) && !id.sp) overlay = getOverlay(`./jjcards/${name}.png`, t);
    if (cardskin === "jjnew" && hasGBCard(id) && !id.sp) overlay = getOverlay(`./jjcards_new/${name}.png`, t);
    if (cardskin === "weile" && hasGBCard(id) && !id.sp) overlay = getOverlay(`./wlcards/${name}.png`, t);
    // prettier-ignore
    if (cardskin === "tencent")
        switch (id.id) {
            case 46: overlay = getOverlay(`./qqcards/5j.png`, t); break;
            case 47: overlay = getOverlay([`./cards/${name}.png`, `./qqcards/1z.png`, `./qqcards/2z.png`, `./qqcards/3z.png`, `./qqcards/4z.png`], t); break;
            case 48: overlay = getOverlay([`./cards/${name}.png`, `./qqcards/7z.png`, `./qqcards/6z.png`, `./qqcards/5z.png`], t); break;
        }
    // prettier-ignore
    if (cardskin === "nikki")
        switch (id.id) {
            case 46: overlay = getOverlay([`./cards/${name}.png`, `./nncards/0j.png`, `./nncards/2j.png`, `./nncards/3j.png`, `./nncards/4j.png`], t, "card-img-overlay-nikki"); break;
            case 47: overlay = getOverlay([`./cards/${name}.png`, `./nncards/1z.png`, `./nncards/2z.png`, `./nncards/3z.png`, `./nncards/4z.png`], t, "card-img-overlay-nikki"); break;
            case 48: overlay = getOverlay([`./cards/${name}.png`, `./nncards/0j.png`, `./nncards/7z.png`, `./nncards/6z.png`, `./nncards/5z.png`], t, "card-img-overlay-nikki"); break;
        }
    const isCatMermaid = cardskin === "ms-cat" || cardskin === "ms-mermaid";
    // prettier-ignore
    if (cardskin === "majsoul" || isCatMermaid)
        switch (id.id) {
            case 42: name = "ij"; break;
            case 43: overlay = getOverlay(`./mscards/im.png`, t); break;
            case 44: overlay = getOverlay(`./mscards/ip.png`, t); break;
            case 45: overlay = getOverlay(`./mscards/is.png`, t); break;
            case 46: overlay = getOverlay(`./mscards/5j.png`, t); break;
            case 47: overlay = getOverlay(`./mscards/8z.png`, t); break;
            case 48: overlay = getOverlay(`./mscards/9z.png`, t); break;
            case 49: overlay = getOverlay(`./mscards/8j.png`, t); break;
        }
    if (!overlay && id.id === 31 && id.sp) overlay = getOverlay(`./cards/0z.png`, t);
    if (!overlay && id.id >= sizeUT && id.id <= 50 && id.id !== JokerC) overlay = getOverlay(`./cards/${name}.png`, t);
    if (!overlay && cardskin !== "majsoul" && !isCatMermaid && hasJPCard(id)) overlay = getOverlay(`./lightcards/${name}.png`, t);
    const isDark = cardskin === "dark" && hasJPCard(id);
    const mask = isDark ? "" : `<img src="./cards/${t}ff.png" class="card-tile-mask">`;
    const isNikki = overlay?.includes("card-img-overlay-nikki");
    const cls = ["card-fixed-image", onclick && "clickable", isNikki && "card-tile-mask-nikki", isDark && "card-dark"].filter(Boolean).join(" ");
    const fixedAttr = `${onclick ? ` onclick="${onclick}"` : ""} class="${cls}"`;
    if (overlay) return `${overlay}${mask}<img src="${isNikki ? `./nncards/${t}b.png` : isDark ? `./darkcards/${t}b.png` : `./cards/${t}5z.png`}"${fixedAttr}>`;
    const skinDir = isCatMermaid && hasJPCard(id) ? cardskin : (cardskin === "majsoul" || isCatMermaid) && (hasJPCard(id) || name === "ij") ? "jpcards" : "cards";
    return `${mask}<img src="./${skinDir}/${t}${name}.png"${fixedAttr}>`;
}
function outputCardImage(tids, i, width, link) {
    const tile = typeof tids[i] === "object" ? tids[i] : { id: tids[i] };
    if (tile.rot && !link) return outputCardImageRotated(tile, width);
    const styleAttr = (width !== undefined && !isNaN(width)) ? ` style="width: ${width}%;"` : "";
    const maskCls = tile.mask ? ` tile-mask-${tile.mask}` : "";
    return `<div class="card-div${maskCls}"${styleAttr}>${link ? `<div class="card-overlay"></div>` : ""}${getCardHelperDiv(tile, width)}${getCardImage(tile, "", link ? `discard(${i})` : "")}</div>`;
}
function outputCardImageRotated(id, width) {
    const hasWidth = width !== undefined && !isNaN(width);
    const containerStyle = hasWidth ? ` style="width: ${(width * CARDSIZEWR) / CARDSIZEW}%;"` : "";
    const toTile = (x) => (typeof x === "object" ? x : { id: x });
    const rotCard = (x, styleAttr) => {
        const tile = toTile(x);
        const maskCls = tile.mask ? ` tile-mask-${tile.mask}` : "";
        return `<div class="card-div rotated-tile${maskCls}"${styleAttr}>${getCardHelperDiv(tile, width, undefined, "r")}${getCardImage(tile, "r")}</div>`;
    };
    if (Array.isArray(id) && id.length > 1) {
        const innerStyle = hasWidth ? ` style="width: 100%;"` : "";
        return `<div class="kong-container"${containerStyle}>${id.map((x) => rotCard(x, innerStyle)).join("")}</div>`;
    }
    return rotCard(Array.isArray(id) ? id[0] : id, containerStyle);
}
function getBackCardHtml(onclick = "") {
    const isDark = cardskin === "dark";
    const mask = isDark ? "" : `<img src="./cards/fb.png" class="card-tile-mask">`;
    const src = isDark ? "./darkcards/back.png" : "./cards/b.png";
    const cls = ["card-fixed-image", onclick && "clickable", isDark && "card-dark"].filter(Boolean).join(" ");
    const clickAttr = onclick ? ` onclick="${onclick}"` : "";
    return `${mask}<img src="${src}"${clickAttr} class="${cls}">`;
}
function outputCardImageBack(width) {
    const styleAttr = (width !== undefined && !isNaN(width)) ? ` style="width: ${width}%;"` : "";
    return `<div class="card-div"${styleAttr}>${getBackCardHtml()}</div>`;
}
function outputCardImageEmpty(width) {
    if (width !== undefined && !isNaN(width)) return `<div class="card-div" style="width: ${width / 5}%;"></div>`;
    return `<div class="card-div card-padding"></div>`;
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
// 依立牌與副露實際佔寬換算等價張數（含每組 0.2 空隙與橫置牌寬比；加槓雙牌疊放計一橫置寬）
function getHandEquivCount(tids, sids) {
    let total = tids.length;
    const rotRatio = CARDSIZEWR / CARDSIZEW;
    for (const s of sids) {
        total += 0.2;
        const t = getUnifiedType(s);
        if (t % 4 === 0) total += s.length;
        else {
            const seq = isSeq(s.map((a) => a.id).sort((a, b) => a - b));
            const kakan = !seq && t > 3 && s.length >= 2;
            total += s.length - (kakan ? 2 : 1) + rotRatio;
        }
    }
    return total;
}
function getHandCardWidth(cnt, bonus) {
    const isMobile = isMobileLayout();
    let width = isMobile ? 7 : 5;
    const max_card = isMobile ? 25.5 : 35;
    if (cnt >= max_card) width = 100 / max_card;
    else if (cnt >= 100 / width) width = 100 / cnt;
    if (bonus === 1) width *= 0.5;
    if (bonus === 2 && !isMobile) width *= 0.5;
    return width;
}
function tilesImage(tids, bonus, totalCnt = tids.length) {
    let output = "";
    const width = getHandCardWidth(totalCnt, bonus);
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
function subtilesImage(sids, totalCnt) {
    let output = "";
    const width = getHandCardWidth(totalCnt);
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
    return `<div class="card-div" style="width: ${width}${unit};"><div class="card-overlay"></div>${getBackCardHtml(`removeInput(${i}, ${j}, 0)`)}</div>`;
}
function inputCardImageEmpty(width, unit) {
    return `<div class="card-div" style="width: ${width / 5}${unit};"></div>`;
}
function drawInputCards() {
    ipids = splitTiles(document.getElementById("inputText").value);
    const div = document.getElementById("input-pic");
    const bonusd = document.getElementById("input-pic-bonus");
    const dorap = document.getElementById("input-pic-dorap");
    const urap = document.getElementById("input-pic-urap");
    let output = "";
    let width = 400 / 14;
    let slotW = width;
    let height = (400 * CARDSIZEHRR) / 14 / CARDSIZEW;
    let unit = "px";
    if (isMobileLayout()) {
        const cs = getComputedStyle(div);
        const innerW = Math.max(0, div.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight));
        width = innerW / 20;
        height = (innerW * CARDSIZEHRR) / 20 / CARDSIZEW;
        const doraCs = getComputedStyle(dorap);
        const doraInner = Math.max(0, dorap.clientWidth - parseFloat(doraCs.paddingLeft) - parseFloat(doraCs.paddingRight));
        slotW = doraInner ? Math.min(24, Math.max(16, Math.floor(doraInner / 5))) : width;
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
                else output += inputCardImage(sids[i], j, i, width, unit);
            output += `</div>`;
        }
    }
    div.style.setProperty("--input-pic-h", `${height}${unit}`);
    div.innerHTML = output;
    output = "";
    const bids = ipids[2];
    for (let i = 0; i < bids.length; ++i) output += inputCardImage(bids, i, -2, slotW, unit);
    bonusd.innerHTML = output;
    if (bids.length === 0) bonusd.innerHTML = `<div class="card-div" style="width: ${slotW}${unit};"><img src="./cards/e.png" class="card-fixed-image"></div>`;
    output = "";
    const dorapids = ipids[3];
    for (let i = 0; i < dorapids.length; ++i) output += inputCardImage(dorapids, i, -3, slotW, unit);
    for (let i = dorapids.length; i < 5; ++i) output += inputCardImageBack(i, -3, slotW, unit);
    dorap.innerHTML = output;
    output = "";
    const urapids = ipids[4];
    for (let i = 0; i < urapids.length; ++i) output += inputCardImage(urapids, i, -4, slotW, unit);
    for (let i = urapids.length; i < 5; ++i) output += inputCardImageBack(i, -4, slotW, unit);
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
    if (cmd.honba !== undefined) s += "@" + cmd.honba;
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
function canHoverPreview() {
    return window.matchMedia("(hover: hover)").matches;
}
function hoverSubtileInput(btn, t, isHover) {
    const allClasses = ["hover-preview-meld", "hover-preview-transfer"];
    document.querySelectorAll("#input-pic .removable-tile").forEach((tile) => {
        tile.classList.remove(...allClasses);
    });
    document.querySelectorAll("#input-pic .ghost-tile").forEach((g) => g.remove());
    if (!isHover || !canHoverPreview()) return;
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
    if (!isHover || !canHoverPreview()) return;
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
    if (!isHover || !canHoverPreview()) return;
    if (btn && btn.disabled) return; // 如果按鈕處於禁用狀態，不執行任何效果
    targets.forEach((tile) => {
        tile.classList.add("backspace-hover");
    });
}
function hoverSortInput(btn, isHover) {
    document.querySelectorAll("#input-pic .removable-tile").forEach((tile) => {
        tile.classList.remove("hover-preview-sort");
    });
    if (!isHover || !canHoverPreview()) return;
    if (btn && btn.disabled) return; // 如果按鈕處於禁用狀態，不執行任何效果
    document.querySelectorAll("#input-pic .removable-tile").forEach((tile) => {
        tile.classList.add("hover-preview-sort");
    });
}
// Score workers
const SCORE_WORKER_CONFIGS = {
    gb: { id: "output-score-gb", briefId: "brief-output-score-gb", timeId: "time-output-score-gb", clearFold: true },
    jp: {
        id: "output-score-jp",
        briefId: "brief-output-score-jp",
        timeId: "time-output-score-jp",
        reset: () => {
            sf(() => (document.getElementById("voice-button-jp").disabled = true));
            if (currentAudioController) (currentAudioController.abort(), (currentAudioController = null));
        }
    },
    sc: { id: "output-score-sc", briefId: "brief-output-score-sc", timeId: "time-output-score-sc", clearFold: true },
    tw: { id: "output-score-tw", briefId: "brief-output-score-tw", timeId: "time-output-score-tw", clearFold: true }
};
const scoreWorkers = { gb: null, jp: null, sc: null, tw: null };
const scoreWorkerInfos = { gb: undefined, jp: undefined, sc: undefined, tw: undefined };
const scoreUpdaters = Object.fromEntries(
    Object.entries(SCORE_WORKER_CONFIGS).map(([m, c]) => [m, {
        out: debounce((payload) => applyResultToElement(c.id, payload), ui_debounce_delay, ui_debounce_delay),
        brief: debounce((payload) => applyResultToElement(c.briefId, payload), ui_debounce_delay, ui_debounce_delay)
    }])
);
let JPResult = [];
function handleScoreWorkerMessage(timeId, updateOut, updateBrief, e, onDone) {
    if ("debug" in e.data) {
        const dbg = e.data.debug;
        setTimeOutputState(timeId, dbg.calculating ? { type: "calculating" } : { type: "progress", ...dbg });
        if (e.data.data) updateOut(e.data.data);
        return false;
    }
    updateOut.immediate(e.data.result.data);
    updateBrief.immediate(e.data.result.data);
    if (onDone) onDone(e.data.result);
    setTimeOutputState(timeId, { type: "used", ms: e.data.time });
    return true;
}
function resetScoreWorkerUI(mode, stateType) {
    const cfg = SCORE_WORKER_CONFIGS[mode];
    const upd = scoreUpdaters[mode];
    if (scoreWorkers[mode]) {
        scoreWorkers[mode].terminate();
        scoreWorkers[mode] = null;
    }
    if (stateType === "calculating" && cfg.clearFold) clearResultFold(cfg.id);
    if (stateType === "ready") {
        upd.out.immediate("");
        upd.brief.immediate("");
    } else {
        upd.out("");
        upd.brief("");
    }
    if (cfg.reset) cfg.reset();
    setTimeOutputState(cfg.timeId, { type: stateType });
}
function runScoreWorker(mode, tabIdx, payload, onDone) {
    trackMahjongEngage(`score:${mode === "jp" && payload.setting?.[49] ? "jp3" : mode}`);
    updateScoreTabUser(tabIdx);
    resetScoreWorkerUI(mode, "calculating");
    const cfg = SCORE_WORKER_CONFIGS[mode];
    const upd = scoreUpdaters[mode];
    const w = (scoreWorkers[mode] = new Worker("mahjong-worker.js?v=202701022359"));
    w.onmessage = function (e) {
        if (handleScoreWorkerMessage(cfg.timeId, upd.out, upd.brief, e, onDone)) {
            w.terminate();
            scoreWorkers[mode] = null;
        }
    };
    w.postMessage({ task: `${mode}-score`, aids, tiles, subtiles, substeps: scoreWorkerInfos[mode], ...payload });
}
function processGBScore() {
    const gw = Number(document.querySelector('input[name="score-gb-global-wind"]:checked').value);
    const mw = Number(document.querySelector('input[name="score-gb-local-wind"]:checked').value);
    let wt = Number(document.querySelector('input[name="score-gb-wintype"]:checked')?.value ?? 0);
    let info = Array.from(document.querySelectorAll('input[name="score-gb-wininfo"]:checked')).map((x) => Number(x.value));
    if (document.querySelector('input[name="score-gb-dealer"]:checked')) info.push(-1);
    const rule = loadActiveRule("gb");
    const wintMode = parseRuleRadioVal(document.querySelector('input[name="score-gb-setting-16"]:checked')?.value ?? "0", 75);
    runScoreWorker("gb", 0, { gw, mw, wt, info, setting: rule.setting, fans: rule.fans, wintMode });
}
function getJPScoreSubsteps(is3p) {
    const src = worker_substeps[is3p ? 4 : 1];
    if (!src) return scoreWorkerInfos.jp;
    const s = src.slice();
    if (worker_substeps[0] === -1 && (!is3p || (tiles.slice(1, 8).every((c) => c === 0) && aids[1].every((m) => m.every((t) => t.id < 1 || t.id > 7))))) s[0] = -1;
    return s;
}
function processJPScore() {
    const gw = Number(document.querySelector('input[name="score-jp-global-wind"]:checked').value);
    const mw = Number(document.querySelector('input[name="score-jp-local-wind"]:checked').value);
    const wt = Number(document.querySelector('input[name="score-jp-wintype"]:checked').value);
    const info = Array.from(document.querySelectorAll('input[name="score-jp-wininfo"]:checked')).map((x) => Number(x.value));
    const rule = loadActiveRule("jp");
    const wintMode = parseRuleRadioVal(document.querySelector('input[name="score-jp-setting-25"]:checked')?.value ?? "0", 61);
    const honba = Math.max(0, parseInt(document.getElementById("score-jp-honba").value, 10) || 0);
    scoreWorkerInfos.jp = getJPScoreSubsteps(Boolean(rule.setting[49]));
    runScoreWorker(
        "jp",
        1,
        { gw, mw, wt, info, setting: rule.setting, fan0: rule.fan0, fan1: rule.fan1, fus: rule.fus, cap: rule.cap, wintMode, honba },
        (res) => {
            JPResult = res.audio;
            if (JPResult) sf(() => (document.getElementById("voice-button-jp").disabled = false));
        }
    );
}
function processSCScore() {
    const wt = Number(document.querySelector('input[name="score-sc-wintype"]:checked').value);
    const info = Array.from(document.querySelectorAll('input[name="score-sc-wininfo"]:checked')).map((x) => Number(x.value));
    if (document.querySelector('input[name="score-sc-dealer"]:checked')) info.push(-1);
    const rule = loadActiveRule("sc");
    runScoreWorker("sc", 3, { wt, info, setting: rule.setting, fans: rule.fans });
}
function processTWScore() {
    const gw = Number(document.querySelector('input[name="score-tw-global-wind"]:checked').value);
    const mw = Number(document.querySelector('input[name="score-tw-local-wind"]:checked').value);
    const wt = Number(document.querySelector('input[name="score-tw-wintype"]:checked').value);
    const info = Array.from(document.querySelectorAll('input[name="score-tw-wininfo"]:checked')).map((x) => Number(x.value));
    if (document.querySelector('input[name="score-tw-dealer"]:checked')) info.push(1);
    const renchan = Math.max(0, parseInt(document.getElementById("score-tw-renchan").value, 10) || 0);
    const rule = loadActiveRule("tw");
    const wintMode = Number(document.querySelector('input[name="score-tw-wintmode"]:checked').value);
    runScoreWorker("tw", 4, { gw, mw, wt, info, setting: rule.setting, fans: rule.fans, wintMode, renchan });
}
function getFixedImage(div) {
    return div.querySelector(".card-fixed-image");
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
function createCardHelperSpan(idx, type = "") {
    const displayNumber = HelperArray[idx];
    const numberSpan = document.createElement("span");
    numberSpan.className = type === "r" ? "card-helper-r" : "card-helper";
    if (useRightHelper(idx)) numberSpan.className += " card-helper-right";
    numberSpan.textContent = displayNumber ?? "";
    return numberSpan;
}
function syncCardHelpers(root = document) {
    if (!useHelper()) {
        root.querySelectorAll(".card-helper, .card-helper-r").forEach((el) => el.remove());
        return;
    }
    root.querySelectorAll(".card-div").forEach((div) => {
        if (div.querySelector(".card-helper, .card-helper-r")) return;
        const img = getNamedImage(div);
        if (!img) return;
        const { idx } = getImageId(img, true);
        if (idx.id === undefined) return;
        const type = div.classList.contains("rotated-tile") ? "r" : "";
        div.prepend(createCardHelperSpan(idx.id, type));
    });
}
function adjustButtonsFontSize() {
    const baseBtn = document.getElementById("subkey_chi");
    if (!baseBtn || !baseBtn.clientHeight) return;
    const targetHeight = baseBtn.clientHeight;
    const mobile = isMobileLayout();
    const dorap = document.getElementById("input-pic-dorap");
    const extraMaxH = Math.max(targetHeight, mobile ? dorap.offsetHeight : dorap.offsetHeight - 10);
    for (const btn of document.getElementsByClassName("subkey-button")) {
        btn.style.fontSize = "";
        btn.style.height = "";
        if (btn === baseBtn || (!mobile && btn.classList.contains("kb-calc-btn"))) continue;
        const isExtra = btn.classList.contains("kb-extra-btn");
        const maxH = isExtra ? extraMaxH : targetHeight;
        let fontSize = parseFloat(window.getComputedStyle(btn).fontSize);
        btn.style.fontSize = fontSize + "px";
        if (isExtra) btn.style.height = maxH + "px";
        while ((btn.scrollHeight > maxH || btn.scrollWidth > btn.clientWidth) && fontSize > 8) {
            btn.style.fontSize = --fontSize + "px";
        }
        btn.style.height = isExtra ? "" : targetHeight + "px";
    }
    if (useHelper()) {
        const boardInput = document.getElementById("boardInput");
        syncCardHelpers(boardInput);
        boardInput.querySelectorAll(".input-card-button").forEach((div) => {
            const numberSpan = div.querySelector("span.card-helper");
            if (numberSpan) numberSpan.style.fontSize = `${getCardHelperFontSize(div.offsetWidth, "px")}px`;
        });
    }
}
const CALC_ROUTES = {
    cn: ["mahjong.html", "/"],
    tw: ["mahjong-tw.html", "/tw"],
    hk: ["mahjong-hk.html", "/hk"],
    ja: ["mahjong-ja.html", "/jp"],
    en: ["mahjong-en.html", "/en"]
};
const isProxyHost = () => /^(?:mahjong|mj)\.(?:sanbaiman|sheauhaw)\.com$/i.test(window.location.hostname || "");
const APP_LANG_ALIASES = {
    zh: "cn", cn: "cn", sg: "cn",
    tw: "tw",
    hk: "hk", mo: "hk",
    jp: "ja", ja: "ja",
    en: "en", kr: "en", eu: "en", us: "en", vn: "en", uk: "en"
};
function normalizeAppLang(raw) {
    if (!raw) return null;
    const v = String(raw).trim().toLowerCase();
    if (APP_LANG_ALIASES[v]) return APP_LANG_ALIASES[v];
    if (v.startsWith("zh-tw") || v.startsWith("zh-hant")) return "tw";
    if (v.startsWith("zh-hk") || v.startsWith("zh-mo")) return "hk";
    if (v.startsWith("zh")) return "cn";
    if (v.startsWith("ja")) return "ja";
    if (v.startsWith("en")) return "en";
    return null;
}
function getUrlAppLang() {
    return normalizeAppLang(new URLSearchParams(window.location.search).get("lang"));
}
function getInitialAppLang(defaultLang = "cn") {
    return getUrlAppLang() || normalizeAppLang(localStorage.getItem("mahjong-lang")) || normalizeAppLang(defaultLang) || "cn";
}
function updateAppUrlParams(updates = {}) {
    const url = new URL(window.location.href);
    Object.entries(updates).forEach(([k, v]) => {
        if (v === null || v === undefined || v === "") url.searchParams.delete(k);
        else url.searchParams.set(k, v);
    });
    window.history.replaceState({}, "", url.toString());
}
function getCalcPageUrl(curLang = lang, hand = null) {
    const norm = normalizeAppLang(curLang) || "cn";
    const base = (CALC_ROUTES[norm] || CALC_ROUTES.cn)[isProxyHost() ? 1 : 0];
    return hand ? `${base}${base.includes("?") ? "&" : "?"}hand=${encodeURIComponent(hand)}` : base;
}
function getRulePageUrl(curLang = lang, rule = null) {
    const norm = normalizeAppLang(curLang) || "cn";
    const base = isProxyHost() ? "/rule" : "rule.html";
    return `${base}?lang=${norm}${rule ? `&rule=${rule}` : ""}`;
}
function getSkinPageUrl(curLang = lang) {
    const norm = normalizeAppLang(curLang) || "cn";
    const base = isProxyHost() ? "/skin" : "skin.html";
    return `${base}?lang=${norm}`;
}
function getChangelogPageUrl(curLang = lang) {
    const norm = normalizeAppLang(curLang) || "cn";
    return `changelog.html?lang=${norm}`;
}
const APP_HTML_LANG_MAP = {
    cn: "zh-CN",
    tw: "zh-TW",
    hk: "zh-HK",
    ja: "ja-JP",
    en: "en-US"
};
function syncCrossPageLinks(curLang = lang) {
    const norm = normalizeAppLang(curLang) || "cn";
    const simBase = isProxyHost() ? "/tenhou" : "tenhou.html";
    document.querySelectorAll(".link-to-calc").forEach((el) => el.setAttribute("href", getCalcPageUrl(norm)));
    document.querySelectorAll(".link-to-sim").forEach((el) => el.setAttribute("href", `${simBase}?lang=${norm}`));
    document.querySelectorAll(".link-to-rule").forEach((el) => el.setAttribute("href", getRulePageUrl(norm, el.dataset.rule)));
    document.querySelectorAll(".link-to-skin").forEach((el) => el.setAttribute("href", getSkinPageUrl(norm)));
    document.querySelectorAll(".link-to-changelog").forEach((el) => el.setAttribute("href", getChangelogPageUrl(norm)));
    const langLinks = document.querySelectorAll(".lang-group a:not(.lang-btn):not(.active)");
    if (langLinks.length) {
        const search = getCalcSearch(aids ? document.getElementById("inputText")?.value : undefined);
        langLinks.forEach((a) => {
            const t = normalizeAppLang(a.getAttribute("lang"));
            if (t) a.setAttribute("href", `${getCalcPageUrl(t)}${search}`);
        });
    }
}
function applyAppLanguage(rawLang, { updateUrl = true, syncSkin = true, onApplied = null } = {}) {
    const norm = normalizeAppLang(rawLang) || "cn";
    window.lang = norm;
    localStorage.setItem("mahjong-lang", norm);
    if (updateUrl) {
        updateAppUrlParams({ lang: norm });
    }
    setLoc(norm);
    replacei18n(document, norm);
    document.documentElement.lang = APP_HTML_LANG_MAP[norm] || "zh-CN";
    document.querySelectorAll(".lang-group .lang-btn").forEach((btn) => {
        btn.classList.toggle("active", btn.getAttribute("data-lang") === norm);
    });
    syncCrossPageLinks(norm);
    if (syncSkin) {
        syncCardSkinSelect(cardskin);
    }
    if (typeof onApplied === "function") {
        onApplied(norm);
    }
    return norm;
}
function bindLangButtons(onSelect) {
    document.querySelectorAll(".lang-group .lang-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            const nextLang = btn.getAttribute("data-lang");
            if (!nextLang) return;
            if (typeof onSelect === "function") onSelect(nextLang, btn);
            else applyAppLanguage(nextLang, { updateUrl: true });
        });
    });
}
function addReferenceMark() {
    document.querySelectorAll(".reference-sup:not([data-static-ref])").forEach((sup) => sup.remove());
    const ref = document.querySelectorAll("[title]:not(.reference-sup):not([data-no-ref]), [data-title-ref]:not(.reference-sup):not([data-no-ref])");
    const box = document.getElementById("title-box");
    if (!box) return;
    let notes = [];
    const titleMap = new Map();
    ref.forEach((e) => {
        const refId = e.getAttribute("data-title-ref");
        const target = refId && document.getElementById(refId);
        let t = target
            ? (target.dataset.origTitle || target.getAttribute("title"))
            : (e.dataset.origTitle || e.getAttribute("title"));
        if (t && !target && !e.dataset.origTitle) e.dataset.origTitle = t;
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
        e.setAttribute("title", stripHtml(t));
    });
    box.innerHTML = notes.join("<br/>");
    const details = box.closest("details");
    if (details && isMobileLayout()) details.open = true;
}
function openRuleComparison() {
    const d = document.getElementById("rule-comparison-title")?.closest("details");
    if (d) d.open = true;
}
const referenceTableCache = new Map();
let referenceTableRequestToken = 0;
async function loadReferenceTable(targetLang = lang) {
    const norm = normalizeAppLang(targetLang) || "cn";
    const wrappers = document.querySelectorAll(".reference-table-wrapper");
    if (!wrappers.length) return;
    const token = ++referenceTableRequestToken;
    const render = (html) => {
        if (token !== referenceTableRequestToken) return;
        wrappers.forEach((wrapper) => {
            wrapper.innerHTML = html;
            replacei18n(wrapper);
        });
    };
    if (referenceTableCache.has(norm)) {
        render(referenceTableCache.get(norm));
        return;
    }
    try {
        const res = await fetch(`reference-table-${norm}.html?v=202701022359`);
        if (!res.ok) return;
        const html = await res.text();
        referenceTableCache.set(norm, html);
        render(html);
    } catch (e) {
        console.error("Failed to load reference table:", e);
    }
}
const resolveI18nStr = (str) => {
    if (typeof str !== "string" || (str.indexOf("{") === -1 && str.indexOf("$") === -1)) return str;
    return str.replace(/(\$)?\{([A-Za-z0-9_]+)(?::(lower))?\}/g, (match, prefix, refKey, mod) => {
        const val = loc[refKey];
        if (val === undefined) return match;
        return mod === "lower" ? val.toLowerCase() : val;
    });
};
const stripHtml = (s) => (s || "").replace(/<[^>]*>/g, "");
const resolveI18nText = (key, count) => stripHtml(resolveI18nStr(count === undefined ? loc[key] : formatUnit(key, count)));
function translateNode(el) {
    const key = el.getAttribute("data-i18n");
    const countFor = el.getAttribute("data-i18n-count-for");
    const countAttr = countFor ? document.getElementById(countFor)?.value : el.getAttribute("data-i18n-count");
    let text = countAttr !== null && countAttr !== undefined && countAttr !== "" ? formatUnit(key, countAttr) : loc[key];
    if (typeof text !== "string") return;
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
    const hasRefBox = Boolean(document.getElementById("title-box"));
    ["title", "placeholder", "aria-label"].forEach((attr) => {
        root.querySelectorAll(`[data-i18n-${attr}]`).forEach((el) => {
            const key = el.getAttribute(`data-i18n-${attr}`);
            if (!loc[key]) return;
            const resolved = resolveI18nStr(loc[key]);
            if (attr === "title" && hasRefBox && !el.hasAttribute("data-no-ref")) {
                delete el.dataset.origTitle;
                el.setAttribute("title", resolved);
            } else {
                el.setAttribute(attr, stripHtml(resolved));
            }
        });
    });
}
function bindTablistKeys(container, selector, onSelect) {
    container.addEventListener("keydown", (e) => {
        if (e.key !== "ArrowLeft" && e.key !== "ArrowRight" && e.key !== "Home" && e.key !== "End") return;
        const tabs = Array.from(container.querySelectorAll(selector));
        if (tabs.length < 2) return;
        e.preventDefault();
        const cur = tabs.indexOf(document.activeElement);
        const next = e.key === "Home" ? 0 : e.key === "End" ? tabs.length - 1 : (cur + (e.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length;
        tabs[next].focus();
        onSelect(tabs[next], next);
    });
}
function switchKeyboardTab(idx) {
    const boardInput = document.getElementById("boardInput");
    boardInput.dataset.kbTab = String(idx);
    boardInput.querySelectorAll(".kb-tab").forEach((tab) => {
        const active = Number(tab.dataset.kbTab) === idx;
        tab.setAttribute("aria-selected", active ? "true" : "false");
        tab.tabIndex = active ? 0 : -1;
    });
    boardInput.querySelectorAll(".kb-pane").forEach((pane) => {
        pane.classList.toggle("is-active", Number(pane.dataset.kbPane) === idx);
    });
}
function initKeyboard() {
    const boardInput = document.getElementById("boardInput");
    boardInput.dataset.kbTab = "0";
    let id = 0, basicRows = "", extraRows = "";
    const btn = (tile, v) => `<div class="card-div input-card-button">${getCardImage(tile, "", `addInput(${v})`)}</div>`;
    [[9, 1], [9, 1], [9, 1], [7, 1], [8, 0], [9, 0]].forEach(([len, red], rowIdx) => {
        let cols = "", base = id;
        for (let i = 1; i <= len; i++, id++) cols += btn({ id }, id);
        if (red) cols += btn({ id: base + 4, sp: 1 }, `{ id: ${base + 4}, sp: 1 }`);
        const rowHtml = `\t\t\t\t<div class="input-row"><div></div>${cols}<div></div></div>\n`;
        if (rowIdx < 4) basicRows += rowHtml;
        else extraRows += rowHtml;
    });
    boardInput.innerHTML = `<div class="input-card-box"><div class="card-container" id="input-pic"></div></div>
<div class="input-keyboard">
	<div class="kb-header">
		<div class="kb-tabs" role="tablist">
			<button type="button" class="kb-tab" role="tab" id="kb-tab-0" aria-controls="kb-pane-0" aria-selected="true" tabindex="0" data-kb-tab="0" onclick="switchKeyboardTab(0)" data-i18n="kb_tab_basic">序数牌·字牌</button>
			<button type="button" class="kb-tab" role="tab" id="kb-tab-1" aria-controls="kb-pane-1" aria-selected="false" tabindex="-1" data-kb-tab="1" onclick="switchKeyboardTab(1)" data-i18n="kb_tab_extra">更多功能</button>
		</div>
		<button type="button" class="kb-hide-btn" onclick="toggleInput()" data-i18n-title="toggle_in_close" data-i18n-aria-label="toggle_in_close" data-no-ref title="关闭输入面板" aria-label="关闭输入面板"></button>
	</div>
	<div class="kb-panes">
		<div class="kb-pane is-active" id="kb-pane-0" role="tabpanel" aria-labelledby="kb-tab-0" data-kb-pane="0">
${basicRows}			<div class="kb-meld-row">
				<button type="button" onclick="subtileInput(0); hoverSubtileInput(this, 0, true)" onmouseenter="hoverSubtileInput(this, 0, true)" onmouseleave="hoverSubtileInput(this, 0, false)" class="subkey-button" id="subkey_chi" data-i18n="chi">吃</button>
				<button type="button" onclick="subtileInput(1); hoverSubtileInput(this, 1, true)" onmouseenter="hoverSubtileInput(this, 1, true)" onmouseleave="hoverSubtileInput(this, 1, false)" class="subkey-button enabled-no-flower" data-i18n="pong">碰</button>
				<button type="button" onclick="subtileInput(2, 1); hoverSubtileInput(this, 2, true)" onmouseenter="hoverSubtileInput(this, 2, true)" onmouseleave="hoverSubtileInput(this, 2, false)" class="subkey-button enabled-no-flower" data-i18n="kb_expose_kong">明杠</button>
				<button type="button" onclick="subtileInput(2, 5); hoverSubtileInput(this, 2, true)" onmouseenter="hoverSubtileInput(this, 2, true)" onmouseleave="hoverSubtileInput(this, 2, false)" class="subkey-button enabled-no-flower" data-i18n="kb_extend_kong">加杠</button>
				<button type="button" onclick="subtileInput(2, 0); hoverSubtileInput(this, 2, true)" onmouseenter="hoverSubtileInput(this, 2, true)" onmouseleave="hoverSubtileInput(this, 2, false)" class="subkey-button enabled-no-flower" data-i18n="kb_conceal_kong">暗杠</button>
			</div>
		</div>
		<div class="kb-pane" id="kb-pane-1" role="tabpanel" aria-labelledby="kb-tab-1" data-kb-pane="1">
${extraRows}			<div class="kb-extra-slots">
				<button type="button" onclick="subtileInput(3); hoverSubtileInput(this, 3, true)" onmouseenter="hoverSubtileInput(this, 3, true)" onmouseleave="hoverSubtileInput(this, 3, false)" class="subkey-button kb-extra-btn enable-no-empty" data-i18n="kb_bonus">补花</button>
				<div class="input-card-box"><div class="card-container" id="input-pic-bonus"></div></div>
				<button type="button" onclick="subtileInput(4); hoverSubtileInput(this, 4, true)" onmouseenter="hoverSubtileInput(this, 4, true)" onmouseleave="hoverSubtileInput(this, 4, false)" class="subkey-button kb-extra-btn enable-no-empty"><span><span data-i18n="JP_YAKUNAME_96"></span><span data-i18n="kb_indicate">指示</span></span></button>
				<div class="input-card-box"><div class="card-container" id="input-pic-dorap"></div></div>
				<button type="button" onclick="subtileInput(5); hoverSubtileInput(this, 5, true)" onmouseenter="hoverSubtileInput(this, 5, true)" onmouseleave="hoverSubtileInput(this, 5, false)" class="subkey-button kb-extra-btn enable-no-empty"><span><span data-i18n="JP_YAKUNAME_97"></span><span data-i18n="kb_indicate">指示</span></span></button>
				<div class="input-card-box"><div class="card-container" id="input-pic-urap"></div></div>
			</div>
		</div>
	</div>
	<div class="kb-edit-row">
		<button type="button" onclick="clearInput(); hoverClearInput(this, true)" onmouseenter="hoverClearInput(this, true)" onmouseleave="hoverClearInput(this, false)" class="subkey-button" data-i18n="kb_clear">清空</button>
		<button type="button" onclick="sortInput(); hoverSortInput(this, true)" onmouseenter="hoverSortInput(this, true)" onmouseleave="hoverSortInput(this, false)" class="subkey-button" data-i18n="kb_sort">理牌</button>
		<button type="button" onclick="removeInput(ipids[0].length - 1, -1); hoverDeleteInput(this, true)" onmouseenter="hoverDeleteInput(this, true)" onmouseleave="hoverDeleteInput(this, false)" class="subkey-button enable-no-empty" data-i18n="kb_delete">退格</button>
		<button type="button" onclick="processInput(); revealResults()" class="subkey-button kb-calc-btn" data-i18n="kb_calc">计算</button>
	</div>
</div>`;
    bindTablistKeys(boardInput.querySelector(".kb-tabs"), ".kb-tab", (tab) => switchKeyboardTab(Number(tab.dataset.kbTab)));
}
const gboverlays = new Set(["card-img-overlay", "card-img-overlay-r", "card-tile-mask"]);
function syncCustomSelect(select, value) {
    if (!select || value === undefined || value === null) return;
    const valStr = String(value);
    const trigger = select.querySelector(".select-trigger");
    select.dataset.value = valStr;
    let matched = false;
    select.querySelectorAll(".select-option").forEach((opt) => {
        const isSelected = opt.getAttribute("data-value") === valStr;
        opt.classList.toggle("selected", isSelected);
        if (isSelected) {
            matched = true;
            if (trigger) trigger.textContent = opt.textContent;
        }
    });
    if (!matched && trigger) trigger.textContent = valStr;
}
function syncCardSkinSelect(skin = cardskin) {
    const select = document.querySelector(".custom-select:not([data-select-role])");
    syncCustomSelect(select, skin);
    if (!select) return;
    const key = CARDSKIN_I18N_KEYS[skin];
    const trigger = select.querySelector(".select-trigger");
    if (key && trigger && loc?.[key]) trigger.textContent = loc[key];
}
function updateCardSkin(skin) {
    const norm = normalizeCardSkin(skin);
    if (norm) localStorage.setItem("cardskin", (cardskin = norm));
    syncCardSkinSelect(cardskin);
    const divs = document.querySelectorAll(".card-div");
    divs.forEach((div) => {
        if (div.closest("[data-skin-preview]")) return;
        const fixedImg = getFixedImage(div);
        if (!fixedImg) return;
        const i = getNamedImage(div);
        let { idx, type } = getImageId(i, true);
        const isBack = idx.id === undefined && /\/(b|back)\.png$/.test(fixedImg.getAttribute("src") || "");
        if (idx.id === undefined && !isBack) return;
        if (!isBack && div.querySelector("img.card-img-overlay-r")) type = "r";
        const onclick = fixedImg.getAttribute("onclick");
        const imgs = div.querySelectorAll(":scope > *");
        imgs.forEach((img) => {
            if (Array.from(img.classList).some((cls) => gboverlays.has(cls))) div.removeChild(img);
        });
        div.removeChild(fixedImg);
        const tmpdiv = document.createElement("div");
        tmpdiv.innerHTML = isBack ? getBackCardHtml(onclick ?? "") : getCardImage(idx, type, onclick ?? "");
        while (tmpdiv.firstChild) div.appendChild(tmpdiv.firstChild);
        if (!isBack) {
            div.querySelectorAll("[class*='card-helper']").forEach((span) => {
                span.classList.toggle("card-helper-right", useRightHelper(idx.id));
            });
        }
    });
    if (typeof document.dispatchEvent === "function") {
        document.dispatchEvent(new CustomEvent("cardskinchange", { detail: { skin: cardskin } }));
    }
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
    const syncCount = () => document.querySelectorAll(`[data-i18n-count-for="${key}"]`).forEach(translateNode);
    const s = st.getItem(key);
    if (s !== null) (e.value = s, syncCount());
    e.addEventListener("input", syncCount);
    e.addEventListener("change", () => (st.setItem(key, e.value), syncCount()));
    for (let i = 0; i < document_scores_ids.length; ++i) if (key.startsWith(document_scores_ids[i])) e.addEventListener("change", (ev) => { if (ev.isTrusted) updateScoreTabUser(i); });
}
function loadGBStorage() {
    loadRadio("score-gb-setting-16");
    loadRadio("score-gb-global-wind", sessionStorage);
    loadRadio("score-gb-local-wind", sessionStorage);
    loadRadio("score-gb-wintype", sessionStorage);
    loadCheckbox("score-gb-dealer", sessionStorage);
    loadCheckbox("score-gb-wininfo", sessionStorage);
}
function loadJPStorage() {
    loadRadio("score-jp-setting-25");
    loadInputbox("score-jp-voice-char");
    loadRadio("score-jp-global-wind", sessionStorage);
    loadRadio("score-jp-local-wind", sessionStorage);
    loadRadio("score-jp-wintype", sessionStorage);
    loadInputbox("score-jp-honba", sessionStorage);
    loadCheckbox("score-jp-wininfo", sessionStorage);
}
function loadSCStorage() {
    loadRadio("score-sc-wintype", sessionStorage);
    loadCheckbox("score-sc-dealer", sessionStorage);
    loadCheckbox("score-sc-wininfo", sessionStorage);
}
function loadTWStorage() {
    loadRadio("score-tw-wintmode");
    loadRadio("score-tw-global-wind", sessionStorage);
    loadRadio("score-tw-local-wind", sessionStorage);
    loadRadio("score-tw-wintype", sessionStorage);
    loadCheckbox("score-tw-dealer", sessionStorage);
    loadInputbox("score-tw-renchan", sessionStorage);
    loadCheckbox("score-tw-wininfo", sessionStorage);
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
            if (!opt.hasAttribute("data-value")) return;
            opt.addEventListener("click", (e) => {
                e.stopPropagation();
                const value = opt.getAttribute("data-value");
                if (select.hasAttribute("data-select-role")) {
                    syncCustomSelect(select, value);
                    select.dispatchEvent(new CustomEvent("change", { detail: { value }, bubbles: true }));
                } else {
                    updateCardSkin(value);
                    if (getUrlCardSkin() && getUrlCardSkin() !== value) updateAppUrlParams({ skin: null });
                }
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
    const urlLang = getUrlAppLang();
    if (urlLang && urlLang !== lang) {
        langRedirecting = true;
        window.location.replace(`${getCalcPageUrl(urlLang)}${getCalcSearch()}`);
        return;
    }
    initThemeSwitcher();
    initCustomSelects();
    updateCardSkin(getInitialCardSkin());
    localStorage.setItem("mahjong-lang", lang);
    syncCrossPageLinks(lang);
    loadReferenceTable(lang);
    switchStepTab(Number(localStorage.getItem("steptab")), true);
    scoretab_usr = Number(localStorage.getItem("scoretab_usr") ?? -1);
    resultViewUsr = localStorage.getItem("result_view_usr") || "";
    syncResultViewUI(scoretab !== -1);
    loadGBStorage();
    loadJPStorage();
    loadSCStorage();
    loadTWStorage();
    for (const name of ["step-gb-types", "step-jp-types", "step-tw-types", "step-sc-types"]) loadCheckbox(name);
    const jpSw = document.getElementById("mySwitch");
    if (jpSw) {
        const is4P = localStorage.getItem("step_jp_3p") !== "1";
        syncSwitchBtn(jpSw, is4P, jpSw.dataset.on, jpSw.dataset.off);
        switchJP34(is4P);
    }
    twNicoDisjoint = localStorage.getItem("tw_nico_disjoint") === "1";
    const nicoSw = document.getElementById("twNicoDupSwitch");
    if (nicoSw) {
        syncSwitchBtn(nicoSw, !twNicoDisjoint, nicoSw.dataset.on, nicoSw.dataset.off);
        getStepMask(3);
    }
    syncMainPageControlsFromRuleJson();
}
const RULE_STORAGE_PREFIX = "rule-active-";
const RULE_CUSTOM_PREFIX = "rule-custom-";
const RULE_DATA_KEYS = {
    gb: ["setting", "fans"],
    jp: ["setting", "fan0", "fan1", "fus", "cap"],
    sc: ["setting", "fans"],
    tw: ["setting", "fans"]
};
// prettier-ignore
const DEFAULT_GB_FANS = [undefined, 88, 88, 88, 88, 88, 88, 88, 64, 64, 64, 64, 64, 64, 48, 48, 32, 32, 32, 24, 24, 24, 24, 24, 24, 24, 24, 24, 16, 16, 16, 16, 16, 16, 12, 12, 12, 12, 12, 8, 8, 8, 8, 8, 8, 8, 8, 8, 6, 6, 6, 6, 6, 6, 6, 4, 4, 4, 4, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0.01, 5, undefined, 0, 0, 0, 8, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
// prettier-ignore
const DEFAULT_JP_FAN0 = [0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 3, 3, 3, 5, 6, -1, -1, -1, -2, -1, -2, -1, -1, -2, -2, -1, -1, -1, -1, -1, -2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0];
// prettier-ignore
const DEFAULT_JP_FAN1 = [0, 1, 0, 1, 1, 1, 1, 1, 1, 1, 0, 0, 1, 1, 1, 1, 2, 0, 2, 1, 2, 1, 2, 2, 1, 2, 2, 2, 2, 0, 5, 5, -1, -1, -1, -2, 0, 0, -1, -1, 0, -2, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0];
// 判定与和牌逻辑上强制门前清的立直麻将役种（副露番数恒为 0）
const JP_CONCEALED_ONLY_YAKUS = [2, 17, 36, 37, 40, 46, 47, 54, 55, 56, 57, 58, 59];
const JP_CONCEALED_ONLY_SET = new Set(JP_CONCEALED_ONLY_YAKUS);
function sanitizeJPConcealedOpenFans(rule) {
    for (const id of JP_CONCEALED_ONLY_YAKUS) rule.fan1[id] = 0;
    return rule;
}
const DEFAULT_JP_FUS = [2, 4, 4, 8, 8, 16, 16, 32, 20, 30, 25, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 20, 0];
const DEFAULT_JP_CAP = {
    baseHan: 2,
    yakumanHan: 0,
    tiers: [
        [5, 2000, 2000],
        [6, 0, 3000],
        [8, 0, 4000],
        [11, 0, 6000],
        [13, 0, 8000]
    ],
    yakumanBase: 8000
};
function cloneJPCap(cap = DEFAULT_JP_CAP) {
    return {
        baseHan: cap.baseHan,
        yakumanHan: cap.yakumanHan,
        tiers: cap.tiers.map((row) => row.slice()),
        yakumanBase: cap.yakumanBase
    };
}
function deriveJPCapFromSetting(setting) {
    const cap = cloneJPCap(DEFAULT_JP_CAP);
    if (setting[7]) cap.tiers[0][1] = 1920;
    if (!setting[3]) cap.tiers[4] = [0, 0, 0];
    return cap;
}
const JP_ANCIENT_SCORES = [-1, -1, -1, -1, -1, -1, 1, 1, 5, 5, 5, 5, -1];
const DEFAULT_SC_FANS = [0, 2, 2, 0, 2, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 1];
// prettier-ignore
const DEFAULT_TW_FANS = [0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 4, 4, 4, 4, 5, 8, 8, 8, 8, 8, 8, 8, 16, 16, 16, 16, 0, 0, 0, 0, 0, 0, 0, 0, 0];
function buildGBKeepPatch(keep, overrides = {}) {
    const patch = { ...overrides };
    for (let i = 1; i < DEFAULT_GB_FANS.length; ++i) {
        if (DEFAULT_GB_FANS[i] !== undefined && !keep.has(i) && patch[i] === undefined) patch[i] = 0;
    }
    return patch;
}
const GB_NIKKI_TWOSUIT_KEEP = new Set([4, 5, 6, 8, 12, 17, 19, 22, 44, 45, 46, 47, 48, 63, 67, 74, 80, 81, 82, 86, 87, 88, 89]);
const GB_NIKKI_TWOSUIT_PATCH = buildGBKeepPatch(GB_NIKKI_TWOSUIT_KEEP, { 43: 1 });
const GB_WMO_PRIMARY_KEEP = new Set([19, 22, 28, 30, 31, 34, 36, 37, 38, 39, 41, 46, 47, 48, 49, 50, 51, 54, 56, 58, 59, 62, 64, 65, 66, 67, 74, 75, 76, 81]);
const GB_WMO_PRIMARY_PATCH = buildGBKeepPatch(GB_WMO_PRIMARY_KEEP);
const GB_DUP_DEFAULT_POS = [79, 82, 84, 85];
const GB_DUP_DEFAULT_NEG = [77, 78, 80, 81, 83];
// prettier-ignore
const GB_PRESETS = [
    [[5, 10, 1, 6, 7, 9, 11, 3, 2, 4, 32, 13, 14, 15, 16, 44, 17, 20, 21, 29, ...ArraySeq(65, 70), ...GB_DUP_DEFAULT_POS], [19, 41, 42, 43, 12, "31,1", "31,2", 33, 34, 35, 18, 22, 28, 38, 39, 59, ...GB_DUP_DEFAULT_NEG], [undefined, 0, 0, 0, 0, 0, 0, 0, 0, undefined, 0, 0, undefined, 0, 0, 0], [8, 8, undefined]], // MIL (0)
    [[19, 41, 42, 43, 5, 10, 1, 6, 7, 9, 11, 32, 13, 14, 15, 16, 44, 17, 20, 21, 22, 28, 29, ...ArraySeq(65, 70), ...GB_DUP_DEFAULT_POS], [3, 2, 4, 40, 8, 12, "31,1", "31,2", 33, 34, 35, 18, 38, 39, 45, 59, ...GB_DUP_DEFAULT_NEG], [undefined, 23, "24,1", 25, 0, undefined, "30,1", 0, 0, undefined, 0, 0, undefined, 0, 0, 0], [8, 8, undefined]], // WMO (1)
    [[5, 10, 1, 6, 7, 9, 3, 2, 4, 32, 38, ...ArraySeq(65, 70), ...GB_DUP_DEFAULT_POS], [19, 41, 42, 43, 11, 12, "31,1", "31,2", 33, 39, 59, ...GB_DUP_DEFAULT_NEG], [undefined, 0, 0, undefined, undefined, undefined, 0, 0, 0, undefined, 0, 0, undefined, 0, 0, 0], [8, 8, 88]], // JMSA (2)
    [[5, 10, 1, 6, 7, 9, 11, 3, 2, 4, 32, 13, 14, 15, 16, 44, 17, 20, 21, 29, 45, ...ArraySeq(65, 70), ...GB_DUP_DEFAULT_POS], [8, 19, 40, 41, 42, 43, 12, "31,1", "31,2", 33, 34, 35, 18, 22, 28, 38, 39, 47, 48, 49, 51, 53, 56, 57, 58, 59, 76, ...GB_DUP_DEFAULT_NEG], [undefined, 0, 0, 0, 0, 0, 0, 0, "46,3", "50,3", "52,4", "54,5", 0, 0, 0, "62,1"], [8, 8, undefined]], // Tziakcha (3)
    [[5, 10, 1, 6, 7, 8, 9, 11, 3, 2, 4, 15, 20, 21, 29, 32, 38, 45, 58, 59, 65, 66, 67, 71, 74, 76, 79, 82, 83, 84], [19, 41, 42, 43, 12, "31,1", "31,2", 33, 34, 35, 13, 14, 16, 44, 17, 18, 28, 39, 40, 47, 48, 49, 51, 53, 56, 57, 68, 69, 72, 73, 77, 78, 80, 81, 85], [undefined, 0, 0, undefined, 26, 0, 0, 0, "46,1", "50,1", "52,2", "54,1", 55, "60,1", "61,1", "62,1"], [0, 0, 88], { 3: 0, 20: 0, 34: 0, 35: 0, 58: 0, 60: 0, 90: 16, 91: 12 }], // Infinity Nikki (4)
    [[5, 10, 1, 6, 7, 8, 9, 11, 3, 2, 4, 15, 20, 21, 29, 32, 38, 45, 49, 58, 65, 66, 71, 74, 76], [19, 41, 42, 43, 12, "31,1", "31,2", 33, 34, 35, 13, 14, 16, 44, 17, 18, 28, 39, 40, 47, 48, 51, 53, 56, 57, 59, 67, 68, 69, 72, 73], [undefined, 0, "24,2", undefined, 26, 0, 0, 0, "46,1", "50,1", "52,2", "54,1", 55, 0, 0, "62,1"], [0, 0, 88], GB_NIKKI_TWOSUIT_PATCH], // Infinity Nikki Two-Suit (5)
    [[5, 10, 1, 3, 2, 4, 13, 14, 15, 16, 44, 17, 20, 21, 22, 28, 29, ...ArraySeq(65, 70), ...GB_DUP_DEFAULT_POS], [8, 12, 40, 45, 18, "31,1", "31,2", 33, 39, 47, 48, 49, 51, 53, 56, 57, 58, 59, ...GB_DUP_DEFAULT_NEG], [undefined, 23, undefined, undefined, 0, 27, "30,1", 0, undefined, 0, undefined, undefined, 55, 0, 0, 0], [8, 8, undefined], { 82: 5 }], // Nantonaku Chuugoku Mahjong (6)
    [[19, 41, 42, 43, 5, 10, 1, 6, 7, 9, 11, 3, 2, 4, 32, 13, 14, 15, 16, 44, 17, 20, 21, 22, 28, 29, ...ArraySeq(65, 70), ...GB_DUP_DEFAULT_POS], [40, 8, 12, "31,1", "31,2", 33, 34, 35, 18, 38, 39, 45, 59, ...GB_DUP_DEFAULT_NEG], [undefined, 23, "24,1", undefined, 0, undefined, 0, 0, 0, undefined, 0, 0, undefined, 0, 0, 0], [8, 8, undefined]], // EMA (7)
    [[19, 41, 42, 43, 5, 10, 1, 6, 7, 9, 11, 3, 2, 4, 32, 13, 14, 15, 16, 44, 17, 20, 21, 22, 28, 29, ...ArraySeq(65, 70), ...GB_DUP_DEFAULT_POS], [40, 8, 12, "31,1", "31,2", 33, 34, 35, 18, 38, 39, 45, 59, ...GB_DUP_DEFAULT_NEG], [undefined, 23, "24,1", 0, 0, 27, 0, 0, 0, undefined, 0, 0, undefined, 0, 0, 0], [8, 8, undefined]], // MahjongSoft (8)
    [[1, 3, 5, 9, 10, 11, 20, 21, 32, 34, 45, ...ArraySeq(65, 70), ...GB_DUP_DEFAULT_POS], [19, 41, 42, 43, 2, 4, 6, 7, 8, 12, 40, 13, 14, 15, 16, 44, 17, 18, 22, 28, 29, "31,1", "31,2", 33, 35, 38, 39, 59, ...GB_DUP_DEFAULT_NEG], [undefined, 0, "24,2", undefined, "26,2", undefined, 0, 0, 0, 0, 0, 0, 0, undefined, undefined, 0], [undefined, 0, undefined]], // Tencent Classic (9)
    [[1, 2, 3, 4, 5, 6, 7, 9, 10, 11, 13, 14, 15, 16, 17, 20, 21, 29, 32, 44, 45, ...ArraySeq(65, 70), 79, 82, 84], [8, 12, 18, 19, 22, 28, "31,1", "31,2", 33, 34, 35, 38, 39, 40, 41, 42, 43, 59, ...GB_DUP_DEFAULT_NEG, 85], [undefined, 0, "24,2", 0, "26,2", 27, 0, 0, 0, undefined, 0, 0, undefined, 0, 0, 0], [8, 8, undefined]], // Ourgame Competitive / Old PC MCR 20031 (10)
    [[1, 2, 3, 4, 5, 6, 7, 9, 10, 11, 13, 14, 15, 16, 17, 20, 21, 29, 32, 44, 45, 59, ...ArraySeq(65, 70), 79, 82, 84], [8, 12, 18, 19, 22, 28, "31,1", "31,2", 33, 34, 35, 38, 39, 40, 41, 42, 43, 47, 48, 49, 51, 53, 56, 57, 58, 76, ...GB_DUP_DEFAULT_NEG, 85], [undefined, 0, "24,2", 0, "26,2", 27, 0, 0, 46, "50,4", 52, 54, 55, 60, 61, "62,2"], [0, 0, undefined], { 84: 2, 86: 168, 87: 108, 88: 108, 89: 158, 92: 168, 93: 32, 94: 6, 95: 4, 96: 4, 97: 2, 98: 2, 99: 1, 100: 88, 101: 32, 102: 1, 103: 1, 104: 1, 105: 88, 106: 2 }], // Ourgame Classic / MajiangZS PC (11)
    [[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 14, 15, 16, 17, 20, 21, 32, 40, 44, 45, ...ArraySeq(65, 70), ...GB_DUP_DEFAULT_POS], [12, 18, 19, 22, 28, 29, "31,1", "31,2", 33, 34, 35, 38, 39, 41, 42, 43, 59, ...GB_DUP_DEFAULT_NEG], [undefined, 0, 0, 0, 0, 0, 0, 0, 0, undefined, 0, 0, undefined, 0, 0, 0], [8, 8, undefined]], // MahJongo (12)
    [[19, 41, 42, 43, 5, 10, 1, 6, 7, 9, 11, 32, 13, 14, 15, 16, 44, 17, 20, 21, 22, 28, 29, 65, 66, 68, ...GB_DUP_DEFAULT_POS], [3, 2, 4, 40, 8, 12, "31,1", "31,2", 33, 34, 35, 18, 38, 39, 45, 59, 67, 69, ...GB_DUP_DEFAULT_NEG], [undefined, 0, "24,2", 25, 0, 0, "30,1", 0, 0, undefined, 0, 0, undefined, 0, 0, 0], [6, 0, undefined], GB_WMO_PRIMARY_PATCH], // WMO Primary / 国际麻将初级竞赛规则 (13)
];
const JP_ANCIENT_SLOTS = ArraySeq(26, 39);
const JP_LOCAL_YAKU0 = Array(9).fill(0);
const JP_SINGLE_YAKUMAN = { 35: 0, 37: 0, 41: -1, 47: 0 };
// prettier-ignore
const JP_PRESETS = [
    [[2, 3, 46], [39, 11, 12, 25, ...JP_ANCIENT_SLOTS, 41, 42, 43, 51, 52, 53, 58, 65], [4, 0, 6, 0, 0, "9,1", 10, undefined, 14, 15, ...JP_LOCAL_YAKU0, 0, 0, 0, 0, 0, 0], { 0: 5 }], // XJTU (0)
    [[3, 46], [2, 39, 11, 12, 25, ...JP_ANCIENT_SLOTS, 41, 42, 43, 51, 52, 53, 58, 65], [4, 0, 6, 0, 0, "9,1", 10, undefined, 14, 15, ...JP_LOCAL_YAKU0, 0, 0, 0, 0, 0, 0], { 0: 5, ...JP_SINGLE_YAKUMAN }], // XJTU 7 Stars (1)
    [[2, 3, 39, 46], [11, 12, 25, ...JP_ANCIENT_SLOTS, 41, 42, 43, 58, 65], [4, 5, 6, 0, 0, "9,1", 0, undefined, 14, 15, ...JP_LOCAL_YAKU0, 0, 0, 0, undefined, 0, 0], { 3: 0, ...JP_SINGLE_YAKUMAN }], // JPML (2)
    [[2, 3, 39, 46], [11, 12, 25, ...JP_ANCIENT_SLOTS, 41, 42, 43, 58, 65], [4, 5, 6, 7, 0, "9,1", 0, undefined, 14, 15, ...JP_LOCAL_YAKU0, 0, 0, 0, undefined, 0, 0], JP_SINGLE_YAKUMAN], // JPML WRC (3)
    [[2, 46], [3, 11, 12, 25, ...JP_ANCIENT_SLOTS, 41, 42, 43, 58, 65], [4, 5, 6, 7, 0, 0, 0, undefined, 14, 15, ...JP_LOCAL_YAKU0, 0, 0, 0, undefined, 0, 0], JP_SINGLE_YAKUMAN], // Saikouisen (4)
    [[2, 46], [3, 11, 12, 25, ...JP_ANCIENT_SLOTS, 41, 42, 43, 58, 65], [4, 5, 6, 0, 0, 0, 0, undefined, 14, 15, ...JP_LOCAL_YAKU0, 0, 0, 0, undefined, 0, 0], { 3: 0, ...JP_SINGLE_YAKUMAN }], // Saikouisen Classic (5)
    [[2, 46], [3, 11, 12, 25, ...JP_ANCIENT_SLOTS, 41, 42, 43, 58, 65], [4, 5, 6, 7, 0, 0, 0, undefined, 14, 15, ...JP_LOCAL_YAKU0, 0, 0, 0, undefined, 0, 0], JP_SINGLE_YAKUMAN], // ClubNPM (6=4)
    [[2, 46], [3, 11, 12, 25, ...JP_ANCIENT_SLOTS, 41, 42, 43, 58, 65], [4, 5, 6, 7, 0, 0, 0, undefined, 14, 15, ...JP_LOCAL_YAKU0, 0, 0, 0, undefined, 0, 0], JP_SINGLE_YAKUMAN], // M.League (7=4)
    [[39, 46], [2, 3, 11, 12, 25, ...JP_ANCIENT_SLOTS, 41, 42, 43, 58, 65], [4, 0, 6, 0, 0, "9,1", 0, undefined, 14, 15, ...JP_LOCAL_YAKU0, 0, 0, 0, undefined, 0, 0], JP_SINGLE_YAKUMAN], // EMA (8)
    [[2, 3, 13, 46], [11, 12, 25, ...JP_ANCIENT_SLOTS, 41, 42, 43, 51, 52, 53, 58, 65], [4, 0, 6, 0, 0, 0, 0, undefined, 14, 15, ...JP_LOCAL_YAKU0, 0, 0, 0, 0, 0, 0], { 0: 5 }], // Mahjong Soul (9)
    [[2, 3, 13, 26, 27, 28, 32, 33, 34, 35, 38, 46], [11, 12, 25, 29, 30, 31, 36, 37, 41, 42, 43, 51, 52, 53, 58, 65], [4, 0, 6, 0, 0, "9,2", 10, undefined, 14, 15, 0, 0, 0, 19, 0, "21,3", 0, "40,2", "44", 0, 0, 0, undefined, 0, 0], { 0: 5 }], // Mahjong Soul Local Yaku (10)
    [[2, 3, 46], [11, 12, 25, ...JP_ANCIENT_SLOTS, 41, 42, 43, 51, 52, 53, 58, 65], [undefined, 0, 6, 0, 0, 0, 0, undefined, 14, 15, ...JP_LOCAL_YAKU0, 0, 0, 0, 0, 0, 0], { 0: 5, ...JP_SINGLE_YAKUMAN }], // Tenhou (11)
    [[46], [2, 3, 11, 12, 25, ...JP_ANCIENT_SLOTS, 41, 42, 43, 58, 65], [4, 5, 6, 0, 0, 0, 0, undefined, 14, 15, ...JP_LOCAL_YAKU0, 0, 0, 0, undefined, 0, 0], JP_SINGLE_YAKUMAN], // Shinhouchi (12)
    [[46], [2, 3, 11, 12, 25, ...JP_ANCIENT_SLOTS, 41, 42, 43, 58, 65], [4, 5, 6, 0, 0, 0, 0, undefined, 14, 15, ...JP_LOCAL_YAKU0, 0, 0, 0, undefined, 0, 0], { 3: 0, ...JP_SINGLE_YAKUMAN }], // Mu (13=12)
    [[2, 46], [3, 11, 12, 25, ...JP_ANCIENT_SLOTS, 41, 42, 43, 58, 65], [4, 5, 6, 7, 0, 0, 0, undefined, 14, 15, ...JP_LOCAL_YAKU0, 0, 0, 0, undefined, 0, 0], JP_SINGLE_YAKUMAN], // RMU (14=4)
    [[46], [2, 3, 39, 11, 12, 25, ...JP_ANCIENT_SLOTS, 41, 42, 43, 58, 65], [4, 5, 6, 0, 0, "9,3", 0, undefined, 14, 15, ...JP_LOCAL_YAKU0, 0, 0, 0, undefined, 0, 0], { 3: 0, ...JP_SINGLE_YAKUMAN }], // Zendanshin (15)
    [[2, 3, 46], [11, 12, 25, ...JP_ANCIENT_SLOTS, 41, 42, 43, 51, 52, 53, 58, 65], [4, 0, 6, 0, 0, 0, 0, undefined, 14, 15, ...JP_LOCAL_YAKU0, 0, 0, 0, 0, 0, 0], { 0: 5, ...JP_SINGLE_YAKUMAN }], // FF14 (16)
    [[46], [2, 3, 39, 11, 12, 25, ...JP_ANCIENT_SLOTS, 41, 42, 43, 58, 65], [4, 5, 6, 7, 0, 0, 0, undefined, 14, 15, ...JP_LOCAL_YAKU0, 0, 0, 0, undefined, 0, 0], JP_SINGLE_YAKUMAN], // Kenko Mahjong (17)
    [[2, 46], [3, 11, 12, 25, ...JP_ANCIENT_SLOTS, 41, 42, 43, 58, 65], [4, 5, 6, 7, 0, 0, 0, undefined, 14, 15, ...JP_LOCAL_YAKU0, 0, 0, 0, undefined, 0, 0], JP_SINGLE_YAKUMAN], // GakuJanren (18=7)
    [[2, 46], [3, 11, 12, 25, ...JP_ANCIENT_SLOTS, 41, 42, 43, 58, 65], [4, 5, 6, 7, 0, 0, 0, undefined, 14, 15, ...JP_LOCAL_YAKU0, 0, 0, 0, undefined, 0, 0], JP_SINGLE_YAKUMAN], // Saikyosen (19=4)
    [[2, 3, 39, 46], [11, 12, 25, ...JP_ANCIENT_SLOTS, 41, 42, 43, 58, 65], [4, 5, 6, 7, 0, "9,1", 0, undefined, 14, 15, ...JP_LOCAL_YAKU0, 0, 0, 0, undefined, 0, 0], JP_SINGLE_YAKUMAN], // WRC (20=3)
    [[46], [2, 3, 39, 11, 12, 25, ...JP_ANCIENT_SLOTS, 41, 42, 43, 58, 65], [4, 5, 6, 7, 0, 0, 0, undefined, 14, 15, ...JP_LOCAL_YAKU0, 0, 0, 0, undefined, 0, 0], JP_SINGLE_YAKUMAN], // JMF / Nihon Majan (21=17)
    [[2, 46], [3, 11, 12, 25, ...JP_ANCIENT_SLOTS, 41, 42, 43, 58, 65], [4, 5, 6, 7, 0, 0, 0, undefined, 14, 15, ...JP_LOCAL_YAKU0, 0, 0, 0, undefined, 0, 0], JP_SINGLE_YAKUMAN], // MONDO TV (22=4)
    [[46], [2, 3, 11, 12, 25, ...JP_ANCIENT_SLOTS, 39, 41, 42, 43, 58, 65], [4, 5, 6, 7, 0, 0, 0, undefined, 14, 15, ...JP_LOCAL_YAKU0, "45,2", 0, "48,1", undefined, 0, 0], { 0: 0, 3: 0, 13: 0, 14: 0, 16: 0, 28: 2, 29: 2, 31: 5, 32: 0, 33: 0, ...JP_SINGLE_YAKUMAN }, { baseHan: 2, yakumanHan: 0, tiers: [[5, 1920, 2000], [6, 0, 3000], [8, 0, 4000], [0, 0, 0], [0, 0, 0]], yakumanBase: 8000 }], // 101 (23)
    [[25, 46], [0, 2, 3, 11, 12, 13, ...JP_ANCIENT_SLOTS, 39, 41, 42, 43, 51, 52, 53, 58, 65], [4, 5, 0, 0, "8,2", 0, 0, undefined, 14, 0, ...JP_LOCAL_YAKU0, 0, "47,2", "48,1", 0, 0, 0], { 1: 0, 3: 0, 10: 1, 11: 0, 14: 0, 16: 0, 18: 1, 19: 0, 20: 0, 21: 1, 22: 1, 23: 0, 24: 1, 25: 1, 26: 1, 27: 0, 28: 1, 31: 3, 43: 0, 44: 0, ...JP_SINGLE_YAKUMAN }, { baseHan: 0, yakumanHan: 0, tiers: [[0, 500, 500], [0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0]], yakumanBase: 500 }, { 10: 0, 22: 10 }], // JMF 22 Rules / Alsyal (24)
    [[25, 46], [0, 2, 3, 11, 12, 13, ...JP_ANCIENT_SLOTS, 39, 41, 42, 43, 51, 52, 53, 58, 65], [4, 5, 0, 0, "8,2", 0, 0, undefined, 0, 0, ...JP_LOCAL_YAKU0, "45,1", "47,2", "48,1", 0, 0, 0], { 1: 0, 3: 0, 10: 1, 11: 0, 14: 0, 16: 0, 18: 1, 19: 0, 20: 0, 21: 1, 22: 1, 23: 0, 24: 1, 25: 1, 26: 1, 27: 0, 28: 1, 31: 3, 43: 0, 44: 0, ...JP_SINGLE_YAKUMAN }, { baseHan: 0, yakumanHan: 0, tiers: [[0, 500, 500], [0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0]], yakumanBase: 500 }, { 10: 0, 22: 10 }], // JMF 1954 Standard Rules (25)
    [[2, 3, 46], [1, 11, 12, 25, ...JP_ANCIENT_SLOTS, 39, 41, 42, 43, 51, 52, 53, 58, 65], [4, 0, 6, 0, 0, "9,3", 0, undefined, 14, 15, ...JP_LOCAL_YAKU0, 0, 0, 0, 0, 0, 0], JP_SINGLE_YAKUMAN], // HKMA (26)
    [[1, 2, 3, 46], [11, 12, 25, ...JP_ANCIENT_SLOTS, 39, 41, 42, 43, 51, 52, 53, 58, 65], [4, 5, 6, 0, 0, 0, 0, undefined, 14, 15, ...JP_LOCAL_YAKU0, 0, 0, 0, 0, 0, 0]], // MahJongo (27)
    [[25, 46], [0, 2, 3, 11, 12, 13, ...JP_ANCIENT_SLOTS, 39, 41, 42, 43, 51, 52, 53, 58, 65], [4, 5, 0, 0, "8,2", 0, 0, undefined, 0, 0, ...JP_LOCAL_YAKU0, "45,1", "47,2", "48,1", 0, 0, 0], { 1: 0, 3: 0, 10: 1, 11: 0, 14: 0, 16: 0, 18: 1, 19: 0, 20: 0, 21: 1, 22: 1, 23: 0, 24: 0, 25: 1, 26: 1, 27: 0, 28: 1, 31: 3, 43: 0, 44: 0, ...JP_SINGLE_YAKUMAN }, { baseHan: 0, yakumanHan: 0, tiers: [[0, 500, 500], [0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0]], yakumanBase: 500 }, { 10: 0, 22: 10 }], // JMF 1952 Standard Rules (28)
    [[25, 46], [0, 2, 3, 11, 12, 13, ...JP_ANCIENT_SLOTS, 39, 41, 42, 43, 51, 52, 53, 58, 65], [4, 5, 0, 0, "8,2", 0, 0, undefined, 0, 0, ...JP_LOCAL_YAKU0, "45,1", "47,2", "48,1", 0, 0, 0], { 1: 0, 3: 0, 10: 1, 11: 0, 14: 0, 16: 0, 18: 1, 19: 0, 20: 0, 21: 1, 22: 1, 23: 0, 24: 0, 25: 1, 26: 1, 27: 0, 28: 1, 31: 4, 43: 0, 44: 0, ...JP_SINGLE_YAKUMAN, 46: 0, 47: -1 }, { baseHan: 0, yakumanHan: 0, tiers: [[0, 500, 500], [0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0]], yakumanBase: 500 }, { 10: 0, 22: 0 }], // JMF 1950 Standard Rules (29)
    [[25, 46], [0, 2, 3, 11, 12, 13, ...JP_ANCIENT_SLOTS, 39, 41, 42, 43, 51, 52, 53, 58, 65], [4, 5, 0, 0, "8,2", 0, 0, undefined, 0, 0, ...JP_LOCAL_YAKU0, "45,1", "47,2", "48,1", 0, 0, 0], { 1: 0, 3: 0, 10: 1, 11: 0, 14: 0, 16: 0, 18: 1, 19: 0, 20: 0, 21: 1, 22: 1, 23: 0, 24: 0, 25: 1, 26: 1, 27: 0, 28: 1, 31: 4, 43: 0, 44: 0, ...JP_SINGLE_YAKUMAN }, { baseHan: 0, yakumanHan: 0, tiers: [[0, 500, 500], [0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0]], yakumanBase: 500 }, { 10: 0, 22: 0 }], // JMF 1951 Standard Rules (30)
    [[25, 46, 65], [0, 2, 3, 11, 12, 13, ...JP_ANCIENT_SLOTS, 39, 41, 42, 43, 51, 52, 53, 58], [4, 5, 0, 0, "8,2", "9,2", 0, undefined, 0, 0, ...JP_LOCAL_YAKU0, "45,1", "47,2", "48,1", 0, 0, 0], { 1: 0, 3: 0, 10: 2, 11: 0, 16: 1, 18: 1, 19: 0, 20: 0, 21: 1, 22: 1, 23: 1, 24: 1, 25: 2, 26: 1, 27: 0, 28: 2, 31: 4, 43: 0, 44: 0, ...JP_SINGLE_YAKUMAN }, { baseHan: 0, yakumanHan: 0, tiers: [[0, 500, 500], [0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0]], yakumanBase: 500 }, { 22: 0 }], // JMF 1948 Standard Rules (31)
    [[25, 46], [0, 2, 3, 11, 12, 13, ...JP_ANCIENT_SLOTS, 39, 41, 42, 43, 51, 52, 53, 58, 65], [0, 5, 0, 0, "8,2", "9,2", 0, undefined, 0, 0, ...JP_LOCAL_YAKU0, "45,1", "47,2", "48,1", 0, 0, 0], { 1: 0, 3: 0, 4: 0, 10: 1, 11: 0, 14: 0, 16: 0, 18: 1, 19: 0, 20: 0, 21: 0, 22: 1, 23: 0, 24: 0, 25: 1, 26: 1, 27: 0, 28: 1, 31: 4, 43: 0, 44: 0, ...JP_SINGLE_YAKUMAN }, { baseHan: 0, yakumanHan: 0, tiers: [[0, 500, 500], [0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0]], yakumanBase: 500 }, { 10: 0, 22: 0 }], // JMF 1950 Dan Rules (32)
    [[46], [1, 2, 3, 11, 12, 25, ...JP_ANCIENT_SLOTS, 41, 42, 43, 58, 65], [4, 0, 6, 0, 0, 0, 0, undefined, 14, 15, ...JP_LOCAL_YAKU0, 0, 0, 0, undefined, 0, 0], JP_SINGLE_YAKUMAN], // MIL China (33)
];
// prettier-ignore
const SC_PRESETS = [
    [[12], [1, 2, 3, 5, 16], [undefined, 2, 0, 0, 0, 0, 0, 0], 3], // MIL (0)
    [[1, 12], [2, 3, 5, 16], [undefined, 2, 2, 5, 5, 0, 0, 0], 5], // Mahjong Soul (1)
    [[1], [2, 3, 5, 12], [undefined, 2, 2, 5, 5, 0, 0, 0]], // Mahjong Princess (2)
    [[12, 16], [1, 2, 3, 5], [undefined, 1, 0, 0, 0, 0, 0, 13], 3, 4], // JJ (3)
    [[1], [2, 3, 5, 12], [undefined, 2, 2, 5, 5, 0, 0, 13], undefined, undefined, { 6: 0, 11: 0 }], // Tencent Classic / ScmjRPG (4)
    [[1, 2, 3, 10, 14], [5, 12], [undefined, 1, 3, 3, 2, 1, 1, 13]], // Weile (5)
    [[1, 2, 3, 5, 12], [10, 16], [undefined, 0, 2, 5, 5, 0, 1, 13], 8], // Infinity Nikki (6)
];
// prettier-ignore
const TW_MJLUOHAN_POS = [1, 3, 7, 13, 14, 16, 18, 19, 20, 21, 22, 25, 26, 27, 28, 29, 36, 37];
const TW_MJLUOHAN_NEG = [0, 2, 4, 5, 8, 9, 12, 15, 17, 23, 24, 30, 31, 32, 33, 34, 35, 38];
const TW_MJLUOHAN_FANS = { 15: 0, 25: 6, 27: 16, 30: 12, 31: 12, 38: 8, 39: 8, 45: 4 };
const TW_PRESETS = [
    [[19, 22, 36, 37], [8, 9, 13, 14, 15, 17, 18, 23, 30, 31, 32, 33, 34, 35, 38], [undefined, undefined]], // ATAWMJ (0)
    [TW_MJLUOHAN_POS, TW_MJLUOHAN_NEG, [0, 10], TW_MJLUOHAN_FANS], // MJ Luohan (1)
    [TW_MJLUOHAN_POS, TW_MJLUOHAN_NEG, [0, 10], { ...TW_MJLUOHAN_FANS, 37: 8 }], // MJ Luohan w/ Nico Nico (2)
    [[2, 3, 19, 21, 36], [0, 8, 9, 14, 15, 17, 18, 23, 29, 30, 31, 33, 34, 35], [undefined, undefined], { 13: 0, 18: 1, 19: 1, 21: 8, 26: 0, 33: 24, 34: 0, 39: 8 }], // MJ888 (3)
    [[1, 2, 4, 5, 7, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 29, 30, 31, 33, 34, 35, 36], [0, 3, 8, 9, 37, 38], [0, 10], { 8: 0, 13: 2, 15: 0, 33: 24, 34: 0, 39: 8, 40: 1, 41: 8, 42: 2, 43: 1, 44: 2 }], // Star31 (4)
    [[1, 4, 7, 12, 13, 16, 19, 20, 21, 22, 29, 32, 36, 37], [0, 2, 3, 5, 8, 9, 14, 15, 17, 18, 23, 30, 31, 33, 34, 35, 38], [0, 0], { 15: 0, 26: 0, 33: 24, 34: 8, 39: 8, 40: 1, 45: 4 }], // GodGame (5)
    [[1, 3, 4, 5, 7, 12, 15, 16, 19, 20, 21, 22, 36, 37], [0, 2, 8, 9, 13, 18, 29, 31, 32, 33, 34, 35], [0, undefined], { 31: 16 }], // Mahjong Masters (6)
    [[3, 7, 19, 21, 29, 36, 37], [0, 1, 2, 5, 8, 9, 14, 15, 17, 18, 23, 30, 31, 32, 33, 34, 35, 38], [0, "10,2"], { 13: 0, 15: 0, 21: 8, 31: 16, 39: 8, 40: 1 }], // WanIn Mahjong Star (7)
];
// prettier-ignore
const RULE_RADIO_MAP = {
    gb: [
        [1, 23, ["fans", 53, [6, 8]]],
        [2, 24, ["fans", 82, [5, 6, 5, 5]], ["setting", 24, [0, 0, 2, 3]]],
        [3, 25], [4, 26], [5, 27], [6, 30], [7, 36],
        [8, 46, ["fans", 86, [0, 88, 48, 8]]],
        [9, 50, ["fans", 87, [0, 88, 24, 8, 16, 64]]],
        [10, 52, ["fans", 88, [0, 88, 64, 16, 8]]],
        [11, 54, ["fans", 89, [0, 88, 64, 24, 16, 8]]],
        [12, 55], [13, 60, ["fans", 84]], [14, 61, ["fans", 85]], [15, 62]
    ],
    jp: [
        [0, 4, ["fan1", 4, [0, 1]]], [1, 5], [2, 6], [3, 7],
        [4, 8, ["fan0", 17, [2, 1, 0]], ["fus", 10, [25, 50, 100]]],
        [5, 9, ["fan01", 30, [0, 5, -1, 4, 6, 8]]],
        [6, 10, ["fan0", 40, [0, -2]]],
        [8, 14], [9, 15], [10, 16],
        [11, 17, ["fan0", 48, [0, 2, 1]], ["fan1", 48, [0, 1, 1]]],
        [12, 18, ["setting", 18, [0, 1, 0]], ["fan01", 49, [0, 0, -2]]],
        [13, 19, ["fan01", 50, [0, 2]]],
        [14, 20, ["fan01", 51, [0, -1]]],
        [15, 21, ["fan0", 52, [0, 2, 2, 3, 2, 3]], ["fan1", 52, [0, 2, 1, 2, 0, 0]]],
        [16, 22, ["fan0", 53, [0, -1, -1, 4, 5, 6, 6]], ["fan1", 53, [0, -1, 0, 4, 5, 6, 5]]],
        [17, 40, ["fan0", 67, [0, 1, 2, 2, 2, 5, -1, -1]], ["fan1", 67, [0, 1, 2, 1, 0, 5, -1, 0]]],
        [18, 44, ["fan0", 68, [0, 0]], ["fan1", 68, [0, 1]]],
        [19, 45],
        [20, 47, ["fan0", 29, [3, 2, 0, 4]]],
        [21, 48, ["fan0", 28, [3, 2, 3]], ["fan0", 31, [6, 5, 6]]],
        [22, 50],
        [23, 54, ["fan01", 70, [0, 2, 3]]],
        [24, 59, ["fan0", 71, [0, 2, 2]], ["fan1", 71, [0, 0, 0]], ["setting", 59, [undefined, 1, 2]]]
    ],
    sc: [
        [1, 11], [2, 4, ["fans", 3]], [3, 6, ["fans", 12]], [4, 7, ["fans", 13]],
        [5, 8, ["fans", 14]], [6, 9, ["fans", 15]], [7, 13]
    ],
    tw: [
        [0, 6],
        [1, 10]
    ]
};
const RULE_MODE_META = {
    gb: {
        defaultMaxCb: 45,
        defaultOnes: [...ArraySeq(1, 12), ...ArraySeq(13, 18), 20, 21, 29, 32, 40, 44, 45, ...ArraySeq(65, 70), 71, 74, ...GB_DUP_DEFAULT_POS],
        cbIndices: [...ArraySeq(1, 23), 28, 29, ...ArraySeq(32, 36), ...ArraySeq(39, 46), 47, 48, 49, 51, 53, ...ArraySeq(56, 60), ...ArraySeq(65, 70), ...ArraySeq(71, 75), ...ArraySeq(76, 86)],
        inputs: [[0, "fan"], [37, "blind"], [-1, "maxfan"]]
    },
    jp: {
        defaultMaxCb: 60,
        defaultOnes: [0, 1, 2, 3, 6, 13, 14, 15, 46, 59, 60, 64],
        cbIndices: [2, 11, 12, 13, 25, 39, 41, 42, 43, 46, 49, 51, 52, 53, 55, 56, 57, 58, 60, 61, 62, 63, 64, 65],
        inputs: [[0, "fan"]]
    },
    sc: {
        defaultMaxCb: Infinity,
        cbIndices: [1, 2, 3, 5, 10, 12, 14, 16],
        inputs: [[0, "maxfan"], [15, "fan-linear"]]
    },
    tw: {
        defaultMaxCb: Infinity,
        defaultOnes: [1, 3, 4, 5, 7, 10, 12, 16, 19, 20, 21, 22, 25, 26, 27, 28, 29, 36, 37],
        cbIndices: [0, 1, 2, 3, 4, 5, 7, 8, 9, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38],
        inputs: []
    }
};
function parseRuleSettingPair(raw) {
    const [a, b] = String(raw).trim().split(",").map(Number);
    return [a, b];
}
function parseRuleRadioVal(sv, slot) {
    const [a, b] = parseRuleSettingPair(sv);
    return Number.isFinite(b) ? b : a === slot ? 1 : 0;
}
function applyRuleRadios(rule, getRaw, clearUndefined = false, parseVal = parseRuleRadioVal) {
    for (const [rIdx, slot, ...targets] of RULE_RADIO_MAP[rule.mode]) {
        const raw = getRaw(rIdx);
        const list = targets.length ? targets : [["setting", slot]];
        if (raw === undefined || raw === null) {
            if (clearUndefined) {
                for (const [k, idx] of list) {
                    if (k === "fan01") rule.fan0[idx] = rule.fan1[idx] = undefined;
                    else if (k !== "setting") rule[k][idx] = undefined;
                }
            }
            continue;
        }
        const v = parseVal(raw, slot);
        for (const [k, idx, tbl] of list) {
            const val = tbl ? tbl[v] : v;
            if (val === undefined) continue;
            if (k === "fan01") rule.fan0[idx] = rule.fan1[idx] = val;
            else rule[k][idx] = val;
        }
    }
}
function createDefaultRuleData(mode) {
    if (mode === "gb") {
        const setting = Array(86).fill(0);
        ((setting[0] = 8), (setting[37] = 8), (setting[38] = -1));
        RULE_MODE_META.gb.defaultOnes.forEach((i) => (setting[i] = 1));
        return { version: 1, mode, id: "custom", setting, fans: DEFAULT_GB_FANS.slice() };
    }
    if (mode === "jp") {
        const setting = Array(66).fill(0);
        RULE_MODE_META.jp.defaultOnes.forEach((i) => (setting[i] = 1));
        return { version: 2, mode, id: "custom", setting, fan0: DEFAULT_JP_FAN0.slice(), fan1: DEFAULT_JP_FAN1.slice(), fus: DEFAULT_JP_FUS.slice(), cap: cloneJPCap() };
    }
    if (mode === "sc") {
        const setting = Array(17).fill(0);
        ((setting[0] = 3), (setting[11] = 2), (setting[12] = 1), (setting[15] = 4));
        return { version: 1, mode, id: "custom", setting, fans: DEFAULT_SC_FANS.slice() };
    }
    if (mode === "tw") {
        const setting = Array(39).fill(0);
        RULE_MODE_META.tw.defaultOnes.forEach((i) => (setting[i] = 1));
        return { version: 1, mode, id: "custom", setting, fans: DEFAULT_TW_FANS.slice() };
    }
    throw new Error(`Unsupported rule mode: ${mode}`);
}
function getRulePreset(mode, id) {
    if (mode === "gb") {
        const resolvedId = GB_PRESETS[id] ? id : 0;
        const [positive, negative, radio, score, fansPatch] = GB_PRESETS[resolvedId];
        const rule = { version: 1, mode, id: resolvedId, setting: Array(86), fans: DEFAULT_GB_FANS.slice() };
        if (score[0] !== undefined) rule.setting[0] = score[0];
        if (score[1] !== undefined) rule.setting[37] = score[1];
        for (const x of negative) {
            if (x === "31,1" || x === "31,2") rule.setting[31] = 0;
            else if (Number(x) === 38) rule.setting[38] = -1;
            else rule.setting[Number(x)] = 0;
        }
        for (const x of positive) {
            if (x === "31,1") rule.setting[31] = Math.max(rule.setting[31] ?? 0, 1);
            else if (x === "31,2") rule.setting[31] = Math.max(rule.setting[31] ?? 0, 2);
            else if (Number(x) === 38) rule.setting[38] = score[2] ?? 88;
            else rule.setting[Number(x)] = 1;
        }
        applyRuleRadios(rule, (i) => radio[i], true);
        if (fansPatch) for (const [k, v] of Object.entries(fansPatch)) rule.fans[Number(k)] = v;
        return rule;
    }
    if (mode === "jp") {
        const [positive, negative, radio, fansPatch, capPatch, fusPatch] = JP_PRESETS[id];
        const rule = { version: 2, mode, id, setting: Array(66), fan0: DEFAULT_JP_FAN0.slice(), fan1: DEFAULT_JP_FAN1.slice(), fus: DEFAULT_JP_FUS.slice() };
        rule.setting[0] = 1;
        for (let i = 26; i <= 38; ++i) {
            const fid = i + 28;
            rule.fan0[fid] = undefined;
            rule.fan1[fid] = JP_CONCEALED_ONLY_SET.has(fid) ? 0 : undefined;
        }
        for (const n of negative) {
            if (n >= 26 && n <= 38) {
                const fid = n + 28;
                rule.fan0[fid] = 0;
                if (!JP_CONCEALED_ONLY_SET.has(fid)) rule.fan1[fid] = 0;
            } else rule.setting[n] = 0;
        }
        for (const n of positive) {
            if (n >= 26 && n <= 38) {
                const fid = n + 28;
                rule.fan0[fid] = JP_ANCIENT_SCORES[n - 26];
                if (!JP_CONCEALED_ONLY_SET.has(fid)) rule.fan1[fid] = JP_ANCIENT_SCORES[n - 26];
            } else rule.setting[n] = 1;
        }
        applyRuleRadios(rule, (i) => radio[i], true);
        if (fansPatch) {
            for (const [k, v] of Object.entries(fansPatch)) {
                const fid = Number(k);
                const [v0, v1] = Array.isArray(v) ? v : [v, v];
                rule.fan0[fid] = v0;
                if (!JP_CONCEALED_ONLY_SET.has(fid)) rule.fan1[fid] = v1;
            }
        }
        rule.fus[21] = id === 0 || id === 1 ? 20 : undefined;
        if (fusPatch) for (const [k, v] of Object.entries(fusPatch)) rule.fus[Number(k)] = v;
        rule.cap = capPatch ? cloneJPCap(capPatch) : deriveJPCapFromSetting(rule.setting);
        return sanitizeJPConcealedOpenFans(rule);
    }
    if (mode === "sc") {
        const [positive, negative, radio, maxfan, linear, fansPatch] = SC_PRESETS[id];
        const rule = { version: 1, mode, id, setting: Array(17), fans: DEFAULT_SC_FANS.slice() };
        if (maxfan !== undefined) rule.setting[0] = maxfan;
        if (linear !== undefined) rule.setting[15] = linear;
        for (const n of negative) rule.setting[n] = 0;
        for (const n of positive) rule.setting[n] = 1;
        applyRuleRadios(rule, (i) => radio[i], true, (raw, slot) => (slot === 13 ? (raw ? 1 : 0) : Number(raw)));
        if (fansPatch) for (const [k, v] of Object.entries(fansPatch)) rule.fans[Number(k)] = v;
        return rule;
    }
    if (mode === "tw") {
        const resolvedId = TW_PRESETS[id] ? id : 0;
        const [positive, negative, radio, fansPatch] = TW_PRESETS[resolvedId];
        const rule = { version: 1, mode, id: resolvedId, setting: Array(39), fans: DEFAULT_TW_FANS.slice() };
        for (const n of negative) rule.setting[n] = 0;
        for (const n of positive) rule.setting[n] = 1;
        applyRuleRadios(rule, (i) => radio[i], true);
        if (fansPatch) for (const [k, v] of Object.entries(fansPatch)) rule.fans[Number(k)] = v;
        return rule;
    }
    throw new Error(`Unsupported rule mode: ${mode}`);
}
function applyRulePresetToData(ruleData, preset) {
    if (preset.id !== undefined) ruleData.id = preset.id;
    for (const key of ["setting", "fans", "fan0", "fan1", "fus"]) {
        const src = preset[key], dst = ruleData[key];
        if (!src || !dst) continue;
        for (let i = 0; i < src.length && i < dst.length; ++i) {
            if (src[i] !== undefined && src[i] !== null) dst[i] = src[i];
        }
    }
    if (preset.mode === "jp" && preset.fus && preset.fus[21] === undefined && !(ruleData.fus[21] > 0)) {
        ruleData.fus[21] = DEFAULT_JP_FUS[21];
    }
    if (preset.cap) ruleData.cap = cloneJPCap(preset.cap);
    return ruleData;
}
function repairGBWinTypes(rule) {
    const force = [65, 66, 67, 68, 69];
    if (!force.every((x) => !rule.setting[x])) return false;
    force.forEach((x) => (rule.setting[x] = 1));
    if (rule.fans[3] <= 0 && rule.fans[90] <= 0 && rule.fans[91] <= 0) rule.fans[3] = DEFAULT_GB_FANS[3];
    return true;
}
function convertLegacyRuleStorage(mode, st = localStorage) {
    if (st.getItem(RULE_STORAGE_PREFIX + mode) !== null) return null;
    const meta = RULE_MODE_META[mode];
    const cbKey = `score-${mode}-setting`;
    const hasLegacy =
        st.getItem(cbKey) !== null ||
        meta.inputs.some(([, suf]) => st.getItem(`${cbKey}-${suf}`) !== null) ||
        RULE_RADIO_MAP[mode].some(([rIdx]) => st.getItem(`${cbKey}-${rIdx}`) !== null);
    if (!hasLegacy) return null;
    const rule = createDefaultRuleData(mode);
    const rawCb = st.getItem(cbKey);
    const rawRange = st.getItem(`max-${cbKey}`);
    const maxIdx = rawRange === null ? meta.defaultMaxCb : Number(rawRange);
    const cvs = rawCb !== null ? new Set(JSON.parse(rawCb).map(String)) : null;
    if (cvs) {
        for (const idx of meta.cbIndices) if (idx < maxIdx) rule.setting[idx] = cvs.has(String(idx)) ? 1 : 0;
        if (mode === "gb") {
            if (31 < maxIdx) rule.setting[31] = cvs.has("31,2") ? 2 : cvs.has("31,1") || cvs.has("31") ? 1 : 0;
            for (const [cb, fid, val] of [[70, 3, DEFAULT_GB_FANS[3]], [63, 90, 16], [64, 91, 12]]) {
                if (cb < maxIdx) rule.fans[fid] = cvs.has(String(cb)) ? val : 0;
            }
        }
        if (mode === "jp") {
            if (3 < maxIdx) rule.setting[3] = cvs.has("3") ? 1 : 0;
            if (24 < maxIdx && cvs.has("24")) rule.fan1[10] = 1;
            for (let i = 26; i <= 38 && i < maxIdx; ++i) {
                const fid = i + 28, score = cvs.has(String(i)) ? JP_ANCIENT_SCORES[i - 26] : 0;
                rule.fan0[fid] = score;
                if (!JP_CONCEALED_ONLY_SET.has(fid)) rule.fan1[fid] = score;
            }
        }
    }
    for (const [idx, suf] of meta.inputs) {
        const v = st.getItem(`${cbKey}-${suf}`);
        if (v !== null && idx >= 0) rule.setting[idx] = Number(v);
    }
    if (mode === "gb") {
        repairGBWinTypes(rule);
        rule.setting[38] = cvs && 38 < maxIdx && cvs.has("38") ? Number(st.getItem("score-gb-setting-maxfan") ?? 88) : -1;
    }
    applyRuleRadios(rule, (i) => st.getItem(`${cbKey}-${i}`));
    if (mode === "jp") {
        sanitizeJPConcealedOpenFans(rule);
        rule.cap = deriveJPCapFromSetting(rule.setting);
    }
    return saveActiveRule(mode, rule, st);
}
function migrateJPLegacyDoubleYakuman(rule) {
    if (rule.setting[1] !== 0) return rule;
    for (let i = 0; i < rule.fan0.length; ++i) {
        if (rule.fan0[i] < -1) rule.fan0[i] = -1;
        if (rule.fan1[i] < -1) rule.fan1[i] = -1;
    }
    for (const id of [35, 37, 40, 47, 49]) rule.fan0[id] = rule.fan1[id] = 0;
    rule.setting[1] = 1;
    return rule;
}
function backfillRuleArrays(mode, rule) {
    const def = createDefaultRuleData(mode);
    for (const key of RULE_DATA_KEYS[mode]) {
        if (key === "cap") continue;
        const src = def[key];
        const dst = rule[key];
        if (!Array.isArray(dst)) {
            rule[key] = src.slice();
            continue;
        }
        for (let i = 0; i < src.length; ++i) {
            if (src[i] === undefined) {
                if (i >= dst.length) dst.push(undefined);
            } else if (dst[i] === undefined || dst[i] === null) {
                dst[i] = src[i];
            }
        }
    }
    return rule;
}
function migrateJPRule(rule) {
    if ((rule.version ?? 1) < 2) {
        migrateJPLegacyDoubleYakuman(rule);
        rule.version = 2;
    }
    backfillRuleArrays("jp", rule);
    if (!rule.cap) rule.cap = deriveJPCapFromSetting(rule.setting);
    return sanitizeJPConcealedOpenFans(rule);
}
function migrateRuleData(mode, rule) {
    if (mode === "jp") return migrateJPRule(rule);
    if (Object.hasOwn(RULE_DATA_KEYS, mode)) return backfillRuleArrays(mode, rule);
    return rule;
}
function loadActiveRule(mode, st = localStorage) {
    const key = RULE_STORAGE_PREFIX + mode;
    if (st.getItem(key) === null) convertLegacyRuleStorage(mode, st);
    const raw = st.getItem(key);
    const rule = raw !== null ? JSON.parse(raw) : createDefaultRuleData(mode);
    return migrateRuleData(mode, rule);
}
function saveActiveRule(mode, ruleData, st = localStorage) {
    st.setItem(RULE_STORAGE_PREFIX + mode, JSON.stringify(ruleData));
    return ruleData;
}
function loadCustomRules(mode, st = localStorage) {
    const raw = st.getItem(RULE_CUSTOM_PREFIX + mode);
    return raw !== null ? JSON.parse(raw) : [];
}
function saveCustomRule(mode, name, ruleData, st = localStorage) {
    const clone = JSON.parse(JSON.stringify(ruleData));
    clone.id = `custom:${name}`;
    const list = loadCustomRules(mode, st);
    const idx = list.findIndex((e) => e.name === name);
    if (idx >= 0) list[idx].rule = clone;
    else list.push({ name, rule: clone });
    st.setItem(RULE_CUSTOM_PREFIX + mode, JSON.stringify(list));
    return clone;
}
function deleteCustomRule(mode, name, st = localStorage) {
    const list = loadCustomRules(mode, st).filter((e) => e.name !== name);
    if (list.length) st.setItem(RULE_CUSTOM_PREFIX + mode, JSON.stringify(list));
    else st.removeItem(RULE_CUSTOM_PREFIX + mode);
    return list;
}
const INACTIVE_RULE_GUARDS = {
    gb: [
        [(r) => r.setting[62] === 0, [51], [87]],
        [(r) => r.fans[86] <= 0, [47, 48, 49, 76]],
        [(r) => r.fans[88] <= 0, [53]],
        [(r) => r.fans[89] <= 0, [55, 56, 57, 58]],
        [(r) => r.fans[3] <= 0, [1, 22]],
        [(r) => r.fans[90] <= 0, [71, 72]],
        [(r) => r.fans[91] <= 0, [73, 74]],
        [(r) => r.setting[24] !== 0, [], [82]],
        [(r) => !r.setting[69], [25]],
        ...[1, 9, 38, 2, 10, 54, 32, 65].map((fid, i) => [(r) => r.fans[fid] <= 0, [77 + i]]),
        [(r) => (r.fans[65] <= 0 || !r.setting[84]) && (r.fans[32] <= 0 || !r.setting[83]), [85]]
    ],
    jp: [
        [(r) => r.setting[18] === 1, [], [49]],
        [(r) => !r.setting[49], [50, 51, 52, 53]],
        [(r) => !(r.setting[49] && r.setting[52]), [], [69]],
        [(r) => r.fan0[30] <= 0 && r.fan1[30] <= 0, [39]],
        [(r) => !r.fan0[67] && !r.fan1[67], [41, 42, 43]],
        [(r) => !r.fan0[70] && !r.fan1[70], [55, 56, 57]],
        [(r) => r.fan0[71] <= 0, [59]],
        [(r) => r.fan0[3] <= 0 && r.fan1[3] <= 0, [13]],
        [(r) => !r.fan0[72] && !r.fan1[72], [60, 61, 62, 63, 64]],
        [(r) => !(r.fus[10] > 0), [65]]
    ],
    sc: [
        [(r) => r.fans[2] <= 0, [1, 2, 3, 10]],
        [(r) => r.fans[3] <= 0, [5]],
        [(r) => r.fans[6] <= 0, [3]],
        [(r) => r.fans[14] <= 0, [14]],
        [(r) => r.fans[15] <= 0, [10]],
        [(r) => !r.setting[12], [0, 15, 16]],
        [(r) => !r.setting[16], [15]]
    ],
    tw: [
        [(r) => (r.fans[23] <= 0 && r.fans[28] <= 0) || r.fans[11] <= 0, [0]],
        [(r) => r.fans[29] <= 0 || (r.fans[7] <= 0 && (r.setting[35] > 0 || r.fans[8] <= 0)), [1]],
        [(r) => r.fans[36] <= 0 || (r.fans[7] <= 0 && (r.setting[35] > 0 || r.fans[8] <= 0)), [15]],
        [(r) => r.fans[19] <= 0 || r.fans[9] <= 0, [2]],
        [(r) => r.fans[9] <= 0, [34]],
        [(r) => r.fans[7] <= 0, [35]],
        [(r) => r.setting[35] > 0, [], [8]],
        [(r) => (r.fans[18] <= 0 && r.fans[13] <= 0) || r.fans[12] <= 0, [3]],
        [(r) => r.fans[27] <= 0 || r.fans[22] <= 0, [4]],
        [(r) => r.fans[31] <= 0 || r.fans[22] <= 0, [5]],
        [(r) => r.fans[12] <= 0, [6]],
        [(r) => r.fans[17] <= 0, [7, 8, 9, 10]],
        [(r) => r.fans[27] <= 0 || r.fans[4] <= 0, [12]],
        [(r) => r.fans[33] <= 0 || r.fans[4] <= 0, [30]],
        [(r) => r.fans[35] <= 0 || r.fans[4] <= 0, [31]],
        [(r) => r.fans[34] <= 0 || r.fans[4] <= 0, [32]],
        [(r) => (r.fans[26] <= 0 && r.fans[21] <= 0 && r.fans[38] <= 0) || r.fans[4] <= 0, [33]],
        [(r) => (r.fans[26] <= 0 && r.fans[21] <= 0 && r.fans[38] <= 0) || r.fans[5] <= 0, [13]],
        [(r) => r.fans[35] <= 0 || r.fans[6] <= 0, [14]],
        [(r) => r.fans[27] <= 0 || r.fans[5] <= 0, [16]],
        [(r) => r.fans[33] <= 0 || r.fans[5] <= 0, [17]],
        [(r) => r.fans[35] <= 0 || r.fans[5] <= 0, [18]],
        [(r) => r.fans[5] <= 0 || r.fans[6] <= 0, [19]],
        [(r) => r.fans[13] <= 0 || r.fans[6] <= 0, [20]],
        [(r) => r.fans[14] <= 0 || r.fans[6] <= 0, [21]],
        [(r) => r.fans[16] <= 0 || r.fans[6] <= 0, [22]],
        [(r) => r.fans[33] <= 0 || r.fans[6] <= 0, [23]],
        [(r) => r.fans[37] <= 0 || r.fans[4] <= 0, [24]],
        [(r) => r.fans[37] <= 0 || r.fans[12] <= 0, [25]],
        [(r) => r.fans[37] <= 0 || r.fans[5] <= 0, [26]],
        [(r) => r.fans[37] <= 0 || (r.fans[7] <= 0 && r.fans[8] <= 0 && r.fans[11] <= 0), [27]],
        [(r) => r.fans[37] <= 0, [28]],
        [(r) => r.fans[14] <= 0 || r.fans[16] <= 0, [29]],
        [(r) => r.fans[32] <= 0, [36, 37]],
        [(r) => r.fans[32] <= 0 || r.fans[9] <= 0 || !r.setting[37], [38]],
        [(r) => (r.fans[32] <= 0 || !r.setting[36]) && r.fans[39] <= 0, [], [45]]
    ]
};
function getInactiveRuleSlots(mode, active) {
    const setting = new Set(), fans = new Set();
    for (const [pred, sList, fList] of INACTIVE_RULE_GUARDS[mode] || []) {
        if (!pred(active)) continue;
        sList.forEach((x) => setting.add(x));
        if (fList) fList.forEach((x) => fans.add(x));
    }
    return { setting, fans };
}
function getPresetUnsetSlots(mode, id, ruleData) {
    const preset = getRulePreset(mode, id);
    const active = ruleData || applyRulePresetToData(createDefaultRuleData(mode), preset);
    const meta = RULE_MODE_META[mode];
    const managed = new Set(meta.cbIndices);
    for (const [idx] of meta.inputs) managed.add(idx >= 0 ? idx : 38);
    if (mode === "gb") managed.add(31);
    for (const [, slot, ...targets] of RULE_RADIO_MAP[mode]) {
        if (!targets.length) managed.add(slot);
        else for (const [k, idx] of targets) if (k === "setting") managed.add(idx);
    }
    if (mode === "jp") {
        managed.delete(49);
        managed.delete(7);
    }
    const inactive = getInactiveRuleSlots(mode, active);
    const setting = Array.from(managed)
        .filter((i) => !inactive.setting.has(i) && (preset.setting[i] === undefined || preset.setting[i] === null))
        .sort((a, b) => a - b);
    const fans = [];
    for (const key of ["fans", "fan0", "fan1", "fus"]) {
        const arr = preset[key];
        if (!arr) continue;
        for (let i = 0; i < arr.length; ++i) {
            if (mode === "gb" && key === "fans" && DEFAULT_GB_FANS[i] === undefined) continue;
            if (mode === "jp" && key === "fan1" && JP_CONCEALED_ONLY_SET.has(i)) continue;
            if (mode === "jp" && key === "fus" && i === 21) continue;
            if (key !== "fus" && inactive.fans.has(i)) continue;
            if (arr[i] === undefined || arr[i] === null) fans.push({ key, id: i });
        }
    }
    return { setting, fans };
}
const assertRule = (ok, msg) => { if (!ok) throw new Error(msg); };
const isPlainObj = (v) => Boolean(v) && typeof v === "object" && !Array.isArray(v);
function normalizeImportedRule(mode, rawRule) {
    assertRule(Object.hasOwn(RULE_DATA_KEYS, mode), `Unsupported rule mode: ${mode}`);
    assertRule(isPlainObj(rawRule), `Invalid rule object for mode: ${mode}`);
    assertRule(rawRule.version === undefined || rawRule.version === 1 || rawRule.version === 2, `Unsupported rule version: ${rawRule.version}`);
    assertRule(rawRule.mode === undefined || rawRule.mode === mode, `Rule mode mismatch: expected ${mode}, got ${rawRule.mode}`);
    const base = createDefaultRuleData(mode);
    for (const key of RULE_DATA_KEYS[mode]) {
        if (key === "cap") continue;
        const src = rawRule[key], dst = base[key];
        assertRule(Array.isArray(src), `Missing or invalid array "${key}" for mode ${mode}`);
        for (let i = 0; i < Math.min(src.length, dst.length); ++i) {
            if (mode === "gb" && key === "fans" && dst[i] === undefined) {
                assertRule(src[i] == null, `Unexpected value at gb.fans[${i}]`);
                continue;
            }
            const v = src[i];
            assertRule(typeof v === "number" && Number.isFinite(v), `Invalid numeric value at ${mode}.${key}[${i}]`);
            if (mode === "gb" && key === "fans" && i === 81) {
                assertRule(v === DEFAULT_GB_FANS[81], "Invalid readonly flower weight at gb.fans[81]");
                continue;
            }
            const allowNeg = key === "fan0" || key === "fan1" || (mode === "gb" && key === "setting" && i === 38 && v === -1);
            assertRule(Number.isInteger(v) && (allowNeg || v >= 0), `Out-of-range numeric value at ${mode}.${key}[${i}]`);
            dst[i] = v;
        }
    }
    if (mode === "gb") repairGBWinTypes(base);
    if (mode === "jp") {
        sanitizeJPConcealedOpenFans(base);
        migrateJPLegacyDoubleYakuman(base);
        if (!base.setting[59]) base.setting[59] = 1;
        if (rawRule.cap === undefined) {
            base.cap = deriveJPCapFromSetting(base.setting);
        } else {
            const c = rawRule.cap;
            assertRule(isPlainObj(c), "Invalid cap object for mode jp");
            const checkNonNegInt = (v, label) => assertRule(typeof v === "number" && Number.isInteger(v) && v >= 0, `Invalid numeric value at jp.cap.${label}`);
            checkNonNegInt(c.baseHan, "baseHan");
            checkNonNegInt(c.yakumanHan, "yakumanHan");
            checkNonNegInt(c.yakumanBase, "yakumanBase");
            assertRule(Array.isArray(c.tiers) && c.tiers.length === 5, "Invalid jp.cap.tiers array");
            const tiers = c.tiers.map((row, r) => {
                assertRule(Array.isArray(row) && row.length === 3, `Invalid jp.cap.tiers[${r}]`);
                return row.map((v, col) => (checkNonNegInt(v, `tiers[${r}][${col}]`), v));
            });
            base.cap = { baseHan: c.baseHan, yakumanHan: c.yakumanHan, tiers, yakumanBase: c.yakumanBase };
            base.setting[3] = (tiers[4][0] > 0 || tiers[4][1] > 0) && tiers[4][2] > 0 ? 1 : 0;
            base.setting[7] = tiers[0][1] > 0 && tiers[0][2] > 0 && tiers[0][1] < tiers[0][2] ? 1 : 0;
        }
    }
    if (typeof rawRule.id === "string" || typeof rawRule.id === "number") base.id = rawRule.id;
    return base;
}
function exportRulesPayload(scope, activeMode, st = localStorage) {
    assertRule(scope === "all" || scope === "single", `Unsupported export scope: ${scope}`);
    if (scope === "single") assertRule(Object.hasOwn(RULE_DATA_KEYS, activeMode), `Unsupported rule mode: ${activeMode}`);
    const payload = { version: 1 };
    for (const m of scope === "all" ? Object.keys(RULE_DATA_KEYS) : [activeMode]) {
        payload[m] = loadActiveRule(m, st);
    }
    return payload;
}
function importRulesPayload(payload, scope, activeMode, st = localStorage) {
    assertRule(isPlainObj(payload), "Invalid rule payload");
    assertRule(payload.version === 1, `Unsupported payload version: ${payload.version}`);
    assertRule(scope === "single" || scope === "all", `Unsupported import scope: ${scope}`);
    if (scope === "single") assertRule(Object.hasOwn(RULE_DATA_KEYS, activeMode), `Unsupported rule mode: ${activeMode}`);
    const fileModes = Object.keys(RULE_DATA_KEYS).filter((m) => Object.hasOwn(payload, m));
    assertRule(fileModes.length > 0, "No rules found in payload");
    if (scope === "single" && !fileModes.includes(activeMode)) {
        const err = new Error(`Rule mode mismatch: file has [${fileModes.join(",")}], active tab is "${activeMode}"`);
        err.code = "MODE_MISMATCH";
        err.fileMode = fileModes[0];
        throw err;
    }
    const targetModes = scope === "single" ? [activeMode] : fileModes;
    const entries = targetModes.map((m) => [m, normalizeImportedRule(m, payload[m])]);
    for (const [m, rule] of entries) saveActiveRule(m, rule, st);
    return targetModes;
}
const hasJPRiichiStatus = (r) => r.fan0[1] !== 0 || r.fan0[16] !== 0 || r.fan0[66] !== 0 || r.fan0[71] !== 0 || r.fan0[3] !== 0;
const MAIN_PAGE_CONTROL_RULES = {
    gb: [
        ["gb-dealer", (r) => r.setting[59] > 0],
        ["gb-heaven", (r) => r.fans[86] > 0 || r.fans[88] > 0 || r.fans[89] > 0],
        ["gb-earth", (r) => r.setting[62] > 0 && r.fans[87] > 0],
        ["gb-ready", (r) => r.fans[84] > 0],
        ["gb-tianting", (r) => r.fans[93] > 0],
    ],
    jp: [
        ["jp-riichi", (r) => r.fan0[1] !== 0],
        ["jp-double-riichi", (r) => r.fan0[16] !== 0 || r.fan0[66] !== 0],
        ["jp-ippatsu", (r) => r.fan0[3] !== 0],
        ["jp-riichi-status-label", hasJPRiichiStatus],
        ["jp-riichi-status-group", hasJPRiichiStatus],
        ["jp-first-round", (r) => r.fan0[32] !== 0 || r.fan0[33] !== 0 || r.fan0[30] !== 0 || r.fan1[30] !== 0],
        ["jp-last-tile", (r) => r.fan0[13] !== 0 || r.fan1[13] !== 0 || r.fan0[14] !== 0 || r.fan1[14] !== 0 || r.fan0[62] !== 0 || r.fan1[62] !== 0 || r.fan0[63] !== 0 || r.fan1[63] !== 0 || r.fan0[66] !== 0],
        ["jp-rinshan", (r) => r.fan0[12] !== 0 || r.fan1[12] !== 0 || r.fan0[64] !== 0 || r.fan1[64] !== 0],
        ["jp-chankan", (r) => r.fan0[15] !== 0 || r.fan1[15] !== 0 || r.fan0[65] !== 0 || r.fan1[65] !== 0],
        ["jp-tsubame-gaeshi", (r) => r.fan0[60] !== 0 || r.fan1[60] !== 0],
        ["jp-kan-buri", (r) => r.fan0[61] !== 0 || r.fan1[61] !== 0],
        ["jp-open-riichi", (r) => r.fan0[71] !== 0],
        ["jp-open-riichi-sub", (r) => r.fan0[71] !== 0],
    ],
    sc: [
        ["sc-dealer", (r) => r.fans[12] > 0 || r.fans[13] > 0],
        ["sc-first-round", (r) => r.fans[12] > 0 || r.fans[13] > 0],
    ],
    tw: [
        ["tw-dealer", (r) => r.fans[1] > 0 || r.fans[2] > 0 || r.fans[3] > 0 || r.fans[33] > 0 || r.fans[35] > 0],
        ["tw-renchan-sub", (r) => r.fans[2] > 0 || r.fans[3] > 0],
        ["tw-first-round", (r) => r.fans[33] > 0 || r.fans[34] > 0 || r.fans[35] > 0 || r.fans[45] > 0],
        ["tw-last-tile", (r) => r.fans[15] > 0 || r.fans[16] > 0],
        ["tw-rinshan", (r) => r.fans[14] > 0],
        ["tw-chankan", (r) => r.fans[10] > 0],
        ["tw-tianting", (r) => r.fans[26] > 0],
        ["tw-diting", (r) => r.fans[21] > 0 || r.fans[38] > 0],
        ["tw-ippatsu", (r) => r.fans[38] > 0 || (r.fans[26] > 0 && r.fans[34] > 0)],
        ["tw-baoting", (r) => r.fans[40] > 0],
    ],
};
function syncMainPageControlsFromRuleJson(targetMode) {
    for (const mode of targetMode ? [targetMode] : ["gb", "jp", "sc", "tw"]) {
        const rule = loadActiveRule(mode);
        for (const [id, predicate] of MAIN_PAGE_CONTROL_RULES[mode]) {
            document.getElementById(id).style.display = predicate(rule) ? "" : "none";
        }
        if (mode === "jp") document.getElementById("score-jp-3p").checked = rule.setting[49] > 0;
    }
}
function toggleMainJP3p(checked) {
    const rule = loadActiveRule("jp");
    rule.setting[49] = checked ? 1 : 0;
    saveActiveRule("jp", rule);
}
function applyMainPagePreset(mode, id) {
    const rule = applyRulePresetToData(loadActiveRule(mode), getRulePreset(mode, id));
    saveActiveRule(mode, rule);
    syncMainPageControlsFromRuleJson(mode);
}
async function loadAllQuickStarts(onSelect) {
    const containers = Array.from(document.querySelectorAll("[data-quick-start]"));
    if (!containers.length) return;
    const ver = document.querySelector('script[src*="mahjong-document.js"]')?.src.match(/\?[^#]*/)?.[0] || "";
    const res = await fetch(`quick-start.html${ver}`);
    const doc = new DOMParser().parseFromString(await res.text(), "text/html");
    for (const container of containers) {
        const mode = container.dataset.quickStart;
        const tpl = doc.querySelector(`template[data-quick-start="${mode}"]`);
        container.prepend(tpl.content.cloneNode(true));
        replacei18n(container);
        if (onSelect) {
            container.addEventListener("click", (e) => {
                const btn = e.target.closest(`button[data-preset-mode="${mode}"]`);
                if (btn) onSelect(mode, Number(btn.dataset.presetId));
            });
        }
    }
    addReferenceMark();
    initScoreCardCollapsers();
}

function initScoreCardCollapsers() {
    document.querySelectorAll("#score-global .output-grid-div:has(.output-option-group), #score-global .output-options[data-quick-start]").forEach((card) => {
        if (card.querySelector(":scope > .card-collapse-btn")) return;
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "toggle-button toggle-button--icon card-collapse-btn";
        btn.dataset.noRef = "";
        const sync = () => setFoldBtn(btn, !card.classList.contains("is-collapsed"));
        btn.addEventListener("click", () => {
            card.classList.toggle("is-collapsed");
            sync();
        });
        sync();
        card.appendChild(btn);
    });
}
function toggleOutput(id) {
    const d = document.getElementById(id), b = document.getElementById("toggle-" + id), s = document.getElementById("brief-" + id), o = document.getElementById("options-" + id);
    const v = d.style.display !== "none";
    d.style.display = v ? "none" : "block";
    s.style.display = v ? "block" : "none";
    if (o) o.style.display = v ? "none" : "block";
    if (b) setFoldBtn(b, !v);
}
function syncSwitchBtn(btn, newState, on, off) {
    btn.setAttribute("aria-pressed", String(newState));
    btn.classList.toggle("on", newState);
    const label = btn.querySelector(".label-text");
    const thumb = btn.querySelector(".thumb");
    if (label) label.textContent = newState ? on : off;
    if (label && thumb) btn.appendChild(newState ? thumb : label);
}
function toggleSwitch(e, on, off, f = () => {}) {
    const btn = e.currentTarget;
    const newState = btn.getAttribute("aria-pressed") !== "true";
    syncSwitchBtn(btn, newState, on, off);
    f(newState);
}
function switchTWNicoDup(allowDup) {
    twNicoDisjoint = !allowDup;
    localStorage.setItem("tw_nico_disjoint", twNicoDisjoint ? "1" : "0");
    if (worker_substeps[3]) {
        worker_substeps[3][1] = Infinity;
        if (worker_dvds[3]) worker_dvds[3][1] = undefined;
        restartInput(3, true);
    }
}
function switchJP34(newState) {
    const e4 = document.getElementById("output-group-jp");
    const e3 = document.getElementById("output-group-jp3p");
    e4.style.display = newState ? "block" : "none";
    e3.style.display = newState ? "none" : "block";
    localStorage.setItem("step_jp_3p", newState ? "0" : "1");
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
function centerActiveTab(group) {
    const active = document.querySelector(`.tab.active[data-${group}tabid]`);
    if (active) active.parentElement.scrollLeft = active.offsetLeft - (active.parentElement.clientWidth - active.offsetWidth) / 2;
}
function switchTab(group, activeIndex, panelIds) {
    document.querySelectorAll(`.tab[data-${group}tabid]`).forEach((tab) => {
        tab.classList.toggle("active", Number(tab.dataset[`${group}tabid`]) === activeIndex);
    });
    panelIds.forEach((id, idx) => {
        const el = document.getElementById(id);
        if (el) el.classList.toggle("active", idx === activeIndex);
    });
    // 手機端分頁籤為單列橫向捲動：將作用中分頁捲至可見範圍中央（各語系頁分頁組成不同，可能不存在）
    centerActiveTab(group);
}
let steptab = -1;
const document_steps_ids = ["steps-std", "steps-gb", "steps-jp", "steps-tw", "steps-sc"];
const STEP_TAB_RULES = ["std", "gb", "jp", "tw", "sc"];
function switchStepTab(i, auto = false) {
    if (i < 0 || i >= document_steps_ids.length) return;
    steptab = i;
    switchTab("step", i, document_steps_ids);
    localStorage.setItem("steptab", i);
    if (!auto && document.documentElement.dataset.hasResult === "1") {
        trackMahjongEngage(`step:${STEP_TAB_RULES[i]}`);
    }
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
let resultViewUsr = "";
function applyResultView(view, scoreReady) {
    const resolved = scoreReady ? view : "step";
    document.documentElement.dataset.resultView = resolved;
    document.querySelectorAll("[data-result-view-btn]").forEach((btn) => {
        const active = btn.dataset.resultViewBtn === resolved;
        btn.setAttribute("aria-selected", String(active));
        btn.tabIndex = active ? 0 : -1;
        if (btn.dataset.resultViewBtn === "score") btn.disabled = !scoreReady;
    });
    centerActiveTab(resolved === "score" ? "score" : "step");
}
function syncResultViewUI(scoreReady = scoretab !== -1) {
    const preferred = resultViewUsr === "step" || resultViewUsr === "score" ? resultViewUsr : "score";
    applyResultView(preferred, scoreReady);
}
function switchResultView(view) {
    if (view !== "step" && view !== "score") return;
    const scoreReady = scoretab !== -1;
    if (view === "score" && !scoreReady) return;
    resultViewUsr = view;
    localStorage.setItem("result_view_usr", view);
    applyResultView(view, scoreReady);
    const head = document.querySelector(".output-box-head");
    const area = document.getElementById("result-area");
    if (isMobileLayout() && head && area && head.classList.contains("is-compact")) {
        window.scrollTo({ top: area.getBoundingClientRect().top + window.scrollY, behavior: "auto" });
    }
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
        setTimeOutputState("time-output-score-qingque", { type: "error", msg: `Error: ${error}` });
    } finally {
        if (qingqueController?.signal === signal) {
            qingqueController = null;
        }
    }
}
async function convertQingque() {
    trackMahjongEngage("score:qingque");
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
    setTimeOutputState("time-output-score-qingque", { type: "sending" });
    const now = new Date();
    const ans = await getResultFromQingque(s);
    if (ans) {
        document.getElementById("output-score-qingque").textContent = ans;
        setTimeOutputState("time-output-score-qingque", { type: "used", ms: new Date() - now });
    }
}
let currentAudioController = null;
async function playResultAudio(playList, character = "Ichihime") {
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
    const h = head ? Math.ceil(head.getBoundingClientRect().height) : 0;
    document.documentElement.style.setProperty("--sticky-head-height", `${h}px`);
    if (head && head !== observedStickyHead && typeof ResizeObserver === "function") {
        if (stickyHeadObserver) stickyHeadObserver.disconnect();
        stickyHeadObserver = new ResizeObserver(syncStickyHeadHeight);
        stickyHeadObserver.observe(head, { box: "border-box" });
        observedStickyHead = head;
    }
}
// 置頂手牌台：精簡態以 margin-bottom 等量補回縮減高度，與尺寸同步過渡
function setHeadCompact(head, on) {
    head.classList.toggle("is-compact", on);
    head.style.marginBottom = on ? `${head.dataset.gap}px` : "";
}
function updateHeadCompact(force = false) {
    const head = document.querySelector(".output-box-head");
    if (!head || head.style.display !== "block" || head.getClientRects().length === 0) return;
    const was = head.classList.contains("is-compact");
    if (force || !head.dataset.gap) {
        head.classList.add("no-anim");
        head.classList.remove("is-compact");
        const full = head.getBoundingClientRect().height;
        head.classList.add("is-compact");
        head.dataset.gap = full - head.getBoundingClientRect().height;
        head.classList.toggle("is-compact", was);
        void head.offsetHeight;
        head.classList.remove("no-anim");
    }
    // 單一切點 edge = 手牌台原位 + 收合高度差：scrollY < edge 展開、scrollY ≥ edge 收起，兩區間互斥。
    // edge 取自非黏性的外層容器頂端（或上方兄弟節點），兩者皆與過渡動畫無關，故不會振盪
    const area = document.getElementById("result-area");
    const baseTop = area
        ? area.getBoundingClientRect().top
        : (() => {
              const prev = head.previousElementSibling;
              return prev.getBoundingClientRect().bottom + parseFloat(getComputedStyle(prev).marginBottom);
          })();
    const edge = baseTop + window.scrollY + Number(head.dataset.gap);
    const on = window.scrollY >= edge;
    if (!force && on === was) return;
    if (force) head.classList.add("no-anim");
    setHeadCompact(head, on);
    if (force) (void head.offsetHeight, head.classList.remove("no-anim"));
}
let headCompactBound = false;
function isMobileLayout() {
    return window.matchMedia("(width <= 512px)").matches;
}
function syncKeyboardOpenState() {
    const boardInput = document.getElementById("boardInput");
    const open = boardInput.style.display !== "none";
    const root = document.documentElement;
    open ? (root.dataset.kbOpen = "1") : delete root.dataset.kbOpen;
    root.style.setProperty("--kb-height", open && isMobileLayout() ? `${Math.ceil(boardInput.querySelector(".input-keyboard").getBoundingClientRect().height)}px` : "");
}
// 手機端由使用者觸發計算後，收起鍵盤並捲至手牌台，讓結果佔滿畫面
function revealResults() {
    if (!isMobileLayout()) return;
    if (document.getElementById("boardInput").style.display !== "none") toggleInput();
    const head = document.querySelector(".output-box-head");
    if (head.classList.contains("is-compact")) return;
    document.activeElement?.blur();
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
    window.scrollTo({ top: head.getBoundingClientRect().top + window.scrollY, behavior });
}
function bindHeadCompact() {
    if (headCompactBound) return;
    headCompactBound = true;
    let ticking = false;
    let lastMobile = isMobileLayout();
    const onScroll = () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => ((ticking = false), updateHeadCompact()));
    };
    const onResize = debounce(() => {
        const mobile = isMobileLayout();
        if (mobile !== lastMobile) (lastMobile = mobile, renderOutputHand());
        if (document.getElementById("boardInput").style.display !== "none") (drawInputCards(), adjustButtonsFontSize(), syncKeyboardOpenState());
        syncStickyHeadHeight();
        updateHeadCompact(true);
    }, 80);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", () => (updateHeadCompact(true), onResize()));
}
let mainPageRuleSyncBound = false;
function bindListener() {
    syncStickyHeadHeight();
    bindHeadCompact();
    const inputText = document.getElementById("inputText");
    if (inputText) {
        inputText.addEventListener("keydown", function (e) {
            if (e.key === "Enter" && !e.isComposing) (processInput(), revealResults());
        });
        document.querySelector(".section > div:has(> .primary-button)").addEventListener("click", (e) => {
            if (e.target.closest("button") && !e.target.closest("input")) revealResults();
        });
        inputText.addEventListener("input", () => {
            subkey_info = inputText.value;
        });
        initCalculatorSpaRouter();
        initScoreCardCollapsers();
        loadAllQuickStarts(applyMainPagePreset);
    }
    const viewSwitch = document.querySelector(".result-view-switch");
    if (viewSwitch) {
        bindTablistKeys(viewSwitch, "[data-result-view-btn]:not(:disabled)", (btn) => switchResultView(btn.dataset.resultViewBtn));
    }
    bindCrossRuleSyncListener();
    if (!mainPageRuleSyncBound) {
        mainPageRuleSyncBound = true;
        window.addEventListener("storage", (e) => {
            if (e.key === null) syncMainPageControlsFromRuleJson();
            else if (e.key.startsWith(RULE_STORAGE_PREFIX)) {
                const mode = e.key.slice(RULE_STORAGE_PREFIX.length);
                if (MAIN_PAGE_CONTROL_RULES[mode]) syncMainPageControlsFromRuleJson(mode);
            }
        });
        window.addEventListener("pageshow", (e) => {
            if (e.persisted) syncMainPageControlsFromRuleJson();
        });
    }
}
function toggleBox(boxId, textId, btnId, openKey, closeKey, onToggle) {
    const box = document.getElementById(boxId), btn = document.getElementById(btnId);
    const nextOpen = box.style.display === "none";
    box.style.display = nextOpen ? "block" : "none";
    if (textId) document.getElementById(textId).style.display = nextOpen ? "none" : "block";
    setFoldBtn(btn, nextOpen, closeKey, openKey);
    if (onToggle) onToggle(nextOpen);
}
window.toggleInput = () => {
    const wasInside = document.getElementById("boardInput").contains(document.activeElement);
    toggleBox("boardInput", "textInput", "inputButton", "toggle_in_open", "toggle_in_close", (open) => {
        if (open) (drawInputCards(), adjustButtonsFontSize());
        else if (wasInside) document.getElementById("inputButton").focus({ preventScroll: true });
        syncKeyboardOpenState();
        updateHeadCompact(true);
    });
};
window.toggleNote = () => toggleBox("inputNote", null, "inputNoteButton", "toggle_nt_show", "toggle_nt_hide");
function snapshotCalculatorState() {
    const outputCache = {};
    document.querySelectorAll('[id^="output-"], [id^="brief-output-"], [id^="time-"]').forEach((el) => (outputCache[el.id] = el.innerHTML));
    const boardInput = document.getElementById("boardInput");
    return {
        outputCache,
        dataCache: { ...resultDataCache },
        timeCache: { ...timeStateCache },
        inputText: document.getElementById("inputText").value,
        isBoardVis: boardInput.style.display !== "none",
        kbTab: Number(boardInput.dataset.kbTab || 0),
        hasResult: document.documentElement.dataset.hasResult || "",
    };
}
async function fetchAndSwapPageDOM(targetUrl, push) {
    const res = await fetch(targetUrl);
    if (res.ok === false) throw new Error(`HTTP ${res.status}`);
    const doc = new DOMParser().parseFromString(await res.text(), "text/html");
    const langScript = Array.from(doc.querySelectorAll("script")).find((s) => s.textContent.includes("var lang"));
    const targetLang = langScript ? eval(`(() => { ${langScript.textContent}; return lang; })()`) : lang;
    if (targetLang === lang && !push) return null;
    doc.querySelectorAll("script").forEach((s) => s.remove());
    document.body.innerHTML = doc.body.innerHTML;
    document.title = doc.title;
    document.documentElement.lang = doc.documentElement.lang;
    if (push) history.pushState(null, "", res.url || targetUrl);
    lang = targetLang;
    localStorage.setItem("mahjong-lang", lang);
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
    if (snapshot.hasResult) document.documentElement.dataset.hasResult = snapshot.hasResult;
    else delete document.documentElement.dataset.hasResult;
    if (snapshot.isBoardVis) {
        document.getElementById("boardInput").style.display = "block";
        document.getElementById("textInput").style.display = "none";
    }
    if (snapshot.kbTab) switchKeyboardTab(snapshot.kbTab);
    if (snapshot.hasResult === "1") prepareInputUI(snapshot.inputText);
    else drawInputCards();
    resultDataCache = { ...(snapshot.dataCache || {}) };
    timeStateCache = { ...(snapshot.timeCache || {}) };
    for (const [id, data] of Object.entries(resultDataCache)) applyResultToElement(id, data);
    for (const [id, state] of Object.entries(timeStateCache)) setTimeOutputState(id, state);
    for (let i = 0; i < document_scores_ids.length; ++i) {
        updateScoreVisiable(i, score_enabled[i] ? "block" : "none", true);
    }
    syncResultViewUI();
    setFoldBtn(document.getElementById("inputButton"), snapshot.isBoardVis, "toggle_in_close", "toggle_in_open");
    setFoldBtn(document.getElementById("inputNoteButton"), document.getElementById("inputNote").style.display !== "none", "toggle_nt_hide", "toggle_nt_show");
    if (!useHelper()) syncCardHelpers();
    document.querySelectorAll(".reference-sup:not([data-static-ref])").forEach((e) => e.remove());
    addReferenceMark();
    if (snapshot.isBoardVis) adjustButtonsFontSize();
    syncKeyboardOpenState();
}
async function switchLanguage(targetUrl, push = true) {
    const snapshot = snapshotCalculatorState();
    const urlHand = !push ? getUrlHandInput() : null;
    const needRecalc = Boolean(!push && urlHand !== null && urlHand !== snapshot.inputText);
    if (needRecalc) {
        snapshot.inputText = urlHand;
        snapshot.hasResult = "1";
    }
    try {
        const targetLang = await fetchAndSwapPageDOM(targetUrl, push);
        if (!targetLang) return;
        restoreCalculatorState(snapshot, targetLang);
        if (push) sendMjStats("visit");
        if (needRecalc) {
            subkey_info = urlHand;
            startWorkerCalculation();
        }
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
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        const a = e.target.closest(".lang-group a");
        if (!a || a.classList.contains("lang-btn") || a.classList.contains("active")) return;
        const href = a.getAttribute("href");
        if (!href || href.startsWith("javascript:")) return;
        const targetLang = normalizeAppLang(a.getAttribute("lang"));
        const inputVal = aids ? document.getElementById("inputText")?.value : undefined;
        const targetUrl = targetLang ? `${getCalcPageUrl(targetLang)}${getCalcSearch(inputVal)}` : href;
        e.preventDefault();
        switchLanguage(targetUrl);
    });
    window.addEventListener("popstate", function () {
        switchLanguage(window.location.href, false);
    });
}
window.initCalculatorSpaRouter = initCalculatorSpaRouter;

const MJ_STATS_HOST_RE = /(?:^|\.)(?:sanbaiman|sheauhaw)\.com$/i;
const MJ_STATS_IGNORE_KEY = "mj-stats-ignore";
function syncMjStatsIgnoreFromUrl() {
    if (!window.location?.search) return;
    const params = new URLSearchParams(window.location.search);
    const flag = params.get("mj_ignore");
    if (flag !== "1" && flag !== "0") return;
    if (flag === "1") localStorage.setItem(MJ_STATS_IGNORE_KEY, "1");
    else localStorage.removeItem(MJ_STATS_IGNORE_KEY);
    params.delete("mj_ignore");
    const qs = params.toString();
    history.replaceState(null, "", window.location.pathname + (qs ? "?" + qs : "") + window.location.hash);
}
function isMjStatsIgnored() {
    return window.navigator?.webdriver
        || !MJ_STATS_HOST_RE.test(window.location.hostname || "")
        || localStorage.getItem(MJ_STATS_IGNORE_KEY) === "1";
}
function getMjVisitorId() {
    let vid = localStorage.getItem("mj-vid");
    if (!vid) {
        vid = crypto.randomUUID
            ? crypto.randomUUID()
            : Array.from(crypto.getRandomValues(new Uint8Array(16)), (b) => b.toString(16).padStart(2, "0")).join("");
        localStorage.setItem("mj-vid", vid);
    }
    return vid;
}
function sendMjStats(type, event = "") {
    if (isMjStatsIgnored()) return;
    const payload = {
        type,
        vid: getMjVisitorId(),
        page: window.location.pathname || "/",
        lang: normalizeAppLang(window.lang) || "cn",
        device: isMobileLayout() ? "mobile" : "desktop",
        ref: type === "visit" ? (document.referrer || "") : ""
    };
    if (event) payload.event = event;
    fetch("/api/mj-stats/hit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        keepalive: true
    }).catch(() => {});
}
const mjStatsSentEvents = new Set();
function trackMahjongEngage(event = "") {
    const scope = event ? "ev:" + event : (window.location.pathname || "/");
    const key = "mj-eng:" + scope;
    if (mjStatsSentEvents.has(key) || sessionStorage.getItem(key)) return;
    mjStatsSentEvents.add(key);
    sessionStorage.setItem(key, "1");
    sendMjStats("engage", event);
}
syncMjStatsIgnoreFromUrl();
window.addEventListener?.("load", () => setTimeout(() => sendMjStats("visit"), 0));
