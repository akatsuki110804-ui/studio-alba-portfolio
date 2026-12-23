// ビンゴのマス設定（左上から右へ、5×5＝25マス）。
// 文言やアイコンを変えたいときはここだけ編集してください。
// free: true のマスは最初から達成扱いになります。
//
// 委員コード：写真を入れたマスは、委員がコードを入力して「OK」を出すと達成になります。
// staffCodeHash は「special-day-bingo:コード」の SHA-256 です（コードそのものは書きません）。
// コードを変えるときは README の手順でこの値を作り直してください。
window.BINGO_CONFIG = {
  title: "SPECIAL DAY BINGO",
  subtitle: "たくさんの“たのしい”を見つけよう",
  storageKey: "special-day-bingo-v1",
  staffCodeHash: "f9e49fbdd06ed1a8ea625e949603a72db8e7fe52da0930b8249d54a258a7a915",
  missions: [
    { icon: "🏰", text: "パークのシンボル（お城など）を写真に撮る", tone: "blue" },
    { icon: "🐭", text: "キャラクターに会う", tone: "pink" },
    { icon: "🍿", text: "ポップコーンを食べる", tone: "cream" },
    { icon: "📷", text: "フォトスポットで写真を撮る", tone: "blue" },
    { icon: "🎢", text: "アトラクションに乗る", tone: "gray" },

    { icon: "🍔", text: "スペシャルフードを食べる", tone: "cream" },
    { icon: "💗", text: "初めて話す人と一緒に行動する", tone: "pink" },
    { icon: "✨", text: "FREE", free: true },
    { icon: "👥", text: "3人以上で写真を撮る", tone: "cream" },
    { icon: "🎁", text: "グッズを買う", tone: "gray" },

    { icon: "⭐", text: "キャストさんに「ありがとう」と伝える", tone: "pink" },
    { icon: "🎈", text: "風船を見つける", tone: "blue" },
    { icon: "🎀", text: "キャラクターのグッズを身につける", tone: "cream" },
    { icon: "🥤", text: "ドリンクを買う", tone: "blue" },
    { icon: "🔍", text: "隠れミッキーを見つける", tone: "pink" },

    { icon: "🤳", text: "委員と一緒に写真を撮る", tone: "gray" },
    { icon: "🍴", text: "委員おすすめのフードを食べる", tone: "pink" },
    { icon: "🪄", text: "好きなキャラクターを見つける", tone: "blue" },
    { icon: "🌅", text: "きれいな景色を写真に撮る", tone: "cream" },
    { icon: "💬", text: "委員におすすめの場所を聞く", tone: "blue" },

    { icon: "👑", text: "カチューシャをつける", tone: "blue" },
    { icon: "🎵", text: "ショーやパレードを見る", tone: "gray" },
    { icon: "🤝", text: "他の参加者と一緒に何かする", tone: "pink" },
    { icon: "🍦", text: "スイーツを食べる", tone: "cream" },
    { icon: "🌟", text: "今日一番楽しかったことを見つける", tone: "cream" },
  ],
};
