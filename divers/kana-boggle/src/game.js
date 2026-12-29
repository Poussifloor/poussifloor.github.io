import { dictionary } from "./dictionary.js";

const TOKENS = [
  ..."あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをん".split(""),
  ..."がぎぐげござじずぜぞだぢづでどばびぶべぼぱぴぷぺぽ".split(""),
  "きゃ","きゅ","きょ","しゃ","しゅ","しょ","ちゃ","ちゅ","ちょ",
  "にゃ","にゅ","にょ","ひゃ","ひゅ","ひょ","みゃ","みゅ","みょ",
  "りゃ","りゅ","りょ","ぎゃ","ぎゅ","ぎょ","じゃ","じゅ","じょ",
  "びゃ","びゅ","びょ","ぴゃ","ぴゅ","ぴょ","っ"
];
const WEIGHTS = {
  あ:5,い:8,う:7,え:4,お:6,か:6,き:5,く:5,け:3,こ:5,
  さ:4,し:7,す:4,せ:3,そ:4,た:6,ち:5,つ:5,て:7,と:7,
  な:6,に:6,ぬ:1,ね:3,の:8,は:7,ひ:3,ふ:3,へ:2,ほ:2,
  ま:4,み:4,む:2,め:3,も:5,や:3,ゆ:2,よ:5,ら:5,り:5,
  る:7,れ:3,ろ:3,わ:3,を:1,ん:7,
  が:3,ぎ:2,ぐ:2,げ:2,ご:3,ざ:1,じ:4,ず:2,ぜ:1,ぞ:1,
  だ:3,ぢ:1,づ:1,で:5,ど:4,ば:2,び:2,ぶ:2,べ:2,ぼ:2,
  ぱ:1,ぴ:1,ぷ:1,ぺ:1,ぽ:1
};
const weighted = Object.entries(WEIGHTS).flatMap(([k,v]) => Array(v).fill(k));
const digraphs = TOKENS.filter(t => t.length === 2 && t !== "っ");
function randomToken() {
  if (Math.random() < 0.13) return digraphs[Math.floor(Math.random()*digraphs.length)];
  return weighted[Math.floor(Math.random()*weighted.length)];
}
function buildNeighbors(size) {
  return Array.from({length:size*size}, (_,i) => {
    const r=Math.floor(i/size), c=i%size, out=[];
    for(let dr=-1;dr<=1;dr++) for(let dc=-1;dc<=1;dc++) {
      if(!dr&&!dc) continue;
      const rr=r+dr,cc=c+dc;
      if(rr>=0&&rr<size&&cc>=0&&cc<size) out.push(rr*size+cc);
    }
    return out;
  });
}
function pathFor(word, board, neighbors) {
  const walk = (pos, offset, used, path) => {
    if(offset === word.length) return path;
    for(const n of neighbors[pos]) {
      if(used.has(n)) continue;
      const token=board[n];
      if(word.startsWith(token, offset)) {
        const next=new Set(used); next.add(n);
        const result=walk(n, offset+token.length, next, [...path,n]);
        if(result) return result;
      }
    }
    return null;
  };
  for(let i=0;i<board.length;i++) {
    if(word.startsWith(board[i])) {
      const result=walk(i,board[i].length,new Set([i]),[i]);
      if(result) return result;
    }
  }
  return null;
}
function solve(board, neighbors) {
  const found = new Set(), trie = dictionary.trie;
  const visit = (pos, node, used) => {
    let next = node;
    for (const ch of [...board[pos]]) {
      next = next?.[ch];
      if (!next) return;
    }
    if (next.$) found.add(next.$);
    for (const n of neighbors[pos]) {
      if (used.has(n)) continue;
      const nextUsed = new Set(used); nextUsed.add(n);
      visit(n, next, nextUsed);
    }
  };
  for (let i = 0; i < board.length; i++) visit(i, trie, new Set([i]));
  return found;
}
function splitMorae(reading) {
  const chars = [...reading], units = [];
  for (let i = 0; i < chars.length; i++) {
    if (i + 1 < chars.length && ["ゃ", "ゅ", "ょ"].includes(chars[i + 1])) units.push(chars[i] + chars[++i]);
    else units.push(chars[i]);
  }
  return units;
}
function makeBoard(size) {
  const board = Array.from({ length: size*size }, randomToken);
  const neighbors = buildNeighbors(size);
  const plantedReadings = new Set();
  const target = size === 3 ? 2 : size === 4 ? 4 : 5;
  let planted = 0, attempts = 0;
  while (planted < target && attempts < 500) {
    attempts++;
    const reading = dictionary.randomReading();
    if (!reading || plantedReadings.has(reading)) continue;
    const units = splitMorae(reading);
    if (units.length < 3 || units.length > Math.min(8, size*size)) continue;
    const start = Math.floor(Math.random() * board.length);
    const path = [start], used = new Set(path);
    let current = start, ok = true;
    for (let j = 1; j < units.length; j++) {
      const options = neighbors[current].filter(n => !used.has(n));
      if (!options.length) { ok = false; break; }
      current = options[Math.floor(Math.random()*options.length)];
      path.push(current); used.add(current);
    }
    if (ok) {
      path.forEach((position,index) => { board[position] = units[index]; });
      plantedReadings.add(reading); planted++;
    }
  }
  return board;
}
export class Game {
  constructor(size=5) { this.size=size; this.reset(); }
  reset() {
    this.board=makeBoard(this.size);
    this.neighbors=buildNeighbors(this.size);
    this.found=new Set();
    this.possible=solve(this.board,this.neighbors);
    this.score=0; this.started=false; this.finished=false; this.remaining=180;
  }
  validate(path) {
    if (!Array.isArray(path) || path.length === 0 ||
        path.some(i => !Number.isInteger(i) || i < 0 || i >= this.board.length) ||
        new Set(path).size !== path.length ||
        path.some((i,k) => k > 0 && !this.neighbors[path[k-1]].includes(i))) {
      return {ok:false,word:"",reason:"Sélection invalide"};
    }
    const word=path.map(i=>this.board[i]).join("");
    if(!dictionary.has(word)) return {ok:false,word,reason:"Mot inconnu"};
    if(this.found.has(word)) return {ok:false,word,reason:"Déjà trouvé"};
    this.found.add(word);
    const points=Game.scoreFor(path.length);
    this.score+=points;
    return {ok:true,word,points,entry:dictionary.get(word)};
  }
  static pathFor(word, board, size=5) { return pathFor(word,board,buildNeighbors(size)); }
  static scoreFor(length) {
    if (length <= 2) return 0;
    if (length <= 4) return 1;
    if (length === 5) return 2;
    if (length === 6) return 3;
    if (length === 7) return 5;
    return 11;
  }
}
