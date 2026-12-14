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
            cn: "记录麻将多功能计算器、{GB_FANNAME_86}模拟器与规则管理页面的功能更新与性能改进。",
            tw: "記錄麻將多功能計算機、{GB_FANNAME_86}模擬器與規則管理頁面的功能更新與效能改進。",
            hk: "記錄麻雀多功能計算機、{GB_FANNAME_86}模擬器同規則管理頁面嘅功能更新同效能改進。",
            ja: "麻雀計算ツール・{GB_FANNAME_86}シミュレーター・ルール管理ページの機能追加とパフォーマンス改善の履歴です。",
            en: "Feature updates and performance improvements for the calculator, <span class='fan'>{GB_FANNAME_86}</span> simulator, and rule manager."
        },
        changelog_latest: { cn: "最新", tw: "最新", hk: "最新", ja: "最新", en: "Latest" }
    };

    Object.assign(loc_all, changelog_loc_all);

    const CHANGELOG_ENTRIES = [
        {
            ver: "v5.1.2",
            date: "2026-12-14",
            items: {
                cn: [
                    "校对并统一台湾麻将英文术语：依据香港麻雀协会《港式十六张新章麻雀规则（通用版）》英文版规则书，更新{niconico}、36 项台种名称及规则管理页开关与说明文案的英文表述（保持「台湾麻将」与「{TW_FAN_unit}」体系名称及其余语系不变）；同时将主计算器 5 语系页面的台湾麻将选项复选框统一绑定至 {TW_FAN_NAME_14}、{TW_FAN_NAME_10} 与 {TW_FAN_NAME_26} 标准键值。",
                    "规则归档与术语文档更新：下载并合并香港麻雀协会《港式十六张新章麻雀规则（通用版）》繁体中文与英文双语规则书（HKMA-16Tile.pdf），同步收录至 5 语系「相关规则」参考表格，并在术语规范文档中登记为台湾麻将英文译名权威来源。"
                ],
                tw: [
                    "校對並統一台灣麻將英文術語：依據香港麻雀協會《港式十六張新章麻雀規則（通用版）》英文版規則書，更新{niconico}、36 項台種名稱及規則管理頁開關與說明文案的英文表述（維持「台灣麻將」與「{TW_FAN_unit}」體系名稱及其餘語系不變）；同時將主計算機 5 語系頁面的台灣麻將選項核取方塊統一綁定至 {TW_FAN_NAME_14}、{TW_FAN_NAME_10} 與 {TW_FAN_NAME_26} 標準鍵值。",
                    "規則歸檔與術語文件更新：下載並合併香港麻雀協會《港式十六張新章麻雀規則（通用版）》繁體中文與英文雙語規則書（HKMA-16Tile.pdf），同步收錄至 5 語系「相關規則」參考表格，並在術語規範文件中登記為台灣麻將英文譯名權威來源。"
                ],
                hk: [
                    "校對並統一台灣麻雀英文術語：根據香港麻雀協會《港式十六張新章麻雀規則（通用版）》英文版規則書，更新{niconico}、36 項台種名稱同規則管理頁開關及說明文案嘅英文表述（維持「台灣麻雀」同「{TW_FAN_unit}」體系名稱及其餘語系不變）；同時將主計算機 5 語系頁面嘅台灣麻雀選項複選框統一綁定至 {TW_FAN_NAME_14}、{TW_FAN_NAME_10} 同 {TW_FAN_NAME_26} 標準鍵值。",
                    "規則歸檔同術語文件更新：下載並合併香港麻雀協會《港式十六張新章麻雀規則（通用版）》繁體中文同英文雙語規則書（HKMA-16Tile.pdf），同步收錄至 5 語系「相關規則」參考表格，並喺術語規範文件中登記為台灣麻雀英文譯名權威來源。"
                ],
                ja: [
                    "台湾麻雀の英語表記を校訂・統一：香港麻雀協会『香港式16枚新章麻雀規則（通用版）』英語版に基づき、{niconico}・全 36 種の役名・ルール設定ラベル・解説文の英語表現を更新（「台湾麻雀」および「{TW_FAN_unit}」の系統名と他言語の表記は維持）。あわせてメイン計算機 5 言語ページの台湾麻雀オプションチェックボックスを {TW_FAN_NAME_14}・{TW_FAN_NAME_10}・{TW_FAN_NAME_26} の標準キーへ統一。",
                    "ルール資料アーカイブと用語規範の更新：香港麻雀協会の『香港式16枚新章麻雀規則（通用版）』繁体字版・英語版を統合した PDF（HKMA-16Tile.pdf）を 5 言語の「関連ルール」一覧へ追加し、用語規範ドキュメントに台湾麻雀の英語表記の典拠として記録。"
                ],
                en: [
                    "Aligned English Taiwanese Mahjong terminology: updated English translations for {niconico}, all 36 Taiwanese scoring entries, and rule toggle labels/descriptions based on the Hong Kong Mahjong Association 16-Tile Modern Mahjong Rulebook (keeping Taiwanese Mahjong and {TW_FAN_unit} system names and non-English locales unchanged), and bound Taiwanese bonus checkboxes across all 5 main HTML pages to the standard <span class='fan'>{TW_FAN_NAME_14}</span>, <span class='fan'>{TW_FAN_NAME_10}</span>, and <span class='fan'>{TW_FAN_NAME_26}</span> keys.",
                    "Updated rule archives and terminology specs: downloaded and merged the bilingual Traditional Chinese and English Hong Kong Mahjong Association 16-Tile Modern Mahjong Rulebook (HKMA-16Tile.pdf), added it to the Related Rules tables across all 5 locales, and recorded it in TERMINOLOGY.md as the authoritative English reference for Taiwanese Mahjong."
                ]
            }
        },
        {
            ver: "v5.1.1",
            date: "2026-12-14",
            items: {
                cn: [
                    "台湾麻将规则升级与牌例补全：规则设置扩充至 24 项（新增{TW_FAN_NAME_36}、{TW_FAN_NAME_5}与{TW_FAN_NAME_6}复合开关、{TW_FAN_NAME_12}三态选项及{TW_FAN_NAME_17}假独开关），修复{TW_FAN_NAME_27}{TW_FAN_NAME_4}开关极性与{TW_FAN_NAME_17}严格两面{ready}判定，并补全 36 项台种的展示牌例与计算器牌例生成，同时统一台种专属词条键值。",
                    "新增预设与规则表重排：国标与立直均新增「{rule_name_gb_mahjongo}」预设及{rule_quick_start}入口，部分立直标准预设补充 5 {JP_FAN_unit}{JP_YAKUNAME_0}，国标新增「{GB_FANNAME_101}」番种（含说明、拼音与{rule_name_gb_ourgame}接入），并重新排列规则页国标与立直番／役表展示顺序。",
                    "界面与术语校对：选项卡片折叠按钮复用标准切换按钮样式并展示文字提示，结果区{ready}统计改用「{wait}」，国标{GB_FANNAME_93}计算器牌例改用 <b>!H</b> 指令，并统一调整香港粤语与日语术语及说明文案。"
                ],
                tw: [
                    "台灣麻將規則升級與牌例補全：規則設定擴充至 24 項（新增{TW_FAN_NAME_36}、{TW_FAN_NAME_5}與{TW_FAN_NAME_6}複合開關、{TW_FAN_NAME_12}三態選項及{TW_FAN_NAME_17}假獨開關），修正{TW_FAN_NAME_27}{TW_FAN_NAME_4}開關極性與{TW_FAN_NAME_17}嚴格兩面{ready}判定，並補全 36 項台種的展示牌例與計算機牌例生成，同時統一台種專屬詞條鍵值。",
                    "新增預設與規則表重排：國標與立直均新增「{rule_name_gb_mahjongo}」預設及{rule_quick_start}入口，部分立直標準預設補充 5 {JP_FAN_unit}{JP_YAKUNAME_0}，國標新增「{GB_FANNAME_101}」台種（含說明、拼音與{rule_name_gb_ourgame}接入），並重新排列規則頁國標與立直台／役表展示順序。",
                    "介面與術語校對：選項卡片摺疊按鈕複用標準切換按鈕樣式並顯示文字提示，結果區{ready}統計改用「{wait}」，國標{GB_FANNAME_93}計算機牌例改用 <b>!H</b> 指令，並統一調整香港粵語與日語術語及說明文案。"
                ],
                hk: [
                    "台灣麻雀規則升級同牌例補全：規則設定擴充至 24 項（新增{TW_FAN_NAME_36}、{TW_FAN_NAME_5}同{TW_FAN_NAME_6}複合開關、{TW_FAN_NAME_12}三態選項同{TW_FAN_NAME_17}假獨開關），修正{TW_FAN_NAME_27}{TW_FAN_NAME_4}開關極性同{TW_FAN_NAME_17}嚴格兩面{ready}判定，並補全 36 項台種嘅展示牌例同計算機牌例生成，同時統一台種專屬詞條鍵值。",
                    "新增預設同規則表重排：國標同立直都新增「{rule_name_gb_mahjongo}」預設同{rule_quick_start}入口，部分立直標準預設補充 5 {JP_FAN_unit}{JP_YAKUNAME_0}，國標新增「{GB_FANNAME_101}」番種（含說明、拼音同{rule_name_gb_ourgame}接入），並重新排列規則頁國標同立直番／役表展示順序。",
                    "介面同術語校對：選項卡片收埋掣複用標準切換掣樣式並顯示文字提示，結果區{ready}統計改用「{wait}」，國標{GB_FANNAME_93}計算機牌例改用 <b>!H</b> 指令，並統一調整香港粵語同日語術語及說明文案。"
                ],
                ja: [
                    "台湾麻雀のルール設定強化と牌例追加：ルール設定を 24 項目へ拡張（{TW_FAN_NAME_36}・{TW_FAN_NAME_5}・{TW_FAN_NAME_6}の複合設定、{TW_FAN_NAME_12}の 3 段階選択、{TW_FAN_NAME_17}の仮独設定を追加）、{TW_FAN_NAME_27}の{TW_FAN_NAME_4}判定反転や{TW_FAN_NAME_17}の厳密両面待ち判定を修正し、全 36 種の表示牌例・計算器用牌例の生成に対応（あわせて台湾麻雀用辞書キーを統一）。",
                    "プリセット追加と役一覧の並び替え：国標・立直の両方に「{rule_name_gb_mahjongo}」プリセットと{rule_quick_start}ボタンを追加し、一部立直プリセットの{JP_YAKUNAME_0}を 5 {JP_FAN_unit}に設定。国標に「{GB_FANNAME_101}」（解説・読み・{rule_name_gb_ourgame}対応）を追加し、ルールページの国標・立直役一覧の表示順を整理。",
                    "UI と用語表現の調整：設定カードの折りたたみボタンを標準トグルボタン化してラベル表示に対応し、結果欄の待ち枚数表記を「{wait}」へ統一。国標{GB_FANNAME_93}の計算例コマンドを <b>!H</b> に更新し、広東語・日本語の表記や解説文を調整。"
                ],
                en: [
                    "Expanded Taiwanese Mahjong rules and examples: extended settings to 24 toggles (adding compounding rules for <span class='fan'>{TW_FAN_NAME_36}</span>, <span class='fan'>{TW_FAN_NAME_5}</span>, and <span class='fan'>{TW_FAN_NAME_6}</span>, a 3-way <span class='fan'>{TW_FAN_NAME_12}</span> selector, and fake single-wait option for <span class='fan'>{TW_FAN_NAME_17}</span>), fixed <span class='fan'>{TW_FAN_NAME_27}</span> <span class='fan'>{TW_FAN_NAME_4}</span> polarity and strict two-sided checks, and added display/calculator example generation across all 36 entries with unified Taiwanese dictionary keys.",
                    "Added presets and reordered rule tables: added the {rule_name_gb_mahjongo} preset and {rule_quick_start} button for both MCR and Riichi, set <span class='fan'>{JP_YAKUNAME_0}</span> to 5 {JP_FAN_unit} in standard Riichi presets, added MCR <span class='fan'>{GB_FANNAME_101}</span> (with description, reading, and {rule_name_gb_ourgame} support), and reordered MCR and Riichi tables in the Rules page.",
                    "Refined UI and terminology: restyled option-card collapse controls as labeled toggle buttons, switched the ready-count label to {wait}, updated the MCR <span class='fan'>{GB_FANNAME_93}</span> example command to <b>!H</b>, and standardized HK/JA terms and descriptions."
                ]
            }
        },
        {
            ver: "v5.1.0",
            date: "2026-12-13",
            items: {
                cn: [
                    "新增台湾麻将 16 张算{TW_FAN_unit}系统：主计算器新增「台湾麻将{TW_FAN_unit}数计算器」分页，规则管理页同步新增台湾麻将分页、36 项台种表（含动态牌例生成）与 15 项规则开关；完整支持{TW_FAN_NAME_1}／{TW_FAN_NAME_2}／{TW_FAN_NAME_3}、{TW_FAN_NAME_9}／{TW_FAN_NAME_19}／{TW_FAN_NAME_32}直接{win}、{TW_FAN_NAME_12}与{TW_FAN_NAME_17}两面{ready}判定等，并补充{rule_name_tw_atawmj}{rule_quick_start}及参考规则归档。",
                    "扩展指令系统与交互控制：新增 <b>@数字</b> 指令设定立直{ui_honba}与台湾麻将{TW_FAN_NAME_2}（立直完整支持{player_4}／{player_3}{ui_honba}加点），新增 <b>!H</b>／<b>!h</b> 专指{GB_FANNAME_93}（<b>!W</b>／<b>!w</b> 同步映射台湾麻将{TW_FAN_NAME_21}），<b>=E</b>／<b>=e</b> 联动台湾麻将{TW_FAN_NAME_1}；主计算器同步新增{ui_honba}／{TW_FAN_NAME_2}输入框与选项卡片折叠按钮。",
                    "将算分逻辑彻底抽离至纯计算核心并实现 Web Worker 零语系字典隔离；修复{GB_FANNAME_94}／{GB_FANNAME_95}／{GB_FANNAME_98}复合番计算、十三幺拆解顺子校验及规则页索引 0 复选框保存问题，并补充立直{player_3}麻将支付方式提示、拆解分组间距与规则页筛选单位动态化。"
                ],
                tw: [
                    "新增台灣麻將 16 張算{TW_FAN_unit}系統：主計算機新增「台灣麻將{TW_FAN_unit}數計算機」分頁，規則管理頁同步新增台灣麻將分頁、36 項台種表（含動態牌例生成）與 15 項規則開關；完整支援{TW_FAN_NAME_1}／{TW_FAN_NAME_2}／{TW_FAN_NAME_3}、{TW_FAN_NAME_9}／{TW_FAN_NAME_19}／{TW_FAN_NAME_32}直接{win}、{TW_FAN_NAME_12}與{TW_FAN_NAME_17}兩面{ready}判定等，並補充{rule_name_tw_atawmj}{rule_quick_start}及參考規則歸檔。",
                    "擴充指令系統與互動控制：新增 <b>@數字</b> 指令設定立直{ui_honba}與台灣麻將{TW_FAN_NAME_2}（立直完整支援{player_4}／{player_3}{ui_honba}加點），新增 <b>!H</b>／<b>!h</b> 專指{GB_FANNAME_93}（<b>!W</b>／<b>!w</b> 同步對應台灣麻將{TW_FAN_NAME_21}），<b>=E</b>／<b>=e</b> 聯動台灣麻將{TW_FAN_NAME_1}；主計算機同步新增{ui_honba}／{TW_FAN_NAME_2}輸入框與選項卡片摺疊按鈕。",
                    "將算分邏輯徹底抽離至純計算核心並實現 Web Worker 零語系字典隔離；修復{GB_FANNAME_94}／{GB_FANNAME_95}／{GB_FANNAME_98}複合台計算、十三么拆解順子校驗與規則頁索引 0 核取方塊儲存問題，並補充立直{player_3}麻將支付方式提示、拆解分組間距與規則頁篩選單位動態化。"
                ],
                hk: [
                    "新增台灣麻雀 16 張計{TW_FAN_unit}系統：主計算機新增「台灣麻雀{TW_FAN_unit}數計算機」分頁，規則管理頁同步新增台灣麻雀分頁、36 項台種表（含動態牌例生成）同 15 項規則開關；完整支援{TW_FAN_NAME_1}／{TW_FAN_NAME_2}／{TW_FAN_NAME_3}、{TW_FAN_NAME_9}／{TW_FAN_NAME_19}／{TW_FAN_NAME_32}直接{win}、{TW_FAN_NAME_12}同{TW_FAN_NAME_17}兩面{ready}判定等，並補充{rule_name_tw_atawmj}{rule_quick_start}同參考規則歸檔。",
                    "擴充指令系統同互動控制：新增 <b>@數字</b> 指令設定立直{ui_honba}同台灣麻雀{TW_FAN_NAME_2}（立直完整支援{player_4}／{player_3}{ui_honba}加點），新增 <b>!H</b>／<b>!h</b> 專指{GB_FANNAME_93}（<b>!W</b>／<b>!w</b> 同步對應台灣麻雀{TW_FAN_NAME_21}），<b>=E</b>／<b>=e</b> 聯動台灣麻雀{TW_FAN_NAME_1}；主計算機同步新增{ui_honba}／{TW_FAN_NAME_2}輸入框同選項卡片收埋掣。",
                    "將計分邏輯徹底抽離去純計算核心並實現 Web Worker 零語系字典隔離；修復{GB_FANNAME_94}／{GB_FANNAME_95}／{GB_FANNAME_98}複合番計算、十三么拆解順子校驗同規則頁索引 0 複選框儲存問題，並補充立直{player_3}麻雀支付方式提示、拆解分組間距同規則頁篩選單位動態化。"
                ],
                ja: [
                    "台湾麻雀 16 枚計算システムを追加：メイン計算機に「台湾麻雀{TW_FAN_unit}数計算」タブ、ルール管理ページに台湾麻雀タブ・全 36 種の役一覧（動的牌例生成対応）・15 項目のルール設定を追加。{TW_FAN_NAME_1}・{TW_FAN_NAME_2}・{TW_FAN_NAME_3}、{TW_FAN_NAME_9}・{TW_FAN_NAME_19}・{TW_FAN_NAME_32}の即時{win}、{TW_FAN_NAME_12}や{TW_FAN_NAME_17}の両面{ready}判定に対応し、{rule_name_tw_atawmj}の{rule_quick_start}と参考資料アーカイブを追加。",
                    "入力コマンドと UI 操作を拡張：<b>@数字</b> で立直の{ui_honba}および台湾麻雀の{TW_FAN_NAME_2}を指定可能に（{player_4}・{player_3}の{ui_honba}加算に対応）。また <b>!H</b>／<b>!h</b> を{GB_FANNAME_93}専用に割り当て（<b>!W</b>／<b>!w</b> は台湾麻雀の{TW_FAN_NAME_21}にも連動）、<b>=E</b>／<b>=e</b> を台湾麻雀の{TW_FAN_NAME_1}に連携し、{ui_honba}・{TW_FAN_NAME_2}入力欄と設定カードの折りたたみボタンを追加。",
                    "点数計算ロジックを純粋な計算コアへ分離し、Web Worker から言語辞書を完全排除。{GB_FANNAME_94}・{GB_FANNAME_95}・{GB_FANNAME_98}の複合計算、国士無双形の順子判定チェック、およびルール設定画面のインデックス 0 チェックボックス保存不具合を修正し、{player_3}麻雀の支払いルール解説ツールチップ・分解表示のグループ間隔・スコア絞り込み単位の動的化を実施。"
                ],
                en: [
                    "Added Taiwanese 16-tile Mahjong scoring: added the Taiwanese Mahjong {TW_FAN_unit} Calculator tab, Rules tab with 36 entries (including dynamic examples) and 15 rule toggles, supporting <span class='fan'>{TW_FAN_NAME_1}</span>/<span class='fan'>{TW_FAN_NAME_2}</span>/<span class='fan'>{TW_FAN_NAME_3}</span>, <span class='fan'>{TW_FAN_NAME_9}</span>/<span class='fan'>{TW_FAN_NAME_19}</span>/<span class='fan'>{TW_FAN_NAME_32}</span> instant wins, <span class='fan'>{TW_FAN_NAME_12}</span> and <span class='fan'>{TW_FAN_NAME_17}</span> wait checks, plus the {rule_name_tw_atawmj} {rule_quick_start} preset and rule archives.",
                    "Extended commands and controls: added <b>@N</b> for Riichi {ui_honba:lower} (both {player_4:lower} and {player_3:lower} payouts) and Taiwanese <span class='fan'>{TW_FAN_NAME_2}</span>, bound <b>!H</b>/<b>!h</b> to <span class='fan'>{GB_FANNAME_93}</span> (with <b>!W</b>/<b>!w</b> mapped to Taiwanese <span class='fan'>{TW_FAN_NAME_21}</span>), linked <b>=E</b>/<b>=e</b> to Taiwanese <span class='fan'>{TW_FAN_NAME_1}</span>, and added {ui_honba:lower}/<span class='fan'>{TW_FAN_NAME_2}</span> inputs plus collapsible option cards.",
                    "Decoupled scoring into the core module for strict language-free Web Worker isolation; fixed MCR <span class='fan'>{GB_FANNAME_94}</span>/<span class='fan'>{GB_FANNAME_95}</span>/<span class='fan'>{GB_FANNAME_98}</span> compounding, orphan meld sequence checks, and index-0 rule checkbox persistence; added {player_3:lower} Riichi payout tooltips, grouped decomposition spacing, and dynamic score-filter units."
                ]
            }
        },
        {
            ver: "v5.0.6",
            date: "2026-12-10",
            items: {
                cn: [
                    "立直／古典麻将新增地方役种「{JP_YAKUNAME_72}」：完整支持算点（含杠子计 4 张与剪枝上界）、花色与{JP_YAKUNAME_28}／{JP_YAKUNAME_31}限定开关、动态规则说明、日文读音及例牌生成；并在立直分页补充古典麻将计分说明，无{JP_YAKUNAME_1}系状态时自动隐藏相关选项栏。",
                    "将国标拓展番种「{GB_FANNAME_102}」统一正名并校对说明牌序与读音，同时将「{GB_FANNAME_92}」例牌标记为固定牌型。",
                    "优化计算结果与移动端排版：将明细计数移至数值侧对齐、为立直无役试算补充{wrong_win}印章、将英文国标明细标题统一为 {GB_FAN_unit}；新增触控悬停隔离与手机端栅格适配，并精简状态栏提示。"
                ],
                tw: [
                    "立直／古典麻將新增地方役種「{JP_YAKUNAME_72}」：完整支援計分（含槓子計 4 張與剪枝上界）、花色與{JP_YAKUNAME_28}／{JP_YAKUNAME_31}限定開關、動態規則說明、日文讀音及牌例生成；並在立直分頁補充古典麻將計分說明，無{JP_YAKUNAME_1}系狀態時自動隱藏相關選項列。",
                    "將國標拓展台種「{GB_FANNAME_102}」統一正名並校對說明牌序與讀音，同時將「{GB_FANNAME_92}」牌例標記為固定牌型。",
                    "優化計算結果與行動端排版：將明細計數移至數值側對齊、為立直無役試算補充{wrong_win}印章、將英文國標明細標題統一為 {GB_FAN_unit}；新增觸控懸停隔離與手機端格線適配，並精簡狀態列提示。"
                ],
                hk: [
                    "立直／古典麻雀新增地方役種「{JP_YAKUNAME_72}」：完整支援計分（含槓子計 4 張同剪枝上界）、花色同{JP_YAKUNAME_28}／{JP_YAKUNAME_31}限定開關、動態規則說明、日文讀音同埋牌例生成；並喺立直分頁補充古典麻雀計分說明，冇{JP_YAKUNAME_1}系狀態嗰陣自動收埋相關選項欄。",
                    "將國標拓展番種「{GB_FANNAME_102}」統一正名同校對說明牌序同讀音，同時將「{GB_FANNAME_92}」牌例標記做固定牌型。",
                    "優化計算結果同手機端排版：將明細計數移去數值側對齊、為立直無役試算補充{wrong_win}印章、將英文國標明細標題統一做 {GB_FAN_unit}；新增觸控懸停隔離同手機端格線適配，並精簡狀態欄提示。"
                ],
                ja: [
                    "立直・古典麻雀にローカル役「{JP_YAKUNAME_72}」を追加：点数計算（槓子の 4 枚換算・枝刈り上界対応）、対象色や{JP_YAKUNAME_28}／{JP_YAKUNAME_31}必須設定、動的解説、読み・ローマ字、牌例生成に対応。また立直タブ等に古典麻雀対応の注記を追加し、{JP_YAKUNAME_1}系ステータスが無効な場合は入力欄を自動非表示化。",
                    "国標拡張役「{GB_FANNAME_102}」の表記・解説の牌順・読みを統一し、「{GB_FANNAME_92}」の牌例を固定形として扱うよう修正。",
                    "計算結果とモバイル表示を調整：明細の複数回表記を数値側へ配置し、立直の役無し試算に{wrong_win}スタンプを追加、英語版の国標明細見出しを {GB_FAN_unit} に統一。さらにタッチ端末向けのホバー制御、モバイル用レイアウト調整、ステータス表示の簡素化を実施。"
                ],
                en: [
                    "Added local Riichi/Traditional yaku <span class='fan'>{JP_YAKUNAME_72}</span> with full scoring (counting 4 tiles for kongs and pruning bounds), suit and <span class='fan'>{JP_YAKUNAME_28}</span>/<span class='fan'>{JP_YAKUNAME_31}</span> toggles, dynamic descriptions, readings, and example generation; added a Traditional Mahjong tooltip on Riichi tabs and auto-hid the <span class='fan'>{JP_YAKUNAME_1}</span> status bar when inactive.",
                    "Standardized the tile order, Chinese name, and reading for MCR <span class='fan'>{GB_FANNAME_102}</span>, and marked <span class='fan'>{GB_FANNAME_92}</span> as a fixed example hand.",
                    "Refined result and mobile layouts: aligned multiplier tags next to item values, added {wrong_win} stamps on no-yaku Riichi trials, switched MCR receipt headers to {GB_FAN_unit}, scoped hover highlights to hover-capable devices, improved mobile grids/tile sizing, and simplified status-bar text."
                ]
            }
        },
        {
            ver: "v5.0.5",
            date: "2026-12-10",
            items: {
                cn: [
                    "全面改版计算结果显示界面：牌理区新增向听总览卡片、{kyushukyuhai}状态标识、{win}／{ready}拆解卡片与语义化{goodshape}／{badshape}分布；算分／算点区升级为条列式结算单，并重设计{ready}试算手风琴与可全部展开／折叠的并排明细栏。",
                    "将结果区所有麻将牌统一接入标准牌面组件（支持全部 14 套牌画皮肤与英文角标），新增五语系进度条与状态提示，支持无刷新切换语系时实时重绘既有计算结果，并完善英文单复数单位格式。",
                    "新增 6 项国标拓展番种（{GB_FANNAME_100}、{GB_FANNAME_102}、{GB_FANNAME_103}、{GB_FANNAME_104}、{GB_FANNAME_105}、{GB_FANNAME_106}）并接入{rule_name_gb_ourgame}预设；立直新增{rule_name_jp_hkma}预设及参考资料，并更新{rule_name_sc_qq}规则设定与组合联动判定。"
                ],
                tw: [
                    "全面改版計算結果顯示介面：牌理區新增向聽總覽卡片、{kyushukyuhai}狀態標示、{win}／{ready}拆解卡片與語意化{goodshape}／{badshape}分佈；算分／算點區升級為條列式結算單，並重設計{ready}試算手風琴與可全部展開／摺疊的並排明細欄。",
                    "將結果區所有麻將牌統一接入標準牌面元件（支援全部 14 套牌畫皮膚與英文角標），新增五語系進度條與狀態提示，支援無重新整理切換語系時即時重繪既有計算結果，並完善英文單複數單位格式。",
                    "新增 6 項國標拓展台種（{GB_FANNAME_100}、{GB_FANNAME_102}、{GB_FANNAME_103}、{GB_FANNAME_104}、{GB_FANNAME_105}、{GB_FANNAME_106}）並接入{rule_name_gb_ourgame}預設；立直新增{rule_name_jp_hkma}預設及參考資料，並更新{rule_name_sc_qq}規則設定與組合連動判定。"
                ],
                hk: [
                    "全面改版計算結果顯示介面：牌理區新增向聽總覽卡片、{kyushukyuhai}狀態標示、{win}／{ready}拆解卡片同語意化{goodshape}／{badshape}分佈；算分／算點區升級為條列式結算單，並重設計{ready}試算手風琴同可全部展開／收埋嘅並排明細欄。",
                    "將結果區所有麻雀牌統一接入標準牌面元件（支援全部 14 套牌畫皮膚同英文角標），新增五語系進度條同狀態提示，支援無重新整理切換語系時即時重繪既有計算結果，並完善英文單複數單位格式。",
                    "新增 6 項國標拓展番種（{GB_FANNAME_100}、{GB_FANNAME_102}、{GB_FANNAME_103}、{GB_FANNAME_104}、{GB_FANNAME_105}、{GB_FANNAME_106}）並接入{rule_name_gb_ourgame}預設；立直新增{rule_name_jp_hkma}預設同參考資料，並更新{rule_name_sc_qq}規則設定同組合連動判定。"
                ],
                ja: [
                    "計算結果の表示デザインを全面刷新：牌理表示に向聴数サマリーカード、{kyushukyuhai}ステータス、{win}・{ready}分解カードおよび{goodshape}・{badshape}の内訳を追加し、点数計算をレシート風の明細表へ、{ready}試算をアコーディオン／一括開閉可能な並列カードへ再設計。",
                    "結果欄のすべての牌を標準牌表示（全 14 種類のスキン・英語補助表記対応）へ統一し、5 言語の進捗バー・状態表示、言語切り替え時の即時再描画、および英語の単複単位表記に対応。",
                    "6 種類の国標拡張役（{GB_FANNAME_100}・{GB_FANNAME_102}・{GB_FANNAME_103}・{GB_FANNAME_104}・{GB_FANNAME_105}・{GB_FANNAME_106}）を追加して{rule_name_gb_ourgame}プリセットへ組み込み、立直プリセットに{rule_name_jp_hkma}（参考資料付き）を追加、さらに{rule_name_sc_qq}の設定と複合役連動を更新。"
                ],
                en: [
                    "Redesigned the calculation result UI: added a theory summary card, {kyushukyuhai} status badge, winning/ready decomposition cards, and semantic good/bad-shape splits; upgraded scoring outputs into itemized receipts and redesigned ready-tile trials with an accordion and collapsible side-by-side columns.",
                    "Unified all result tiles onto the standard card component (supporting all 14 tile skins and English corner labels), added a 5-locale progress bar and status messages, enabled instant result re-rendering on language switch, and added English singular/plural unit formatting.",
                    "Added 6 custom MCR fan (<span class='fan'>{GB_FANNAME_100}</span>, <span class='fan'>{GB_FANNAME_102}</span>, <span class='fan'>{GB_FANNAME_103}</span>, <span class='fan'>{GB_FANNAME_104}</span>, <span class='fan'>{GB_FANNAME_105}</span>, and <span class='fan'>{GB_FANNAME_106}</span>) to {rule_name_gb_ourgame}, added the {rule_name_jp_hkma} Riichi preset with reference PDF, and updated {rule_name_sc_qq} rules and combo guards."
                ]
            }
        },
        {
            ver: "v5.0.4",
            date: "2026-12-08",
            items: {
                cn: [
                    "新增{skin_lz}，并新增 8 项国标拓展番种（{GB_FANNAME_92}、{GB_FANNAME_93}、{GB_FANNAME_94}、{GB_FANNAME_95}、{GB_FANNAME_96}、{GB_FANNAME_97}、{GB_FANNAME_98}、{GB_FANNAME_99}）的算{GB_FAN_unit}、规则说明与例牌；前缀 <b>!W</b>／<b>!w</b> 同步支持标记{GB_FANNAME_93}。",
                    "新增{rule_name_gb_ourgame}预设并完善{rule_name_gb_ourgame_old}、{rule_name_gb_qq}、{rule_name_gb_nikki}、{rule_name_gb_nikki_twosuit}与{rule_name_sc_nikki}配置；新增两面听不计{GB_FANNAME_77}／{GB_FANNAME_78}／{GB_FANNAME_79}、{GB_FANNAME_86}复合上述番种、重复组分开关及{GB_FANNAME_93}不复计{GB_FANNAME_84}判定。",
                    "优化规则配置迁移、示例生成与算{GB_FAN_unit}判定逻辑，并全面校对五语系文案、单位插值及 EMA 标准英文役名翻译。"
                ],
                tw: [
                    "新增{skin_lz}，並新增 8 項國標拓展台種（{GB_FANNAME_92}、{GB_FANNAME_93}、{GB_FANNAME_94}、{GB_FANNAME_95}、{GB_FANNAME_96}、{GB_FANNAME_97}、{GB_FANNAME_98}、{GB_FANNAME_99}）的算{GB_FAN_unit}、規則說明與例牌；前綴 <b>!W</b>／<b>!w</b> 同步支援標記{GB_FANNAME_93}。",
                    "新增{rule_name_gb_ourgame}預設並完善{rule_name_gb_ourgame_old}、{rule_name_gb_qq}、{rule_name_gb_nikki}、{rule_name_gb_nikki_twosuit}與{rule_name_sc_nikki}設定；新增兩面聽不計{GB_FANNAME_77}／{GB_FANNAME_78}／{GB_FANNAME_79}、{GB_FANNAME_86}複合上述台種、重複組分開關及{GB_FANNAME_93}不複計{GB_FANNAME_84}判定。",
                    "優化規則設定遷移、範例生成與算{GB_FAN_unit}判定邏輯，並全面校對五語系文案、單位插值及 EMA 標準英文役名翻譯。"
                ],
                hk: [
                    "新增{skin_lz}，同埋新增 8 項國標拓展番種（{GB_FANNAME_92}、{GB_FANNAME_93}、{GB_FANNAME_94}、{GB_FANNAME_95}、{GB_FANNAME_96}、{GB_FANNAME_97}、{GB_FANNAME_98}、{GB_FANNAME_99}）嘅計{GB_FAN_unit}、規則說明同例牌；前綴 <b>!W</b>／<b>!w</b> 同步支援標記{GB_FANNAME_93}。",
                    "新增{rule_name_gb_ourgame}預設並完善{rule_name_gb_ourgame_old}、{rule_name_gb_qq}、{rule_name_gb_nikki}、{rule_name_gb_nikki_twosuit}同{rule_name_sc_nikki}設定；新增兩面叫唔計{GB_FANNAME_77}／{GB_FANNAME_78}／{GB_FANNAME_79}、{GB_FANNAME_86}複合上述番種、重複組分開關同{GB_FANNAME_93}唔重複計{GB_FANNAME_84}判定。",
                    "優化規則設定遷移、範例生成同計{GB_FAN_unit}判定邏輯，並全面校對五語系文案、單位插值同 EMA 標準英文役名翻譯。"
                ],
                ja: [
                    "「{skin_lz}」を追加し、8 種類の国標拡張役（{GB_FANNAME_92}・{GB_FANNAME_93}・{GB_FANNAME_94}・{GB_FANNAME_95}・{GB_FANNAME_96}・{GB_FANNAME_97}・{GB_FANNAME_98}・{GB_FANNAME_99}）の計算・解説・牌例に対応。入力コマンド <b>!W</b>／<b>!w</b> でも{GB_FANNAME_93}の指定が可能に。",
                    "国標プリセットに{rule_name_gb_ourgame}を追加し、{rule_name_gb_ourgame_old}・{rule_name_gb_qq}・ニキ系プリセットを更新。両面待ち時の{GB_FANNAME_77}・{GB_FANNAME_78}・{GB_FANNAME_79}不採用設定や{GB_FANNAME_86}との複合可否、重複構成オプション、{GB_FANNAME_93}による{GB_FANNAME_84}の抑止判定を追加。",
                    "ルール移行・牌例生成・点数計算処理を整理し、5 言語の UI 文言・{GB_FAN_unit}数／{JP_FAN_unit}数表記・EMA 準拠の英語役名訳を統一・見直し。"
                ],
                en: [
                    "Added the {skin_lz} and 8 custom MCR fan (<span class='fan'>{GB_FANNAME_92}</span>, <span class='fan'>{GB_FANNAME_93}</span>, <span class='fan'>{GB_FANNAME_94}</span>, <span class='fan'>{GB_FANNAME_95}</span>, <span class='fan'>{GB_FANNAME_96}</span>, <span class='fan'>{GB_FANNAME_97}</span>, <span class='fan'>{GB_FANNAME_98}</span>, and <span class='fan'>{GB_FANNAME_99}</span>) with scoring, descriptions, and examples, and bound <b>!W</b>/<b>!w</b> to <span class='fan'>{GB_FANNAME_93}</span>.",
                    "Added preset {rule_name_gb_ourgame} and updated {rule_name_gb_ourgame_old}, {rule_name_gb_qq}, and Nikki presets; added two-sided wait exclusions and <span class='fan'>{GB_FANNAME_86}</span> compounding options for wait fan, duplicate component toggles, and <span class='fan'>{GB_FANNAME_93}</span> suppression of <span class='fan'>{GB_FANNAME_84}</span>.",
                    "Refined rule migration, example generation, and scoring logic, and proofread 5-locale UI text, unit interpolation, and EMA-aligned English yaku names (including <span class='fan'>{JP_YAKUNAME_29}</span>)."
                ]
            }
        },
        {
            ver: "v5.0.3",
            date: "2026-12-07",
            items: {
                cn: [
                    "新增「{skin_ms_cat}」与「{skin_ms_mermaid}」两套牌画皮肤，主计算器、{GB_FANNAME_86}模拟器与规则管理页面均可切换使用。",
                    "优化{rule_quick_start}预设角标、参考上标排版与部分界面字号，并为各工具页面补充规范链接与多语系关联标记。"
                ],
                tw: [
                    "新增「{skin_ms_cat}」與「{skin_ms_mermaid}」兩套牌畫皮膚，主計算機、{GB_FANNAME_86}模擬器與規則管理頁面皆可切換使用。",
                    "優化{rule_quick_start}預設角標、參考上標排版與部分介面字號，並為各工具頁面補充規範連結與多語系關聯標記。"
                ],
                hk: [
                    "新增「{skin_ms_cat}」同「{skin_ms_mermaid}」兩套牌畫皮膚，主計算機、{GB_FANNAME_86}模擬器同規則管理頁面都可以切換使用。",
                    "優化{rule_quick_start}預設角標、參考上標排版同部分介面字號，並為各工具頁面補充規範連結同多語系關聯標記。"
                ],
                ja: [
                    "「{skin_ms_cat}」と「{skin_ms_mermaid}」の2種類の牌画スキンを追加し、計算ツール・{GB_FANNAME_86}シミュレーター・ルール管理ページで切り替え可能に。",
                    "{rule_quick_start}ボタンの参照注記や上付き表記のレイアウト・文字サイズを調整し、各ツールページに正規URLと多言語リンク情報を追加。"
                ],
                en: [
                    "Added two new tile skins ({skin_ms_cat} and {skin_ms_mermaid}) across the calculator, <span class='fan'>{GB_FANNAME_86}</span> simulator, and rule manager.",
                    "Refined {rule_quick_start} reference superscripts and UI typography, and added canonical and hreflang metadata across tool pages."
                ]
            }
        },
        {
            ver: "v5.0.2",
            date: "2026-12-06",
            items: {
                cn: [
                    "新增国标规则预设{rule_name_gb_ema}、{rule_name_gb_mahjongsoft}、{rule_name_gb_qq}、{rule_name_gb_ourgame_old}、{rule_name_gb_nikki_twosuit}与{rule_name_gb_nantonaku}，以及立直规则预设{rule_name_jp_jmf_1954}，并补充对应参考资料。",
                    "修正国标杠子复合算{GB_FAN_unit}逻辑（{GB_FANNAME_53}、{GB_FANNAME_57}、{GB_FANNAME_67}、{GB_FANNAME_74}、{GB_FANNAME_82}）与对应番种说明，并修复预设自定义{GB_FAN_unit}数被单选配置覆盖的问题。",
                    "优化规则管理页{GB_FAN_unit}数／{JP_FAN_unit}数复选筛选器显示与停用项计数，停用项按 0 {GB_FAN_unit}／0 {JP_FAN_unit}处理。"
                ],
                tw: [
                    "新增國標規則預設{rule_name_gb_ema}、{rule_name_gb_mahjongsoft}、{rule_name_gb_qq}、{rule_name_gb_ourgame_old}、{rule_name_gb_nikki_twosuit}與{rule_name_gb_nantonaku}，以及立直規則預設{rule_name_jp_jmf_1954}，並補充對應參考資料。",
                    "修正國標槓子複合算{GB_FAN_unit}邏輯（{GB_FANNAME_53}、{GB_FANNAME_57}、{GB_FANNAME_67}、{GB_FANNAME_74}、{GB_FANNAME_82}）與對應台種說明，並修復預設自訂{GB_FAN_unit}數被單選設定覆蓋的問題。",
                    "優化規則管理頁{GB_FAN_unit}數／{JP_FAN_unit}數複選篩選器顯示與停用項計數，停用項依 0 {GB_FAN_unit}／0 {JP_FAN_unit}處理。"
                ],
                hk: [
                    "新增國標規則預設{rule_name_gb_ema}、{rule_name_gb_mahjongsoft}、{rule_name_gb_qq}、{rule_name_gb_ourgame_old}、{rule_name_gb_nikki_twosuit}同{rule_name_gb_nantonaku}，以及立直規則預設{rule_name_jp_jmf_1954}，並補充對應參考資料。",
                    "修正國標槓子複合計{GB_FAN_unit}邏輯（{GB_FANNAME_53}、{GB_FANNAME_57}、{GB_FANNAME_67}、{GB_FANNAME_74}、{GB_FANNAME_82}）同對應番種說明，並修復預設自訂{GB_FAN_unit}數被單選設定覆蓋嘅問題。",
                    "優化規則管理頁{GB_FAN_unit}數／{JP_FAN_unit}數複選篩選器顯示同停用項計數，停用項按 0 {GB_FAN_unit}／0 {JP_FAN_unit}處理。"
                ],
                ja: [
                    "国標プリセットに{rule_name_gb_ema}・{rule_name_gb_mahjongsoft}・{rule_name_gb_qq}・{rule_name_gb_ourgame_old}・{rule_name_gb_nikki_twosuit}・{rule_name_gb_nantonaku}、立直プリセットに{rule_name_jp_jmf_1954}を追加し、参考資料を拡充。",
                    "国標の槓子複合判定（{GB_FANNAME_53}・{GB_FANNAME_57}・{GB_FANNAME_67}・{GB_FANNAME_74}・{GB_FANNAME_82}）と解説文を修正し、プリセットの個別{GB_FAN_unit}数補正がラジオ設定で上書きされる不具合を解消。",
                    "ルール管理ページの{GB_FAN_unit}数・{JP_FAN_unit}数フィルター表示を改善し、無効化された項目を 0 {GB_FAN_unit}・0 {JP_FAN_unit}扱いとして集計・絞り込みするよう調整。"
                ],
                en: [
                    "Added MCR presets ({rule_name_gb_ema}, {rule_name_gb_mahjongsoft}, {rule_name_gb_qq}, {rule_name_gb_ourgame_old}, {rule_name_gb_nikki_twosuit}, {rule_name_gb_nantonaku}) and Riichi preset {rule_name_jp_jmf_1954}, along with reference links.",
                    "Fixed MCR kong scoring logic and descriptions (<span class='fan'>{GB_FANNAME_53}</span>, <span class='fan'>{GB_FANNAME_57}</span>, <span class='fan'>{GB_FANNAME_67}</span>, <span class='fan'>{GB_FANNAME_74}</span>, <span class='fan'>{GB_FANNAME_82}</span>), and fixed preset score patches being overwritten by radio options.",
                    "Improved score multi-select filter summaries in the rule manager and treated disabled entries as 0 during filtering."
                ]
            }
        },
        {
            ver: "v5.0.1",
            date: "2026-12-06",
            items: {
                cn: [
                    "新增独立更新日志页面，立直{rule_quick_start}改用分组展示并新增{rule_name_jp_101}与{rule_name_jp_jmf_22}。",
                    "规则管理页新增立直天井、场底与{yakuman}等价{JP_FAN_unit}数设置，新增{JP_YAKUNAME_36} 20 {JP_FU_unit}、{JP_YAKUNAME_31}加{JP_FU_unit}选项及按{JP_FAN_unit}数复选筛选。",
                    "升级立直点数结算精度并修正{player_3}麻将均摊自摸显示格式，按语系优化规则页默认标签顺序与旧版规则自动兼容。"
                ],
                tw: [
                    "新增獨立更新日誌頁面，立直{rule_quick_start}改用分組顯示並新增{rule_name_jp_101}與{rule_name_jp_jmf_22}。",
                    "規則管理頁新增立直天井、場底與{yakuman}等價{JP_FAN_unit}數設定，新增{JP_YAKUNAME_36} 20 {JP_FU_unit}、{JP_YAKUNAME_31}加{JP_FU_unit}選項及依{JP_FAN_unit}數複選篩選。",
                    "升級立直點數結算精度並修正{player_3}麻將均攤自摸顯示格式，依語系優化規則頁預設分頁順序與舊版規則自動相容。"
                ],
                hk: [
                    "新增獨立更新日誌頁面，立直{rule_quick_start}改做分組顯示並新增{rule_name_jp_101}同{rule_name_jp_jmf_22}。",
                    "規則管理頁新增立直天井、場底同{yakuman}等價{JP_FAN_unit}數設定，新增{JP_YAKUNAME_36} 20 {JP_FU_unit}、{JP_YAKUNAME_31}加{JP_FU_unit}選項及按{JP_FAN_unit}數複選篩選。",
                    "升級立直點數結算精度並修正{player_3}麻雀均攤自摸顯示格式，按語系優化規則頁預設分頁順序同舊版規則自動兼容。"
                ],
                ja: [
                    "独立した更新履歴ページを追加し、立直の{rule_quick_start}をグループ表示に整理して{rule_name_jp_101}と{rule_name_jp_jmf_22}を追加。",
                    "ルール管理ページに立直の天井・場ゾロ・{yakuman}換算{JP_FAN_unit}数設定、{JP_YAKUNAME_36} 20 {JP_FU_unit}・{JP_YAKUNAME_31}加{JP_FU_unit}、{JP_FAN_unit}数による複数選択フィルターを追加。",
                    "立直の点数計算精度を向上させて三麻の均等ツモ表記を修正し、言語別の初期タブ順と旧版ルール設定の自動引き継ぎに対応。"
                ],
                en: [
                    "Added a dedicated Changelog page, grouped Riichi {rule_quick_start} presets, and added {rule_name_jp_101} and {rule_name_jp_jmf_22}.",
                    "Added Riichi ceiling, base-{JP_FAN_unit}, and {yakuman}-equivalent settings, <span class='fan'>{JP_YAKUNAME_36}</span> 20 {JP_FU_unit} and <span class='fan'>{JP_YAKUNAME_31}</span> bonus {JP_FU_unit} options, plus multi-select score filtering.",
                    "Upgraded Riichi payout calculation precision, fixed {player_3:lower} equal self-draw formatting, aligned locale default tab order, and ensured automatic compatibility for older rule settings."
                ]
            }
        },
        {
            ver: "v5.0.0",
            date: "2026-12-05",
            items: {
                cn: [
                    "新增独立「规则管理」页面，支持国标、立直与{mode_sc_name}规则自定义、常见赛事规则对照与配置导入导出。",
                    "新增各番种与役种详细说明、读音标注及自动生成的标准{win}牌例，支持一键带入主计算器验算。",
                    "优化多语言页面加载性能，并全面统一简中、繁中、粤语、日语与英语的麻将术语表达。"
                ],
                tw: [
                    "新增獨立「規則管理」頁面，支援國標、立直與{mode_sc_name}規則自訂、常見賽事規則對照與設定匯入匯出。",
                    "新增各台種與役種詳細說明、讀音標註及自動生成的標準{win}牌例，支援一鍵帶入主計算機驗算。",
                    "優化多語言頁面載入效能，並全面統一各語系的麻將術語表達。"
                ],
                hk: [
                    "新增獨立「規則管理」頁面，支援國標、立直同{mode_sc_name}規則自訂、常見賽事規則對照同設定匯入匯出。",
                    "新增各番種同役種詳細說明、讀音標註同自動生成嘅標準{win}牌例，支援一鍵帶入主計算機驗算。",
                    "優化多語言頁面載入效能，並全面統一各語系嘅麻雀術語表達。"
                ],
                ja: [
                    "独立した「ルール管理」ページを追加し、国標・立直・{mode_sc_name}のルール設定、公式ルール比較表、設定の保存・共有に対応。",
                    "各役・番種の解説、読み仮名・ローマ字・ピンイン表記、動的な{win}牌例生成と計算ツールへのワンクリック連携を追加。",
                    "多言語ページの読み込みを高速化し、5言語の麻雀用語表記を統一。"
                ],
                en: [
                    "Added a dedicated Rule Management page supporting MCR, Riichi, and {mode_sc_name} customization, preset comparison, and settings export/import.",
                    "Added detailed rule descriptions, Japanese readings and Chinese pinyin annotations, plus generated {win} examples with one-click calculator launch.",
                    "Improved multi-language page loading speed and unified Mahjong terminology across all 5 locales."
                ]
            }
        },
        {
            ver: "v4.9.1",
            date: "2026-11-15",
            items: {
                cn: [
                    "新增「{GB_FANNAME_86}模拟器」页面，支持{player_4}立直、{player_3}立直、万象修罗、{mode_gb_name}、{mode_sc_name}与{mode_tw_name}的高速随机配牌模拟。",
                    "新增桌面端左侧导航栏与移动端底部导航栏，在牌理计算、{GB_FANNAME_86}模拟与主站之间快速切换。"
                ],
                tw: [
                    "新增「{GB_FANNAME_86}模擬器」頁面，支援{player_4}立直、{player_3}立直、萬象修羅、{mode_gb_name}、{mode_sc_name}與{mode_tw_name}的高速隨機配牌模擬。",
                    "新增桌面端左側導航欄與行動端底部導航欄，在牌理計算、{GB_FANNAME_86}模擬與主站之間快速切換。"
                ],
                hk: [
                    "新增「{GB_FANNAME_86}模擬器」頁面，支援{player_4}立直、{player_3}立直、萬象修羅、{mode_gb_name}、{mode_sc_name}同{mode_tw_name}嘅高速隨機配牌模擬。",
                    "新增桌面端左側導航欄同流動端底部導航欄，喺牌理計算、{GB_FANNAME_86}模擬同主站之間快速切換。"
                ],
                ja: [
                    "「{GB_FANNAME_86}シミュレーター」を追加し、四麻・三麻・万象修羅・{mode_gb_name}・{mode_sc_name}・{mode_tw_name}の高速配牌シミュレーションに対応。",
                    "PC 用サイドナビとモバイル用ボトムナビを追加し、各ツール間の切り替えを改善。"
                ],
                en: [
                    "Added the <span class='fan'>{GB_FANNAME_86}</span> Simulator supporting high-speed random deal simulation across 4P/3P Riichi, Limitless Asura, MCR, {mode_sc_name}, and {mode_tw_name}.",
                    "Added desktop side rail and mobile bottom navigation for quick switching between tools."
                ]
            }
        },
        {
            ver: "v4.9.0",
            date: "2026-10-29",
            items: {
                cn: [
                    "国标与立直计算器新增「{ui_win_tile_judge}」（{ui_rightmost}／{ui_leftmost}／{ui_maximum}／{ui_minimum}），支持跳牌或特殊插入场景下的精准结算。",
                    "全面优化国标组合番种算分性能，复杂牌型的算番速度大幅提升。"
                ],
                tw: [
                    "國標與立直計算機新增「{ui_win_tile_judge}」（{ui_rightmost}／{ui_leftmost}／{ui_maximum}／{ui_minimum}），支援跳牌或特殊插入情境下的精準結算。",
                    "全面優化國標組合台種算分效能，複雜牌型的算分速度大幅提升。"
                ],
                hk: [
                    "國標同立直計算機新增「{ui_win_tile_judge}」（{ui_rightmost}／{ui_leftmost}／{ui_maximum}／{ui_minimum}），支援跳牌或者特殊插入情況下嘅精準結算。",
                    "全面優化國標組合番種算分效能，複雜牌型嘅算番速度大幅提升。"
                ],
                ja: [
                    "国標・立直計算機に「{ui_win_tile_judge}」（{ui_rightmost}・{ui_leftmost}・{ui_maximum}・{ui_minimum}）を追加。",
                    "国標の複合番計算エンジンを全面刷新し、複雑な手牌の計算速度を大幅に向上。"
                ],
                en: [
                    "Added {ui_win_tile_judge} options ({ui_rightmost}, {ui_leftmost}, {ui_maximum}, {ui_minimum}) for MCR and Riichi scoring.",
                    "Significantly boosted MCR composite-fan calculation speed for complex hands."
                ]
            }
        },
        {
            ver: "v4.8.9",
            date: "2026-10-18",
            items: {
                cn: [
                    "界面升级为分页标签布局并新增 4 套主题配色（绿／粉／蓝／深色），统一牌画显示比例并提升牌面清晰度。",
                    "新增{skin_saki_zenkoku}、{skin_saki_ver2}、{skin_qqold}与{skin_dm}等多款牌画皮肤。",
                    "新增 MONDO TV 规则预设及 22 套立直规则对比表格。"
                ],
                tw: [
                    "介面升級為分頁標籤佈局並新增 4 套主題配色（綠／粉／藍／深色），統一牌畫顯示比例並提升牌面清晰度。",
                    "新增{skin_saki_zenkoku}、{skin_saki_ver2}、{skin_qqold}與{skin_dm}等多款牌畫皮膚。",
                    "新增 MONDO TV 規則預設及 22 套立直規則對照表格。"
                ],
                hk: [
                    "介面升級做分頁標籤佈局並新增 4 套主題配色（綠／粉／藍／深色），統一牌畫顯示比例並提升牌面清晰度。",
                    "新增{skin_saki_zenkoku}、{skin_saki_ver2}、{skin_qqold}同{skin_dm}等多款牌畫皮膚。",
                    "新增 MONDO TV 規則預設同 22 套立直規則對照表格。"
                ],
                ja: [
                    "タブレイアウトへ刷新して4色のテーマカラー（緑・ピンク・青・ダーク）を追加し、牌画像の比率と画質を向上。",
                    "{skin_saki_zenkoku}・{skin_saki_ver2}・{skin_qqold}・{skin_dm} などの牌画スキンを追加。",
                    "MONDO TV プリセットと22団体の立直ルール比較表を追加。"
                ],
                en: [
                    "Upgraded to a tabbed layout with 4 color themes (Green, Pink, Blue, Dark) and sharper, uniform tile rendering.",
                    "Added {skin_saki_zenkoku}, {skin_saki_ver2}, {skin_qqold}, and {skin_dm} tile skins.",
                    "Added the MONDO TV preset and a 22-ruleset Riichi comparison table."
                ]
            }
        },
        {
            ver: "v4.8.8",
            date: "2026-09-03",
            items: {
                cn: [
                    "优化副露与手牌局部增删操作体验，并改进青雀代理分页与按钮视觉样式。",
                    "补充国标{GB_FANNAME_56}、暗刻暗杠与天地人相关规则说明。"
                ],
                tw: [
                    "優化副露與手牌局部增刪操作體驗，並改進按鈕視覺樣式。",
                    "補充國標{GB_FANNAME_56}、暗刻暗槓與天地人相關規則說明。"
                ],
                hk: [
                    "優化副露同手牌局部增刪操作體驗，並改進按鈕視覺樣式。",
                    "補充國標{GB_FANNAME_56}、暗刻暗槓同天地人相關規則說明。"
                ],
                ja: [
                    "副露と手牌の部分編集の操作性を改善し、ボタンスタイルを調整。",
                    "国標の{GB_FANNAME_56}・暗刻暗槓および天地人関連のルール注釈を拡充。"
                ],
                en: [
                    "Improved partial meld/hand editing convenience and button styling.",
                    "Expanded MCR <span class='fan'>{GB_FANNAME_56}</span>, concealed pung/kong, and blessing rule tooltips."
                ]
            }
        },
        {
            ver: "v4.8.7",
            date: "2026-08-08",
            items: {
                cn: [
                    "正式上线香港粤语版计算器页面，多语言支持扩充至五套完整语系。",
                    "牌画皮肤切换改用更简洁的下拉菜单。"
                ],
                tw: [
                    "正式上線香港粵語版計算機頁面，多語言支援擴充至五套完整語系。",
                    "牌畫皮膚切換改用更簡潔的下拉選單。"
                ],
                hk: [
                    "正式上線香港粵語版計算機頁面，多語言支援擴充至五套完整語系。",
                    "牌畫皮膚切換改用更簡潔嘅下拉選單。"
                ],
                ja: [
                    "香港広東語版ページを正式公開し、5言語への対応を完了。",
                    "牌画スキン選択をすっきりとしたドロップダウンメニューに改善。"
                ],
                en: [
                    "Launched the Hong Kong Cantonese page, completing full 5-locale support.",
                    "Upgraded the tile-skin switcher to a cleaner dropdown menu."
                ]
            }
        },
        {
            ver: "v4.8.6",
            date: "2026-08-06",
            items: {
                cn: [
                    "新增{skin_nn}皮肤，并将立直役种语音播报扩展至 6 位角色。",
                    "国标算番新增{dealer}幺二制、无风场、{GB_FANNAME_8A}与{GB_FANNAME_91}等地方规则选项，并修正部分对子与川麻自摸默认判定。"
                ],
                tw: [
                    "新增{skin_nn}皮膚，並將立直役種語音播報擴展至 6 位角色。",
                    "國標算分新增{dealer}么二制、無風場、{GB_FANNAME_8A}與{GB_FANNAME_91}等地方規則選項，並修正部分對子與川麻自摸預設判定。"
                ],
                hk: [
                    "新增{skin_nn}皮膚，並將立直役種語音播報擴展至 6 位角色。",
                    "國標算番新增{dealer}幺二制、無風場、{GB_FANNAME_8A}同{GB_FANNAME_91}等地方規則選項，並修正部分對子同川麻自摸預設判定。"
                ],
                ja: [
                    "{skin_nn}スキンを追加し、役読み上げボイスを6キャラクターに拡充。",
                    "国標計算に{dealer}幺二制・場風なし・{GB_FANNAME_8A}・{GB_FANNAME_91}等の地方ルールを追加し、一部判定を修正。"
                ],
                en: [
                    "Added {skin_nn} skin and expanded Riichi yaku voice lines to 6 characters.",
                    "Added MCR options including {dealer} 1-2, no prevalent wind, <span class='fan'>{GB_FANNAME_8A}</span>, and <span class='fan'>{GB_FANNAME_91}</span>."
                ]
            }
        },
        {
            ver: "v4.8.5",
            date: "2026-01-28",
            items: {
                cn: [
                    "新增立直役种语音播报功能（首发一姬角色语音）。",
                    "{mode_sc_name}新增死听判定选项；调整国标{GB_FANNAME_64}与全带么等相关规则设置。"
                ],
                tw: [
                    "新增立直役種語音播報功能（首發一姬角色語音）。",
                    "{mode_sc_name}新增死聽判定選項；調整國標{GB_FANNAME_64}與全帶么等相關規則設定。"
                ],
                hk: [
                    "新增立直役種語音播報功能（首發一姬角色語音）。",
                    "{mode_sc_name}新增死叫判定選項；調整國標{GB_FANNAME_64}同全帶么等相關規則設定。"
                ],
                ja: [
                    "立直役の音声読み上げ機能（一姫）を追加。",
                    "{mode_sc_name}に死聴判定を追加し、国標の{GB_FANNAME_64}などの設定を調整。"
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
                    "{mode_sc_name}倍数计算器上线，内置国际麻将联盟、雀魂赤羽之战、欢乐麻将等 6 套常用预设及点数支付选项。",
                    "国标新增可调式封顶{GB_FAN_unit}数与必然{GB_FANNAME_64}选项。"
                ],
                tw: [
                    "{mode_sc_name}倍數計算機上線，內建國際麻將聯盟、雀魂赤羽之戰、歡樂麻將等 6 套常用預設及點數支付選項。",
                    "國標新增可調式封頂{GB_FAN_unit}數與必然{GB_FANNAME_64}選項。"
                ],
                hk: [
                    "{mode_sc_name}倍數計算機上線，內建國際麻將聯盟、雀魂赤羽之戰、歡樂麻將等 6 套常用預設及點數支付選項。",
                    "國標新增可調式例牌{GB_FAN_unit}數同必然{GB_FANNAME_64}選項。"
                ],
                ja: [
                    "{mode_sc_name}計算機を実装し、6種の公式・プラットフォーム別プリセットと精算設定に対応。",
                    "国標に可変上限設定と必然の{GB_FANNAME_64}を追加。"
                ],
                en: [
                    "Launched the {mode_sc_name} multiplier calculator with 6 presets and payout options.",
                    "Added configurable MCR fan cap and inevitable <span class='fan'>{GB_FANNAME_64}</span> options."
                ]
            }
        },
        {
            ver: "v4.8.3",
            date: "2026-01-20",
            items: {
                cn: [
                    "新增{mode_sc_name}牌理计算分页，并优化连续输入时的界面防抖性能。",
                    "新增{pair7}、{kokushi}、全不靠与{GB_FANNAME_35}等指定牌型的随机{win}生成。"
                ],
                tw: [
                    "新增{mode_sc_name}牌理計算分頁，並優化連續輸入時的介面防抖效能。",
                    "新增{pair7}、{kokushi}、全不靠與{GB_FANNAME_35}等指定牌型的隨機{win}生成。"
                ],
                hk: [
                    "新增{mode_sc_name}牌理計算分頁，並優化連續輸入時嘅介面防抖效能。",
                    "新增{pair7}、{kokushi}、全不靠同{GB_FANNAME_35}等指定牌型嘅隨機{win}生成。"
                ],
                ja: [
                    "{mode_sc_name}の牌理タブを追加し、連続入力時の描画パフォーマンスを改善。",
                    "{pair7}・{kokushi}・全不靠・{GB_FANNAME_35}などのランダム{win}生成を追加。"
                ],
                en: [
                    "Added {mode_sc_name} tile-efficiency analysis and smoother input debouncing.",
                    "Added random winning hand generators for {pair7}, {kokushi}, knitted hands, and more."
                ]
            }
        },
        {
            ver: "v4.8.2",
            date: "2026-01-19",
            items: {
                cn: ["统一各计算结果区块的折叠／展开操作，优化随机牌例生成效率。"],
                tw: ["統一各計算結果區塊的摺疊／展開操作，優化隨機牌例生成效率。"],
                hk: ["統一各計算結果區塊嘅收埋／展開操作，優化隨機牌例生成效率。"],
                ja: ["各結果パネルの折りたたみ操作を統一し、ランダム牌例生成を改善。"],
                en: ["Unified collapse toggles across all result sections and improved hand generation."]
            }
        },
        {
            ver: "v4.8.1",
            date: "2026-01-19",
            items: {
                cn: [
                    "新增{player_3}立直麻将算点（支持北宝牌、拔北与多种自摸损结算规则）及算分分页切换。",
                    "精简代理查询模块，并在随机输入中加入日期彩蛋特例。"
                ],
                tw: [
                    "新增{player_3}立直麻將算點（支援北加分牌、拔北與多種自摸損結算規則）及算分分頁切換。",
                    "精簡內部模組，並在隨機輸入中加入日期彩蛋特例。"
                ],
                hk: [
                    "新增{player_3}立直麻雀算點（支援北懸賞牌、拔北同多種自摸損結算規則）及算分分頁切換。",
                    "精簡內部模組，並喺隨機輸入加入日期彩蛋特例。"
                ],
                ja: [
                    "{player_3}立直麻雀の点数計算（北ドラ・抜きドラ・各種ツモ損精算）と計算タブ切替を追加。",
                    "内部計算モジュールを整理。"
                ],
                en: [
                    "Added {player_3} Riichi scoring (North/Nuki Dora and tsumo-loss payout rules) and score tab switching.",
                    "Streamlined internal scoring modules."
                ]
            }
        },
        {
            ver: "v4.8.0",
            date: "2026-01-15",
            items: {
                cn: [
                    "牌理计算区改为分页标签切换，并支持页面文本的即时多语言更新。",
                    "新增{skin_tw}、{skin_op}选项及{JP_YAKUNAME_96}／{JP_YAKUNAME_97}指示快捷输入按键。"
                ],
                tw: [
                    "牌理計算區改為分頁標籤切換，並支援頁面文本的即時多語言更新。",
                    "新增{skin_tw}、{skin_op}選項及{JP_YAKUNAME_96}／{JP_YAKUNAME_97}指示快捷輸入按鍵。"
                ],
                hk: [
                    "牌理計算區改為分頁標籤切換，並支援頁面文本嘅即時多語言更新。",
                    "新增{skin_tw}、{skin_op}選項同{JP_YAKUNAME_96}／{JP_YAKUNAME_97}指示快捷輸入按鍵。"
                ],
                ja: [
                    "牌理結果をタブ切替式に刷新し、画面テキストの動的切り替えに対応。",
                    "{skin_tw}・{skin_op}と{JP_YAKUNAME_96}・{JP_YAKUNAME_97}表示の入力ボタンを追加。"
                ],
                en: [
                    "Switched tile-efficiency output to clean tabs with dynamic text updates.",
                    "Added {skin_tw}, {skin_op}, and {JP_YAKUNAME_96}/{JP_YAKUNAME_97} indicator buttons."
                ]
            }
        },
        {
            ver: "v4.7.14",
            date: "2025-12-04",
            items: {
                cn: ["新增副露进张提示（直观对比{chi}／{pong}后的牌理变化），牌理结果改为更整齐的网格排版。"],
                tw: ["新增副露進張提示（直覺對比{chi}／{pong}後的牌理變化），牌理結果改為更整齊的網格排版。"],
                hk: ["新增副露進張提示（直覺對比{chi}／{pong}之後嘅牌理變化），牌理結果改做更整齊嘅網格排版。"],
                ja: ["副露（{chi}・{pong}）による受け入れ変化ヒントを追加し、牌理結果をグリッド表示に改善。"],
                en: ["Added open-call ({chi}/{pong}) efficiency comparison hints and a cleaner grid layout."]
            }
        },
        {
            ver: "v4.7.13",
            date: "2025-12-03",
            items: {
                cn: ["立直算点扩展 5／6 {JP_FAN_unit}（含副露减{JP_FAN_unit}）与点数尾数修正选项。"],
                tw: ["立直算點擴充 5／6 {JP_FAN_unit}（含副露減{JP_FAN_unit}）與點數尾數修正選項。"],
                hk: ["立直算點擴充 5／6 {JP_FAN_unit}（含副露減{JP_FAN_unit}）同點數尾數修正選項。"],
                ja: ["立直に 5・6 {JP_FAN_unit}（食い下がり含む）および点数端数処理オプションを追加。"],
                en: ["Added 5/6 {JP_FAN_unit} (incl. open reduction) and score rounding options for Riichi."]
            }
        },
        {
            ver: "v4.7.12",
            date: "2025-12-01",
            items: {
                cn: ["牌理演算支持评估{kang}后的进张与{steps}变化；国标新增{GB_FANNAME_46}状态。"],
                tw: ["牌理演算支援評估{kang}後的進張與{steps}變化；國標新增{GB_FANNAME_46}狀態。"],
                hk: ["牌理演算支援評估{kang}之後嘅進張同{steps}變化；國標新增{GB_FANNAME_46}狀態。"],
                ja: ["牌理計算で{kang}時の向聴・受け入れ評価に対応し、国標に{GB_FANNAME_46}状態を追加。"],
                en: ["Added {kang} efficiency evaluation to theory analysis and <span class='fan'>{GB_FANNAME_46}</span> status to MCR."]
            }
        },
        {
            ver: "v4.7.11",
            date: "2025-12-01",
            items: {
                cn: ["牌理结果新增下一{steps}进张预览与打牌优先级排序；立直新增 4 {JP_FAN_unit}选项。"],
                tw: ["牌理結果新增下一{steps}進張預覽與打牌優先級排序；立直新增 4 {JP_FAN_unit}選項。"],
                hk: ["牌理結果新增下一{steps}進張預覽同打牌優先級排序；立直新增 4 {JP_FAN_unit}選項。"],
                ja: ["次{steps}の有効牌プレビューと打牌優先ソート、立直 4 {JP_FAN_unit}オプションを追加。"],
                en: ["Added next-step tile previews, discard sorting, and a 4-{JP_FAN_unit} option for Riichi."]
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
                cn: ["立直新增地方役{JP_YAKUNAME_67}与复合条件设置，并补充多项日本竞技麻将公式规则参考。"],
                tw: ["立直新增地方役{JP_YAKUNAME_67}與複合條件設定，並補充多項日本競技麻將公式規則參考。"],
                hk: ["立直新增地方役{JP_YAKUNAME_67}同複合條件設定，並補充多項日本競技麻雀公式規則參考。"],
                ja: ["立直ローカル役「{JP_YAKUNAME_67}」と複合条件、各団体の公式ルール資料を追加。"],
                en: ["Added local Riichi yaku <span class='fan'>{JP_YAKUNAME_67}</span> and Japanese pro rule references."]
            }
        },
        {
            ver: "v4.7.8",
            date: "2025-11-21",
            items: {
                cn: ["立直新增「平成版麻雀新报知规则」快速设置预设与规则书参考。"],
                tw: ["立直新增「平成版麻雀新報知規則」快捷設定預設與規則書參考。"],
                hk: ["立直新增「平成版麻雀新報知規則」快捷設定預設同規則書參考。"],
                ja: ["平成版麻雀新報知ルールのプリセットと参照資料を追加。"],
                en: ["Added the New Hōchi Rules preset and reference document."]
            }
        },
        {
            ver: "v4.7.7",
            date: "2025-11-21",
            items: {
                cn: ["立直新增{JP_YAKUNAME_54}系列、{JP_YAKUNAME_60}与{JP_YAKUNAME_61}，支持点数明细折叠展开与选项联动显隐。"],
                tw: ["立直新增{JP_YAKUNAME_54}系列、{JP_YAKUNAME_60}與{JP_YAKUNAME_61}，支援點數明細摺疊展開與選項連動顯隱。"],
                hk: ["立直新增{JP_YAKUNAME_54}系列、{JP_YAKUNAME_60}同{JP_YAKUNAME_61}，支援點數明細收埋展開同選項連動顯隱。"],
                ja: ["{JP_YAKUNAME_54}系ローカル役・{JP_YAKUNAME_60}・{JP_YAKUNAME_61}、点数明細の開閉、設定項目の連動表示を追加。"],
                en: ["Added <span class='fan'>{JP_YAKUNAME_54}</span> family yaku, <span class='fan'>{JP_YAKUNAME_60}</span>/<span class='fan'>{JP_YAKUNAME_61}</span>, and collapsible score breakdowns."]
            }
        },
        {
            ver: "v4.7.6",
            date: "2025-11-11",
            items: {
                cn: ["优化牌理结果输出排版并修正显示细节。"],
                tw: ["優化牌理結果輸出排版並修正顯示細節。"],
                hk: ["優化牌理結果輸出排版並修正顯示細節。"],
                ja: ["牌理結果の表示レイアウトと細部を改善。"],
                en: ["Improved tile-efficiency output formatting and display details."]
            }
        },
        {
            ver: "v4.7.5",
            date: "2025-11-11",
            items: {
                cn: ["界面正式开放「随机生成{win}」按钮并完善满手牌张数判定。"],
                tw: ["介面正式開放「隨機生成{win}」按鈕並完善滿手牌張數判定。"],
                hk: ["介面正式開放「隨機生成{win}」按鈕並完善滿手牌張數判定。"],
                ja: ["「ランダム和了手生成」ボタンを公開し、手牌枚数の判定を改善。"],
                en: ["Enabled the Random Winning Hand button and refined hand-size detection."]
            }
        },
        {
            ver: "v4.7.4",
            date: "2025-11-10",
            items: {
                cn: ["新增随机生成{win}核心算法（自动将多余同名牌折算为{joker}）并完善立直地方役设置联动。"],
                tw: ["新增隨機生成{win}核心演算法（自動將多餘同名牌換算為{joker}）並完善立直地方役設定連動。"],
                hk: ["新增隨機生成{win}核心演算法（自動將多餘同名牌換算做{joker}）並完善立直地方役設定連動。"],
                ja: ["ランダム和了生成ロジック（4枚超過分の{joker}変換含む）と立直設定連携を実装。"],
                en: ["Implemented random winning-hand generation with automatic {joker} conversion."]
            }
        },
        {
            ver: "v4.7.3",
            date: "2025-10-26",
            items: {
                cn: ["补充通用{joker}牌面图标，并修正部分国标组合番种与牌理计算细节。"],
                tw: ["補充通用{joker}牌面圖示，並修正部分國標組合台種與牌理計算細節。"],
                hk: ["補充通用{joker}牌面圖示，並修正部分國標組合番種同牌理計算細節。"],
                ja: ["汎用{joker}画像を追加し、一部国標複合番と牌理計算の精度を修正。"],
                en: ["Added universal {joker} tile icons and fixed MCR composite-fan edge cases."]
            }
        },
        {
            ver: "v4.7.2",
            date: "2025-10-22",
            items: {
                cn: ["牌理计算升级为多线程并行加速与增量更新，显著提升弃牌及切换选项时的响应速度。"],
                tw: ["牌理計算升級為多執行緒並行加速與增量更新，顯著提升打牌及切換選項時的反應速度。"],
                hk: ["牌理計算升級做多執行緒並行加速同增量更新，顯著提升打牌及切換選項時嘅反應速度。"],
                ja: ["牌理計算をマルチスレッド並列処理・差分更新化し、操作時の応答速度を大幅に向上。"],
                en: ["Upgraded theory analysis with multi-threaded parallel calculation and incremental updates for much faster response."]
            }
        },
        {
            ver: "v4.7.1",
            date: "2025-10-10",
            items: {
                cn: ["新增{skin_op}与日本{player_3}麻将牌理计算，支持快速预设与规则单选状态记忆。"],
                tw: ["新增{skin_op}與日本{player_3}麻將牌理計算，支援快捷預設與規則單選狀態記憶。"],
                hk: ["新增{skin_op}同日本{player_3}麻雀牌理計算，支援快捷預設同規則單選狀態記憶。"],
                ja: ["{skin_op}と{player_3}立直の牌理計算を追加し、プリセットと設定状態の保存に対応。"],
                en: ["Added {skin_op}, {player_3} Riichi efficiency analysis, and rule preference persistence."]
            }
        },
        {
            ver: "v4.7.0",
            date: "2025-10-08",
            items: {
                cn: ["支持自动记忆当前输入手牌，刷新页面后可自动恢复。"],
                tw: ["支援自動記憶目前輸入手牌，重新整理頁面後可自動恢復。"],
                hk: ["支援自動記憶目前輸入手牌，重新整理頁面之後可以自動恢復。"],
                ja: ["入力中の手牌の自動保存・復元に対応。"],
                en: ["Added automatic session save and restore for hand input."]
            }
        },
        {
            ver: "v4.6.3",
            date: "2025-09-07",
            items: {
                cn: ["立直新增三色通贯、三连刻、四连刻、一色三／四顺等古役与{JP_FU_unit}数重构，补齐英文国标设置项。"],
                tw: ["立直新增三色通貫、三連刻、四連刻、一色三／四順等古役與{JP_FU_unit}數重構，補齊英文國標設定項。"],
                hk: ["立直新增三色通貫、三連刻、四連刻、一色三／四順等古役同{JP_FU_unit}數重構，補齊英文國標設定項。"],
                ja: ["三色通貫・三連刻・四連刻・一色三順・一色四順などのローカル役追加と{JP_FU_unit}計算を改善。"],
                en: ["Added local Riichi yaku (Mixed Straight, Shifted Pungs, Pure Triple/Quadruple Chows) and refined minipoints."]
            }
        },
        {
            ver: "v4.6.2",
            date: "2025-06-16",
            items: {
                cn: ["完善国标特殊牌型与组合番种判定准确性，扩充官方规则资料库。"],
                tw: ["完善國標特殊牌型與組合台種判定準確性，擴充官方規則資料庫。"],
                hk: ["完善國標特殊牌型同組合番種判定準確性，擴充官方規則資料庫。"],
                ja: ["国標特殊役形・複合番の判定精度を向上し、公式ルール資料を拡充。"],
                en: ["Improved MCR special and composite fan accuracy and expanded rule references."]
            }
        },
        {
            ver: "v4.6.1",
            date: "2025-06-15",
            items: {
                cn: ["国标起和{GB_FAN_unit}与封顶规则支持自由配置，并补充日本各职业麻将联盟规则资料。"],
                tw: ["國標起胡{GB_FAN_unit}與封頂規則支援自由設定，並補充日本各職業麻將聯盟規則資料。"],
                hk: ["國標起糊{GB_FAN_unit}同例牌規則支援自由設定，並補充日本各職業麻雀聯盟規則資料。"],
                ja: ["国標の最低点・上限設定をカスタマイズ可能にし、各プロ団体のルール資料を整備。"],
                en: ["Made MCR minimum and cap values customizable and added pro league rule references."]
            }
        },
        {
            ver: "v4.6.0",
            date: "2025-06-10",
            items: {
                cn: ["新增{skin_hk}；立直扩展两倍{yakuman}、{JP_YAKUNAME_3}、{JP_YAKUNAME_15}与常见联盟预设链接。"],
                tw: ["新增{skin_hk}；立直擴展雙倍{yakuman}、{JP_YAKUNAME_3}、{JP_YAKUNAME_15}與常見聯盟預設連結。"],
                hk: ["新增{skin_hk}；立直擴展兩倍{yakuman}、{JP_YAKUNAME_3}、{JP_YAKUNAME_15}同常見聯盟預設連結。"],
                ja: ["{skin_hk}を追加し、立直のダブル{yakuman}・{JP_YAKUNAME_3}・{JP_YAKUNAME_15}等を拡充。"],
                en: ["Added {skin_hk} and Riichi options for Double {yakuman}, <span class='fan'>{JP_YAKUNAME_3}</span>, and <span class='fan'>{JP_YAKUNAME_15}</span>."]
            }
        },
        {
            ver: "v4.5.0",
            date: "2025-06-08",
            items: {
                cn: ["上线牌画皮肤切换功能（首发{skin_gb}、{skin_qq}）与英文角标开关，并接入青雀计算器代理查询。"],
                tw: ["上線牌畫皮膚切換功能（首發{skin_gb}、{skin_qq}）與英文角標開關。"],
                hk: ["上線牌畫皮膚切換功能（首發{skin_gb}、{skin_qq}）同英文角標開關。"],
                ja: ["牌画スキン切替機能（{skin_gb}・{skin_qq}）と角標表示スイッチを追加。"],
                en: ["Launched tile skin switching ({skin_gb}, {skin_qq}) and corner helper toggle."]
            }
        },
        {
            ver: "v4.4.5",
            date: "2025-06-05",
            items: {
                cn: ["新增规则注释自动编号功能，补充日麻各赛事规则差异提示与{counted_yakuman}等选项。"],
                tw: ["新增規則註釋自動編號功能，補充日麻各賽事規則差異提示與{counted_yakuman}等選項。"],
                hk: ["新增規則註釋自動編號功能，補充日麻各賽事規則差異提示同{counted_yakuman}等選項。"],
                ja: ["ルールの注釈自動番号付け、各団体のルール差異解説、{counted_yakuman}設定を追加。"],
                en: ["Added automatic rule footnote numbering, league rule notes, and {counted_yakuman} toggles."]
            }
        },
        {
            ver: "v4.4.4",
            date: "2025-06-03",
            items: {
                cn: ["新增英文版牌面角标辅助提示，并支持立直进阶规则设置保存。"],
                tw: ["新增英文版牌面角標輔助提示，並支援立直進階規則設定儲存。"],
                hk: ["新增英文版牌面角標輔助提示，並支援立直進階規則設定儲存。"],
                ja: ["英語版向けの牌面角標ヘルパーと立直詳細設定の保存を追加。"],
                en: ["Added tile corner helpers for English UI and Riichi setting persistence."]
            }
        },
        {
            ver: "v4.4.3",
            date: "2025-06-01",
            items: {
                cn: ["新增{flowers}、{JP_YAKUNAME_96}与{JP_YAKUNAME_97}指示牌可视化输入栏，并优化按键自适应排版。"],
                tw: ["新增{flowers}、{JP_YAKUNAME_96}與{JP_YAKUNAME_97}指示牌視覺化輸入欄，並優化按鍵自適應排版。"],
                hk: ["新增{flowers}、{JP_YAKUNAME_96}同{JP_YAKUNAME_97}指示牌視覺化輸入欄，並優化按鍵自適應排版。"],
                ja: ["{flowers}・{JP_YAKUNAME_96}・{JP_YAKUNAME_97}表示牌のビジュアル入力欄を追加。"],
                en: ["Added visual input slots for {flowers}, {JP_YAKUNAME_96}, and {JP_YAKUNAME_97} indicators."]
            }
        },
        {
            ver: "v4.4.2",
            date: "2025-06-01",
            items: {
                cn: ["强化立直算点引擎，支持{joker}代入{JP_YAKUNAME_96}最大匹配与{JP_YAKUNAME_17}配对优化。"],
                tw: ["強化立直算點引擎，支援{joker}代入{JP_YAKUNAME_96}最大匹配與{JP_YAKUNAME_17}配對優化。"],
                hk: ["強化立直算點引擎，支援{joker}代入{JP_YAKUNAME_96}最大匹配同{JP_YAKUNAME_17}配對優化。"],
                ja: ["立直計算エンジンを強化し、{joker}の{JP_YAKUNAME_96}最大一致と{JP_YAKUNAME_17}最適化に対応。"],
                en: ["Enhanced Riichi scoring with {joker} {JP_YAKUNAME_96} matching and <span class='fan'>{JP_YAKUNAME_17}</span> pair optimization."]
            }
        },
        {
            ver: "v4.4.1",
            date: "2025-05-31",
            items: {
                cn: ["修正立直算点中连风雀头、风刻等{JP_FU_unit}数与役种判定边界。"],
                tw: ["修正立直算點中連風雀頭、風刻等{JP_FU_unit}數與役種判定邊界。"],
                hk: ["修正立直算點中連風將眼、風刻等{JP_FU_unit}數同役種判定邊界。"],
                ja: ["立直計算における連風雀頭や風刻などの{JP_FU_unit}・役判定境界を修正。"],
                en: ["Fixed Riichi minipoints and wind-pair/pung edge cases."]
            }
        },
        {
            ver: "v4.4.0",
            date: "2025-05-31",
            items: {
                cn: ["立直麻将点数计算器上线，支持{jp_prevailing_wind}、{jp_seat_wind}与多种{win}状态结算。"],
                tw: ["立直麻將點數計算機上線，支援{jp_prevailing_wind}、{jp_seat_wind}與多種{win}狀態結算。"],
                hk: ["立直麻雀點數計算機上線，支援{jp_prevailing_wind}、{jp_seat_wind}同多種{win}狀態結算。"],
                ja: ["立直麻雀の点数計算機を公開し、{jp_prevailing_wind}・{jp_seat_wind}・各種{win}状況に対応。"],
                en: ["Launched the Riichi Mahjong score calculator with wind and winning-condition options."]
            }
        },
        {
            ver: "v4.3.5",
            date: "2025-05-29",
            items: {
                cn: ["优化图形键盘副露按键禁用提示，补强国标顺子组合算{GB_FAN_unit}准确性。"],
                tw: ["優化圖形鍵盤副露按鍵禁用提示，補強國標順子組合算{GB_FAN_unit}準確性。"],
                hk: ["優化圖形鍵盤副露按鍵禁用提示，補強國標順子組合算{GB_FAN_unit}準確性。"],
                ja: ["入力キーボードの副露ボタン制御を改善し、国標順子複合の計算精度を向上。"],
                en: ["Improved tile-keyboard call button states and MCR sequence-combination scoring."]
            }
        },
        {
            ver: "v4.3.1–v4.3.4",
            date: "2025-05-29",
            items: {
                cn: ["连续修正国标算{GB_FAN_unit}中的复合番种判定与界面状态重置问题。"],
                tw: ["連續修正國標算{GB_FAN_unit}中的複合台種判定與介面狀態重置問題。"],
                hk: ["連續修正國標算{GB_FAN_unit}中嘅複合番種判定同介面狀態重置問題。"],
                ja: ["国標計算機の複合番判定および画面状態リセットの不具合を修正。"],
                en: ["Fixed MCR composite-fan evaluation and UI state reset issues."]
            }
        },
        {
            ver: "v4.3.0",
            date: "2025-05-26",
            items: {
                cn: ["国标麻将算{GB_FAN_unit}计算器上线，支持圈风、门风、{win}状态及点击移除副露单牌。"],
                tw: ["國標麻將算{GB_FAN_unit}計算機上線，支援圈風、門風、{win}狀態及點擊移除副露單牌。"],
                hk: ["國標麻雀算{GB_FAN_unit}計算機上線，支援圈風、門風、{win}狀態及點擊移除副露單牌。"],
                ja: ["国標麻雀の点数計算機を公開し、圏風・門風・{win}状況や副露編集に対応。"],
                en: ["Launched the MCR fan calculator with wind/status options and interactive meld editing."]
            }
        },
        {
            ver: "v4.2",
            date: "2025-05-25",
            items: {
                cn: ["正式推出正体中文、日语与英语版本页面，扩展国际多语言支持。"],
                tw: ["正式推出正體中文、日語與英語版本頁面，擴展國際多語言支援。"],
                hk: ["正式推出正體中文、日語同英語版本頁面，擴展國際多語言支援。"],
                ja: ["繁体字中国語・日本語・英語ページを正式公開し、多言語対応を拡充。"],
                en: ["Launched Traditional Chinese, Japanese, and English pages."]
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
                cn: ["新增国标十三不靠／{quanbukaoxing}拆解显示，并限制过多拆解时的输出长度。"],
                tw: ["新增國標十三不靠／{quanbukaoxing}拆解顯示，並限制過多拆解時的輸出長度。"],
                hk: ["新增國標十三不靠／{quanbukaoxing}拆解顯示，並限制過多拆解時嘅輸出長度。"],
                ja: ["国標の{quanbukaoxing}分解表示と出力件数上限を追加。"],
                en: ["Added {quanbukaoxing} decomposition output and display limit controls."]
            }
        },
        {
            ver: "v4.0.1",
            date: "2025-05-21",
            items: {
                cn: ["完善立直{pair7}、{kokushi}与{normal}的{win}拆解显示。"],
                tw: ["完善立直{pair7}、{kokushi}與{normal}的{win}拆解顯示。"],
                hk: ["完善立直{pair7}、{kokushi}同{normal}嘅{win}拆解顯示。"],
                ja: ["立直の{pair7}・{kokushi}・{normal}における{win}形分解表示を改善。"],
                en: ["Completed Riichi {pair7}, {kokushi}, and {normal} winning-hand decomposition views."]
            }
        },
        {
            ver: "v4.0",
            date: "2025-05-21",
            items: {
                cn: ["新增{win}牌型拆解功能，支持展示{normal}手牌的面子与雀头组合方式。"],
                tw: ["新增{win}牌型拆解功能，支援展示{normal}手牌的面子與雀頭組合方式。"],
                hk: ["新增{win}牌型拆解功能，支援展示{normal}手牌嘅面子同將眼組合方式。"],
                ja: ["{win}形分解機能を追加し、{normal}の面子・雀頭構成を表示可能に。"],
                en: ["Launched winning-hand decomposition to show {normal} melds and pairs."]
            }
        },
        {
            ver: "v3.12",
            date: "2025-05-12",
            items: {
                cn: ["优化图形键盘按键视觉样式，强化各规则特殊牌型{ready}对比展示。"],
                tw: ["優化圖形鍵盤按鍵視覺樣式，強化各規則特殊牌型{ready}對比展示。"],
                hk: ["優化圖形鍵盤按鍵視覺樣式，強化各規則特殊牌型{ready}對比展示。"],
                ja: ["牌入力キーボードのデザインを刷新し、各ルールの{ready}比較を改善。"],
                en: ["Refined tile keyboard styles and cross-rule {ready} comparisons."]
            }
        },
        {
            ver: "v3.11",
            date: "2025-05-10",
            items: {
                cn: ["新增有效进张改良统计、手牌点击弃牌与相同牌堆叠计数显示。"],
                tw: ["新增有效進張改良統計、手牌點擊棄牌與相同牌堆疊計數顯示。"],
                hk: ["新增有效進張改良統計、手牌點擊棄牌同相同牌堆疊計數顯示。"],
                ja: ["受け入れ改良枚数の集計、手牌クリック切り、同一牌の枚数表示を追加。"],
                en: ["Added tile-acceptance improvement stats, click-to-discard, and grouped tile counts."]
            }
        },
        {
            ver: "v3.10",
            date: "2025-05-09",
            items: {
                cn: ["微调页面布局与牌理计算细节，提升整体流畅度。"],
                tw: ["微調頁面佈局與牌理計算細節，提升整體流暢度。"],
                hk: ["微調頁面佈局同牌理計算細節，提升整體流暢度。"],
                ja: ["レイアウトと計算処理の細部を調整し、使いやすさを向上。"],
                en: ["Polished layout and calculation responsiveness."]
            }
        },
        {
            ver: "v3.9",
            date: "2025-05-08",
            items: {
                cn: ["新增采谱记号与 Unicode 牌面输入说明，并修正剩余{joker}计算精度。"],
                tw: ["新增采譜記號與 Unicode 牌面輸入說明，並修正剩餘{joker}計算精度。"],
                hk: ["新增采譜記號同 Unicode 牌面輸入說明，並修正剩餘{joker}計算精度。"],
                ja: ["採譜記号・Unicode 入力の説明を追加し、{joker}残数計算の精度を修正。"],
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
                cn: ["支持全部 9 种{joker}（通用、三色花色、数牌、风牌、三元、{suit_z}、{flowers}）牌理计算。"],
                tw: ["支援全部 9 種{joker}（通用、三色花色、數牌、風牌、三元、{suit_z}、{flowers}）牌理計算。"],
                hk: ["支援全部 9 種{joker}（通用、三色花色、數牌、風牌、三元、{suit_z}、{flowers}）牌理計算。"],
                ja: ["全9種類の{joker}（汎用・各花色・数牌・風牌・三元牌・{suit_z}・{flowers}）の牌理計算に対応。"],
                en: ["Added tile-efficiency support for all 9 {joker} types."]
            }
        },
        {
            ver: "v3.3",
            date: "2025-05-03",
            items: {
                cn: ["修正{pair7}对子计数偏差与页面显示细节。"],
                tw: ["修正{pair7}對子計數偏差與頁面顯示細節。"],
                hk: ["修正{pair7}對子計數偏差同頁面顯示細節。"],
                ja: ["{pair7}の対子カウント処理と表示の細部を修正。"],
                en: ["Fixed pair counting accuracy for {pair7}."]
            }
        },
        {
            ver: "v3.1",
            date: "2025-05-03",
            items: {
                cn: ["支持{normal}、国标与立直牌理{steps}数计算，提供后台异步运算与图像化进张表格输出。"],
                tw: ["支援{normal}、國標與立直牌理{steps}數計算，提供背景非同步運算與圖像化進張表格輸出。"],
                hk: ["支援{normal}、國標同立直牌理{steps}數計算，提供背景非同步運算同圖像化進張表格輸出。"],
                ja: ["{normal}・国標・立直の{steps}数計算に対応し、バックグラウンド非同期計算と画像付き受け入れ表を実装。"],
                en: ["Added {normal}/MCR/Riichi tile-efficiency calculation, background async computation, and visual wait tables."]
            }
        },
        {
            ver: "v3.0",
            date: "2025-05-02",
            items: {
                cn: ["麻将计算器早期版本上线，支持后台异步牌理计算，提升复杂手牌运算流畅度。"],
                tw: ["麻將計算機早期版本上線，支援背景非同步牌理計算，提升複雜手牌運算流暢度。"],
                hk: ["麻雀計算機早期版本上線，支援背景非同步牌理計算，提升複雜手牌運算流暢度。"],
                ja: ["初期版を公開し、バックグラウンド非同期処理により複雑な手牌でも快適に計算可能に。"],
                en: ["Initial release with background async calculation for smooth evaluation on complex hands."]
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
