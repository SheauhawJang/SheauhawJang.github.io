const rule_desc_loc_all = {
    // --- GB Fan Descriptions --- (common fans reuse JP_YAKUDESC_* via GB_JP_REF_MAP)
    GB_FANDESC_5: {
        cn: "有 4 个杠子。",
        tw: "有 4 個槓子。",
        hk: "有 4 個槓子。",
        ja: "槓子が 4 組ある。",
        en: "Contains 4 kongs."
    },
    GB_FANDESC_6: {
        cn: "由同一种花色中连续 7 个序数各 1 个对子组成的{win}。",
        tw: "由同一種花色中連續 7 個序數各 1 個對子組成的{win}。",
        hk: "由同一種花色入面連續 7 個序數各 1 個對子組成嘅{win}。",
        ja: "同じ色で連続する 7 つの数の各牌を 1 対ずつ揃えた{win}。",
        en: "A winning hand consisting of pairs of 7 consecutive ranks in a single suit."
    },
    GB_FANDESC_13: {
        cn: "由同一种花色中序数组合为 123 与 789 的顺子各 2 个，以及同花色序数为 5 的雀头组成的{win}。",
        tw: "由同一種花色中序數組合為 123 與 789 的順子各 2 個，以及同花色序數為 5 的雀頭組成的{win}。",
        hk: "由同一種花色入面序數組合係 123 同 789 嘅順子各 2 個，同埋同花色序數係 5 嘅將眼組成嘅{win}。",
        ja: "同じ色で 123 と 789 の順子各 2 組、および同色の数 5 の雀頭で構成される{win}。",
        en: "A winning hand in a single suit consisting of 2 chows each of 123 and 789, and a pair of 5."
    },
    GB_FANDESC_16: {
        cn: "同一种花色中的 4 个顺子，各顺子序数的最小值构成公差为 1 或 2 的等差数列。",
        tw: "同一種花色中的 4 個順子，各順子序數的最小值構成公差為 1 或 2 的等差數列。",
        hk: "同一種花色入面嘅 4 個順子，各順子序數嘅最小值構成公差係 1 或者 2 嘅等差數列。",
        ja: "同じ色の 4 組の順子で、各順子の最小の数が公差 1 または 2 の等差数列をなす。",
        en: "4 chows in the same suit whose lowest ranks form an arithmetic progression with common difference 1 or 2."
    },
    GB_FANDESC_17: {
        cn: "有 3 个杠子。",
        tw: "有 3 個槓子。",
        hk: "有 3 個槓子。",
        ja: "槓子が 3 組ある。",
        en: "Contains 3 kongs."
    },
    GB_FANDESC_19: {
        cn: "由 7 个对子组成的{win}。",
        tw: "由 7 個對子組成的{win}。",
        hk: "由 7 個對子組成嘅{win}。",
        ja: "7 組の対子で構成される{win}。",
        en: "A winning hand consisting of 7 pairs."
    },
    GB_FANDESC_20: {
        cn: "包含 7 种{suit_z}的{GB_FANNAME_34}{win}。",
        tw: "包含 7 種{suit_z}的{GB_FANNAME_34}{win}。",
        hk: "包含 7 種{suit_z}嘅{GB_FANNAME_34}{win}。",
        ja: "7 種類の{suit_z}をすべて含む{GB_FANNAME_34}の{win}。",
        en: "A <span class='fan'>{GB_FANNAME_34}</span> win containing all 7 {suit_z}."
    },
    GB_FANDESC_21: {
        cn: "所有面子均为偶数序数刻子，且雀头由偶数序数牌组成。",
        tw: "所有面子均為偶數序數刻子，且雀頭由偶數序數牌組成。",
        hk: "所有面子都係偶數序數刻子，而且將眼由偶數序數牌組成。",
        ja: "すべての面子が偶数の数牌の刻子であり、かつ雀頭が偶数の数牌で構成される。",
        en: "All melds are pungs of even-ranked suited tiles, and the pair consists of even-ranked suited tiles."
    },
    GB_FANDESC_25: {
        cn: "所有牌均为序数等于 7、8 或 9 的牌。",
        tw: "所有牌均為序數等於 7、8 或 9 的牌。",
        hk: "所有牌都係序數等於 7、8 或者 9 嘅牌。",
        ja: "すべての牌が数 7・8・9 のいずれかの数牌である。",
        en: "All tiles are suited tiles of rank 7, 8, or 9."
    },
    GB_FANDESC_26: {
        cn: "所有牌均为序数等于 4、5 或 6 的牌。",
        tw: "所有牌均為序數等於 4、5 或 6 的牌。",
        hk: "所有牌都係序數等於 4、5 或者 6 嘅牌。",
        ja: "すべての牌が数 4・5・6 のいずれかの数牌である。",
        en: "All tiles are suited tiles of rank 4, 5, or 6."
    },
    GB_FANDESC_27: {
        cn: "所有牌均为序数等于 1、2 或 3 的牌。",
        tw: "所有牌均為序數等於 1、2 或 3 的牌。",
        hk: "所有牌都係序數等於 1、2 或者 3 嘅牌。",
        ja: "すべての牌が数 1・2・3 のいずれかの数牌である。",
        en: "All tiles are suited tiles of rank 1, 2, or 3."
    },
    GB_FANDESC_29: {
        cn: "由两种花色各有序数组合为 123 与 789 的顺子各 1 个，以及第三种花色序数为 5 的雀头组成的{win}。",
        tw: "由兩種花色各有序數組合為 123 與 789 的順子各 1 個，以及第三種花色序數為 5 的雀頭組成的{win}。",
        hk: "由兩種花色各有序數組合係 123 同 789 嘅順子各 1 個，同埋第三種花色序數係 5 嘅將眼組成嘅{win}。",
        ja: "2 つの色のそれぞれで 123 と 789 の順子各 1 組、および 3 色目の数 5 の雀頭で構成される{win}。",
        en: "A winning hand consisting of 123 and 789 chows in each of two suits, and a pair of 5 in the third suit."
    },
    GB_FANDESC_30: {
        cn: "同一种花色中的 3 个顺子，各顺子序数的最小值构成公差为 1 或 2 的等差数列。",
        tw: "同一種花色中的 3 個順子，各順子序數的最小值構成公差為 1 或 2 的等差數列。",
        hk: "同一種花色入面嘅 3 個順子，各順子序數嘅最小值構成公差係 1 或者 2 嘅等差數列。",
        ja: "同じ色の 3 組の順子で、各順子の最小の数が公差 1 または 2 の等差数列をなす。",
        en: "3 chows in the same suit whose lowest ranks form an arithmetic progression with common difference 1 or 2."
    },
    GB_FANDESC_31: {
        cn: "每一个面子均包含序数为 5 的牌，且雀头的序数为 5。",
        tw: "每一個面子均包含序數為 5 的牌，且雀頭的序數為 5。",
        hk: "每個面子都包含序數係 5 嘅牌，而且將眼嘅序數係 5。",
        ja: "すべての面子が数 5 の牌を含み、かつ雀頭が数 5 の牌である。",
        en: "Every meld contains a tile of rank 5, and the pair consists of tiles of rank 5."
    },
    GB_FANDESC_34: {
        cn: "从一组{GB_FANNAME_35}和 7 张不同的{suit_z}组成的 16 张牌中挑选 14 张牌组成的{win}。",
        tw: "從一組{GB_FANNAME_35}和 7 張不同的{suit_z}組成的 16 張牌中挑選 14 張牌組成的{win}。",
        hk: "由一組{GB_FANNAME_35}同 7 張唔同嘅{suit_z}組成嘅 16 章入面揀 14 章組成嘅{win}。",
        ja: "{GB_FANNAME_35} 1 組と異なる{suit_z} 7 枚の計 16 枚から 14 枚を選んで揃える{win}。",
        en: "A winning hand consisting of 14 tiles chosen from the 16 tiles formed by a <span class='fan'>{GB_FANNAME_35}</span> and 7 different {suit_z}."
    },
    GB_FANDESC_35: {
        cn: "有三种花色各 1 个特殊面子，序数组合分别为 147、258 与 369。",
        tw: "有三種花色各 1 個特殊面子，序數組合分別為 147、258 與 369。",
        hk: "有三種花色各 1 個特殊面子，序數組合分別係 147、258 同 369。",
        ja: "3 色それぞれに 147・258・369 の特殊な面子が 1 組ずつある。",
        en: "Contains 3 special melds of 147, 258, and 369, one in each suit."
    },
    GB_FANDESC_36: {
        cn: "所有牌均为序数大于 5 的牌。",
        tw: "所有牌均為序數大於 5 的牌。",
        hk: "所有牌都係序數大於 5 嘅牌。",
        ja: "すべての牌が数 5 より大きい数牌である。",
        en: "All tiles are suited tiles of rank greater than 5."
    },
    GB_FANDESC_37: {
        cn: "所有牌均为序数小于 5 的牌。",
        tw: "所有牌均為序數小於 5 的牌。",
        hk: "所有牌都係序數小於 5 嘅牌。",
        ja: "すべての牌が数 5 より小さい数牌である。",
        en: "All tiles are suited tiles of rank less than 5."
    },
    GB_FANDESC_40: {
        cn: "所有牌均属于一{suit_p_short}、二{suit_p_short}、三{suit_p_short}、四{suit_p_short}、五{suit_p_short}、八{suit_p_short}、九{suit_p_short}、二{suit_s_short}、四{suit_s_short}、五{suit_s_short}、六{suit_s_short}、八{suit_s_short}、九{suit_s_short}与白。",
        tw: "所有牌均屬於一{suit_p_short}、二{suit_p_short}、三{suit_p_short}、四{suit_p_short}、五{suit_p_short}、八{suit_p_short}、九{suit_p_short}、二{suit_s_short}、四{suit_s_short}、五{suit_s_short}、六{suit_s_short}、八{suit_s_short}、九{suit_s_short}與白。",
        hk: "所有牌都屬於一{suit_p_short}、二{suit_p_short}、三{suit_p_short}、四{suit_p_short}、五{suit_p_short}、八{suit_p_short}、九{suit_p_short}、二{suit_s_short}、四{suit_s_short}、五{suit_s_short}、六{suit_s_short}、八{suit_s_short}、九{suit_s_short}同白。",
        ja: "すべての牌が一{suit_p_short}・二{suit_p_short}・三{suit_p_short}・四{suit_p_short}・五{suit_p_short}・八{suit_p_short}・九{suit_p_short}・二{suit_s_short}・四{suit_s_short}・五{suit_s_short}・六{suit_s_short}・八{suit_s_short}・九{suit_s_short}・白のいずれかである。",
        en: "All tiles are 1, 2, 3, 4, 5, 8, or 9 of {suit_p}; 2, 4, 5, 6, 8, or 9 of {suit_s}; or White Dragon."
    },
    GB_FANDESC_42: {
        cn: "三种花色各 1 个刻子，各刻子的序数构成公差为 1 的等差数列。",
        tw: "三種花色各 1 個刻子，各刻子的序數構成公差為 1 的等差數列。",
        hk: "三種花色各 1 個刻子，各刻子嘅序數構成公差係 1 嘅等差數列。",
        ja: "3 色それぞれに 1 組ずつの刻子があり、各刻子の数が公差 1 の等差数列をなす。",
        en: "3 pungs, one in each suit, whose ranks form an arithmetic progression with common difference 1."
    },
    GB_FANDESC_43: {
        cn: "不符合任何其他番种定义的{win}。",
        tw: "不符合任何其他台種定義的{win}。",
        hk: "唔符合任何其他番種定義嘅{win}。",
        ja: "他のどの役の定義にも当てはまらない{win}。",
        en: "A winning hand that matches no other fan definitions."
    },
    GB_FANDESC_45: {
        cn: "{ui_claim}时，{ui_claim}牌是河底牌。",
        tw: "{ui_claim}時，{ui_claim}牌是河底牌。",
        hk: "{ui_claim}嗰陣，{ui_claim}牌係河底牌。",
        ja: "{ui_claim}の際、{ui_claim}牌が河底牌である。",
        en: "Winning by {ui_claim:lower} on the final discard."
    },
    GB_FANDESC_46: {
        cn: "{ui_draw}时，{ui_draw}牌是开杠后立即摸入的岭上牌（补花后摸入的牌不算）。",
        tw: "{ui_draw}時，{ui_draw}牌是開槓後立即摸入的嶺上牌（補花後摸入的牌不算）。",
        hk: "{ui_draw}嗰陣，{ui_draw}牌係開槓之後即刻摸入嘅嶺上牌（補花之後摸入嘅牌唔算）。",
        ja: "{ui_draw}の際、{ui_draw}牌が槓の直後に引いた嶺上牌である（{flowers}の補充牌は含まない）。",
        en: "Winning by self-draw on a replacement tile drawn immediately after a kong (not after replacing a flower tile)."
    },
    GB_FANDESC_47: {
        cn: "{ui_claim}时，{ui_claim}牌来自他家的{kb_extend_kong}。",
        tw: "{ui_claim}時，{ui_claim}牌來自他家的{kb_extend_kong}。",
        hk: "{ui_claim}嗰陣，{ui_claim}牌來自其他家嘅{kb_extend_kong}。",
        ja: "{ui_claim}の際、{ui_claim}牌が他家の{kb_extend_kong}牌である。",
        en: "Winning by {ui_claim:lower} on another player's extended kong."
    },
    GB_FANDESC_50: {
        cn: "三种花色各 1 个顺子，各顺子序数的最小值构成公差为 1 的等差数列。",
        tw: "三種花色各 1 個順子，各順子序數的最小值構成公差為 1 的等差數列。",
        hk: "三種花色各 1 個順子，各順子序數嘅最小值構成公差係 1 嘅等差數列。",
        ja: "3 色それぞれに 1 組ずつの順子があり、各順子の最小の数が公差 1 の等差数列をなす。",
        en: "3 chows, one in each suit, whose lowest ranks form an arithmetic progression with common difference 1."
    },
    GB_FANDESC_52: {
        cn: "所有面子均为{rule_fan_furo}，手牌仅余雀头，并以{ui_claim}方式{win}。",
        tw: "所有面子均為{rule_fan_furo}，手牌僅餘雀頭，並以{ui_claim}方式{win}。",
        hk: "所有面子都係{rule_fan_furo}，手牌淨係得返將眼，而且用{ui_claim}方式{win}。",
        ja: "すべての面子が{rule_fan_furo}であり、手牌が雀頭のみの状態で{ui_claim}する。",
        en: "Winning by {ui_claim:lower} with all melds open and only the pair remaining in the closed hand."
    },
    GB_FANDESC_53: {
        cn: "有 2 个杠子，且均为{kang}。",
        tw: "有 2 個槓子，且均為{kang}。",
        hk: "有 2 個槓子，而且都係{kang}。",
        ja: "槓子が 2 組あり、いずれも{kang}である。",
        en: "Contains 2 kongs, both concealed."
    },
    GB_FANDESC_54: {
        cn: "2 个三元牌的刻子。",
        tw: "2 個三元牌的刻子。",
        hk: "2 個三元牌嘅刻子。",
        ja: "三元牌の刻子 2 組。",
        en: "2 pungs of dragons."
    },
    GB_FANDESC_57: {
        cn: "有 2 个杠子，且均为{kb_expose_kong}。",
        tw: "有 2 個槓子，且均為{kb_expose_kong}。",
        hk: "有 2 個槓子，而且都係{kb_expose_kong}。",
        ja: "槓子が 2 組あり、いずれも明槓である。",
        en: "Contains 2 kongs, both melded."
    },
    GB_FANDESC_58: {
        cn: "除{win_tile}本身外，其余与其牌名相同的牌均已对所有人可见。",
        tw: "除{win_tile}本身外，其餘與其牌名相同的牌均已對所有人可見。",
        hk: "除咗{win_tile}本身之外，其餘同佢牌名相同嘅牌已經畀晒人可見。",
        ja: "{win_tile}そのものを除き、{win_tile}と同名の牌がすべて全員に見える状態である。",
        en: "Other than the {win_tile} itself, all other copies of that tile are visible to all players."
    },
    GB_FANDESC_59: {
        cn: "三元牌的刻子。",
        tw: "三元牌的刻子。",
        hk: "三元牌嘅刻子。",
        ja: "三元牌の刻子。",
        en: "A pung of dragons."
    },
    GB_FANDESC_60: {
        cn: "{gb_prevalent_wind}的刻子。",
        tw: "{gb_prevalent_wind}的刻子。",
        hk: "{gb_prevalent_wind}嘅刻子。",
        ja: "{gb_prevalent_wind}の刻子。",
        en: "A pung of the {gb_prevalent_wind:lower}."
    },
    GB_FANDESC_61: {
        cn: "{gb_seat_wind}的刻子。",
        tw: "{gb_seat_wind}的刻子。",
        hk: "{gb_seat_wind}嘅刻子。",
        ja: "{gb_seat_wind}の刻子。",
        en: "A pung of the {gb_seat_wind:lower}."
    },
    GB_FANDESC_62: {
        cn: "无{rule_fan_furo}的{win}。",
        tw: "無{rule_fan_furo}的{win}。",
        hk: "冇{rule_fan_furo}嘅{win}。",
        ja: "{rule_fan_furo}のない{win}。",
        en: "A winning hand without open melds."
    },
    GB_FANDESC_63: {
        cn: "所有面子均为顺子，且雀头不为{suit_z}。",
        tw: "所有面子均為順子，且雀頭不為{suit_z}。",
        hk: "所有面子都係順子，而且將眼唔係{suit_z}。",
        ja: "すべての面子が順子であり、かつ雀頭が{suit_z}ではない。",
        en: "All melds are chows, and the pair does not consist of {suit_z}."
    },
    GB_FANDESC_64: {
        cn: "{win}中 4 张相同牌名的牌（不包括杠子）。",
        tw: "{win}中 4 張相同牌名的牌（不包括槓子）。",
        hk: "{win}入面有 4 張相同牌名嘅牌（唔包括槓子）。",
        ja: "{win}形に含まれる同名の牌 4 枚（槓子を除く）。",
        en: "4 copies of the same tile in a winning hand (excluding kongs)."
    },
    GB_FANDESC_65: {
        cn: "2 个序数相同的刻子。",
        tw: "2 個序數相同的刻子。",
        hk: "2 個序數相同嘅刻子。",
        ja: "同じ数の刻子 2 組。",
        en: "2 pungs of the same rank."
    },
    GB_FANDESC_66: {
        cn: "暗刻或{kang}共 2 个。",
        tw: "暗刻或{kang}共 2 個。",
        hk: "暗刻或者{kang}共 2 個。",
        ja: "暗刻または{kang}が計 2 組。",
        en: "2 melds, each a concealed pung or concealed kong."
    },
    GB_FANDESC_67: {
        cn: "有 1 个{kang}。",
        tw: "有 1 個{kang}。",
        hk: "有 1 個{kang}。",
        ja: "{kang}が 1 組ある。",
        en: "Contains 1 concealed kong."
    },
    GB_FANDESC_70: {
        cn: "2 个序数组合相同的顺子。",
        tw: "2 個序數組合相同的順子。",
        hk: "2 個序數組合相同嘅順子。",
        ja: "同じ数の順子 2 組。",
        en: "2 chows of the same ranks."
    },
    GB_FANDESC_71: {
        cn: "同一种花色中，序数相接构成连续 6 个序数的 2 个顺子。",
        tw: "同一種花色中，序數相接構成連續 6 個序數的 2 個順子。",
        hk: "同一種花色入面，序數相接構成連續 6 個序數嘅 2 個順子。",
        ja: "同じ色で、数が 6 つ連続するように繋がる順子 2 組。",
        en: "2 chows in the same suit whose ranks connect to form 6 consecutive ranks."
    },
    GB_FANDESC_72: {
        cn: "同一种花色中序数组合为 123 与 789 的 2 个顺子。",
        tw: "同一種花色中序數組合為 123 與 789 的 2 個順子。",
        hk: "同一種花色入面序數組合係 123 同 789 嘅 2 個順子。",
        ja: "同じ色の 123 と 789 の順子 2 組。",
        en: "123 and 789 chows in the same suit."
    },
    GB_FANDESC_73: {
        cn: "幺九牌的刻子。",
        tw: "么九牌的刻子。",
        hk: "幺九牌嘅刻子。",
        ja: "么九牌の刻子。",
        en: "A pung of terminal or honor tiles."
    },
    GB_FANDESC_74: {
        cn: "有 1 个{kb_expose_kong}。",
        tw: "有 1 個{kb_expose_kong}。",
        hk: "有 1 個{kb_expose_kong}。",
        ja: "明槓が 1 組ある。",
        en: "Contains 1 melded kong."
    },
    GB_FANDESC_75: {
        cn: "{win}中不含其中一种花色的数牌。",
        tw: "{win}中不含其中一種花色的序數牌。",
        hk: "{win}入面冇其中一種花色嘅序數牌。",
        ja: "{win}形に 3 色のうちいずれか 1 色の数牌が含まれない。",
        en: "A winning hand that lacks one of the three suits."
    },
    GB_FANDESC_76: {
        cn: "{win}中没有{suit_z}。",
        tw: "{win}中沒有{suit_z}。",
        hk: "{win}入面冇{suit_z}。",
        ja: "{win}形に{suit_z}が含まれない。",
        en: "A winning hand containing no {suit_z}."
    },
    GB_FANDESC_80: {
        cn: "{ui_draw}{win}。",
        tw: "{ui_draw}{win}。",
        hk: "{ui_draw}{win}。",
        ja: "{ui_draw}により{win}する。",
        en: "Winning by self-draw."
    },
    GB_FANDESC_81: {
        cn: "每补 1 张{flowers}加 1 {GB_FAN_unit}，不计入起和范围。",
        tw: "每補 1 張{flowers}加 1 {GB_FAN_unit}，不計入起胡範圍。",
        hk: "每補 1 張{flowers}加 1 {GB_FAN_unit}，唔計入起糊範圍。",
        ja: "{flowers}による補花 1 回ごとに 1 {GB_FAN_unit}加算されるが、縛りの対象外となる。",
        en: "Adds 1 point per replaced flower tile; does not count toward the minimum limit."
    },
    GB_FANDESC_82: {
        cn: "有 2 个杠子，其中 1 个为{kb_expose_kong}，1 个为{kang}。",
        tw: "有 2 個槓子，其中 1 個為{kb_expose_kong}，1 個為{kang}。",
        hk: "有 2 個槓子，其中 1 個係{kb_expose_kong}，1 個係{kang}。",
        ja: "槓子が 2 組あり、うち 1 組が明槓、1 組が{kang}である。",
        en: "Contains 2 kongs: 1 melded and 1 concealed."
    },
    GB_FANDESC_84: {
        cn: "宣布{ready}后{win}。",
        tw: "宣布{ready}後{win}。",
        hk: "宣布{ready}之後{win}。",
        ja: "{ready}を宣言した後に{win}する。",
        en: "Winning after declaring ready."
    },
    GB_FANDESC_85: {
        cn: "雀头的序数为 2、5 或 8。",
        tw: "雀頭的序數為 2、5 或 8。",
        hk: "將眼嘅序數係 2、5 或者 8。",
        ja: "雀頭が数 2・5・8 の数牌である。",
        en: "The pair consists of suited tiles of rank 2, 5, or 8."
    },
    GB_FANDESC_87: {
        cn: "本局无人鸣牌的情况下，{win_tile}是{dealer}打出的第一张牌。",
        tw: "本局無人鳴牌的情況下，{win_tile}是{dealer}打出的第一張牌。",
        hk: "本局冇人鳴牌嘅情況下，{win_tile}係{dealer}打出嘅第一章。",
        ja: "対局開始から誰の鳴きも挟まず、{dealer}の第一打牌で{win}する。",
        en: "Winning on the {dealer:lower}'s first discard, with no prior calls in the hand."
    },
    GB_FANDESC_88: {
        cn: "本局无人鸣牌，在{ui_first_turn}内{ui_claim}。",
        tw: "本局無人鳴牌，在{ui_first_turn}內{ui_claim}。",
        hk: "本局入面冇人鳴牌，喺{ui_first_turn}內{ui_claim}。",
        ja: "対局開始から誰の鳴きも挟まず、{ui_first_turn}内に{ui_claim}{win}する。",
        en: "Winning by {ui_claim:lower} within the first turn, with no prior calls in the hand."
    },
    GB_FANDESC_90: {
        cn: "所有牌均属于{suit_p}与发。",
        tw: "所有牌均屬於{suit_p}與發。",
        hk: "所有牌都屬於{suit_p}同發。",
        ja: "すべての牌が{suit_p}・発のいずれかである。",
        en: "All tiles are {suit_p} or Green Dragons."
    },
    GB_FANDESC_91: {
        cn: "所有牌均属于{suit_s}、白与中。",
        tw: "所有牌均屬於{suit_s}、白與中。",
        hk: "所有牌都屬於{suit_s}、白同中。",
        ja: "すべての牌が{suit_s}・白・中のいずれかである。",
        en: "All tiles are {suit_s}, White Dragons, or Red Dragons."
    },
    GB_FANDESC_92: {
        cn: "由 4 种风牌的刻子与发的雀头组成的{win}。",
        tw: "由 4 種風牌的刻子與發的雀頭組成的{win}。",
        hk: "由 4 種風牌嘅刻子同發嘅將眼組成嘅{win}。",
        ja: "4 種類すべての風牌の刻子と発の雀頭で構成される{win}。",
        en: "A winning hand consisting of pungs of all 4 winds and a pair of Green Dragons."
    },
    GB_FANDESC_93: {
        cn: "起手配牌后即宣布{ready}并{win}。",
        tw: "起手配牌後即宣布{ready}並{win}。",
        hk: "起手配牌之後就宣布{ready}並{win}。",
        ja: "配牌直後に{ready}を宣言して{win}する。",
        en: "Winning after declaring ready on the initial deal."
    },
    GB_FANDESC_94: {
        cn: "包含三种花色的 4 个刻子，各刻子的序数构成公差为 1 的等差数列（内部可拆移）。",
        tw: "包含三種花色的 4 個刻子，各刻子的序數構成公差為 1 的等差數列（內部可拆移）。",
        hk: "包含三種花色嘅 4 個刻子，各刻子嘅序數構成公差係 1 嘅等差數列（內部可拆移）。",
        ja: "3 色すべてを含む 4 組の刻子で、各刻子の数が公差 1 の等差数列をなす（内部の面子を分解できる）。",
        en: "4 pungs spanning all three suits whose ranks form an arithmetic progression with common difference 1 (internal separation allowed)."
    },
    GB_FANDESC_95: {
        cn: "包含三种花色的 4 个顺子，各顺子序数的最小值构成公差为 1 的等差数列（内部可拆移）。",
        tw: "包含三種花色的 4 個順子，各順子序數的最小值構成公差為 1 的等差數列（內部可拆移）。",
        hk: "包含三種花色嘅 4 個順子，各順子序數嘅最小值構成公差係 1 嘅等差數列（內部可拆移）。",
        ja: "3 色すべてを含む 4 組の順子で、各順子の最小の数が公差 1 の等差数列をなす（内部の面子を分解できる）。",
        en: "4 chows spanning all three suits whose lowest ranks form an arithmetic progression with common difference 1 (internal separation allowed)."
    },
    GB_FANDESC_96: {
        cn: "两种花色中的 3 个刻子，各刻子的序数构成公差为 1 的等差数列。",
        tw: "兩種花色中的 3 個刻子，各刻子的序數構成公差為 1 的等差數列。",
        hk: "兩種花色入面嘅 3 個刻子，各刻子嘅序數構成公差係 1 嘅等差數列。",
        ja: "2 色の 3 組の刻子で、各刻子の数が公差 1 の等差数列をなす。",
        en: "3 pungs in two suits whose ranks form an arithmetic progression with common difference 1."
    },
    GB_FANDESC_97: {
        cn: "两种花色中的 3 个顺子，各顺子序数的最小值构成公差为 1 的等差数列。",
        tw: "兩種花色中的 3 個順子，各順子序數的最小值構成公差為 1 的等差數列。",
        hk: "兩種花色入面嘅 3 個順子，各順子序數嘅最小值構成公差係 1 嘅等差數列。",
        ja: "2 色の 3 組の順子で、各順子の最小の数が公差 1 の等差数列をなす。",
        en: "3 chows in two suits whose lowest ranks form an arithmetic progression with common difference 1."
    },
    GB_FANDESC_98: {
        cn: "两种花色中的 3 个顺子，序数组合分别为 123、456 与 789（内部可拆移）。",
        tw: "兩種花色中的 3 個順子，序數組合分別為 123、456 與 789（內部可拆移）。",
        hk: "兩種花色入面嘅 3 個順子，序數組合分別係 123、456 同 789（內部可拆移）。",
        ja: "2 色の 123・456・789 の順子 3 組（内部の面子を分解できる）。",
        en: "3 chows of 123, 456, and 789 in two suits (internal separation allowed)."
    },
    GB_FANDESC_99: {
        cn: "雀头的序数为 1 或 9。",
        tw: "雀頭的序數為 1 或 9。",
        hk: "將眼嘅序數係 1 或者 9。",
        ja: "雀頭が数 1 または 9 の数牌である。",
        en: "The pair consists of suited tiles of rank 1 or 9."
    },
    GB_FANDESC_100: {
        cn: "集齐全部 8 张{flowers}。",
        tw: "集齊全部 8 張{flowers}。",
        hk: "儲齊全部 8 張{flowers}。",
        ja: "{flowers} 8 枚すべてを揃える。",
        en: "Collecting all 8 flower tiles."
    },
    GB_FANDESC_101: {
        cn: "己方已集齐 7 张{flowers}，且他家补到第 8 张{flowers}时直接计为{win}。",
        tw: "己方已集齊 7 張{flowers}，且他家補到第 8 張{flowers}時直接計為{win}。",
        hk: "自己已經儲齊 7 張{flowers}，而且其他家補到第 8 張{flowers}嗰陣直接計做{win}。",
        ja: "自分が{flowers}を 7 枚揃えた状態で他家が 8 枚目の{flowers}を補花した際に、そのまま{win}扱いとなる。",
        en: "Holding 7 flower tiles when another player draws the 8th flower tile, which immediately counts as a winning hand."
    },
    GB_FANDESC_102: {
        cn: "集齐{card_flower_38}、{card_flower_39}、{card_flower_40}、{card_flower_41} 4 张{flowers}，不计入起和范围。",
        tw: "集齊{card_flower_38}、{card_flower_39}、{card_flower_40}、{card_flower_41} 4 張{flowers}，不計入起胡範圍。",
        hk: "儲齊{card_flower_38}、{card_flower_39}、{card_flower_40}、{card_flower_41} 4 張{flowers}，唔計入起糊範圍。",
        ja: "{card_flower_38}・{card_flower_39}・{card_flower_40}・{card_flower_41}の 4 枚の{flowers}を揃える（縛りの対象外）。",
        en: "Collecting all 4 gentleman flowers ({card_flower_38}, {card_flower_39}, {card_flower_40}, {card_flower_41}); does not count toward the minimum limit."
    },
    GB_FANDESC_103: {
        cn: "集齐{card_flower_34}、{card_flower_35}、{card_flower_36}、{card_flower_37} 4 张{flowers}，不计入起和范围。",
        tw: "集齊{card_flower_34}、{card_flower_35}、{card_flower_36}、{card_flower_37} 4 張{flowers}，不計入起胡範圍。",
        hk: "儲齊{card_flower_34}、{card_flower_35}、{card_flower_36}、{card_flower_37} 4 張{flowers}，唔計入起糊範圍。",
        ja: "{card_flower_34}・{card_flower_35}・{card_flower_36}・{card_flower_37}の 4 枚の{flowers}を揃える（縛りの対象外）。",
        en: "Collecting all 4 season flowers ({card_flower_34}, {card_flower_35}, {card_flower_36}, {card_flower_37}); does not count toward the minimum limit."
    },
    GB_FANDESC_104: {
        cn: "补到与{gb_seat_wind}对应的{flowers}，每张计一次，不计入起和范围。",
        tw: "補到與{gb_seat_wind}對應的{flowers}，每張計一次，不計入起胡範圍。",
        hk: "補到同{gb_seat_wind}對應嘅{flowers}，每張計一次，唔計入起糊範圍。",
        ja: "{gb_seat_wind}に対応する{flowers}を補花する（1 枚ごとに加算、縛りの対象外）。",
        en: "Replacing a flower tile matching the {gb_seat_wind}; scored per tile and does not count toward the minimum limit."
    },
    GB_FANDESC_105: {
        cn: "由 4 张{joker}组成的杠子。",
        tw: "由 4 張{joker}組成的槓子。",
        hk: "由 4 張{joker}組成嘅槓子。",
        ja: "{joker} 4 枚で構成される槓子。",
        en: "A kong formed by 4 {joker} tiles."
    },
    GB_FANDESC_106: {
        cn: "牌中不含任何{joker}，不计入起和范围。",
        tw: "牌中不含任何{joker}，不計入起胡範圍。",
        hk: "牌入面唔包含任何{joker}，唔計入起糊範圍。",
        ja: "手牌・副露に{joker}を一切含まない（縛りの対象外）。",
        en: "Hand contains no {joker} tiles; does not count toward the minimum limit."
    },

    // --- JP Yaku Definitions (JP_YAKUDESC_0..71) ---
    JP_YAKUDESC_0: {
        cn: "荒牌流局后，所有舍牌均为幺九牌，且均未被他人鸣牌取得。",
        tw: "荒牌流局後，所有捨牌均為么九牌，且均未被他人鳴牌取得。",
        hk: "荒牌流局之後，所有捨牌都係幺九牌，而且全部都冇畀其他人鳴牌攞走。",
        ja: "荒牌流局後、すべての捨て牌が么九牌で、かつ他家に鳴かれていない。",
        en: "After an exhaustive draw, all discards are terminal or honor tiles and none were claimed by calls."
    },
    JP_YAKUDESC_1: {
        cn: "{JP_YAKUNAME_1}状态下{win}。",
        tw: "{JP_YAKUNAME_1}狀態下{win}。",
        hk: "{JP_YAKUNAME_1}狀態下{win}。",
        ja: "{JP_YAKUNAME_1}の状態で{win}する。",
        en: "Winning in a <span class='fan'>{JP_YAKUNAME_1}</span> state."
    },
    JP_YAKUDESC_2: {
        cn: "{GB_FANNAME_62}状态下{ui_draw}{win}。",
        tw: "{GB_FANNAME_62}狀態下{ui_draw}{win}。",
        hk: "{GB_FANNAME_62}狀態下{ui_draw}{win}。",
        ja: "{GB_FANNAME_62}の状態で{ui_draw}{win}する。",
        en: "Winning by self-draw with a concealed hand."
    },
    JP_YAKUDESC_3: {
        cn: "{JP_YAKUNAME_1}状态下，{JP_YAKUNAME_1}成功后自己未打出过牌，且{JP_YAKUNAME_1}后无人鸣牌的情况下{win}。",
        tw: "{JP_YAKUNAME_1}狀態下，{JP_YAKUNAME_1}成功後自己未打出過牌，且{JP_YAKUNAME_1}後無人鳴牌的情況下{win}。",
        hk: "{JP_YAKUNAME_1}狀態下，{JP_YAKUNAME_1}成功之後自己未打出過牌，而且{JP_YAKUNAME_1}之後冇人鳴牌嘅情況下{win}。",
        ja: "{JP_YAKUNAME_1}の状態で、{JP_YAKUNAME_1}成立後に自分が打牌しておらず、かつ誰の鳴きもないまま{win}する。",
        en: "Winning in a <span class='fan'>{JP_YAKUNAME_1}</span> state before making any subsequent discard, with no calls after <span class='fan'>{JP_YAKUNAME_1}</span>."
    },
    JP_YAKUDESC_4: {
        cn: "所有牌均不是幺九牌。",
        tw: "所有牌均不是么九牌。",
        hk: "所有牌都唔係幺九牌。",
        ja: "么九牌を一切含まない。",
        en: "Contains no terminal or honor tiles."
    },
    JP_YAKUDESC_5: {
        cn: "{jp_prevailing_wind}的刻子。",
        tw: "{jp_prevailing_wind}的刻子。",
        hk: "{jp_prevailing_wind}嘅刻子。",
        ja: "{jp_prevailing_wind}の刻子。",
        en: "A pung of the {jp_prevailing_wind:lower}."
    },
    JP_YAKUDESC_6: {
        cn: "{jp_seat_wind}的刻子。",
        tw: "{jp_seat_wind}的刻子。",
        hk: "{jp_seat_wind}嘅刻子。",
        ja: "{jp_seat_wind}の刻子。",
        en: "A pung of the {jp_seat_wind:lower}."
    },
    JP_YAKUDESC_7: {
        cn: "白的刻子。",
        tw: "白的刻子。",
        hk: "白嘅刻子。",
        ja: "白の刻子。",
        en: "A pung of White Dragons."
    },
    JP_YAKUDESC_8: {
        cn: "发的刻子。",
        tw: "發的刻子。",
        hk: "發嘅刻子。",
        ja: "発の刻子。",
        en: "A pung of Green Dragons."
    },
    JP_YAKUDESC_9: {
        cn: "中的刻子。",
        tw: "中的刻子。",
        hk: "中嘅刻子。",
        ja: "中の刻子。",
        en: "A pung of Red Dragons."
    },
    JP_YAKUDESC_10: {
        cn: "只有{JP_FUNAME_8}的{win}。",
        tw: "只有{JP_FUNAME_8}的{win}。",
        hk: "淨係得{JP_FUNAME_8}嘅{win}。",
        ja: "{JP_FUNAME_8}のみの{win}。",
        en: "A win with only base minipoints."
    },
    JP_YAKUDESC_11: {
        cn: "2 个相同的顺子。",
        tw: "2 個相同的順子。",
        hk: "2 個相同嘅順子。",
        ja: "同じ順子 2 組。",
        en: "2 identical chows."
    },
    JP_YAKUDESC_12: {
        cn: "{ui_draw}时，{ui_draw}牌是岭上牌。",
        tw: "{ui_draw}時，{ui_draw}牌是嶺上牌。",
        hk: "{ui_draw}嗰陣，{ui_draw}牌係嶺上牌。",
        ja: "{ui_draw}の際、{ui_draw}牌が嶺上牌である。",
        en: "Winning by self-draw on a replacement tile."
    },
    JP_YAKUDESC_13: {
        cn: "{ui_draw}时，{ui_draw}牌是海底牌。",
        tw: "{ui_draw}時，{ui_draw}牌是海底牌。",
        hk: "{ui_draw}嗰陣，{ui_draw}牌係海底牌。",
        ja: "{ui_draw}の際、{ui_draw}牌が海底牌である。",
        en: "Winning by self-draw on the final wall tile."
    },
    JP_YAKUDESC_14: {
        cn: "{ui_ron}时，{ui_ron}牌是河底牌。",
        tw: "{ui_ron}時，{ui_ron}牌是河底牌。",
        hk: "{ui_ron}嗰陣，{ui_ron}牌係河底牌。",
        ja: "{ui_ron}の際、{ui_ron}牌が河底牌である。",
        en: "Winning by {ui_ron:lower} on the final discard."
    },
    JP_YAKUDESC_15: {
        cn: "{ui_ron}时，{ui_ron}牌来自他家的{kb_extend_kong}。",
        tw: "{ui_ron}時，{ui_ron}牌來自他家的{kb_extend_kong}。",
        hk: "{ui_ron}嗰陣，{ui_ron}牌來自其他家嘅{kb_extend_kong}。",
        ja: "{ui_ron}の際、{ui_ron}牌が他家の{kb_extend_kong}牌である。",
        en: "Winning by {ui_ron:lower} on another player's extended kong."
    },
    JP_YAKUDESC_16: {
        cn: "本局无人鸣牌时，在自己的第一回合宣告{JP_YAKUNAME_1}并{win}。",
        tw: "本局無人鳴牌時，在自己的第一輪宣告{JP_YAKUNAME_1}並{win}。",
        hk: "本局冇人鳴牌嗰陣，喺自己嘅第一巡宣告{JP_YAKUNAME_1}之後{win}。",
        ja: "対局開始から誰の鳴きも挟まず、自分の第一ツモ巡に{JP_YAKUNAME_1}を宣言して{win}する。",
        en: "Declaring <span class='fan'>{JP_YAKUNAME_1}</span> on one's first uninterrupted turn with no prior calls and winning."
    },
    JP_YAKUDESC_17: {
        cn: "由 7 个不同的对子组成的{win}。",
        tw: "由 7 個不同的對子組成的{win}。",
        hk: "由 7 個唔同嘅對子組成嘅{win}。",
        ja: "異なる 7 種類の対子で構成される{win}。",
        en: "A winning hand consisting of 7 different pairs."
    },
    JP_YAKUDESC_18: {
        cn: "所有面子均为刻子。",
        tw: "所有面子均為刻子。",
        hk: "所有面子都係刻子。",
        ja: "すべての面子が刻子である。",
        en: "All melds are pungs."
    },
    JP_YAKUDESC_19: {
        cn: "三种花色各 1 个序数组合相同的顺子。",
        tw: "三種花色各 1 個序數組合相同的順子。",
        hk: "三種花色各 1 個序數組合相同嘅順子。",
        ja: "3 色それぞれに同じ数の順子 1 組ずつ。",
        en: "3 chows of the same ranks, one in each suit."
    },
    JP_YAKUDESC_20: {
        cn: "三种花色各 1 个序数相同的刻子。",
        tw: "三種花色各 1 個序數相同的刻子。",
        hk: "三種花色各 1 個序數相同嘅刻子。",
        ja: "3 色それぞれに同じ数の刻子 1 組ずつ。",
        en: "3 pungs of the same rank, one in each suit."
    },
    JP_YAKUDESC_21: {
        cn: "同一种花色中序数组合为 123、456 与 789 的 3 个顺子。",
        tw: "同一種花色中序數組合為 123、456 與 789 的 3 個順子。",
        hk: "同一種花色入面序數組合係 123、456 同 789 嘅 3 個順子。",
        ja: "同じ色の 123・456・789 の順子 3 組。",
        en: "123, 456, and 789 chows in the same suit."
    },
    JP_YAKUDESC_22: {
        cn: "暗刻或{kang}共 3 个。",
        tw: "暗刻或{kang}共 3 個。",
        hk: "暗刻或者{kang}共 3 個。",
        ja: "暗刻または{kang}が計 3 組。",
        en: "3 melds, each a concealed pung or concealed kong."
    },
    JP_YAKUDESC_23: {
        cn: "3 个杠子。",
        tw: "3 個槓子。",
        hk: "3 個槓子。",
        ja: "槓子 3 組。",
        en: "3 kongs."
    },
    JP_YAKUDESC_24: {
        cn: "每一个面子均包含幺九牌，且雀头由幺九牌组成。",
        tw: "每一個面子均包含么九牌，且雀頭由么九牌組成。",
        hk: "每個面子都包含幺九牌，而且將眼由幺九牌組成。",
        ja: "すべての面子が么九牌を含み、かつ雀頭が么九牌で構成される。",
        en: "Every meld contains a terminal or honor tile, and the pair consists of terminals or honors."
    },
    JP_YAKUDESC_25: {
        cn: "所有牌均为幺九牌。",
        tw: "所有牌均為么九牌。",
        hk: "所有牌都係幺九牌。",
        ja: "すべての牌が么九牌である。",
        en: "All tiles are terminals or honors."
    },
    JP_YAKUDESC_26: {
        cn: "2 种三元牌的刻子与余下 1 种三元牌的雀头。",
        tw: "2 種三元牌的刻子與餘下 1 種三元牌的雀頭。",
        hk: "2 種三元牌嘅刻子同埋剩低 1 種三元牌嘅將眼。",
        ja: "三元牌のうち 2 種類の刻子と残り 1 種類の雀頭。",
        en: "Pungs of 2 different dragons and a pair of the remaining dragon."
    },
    JP_YAKUDESC_27: {
        cn: "每一个面子均包含老头牌，且雀头由老头牌组成。",
        tw: "每一個面子均包含老頭牌，且雀頭由老頭牌組成。",
        hk: "每個面子都包含老頭牌，而且將眼由老頭牌組成。",
        ja: "すべての面子が老頭牌を含み、かつ雀頭が老頭牌で構成される。",
        en: "Every meld contains a terminal tile, and the pair consists of terminals."
    },
    JP_YAKUDESC_28: {
        cn: "所有数牌均为同一种花色。",
        tw: "所有序數牌均為同一種花色。",
        hk: "所有序數牌都係同一種花色。",
        ja: "すべての数牌が同じ一色である。",
        en: "All suited tiles belong to a single suit."
    },
    JP_YAKUDESC_29: {
        cn: "2 对互不相交的顺子，每对由 2 个相同的顺子组成。",
        tw: "2 對互不相交的順子，每對由 2 個相同的順子組成。",
        hk: "2 對互不相交嘅順子，每對由 2 個相同嘅順子組成。",
        ja: "互いに重複しない 2 対の順子で、各対が同じ順子 2 組からなる。",
        en: "2 disjoint pairs of identical chows."
    },
    JP_YAKUDESC_30: {
        cn: "本局无人鸣牌，在{ui_first_turn}内{ui_ron}。",
        tw: "本局無人鳴牌，在{ui_first_turn}內{ui_ron}。",
        hk: "本局入面冇人鳴牌，喺{ui_first_turn}內{ui_ron}。",
        ja: "対局開始から誰の鳴きも挟まず、{ui_first_turn}内に{ui_ron}{win}する。",
        en: "Winning by {ui_ron:lower} within the first turn, with no prior calls in the hand."
    },
    JP_YAKUDESC_31: {
        cn: "所有牌均为同一种花色的数牌。",
        tw: "所有牌均為同一種花色的序數牌。",
        hk: "所有牌都係同一種花色嘅序數牌。",
        ja: "すべての牌が同じ一色の数牌である。",
        en: "All tiles are suited tiles of a single suit."
    },
    JP_YAKUDESC_32: {
        cn: "{dealer}配牌后直接{ui_draw}{win}。",
        tw: "{dealer}配牌後直接{ui_draw}{win}。",
        hk: "{dealer}配牌之後直接{ui_draw}{win}。",
        ja: "{dealer}が配牌を取った時点でそのまま{ui_draw}{win}する。",
        en: "Winning as the {dealer:lower} directly on the initial deal."
    },
    JP_YAKUDESC_33: {
        cn: "本局无人鸣牌，{non_dealer}第一次摸牌后{ui_draw}{win}。",
        tw: "本局無人鳴牌，{non_dealer}第一次摸牌後{ui_draw}{win}。",
        hk: "本局入面冇人鳴牌，{non_dealer}第一次摸牌之後{ui_draw}{win}。",
        ja: "対局開始から誰の鳴きも挟まず、{non_dealer}が最初の{ui_draw}で{win}する。",
        en: "Winning as a {non_dealer:lower} on the first draw, with no prior calls in the hand."
    },
    JP_YAKUDESC_34: {
        cn: "暗刻或{kang}共 4 个。",
        tw: "暗刻或{kang}共 4 個。",
        hk: "暗刻或者{kang}共 4 個。",
        ja: "暗刻または{kang}が計 4 組。",
        en: "4 melds, each a concealed pung or concealed kong."
    },
    JP_YAKUDESC_35: {
        cn: "暗刻或{kang}共 4 个，且{win_tile}在雀头中。",
        tw: "暗刻或{kang}共 4 個，且{win_tile}在雀頭中。",
        hk: "暗刻或者{kang}共 4 個，而且{win_tile}喺對眼入面。",
        ja: "暗刻または{kang}が計 4 組で、かつ{win_tile}が雀頭に含まれる。",
        en: "4 melds, each a concealed pung or concealed kong, with the {win_tile} in the pair."
    },
    JP_YAKUDESC_36: {
        cn: "手牌为 14 张，每一种幺九牌均有至少 1 张，且不含非幺九牌。",
        tw: "手牌為 14 張，每一種么九牌均有至少 1 張，且不含非么九牌。",
        hk: "手牌係 14 章，每種幺九牌都有至少 1 章，而且唔包含幺九牌以外嘅牌。",
        ja: "手牌が 14 枚で、すべての么九牌を少なくとも 1 枚ずつ含み、么九牌以外の牌を含まない。",
        en: "A 14-tile closed hand containing at least 1 of every terminal and honor tile, and no other tiles."
    },
    JP_YAKUDESC_37: {
        cn: "手牌为 14 张，每一种幺九牌均有至少 1 张，不含非幺九牌，且{ready}型包含所有幺九牌。",
        tw: "手牌為 14 張，每一種么九牌均有至少 1 張，不含非么九牌，且{ready}型包含所有么九牌。",
        hk: "手牌係 14 章，每種幺九牌都有至少 1 章，唔包含幺九牌以外嘅牌，而且{ready}型包含所有幺九牌。",
        ja: "手牌が 14 枚で、すべての么九牌を少なくとも 1 枚ずつ含み、么九牌以外の牌を含まず、かつ待ち牌がすべての么九牌である。",
        en: "A 14-tile closed hand containing at least 1 of every terminal and honor tile and no other tiles, waiting on all terminal and honor tiles."
    },
    JP_YAKUDESC_38: {
        cn: "3 种三元牌的刻子。",
        tw: "3 種三元牌的刻子。",
        hk: "3 種三元牌嘅刻子。",
        ja: "3 種類すべての三元牌の刻子。",
        en: "Pungs of all 3 dragons."
    },
    JP_YAKUDESC_39: {
        cn: "所有牌均为{suit_z}。",
        tw: "所有牌均為{suit_z}。",
        hk: "所有牌都係{suit_z}。",
        ja: "すべての牌が{suit_z}である。",
        en: "All tiles are {suit_z}."
    },
    JP_YAKUDESC_40: {
        cn: "所有牌均为{suit_z}的{pair7}。",
        tw: "所有牌均為{suit_z}的{pair7}。",
        hk: "所有牌都係{suit_z}嘅{pair7}。",
        ja: "すべての牌が{suit_z}である{pair7}。",
        en: "A {pair7} hand in which all tiles are {suit_z}."
    },
    JP_YAKUDESC_41: {
        cn: "4 种风牌的刻子。",
        tw: "4 種風牌的刻子。",
        hk: "4 種風牌嘅刻子。",
        ja: "4 種類すべての風牌の刻子。",
        en: "Pungs of all 4 winds."
    },
    JP_YAKUDESC_42: {
        cn: "3 种风牌的刻子与余下 1 种风牌的雀头。",
        tw: "3 種風牌的刻子與餘下 1 種風牌的雀頭。",
        hk: "3 種風牌嘅刻子同埋剩低 1 種風牌嘅將眼。",
        ja: "風牌のうち 3 種類の刻子と残り 1 種類の雀頭。",
        en: "Pungs of 3 different winds and a pair of the remaining wind."
    },
    JP_YAKUDESC_43: {
        cn: "4 个杠子。",
        tw: "4 個槓子。",
        hk: "4 個槓子。",
        ja: "槓子 4 組。",
        en: "4 kongs."
    },
    JP_YAKUDESC_44: {
        cn: "所有牌均属于二{suit_s_short}、三{suit_s_short}、四{suit_s_short}、六{suit_s_short}、八{suit_s_short}与发。",
        tw: "所有牌均屬於二{suit_s_short}、三{suit_s_short}、四{suit_s_short}、六{suit_s_short}、八{suit_s_short}與發。",
        hk: "所有牌都屬於二{suit_s_short}、三{suit_s_short}、四{suit_s_short}、六{suit_s_short}、八{suit_s_short}同發。",
        ja: "すべての牌が二{suit_s_short}・三{suit_s_short}・四{suit_s_short}・六{suit_s_short}・八{suit_s_short}・発のいずれかである。",
        en: "All tiles are 2, 3, 4, 6, or 8 of {suit_s}, or Green Dragon."
    },
    JP_YAKUDESC_45: {
        cn: "所有牌均为老头牌。",
        tw: "所有牌均為老頭牌。",
        hk: "所有牌都係老頭牌。",
        ja: "すべての牌が老頭牌である。",
        en: "All tiles are terminal tiles."
    },
    JP_YAKUDESC_46: {
        cn: "{win}由同一种花色的 14 张数牌组成，其中序数为 1 和 9 的手牌各不少于 3 张，序数为 2 到 8 的手牌各不少于 1 张。",
        tw: "{win}由同一種花色的 14 張序數牌組成，其中序數為 1 和 9 的手牌各不少於 3 張，序數為 2 到 8 的手牌各不少於 1 張。",
        hk: "{win}由同一種花色嘅 14 張序數牌組成，其中序數係 1 同 9 嘅手牌各唔少過 3 章，序數係 2 到 8 嘅手牌各唔少過 1 章。",
        ja: "同じ一色の数牌 14 枚による{win}であり、そのうち手牌に数が 1 と 9 の牌がそれぞれ 3 枚以上、数が 2 から 8 の牌がそれぞれ 1 枚以上含まれる。",
        en: "A winning hand of 14 suited tiles of a single suit, containing at least 3 each of 1 and 9 and at least 1 each of 2 through 8 in the closed hand."
    },
    JP_YAKUDESC_47: {
        cn: "{win}由同一种花色的 14 张数牌组成，其中序数为 1 和 9 的手牌各不少于 3 张，序数为 2 到 8 的手牌各不少于 1 张，且{ready}型有 9 种牌。",
        tw: "{win}由同一種花色的 14 張序數牌組成，其中序數為 1 和 9 的手牌各不少於 3 張，序數為 2 到 8 的手牌各不少於 1 張，且{ready}型有 9 種牌。",
        hk: "{win}由同一種花色嘅 14 張序數牌組成，其中序數係 1 同 9 嘅手牌各唔少過 3 章，序數係 2 到 8 嘅手牌各唔少過 1 章，而且{ready}型有 9 種牌。",
        ja: "同じ一色の数牌 14 枚による{win}であり、そのうち手牌に数が 1 と 9 の牌がそれぞれ 3 枚以上、数が 2 から 8 の牌がそれぞれ 1 枚以上含まれ、かつ待ちが 9 種類である。",
        en: "A winning hand of 14 suited tiles of a single suit, containing at least 3 each of 1 and 9 and at least 1 each of 2 through 8 in the closed hand, with 9 wait tiles."
    },
    JP_YAKUDESC_48: {
        cn: "三种花色各 1 个顺子，序数组合分别为 123、456 与 789。",
        tw: "三種花色各 1 個順子，序數組合分別為 123、456 與 789。",
        hk: "三種花色各 1 個順子，序數組合分別係 123、456 同 789。",
        ja: "3 色それぞれに 123・456・789 の順子 1 組ずつ。",
        en: "3 chows of 123, 456, and 789, one in each suit."
    },
    JP_YAKUDESC_49: {
        cn: "所有牌均属于二{suit_s_short}、三{suit_s_short}、四{suit_s_short}、六{suit_s_short}与八{suit_s_short}。",
        tw: "所有牌均屬於二{suit_s_short}、三{suit_s_short}、四{suit_s_short}、六{suit_s_short}與八{suit_s_short}。",
        hk: "所有牌都屬於二{suit_s_short}、三{suit_s_short}、四{suit_s_short}、六{suit_s_short}同八{suit_s_short}。",
        ja: "すべての牌が二{suit_s_short}・三{suit_s_short}・四{suit_s_short}・六{suit_s_short}・八{suit_s_short}のいずれかである。",
        en: "All tiles are 2, 3, 4, 6, or 8 of {suit_s}."
    },
    JP_YAKUDESC_50: {
        cn: "同一种花色中 3 个序数连续的刻子。",
        tw: "同一種花色中 3 個序數連續的刻子。",
        hk: "同一種花色入面 3 個序數連續嘅刻子。",
        ja: "同じ色で数が 3 つ連続する刻子 3 組。",
        en: "3 pungs of consecutive ranks in the same suit."
    },
    JP_YAKUDESC_51: {
        cn: "同一种花色中 4 个序数连续的刻子。",
        tw: "同一種花色中 4 個序數連續的刻子。",
        hk: "同一種花色入面 4 個序數連續嘅刻子。",
        ja: "同じ色で数が 4 つ連続する刻子 4 組。",
        en: "4 pungs of consecutive ranks in the same suit."
    },
    JP_YAKUDESC_52: {
        cn: "3 个相同的顺子。",
        tw: "3 個相同的順子。",
        hk: "3 個相同嘅順子。",
        ja: "同じ順子 3 組。",
        en: "3 identical chows."
    },
    JP_YAKUDESC_53: {
        cn: "4 个相同的顺子。",
        tw: "4 個相同的順子。",
        hk: "4 個相同嘅順子。",
        ja: "同じ順子 4 組。",
        en: "4 identical chows."
    },
    JP_YAKUDESC_54: {
        cn: "由{suit_p}的 2 至 8 各 1 个对子组成的{pair7}。",
        tw: "由{suit_p}的 2 至 8 各 1 個對子組成的{pair7}。",
        hk: "由{suit_p}嘅 2 到 8 各 1 個對子組成嘅{pair7}。",
        ja: "{suit_p}の 2 〜 8 の各牌を 1 対ずつ揃えた{pair7}。",
        en: "A {pair7} hand consisting of pairs of 2 through 8 of {suit_p}."
    },
    JP_YAKUDESC_55: {
        cn: "由{suit_s}的 2 至 8 各 1 个对子组成的{pair7}。",
        tw: "由{suit_s}的 2 至 8 各 1 個對子組成的{pair7}。",
        hk: "由{suit_s}嘅 2 到 8 各 1 個對子組成嘅{pair7}。",
        ja: "{suit_s}の 2 〜 8 の各牌を 1 対ずつ揃えた{pair7}。",
        en: "A {pair7} hand consisting of pairs of 2 through 8 of {suit_s}."
    },
    JP_YAKUDESC_56: {
        cn: "由{suit_m}的 2 至 8 各 1 个对子组成的{pair7}。",
        tw: "由{suit_m}的 2 至 8 各 1 個對子組成的{pair7}。",
        hk: "由{suit_m}嘅 2 到 8 各 1 個對子組成嘅{pair7}。",
        ja: "{suit_m}の 2 〜 8 の各牌を 1 対ずつ揃えた{pair7}。",
        en: "A {pair7} hand consisting of pairs of 2 through 8 of {suit_m}."
    },
    JP_YAKUDESC_57: {
        cn: "由{suit_p}的连续 7 个序数各 1 个对子组成的{pair7}。",
        tw: "由{suit_p}的連續 7 個序數各 1 個對子組成的{pair7}。",
        hk: "由{suit_p}嘅連續 7 個序數各 1 個對子組成嘅{pair7}。",
        ja: "{suit_p}の連続する 7 つの数の各牌を 1 対ずつ揃えた{pair7}。",
        en: "A {pair7} hand consisting of pairs of 7 consecutive ranks in {suit_p}."
    },
    JP_YAKUDESC_58: {
        cn: "由{suit_s}的连续 7 个序数各 1 个对子组成的{pair7}。",
        tw: "由{suit_s}的連續 7 個序數各 1 個對子組成的{pair7}。",
        hk: "由{suit_s}嘅連續 7 個序數各 1 個對子組成嘅{pair7}。",
        ja: "{suit_s}の連続する 7 つの数の各牌を 1 対ずつ揃えた{pair7}。",
        en: "A {pair7} hand consisting of pairs of 7 consecutive ranks in {suit_s}."
    },
    JP_YAKUDESC_59: {
        cn: "由{suit_m}的连续 7 个序数各 1 个对子组成的{pair7}。",
        tw: "由{suit_m}的連續 7 個序數各 1 個對子組成的{pair7}。",
        hk: "由{suit_m}嘅連續 7 個序數各 1 個對子組成嘅{pair7}。",
        ja: "{suit_m}の連続する 7 つの数の各牌を 1 対ずつ揃えた{pair7}。",
        en: "A {pair7} hand consisting of pairs of 7 consecutive ranks in {suit_m}."
    },
    JP_YAKUDESC_60: {
        cn: "{ui_ron}牌是他家宣告{JP_YAKUNAME_1}时打出的宣言牌。",
        tw: "{ui_ron}牌是他家宣告{JP_YAKUNAME_1}時打出的宣言牌。",
        hk: "{ui_ron}牌係其他家宣告{JP_YAKUNAME_1}嗰陣打出嘅宣言牌。",
        ja: "{ui_ron}牌が他家の{JP_YAKUNAME_1}宣言牌である。",
        en: "Winning by {ui_ron:lower} on another player's <span class='fan'>{JP_YAKUNAME_1}</span> declaration tile."
    },
    JP_YAKUDESC_61: {
        cn: "{ui_ron}牌是他家开杠后紧接着打出的舍牌。",
        tw: "{ui_ron}牌是他家開槓後緊接著打出的捨牌。",
        hk: "{ui_ron}牌係其他家開槓之後緊接住打出嘅捨牌。",
        ja: "{ui_ron}牌が他家の槓直後の捨て牌である。",
        en: "Winning by {ui_ron:lower} on the tile discarded by another player immediately after a kong."
    },
    JP_YAKUDESC_62: {
        cn: "{ui_draw}时，{ui_draw}牌是海底牌且为一{suit_p_short}。",
        tw: "{ui_draw}時，{ui_draw}牌是海底牌且為一{suit_p_short}。",
        hk: "{ui_draw}嗰陣，{ui_draw}牌係海底牌而且係一{suit_p_short}。",
        ja: "{ui_draw}の際、{ui_draw}牌が海底牌かつ一{suit_p_short}である。",
        en: "Winning by self-draw on 1 of {suit_p} as the final wall tile."
    },
    JP_YAKUDESC_63: {
        cn: "{ui_ron}时，{ui_ron}牌是河底牌且为九{suit_p_short}。",
        tw: "{ui_ron}時，{ui_ron}牌是河底牌且為九{suit_p_short}。",
        hk: "{ui_ron}嗰陣，{ui_ron}牌係河底牌而且係九{suit_p_short}。",
        ja: "{ui_ron}の際、{ui_ron}牌が河底牌かつ九{suit_p_short}である。",
        en: "Winning by {ui_ron:lower} on 9 of {suit_p} as the final discard."
    },
    JP_YAKUDESC_64: {
        cn: "{ui_draw}时，{ui_draw}牌是岭上牌且为五{suit_p_short}。",
        tw: "{ui_draw}時，{ui_draw}牌是嶺上牌且為五{suit_p_short}。",
        hk: "{ui_draw}嗰陣，{ui_draw}牌係嶺上牌而且係五{suit_p_short}。",
        ja: "{ui_draw}の際、{ui_draw}牌が嶺上牌かつ五{suit_p_short}である。",
        en: "Winning by self-draw on 5 of {suit_p} as a replacement tile."
    },
    JP_YAKUDESC_65: {
        cn: "{ui_ron}时，{ui_ron}牌是他家{kb_extend_kong}的二{suit_s_short}。",
        tw: "{ui_ron}時，{ui_ron}牌是他家{kb_extend_kong}的二{suit_s_short}。",
        hk: "{ui_ron}嗰陣，{ui_ron}牌係其他家{kb_extend_kong}嘅二{suit_s_short}。",
        ja: "{ui_ron}の際、{ui_ron}牌が他家の{kb_extend_kong}した二{suit_s_short}である。",
        en: "Winning by {ui_ron:lower} on 2 of {suit_s} from another player's extended kong."
    },
    JP_YAKUDESC_66: {
        cn: "本局无人鸣牌时，在自己的第一回合宣告{JP_YAKUNAME_1}，且{ui_draw}牌是海底牌或{ui_ron}牌是河底牌。",
        tw: "本局無人鳴牌時，在自己的第一輪宣告{JP_YAKUNAME_1}，且{ui_draw}牌是海底牌或{ui_ron}牌是河底牌。",
        hk: "本局冇人鳴牌嗰陣，喺自己嘅第一巡宣告{JP_YAKUNAME_1}，而且{ui_draw}牌係海底牌或者{ui_ron}牌係河底牌。",
        ja: "対局開始から誰の鳴きも挟まず自分の第一ツモ巡に{JP_YAKUNAME_1}を宣言し、{ui_draw}牌が海底牌または{ui_ron}牌が河底牌である。",
        en: "Declaring <span class='fan'>{JP_YAKUNAME_1}</span> on one's first uninterrupted turn with no prior calls, and winning by self-draw on the final wall tile or by {ui_ron:lower} on the final discard."
    },
    JP_YAKUDESC_67: {
        cn: "同时包含{suit_m}、{suit_p}、{suit_s}、风牌与三元牌。",
        tw: "同時包含{suit_m}、{suit_p}、{suit_s}、風牌與三元牌。",
        hk: "同時包含{suit_m}、{suit_p}、{suit_s}、風牌同三元牌。",
        ja: "{suit_m}・{suit_p}・{suit_s}・風牌・三元牌のすべてを含む。",
        en: "Contains {suit_m}, {suit_p}, {suit_s}, winds, and dragons."
    },
    JP_YAKUDESC_67_NO7: {
        cn: "同时包含{suit_m}、{suit_p}、{suit_s}、风牌与三元牌（不含{pair7}）。",
        tw: "同時包含{suit_m}、{suit_p}、{suit_s}、風牌與三元牌（不含{pair7}）。",
        hk: "同時包含{suit_m}、{suit_p}、{suit_s}、風牌同三元牌（唔包{pair7}）。",
        ja: "{suit_m}・{suit_p}・{suit_s}・風牌・三元牌のすべてを含む（{pair7}不可）。",
        en: "Contains {suit_m}, {suit_p}, {suit_s}, winds, and dragons ({pair7} disallowed)."
    },
    JP_YAKUDESC_67_TOI: {
        cn: "所有面子均为刻子，且同时包含{suit_m}、{suit_p}、{suit_s}、风牌与三元牌。",
        tw: "所有面子均為刻子，且同時包含{suit_m}、{suit_p}、{suit_s}、風牌與三元牌。",
        hk: "所有面子都係刻子，而且同時包含{suit_m}、{suit_p}、{suit_s}、風牌同三元牌。",
        ja: "すべての面子が刻子で、かつ{suit_m}・{suit_p}・{suit_s}・風牌・三元牌のすべてを含む。",
        en: "All melds are pungs and the hand contains {suit_m}, {suit_p}, {suit_s}, winds, and dragons."
    },
    JP_YAKUDESC_67_SEAT: {
        cn: "同时包含{suit_m}、{suit_p}、{suit_s}、风牌与三元牌，且雀头为{jp_seat_wind}。",
        tw: "同時包含{suit_m}、{suit_p}、{suit_s}、風牌與三元牌，且雀頭為{jp_seat_wind}。",
        hk: "同時包含{suit_m}、{suit_p}、{suit_s}、風牌同三元牌，而且將眼係{jp_seat_wind}。",
        ja: "{suit_m}・{suit_p}・{suit_s}・風牌・三元牌のすべてを含み、かつ雀頭が{jp_seat_wind}である。",
        en: "Contains {suit_m}, {suit_p}, {suit_s}, winds, and dragons, with a pair of the {jp_seat_wind:lower}."
    },
    JP_YAKUDESC_67_TOI_SEAT: {
        cn: "所有面子均为刻子，雀头为{jp_seat_wind}，且同时包含{suit_m}、{suit_p}、{suit_s}、风牌与三元牌。",
        tw: "所有面子均為刻子，雀頭為{jp_seat_wind}，且同時包含{suit_m}、{suit_p}、{suit_s}、風牌與三元牌。",
        hk: "所有面子都係刻子，將眼係{jp_seat_wind}，而且同時包含{suit_m}、{suit_p}、{suit_s}、風牌同三元牌。",
        ja: "すべての面子が刻子、雀頭が{jp_seat_wind}で、かつ{suit_m}・{suit_p}・{suit_s}・風牌・三元牌のすべてを含む。",
        en: "All melds are pungs, the pair consists of the {jp_seat_wind:lower}, and the hand contains {suit_m}, {suit_p}, {suit_s}, winds, and dragons."
    },
    JP_YAKUDESC_68: {
        cn: "所有面子均为{rule_fan_furo}，手牌仅余雀头。",
        tw: "所有面子均為{rule_fan_furo}，手牌僅餘雀頭。",
        hk: "所有面子都係{rule_fan_furo}，手牌淨係得返將眼。",
        ja: "すべての面子が{rule_fan_furo}であり、手牌が雀頭のみである。",
        en: "All melds are open, leaving only the pair in the closed hand."
    },
    JP_YAKUDESC_69: {
        cn: "{player_3}麻将中，{card_wind_30}的刻子。",
        tw: "{player_3}麻將中，{card_wind_30}的刻子。",
        hk: "{player_3}麻雀入面，{card_wind_30}嘅刻子。",
        ja: "{player_3}麻雀での{card_wind_30}の刻子。",
        en: "In {player_3:lower} mahjong, a pung of {card_wind_30}."
    },
    JP_YAKUDESC_70: {
        cn: "3 个风牌的刻子。",
        tw: "3 個風牌的刻子。",
        hk: "3 個風牌嘅刻子。",
        ja: "風牌の刻子 3 組。",
        en: "3 pungs of winds."
    },
    JP_YAKUDESC_70_NS: {
        cn: "不含{jp_seat_wind}的 3 个风牌刻子。",
        tw: "不含{jp_seat_wind}的 3 個風牌刻子。",
        hk: "唔包{jp_seat_wind}嘅 3 個風牌刻子。",
        ja: "{jp_seat_wind}以外の風牌の刻子 3 組。",
        en: "Pungs of 3 winds other than the {jp_seat_wind:lower}."
    },
    JP_YAKUDESC_70_NP: {
        cn: "不含{jp_prevailing_wind}的 3 个风牌刻子。",
        tw: "不含{jp_prevailing_wind}的 3 個風牌刻子。",
        hk: "唔包{jp_prevailing_wind}嘅 3 個風牌刻子。",
        ja: "{jp_prevailing_wind}以外の風牌の刻子 3 組。",
        en: "Pungs of 3 winds other than the {jp_prevailing_wind:lower}."
    },
    JP_YAKUDESC_70_NS_NP: {
        cn: "不含{jp_seat_wind}与{jp_prevailing_wind}的 3 个风牌刻子。",
        tw: "不含{jp_seat_wind}與{jp_prevailing_wind}的 3 個風牌刻子。",
        hk: "唔包{jp_seat_wind}同{jp_prevailing_wind}嘅 3 個風牌刻子。",
        ja: "{jp_seat_wind}・{jp_prevailing_wind}以外の風牌の刻子 3 組。",
        en: "Pungs of 3 winds other than the {jp_seat_wind:lower} and {jp_prevailing_wind:lower}."
    },
    JP_YAKUDESC_70_D: {
        cn: "{dealer}{win}时，3 个风牌的刻子。",
        tw: "{dealer}{win}時，3 個風牌的刻子。",
        hk: "{dealer}{win}嗰陣，3 個風牌嘅刻子。",
        ja: "{dealer}の{win}における風牌の刻子 3 組。",
        en: "Winning as the {dealer:lower} with 3 pungs of winds."
    },
    JP_YAKUDESC_70_NS_D: {
        cn: "{dealer}{win}时，不含{jp_seat_wind}的 3 个风牌刻子。",
        tw: "{dealer}{win}時，不含{jp_seat_wind}的 3 個風牌刻子。",
        hk: "{dealer}{win}嗰陣，唔包{jp_seat_wind}嘅 3 個風牌刻子。",
        ja: "{dealer}の{win}における{jp_seat_wind}以外の風牌の刻子 3 組。",
        en: "Winning as the {dealer:lower} with pungs of 3 winds other than the {jp_seat_wind:lower}."
    },
    JP_YAKUDESC_70_NP_D: {
        cn: "{dealer}{win}时，不含{jp_prevailing_wind}的 3 个风牌刻子。",
        tw: "{dealer}{win}時，不含{jp_prevailing_wind}的 3 個風牌刻子。",
        hk: "{dealer}{win}嗰陣，唔包{jp_prevailing_wind}嘅 3 個風牌刻子。",
        ja: "{dealer}の{win}における{jp_prevailing_wind}以外の風牌の刻子 3 組。",
        en: "Winning as the {dealer:lower} with pungs of 3 winds other than the {jp_prevailing_wind:lower}."
    },
    JP_YAKUDESC_70_NS_NP_D: {
        cn: "{dealer}{win}时，不含{jp_seat_wind}与{jp_prevailing_wind}的 3 个风牌刻子。",
        tw: "{dealer}{win}時，不含{jp_seat_wind}與{jp_prevailing_wind}的 3 個風牌刻子。",
        hk: "{dealer}{win}嗰陣，唔包{jp_seat_wind}同{jp_prevailing_wind}嘅 3 個風牌刻子。",
        ja: "{dealer}の{win}における{jp_seat_wind}・{jp_prevailing_wind}以外の風牌の刻子 3 組。",
        en: "Winning as the {dealer:lower} with pungs of 3 winds other than the {jp_seat_wind:lower} and {jp_prevailing_wind:lower}."
    },
    JP_YAKUDESC_71: {
        cn: "公开手牌{JP_YAKUNAME_1}状态下{win}。",
        tw: "公開手牌{JP_YAKUNAME_1}狀態下{win}。",
        hk: "公開手牌{JP_YAKUNAME_1}狀態下{win}。",
        ja: "手牌を公開した{JP_YAKUNAME_1}の状態で{win}する。",
        en: "Winning in an open <span class='fan'>{JP_YAKUNAME_1}</span> state."
    },
    JP_YAKUDESC_72: {
        cn: "所有牌均为{suit_m}牌，且序数之和不少于 100。",
        tw: "所有牌均為{suit_m}牌，且序數之和不少於 100。",
        hk: "所有牌都係{suit_m}牌，而且序數之和唔少過 100。",
        ja: "すべての牌が{suit_m}であり、数の合計が 100 以上である。",
        en: "All tiles are {suit_m}, and their ranks sum to at least 100."
    },
    JP_YAKUDESC_72_NONE: {
        cn: "未允许任何花色，无法成立。",
        tw: "未允許任何花色，無法成立。",
        hk: "未准許任何花色，無法成立。",
        ja: "対象となる色が指定されていないため、成立しない。",
        en: "Cannot be formed when no suit is allowed."
    },
    JP_YAKUDESC_72_ANY_1: {
        cn: "%1牌的序数之和不少于 100。",
        tw: "%1牌的序數之和不少於 100。",
        hk: "%1牌嘅序數之和唔少過 100。",
        ja: "%1の数の合計が 100 以上である。",
        en: "The ranks of %1 tiles sum to at least 100."
    },
    JP_YAKUDESC_72_ANY_2: {
        cn: "%1牌或%2牌任一花色的序数之和不少于 100。",
        tw: "%1牌或%2牌任一花色的序數之和不少於 100。",
        hk: "%1牌或者%2牌任何一種花色嘅序數之和唔少過 100。",
        ja: "%1または%2のいずれか一色の数の合計が 100 以上である。",
        en: "Tiles of %1 or %2 have ranks summing to at least 100 in a single suit."
    },
    JP_YAKUDESC_72_ANY_3: {
        cn: "任意一种花色的序数之和不少于 100。",
        tw: "任意一種花色的序數之和不少於 100。",
        hk: "任何一種花色嘅序數之和唔少過 100。",
        ja: "いずれか一色の数牌の数の合計が 100 以上である。",
        en: "Tiles of any single suit have ranks summing to at least 100."
    },
    JP_YAKUDESC_72_SUBJ_HALF: { cn: "所有数牌", tw: "所有序數牌", hk: "所有序數牌", ja: "すべての数牌が", en: "All suited tiles " },
    JP_YAKUDESC_72_SUBJ_PURE: { cn: "所有牌", tw: "所有牌", hk: "所有牌", ja: "すべての牌が", en: "All tiles " },
    JP_YAKUDESC_72_PRED_1: { cn: "均为%1牌", tw: "均為%1牌", hk: "都係%1牌", ja: "%1であり、", en: "are %1" },
    JP_YAKUDESC_72_PRED_2: { cn: "均为%1牌或均为%2牌", tw: "均為%1牌或均為%2牌", hk: "都係%1牌或者都係%2牌", ja: "%1のみ、または%2のみであり、", en: "are either all %1 or all %2" },
    JP_YAKUDESC_72_PRED_3_HALF: { cn: "均为同一种花色", tw: "均為同一種花色", hk: "都係同一種花色", ja: "同じ一色であり、", en: "belong to a single suit" },
    JP_YAKUDESC_72_PRED_3_PURE: { cn: "均为同一种花色的数牌", tw: "均為同一種花色的序數牌", hk: "都係同一種花色嘅序數牌", ja: "同じ一色の数牌であり、", en: "are suited tiles of a single suit" },
    JP_YAKUDESC_72_TAIL_HALF: {
        cn: "，且数牌序数之和不少于 100。",
        tw: "，且序數牌的序數之和不少於 100。",
        hk: "，而且序數牌嘅序數之和唔少過 100。",
        ja: "その数牌の数の合計が 100 以上である。",
        en: ", and their ranks sum to at least 100."
    },
    JP_YAKUDESC_72_TAIL_PURE: {
        cn: "，且序数之和不少于 100。",
        tw: "，且序數之和不少於 100。",
        hk: "，而且序數之和唔少過 100。",
        ja: "数の合計が 100 以上である。",
        en: ", and their ranks sum to at least 100."
    },
    JP_YAKUDESC_73: {
        cn: "2 对互不相交且序数组合相同的顺子，每对由 2 个相同的顺子组成。",
        tw: "2 對互不相交且序數組合相同的順子，每對由 2 個相同的順子組成。",
        hk: "2 對互不相交而且序數組合相同嘅順子，每對由 2 個相同嘅順子組成。",
        ja: "互いに重複せず数が同じ 2 対の順子で、各対が同じ順子 2 組からなる。",
        en: "2 disjoint pairs of identical chows sharing the same ranks."
    },

    // --- JP Fu Definitions (JP_FUDESC_0..19) ---
    JP_FUDESC_0: {
        cn: "中张牌组成的明刻。",
        tw: "中張牌組成的明刻。",
        hk: "中張牌組成嘅明刻。",
        ja: "中張牌で構成された明刻。",
        en: "An open pung of simple tiles."
    },
    JP_FUDESC_1: {
        cn: "幺九牌组成的明刻。",
        tw: "么九牌組成的明刻。",
        hk: "幺九牌組成嘅明刻。",
        ja: "么九牌で構成された明刻。",
        en: "An open pung of terminal or honor tiles."
    },
    JP_FUDESC_2: {
        cn: "中张牌组成的暗刻。",
        tw: "中張牌組成的暗刻。",
        hk: "中張牌組成嘅暗刻。",
        ja: "中張牌で構成された暗刻。",
        en: "A concealed pung of simple tiles."
    },
    JP_FUDESC_3: {
        cn: "幺九牌组成的暗刻。",
        tw: "么九牌組成的暗刻。",
        hk: "幺九牌組成嘅暗刻。",
        ja: "么九牌で構成された暗刻。",
        en: "A concealed pung of terminal or honor tiles."
    },
    JP_FUDESC_4: {
        cn: "中张牌组成的{kb_expose_kong}。",
        tw: "中張牌組成的{kb_expose_kong}。",
        hk: "中張牌組成嘅{kb_expose_kong}。",
        ja: "中張牌で構成された明槓。",
        en: "An open kong of simple tiles."
    },
    JP_FUDESC_5: {
        cn: "幺九牌组成的{kb_expose_kong}。",
        tw: "么九牌組成的{kb_expose_kong}。",
        hk: "幺九牌組成嘅{kb_expose_kong}。",
        ja: "么九牌で構成された明槓。",
        en: "An open kong of terminal or honor tiles."
    },
    JP_FUDESC_6: {
        cn: "中张牌组成的{kang}。",
        tw: "中張牌組成的{kang}。",
        hk: "中張牌組成嘅{kang}。",
        ja: "中張牌で構成された{kang}。",
        en: "A concealed kong of simple tiles."
    },
    JP_FUDESC_7: {
        cn: "幺九牌组成的{kang}。",
        tw: "么九牌組成的{kang}。",
        hk: "幺九牌組成嘅{kang}。",
        ja: "么九牌で構成された{kang}。",
        en: "A concealed kong of terminal or honor tiles."
    },
    JP_FUDESC_8: {
        cn: "{normal}{win}时的基础{JP_FU_unit}。",
        tw: "{normal}{win}時的基礎{JP_FU_unit}。",
        hk: "{normal}{win}嗰陣嘅基礎{JP_FU_unit}。",
        ja: "{normal}で{win}した際の基本{JP_FU_unit}。",
        en: "Base minipoints for a {normal} win."
    },
    JP_FUDESC_9: {
        cn: "{GB_FANNAME_62}状态下{ui_ron}时的{normal}基础{JP_FU_unit}。",
        tw: "{GB_FANNAME_62}狀態下{ui_ron}時的{normal}基礎{JP_FU_unit}。",
        hk: "{GB_FANNAME_62}狀態下{ui_ron}嗰陣嘅{normal}基礎{JP_FU_unit}。",
        ja: "{GB_FANNAME_62}の状態で{ui_ron}した際の{normal}の基本{JP_FU_unit}。",
        en: "Base minipoints for a {normal} win by {ui_ron:lower} with a concealed hand."
    },
    JP_FUDESC_10: {
        cn: "{pair7}{win}时的固定{JP_FU_unit}，不叠加其他{JP_FU_unit}。",
        tw: "{pair7}{win}時的固定{JP_FU_unit}，不疊加其他{JP_FU_unit}。",
        hk: "{pair7}{win}嗰陣嘅固定{JP_FU_unit}，唔疊加其他{JP_FU_unit}。",
        ja: "{pair7}で{win}した際の固定の{JP_FU_unit}であり、他の{JP_FU_unit}は加算しない。",
        en: "Fixed minipoints for winning with {pair7}; no other minipoints are added."
    },
    JP_FUDESC_11: {
        cn: "{normal}{ui_draw}{win}且没有{JP_YAKUNAME_10}时计入的{JP_FU_unit}。",
        tw: "{normal}{ui_draw}{win}且沒有{JP_YAKUNAME_10}時計入的{JP_FU_unit}。",
        hk: "{normal}{ui_draw}{win}而且冇{JP_YAKUNAME_10}嗰陣計入嘅{JP_FU_unit}。",
        ja: "{normal}で{ui_draw}{win}し、かつ{JP_YAKUNAME_10}が成立しない場合に加算される{JP_FU_unit}。",
        en: "Awarded for a {normal} win by self-draw without <span class='fan'>{JP_YAKUNAME_10}</span>."
    },
    JP_FUDESC_12: {
        cn: "雀头为{jp_prevailing_wind}。",
        tw: "雀頭為{jp_prevailing_wind}。",
        hk: "將眼係{jp_prevailing_wind}。",
        ja: "雀頭が{jp_prevailing_wind}である。",
        en: "The pair consists of the {jp_prevailing_wind:lower}."
    },
    JP_FUDESC_13: {
        cn: "雀头为{jp_seat_wind}。",
        tw: "雀頭為{jp_seat_wind}。",
        hk: "將眼係{jp_seat_wind}。",
        ja: "雀頭が{jp_seat_wind}である。",
        en: "The pair consists of the {jp_seat_wind:lower}."
    },
    JP_FUDESC_14: {
        cn: "雀头为白。",
        tw: "雀頭為白。",
        hk: "將眼係白。",
        ja: "雀頭が白である。",
        en: "The pair consists of White Dragons."
    },
    JP_FUDESC_15: {
        cn: "雀头为发。",
        tw: "雀頭為發。",
        hk: "將眼係發。",
        ja: "雀頭が発である。",
        en: "The pair consists of Green Dragons."
    },
    JP_FUDESC_16: {
        cn: "雀头为中。",
        tw: "雀頭為中。",
        hk: "將眼係中。",
        ja: "雀頭が中である。",
        en: "The pair consists of Red Dragons."
    },
    JP_FUDESC_17: {
        cn: "{win_tile}在一个顺子中，且该顺子序数组合为 123、{win_tile}序数为 3，或序数组合为 789、{win_tile}序数为 7。",
        tw: "{win_tile}在一個順子中，且該順子序數組合為 123、{win_tile}序數為 3，或序數組合為 789、{win_tile}序數為 7。",
        hk: "{win_tile}喺個順子入面，而且嗰個順子序數組合係 123、{win_tile}序數係 3，或者序數組合係 789、{win_tile}序數係 7。",
        ja: "{win_tile}が順子に含まれ、その順子の数の並びが 123 で{win_tile}が 3、または 789 で{win_tile}が 7 である。",
        en: "The {win_tile} is the 3 of a 123 chow, or the 7 of a 789 chow."
    },
    JP_FUDESC_18: {
        cn: "{win_tile}在一个顺子中，且{win_tile}的序数为该顺子序数的中位数。",
        tw: "{win_tile}在一個順子中，且{win_tile}的序數為該順子序數的中位數。",
        hk: "{win_tile}喺個順子入面，而且{win_tile}嘅序數係嗰個順子序數嘅中位數。",
        ja: "{win_tile}が順子に含まれ、その順子の中央の数である。",
        en: "The {win_tile} is in a chow and its rank is the median of the chow's ranks."
    },
    JP_FUDESC_19: {
        cn: "{win_tile}在雀头中。",
        tw: "{win_tile}在雀頭中。",
        hk: "{win_tile}喺對眼入面。",
        ja: "{win_tile}が雀頭に含まれる。",
        en: "The {win_tile} is in the pair."
    },

    // --- SC Fan Descriptions ---
    SC_FANDESC_2: {
        cn: "所有牌均为序数等于 2、5 或 8 的牌。",
        tw: "所有牌均為序數等於 2、5 或 8 的牌。",
        hk: "所有牌都係序數等於 2、5 或者 8 嘅牌。",
        ja: "すべての牌が数 2・5・8 のいずれかの数牌である。",
        en: "All tiles are suited tiles of rank 2, 5, or 8."
    },
    SC_FANDESC_6: {
        cn: "所有面子均为{rule_fan_furo}的刻子或{kb_conceal_kong}，手牌仅余雀头。",
        tw: "所有面子均為{rule_fan_furo}的刻子或{kb_conceal_kong}，手牌僅餘雀頭。",
        hk: "所有面子都係{rule_fan_furo}嘅刻子或者{kb_conceal_kong}，手牌淨係得返將眼。",
        ja: "すべての面子が{rule_fan_furo}した刻子または{kb_conceal_kong}であり、手牌が雀頭のみである。",
        en: "All melds are open pungs or kongs (including concealed kongs), leaving only the pair in the closed hand."
    },
    SC_FANDESC_7: {
        cn: "{win}中 4 张相同牌名的牌。",
        tw: "{win}中 4 張相同牌名的牌。",
        hk: "{win}入面有 4 張相同牌名嘅牌。",
        ja: "{win}形に含まれる同名の牌 4 枚。",
        en: "4 copies of the same tile in a winning hand."
    },
    SC_FANDESC_9: {
        cn: "{ui_claim}牌是他家开杠后紧接着打出的舍牌。",
        tw: "{ui_claim}牌是他家開槓後緊接著打出的捨牌。",
        hk: "{ui_claim}牌係其他家開槓之後緊接住打出嘅捨牌。",
        ja: "{ui_claim}牌が他家の槓直後の捨て牌である。",
        en: "Winning by {ui_claim:lower} on the tile discarded by another player immediately after a kong."
    },
    SC_FANDESC_11: {
        cn: "{ui_draw}时，{ui_draw}牌是海底牌；或{ui_claim}时，{ui_claim}牌是河底牌。",
        tw: "{ui_draw}時，{ui_draw}牌是海底牌；或{ui_claim}時，{ui_claim}牌是河底牌。",
        hk: "{ui_draw}嗰陣，{ui_draw}牌係海底牌；或者{ui_claim}嗰陣，{ui_claim}牌係河底牌。",
        ja: "{ui_draw}の際、{ui_draw}牌が海底牌であるか、または{ui_claim}の際、{ui_claim}牌が河底牌である。",
        en: "Winning by self-draw on the final wall tile, or by {ui_claim:lower} on the final discard."
    },
    SC_FANDESC_13: {
        cn: "除{SC_FAN_NAME_12}外，在{ui_first_turn}内{win}。",
        tw: "除{SC_FAN_NAME_12}外，在{ui_first_turn}內{win}。",
        hk: "除咗{SC_FAN_NAME_12}之外，喺{ui_first_turn}內{win}。",
        ja: "{SC_FAN_NAME_12}を除き、{ui_first_turn}内に{win}する。",
        en: "Winning within the {ui_first_turn:lower} other than <span class='fan'>{SC_FAN_NAME_12}</span>."
    },

    // --- TW Fan Descriptions ---
    TW_FANDESC_1: {
        cn: "作为{TW_FAN_NAME_1}{win}时另行计入的{TW_FAN_unit}数。",
        tw: "作為{TW_FAN_NAME_1}{win}時另行計入的{TW_FAN_unit}數。",
        hk: "做{TW_FAN_NAME_1}{win}嗰陣另行計入嘅{TW_FAN_unit}數。",
        ja: "{TW_FAN_NAME_1}として{win}した際に加算される。",
        en: "Scored when winning as the {dealer:lower}."
    },
    TW_FANDESC_2: {
        cn: "{TW_FAN_NAME_1}连续坐庄 N 次时，按{TW_FAN_NAME_2}次数 N 计入的{TW_FAN_unit}数（{TW_FAN_NAME_3}另计）。",
        tw: "{TW_FAN_NAME_1}連續坐莊 N 次時，按{TW_FAN_NAME_2}次數 N 計入的{TW_FAN_unit}數（{TW_FAN_NAME_3}另計）。",
        hk: "{TW_FAN_NAME_1}連續坐莊 N 次嗰陣，按{TW_FAN_NAME_2}次數 N 計入嘅{TW_FAN_unit}數（{TW_FAN_NAME_3}另計）。",
        ja: "{TW_FAN_NAME_1}が N 回連続で{TW_FAN_NAME_2}している場合に N 回分加算される（{TW_FAN_NAME_3}は別計）。",
        en: "Scored N times for N consecutive {dealer:lower} wins (<span class='fan'>{TW_FAN_NAME_3}</span> counted separately)."
    },
    TW_FANDESC_3: {
        cn: "{TW_FAN_NAME_1}{TW_FAN_NAME_2} N 次时，与{TW_FAN_NAME_2}合并另计的 N 次附加{TW_FAN_unit}数。",
        tw: "{TW_FAN_NAME_1}{TW_FAN_NAME_2} N 次時，與{TW_FAN_NAME_2}合併另計的 N 次附加{TW_FAN_unit}數。",
        hk: "{TW_FAN_NAME_1}{TW_FAN_NAME_2} N 次嗰陣，同{TW_FAN_NAME_2}合併另計嘅 N 次附加{TW_FAN_unit}數。",
        ja: "{TW_FAN_NAME_1}の N 回{TW_FAN_NAME_2}に伴い、{TW_FAN_NAME_2}とあわせて N 回分加算される。",
        en: "Bonus N times added alongside <span class='fan'>{TW_FAN_NAME_2}</span> on N consecutive {dealer:lower} wins."
    },
    TW_FANDESC_9: {
        cn: "补到与{gb_seat_wind}对应的{flowers}，每张计一次。",
        tw: "補到與{gb_seat_wind}對應的{flowers}，每張計一次。",
        hk: "補到同{gb_seat_wind}對應嘅{flowers}，每張計一次。",
        ja: "{gb_seat_wind}に対応する{flowers}を補花する（1 枚ごとに加算）。",
        en: "Collecting a flower tile matching the {gb_seat_wind:lower}; scored per tile."
    },
    TW_FANDESC_12: {
        cn: "以{GB_FANNAME_77}、{GB_FANNAME_78}或{GB_FANNAME_79}形式{win}（默认仅当只{ready} 1 种牌时成立）。",
        tw: "以{GB_FANNAME_77}、{GB_FANNAME_78}或{JP_FUNAME_19}形式{win}（預設僅當只{ready} 1 種牌時成立）。",
        hk: "以{GB_FANNAME_77}、{GB_FANNAME_78}或者{GB_FANNAME_79}形式{win}（預設淨係喺只{ready} 1 種牌嗰陣先成立）。",
        ja: "{JP_FUNAME_17}・{JP_FUNAME_18}・{JP_FUNAME_19}のいずれかで{win}する（初期設定では 1 種待ちのみ成立）。",
        en: "Winning on an edge, closed, or pair wait (by default requires waiting on a single tile type only)."
    },
    TW_FANDESC_13: {
        cn: "所有面子均为{rule_fan_furo}，手牌仅余雀头，并以{ui_draw}方式{win}。",
        tw: "所有面子均為{rule_fan_furo}，手牌僅餘雀頭，並以{ui_draw}方式{win}。",
        hk: "所有面子都係{rule_fan_furo}，手牌淨係得返將眼，而且用{ui_draw}方式{win}。",
        ja: "すべての面子が{rule_fan_furo}であり、手牌が雀頭のみの状態で{ui_draw}する。",
        en: "Winning by self-draw with all melds open and only the pair remaining in the closed hand."
    },
    TW_FANDESC_17: {
        cn: "所有面子均为顺子，无{flowers}与{suit_z}，非{ui_draw}且以两面{ready}{win}。",
        tw: "所有面子均為順子，無{flowers}與{suit_z}，非{ui_draw}且以兩面{ready}{win}。",
        hk: "所有面子都係順子，冇{flowers}同{suit_z}，唔係{ui_draw}而且用兩面{ready}{win}。",
        ja: "すべての面子が順子で{flowers}・{suit_z}がなく、{ui_claim}かつ両面待ちで{win}する。",
        en: "Winning by {ui_claim:lower} on a two-sided wait with all sequences, no flowers, and no {suit_z}."
    },
    TW_FANDESC_19: {
        cn: "集齐{card_flower_34}、{card_flower_35}、{card_flower_36}、{card_flower_37}或{card_flower_38}、{card_flower_39}、{card_flower_40}、{card_flower_41}整组 4 张{flowers}。",
        tw: "集齊{card_flower_34}、{card_flower_35}、{card_flower_36}、{card_flower_37}或{card_flower_38}、{card_flower_39}、{card_flower_40}、{card_flower_41}整組 4 張{flowers}。",
        hk: "儲齊{card_flower_34}、{card_flower_35}、{card_flower_36}、{card_flower_37}或者{card_flower_38}、{card_flower_39}、{card_flower_40}、{card_flower_41}成組 4 張{flowers}。",
        ja: "{card_flower_34}・{card_flower_35}・{card_flower_36}・{card_flower_37}または{card_flower_38}・{card_flower_39}・{card_flower_40}・{card_flower_41}の 4 枚の{flowers}を揃える。",
        en: "Collecting a full set of 4 flowers ({card_flower_34}, {card_flower_35}, {card_flower_36}, {card_flower_37} or {card_flower_38}, {card_flower_39}, {card_flower_40}, {card_flower_41})."
    },
    TW_FANDESC_21: {
        cn: "{non_dealer}在{ui_first_turn}内无人鸣牌且尚未摸牌前宣布{ready}并{win}。",
        tw: "{non_dealer}在{ui_first_turn}內無人鳴牌且尚未摸牌前宣布{ready}並{win}。",
        hk: "{non_dealer}喺{ui_first_turn}內冇人鳴牌而且未摸牌前宣布{ready}並{win}。",
        ja: "対局開始から誰の鳴きも挟まず、{non_dealer}が最初の{ui_draw}の前に{ready}を宣言して{win}する。",
        en: "Declaring ready as a {non_dealer:lower} within the first turn before drawing with no prior calls and winning."
    },
    TW_FANDESC_27: {
        cn: "暗刻或{kang}共 5 个。",
        tw: "暗刻或{kang}共 5 個。",
        hk: "暗刻或者{kang}共 5 個。",
        ja: "暗刻または{kang}が計 5 組。",
        en: "5 melds, each a concealed triplet or concealed quad."
    },
    TW_FANDESC_32: {
        cn: "集齐全部 8 张{flowers}，补齐即可直接计为{win}。",
        tw: "集齊全部 8 張{flowers}，補齊即可直接計為{win}。",
        hk: "儲齊全部 8 張{flowers}，補齊就可以直接計做{win}。",
        ja: "{flowers} 8 枚すべてを揃える（揃えた時点で即{win}扱いとなる）。",
        en: "Collecting all 8 flower tiles, which immediately counts as a winning hand."
    },
    TW_FANDESC_32_PURE: {
        cn: "集齐全部 8 张{flowers}并直接花和（非花和时不计）。",
        tw: "集齊全部 8 張{flowers}並直接花胡（非花胡時不計）。",
        hk: "儲齊全部 8 張{flowers}並直接花糊（非花糊嗰陣唔計）。",
        ja: "{flowers} 8 枚すべてを揃えてそのまま{win}する（手牌での{win}時は加算しない）。",
        en: "Collecting all 8 flower tiles as a pure flower win (not scored on hand wins)."
    },
    TW_FANDESC_32_NONE: {
        cn: "未允许花和与非花和，无法成立。",
        tw: "未允許花胡與非花胡，無法成立。",
        hk: "未容許花糊同非花糊，無法成立。",
        ja: "{flowers}のみでの{win}および手牌{win}時の加算がともに認められていないため、成立しない。",
        en: "Cannot be formed when neither flower win nor non-flower win is allowed."
    },
    TW_FANDESC_34: {
        cn: "本局无人鸣牌，在{ui_first_turn}内{ui_claim}；或宣布{TW_FAN_NAME_26}后{JP_YAKUNAME_3}{win}。",
        tw: "本局無人鳴牌，在{ui_first_turn}內{ui_claim}；或宣布{TW_FAN_NAME_26}後{JP_YAKUNAME_3}{win}。",
        hk: "本局入面冇人鳴牌，喺{ui_first_turn}內{ui_claim}；或者宣布{TW_FAN_NAME_26}之後{JP_YAKUNAME_3}{win}。",
        ja: "対局開始から誰の鳴きも挟まず、{ui_first_turn}内に{ui_claim}{win}する。または{TW_FAN_NAME_26}宣言後に{JP_YAKUNAME_3}で{win}する。",
        en: "Winning by {ui_claim:lower} within the first turn with no prior calls, or winning on <span class='fan'>{JP_YAKUNAME_3}</span> after declaring <span class='fan'>{TW_FAN_NAME_26}</span>."
    },
    TW_FANDESC_37: {
        cn: "无{rule_fan_furo}且由 7 个对子与 1 个刻子组成的{win}。",
        tw: "無{rule_fan_furo}且由 7 個對子與 1 個刻子組成的{win}。",
        hk: "冇{rule_fan_furo}而且由 7 個對子同 1 個刻子組成嘅{win}。",
        ja: "{rule_fan_furo}がなく、7 組の対子と 1 組の刻子で構成される{win}。",
        en: "A winning hand without open melds consisting of 7 pairs and 1 triplet."
    },
    TW_FANDESC_38: {
        cn: "宣布{TW_FAN_NAME_21}后，自己未再打出牌且无人鸣牌的情况下{win}。",
        tw: "宣布{TW_FAN_NAME_21}後，自己未再打出牌且無人鳴牌的情況下{win}。",
        hk: "宣布{TW_FAN_NAME_21}之後，自己未再打出牌而且冇人鳴牌嘅情況下{win}。",
        ja: "{TW_FAN_NAME_21}を宣言した後、自分が打牌しておらず、かつ誰の鳴きもないまま{win}する。",
        en: "Winning after declaring <span class='fan'>{TW_FAN_NAME_21}</span> before making any subsequent discard, with no calls in between."
    },
    TW_FANDESC_7_ANY: {
        cn: "不区分{gb_prevalent_wind}与{gb_seat_wind}，任意风牌刻子或杠子每组计一次。",
        tw: "不區分{gb_prevalent_wind}與{gb_seat_wind}，任意風牌刻子或槓子每組計一次。",
        hk: "唔分{gb_prevalent_wind}同{gb_seat_wind}，任何風牌刻子或者槓子每組計一次。",
        ja: "{gb_prevalent_wind}・{gb_seat_wind}を問わず、任意の風牌の刻子・槓子 1 組ごとに加算される。",
        en: "Any wind pung or kong regardless of {gb_prevalent_wind:lower} or {gb_seat_wind:lower}; scored per meld."
    },
    TW_FANDESC_9_ANY: {
        cn: "不区分{gb_seat_wind}，每补 1 张{flowers}计一次。",
        tw: "不區分{gb_seat_wind}，每補 1 張{flowers}計一次。",
        hk: "唔分{gb_seat_wind}，每補 1 張{flowers}計一次。",
        ja: "{gb_seat_wind}を問わず、{flowers} 1 枚ごとに加算される。",
        en: "Collecting any flower tile regardless of {gb_seat_wind:lower}; scored per tile."
    },
    TW_FANDESC_42: {
        cn: "{win}时没有任何{suit_z}和{flowers}。",
        tw: "{win}時沒有任何{suit_z}和{flowers}。",
        hk: "{win}嗰陣冇任何{suit_z}同{flowers}。",
        ja: "{suit_z}と{flowers}を一切含まずに{win}する。",
        en: "Winning without any {suit_z} or {flowers:lower}."
    },
    TW_FANDESC_45: {
        cn: "起手配牌于{ui_first_turn}内集齐全部 8 张{flowers}，以{TW_FAN_NAME_32}或{TW_FAN_NAME_39}直接花和时额外加计。",
        tw: "起手配牌於{ui_first_turn}內集齊全部 8 張{flowers}，以{TW_FAN_NAME_32}或{TW_FAN_NAME_39}直接花胡時額外加計。",
        hk: "起手配牌喺{ui_first_turn}內儲齊全部 8 張{flowers}，以{TW_FAN_NAME_32}或者{TW_FAN_NAME_39}直接花糊嗰陣額外加計。",
        ja: "配牌から{ui_first_turn}内に{flowers} 8 枚すべてを揃え、{TW_FAN_NAME_32}または{TW_FAN_NAME_39}でそのまま{win}した場合に追加加算される。",
        en: "Additional bonus awarded when collecting all 8 flower tiles from the initial deal within the {ui_first_turn:lower} for a pure flower win via <span class='fan'>{TW_FAN_NAME_32}</span> or <span class='fan'>{TW_FAN_NAME_39}</span>."
    }
};

Object.assign(loc_all, rule_desc_loc_all);
if (typeof lang !== "undefined") setLoc(lang);
