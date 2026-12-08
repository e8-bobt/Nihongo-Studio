// Dữ liệu học tập tiếng Nhật đầy đủ (3 bảng chữ cái, ngữ pháp N5-N4, mẫu câu & phân tích)
const NIHONGO_DATA = {
  hiragana: {
    seion: [
      { char: "あ", ro: "a", key: "a", flick: "Chạm phím あ" },
      { char: "い", ro: "i", key: "i", flick: "Vuốt Trái ← phím あ" },
      { char: "う", ro: "u", key: "u", flick: "Vuốt Lên ↑ phím あ" },
      { char: "え", ro: "e", key: "e", flick: "Vuốt Phải → phím あ" },
      { char: "お", ro: "o", key: "o", flick: "Vuốt Xuống ↓ phím あ" },

      { char: "か", ro: "ka", key: "ka", flick: "Chạm phím か" },
      { char: "き", ro: "ki", key: "ki", flick: "Vuốt Trái ← phím か" },
      { char: "く", ro: "ku", key: "ku", flick: "Vuốt Lên ↑ phím か" },
      { char: "け", ro: "ke", key: "ke", flick: "Vuốt Phải → phím か" },
      { char: "こ", ro: "ko", key: "ko", flick: "Vuốt Xuống ↓ phím か" },

      { char: "さ", ro: "sa", key: "sa", flick: "Chạm phím さ" },
      { char: "し", ro: "shi", key: "shi / si", flick: "Vuốt Trái ← phím さ" },
      { char: "す", ro: "su", key: "su", flick: "Vuốt Lên ↑ phím さ" },
      { char: "せ", ro: "se", key: "se", flick: "Vuốt Phải → phím さ" },
      { char: "そ", ro: "so", key: "so", flick: "Vuốt Xuống ↓ phím さ" },

      { char: "た", ro: "ta", key: "ta", flick: "Chạm phím た" },
      { char: "ち", ro: "chi", key: "chi / ti", flick: "Vuốt Trái ← phím た" },
      { char: "つ", ro: "tsu", key: "tsu / tu", flick: "Vuốt Lên ↑ phím た" },
      { char: "て", ro: "te", key: "te", flick: "Vuốt Phải → phím た" },
      { char: "と", ro: "to", key: "to", flick: "Vuốt Xuống ↓ phím た" },

      { char: "な", ro: "na", key: "na", flick: "Chạm phím な" },
      { char: "に", ro: "ni", key: "ni", flick: "Vuốt Trái ← phím な" },
      { char: "ぬ", ro: "nu", key: "nu", flick: "Vuốt Lên ↑ phím な" },
      { char: "ね", ro: "ne", key: "ne", flick: "Vuốt Phải → phím な" },
      { char: "の", ro: "no", key: "no", flick: "Vuốt Xuống ↓ phím な" },

      { char: "は", ro: "ha", key: "ha", flick: "Chạm phím は" },
      { char: "ひ", ro: "hi", key: "hi", flick: "Vuốt Trái ← phím は" },
      { char: "ふ", ro: "fu", key: "fu / hu", flick: "Vuốt Lên ↑ phím は" },
      { char: "へ", ro: "he", key: "he", flick: "Vuốt Phải → phím は" },
      { char: "ほ", ro: "ho", key: "ho", flick: "Vuốt Xuống ↓ phím は" },

      { char: "ま", ro: "ma", key: "ma", flick: "Chạm phím ま" },
      { char: "み", ro: "mi", key: "mi", flick: "Vuốt Trái ← phím ま" },
      { char: "む", ro: "mu", key: "mu", flick: "Vuốt Lên ↑ phím ま" },
      { char: "め", ro: "me", key: "me", flick: "Vuốt Phải → phím ま" },
      { char: "も", ro: "mo", key: "mo", flick: "Vuốt Xuống ↓ phím ま" },

      { char: "や", ro: "ya", key: "ya", flick: "Chạm phím や" },
      { empty: true },
      { char: "ゆ", ro: "yu", key: "yu", flick: "Vuốt Lên ↑ phím や" },
      { empty: true },
      { char: "よ", ro: "yo", key: "yo", flick: "Vuốt Xuống ↓ phím や" },

      { char: "ら", ro: "ra", key: "ra", flick: "Chạm phím ら" },
      { char: "り", ro: "ri", key: "ri", flick: "Vuốt Trái ← phím ら" },
      { char: "る", ro: "ru", key: "ru", flick: "Vuốt Lên ↑ phím ら" },
      { char: "れ", ro: "re", key: "re", flick: "Vuốt Phải → phím ら" },
      { char: "ろ", ro: "ro", key: "ro", flick: "Vuốt Xuống ↓ phím ら" },

      { char: "わ", ro: "wa", key: "wa", flick: "Chạm phím わ" },
      { empty: true },
      { char: "を", ro: "wo (o)", key: "wo", flick: "Vuốt Trái ← phím わ" },
      { empty: true },
      { char: "ん", ro: "n", key: "nn", flick: "Vuốt Lên ↑ phím わ" }
    ],
    dakuon: [
      { char: "が", ro: "ga", key: "ga", flick: "か + ゛゜" },
      { char: "ぎ", ro: "gi", key: "gi", flick: "き + ゛゜" },
      { char: "ぐ", ro: "gu", key: "gu", flick: "く + ゛゜" },
      { char: "げ", ro: "ge", key: "ge", flick: "け + ゛゜" },
      { char: "ご", ro: "go", key: "go", flick: "こ + ゛゜" },

      { char: "ざ", ro: "za", key: "za", flick: "さ + ゛゜" },
      { char: "じ", ro: "ji", key: "ji / zi", flick: "し + ゛゜" },
      { char: "ず", ro: "zu", key: "zu", flick: "す + ゛゜" },
      { char: "ぜ", ro: "ze", key: "ze", flick: "せ + ゛゜" },
      { char: "ぞ", ro: "zo", key: "zo", flick: "そ + ゛゜" },

      { char: "だ", ro: "da", key: "da", flick: "た + ゛゜" },
      { char: "ぢ", ro: "ji (di)", key: "di", flick: "ち + ゛゜" },
      { char: "づ", ro: "zu (du)", key: "du", flick: "つ + ゛゜" },
      { char: "で", ro: "de", key: "de", flick: "て + ゛゜" },
      { char: "ど", ro: "do", key: "do", flick: "と + ゛゜" },

      { char: "ば", ro: "ba", key: "ba", flick: "は + ゛゜ (1 lần)" },
      { char: "び", ro: "bi", key: "bi", flick: "ひ + ゛゜ (1 lần)" },
      { char: "ぶ", ro: "bu", key: "bu", flick: "ふ + ゛゜ (1 lần)" },
      { char: "べ", ro: "be", key: "be", flick: "へ + ゛゜ (1 lần)" },
      { char: "ぼ", ro: "bo", key: "bo", flick: "ほ + ゛゜ (1 lần)" },

      { char: "ぱ", ro: "pa", key: "pa", flick: "は + ゛゜ (2 lần)" },
      { char: "ぴ", ro: "pi", key: "pi", flick: "ひ + ゛゜ (2 lần)" },
      { char: "ぷ", ro: "pu", key: "pu", flick: "ふ + ゛゜ (2 lần)" },
      { char: "ぺ", ro: "pe", key: "pe", flick: "へ + ゛゜ (2 lần)" },
      { char: "ぽ", ro: "po", key: "po", flick: "ほ + ゛゜ (2 lần)" }
    ],
    yoon: [
      { char: "きゃ", ro: "kya", key: "kya", flick: "き + や + ゛゜" },
      { char: "きゅ", ro: "kyu", key: "kyu", flick: "き + ゆ + ゛゜" },
      { char: "きょ", ro: "kyo", key: "kyo", flick: "き + よ + ゛゜" },

      { char: "しゃ", ro: "sha", key: "sha / sya", flick: "し + や + ゛゜" },
      { char: "しゅ", ro: "shu", key: "shu / syu", flick: "し + ゆ + ゛゜" },
      { char: "しょ", ro: "sho", key: "sho / syo", flick: "し + よ + ゛゜" },

      { char: "ちゃ", ro: "cha", key: "cha / tya", flick: "ち + や + ゛゜" },
      { char: "ちゅ", ro: "chu", key: "chu / tyu", flick: "ち + ゆ + ゛゜" },
      { char: "ちょ", ro: "cho", key: "cho / tyo", flick: "ち + よ + ゛゜" },

      { char: "にゃ", ro: "nya", key: "nya", flick: "に + や + ゛゜" },
      { char: "にゅ", ro: "nyu", key: "nyu", flick: "に + ゆ + ゛゜" },
      { char: "にょ", ro: "nyo", key: "nyo", flick: "に + よ + ゛゜" },

      { char: "ひゃ", ro: "hya", key: "hya", flick: "ひ + や + ゛゜" },
      { char: "ひゅ", ro: "hyu", key: "hyu", flick: "ひ + ゆ + ゛゜" },
      { char: "ひょ", ro: "hyo", key: "hyo", flick: "ひ + よ + ゛゜" },

      { char: "みゃ", ro: "mya", key: "mya", flick: "み + や + ゛゜" },
      { char: "みゅ", ro: "myu", key: "myu", flick: "み + ゆ + ゛゜" },
      { char: "みょ", ro: "myo", key: "myo", flick: "み + よ + ゛゜" },

      { char: "りゃ", ro: "rya", key: "rya", flick: "り + や + ゛゜" },
      { char: "りゅ", ro: "ryu", key: "ryu", flick: "り + ゆ + ゛゜" },
      { char: "りょ", ro: "ryo", key: "ryo", flick: "り + よ + ゛゜" },

      { char: "ぎゃ", ro: "gya", key: "gya", flick: "ぎ + や + ゛゜" },
      { char: "ぎゅ", ro: "gyu", key: "gyu", flick: "ぎ + ゆ + ゛゜" },
      { char: "ぎょ", ro: "gyo", key: "gyo", flick: "ぎ + よ + ゛゜" },

      { char: "じゃ", ro: "ja", key: "ja / zya", flick: "じ + や + ゛゜" },
      { char: "じゅ", ro: "ju", key: "ju / zyu", flick: "じ + ゆ + ゛゜" },
      { char: "じょ", ro: "jo", key: "jo / zyo", flick: "じ + よ + ゛゜" },

      { char: "びゃ", ro: "bya", key: "bya", flick: "び + や + ゛゜" },
      { char: "びゅ", ro: "byu", key: "byu", flick: "び + ゆ + ゛゜" },
      { char: "びょ", ro: "byo", key: "byo", flick: "び + よ + ゛゜" },

      { char: "ぴゃ", ro: "pya", key: "pya", flick: "ぴ + や + ゛゜" },
      { char: "ぴゅ", ro: "pyu", key: "pyu", flick: "ぴ + ゆ + ゛゜" },
      { char: "ぴょ", ro: "pyo", key: "pyo", flick: "ぴ + よ + ゛゜" }
    ]
  },

  katakana: {
    seion: [
      { char: "ア", ro: "a", key: "a + F7", flick: "Chạm あ → chọn gợi ý" },
      { char: "イ", ro: "i", key: "i + F7", flick: "Vuốt Trái ← あ" },
      { char: "ウ", ro: "u", key: "u + F7", flick: "Vuốt Lên ↑ あ" },
      { char: "エ", ro: "e", key: "e + F7", flick: "Vuốt Phải → あ" },
      { char: "オ", ro: "o", key: "o + F7", flick: "Vuốt Xuống ↓ あ" },

      { char: "カ", ro: "ka", key: "ka + F7", flick: "Chạm か" },
      { char: "キ", ro: "ki", key: "ki + F7", flick: "Vuốt Trái ← か" },
      { char: "ク", ro: "ku", key: "ku + F7", flick: "Vuốt Lên ↑ か" },
      { char: "ケ", ro: "ke", key: "ke + F7", flick: "Vuốt Phải → か" },
      { char: "コ", ro: "ko", key: "ko + F7", flick: "Vuốt Xuống ↓ か" },

      { char: "サ", ro: "sa", key: "sa + F7", flick: "Chạm さ" },
      { char: "シ", ro: "shi", key: "shi + F7", flick: "Vuốt Trái ← さ" },
      { char: "ス", ro: "su", key: "su + F7", flick: "Vuốt Lên ↑ さ" },
      { char: "セ", ro: "se", key: "se + F7", flick: "Vuốt Phải → さ" },
      { char: "ソ", ro: "so", key: "so + F7", flick: "Vuốt Xuống ↓ さ" },

      { char: "タ", ro: "ta", key: "ta + F7", flick: "Chạm た" },
      { char: "チ", ro: "chi", key: "chi + F7", flick: "Vuốt Trái ← た" },
      { char: "ツ", ro: "tsu", key: "tsu + F7", flick: "Vuốt Lên ↑ た" },
      { char: "テ", ro: "te", key: "te + F7", flick: "Vuốt Phải → た" },
      { char: "ト", ro: "to", key: "to + F7", flick: "Vuốt Xuống ↓ た" },

      { char: "ナ", ro: "na", key: "na + F7", flick: "Chạm な" },
      { char: "ニ", ro: "ni", key: "ni + F7", flick: "Vuốt Trái ← な" },
      { char: "ヌ", ro: "nu", key: "nu + F7", flick: "Vuốt Lên ↑ な" },
      { char: "ネ", ro: "ne", key: "ne + F7", flick: "Vuốt Phải → な" },
      { char: "ノ", ro: "no", key: "no + F7", flick: "Vuốt Xuống ↓ な" },

      { char: "ハ", ro: "ha", key: "ha + F7", flick: "Chạm は" },
      { char: "ヒ", ro: "hi", key: "hi + F7", flick: "Vuốt Trái ← は" },
      { char: "フ", ro: "fu", key: "fu + F7", flick: "Vuốt Lên ↑ は" },
      { char: "ヘ", ro: "he", key: "he + F7", flick: "Vuốt Phải → は" },
      { char: "ホ", ro: "ho", key: "ho + F7", flick: "Vuốt Xuống ↓ は" },

      { char: "マ", ro: "ma", key: "ma + F7", flick: "Chạm ま" },
      { char: "ミ", ro: "mi", key: "mi + F7", flick: "Vuốt Trái ← ま" },
      { char: "ム", ro: "mu", key: "mu + F7", flick: "Vuốt Lên ↑ ま" },
      { char: "メ", ro: "me", key: "me + F7", flick: "Vuốt Phải → ま" },
      { char: "モ", ro: "mo", key: "mo + F7", flick: "Vuốt Xuống ↓ ま" },

      { char: "ヤ", ro: "ya", key: "ya + F7", flick: "Chạm や" },
      { empty: true },
      { char: "ユ", ro: "yu", key: "yu + F7", flick: "Vuốt Lên ↑ や" },
      { empty: true },
      { char: "ヨ", ro: "yo", key: "yo + F7", flick: "Vuốt Xuống ↓ や" },

      { char: "ラ", ro: "ra", key: "ra + F7", flick: "Chạm ら" },
      { char: "リ", ro: "ri", key: "ri + F7", flick: "Vuốt Trái ← ら" },
      { char: "ル", ro: "ru", key: "ru + F7", flick: "Vuốt Lên ↑ ら" },
      { char: "レ", ro: "re", key: "re + F7", flick: "Vuốt Phải → ら" },
      { char: "ロ", ro: "ro", key: "ro + F7", flick: "Vuốt Xuống ↓ ら" },

      { char: "ワ", ro: "wa", key: "wa + F7", flick: "Chạm わ" },
      { empty: true },
      { char: "ヲ", ro: "wo", key: "wo + F7", flick: "Vuốt Trái ← わ" },
      { empty: true },
      { char: "ン", ro: "n", key: "nn + F7", flick: "Vuốt Lên ↑ わ" }
    ],
    dakuon: [
      { char: "ガ", ro: "ga", key: "ga + F7", flick: "か + ゛゜" },
      { char: "ギ", ro: "gi", key: "gi + F7", flick: "き + ゛゜" },
      { char: "グ", ro: "gu", key: "gu + F7", flick: "く + ゛゜" },
      { char: "ゲ", ro: "ge", key: "ge + F7", flick: "け + ゛゜" },
      { char: "ゴ", ro: "go", key: "go + F7", flick: "こ + ゛゜" },

      { char: "ザ", ro: "za", key: "za + F7", flick: "さ + ゛゜" },
      { char: "ジ", ro: "ji", key: "ji + F7", flick: "し + ゛゜" },
      { char: "ズ", ro: "zu", key: "zu + F7", flick: "す + ゛゜" },
      { char: "ゼ", ro: "ze", key: "ze + F7", flick: "せ + ゛゜" },
      { char: "ゾ", ro: "zo", key: "zo + F7", flick: "そ + ゛゜" },

      { char: "ダ", ro: "da", key: "da + F7", flick: "た + ゛゜" },
      { char: "ヂ", ro: "ji (di)", key: "di + F7", flick: "ち + ゛゜" },
      { char: "ヅ", ro: "zu (du)", key: "du + F7", flick: "つ + ゛゜" },
      { char: "デ", ro: "de", key: "de + F7", flick: "て + ゛゜" },
      { char: "ド", ro: "do", key: "do + F7", flick: "と + ゛゜" },

      { char: "バ", ro: "ba", key: "ba + F7", flick: "は + ゛゜" },
      { char: "ビ", ro: "bi", key: "bi + F7", flick: "ひ + ゛゜" },
      { char: "ブ", ro: "bu", key: "bu + F7", flick: "ふ + ゛゜" },
      { char: "ベ", ro: "be", key: "be + F7", flick: "へ + ゛゜" },
      { char: "ボ", ro: "bo", key: "bo + F7", flick: "ほ + ゛゜" },

      { char: "パ", ro: "pa", key: "pa + F7", flick: "は + ゛゜x2" },
      { char: "ピ", ro: "pi", key: "pi + F7", flick: "ひ + ゛゜x2" },
      { char: "プ", ro: "pu", key: "pu + F7", flick: "ふ + ゛゜x2" },
      { char: "ペ", ro: "pe", key: "pe + F7", flick: "へ + ゛゜x2" },
      { char: "ポ", ro: "po", key: "po + F7", flick: "ほ + ゛゜x2" }
    ],
    yoon: [
      { char: "キャ", ro: "kya", key: "kya + F7", flick: "き+や+゛゜" },
      { char: "キュ", ro: "kyu", key: "kyu + F7", flick: "き+ゆ+゛゜" },
      { char: "キョ", ro: "kyo", key: "kyo + F7", flick: "き+よ+゛゜" },

      { char: "シャ", ro: "sha", key: "sha + F7", flick: "し+や+゛゜" },
      { char: "シュ", ro: "shu", key: "shu + F7", flick: "し+ゆ+゛゜" },
      { char: "ショ", ro: "sho", key: "sho + F7", flick: "し+よ+゛゜" },

      { char: "チャ", ro: "cha", key: "cha + F7", flick: "ち+や+゛゜" },
      { char: "チュ", ro: "chu", key: "chu + F7", flick: "ち+ゆ+゛゜" },
      { char: "チョ", ro: "cho", key: "cho + F7", flick: "ち+よ+゛゜" },

      { char: "ティ", ro: "ti", key: "thi", flick: "て+い+゛゜" },
      { char: "ディ", ro: "di", key: "dhi", flick: "で+い+゛゜" },
      { char: "ファ", ro: "fa", key: "fa", flick: "ふ+あ+゛゜" },

      { char: "フィ", ro: "fi", key: "fi", flick: "ふ+い+゛゜" },
      { char: "フェ", ro: "fe", key: "fe", flick: "ふ+え+゛゜" },
      { char: "フォ", ro: "fo", key: "fo", flick: "ふ+お+゛゜" },

      { char: "ジャ", ro: "ja", key: "ja + F7", flick: "じ+や+゛゜" },
      { char: "ジュ", ro: "ju", key: "ju + F7", flick: "じ+ゆ+゛゜" },
      { char: "ジョ", ro: "jo", key: "jo + F7", flick: "じ+よ+゛゜" }
    ]
  },

  // 80 chữ Kanji N5 cốt lõi nhất
  kanji: [
    { char: "日", hv: "NHẬT", mean: "Mặt trời, ngày", on: "ニチ・ジツ", kun: "ひ・-か", key: "nichi / hi", ex: "日本 (にほん - Nhật Bản)" },
    { char: "月", hv: "NGUYỆT", mean: "Mặt trăng, tháng", on: "ゲツ・ガツ", kun: "つき", key: "tsuki / gatsu", ex: "一月 (いちがつ - Tháng 1)" },
    { char: "火", hv: "HỎA", mean: "Lửa", on: "カ", kun: "ひ", key: "hi / ka", ex: "火曜日 (かようび - Thứ Ba)" },
    { char: "水", hv: "THỦY", mean: "Nước", on: "スイ", kun: "みず", key: "mizu / sui", ex: "水曜日 (すいようび - Thứ Tư)" },
    { char: "木", hv: "MỘC", mean: "Cây, gỗ", on: "モク・ボク", kun: "き", key: "ki / moku", ex: "木曜日 (もくようび - Thứ Năm)" },
    { char: "金", hv: "KIM", mean: "Vàng, tiền", on: "キン・コン", kun: "かね", key: "kane / kin", ex: "お金 (おかね - Tiền)" },
    { char: "土", hv: "THỔ", mean: "Đất", on: "ド・ト", kun: "つち", key: "tsuchi / do", ex: "土曜日 (どようび - Thứ Bảy)" },
    { char: "一", hv: "NHẤT", mean: "Số 1", on: "イチ", kun: "ひと-つ", key: "ichi", ex: "一つ (ひとつ - 1 cái)" },
    { char: "二", hv: "NHỊ", mean: "Số 2", on: "ニ", kun: "ふた-つ", key: "ni", ex: "二つ (ふたつ - 2 cái)" },
    { char: "三", hv: "TAM", mean: "Số 3", on: "サン", kun: "みっ-つ", key: "san", ex: "三つ (みっつ - 3 cái)" },
    { char: "四", hv: "TỨ", mean: "Số 4", on: "シ", kun: "よん・よっ-つ", key: "yon / shi", ex: "四月 (しがつ - Tháng 4)" },
    { char: "五", hv: "NGŨ", mean: "Số 5", on: "ゴ", kun: "いつ-つ", key: "go", ex: "五分 (ごふん - 5 phút)" },
    { char: "六", hv: "LỤC", mean: "Số 6", on: "ロク", kun: "むっ-つ", key: "roku", ex: "六時 (ろくじ - 6 giờ)" },
    { char: "七", hv: "THẤT", mean: "Số 7", on: "シチ", kun: "なな-つ", key: "nana / shichi", ex: "七月 (しちがつ - Tháng 7)" },
    { char: "八", hv: "BÁT", mean: "Số 8", on: "ハチ", kun: "やっ-つ", key: "hachi", ex: "八百屋 (やおや - Cửa hàng rau)" },
    { char: "九", hv: "CỬU", mean: "Số 9", on: "キュウ・ク", kun: "ここの-つ", key: "kyuu / ku", ex: "九時 (くじ - 9 giờ)" },
    { char: "十", hv: "THẬP", mean: "Số 10", on: "ジュウ", kun: "とお", key: "juu", ex: "十分 (じゅっぷん - 10 phút)" },
    { char: "百", hv: "BÁCH", mean: "Trăm (100)", on: "ヒャク", kun: "-", key: "hyaku", ex: "三百円 (さんびゃくえん - 300 yên)" },
    { char: "千", hv: "THIÊN", mean: "Nghìn (1.000)", on: "セン", kun: "ち", key: "sen", ex: "千円 (せんえん - 1.000 yên)" },
    { char: "万", hv: "VẠN", mean: "Mười nghìn (10.000)", on: "マン", kun: "-", key: "man", ex: "一万円 (いちまんえん - 10.000 yên)" },
    { char: "円", hv: "VIÊN", mean: "Đồng Yên, hình tròn", on: "エン", kun: "まる-い", key: "en", ex: "百円 (ひゃくえん - 100 yên)" },
    { char: "人", hv: "NHÂN", mean: "Người", on: "ジン・ニン", kun: "ひと", key: "hito / jin", ex: "日本人 (にほんじん - Người Nhật)" },
    { char: "子", hv: "TỬ", mean: "Con, trẻ em", on: "シ・ス", kun: "こ", key: "ko", ex: "子ども (こども - Trẻ em)" },
    { char: "女", hv: "NỮ", mean: "Phụ nữ, con gái", on: "ジョ", kun: "おんな", key: "onna", ex: "女の人 (おんなのひと - Phụ nữ)" },
    { char: "男", hv: "NAM", mean: "Đàn ông, con trai", on: "ダン・ナン", kun: "おとこ", key: "otoko", ex: "男の人 (おとこのひと - Đàn ông)" },
    { char: "父", hv: "PHỤ", mean: "Bố, cha", on: "フ", kun: "ちち", key: "chichi", ex: "お父さん (おとうさん - Bố)" },
    { char: "母", hv: "MẪU", mean: "Mẹ", on: "ボ", kun: "はは", key: "haha", ex: "お母さん (おかあさん - Mẹ)" },
    { char: "友", hv: "HỮU", mean: "Bạn bè", on: "ユウ", kun: "とも", key: "tomo", ex: "友達 (ともだち - Bạn bè)" },
    { char: "山", hv: "SƠN", mean: "Núi", on: "サン", kun: "やま", key: "yama", ex: "富士山 (ふじさん - Núi Phú Sĩ)" },
    { char: "川", hv: "XUYÊN", mean: "Sông", on: "セン", kun: "かわ", key: "kawa", ex: "川 (かわ - Con sông)" },
    { char: "田", hv: "ĐIỀN", mean: "Ruộng lúa", on: "デン", kun: "た", key: "ta", ex: "田中さん (たなかさん - Anh Tanaka)" },
    { char: "本", hv: "BẢN", mean: "Sách, gốc", on: "ホン", kun: "もと", key: "hon", ex: "本屋 (ほんや - Hiệu sách)" },
    { char: "語", hv: "NGỮ", mean: "Ngôn ngữ, từ ngữ", on: "ゴ", kun: "かた-る", key: "go", ex: "日本語 (にほんご - Tiếng Nhật)" },
    { char: "学", hv: "HỌC", mean: "Học tập", on: "ガク", kun: "まな-ぶ", key: "gaku", ex: "学生 (がくせい - Học sinh)" },
    { char: "校", hv: "HIỆU", mean: "Trường học", on: "コウ", kun: "-", key: "kou", ex: "学校 (がっこう - Trường học)" },
    { char: "先", hv: "TIÊN", mean: "Trước", on: "セン", kun: "さき", key: "saki / sen", ex: "先生 (せんせい - Giáo viên)" },
    { char: "生", hv: "SINH", mean: "Sống, sinh ra", on: "セイ・ショウ", kun: "い-きる・う-まれる", key: "sei", ex: "誕生日 (たんじょうび - Sinh nhật)" },
    { char: "年", hv: "NIÊN", mean: "Năm", on: "ネン", kun: "とし", key: "toshi / nen", ex: "今年 (ことし - Năm nay)" },
    { char: "時", hv: "THỜI", mean: "Giờ, thời gian", on: "ジ", kun: "とき", key: "toki / ji", ex: "時間 (じかん - Thời gian)" },
    { char: "分", hv: "PHÂN", mean: "Phút, chia, hiểu", on: "フン・ブン", kun: "わ-かる", key: "fun / wakaru", ex: "分かります (わかります - Hiểu)" },
    { char: "今", hv: "KIM", mean: "Bây giờ, nay", on: "コン", kun: "いま", key: "ima", ex: "今日 (きょう - Hôm nay)" },
    { char: "前", hv: "TIỀN", mean: "Phía trước", on: "ゼン", kun: "まえ", key: "mae", ex: "午前 (ごぜん - Buổi sáng AM)" },
    { char: "後", hv: "HẬU", mean: "Phía sau", on: "ゴ・コウ", kun: "うし-ろ・あと", key: "ato / ushiro", ex: "午後 (ごご - Buổi chiều PM)" },
    { char: "上", hv: "THƯỢNG", mean: "Phía trên", on: "ジョウ", kun: "うえ", key: "ue", ex: "上手 (じょうず - Giỏi)" },
    { char: "下", hv: "HẠ", mean: "Phía dưới", on: "カ・ゲ", kun: "した", key: "shita", ex: "地下鉄 (ちかてつ - Tàu điện ngầm)" },
    { char: "中", hv: "TRUNG", mean: "Bên trong, giữa", on: "チュウ", kun: "なか", key: "naka", ex: "中国 (ちゅうごく - Trung Quốc)" },
    { char: "外", hv: "NGOẠI", mean: "Bên ngoài", on: "ガイ", kun: "そと", key: "soto", ex: "外国人 (がいこくじん - Người nước ngoài)" },
    { char: "右", hv: "HỮU", mean: "Bên phải", on: "ウ・ユウ", kun: "みぎ", key: "migi", ex: "右手 (みぎて - Tay phải)" },
    { char: "左", hv: "TẢ", mean: "Bên trái", on: "サ", kun: "ひだり", key: "hidari", ex: "左側 (ひだりがわ - Phía bên trái)" },
    { char: "大", hv: "ĐẠI", mean: "To, lớn", on: "ダイ・タイ", kun: "おお-きい", key: "ookii / dai", ex: "大学 (だいがく - Đại học)" },
    { char: "小", hv: "TIỂU", mean: "Nhỏ, bé", on: "ショウ", kun: "ちい-さい", key: "chiisai / shou", ex: "小学校 (しょうがっこう - Tiểu học)" },
    { char: "高", hv: "CAO", mean: "Cao, đắt", on: "コウ", kun: "たか-い", key: "takai", ex: "高い (たかい - Cao / Đắt)" },
    { char: "安", hv: "AN", mean: "Rẻ, bình an", on: "アン", kun: "やす-い", key: "yasui", ex: "安い (やすい - Rẻ)" },
    { char: "新", hv: "TÂN", mean: "Mới", on: "シン", kun: "あたら-しい", key: "atarashii", ex: "新聞 (しんぶん - Báo)" },
    { char: "古", hv: "CỔ", mean: "Cũ", on: "コ", kun: "ふる-い", key: "furui", ex: "古い (ふるい - Cũ)" },
    { char: "行", hv: "HÀNH", mean: "Đi", on: "コウ・ギョウ", kun: "い-く", key: "iku", ex: "行きます (いきます - Đi)" },
    { char: "来", hv: "LAI", mean: "Đến", on: "ライ", kun: "く-る", key: "kuru", ex: "来週 (らいしゅう - Tuần sau)" },
    { char: "見", hv: "KIẾN", mean: "Nhìn, xem", on: "ケン", kun: "み-る", key: "miru", ex: "見ます (みます - Xem)" },
    { char: "聞", hv: "VĂN", mean: "Nghe, hỏi", on: "ブン・モン", kun: "き-く", key: "kiku", ex: "聞きます (ききます - Nghe)" },
    { char: "食", hv: "THỰC", mean: "Ăn", on: "ショク", kun: "た-べる", key: "taberu", ex: "食べ物 (たべもの - Đồ ăn)" },
    { char: "飲", hv: "ẨM", mean: "Uống", on: "イン", kun: "の-む", key: "nomu", ex: "飲み物 (のみもの - Đồ uống)" },
    { char: "書", hv: "THƯ", mean: "Viết", on: "ショ", kun: "か-く", key: "kaku", ex: "書きます (かきます - Viết)" },
    { char: "読", hv: "ĐỘC", mean: "Đọc", on: "ドク", kun: "よ-む", key: "yomu", ex: "読書 (どくしょ - Đọc sách)" },
    { char: "話", hv: "THOẠI", mean: "Nói chuyện", on: "ワ", kun: "はな-す", key: "hanasu", ex: "電話 (でんわ - Điện thoại)" },
    { char: "買", hv: "MÃI", mean: "Mua", on: "バイ", kun: "か-う", key: "kau", ex: "買い物 (かいもの - Mua sắm)" },
    { char: "駅", hv: "DỊCH", mean: "Nhà ga", on: "エキ", kun: "-", key: "eki", ex: "東京駅 (とうきょうえき - Ga Tokyo)" },
    { char: "電", hv: "ĐIỆN", mean: "Điện", on: "デン", kun: "-", key: "den", ex: "電車 (でんしゃ - Tàu điện)" },
    { char: "車", hv: "XA", mean: "Xe cộ", on: "シャ", kun: "くるま", key: "kuruma", ex: "自動車 (じどうしゃ - Ô tô)" },
    { char: "店", hv: "ĐIẾM", mean: "Cửa hàng", on: "テン", kun: "みせ", key: "mise", ex: "喫茶店 (きっさてん - Quán cà phê)" },
    { char: "国", hv: "QUỐC", mean: "Đất nước", on: "コク", kun: "くに", key: "kuni", ex: "外国 (がいこく - Nước ngoài)" },
    { char: "気", hv: "KHÍ", mean: "Tinh thần, không khí", on: "キ・ケ", kun: "-", key: "ki", ex: "元気 (げんき - Khỏe mạnh)" },
    { char: "天", hv: "THIÊN", mean: "Trời", on: "テン", kun: "あめ", key: "ten", ex: "天気 (てんき - Thời tiết)" }
  ],

  // Tổng hợp ngữ pháp N5 - N4
  grammar: [
    {
      cat: "particle",
      tag: "Trợ từ",
      pattern: "N1 は N2 です",
      meaning: "N1 là N2 (Khẳng định chủ đề)",
      usage: "Trợ từ は (gõ 'ha', đọc là 'wa') đánh dấu chủ đề của câu. です đặt ở cuối câu để biểu thị sự lịch sự.",
      jp: "私はベトナム人です。",
      ro: "Watashi wa Betonamu-jin desu.",
      vi: "Tôi là người Việt Nam."
    },
    {
      cat: "particle",
      tag: "Trợ từ",
      pattern: "N1 の N2",
      meaning: "N2 của N1 (Sở hữu / Bổ nghĩa)",
      usage: "Dùng の để nối hai danh từ; danh từ đứng sau (N2) là danh từ chính.",
      jp: "これは私の本です。",
      ro: "Kore wa watashi no hon desu.",
      vi: "Đây là quyển sách của tôi."
    },
    {
      cat: "particle",
      tag: "Trợ từ",
      pattern: "N を V (Ngoại động từ)",
      meaning: "Làm hành động V lên đối tượng N",
      usage: "Trợ từ を (gõ 'wo', đọc là 'o') đứng sau tân ngữ trực tiếp chịu tác động của động từ.",
      jp: "毎日日本語を勉強します。",
      ro: "Mainichi nihongo wo benkyou shimasu.",
      vi: "Mỗi ngày tôi đều học tiếng Nhật."
    },
    {
      cat: "particle",
      tag: "Trợ từ",
      pattern: "Địa điểm へ / に 行きます・来ます",
      meaning: "Đi / Đến địa điểm nào đó",
      usage: "へ (gõ 'he', đọc 'e') nhấn mạnh phương hướng di chuyển; に nhấn mạnh điểm đến.",
      jp: "明日東京へ行きます。",
      ro: "Ashita Toukyou e ikimasu.",
      vi: "Ngày mai tôi sẽ đi Tokyo."
    },
    {
      cat: "particle",
      tag: "Trợ từ",
      pattern: "Địa điểm で V (Hành động)",
      meaning: "Làm hành động V tại địa điểm",
      usage: "Trợ từ で chỉ nơi diễn ra hành động (khác với に chỉ nơi tồn tại).",
      jp: "図書館で本を読みます。",
      ro: "Toshokan de hon wo yomimasu.",
      vi: "Tôi đọc sách ở thư viện."
    },
    {
      cat: "particle",
      tag: "Trợ từ",
      pattern: "Phương tiện / Công cụ で V",
      meaning: "Bằng phương tiện / công cụ gì",
      usage: "Trợ từ で biểu thị cách thức, phương tiện giao thông, ngôn ngữ hoặc dụng cụ.",
      jp: "電車で会社へ行きます。",
      ro: "Densha de kaisha e ikimasu.",
      vi: "Tôi đi đến công ty bằng tàu điện."
    },
    {
      cat: "particle",
      tag: "Trợ từ",
      pattern: "Thời gian に V",
      meaning: "Vào lúc (thời điểm cụ thể)",
      usage: "Dùng に sau các mốc thời gian có con số (giờ, ngày, thứ, tháng). Không dùng với 今日, 明日, 毎日.",
      jp: "朝7時に起きます。",
      ro: "Asa shichi-ji ni okimasu.",
      vi: "Tôi thức dậy vào lúc 7 giờ sáng."
    },
    {
      cat: "particle",
      tag: "Trợ từ",
      pattern: "Người と V",
      meaning: "Làm gì cùng với ai",
      usage: "Trợ từ と nối danh từ chỉ người cùng thực hiện hành động.",
      jp: "友達と映画を見ました。",
      ro: "Tomodachi to eiga wo mimashita.",
      vi: "Tôi đã xem phim cùng với bạn."
    },
    {
      cat: "particle",
      tag: "Trợ từ",
      pattern: "N も 〜",
      meaning: "Cũng 〜",
      usage: "Thay thế cho は, が, を khi muốn diễn đạt ý tương đồng ('cũng vậy').",
      jp: "私も学生です。",
      ro: "Watashi mo gakusei desu.",
      vi: "Tôi cũng là học sinh."
    },
    {
      cat: "particle",
      tag: "Trợ từ",
      pattern: "N1 から N2 まで",
      meaning: "Từ N1 đến N2",
      usage: "Chỉ điểm bắt đầu (から) và điểm kết thúc (まで) về thời gian hoặc không gian.",
      jp: "9時から5時まで働きます。",
      ro: "Ku-ji kara go-ji made hatarakimasu.",
      vi: "Tôi làm việc từ 9 giờ đến 5 giờ."
    },
    {
      cat: "pattern",
      tag: "Mẫu N5",
      pattern: "Địa điểm に N が あります / います",
      meaning: "Ở địa điểm có N",
      usage: "あります dùng cho đồ vật, cây cối (bất động); います dùng cho người và động vật.",
      jp: "机の上にパソコンがあります。",
      ro: "Tsukue no ue ni pasokon ga arimasu.",
      vi: "Trên bàn có một chiếc máy tính xách tay."
    },
    {
      cat: "pattern",
      tag: "Mẫu N5",
      pattern: "Tính từ đuôi い & Tính từ đuôi な",
      meaning: "Miêu tả tính chất, trạng thái",
      usage: "Tính từ -い đứng trực tiếp trước danh từ (高い本). Tính từ -な thêm な trước danh từ (静かな町).",
      jp: "ハノイは賑やかな町です。",
      ro: "Hanoi wa nigiyaka na machi desu.",
      vi: "Hà Nội là một thành phố nhộn nhịp."
    },
    {
      cat: "pattern",
      tag: "Mẫu N5",
      pattern: "Vましょう / Vませんか",
      meaning: "Cùng làm V nhé / Anh chị làm V cùng tôi không?",
      usage: "Vませんか lịch sự hơn để rủ rê, mời mọc; Vましょう dùng để đề nghị cùng hành động.",
      jp: "一緒に昼ご飯を食べませんか。",
      ro: "Issho ni hirugohan wo tabemasen ka.",
      vi: "Bạn có muốn ăn trưa cùng tôi không?"
    },
    {
      cat: "pattern",
      tag: "Mẫu N5",
      pattern: "Vたいです (Thể ます bỏ ます + たい)",
      meaning: "Muốn làm V",
      usage: "Diễn tả mong muốn của bản thân người nói. Tân ngữ có thể dùng を hoặc が.",
      jp: "日本へ旅行に行きたいです。",
      ro: "Nihon e ryokou ni ikitai desu.",
      vi: "Tôi muốn đi du lịch Nhật Bản."
    },
    {
      cat: "pattern",
      tag: "Mẫu N5",
      pattern: "N が 好きです / 上手です / 欲しいです",
      meaning: "Thích N / Giỏi N / Muốn có N",
      usage: "Các tính từ chỉ sở thích, năng lực, mong muốn sở hữu luôn đi với trợ từ が.",
      jp: "私は日本の音楽が好きです。",
      ro: "Watashi wa Nihon no ongaku ga suki desu.",
      vi: "Tôi thích âm nhạc Nhật Bản."
    },
    {
      cat: "conjugation",
      tag: "Chia thể & N4",
      pattern: "Vています (Thể て + います)",
      meaning: "Đang làm V / Trạng thái kéo dài",
      usage: "Diễn tả hành động đang diễn ra tại thời điểm nói hoặc nghề nghiệp, tình trạng cư trú.",
      jp: "今、雨が降っています。",
      ro: "Ima, ame ga futte imasu.",
      vi: "Bây giờ trời đang mưa."
    },
    {
      cat: "conjugation",
      tag: "Chia thể & N4",
      pattern: "Vてもいいです (Thể て + もいいです)",
      meaning: "Được phép làm V",
      usage: "Dùng để xin phép (Vてもいいですか) hoặc cho phép ai đó làm gì.",
      jp: "ここで写真を撮ってもいいですか。",
      ro: "Koko de shashin wo totte mo ii desu ka.",
      vi: "Tôi chụp ảnh ở đây có được không?"
    },
    {
      cat: "conjugation",
      tag: "Chia thể & N4",
      pattern: "Vてはいけません (Thể て + はいけません)",
      meaning: "Không được phép / Cấm làm V",
      usage: "Diễn tả quy định, sự cấm đoán.",
      jp: "美術館の中で話してはいけません。",
      ro: "Bijutsukan no naka de hanashite wa ikemasen.",
      vi: "Không được nói chuyện bên trong bảo tàng."
    },
    {
      cat: "conjugation",
      tag: "Chia thể & N4",
      pattern: "Vたことがあります (Thể た + ことがあります)",
      meaning: "Đã từng làm V",
      usage: "Kể về trải nghiệm, kinh nghiệm trong quá khứ.",
      jp: "富士山に登ったことがあります。",
      ro: "Fujisan ni nobotta koto ga arimasu.",
      vi: "Tôi đã từng leo núi Phú Sĩ."
    },
    {
      cat: "conjugation",
      tag: "Chia thể & N4",
      pattern: "Vなければなりません (Thể ない bỏ い + ければなりません)",
      meaning: "Phải làm V",
      usage: "Biểu thị nghĩa vụ hoặc việc bắt buộc phải thực hiện.",
      jp: "毎日薬を飲まなければなりません。",
      ro: "Mainichi kusuri wo nomanakereba narimasen.",
      vi: "Mỗi ngày tôi đều phải uống thuốc."
    },
    {
      cat: "conjugation",
      tag: "Chia thể & N4",
      pattern: "Thể thông thường + と思います",
      meaning: "Tôi nghĩ rằng 〜",
      usage: "Đưa ra ý kiến, phỏng đoán cá nhân. Động từ/Tính từ trước と chia về thể ngắn (Plain form).",
      jp: "明日は晴れると思います。",
      ro: "Ashita wa hareru to omoimasu.",
      vi: "Tôi nghĩ ngày mai trời sẽ nắng."
    },
    {
      cat: "conjugation",
      tag: "Chia thể & N4",
      pattern: "Mệnh đề 1 から、Mệnh đề 2",
      meaning: "Vì Mệnh đề 1 nên Mệnh đề 2",
      usage: "から đứng ngay sau nguyên nhân, lý do.",
      jp: "時間がないから、タクシーで行きます。",
      ro: "Jikan ga nai kara, takushii de ikimasu.",
      vi: "Vì không có thời gian nên tôi đi bằng taxi."
    },
    {
      cat: "conjugation",
      tag: "Chia thể & N4",
      pattern: "Vる前に / Vた後で",
      meaning: "Trước khi làm V / Sau khi làm V",
      usage: "Trước 前に luôn dùng động từ nguyên thể (Vる); trước 後で luôn dùng thể quá khứ (Vた).",
      jp: "寝る前に、歯を磨きます。",
      ro: "Neru mae ni, ha wo migakimasu.",
      vi: "Trước khi ngủ, tôi đánh răng."
    },
    {
      cat: "conjugation",
      tag: "Chia thể & N4",
      pattern: "Vることができます (Thể từ điển + ことができます)",
      meaning: "Có thể làm V",
      usage: "Diễn tả khả năng hoặc điều kiện cho phép thực hiện hành động.",
      jp: "私は漢字を読むことができます。",
      ro: "Watashi wa kanji wo yomu koto ga dekimasu.",
      vi: "Tôi có thể đọc được chữ Kanji."
    }
  ],

  // Ví dụ đặt câu cơ bản kèm phân tích từng thành phần
  sentences: [
    {
      topic: "intro",
      jp: "はじめまして。私はミンです。ベトナムから来ました。",
      ro: "Hajimemashite. Watashi wa Min desu. Betonamu kara kimashita.",
      vi: "Rất hân hạnh được gặp bạn. Tôi là Minh. Tôi đến từ Việt Nam.",
      tokens: [
        { w: "はじめまして", desc: "Lời chào lần đầu gặp mặt" },
        { w: "私 (わたし)", desc: "Tôi (Đại từ)" },
        { w: "は", desc: "Trợ từ đánh dấu chủ đề" },
        { w: "です", desc: "Là (Khẳng định lịch sự)" },
        { w: "から", desc: "Từ (Điểm xuất phát)" },
        { w: "来ました", desc: "Đã đến (Quá khứ của 来ます)" }
      ]
    },
    {
      topic: "intro",
      jp: "趣味は写真を撮ることと読書です。",
      ro: "Shumi wa shashin wo toru koto to dokusho desu.",
      vi: "Sở thích của tôi là chụp ảnh và đọc sách.",
      tokens: [
        { w: "趣味 (しゅみ)", desc: "Sở thích" },
        { w: "写真を撮ること", desc: "Việc chụp ảnh (Danh từ hóa động từ)" },
        { w: "と", desc: "Và (Nối 2 danh từ)" },
        { w: "読書 (どくしょ)", desc: "Việc đọc sách" }
      ]
    },
    {
      topic: "daily",
      jp: "毎朝6時半に起きて、コーヒーを飲みます。",
      ro: "Maiasa roku-ji han ni okite, koohii wo nomimasu.",
      vi: "Mỗi sáng tôi dậy lúc 6 rưỡi và uống cà phê.",
      tokens: [
        { w: "毎朝 (まいあさ)", desc: "Mỗi sáng" },
        { w: "6時半に", desc: "Vào lúc 6:30 (に chỉ mốc giờ)" },
        { w: "起きて", desc: "Thức dậy (Thể て nối hành động)" },
        { w: "を", desc: "Trợ từ tân ngữ trực tiếp" },
        { w: "飲みます", desc: "Uống" }
      ]
    },
    {
      topic: "daily",
      jp: "週末は家でゆっくり休んだり、映画を見たりします。",
      ro: "Shuumatsu wa ie de yukkuri yasundari, eiga wo mitari shimasu.",
      vi: "Cuối tuần tôi nghỉ ngơi thư giãn ở nhà, xem phim, v.v.",
      tokens: [
        { w: "週末 (しゅうまつ)", desc: "Cuối tuần" },
        { w: "家で", desc: "Ở nhà (で chỉ nơi diễn ra hành động)" },
        { w: "〜たり〜たりします", desc: "Liệt kê các hành động tiêu biểu" }
      ]
    },
    {
      topic: "shopping",
      jp: "すみません、このシャツはいくらですか。",
      ro: "Sumimasen, kono shatsu wa ikura desu ka.",
      vi: "Xin lỗi, chiếc áo sơ mi này giá bao nhiêu ạ?",
      tokens: [
        { w: "すみません", desc: "Xin lỗi (Gọi nhân viên lịch sự)" },
        { w: "このシャツ", desc: "Chiếc áo sơ mi này" },
        { w: "いくら", desc: "Bao nhiêu tiền" },
        { w: "ですか", desc: "Câu hỏi lịch sự" }
      ]
    },
    {
      topic: "shopping",
      jp: "メニューを見せてください。水を二つお願いします。",
      ro: "Menyuu wo misete kudasai. Mizu wo futatsu onegai shimasu.",
      vi: "Vui lòng cho tôi xem thực đơn. Cho tôi gọi 2 ly nước ạ.",
      tokens: [
        { w: "見せてください", desc: "Hãy cho xem (Vて + ください)" },
        { w: "水 (みず)", desc: "Nước" },
        { w: "二つ (ふたつ)", desc: "2 cái / 2 phần" },
        { w: "お願いします", desc: "Làm ơn / Cho tôi gọi món này" }
      ]
    },
    {
      topic: "travel",
      jp: "東京駅までどうやって行きますか。",
      ro: "Toukyou-eki made dou yatte ikimasu ka.",
      vi: "Đi đến ga Tokyo bằng cách nào vậy ạ?",
      tokens: [
        { w: "東京駅", desc: "Ga Tokyo" },
        { w: "まで", desc: "Đến (Đích đến)" },
        { w: "どうやって", desc: "Bằng cách nào / Như thế nào" },
        { w: "行きますか", desc: "Đi (Câu hỏi)" }
      ]
    },
    {
      topic: "travel",
      jp: "次の角を右に曲がると、左側に銀行があります。",
      ro: "Tsugi no kado wo migi ni magaru to, hidarigawa ni ginkou ga arimasu.",
      vi: "Hễ rẽ phải ở góc đường tiếp theo thì sẽ thấy ngân hàng ở bên tay trái.",
      tokens: [
        { w: "次の角を", desc: "Góc đường tiếp theo (を chỉ điểm đi qua)" },
        { w: "右に曲がる", desc: "Rẽ sang bên phải" },
        { w: "〜と", desc: "Hễ... thì... (Kết quả tất yếu)" },
        { w: "銀行があります", desc: "Có ngân hàng" }
      ]
    },
    {
      topic: "work",
      jp: "日本語のキーボードで漢字を入力するのはとても便利です。",
      ro: "Nihongo no kiiboodo de kanji wo nyuuryoku suru no wa totemo benri desu.",
      vi: "Việc nhập chữ Kanji bằng bàn phím tiếng Nhật rất tiện lợi.",
      tokens: [
        { w: "キーボードで", desc: "Bằng bàn phím (で chỉ công cụ)" },
        { w: "入力するの", desc: "Việc nhập liệu (Danh từ hóa với の)" },
        { w: "とても便利", desc: "Rất tiện lợi (Tính từ đuôi な)" }
      ]
    },
    {
      topic: "work",
      jp: "会議は午後3時から始まりますから、資料を準備しましょう。",
      ro: "Kaigi wa gogo san-ji kara hajimarimasu kara, shiryou wo junbi shimashou.",
      vi: "Vì cuộc họp bắt đầu từ 3 giờ chiều nên chúng ta hãy chuẩn bị tài liệu nhé.",
      tokens: [
        { w: "会議 (かいぎ)", desc: "Cuộc họp" },
        { w: "午後3時から", desc: "Từ 3 giờ chiều" },
        { w: "〜から", desc: "Vì... nên..." },
        { w: "準備しましょう", desc: "Hãy cùng chuẩn bị nào" }
      ]
    }
  ]
};
