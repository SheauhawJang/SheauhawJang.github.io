(function () {
    "use strict";

    const changelog_loc_all = {
        changelog_page_title: {
            cn: "{changelog_title} - 麻将多功能计算器",
            tw: "{changelog_title} - 麻將多功能計算機",
            hk: "{changelog_title} - 麻雀多功能計算機",
            ja: "{changelog_title} - 麻雀牌理・点数計算ツール",
            en: "{changelog_title} - Mahjong Theory & Score Calculator"
        },
        changelog_title: { cn: "更新日志", tw: "更新日誌", hk: "更新日誌", ja: "更新履歴", en: "Changelog" },
        changelog_subtitle: {
            cn: "记录主计算器、{GB_FANNAME_86}模拟器与规则管理页面的版本迭代历史。",
            tw: "記錄主計算機、{GB_FANNAME_86}模擬器與規則管理頁面的版本迭代歷史。",
            hk: "記錄主計算機、{GB_FANNAME_86}模擬器同規則管理頁面嘅版本更新歷史。",
            ja: "メイン計算機・{GB_FANNAME_86}シミュレーター・ルール管理ページの更新履歴です。",
            en: "Release history for the main calculator, <span class='fan'>{GB_FANNAME_86}</span> simulator, and rule management page."
        },
        changelog_latest: { cn: "最新", tw: "最新", hk: "最新", ja: "最新", en: "Latest" }
    };

    Object.assign(loc_all, changelog_loc_all);

    const CHANGELOG_ENTRIES = [
        {
            ver: "v5.0.1",
            date: "2026-12-06",
            items: {
                cn: [
                    "新增独立更新日志页面（changelog.html）与共用{rule_quick_start}模板（quick-start.html），立直{rule_quick_start}改为分组展示，并新增{rule_name_jp_101}与{rule_name_jp_jmf_22}。",
                    "规则页（rule.html）新增立直天井与场底／役满等价番数设置、{JP_YAKUNAME_36} 20 符与{JP_YAKUNAME_31}加符配置，以及番种／役种表按番数复选筛选功能。",
                    "立直点数结算改用 BigInt 精确计算并修正三麻均摊自摸格式化，同时按语系调整规则页默认标签顺序与完善旧版规则数据版本迁移。"
                ],
                tw: [
                    "新增獨立更新日誌頁面（changelog.html）與共用{rule_quick_start}範本（quick-start.html），立直{rule_quick_start}改為分組顯示，並新增{rule_name_jp_101}與{rule_name_jp_jmf_22}。",
                    "規則頁（rule.html）新增立直天井與場底／役滿等價翻數設定、{JP_YAKUNAME_36} 20 符與{JP_YAKUNAME_31}加符設定，以及台種／役種表依番數複選篩選功能。",
                    "立直點數結算改用 BigInt 精確計算並修正三麻均攤自摸格式化，同時依語系調整規則頁預設分頁順序與完善舊版規則資料版本遷移。"
                ],
                hk: [
                    "新增獨立更新日誌頁面（changelog.html）同共用{rule_quick_start}範本（quick-start.html），立直{rule_quick_start}改做分組顯示，並新增{rule_name_jp_101}同{rule_name_jp_jmf_22}。",
                    "規則頁（rule.html）新增立直天井同場底／役滿等價番數設定、{JP_YAKUNAME_36} 20 符同{JP_YAKUNAME_31}加符設定，以及番種／役種表按番數複選篩選功能。",
                    "立直點數結算改用 BigInt 精確計算並修正三麻均攤自摸格式化，同時按語系調整規則頁預設分頁順序同完善舊版規則資料版本遷移。"
                ],
                ja: [
                    "独立した更新履歴ページ（changelog.html）と共通の{rule_quick_start}テンプレート（quick-start.html）を新設し、立直の{rule_quick_start}をグループ分けして{rule_name_jp_101}と{rule_name_jp_jmf_22}を追加。",
                    "ルール管理ページ（rule.html）に立直の天井・場ゾロ・役満換算翻数設定、{JP_YAKUNAME_36}の 20 符および{JP_YAKUNAME_31}の加符設定、翻数による複数選択フィルターを追加。",
                    "立直の点数計算を BigInt による厳密計算へ移行して三麻の均等ツモ表記を修正し、言語別の初期タブ順と旧版ルールデータのバージョン移行を整備。"
                ],
                en: [
                    "Added dedicated Changelog page (changelog.html) and shared {rule_quick_start} templates (quick-start.html), grouped Riichi {rule_quick_start} presets, and added {rule_name_jp_101} and {rule_name_jp_jmf_22}.",
                    "Added Riichi limit/ceiling, base-han, and yakuman-equivalent settings, <span class='fan'>{JP_YAKUNAME_36}</span> 20-fu and <span class='fan'>{JP_YAKUNAME_31}</span> bonus-fu options, plus multi-select score filtering on rule.html.",
                    "Switched Riichi payout calculation to exact BigInt arithmetic, fixed 3-player equal-tsumo formatting, aligned locale default tab order, and added rule-version migration."
                ]
            }
        },
        {
            ver: "v5.0.0",
            date: "2026-12-05",
            items: {
                cn: [
                    "新增独立规则设置与役番图鉴页面（rule.html），支持国标、立直与{mode_sc_name}完整规则自定义、预设对照表及 JSON 导入导出。",
                    "新增各番种与役种详细说明、日麻役种假名读音标注与国标拼音标注，以及动态生成标准{win}例牌并一键带入主计算器。",
                    "拆分五语系静态参考表（reference-table-*.html），强化算分规则停用联动保护并统一五语系术语与插值规范。"
                ],
                tw: [
                    "新增獨立規則設定與台種／役種圖鑑頁面（rule.html），支援國標、立直與{mode_sc_name}完整規則自訂、對照表及 JSON 匯入匯出。",
                    "新增各台種與役種詳細說明、日麻役種假名讀音標註與國標拼音標註，以及動態生成標準{win}例牌並一鍵帶入主計算機。",
                    "拆分五語系靜態參考表（reference-table-*.html），強化算分規則停用連動保護並統一五語系術語與插值規範。"
                ],
                hk: [
                    "新增獨立規則設定同番種／役種圖鑑頁面（rule.html），支援國標、立直同{mode_sc_name}完整規則自訂、對照表同 JSON 匯入匯出。",
                    "新增各番種同役種詳細說明、日麻役種假名讀音標註同國標拼音標註，以及動態生成標準{win}例牌並一鍵帶入主計算機。",
                    "拆分五語系靜態參考表（reference-table-*.html），強化算分規則停用連動保護並統一五語系術語同插值規範。"
                ],
                ja: [
                    "独立したルール管理・役一覧ページ（rule.html）を新設し、国標・立直・{mode_sc_name}の個別設定、公式ルール比較表、JSON 入出力に対応。",
                    "各役・番種の詳細解説、立直役のルビ・ローマ字表記と国標ピンイン表記、さらに動的生成した{win}例題をワンクリックで計算機へ送る機能を追加。",
                    "5言語の参照表（reference-table-*.html）を分離し、無効ルールの連動ガードと多言語用語・補間ルールを統一。"
                ],
                en: [
                    "Added dedicated Rule Management & Reference page (rule.html) with full MCR, Riichi, and {mode_sc_name} customization, preset comparison, and JSON import/export.",
                    "Added detailed scoring rules, Japanese readings/romaji and Chinese pinyin annotations, plus procedural {win} examples with one-click calculator launch.",
                    "Extracted per-locale reference tables (reference-table-*.html), hardened inactive-rule guards, and unified 5-locale terminology."
                ]
            }
        },
        {
            ver: "v4.9.1",
            date: "2026-11-15",
            items: {
                cn: [
                    "新增{GB_FANNAME_86}模拟器（tenhou.html），支持四人立直、三人立直、万象修罗、{mode_gb_name}、{mode_sc_name}与{mode_tw_name}的蒙特卡洛牌山抽样统计。",
                    "新增桌面端左侧导航栏与移动端底部导航栏，抽出纯函数例牌生成模块 mahjong-generator.js 与跨页页脚字典。"
                ],
                tw: [
                    "新增{GB_FANNAME_86}模擬器（tenhou.html），支援四人立直、三人立直、萬象修羅、{mode_gb_name}、{mode_sc_name}與{mode_tw_name}的蒙地卡羅牌山抽樣統計。",
                    "新增桌面端左側導航欄與行動端底部導航欄，抽出純函式例牌生成模組 mahjong-generator.js 與跨頁頁腳字典。"
                ],
                hk: [
                    "新增{GB_FANNAME_86}模擬器（tenhou.html），支援四人立直、三人立直、萬象修羅、{mode_gb_name}、{mode_sc_name}同{mode_tw_name}嘅蒙特卡洛牌山抽樣統計。",
                    "新增桌面端左側導航欄同流動端底部導航欄，抽出純函式例牌生成模組 mahjong-generator.js 同跨頁頁腳字典。"
                ],
                ja: [
                    "{GB_FANNAME_86}シミュレーター（tenhou.html）を新設し、四麻・三麻・万象修羅・{mode_gb_name}・{mode_sc_name}・{mode_tw_name}のモンテカルロ試行に対応。",
                    "PC 用左ナビゲーションとモバイル用ボトムナビを追加し、純粋関数ジェネレーター mahjong-generator.js と共通フッター辞書を分離。"
                ],
                en: [
                    "Added the <span class='fan'>{GB_FANNAME_86}</span> Simulator (tenhou.html) supporting Monte Carlo sampling across 4P/3P Riichi, Limitless Asura, MCR, {mode_sc_name}, and {mode_tw_name}.",
                    "Added desktop side rail and mobile bottom navigation, and extracted pure hand generators into mahjong-generator.js."
                ]
            }
        },
        {
            ver: "v4.9.0",
            date: "2026-10-29",
            items: {
                cn: [
                    "国标与立直计算器新增「{ui_win_tile_judge}」（{ui_rightmost}／{ui_leftmost}／{ui_maximum}／{ui_minimum}），支持跳牌与反则插入后自摸判断。",
                    "重写 mahjong-score.js 国标组合番种计算目录化与动态规划缓存引擎。"
                ],
                tw: [
                    "國標與立直計算機新增「{ui_win_tile_judge}」（{ui_rightmost}／{ui_leftmost}／{ui_maximum}／{ui_minimum}），支援跳牌與反則插入後自摸判斷。",
                    "重寫 mahjong-score.js 國標組合番種計算目錄化與動態規劃快取引擎。"
                ],
                hk: [
                    "國標同立直計算機新增「{ui_win_tile_judge}」（{ui_rightmost}／{ui_leftmost}／{ui_maximum}／{ui_minimum}），支援跳牌同反則插入後自摸判斷。",
                    "重寫 mahjong-score.js 國標組合番種計算目錄化同動態規劃快取引擎。"
                ],
                ja: [
                    "国標・立直計算機に「{ui_win_tile_judge}」（{ui_rightmost}・{ui_leftmost}・{ui_maximum}・{ui_minimum}）を追加。",
                    "mahjong-score.js の国標複合番計算カタログと DP キャッシュエンジンを全面刷新。"
                ],
                en: [
                    "Added {ui_win_tile_judge} options ({ui_rightmost}, {ui_leftmost}, {ui_maximum}, {ui_minimum}) for MCR and Riichi scoring.",
                    "Rewrote the MCR composite-fan catalog and dynamic-programming cache engine in mahjong-score.js."
                ]
            }
        },
        {
            ver: "v4.8.9",
            date: "2026-10-18",
            items: {
                cn: [
                    "界面重构为分页标签面板并新增 4 套主题色切换（绿／粉／蓝／深色），统一牌面尺寸比例与叠加层，主牌画升级为 PNG。",
                    "新增{skin_saki_zenkoku}、{skin_saki_ver2}、{skin_qqold}、{skin_dm}与雀魂补图资源。",
                    "新增 MONDO TV 预设与 22 套立直规则对比表格。"
                ],
                tw: [
                    "介面重構為分頁標籤面板並新增 4 套主題色切換（綠／粉／藍／深色），統一牌面尺寸比例與疊加層，主牌畫升級為 PNG。",
                    "新增{skin_saki_zenkoku}、{skin_saki_ver2}、{skin_qqold}、{skin_dm}與雀魂補圖資源。",
                    "新增 MONDO TV 預設與 22 套立直規則對照表格。"
                ],
                hk: [
                    "介面重構做分頁標籤面板並新增 4 套主題色切換（綠／粉／藍／深色），統一牌面尺寸比例同疊加層，主牌畫升級為 PNG。",
                    "新增{skin_saki_zenkoku}、{skin_saki_ver2}、{skin_qqold}、{skin_dm}同雀魂補圖資源。",
                    "新增 MONDO TV 預設同 22 套立直規則對照表格。"
                ],
                ja: [
                    "タブパネル構造へ刷新し4色のテーマ切替を追加。牌サイズ比率とオーバーレイ描画を統一し、基本牌画像を PNG 化。",
                    "{skin_saki_zenkoku}・{skin_saki_ver2}・{skin_qqold}・{skin_dm} などの牌画スキンを追加。",
                    "MONDO TV プリセットと22種の立直ルール比較表を追加。"
                ],
                en: [
                    "Refactored output into tabbed panels with 4 color themes (Green, Pink, Blue, Dark), unified tile aspect ratios/overlays, and upgraded base tiles to PNG.",
                    "Added {skin_saki_zenkoku}, {skin_saki_ver2}, {skin_qqold}, and {skin_dm} tile skins.",
                    "Added the MONDO TV preset and 22-ruleset Riichi comparison table."
                ]
            }
        },
        {
            ver: "v4.8.8",
            date: "2026-09-03",
            items: {
                cn: [
                    "强化副露与手牌局部编辑及虚拟补牌处理，调整青雀代理分页与按钮样式。",
                    "补充国标{GB_FANNAME_56}、暗刻暗杠与天地人相关规则提示。"
                ],
                tw: [
                    "強化副露與手牌局部編輯及虛擬補牌處理，調整按鈕樣式。",
                    "補充國標{GB_FANNAME_56}、暗刻暗槓與天地人相關規則提示。"
                ],
                hk: [
                    "強化副露同手牌局部編輯及虛擬補牌處理，調整按鈕樣式。",
                    "補充國標{GB_FANNAME_56}、暗刻暗槓同天地人相關規則提示。"
                ],
                ja: [
                    "副露と手牌の部分編集・仮想補牌処理を強化し、ボタンスタイルを調整。",
                    "国標の{GB_FANNAME_56}・暗刻暗槓および天地人関連のルール注釈を拡充。"
                ],
                en: [
                    "Improved partial meld/hand editing and virtual padding, and refined button styling.",
                    "Expanded MCR <span class='fan'>{GB_FANNAME_56}</span>, concealed pung/kong, and blessing rule tooltips."
                ]
            }
        },
        {
            ver: "v4.8.7",
            date: "2026-08-08",
            items: {
                cn: [
                    "新增香港粤语版主页面（mahjong-hk.html），将字典升级为五语系对象结构。",
                    "牌画皮肤切换改用自定义下拉菜单组件。"
                ],
                tw: [
                    "新增香港粵語版主頁面（mahjong-hk.html），將字典升級為五語系物件結構。",
                    "牌畫皮膚切換改用自訂下拉選單元件。"
                ],
                hk: [
                    "新增香港粵語版主頁面（mahjong-hk.html），將字典升級做五語系物件結構。",
                    "牌畫皮膚切換改用自訂下拉選單組件。"
                ],
                ja: [
                    "香港広東語版ページ（mahjong-hk.html）を追加し、辞書を5言語オブジェクト構造へ移行。",
                    "牌画スキン選択をカスタムドロップダウンに変更。"
                ],
                en: [
                    "Added Hong Kong Cantonese page (mahjong-hk.html) and migrated dictionary to a 5-locale object structure.",
                    "Replaced the tile-skin selector with a custom dropdown component."
                ]
            }
        },
        {
            ver: "v4.8.6",
            date: "2026-08-06",
            items: {
                cn: [
                    "新增{skin_nn}皮肤，扩展立直役种语音库至 6 位角色。",
                    "国标设置扩展至 74 项，新增庄家幺二制、无风场、{GB_FANNAME_8A}与{GB_FANNAME_91}等地方番种选项并修正对子判定。"
                ],
                tw: [
                    "新增{skin_nn}皮膚，擴展立直役種語音庫至 6 位角色。",
                    "國標設定擴展至 74 項，新增莊家幺二制、無風場、{GB_FANNAME_8A}與{GB_FANNAME_91}等地方番種選項並修正對子判定。"
                ],
                hk: [
                    "新增{skin_nn}皮膚，擴展立直役種語音庫至 6 位角色。",
                    "國標設定擴展至 74 項，新增莊家幺二制、無風場、{GB_FANNAME_8A}同{GB_FANNAME_91}等地方番種選項並修正對子判定。"
                ],
                ja: [
                    "{skin_nn}スキンを追加し、役読み上げボイスを6キャラクターへ拡張。",
                    "国標設定を74項目に拡張し、親幺二制・場風なし・{GB_FANNAME_8A}・{GB_FANNAME_91}等を追加。"
                ],
                en: [
                    "Added {skin_nn} skin and expanded Riichi yaku voice lines to 6 characters.",
                    "Expanded MCR settings to 74 slots including Dealer 1-2, no prevalent wind, <span class='fan'>{GB_FANNAME_8A}</span>, and <span class='fan'>{GB_FANNAME_91}</span>."
                ]
            }
        },
        {
            ver: "v4.8.5",
            date: "2026-01-28",
            items: {
                cn: [
                    "新增立直役种语音播报功能（首发一姬语音）。",
                    "{mode_sc_name}新增死听判定开关并将 MIL 正名为国际麻将联盟；调整国标{GB_FANNAME_64}等选项。"
                ],
                tw: [
                    "新增立直役種語音播報功能（首發一姬語音）。",
                    "{mode_sc_name}新增死聽判定開關並將 MIL 正名為國際麻將聯盟；調整國標{GB_FANNAME_64}等選項。"
                ],
                hk: [
                    "新增立直役種語音播報功能（首發一姬語音）。",
                    "{mode_sc_name}新增死叫判定開關並將 MIL 正名做國際麻將聯盟；調整國標{GB_FANNAME_64}等選項。"
                ],
                ja: [
                    "立直役の音声読み上げ機能（一姫）を追加。",
                    "{mode_sc_name}に死聴判定を追加し、国標の{GB_FANNAME_64}などの項目を調整。"
                ],
                en: [
                    "Added Riichi yaku voice playback (starting with Ichihime).",
                    "Added dead-wait setting to {mode_sc_name} and refined MCR <span class='fan'>{GB_FANNAME_64}</span> options."
                ]
            }
        },
        {
            ver: "v4.8.4",
            date: "2026-01-25",
            items: {
                cn: [
                    "{mode_sc_name}倍数计算器上线，内置 6 套快速预设、点数支付与封顶设置。",
                    "国标新增可调式封顶{GB_FAN_unit}数与必然{GB_FANNAME_64}；Worker 启用时间戳缓存版本。"
                ],
                tw: [
                    "{mode_sc_name}倍數計算機上線，內建 6 套快捷預設、點數支付與封頂設定。",
                    "國標新增可調式封頂{GB_FAN_unit}數與必然{GB_FANNAME_64}；Worker 啟用時間戳記快取版本。"
                ],
                hk: [
                    "{mode_sc_name}倍數計算機上線，內建 6 套快捷預設、點數支付同例牌設定。",
                    "國標新增可調式例牌{GB_FAN_unit}數同必然{GB_FANNAME_64}；Worker 啟用時間戳快取版本。"
                ],
                ja: [
                    "{mode_sc_name}計算機を実装し、6種のプリセット・点数精算・満貫設定に対応。",
                    "国標に可変上限設定と必然の{GB_FANNAME_64}を追加し、Worker にタイムスタンプ版数を導入。"
                ],
                en: [
                    "Launched the {mode_sc_name} multiplier calculator with 6 presets, payout modes, and fan caps.",
                    "Added configurable MCR cap and inevitable <span class='fan'>{GB_FANNAME_64}</span>; added timestamped Worker cache versions."
                ]
            }
        },
        {
            ver: "v4.8.3",
            date: "2026-01-20",
            items: {
                cn: [
                    "新增{mode_sc_name}牌理分页与 UI 防抖优化。",
                    "扩展{pair7}、{kokushi}、全不靠与{GB_FANNAME_35}等专项随机{win}生成。"
                ],
                tw: [
                    "新增{mode_sc_name}牌理分頁與 UI 防抖優化。",
                    "擴展{pair7}、{kokushi}、全不靠與{GB_FANNAME_35}等專項隨機{win}生成。"
                ],
                hk: [
                    "新增{mode_sc_name}牌理分頁同 UI 防抖優化。",
                    "擴展{pair7}、{kokushi}、全不靠同{GB_FANNAME_35}等專項隨機{win}生成。"
                ],
                ja: [
                    "{mode_sc_name}の牌理タブと UI デバウンスを追加。",
                    "{pair7}・{kokushi}・全不靠・{GB_FANNAME_35}などのランダム{win}生成を拡充。"
                ],
                en: [
                    "Added the {mode_sc_name} tile-efficiency tab and UI debouncing.",
                    "Expanded specialized winning hand generators for {pair7}, {kokushi}, knitted hands, etc."
                ]
            }
        },
        {
            ver: "v4.8.2",
            date: "2026-01-19",
            items: {
                cn: ["统一各输出区折叠按钮状态并整理随机生成函数。"],
                tw: ["統一各輸出區摺疊按鈕狀態並整理隨機生成函式。"],
                hk: ["統一各輸出區收埋按鈕狀態並整理隨機生成函式。"],
                ja: ["各出力欄の折りたたみ表示とランダム生成関数を統一。"],
                en: ["Unified output collapse toggles and cleaned up random hand helpers."]
            }
        },
        {
            ver: "v4.8.1",
            date: "2026-01-19",
            items: {
                cn: [
                    "新增三人立直麻将算点（含北宝牌、拔北与多种自摸损结算）及算分分页切换。",
                    "移除旧版 mahjong-mmc.js 并在输入彩蛋中加入日期特例。"
                ],
                tw: [
                    "新增三人立直麻將算點（含北加分牌、拔北與多種自摸損結算）及算分分頁切換。",
                    "移除舊版 mahjong-mmc.js 並在輸入彩蛋中加入日期特例。"
                ],
                hk: [
                    "新增三人立直麻雀算點（含北懸賞牌、拔北同多種自摸損結算）及算分分頁切換。",
                    "移除舊版 mahjong-mmc.js 並喺輸入彩蛋加入日期特例。"
                ],
                ja: [
                    "三人立直麻雀の点数計算（北ドラ・抜きドラ・各種ツモ損精算）と計算タブ切替を追加。",
                    "旧 mahjong-mmc.js を廃止。"
                ],
                en: [
                    "Added 3-Player Riichi scoring (North/Nuki Dora and tsumo-loss payout rules) and score tab switching.",
                    "Removed legacy mahjong-mmc.js."
                ]
            }
        },
        {
            ver: "v4.8.0",
            date: "2026-01-15",
            items: {
                cn: [
                    "牌理输出改为分页标签切换，引入 replacei18n() 动态多语系引擎。",
                    "新增{skin_tw}、{skin_op}选项及{JP_YAKUNAME_96}／{JP_YAKUNAME_97}指示快捷按键。"
                ],
                tw: [
                    "牌理輸出改為分頁標籤切換，引入 replacei18n() 動態多語系引擎。",
                    "新增{skin_tw}、{skin_op}選項及{JP_YAKUNAME_96}／{JP_YAKUNAME_97}指示快捷按鍵。"
                ],
                hk: [
                    "牌理輸出改為分頁標籤切換，引入 replacei18n() 動態多語系引擎。",
                    "新增{skin_tw}、{skin_op}選項同{JP_YAKUNAME_96}／{JP_YAKUNAME_97}指示快捷按鍵。"
                ],
                ja: [
                    "牌理結果をタブ切替式に変更し、replacei18n() 動的翻訳エンジンを導入。",
                    "{skin_tw}・{skin_op}と{JP_YAKUNAME_96}・{JP_YAKUNAME_97}表示入力ボタンを追加。"
                ],
                en: [
                    "Switched tile-efficiency output to tabs and introduced the replacei18n() engine.",
                    "Added {skin_tw}, {skin_op}, and {JP_YAKUNAME_96}/{JP_YAKUNAME_97} indicator buttons."
                ]
            }
        },
        {
            ver: "v4.7.14",
            date: "2025-12-04",
            items: {
                cn: ["新增副露进张提示（{chi}／{pong}对比显示），牌理结果改为 Grid 布局。"],
                tw: ["新增副露進張提示（{chi}／{pong}對比顯示），牌理結果改為 Grid 版面。"],
                hk: ["新增副露進張提示（{chi}／{pong}對比顯示），牌理結果改為 Grid 佈局。"],
                ja: ["副露（{chi}・{pong}）による受け入れ変化のヒントと Grid レイアウトを追加。"],
                en: ["Added open-call ({chi}/{pong}) efficiency hints and Grid layout for analysis output."]
            }
        },
        {
            ver: "v4.7.13",
            date: "2025-12-03",
            items: {
                cn: ["立直扩展 5／6 {JP_FAN_unit}（含副露减{JP_FAN_unit}）与点数尾数修正选项。"],
                tw: ["立直擴充 5／6 {JP_FAN_unit}（含副露減{JP_FAN_unit}）與點數尾數修正選項。"],
                hk: ["立直擴充 5／6 {JP_FAN_unit}（含副露減{JP_FAN_unit}）同點數尾數修正選項。"],
                ja: ["立直に 5・6 {JP_FAN_unit}（食い下がり含む）および点数端数処理オプションを追加。"],
                en: ["Added 5/6 {JP_FAN_unit} (incl. open reduction) and score rounding options for Riichi."]
            }
        },
        {
            ver: "v4.7.12",
            date: "2025-12-01",
            items: {
                cn: ["牌理演算加入{kang}进张评估；国标新增{GB_FANNAME_46}状态。"],
                tw: ["牌理演算加入{kang}進張評估；國標新增{GB_FANNAME_46}狀態。"],
                hk: ["牌理演算加入{kang}進張評估；國標新增{GB_FANNAME_46}狀態。"],
                ja: ["牌理計算に{kang}による向聴・受け入れ評価を追加し、国標に{GB_FANNAME_46}状態を追加。"],
                en: ["Added {kang} efficiency evaluation to theory worker and <span class='fan'>{GB_FANNAME_46}</span> status to MCR."]
            }
        },
        {
            ver: "v4.7.11",
            date: "2025-12-01",
            items: {
                cn: ["牌理计算加入下一{steps}进张预览与排序对比；立直新增 4 {JP_FAN_unit}选项。"],
                tw: ["牌理計算加入下一{steps}進張預覽與排序對比；立直新增 4 {JP_FAN_unit}選項。"],
                hk: ["牌理計算加入下一{steps}進張預覽同排序對比；立直新增 4 {JP_FAN_unit}選項。"],
                ja: ["次{steps}の有効牌プレビューとソート比較、立直 4 {JP_FAN_unit}オプションを追加。"],
                en: ["Added next-step tile previews/sorting and a 4-{JP_FAN_unit} option for Riichi."]
            }
        },
        {
            ver: "v4.7.10",
            date: "2025-11-29",
            items: {
                cn: ["立直新增地方役{JP_YAKUNAME_68}与{JP_YAKUNAME_65}，并支持{yakuman}倍率切换。"],
                tw: ["立直新增地方役{JP_YAKUNAME_68}與{JP_YAKUNAME_65}，並支援{yakuman}倍率切換。"],
                hk: ["立直新增地方役{JP_YAKUNAME_68}同{JP_YAKUNAME_65}，並支援{yakuman}倍率切換。"],
                ja: ["立直ローカル役「{JP_YAKUNAME_68}」「{JP_YAKUNAME_65}」と{yakuman}倍率設定を追加。"],
                en: ["Added local Riichi yaku <span class='fan'>{JP_YAKUNAME_68}</span>, <span class='fan'>{JP_YAKUNAME_65}</span>, and yakuman multipliers."]
            }
        },
        {
            ver: "v4.7.9",
            date: "2025-11-29",
            items: {
                cn: ["立直新增地方役{JP_YAKUNAME_67}与限制选项，补齐竞技规则存档与站点图标。"],
                tw: ["立直新增地方役{JP_YAKUNAME_67}與限制選項，補齊競技規則存檔與網站圖示。"],
                hk: ["立直新增地方役{JP_YAKUNAME_67}同限制選項，補齊競技規則存檔同網站圖示。"],
                ja: ["立直ローカル役「{JP_YAKUNAME_67}」と複合条件、公式ルール資料、サイトアイコンを追加。"],
                en: ["Added local Riichi yaku <span class='fan'>{JP_YAKUNAME_67}</span>, rule archives, and site favicon."]
            }
        },
        {
            ver: "v4.7.8",
            date: "2025-11-21",
            items: {
                cn: ["立直新增平成版麻雀新报知规则预设，重整常规点数输出函数。"],
                tw: ["立直新增平成版麻雀新報知規則預設，重整一般點數輸出函式。"],
                hk: ["立直新增平成版麻雀新報知規則預設，重整一般點數輸出函式。"],
                ja: ["平成版麻雀新報知ルールプリセットを追加し、通常点数出力を整理。"],
                en: ["Added New Hōchi Rules preset and refactored normal Riichi score formatting."]
            }
        },
        {
            ver: "v4.7.7",
            date: "2025-11-21",
            items: {
                cn: ["立直新增{JP_YAKUNAME_54}系列与{JP_YAKUNAME_60}／{JP_YAKUNAME_61}，新增点数展开折叠与联动控制。"],
                tw: ["立直新增{JP_YAKUNAME_54}系列與{JP_YAKUNAME_60}／{JP_YAKUNAME_61}，新增點數展開摺疊與連動控制。"],
                hk: ["立直新增{JP_YAKUNAME_54}系列同{JP_YAKUNAME_60}／{JP_YAKUNAME_61}，新增點數展開收埋同連動控制。"],
                ja: ["{JP_YAKUNAME_54}系ローカル役・{JP_YAKUNAME_60}・{JP_YAKUNAME_61}、点数明細トグル、連動表示切替を追加。"],
                en: ["Added <span class='fan'>{JP_YAKUNAME_54}</span> family yaku, <span class='fan'>{JP_YAKUNAME_60}</span>/<span class='fan'>{JP_YAKUNAME_61}</span>, and collapsible score details."]
            }
        },
        {
            ver: "v4.7.6",
            date: "2025-11-11",
            items: {
                cn: ["调整 mahjong-worker.js 牌理输出格式并修复细节。"],
                tw: ["調整 mahjong-worker.js 牌理輸出格式並修正細節。"],
                hk: ["調整 mahjong-worker.js 牌理輸出格式並修正細節。"],
                ja: ["mahjong-worker.js の牌理出力フォーマットを調整。"],
                en: ["Refined mahjong-worker.js output formatting."]
            }
        },
        {
            ver: "v4.7.5",
            date: "2025-11-11",
            items: {
                cn: ["界面正式开放「随机生成{win}」按钮并优化满手牌张数判定。"],
                tw: ["介面正式開放「隨機生成{win}」按鈕並優化滿手牌張數判定。"],
                hk: ["介面正式開放「隨機生成{win}」按鈕並優化滿手牌張數判定。"],
                ja: ["「ランダム和了手生成」ボタンを正式公開し、手牌枚数判定を調整。"],
                en: ["Enabled the Random Winning Hand button and refined hand-size detection."]
            }
        },
        {
            ver: "v4.7.4",
            date: "2025-11-10",
            items: {
                cn: ["实现随机生成{win}核心逻辑（自动折算多余牌为{joker}）并扩展立直设置传递。"],
                tw: ["實作隨機生成{win}核心邏輯（自動換算多餘牌為{joker}）並擴展立直設定傳遞。"],
                hk: ["實作隨機生成{win}核心邏輯（自動換算多餘牌做{joker}）並擴展立直設定傳遞。"],
                ja: ["ランダム和了生成ロジック（4枚超過分の{joker}変換含む）と立直設定連携を実装。"],
                en: ["Implemented procedural winning-hand generation with excess-tile {joker} conversion."]
            }
        },
        {
            ver: "v4.7.3",
            date: "2025-10-26",
            items: {
                cn: ["补充通用{joker}牌面图示并修正国标组合番种与牌理细节。"],
                tw: ["補充通用{joker}牌面圖示並修正國標組合番種與牌理細節。"],
                hk: ["補充通用{joker}牌面圖示並修正國標組合番種同牌理細節。"],
                ja: ["汎用{joker}画像を追加し、国標複合番と牌理計算の細部を修正。"],
                en: ["Added universal {joker} tile icons and fixed MCR composite-fan edge cases."]
            }
        },
        {
            ver: "v4.7.2",
            date: "2025-10-22",
            items: {
                cn: ["牌理改为多 Worker 并行与掩码重算架构，提升交互响应速度。"],
                tw: ["牌理改為多 Worker 並行與遮罩重算架構，提升互動反應速度。"],
                hk: ["牌理改為多 Worker 並行同遮罩重算架構，提升互動反應速度。"],
                ja: ["複数 Worker 並列処理とマスク再計算アーキテクチャを導入し応答性を向上。"],
                en: ["Moved tile-efficiency calculation to parallel Workers with masked incremental updates."]
            }
        },
        {
            ver: "v4.7.1",
            date: "2025-10-10",
            items: {
                cn: ["新增{skin_op}与日本三人麻将牌理，加入预设批量套用与单选状态记忆。"],
                tw: ["新增{skin_op}與日本三人麻將牌理，加入預設批次套用與單選狀態記憶。"],
                hk: ["新增{skin_op}同日本三人麻雀牌理，加入預設批次套用同單選狀態記憶。"],
                ja: ["{skin_op}と三人立直牌理を追加し、プリセット一括適用と選択状態の保存に対応。"],
                en: ["Added {skin_op}, 3-Player Riichi efficiency analysis, and radio state persistence."]
            }
        },
        {
            ver: "v4.7.0",
            date: "2025-10-08",
            items: {
                cn: ["手牌输入接入 sessionStorage 自动保存与恢复，并整理皮肤持久化逻辑。"],
                tw: ["手牌輸入接入 sessionStorage 自動保存與恢復，並整理皮膚持久化邏輯。"],
                hk: ["手牌輸入接入 sessionStorage 自動保存同恢復，並整理皮膚持久化邏輯。"],
                ja: ["入力手牌の sessionStorage 自動保存・復元とスキン永続化を整理。"],
                en: ["Added sessionStorage auto-save/restore for hand input and skin persistence."]
            }
        },
        {
            ver: "v4.6.3",
            date: "2025-09-07",
            items: {
                cn: ["立直算点扩充三色通贯、三连刻、四连刻、一色三／四顺等古役与{JP_FU_unit}数重构，补齐英文国标选项。"],
                tw: ["立直算點擴充三色通貫、三連刻、四連刻、一色三／四順等古役與{JP_FU_unit}數重構，補齊英文國標選項。"],
                hk: ["立直算點擴充三色通貫、三連刻、四連刻、一色三／四順等古役同{JP_FU_unit}數重構，補齊英文國標選項。"],
                ja: ["三色通貫・三連刻・四連刻・一色三順・一色四順などのローカル役追加と{JP_FU_unit}計算を再構成。"],
                en: ["Added local Riichi yaku (Mixed Straight, Shifted Pungs, Pure Triple/Quadruple Chows) and refactored minipoints."]
            }
        },
        {
            ver: "v4.6.2",
            date: "2025-06-16",
            items: {
                cn: ["补强国标特殊牌型与组合番种计算，完善官方规则文档存档。"],
                tw: ["補強國標特殊牌型與組合番種計算，完善官方規則文件存檔。"],
                hk: ["補強國標特殊牌型同組合番種計算，完善官方規則文件存檔。"],
                ja: ["国標特殊役形・複合番判定を強化し、公式ルール参照アーカイブを拡充。"],
                en: ["Enhanced MCR special/composite fan calculation and added official rule archives."]
            }
        },
        {
            ver: "v4.6.1",
            date: "2025-06-15",
            items: {
                cn: ["参数化国标起和{GB_FAN_unit}与封顶设置，补齐多项日本职业麻将联盟规则资料。"],
                tw: ["參數化國標起胡{GB_FAN_unit}與封頂設定，補齊多項日本職業麻將聯盟規則資料。"],
                hk: ["參數化國標起糊{GB_FAN_unit}同例牌設定，補齊多項日本職業麻雀聯盟規則資料。"],
                ja: ["国標の最低点・上限設定のパラメータ化とプロ団体ルール資料を整備。"],
                en: ["Parameterized MCR minimum/cap settings and added Japanese pro league rule references."]
            }
        },
        {
            ver: "v4.6.0",
            date: "2025-06-10",
            items: {
                cn: ["新增{skin_hk}；立直扩展两倍{yakuman}、{JP_YAKUNAME_3}、{JP_YAKUNAME_15}与联盟预设链接。"],
                tw: ["新增{skin_hk}；立直擴展雙倍{yakuman}、{JP_YAKUNAME_3}、{JP_YAKUNAME_15}與聯盟預設連結。"],
                hk: ["新增{skin_hk}；立直擴展兩倍{yakuman}、{JP_YAKUNAME_3}、{JP_YAKUNAME_15}同聯盟預設連結。"],
                ja: ["{skin_hk}を追加し、立直のダブル{yakuman}・{JP_YAKUNAME_3}・{JP_YAKUNAME_15}等を拡充。"],
                en: ["Added {skin_hk} and Riichi options for Double {yakuman}, <span class='fan'>{JP_YAKUNAME_3}</span>, and <span class='fan'>{JP_YAKUNAME_15}</span>."]
            }
        },
        {
            ver: "v4.5.0",
            date: "2025-06-08",
            items: {
                cn: ["引入牌画皮肤切换体系（{skin_gb}、{skin_qq}）与英文角标开关，并接入青雀代理查询。"],
                tw: ["引入牌畫皮膚切換體系（{skin_gb}、{skin_qq}）與英文角標開關，並改善渲染輔助。"],
                hk: ["引入牌畫皮膚切換體系（{skin_gb}、{skin_qq}）同英文角標開關，並改善渲染輔助。"],
                ja: ["牌画スキン切替システム（{skin_gb}・{skin_qq}）と角標表示切替を導入。"],
                en: ["Introduced the tile skin system ({skin_gb}, {skin_qq}) and corner helper toggle."]
            }
        },
        {
            ver: "v4.4.5",
            date: "2025-06-05",
            items: {
                cn: ["新增规则注释自动编号系统（#title-box）与多项立直规则提示及累计{yakuman}选项。"],
                tw: ["新增規則註釋自動編號系統（#title-box）與多項立直規則提示及{counted_yakuman}選項。"],
                hk: ["新增規則註釋自動編號系統（#title-box）同多項立直規則提示及{counted_yakuman}選項。"],
                ja: ["注釈の自動番号付け（#title-box）と各団体ルール解説・{counted_yakuman}設定を追加。"],
                en: ["Added automatic footnote numbering (#title-box), league rule notes, and {counted_yakuman} toggles."]
            }
        },
        {
            ver: "v4.4.4",
            date: "2025-06-03",
            items: {
                cn: ["新增英文版牌面角标提示与立直进阶规则记忆。"],
                tw: ["新增英文版牌面角標提示與立直進階規則記憶。"],
                hk: ["新增英文版牌面角標提示同立直進階規則記憶。"],
                ja: ["英語版向けの牌面角標ヘルパーと立直詳細設定の保存を追加。"],
                en: ["Added tile corner helpers for English UI and Riichi setting persistence."]
            }
        },
        {
            ver: "v4.4.3",
            date: "2025-06-01",
            items: {
                cn: ["新增{flowers}、{JP_YAKUNAME_96}与{JP_YAKUNAME_97}指示牌可视化输入区，并优化按钮字体自适应。"],
                tw: ["新增{flowers}、{JP_YAKUNAME_96}與{JP_YAKUNAME_97}指示牌視覺化輸入區，並優化按鈕字體自適應。"],
                hk: ["新增{flowers}、{JP_YAKUNAME_96}同{JP_YAKUNAME_97}指示牌視覺化輸入區，並優化按鈕字體自適應。"],
                ja: ["{flowers}・{JP_YAKUNAME_96}・{JP_YAKUNAME_97}表示牌のビジュアル入力欄を追加。"],
                en: ["Added visual input slots for {flowers}, {JP_YAKUNAME_96}, and {JP_YAKUNAME_97} indicators."]
            }
        },
        {
            ver: "v4.4.2",
            date: "2025-06-01",
            items: {
                cn: ["强化立直算点内核，支持{joker}代入{JP_YAKUNAME_96}最大匹配与{JP_YAKUNAME_17}配对优化。"],
                tw: ["強化立直算點核心，支援{joker}代入{JP_YAKUNAME_96}最大匹配與{JP_YAKUNAME_17}配對優化。"],
                hk: ["強化立直算點核心，支援{joker}代入{JP_YAKUNAME_96}最大匹配同{JP_YAKUNAME_17}配對優化。"],
                ja: ["立直計算エンジンを強化し、{joker}の{JP_YAKUNAME_96}最大一致と{JP_YAKUNAME_17}最適化に対応。"],
                en: ["Enhanced Riichi scoring with {joker} {JP_YAKUNAME_96} matching and <span class='fan'>{JP_YAKUNAME_17}</span> pair optimization."]
            }
        },
        {
            ver: "v4.4.1",
            date: "2025-05-31",
            items: {
                cn: ["修订立直初版{JP_FU_unit}数与役种判定边界（连风雀头、风刻等）。"],
                tw: ["修訂立直初版{JP_FU_unit}數與役種判定邊界（連風雀頭、風刻等）。"],
                hk: ["修訂立直初版{JP_FU_unit}數同役種判定邊界（連風將眼、風刻等）。"],
                ja: ["立直初期版の連風雀頭や風刻などの{JP_FU_unit}・役判定境界を修正。"],
                en: ["Refined initial Riichi minipoints and wind-pair/pung edge cases."]
            }
        },
        {
            ver: "v4.4.0",
            date: "2025-05-31",
            items: {
                cn: ["立直麻将点数计算器上线，支持场风、自风与多种{win}状态结算。"],
                tw: ["立直麻將點數計算機上線，支援場風、自風與多種{win}狀態結算。"],
                hk: ["立直麻雀點數計算機上線，支援場風、自風同多種{win}狀態結算。"],
                ja: ["立直麻雀の点数計算機を公開し、場風・自風・各種{win}状況に対応。"],
                en: ["Launched the Riichi Mahjong score calculator with wind and winning-condition options."]
            }
        },
        {
            ver: "v4.3.5",
            date: "2025-05-29",
            items: {
                cn: ["优化图形键盘副露按键禁用状态，补强国标顺子组合算{GB_FAN_unit}。"],
                tw: ["優化圖形鍵盤副露按鍵禁用狀態，補強國標順子組合算{GB_FAN_unit}。"],
                hk: ["優化圖形鍵盤副露按鍵禁用狀態，補強國標順子組合算{GB_FAN_unit}。"],
                ja: ["入力キーボードの副露ボタン制御を改善し、国標順子複合の計算を補強。"],
                en: ["Improved tile-keyboard call button states and MCR sequence-combination scoring."]
            }
        },
        {
            ver: "v4.3.1–v4.3.4",
            date: "2025-05-29",
            items: {
                cn: ["连续修正国标算{GB_FAN_unit}计算器复合番种判定与界面重置问题。"],
                tw: ["連續修正國標算{GB_FAN_unit}計算機複合番種判定與介面重置問題。"],
                hk: ["連續修正國標算{GB_FAN_unit}計算機複合番種判定同介面重置問題。"],
                ja: ["国標計算機の複合番判定および表示リセット処理の不具合を順次修正。"],
                en: ["Fixed MCR composite-fan evaluation and UI state reset issues."]
            }
        },
        {
            ver: "v4.3.0",
            date: "2025-05-26",
            items: {
                cn: ["国标麻将算{GB_FAN_unit}计算器上线，支持圈风、门风、{win}状态与点击移除副露单牌。"],
                tw: ["國標麻將算{GB_FAN_unit}計算機上線，支援圈風、門風、{win}狀態與點擊移除副露單牌。"],
                hk: ["國標麻雀算{GB_FAN_unit}計算機上線，支援圈風、門風、{win}狀態同點擊移除副露單牌。"],
                ja: ["国標麻雀の点数計算機を公開し、圏風・門風・{win}状況や副露削除に対応。"],
                en: ["Launched the MCR fan calculator with wind/status options and interactive meld editing."]
            }
        },
        {
            ver: "v4.2",
            date: "2025-05-25",
            items: {
                cn: ["拆分为独立脚本与样式表，正式推出繁体中文、日语、英语平行页面。"],
                tw: ["拆分為獨立腳本與樣式表，正式推出正體中文、日語、英語平行頁面。"],
                hk: ["拆分為獨立腳本同埋樣式表，正式推出正體中文、日語、英語平行頁面。"],
                ja: ["スクリプトと CSS を分離し、繁体字中国語・日本語・英語ページを正式公開。"],
                en: ["Modularized scripts/styles and launched Traditional Chinese, Japanese, and English pages."]
            }
        },
        {
            ver: "v4.1",
            date: "2025-05-22",
            items: {
                cn: ["新增{mode_tw_name}{niconico}与{shiliubudaxing}拆解输出，改进{joker}还原显示。"],
                tw: ["新增{mode_tw_name}{niconico}與{shiliubudaxing}拆解輸出，改進{joker}還原顯示。"],
                hk: ["新增{mode_tw_name}{niconico}同{shiliubudaxing}拆解輸出，改進{joker}還原顯示。"],
                ja: ["{mode_tw_name}の{niconico}・{shiliubudaxing}分解出力を追加し、{joker}置換表示を改善。"],
                en: ["Added {mode_tw_name} {niconico} and {shiliubudaxing} decomposition and improved {joker} resolution."]
            }
        },
        {
            ver: "v4.0.2",
            date: "2025-05-22",
            items: {
                cn: ["新增国标十三不靠／{quanbukaoxing}拆解显示与输出数量上限控制。"],
                tw: ["新增國標十三不靠／{quanbukaoxing}拆解顯示與輸出數量上限控制。"],
                hk: ["新增國標十三不靠／{quanbukaoxing}拆解顯示同輸出數量上限控制。"],
                ja: ["国標の{quanbukaoxing}分解表示と出力上限制御を追加。"],
                en: ["Added {quanbukaoxing} decomposition output and display limit controls."]
            }
        },
        {
            ver: "v4.0.1",
            date: "2025-05-21",
            items: {
                cn: ["完善立直{pair7}、{kokushi}与{normal}{win}拆解显示流程。"],
                tw: ["完善立直{pair7}、{kokushi}與{normal}{win}拆解顯示流程。"],
                hk: ["完善立直{pair7}、{kokushi}同{normal}{win}拆解顯示流程。"],
                ja: ["立直の{pair7}・{kokushi}・{normal}における{win}形分解表示を整備。"],
                en: ["Completed Riichi {pair7}, {kokushi}, and {normal} winning-hand decomposition views."]
            }
        },
        {
            ver: "v4.0",
            date: "2025-05-21",
            items: {
                cn: ["{win}拆解引擎上线，支持{normal}面子与雀头拆解输出。"],
                tw: ["{win}拆解引擎上線，支援{normal}面子與雀頭拆解輸出。"],
                hk: ["{win}拆解引擎上線，支援{normal}面子同將眼拆解輸出。"],
                ja: ["{win}形分解エンジンを公開し、{normal}の面子・雀頭分解に対応。"],
                en: ["Launched the winning-hand decomposition engine for {normal} melds and pairs."]
            }
        },
        {
            ver: "v3.12",
            date: "2025-05-12",
            items: {
                cn: ["重整图形键盘按钮样式，强化各规则子项{ready}对比展示。"],
                tw: ["重整圖形鍵盤按鈕樣式，強化各規則子項{ready}對比展示。"],
                hk: ["重整圖形鍵盤按鈕樣式，強化各規則子項{ready}對比展示。"],
                ja: ["牌入力キーボードのボタンデザインを刷新し、各ルールの{ready}比較を強化。"],
                en: ["Refined tile keyboard styles and enhanced cross-rule {ready} comparisons."]
            }
        },
        {
            ver: "v3.11",
            date: "2025-05-10",
            items: {
                cn: ["新增有效进张改良统计、手牌点击弃牌与相同牌堆叠计数显示。"],
                tw: ["新增有效進張改良統計、手牌點擊棄牌與相同牌堆疊計數顯示。"],
                hk: ["新增有效進張改良統計、手牌點擊打牌同相同牌堆疊計數顯示。"],
                ja: ["受け入れ改良枚数の集計、手牌クリック切り、同一牌の枚数バッジ表示を追加。"],
                en: ["Added tile-acceptance improvement stats, click-to-discard, and grouped tile counts."]
            }
        },
        {
            ver: "v3.10",
            date: "2025-05-09",
            items: {
                cn: ["微调界面排版、按钮样式与核心算法细节。"],
                tw: ["微調介面排版、按鈕樣式與核心演算法細節。"],
                hk: ["微調介面排版、按鈕樣式同核心演算法細節。"],
                ja: ["レイアウト・ボタンスタイルおよび計算ロジックの細部を調整。"],
                en: ["Polished layout, button styling, and core algorithm details."]
            }
        },
        {
            ver: "v3.9",
            date: "2025-05-08",
            items: {
                cn: ["补充采谱记号与 Unicode 牌面输入说明，修正剩余{joker}计算公式。"],
                tw: ["補充采譜記號與 Unicode 牌面輸入說明，修正剩餘{joker}計算公式。"],
                hk: ["補充采譜記號同 Unicode 牌面輸入說明，修正剩餘{joker}計算公式。"],
                ja: ["採譜記号・Unicode 入力の説明を追加し、残余{joker}計算式を修正。"],
                en: ["Added Kanji/circled-number and Unicode input formats and fixed {joker} bounds."]
            }
        },
        {
            ver: "v3.8",
            date: "2025-05-08",
            items: {
                cn: ["新增输入手牌实时图像化预览并补齐基础牌面图档。"],
                tw: ["新增輸入手牌即時圖像化預覽並補齊基礎牌面圖檔。"],
                hk: ["新增輸入手牌即時圖像化預覽並補齊基礎牌面圖檔。"],
                ja: ["入力手牌のリアルタイム画像プレビューと基本牌画像を追加。"],
                en: ["Added live visual hand preview and completed base tile images."]
            }
        },
        {
            ver: "v3.7",
            date: "2025-05-08",
            items: {
                cn: ["新增{mode_tw_name}牌理计算与可折叠输入说明。"],
                tw: ["新增{mode_tw_name}牌理計算與可摺疊輸入說明。"],
                hk: ["新增{mode_tw_name}牌理計算同可摺疊輸入說明。"],
                ja: ["{mode_tw_name}の牌理計算と折りたたみ式入力説明を追加。"],
                en: ["Added {mode_tw_name} tile-efficiency calculation and collapsible input guide."]
            }
        },
        {
            ver: "v3.6",
            date: "2025-05-07",
            items: {
                cn: ["优化计算与随机生成按钮样式及输入格式说明排版。"],
                tw: ["優化計算與隨機生成按鈕樣式及輸入格式說明排版。"],
                hk: ["優化計算同隨機生成按鈕樣式及輸入格式說明排版。"],
                ja: ["計算・ランダム生成ボタンの見た目と入力ガイドの配置を改善。"],
                en: ["Improved action button styles and input instructions layout."]
            }
        },
        {
            ver: "v3.5",
            date: "2025-05-07",
            items: {
                cn: ["新增「随机生成 N 张牌」功能并修正剩余{joker}边界条件。"],
                tw: ["新增「隨機生成 N 張牌」功能並修正剩餘{joker}邊界條件。"],
                hk: ["新增「隨機生成 N 張牌」功能並修正剩餘{joker}邊界條件。"],
                ja: ["「ランダム N 枚配牌」機能を追加し、{joker}残数の境界条件を修正。"],
                en: ["Added random N-tile hand generation and fixed {joker} count bounds."]
            }
        },
        {
            ver: "v3.4",
            date: "2025-05-07",
            items: {
                cn: ["上线全部 9 种{joker}支持（通用、三色花色、数牌、风牌、三元、{suit_z}、{flowers}）。"],
                tw: ["上線全部 9 種{joker}支援（通用、三色花色、數牌、風牌、三元、{suit_z}、{flowers}）。"],
                hk: ["上線全部 9 種{joker}支援（通用、三色花色、數牌、風牌、三元、{suit_z}、{flowers}）。"],
                ja: ["全9種類の{joker}（汎用・各花色・数牌・風牌・三元牌・{suit_z}・{flowers}）に対応。"],
                en: ["Added support for all 9 {joker} types (universal, suit-specific, wind, dragon, honor, flower)."]
            }
        },
        {
            ver: "v3.3",
            date: "2025-05-03",
            items: {
                cn: ["修正{pair7}对子计数逻辑与页面细节。"],
                tw: ["修正{pair7}對子計數邏輯與頁面細節。"],
                hk: ["修正{pair7}對子計數邏輯同頁面細節。"],
                ja: ["{pair7}の対子カウント処理と細部を修正。"],
                en: ["Fixed pair counting logic for {pair7}."]
            }
        },
        {
            ver: "v3.1",
            date: "2025-05-03",
            items: {
                cn: ["支持{normal}、国标与立直牌理{steps}数计算、Web Worker 异步计算与图像化进张表格输出。"],
                tw: ["支援{normal}、國標與立直牌理{steps}數計算、Web Worker 非同步計算與圖像化進張表格輸出。"],
                hk: ["支援{normal}、國標同立直牌理{steps}數計算、Web Worker 非同步計算同圖像化進張表格輸出。"],
                ja: ["{normal}・国標・立直の{steps}数計算、Web Worker 並列処理、画像付き受け入れ表を実装。"],
                en: ["Added {normal}/MCR/Riichi tile-efficiency calculation, Web Worker execution, and visual wait tables."]
            }
        },
        {
            ver: "v3.0",
            date: "2025-05-02",
            items: {
                cn: ["计算器早期版本上线，并完成将内嵌脚本拆分为独立 Worker 模块。"],
                tw: ["計算機早期版本上線，並完成將內嵌腳本拆分為獨立 Worker 模組。"],
                hk: ["計算機早期版本上線，並完成將內嵌腳本拆分做獨立 Worker 模組。"],
                ja: ["初期版を公開し、インライン計算スクリプトを Web Worker モジュールへ分離。"],
                en: ["Initial release with inline calculation logic split into an independent Web Worker."]
            }
        }
    ];

    function renderChangelog(targetLang) {
        const list = document.getElementById("changelog-list");
        const latestLabel = resolveI18nText("changelog_latest");
        list.innerHTML = CHANGELOG_ENTRIES.map((entry, idx) => {
            const bullets = (entry.items[targetLang] || entry.items.en)
                .map((item) => `<li>${resolveI18nStr(item)}</li>`)
                .join("");
            const badge = idx === 0 ? `<span class="changelog-badge">${latestLabel}</span>` : "";
            return `<article class="changelog-entry${idx === 0 ? " is-latest" : ""}">
                <header class="changelog-entry-head">
                    <span class="changelog-version">${entry.ver}</span>
                    ${badge}
                    <span class="changelog-date">${entry.date}</span>
                </header>
                <ul class="changelog-items">${bullets}</ul>
            </article>`;
        }).join("");
        replacei18n(list, targetLang);
    }

    function applyLanguage(rawLang, updateUrl = true) {
        applyAppLanguage(rawLang, {
            updateUrl,
            syncSkin: false,
            onApplied: renderChangelog
        });
    }

    function initChangelogPage() {
        initThemeSwitcher();
        applyLanguage(getInitialAppLang(), false);
        bindLangButtons((nextLang) => applyLanguage(nextLang, true));
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initChangelogPage);
    } else {
        initChangelogPage();
    }
})();
