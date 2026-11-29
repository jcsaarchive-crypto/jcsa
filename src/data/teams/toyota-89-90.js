export const team = {
  season: "89/90",
  competition: "日本サッカーリーグ2部（JSL2部）",
  competitionEn: "JAPAN SOCCER LEAGUE（JSL）DIVISION 2",

  name: "トヨタ自動車",
  officialName: "トヨタ自動車(株)サッカー部",
  abbreviation: "トヨタ",

  location: "愛知県豊田市トヨタ町1、静岡県裾野市御宿1200",

  founding: {
    year: 1939,
    note: "1943年休部、1946年再建",
  },

  mainGrounds: [
    "トヨタ東富士球技場",
    "トヨタスポーツセンター",
  ],

  seasonNavigation: {
    previous: {
      label: "88/89 トヨタ自動車",
      url: "/teams/toyota-88-89",
    },
    next: {
      label: "90/91 トヨタ自動車",
      url: "/teams/toyota-90-91",
    },
  },
    transfers: {
    incoming: [
      {
        name: "アセド",
        from: "インテル・ジ・リメイラ(ブラジル)",
        timing: "preseason",
      },
      {
        name: "ウンベルト",
        from: "モジミリンEC(ブラジル)",
        timing: "preseason",
      },
      {
        name: "ジルシマール",
        from: "インテル・ジ・リメイラ(ブラジル)",
        timing: "preseason",
      },
      {
        playerId: "P00011",
        name: "柴田 圭司",
        from: "関東自動車(神奈川県1部)",
        timing: "preseason",
      },
      {
        playerId: "P00018",
        name: "小川 誠一",
        from: "市立船橋高",
        timing: "preseason",
      },
      {
        playerId: "P00023",
        name: "行徳 浩二",
        from: "ヴェルダー・ブレーメン・アマチュア(西ドイツ)",
        timing: "preseason",
      },
      {
        playerId: "P00044",
        name: "山下 義孝",
        from: "東芝(JSL2部)",
        fromUrl: "/teams/toshiba-88-89",
        timing: "preseason",
      },
    ],
    outgoing: [
      {
        playerId: "P00139",
        name: "小池 哲郎",
        to: "引退(コーチ専任)",
        timing: "preseason",
      },
      {
        playerId: "P00140",
        name: "田口 亮二",
        to: "",
        timing: "preseason",
      },
      {
        name: "エジソン・アギュアール",
        to: "",
        timing: "preseason",
      },
      {
        name: "ルイス・シルべーラ",
        to: "",
        timing: "preseason",
      },
      {
        playerId: "P00141",
        name: "江崎　功",
        to: "",
        timing: "preseason",
      },
      {
        playerId: "P00027",
        name: "高橋 清志",
        to: "トヨタ自動車東富士YFC(静岡県)",
        timing: "preseason",
      },
    ],
  },

  results: {
    league: {
      competition: "日本サッカーリーグ2部",
      rank: 2,
      points: 69,
      wins: 22,
      draws: 3,
      losses: 5,
      goalsFor: 84,
      goalsAgainst: 26,
      goalDifference: 58,
    },

    jslCup: "3回戦敗退",
    emperorCup: "東海予選敗退",
  },
};

export const staff = [
  { role: "評議員", name: "西垣 成美" },
  { role: "運営委員", name: "森岡 義明" },
  { role: "運営委員/主務", name: "松本 高徳" },
  { role: "部長", name: "清水 信吾" },
  { role: "監督", name: "曾我見 健二" },
  { role: "コーチ", name: "エスピノーザ" },
  { role: "コーチ", name: "牧　弘和" },
  { role: "コーチ", id: "P00139", name: "小池 哲郎" },
  { role: "コーチ", name: "築館 範男" },
  { role: "副務", name: "原 あゆみ" },
  { role: "ドクター", name: "高松 浩一" },
  { role: "ドクター", name: "土田 博和" },
  { role: "主将", id: "P00016", name: "小椋 伸二" },
  { role: "副将", id: "P00006", name: "重綱 正彦" },
];

export const sources = [
  {
    title: "第23回日本サッカーリーグ/1部リーグプログラム",
    year: "1987年（昭和62年）",
    publisher: "（財）日本サッカー協会/日本サッカーリーグ",
  },
  {
    title: "第17回日本サッカーリーグ/２部リーグプログラム",
    year: "1988年（昭和63年）",
    publisher: "（財）日本サッカー協会/日本サッカーリーグ",
  },
  {
    title: "日本サッカーリーグ・イヤーブック1989-1990",
    publisher: "南雲堂",
    year: "1989年（平成元年）",
    isbn: "ISBN 4-523-31029-7 C0502",
  },
  {
    title: "日本サッカーリーグ・イヤーブック1990-1991",
    publisher: "南雲堂",
    year: "1990年（平成2年）",
    isbn: "ISBN 4-523-31032-7 C0502",
  },
];

export const players = [
  {
    id: "P00135",
    number: "1",
    name: "植村 修一",
    latin: "Shuichi UEMURA",
    position: "GK",
    birth: "1966年12月3日",
    size: "182cm/82kg",
    birthplace: "長崎県",
    previous: "島原商高 - 東海大",
  },

  {
    id: "P00012",
    number: "2",
    name: "村上 一也",
    latin: "Kazuya MURAKAMI",
    position: "DF",
    birth: "1965年8月2日",
    size: "180cm/77kg",
    birthplace: "―",
    previous: "中京高 - 中京大",
  },

  {
    id: "P00136",
    number: "3",
    name: "飯塚 謙二",
    latin: "Kenji IIZUKA",
    position: "DF",
    birth: "1964年3月30日",
    size: "178cm/68kg",
    birthplace: "静岡県",
    previous: "日大三島高 - 大阪商業大",
  },

  {
    id: "P00005",
    number: "4",
    name: "佐藤 辰男",
    latin: "Tatsuo SATO",
    position: "DF",
    birth: "1958年10月17日",
    size: "176.5cm/73.5kg",
    birthplace: "愛媛県",
    previous: "八幡浜工高",
  },

  {
    number: "5",
    name: "アセド",
    latin: "Edison Aparecido ACEDO",
    position: "DF",
    birth: "1957年3月4日",
    size: "180cm/70kg",
    birthplace: "ブラジル",
    previous: "インテル・ジ・リメイラ(ブラジル)",
  },

  {
    id: "P00009",
    number: "6",
    name: "沢入 重雄",
    latin: "Shigeo SAIRI",
    position: "FW",
    birth: "1963年5月8日",
    size: "180cm/70kg",
    birthplace: "静岡県",
    previous: "清水東高 - 法政大",
  },

  {
    id: "P00017",
    number: "7",
    name: "市之瀬 秀樹",
    latin: "Hideki ICHINOSE",
    position: "FW",
    birth: "1963年9月11日",
    size: "175cm/68kg",
    birthplace: "愛知県",
    previous: "熱田高 - 中京大",
  },

  {
    number: "8",
    name: "ウンベルト",
    latin: "Carlos HUMBERTO Suzigan",
    position: "MF",
    birth: "1957年8月3日",
    size: "175cm/70kg",
    birthplace: "ブラジル",
    previous: "AAポンチ・プレッタ(ブラジル) - オペラリオFC(ブラジル) - インデペンデンテFC(ブラジル) - AAポンチ・プレッタ(ブラジル) - ポルトゥゲーザ(ブラジル) - サンパウロFC(ブラジル) - サントスFC(ブラジル) - パウリスタFC(ブラジル) - ECバイーア(ブラジル) - CRヴァスコ・ダ・ガマ(ブラジル) - ECサント・アンドレ(ブラジル) - ウニオン・サンジョアンEC(ブラジル) - モジミリンEC(ブラジル)",
  },

  {
    id: "P00006",
    number: "9",
    name: "重綱 正彦",
    latin: "Masahiko SHIGETSUNA",
    position: "DF",
    birth: "1964年3月3日",
    size: "168.9cm/64kg",
    birthplace: "岐阜県",
    previous: "大垣工高",
  },

  {
    id: "P00010",
    number: "10",
    name: "平沢 政輝",
    latin: "Masaki HIRASAWA",
    position: "FW",
    birth: "1969年4月25日",
    size: "175cm/68kg",
    birthplace: "東京都",
    previous: "東海大一高",
  },

  {
    number: "11",
    name: "ジルシマール",
    latin: "GILCIMAR Wilson Francisco",
    position: "FW",
    birth: "1959年11月26日",
    size: "170cm/68kg",
    birthplace: "ブラジル",
    previous:
      "フルミネンセFC(ブラジル) - ECバイーア(ブラジル) - CRヴァスコ・ダ・ガマ(ブラジル) - フルミネンセFC(ブラジル) - アメリカFC(ブラジル) - SEパルメイラス(ブラジル) - クルゼイロEC(ブラジル) - インテル・ジ・リメイラ(ブラジル)",
  },

  {
    id: "P00137",
    number: "12",
    name: "池田 弘之",
    latin: "Hiroyuki IKEDA",
    position: "DF",
    birth: "1962年12月1日",
    size: "173cm/68kg",
    birthplace: "静岡県",
    previous: "大阪商業大",
  },

  {
    id: "P00011",
    number: "13",
    name: "柴田 圭司",
    latin: "Keiji SHIBATA",
    position: "DF",
    birth: "1970年2月2日",
    size: "177cm/68kg",
    birthplace: "―",
    previous: "東海大一高 - 関東自動車",
  },

  {
    id: "P00138",
    number: "14",
    name: "松永 利弘",
    latin: "Toshihiro MATSUNAGA",
    position: "DF",
    birth: "1962年8月14日",
    size: "168cm/60kg",
    birthplace: "静岡県",
    previous: "静岡学園高",
  },

  {
    id: "P00014",
    number: "16",
    name: "東　　泰",
    latin: "Yutaka AZUMA",
    position: "MF",
    birth: "1967年9月21日",
    size: "167cm/62kg",
    birthplace: "徳島県",
    previous: "徳島商高",
  },

  {
    id: "P00015",
    number: "17",
    name: "菅野 裕二",
    latin: "Yuji SUGANO",
    position: "MF",
    birth: "1961年4月14日",
    size: "176.3cm/70kg",
    birthplace: "愛知県",
    previous: "岡崎城西高 - 大阪商業大",
  },

  {
    id: "P00016",
    number: "18",
    name: "小椋 伸二",
    latin: "Shinji OGURA",
    position: "FW",
    birth: "1962年1月29日",
    size: "163cm/59kg",
    birthplace: "大分県",
    previous: "大分工高 - 東海大",
  },

  {
    id: "P00007",
    number: "19",
    name: "藤川 久孝",
    latin: "Hisataka FUJIKAWA",
    position: "MF",
    birth: "1964年5月1日",
    size: "179cm/69kg",
    birthplace: "千葉県",
    previous: "習志野高 - 法政大",
  },

  {
    id: "P00018",
    number: "20",
    name: "小川 誠一",
    latin: "Seiichi OGAWA",
    position: "DF",
    birth: "1970年7月21日",
    size: "170cm/62kg",
    birthplace: "千葉県",
    previous: "市立船橋高",
  },

  {
    id: "P00019",
    number: "21",
    name: "浜口 和義",
    latin: "Kazuyoshi HAMAGUCHI",
    position: "GK",
    birth: "1960年5月25日",
    size: "177cm/80kg",
    birthplace: "三重県",
    previous: "四日市中央工高 - フジタ工業クラブ",
  },

  {
    id: "P00008",
    number: "22",
    name: "吉田 昭義",
    latin: "Akiyoshi YOSHIDA",
    position: "MF",
    birth: "1966年9月8日",
    size: "168.7cm/63kg",
    birthplace: "長崎県",
    previous: "島原商高",
  },

  {
    id: "P00020",
    number: "23",
    name: "森　浩作",
    latin: "Kosaku MORI",
    position: "FW",
    birth: "1966年7月1日",
    size: "167cm/64kg",
    birthplace: "鹿児島県",
    previous: "鹿児島商高",
  },

  {
    id: "P00003",
    number: "25",
    name: "浅野 哲也",
    latin: "Tetsuya ASANO",
    position: "DF",
    birth: "1967年2月23日",
    size: "183.5cm/77kg",
    birthplace: "茨城県",
    previous: "鉾田一高",
  },

  {
    id: "P00013",
    number: "26",
    name: "夏賀 高弘",
    latin: "Takahiro NATSUGA",
    position: "DF",
    birth: "1969年2月27日",
    size: "177cm/72kg",
    birthplace: "静岡県",
    previous: "静岡工高",
  },

  {
    id: "P00023",
    number: "28",
    name: "行徳 浩二",
    latin: "Koji GYOTOKU",
    position: "DF",
    birth: "1965年1月28日",
    size: "175cm/70kg",
    birthplace: "静岡県",
    previous: "東海大一高 - 東海大 - ヴェルダー・ブレーメン・アマチュア(西ドイツ)",
  },

  {
    id: "P00044",
    number: "29",
    name: "山下 義孝",
    latin: "Yoshitaka YAMASHITA",
    position: "FW",
    birth: "1964年1月8日",
    size: "183cm/78kg",
    birthplace: "―",
    previous: "島原商高 - 東芝",
  },

  {
    id: "P00026",
    number: "31",
    name: "佐野 友昭",
    latin: "Tomoaki SANO",
    position: "GK",
    birth: "1968年4月14日",
    size: "182cm/78kg",
    birthplace: "静岡県",
    previous: "東海大一高",
  },

  {
    number: "―",
    name: "アレシャンドレ・バリ",
    latin: "Alexandre BARI",
    position: "DF",
    birth: "1959年8月17日",
    size: "172.5cm/75kg",
    birthplace: "ブラジル",
    previous: "東海大",
  },
];