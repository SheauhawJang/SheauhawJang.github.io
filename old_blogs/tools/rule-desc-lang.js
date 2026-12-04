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
        hk: "由同一種花色中連續 7 個序數各 1 個對子組成嘅{win}。",
        ja: "同じ色で連続する 7 つの数の各牌を 1 対ずつ揃えた{win}。",
        en: "A winning hand consisting of pairs of 7 consecutive ranks in a single suit."
    },
    GB_FANDESC_13: {
        cn: "由同一种花色中序数组合为 123 与 789 的顺子各 2 个，以及同花色序数为 5 的雀头组成的{win}。",
        tw: "由同一種花色中序數組合為 123 與 789 的順子各 2 個，以及同花色序數為 5 的雀頭組成的{win}。",
        hk: "由同一種花色中序數組合為 123 同 789 嘅順子各 2 個，以及同花色序數為 5 嘅雀頭組成嘅{win}。",
        ja: "同じ色で 123 と 789 の順子各 2 組、および同色の数 5 の雀頭で構成される{win}。",
        en: "A winning hand in a single suit consisting of 2 chows each of 123 and 789, and a pair of 5."
    },
    GB_FANDESC_16: {
        cn: "同一种花色中的 4 个顺子，各顺子序数的最小值构成公差为 1 或 2 的等差数列。",
        tw: "同一種花色中的 4 個順子，各順子序數的最小值構成公差為 1 或 2 的等差數列。",
        hk: "同一種花色中嘅 4 個順子，各順子序數嘅最小值構成公差為 1 或 2 嘅等差數列。",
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
        cn: "包含 7 种字牌的{GB_FANNAME_34}{win}。",
        tw: "包含 7 種字牌的{GB_FANNAME_34}{win}。",
        hk: "包含 7 種字牌嘅{GB_FANNAME_34}{win}。",
        ja: "7 種類の字牌をすべて含む{GB_FANNAME_34}の{win}。",
        en: "A <span class='fan'>{GB_FANNAME_34}</span> win containing all 7 honor tiles."
    },
    GB_FANDESC_21: {
        cn: "所有面子均为偶数序数刻子，且雀头由偶数序数牌组成。",
        tw: "所有面子均為偶數序數刻子，且雀頭由偶數序數牌組成。",
        hk: "所有面子都係偶數序數刻子，且雀頭由偶數序數牌組成。",
        ja: "すべての面子が偶数の数牌の刻子であり、かつ雀頭が偶数の数牌で構成される。",
        en: "All melds are pungs of even-ranked suited tiles, and the pair consists of even-ranked suited tiles."
    },
    GB_FANDESC_25: {
        cn: "所有牌均为序数为 7、8 或 9 的数牌。",
        tw: "所有牌均為序數為 7、8 或 9 的序數牌。",
        hk: "所有牌都係序數為 7、8 或 9 嘅序數牌。",
        ja: "すべての牌が数 7・8・9 のいずれかの数牌である。",
        en: "All tiles are suited tiles of rank 7, 8, or 9."
    },
    GB_FANDESC_26: {
        cn: "所有牌均为序数为 4、5 或 6 的数牌。",
        tw: "所有牌均為序數為 4、5 或 6 的序數牌。",
        hk: "所有牌都係序數為 4、5 或 6 嘅序數牌。",
        ja: "すべての牌が数 4・5・6 のいずれかの数牌である。",
        en: "All tiles are suited tiles of rank 4, 5, or 6."
    },
    GB_FANDESC_27: {
        cn: "所有牌均为序数为 1、2 或 3 的数牌。",
        tw: "所有牌均為序數為 1、2 或 3 的序數牌。",
        hk: "所有牌都係序數為 1、2 或 3 嘅序數牌。",
        ja: "すべての牌が数 1・2・3 のいずれかの数牌である。",
        en: "All tiles are suited tiles of rank 1, 2, or 3."
    },
    GB_FANDESC_29: {
        cn: "由两种花色各有序数组合为 123 与 789 的顺子各 1 个，以及第三种花色序数为 5 的雀头组成的{win}。",
        tw: "由兩種花色各有序數組合為 123 與 789 的順子各 1 個，以及第三種花色序數為 5 的雀頭組成的{win}。",
        hk: "由兩種花色各有序數組合為 123 同 789 嘅順子各 1 個，以及第三種花色序數為 5 嘅雀頭組成嘅{win}。",
        ja: "2 つの色のそれぞれで 123 と 789 の順子各 1 組、および 3 色目の数 5 の雀頭で構成される{win}。",
        en: "A winning hand consisting of 123 and 789 chows in each of two suits, and a pair of 5 in the third suit."
    },
    GB_FANDESC_30: {
        cn: "同一种花色中的 3 个顺子，各顺子序数的最小值构成公差为 1 或 2 的等差数列。",
        tw: "同一種花色中的 3 個順子，各順子序數的最小值構成公差為 1 或 2 的等差數列。",
        hk: "同一種花色中嘅 3 個順子，各順子序數嘅最小值構成公差為 1 或 2 嘅等差數列。",
        ja: "同じ色の 3 組の順子で、各順子の最小の数が公差 1 または 2 の等差数列をなす。",
        en: "3 chows in the same suit whose lowest ranks form an arithmetic progression with common difference 1 or 2."
    },
    GB_FANDESC_31: {
        cn: "每一个面子均包含序数为 5 的牌，且雀头的序数为 5。",
        tw: "每一個面子均包含序數為 5 的牌，且雀頭的序數為 5。",
        hk: "每一個面子都包含序數為 5 嘅牌，且雀頭嘅序數為 5。",
        ja: "すべての面子が数 5 の牌を含み、かつ雀頭が数 5 の牌である。",
        en: "Every meld contains a tile of rank 5, and the pair consists of tiles of rank 5."
    },
    GB_FANDESC_34: {
        cn: "从一组{GB_FANNAME_35}和 7 张不同的字牌组成的 16 张牌中挑选 14 张牌组成的{win}。",
        tw: "從一組{GB_FANNAME_35}和 7 張不同的字牌組成的 16 張牌中挑選 14 張牌組成的{win}。",
        hk: "從一組{GB_FANNAME_35}同 7 張唔同嘅字牌組成嘅 16 張牌入面挑選 14 張牌組成嘅{win}。",
        ja: "{GB_FANNAME_35} 1 組と異なる字牌 7 枚の計 16 枚から 14 枚を選んで揃える{win}。",
        en: "A winning hand consisting of 14 tiles chosen from the 16 tiles formed by a <span class='fan'>{GB_FANNAME_35}</span> and 7 different honor tiles."
    },
    GB_FANDESC_35: {
        cn: "有三种花色各 1 个特殊面子，序数组合分别为 147、258 与 369。",
        tw: "有三種花色各 1 個特殊面子，序數組合分別為 147、258 與 369。",
        hk: "有三種花色各 1 個特殊面子，序數組合分別為 147、258 同 369。",
        ja: "3 色それぞれに 147・258・369 の特殊な面子が 1 組ずつある。",
        en: "Contains 3 special melds of 147, 258, and 369, one in each suit."
    },
    GB_FANDESC_36: {
        cn: "所有牌均为序数大于 5 的数牌。",
        tw: "所有牌均為序數大於 5 的序數牌。",
        hk: "所有牌都係序數大於 5 嘅序數牌。",
        ja: "すべての牌が数 5 より大きい数牌である。",
        en: "All tiles are suited tiles of rank greater than 5."
    },
    GB_FANDESC_37: {
        cn: "所有牌均为序数小于 5 的数牌。",
        tw: "所有牌均為序數小於 5 的序數牌。",
        hk: "所有牌都係序數小於 5 嘅序數牌。",
        ja: "すべての牌が数 5 より小さい数牌である。",
        en: "All tiles are suited tiles of rank less than 5."
    },
    GB_FANDESC_40: {
        cn: "所有牌均属于一筒、二筒、三筒、四筒、五筒、八筒、九筒、二索、四索、五索、六索、八索、九索与白。",
        tw: "所有牌均屬於一筒、二筒、三筒、四筒、五筒、八筒、九筒、二索、四索、五索、六索、八索、九索與白。",
        hk: "所有牌都屬於一筒、二筒、三筒、四筒、五筒、八筒、九筒、二索、四索、五索、六索、八索、九索同白。",
        ja: "すべての牌が一筒・二筒・三筒・四筒・五筒・八筒・九筒・二索・四索・五索・六索・八索・九索・白のいずれかである。",
        en: "All tiles are among 1 Circles, 2 Circles, 3 Circles, 4 Circles, 5 Circles, 8 Circles, 9 Circles, 2 Bamboo, 4 Bamboo, 5 Bamboo, 6 Bamboo, 8 Bamboo, 9 Bamboo, and White Dragon."
    },
    GB_FANDESC_42: {
        cn: "三种花色各 1 个刻子，各刻子的序数构成公差为 1 的等差数列。",
        tw: "三種花色各 1 個刻子，各刻子的序數構成公差為 1 的等差數列。",
        hk: "三種花色各 1 個刻子，各刻子嘅序數構成公差為 1 嘅等差數列。",
        ja: "3 色それぞれに 1 組ずつの刻子があり、各刻子の数が公差 1 の等差数列をなす。",
        en: "3 pungs, one in each suit, whose ranks form an arithmetic progression with common difference 1."
    },
    GB_FANDESC_43: {
        cn: "不符合任何其他番种定义的{win}。",
        tw: "不符合任何其他番種定義的{win}。",
        hk: "唔符合任何其他番種定義嘅{win}。",
        ja: "他のどの役の定義にも当てはまらない{win}。",
        en: "A winning hand that matches no other fan definitions."
    },
    GB_FANDESC_46: {
        cn: "{ui_draw}时，{ui_draw}牌是开杠后立即摸入的岭上牌（补花后摸入的牌不算）。",
        tw: "{ui_draw}時，{ui_draw}牌是開槓後立即摸入的嶺上牌（補花後摸入的牌不算）。",
        hk: "{ui_draw}時，{ui_draw}牌係開槓之後即刻摸入嘅嶺上牌（補花之後摸入嘅牌唔算）。",
        ja: "{ui_draw}の際、{ui_draw}牌が槓の直後に引いた嶺上牌である（花牌の補充牌は含まない）。",
        en: "Winning by self-draw on a replacement tile drawn immediately after a kong (not after replacing a flower tile)."
    },
    GB_FANDESC_50: {
        cn: "三种花色各 1 个顺子，各顺子序数的最小值构成公差为 1 的等差数列。",
        tw: "三種花色各 1 個順子，各順子序數的最小值構成公差為 1 的等差數列。",
        hk: "三種花色各 1 個順子，各順子序數嘅最小值構成公差為 1 嘅等差數列。",
        ja: "3 色それぞれに 1 組ずつの順子があり、各順子の最小の数が公差 1 の等差数列をなす。",
        en: "3 chows, one in each suit, whose lowest ranks form an arithmetic progression with common difference 1."
    },
    GB_FANDESC_52: {
        cn: "所有面子均为副露，手牌仅余雀头，并以{ui_claim}方式{win}。",
        tw: "所有面子均為副露，手牌僅餘雀頭，並以{ui_claim}方式{win}。",
        hk: "所有面子都係副露，手牌淨係得返雀頭，並以{ui_claim}方式{win}。",
        ja: "すべての面子が副露であり、手牌が雀頭のみの状態で{ui_claim}により{win}する。",
        en: "All melds are open, leaving only the pair in the closed hand, and winning by claim."
    },
    GB_FANDESC_53: {
        cn: "恰好有 2 个暗杠。",
        tw: "恰好有 2 個暗槓。",
        hk: "恰好有 2 個暗槓。",
        ja: "暗槓がちょうど 2 組ある。",
        en: "Contains exactly 2 concealed kongs."
    },
    GB_FANDESC_54: {
        cn: "2 个三元牌的刻子。",
        tw: "2 個三元牌的刻子。",
        hk: "2 個三元牌嘅刻子。",
        ja: "三元牌の刻子 2 組。",
        en: "2 pungs of dragons."
    },
    GB_FANDESC_57: {
        cn: "恰好有 2 个杠子，且均为明杠。",
        tw: "恰好有 2 個槓子，且均為明槓。",
        hk: "恰好有 2 個槓子，且均為明槓。",
        ja: "槓子がちょうど 2 組あり、いずれも明槓である。",
        en: "Contains exactly 2 kongs, both melded."
    },
    GB_FANDESC_58: {
        cn: "除所和牌本身外，所有与所和牌牌名相同的牌均已被所有人可见。",
        tw: "除所和牌本身外，所有與所和牌牌名相同的牌均已被所有人可見。",
        hk: "除所食糊牌本身外，所有同所食糊牌牌名相同嘅牌均已被所有人可見。",
        ja: "和了牌そのものを除き、和了牌と同名の牌がすべて全員に見える状態である。",
        en: "Other than the winning tile itself, all other copies of that tile are visible to all players."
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
        en: "A pung of the prevalent wind."
    },
    GB_FANDESC_61: {
        cn: "{gb_seat_wind}的刻子。",
        tw: "{gb_seat_wind}的刻子。",
        hk: "{gb_seat_wind}嘅刻子。",
        ja: "{gb_seat_wind}の刻子。",
        en: "A pung of the seat wind."
    },
    GB_FANDESC_62: {
        cn: "无副露的{win}。",
        tw: "無副露的{win}。",
        hk: "無副露嘅{win}。",
        ja: "副露のない{win}。",
        en: "A winning hand without open melds."
    },
    GB_FANDESC_63: {
        cn: "所有面子均为顺子，且雀头不为字牌。",
        tw: "所有面子均為順子，且雀頭不為字牌。",
        hk: "所有面子都係順子，且雀頭唔係字牌。",
        ja: "すべての面子が順子であり、かつ雀頭が字牌ではない。",
        en: "All melds are chows, and the pair does not consist of honor tiles."
    },
    GB_FANDESC_64: {
        cn: "{win}中 4 张相同牌名的牌（不包括杠子）。",
        tw: "{win}中 4 張相同牌名的牌（不包括槓子）。",
        hk: "{win}中 4 張相同牌名嘅牌（唔包括槓子）。",
        ja: "{win}に含まれる同名の牌 4 枚（槓子を除く）。",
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
        hk: "暗刻或{kang}共 2 個。",
        ja: "暗刻または{kang}が計 2 組。",
        en: "2 melds, each a concealed pung or concealed kong."
    },
    GB_FANDESC_67: {
        cn: "恰好有 1 个暗杠。",
        tw: "恰好有 1 個暗槓。",
        hk: "恰好有 1 個暗槓。",
        ja: "暗槓がちょうど 1 組ある。",
        en: "Contains exactly 1 concealed kong."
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
        hk: "同一種花色中，序數相接構成連續 6 個序數嘅 2 個順子。",
        ja: "同じ色で、数が 6 つ連続するように繋がる順子 2 組。",
        en: "2 chows in the same suit whose ranks connect to form 6 consecutive ranks."
    },
    GB_FANDESC_72: {
        cn: "同一种花色中序数组合为 123 与 789 的 2 个顺子。",
        tw: "同一種花色中序數組合為 123 與 789 的 2 個順子。",
        hk: "同一種花色中序數組合為 123 同 789 嘅 2 個順子。",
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
        cn: "恰好有 1 个杠子，且为明杠。",
        tw: "恰好有 1 個槓子，且為明槓。",
        hk: "恰好有 1 個槓子，且為明槓。",
        ja: "槓子がちょうど 1 組あり、それが明槓である。",
        en: "Contains exactly 1 kong, which is melded."
    },
    GB_FANDESC_75: {
        cn: "{win}中没有一种花色的数牌。",
        tw: "{win}中沒有一種花色的序數牌。",
        hk: "{win}中冇一種花色嘅序數牌。",
        ja: "{win}に 1 種類の色の数牌が含まれない。",
        en: "A winning hand that lacks one of the three suits."
    },
    GB_FANDESC_76: {
        cn: "{win}中没有字牌。",
        tw: "{win}中沒有字牌。",
        hk: "{win}中冇字牌。",
        ja: "{win}に字牌が含まれない。",
        en: "A winning hand containing no honor tiles."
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
        tw: "每補 1 張{flowers}加 1 {GB_FAN_unit}，不計入起和範圍。",
        hk: "每補 1 張{flowers}加 1 {GB_FAN_unit}，唔計入起糊範圍。",
        ja: "{flowers}を 1 枚補うごとに 1 {GB_FAN_unit}加算されるが、縛りの対象外となる。",
        en: "Adds 1 point per replaced flower tile; does not count toward the minimum limit."
    },
    GB_FANDESC_82: {
        cn: "恰好有 2 个杠子，其中 1 个为明杠，1 个为暗杠。",
        tw: "恰好有 2 個槓子，其中 1 個為明槓，1 個為暗槓。",
        hk: "恰好有 2 個槓子，其中 1 個為明槓，1 個為暗槓。",
        ja: "槓子がちょうど 2 組あり、うち 1 組が明槓、1 組が暗槓である。",
        en: "Contains exactly 2 kongs: 1 melded and 1 concealed."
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
        hk: "雀頭嘅序數為 2、5 或 8。",
        ja: "雀頭が数 2・5・8 の数牌である。",
        en: "The pair consists of suited tiles of rank 2, 5, or 8."
    },
    GB_FANDESC_87: {
        cn: "本局无人鸣牌的情况下，所和牌是庄家打出的第一张牌。",
        tw: "本局無人鳴牌的情況下，所胡牌是莊家打出的第一張牌。",
        hk: "本局無人鳴牌嘅情況下，所食糊牌係莊家打出嘅第一張牌。",
        ja: "対局開始から誰の鳴きも挟まず、親の第一打牌で{win}する。",
        en: "Winning on the dealer's first discard, with no prior calls in the hand."
    },
    GB_FANDESC_90: {
        cn: "所有牌均属于筒子与发。",
        tw: "所有牌均屬於餅與發。",
        hk: "所有牌都屬於筒子同發。",
        ja: "すべての牌が筒子・発のいずれかである。",
        en: "All tiles are Circles or Green Dragons."
    },
    GB_FANDESC_91: {
        cn: "所有牌均属于条子、白与中。",
        tw: "所有牌均屬於條、白與中。",
        hk: "所有牌都屬於索子、白同中。",
        ja: "すべての牌が索子・白・中のいずれかである。",
        en: "All tiles are Bamboo, White Dragons, or Red Dragons."
    },

    // --- JP Yaku Definitions (JP_YAKUDESC_0..71) ---
    JP_YAKUDESC_0: {
        cn: "荒牌流局后，所有舍牌均为幺九牌，且均未被他人鸣牌取得。",
        tw: "荒牌流局後，所有捨牌均為么九牌，且均未被他人鳴牌取得。",
        hk: "荒牌流局之後，所有捨牌都係幺九牌，且均未被他人鳴牌取得。",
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
        hk: "{JP_YAKUNAME_1}狀態下，{JP_YAKUNAME_1}成功之後自己未打出過牌，且{JP_YAKUNAME_1}之後無人鳴牌嘅情況下{win}。",
        ja: "{JP_YAKUNAME_1}の状態で、{JP_YAKUNAME_1}成立後に自分が打牌しておらず、かつ誰の鳴きもないまま{win}する。",
        en: "Winning in a <span class='fan'>{JP_YAKUNAME_1}</span> state before making any subsequent discard, with no calls after <span class='fan'>{JP_YAKUNAME_1}</span>."
    },
    JP_YAKUDESC_4: {
        cn: "所有牌均不是幺九牌。",
        tw: "所有牌均不是么九牌。",
        hk: "所有牌都唔係幺九牌。",
        ja: "すべての牌に么九牌を含まない。",
        en: "Contains no terminal or honor tiles."
    },
    JP_YAKUDESC_5: {
        cn: "{jp_prevailing_wind}的刻子。",
        tw: "{jp_prevailing_wind}的刻子。",
        hk: "{jp_prevailing_wind}嘅刻子。",
        ja: "{jp_prevailing_wind}の刻子。",
        en: "A pung of the prevailing wind."
    },
    JP_YAKUDESC_6: {
        cn: "{jp_seat_wind}的刻子。",
        tw: "{jp_seat_wind}的刻子。",
        hk: "{jp_seat_wind}嘅刻子。",
        ja: "{jp_seat_wind}の刻子。",
        en: "A pung of the seat wind."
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
        hk: "只有{JP_FUNAME_8}嘅{win}。",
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
        hk: "{ui_draw}時，{ui_draw}牌係嶺上牌。",
        ja: "{ui_draw}の際、{ui_draw}牌が嶺上牌である。",
        en: "Winning by self-draw on a replacement tile."
    },
    JP_YAKUDESC_13: {
        cn: "{ui_draw}时，{ui_draw}牌是海底牌。",
        tw: "{ui_draw}時，{ui_draw}牌是海底牌。",
        hk: "{ui_draw}時，{ui_draw}牌係海底牌。",
        ja: "{ui_draw}の際、{ui_draw}牌が海底牌である。",
        en: "Winning by self-draw on the final wall tile."
    },
    JP_YAKUDESC_14: {
        cn: "{ui_ron}时，{ui_ron}牌是河底牌。",
        tw: "{ui_ron}時，{ui_ron}牌是河底牌。",
        hk: "{ui_ron}時，{ui_ron}牌係河底牌。",
        ja: "{ui_ron}の際、{ui_ron}牌が河底牌である。",
        en: "Winning by claim on the final discard."
    },
    JP_YAKUDESC_15: {
        cn: "{ui_ron}时，{ui_ron}牌来自他家的{kb_extend_kong}。",
        tw: "{ui_ron}時，{ui_ron}牌來自他家的{kb_extend_kong}。",
        hk: "{ui_ron}時，{ui_ron}牌來自他家嘅{kb_extend_kong}。",
        ja: "{ui_ron}の際、{ui_ron}牌が他家の{kb_extend_kong}牌である。",
        en: "Winning by claim on another player's extended kong."
    },
    JP_YAKUDESC_16: {
        cn: "本局对局无人鸣牌时，在自己的第一回合宣告{JP_YAKUNAME_1}并{win}。",
        tw: "本局對局無人鳴牌時，在自己的第一輪宣告{JP_YAKUNAME_1}並{win}。",
        hk: "本局對局無人鳴牌嗰陣，喺自己嘅第一巡宣告{JP_YAKUNAME_1}並{win}。",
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
        hk: "同一種花色中序數組合為 123、456 同 789 嘅 3 個順子。",
        ja: "同じ色の 123・456・789 の順子 3 組。",
        en: "123, 456, and 789 chows in the same suit."
    },
    JP_YAKUDESC_22: {
        cn: "暗刻或{kang}共 3 个。",
        tw: "暗刻或{kang}共 3 個。",
        hk: "暗刻或{kang}共 3 個。",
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
        hk: "每一個面子都包含幺九牌，且雀頭由幺九牌組成。",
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
        hk: "2 種三元牌嘅刻子同埋剩低 1 種三元牌嘅雀頭。",
        ja: "三元牌のうち 2 種類の刻子と残り 1 種類の雀頭。",
        en: "Pungs of 2 different dragons and a pair of the remaining dragon."
    },
    JP_YAKUDESC_27: {
        cn: "每一个面子均包含老头牌，且雀头由老头牌组成。",
        tw: "每一個面子均包含老頭牌，且雀頭由老頭牌組成。",
        hk: "每一個面子都包含老頭牌，且雀頭由老頭牌組成。",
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
        cn: "本局对局中无人鸣牌，在{ui_first_turn}内{ui_ron}。",
        tw: "本局對局中無人鳴牌，在{ui_first_turn}內{ui_ron}。",
        hk: "本局對局中無人鳴牌，喺{ui_first_turn}內{ui_ron}。",
        ja: "対局開始から誰の鳴きも挟まず、{ui_first_turn}内に{ui_ron}{win}する。",
        en: "Winning by claim within the first turn, with no prior calls in the hand."
    },
    JP_YAKUDESC_31: {
        cn: "所有牌均为同一种花色的数牌。",
        tw: "所有牌均為同一種花色的序數牌。",
        hk: "所有牌都係同一種花色嘅序數牌。",
        ja: "すべての牌が同じ一色の数牌である。",
        en: "All tiles are suited tiles of a single suit."
    },
    JP_YAKUDESC_32: {
        cn: "庄家配牌后直接{ui_draw}{win}。",
        tw: "莊家配牌後直接{ui_draw}{win}。",
        hk: "莊家配牌之後直接{ui_draw}{win}。",
        ja: "親が配牌を取った時点でそのまま{ui_draw}{win}する。",
        en: "Winning directly by the dealer on the initial deal."
    },
    JP_YAKUDESC_33: {
        cn: "本局对局中无人鸣牌，闲家第一次摸牌后{ui_draw}{win}。",
        tw: "本局對局中無人鳴牌，平家第一次摸牌後{ui_draw}{win}。",
        hk: "本局對局中無人鳴牌，閒家第一次摸牌之後{ui_draw}{win}。",
        ja: "対局開始から誰の鳴きも挟まず、子が最初のツモで{ui_draw}{win}する。",
        en: "Winning by a non-dealer on their first draw, with no prior calls in the hand."
    },
    JP_YAKUDESC_34: {
        cn: "暗刻或{kang}共 4 个。",
        tw: "暗刻或{kang}共 4 個。",
        hk: "暗刻或{kang}共 4 個。",
        ja: "暗刻または{kang}が計 4 組。",
        en: "4 melds, each a concealed pung or concealed kong."
    },
    JP_YAKUDESC_35: {
        cn: "暗刻或{kang}共 4 个，且所和牌在雀头中。",
        tw: "暗刻或{kang}共 4 個，且所胡牌在雀頭中。",
        hk: "暗刻或{kang}共 4 個，且所食糊牌喺雀頭中。",
        ja: "暗刻または{kang}が計 4 組で、かつ和了牌が雀頭に含まれる。",
        en: "4 melds, each a concealed pung or concealed kong, with the winning tile in the pair."
    },
    JP_YAKUDESC_36: {
        cn: "手牌为 14 张，每一种幺九牌均有至少 1 张，且不含非幺九牌。",
        tw: "手牌為 14 張，每一種么九牌均有至少 1 張，且不含非么九牌。",
        hk: "手牌為 14 張，每一種幺九牌都有至少 1 張，且唔含非幺九牌。",
        ja: "手牌が 14 枚で、すべての么九牌を少なくとも 1 枚ずつ含み、么九牌以外の牌を含まない。",
        en: "A 14-tile hand containing at least 1 of every terminal and honor tile, and no other tiles."
    },
    JP_YAKUDESC_37: {
        cn: "手牌为 14 张，每一种幺九牌均有至少 1 张，不含非幺九牌，且{ready}型包含所有幺九牌。",
        tw: "手牌為 14 張，每一種么九牌均有至少 1 張，不含非么九牌，且{ready}型包含所有么九牌。",
        hk: "手牌為 14 張，每一種幺九牌都有至少 1 張，唔含非幺九牌，且{ready}型包含所有幺九牌。",
        ja: "手牌が 14 枚で、すべての么九牌を少なくとも 1 枚ずつ含み、么九牌以外の牌を含まず、かつ{ready}形がすべての么九牌を含む。",
        en: "A 14-tile hand containing at least 1 of every terminal and honor tile, no other tiles, and waiting on all terminal and honor tiles."
    },
    JP_YAKUDESC_38: {
        cn: "3 种三元牌的刻子。",
        tw: "3 種三元牌的刻子。",
        hk: "3 種三元牌嘅刻子。",
        ja: "3 種類すべての三元牌の刻子。",
        en: "Pungs of all 3 dragons."
    },
    JP_YAKUDESC_39: {
        cn: "所有牌均为字牌。",
        tw: "所有牌均為字牌。",
        hk: "所有牌都係字牌。",
        ja: "すべての牌が字牌である。",
        en: "All tiles are honor tiles."
    },
    JP_YAKUDESC_40: {
        cn: "所有牌均为字牌的{pair7}。",
        tw: "所有牌均為字牌的{pair7}。",
        hk: "所有牌都係字牌嘅{pair7}。",
        ja: "すべての牌が字牌である{pair7}。",
        en: "{pair7} in which all tiles are honor tiles."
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
        hk: "3 種風牌嘅刻子同埋剩低 1 種風牌嘅雀頭。",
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
        cn: "所有牌均属于二索、三索、四索、六索、八索与发。",
        tw: "所有牌均屬於二索、三索、四索、六索、八索與發。",
        hk: "所有牌都屬於二索、三索、四索、六索、八索同發。",
        ja: "すべての牌が二索・三索・四索・六索・八索・発のいずれかである。",
        en: "All tiles are among 2 Bamboo, 3 Bamboo, 4 Bamboo, 6 Bamboo, 8 Bamboo, and Green Dragon."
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
        hk: "{win}由同一種花色嘅 14 張序數牌組成，其中序數為 1 同 9 嘅手牌各不少於 3 張，序數為 2 到 8 嘅手牌各不少於 1 張。",
        ja: "同じ一色の数牌 14 枚による{win}であり、そのうち手牌に数が 1 と 9 の牌がそれぞれ 3 枚以上、数が 2 から 8 の牌がそれぞれ 1 枚以上含まれる。",
        en: "A winning hand of 14 suited tiles of a single suit, containing at least 3 each of 1 and 9 and at least 1 each of 2 through 8 in the closed hand."
    },
    JP_YAKUDESC_47: {
        cn: "{win}由同一种花色的 14 张数牌组成，其中序数为 1 和 9 的手牌各不少于 3 张，序数为 2 到 8 的手牌各不少于 1 张，且{ready}型有 9 种牌。",
        tw: "{win}由同一種花色的 14 張序數牌組成，其中序數為 1 和 9 的手牌各不少於 3 張，序數為 2 到 8 的手牌各不少於 1 張，且{ready}型有 9 種牌。",
        hk: "{win}由同一種花色嘅 14 張序數牌組成，其中序數為 1 同 9 嘅手牌各不少於 3 張，序數為 2 到 8 嘅手牌各不少於 1 張，且{ready}型有 9 種牌。",
        ja: "同じ一色の数牌 14 枚による{win}であり、そのうち手牌に数が 1 と 9 の牌がそれぞれ 3 枚以上、数が 2 から 8 の牌がそれぞれ 1 枚以上含まれ、かつ{ready}形が 9 種類の牌である。",
        en: "A winning hand of 14 suited tiles of a single suit, containing at least 3 each of 1 and 9 and at least 1 each of 2 through 8 in the closed hand, with 9 wait tiles."
    },
    JP_YAKUDESC_48: {
        cn: "三种花色各 1 个顺子，序数组合分别为 123、456 与 789。",
        tw: "三種花色各 1 個順子，序數組合分別為 123、456 與 789。",
        hk: "三種花色各 1 個順子，序數組合分別為 123、456 同 789。",
        ja: "3 色それぞれに 123・456・789 の順子 1 組ずつ。",
        en: "3 chows of 123, 456, and 789, one in each suit."
    },
    JP_YAKUDESC_49: {
        cn: "所有牌均属于二索、三索、四索、六索与八索。",
        tw: "所有牌均屬於二索、三索、四索、六索與八索。",
        hk: "所有牌都屬於二索、三索、四索、六索同八索。",
        ja: "すべての牌が二索・三索・四索・六索・八索のいずれかである。",
        en: "All tiles are among 2 Bamboo, 3 Bamboo, 4 Bamboo, 6 Bamboo, and 8 Bamboo."
    },
    JP_YAKUDESC_50: {
        cn: "同一种花色中 3 个序数连续的刻子。",
        tw: "同一種花色中 3 個序數連續的刻子。",
        hk: "同一種花色中 3 個序數連續嘅刻子。",
        ja: "同じ色で数が 3 つ連続する刻子 3 組。",
        en: "3 pungs of consecutive ranks in the same suit."
    },
    JP_YAKUDESC_51: {
        cn: "同一种花色中 4 个序数连续的刻子。",
        tw: "同一種花色中 4 個序數連續的刻子。",
        hk: "同一種花色中 4 個序數連續嘅刻子。",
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
        cn: "由筒子的 2 至 8 各 1 个对子组成的{pair7}。",
        tw: "由餅的 2 至 8 各 1 個對子組成的{pair7}。",
        hk: "由筒子嘅 2 至 8 各 1 個對子組成嘅{pair7}。",
        ja: "筒子の 2 〜 8 の各牌を 1 対ずつ揃えた{pair7}。",
        en: "{pair7} consisting of pairs of 2 through 8 of Circles."
    },
    JP_YAKUDESC_55: {
        cn: "由条子的 2 至 8 各 1 个对子组成的{pair7}。",
        tw: "由條的 2 至 8 各 1 個對子組成的{pair7}。",
        hk: "由索子嘅 2 至 8 各 1 個對子組成嘅{pair7}。",
        ja: "索子の 2 〜 8 の各牌を 1 対ずつ揃えた{pair7}。",
        en: "{pair7} consisting of pairs of 2 through 8 of Bamboo."
    },
    JP_YAKUDESC_56: {
        cn: "由万子的 2 至 8 各 1 个对子组成的{pair7}。",
        tw: "由萬的 2 至 8 各 1 個對子組成的{pair7}。",
        hk: "由萬子嘅 2 至 8 各 1 個對子組成嘅{pair7}。",
        ja: "萬子の 2 〜 8 の各牌を 1 対ずつ揃えた{pair7}。",
        en: "{pair7} consisting of pairs of 2 through 8 of Characters."
    },
    JP_YAKUDESC_57: {
        cn: "由筒子的连续 7 个序数各 1 个对子组成的{pair7}。",
        tw: "由餅的連續 7 個序數各 1 個對子組成的{pair7}。",
        hk: "由筒子嘅連續 7 個序數各 1 個對子組成嘅{pair7}。",
        ja: "筒子の連続する 7 つの数の各牌を 1 対ずつ揃えた{pair7}。",
        en: "{pair7} consisting of pairs of 7 consecutive ranks of Circles."
    },
    JP_YAKUDESC_58: {
        cn: "由条子的连续 7 个序数各 1 个对子组成的{pair7}。",
        tw: "由條的連續 7 個序數各 1 個對子組成的{pair7}。",
        hk: "由索子嘅連續 7 個序數各 1 個對子組成嘅{pair7}。",
        ja: "索子の連続する 7 つの数の各牌を 1 対ずつ揃えた{pair7}。",
        en: "{pair7} consisting of pairs of 7 consecutive ranks of Bamboo."
    },
    JP_YAKUDESC_59: {
        cn: "由万子的连续 7 个序数各 1 个对子组成的{pair7}。",
        tw: "由萬的連續 7 個序數各 1 個對子組成的{pair7}。",
        hk: "由萬子嘅連續 7 個序數各 1 個對子組成嘅{pair7}。",
        ja: "萬子の連続する 7 つの数の各牌を 1 対ずつ揃えた{pair7}。",
        en: "{pair7} consisting of pairs of 7 consecutive ranks of Characters."
    },
    JP_YAKUDESC_60: {
        cn: "{ui_ron}牌是他家宣告{JP_YAKUNAME_1}时打出的宣言牌。",
        tw: "{ui_ron}牌是他家宣告{JP_YAKUNAME_1}時打出的宣言牌。",
        hk: "{ui_ron}牌係他家宣告{JP_YAKUNAME_1}嗰陣打出嘅宣言牌。",
        ja: "{ui_ron}牌が他家の{JP_YAKUNAME_1}宣言牌である。",
        en: "Winning by claim on another player's <span class='fan'>{JP_YAKUNAME_1}</span> declaration tile."
    },
    JP_YAKUDESC_61: {
        cn: "{ui_ron}牌是他家开杠后紧接着打出的舍牌。",
        tw: "{ui_ron}牌是他家開槓後緊接著打出的捨牌。",
        hk: "{ui_ron}牌係他家開槓之後緊接住打出嘅捨牌。",
        ja: "{ui_ron}牌が他家の槓直後の捨て牌である。",
        en: "Winning by claim on the tile discarded by another player immediately after a kong."
    },
    JP_YAKUDESC_62: {
        cn: "{ui_draw}时，{ui_draw}牌是海底牌一筒。",
        tw: "{ui_draw}時，{ui_draw}牌是海底牌一筒。",
        hk: "{ui_draw}時，{ui_draw}牌係海底牌一筒。",
        ja: "{ui_draw}の際、{ui_draw}牌が海底牌の一筒である。",
        en: "Winning by self-draw on 1 Circles as the final wall tile."
    },
    JP_YAKUDESC_63: {
        cn: "{ui_ron}时，{ui_ron}牌是河底牌九筒。",
        tw: "{ui_ron}時，{ui_ron}牌是河底牌九筒。",
        hk: "{ui_ron}時，{ui_ron}牌係河底牌九筒。",
        ja: "{ui_ron}の際、{ui_ron}牌が河底牌の九筒である。",
        en: "Winning by claim on 9 Circles as the final discard."
    },
    JP_YAKUDESC_64: {
        cn: "{ui_draw}时，{ui_draw}牌是岭上牌五筒。",
        tw: "{ui_draw}時，{ui_draw}牌是嶺上牌五筒。",
        hk: "{ui_draw}時，{ui_draw}牌係嶺上牌五筒。",
        ja: "{ui_draw}の際、{ui_draw}牌が嶺上牌の五筒である。",
        en: "Winning by self-draw on 5 Circles as a replacement tile."
    },
    JP_YAKUDESC_65: {
        cn: "{ui_ron}时，{ui_ron}牌是他家{kb_extend_kong}的二索。",
        tw: "{ui_ron}時，{ui_ron}牌是他家{kb_extend_kong}的二索。",
        hk: "{ui_ron}時，{ui_ron}牌係他家{kb_extend_kong}嘅二索。",
        ja: "{ui_ron}の際、{ui_ron}牌が他家の{kb_extend_kong}の二索である。",
        en: "Winning by claim on 2 Bamboo from another player's extended kong."
    },
    JP_YAKUDESC_66: {
        cn: "本局对局无人鸣牌时，在自己的第一回合宣告{JP_YAKUNAME_1}，且{ui_draw}牌是海底牌或{ui_ron}牌是河底牌。",
        tw: "本局對局無人鳴牌時，在自己的第一輪宣告{JP_YAKUNAME_1}，且{ui_draw}牌是海底牌或{ui_ron}牌是河底牌。",
        hk: "本局對局無人鳴牌嗰陣，喺自己嘅第一巡宣告{JP_YAKUNAME_1}，且{ui_draw}牌係海底牌或{ui_ron}牌係河底牌。",
        ja: "対局開始から誰の鳴きも挟まず自分の第一ツモ巡に{JP_YAKUNAME_1}を宣言し、{ui_draw}牌が海底牌または{ui_ron}牌が河底牌である。",
        en: "Declaring <span class='fan'>{JP_YAKUNAME_1}</span> on one's first uninterrupted turn with no prior calls, winning by self-draw on the final wall tile or by claim on the final discard."
    },
    JP_YAKUDESC_67: {
        cn: "同时包含万子、筒子、条子、风牌与三元牌。",
        tw: "同時包含萬、餅、條、風牌與三元牌。",
        hk: "同時包含萬子、筒子、索子、風牌同三元牌。",
        ja: "萬子・筒子・索子・風牌・三元牌のすべてを含む。",
        en: "Contains Characters, Circles, Bamboo, winds, and dragons."
    },
    JP_YAKUDESC_67_NO7: {
        cn: "同时包含万子、筒子、条子、风牌与三元牌（不含{pair7}）。",
        tw: "同時包含萬、餅、條、風牌與三元牌（不含{pair7}）。",
        hk: "同時包含萬子、筒子、索子、風牌同三元牌（唔包{pair7}）。",
        ja: "萬子・筒子・索子・風牌・三元牌のすべてを含む（{pair7}不可）。",
        en: "Contains Characters, Circles, Bamboo, winds, and dragons ({pair7} disallowed)."
    },
    JP_YAKUDESC_67_TOI: {
        cn: "所有面子均为刻子，且同时包含万子、筒子、条子、风牌与三元牌。",
        tw: "所有面子均為刻子，且同時包含萬、餅、條、風牌與三元牌。",
        hk: "所有面子都係刻子，且同時包含萬子、筒子、索子、風牌同三元牌。",
        ja: "すべての面子が刻子で、かつ萬子・筒子・索子・風牌・三元牌のすべてを含む。",
        en: "All melds are pungs and the hand contains Characters, Circles, Bamboo, winds, and dragons."
    },
    JP_YAKUDESC_67_SEAT: {
        cn: "同时包含万子、筒子、条子、风牌与三元牌，且雀头为{jp_seat_wind}。",
        tw: "同時包含萬、餅、條、風牌與三元牌，且雀頭為{jp_seat_wind}。",
        hk: "同時包含萬子、筒子、索子、風牌同三元牌，且雀頭係{jp_seat_wind}。",
        ja: "萬子・筒子・索子・風牌・三元牌のすべてを含み、かつ雀頭が{jp_seat_wind}である。",
        en: "Contains Characters, Circles, Bamboo, winds, and dragons, with a pair of the seat wind."
    },
    JP_YAKUDESC_67_TOI_SEAT: {
        cn: "所有面子均为刻子，雀头为{jp_seat_wind}，且同时包含万子、筒子、条子、风牌与三元牌。",
        tw: "所有面子均為刻子，雀頭為{jp_seat_wind}，且同時包含萬、餅、條、風牌與三元牌。",
        hk: "所有面子都係刻子，雀頭係{jp_seat_wind}，且同時包含萬子、筒子、索子、風牌同三元牌。",
        ja: "すべての面子が刻子、雀頭が{jp_seat_wind}で、かつ萬子・筒子・索子・風牌・三元牌のすべてを含む。",
        en: "All melds are pungs, the pair consists of the seat wind, and the hand contains Characters, Circles, Bamboo, winds, and dragons."
    },
    JP_YAKUDESC_68: {
        cn: "所有面子均为副露，手牌仅余雀头。",
        tw: "所有面子均為副露，手牌僅餘雀頭。",
        hk: "所有面子都係副露，手牌淨係得返雀頭。",
        ja: "すべての面子が副露であり、手牌が雀頭のみである。",
        en: "All melds are open, leaving only the pair in the closed hand."
    },
    JP_YAKUDESC_69: {
        cn: "三人麻将中，{card_wind_30}的刻子。",
        tw: "三人麻將中，{card_wind_30}的刻子。",
        hk: "三人麻雀中，{card_wind_30}嘅刻子。",
        ja: "三人麻雀において、{card_wind_30}の刻子。",
        en: "In 3-player mahjong, a pung of {card_wind_30}."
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
        hk: "唔含{jp_seat_wind}嘅 3 個風牌刻子。",
        ja: "{jp_seat_wind}以外の風牌の刻子 3 組。",
        en: "Pungs of 3 winds other than the seat wind."
    },
    JP_YAKUDESC_70_NP: {
        cn: "不含{jp_prevailing_wind}的 3 个风牌刻子。",
        tw: "不含{jp_prevailing_wind}的 3 個風牌刻子。",
        hk: "唔含{jp_prevailing_wind}嘅 3 個風牌刻子。",
        ja: "{jp_prevailing_wind}以外の風牌の刻子 3 組。",
        en: "Pungs of 3 winds other than the prevailing wind."
    },
    JP_YAKUDESC_70_NS_NP: {
        cn: "不含{jp_seat_wind}与{jp_prevailing_wind}的 3 个风牌刻子。",
        tw: "不含{jp_seat_wind}與{jp_prevailing_wind}的 3 個風牌刻子。",
        hk: "唔含{jp_seat_wind}同{jp_prevailing_wind}嘅 3 個風牌刻子。",
        ja: "{jp_seat_wind}・{jp_prevailing_wind}以外の風牌の刻子 3 組。",
        en: "Pungs of 3 winds other than the seat wind and prevailing wind."
    },
    JP_YAKUDESC_70_D: {
        cn: "庄家{win}时，3 个风牌的刻子。",
        tw: "莊家{win}時，3 個風牌的刻子。",
        hk: "莊家{win}時，3 個風牌嘅刻子。",
        ja: "親で{win}した際、風牌の刻子 3 組。",
        en: "Winning as the dealer with 3 pungs of winds."
    },
    JP_YAKUDESC_70_NS_D: {
        cn: "庄家{win}时，不含{jp_seat_wind}的 3 个风牌刻子。",
        tw: "莊家{win}時，不含{jp_seat_wind}的 3 個風牌刻子。",
        hk: "莊家{win}時，唔含{jp_seat_wind}嘅 3 個風牌刻子。",
        ja: "親で{win}した際、{jp_seat_wind}以外の風牌の刻子 3 組。",
        en: "Winning as the dealer with pungs of 3 winds other than the seat wind."
    },
    JP_YAKUDESC_70_NP_D: {
        cn: "庄家{win}时，不含{jp_prevailing_wind}的 3 个风牌刻子。",
        tw: "莊家{win}時，不含{jp_prevailing_wind}的 3 個風牌刻子。",
        hk: "莊家{win}時，唔含{jp_prevailing_wind}嘅 3 個風牌刻子。",
        ja: "親で{win}した際、{jp_prevailing_wind}以外の風牌の刻子 3 組。",
        en: "Winning as the dealer with pungs of 3 winds other than the prevailing wind."
    },
    JP_YAKUDESC_70_NS_NP_D: {
        cn: "庄家{win}时，不含{jp_seat_wind}与{jp_prevailing_wind}的 3 个风牌刻子。",
        tw: "莊家{win}時，不含{jp_seat_wind}與{jp_prevailing_wind}的 3 個風牌刻子。",
        hk: "莊家{win}時，唔含{jp_seat_wind}同{jp_prevailing_wind}嘅 3 個風牌刻子。",
        ja: "親で{win}した際、{jp_seat_wind}・{jp_prevailing_wind}以外の風牌の刻子 3 組。",
        en: "Winning as the dealer with pungs of 3 winds other than the seat wind and prevailing wind."
    },
    JP_YAKUDESC_71: {
        cn: "公开手牌{JP_YAKUNAME_1}状态下{win}。",
        tw: "公開手牌{JP_YAKUNAME_1}狀態下{win}。",
        hk: "公開手牌{JP_YAKUNAME_1}狀態下{win}。",
        ja: "手牌を公開した{JP_YAKUNAME_1}の状態で{win}する。",
        en: "Winning in an open <span class='fan'>{JP_YAKUNAME_1}</span> state."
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
        hk: "{normal}{win}時嘅基礎{JP_FU_unit}。",
        ja: "{normal}での{win}時の基本{JP_FU_unit}。",
        en: "Base minipoints for a {normal} win."
    },
    JP_FUDESC_9: {
        cn: "{GB_FANNAME_62}状态下{ui_ron}时的{normal}基础{JP_FU_unit}。",
        tw: "{GB_FANNAME_62}狀態下{ui_ron}時的{normal}基礎{JP_FU_unit}。",
        hk: "{GB_FANNAME_62}狀態下{ui_ron}時嘅{normal}基礎{JP_FU_unit}。",
        ja: "{GB_FANNAME_62}の状態で{ui_ron}した際の{normal}の基本{JP_FU_unit}。",
        en: "Base minipoints for a {normal} win by claim with a concealed hand."
    },
    JP_FUDESC_10: {
        cn: "{pair7}{win}时的固定{JP_FU_unit}，不叠加其他{JP_FU_unit}。",
        tw: "{pair7}{win}時的固定{JP_FU_unit}，不疊加其他{JP_FU_unit}。",
        hk: "{pair7}{win}時嘅固定{JP_FU_unit}，唔疊加其他{JP_FU_unit}。",
        ja: "{pair7}で{win}した際の固定の{JP_FU_unit}であり、他の{JP_FU_unit}は加算しない。",
        en: "Fixed minipoints for winning with {pair7}; no other minipoints are added."
    },
    JP_FUDESC_11: {
        cn: "{normal}{ui_draw}{win}且没有{JP_YAKUNAME_10}时计入的{JP_FU_unit}。",
        tw: "{normal}{ui_draw}{win}且沒有{JP_YAKUNAME_10}時計算的{JP_FU_unit}。",
        hk: "{normal}{ui_draw}{win}且冇{JP_YAKUNAME_10}時計算嘅{JP_FU_unit}。",
        ja: "{normal}で{ui_draw}{win}し、かつ{JP_YAKUNAME_10}が成立しない場合に加算される{JP_FU_unit}。",
        en: "Awarded for a {normal} win by self-draw without <span class='fan'>{JP_YAKUNAME_10}</span>."
    },
    JP_FUDESC_12: {
        cn: "雀头为{jp_prevailing_wind}。",
        tw: "雀頭為{jp_prevailing_wind}。",
        hk: "雀頭係{jp_prevailing_wind}。",
        ja: "雀頭が{jp_prevailing_wind}である。",
        en: "The pair consists of the prevailing wind."
    },
    JP_FUDESC_13: {
        cn: "雀头为{jp_seat_wind}。",
        tw: "雀頭為{jp_seat_wind}。",
        hk: "雀頭係{jp_seat_wind}。",
        ja: "雀頭が{jp_seat_wind}である。",
        en: "The pair consists of the seat wind."
    },
    JP_FUDESC_14: {
        cn: "雀头为白。",
        tw: "雀頭為白。",
        hk: "雀頭係白。",
        ja: "雀頭が白である。",
        en: "The pair consists of White Dragons."
    },
    JP_FUDESC_15: {
        cn: "雀头为发。",
        tw: "雀頭為發。",
        hk: "雀頭係發。",
        ja: "雀頭が発である。",
        en: "The pair consists of Green Dragons."
    },
    JP_FUDESC_16: {
        cn: "雀头为中。",
        tw: "雀頭為中。",
        hk: "雀頭係中。",
        ja: "雀頭が中である。",
        en: "The pair consists of Red Dragons."
    },
    JP_FUDESC_17: {
        cn: "所和牌在一个顺子中，且该顺子序数组合为 123、所和牌序数为 3，或序数组合为 789、所和牌序数为 7。",
        tw: "所胡牌在一個順子中，且該順子序數組合為 123、所胡牌序數為 3，或序數組合為 789、所胡牌序數為 7。",
        hk: "所食糊牌喺一個順子中，且該順子序數組合為 123、所食糊牌序數為 3，或序數組合為 789、所食糊牌序數為 7。",
        ja: "和了牌が 1 つの順子に含まれ、その順子の数の並びが 123 で和了牌が 3、または 789 で和了牌が 7 である。",
        en: "The winning tile is in a chow where the chow is 123 on the 3, or 789 on the 7."
    },
    JP_FUDESC_18: {
        cn: "所和牌在一个顺子中，且所和牌的序数为该顺子序数的中位数。",
        tw: "所胡牌在一個順子中，且所胡牌的序數為該順子序數的中位數。",
        hk: "所食糊牌喺一個順子中，且所食糊牌嘅序數為該順子序數嘅中位數。",
        ja: "和了牌が 1 つの順子に含まれ、その数が順子の数の中央値である。",
        en: "The winning tile is in a chow and its rank is the median of the chow's ranks."
    },
    JP_FUDESC_19: {
        cn: "所和牌在雀头中。",
        tw: "所胡牌在雀頭中。",
        hk: "所食糊牌喺雀頭中。",
        ja: "和了牌が雀頭に含まれる。",
        en: "The winning tile is in the pair."
    },

    // --- SC Fan Descriptions ---
    SC_FANDESC_2: {
        cn: "所有牌均为序数为 2、5 或 8 的数牌。",
        tw: "所有牌均為序數為 2、5 或 8 的序數牌。",
        hk: "所有牌都係序數為 2、5 或 8 嘅序數牌。",
        ja: "すべての牌が数 2・5・8 のいずれかの数牌である。",
        en: "All tiles are suited tiles of rank 2, 5, or 8."
    },
    SC_FANDESC_6: {
        cn: "所有面子均为副露的刻子或{kb_conceal_kong}，手牌仅余雀头。",
        tw: "所有面子均為副露的刻子或{kb_conceal_kong}，手牌僅餘雀頭。",
        hk: "所有面子都係副露嘅刻子或者{kb_conceal_kong}，手牌淨係得返雀頭。",
        ja: "すべての面子が副露した刻子または{kb_conceal_kong}であり、手牌が雀頭のみである。",
        en: "All melds are open pungs or kongs (including concealed kongs), leaving only the pair in the closed hand."
    },
    SC_FANDESC_7: {
        cn: "{win}中 4 张相同牌名的牌。",
        tw: "{win}中 4 張相同牌名的牌。",
        hk: "{win}中 4 張相同牌名嘅牌。",
        ja: "{win}に含まれる同名の牌 4 枚。",
        en: "4 copies of the same tile in a winning hand."
    },
    SC_FANDESC_11: {
        cn: "{ui_draw}时，{ui_draw}牌是海底牌；或{ui_ron}时，{ui_ron}牌是河底牌。",
        tw: "{ui_draw}時，{ui_draw}牌是海底牌；或{ui_ron}時，{ui_ron}牌是河底牌。",
        hk: "{ui_draw}時，{ui_draw}牌係海底牌；或者{ui_ron}時，{ui_ron}牌係河底牌。",
        ja: "{ui_draw}の際、{ui_draw}牌が海底牌である、または{ui_ron}の際、{ui_ron}牌が河底牌である。",
        en: "Winning by self-draw on the final wall tile, or by claim on the final discard."
    }
};

Object.assign(loc_all, rule_desc_loc_all);
if (typeof lang !== "undefined") setLoc(lang);
