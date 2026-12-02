// 色、駒、背景の模様とキャッチコピーをタイプごとに調整できます。
const cardStyles = {
  ATCI: { color: '#ea654f', motif: 'knight', pattern: 'rays', finish: 'gold', angle: -0.09, tagline: '攻めのきっかけを戦術でつかむ。' },
  ATCD: { color: '#dd913c', motif: 'queen', pattern: 'lattice', finish: 'gold', angle: 0.03, tagline: '複数の手順を読み比べて攻める。' },
  ATLI: { color: '#f3bf4a', motif: 'knight', pattern: 'streaks', finish: 'silver', angle: -0.16, tagline: '分かりやすい攻めの機会をすぐに使う。' },
  ATLD: { color: '#e35182', motif: 'bishop', pattern: 'rings', finish: 'copper', angle: 0.04, tagline: '狙いを絞り、攻めの手順を確かめる。' },
  APCI: { color: '#b476f0', motif: 'knight', pattern: 'rings', finish: 'copper', angle: 0.11, tagline: '駒の配置を変えて攻めの機会を作る。' },
  APCD: { color: '#8581f8', motif: 'queen', pattern: 'lattice', finish: 'silver', angle: -0.04, tagline: '駒を連携させ、攻めの形を組み立てる。' },
  APLI: { color: '#56dbcf', motif: 'pawn', pattern: 'streaks', finish: 'gold', angle: -0.10, tagline: '素早く駒を展開し、主導権を取る。' },
  APLD: { color: '#c5a462', motif: 'king', pattern: 'arches', finish: 'gold', angle: 0, tagline: '攻める場所を決め、駒を集める。' },
  STCI: { color: '#c071cc', motif: 'bishop', pattern: 'rays', finish: 'silver', angle: 0.12, tagline: '複雑な局面で反撃の手を見つける。' },
  STCD: { color: '#5c9af0', motif: 'queen', pattern: 'rings', finish: 'silver', angle: 0.02, tagline: '相手の狙いを読み、反撃の手順を考える。' },
  STLI: { color: '#aac4da', motif: 'knight', pattern: 'arches', finish: 'silver', angle: 0.07, tagline: '駒の配置を保ち、反撃の機会を見つける。' },
  STLD: { color: '#8496b6', motif: 'rook', pattern: 'lattice', finish: 'silver', angle: 0, tagline: '守りを固め、反撃できるかを読む。' },
  SPCI: { color: '#79c68a', motif: 'bishop', pattern: 'rings', finish: 'gold', angle: -0.08, tagline: '複数の選択肢を残し、局面に合わせて駒を動かす。' },
  SPCD: { color: '#43ab7b', motif: 'king', pattern: 'lattice', finish: 'copper', angle: 0.02, tagline: '先を読み、相手の駒の動きを制限する。' },
  SPLI: { color: '#a6b96a', motif: 'pawn', pattern: 'arches', finish: 'copper', angle: -0.04, tagline: '安定した駒の配置を保ちながら指す。' },
  SPLD: { color: '#53b5a9', motif: 'rook', pattern: 'arches', finish: 'gold', angle: 0.01, tagline: '配置を一手ずつ見直し、安定した形を作る。' },
};

function getCardData(typeCode) {
  return {
    ...cardStyles[typeCode],
    typeCode,
    typeName: types[typeCode].name,
    traits: axes.map(({ codes, labels }, index) => ({
      letter: typeCode[index],
      label: labels[codes.indexOf(typeCode[index])],
    })),
  };
}
