"use strict";

const SKIN_CATALOG = [
    // 標準牌畫（與主頁下拉選單順序一致）
    { id: "light", group: "standard", i18nKey: "skin_light", badges: ["JP_YAKUNAME_98"] },
    { id: "dark", group: "standard", i18nKey: "skin_dark", badges: ["JP_YAKUNAME_98", "skin_badge_dark"], darkPreview: true },
    { id: "common", group: "standard", i18nKey: "skin_common", badges: ["flowers"] },
    { id: "taiwan", group: "standard", i18nKey: "skin_taiwan", badges: ["flowers"] },
    { id: "tofu", group: "standard", i18nKey: "skin_op", badges: ["JP_YAKUNAME_98"] },
    // 其他牌畫
    { id: "ms-cat", group: "featured", i18nKey: "skin_ms_cat", badges: ["JP_YAKUNAME_98", "joker"] },
    { id: "ms-mermaid", group: "featured", i18nKey: "skin_ms_mermaid", badges: ["JP_YAKUNAME_98", "joker"] },
    { id: "tencent", group: "featured", i18nKey: "skin_qq", badges: ["JP_YAKUNAME_98", "flowers", "joker"] },
    { id: "hk", group: "featured", i18nKey: "skin_hk", badges: ["JP_YAKUNAME_98", "flowers"] },
    { id: "nikki", group: "featured", i18nKey: "skin_nn", badges: ["JP_YAKUNAME_98", "flowers", "joker", "skin_badge_custom_base"] },
    { id: "saki-zenkoku", group: "featured", i18nKey: "skin_saki_zenkoku", badges: ["JP_YAKUNAME_98", "skin_badge_flowers_4"] },
    { id: "saki-ver2.0", group: "featured", i18nKey: "skin_saki_ver2", badges: ["JP_YAKUNAME_98", "skin_badge_flowers_4"] },
    { id: "ff14", group: "featured", i18nKey: "skin_dm", badges: ["JP_YAKUNAME_98"] }
];

const CURATED_SKIN_IDS = new Set(SKIN_CATALOG.map((item) => item.id));

// 全套牌面：電腦端顯示全套 56 張；移動端（<= 512px）透過既有 .cmp-word-long 僅保留 10 張代表牌單行呈現
const MOBILE_KEEP_KEYS = new Set(["0", "4r", "9", "18", "27", "31", "32", "33", "34", "42"]);
const FULL_TILES = [
    ...[0, 1, 2, 3, 4, 5, 6, 7, 8].map((n) => ({ id: n })), { id: 4, sp: 1 },
    ...[9, 10, 11, 12, 13, 14, 15, 16, 17].map((n) => ({ id: n })), { id: 13, sp: 1 },
    ...[18, 19, 20, 21, 22, 23, 24, 25, 26].map((n) => ({ id: n })), { id: 22, sp: 1 },
    ...[27, 28, 29, 30, 31, 32, 33].map((n) => ({ id: n })), { id: 31, sp: 1 }, "back",
    ...[34, 35, 36, 37, 38, 39, 40, 41].map((n) => ({ id: n })),
    ...[42, 43, 44, 45, 46, 47, 48, 49, 50].map((n) => ({ id: n }))
];

function tileKey(t) {
    if (t === "back") return "back";
    return t.sp ? `${t.id}r` : String(t.id);
}

function renderWithSkin(skinId, renderFn) {
    const prev = cardskin;
    cardskin = skinId;
    try {
        return renderFn();
    } finally {
        cardskin = prev;
    }
}

function renderSkinPreviewHtml(skinId) {
    return renderWithSkin(skinId, () => {
        const tilesHtml = FULL_TILES.map((t) => {
            const html = t === "back" ? outputCardImageBack() : outputCardImage([t], 0);
            return MOBILE_KEEP_KEYS.has(tileKey(t)) ? html : html.replace('class="card-div', 'class="card-div cmp-word-long');
        }).join("");
        return `<div class="skin-tile-row">${tilesHtml}</div>`;
    });
}

function buildSkinCardHtml(item) {
    const isActive = cardskin === item.id;
    const cardCls = [
        "skin-card",
        isActive && "is-active",
        item.darkPreview && "is-dark-preview"
    ].filter(Boolean).join(" ");
    const badgesHtml = item.badges.map((key) => `<li class="skin-badge" data-i18n="${key}"></li>`).join("");
    const applyKey = isActive ? "skin_status_active" : "skin_action_apply";

    return `<article class="${cardCls}" data-skin-id="${item.id}">
        <header class="skin-card-head">
            <h3 class="skin-card-title" data-i18n="${item.i18nKey}"></h3>
            <code class="skin-code-tag">${item.id}</code>
            <span class="skin-status-pill" data-i18n="skin_status_active"${isActive ? "" : " hidden"}></span>
        </header>
        <div class="skin-preview" data-skin-preview="${item.id}">${renderSkinPreviewHtml(item.id)}</div>
        <footer class="skin-card-foot">
            <ul class="skin-badges">${badgesHtml}</ul>
            <div class="skin-card-actions">
                <button type="button" class="skin-apply-btn" data-apply-skin="${item.id}" aria-pressed="${String(isActive)}" data-i18n="${applyKey}"></button>
            </div>
        </footer>
    </article>`;
}

function syncCustomBanner() {
    const banner = document.getElementById("skin-custom-banner");
    const isCustom = !CURATED_SKIN_IDS.has(cardskin);
    banner.hidden = !isCustom;
    if (!isCustom) return;
    document.getElementById("skin-custom-banner-text").innerHTML = loc.skin_custom_active_note.replace("{code}", cardskin);
    document.getElementById("skin-custom-banner-preview").innerHTML = renderSkinPreviewHtml(cardskin);
}

function syncActiveSkinUI() {
    document.querySelectorAll(".skin-card").forEach((card) => {
        const active = card.dataset.skinId === cardskin;
        card.classList.toggle("is-active", active);
        card.querySelector(".skin-status-pill").hidden = !active;
        const applyBtn = card.querySelector(".skin-apply-btn");
        applyBtn.setAttribute("aria-pressed", String(active));
        applyBtn.setAttribute("data-i18n", active ? "skin_status_active" : "skin_action_apply");
        translateNode(applyBtn);
    });
    syncCustomBanner();
}

function renderSkinCatalog() {
    const mainBox = document.getElementById("skin-main-box");
    const stdItems = SKIN_CATALOG.filter((item) => item.group === "standard");
    const featItems = SKIN_CATALOG.filter((item) => item.group === "featured");
    document.getElementById("skin-count-standard").textContent = String(stdItems.length);
    document.getElementById("skin-count-featured").textContent = String(featItems.length);
    document.getElementById("skin-grid-standard").innerHTML = stdItems.map(buildSkinCardHtml).join("");
    document.getElementById("skin-grid-featured").innerHTML = featItems.map(buildSkinCardHtml).join("");
    replacei18n(mainBox, lang);
    syncCustomBanner();
}

function applyLanguage(rawLang, updateUrl = true) {
    applyAppLanguage(rawLang, {
        updateUrl,
        syncSkin: true,
        onApplied: () => {
            renderSkinCatalog();
        }
    });
}

function initSkinPage() {
    initThemeSwitcher();
    initCustomSelects();
    updateCardSkin(getInitialCardSkin());
    applyLanguage(getInitialAppLang(), false);

    bindLangButtons((nextLang) => applyLanguage(nextLang, true));

    document.getElementById("skin-main-box").addEventListener("click", (e) => {
        const applyBtn = e.target.closest("[data-apply-skin]");
        if (applyBtn) {
            const nextSkin = applyBtn.dataset.applySkin;
            updateCardSkin(nextSkin);
            if (getUrlCardSkin() && getUrlCardSkin() !== nextSkin) updateAppUrlParams({ skin: null });
        }
    });

    document.addEventListener("cardskinchange", syncActiveSkinUI);
    window.addEventListener("storage", (e) => {
        if (e.key === "cardskin") updateCardSkin(getInitialCardSkin());
    });
}

document.addEventListener("DOMContentLoaded", initSkinPage);
