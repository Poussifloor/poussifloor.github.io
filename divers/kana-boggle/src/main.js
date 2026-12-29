import { Game } from "./game.js";
import { dictionary } from "./dictionary.js";

const $ = id => document.getElementById(id);
let game;
let selected = [];
let pointerDown = false;
let timerId = null;
let boardSize = 5;

function renderBoard() {
  const board=$("board");
  board.innerHTML="";
  board.style.setProperty("--board-size", game.size);
  game.board.forEach((kana,index)=>{
    const tile=document.createElement("div");
    tile.className="tile";
    tile.dataset.index=index;
    tile.textContent=kana;
    tile.setAttribute("role","button");
    tile.setAttribute("aria-label",`${kana}, case ${index+1}`);
    board.append(tile);
  });
}
function renderStats() {
  $("score").textContent=game.score;
  $("word-count").textContent=game.found.size;
  $("timer").textContent=`${String(Math.floor(game.remaining/60)).padStart(2,"0")}:${String(game.remaining%60).padStart(2,"0")}`;
}
function clearSelection() {
  selected=[];
  document.querySelectorAll(".tile.selected").forEach(el=>el.classList.remove("selected"));
}
function selectTile(index) {
  if(selected.includes(index)) {
    if(selected[selected.length-2]===index) {
      const removed=selected.pop();
      document.querySelector(`[data-index="${removed}"]`)?.classList.remove("selected");
    }
    return;
  }
  if(selected.length) {
    const prev=selected[selected.length-1];
    const size=game.size;
    const r1=Math.floor(prev/size),c1=prev%size,r2=Math.floor(index/size),c2=index%size;
    if(Math.max(Math.abs(r1-r2),Math.abs(c1-c2))!==1) return;
  }
  selected.push(index);
  document.querySelector(`[data-index="${index}"]`)?.classList.add("selected");
}
function addWord(result) {
  $("last-result").textContent=result.ok?`+${result.points} point${result.points===1?"":"s"}`:result.reason;
  if(!result.ok) return;
  const li=document.createElement("li");
  li.textContent=result.word;
  if(result.entry.kanji.length) {
    const small=document.createElement("small");
    small.textContent=result.entry.kanji.join(" ・ ");
    li.append(small);
  }
  $("found-words").prepend(li);
  renderStats();
}
function finish() {
  if(game.finished) return;
  game.finished=true;
  clearInterval(timerId);
  clearSelection();
  $("end-panel").hidden=false;
  $("final-score").textContent=game.score;
  const missed=[...game.possible].filter(w=>!game.found.has(w)).sort((a,b)=>a.localeCompare(b,"ja"));
  $("solution-summary").textContent=`${game.found.size} mot(s) trouvé(s) sur ${game.possible.size} mot(s) possible(s) dans cette grille.`;
  $("missed-words").innerHTML="";
  missed.forEach(word=>{
    const li=document.createElement("li");
    li.textContent=word;
    const entry=game.possible.has(word)?null:null;
    $("missed-words").append(li);
  });
  $("instructions").textContent="Temps écoulé.";
}
function startTimer() {
  if(timerId) clearInterval(timerId);
  timerId=setInterval(()=>{
    if(game.finished) return;
    game.remaining--;
    renderStats();
    if(game.remaining<=0) finish();
  },1000);
}
function newGame() {
  if(timerId) clearInterval(timerId);
  game=new Game(boardSize);
  selected=[];
  $("found-words").innerHTML="";
  $("missed-words").innerHTML="";
  $("end-panel").hidden=true;
  $("last-result").textContent="À toi de jouer";
  $("instructions").textContent="Trace un mot sur la grille, puis relâche pour valider.";
  renderBoard();renderStats();startTimer();
}
function endSelection() {
  if(!pointerDown) return;
  pointerDown=false;
  if(selected.length) addWord(game.validate(selected));
  clearSelection();
}
$("board").addEventListener("pointerdown",e=>{
  const tile=e.target.closest(".tile");
  if(!tile||game.finished) return;
  e.preventDefault();
  pointerDown=true;
  $("board").setPointerCapture?.(e.pointerId);
  selectTile(Number(tile.dataset.index));
});
$("board").addEventListener("pointermove",e=>{
  if(!pointerDown||game.finished) return;
  const el=document.elementFromPoint(e.clientX,e.clientY)?.closest(".tile");
  if(el) selectTile(Number(el.dataset.index));
});
$("board").addEventListener("pointerup",endSelection);
$("board").addEventListener("pointercancel",endSelection);
$("new-game").addEventListener("click",newGame);
$("board-size").addEventListener("change", e => { boardSize=Number(e.target.value); newGame(); });
$("play-again").addEventListener("click",newGame);
dictionary.load().then(() => {
  newGame();
  if (dictionary.metadata?.sourceCreated) {
    const footer = document.querySelector("footer");
    if (footer) footer.textContent = `Données JMdict-B NG · version ${dictionary.metadata.sourceCreated} · EDRDG`;
  }
}).catch(error => {
  $("instructions").textContent = error.message;
  $("board").innerHTML = "";
});
