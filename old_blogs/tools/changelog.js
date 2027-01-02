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
            ver: "v5.2.13",
            date: "2027-01-02",
            items: {
                cn: [
                    "立直麻将新增「{rule_name_jp_mil_cn}」预设与参考资料。",
                    "台湾麻将新增「{rule_name_tw_mjstar}」预设与参考资料，并细化{TW_FAN_NAME_17}假独判定选项。"
                ],
                tw: [
                    "立直麻將新增「{rule_name_jp_mil_cn}」預設與參考資料。",
                    "台灣麻將新增「{rule_name_tw_mjstar}」預設與參考資料，並細化{TW_FAN_NAME_17}假獨判定選項。"
                ],
                hk: [
                    "立直麻雀新增「{rule_name_jp_mil_cn}」預設同參考資料。",
                    "台灣麻雀新增「{rule_name_tw_mjstar}」預設同參考資料，並細化{TW_FAN_NAME_17}假獨判定選項。"
                ],
                ja: [
                    "立直麻雀に「{rule_name_jp_mil_cn}」の規定設定と参考資料を追加。",
                    "台湾麻雀に「{rule_name_tw_mjstar}」の規定設定と参考資料を追加し、{TW_FAN_NAME_17}の仮独判定設定を拡張。"
                ],
                en: [
                    "Added the \"{rule_name_jp_mil_cn}\" Riichi preset and rule reference.",
                    "Added the \"{rule_name_tw_mjstar}\" Taiwanese preset and rule reference, and expanded Fake Single Gate options for <span class='fan'>{TW_FAN_NAME_17}</span>."
                ]
            }
        },
        {
            ver: "v5.2.12",
            date: "2027-01-02",
            items: {
                cn: [
                    "立直麻将新增地方役「{JP_YAKUNAME_73}」。"
                ],
                tw: [
                    "立直麻將新增地方役「{JP_YAKUNAME_73}」。"
                ],
                hk: [
                    "立直麻雀新增地方役「{JP_YAKUNAME_73}」。"
                ],
                ja: [
                    "立直麻雀に地方役「{JP_YAKUNAME_73}」を追加。"
                ],
                en: [
                    "Added the Riichi local yaku <span class='fan'>{JP_YAKUNAME_73}</span>."
                ]
            }
        },
        {
            ver: "v5.2.11",
            date: "2026-12-31",
            items: {
                cn: [
                    "台湾麻将新增「{rule_name_tw_mm}」预设与参考资料，并修正「{rule_name_tw_godgame}」部分默认规则开关。"
                ],
                tw: [
                    "台灣麻將新增「{rule_name_tw_mm}」預設與參考資料，並修正「{rule_name_tw_godgame}」部分預設規則開關。"
                ],
                hk: [
                    "台灣麻雀新增「{rule_name_tw_mm}」預設同參考資料，並修正「{rule_name_tw_godgame}」部分預設規則開關。"
                ],
                ja: [
                    "台湾麻雀に「{rule_name_tw_mm}」の規定設定と参考資料を追加し、「{rule_name_tw_godgame}」の既定設定項目を修正。"
                ],
                en: [
                    "Added the \"{rule_name_tw_mm}\" Taiwanese Mahjong preset and rule reference, and refined default rule toggles for \"{rule_name_tw_godgame}\"."
                ]
            }
        },
        {
            ver: "v5.2.10",
            date: "2026-12-29",
            items: {
                cn: [
                    "国标麻将新增「{rule_name_gb_wmo_primary}」预设，并微调「{rule_name_jp_jmf_1948}」部分役种设定。"
                ],
                tw: [
                    "國標麻將新增「{rule_name_gb_wmo_primary}」預設，並微調「{rule_name_jp_jmf_1948}」部分役種設定。"
                ],
                hk: [
                    "國標麻雀新增「{rule_name_gb_wmo_primary}」預設，並微調「{rule_name_jp_jmf_1948}」部分役種設定。"
                ],
                ja: [
                    "国標麻雀に「{rule_name_gb_wmo_primary}」の規定設定を追加し、「{rule_name_jp_jmf_1948}」の役設定を微調整。"
                ],
                en: [
                    "Added the \"{rule_name_gb_wmo_primary}\" MCR preset and adjusted minor yaku settings for \"{rule_name_jp_jmf_1948}\"."
                ]
            }
        },
        {
            ver: "v5.2.9",
            date: "2026-12-28",
            items: {
                cn: [
                    "立直与古典麻将新增「{rule_name_jp_jmf_1948}」至「{rule_name_jp_jmf_1952}」等 5 套历史规则预设与参考资料，并新增{JP_YAKUNAME_17}不与其他役复合开关。"
                ],
                tw: [
                    "立直與古典麻將新增「{rule_name_jp_jmf_1948}」至「{rule_name_jp_jmf_1952}」等 5 套歷史規則預設與參考資料，並新增{JP_YAKUNAME_17}不與其他役複合開關。"
                ],
                hk: [
                    "立直同古典麻雀新增「{rule_name_jp_jmf_1948}」至「{rule_name_jp_jmf_1952}」等 5 套歷史規則預設同參考資料，並新增{JP_YAKUNAME_17}唔同其他役複合開關。"
                ],
                ja: [
                    "立直・古典麻雀に「{rule_name_jp_jmf_1948}」〜「{rule_name_jp_jmf_1952}」の 5 種のルールと参考資料、{JP_YAKUNAME_17}が他の役と複合しない設定を追加。"
                ],
                en: [
                    "Added 5 historical {rule_jp_group_jmf} presets ({rule_name_jp_jmf_1948}–{rule_name_jp_jmf_1952}) with rule references, plus an option preventing <span class='fan'>{JP_YAKUNAME_17}</span> from combining with other yaku."
                ]
            }
        },
        {
            ver: "v5.2.8",
            date: "2026-12-26",
            items: {
                cn: [
                    "台湾麻将新增「{rule_name_tw_godgame}」预设与对应参考资料，并将「{TW_FAN_NAME_45}」调整为花和额外加计台种。"
                ],
                tw: [
                    "台灣麻將新增「{rule_name_tw_godgame}」預設與對應參考資料，並將「{TW_FAN_NAME_45}」調整為花胡額外加計台種。"
                ],
                hk: [
                    "台灣麻雀新增「{rule_name_tw_godgame}」預設同對應參考資料，並將「{TW_FAN_NAME_45}」調整做花糊額外加計台種。"
                ],
                ja: [
                    "台湾麻雀に「{rule_name_tw_godgame}」プリセットと参考資料を追加し、「{TW_FAN_NAME_45}」を{TW_FAN_NAME_32}・{TW_FAN_NAME_39}への追加加算へ変更。"
                ],
                en: [
                    "Added the \"{rule_name_tw_godgame}\" preset and rule reference for Taiwanese Mahjong, and updated <span class='fan'>{TW_FAN_NAME_45}</span> to score as an extra flower-win bonus."
                ]
            }
        },
        {
            ver: "v5.2.7",
            date: "2026-12-26",
            items: {
                cn: [
                    "台湾麻将新增「{rule_name_tw_star31}」预设、{TW_FAN_NAME_40}／{TW_FAN_NAME_45}等 6 项台种及见花见字等规则开关，并补充对应参考资料。"
                ],
                tw: [
                    "台灣麻將新增「{rule_name_tw_star31}」預設、{TW_FAN_NAME_40}／{TW_FAN_NAME_45}等 6 項台種及見花見字等規則開關，並補充對應參考資料。"
                ],
                hk: [
                    "台灣麻雀新增「{rule_name_tw_star31}」預設、{TW_FAN_NAME_40}／{TW_FAN_NAME_45}等 6 項台種同見花見字等規則開關，並補充對應參考資料。"
                ],
                ja: [
                    "台湾麻雀に「{rule_name_tw_star31}」プリセット、{TW_FAN_NAME_40}・{TW_FAN_NAME_45}など 6 種の役、見花見字等の設定項目と参考資料を追加。"
                ],
                en: [
                    "Added the \"{rule_name_tw_star31}\" preset, 6 entries (including <span class='fan'>{TW_FAN_NAME_40}</span> and <span class='fan'>{TW_FAN_NAME_45}</span>), new flower/wind options, and rule links for Taiwanese Mahjong."
                ]
            }
        },
        {
            ver: "v5.2.6",
            date: "2026-12-20",
            items: {
                cn: [
                    "台湾麻将新增「{rule_name_tw_mj888}」预设，并新增{TW_FAN_NAME_14}与{TW_FAN_NAME_16}复合开关。",
                    "优化桌面端输入面板布局、{skin_dark}显示对比及日语页面文案。"
                ],
                tw: [
                    "台灣麻將新增「{rule_name_tw_mj888}」預設，並新增{TW_FAN_NAME_14}與{TW_FAN_NAME_16}複合開關。",
                    "優化桌面端輸入面板佈局、{skin_dark}顯示對比及日語頁面文案。"
                ],
                hk: [
                    "台灣麻雀新增「{rule_name_tw_mj888}」預設，並新增{TW_FAN_NAME_14}同{TW_FAN_NAME_16}複合開關。",
                    "優化桌面端輸入面板佈局、{skin_dark}顯示對比同日語頁面文案。"
                ],
                ja: [
                    "台湾麻雀に「{rule_name_tw_mj888}」プリセットと{TW_FAN_NAME_14}・{TW_FAN_NAME_16}の複合設定を追加。",
                    "PC 版入力パネルの配置、{skin_dark}の視認性、日本語ページの表記を改善。"
                ],
                en: [
                    "Added the \"{rule_name_tw_mj888}\" preset and a <span class='fan'>{TW_FAN_NAME_14}</span> + <span class='fan'>{TW_FAN_NAME_16}</span> rule toggle for Taiwanese Mahjong.",
                    "Refined desktop input panel layout, {skin_dark} contrast, and Japanese page wording."
                ]
            }
        },
        {
            ver: "v5.2.5",
            date: "2026-12-19",
            items: {
                cn: [
                    "微调输入面板功能区与移动端计算结果排版，提升置顶手牌区滑动稳定性并统一英文参考表名称。"
                ],
                tw: [
                    "微調輸入面板功能區與行動端計算結果排版，提升置頂手牌區滑動穩定性並統一英文參考表名稱。"
                ],
                hk: [
                    "微調輸入面板功能區同手機端計算結果排版，提升置頂手牌區滑動穩定性並統一英文參考表名稱。"
                ],
                ja: [
                    "入力パネル機能欄やモバイル結果画面のレイアウトと固定手牌バーの挙動を微調整し、英語版の参考資料表記を統一。"
                ],
                en: [
                    "Polished input panel and mobile result layouts, sticky hand-bar scroll stability, and English reference table naming."
                ]
            }
        },
        {
            ver: "v5.2.4",
            date: "2026-12-19",
            items: {
                cn: [
                    "新增「{skin_dark}」，主计算器、{GB_FANNAME_86}模拟器与规则管理页面均可切换使用。",
                    "重构移动端输入面板（双页切换与「{kb_calc}」按钮），并新增「{result_view_step}」／「{result_view_score}」视图切换。"
                ],
                tw: [
                    "新增「{skin_dark}」，主計算機、{GB_FANNAME_86}模擬器與規則管理頁面皆可切換使用。",
                    "重構行動端輸入面板（雙頁切換與「{kb_calc}」按鈕），並新增「{result_view_step}」／「{result_view_score}」檢視切換。"
                ],
                hk: [
                    "新增「{skin_dark}」，主計算機、{GB_FANNAME_86}模擬器同規則管理頁面都可以切換使用。",
                    "重構手機端輸入面板（雙頁切換同「{kb_calc}」掣），並新增「{result_view_step}」／「{result_view_score}」檢視切換。"
                ],
                ja: [
                    "「{skin_dark}」を追加し、計算ツール・{GB_FANNAME_86}シミュレーター・ルール管理ページで利用可能に。",
                    "モバイル入力パネルを刷新（2タブ構成と「{kb_calc}」ボタン）し、{result_view_step}・{result_view_score}の切替に対応。"
                ],
                en: [
                    "Added {skin_dark} across the calculator, <span class='fan'>{GB_FANNAME_86}</span> simulator, and rule manager.",
                    "Redesigned the mobile input panel with two tabs and a \"{kb_calc}\" button, plus a {result_view_step}/{result_view_score} view switch."
                ]
            }
        },
        {
            ver: "v5.2.3",
            date: "2026-12-18",
            items: {
                cn: [
                    "调整牌型搜索顺序以进一步提升复杂手牌算分速度。",
                    "重绘单选／复选框样式、调整移动端分页换行，并支持规则管理页输入框 Tab 快捷切换。"
                ],
                tw: [
                    "調整牌型搜尋順序以進一步提升複雜手牌算分速度。",
                    "重繪單選／複選框樣式、調整行動端分頁換行，並支援規則管理頁輸入框 Tab 快捷切換。"
                ],
                hk: [
                    "調整牌型搜尋順序以進一步提升複雜手牌計分速度。",
                    "重繪單選／複選框樣式、調整手機端分頁換行，並支援規則管理頁輸入框 Tab 快捷切換。"
                ],
                ja: [
                    "手牌探索順序を調整して複雑手牌の計算速度をさらに向上。",
                    "ラジオ・チェックボックスの表示刷新、モバイルのタブ折り返し、ルール設定欄の Tab 移動に対応。"
                ],
                en: [
                    "Tuned search order to further speed up scoring on complex hands.",
                    "Refined radio/checkbox styling, mobile tab wrapping, and Tab navigation across rule score inputs."
                ]
            }
        },
        {
            ver: "v5.2.2",
            date: "2026-12-18",
            items: {
                cn: [
                    "完善国标多面子及自订番值下的{suit_z}算{GB_FAN_unit}准确性。"
                ],
                tw: [
                    "完善國標多面子及自訂番值下的{suit_z}算分準確性。"
                ],
                hk: [
                    "完善國標多面子同自訂番值下嘅{suit_z}計{GB_FAN_unit}準確性。"
                ],
                ja: [
                    "国標の多面子・カスタム点数設定における{suit_z}の計算精度を改善。"
                ],
                en: [
                    "Improved MCR {suit_z} scoring accuracy for multi-meld hands and custom weights."
                ]
            }
        },
        {
            ver: "v5.2.1",
            date: "2026-12-18",
            items: {
                cn: [
                    "扩展国标{GB_FANNAME_35}与立直算分提速优化，并使算分进度反馈更平滑。",
                    "规范立直{yakuman}{base_value}设为 0 时的规则判定及{mangan}设置表显示。"
                ],
                tw: [
                    "擴展國標{GB_FANNAME_35}與立直算分提速優化，並使算分進度回饋更平滑。",
                    "規範立直{yakuman}{base_value}設為 0 時的規則判定及{mangan}設定表顯示。"
                ],
                hk: [
                    "擴展國標{GB_FANNAME_35}同立直計分提速優化，並令計分進度回饋更流暢。",
                    "規範立直{yakuman}{base_value}設做 0 時嘅規則判定同{mangan}設定表顯示。"
                ],
                ja: [
                    "国標{GB_FANNAME_35}と立直の点数計算をさらに高速化し、進捗表示の更新を滑らかに調整。",
                    "立直の{yakuman}{base_value}が 0 の場合の判定および{mangan}設定表の表示を整理。"
                ],
                en: [
                    "Extended scoring speedups to MCR <span class='fan'>{GB_FANNAME_35}</span> and Riichi with smoother progress updates.",
                    "Standardized Riichi behavior and {mangan} table display when {yakuman} {base_value:lower} is 0."
                ]
            }
        },
        {
            ver: "v5.2.0",
            date: "2026-12-17",
            items: {
                cn: [
                    "全面优化国标、立直、台湾与{mode_sc_name}四大算分引擎，大幅提升复杂手牌计算速度。"
                ],
                tw: [
                    "全面優化國標、立直、台灣與{mode_sc_name}四大算分引擎，大幅提升複雜手牌計算速度。"
                ],
                hk: [
                    "全面優化國標、立直、台灣同{mode_sc_name}四大計分引擎，大幅提升複雜手牌計算速度。"
                ],
                ja: [
                    "国標・立直・台湾・{mode_sc_name}の4ルールの計算エンジンを刷新し、複雑な手牌の計算速度を大幅に向上。"
                ],
                en: [
                    "Overhauled all four scoring engines (MCR, Riichi, Taiwanese, and {mode_sc_name}), dramatically speeding up complex hands."
                ]
            }
        },
        {
            ver: "v5.1.7",
            date: "2026-12-17",
            items: {
                cn: [
                    "{ready}试算新增实时进度条与预计剩余时间，并支持逐张展示{win}结果。"
                ],
                tw: [
                    "{ready}試算新增即時進度條與預計剩餘時間，並支援逐張展示{win}結果。"
                ],
                hk: [
                    "{ready}試算新增即時進度條同預計剩餘時間，並支援逐張展示{win}結果。"
                ],
                ja: [
                    "{ready}試算に進捗バーと残り時間予測を追加し、完了分から順次{win}結果を表示。"
                ],
                en: [
                    "Added a live progress bar, ETA, and incremental results to {ready:lower} scoring."
                ]
            }
        },
        {
            ver: "v5.1.6",
            date: "2026-12-17",
            items: {
                cn: [
                    "{mode_sc_name}改以「{dealer}」与「{ui_first_turn}」判定{SC_FAN_NAME_12}／{SC_FAN_NAME_13}，并补充对应说明。",
                    "各算分分页新增「{ui_reset}」按钮与配置记忆，并支持立直算点过程即时预览。",
                    "规则管理页开放立直底{JP_FU_unit}编辑并重排台湾麻将列表，完善国标{GB_FANNAME_100}与立直停用牌型联动。"
                ],
                tw: [
                    "{mode_sc_name}改以「{dealer}」與「{ui_first_turn}」判定{SC_FAN_NAME_12}／{SC_FAN_NAME_13}，並補充對應說明。",
                    "各算分分頁新增「{ui_reset}」按鈕與設定記憶，並支援立直算點過程即時預覽。",
                    "規則管理頁開放立直底{JP_FU_unit}編輯並重排台灣麻將列表，完善國標{GB_FANNAME_100}與立直停用牌型聯動。"
                ],
                hk: [
                    "{mode_sc_name}改用「{dealer}」同「{ui_first_turn}」判定{SC_FAN_NAME_12}／{SC_FAN_NAME_13}，並補充對應說明。",
                    "各計分分頁新增「{ui_reset}」掣同設定記憶，並支援立直算點過程即時預覽。",
                    "規則管理頁開放立直底{JP_FU_unit}編輯同重排台灣麻雀列表，完善國標{GB_FANNAME_100}同立直停用牌型聯動。"
                ],
                ja: [
                    "{mode_sc_name}の{SC_FAN_NAME_12}・{SC_FAN_NAME_13}判定を「{dealer}」と「{ui_first_turn}」の併用に改め、解説を追加。",
                    "各点数計算タブに「{ui_reset}」ボタンと設定保持機能、立直計算中の暫定プレビューを追加。",
                    "ルール管理ページで基本{JP_FU_unit}編集と台湾麻雀一覧の再配列に対応し、無効化設定との連動を修正。"
                ],
                en: [
                    "Updated {mode_sc_name} <span class='fan'>{SC_FAN_NAME_12}</span>/<span class='fan'>{SC_FAN_NAME_13}</span> to use <i>{dealer}</i> and <i>{ui_first_turn}</i> with rule descriptions.",
                    "Added \"{ui_reset}\" buttons, persisted tab preferences, and live Riichi scoring previews.",
                    "Enabled editing Riichi base {JP_FU_unit:lower}, reordered the Taiwanese table, and refined MCR/Riichi scoring guards."
                ]
            }
        },
        {
            ver: "v5.1.5",
            date: "2026-12-17",
            items: {
                cn: [
                    "台湾麻将新增「{TW_FAN_NAME_39}」计台与牌例，并纳入「{rule_name_tw_mjking}」预设。",
                    "国标与台湾麻将{flowers}算分支持多重花组及{flowers}{joker}最优匹配。",
                    "完善立直{JP_YAKUNAME_99}与{JP_YAKUNAME_96}／{JP_YAKUNAME_97}指示牌中的{joker}及{flowers}计算，支持{player_3}缺门排除。"
                ],
                tw: [
                    "台灣麻將新增「{TW_FAN_NAME_39}」計台與牌例，並納入「{rule_name_tw_mjking}」預設。",
                    "國標與台灣麻將{flowers}算台支援多重花組及{flowers}{joker}最優配對。",
                    "完善立直{JP_YAKUNAME_99}與{JP_YAKUNAME_96}／{JP_YAKUNAME_97}指示牌中的{joker}及{flowers}計算，支援{player_3}缺門排除。"
                ],
                hk: [
                    "台灣麻雀新增「{TW_FAN_NAME_39}」計台同牌例，並納入「{rule_name_tw_mjking}」預設。",
                    "國標同台灣麻雀{flowers}計分支援多重花組同{flowers}{joker}最優配對。",
                    "完善立直{JP_YAKUNAME_99}同{JP_YAKUNAME_96}／{JP_YAKUNAME_97}指示牌入面嘅{joker}同{flowers}計算，支援{player_3}缺門排除。"
                ],
                ja: [
                    "台湾麻雀に「{TW_FAN_NAME_39}」と牌例を追加し、「{rule_name_tw_mjking}」プリセットへ組み込み。",
                    "国標・台湾麻雀の{flowers}計算で複数組および{flowers}{joker}の最適配分に対応。",
                    "立直の{JP_YAKUNAME_99}や{JP_YAKUNAME_96}・{JP_YAKUNAME_97}表示牌における{joker}・{flowers}計算および{player_3}除外牌に対応。"
                ],
                en: [
                    "Added Taiwanese Mahjong <span class='fan'>{TW_FAN_NAME_39}</span> scoring and examples to \"{rule_name_tw_mjking}\" presets.",
                    "Extended MCR and Taiwanese {flowers:lower} scoring with multi-set and {flowers:lower} {joker:lower} optimization.",
                    "Improved Riichi {joker:lower} and {flowers:lower} matching across {JP_YAKUNAME_99} and {JP_YAKUNAME_96}/{JP_YAKUNAME_97} indicators, plus {player_3:lower} tile exclusions."
                ]
            }
        },
        {
            ver: "v5.1.4",
            date: "2026-12-16",
            items: {
                cn: [
                    "台湾麻将新增「{TW_FAN_NAME_37}」与「{TW_FAN_NAME_38}」计台及「{rule_name_tw_mjking}」等预设，违反规则时显示「{wrong_win}」。",
                    "各规则{gb_prevalent_wind}／{jp_prevailing_wind}扩展支持三元牌并新增白板缩写 <b>O</b> 等指令，补全多款皮肤的{joker}样式。",
                    "精简牌理与算分内部结构，并校对规则管理页多语系表述。"
                ],
                tw: [
                    "台灣麻將新增「{TW_FAN_NAME_37}」與「{TW_FAN_NAME_38}」計台及「{rule_name_tw_mjking}」等預設，違反規則時顯示「{wrong_win}」。",
                    "各規則{gb_prevalent_wind}／{jp_prevailing_wind}擴充支援三元牌並新增白板縮寫 <b>O</b> 等指令，補全多款皮膚的{joker}樣式。",
                    "精簡牌理與算分內部結構，並校對規則管理頁多語系表述。"
                ],
                hk: [
                    "台灣麻雀新增「{TW_FAN_NAME_37}」同「{TW_FAN_NAME_38}」計台同「{rule_name_tw_mjking}」等預設，違反規則時顯示「{wrong_win}」。",
                    "各規則{gb_prevalent_wind}／{jp_prevailing_wind}擴充支援三元牌同新增白板縮寫 <b>O</b> 等指令，補全多款皮膚嘅{joker}樣式。",
                    "精簡牌理同算分內部結構，並校對規則管理頁多語系表述。"
                ],
                ja: [
                    "台湾麻雀に「{TW_FAN_NAME_37}」「{TW_FAN_NAME_38}」と「{rule_name_tw_mjking}」プリセットを追加し、無効時に「{wrong_win}」を表示。",
                    "各ルールの{gb_prevalent_wind}・{jp_prevailing_wind}で三元牌や <b>O</b> 等の略記に対応し、複数スキンの{joker}表示を補完。",
                    "牌理・点数計算の内部構造を整理し、ルール管理ページの表記を校閲。"
                ],
                en: [
                    "Added Taiwanese <span class='fan'>{TW_FAN_NAME_37}</span>, <span class='fan'>{TW_FAN_NAME_38}</span>, \"{rule_name_tw_mjking}\" presets, and \"{wrong_win}\" indicators.",
                    "Extended {gb_prevalent_wind}/{jp_prevailing_wind} to support Dragons, added <b>O</b> and wind shorthands, and completed {joker:lower} overlays.",
                    "Streamlined core theory and scoring internals and refined rule descriptions."
                ]
            }
        },
        {
            ver: "v5.1.3",
            date: "2026-12-16",
            items: {
                cn: [
                    "统一全站折叠按钮样式；置顶手牌区新增卡片外观与吸顶动效，并自动适配手牌及副露宽度。",
                    "优化移动端布局与操作体验：支持说明收合、计算后自动定位结果区与分标签横向滑动。",
                    "规则管理页移动端默认收合说明与牌例（点击按需展开），并精简{GB_FANNAME_35}文案。"
                ],
                tw: [
                    "統一全站摺疊按鈕樣式；置頂手牌區新增卡片外觀與吸頂動效，並自動適配手牌及副露寬度。",
                    "優化行動端佈局與操作體驗：支援說明收合、計算後自動定位結果區與分頁籤橫向滑動。",
                    "規則管理頁行動端預設收合說明與牌例（點擊按需展開），並精簡{GB_FANNAME_35}文案。"
                ],
                hk: [
                    "統一全站收埋掣樣式；置頂手牌區新增卡片外觀同吸頂動效，並自動適配手牌同副露寬度。",
                    "優化手機端佈局同操作體驗：支援說明收埋、計算後自動捲去結果區同分頁籤橫向滑動。",
                    "規則管理頁手機端預設收埋說明同牌例（撳掣按需展開），並精簡{GB_FANNAME_35}文案。"
                ],
                ja: [
                    "サイト全体の折りたたみボタンを統一し、固定手牌バーにカードデザインと自動サイズ調整を導入。",
                    "モバイル表示と操作性を改善し、概要の折りたたみ、結果への自動スクロール、横スクロールタブに対応。",
                    "ルール管理ページのモバイル版で解説と牌例を初期折りたたみ化し、{GB_FANNAME_35}表記を簡潔化。"
                ],
                en: [
                    "Unified disclosure buttons and upgraded the sticky hand bar with card styling and adaptive tile sizing.",
                    "Improved mobile UX with collapsible intro text, auto-scroll to results, and horizontally scrollable tabs.",
                    "Collapsed Rules-page details by default on mobile (expanding on tap) and streamlined <span class='fan'>{GB_FANNAME_35}</span> labels."
                ]
            }
        },
        {
            ver: "v5.1.2",
            date: "2026-12-14",
            items: {
                cn: [
                    "依据香港麻雀协会规则书校对并统一台湾麻将英文术语（含{niconico}、全部台种及规则说明）。",
                    "收录香港麻雀协会《港式十六张新章麻雀规则（通用版）》中英双语规则书至「相关规则」参考表格。"
                ],
                tw: [
                    "依據香港麻雀協會規則書校對並統一台灣麻將英文術語（含{niconico}、全部台種及規則說明）。",
                    "收錄香港麻雀協會《港式十六張新章麻雀規則（通用版）》中英雙語規則書至「相關規則」參考表格。"
                ],
                hk: [
                    "根據香港麻雀協會規則書校對並統一台灣麻雀英文術語（含{niconico}、全部台種同規則說明）。",
                    "收錄香港麻雀協會《港式十六張新章麻雀規則（通用版）》中英雙語規則書至「相關規則」參考表格。"
                ],
                ja: [
                    "香港麻雀協会の規則書に基づき、台湾麻雀の英語表記（{niconico}・全役名・ルール解説）を統一。",
                    "香港麻雀協会の『香港式16枚新章麻雀規則（通用版）』中英対訳版を「関連ルール」資料に追加。"
                ],
                en: [
                    "Aligned English Taiwanese Mahjong terminology (including {niconico}, all scoring entries, and rule descriptions) with the HKMA 16-Tile Rulebook.",
                    "Added the bilingual Hong Kong Mahjong Association 16-Tile Modern Mahjong Rulebook to the Related Rules reference tables."
                ]
            }
        },
        {
            ver: "v5.1.1",
            date: "2026-12-14",
            items: {
                cn: [
                    "台湾麻将规则开关扩充至 24 项，补全 36 项台种展示与计算器牌例，并修正{TW_FAN_NAME_27}与{TW_FAN_NAME_17}判定。",
                    "国标与立直新增「{rule_name_gb_mahjongo}」预设，国标新增「{GB_FANNAME_101}」番种，并调整规则页番／役表排序。",
                    "调整结果区「{wait}」标注与国标{GB_FANNAME_93}牌例指令（<b>!H</b>），并校对粤语与日语术语。"
                ],
                tw: [
                    "台灣麻將規則開關擴充至 24 項，補全 36 項台種展示與計算機牌例，並修正{TW_FAN_NAME_27}與{TW_FAN_NAME_17}判定。",
                    "國標與立直新增「{rule_name_gb_mahjongo}」預設，國標新增「{GB_FANNAME_101}」台種，並調整規則頁台／役表排序。",
                    "調整結果區「{wait}」標註與國標{GB_FANNAME_93}牌例指令（<b>!H</b>），並校對粵語與日語術語。"
                ],
                hk: [
                    "台灣麻雀規則開關擴充至 24 項，補全 36 項台種展示同計算機牌例，並修正{TW_FAN_NAME_27}同{TW_FAN_NAME_17}判定。",
                    "國標同立直新增「{rule_name_gb_mahjongo}」預設，國標新增「{GB_FANNAME_101}」番種，並調整規則頁番／役表排序。",
                    "調整結果區「{wait}」標註同國標{GB_FANNAME_93}牌例指令（<b>!H</b>），並校對粵語同日語術語。"
                ],
                ja: [
                    "台湾麻雀のルール設定を 24 項目へ拡張し、全 36 種の牌例生成に対応。{TW_FAN_NAME_27}・{TW_FAN_NAME_17}の判定を修正。",
                    "国標・立直に「{rule_name_gb_mahjongo}」プリセット、国標に「{GB_FANNAME_101}」を追加し、ルール一覧の表示順を整理。",
                    "結果欄の「{wait}」表記や国標{GB_FANNAME_93}の例牌コマンド（<b>!H</b>）を調整し、広東語・日本語の用語表現を統一。"
                ],
                en: [
                    "Expanded Taiwanese Mahjong settings to 24 options, completed examples for all 36 entries, and fixed <span class='fan'>{TW_FAN_NAME_27}</span> and <span class='fan'>{TW_FAN_NAME_17}</span> checks.",
                    "Added the {rule_name_gb_mahjongo} preset to MCR and Riichi, added MCR <span class='fan'>{GB_FANNAME_101}</span>, and reordered the Rules tables.",
                    "Updated {wait} labels and the MCR <span class='fan'>{GB_FANNAME_93}</span> example command to <b>!H</b>, and refined HK/JA terms."
                ]
            }
        },
        {
            ver: "v5.1.0",
            date: "2026-12-13",
            items: {
                cn: [
                    "新增台湾麻将 16 张算{TW_FAN_unit}系统：主计算器与规则管理页同步上线台湾麻将分页、36 项台种、15 项规则开关与{rule_name_tw_atawmj}预设。",
                    "新增 <b>@数字</b> 指令与输入框设定{ui_honba}／{TW_FAN_NAME_2}，新增 <b>!H</b> 专指{GB_FANNAME_93}，并支持选项卡片折叠。",
                    "修正国标{GB_FANNAME_94}等复合番计算、十三幺顺子校验与规则保存问题，并补充立直{player_3}麻将支付说明。"
                ],
                tw: [
                    "新增台灣麻將 16 張算{TW_FAN_unit}系統：主計算機與規則管理頁同步上線台灣麻將分頁、36 項台種、15 項規則開關與{rule_name_tw_atawmj}預設。",
                    "新增 <b>@數字</b> 指令與輸入框設定{ui_honba}／{TW_FAN_NAME_2}，新增 <b>!H</b> 專指{GB_FANNAME_93}，並支援選項卡片摺疊。",
                    "修正國標{GB_FANNAME_94}等複合台計算、十三么順子校驗與規則儲存問題，並補充立直{player_3}麻將支付說明。"
                ],
                hk: [
                    "新增台灣麻雀 16 張計{TW_FAN_unit}系統：主計算機同規則管理頁同步上線台灣麻雀分頁、36 項台種、15 項規則開關同{rule_name_tw_atawmj}預設。",
                    "新增 <b>@數字</b> 指令同輸入框設定{ui_honba}／{TW_FAN_NAME_2}，新增 <b>!H</b> 專指{GB_FANNAME_93}，並支援選項卡片收埋。",
                    "修正國標{GB_FANNAME_94}等複合番計算、十三么順子校驗同規則儲存問題，並補充立直{player_3}麻雀支付說明。"
                ],
                ja: [
                    "台湾麻雀 16 枚計算システムを追加：計算機・ルール管理ページに台湾麻雀タブ（全 36 種・15 設定項目）と{rule_name_tw_atawmj}プリセットを実装。",
                    "<b>@数字</b> コマンドと入力欄での{ui_honba}・{TW_FAN_NAME_2}指定、<b>!H</b> による{GB_FANNAME_93}指定、設定カードの折りたたみに対応。",
                    "国標{GB_FANNAME_94}などの複合計算や設定保存の不具合を修正し、{player_3}立直の支払い解説や表示間隔を調整。"
                ],
                en: [
                    "Added Taiwanese 16-tile Mahjong scoring with calculator and Rules tabs, 36 scoring entries, 15 rule toggles, and the {rule_name_tw_atawmj} preset.",
                    "Added <b>@N</b> commands and inputs for {ui_honba:lower}/<span class='fan'>{TW_FAN_NAME_2}</span>, bound <b>!H</b> to <span class='fan'>{GB_FANNAME_93}</span>, and added collapsible option cards.",
                    "Fixed MCR <span class='fan'>{GB_FANNAME_94}</span> compounding, orphan sequence checks, and rule saving; added {player_3:lower} Riichi payout tooltips."
                ]
            }
        },
        {
            ver: "v5.0.6",
            date: "2026-12-10",
            items: {
                cn: [
                    "立直／古典麻将新增地方役「{JP_YAKUNAME_72}」，支持算点、条件设置、动态说明与例牌生成，并补充古典麻将计分说明。",
                    "统一国标拓展番种「{GB_FANNAME_102}」正名与读音，并将「{GB_FANNAME_92}」例牌设为固定牌型。",
                    "优化计算结果与移动端排版，并为立直无役试算补充{wrong_win}印章。"
                ],
                tw: [
                    "立直／古典麻將新增地方役「{JP_YAKUNAME_72}」，支援計分、條件設定、動態說明與牌例生成，並補充古典麻將計分說明。",
                    "統一國標拓展台種「{GB_FANNAME_102}」正名與讀音，並將「{GB_FANNAME_92}」牌例設為固定牌型。",
                    "優化計算結果與行動端排版，並為立直無役試算補充{wrong_win}印章。"
                ],
                hk: [
                    "立直／古典麻雀新增地方役「{JP_YAKUNAME_72}」，支援計分、條件設定、動態說明同牌例生成，並補充古典麻雀計分說明。",
                    "統一國標拓展番種「{GB_FANNAME_102}」正名同讀音，並將「{GB_FANNAME_92}」牌例設做固定牌型。",
                    "優化計算結果同手機端排版，並為立直無役試算補充{wrong_win}印章。"
                ],
                ja: [
                    "立直・古典麻雀にローカル役「{JP_YAKUNAME_72}」を追加し、点数計算・条件設定・解説・牌例生成と古典麻雀の注記に対応。",
                    "国標拡張役「{GB_FANNAME_102}」の表記・読みを統一し、「{GB_FANNAME_92}」の例牌を固定形へ修正。",
                    "計算結果とモバイル表示を改善し、立直の役無し試算に{wrong_win}スタンプを追加。"
                ],
                en: [
                    "Added local Riichi/Traditional yaku <span class='fan'>{JP_YAKUNAME_72}</span> with scoring, rule options, descriptions, examples, and Traditional Mahjong tooltips.",
                    "Standardized the name and reading for MCR <span class='fan'>{GB_FANNAME_102}</span>, and marked <span class='fan'>{GB_FANNAME_92}</span> as a fixed example.",
                    "Improved result breakdown and mobile layouts, and added {wrong_win} stamps on no-yaku Riichi trials."
                ]
            }
        },
        {
            ver: "v5.0.5",
            date: "2026-12-10",
            items: {
                cn: [
                    "全面改版计算结果显示界面：新增向听总览、{kyushukyuhai}标识与{win}／{ready}拆解卡片，算分与{ready}试算升级为条列式结算单与可折叠明细栏。",
                    "结果区全部麻将牌接入标准牌画皮肤与英文角标，支持无刷新切换语系时实时重绘结果，并新增多语系进度条。",
                    "新增 6 项国标拓展番种并接入{rule_name_gb_ourgame}预设，立直新增{rule_name_jp_hkma}预设，并更新{rule_name_sc_qq}规则判定。"
                ],
                tw: [
                    "全面改版計算結果顯示介面：新增向聽總覽、{kyushukyuhai}標示與{win}／{ready}拆解卡片，算分與{ready}試算升級為條列式結算單與可摺疊明細欄。",
                    "結果區全部麻將牌接入標準牌畫皮膚與英文角標，支援無重新整理切換語系時即時重繪結果，並新增多語系進度條。",
                    "新增 6 項國標拓展台種並接入{rule_name_gb_ourgame}預設，立直新增{rule_name_jp_hkma}預設，並更新{rule_name_sc_qq}規則判定。"
                ],
                hk: [
                    "全面改版計算結果顯示介面：新增向聽總覽、{kyushukyuhai}標示同{win}／{ready}拆解卡片，計分同{ready}試算升級做條列式結算單同可收埋明細欄。",
                    "結果區全部麻雀牌接入標準牌畫皮膚同英文角標，支援無重新整理切換語系時即時重繪結果，並新增多語系進度條。",
                    "新增 6 項國標拓展番種並接入{rule_name_gb_ourgame}預設，立直新增{rule_name_jp_hkma}預設，並更新{rule_name_sc_qq}規則判定。"
                ],
                ja: [
                    "計算結果画面を全面刷新：向聴サマリー、{kyushukyuhai}表示、{win}・{ready}分解カード、レシート風明細表と開閉可能な試算一覧を追加。",
                    "結果欄のすべての牌を標準スキン・英語角標に対応させ、言語切り替え時の即時再描画と多言語進捗表示を追加。",
                    "国標拡張役 6 種を追加して{rule_name_gb_ourgame}へ組み込み、立直に{rule_name_jp_hkma}を追加、{rule_name_sc_qq}の判定を更新。"
                ],
                en: [
                    "Redesigned calculation results with theory summary cards, {kyushukyuhai} badges, decomposition cards, itemized scoring receipts, and collapsible ready-tile columns.",
                    "Unified result tiles onto standard skins and corner helpers, added instant result re-rendering on language switch, and localized progress status.",
                    "Added 6 custom MCR fan for {rule_name_gb_ourgame}, added the {rule_name_jp_hkma} Riichi preset, and updated {rule_name_sc_qq} combo rules."
                ]
            }
        },
        {
            ver: "v5.0.4",
            date: "2026-12-08",
            items: {
                cn: [
                    "新增{skin_lz}与 8 项国标拓展番种（含算{GB_FAN_unit}、说明与例牌），<b>!W</b>／<b>!w</b> 同步支持标记{GB_FANNAME_93}。",
                    "新增{rule_name_gb_ourgame}预设并完善多套平台预设，新增两面听、{GB_FANNAME_86}及{GB_FANNAME_93}复合开关设置。",
                    "优化规则配置迁移与算{GB_FAN_unit}判定，并全面校对五语系文案与英文役名翻译。"
                ],
                tw: [
                    "新增{skin_lz}與 8 項國標拓展台種（含算{GB_FAN_unit}、說明與例牌），<b>!W</b>／<b>!w</b> 同步支援標記{GB_FANNAME_93}。",
                    "新增{rule_name_gb_ourgame}預設並完善多套平台預設，新增兩面聽、{GB_FANNAME_86}及{GB_FANNAME_93}複合開關設定。",
                    "優化規則設定遷移與算{GB_FAN_unit}判定，並全面校對五語系文案與英文役名翻譯。"
                ],
                hk: [
                    "新增{skin_lz}同 8 項國標拓展番種（含計{GB_FAN_unit}、說明同例牌），<b>!W</b>／<b>!w</b> 同步支援標記{GB_FANNAME_93}。",
                    "新增{rule_name_gb_ourgame}預設並完善多套平台預設，新增兩面叫、{GB_FANNAME_86}同{GB_FANNAME_93}複合開關設定。",
                    "優化規則設定遷移同計{GB_FAN_unit}判定，並全面校對五語系文案同英文役名翻譯。"
                ],
                ja: [
                    "「{skin_lz}」と 8 種類の国標拡張役（計算・解説・牌例）を追加し、<b>!W</b>／<b>!w</b> での{GB_FANNAME_93}指定に対応。",
                    "{rule_name_gb_ourgame}等のプリセットを拡充し、両面待ち・{GB_FANNAME_86}・{GB_FANNAME_93}に関する複合設定を追加。",
                    "ルール移行と点数計算処理を整理し、5 言語の文言と英語役名表記を統一・見直し。"
                ],
                en: [
                    "Added the {skin_lz} and 8 custom MCR fan (scoring, descriptions, and examples), and bound <b>!W</b>/<b>!w</b> to <span class='fan'>{GB_FANNAME_93}</span>.",
                    "Added the {rule_name_gb_ourgame} preset, updated platform presets, and added wait-fan, <span class='fan'>{GB_FANNAME_86}</span>, and <span class='fan'>{GB_FANNAME_93}</span> rule options.",
                    "Refined rule migration and scoring logic, and proofread 5-locale text and EMA-aligned English yaku names."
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
                    "新增 6 套国标规则预设（含 {rule_name_gb_ema}、{rule_name_gb_qq} 等）与立直预设「{rule_name_jp_jmf_1954}」，并补充参考资料。",
                    "修正国标杠子复合算{GB_FAN_unit}逻辑与对应说明，并修复预设自定义{GB_FAN_unit}数被覆盖的问题。",
                    "优化规则管理页{GB_FAN_unit}数／{JP_FAN_unit}数复选筛选显示，停用项按 0 处理。"
                ],
                tw: [
                    "新增 6 套國標規則預設（含 {rule_name_gb_ema}、{rule_name_gb_qq} 等）與立直預設「{rule_name_jp_jmf_1954}」，並補充參考資料。",
                    "修正國標槓子複合算{GB_FAN_unit}邏輯與對應說明，並修復預設自訂{GB_FAN_unit}數被覆蓋的問題。",
                    "優化規則管理頁{GB_FAN_unit}數／{JP_FAN_unit}數複選篩選顯示，停用項依 0 處理。"
                ],
                hk: [
                    "新增 6 套國標規則預設（含 {rule_name_gb_ema}、{rule_name_gb_qq} 等）同立直預設「{rule_name_jp_jmf_1954}」，並補充參考資料。",
                    "修正國標槓子複合計{GB_FAN_unit}邏輯同對應說明，並修復預設自訂{GB_FAN_unit}數被覆蓋嘅問題。",
                    "優化規則管理頁{GB_FAN_unit}數／{JP_FAN_unit}數複選篩選顯示，停用項按 0 處理。"
                ],
                ja: [
                    "国標プリセット 6 種（{rule_name_gb_ema}・{rule_name_gb_qq} 等）と立直プリセット「{rule_name_jp_jmf_1954}」を追加し、参考資料を拡充。",
                    "国標の槓子複合判定と解説文を修正し、プリセットの個別{GB_FAN_unit}数補正が上書きされる不具合を解消。",
                    "ルール管理ページの{GB_FAN_unit}数・{JP_FAN_unit}数フィルター表示を改善し、無効化された項目を 0 扱いとして集計。"
                ],
                en: [
                    "Added 6 MCR presets (including {rule_name_gb_ema} and {rule_name_gb_qq}) and Riichi preset {rule_name_jp_jmf_1954}, along with reference links.",
                    "Fixed MCR kong scoring logic and descriptions, and resolved preset score overrides.",
                    "Improved score multi-select filter summaries in the rule manager and treated disabled entries as 0."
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
            ver: "v4.3.4",
            date: "2025-05-29",
            items: {
                cn: ["修正国标顺子组合番种（如{GB_FANNAME_16}等）的重复计番与掩码判定问题。"],
                tw: ["修正國標順子組合台種（如{GB_FANNAME_16}等）的重複計台與遮罩判定問題。"],
                hk: ["修正國標順子組合番種（例如{GB_FANNAME_16}等）嘅重複計番同遮罩判定問題。"],
                ja: ["国標順子複合役（{GB_FANNAME_16}等）における重複加算のマスク判定不具合を修正。"],
                en: ["Fixed duplicate MCR sequence-combination scoring (e.g., <span class='fan'>{GB_FANNAME_16}</span>) via bitmask deduplication."]
            }
        },
        {
            ver: "v4.3.3",
            date: "2025-05-28",
            items: {
                cn: ["国标算{GB_FAN_unit}新增{GB_FANNAME_35}（含剩余面子／雀头组合）计算，并进一步强化组合番剪枝上界估算。"],
                tw: ["國標算{GB_FAN_unit}新增{GB_FANNAME_35}（含剩餘面子／雀頭組合）計算，並進一步強化組合台種剪枝上界估算。"],
                hk: ["國標計{GB_FAN_unit}新增{GB_FANNAME_35}（含剩餘面子／將眼組合）計算，並進一步強化組合番種剪枝上界估算。"],
                ja: ["国標計算に{GB_FANNAME_35}の算定を追加し、面子・刻子複合役の上界枝刈り予測をさらに強化。"],
                en: ["Added MCR <span class='fan'>{GB_FANNAME_35}</span> scoring and strengthened composite-fan upper-bound pruning."]
            }
        },
        {
            ver: "v4.3.2",
            date: "2025-05-27",
            items: {
                cn: ["国标算{GB_FAN_unit}新增{GB_FANNAME_19}（含{joker}配对）与{GB_FANNAME_56}判定、各家点分收支明细输出，并加入上界剪枝优化与实时计算进度提示。"],
                tw: ["國標算{GB_FAN_unit}新增{GB_FANNAME_19}（含{joker}配對）與{GB_FANNAME_56}判定、各家點分收支明細輸出，並加入上界剪枝優化與即時計算進度提示。"],
                hk: ["國標計{GB_FAN_unit}新增{GB_FANNAME_19}（含{joker}配對）同{GB_FANNAME_56}判定、各家點數收支明細輸出，並加入上界剪枝優化同即時計算進度提示。"],
                ja: ["国標計算に{GB_FANNAME_19}（{joker}対応）・{GB_FANNAME_56}と各家の精算収支出力を追加し、上界枝刈り最適化と進捗・残り時間表示を実装。"],
                en: ["Added MCR <span class='fan'>{GB_FANNAME_19}</span> ({joker}-aware) and <span class='fan'>{GB_FANNAME_56}</span> scoring, per-player point payouts, upper-bound pruning, and live progress/ETA status."]
            }
        },
        {
            ver: "v4.3.1",
            date: "2025-05-27",
            items: {
                cn: ["新增空手牌与花牌结尾时的副露及退格按键禁用逻辑，并修正重算时的结果区重置与部分国标番种判定细节。"],
                tw: ["新增空手牌與花牌結尾時的副露及退格按鍵停用邏輯，並修正重算時的結果區重置與部分國標台種判定細節。"],
                hk: ["新增空手牌同花牌結尾嗰陣嘅副露同退格按鍵停用邏輯，並修正重算時嘅結果區重置同部分國標番種判定細節。"],
                ja: ["手牌が空または花牌末尾時の副露・削除ボタン無効化に対応し、再計算時の結果クリアや国標一部役の判定を修正。"],
                en: ["Disabled unavailable call/backspace keys on empty or flower-ending hands, fixed result-area resets, and refined MCR fan checks."]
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
