const rule_loc_all = {
    // --- Page & Section Chrome ---
    rule_page_title: { cn: "规则管理", tw: "規則管理", hk: "規則管理", ja: "ルール管理", en: "Rule Management" },
    rule_tab_gb: { cn: "国标麻将", tw: "國標麻將", hk: "國標麻雀", ja: "中国国標麻雀", en: "<span class='cmp-word-long'>Chinese Official Mahjong</span><span class='cmp-word-short'>MCR</span>" },
    rule_tab_jp: { cn: "立直麻将", tw: "立直麻將", hk: "立直麻雀", ja: "立直麻雀", en: "<span class='cmp-word-long'>Riichi Mahjong</span><span class='cmp-word-short'>RCR</span>" },
    rule_tab_sc: { cn: "四川麻将", tw: "四川麻將", hk: "四川麻雀", ja: "四川麻雀<small>(赤血の戦)</small>", en: "Sichuan<span class='cmp-word-long'> Mahjong</span>" },
    rule_tab_tw: { cn: "台湾麻将", tw: "台灣麻將", hk: "台灣麻雀", ja: "台湾麻雀", en: "Taiwanese<span class='cmp-word-long'> Mahjong</span>" },
    rule_settings_summary: { cn: "规则设置", tw: "規則設定", hk: "規則設定", ja: "ルール設定", en: "Rule Settings" },
    rule_notes_summary: { cn: "注释", tw: "註釋", hk: "註釋", ja: "注釈", en: "Notes" },
    rule_ref_summary: { cn: "相关规则", tw: "相關規則", hk: "相關規則", ja: "関連ルール", en: "Related Rules" },
    rule_cmp_title: { cn: "立直麻将规则设置", tw: "立直麻將規則設定", hk: "立直麻雀規則設定", ja: "立直麻雀ルール設定", en: "Riichi Mahjong Rule Settings" },
    rule_comparison_link_title: {
        cn: "见注释区“{rule_cmp_title}”表格",
        tw: "見註釋區「{rule_cmp_title}」表格",
        hk: "見註釋區「{rule_cmp_title}」表格",
        ja: "注釈の「{rule_cmp_title}」表を参照",
        en: "See \"{rule_cmp_title}\" table in the notes section"
    },

    // --- Common Option / Badge Labels ---
    rule_opt_on: { cn: "开启", tw: "開啟", hk: "開", ja: "あり", en: "ON" },
    rule_opt_off: { cn: "关闭", tw: "關閉", hk: "關", ja: "なし", en: "OFF" },
    rule_opt_no_mod: { cn: "不修改", tw: "不修改", hk: "唔修改", ja: "修正なし", en: "No modification" },
    rule_opt_ceil_100: { cn: "百位上取整", tw: "百位上取整", hk: "百位上取整", ja: "100 単位で切り上げ", en: "Round up to the nearest hundred" },

    // --- GB Settings: Shared Option Texts & Tooltips ---
    rule_gb_title_used_mil: { cn: "MIL规则采用。", tw: "MIL規則採用。", hk: "MIL規則採用。", ja: "MILルールでは適用される。", en: "Used in MIL Rules." },
    rule_gb_title_used_ec: { cn: "疑难解析采用。", tw: "疑難解析採用。", hk: "疑難解析採用。", ja: "疑問解説では適用される。", en: "Used in GB Analysis." },
    rule_gb_title_used_wmo: { cn: "世麻规则采用。", tw: "世麻規則採用。", hk: "世麻規則採用。", ja: "WMOルールでは適用される。", en: "Used in WMO Rules." },
    rule_gb_title_used_mil_jmsa: { cn: "MIL规则、JMSA规则、EMA规则采用。", tw: "MIL規則、JMSA規則、EMA規則採用。", hk: "MIL規則、JMSA規則、EMA規則採用。", ja: "MILルール・JMSAルール・EMAルールでは適用される。", en: "Used in MIL Rules, JMSA Rules and EMA Rules." },
    rule_gb_title_used_faq_wmo: { cn: "问答规则、世麻规则采用。", tw: "問答規則、世麻規則採用。", hk: "問答規則、世麻規則採用。", ja: "問答集ルール・WMOルールでは適用される。", en: "Used in Q&A Rules and WMO Rules." },
    rule_gb_title_used_faq_mil_jmsa: { cn: "问答规则、MIL规则、JMSA规则采用。", tw: "問答規則、MIL規則、JMSA規則採用。", hk: "問答規則、MIL規則、JMSA規則採用。", ja: "問答集ルール・MILルール・JMSAルールでは適用される。", en: "Used in Q&A Rules, MIL Rules and JMSA Rules." },
    rule_gb_title_used_wmo_unused_faq_mil: {
        cn: "世麻规则、EMA规则采用。问答规则、MIL规则不采用。",
        tw: "世麻規則、EMA規則採用。問答規則、MIL規則不採用。",
        hk: "世麻規則、EMA規則採用。問答規則、MIL規則唔採用。",
        ja: "WMOルール・EMAルールでは適用される。問答集ルール・MILルールでは適用されない。",
        en: "Used in WMO Rules and EMA Rules. Unused in Q&A Rules and MIL Rules."
    },
    rule_gb_with_concealed: { cn: "复合{GB_FANNAME_62}", tw: "複合{GB_FANNAME_62}", hk: "複合{GB_FANNAME_62}", ja: "{GB_FANNAME_62}を加算する", en: "with <span class='fan'>{GB_FANNAME_62}</span>" },
    rule_gb_with_fully_conc: { cn: "复合{GB_FANNAME_56}", tw: "複合{GB_FANNAME_56}", hk: "複合{GB_FANNAME_56}", ja: "{GB_FANNAME_56}を加算する", en: "with <span class='fan'>{GB_FANNAME_56}</span>" },
    rule_gb_with_self_drawn: { cn: "复合{GB_FANNAME_80}", tw: "複合{GB_FANNAME_80}", hk: "複合{GB_FANNAME_80}", ja: "{GB_FANNAME_80}を加算する", en: "with <span class='fan'>{GB_FANNAME_80}</span>" },
    rule_gb_with_wait_fans: {
        cn: "允许{GB_FANNAME_77}{slash}{GB_FANNAME_78}{slash}{GB_FANNAME_79}",
        tw: "允許{GB_FANNAME_77}{slash}{GB_FANNAME_78}{slash}{GB_FANNAME_79}",
        hk: "准許{GB_FANNAME_77}{slash}{GB_FANNAME_78}{slash}{GB_FANNAME_79}",
        ja: "{GB_FANNAME_77}・{GB_FANNAME_78}・{GB_FANNAME_79}を加算できる",
        en: "Allow <span class='fan'>Edge/Closed/Pair Wait</span>"
    },
    rule_gb_as_earth: { cn: "算作{GB_FANNAME_8A}", tw: "算作{GB_FANNAME_8A}", hk: "算做{GB_FANNAME_8A}", ja: "{GB_FANNAME_8A}とする", en: "as <span class='fan'>{GB_FANNAME_8A}</span>" },
    rule_gb_as_man: { cn: "算作{GB_FANNAME_88}", tw: "算作{GB_FANNAME_88}", hk: "算做{GB_FANNAME_88}", ja: "{GB_FANNAME_88}とする", en: "as <span class='fan'>{GB_FANNAME_88}</span>" },

    // --- GB Settings: Row 0 (Fully Concealed Hand with) ---
    rule_gb_r0_label: { cn: "{GB_FANNAME_56}复合", tw: "{GB_FANNAME_56}複合", hk: "{GB_FANNAME_56}複合", ja: "{GB_FANNAME_56}の複合", en: "<span class='fan'>Fully Conc. Hand</span> with" },
    rule_gb_r0_title: {
        cn: "国标原文的{GB_FANNAME_56}定义限定{normal}。问答规则、MIL规则、JMSA规则不允许{GB_FANNAME_56}复合下述所有番种。世麻规则、EMA规则允许{GB_FANNAME_56}复合下述所有番种。疑难解析建议允许{GB_FANNAME_56}复合下述所有番种。",
        tw: "國標原文的{GB_FANNAME_56}定義限定{normal}。問答規則、MIL規則、JMSA規則不允許{GB_FANNAME_56}複合下述所有台種。世麻規則、EMA規則允許{GB_FANNAME_56}複合下述所有台種。疑難解析建議允許{GB_FANNAME_56}複合下述所有台種。",
        hk: "國標原文嘅{GB_FANNAME_56}定義限定{normal}。問答規則、MIL規則、JMSA規則唔准{GB_FANNAME_56}複合下述全部番種。世麻規則、EMA規則准許{GB_FANNAME_56}複合下述全部番種。疑難解析建議准許{GB_FANNAME_56}複合下述全部番種。",
        ja: "国標原文に記載された{GB_FANNAME_56}の定義は{normal}に限定される。問答集ルール・MILルール・JMSAルールでは{GB_FANNAME_56}と以下のすべての役との複合が許可されない。WMOルール・EMAルールでは{GB_FANNAME_56}と以下のすべての役との複合が許可される。疑問解説では{GB_FANNAME_56}と以下のすべての役との複合の許可が推奨される。",
        en: "The definition of <span class='fan'>{GB_FANNAME_56}</span> in the GB original is restricted to the normal type. <span class='fan'>{GB_FANNAME_56}</span> cannot combine with the following fan in Q&A Rules, MIL Rules and JMSA Rules. <span class='fan'>{GB_FANNAME_56}</span> may combine with the following fan in WMO Rules and EMA Rules, and is allowed to combine with them as recommended in GB Analysis."
    },
    rule_gb_opt_19: { cn: "{GB_FANNAME_4}{slash}{GB_FANNAME_12}", tw: "{GB_FANNAME_4}{slash}{GB_FANNAME_12}", hk: "{GB_FANNAME_4}{slash}{GB_FANNAME_12}", ja: "{GB_FANNAME_4}{slash}{GB_FANNAME_12}", en: "<span class='fan'>{GB_FANNAME_4}</span>{slash}<span class='fan'>{GB_FANNAME_12}</span>" },
    rule_gb_opt_41: { cn: "{GB_FANNAME_19}{slash}{GB_FANNAME_6}", tw: "{GB_FANNAME_19}{slash}{GB_FANNAME_6}", hk: "{GB_FANNAME_19}{slash}{GB_FANNAME_6}", ja: "{GB_FANNAME_19}{slash}{GB_FANNAME_6}", en: "<span class='fan'>Seven (Shifted) Pairs</span>" },
    rule_gb_opt_43: { cn: "{GB_FANNAME_34}{slash}{GB_FANNAME_20}", tw: "{GB_FANNAME_34}{slash}{GB_FANNAME_20}", hk: "{GB_FANNAME_34}{slash}{GB_FANNAME_20}", ja: "{GB_FANNAME_34}{slash}{GB_FANNAME_20}", en: "<span class='fan'>Honors and Knitted Tiles</span>" },

    // --- GB Settings: Row 1 (Seven Pairs with) ---
    rule_gb_r1_label: { cn: "{GB_FANNAME_19}复合", tw: "{GB_FANNAME_19}複合", hk: "{GB_FANNAME_19}複合", ja: "{GB_FANNAME_19}の複合", en: "<span class='fan'>{GB_FANNAME_19}</span> with" },
    rule_gb_r1_title: {
        cn: "国标原文的下述番种定义限定{normal}，但包含了{GB_FANNAME_19}复合{GB_FANNAME_11}、{GB_FANNAME_8}的牌例。疑难解析允许{GB_FANNAME_19}复合{GB_FANNAME_22}、{GB_FANNAME_49}、{GB_FANNAME_51}。问答规则建议允许，MIL规则、EMA规则允许{GB_FANNAME_19}复合{GB_FANNAME_22}至{GB_FANNAME_18}。世麻规则允许{GB_FANNAME_19}复合{GB_FANNAME_22}至{GB_FANNAME_51}。JMSA规则允许{GB_FANNAME_19}复合{GB_FANNAME_22}至{GB_FANNAME_40}、{GB_FANNAME_11}至{GB_FANNAME_18}。",
        tw: "國標原文的下述台種定義限定{normal}，但包含了{GB_FANNAME_19}複合{GB_FANNAME_11}、{GB_FANNAME_8}的牌例。疑難解析允許{GB_FANNAME_19}複合{GB_FANNAME_22}、{GB_FANNAME_49}、{GB_FANNAME_51}。問答規則建議允許，MIL規則、EMA規則允許{GB_FANNAME_19}複合{GB_FANNAME_22}至{GB_FANNAME_18}。世麻規則允許{GB_FANNAME_19}複合{GB_FANNAME_22}至{GB_FANNAME_51}。JMSA規則允許{GB_FANNAME_19}複合{GB_FANNAME_22}至{GB_FANNAME_40}、{GB_FANNAME_11}至{GB_FANNAME_18}。",
        hk: "國標原文嘅下述番種定義限定{normal}，但係包含咗{GB_FANNAME_19}複合{GB_FANNAME_11}、{GB_FANNAME_8}嘅牌例。疑難解析准許{GB_FANNAME_19}複合{GB_FANNAME_22}、{GB_FANNAME_49}、{GB_FANNAME_51}。問答規則建議准許，MIL規則、EMA規則准許{GB_FANNAME_19}複合{GB_FANNAME_22}到{GB_FANNAME_18}。世麻規則准許{GB_FANNAME_19}複合{GB_FANNAME_22}到{GB_FANNAME_51}。JMSA規則准許{GB_FANNAME_19}複合{GB_FANNAME_22}到{GB_FANNAME_40}、{GB_FANNAME_11}到{GB_FANNAME_18}。",
        ja: "国標原文に記載された以下の役の定義は{normal}に限定されるが、{GB_FANNAME_19}と{GB_FANNAME_11}・{GB_FANNAME_8}との複合の牌例も記載される。疑問解説では{GB_FANNAME_19}と{GB_FANNAME_22}・{GB_FANNAME_49}・{GB_FANNAME_51}との複合が許可される。問答集ルールでは{GB_FANNAME_19}と{GB_FANNAME_22}から{GB_FANNAME_18}までの各役との複合の許可が推奨され、MILルール・EMAルールでは上述の複合が正式に許可される。WMOルールでは{GB_FANNAME_19}と{GB_FANNAME_22}から{GB_FANNAME_51}までの各役との複合が許可される。JMSAルールでは{GB_FANNAME_19}と{GB_FANNAME_22}から{GB_FANNAME_40}まで及び{GB_FANNAME_11}から{GB_FANNAME_18}までの各役との複合が許可される。",
        en: "The definitions of the following fan in the GB original are restricted to the normal type even though examples of <span class='fan'>{GB_FANNAME_19}</span> combining with <span class='fan'>{GB_FANNAME_11}</span> or <span class='fan'>{GB_FANNAME_8}</span> are included in the GB original. <span class='fan'>{GB_FANNAME_19}</span> may combine with <span class='fan'>{GB_FANNAME_22}</span>, <span class='fan'>{GB_FANNAME_49}</span> or <span class='fan'>{GB_FANNAME_51}</span> in GB Analysis. <span class='fan'>{GB_FANNAME_19}</span> may combine with the following fan from <span class='fan'>{GB_FANNAME_22}</span> to <span class='fan'>{GB_FANNAME_18}</span> as recommended in Q&A Rules and used in MIL Rules and EMA Rules. <span class='fan'>{GB_FANNAME_19}</span> may combine with the following fan from <span class='fan'>{GB_FANNAME_22}</span> to <span class='fan'>{GB_FANNAME_51}</span> in WMO Rules. <span class='fan'>{GB_FANNAME_19}</span> may combine with the following fan from <span class='fan'>{GB_FANNAME_22}</span> to <span class='fan'>{GB_FANNAME_18}</span> except <span class='fan'>{GB_FANNAME_51}</span> in JMSA Rules."
    },
    rule_gb_opt_6: { cn: "{GB_FANNAME_25}{slash}{GB_FANNAME_26}{slash}{GB_FANNAME_27}", tw: "{GB_FANNAME_25}{slash}{GB_FANNAME_26}{slash}{GB_FANNAME_27}", hk: "{GB_FANNAME_25}{slash}{GB_FANNAME_26}{slash}{GB_FANNAME_27}", ja: "{GB_FANNAME_25}{slash}{GB_FANNAME_26}{slash}{GB_FANNAME_27}", en: "<span class='fan'>Upper/Middle/Lower Tiles</span>" },
    rule_gb_opt_7: { cn: "{GB_FANNAME_36}{slash}{GB_FANNAME_37}", tw: "{GB_FANNAME_36}{slash}{GB_FANNAME_37}", hk: "{GB_FANNAME_36}{slash}{GB_FANNAME_37}", ja: "{GB_FANNAME_36}{slash}{GB_FANNAME_37}", en: "<span class='fan'>Upper/Lower Four</span>" },
    rule_gb_opt_8_title: { cn: "由于张数限制，不可能出现。", tw: "由於張數限制，不可能出現。", hk: "由於張數限制，唔可能出現。", ja: "枚数制限のため成立しない。", en: "Cannot occur due to tile count limits." },
    rule_gb_opt_12_title: { cn: "现行规则均不允许。", tw: "現行規則均不允許。", hk: "現行規則冚唪唥都唔准。", ja: "現行の各ルールではいずれも許可されない。", en: "Disallowed in all current rulesets." },
    rule_gb_opt_45: { cn: "必然的{GB_FANNAME_64}", tw: "必然的{GB_FANNAME_64}", hk: "必然嘅{GB_FANNAME_64}", ja: "必然の{GB_FANNAME_64}", en: "Inevitable <span class='fan'>{GB_FANNAME_64}</span>" },
    rule_gb_opt_45_title: {
        cn: "{GB_FANNAME_3}{GB_FANNAME_19}和{GB_FANNAME_8}{GB_FANNAME_19}必然有一个{GB_FANNAME_64}，{GB_FANNAME_31}{GB_FANNAME_19}必然有两个{GB_FANNAME_64}。世麻规则、EMA规则不采用。",
        tw: "{GB_FANNAME_3}{GB_FANNAME_19}和{GB_FANNAME_8}{GB_FANNAME_19}必然有{GB_FANNAME_64}，{GB_FANNAME_31}{GB_FANNAME_19}必然有兩個{GB_FANNAME_64}。世麻規則、EMA規則不採用。",
        hk: "{GB_FANNAME_3}{GB_FANNAME_19}同埋{GB_FANNAME_8}{GB_FANNAME_19}必然有{GB_FANNAME_64}，{GB_FANNAME_31}{GB_FANNAME_19}必然有兩個{GB_FANNAME_64}。世麻規則、EMA規則唔採用。",
        ja: "{GB_FANNAME_3}{GB_FANNAME_19}や{GB_FANNAME_8}{GB_FANNAME_19}は必然的に{GB_FANNAME_64}が1組含まれ、{GB_FANNAME_31}{GB_FANNAME_19}は必然的に{GB_FANNAME_64}が2組含まれる。WMOルール・EMAルールでは適用されない。",
        en: "<span class='fan'>{GB_FANNAME_3}</span> <span class='fan'>{GB_FANNAME_19}</span> and <span class='fan'>{GB_FANNAME_8}</span> <span class='fan'>{GB_FANNAME_19}</span> inevitably include one <span class='fan'>{GB_FANNAME_64}</span>. <span class='fan'>{GB_FANNAME_31}</span> <span class='fan'>{GB_FANNAME_19}</span> inevitably includes two instances of <span class='fan'>{GB_FANNAME_64}</span>. Unused in WMO Rules and EMA Rules."
    },

    // --- GB Settings: Row 2 (Concealed and Melded Kong) ---
    rule_gb_opt_24_2: { cn: "{GB_FANNAME_74}+{GB_FANNAME_67}", tw: "{GB_FANNAME_74}+{GB_FANNAME_67}", hk: "{GB_FANNAME_74}+{GB_FANNAME_67}", ja: "{GB_FANNAME_74}+{GB_FANNAME_67}", en: "<span class='fan'>{GB_FANNAME_74}</span> + <span class='fan'>{GB_FANNAME_67}</span>" },
    rule_gb_opt_24_2_title: {
        cn: "1999年全国麻将运动比赛补充规定（参见疑难解析）。",
        tw: "1999年全國麻將運動比賽補充規定（參見疑難解析）。",
        hk: "1999年全國麻將運動比賽補充規定（參見疑難解析）。",
        ja: "1999年全国麻雀運動競技大会補足規定（疑問解説を参照）。",
        en: "Used in Supplementary Rules of 1999 National Mahjong Sports Competition (Refer to GB Analysis)."
    },
    rule_gb_opt_24_3: { cn: "{GB_FANNAME_57}+{GB_FANNAME_67}", tw: "{GB_FANNAME_57}+{GB_FANNAME_67}", hk: "{GB_FANNAME_57}+{GB_FANNAME_67}", ja: "{GB_FANNAME_57}+{GB_FANNAME_67}", en: "<span class='fan'>{GB_FANNAME_57}</span> + <span class='fan'>{GB_FANNAME_67}</span>" },
    rule_gb_opt_24_3_title: { cn: "问答规则采用。", tw: "問答規則採用。", hk: "問答規則採用。", ja: "問答集ルールでは適用される。", en: "Used in Q&A Rules." },

    // --- GB Settings: Row 4 (Three/Four Kongs) ---
    rule_gb_r4_label: { cn: "{GB_FANNAME_17}{GB_FANNAME_5}", tw: "{GB_FANNAME_17}{GB_FANNAME_5}", hk: "{GB_FANNAME_17}{GB_FANNAME_5}", ja: "{GB_FANNAME_17}・{GB_FANNAME_5}", en: "<span class='fan'>Three/Four Kongs</span>" },
    rule_gb_opt_30_0: { cn: "加计暗刻不计{GB_FANNAME_67}", tw: "加計暗刻不計{GB_FANNAME_67}", hk: "加計暗刻唔計{GB_FANNAME_67}", ja: "暗刻加算・{GB_FANNAME_67}不加算", en: "Combine with <span class='fan'>Concealed Pungs</span>, without <span class='fan'>Concealed Kongs</span>" },
    rule_gb_opt_30_1: { cn: "加计暗刻和{GB_FANNAME_67}", tw: "加計暗刻和{GB_FANNAME_67}", hk: "加計暗刻同埋{GB_FANNAME_67}", ja: "暗刻・{GB_FANNAME_67}ともに加算", en: "Combine with <span class='fan'>Concealed Pungs</span> and <span class='fan'>Concealed Kongs</span>" },

    // --- GB Settings: Row 5 (Out with Replacement Tile) ---
    rule_gb_opt_31_1: { cn: "不计{GB_FANNAME_74}", tw: "不計{GB_FANNAME_74}", hk: "唔計{GB_FANNAME_74}", ja: "{GB_FANNAME_74}加算なし", en: "Combine without <span class='fan'>{GB_FANNAME_74}</span>" },
    rule_gb_opt_31_2: { cn: "不计{GB_FANNAME_74}且{GB_FANNAME_67}减 1 {GB_FAN_unit}", tw: "不計{GB_FANNAME_74}且{GB_FANNAME_67}減 1 {GB_FAN_unit}", hk: "唔計{GB_FANNAME_74}同埋{GB_FANNAME_67}減 1 {GB_FAN_unit}", ja: "{GB_FANNAME_74}加算なし・{GB_FANNAME_67} 1 {GB_FAN_unit}減算", en: "1 point deducted in <span class='fan'>Melded/Concealed Kong</span>" },
    rule_gb_opt_32: { cn: "可复合{GB_FANNAME_44}", tw: "可複合{GB_FANNAME_44}", hk: "可複合{GB_FANNAME_44}", ja: "{GB_FANNAME_44}と複合できる", en: "Combine with <span class='fan'>{GB_FANNAME_44}</span>" },

    // --- GB Settings: Row 6 (Omit Pung of Terminals or Honors) ---
    rule_gb_r6_label: { cn: "不计{GB_FANNAME_73}", tw: "不計{GB_FANNAME_73}", hk: "唔計{GB_FANNAME_73}", ja: "{GB_FANNAME_73}除外時", en: "Omit <span class='fan'>Pung of Term./Hon.</span>" },
    rule_gb_opt_33: { cn: "{GB_FANNAME_60}{slash}{GB_FANNAME_61}{slash}{GB_FANNAME_59}减 1 {GB_FAN_unit}", tw: "{GB_FANNAME_60}{slash}{GB_FANNAME_61}{slash}{GB_FANNAME_59}減 1 {GB_FAN_unit}", hk: "{GB_FANNAME_60}{slash}{GB_FANNAME_61}{slash}{GB_FANNAME_59}減 1 {GB_FAN_unit}", ja: "{GB_FANNAME_60}・{GB_FANNAME_61}・{GB_FANNAME_59}は 1 {GB_FAN_unit}減算", en: "1 point deducted in <span class='fan'>{GB_FANNAME_60}</span>{slash}<span class='fan'>{GB_FANNAME_61}</span>{slash}<span class='fan'>{GB_FANNAME_59}</span>" },
    rule_gb_opt_34: { cn: "{GB_FANNAME_38}加计{GB_FANNAME_73}", tw: "{GB_FANNAME_38}加計{GB_FANNAME_73}", hk: "{GB_FANNAME_38}加計{GB_FANNAME_73}", ja: "{GB_FANNAME_38}と{GB_FANNAME_73}と複合する", en: "<span class='fan'>{GB_FANNAME_38}</span> does not omit" },
    rule_gb_opt_35: { cn: "{GB_FANNAME_9}加计{GB_FANNAME_73}", tw: "{GB_FANNAME_9}加計{GB_FANNAME_73}", hk: "{GB_FANNAME_9}加計{GB_FANNAME_73}", ja: "{GB_FANNAME_9}と{GB_FANNAME_73}と複合する", en: "<span class='fan'>{GB_FANNAME_9}</span> does not omit" },

    // --- GB Settings: Row 7 (Nine Gates) ---
    rule_gb_opt_27_0: { cn: "不计一个{GB_FANNAME_73}", tw: "不計一個{GB_FANNAME_73}", hk: "唔計一個{GB_FANNAME_73}", ja: "一つの{GB_FANNAME_73}を加算しない", en: "Omit one <span class='fan'>{GB_FANNAME_73}</span>" },
    rule_gb_opt_27_1: { cn: "不计所有{GB_FANNAME_73}", tw: "不計所有{GB_FANNAME_73}", hk: "唔計全部{GB_FANNAME_73}", ja: "全ての{GB_FANNAME_73}を加算しない", en: "Omit every <span class='fan'>{GB_FANNAME_73}</span>" },

    // --- GB Settings: Row 8 (One Voided Suit with) ---
    rule_gb_r8_label: { cn: "{GB_FANNAME_75}复合", tw: "{GB_FANNAME_75}複合", hk: "{GB_FANNAME_75}複合", ja: "{GB_FANNAME_75}の複合", en: "<span class='fan'>{GB_FANNAME_75}</span> with" },
    rule_gb_r8_title: {
        cn: "国标原文、问答规则、世麻规则、MIL规则、EMA规则允许{GB_FANNAME_75}复合{GB_FANNAME_2}至{GB_FANNAME_15}。",
        tw: "國標原文、問答規則、世麻規則、MIL規則、EMA規則允許{GB_FANNAME_75}複合{GB_FANNAME_2}至{GB_FANNAME_15}。",
        hk: "國標原文、問答規則、世麻規則、MIL規則、EMA規則准許{GB_FANNAME_75}複合{GB_FANNAME_2}到{GB_FANNAME_15}。",
        ja: "国標原文・問答集ルール・WMOルール・MILルール・EMAルールでは{GB_FANNAME_75}と{GB_FANNAME_2}から{GB_FANNAME_15}までの各役との複合が許可される。",
        en: "<span class='fan'>{GB_FANNAME_75}</span> may combine with the following fan from <span class='fan'>{GB_FANNAME_2}</span> to <span class='fan'>{GB_FANNAME_15}</span> in the GB original, Q&A Rules, WMO Rules, MIL Rules and EMA Rules."
    },

    // --- GB Settings: Row 9 (Half Flush with) ---
    rule_gb_r9_label: { cn: "{GB_FANNAME_49}复合", tw: "{GB_FANNAME_49}複合", hk: "{GB_FANNAME_49}複合", ja: "{GB_FANNAME_49}の複合", en: "<span class='fan'>{GB_FANNAME_49}</span> with" },
    rule_gb_r9_title: {
        cn: "国标原文、问答规则、MIL规则允许{GB_FANNAME_49}复合{GB_FANNAME_1}、{GB_FANNAME_9}；不允许{GB_FANNAME_49}复合{GB_FANNAME_3}。世麻规则、EMA规则允许{GB_FANNAME_49}复合下述所有番种。",
        tw: "國標原文、問答規則、MIL規則允許{GB_FANNAME_49}複合{GB_FANNAME_1}、{GB_FANNAME_9}；不允許{GB_FANNAME_49}複合{GB_FANNAME_3}。世麻規則、EMA規則允許{GB_FANNAME_49}複合下述所有台種。",
        hk: "國標原文、問答規則、MIL規則准許{GB_FANNAME_49}複合{GB_FANNAME_1}、{GB_FANNAME_9}；唔准{GB_FANNAME_49}複合{GB_FANNAME_3}。世麻規則、EMA規則准許{GB_FANNAME_49}複合下述全部番種。",
        ja: "国標原文・問答集ルール・MILルールでは{GB_FANNAME_49}と{GB_FANNAME_1}・{GB_FANNAME_9}との複合が許可されており、{GB_FANNAME_49}と{GB_FANNAME_3}との複合が許可されない。WMOルール・EMAルールでは{GB_FANNAME_49}と以下のすべての役との複合が許可される。",
        en: "<span class='fan'>{GB_FANNAME_49}</span> may combine with <span class='fan'>{GB_FANNAME_1}</span> or <span class='fan'>{GB_FANNAME_9}</span>, and cannot combine with <span class='fan'>{GB_FANNAME_3}</span> in the GB original, Q&A Rules and MIL Rules. <span class='fan'>{GB_FANNAME_49}</span> may combine with all of the following fan in WMO Rules and EMA Rules."
    },

    // --- GB Settings: Row 10 (All Terminals with) ---
    rule_gb_r10_label: { cn: "{GB_FANNAME_8}复合", tw: "{GB_FANNAME_8}複合", hk: "{GB_FANNAME_8}複合", ja: "{GB_FANNAME_8}の複合", en: "<span class='fan'>{GB_FANNAME_8}</span> with" },
    rule_gb_opt_29_title: {
        cn: "国标原文为“不计同刻”，若非笔误则不采用。",
        tw: "國標原文為「不計同刻」，若非筆誤則不採用。",
        hk: "國標原文係「不計同刻」，如果唔係筆誤就唔採用。",
        ja: "国標原文では「同刻と複合しない」と記載されており、誤記でなければ適用されない。",
        en: "Unused in GB original if the text \"Omit <span class='fan'>Same Pung</span>\" in GB original is not a typographical error."
    },

    // --- GB Settings: Row 11 (Knitted Straight) ---
    rule_gb_r11_label: { cn: "{GB_FANNAME_35}{win}", tw: "{GB_FANNAME_35}{win}", hk: "{GB_FANNAME_35}{win}", ja: "{GB_FANNAME_35}{win}", en: "<span class='fan'>{GB_FANNAME_35}</span>" },
    rule_gb_opt_25_0: {
        cn: "{GB_FANNAME_35}部分不计{GB_FANNAME_77}{slash}{GB_FANNAME_78}{slash}{GB_FANNAME_79}",
        tw: "{GB_FANNAME_35}部分不計{GB_FANNAME_77}{slash}{GB_FANNAME_78}{slash}{GB_FANNAME_79}",
        hk: "{GB_FANNAME_35}部分唔計{GB_FANNAME_77}{slash}{GB_FANNAME_78}{slash}{GB_FANNAME_79}",
        ja: "{GB_FANNAME_35}部分は{GB_FANNAME_77}・{GB_FANNAME_78}・{GB_FANNAME_79}を加算しない",
        en: "Omit <span class='fan'>Edge/Closed/Pair Wait</span> in knitted melds"
    },
    rule_gb_opt_25_0_title: {
        cn: "{win_tile}可解释为{GB_FANNAME_35}部分时不计{GB_FANNAME_77}{slash}{GB_FANNAME_78}{slash}{GB_FANNAME_79}。{rule_gb_title_used_wmo}",
        tw: "{win_tile}可解釋為{GB_FANNAME_35}部分時不計{GB_FANNAME_77}{slash}{GB_FANNAME_78}{slash}{GB_FANNAME_79}。{rule_gb_title_used_wmo}",
        hk: "{win_tile}可以解釋做{GB_FANNAME_35}部分嗰陣，唔計{GB_FANNAME_77}{slash}{GB_FANNAME_78}{slash}{GB_FANNAME_79}。{rule_gb_title_used_wmo}",
        ja: "{win_tile}が{GB_FANNAME_35}の一部と解釈できる場合は{GB_FANNAME_77}・{GB_FANNAME_78}・{GB_FANNAME_79}を加算しない。{rule_gb_title_used_wmo}",
        en: "Omit <span class='fan'>Edge/Closed/Pair Wait</span> when the {win_tile} can be interpreted as part of <span class='fan'>{GB_FANNAME_35}</span>. {rule_gb_title_used_wmo}"
    },
    rule_gb_opt_25_1: {
        cn: "{GB_FANNAME_35}部分可计{GB_FANNAME_77}{slash}{GB_FANNAME_78}{slash}{GB_FANNAME_79}",
        tw: "{GB_FANNAME_35}部分可計{GB_FANNAME_77}{slash}{GB_FANNAME_78}{slash}{GB_FANNAME_79}",
        hk: "{GB_FANNAME_35}部分可計{GB_FANNAME_77}{slash}{GB_FANNAME_78}{slash}{GB_FANNAME_79}",
        ja: "{GB_FANNAME_35}部分は{GB_FANNAME_77}・{GB_FANNAME_78}・{GB_FANNAME_79}を加算できる",
        en: "Allow <span class='fan'>Edge/Closed/Pair Wait</span> in knitted melds"
    },
    rule_gb_opt_25_1_title: {
        cn: "{win_tile}可解释为顺子或雀头部分时可计{GB_FANNAME_77}{slash}{GB_FANNAME_78}{slash}{GB_FANNAME_79}。{rule_gb_title_used_mil}",
        tw: "{win_tile}可解釋為順子或雀頭部分時可計{GB_FANNAME_77}{slash}{GB_FANNAME_78}{slash}{GB_FANNAME_79}。{rule_gb_title_used_mil}",
        hk: "{win_tile}可以解釋做順子或者將眼部分嗰陣，可計{GB_FANNAME_77}{slash}{GB_FANNAME_78}{slash}{GB_FANNAME_79}。{rule_gb_title_used_mil}",
        ja: "{win_tile}が順子又は雀頭の一部と解釈できる場合は{GB_FANNAME_77}・{GB_FANNAME_78}・{GB_FANNAME_79}を加算できる。{rule_gb_title_used_mil}",
        en: "Allow <span class='fan'>Edge/Closed/Pair Wait</span> when the {win_tile} can be interpreted as part of chow or pair. {rule_gb_title_used_mil}"
    },

    // --- GB Settings: Row 12 (Multi-Wait) ---
    rule_gb_r12_label: { cn: "多面听{win}", tw: "多面聽{win}", hk: "叫多扉{win}", ja: "多面待ち{win}", en: "Multi-Wait" },
    rule_gb_opt_26_0: { cn: "不计{GB_FANNAME_77}{slash}{GB_FANNAME_78}{slash}{GB_FANNAME_79}", tw: "不計{GB_FANNAME_77}{slash}{GB_FANNAME_78}{slash}{GB_FANNAME_79}", hk: "唔計{GB_FANNAME_77}{slash}{GB_FANNAME_78}{slash}{GB_FANNAME_79}", ja: "{GB_FANNAME_77}・{GB_FANNAME_78}・{GB_FANNAME_79}を加算しない", en: "Omit <span class='fan'>Edge/Closed/Pair Wait</span>" },
    rule_gb_opt_26_0_title: {
        cn: "问答规则、世麻规则、MIL规则、EMA规则采用。疑难解析建议采用。",
        tw: "問答規則、世麻規則、MIL規則、EMA規則採用。疑難解析建議採用。",
        hk: "問答規則、世麻規則、MIL規則、EMA規則採用。疑難解析建議採用。",
        ja: "問答集ルール・WMOルール・MILルール・EMAルールでは適用される。疑問解説では適用が推奨される。",
        en: "Used in Q&A Rules, WMO Rules, MIL Rules and EMA Rules. Recommended in GB Analysis."
    },
    rule_gb_opt_26_1: { cn: "可计{GB_FANNAME_77}{slash}{GB_FANNAME_78}{slash}{GB_FANNAME_79}", tw: "可計{GB_FANNAME_77}{slash}{GB_FANNAME_78}{slash}{GB_FANNAME_79}", hk: "可計{GB_FANNAME_77}{slash}{GB_FANNAME_78}{slash}{GB_FANNAME_79}", ja: "{GB_FANNAME_77}・{GB_FANNAME_78}・{GB_FANNAME_79}を加算できる", en: "Allow <span class='fan'>Edge/Closed/Pair Wait</span>" },
    rule_gb_opt_26_2: {
        cn: "两面听时不计{GB_FANNAME_77}{slash}{GB_FANNAME_78}{slash}{GB_FANNAME_79}",
        tw: "兩面聽時不計{GB_FANNAME_77}{slash}{GB_FANNAME_78}{slash}{GB_FANNAME_79}",
        hk: "兩面叫嗰陣唔計{GB_FANNAME_77}{slash}{GB_FANNAME_78}{slash}{GB_FANNAME_79}",
        ja: "両面待ちの場合は{GB_FANNAME_77}・{GB_FANNAME_78}・{GB_FANNAME_79}を加算しない",
        en: "Omit <span class='fan'>Edge/Closed/Pair Wait</span> on two-sided wait"
    },
    rule_gb_opt_26_2_title: {
        cn: "两面听指等待顺子两端的两张牌。国标原文为：“手中有 12345 和 3、56789 和 7 不算和{GB_FANNAME_77}；手中有 45567 和 6 不算{GB_FANNAME_78}，以此类推。”{rule_name_gb_ourgame_old}、{rule_name_gb_ourgame}、{rule_name_gb_qq}采用。",
        tw: "兩面聽指等待順子兩端的兩張牌。國標原文為：「手中有 12345 胡 3、56789 胡 7 不算胡{GB_FANNAME_77}；手中有 45567 胡 6 不算{GB_FANNAME_78}，以此類推。」{rule_name_gb_ourgame_old}、{rule_name_gb_ourgame}、{rule_name_gb_qq}採用。",
        hk: "兩面叫指等順子兩邊嗰兩章。國標原文係：「手中有 12345 糊 3、56789 糊 7 唔算糊{GB_FANNAME_77}；手中有 45567 糊 6 唔算{GB_FANNAME_78}，以此類推。」{rule_name_gb_ourgame_old}、{rule_name_gb_ourgame}、{rule_name_gb_qq}採用。",
        ja: "両面待ちとは順子の両端の 2 種を待つ形を指す。国標原文では「手中に 12345 があって 3 で{win}、56789 があって 7 で{win}の場合は{GB_FANNAME_77}としない。手中に 45567 があって 6 で{win}の場合は{GB_FANNAME_78}とせず、以下同様とする」と記載されている。{rule_name_gb_ourgame_old}・{rule_name_gb_ourgame}・{rule_name_gb_qq}では適用される。",
        en: "A two-sided wait is waiting on either end of two consecutive suited tiles to form a chow. The GB original states: \"Holding 12345 and winning on 3, or 56789 and winning on 7, does not count as <span class='fan'>{GB_FANNAME_77}</span>; holding 45567 and winning on 6 does not count as <span class='fan'>{GB_FANNAME_78}</span>, and so on.\" Used in {rule_name_gb_ourgame_old}, {rule_name_gb_ourgame}, and {rule_name_gb_qq}."
    },

    // --- GB Settings: Row 13 (Extended Kong Melded Hand) ---
    rule_gb_r13_label: { cn: "{kb_extend_kong}{GB_FANNAME_52}", tw: "{kb_extend_kong}{GB_FANNAME_52}", hk: "{kb_extend_kong}{GB_FANNAME_52}", ja: "{kb_extend_kong}{GB_FANNAME_52}", en: "<span class='fan'>{GB_FANNAME_52}</span>" },
    rule_gb_opt_36_0: { cn: "开启", tw: "開啟", hk: "開", ja: "あり", en: "Extended Kong allowed" },
    rule_gb_opt_36_1: { cn: "关闭", tw: "關閉", hk: "關", ja: "なし", en: "Extended Kong disallowed" },

    // --- GB Settings: Row 14 (Payment Method) ---
    rule_gb_r14_label: { cn: "授受制", tw: "授受法", hk: "授受法", ja: "点数計算", en: "Payment Method" },
    rule_gb_min_fan_pre: { cn: "", tw: "", hk: "", ja: "", en: "Minimum limit " },
    rule_gb_min_fan_suf: { cn: "{GB_FAN_unit}起和", tw: "{GB_FAN_unit}起胡", hk: "{GB_FAN_unit}起糊", ja: "{GB_FAN_unit}縛り", en: " {GB_FAN_unit}" },
    rule_gb_blind_pre: { cn: "", tw: "", hk: "", ja: "底点 ", en: "Extra " },
    rule_gb_blind_suf: { cn: "{GB_FAN_unit}底分", tw: "{GB_FAN_unit}底分", hk: "{GB_FAN_unit}底分", ja: "{GB_FAN_unit}", en: " {GB_FAN_unit}" },
    rule_gb_max_fan_pre: { cn: "", tw: "", hk: "", ja: "", en: "Maximum limit " },
    rule_gb_max_fan_suf: { cn: "{GB_FAN_unit}{GB_max_fan}", tw: "{GB_FAN_unit}{GB_max_fan}", hk: "{GB_FAN_unit}{GB_max_fan}", ja: "{GB_FAN_unit}{GB_max_fan}", en: " {GB_FAN_unit}" },
    rule_gb_max_fan_title: { cn: "JMSA规则采用 88 {GB_FAN_unit}{GB_max_fan}。", tw: "JMSA規則採用 88 {GB_FAN_unit}{GB_max_fan}。", hk: "JMSA規則採用 88 {GB_FAN_unit}{GB_max_fan}。", ja: "JMSAルールでは 88 {GB_FAN_unit}{GB_max_fan}制が適用される。", en: "JMSA Rules use 88 points as the maximum limit." },
    rule_gb_opt_39: { cn: "{GB_FANNAME_80}分三", tw: "{GB_FANNAME_80}分三", hk: "{GB_FANNAME_80}三家分", ja: "{ui_draw}点数を三分割", en: "{GB_FAN_unit} divided by 3 on self-draw" },
    rule_gb_opt_59: { cn: "{dealer}幺二制", tw: "{dealer}么二制", hk: "{dealer}幺二制", ja: "么二払い", en: "{dealer} 1-2 System" },

    // --- GB Settings: Rows 16-18 (First-Turn Labels) ---
    rule_gb_opt_no_special_def: { cn: "无特别定义", tw: "無特別定義", hk: "冇特別定義", ja: "個別定義なし", en: "No special definition" },
    rule_gb_opt_no_special_def_title: {
        cn: "即视作下述“{rule_gb_r17_label}”，使用相同的设置。",
        tw: "即視作下述「{rule_gb_r17_label}」，使用相同的設定。",
        hk: "即視同下面嘅「{rule_gb_r17_label}」，用一樣嘅設定。",
        ja: "下記の「{rule_gb_r17_label}」とみなし、同じ設定を適用する。",
        en: "Treat as the following <i>{rule_gb_r17_label}</i> and use the same settings."
    },
    rule_gb_r17_label: { cn: "一巡{ui_claim}", tw: "一輪{ui_claim}", hk: "第一巡{ui_claim}", ja: "一巡{ui_claim}", en: "{ui_claim} on First Turn" },
    rule_gb_r18_label: { cn: "一巡{ui_draw}", tw: "一輪{ui_draw}", hk: "第一巡{ui_draw}", ja: "一巡{ui_draw}", en: "{ui_draw} on First Turn" },

    // --- GB Settings: Row 21 (Duplicate Components) ---
    rule_gb_r_dup_label: { cn: "重复组分", tw: "重複組分", hk: "重複組分", ja: "重複構成", en: "Duplicate Components" },
    rule_gb_r_dup_title: {
        cn: "含{joker}或同种牌超过 4 张时，允许由相同牌的刻子或雀头构成下述番种。",
        tw: "含{joker}或同種牌超過 4 張時，允許由相同牌的刻子或雀頭構成下述台種。",
        hk: "有{joker}或者同款牌多過 4 章嗰陣，准許由相同牌嘅刻子或者將眼構成下述番種。",
        ja: "{joker}を含む場合や同一牌が 4 枚を超える場合に、同一牌の刻子や雀頭で以下の役を構成することが許可される。",
        en: "When {joker} tiles are present or more than 4 copies of a tile exist, allow identical-tile pungs or pairs to form the following fan."
    },
    rule_gb_opt_85: { cn: "字同刻", tw: "字同刻", hk: "字同刻", ja: "字同刻", en: "Honor <span class='fan'>Same Pung</span>" },
    rule_gb_opt_85_title: {
        cn: "允许相同的{suit_z}刻子构成{GB_FANNAME_65}或{GB_FANNAME_32}。",
        tw: "允許相同的{suit_z}刻子構成{GB_FANNAME_65}或{GB_FANNAME_32}。",
        hk: "准許相同嘅{suit_z}刻子構成{GB_FANNAME_65}或者{GB_FANNAME_32}。",
        ja: "同一の{suit_z}の刻子で{GB_FANNAME_65}または{GB_FANNAME_32}を構成することが許可される。",
        en: "Allow identical pungs of {suit_z} to form <span class='fan'>{GB_FANNAME_65}</span> or <span class='fan'>{GB_FANNAME_32}</span>."
    },

    // --- GB Settings: Row 22 ---
    rule_gb_r22_label: { cn: "{win}型限制", tw: "{win}型限制", hk: "{win}牌型限制", ja: "{win}形制限", en: "Available Winning Types" },

    // --- JP Settings ---
    rule_jp_opt_yakuman_yaku: { cn: "{yakuman}役", tw: "{yakuman}役", hk: "{yakuman}役", ja: "{yakuman}役", en: "{yakuman} Yaku" },
    rule_jp_opt_cumulative_yakuman: { cn: "复合{yakuman}", tw: "複合{yakuman}", hk: "複合{yakuman}", ja: "{yakuman}複合", en: "Cumulative {yakuman}" },

    rule_jp_r3_label: { cn: "食断", tw: "吃斷", hk: "食斷", ja: "喰い断", en: "Open <span class='fan'>{JP_YAKUNAME_4}</span>" },

    rule_jp_r4_label: { cn: "{JP_FUNAME_11}{JP_YAKUNAME_10}", tw: "{JP_FUNAME_11}{JP_YAKUNAME_10}", hk: "{JP_FUNAME_11}{JP_YAKUNAME_10}", ja: "{JP_FUNAME_11}{JP_YAKUNAME_10}", en: "{JP_FUNAME_11} <span class='fan'>{JP_YAKUNAME_10}</span>" },
    rule_jp_opt_pinfu_yaku: { cn: "{JP_YAKUNAME_10}役", tw: "{JP_YAKUNAME_10}役", hk: "{JP_YAKUNAME_10}役", ja: "{JP_YAKUNAME_10}の役", en: "<span class='fan'>{JP_YAKUNAME_10}</span> Yaku" },
    rule_jp_opt_tsumo_fu: { cn: "{JP_FUNAME_11}{JP_FU_unit}", tw: "{JP_FUNAME_11}{JP_FU_unit}", hk: "{JP_FUNAME_11}{JP_FU_unit}", ja: "{JP_FUNAME_11}の{JP_FU_unit}", en: "<span class='fan'>{JP_FUNAME_11}</span> {JP_FU_unit}" },
    rule_jp_opt_rinshan_with_fu: { cn: "有{JP_FUNAME_11}{JP_FU_unit}", tw: "有{JP_FUNAME_11}{JP_FU_unit}", hk: "有{JP_FUNAME_11}{JP_FU_unit}", ja: "{JP_FUNAME_11}{JP_FU_unit}を加算する", en: "Add <span class='fan'>{JP_FUNAME_11}</span> {JP_FU_unit}" },
    rule_jp_opt_rinshan_no_fu: { cn: "无{JP_FUNAME_11}{JP_FU_unit}", tw: "無{JP_FUNAME_11}{JP_FU_unit}", hk: "冇{JP_FUNAME_11}{JP_FU_unit}", ja: "{JP_FUNAME_11}{JP_FU_unit}を認めない", en: "Omit <span class='fan'>{JP_FUNAME_11}</span> {JP_FU_unit}" },

    rule_jp_r6_label: { cn: "{JP_FAN_unit}缚", tw: "{JP_FAN_unit}縛", hk: "{JP_FAN_unit}縛", ja: "{JP_FAN_unit}縛り", en: "{JP_FAN_unit} Limit" },
    rule_jp_opt_fan_limit: { cn: "{JP_FAN_unit}缚", tw: "{JP_FAN_unit}縛", hk: "{JP_FAN_unit}縛", ja: "{JP_FAN_unit}縛り", en: " {JP_FAN_unit} Limit" },
    rule_jp_opt_yakuman_limit: { cn: "{yakuman}缚", tw: "{yakuman}縛", hk: "{yakuman}縛", ja: "{yakuman}縛り", en: "{yakuman} Limit" },
    rule_jp_opt_chiitoi_limit: { cn: "{JP_YAKUNAME_17}缚", tw: "{JP_YAKUNAME_17}縛", hk: "{JP_YAKUNAME_17}縛", ja: "{JP_YAKUNAME_17}縛り", en: "<span class='fan'>{JP_YAKUNAME_17}</span> Limit" },
    rule_jp_opt_incl_omote_dora: { cn: "包含{JP_YAKUNAME_96_EX}", tw: "包含{JP_YAKUNAME_96_EX}", hk: "包含{JP_YAKUNAME_96_EX}", ja: "{JP_YAKUNAME_96_EX}を含める", en: "<span class='fan'>{JP_YAKUNAME_96_EX}</span> Included" },
    rule_jp_opt_incl_ippatsu: { cn: "包含{JP_YAKUNAME_3}", tw: "包含{JP_YAKUNAME_3}", hk: "包含{JP_YAKUNAME_3}", ja: "{JP_YAKUNAME_3}を含める", en: "<span class='fan'>{JP_YAKUNAME_3}</span> Included" },
    rule_jp_opt_incl_ippatsu_title: { cn: "雀魂{rule_jp_r6_label}模式采用。", tw: "雀魂{rule_jp_r6_label}模式採用。", hk: "雀魂{rule_jp_r6_label}模式採用。", ja: "雀魂の{rule_jp_r6_label}モードでは適用される。", en: "Used in MahjongSoul {rule_jp_r6_label} Mode." },

    rule_jp_r7_label: { cn: "{player_3}麻将", tw: "{player_3}麻將", hk: "{player_3}麻雀", ja: "{player_3}麻雀", en: "{player_3} Mahjong" },
    rule_jp_opt_tsumo_loss: { cn: "{ui_draw}损", tw: "{ui_draw}損", hk: "{ui_draw}損", ja: "{ui_draw}損", en: "{JP_FUNAME_11} Loss" },
    rule_jp_opt_tsumo_loss_title: {
        cn: "{JP_FUNAME_11}时按{player_4}麻将规则支付，{card_wind_30}家不支付。",
        tw: "{JP_FUNAME_11}時按{player_4}麻將規則支付，{card_wind_30}家不支付。",
        hk: "{JP_FUNAME_11}嗰陣按{player_4}麻雀規則支付，{card_wind_30}家唔支付。",
        ja: "{JP_FUNAME_11}時は{player_4}麻雀の基準で支払い、{card_wind_30}家の分は支払われない。",
        en: "On a {JP_FUNAME_11:lower}, payments follow {player_4:lower} rules, with {card_wind_30}'s share omitted."
    },
    rule_jp_opt_north_half: { cn: "{card_wind_30}家折半", tw: "{card_wind_30}家折半", hk: "{card_wind_30}家折半", ja: "{card_wind_30}家折半", en: "{card_wind_30} Half-Split" },
    rule_jp_opt_north_half_title: {
        cn: "{JP_FUNAME_11}时先按{player_4}麻将规则支付，之后两家各自再支付{card_wind_30}家应付点数的一半。雀魂无{rule_jp_opt_tsumo_loss}模式采用。",
        tw: "{JP_FUNAME_11}時先按{player_4}麻將規則支付，之後兩家各自再支付{card_wind_30}家應付分數的一半。雀魂無{rule_jp_opt_tsumo_loss}模式採用。",
        hk: "{JP_FUNAME_11}嗰陣先按{player_4}麻雀規則支付，之後兩家各自再支付{card_wind_30}家應付分數嘅一半。雀魂無{rule_jp_opt_tsumo_loss}模式採用。",
        ja: "{JP_FUNAME_11}時はまず{player_4}麻雀の基準で支払い、その後各自が{card_wind_30}家の支払額の半分を追加で支払う。雀魂の{rule_jp_opt_tsumo_loss}無効のモードでは適用される。",
        en: "On a {JP_FUNAME_11:lower}, each opponent first pays according to {player_4:lower} rules, then additionally pays half of {card_wind_30}'s share. Used in MahjongSoul {rule_jp_opt_tsumo_loss} Disabled Mode."
    },
    rule_jp_opt_north_dealer: { cn: "{card_wind_30}家{dealer}付", tw: "{card_wind_30}家{dealer}付", hk: "{card_wind_30}家{dealer}付", ja: "{card_wind_30}家{dealer}払い", en: "{card_wind_30} {dealer}-Cover" },
    rule_jp_opt_north_dealer_title: {
        cn: "{JP_FUNAME_11}时先按{player_4}麻将规则支付，之后：若{dealer}{JP_FUNAME_11}则两家各自再支付{card_wind_30}家应付点数的一半；若{non_dealer}{JP_FUNAME_11}则{dealer}再支付{card_wind_30}家的应付点数。",
        tw: "{JP_FUNAME_11}時先按{player_4}麻將規則支付，之後：若{dealer}{JP_FUNAME_11}則兩家各自再支付{card_wind_30}家應付分數的一半；若{non_dealer}{JP_FUNAME_11}則{dealer}再支付{card_wind_30}家的應付分數。",
        hk: "{JP_FUNAME_11}嗰陣先按{player_4}麻雀規則支付，之後：如果{dealer}{JP_FUNAME_11}，兩家各自再支付{card_wind_30}家應付分數嘅一半；如果{non_dealer}{JP_FUNAME_11}，{dealer}再支付{card_wind_30}家嘅應付分數。",
        ja: "{JP_FUNAME_11}時はまず{player_4}麻雀の基準で支払い、さらに{dealer}の{JP_FUNAME_11}時は各自が{card_wind_30}家の支払額の半分を、{non_dealer}の{JP_FUNAME_11}時は{dealer}が{card_wind_30}家の支払額の全額を追加で支払う。",
        en: "On a {JP_FUNAME_11:lower}, each opponent first pays according to {player_4:lower} rules; additionally, each pays half of {card_wind_30}'s share on a {dealer:lower} {JP_FUNAME_11:lower}, or the {dealer:lower} pays all of {card_wind_30}'s share on a {non_dealer:lower} {JP_FUNAME_11:lower}."
    },
    rule_jp_opt_half_pay: { cn: "折半支付", tw: "折半支付", hk: "折半支付", ja: "折半払い", en: "1:1 of Total" },
    rule_jp_opt_half_pay_title: {
        cn: "{dealer}{JP_FUNAME_11}时两家各支付 3 倍{base_value}。{non_dealer}{JP_FUNAME_11}时两家各支付 2 倍{base_value}。",
        tw: "{dealer}{JP_FUNAME_11}時兩家各支付 3 倍{base_value}。{non_dealer}{JP_FUNAME_11}時兩家各支付 2 倍{base_value}。",
        hk: "{dealer}{JP_FUNAME_11}嗰陣兩家各支付 3 倍{base_value}。{non_dealer}{JP_FUNAME_11}嗰陣兩家各支付 2 倍{base_value}。",
        ja: "{dealer}の{JP_FUNAME_11}時は各自が{base_value}の 3 倍を支払う。{non_dealer}の{JP_FUNAME_11}時は各自が{base_value}の 2 倍を支払う。",
        en: "Each opponent pays 3× {base_value:lower} on a {dealer:lower} {JP_FUNAME_11:lower}, or 2× {base_value:lower} on a {non_dealer:lower} {JP_FUNAME_11:lower}."
    },
    rule_jp_opt_21_pay: { cn: "幺二比例支付", tw: "么二比例支付", hk: "幺二比例支付", ja: "么二比例払い", en: "2:1 of Total" },
    rule_jp_opt_21_pay_title: {
        cn: "{dealer}{JP_FUNAME_11}时两家各支付 3 倍{base_value}。{non_dealer}{JP_FUNAME_11}时{dealer}支付 8/3 倍{base_value}，{non_dealer}支付 4/3 倍{base_value}。",
        tw: "{dealer}{JP_FUNAME_11}時兩家各支付 3 倍{base_value}。{non_dealer}{JP_FUNAME_11}時{dealer}支付 8/3 倍{base_value}，{non_dealer}支付 4/3 倍{base_value}。",
        hk: "{dealer}{JP_FUNAME_11}嗰陣兩家各支付 3 倍{base_value}。{non_dealer}{JP_FUNAME_11}嗰陣{dealer}支付 8/3 倍{base_value}，{non_dealer}支付 4/3 倍{base_value}。",
        ja: "{dealer}の{JP_FUNAME_11}時は各自が{base_value}の 3 倍を支払う。{non_dealer}の{JP_FUNAME_11}時は{dealer}が{base_value}の 8/3 倍、{non_dealer}が 4/3 倍を支払う。",
        en: "On a {dealer:lower} {JP_FUNAME_11:lower}, each opponent pays 3× {base_value:lower}. On a {non_dealer:lower} {JP_FUNAME_11:lower}, the {dealer:lower} pays 8/3× {base_value:lower} and the {non_dealer:lower} pays 4/3× {base_value:lower}."
    },
    rule_jp_opt_31_pay: { cn: "幺三支付", tw: "么三支付", hk: "幺三支付", ja: "么三払い", en: "3:1 of Total" },
    rule_jp_opt_31_pay_title: {
        cn: "{dealer}{JP_FUNAME_11}时两家各支付 3 倍{base_value}。{non_dealer}{JP_FUNAME_11}时{dealer}支付 3 倍{base_value}，{non_dealer}支付 1 倍{base_value}。",
        tw: "{dealer}{JP_FUNAME_11}時兩家各支付 3 倍{base_value}。{non_dealer}{JP_FUNAME_11}時{dealer}支付 3 倍{base_value}，{non_dealer}支付 1 倍{base_value}。",
        hk: "{dealer}{JP_FUNAME_11}嗰陣兩家各支付 3 倍{base_value}。{non_dealer}{JP_FUNAME_11}嗰陣{dealer}支付 3 倍{base_value}，{non_dealer}支付 1 倍{base_value}。",
        ja: "{dealer}の{JP_FUNAME_11}時は各自が{base_value}の 3 倍を支払う。{non_dealer}の{JP_FUNAME_11}時は{dealer}が{base_value}の 3 倍、{non_dealer}が 1 倍を支払う。",
        en: "On a {dealer:lower} {JP_FUNAME_11:lower}, each opponent pays 3× {base_value:lower}. On a {non_dealer:lower} {JP_FUNAME_11:lower}, the {dealer:lower} pays 3× {base_value:lower} and the {non_dealer:lower} pays 1× {base_value:lower}."
    },
    rule_jp_opt_tsumo_ron_loss: { cn: "{ui_draw}{ui_ron}损", tw: "{ui_draw}{ui_ron}損", hk: "{ui_draw}{ui_ron}損", ja: "{ui_draw}損・{ui_ron}損", en: "{JP_FUNAME_11} and Discard Loss" },
    rule_jp_opt_tsumo_ron_loss_title: {
        cn: "{JP_FUNAME_11}时按{player_4}麻将规则支付，{card_wind_30}家不支付。{ui_ron}时{dealer}收取 4 倍{base_value}，{non_dealer}收取 3 倍{base_value}。",
        tw: "{JP_FUNAME_11}時按{player_4}麻將規則支付，{card_wind_30}家不支付。{ui_ron}時{dealer}收取 4 倍{base_value}，{non_dealer}收取 3 倍{base_value}。",
        hk: "{JP_FUNAME_11}嗰陣按{player_4}麻雀規則支付，{card_wind_30}家唔支付。{ui_ron}嗰陣{dealer}收取 4 倍{base_value}，{non_dealer}收取 3 倍{base_value}。",
        ja: "{JP_FUNAME_11}時は{player_4}麻雀の基準で支払い、{card_wind_30}家の分は支払われない。{ui_ron}時は{dealer}が{base_value}の 4 倍、{non_dealer}が 3 倍を受け取る。",
        en: "On a {JP_FUNAME_11:lower}, payments follow {player_4:lower} rules, with {card_wind_30}'s share omitted. When winning by {ui_ron:lower}, the {dealer:lower} receives 4× {base_value:lower} and a {non_dealer:lower} receives 3× {base_value:lower}."
    },
    rule_jp_opt_mj3_pay: { cn: "幺二比例(MJ3)", tw: "么二比例(MJ3)", hk: "幺二比例(MJ3)", ja: "么二比例(MJ3)", en: "2:1 of Total (MJ3)" },
    rule_jp_opt_mj3_pay_title: {
        cn: "{dealer}{JP_FUNAME_11}时两家各支付 3 倍{base_value}。{non_dealer}{JP_FUNAME_11}时{dealer}支付{player_4}麻将{ui_ron}点数的 2/3，{non_dealer}支付 1/3。",
        tw: "{dealer}{JP_FUNAME_11}時兩家各支付 3 倍{base_value}。{non_dealer}{JP_FUNAME_11}時{dealer}支付{player_4}麻將{ui_ron}分數的 2/3，{non_dealer}支付 1/3。",
        hk: "{dealer}{JP_FUNAME_11}嗰陣兩家各支付 3 倍{base_value}。{non_dealer}{JP_FUNAME_11}嗰陣{dealer}支付{player_4}麻雀{ui_ron}分數嘅 2/3，{non_dealer}支付 1/3。",
        ja: "{dealer}の{JP_FUNAME_11}時は各自が{base_value}の 3 倍を支払う。{non_dealer}の{JP_FUNAME_11}時は{dealer}が{player_4}麻雀の{ui_ron}点数の 2/3、{non_dealer}が 1/3 を支払う。",
        en: "On a {dealer:lower} {JP_FUNAME_11:lower}, each opponent pays 3× {base_value:lower}. On a {non_dealer:lower} {JP_FUNAME_11:lower}, the {dealer:lower} pays 2/3 and the {non_dealer:lower} pays 1/3 of the {player_4:lower} discard-win {rule_jp_cap_pt_unit}."
    },
    rule_jp_opt_35_pay: { cn: "三五支付", tw: "三五支付", hk: "三五支付", ja: "三五払い", en: "5:3 of Total" },
    rule_jp_opt_35_pay_title: {
        cn: "{dealer}{JP_FUNAME_11}时两家各支付 3 倍{base_value}。{non_dealer}{JP_FUNAME_11}时{dealer}支付 2.5 倍{base_value}，{non_dealer}支付 1.5 倍{base_value}。",
        tw: "{dealer}{JP_FUNAME_11}時兩家各支付 3 倍{base_value}。{non_dealer}{JP_FUNAME_11}時{dealer}支付 2.5 倍{base_value}，{non_dealer}支付 1.5 倍{base_value}。",
        hk: "{dealer}{JP_FUNAME_11}嗰陣兩家各支付 3 倍{base_value}。{non_dealer}{JP_FUNAME_11}嗰陣{dealer}支付 2.5 倍{base_value}，{non_dealer}支付 1.5 倍{base_value}。",
        ja: "{dealer}の{JP_FUNAME_11}時は各自が{base_value}の 3 倍を支払う。{non_dealer}の{JP_FUNAME_11}時は{dealer}が{base_value}の 2.5 倍、{non_dealer}が 1.5 倍を支払う。",
        en: "On a {dealer:lower} {JP_FUNAME_11:lower}, each opponent pays 3× {base_value:lower}. On a {non_dealer:lower} {JP_FUNAME_11:lower}, the {dealer:lower} pays 2.5× {base_value:lower} and the {non_dealer:lower} pays 1.5× {base_value:lower}."
    },
    rule_jp_opt_1000_fu: { cn: "千点加符", tw: "千點加符", hk: "千點加符", ja: "千点加符", en: "1000 {JP_FUNAME_11} Bonus" },
    rule_jp_opt_1000_fu_title: {
        cn: "{JP_FUNAME_11}时两家各自额外支付 1000 {rule_jp_cap_pt_unit}。",
        tw: "{JP_FUNAME_11}時兩家各自額外支付 1000 {rule_jp_cap_pt_unit}。",
        hk: "{JP_FUNAME_11}嗰陣兩家各自額外支付 1000 {rule_jp_cap_pt_unit}。",
        ja: "{JP_FUNAME_11}時、各自が追加で 1000 {rule_jp_cap_pt_unit}を支払う。",
        en: "On a {JP_FUNAME_11:lower}, each opponent pays an extra 1000 {rule_jp_cap_pt_unit}."
    },

    rule_jp_r8_title: {
        cn: "「{ui_ron}」和「{ui_first_turn}」同时选择时算作{JP_YAKUNAME_30}。由于{JP_YAKUNAME_30}的定义有差异，是否符合「{ui_first_turn}」请自行根据规则判断。",
        tw: "「{ui_ron}」和「{ui_first_turn}」同時選擇時算作{JP_YAKUNAME_30}。由於{JP_YAKUNAME_30}的定義有差異，是否符合「{ui_first_turn}」請自行根據規則判斷。",
        hk: "「{ui_ron}」同「{ui_first_turn}」同時揀嗰陣算做{JP_YAKUNAME_30}。由於{JP_YAKUNAME_30}嘅定義有差異，係咪符合「{ui_first_turn}」請自行根據規則判斷。",
        ja: "「{ui_ron}」と「{ui_first_turn}」の両方が選択されている場合に{JP_YAKUNAME_30}として計算します。{JP_YAKUNAME_30}の定義には揺れがあるため、「{ui_first_turn}」に該当するかは採用ルールに応じて利用者ご自身で判断してください。",
        en: "<span class='fan'>{JP_YAKUNAME_30}</span> will be counted when both <i>{ui_ron}</i> and <i>{ui_first_turn}</i> are selected. Since the definition of <span class='fan'>{JP_YAKUNAME_30}</span> varies, whether it qualifies as <i>{ui_first_turn}</i> should be determined by the user according to the rules being applied."
    },
    rule_jp_opt_renhou_indep: { cn: "不与通常役复合", tw: "不與通常役複合", hk: "唔同通常役複合", ja: "通常役と複合しない", en: "Calculate Independently" },
    rule_jp_opt_renhou_indep_title: { cn: "联盟规则、EMA规则采用。", tw: "聯盟規則、EMA規則採用。", hk: "聯盟規則、EMA規則採用。", ja: "連盟ルール・EMAルールでは適用される。", en: "Used in JPML Rules and EMA Rules." },
    rule_jp_opt_chiitoi_indep: { cn: "不与其他役复合", tw: "不與其他役複合", hk: "唔同其他役複合", ja: "他の役と複合しない", en: "Does Not Combine with Other Yaku" },
    rule_jp_opt_chiitoi_indep_title: {
        cn: "{rule_name_jp_jmf_1948}采用。开启后，{JP_YAKUNAME_17}不与其他通常役及状况役复合（专属{JP_YAKUNAME_17}役与{yakuman}状况役除外）。",
        tw: "{rule_name_jp_jmf_1948}採用。開啟後，{JP_YAKUNAME_17}不與其他通常役及狀況役複合（專屬{JP_YAKUNAME_17}役與{yakuman}狀況役除外）。",
        hk: "{rule_name_jp_jmf_1948}採用。開啟後，{JP_YAKUNAME_17}唔同其他通常役同埋狀況役複合（專屬{JP_YAKUNAME_17}役同{yakuman}狀況役除外）。",
        ja: "{rule_name_jp_jmf_1948}で採用。有効時は{JP_YAKUNAME_17}に他の通常役・状況役が複合しません（{JP_YAKUNAME_17}専用役・{yakuman}状況役を除く）。",
        en: "Used in {rule_name_jp_jmf_1948}. When enabled, <span class='fan'>{JP_YAKUNAME_17}</span> does not combine with other regular or situational yaku (excluding dedicated <span class='fan'>{JP_YAKUNAME_17}</span> yaku and situational {yakuman})."
    },

    rule_jp_opt_seat_wind_ban: { cn: "{jp_seat_wind}刻禁止", tw: "{jp_seat_wind}刻禁止", hk: "{jp_seat_wind}刻禁止", ja: "{jp_seat_wind}刻不可", en: "<span class='fan'>{JP_YAKUNAME_6}</span> Disallowed" },
    rule_jp_opt_seat_wind_ban_title: { cn: "显示为{JP_YAKUNAME_70_EX}。", tw: "顯示為「{JP_YAKUNAME_70_EX}」。", hk: "顯示做「{JP_YAKUNAME_70_EX}」。", ja: "{JP_YAKUNAME_70_EX}として表示されます。", en: "Regarded as <span class='fan'>{JP_YAKUNAME_70_EX}</span>." },
    rule_jp_opt_prev_wind_ban: { cn: "{jp_prevailing_wind}刻禁止", tw: "{jp_prevailing_wind}刻禁止", hk: "{jp_prevailing_wind}刻禁止", ja: "{jp_prevailing_wind}刻不可", en: "<span class='fan'>{JP_YAKUNAME_5}</span> Disallowed" },
    rule_jp_opt_dealer_only: { cn: "仅限{dealer}", tw: "僅限{dealer}", hk: "只限{dealer}", ja: "{dealer}限定", en: "{dealer} Only" },

    rule_jp_opt_chiitoi_ban: { cn: "{JP_YAKUNAME_17}禁止", tw: "{JP_YAKUNAME_17}禁止", hk: "{JP_YAKUNAME_17}禁止", ja: "{JP_YAKUNAME_17}不可", en: "<span class='fan'>{JP_YAKUNAME_17}</span> Disallowed" },
    rule_jp_opt_toitoi_only: { cn: "仅限{JP_YAKUNAME_18}", tw: "僅限{JP_YAKUNAME_18}", hk: "只限{JP_YAKUNAME_18}", ja: "{JP_YAKUNAME_18}限定", en: "<span class='fan'>{JP_YAKUNAME_18}</span> Required" },
    rule_jp_opt_seat_pair_only: { cn: "仅限{jp_seat_wind}牌雀头", tw: "僅限{jp_seat_wind}牌雀頭", hk: "只限{jp_seat_wind}牌將眼", ja: "{jp_seat_wind}牌雀頭限定", en: "<span class='fan'>{JP_FUNAME_13}</span> Required" },

    rule_jp_opt_18_0: { cn: "(无发){JP_YAKUNAME_44}", tw: "(無發){JP_YAKUNAME_44}", hk: "(無發){JP_YAKUNAME_44}", ja: "(発無し){JP_YAKUNAME_44}", en: "<span class=\"fan\">{JP_YAKUNAME_44} (without Dragon)</span>" },
    rule_jp_opt_18_1: { cn: "{JP_YAKUNAME_4}{JP_YAKUNAME_31}", tw: "{JP_YAKUNAME_4}{JP_YAKUNAME_31}", hk: "{JP_YAKUNAME_4}{JP_YAKUNAME_31}", ja: "{JP_YAKUNAME_4}・{JP_YAKUNAME_31}", en: "<span class='fan'>{JP_YAKUNAME_31}</span> + <span class='fan'>{JP_YAKUNAME_4}</span>" },
    rule_jp_opt_59_1: { cn: "复合去底", tw: "複合去底", hk: "複合去底", ja: "ベース抜き複合", en: "Combine without Base" },
    rule_jp_opt_59_2: { cn: "复合带底", tw: "複合帶底", hk: "複合帶底", ja: "ベース込み複合", en: "Combine with Base" },

    rule_jp_opt_allow_man: { cn: "允许{suit_m}", tw: "允許{suit_m}", hk: "准許{suit_m}", ja: "{suit_m}を認める", en: "Allow {suit_m}" },
    rule_jp_opt_allow_pin: { cn: "允许{suit_p}", tw: "允許{suit_p}", hk: "准許{suit_p}", ja: "{suit_p}を認める", en: "Allow {suit_p}" },
    rule_jp_opt_allow_sou: { cn: "允许{suit_s}", tw: "允許{suit_s}", hk: "准許{suit_s}", ja: "{suit_s}を認める", en: "Allow {suit_s}" },
    rule_jp_opt_need_honitsu: { cn: "{JP_YAKUNAME_28}必要", tw: "{JP_YAKUNAME_28}必要", hk: "{JP_YAKUNAME_28}必要", ja: "{JP_YAKUNAME_28}必要", en: "<span class='fan'>{JP_YAKUNAME_28}</span> Required" },
    rule_jp_opt_need_chinitsu: { cn: "{JP_YAKUNAME_31}必要", tw: "{JP_YAKUNAME_31}必要", hk: "{JP_YAKUNAME_31}必要", ja: "{JP_YAKUNAME_31}必要", en: "<span class='fan'>{JP_YAKUNAME_31}</span> Required" },

    rule_jp_r25_label: { cn: "跳{JP_FU_unit}", tw: "跳{JP_FU_unit}", hk: "跳{JP_FU_unit}", ja: "{JP_FU_unit}跳ね", en: "{JP_FU_unit} Jumping" },
    rule_jp_opt_round_ten: { cn: "十位四舍六入", tw: "十位四捨六入", hk: "十位四捨六入", ja: "10 単位で四捨六入", en: "Round to the nearest ten" },
    rule_jp_r27_label: { cn: "支付点数", tw: "支付分數", hk: "支付分數", ja: "負担額", en: "Scores Payment" },
    rule_jp_r28_label: { cn: "{rule_fan_furo}{JP_YAKUNAME_10}型", tw: "{rule_fan_furo}{JP_YAKUNAME_10}型", hk: "{rule_fan_furo}{JP_YAKUNAME_10}型", ja: "{rule_fan_furo}{JP_YAKUNAME_10}形", en: "{rule_fan_furo} <span class='fan'>{JP_YAKUNAME_10}</span> Shape" },
    rule_jp_opt_allow_20_fu: { cn: "允许 20 {JP_FU_unit}", tw: "允許 20 {JP_FU_unit}", hk: "准許 20 {JP_FU_unit}", ja: "20 {JP_FU_unit}できる", en: "Allow 20 {JP_FU_unit}" },

    // --- JP Mangan / Limit Settings ---
    rule_jp_cap_title: { cn: "{mangan}设置", tw: "{mangan}設定", hk: "{mangan}設定", ja: "{mangan}設定", en: "{mangan} Settings" },
    rule_jp_cap_base_han: { cn: "场底{JP_FAN_unit}", tw: "場底{JP_FAN_unit}", hk: "場底{JP_FAN_unit}", ja: "場ゾロ", en: "Base {JP_FAN_unit}" },
    rule_jp_cap_yakuman_han: { cn: "{yakuman}等价{JP_FAN_unit}数", tw: "{yakuman}等價{JP_FAN_unit}數", hk: "{yakuman}等價{JP_FAN_unit}數", ja: "{yakuman}換算{JP_FAN_unit}数", en: "{yakuman} Equivalent {JP_FAN_unit}" },
    rule_jp_cap_col_tier: { cn: "档位", tw: "檔位", hk: "級別", ja: "段階", en: "Limit" },
    rule_jp_cap_col_han: { cn: "{JP_FAN_unit}数", tw: "{JP_FAN_unit}數", hk: "{JP_FAN_unit}數", ja: "{JP_FAN_unit}数", en: "{JP_FAN_unit}" },
    rule_jp_cap_or: { cn: "或", tw: "或", hk: "或", ja: "または", en: "or" },
    rule_jp_cap_col_out: { cn: "→ {base_value}", tw: "→ {base_value}", hk: "→ {base_value}", ja: "→ {base_value}", en: "→ {base_value}" },
    rule_jp_cap_col_ko: { cn: "{non_dealer}{ui_ron}", tw: "{non_dealer}{ui_ron}", hk: "{non_dealer}{ui_ron}", ja: "{non_dealer}{ui_ron}", en: "Non-D. {ui_ron}" },
    rule_jp_cap_col_oya: { cn: "{dealer}{ui_ron}", tw: "{dealer}{ui_ron}", hk: "{dealer}{ui_ron}", ja: "{dealer}{ui_ron}", en: "{dealer} {ui_ron}" },
    rule_jp_cap_pt_unit: { cn: "点", tw: "分", hk: "分", ja: "点", en: "points" },

    // --- SC Settings ---
    rule_sc_opt_tsumo_base: { cn: "{SC_FAN_NAME_16}加底", tw: "{SC_FAN_NAME_16}加底", hk: "{SC_FAN_NAME_16}加底", ja: "符増し", en: "<span class='fan'>{SC_FAN_NAME_16}</span> with {base_value}" },
    rule_sc_opt_tsumo_double: { cn: "{SC_FAN_NAME_16}加倍", tw: "{SC_FAN_NAME_16}加倍", hk: "{SC_FAN_NAME_16}加倍", ja: "飜増し", en: "<span class='fan'>{SC_FAN_NAME_16}</span> with Double" },
    rule_sc_opt_tsumo_none: { cn: "{SC_FAN_NAME_16}不加", tw: "{SC_FAN_NAME_16}不加", hk: "{SC_FAN_NAME_16}唔加", ja: "増しなし", en: "<span class='fan'>{SC_FAN_NAME_16}</span> with no Bonus" },
    rule_sc_max_fan_pre: { cn: "", tw: "", hk: "", ja: "", en: "{SC_max_fan} " },
    rule_sc_max_fan_suf: { cn: "{SC_FAN_unit}{SC_max_fan}", tw: "{SC_FAN_unit}{SC_max_fan}", hk: "{SC_FAN_unit}{SC_max_fan}", ja: "{SC_FAN_unit}{SC_max_fan}", en: " {SC_FAN_unit}" },
    rule_sc_linear_pre: { cn: "{SC_max_fan}后每{SC_FAN_unit}", tw: "{SC_max_fan}後每{SC_FAN_unit}", hk: "{SC_max_fan}後每{SC_FAN_unit}", ja: "{SC_max_fan}以降 1 {SC_FAN_unit}につき", en: "" },
    rule_sc_linear_suf: { cn: "分", tw: "分", hk: "分", ja: "符加算", en: " Points per Double after {SC_max_fan}" },
    rule_sc_opt_1: { cn: "{SC_FAN_ADJ_2}{SC_FAN_ADJ_5}", tw: "{SC_FAN_ADJ_2}{SC_FAN_ADJ_5}", hk: "{SC_FAN_ADJ_2}{SC_FAN_ADJ_5}", ja: "{SC_FAN_ADJ_2}{SC_FAN_ADJ_5}", en: "<span class='fan'>{SC_FAN_ADJ_2}</span> <span class='fan'>{SC_FAN_ADJ_5}</span>" },
    rule_sc_opt_2: { cn: "{SC_FAN_ADJ_2}{SC_FAN_ADJ_4}", tw: "{SC_FAN_ADJ_2}{SC_FAN_ADJ_4}", hk: "{SC_FAN_ADJ_2}{SC_FAN_ADJ_4}", ja: "{SC_FAN_ADJ_2}{SC_FAN_ADJ_4}", en: "<span class='fan'>{SC_FAN_ADJ_2}</span> <span class='fan'>{SC_FAN_ADJ_4}</span>" },
    rule_sc_opt_3: { cn: "{SC_FAN_ADJ_2}{SC_FAN_NAME_6}", tw: "{SC_FAN_ADJ_2}{SC_FAN_NAME_6}", hk: "{SC_FAN_ADJ_2}{SC_FAN_NAME_6}", ja: "{SC_FAN_ADJ_2}{SC_FAN_NAME_6}", en: "<span class='fan'>{SC_FAN_ADJ_2}</span> <span class='fan'>{SC_FAN_NAME_6}</span>" },
    rule_sc_opt_5: { cn: "{SC_FAN_ADJ_3}{SC_FAN_ADJ_4}", tw: "{SC_FAN_ADJ_3}{SC_FAN_ADJ_4}", hk: "{SC_FAN_ADJ_3}{SC_FAN_ADJ_4}", ja: "{SC_FAN_ADJ_3}{SC_FAN_ADJ_4}", en: "<span class='fan'>{SC_FAN_ADJ_3}</span> <span class='fan'>{SC_FAN_ADJ_4}</span>" },
    rule_sc_opt_14: { cn: "复合{SC_FAN_NAME_4}", tw: "複合{SC_FAN_NAME_4}", hk: "複合{SC_FAN_NAME_4}", ja: "{SC_FAN_NAME_4}にも加算する", en: "Add to <span class='fan'>{SC_FAN_NAME_4}</span>" },
    rule_sc_opt_10: { cn: "复合{SC_FAN_NAME_2}", tw: "複合{SC_FAN_NAME_2}", hk: "複合{SC_FAN_NAME_2}", ja: "{SC_FAN_NAME_2}にも加算する", en: "Add to <span class='fan'>{SC_FAN_NAME_2}</span>" },
    rule_sc_r8_label: { cn: "死听", tw: "死聽", hk: "死叫", ja: "死聴", en: "Dead Wait" },
    rule_sc_opt_13_1: { cn: "{rule_sc_r8_label}算{ready}", tw: "{rule_sc_r8_label}算{ready}", hk: "{rule_sc_r8_label}算{ready}", ja: "{rule_sc_r8_label}は{ready}", en: "{rule_sc_r8_label} as {ready}" },
    rule_sc_opt_13_0: { cn: "{rule_sc_r8_label}不算{ready}", tw: "{rule_sc_r8_label}不算{ready}", hk: "{rule_sc_r8_label}唔算{ready}", ja: "{rule_sc_r8_label}は不聴", en: "{rule_sc_r8_label} as Unready" },

    // --- TW Settings ---
    rule_tw_r4_label: {
        cn: "{TW_FAN_NAME_4}复合",
        tw: "{TW_FAN_NAME_4}複合",
        hk: "{TW_FAN_NAME_4}複合",
        ja: "{TW_FAN_NAME_4}の複合",
        en: "<span class='fan'>{TW_FAN_NAME_4}</span> with"
    },
    rule_tw_r2_label: {
        cn: "{TW_FAN_NAME_5}复合",
        tw: "{TW_FAN_NAME_5}複合",
        hk: "{TW_FAN_NAME_5}複合",
        ja: "{TW_FAN_NAME_5}の複合",
        en: "<span class='fan'>{TW_FAN_NAME_5}</span> with"
    },
    rule_tw_r3_label: {
        cn: "{TW_FAN_NAME_6}复合",
        tw: "{TW_FAN_NAME_6}複合",
        hk: "{TW_FAN_NAME_6}複合",
        ja: "{TW_FAN_NAME_6}の複合",
        en: "<span class='fan'>{TW_FAN_NAME_6}</span> with"
    },
    rule_tw_grp_melded: {
        cn: "{TW_FAN_NAME_18}{slash}{TW_FAN_NAME_13}",
        tw: "{TW_FAN_NAME_18}{slash}{TW_FAN_NAME_13}",
        hk: "{TW_FAN_NAME_18}{slash}{TW_FAN_NAME_13}",
        ja: "{TW_FAN_NAME_18}・{TW_FAN_NAME_13}",
        en: "<span class='fan'>{TW_FAN_NAME_18}</span> / <span class='fan'>{TW_FAN_NAME_13}</span>"
    },
    rule_tw_grp_tendi: {
        cn: "{TW_FAN_NAME_26}{slash}{TW_FAN_NAME_21}",
        tw: "{TW_FAN_NAME_26}{slash}{TW_FAN_NAME_21}",
        hk: "{TW_FAN_NAME_26}{slash}{TW_FAN_NAME_21}",
        ja: "{TW_FAN_NAME_26}・{TW_FAN_NAME_21}",
        en: "<span class='fan'>{TW_FAN_NAME_26}</span> / <span class='fan'>{TW_FAN_NAME_21}</span>"
    },
    rule_tw_opt_0: {
        cn: "复合{TW_FAN_NAME_28}{slash}{TW_FAN_NAME_23}",
        tw: "複合{TW_FAN_NAME_28}{slash}{TW_FAN_NAME_23}",
        hk: "複合{TW_FAN_NAME_28}{slash}{TW_FAN_NAME_23}",
        ja: "{TW_FAN_NAME_28}{slash}{TW_FAN_NAME_23}にも加算する",
        en: "Add to <span class='fan'>Big/Small Dragons</span>"
    },
    rule_tw_grp_wind: {
        cn: "风牌",
        tw: "風牌",
        hk: "風牌",
        ja: "風牌",
        en: "Wind Triplets"
    },
    rule_tw_opt_1: {
        cn: "复合{TW_FAN_NAME_29}",
        tw: "複合{TW_FAN_NAME_29}",
        hk: "複合{TW_FAN_NAME_29}",
        ja: "{TW_FAN_NAME_29}にも加算する",
        en: "Add to <span class='fan'>{TW_FAN_NAME_29}</span>"
    },
    rule_tw_opt_15: {
        cn: "复合{TW_FAN_NAME_36}",
        tw: "複合{TW_FAN_NAME_36}",
        hk: "複合{TW_FAN_NAME_36}",
        ja: "{TW_FAN_NAME_36}にも加算する",
        en: "Add to <span class='fan'>{TW_FAN_NAME_36}</span>"
    },
    rule_tw_opt_2: {
        cn: "复合{TW_FAN_NAME_19}",
        tw: "複合{TW_FAN_NAME_19}",
        hk: "複合{TW_FAN_NAME_19}",
        ja: "{TW_FAN_NAME_19}にも加算する",
        en: "Add to <span class='fan'>{TW_FAN_NAME_19}</span>"
    },
    rule_tw_opt_38: {
        cn: "复合{TW_FAN_NAME_32}",
        tw: "複合{TW_FAN_NAME_32}",
        hk: "複合{TW_FAN_NAME_32}",
        ja: "{TW_FAN_NAME_32}にも加算する",
        en: "Add to <span class='fan'>{TW_FAN_NAME_32}</span>"
    },
    rule_tw_opt_3: {
        cn: "另计{TW_FAN_NAME_12}",
        tw: "另計{TW_FAN_NAME_12}",
        hk: "另計{TW_FAN_NAME_12}",
        ja: "{TW_FAN_NAME_12}を加算する",
        en: "Add <span class='fan'>{TW_FAN_NAME_12}</span>"
    },
    rule_tw_opt_4: {
        cn: "另计{TW_FAN_NAME_22}",
        tw: "另計{TW_FAN_NAME_22}",
        hk: "另計{TW_FAN_NAME_22}",
        ja: "{TW_FAN_NAME_22}を加算する",
        en: "Add <span class='fan'>{TW_FAN_NAME_22}</span>"
    },
    rule_tw_r0_label: {
        cn: "假独",
        tw: "假獨",
        hk: "假獨",
        ja: "仮独",
        en: "Fake Single Gate"
    },
    rule_tw_opt_6_0: {
        cn: "不计{TW_FAN_NAME_12}",
        tw: "不計{TW_FAN_NAME_12}",
        hk: "唔計{TW_FAN_NAME_12}",
        ja: "{TW_FAN_NAME_12}を加算しない",
        en: "Omit <span class='fan'>{TW_FAN_NAME_12}</span>"
    },
    rule_tw_opt_6_2: {
        cn: "两面听时不计{TW_FAN_NAME_12}",
        tw: "兩面聽時不計{TW_FAN_NAME_12}",
        hk: "兩面叫嗰陣唔計{TW_FAN_NAME_12}",
        ja: "両面待ちの場合は{TW_FAN_NAME_12}を加算しない",
        en: "Omit <span class='fan'>{TW_FAN_NAME_12}</span> on two-sided wait"
    },
    rule_tw_opt_6_1: {
        cn: "可计{TW_FAN_NAME_12}",
        tw: "可計{TW_FAN_NAME_12}",
        hk: "可計{TW_FAN_NAME_12}",
        ja: "{TW_FAN_NAME_12}を加算できる",
        en: "Allow <span class='fan'>{TW_FAN_NAME_12}</span>"
    },
    rule_tw_opt_7: {
        cn: "允许复合{TW_FAN_NAME_4}",
        tw: "允許複合{TW_FAN_NAME_4}",
        hk: "容許複合{TW_FAN_NAME_4}",
        ja: "{TW_FAN_NAME_4}との複合を認める",
        en: "Allow <span class='fan'>{TW_FAN_NAME_4}</span>"
    },
    rule_tw_opt_8: {
        cn: "允许无{TW_FAN_unit}{suit_z}作将",
        tw: "允許無{TW_FAN_unit}{suit_z}作將",
        hk: "容許無{TW_FAN_unit}{suit_z}做將眼",
        ja: "役なし{suit_z}の雀頭を認める",
        en: "Allow non-scoring honor pair"
    },
    rule_tw_opt_9: {
        cn: "允许无{TW_FAN_unit}{flowers}",
        tw: "允許無{TW_FAN_unit}{flowers}",
        hk: "容許無{TW_FAN_unit}{flowers}",
        ja: "役なし{flowers}を認める",
        en: "Allow non-scoring {flowers:lower}"
    },
    rule_tw_opt_10_0: {
        cn: "禁止{rule_tw_r0_label}",
        tw: "禁止{rule_tw_r0_label}",
        hk: "禁止{rule_tw_r0_label}",
        ja: "{rule_tw_r0_label}禁止",
        en: "Disallow {rule_tw_r0_label}"
    },
    rule_tw_opt_10_1: {
        cn: "两面听时允许{rule_tw_r0_label}",
        tw: "兩面聽時允許{rule_tw_r0_label}",
        hk: "兩面叫嗰陣容許{rule_tw_r0_label}",
        ja: "両面待ち時は{rule_tw_r0_label}を認める",
        en: "Allow {rule_tw_r0_label} on two-sided wait"
    },
    rule_tw_opt_10_2: {
        cn: "允许{rule_tw_r0_label}",
        tw: "允許{rule_tw_r0_label}",
        hk: "容許{rule_tw_r0_label}",
        ja: "{rule_tw_r0_label}を認める",
        en: "Allow {rule_tw_r0_label}"
    },
    rule_tw_opt_27: {
        cn: "允许刻子{TW_FAN_unit}",
        tw: "允許刻子{TW_FAN_unit}",
        hk: "容許刻子{TW_FAN_unit}",
        ja: "刻子の役を認める",
        en: "Allow triplet {TW_FAN_unit:lower}"
    },
    rule_tw_opt_28: {
        cn: "允许重复对子",
        tw: "允許重複對子",
        hk: "容許重複對子",
        ja: "同一牌の対子重複を認める",
        en: "Allow duplicate pairs"
    },
    rule_tw_opt_29: {
        cn: "可复合{TW_FAN_NAME_16}",
        tw: "可複合{TW_FAN_NAME_16}",
        hk: "可複合{TW_FAN_NAME_16}",
        ja: "{TW_FAN_NAME_16}と複合できる",
        en: "Combine with <span class='fan'>{TW_FAN_NAME_16}</span>"
    },
    rule_tw_grp_any: {
        cn: "见花见字",
        tw: "見花見字",
        hk: "見花見字",
        ja: "見花見字",
        en: "Any Flower & Wind"
    },
    rule_tw_opt_34: {
        cn: "见花见台",
        tw: "見花見台",
        hk: "見花見台",
        ja: "任意{flowers}を加算",
        en: "Any flower scores"
    },
    rule_tw_opt_35: {
        cn: "见字见台",
        tw: "見字見台",
        hk: "見字見台",
        ja: "任意風刻を加算",
        en: "Any wind triplet scores"
    },
    rule_tw_opt_36: {
        cn: "允许花和",
        tw: "允許花胡",
        hk: "容許花糊",
        ja: "{flowers}のみでの{win}を認める",
        en: "Allow flower win"
    },
    rule_tw_opt_37: {
        cn: "允许非花和",
        tw: "允許非花胡",
        hk: "容許非花糊",
        ja: "手牌{win}時の加算を認める",
        en: "Allow non-flower win"
    },
    // --- Rule Comparison Table ---
    rule_jp_double_wind_label: {
        cn: "连风牌雀头",
        tw: "連風牌雀頭",
        hk: "連風牌將眼",
        ja: "連風牌雀頭",
        en: "Double Wind Pair"
    },
    rule_cmp_double_wind: {
        cn: "{rule_jp_double_wind_label}",
        tw: "{rule_jp_double_wind_label}",
        hk: "{rule_jp_double_wind_label}",
        ja: "{rule_jp_double_wind_label}",
        en: "{JP_FU_unit} of{auto_division}{rule_jp_double_wind_label}"
    },
    rule_cmp_fu4: { cn: "4 {JP_FU_unit}", tw: "4 {JP_FU_unit}", hk: "4 {JP_FU_unit}", ja: "4 {JP_FU_unit}", en: "4" },
    rule_cmp_fu2: { cn: "2 {JP_FU_unit}", tw: "2 {JP_FU_unit}", hk: "2 {JP_FU_unit}", ja: "2 {JP_FU_unit}", en: "2" },

    // --- Fan / Yaku Tables ---
    rule_fan_table_title: { cn: "番种表", tw: "台種表", hk: "番種表", ja: "役一覧", en: "Fan Table" },
    rule_yaku_table_title: { cn: "役种表", tw: "役種表", hk: "役種表", ja: "役一覧", en: "Yaku Table" },
    rule_fu_table_title: { cn: "{JP_FU_unit}数表", tw: "{JP_FU_unit}數表", hk: "{JP_FU_unit}數表", ja: "{JP_FU_unit}一覧", en: "{JP_FU_unit} Table" },
    rule_sc_fan_table_title: { cn: "{SC_FAN_unit}种表", tw: "{SC_FAN_unit}種表", hk: "{SC_FAN_unit}種表", ja: "役一覧", en: "{SC_FAN_unit} Table" },
    rule_sc_combo_table_title: { cn: "组合{SC_FAN_unit}种表", tw: "組合{SC_FAN_unit}種表", hk: "組合{SC_FAN_unit}種表", ja: "複合役一覧", en: "Combined {SC_FAN_unit} Table" },
    rule_tw_fan_table_title: { cn: "{TW_FAN_unit}种表", tw: "{TW_FAN_unit}種表", hk: "{TW_FAN_unit}種表", ja: "役一覧", en: "{TW_FAN_unit} Table" },
    rule_fan_def_label: { cn: "牌型定义", tw: "牌型定義", hk: "牌型定義", ja: "成立条件", en: "Definition" },
    rule_fan_example_label: { cn: "牌例", tw: "牌例", hk: "牌例", ja: "牌例", en: "Example" },
    rule_fan_menzen: { cn: "门前", tw: "門前", hk: "門前", ja: "門前", en: "Conc." },
    rule_fan_furo: { cn: "副露", tw: "副露", hk: "副露", ja: "副露", en: "Open" },
    rule_jp_yaku_neg_note: {
        cn: "注：负数表示{yakuman}倍数（如 -1 表示{yakuman}，-2 表示{times_2}{yakuman}）。",
        tw: "註：負數表示{yakuman}倍數（如 -1 表示{yakuman}，-2 表示{times_2}{yakuman}）。",
        hk: "註：負數代表{yakuman}倍數（例如 -1 代表{yakuman}，-2 代表{times_2}{yakuman}）。",
        ja: "※ 負の値は{yakuman}倍率を表します（例：-1 は{yakuman}、-2 は{times_2}{yakuman}）。",
        en: "Note: Negative values denote {yakuman} multiples (e.g. -1 for {yakuman}, -2 for {times_2}{yakuman})."
    },
    rule_fan_refresh: { cn: "换一组", tw: "換一組", hk: "換一組", ja: "更新", en: "Refresh" },
    rule_fan_calc: { cn: "进入主计算器计算", tw: "進入主計算機計算", hk: "進入主計算機計算", ja: "計算ツールで計算", en: "Open in Calculator" },
    rule_search_placeholder: { cn: "搜索名称、编号或定义...", tw: "搜尋名稱、編號或定義...", hk: "搜尋名稱、編號或者定義...", ja: "名称・番号・条件を検索...", en: "Search by name, #ID, or definition..." },
    rule_filter_all: { cn: "全部", tw: "全部", hk: "全部", ja: "すべて", en: "All" },
    rule_filter_nonzero: { cn: "大于 0", tw: "大於 0", hk: "大於 0", ja: "有効のみ", en: "> 0" },
    rule_filter_normal_yaku: { cn: "普通役", tw: "普通役", hk: "普通役", ja: "通常役", en: "Normal" },
    rule_filter_by_score: { cn: "按%s数筛选", tw: "依%s數篩選", hk: "按%s數篩選", ja: "%s数で絞り込み", en: "Filter by %s" },

    // --- Quick Start Unset Slot Warnings ---
    rule_unset_banner_msg: { cn: "当前{rule_quick_start}未指定 %d 项配置，已保留原值并以黄色标出。", tw: "目前所選{rule_quick_start}未指定 %d 個項目，已保留原值並以黃色標示。", hk: "目前揀嘅{rule_quick_start}未指定 %d 個項目，已經保留原值同埋用黃色標示。", ja: "この{rule_quick_start}では %d 項目が未指定のため、元の値を保持し黄色で強調表示しています。", en: "This {rule_quick_start} preset leaves %d settings unspecified; previous values are kept and highlighted." },
    rule_unset_dismiss: { cn: "关闭提示", tw: "關閉提示", hk: "關閉提示", ja: "メッセージを閉じる", en: "Dismiss notice" },

    // --- Rule Management Toolbar & Custom Slots ---
    rule_action_save: { cn: "保存配置", tw: "儲存設定", hk: "儲存設定", ja: "設定を保存", en: "Save" },
    rule_action_export: { cn: "导出规则", tw: "匯出規則", hk: "匯出規則", ja: "ルールを書き出す", en: "Export JSON" },
    rule_action_import: { cn: "导入规则", tw: "匯入規則", hk: "匯入規則", ja: "ルールを読み込む", en: "Import JSON" },
    rule_action_reset: { cn: "恢复默认", tw: "恢復預設", hk: "恢復預設", ja: "初期値に戻す", en: "Reset to Defaults" },
    rule_scope_label: { cn: "作用范围", tw: "作用範圍", hk: "作用範圍", ja: "対象範囲", en: "Scope" },
    rule_scope_single: { cn: "单一规则", tw: "單一規則", hk: "單一規則", ja: "現在のルールのみ", en: "Current Rule" },
    rule_scope_all: { cn: "全部规则", tw: "全部規則", hk: "全部規則", ja: "すべてのルール", en: "All Rules" },
    rule_custom_slots: { cn: "自定义规则", tw: "自訂規則", hk: "自訂規則", ja: "カスタムルール", en: "Custom Rules" },
    rule_custom_slot_prefix: { cn: "自定义规则", tw: "自訂規則", hk: "自訂規則", ja: "カスタム", en: "Custom" },
    rule_slot_prompt: { cn: "请输入自定义规则名称：", tw: "請輸入自訂規則名稱：", hk: "請輸入自訂規則名稱：", ja: "カスタムルール名を入力してください", en: "Enter a name for this custom rule:" },
    rule_slot_delete: { cn: "删除此规则", tw: "刪除此規則", hk: "刪除呢個規則", ja: "このルールを削除", en: "Delete rule" },
    rule_status_saved_single: { cn: "已保存为“%s”。", tw: "已儲存為「%s」。", hk: "已儲存做「%s」。", ja: "「%s」として保存しました。", en: "Saved as \"%s\"." },
    rule_status_saved_all: { cn: "已将全部规则保存为“%s”。", tw: "已將全部規則儲存為「%s」。", hk: "已將全部規則儲存做「%s」。", ja: "すべてのルールを「%s」として保存しました。", en: "Saved all rules as \"%s\"." },
    rule_status_slot_loaded: { cn: "已加载“%s”。", tw: "已載入「%s」。", hk: "已載入「%s」。", ja: "「%s」を読み込みました。", en: "Loaded \"%s\"." },
    rule_status_slot_deleted: { cn: "已删除“%s”。", tw: "已刪除「%s」。", hk: "已刪除「%s」。", ja: "「%s」を削除しました。", en: "Deleted \"%s\"." },
    rule_status_exported: { cn: "规则 JSON 已导出。", tw: "規則 JSON 已匯出。", hk: "規則 JSON 已匯出。", ja: "ルール設定を書き出しました。", en: "Rule settings exported." },
    rule_status_imported: { cn: "规则导入成功。", tw: "規則匯入成功。", hk: "規則匯入成功。", ja: "ルールを読み込みました。", en: "Rule settings imported." },
    rule_status_import_mismatch: { cn: "导入失败：文件规则类型与当前标签页不一致，请切换标签页或将“{rule_scope_label}”改为“{rule_scope_all}”。", tw: "匯入失敗：檔案規則類型與目前頁籤不一致，請切換頁籤或將「{rule_scope_label}」改為「{rule_scope_all}」。", hk: "匯入失敗：檔案規則類型同目前分頁唔一致，請切換分頁或者將「{rule_scope_label}」改做「{rule_scope_all}」。", ja: "読み込み失敗：ファイルのルール種別が現在のタブと一致しません。タブを切り替えるか「{rule_scope_label}」を「{rule_scope_all}」にしてください。", en: "Import failed: this file does not match the active rule tab. Switch tabs or set \"{rule_scope_label}\" to \"{rule_scope_all}\"." },
    rule_status_import_invalid: { cn: "导入失败：无效的规则 JSON 文件。", tw: "匯入失敗：無效的規則 JSON 檔案。", hk: "匯入失敗：無效嘅規則 JSON 檔案。", ja: "読み込み失敗：無効な JSON ファイルです。", en: "Import failed: invalid JSON file." },
    rule_status_reset_single: { cn: "已恢复当前规则默认设置。", tw: "已恢復目前規則的預設設定。", hk: "已恢復目前規則嘅預設設定。", ja: "現在のルールを初期値に戻しました。", en: "Current rule reset to defaults." },
    rule_status_reset_all: { cn: "已恢复全部规则默认设置。", tw: "已恢復全部規則的預設設定。", hk: "已恢復全部規則嘅預設設定。", ja: "すべてのルールを初期値に戻しました。", en: "All rules reset to defaults." }
};

Object.assign(loc_all, rule_loc_all);
Object.assign(EN_SINGULAR, {
    rule_gb_min_fan_suf: " Point",
    rule_gb_blind_suf: " Point",
    rule_gb_max_fan_suf: " Point",
    rule_sc_max_fan_suf: " Double",
    rule_sc_linear_suf: " Point per Double after {SC_max_fan}",
    rule_unset_banner_msg: "This {rule_quick_start} preset leaves %d setting unspecified; previous values are kept and highlighted."
});
if (typeof lang !== "undefined") setLoc(lang);
