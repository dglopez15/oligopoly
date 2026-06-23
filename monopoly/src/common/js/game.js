const DICE_SOUND = "src/common/assets/audio/dice.mp3";
const CASH_SOUND = "src/common/assets/audio/cash.mp3";
const JAIL_SOUND = "src/common/assets/audio/jail.mp3";
const VICTORY_SOUND = "src/common/assets/audio/victory.wav";
const DEFEAT_SOUND = "src/common/assets/audio/defeat.mp3";
const BUTTON_SOUND = "src/common/assets/audio/button.wav";
const MENU_MUSIC = "src/common/assets/audio/oligopoly.mp3";
const FLIP_SOUND_MP3 = "src/common/assets/audio/flip.mp3";
const FLIP_SOUND_WAV = "src/common/assets/audio/flip.wav";
const SLOT_SOUND_MP3 = "src/common/assets/audio/slot.mp3";
const SLOT_SOUND_WAV = "src/common/assets/audio/slot.wav";
const COLORS = {
  brown:'#7a4a2b', lightblue:'#8ed7f8', pink:'#d9529f', orange:'#f39b32',
  red:'#d44949', yellow:'#f5dd55', green:'#31a866', darkblue:'#2864b8'
};
let PLAYER_COLORS = ['#8b1e24','#c49a3a','#2f6f4e','#4f6f8f'];
const ICONS = {"chance":"src/common/assets/icons/chance.png","community":"src/common/assets/icons/community.png","free":"src/common/assets/icons/free.png","parking":"src/common/assets/icons/free.png","jail":"src/common/assets/icons/jail.png","go":"src/common/assets/icons/go.png","start":"src/common/assets/icons/go.png","gotojail":"src/common/assets/icons/police.png","police":"src/common/assets/icons/police.png"};
const PIP_POS = {
  1:['mc'],
  2:['tl','br'],
  3:['tl','mc','br'],
  4:['tl','tr','bl','br'],
  5:['tl','tr','mc','bl','br'],
  6:['tl','tr','ml','mr','bl','br']
};
const sleep = ms => new Promise(r=>setTimeout(r,ms));

const tiles = [
 {type:'go', name:'Salida · Zocodover'},
 {type:'property', name:'Calle Azacanes', color:'brown', price:60, rent:[2,10,30,90,160,250], house:50},
 {type:'community', name:'Caja de Comunidad'},
 {type:'property', name:'Callejón de Menores', color:'brown', price:60, rent:[4,20,60,180,320,450], house:50},
 {type:'tax', name:'IBI municipal', amount:200},
 {type:'station', name:'Estación de Autobuses', price:200},
 {type:'property', name:'Avenida Río Guadiana', color:'lightblue', price:100, rent:[6,30,90,270,400,550], house:50},
 {type:'chance', name:'Suerte'},
 {type:'property', name:'Avenida Barber', color:'lightblue', price:100, rent:[6,30,90,270,400,550], house:50},
 {type:'property', name:'Avenida Santa Bárbara', color:'lightblue', price:120, rent:[8,40,100,300,450,600], house:50},
 {type:'jail', name:'Cárcel / visitas'},
 {type:'property', name:'Paseo de la Rosa', color:'pink', price:140, rent:[10,50,150,450,625,750], house:100},
 {type:'utility', name:'Remonte mecánico', price:150},
 {type:'property', name:'Avenida de la Cava', color:'pink', price:140, rent:[10,50,150,450,625,750], house:100},
 {type:'property', name:'Puerta Nueva de Bisagra', color:'pink', price:160, rent:[12,60,180,500,700,900], house:100},
 {type:'station', name:'Estación de tren', price:200},
 {type:'property', name:'Avenida Reconquista', color:'orange', price:180, rent:[14,70,200,550,750,950], house:100},
 {type:'community', name:'Caja de Comunidad'},
 {type:'property', name:'Avenida General Villalba', color:'orange', price:180, rent:[14,70,200,550,750,950], house:100},
 {type:'property', name:'Avenida de Europa', color:'orange', price:200, rent:[16,80,220,600,800,1000], house:100},
 {type:'free', name:'Parking gratuito'},
 {type:'property', name:'Avenida de Irlanda', color:'red', price:220, rent:[18,90,250,700,875,1050], house:150},
 {type:'chance', name:'Suerte'},
 {type:'property', name:'Avenida de Francia', color:'red', price:220, rent:[18,90,250,700,875,1050], house:150},
 {type:'property', name:'Avenida de Portugal', color:'red', price:240, rent:[20,100,300,750,925,1100], house:150},
 {type:'station', name:'Remonte de Safont', price:200},
 {type:'property', name:'Calle Santo Tomé', color:'yellow', price:260, rent:[22,110,330,800,975,1150], house:150},
 {type:'property', name:'Calle Real del Arrabal', color:'yellow', price:260, rent:[22,110,330,800,975,1150], house:150},
 {type:'utility', name:'Tajo Hidráulica', price:150},
 {type:'property', name:'Calle de la Carrera', color:'yellow', price:280, rent:[24,120,360,850,1025,1200], house:150},
 {type:'gotojail', name:'Ve directo a la cárcel'},
 {type:'property', name:'Calle Hombre de Palo', color:'green', price:300, rent:[26,130,390,900,1100,1275], house:200},
 {type:'property', name:'Calle Comercio / Ancha', color:'green', price:300, rent:[26,130,390,900,1100,1275], house:200},
 {type:'community', name:'Caja de Comunidad'},
 {type:'property', name:'Plaza de las Cuatro Calles', color:'green', price:320, rent:[28,150,450,1000,1200,1400], house:200},
 {type:'station', name:'Parada de taxis Zocodover', price:200},
 {type:'chance', name:'Suerte'},
 {type:'property', name:'Calle Cardenal Cisneros', color:'darkblue', price:350, rent:[35,175,500,1100,1300,1500], house:200},
 {type:'tax', name:'Tasa de terrazas', amount:100},
 {type:'property', name:'Plaza del Ayuntamiento', color:'darkblue', price:400, rent:[50,200,600,1400,1700,2000], house:200}
];
const BOARD_THEMES = window.BOARD_THEMES || {};
let activeBoardTheme='toledo';

let gameStarted=false;



let players=[], current=0, rolled=false, extraRollAvailable=false, gameOver=false, parkingPot=0, lastRollTotal=0, lastD1=3, lastD2=4;
let moneyShown=[], moneyFading=[], moneyDeltaFloat=[], moneyDeltaTimer=[], moneyAnimToken=[];
let rentIncome=[], turnCounter=0, capitalHistory=[], capitalChartDisplayRows=[], capitalChartTargetKey='', capitalChartAnimFrame=0;
let tradeBlocked=[], rejectedOfferMemory=new Set(), tradeConversation=null, selectedTradeFrom=0, selectedTradeTarget=null, debtLock=false, lastDebtCreditor={};
let newlyOwnedTile=null;
let busy=false, auctionActive=false, pendingTile=null;
let startingRollActive=false, startingRolls=[], startingRollContenders=[];
let luckyDieArmed=false;
let cornerRenderedCurrent=null;
let matchStartedAt=0, matchStatsSaved=false;
let setupTransitionTimers=[];
let humanTurnAutoTimer=null, humanTurnAutoKey='', lastHumanInteractionAt=0, autoJailDecision=null;
let resolvingCardRollTotal=0;
const LUCKY_DIE_VALUE=180;
const MAX_LUCKY_DICE=2;
const CLOCKWISE_PLAYER_ORDER=[0,1,3,2];



let bgAudio=null;
let menuAudio=null, introSplashPlayed=false, luckyDieSwapPending=false;
const buttonSoundFallbackBoards=new Set();
const buttonSoundLocalBoards=new Map();

function resolveAssetUrl(src){
  try{return new URL(src, document.baseURI).href;}catch(e){return src;}
}

function getSfxVolume(){
  const el=document.getElementById('sfxVol');
  return Math.max(0, Math.min(1, (Number(el?.value ?? 65))/100));
}
function getMusicVolume(){
  const el=document.getElementById('musicVol');
  return Math.max(0, Math.min(1, (Number(el?.value ?? 35))/100));
}
function updateAudioVolumes(){
  const s=document.getElementById('sfxVolLabel');
  const m=document.getElementById('musicVolLabel');
  if(s) s.textContent=document.getElementById('sfxVol')?.value ?? '65';
  if(m) m.textContent=document.getElementById('musicVol')?.value ?? '35';
  if(bgAudio) bgAudio.volume=getMusicVolume();
  if(menuAudio) menuAudio.volume=getMusicVolume();
}
function ensureMenuMusic(){
  if(gameStarted) return;
  try{
    const src=resolveAssetUrl(MENU_MUSIC);
    const needsSource=!menuAudio || menuAudio.src!==src;
    if(needsSource){
      if(menuAudio){try{menuAudio.pause();}catch(e){}}
      menuAudio=document.getElementById('menuMusicAudio') || document.createElement('audio');
      menuAudio.id='menuMusicAudio';
      menuAudio.autoplay=true;
      menuAudio.preload='auto';
      menuAudio.playsInline=true;
      menuAudio.loop=true;
      menuAudio.src=src;
      if(!menuAudio.parentNode) document.body.appendChild(menuAudio);
      menuAudio.volume=getMusicVolume();
      menuAudio.muted=true;
      menuAudio.load();
    }
    menuAudio.volume=getMusicVolume();
    if(menuAudio.paused && getMusicVolume()>0){
      menuAudio.play().then(()=>{
        setTimeout(()=>{
          if(menuAudio && !gameStarted){
            menuAudio.volume=getMusicVolume();
            menuAudio.muted=false;
          }
        },80);
      }).catch(()=>{});
    } else {
      menuAudio.muted=false;
    }
  }catch(e){}
}
function fadeOutMenuMusic(ms=900){
  const audio=menuAudio;
  if(!audio) return;
  const startVol=audio.volume;
  const start=Date.now();
  const timer=setInterval(()=>{
    const t=Math.min(1,(Date.now()-start)/ms);
    audio.volume=startVol*(1-t);
    if(t>=1){
      clearInterval(timer);
      try{audio.pause();audio.currentTime=0;}catch(e){}
      if(menuAudio===audio) menuAudio=null;
    }
  },50);
}
function ensureBackgroundMusic(){
  try{
    const src=resolveAssetUrl(getBoardTheme().music || '');
    if(!src) return;
    if(!bgAudio || bgAudio.src!==src){
      if(bgAudio){try{bgAudio.pause();}catch(e){}}
      bgAudio=new Audio(src);
      bgAudio.loop=true;
      bgAudio.volume=getMusicVolume();
    }
    if(bgAudio.paused && getMusicVolume()>0){
      bgAudio.play().catch(()=>{});
    }
  }catch(e){}
}
function playSound(src,volMult=1){
  try{
    const a=new Audio(resolveAssetUrl(src));
    a.volume=Math.max(0,Math.min(1,getSfxVolume()*volMult));
    a.play().catch(()=>{});
    return a;
  }catch(e){return null;}
}


function getSetupThemeKey(){ return document.getElementById('setupBoardTheme')?.value || 'toledo'; }
function getPlayerCount(){ return Math.max(2, Math.min(4, Number(document.getElementById('setupPlayerCount')?.value || 4))); }
function getSetupPlayerName(i, fallback){
  return document.getElementById('setupP'+i+'Name')?.value?.trim() || fallback;
}
function getSetupPlayerType(i){
  return i===0 || document.getElementById('setupP'+i+'Type')?.value==='human';
}
function activeHumanIdx(){
  return players[current]?.human ? current : 0;
}
function updateSetupNames(){
  const n=getPlayerCount();
  document.querySelectorAll('.setup-name-row').forEach(row=>{
    const idx=Number(row.dataset.player);
    row.style.display=idx<n?'grid':'none';
    row.style.setProperty('--setup-player-color', PLAYER_COLORS[idx] || '#fff');
  });
}
function previewSetupTheme(){
  const key=getSetupThemeKey();
  applyBoardTheme(key, true);
  updateSetupNames();
}
function stopBackgroundMusic(){
  if(bgAudio){
    try{bgAudio.pause(); bgAudio.currentTime=0;}catch(e){}
    bgAudio=null;
  }
}
function clearSetupTransitionTimers(){
  setupTransitionTimers.forEach(id=>clearTimeout(id));
  setupTransitionTimers=[];
}
function afterSetupTransition(ms,fn){
  const id=setTimeout(()=>{
    setupTransitionTimers=setupTransitionTimers.filter(x=>x!==id);
    fn();
  },ms);
  setupTransitionTimers.push(id);
}
function showIntroSplash(){
  if(introSplashPlayed) return;
  introSplashPlayed=true;
  ensureMenuMusic();
  const splash=document.createElement('div');
  splash.className='intro-splash';
  splash.innerHTML='<div class="intro-title" data-text="OLIGOPOLY">OLIGOPOLY</div>';
  document.body.appendChild(splash);
  requestAnimationFrame(()=>splash.classList.add('show'));
  setTimeout(()=>splash.classList.add('leaving'),2900);
  setTimeout(()=>splash.remove(),3700);
}
function resetTransientUI(){
  clearPurchaseFocus();
  hideTurnActions();
  const pop=document.getElementById('tilePop');
  if(pop){
    pop.classList.remove('show','hiding','card-only','notice-only');
    pop.onclick=null;
    ['popColor','popName','popSub','popActions'].forEach(id=>{const el=document.getElementById(id); if(el) el.innerHTML='';});
  }
  const modalEl=document.getElementById('modal');
  if(modalEl){
    modalEl.classList.remove('show','hiding','end-modal','win','lose','property-detail-modal','trade-modal','auction-modal','jail-modal','trade-visual-modal');
    setTimeout(()=>{ if(!modalEl.classList.contains('show')) modalEl.classList.remove('new-game-modal'); },360);
    modalEl.onclick=null;
  }
  clearHumanTurnAutoTimer();
  moneyDeltaTimer.forEach(id=>{ if(id) clearTimeout(id); });
  moneyDeltaTimer=[];
  moneyDeltaFloat=[];
  document.querySelectorAll('.travel-token,.reward-coin,.go-reward-toast,.money-delta-float,.ai-trade-backdrop,.bankruptcy-backdrop,.bankruptcy-toast,.ai-trade-toast').forEach(el=>el.remove());
  document.querySelectorAll('.purchase-target,.focus-target').forEach(el=>el.classList.remove('purchase-target','focus-target'));
  document.getElementById('diceBox')?.classList.remove('throwing','ready');
  document.querySelectorAll('.die').forEach(d=>{
    d.classList.remove('rolling','rolling-a','rolling-b','dice-face-blur','dice-settling','result-pop','lucky-swap-out','lucky-swap-in');
  });
  pendingTile=null; newlyOwnedTile=null;
  luckyDieSwapPending=false;
  busy=false; auctionActive=false; debtLock=false; startingRollActive=false; rolled=false; extraRollAvailable=false;
}
function showSetup(){
  const wasInGame=gameStarted && !document.body.classList.contains('in-setup');
  clearSetupTransitionTimers();
  cornerRenderedCurrent=null;
  document.body.classList.remove('transition-to-game');
  if(wasInGame) document.body.classList.add('transition-to-setup','leaving-game');
  stopBackgroundMusic();
  gameStarted=false;
  gameOver=true;
  resetTransientUI();
  document.body.classList.add('in-setup');
  document.getElementById('setupOverlay')?.classList.remove('hidden');
  updateSetupNames();
  previewSetupTheme();
  if(!introSplashPlayed) showIntroSplash();
  else ensureMenuMusic();
  afterSetupTransition(wasInGame?1260:0,()=>document.body.classList.remove('transition-to-setup','leaving-game'));
}
function requestStartFullscreen(){
  if(document.fullscreenElement) return;
  document.documentElement.requestFullscreen?.().catch(()=>{});
}
function startConfiguredGame(){
  if(document.body.classList.contains('transition-to-game')) return;

  requestStartFullscreen();
  fadeOutMenuMusic(900);
  clearSetupTransitionTimers();

  const overlay = document.getElementById('setupOverlay');

  document.body.classList.remove('transition-to-setup','leaving-game');
  document.body.classList.add('transition-to-game');

  resetTransientUI();

  afterSetupTransition(520, () => {
    newGame();
  });

  afterSetupTransition(900, () => {
    overlay?.classList.add('hidden');
    document.body.classList.remove('in-setup');
  });

  afterSetupTransition(1200, () => {
    document.body.classList.remove('transition-to-game');
  });
}

function getBoardTheme(){
  return BOARD_THEMES[activeBoardTheme] || BOARD_THEMES.toledo;
}
function parseThemeTileNames(theme){
  const text=theme.documentation?.tileNamesText || theme.tileNamesText;
  if(text)return text.split(/\r?\n/).map(line=>line.replace(/^\s*\d+\s*[.)-]?\s*/,'').trim()).filter(Boolean);
  return theme.tileNames || [];
}
function applyBoardTheme(key, preview=false){
  if(gameStarted && !preview && key!==activeBoardTheme) return;
  activeBoardTheme=key || 'toledo';
  const setupSelect=document.getElementById('setupBoardTheme');
  if(setupSelect) setupSelect.value=activeBoardTheme;
  const theme=getBoardTheme();
  probeButtonSound(activeBoardTheme);
  const names=parseThemeTileNames(theme);
  const accentColor=theme.accentColor||null;
  const cardAccent=theme.cardAccent||accentColor||'#111';
  const cardBorder=theme.cardBorder||accentColor||'#111';
  const cardTextColor=theme.cardTextColor||theme.cardInk||accentColor||'#111';
  const selectionAccent=theme.selectionAccent||accentColor||theme.cardAccent||'#f0c15c';
  tiles.forEach((t,i)=>{ if(names[i]) t.name=names[i]; });
  PLAYER_COLORS=[...(theme.playerColors||PLAYER_COLORS)];
  PLAYER_COLORS.forEach((c,i)=>document.documentElement.style.setProperty('--p'+i,c));
  document.documentElement.style.setProperty('--reject-color', boardRejectColor(PLAYER_COLORS));
  document.documentElement.style.setProperty('--button-on-accent', theme.buttonTextOnAccent||theme.cardBg||'#fff');
  document.documentElement.style.setProperty('--notice-card-bg', theme.cardBg||'#efe4c9');
  document.documentElement.style.setProperty('--notice-card-border', cardBorder);
  document.documentElement.style.setProperty('--notice-card-accent', cardAccent);
  document.documentElement.style.setProperty('--card-text', cardTextColor);
  document.documentElement.style.setProperty('--selection-accent', selectionAccent);
  document.documentElement.style.setProperty('--special-tile-bg', theme.specialTileBg||'var(--tile-corner)');
  document.documentElement.style.setProperty('--special-icon-filter', theme.specialIconFilter||'none');
  document.documentElement.style.setProperty('--dice-bg', theme.diceBg||'#fffdf6');
  document.documentElement.style.setProperty('--dice-pip', theme.dicePip||'#111');
  document.documentElement.style.setProperty('--dice-radius', theme.diceRadius||'18px');
  document.documentElement.style.setProperty('--dice-ready-radius', theme.diceReadyRadius||theme.diceRadius||'25px');
  document.documentElement.style.setProperty('--active-token-glow', theme.activeTokenGlow||accentColor||'#ffd86f');
  document.documentElement.style.setProperty('--page-bg', theme.pageBg||'#10131a');
  document.documentElement.style.setProperty('--page-bg-glow', theme.pageBgGlow||'#263143');
  document.body.classList.remove('theme-toledo','theme-portal','theme-fallout');
  document.body.classList.add(theme.bodyClass || 'theme-toledo');
  document.documentElement.style.setProperty('--end-win-color', theme.winColor||theme.cardBg||'#f0c15c');
  document.documentElement.style.setProperty('--end-lose-color', theme.loseColor||cardAccent||'#902432');
  const logo=document.querySelector('.logo');
  if(logo) logo.innerHTML=theme.logo;
  if(setupSelect) syncFancySelect(setupSelect);
  const center=document.querySelector('.center-map');
  if(center) center.style.backgroundImage=`url("${resolveAssetUrl(theme.image || "")}")`;
  if(bgAudio && bgAudio.src!==resolveAssetUrl(theme.music || '')){
    try{bgAudio.pause();}catch(e){}
    bgAudio=null;
  }
  buildBoard();
  if(players?.length) render();
}
async function popDiceResult(){
  const dice=[document.getElementById('die1'),document.getElementById('die2')].filter(Boolean);
  dice.forEach(d=>d.classList.remove('result-pop'));
  await sleep(70);
  dice.forEach(d=>{ void d.offsetWidth; d.classList.add('result-pop'); });
  await sleep(320);
  dice.forEach(d=>d.classList.remove('result-pop'));
}
function setDiceThrowing(on){
  const box=document.getElementById('diceBox');
  if(box) box.classList.toggle('throwing',!!on);
}
function startStartingRoll(){
  startingRollActive=true;
  startingRollContenders=players.map((p,i)=>p.alive?i:null).filter(i=>i!==null);
  startingRolls=players.map(()=>null);
  current=startingRollContenders[0] ?? 0;
  rolled=false;
  extraRollAvailable=false;
  busy=false;
  lastRollTotal=0;
  log('<b>Tirada inicial:</b> cada jugador tira los dados. El numero mas alto empieza.');
  render();
  maybeAI();
}
async function rollStartingDice(force=false){
  const p=players[current];
  if(!startingRollActive || !p || !p.alive || busy || gameOver) return;
  if(!force && !p.human) return;
  if(startingRolls[current]) return;
  hideTilePop();
  hideTurnActions();
  extraRollAvailable=false;
  busy=true;
  render();
  setDiceThrowing(true);
  playDiceSound();
  const [d1,d2]=await animateDice();
  setDiceThrowing(false);
  lastD1=d1; lastD2=d2; lastRollTotal=d1+d2;
  startingRolls[current]={total:lastRollTotal,d1,d2};
  log(`${p.name} tira para empezar: <b>${lastRollTotal}</b> (${d1}+${d2}).`);
  busy=false;
  const pending=startingRollContenders.filter(i=>players[i]?.alive && !startingRolls[i]);
  if(pending.length){
    current=pending[0];
    render();
    maybeAI();
    return;
  }
  finishStartingRoll();
}
function finishStartingRoll(){
  const scored=startingRollContenders.map(i=>({idx:i,total:startingRolls[i]?.total ?? -1}));
  const top=Math.max(...scored.map(x=>x.total));
  const winners=scored.filter(x=>x.total===top).map(x=>x.idx);
  if(winners.length>1){
    log(`Empate a ${top}. Repiten: ${winners.map(i=>players[i].name).join(', ')}.`);
    startingRollContenders=winners;
    startingRolls=players.map(()=>null);
    current=winners[0];
    rolled=false;
    extraRollAvailable=false;
    busy=false;
    render();
    maybeAI();
    return;
  }
  current=winners[0];
  startingRollActive=false;
  startingRollContenders=[];
  startingRolls=[];
  rolled=false;
  extraRollAvailable=false;
  lastRollTotal=0;
  busy=false;
  log(`<b>${players[current].name}</b> empieza la partida.`);
  render();
  maybeAI();
}
function playDiceSound(){
  ensureBackgroundMusic();
  playSound(DICE_SOUND,.95);
}
function playPurchaseSound(){
  ensureBackgroundMusic();
  playSound(CASH_SOUND,1);
}
function playJailSound(){
  ensureBackgroundMusic();
  const a=playSound(JAIL_SOUND,1);
  if(!a) return;
  const total=3000, fadeStart=1750, step=80;
  const baseVol=getSfxVolume();
  const start=Date.now();
  const timer=setInterval(()=>{
    const t=Date.now()-start;
    if(t>=fadeStart){
      const k=Math.max(0,1-(t-fadeStart)/(total-fadeStart));
      a.volume=Math.max(0,Math.min(1,baseVol*k));
    }
    if(t>=total){
      clearInterval(timer);
      try{a.pause(); a.currentTime=0;}catch(e){}
    }
  },step);
}
function boardButtonSoundPath(key=activeBoardTheme){
  return `src/boards/${key}/assets/music/button.mp3`;
}
function probeButtonSound(key=activeBoardTheme){
  const theme=BOARD_THEMES[key] || {};
  if(theme.buttonSound){
    buttonSoundLocalBoards.set(key,theme.buttonSound);
    return;
  }
  if(buttonSoundLocalBoards.has(key) || buttonSoundFallbackBoards.has(key)) return;
  try{
    const src=boardButtonSoundPath(key);
    const a=new Audio(resolveAssetUrl(src));
    a.preload='auto';
    a.addEventListener('canplaythrough',()=>buttonSoundLocalBoards.set(key,src),{once:true});
    a.addEventListener('error',()=>buttonSoundFallbackBoards.add(key),{once:true});
    a.load();
  }catch(e){
    buttonSoundFallbackBoards.add(key);
  }
}
function playButtonSound(){
  const theme=getBoardTheme();
  const configContext=document.body.classList.contains('in-setup') || !!document.getElementById('boardSelectionOverlay');
  const src=configContext ? BUTTON_SOUND : (theme.buttonSound || buttonSoundLocalBoards.get(activeBoardTheme) || BUTTON_SOUND);
  playSound(src,.55);
}
function playVictorySound(){ playSound(VICTORY_SOUND,.9); }
function playDefeatSound(){ playSound(DEFEAT_SOUND,.9); }
function playFlipSound(){
  const a=playSound(FLIP_SOUND_MP3,.72);
  if(a) a.addEventListener('error',()=>playSound(FLIP_SOUND_WAV,.72),{once:true});
  else playSound(FLIP_SOUND_WAV,.72);
}
function playSlotSound(){
  const a=playSound(SLOT_SOUND_MP3,.9);
  if(a) a.addEventListener('error',()=>playSound(SLOT_SOUND_WAV,.9),{once:true});
  else playSound(SLOT_SOUND_WAV,.9);
}
function newGame(){
  resetTransientUI();
  cornerRenderedCurrent=null;
  updateAudioVolumes();
  gameStarted=true;
  applyBoardTheme(getSetupThemeKey(), true);
  ensureBackgroundMusic();
  const diff = document.getElementById('difficulty').value;
  const nPlayers=getPlayerCount();
  players = Array.from({length:nPlayers}, (_,i)=>({
    name:getSetupPlayerName(i, i===0?'Jugador 1':'IA '+i),
    money:1500, pos:0, jail:0, jailAttempts:0, doubles:0,
    human:getSetupPlayerType(i), alive:true, diff, luckyDice:0
  }));
  tiles.forEach(t=>{t.owner=null;t.houses=0;t.mortgaged=false});
  matchStartedAt=Date.now(); matchStatsSaved=false;
  current=0; rolled=false; extraRollAvailable=false; gameOver=false; parkingPot=0; lastRollTotal=0; lastD1=3; lastD2=4; turnCounter=0; capitalHistory=[players.map(p=>p.money)]; capitalChartDisplayRows=[]; capitalChartTargetKey=''; if(capitalChartAnimFrame) cancelAnimationFrame(capitalChartAnimFrame); capitalChartAnimFrame=0; rentIncome=tiles.map(()=>0); tradeBlocked=[]; rejectedOfferMemory=new Set(); tradeConversation=null; newlyOwnedTile=null; luckyDieArmed=false; moneyShown=players.map(p=>p.money); moneyFading=players.map(()=>false); moneyDeltaFloat=players.map(()=>0); moneyDeltaTimer=players.map(()=>0); moneyAnimToken=players.map(()=>0); debtLock=false; busy=false; auctionActive=false; pendingTile=null; hideTurnActions();clearPurchaseFocus();
  document.getElementById('log').innerHTML='';
  buildBoard();
  log('Partida iniciada. Todas las IA usan nivel: <b>'+difficultyName(diff)+'</b>.');
  startStartingRoll();
}

function difficultyName(d){return d==='easy'?'sencillo':d==='hard'?'avanzado':'medio'}

function tileOrientation(i){
  if(i>=1 && i<=9) return 'bottom';
  if(i>=11 && i<=19) return 'left';
  if(i>=21 && i<=29) return 'top';
  if(i>=31 && i<=39) return 'right';
  if(i===0 || i===10) return 'bottom';
  if(i===20) return 'top';
  if(i===30) return 'right';
  return 'top';
}

function tileCoords(){
  const coords = {};
  coords[0]=[11,11];
  for(let i=1;i<=9;i++) coords[i]=[11,11-i];
  coords[10]=[11,1];
  for(let i=11;i<=19;i++) coords[i]=[21-i,1];
  coords[20]=[1,1];
  for(let i=21;i<=29;i++) coords[i]=[1,i-19];
  coords[30]=[1,11];
  for(let i=31;i<=39;i++) coords[i]=[i-29,11];
  return coords;
}

function buildBoard(){
  const board=document.getElementById('board');
  [...board.querySelectorAll('.tile')].forEach(e=>e.remove());
  const coords=tileCoords();
  tiles.forEach((t,i)=>{
    const d=document.createElement('div');
    const orient=tileOrientation(i);
    const special=['chance','community','free','go','jail','gotojail'].includes(t.type);
    d.className='tile '+orient+(special?' special':'')+([0,10,20,30].includes(i)?' corner':'')+(t.mortgaged?' mortgaged':'');
    d.id='tile'+i;
    d.style.gridRow=coords[i][0];
    d.style.gridColumn=coords[i][1];
    if(t.color){
      d.style.setProperty('--c', COLORS[t.color]);
      const bar=document.createElement('div'); bar.className='colorbar'; d.appendChild(bar);
    }
    const content=document.createElement('div'); content.className='tile-content';
    if(special){
      content.innerHTML = specialIcon(t.type);
    } else {
      content.innerHTML = `<div class="tile-name">${escapeHtml(t.name)}</div><div class="tile-price">${tilePrice(t)}</div>`;
    }
    d.appendChild(content);
    const hs=document.createElement('div'); hs.className='houses'; d.appendChild(hs);
    const owner=document.createElement('div'); owner.className='owner '+(newlyOwnedTile===i?'new':''); d.appendChild(owner);
    const ps=document.createElement('div'); ps.className='players'; d.appendChild(ps);
    d.addEventListener('click',()=>{
      const idx=activeHumanIdx();
      if(idx===current&&rolled&&players[idx]?.alive&&players[idx]?.human&&canBuild(idx,i)&&!busy&&!auctionActive&&!debtLock&&!gameOver){
        buildOn(i,idx);
        return;
      }
      if(isOwnable(t)&&players[idx]?.alive&&t.owner!==idx&&!busy&&!auctionActive&&!debtLock&&!gameOver){
        openBoardPropertyCard(i);
      }
    });
    d.addEventListener('contextmenu',e=>{
      const idx=activeHumanIdx();
      if(players[idx]?.alive&&players[idx]?.human&&t.owner===idx&&canSellBuilding(idx,i)&&!busy&&!auctionActive&&!debtLock&&!gameOver){
        e.preventDefault();
        sellBuilding(idx,i);
        render();
      }
    });
    board.appendChild(d);
  });
}

function iconAliases(type){
  const aliases={free:['parking'],parking:['free'],gotojail:['police'],police:['gotojail'],go:['start','salida'],start:['go'],community:['communityChest','chest'],chance:['luck','suerte']};
  return [type].concat(aliases[type]||[]);
}
function boardIconPath(type){
  const files={chance:'chance.png',community:'community.png',communityChest:'community.png',chest:'community.png',free:'free.png',parking:'free.png',jail:'jail.png',gotojail:'police.png',police:'police.png',go:'go.png',start:'go.png',salida:'go.png'};
  return `src/boards/${activeBoardTheme}/assets/icons/${files[type]||type+'.png'}`;
}
function commonIconFor(type){
  for(const key of iconAliases(type)){
    if(ICONS[key])return ICONS[key];
  }
  return '';
}
function iconFor(type){
  const themeIcons=(getBoardTheme().icons||{});
  for(const key of iconAliases(type)){
    if(themeIcons[key])return themeIcons[key];
  }
  return boardIconPath(type);
}
function iconImg(type,alt){
  const src=iconFor(type);
  const fallback=commonIconFor(type);
  const onerror=fallback ? ` onerror="this.onerror=null;this.src='${fallback}'"` : '';
  return src ? `<div class="big-icon icon-${type}"><img src="${src}" alt="${alt}"${onerror}></div>` : '';
}
function specialIcon(type){
  if(type==='chance')return iconImg('chance','Suerte');
  if(type==='community')return iconImg('community','Caja de comunidad');
  if(type==='free')return iconImg('free','Parking');
  if(type==='jail')return iconImg('jail','Carcel');
  if(type==='gotojail')return iconImg('gotojail','Policia');
  if(type==='go')return iconImg('go','Salida');
  return '';
}
function tilePrice(t){
  if(t.price) return t.price+'€';
  if(t.type==='tax') return t.amount>=200 ? '-30%' : '-15%';
  if(t.type==='go') return '+200€';
  if(t.type==='jail') return 'visitas';
  if(t.type==='gotojail') return 'cárcel';
  return '';
}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[m]))}
function colorToRgb(c){
  c=String(c||'').trim();
  if(/^#([0-9a-f]{3})$/i.test(c)){
    const h=c.slice(1).split('').map(x=>x+x).join('');
    return [parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4,6),16)];
  }
  if(/^#([0-9a-f]{6})$/i.test(c)){
    const h=c.slice(1);
    return [parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4,6),16)];
  }
  const rgb=c.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/i);
  return rgb ? [Number(rgb[1]),Number(rgb[2]),Number(rgb[3])] : null;
}
function boardRejectColor(colors){
  const target=[185,35,45];
  let best='#6b2630', bestScore=Infinity;
  (colors||[]).forEach(c=>{
    const rgb=colorToRgb(c);
    if(!rgb) return;
    const score=(rgb[0]-target[0])**2+(rgb[1]-target[1])**2+(rgb[2]-target[2])**2;
    if(score<bestScore){ bestScore=score; best=c; }
  });
  return best;
}
function tileCardBarColor(t){
  if(t?.color) return COLORS[t.color] || '#111';
  if(t?.type==='station') return '#050505';
  return '#d6bd82';
}

function render(){
  renderDie(document.getElementById('die1'), lastD1 || 3);
  renderDie(document.getElementById('die2'), lastD2 || 4);
  const diceBox=document.getElementById('diceBox');
  diceBox.classList.toggle('ready', canRollNow());
  document.querySelectorAll('.die').forEach(d=>{
    d.classList.toggle('disabled', !canRollNow());
    d.classList.toggle('ready', canRollNow());
  });
  document.getElementById('die1')?.classList.toggle('lucky-die', !!luckyDieArmed && canRollNow() && !startingRollActive);
  document.getElementById('die2')?.classList.remove('lucky-die');
  tiles.forEach((t,i)=>{
    const el=document.getElementById('tile'+i);
    el.classList.toggle('mortgaged', !!t.mortgaged);
    const humanIdx=activeHumanIdx();
    el.classList.toggle('buildable',current===humanIdx&&rolled&&!!players[humanIdx]?.alive&&players[humanIdx]?.human&&canBuild(humanIdx,i)&&!busy&&!auctionActive&&!debtLock&&!gameOver);
    const owner=el.querySelector('.owner');
    owner.style.display=t.owner!==null?'block':'none';
    owner.style.setProperty('--ownerColor', t.owner!==null ? PLAYER_COLORS[t.owner] : '#fff');
    owner.className='owner '+(newlyOwnedTile===i?'new':'');
    const hs=el.querySelector('.houses');
    const buildingCount=t.houses||0;
    if(hs.dataset.count!==String(buildingCount)){
      hs.dataset.count=String(buildingCount);
      hs.classList.add('houses-changing');
      hs.innerHTML='';
      if(t.houses===5){const h=document.createElement('span'); h.className='hotel building-enter'; hs.appendChild(h);}
      else for(let k=0;k<buildingCount;k++){const h=document.createElement('span'); h.className='house building-enter'; hs.appendChild(h);}
      setTimeout(()=>hs.classList.remove('houses-changing'),420);
    }
    const ps=el.querySelector('.players'); ps.innerHTML='';
    players.forEach((p,idx)=>{
      if(p.alive && p.pos===i){
        const s=document.createElement('span'); s.className='token p'+idx+(idx===current?' active-token':'')+(busy&&idx===current?' moving':''); s.style.zIndex=10000+idx; ps.appendChild(s);
      }
    });
  });
  renderCornerPlayers();
  renderCapitalChart();
  renderOwnedCardsBoard();
  scheduleHumanTurnAutoRoll();
}

function ensureDieFaces(el){
  if(!el || el.dataset.facesReady==='1') return;
  el.innerHTML='';
  for(let face=1; face<=6; face++){
    const layer=document.createElement('div');
    layer.className='die-face die-face-'+face;
    layer.innerHTML=(PIP_POS[face]||PIP_POS[1]).map(pos=>`<span class="pip ${pos}"></span>`).join('');
    el.appendChild(layer);
  }
  el.dataset.facesReady='1';
}
function renderDie(el,n){
  if(!el) return;
  ensureDieFaces(el);
  el.dataset.face=String(n||1);
}
function renderDieSoft(el,n){
  if(!el) return;
  ensureDieFaces(el);
  el.classList.add('face-changing');
  requestAnimationFrame(()=>{ el.dataset.face=String(n||1); });
  setTimeout(()=>el.classList.remove('face-changing'),180);
}
function grantLuckyDie(idx){
  const p=players[idx];
  if(!p || !p.alive) return false;
  const before=p.luckyDice||0;
  p.luckyDice=Math.min(MAX_LUCKY_DICE,before+1);
  if(p.luckyDice===before){
    log(`${p.name} ya tiene el máximo de dados de la suerte.`);
    return false;
  }
  log(`${p.name} consigue un <b>dado de la suerte</b>.`);
  renderOwnedCardsBoard();
  return true;
}
function canArmLuckyDie(idx=activeHumanIdx()){
  return !luckyDieSwapPending && !!players[idx]?.human && idx===current && !startingRollActive && canRollNow() && (players[idx].luckyDice||0)>0;
}
function useLuckyDie(idx=activeHumanIdx()){
  if(!canArmLuckyDie(idx)) return;
  if(luckyDieArmed) return;
  luckyDieSwapPending=true;
  noteHumanInteraction();
  const die=document.getElementById('die1');
  die?.classList.remove('lucky-swap-in','lucky-swap-out');
  void die?.offsetWidth;
  die?.classList.add('lucky-swap-out');
  setTimeout(()=>{
    luckyDieArmed=true;
    renderOwnedCardsBoard();
    render();
    const swapped=document.getElementById('die1');
    swapped?.classList.add('lucky-swap-in');
  },150);
  setTimeout(()=>{
    luckyDieSwapPending=false;
    document.getElementById('die1')?.classList.remove('lucky-swap-out','lucky-swap-in');
    rollDice();
  },330);
}
function shouldUseLuckyDieForRoll(idx){
  const p=players[idx];
  if(!p || startingRollActive || (p.luckyDice||0)<=0) return false;
  if(p.human) return !!luckyDieArmed;
  const chance=p.diff==='hard'?.55:p.diff==='medium'?.40:.24;
  return Math.random()<chance;
}
function consumeLuckyDieForRoll(idx){
  const p=players[idx];
  if(!p || (p.luckyDice||0)<=0) return false;
  p.luckyDice=Math.max(0,(p.luckyDice||0)-1);
  luckyDieArmed=false; luckyDieSwapPending=false;
  log(`${p.name} usa un <b>dado de la suerte</b>.`);
  renderOwnedCardsBoard();
  return true;
}
function luckyDieRoll(){
  return rand(4,6);
}
function renderCornerPlayers(){
  const hud=document.getElementById('cornerPlayers');
  if(!hud || !players.length) return;
  const turnChanged=current!==cornerRenderedCurrent;
  if(turnChanged) cornerRenderedCurrent=current;
  const seen=new Set();
  for(let i=0;i<4;i++){
    const pl=players[i];
    if(!pl || !pl.alive) continue;
    seen.add(String(i));
    const shown=moneyShown[i] ?? pl.money;
    let div=hud.querySelector(`.corner-player[data-player="${i}"]`);
    if(!div){
      div=document.createElement('div');
      div.dataset.player=String(i);
      hud.appendChild(div);
    }
    div.className=`corner-player cp${i} ${i===current?'active':'dim'} ${turnChanged&&i===current?'active-enter':''} ${pl.human?'human':'ai'}`;
    div.innerHTML=`<span class="corner-token p${i}"></span><div class="corner-data"><b>${escapeHtml(pl.name)}</b><span id="money-${i}" class="money ${moneyFading[i]?'updating':''}">${shown}€</span></div>`;
    if(turnChanged&&i===current) setTimeout(()=>div.classList.remove('active-enter'),620);
  }
  hud.querySelectorAll('.corner-player[data-player]').forEach(el=>{
    if(!seen.has(el.dataset.player)) el.remove();
  });
}


function spawnMoneyDelta(idx,delta){
  const moneyEl=document.getElementById(`money-${idx}`);
  if(!moneyEl || !delta) return;
  document.querySelectorAll(`.money-delta-float[data-player="${idx}"]`).forEach(el=>el.remove());
  const r=moneyEl.getBoundingClientRect();
  const el=document.createElement('span');
  el.className=`money-delta-float ${delta>0?'pos':'neg'}`;
  el.dataset.player=String(idx);
  el.textContent=`${delta>0?'+':'−'}${Math.abs(delta)}€`;
  el.style.left=(r.left + r.width / 2)+'px';
  el.style.top=(r.top - 8)+'px';
  document.body.appendChild(el);
  setTimeout(()=>el.remove(),980);
}

function queueMoneyDelta(idx,delta){
  moneyDeltaFloat[idx]=(moneyDeltaFloat[idx]||0)+delta;
  if(moneyDeltaTimer[idx]) clearTimeout(moneyDeltaTimer[idx]);
  moneyDeltaTimer[idx]=setTimeout(()=>{
    const total=moneyDeltaFloat[idx]||0;
    moneyDeltaFloat[idx]=0;
    moneyDeltaTimer[idx]=0;
    spawnMoneyDelta(idx,total);
  },90);
}



function changeMoney(idx, delta){
  if(!players[idx] || !delta) return;
  const previousShown=moneyShown[idx] ?? players[idx].money;
  players[idx].money += delta;
  moneyShown[idx]=previousShown;
  moneyFading[idx]=true;
  queueMoneyDelta(idx,delta);
  const token=(moneyAnimToken[idx]||0)+1;
  moneyAnimToken[idx]=token;
  renderCornerPlayers();
  setTimeout(()=>{
    if(moneyAnimToken[idx]!==token) return;
    moneyShown[idx]=players[idx]?.money ?? 0;
    renderCornerPlayers();
  },180);
  setTimeout(()=>{
    if(moneyAnimToken[idx]!==token) return;
    moneyFading[idx]=false;
    renderCornerPlayers();
  },360);
  if(idx===current) updateFocusMoneyBadge();
  requestAnimationFrame(renderCapitalChart);
}

function propertyInvested(t){
  return t.price||0;
}
function cloneCapitalRows(rows){
  return rows.map(row=>row.map(v=>Number(v)||0));
}
function capitalRowsKey(rows){
  return rows.map(row=>row.join(',')).join('|')+'#'+players.map(p=>p.name).join('|');
}
function capitalTargetRows(){
  const rows=capitalHistory.length?cloneCapitalRows(capitalHistory):[players.map(p=>p.money)];
  if(players.length && rows.length){
    const live=players.map(p=>p.money);
    const last=rows[rows.length-1]||[];
    if(live.some((v,i)=>v!==last[i])) rows.push(live);
  }
  return rows;
}
function easeCapital(t){
  return t<.5 ? 4*t*t*t : 1-Math.pow(-2*t+2,3)/2;
}
function interpolateCapitalRows(from,to,t){
  const eased=easeCapital(t);
  const out=[];
  for(let r=0;r<to.length;r++){
    const startRow=from[r] || from[from.length-1] || to[r];
    const endRow=to[r];
    out[r]=endRow.map((v,i)=>{
      const start=(r>=from.length && r>0 ? (from[from.length-1]?.[i] ?? startRow[i]) : (startRow[i] ?? v));
      return start+(v-start)*eased;
    });
  }
  return out;
}
function smoothChartPath(points){
  if(!points.length) return '';
  if(points.length===1) return `M ${points[0].x} ${points[0].y}`;
  let d=`M ${points[0].x} ${points[0].y}`;
  const tension=.18;
  for(let i=0;i<points.length-1;i++){
    const p0=points[i-1]||points[i];
    const p1=points[i];
    const p2=points[i+1];
    const p3=points[i+2]||p2;
    const cp1x=p1.x+(p2.x-p0.x)*tension;
    const cp1y=p1.y+(p2.y-p0.y)*tension;
    const cp2x=p2.x-(p3.x-p1.x)*tension;
    const cp2y=p2.y-(p3.y-p1.y)*tension;
    d+=` C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${p2.x} ${p2.y}`;
  }
  return d;
}
function drawCapitalChartRows(rows,scaleRows=rows){
  const svg=document.getElementById('capitalChart');
  if(!svg || !players.length) return;
  const W=460,H=310,padL=48,padR=24,padT=22,padB=34;
  svg.setAttribute('viewBox',`0 0 ${W} ${H}`);
  const safeRows=rows.length?rows:[players.map(p=>p.money)];
  const scaleData=(scaleRows&&scaleRows.length?scaleRows:safeRows).concat(safeRows);
  const vals=scaleData.flat();
  let min=Math.min(...vals,0), max=Math.max(...vals,1500);
  const niceStep=Math.max(100, Math.ceil((max-min)/4/100)*100);
  min=Math.floor(min/niceStep)*niceStep;
  max=Math.ceil(max/niceStep)*niceStep;
  const span=Math.max(1,max-min);
  const x=(k)=>padL+(safeRows.length<=1?0:k*(W-padL-padR)/(safeRows.length-1));
  const y=(v)=>H-padB-(v-min)*(H-padT-padB)/span;
  let out=`<line x1="${padL}" y1="${H-padB}" x2="${W-padR}" y2="${H-padB}" stroke="#3a4453"/><line x1="${padL}" y1="${padT}" x2="${padL}" y2="${H-padB}" stroke="#3a4453"/>`;
  for(let val=min; val<=max+1; val+=niceStep){
    const yy=y(val);
    out+=`<line x1="${padL-4}" y1="${yy}" x2="${W-padR}" y2="${yy}" stroke="#263040"/><text class="chart-axis-label" x="${padL-8}" y="${yy+4}" fill="#aeb4bf" font-size="13" text-anchor="end">${val}€</text>`;
  }
  players.forEach((p,idx)=>{
    const pts=safeRows.map((row,k)=>({x:x(k),y:y(row[idx]??0)}));
    const path=smoothChartPath(pts);
    if(path) out+=`<path class="chart-line" d="${path}" stroke="${PLAYER_COLORS[idx]}"/>`;
    const last=safeRows[safeRows.length-1][idx]??0;
    out+=`<circle class="chart-dot" cx="${x(safeRows.length-1)}" cy="${y(last)}" fill="${PLAYER_COLORS[idx]}"/>`;
    out+=`<text x="${W-padR-2}" y="${14+idx*16}" fill="${PLAYER_COLORS[idx]}" font-size="12" text-anchor="end">${p.name}</text>`;
  });
  svg.innerHTML=out;
}
function renderCapitalChart(){
  const svg=document.getElementById('capitalChart');
  if(!svg || !players.length) return;
  const target=capitalTargetRows();
  const key=capitalRowsKey(target);
  if(!capitalChartDisplayRows.length){
    capitalChartDisplayRows=cloneCapitalRows(target);
    capitalChartTargetKey=key;
    drawCapitalChartRows(capitalChartDisplayRows,target);
    return;
  }
  if(key===capitalChartTargetKey){
    drawCapitalChartRows(capitalChartDisplayRows,target);
    return;
  }
  const from=cloneCapitalRows(capitalChartDisplayRows);
  const to=cloneCapitalRows(target);
  capitalChartTargetKey=key;
  if(capitalChartAnimFrame) cancelAnimationFrame(capitalChartAnimFrame);
  const started=performance.now();
  const duration=780;
  const step=(now)=>{
    const t=Math.min(1,(now-started)/duration);
    capitalChartDisplayRows=interpolateCapitalRows(from,to,t);
    drawCapitalChartRows(capitalChartDisplayRows,to);
    if(t<1) capitalChartAnimFrame=requestAnimationFrame(step);
    else { capitalChartDisplayRows=to; capitalChartAnimFrame=0; drawCapitalChartRows(capitalChartDisplayRows,to); }
  };
  capitalChartAnimFrame=requestAnimationFrame(step);
}

function recordIncome(tileIdx,owner,amount){
  rentIncome[tileIdx]=(rentIncome[tileIdx]||0)+amount;
}
function maybeRecordCapital(){
  turnCounter++;
  capitalHistory.push(players.map(p=>p.money));
  renderCapitalChart();
}

function ownedPropertyFrontHTML(t,i,publicView=false){
  const c=tileCardBarColor(t);
  const owner=t.owner!==null ? (players[t.owner]?.name || '') : 'Libre';
  const inc=rentIncome[i]||0;
  const inv=propertyInvested(t);
  const roi=inv?Math.round(inc/inv*100):0;
  const price=t.price||0;
  const meta=publicView ? `${price}€` : `${owner} · ${price}€${inv?` · ${roi}%`:''}`;
  return `<div class="owned-mini-card owned-detail-face-card">
    <div class="mini-bar" style="background:${c}"></div>
    <div class="mini-body">
      <div class="mini-name">${escapeHtml(t.name)}</div>
      <div class="mini-yield">${meta}</div>
    </div>
  </div>`;
}
function propertyDetailRowsHTML(t,allowMortgage=true){
  const mortgage=allowMortgage ? ownedDetailMortgageHTML(t) : '';
  if(t.type==='property'){
    const r=t.rent||[];
    const rows=[
      ['Alquiler base', r[0]||0],
      ['Grupo completo', (r[0]||0)*2],
      ['1 casa', r[1]||0],
      ['2 casas', r[2]||0],
      ['3 casas', r[3]||0],
      ['4 casas', r[4]||0],
      ['Hotel', r[5]||0]
    ];
    return rows.map(([k,v],idx)=>`<div class="detail-row ${idx===0?'rent-base':''}"><span>${k}</span><b>${v}€</b></div>`).join('') + mortgage;
  }
  if(t.type==='station'){
    return [[1,25],[2,50],[3,100],[4,200]].map(([n,v])=>`<div class="detail-row"><span>${n} transporte${n>1?'s':''}</span><b>${v}€</b></div>`).join('') + mortgage;
  }
  if(t.type==='utility'){
    return `<div class="detail-row"><span>1 servicio</span><b>4x dados</b></div><div class="detail-row"><span>2 servicios</span><b>10x dados</b></div>` + mortgage;
  }
  return `<div class="detail-row"><span>Precio</span><b>${t.price||0}€</b></div>` + mortgage;
}
function ownedDetailMortgageHTML(t){
  const tileIdx=tiles.indexOf(t);
  const ownerIdx=t.owner;
  if(tileIdx<0 || ownerIdx===null || ownerIdx===undefined) return '';
  if(t.mortgaged){
    const cost=unmortgageCost(t);
    const canPay=players[ownerIdx]?.money>=cost;
    return `<div class="detail-actions"><button ${canPay?'': 'disabled'} onclick="event.stopPropagation();unmortgageTile(${ownerIdx},${tileIdx});closeModal();render()">Deshipotecar (${cost}€)</button></div>`;
  }
  const hasBuildings=t.type==='property' && tiles.filter(x=>x.color===t.color).some(x=>(x.houses||0)>0);
  if(canMortgageTile(ownerIdx,tileIdx)) return `<div class="detail-actions"><button onclick="event.stopPropagation();mortgageTile(${ownerIdx},${tileIdx});closeModal();render()">Hipotecar</button></div>`;
  if(t.type==='property' && !t.mortgaged && hasBuildings){
    const sellable=tiles.map((x,i)=>({t:x,i})).filter(o=>o.t.color===t.color && o.t.owner===ownerIdx && canSellBuilding(ownerIdx,o.i)).sort((a,b)=>(b.t.houses||0)-(a.t.houses||0))[0];
    if(sellable){
      const label=(sellable.t.houses||0)===5?'Vender hotel':'Vender casa';
      return `<div class="detail-actions"><button onclick="event.stopPropagation();sellBuilding(${ownerIdx},${sellable.i});render();openPropertyDetailCard(${tileIdx},false)">${label}</button></div>`;
    }
    return `<div class="detail-actions"><button disabled>Vende casas del grupo</button></div>`;
  }
  return '';
}
function toggleOwnedDetailFlip(){
  playFlipSound();
  document.querySelector('.owned-detail-shell')?.classList.toggle('flipped');
}
function openPropertyDetailCard(tileIdx,publicView=false){
  const t=tiles[tileIdx];
  if(!isOwnable(t)) return;
  modal('', `<div class="owned-detail-shell" onclick="toggleOwnedDetailFlip()">
    <div class="owned-detail-card">
      <div class="owned-detail-side owned-detail-front">${ownedPropertyFrontHTML(t,tileIdx,publicView)}</div>
      <div class="owned-detail-side owned-detail-back">
        <div class="owned-detail-back-card">
          <h4>${escapeHtml(t.name)}</h4>
          <div class="owned-detail-rows">${propertyDetailRowsHTML(t,!publicView)}</div>
        </div>
      </div>
    </div>
  </div>`, [
    {txt:'Cerrar',fn:closeModal}
  ]);
  document.getElementById('modal')?.classList.add('property-detail-modal');
}
function openOwnedPropertyCard(tileIdx){
  const t=tiles[tileIdx];
  if(!isOwnable(t) || t.owner===null) return;
  openPropertyDetailCard(tileIdx,false);
}
function openBoardPropertyCard(tileIdx){
  const t=tiles[tileIdx];
  const idx=activeHumanIdx();
  if(!isOwnable(t) || t.owner===idx) return;
  openPropertyDetailCard(tileIdx,true);
}
function ownedCardHTML(o, ownerIdx=activeHumanIdx()){
  const t=o.t, i=o.i;
  const c=tileCardBarColor(t);
  const inc=rentIncome[i]||0;
  const inv=propertyInvested(t);
  const roi=inv?Math.round(inc/inv*100):0;
  const fresh=newlyOwnedTile===i?' owned-new':'';
  return `<div class="owned-mini-card${fresh}" data-tile="${i}" onclick="openOwnedPropertyCard(${i})">
    <div class="mini-bar" style="background:${c}"></div>
    <div class="mini-body">
      <div class="mini-name">${escapeHtml(t.name)}</div>
      <div class="mini-yield">${t.price||0}€ · ${roi}%${t.mortgaged?' · hipotecada':''}</div>
      ${canSellBuilding(ownerIdx,i)?`<button onclick="event.stopPropagation();sellBuilding(${ownerIdx},${i});render()">Vender casa</button>`:''}
    </div>
  </div>`;
}
function luckyDiePipsHTML(face=6){
  return (PIP_POS[face]||PIP_POS[6]).map(pos=>`<span class="pip ${pos}"></span>`).join('');
}
function luckyDiceInventoryHTML(ownerIdx){
  const count=players[ownerIdx]?.luckyDice||0;
  if(!count) return '';
  const canUse=canArmLuckyDie(ownerIdx);
  const armed=ownerIdx===current && luckyDieArmed;
  const dice=Array.from({length:count},(_,i)=>`<button type="button" class="lucky-die-token ${armed?'active':''}" ${canUse?`onclick="event.stopPropagation();useLuckyDie(${ownerIdx})"`:'disabled'} title="Usar dado de la suerte">${luckyDiePipsHTML(6)}</button>`).join('');
  return `<div class="lucky-dice-shelf ${armed?'armed':''}">
    <div class="lucky-dice-row">${dice}</div>
  </div>`;
}
const PROPERTY_COLOR_ORDER = ['brown','lightblue','pink','orange','red','yellow','green','darkblue'];
function propQualityRank(o){
  if(o.t.type==='property'){
    const n=PROPERTY_COLOR_ORDER.indexOf(o.t.color);
    return n<0 ? 50 : n;
  }
  if(o.t.type==='station') return 90;
  if(o.t.type==='utility') return 91;
  return 99;
}
function sortedPropsByQuality(props, forPlayerIdx=0){
  return [...props].sort((a,b)=>{
    const qa=propQualityRank(a), qb=propQualityRank(b);
    if(qa!==qb) return qa-qb;
    return a.i-b.i;
  });
}
function renderOwnedCardsBoard(){
  const box=document.getElementById('ownedCardsBoard');
  if(!box || !players.length) return;
  const before=new Map([...box.querySelectorAll('.owned-mini-card[data-tile]')].map(el=>[el.dataset.tile,el.getBoundingClientRect()]));
  const ownerIdx=activeHumanIdx();
  const props=sortedPropsByQuality(tiles.map((t,i)=>({t,i})).filter(o=>isOwnable(o.t) && o.t.owner===ownerIdx),ownerIdx);
  const luckyHTML=luckyDiceInventoryHTML(ownerIdx);
  box.innerHTML = `${luckyHTML}${props.length ? props.map(o=>ownedCardHTML(o,ownerIdx)).join('') : ''}`;
  requestAnimationFrame(()=>{
    box.querySelectorAll('.owned-mini-card[data-tile]').forEach(el=>{
      const first=before.get(el.dataset.tile);
      if(!first) return;
      const last=el.getBoundingClientRect();
      const dx=first.left-last.left, dy=first.top-last.top;
      if(Math.abs(dx)<1 && Math.abs(dy)<1) return;
      el.animate([{transform:`translate(${dx}px,${dy}px)`},{transform:'translate(0,0)'}],{duration:430,easing:'cubic-bezier(.2,.8,.2,1)'});
    });
  });
}

function canRollNow(){
  const p=players[current];
  if(startingRollActive){
    return p && p.human && !startingRolls[current] && !busy && !auctionActive && !debtLock && !gameOver;
  }
  return p && p.human && (!rolled || extraRollAvailable) && !busy && !auctionActive && !debtLock && !gameOver;
}
function clearHumanTurnAutoTimer(){
  if(humanTurnAutoTimer) clearTimeout(humanTurnAutoTimer);
  humanTurnAutoTimer=null;
  humanTurnAutoKey='';
}
function noteHumanInteraction(){
  lastHumanInteractionAt=Date.now();
  scheduleHumanTurnAutoRoll(true);
}
function scheduleHumanTurnAutoRoll(reset=false){
  if(!canRollNow()){
    clearHumanTurnAutoTimer();
    return;
  }
  const key=`${current}:${startingRollActive?'start':'game'}:${rolled}:${extraRollAvailable}`;
  if(reset || key!==humanTurnAutoKey){
    clearHumanTurnAutoTimer();
    humanTurnAutoKey=key;
    lastHumanInteractionAt=Date.now();
  } else if(humanTurnAutoTimer) {
    return;
  }
  const wait=Math.max(900,60000-(Date.now()-lastHumanInteractionAt));
  humanTurnAutoTimer=setTimeout(()=>{
    humanTurnAutoTimer=null;
    if(canRollNow()){
      if(players[current]?.human && players[current]?.jail>0) autoJailDecision='try';
      rollDice();
    }
  },wait);
}

function getJailDecision(idx){
  const p=players[idx];
  if(!p.human){
    if(p.jailAttempts>=2 || p.money>650) return Promise.resolve('pay');
    return Promise.resolve('try');
  }
  if(autoJailDecision){
    const choice=autoJailDecision;
    autoJailDecision=null;
    return Promise.resolve(choice);
  }
  return new Promise(resolve=>{
    const m=document.getElementById('modal'), mt=document.getElementById('modalTitle'), tx=document.getElementById('modalText'), ac=document.getElementById('modalActions');
    mt.textContent='Estás en la cárcel';
    tx.innerHTML=`<div class="jail-choice-card"><h3>Cárcel</h3><p>Elige si pagas para salir o intentas sacar dobles.</p></div>`;
    ac.innerHTML='';
    m.classList.add('jail-modal');
    const payBtn=document.createElement('button'); payBtn.className='primary'; payBtn.textContent='Pagar 50€ y tirar'; payBtn.onclick=()=>{m.classList.remove('show','jail-modal');resolve('pay');};
    const tryBtn=document.createElement('button'); tryBtn.textContent='Intentar dobles'; tryBtn.onclick=()=>{m.classList.remove('show','jail-modal');resolve('try');};
    ac.appendChild(payBtn); ac.appendChild(tryBtn);
    m.classList.add('show');
  });
}


async function rollDice(force=false){
  const p=players[current];
  if(startingRollActive){
    await rollStartingDice(force);
    return;
  }
  if(!force && p && !p.human) return;
  if(!p || !p.alive || (rolled && !extraRollAvailable) || busy || auctionActive || debtLock || gameOver) return;
  hideTilePop();
  hideTurnActions();
  extraRollAvailable=false;

  let jailAction=null;
  if(p.jail>0){
    jailAction=await getJailDecision(current);
    if(jailAction==='pay'){
      parkingPot+=pay(current,50,null);
      p.jail=0; p.jailAttempts=0;
      log(`${p.name} paga 50€ y sale de la cárcel.`);
      if(!ensureSolvent(current)) return;
    }
  }

  busy=true; render();
  setDiceThrowing(true);
  playDiceSound();
  const useLuckyDie=shouldUseLuckyDieForRoll(current);
  if(useLuckyDie) consumeLuckyDieForRoll(current);
  const [d1,d2]=await animateDice(useLuckyDie);
  setDiceThrowing(false);
  lastD1=d1; lastD2=d2; lastRollTotal=d1+d2;
  renderDie(document.getElementById('die1'), d1);
  renderDie(document.getElementById('die2'), d2);

  let canThrowAgain=false;
  if(p.jail>0 && jailAction==='try'){
    if(d1===d2){
      p.jail=0; p.jailAttempts=0;
      log(`${p.name} saca dobles y sale de la cárcel.`);
      await movePlayer(current,lastRollTotal);
    } else {
      p.jailAttempts=(p.jailAttempts||0)+1;
      if(p.jailAttempts>=3){
        parkingPot+=pay(current,50,null);
        p.jail=0; p.jailAttempts=0;
        log(`${p.name} falla el tercer intento, paga 50€ y sale moviendo la tirada.`);
        if(ensureSolvent(current)) await movePlayer(current,lastRollTotal);
      } else {
        log(`${p.name} no saca dobles. Sigue en cárcel (${p.jailAttempts}/3).`);
      }
    }
  } else {
    if(d1===d2){
      p.doubles=(p.doubles||0)+1;
      if(p.doubles>=3){
        log(`${p.name} saca dobles por tercera vez consecutiva y va directo a la cárcel.`);
        await sendToJail(current);
        p.doubles=0;
      } else {
        log(`${p.name} saca dobles (${p.doubles}/3): podrá volver a tirar.`);
        await movePlayer(current,lastRollTotal);
        canThrowAgain=true;
      }
    } else {
      p.doubles=0;
      await movePlayer(current,lastRollTotal);
    }
  }
  if(canThrowAgain && players[current].jail>0) canThrowAgain=false;
  rolled=true;
  extraRollAvailable=!!canThrowAgain;
  busy=false; checkBankruptcies(); render();
  if(players[current].human && !gameOver){
    if(canThrowAgain) log('Puedes volver a tirar por haber sacado dobles.');
    showTurnActions();
  }
  if(!players[current].human && !gameOver){
    if(canThrowAgain) setTimeout(()=>rollDice(true), 2000);
    else setTimeout(()=>endTurn(), 2000);
  }
}

function prepareDiceMotion(el, dir = 1){
  const turns = rand(2, 4);
  const spin = dir * turns * 360;
  const duration = rand(1250, 1550);

  el.style.setProperty('--dice-r1', `${spin * .25}deg`);
  el.style.setProperty('--dice-r2', `${spin * .50}deg`);
  el.style.setProperty('--dice-r3', `${spin * .75}deg`);
  el.style.setProperty('--dice-r4', `${spin}deg`);

  el.style.setProperty('--dice-x1', `${rand(-6,6)}px`);
  el.style.setProperty('--dice-y1', `${rand(-8,-3)}px`);
  el.style.setProperty('--dice-x2', `${rand(-7,7)}px`);
  el.style.setProperty('--dice-y2', `${rand(-2,6)}px`);
  el.style.setProperty('--dice-x3', `${rand(-5,5)}px`);
  el.style.setProperty('--dice-y3', `${rand(-5,7)}px`);
  el.style.setProperty('--dice-duration', `${duration}ms`);

  return duration;
}
async function animateDice(useLuckyDie=false){
  const d1El=document.getElementById('die1'), d2El=document.getElementById('die2');
  d1El.classList.remove('rolling','rolling-a','rolling-b'); d2El.classList.remove('rolling','rolling-a','rolling-b'); void d1El.offsetWidth;
  d1El.classList.toggle('lucky-die', !!useLuckyDie);
  d2El.classList.remove('lucky-die');
  const motion1=prepareDiceMotion(d1El, Math.random()<.5?-1:1);
  const motion2=prepareDiceMotion(d2El, Math.random()<.5?-1:1);
  d1El.classList.add('rolling-a','dice-face-blur');
  await sleep(rand(70,140));
  d2El.classList.add('rolling-b','dice-face-blur');
  let final1=useLuckyDie?luckyDieRoll():rand(1,6), final2=rand(1,6);
  const started=Date.now();
  const rollDuration=Math.max(motion1,motion2);
  const faceWindow=Math.max(520,rollDuration-300);
  const faceChanges=5;
  for(let i=1;i<=faceChanges;i++){
    setTimeout(()=>renderDieSoft(d1El, useLuckyDie?luckyDieRoll():rand(1,6)), Math.round(i*faceWindow/(faceChanges+1)));
    setTimeout(()=>renderDieSoft(d2El, rand(1,6)), Math.round(i*faceWindow/(faceChanges+1)+rand(-45,45)));
  }
  await sleep(Math.max(520,rollDuration-260));
  renderDieSoft(d1El, final1); renderDieSoft(d2El, final2);
  d1El.classList.add('dice-settling'); d2El.classList.add('dice-settling');
  await sleep(Math.max(320, rollDuration-(Date.now()-started)+80));
  d1El.classList.remove('rolling','rolling-a','rolling-b','dice-face-blur','dice-settling'); d2El.classList.remove('rolling','rolling-a','rolling-b','dice-face-blur','dice-settling');
  await popDiceResult();
  await sleep(1000);
  d1El.classList.remove('lucky-die');
  return [final1,final2];
}
function rand(a,b){return Math.floor(Math.random()*(b-a+1))+a}


let focusedMoneyTile=null;
function clearFocusMoneyBadge(){
  focusedMoneyTile=null;
  document.getElementById('focusMoneyBadge')?.remove();
}
function updateFocusMoneyBadge(tileIdx=focusedMoneyTile){
  const old=document.getElementById('focusMoneyBadge');
  const idx=players[current]?.human ? current : activeHumanIdx();
  if(tileIdx===null || tileIdx===undefined || !players[idx]?.human){
    clearFocusMoneyBadge();
    return;
  }
  const tile=document.getElementById('tile'+tileIdx);
  if(!tile){
    old?.remove();
    return;
  }
  const badge=old || document.createElement('div');
  badge.id='focusMoneyBadge';
  badge.className='focus-money-badge';
  if(badge.parentElement!==tile) tile.appendChild(badge);
  const p=players[idx];
  const t=tiles[tileIdx];
  const impact=t&&isOwnable(t)&&t.owner===null ? ` · tras compra ${p.money-(t.price||0)}€` : '';
  badge.innerHTML=`<span>Capital</span><b>${p.money}€</b><small>${impact}</small>`;
  focusedMoneyTile=tileIdx;
  requestAnimationFrame(()=>badge.classList.add('show'));
}

function tileCenterViewport(pos){
  const el=document.getElementById('tile'+pos);
  const r=el.getBoundingClientRect();
  return {x:r.left+window.scrollX+r.width/2, y:r.top+window.scrollY+r.height/2};
}
function setBoardFocus(tileIdx,markTarget=false){
  const board=document.getElementById('board'), tile=document.getElementById('tile'+tileIdx);
  const zoomRoot=document.getElementById('globalBoard')||document.querySelector('.global-board')||board;
  if(!board||!tile||!zoomRoot)return;
  document.querySelectorAll('.purchase-target,.focus-target').forEach(el=>el.classList.remove('purchase-target','focus-target'));
  const zr=zoomRoot.getBoundingClientRect(), tr=tile.getBoundingClientRect();
  if(zr.width&&zr.height){
    const x=((tr.left+tr.width/2-zr.left)/zr.width)*100;
    const y=((tr.top+tr.height/2-zr.top)/zr.height)*100;
    zoomRoot.style.setProperty('--focus-x',Math.max(4,Math.min(96,x))+'%');
    zoomRoot.style.setProperty('--focus-y',Math.max(4,Math.min(96,y))+'%');
  }
  tile.classList.add('focus-target');
  if(markTarget)tile.classList.add('purchase-target');
  board.classList.remove('purchase-focus');
  zoomRoot.classList.add('purchase-focus');
  document.body.classList.add('zoom-active');
  updateFocusMoneyBadge(tileIdx);
}
function setPurchaseFocus(tileIdx){ setBoardFocus(tileIdx,true); }
function clearPurchaseFocus(){
  const board=document.getElementById('board'), app=document.querySelector('.app'), zoomRoot=document.getElementById('globalBoard')||document.querySelector('.global-board');
  if(board)board.classList.remove('purchase-focus');
  if(app)app.classList.remove('camera-focus','camera-follow');
  if(zoomRoot)zoomRoot.classList.remove('purchase-focus');
  document.body.classList.remove('zoom-active');
  document.querySelectorAll('.purchase-target,.focus-target').forEach(el=>el.classList.remove('purchase-target','focus-target'));
  clearFocusMoneyBadge();
}
async function animateTokenTravel(idx,from,to,ghost=null){
  const start=tileCenterViewport(from), end=tileCenterViewport(to);
  if(!ghost){
    ghost=document.createElement('div');
    ghost.className='travel-token p'+idx+(idx===current?' active-token':'');
    document.body.appendChild(ghost);
    document.querySelectorAll(`#board .players .token.p${idx}`).forEach(e=>e.style.opacity='0');
  }
  ghost.style.left=(start.x-14)+'px';
  ghost.style.top=(start.y-14)+'px';
  const dx=end.x-start.x, dy=end.y-start.y;
  const arc=Math.min(18, Math.max(8, Math.hypot(dx,dy)*.12));
  const frames=Array.from({length:9},(_,k)=>{
    const t=k/8;
    return {
      left:(start.x+dx*t-14)+'px',
      top:(start.y+dy*t-Math.sin(Math.PI*t)*arc-14)+'px',
      transform:'scale(1)',
      offset:t
    };
  });
  const anim=ghost.animate(frames, {duration:300, easing:'linear', fill:'forwards'});
  await anim.finished.catch(()=>{});
  return ghost;
}
async function slideTokenToPosition(idx,target,direction=1){
  const p=players[idx];
  const path=[];
  let pos=p.pos, guard=0;
  while(pos!==target && guard++<45){
    pos=(pos+direction+40)%40;
    path.push(pos);
  }
  if(!path.length){ render(); return; }
  const points=[p.pos,...path].map(tileCenterViewport);
  const ghost=document.createElement('div');
  ghost.className='travel-token direct p'+idx+(idx===current?' active-token':'');
  const first=points[0];
  ghost.style.left=(first.x-14)+'px';
  ghost.style.top=(first.y-14)+'px';
  document.body.appendChild(ghost);
  document.querySelectorAll(`#board .players .token.p${idx}`).forEach(e=>e.style.opacity='0');
  const frames=points.map((pt,k)=>({
    left:(pt.x-14)+'px',
    top:(pt.y-14)+'px',
    offset: points.length===1 ? 1 : k/(points.length-1)
  }));
  const duration=Math.max(280, (points.length-1)*200);
  const anim=ghost.animate(frames,{duration,easing:'linear',fill:'forwards'});
  await anim.finished.catch(()=>{});
  p.pos=target;
  render();
  ghost.remove();
  if(p.human) setBoardFocus(p.pos,false);
}
async function moveToPosition(idx,target,collectGo=false){
  const p=players[idx];
  let guard=0, ghost=null;
  while(p.pos!==target && guard++<45){
    const old=p.pos;
    const next=(p.pos+1)%40;
    ghost=await animateTokenTravel(idx,old,next,ghost);
    p.pos=next;
    if(collectGo && p.pos===0 && old!==0) rewardPassingGo(idx);
  }
  render();
  if(ghost) ghost.remove();
  if(p.human) setBoardFocus(p.pos,false);
}

async function movePlayer(idx,steps){
  const p=players[idx];
  let ghost=null;
  for(let s=0;s<steps;s++){
    const old=p.pos;
    const next=(p.pos+1)%40;
    ghost=await animateTokenTravel(idx,old,next,ghost);
    p.pos=next;
    if(p.pos===0 && old!==0) rewardPassingGo(idx);
  }
  render();
  if(ghost) ghost.remove();
  if(p.human) setBoardFocus(p.pos,false);
  log(`${p.name} cae en <b>${tiles[p.pos].name}</b>.`);
  await resolveTile(idx);
}


function isWorstNetWorth(idx){
  const p=players[idx];
  if(!p || !p.alive) return false;
  const worth=playerNetWorth(idx);
  return players.every((q,i)=>!q.alive || i===idx || worth<=playerNetWorth(i));
}
function showPassingGoReward(idx,amount,bonus=false,luckyDie=false){
  const anchor=document.getElementById('tile0')?.getBoundingClientRect();
  const toast=document.createElement('div');
  toast.className='go-reward-toast';
  toast.innerHTML=`<span>Salida</span><b>+${amount}€</b>${bonus?'<small>Bono por ir último</small>':''}`;
  if(luckyDie) toast.innerHTML += '<small>Dado de la suerte</small>';
  if(anchor){
    toast.style.left=(anchor.left+anchor.width/2)+'px';
    toast.style.top=(anchor.top+anchor.height/2)+'px';
  }
  document.body.appendChild(toast);
  requestAnimationFrame(()=>toast.classList.add('show'));
  setTimeout(()=>{
    toast.classList.remove('show');
    toast.classList.add('hide');
    setTimeout(()=>toast.remove(),360);
  },1550);
}
function rewardPassingGo(idx){
  const p=players[idx];
  const worst=isWorstNetWorth(idx);
  const bonus=worst?150:0;
  const luckyDie=worst && (p.luckyDice||0)<MAX_LUCKY_DICE;
  const amount=200+bonus;
  changeMoney(idx,amount);
  if(luckyDie) grantLuckyDie(idx);
  if(p.human) showPassingGoReward(idx,amount,!!bonus,luckyDie);
  log(bonus ? `${p.name} pasa por Salida, va último en patrimonio y cobra ${amount}€.` : `${p.name} pasa por Salida y cobra 200€.`);
}
function taxRateForTile(tileIdx){
  return tiles[tileIdx]?.amount>=200 ? 0.30 : 0.15;
}
function taxAmountFor(idx,tileIdx=players[idx]?.pos){
  return Math.max(0,Math.floor(Math.max(0,players[idx]?.money||0)*taxRateForTile(tileIdx)));
}

function burstCoins(){
  const box=document.querySelector('.center')?.getBoundingClientRect();
  const cx=(box?box.left+box.width/2:window.innerWidth/2), cy=(box?box.top+box.height/2:window.innerHeight/2);
  for(let k=0;k<18;k++){
    const c=document.createElement('div');
    c.className='reward-coin';
    c.textContent='€';
    c.style.left=cx+'px';
    c.style.top=cy+'px';
    c.style.setProperty('--dx',(Math.cos(k/18*Math.PI*2)*(90+Math.random()*90))+'px');
    c.style.setProperty('--dy',(Math.sin(k/18*Math.PI*2)*(60+Math.random()*80)-35)+'px');
    document.body.appendChild(c);
    setTimeout(()=>c.remove(),1200);
  }
}
function parkingIconHTML(){
  const src=iconFor('free')||iconFor('parking')||commonIconFor('free');
  const fallback=commonIconFor('free');
  const onerror=fallback && src!==fallback ? ` onerror="this.onerror=null;this.src='${fallback}'"` : '';
  return `<img class="parking-card-icon" src="${src}" alt="Parking"${onerror}>`;
}
async function showParkingReward(amount,isHuman){
  return new Promise(resolve=>{
    const pop=document.getElementById('tilePop');
    const col=document.getElementById('popColor');
    const name=document.getElementById('popName');
    const sub=document.getElementById('popSub');
    const acts=document.getElementById('popActions');
    col.style.background='transparent';
    name.innerHTML='';
    sub.innerHTML=`<div class="parking-flip-wrap"><div id="parkingRewardFlip" class="parking-reward card-face-like parking-flip"><div class="parking-side parking-front"><div class="parking-icon-wrap">${parkingIconHTML()}</div></div><div class="parking-side parking-back"><div class="parking-title">${amount>0?'Bote acumulado':'No pasa nada'}</div>${amount>0?`<div class="amount">+${amount}€</div>`:''}<div class="small">Pulsa para continuar</div></div></div></div>`;
    acts.innerHTML='';
    pop.classList.remove('hiding','notice-only');
    pop.classList.add('card-only','show');
    let done=false, flipped=false;
    const close=()=>{ if(done || !flipped) return; done=true; pop.classList.add('hiding'); setTimeout(()=>{pop.classList.remove('show','hiding','card-only'); pop.onclick=null; resolve();},310); };
    const flip=()=>{
      if(done || flipped) return;
      flipped=true;
      pop.onclick=null;
      playFlipSound();
      document.getElementById('parkingRewardFlip')?.classList.add('flipped');
      if(amount>0){ burstCoins(); playSlotSound(); }
      if(isHuman) setTimeout(()=>{ pop.onclick=close; document.getElementById('parkingRewardFlip')?.addEventListener('click', close, {once:true}); },460);
    };
    if(isHuman){
      setTimeout(()=>{ pop.onclick=flip; document.getElementById('parkingRewardFlip')?.addEventListener('click', flip, {once:true}); },140);
    } else {
      setTimeout(flip,920);
      setTimeout(close,2380);
    }
  });
}



async function resolveTile(idx){
  const p=players[idx], t=tiles[p.pos]; pendingTile=p.pos;
  const directCardTile=['chance','community','free'].includes(t.type);
  if(!directCardTile) showTilePop(idx,p.pos);
  if(p.human){
    const noFocusTile=['chance','community','gotojail','free','go','jail'].includes(t.type);
    if(isOwnable(t)&&t.owner===null)setPurchaseFocus(p.pos);
    else if(!noFocusTile)setBoardFocus(p.pos,false);
    else clearPurchaseFocus();
  } else clearPurchaseFocus();
  if(t.type==='tax'){
    const rate=taxRateForTile(p.pos);
    const tax=taxAmountFor(idx,p.pos);
    const paid=pay(idx,tax,null); parkingPot+=paid; log(`${p.name} paga el ${Math.round(rate*100)}% de su capital liquido: ${paid}€ al parking gratuito.`);
  } else if(t.type==='free'){
    const pot=parkingPot;
    await showParkingReward(pot,p.human);
    if(pot>0){ changeMoney(idx,pot); log(`${p.name} cobra el bote del parking: ${pot}€.`); }
    else log(`${p.name} descansa en Parking gratuito.`);
    parkingPot=0;
  } else if(t.type==='gotojail'){
    await sendToJail(idx);
  } else if(t.type==='chance'){
    await sleep(350); await drawCard(idx,'chance');
  } else if(t.type==='community'){
    await sleep(350); await drawCard(idx,'community');
  } else if(isOwnable(t)){
    if(t.owner===null){
      if(p.human) log(`Puedes comprar <b>${t.name}</b> por ${t.price}€ o mandarla a subasta.`);
      else await aiBuyOrAuction(idx,p.pos);
    } else if(t.owner!==idx){
      const rent=calcRent(p.pos,lastRollTotal);
      log(`${p.name} paga ${rent}€ a ${players[t.owner].name} por ${t.name}.`);
      const paid=pay(idx,rent,t.owner);
      recordIncome(p.pos,t.owner,paid);
    }
  }
  checkBankruptcies();
  const landing=tiles[p.pos];
  if(!(p.human&&isOwnable(landing)&&landing.owner===null)) clearPurchaseFocus();
}

function isOwnable(t){return ['property','station','utility'].includes(t.type)}

function currentRentRoll(){
  const stored=Number(lastRollTotal)||0;
  const cardRoll=Number(resolvingCardRollTotal)||0;
  return stored || cardRoll || 0;
}

function calcRent(tileIdx,roll){
  const t=tiles[tileIdx], owner=t.owner;
  if(t.mortgaged) return 0;
  if(t.type==='property'){
    let r=t.rent[t.houses||0];
    if((t.houses||0)===0 && ownsColorSet(owner,t.color)) r*=2;
    return r;
  }
  if(t.type==='station'){
    const n=tiles.filter(x=>x.type==='station'&&x.owner===owner&&!x.mortgaged).length;
    return [0,25,50,100,200][n];
  }
  if(t.type==='utility'){
    const n=tiles.filter(x=>x.type==='utility'&&x.owner===owner&&!x.mortgaged).length;
    const diceRoll=Number(roll)||currentRentRoll();
    return diceRoll*(n===2?10:4);
  }
  return 0;
}

function showTilePop(idx,tileIdx){
  const p=players[idx], t=tiles[tileIdx];
  const pop=document.getElementById('tilePop'), col=document.getElementById('popColor'), name=document.getElementById('popName'), sub=document.getElementById('popSub'), acts=document.getElementById('popActions');
  pop.classList.remove('card-only','notice-only'); pop.onclick=null;
  name.textContent=t.name;
  col.style.background = t.color ? COLORS[t.color] : (t.type==='chance'||t.type==='community'||t.type==='free'||t.type==='station' ? '#111' : '#d6bd82');
  let desc='';
  if(isOwnable(t)){
    if(t.owner===null) desc=`${t.price}€ · propiedad libre`;
    else if(t.owner===idx) desc=t.mortgaged?'Propiedad tuya · hipotecada':`Propiedad tuya · ${t.houses===5?'hotel':(t.houses||0)+' casas'}`;
    else desc=t.mortgaged?`De ${players[t.owner].name} · hipotecada`:`De ${players[t.owner].name} · alquiler ${calcRent(tileIdx,lastRollTotal)}€`;
  } else if(t.type==='tax') desc=`Pagas el ${Math.round(taxRateForTile(tileIdx)*100)}% de tu capital liquido al bote del parking gratuito.`;
  else if(t.type==='free') desc=`Bote acumulado: ${parkingPot}€.`;
  else if(t.type==='chance') desc='Roba una carta de Suerte.';
  else if(t.type==='community') desc='Roba una carta de Caja de Comunidad.';
  else if(t.type==='gotojail') desc='Te vas a la cárcel.';
  else if(t.type==='go') desc='Salida: cobra 200€. Si vas último en patrimonio, cobras 350€ y recibes un dado de la suerte si tienes menos de dos.';
  else desc=tilePrice(t);
  sub.textContent=desc;
  acts.innerHTML='';
  if(p.human && isOwnable(t) && t.owner===null){
    const b1=document.createElement('button'); b1.className='good'; b1.textContent='Comprar'; b1.dataset.skipButtonSfx='true'; b1.onclick=buyCurrent; acts.appendChild(b1);
    const b2=document.createElement('button'); b2.textContent='Subastar'; b2.onclick=auctionCurrent; acts.appendChild(b2);
  } else if(p.human){
    const b=document.createElement('button'); b.textContent='Cerrar'; b.onclick=hideTilePop; acts.appendChild(b);
  }
  pop.classList.add('show');
  if(!p.human) setTimeout(hideTilePop,1200);
}
function hideTilePop(){
  clearPurchaseFocus();
  const p=document.getElementById('tilePop');
  if(!p.classList.contains('show')) return;
  p.classList.add('hiding');
  setTimeout(()=>{p.classList.remove('show','hiding','card-only','notice-only');p.onclick=null;},310);
}
function showTurnActions(){
  const p=players[current];
  if(!p?.human || !rolled || busy || auctionActive || debtLock || gameOver) return;
  const tile=tiles[p.pos];
  if(isOwnable(tile) && tile.owner===null) return; // primero compra o subasta
  const card=document.getElementById('turnActionsCard');
  if(extraRollAvailable){
    card.innerHTML=`<h3>Dobles</h3><p>Has sacado dobles. Puedes negociar antes, pero debes volver a tirar.</p>
      <div class="actions"><button onclick="openTradeModal()">Negociar</button><button class="primary" onclick="rollDice()">Volver a tirar</button></div>`;
  } else {
    card.innerHTML=`<h3>Fin de turno</h3><p>Ya has resuelto la casilla. Puedes negociar o terminar.</p>
      <div class="actions"><button onclick="openTradeModal()">Negociar</button><button class="primary" onclick="endTurn()">Terminar turno</button></div>`;
  }
  card.classList.remove('hiding');
  card.classList.add('show');
}
function hideTurnActions(){
  const card=document.getElementById('turnActionsCard');
  if(!card) return;
  card.classList.remove('show');
}

function buyCurrent(){
  const p=players[current], t=tiles[p.pos];
  if(rolled && isOwnable(t) && t.owner===null && p.money<t.price){
    modal('Capital insuficiente', `<p>No tienes suficiente capital para comprar <b>${escapeHtml(t.name)}</b>. Te faltan <b>${t.price-p.money}€</b>.</p>`, [{txt:'Cerrar',fn:closeModal}]);
    return;
  }
  if(!canBuyCurrent()) return;
  t.owner=current; newlyOwnedTile=players[current].pos; setTimeout(()=>{if(newlyOwnedTile===players[current].pos)newlyOwnedTile=null;render();},520); playPurchaseSound(); changeMoney(current,-t.price);
  log(`${p.name} compra <b>${t.name}</b> por ${t.price}€.`);
  hideTilePop(); checkBankruptcies(); render(); showTurnActions();
}
function canBuyCurrent(){
  if(!players.length || gameOver) return false;
  const p=players[current], t=tiles[p.pos];
  return rolled && isOwnable(t) && t.owner===null && p.money>=t.price;
}
function canAuctionCurrent(){
  if(!players.length || gameOver) return false;
  const t=tiles[players[current].pos];
  return rolled && isOwnable(t) && t.owner===null;
}

async function auctionCurrent(){
  if(!canAuctionCurrent()) return;
  hideTilePop();
  hideTurnActions();
  await auctionTile(players[current].pos, true);
  render(); showTurnActions();
}

async function aiBuyOrAuction(idx,tileIdx){
  const p=players[idx], t=tiles[tileIdx];
  const val=aiValuation(idx,tileIdx,false);
  const reserve=p.diff==='hard'?240:p.diff==='medium'?170:80;
  if(p.money-t.price>reserve && val>=t.price*(p.diff==='easy'?1.08:.82)){
    t.owner=idx; newlyOwnedTile=tileIdx; setTimeout(()=>{if(newlyOwnedTile===tileIdx)newlyOwnedTile=null;render();},520); playPurchaseSound(); changeMoney(idx,-t.price);
    log(`${p.name} compra ${t.name} por ${t.price}€.`);
  } else {
    log(`${p.name} no compra ${t.name}. Se abre subasta.`);
    await auctionTile(tileIdx, true);
  }
}

function auctionDenialValue(idx,winner,tileIdx){
  if(winner===null || winner===idx || !players[winner]?.alive) return 0;
  const t=tiles[tileIdx];
  if(t.type==='property'){
    const group=tiles.filter(x=>x.color===t.color);
    const winnerHas=group.filter(x=>x.owner===winner).length;
    if(winnerHas===group.length-1) return players[idx].diff==='hard'?230:players[idx].diff==='medium'?150:70;
    if(winnerHas>=Math.max(1,group.length-2)) return players[idx].diff==='hard'?120:70;
  }
  if(t.type==='station'){
    const n=tiles.filter(x=>x.type==='station'&&x.owner===winner).length;
    return n>=2 ? 90+n*25 : 30;
  }
  return 0;
}
function aiValuation(idx,tileIdx,auction){
  const t=tiles[tileIdx]; let v=t.price||0;
  if(t.mortgaged) v-=unmortgageCost(t);
  if(t.type==='property'){
    const ownsSame=tiles.filter(x=>x.color===t.color&&x.owner===idx).length;
    const total=tiles.filter(x=>x.color===t.color).length;
    v += ownsSame*85;
    if(ownsSame===total-1) v += 210;
  }
  if(t.type==='station'){ const n=tiles.filter(x=>x.type==='station'&&x.owner===idx).length; v+=n*75; }
  if(t.type==='utility') v+=35;
  const diff=players[idx].diff;
  if(diff==='easy') v*=0.82;
  if(diff==='hard') v*=1.18;
  if(auction) v*=.92;
  return v;
}


function auctionCardHTML(t){
  const color=tileCardBarColor(t);
  return `<div class="auction-card">
    <div class="auction-card-bar" style="background:${color}"></div>
    <div class="auction-card-body">
      <h4>${escapeHtml(t.name)}</h4>
      <div class="auction-price">${t.price||0}€</div>
    </div>
  </div>`;
}
function auctionPlayerNameHTML(idx){
  return `<span class="auction-player-name" style="color:${PLAYER_COLORS[idx]||'#fff'}">${escapeHtml(players[idx]?.name||'Jugador')}</span>`;
}
async function auctionTile(tileIdx, interactive=true){
  const t=tiles[tileIdx];
  auctionActive=true; busy=true; render();
  let active=players.map((p,i)=>p.alive && p.money>10 ? i:null).filter(x=>x!==null);
  let currentBid=0, winner=null;
  const AUCTION_DURATION=10500;
  const AUCTION_EXTENSION=3150;
  let auctionEnd=Date.now()+AUCTION_DURATION;
  let lastAIBid=0;
  const modal=document.getElementById('modal'), title=document.getElementById('modalTitle'), text=document.getElementById('modalText'), actions=document.getElementById('modalActions');
  title.textContent='Subasta';
  modal.classList.add('auction-modal');
  actions.innerHTML='';
  text.innerHTML=`${auctionCardHTML(t)}
    <div class="auction-box">
      <div class="auction-simple">
        <div class="bid-line"><span>Puja</span><b id="bidNow">0€</b></div>
        <div class="bid-line"><span>Gana</span><b id="bidWinner">—</b></div>
      </div>
      <div class="timerbar"><div id="timerfill" class="timerfill"></div></div>
      <div id="bidHistory" class="log" style="height:105px"></div>
      <div id="humanBidControls" class="actions">
        <select id="humanBidder">${players.map((p,i)=>p.human&&p.alive?`<option value="${i}" ${i===current?'selected':''}>${p.name}</option>`:'').join('')}</select>
        <input id="humanBidInput" type="number" min="1" step="10" placeholder="Puja"/>
        <button class="good" id="humanBidBtn">Pujar</button>
        <button id="plus50">+50</button>
        <button id="passBid">Pasar</button>
      </div>
    </div>`;
  modal.classList.add('show');
  const hist=document.getElementById('bidHistory');
  const minRaise=()=> currentBid===0 ? Math.max(10, Math.floor(t.price*.35/10)*10) : currentBid+10;
  const update=()=>{
    const rem=Math.max(0, auctionEnd-Date.now());
    document.getElementById('bidNow').textContent=currentBid+'€';
    document.getElementById('bidWinner').innerHTML=winner===null?'—':auctionPlayerNameHTML(winner);
    document.getElementById('timerfill').style.width=(rem/AUCTION_DURATION*100)+'%';
  };
  const addHist=(html)=>{
    const before=[...hist.children].map(el=>[el,el.getBoundingClientRect()]);
    const d=document.createElement('div');
    d.className='log-entry';
    d.innerHTML=html;
    hist.prepend(d);
    requestAnimationFrame(()=>{
      d.classList.add('log-entry-visible');
      before.forEach(([el,first])=>{
        const last=el.getBoundingClientRect();
        const dy=first.top-last.top;
        if(Math.abs(dy)>1) el.animate([{transform:`translateY(${dy}px)`},{transform:'translateY(0)'}],{duration:360,easing:'cubic-bezier(.2,.8,.2,1)'});
      });
    });
  };
  function placeBid(idx,amount){
    amount=Math.floor(Number(amount)||0);
    if(!players[idx]?.alive || players[idx].money<amount || amount<minRaise() || winner===idx) return false;
    currentBid=amount; winner=idx;
    auctionEnd=Math.min(Date.now()+AUCTION_DURATION, auctionEnd+AUCTION_EXTENSION);
    addHist(`${auctionPlayerNameHTML(idx)}: <b>${amount}€</b>`);
    update(); return true;
  }
  const humanBidder=()=>Number(document.getElementById('humanBidder')?.value ?? activeHumanIdx());
  document.getElementById('humanBidBtn').onclick=()=>placeBid(humanBidder(),document.getElementById('humanBidInput').value);
  document.getElementById('plus50').onclick=()=>placeBid(humanBidder(),Math.max(minRaise(),currentBid+50));
  document.getElementById('passBid').onclick=()=>{ const idx=humanBidder(); addHist(`${auctionPlayerNameHTML(idx)} pasa.`); };
  if(!players.some(p=>p.human&&p.alive)) document.getElementById('humanBidControls').style.display='none';
  update();

  await new Promise(resolve=>{
    const loop=setInterval(()=>{
      const now=Date.now();
      if(now-lastAIBid>850){
        lastAIBid=now;
        for(const idx of active){
          if(players[idx].human || winner===idx) continue;
          const p=players[idx];
          const baseVal=aiValuation(idx,tileIdx,true);
          const reserve=p.diff==='hard'?170:p.diff==='medium'?240:360;
          const face=t.price||100;
          const denial=auctionDenialValue(idx,winner,tileIdx);
          const strategicVal=baseVal+denial;
          const discountPressure=Math.max(0,(face-currentBid)/face);
          const cashComfort=p.money>face+reserve+450 ? .12 : (p.money>face+reserve+180 ? .06 : -.06);
          const maxFactor=p.diff==='hard' ? 1.02 : (p.diff==='medium' ? .88 : .70);
          const maxBid=Math.min(p.money-reserve, Math.floor(strategicVal*maxFactor));
          const target=Math.ceil((minRaise()+rand(0,currentBid<face?70:40))/10)*10;
          const endPressure=(auctionEnd-now)<3850 ? .22 : 0;
          const denyPressure=denial?Math.min(.22,denial/900):0;
          const underPricePressure=discountPressure*(p.diff==='hard' ? .48 : (p.diff==='medium' ? .38 : .24));
          const prob=Math.max(.08,Math.min(.94,(p.diff==='hard' ? .58 : (p.diff==='medium' ? .38 : .22))+endPressure+underPricePressure+denyPressure+cashComfort));
          if(target<=maxBid && Math.random()<prob){
            placeBid(idx, target);
            break;
          }
        }
      }
      update();
      if(now>=auctionEnd){ clearInterval(loop); resolve(); }
    },80);
  });
  modal.classList.remove('show','auction-modal');
  if(winner!==null && currentBid>0){
    t.owner=winner; newlyOwnedTile=tileIdx; setTimeout(()=>{if(newlyOwnedTile===tileIdx)newlyOwnedTile=null;render();},520); playPurchaseSound(); changeMoney(winner,-currentBid);
    log(`<b>Subasta:</b> ${players[winner].name} gana ${t.name} por ${currentBid}€.`);
  } else {
    log(`<b>Subasta:</b> nadie compra ${t.name}.`);
  }
  auctionActive=false; busy=false; checkBankruptcies(); render();
}



function nearestOfType(from,type){
  for(let s=1;s<=40;s++){ const pos=(from+s)%40; if(tiles[pos].type===type) return {pos,steps:s}; }
  return {pos:from,steps:0};
}
async function handleCardLanding(idx){
  const p=players[idx];
  if(!p||!p.alive||gameOver)return false;
  const t=tiles[p.pos];
  if(!isOwnable(t)||t.owner!==null)return false;
  pendingTile=p.pos;
  if(p.human){
    showTilePop(idx,p.pos);
    setPurchaseFocus(p.pos);
    return true;
  }
  await aiBuyOrAuction(idx,p.pos);
  return true;
}
const chanceCards = [
  {title:'Dado de la suerte', text:'Recibes un dado de la suerte. Tiene un uso y sustituye a un dado normal: solo puede sacar 4, 5 o 6.', effect:async i=>{grantLuckyDie(i);}},
  {title:'Avanza a Zocodover', text:'Avanza hasta Salida y cobra 200€.', effect:async i=>{await moveToPosition(i,0,true);}},
  {title:'Ve a la cárcel', text:'Sin pasar por Salida.', effect:async i=>{await sendToJail(i)}},
  {title:'Avanza a Plaza del Ayuntamiento', text:'Si pasas por Salida, cobra 200€.', effect:async i=>{await moveToPosition(i,39,true); await resolveTile(i);}},
  {title:'Avanza a Puerta Nueva de Bisagra', text:'Si pasas por Salida, cobra 200€.', effect:async i=>{await moveToPosition(i,14,true); await resolveTile(i);}},
  {title:'Avanza al transporte más cercano', text:'Mueve al siguiente transporte. Si tiene dueño, paga el doble.', effect:async i=>{let n=nearestOfType(players[i].pos,'station'); await moveToPosition(i,n.pos,true); let t=tiles[n.pos]; if(t.owner!==null&&t.owner!==i&&!t.mortgaged){let r=calcRent(n.pos,lastRollTotal)*2;let paid=pay(i,r,t.owner);recordIncome(n.pos,t.owner,paid);} }},
  {title:'Avanza al servicio más cercano', text:'Mueve al siguiente servicio. Si tiene dueño, paga 10× la tirada.', effect:async i=>{let n=nearestOfType(players[i].pos,'utility'); await moveToPosition(i,n.pos,true); let t=tiles[n.pos]; if(t.owner!==null&&t.owner!==i&&!t.mortgaged){let r=currentRentRoll()*10;let paid=pay(i,r,t.owner);recordIncome(n.pos,t.owner,paid);} }},
  {title:'Avanza tres casillas', text:'Muévete tres espacios en sentido horario.', effect:async i=>{await movePlayer(i,3);}},
  {title:'Reparación de fachadas', text:'Paga 25€ por casa y 100€ por hotel.', effect:async i=>{let n=ownedBuildings(i);let amt=n.h*25+n.hot*100;parkingPot+=pay(i,amt,null);}},
  {title:'Multa de tráfico', text:'Pagas 50€.', effect:async i=>{parkingPot+=pay(i,50,null);}},
  {title:'Dividendos inesperados', text:'Cobras 50€.', effect:async i=>{changeMoney(i,50);}},
  {title:'Venta inesperada', text:'Cobras 100€.', effect:async i=>{changeMoney(i,100);}},
  {title:'Avanza tres casillas', text:'Muévete tres espacios.', effect:async i=>{await movePlayer(i,3);}},
  {title:'Cobro de alquileres atrasados', text:'Cada jugador te paga 50€.', effect:async i=>{players.forEach((p,j)=>{if(j!==i&&p.alive)pay(j,50,i)})}},
  {title:'Pago de gestoría', text:'Pagas 15€.', effect:async i=>{parkingPot+=pay(i,15,null)}},
  {title:'Inspección urbana', text:'Paga 40€ por cada construcción.', effect:async i=>{let n=ownedBuildings(i);let amt=(n.h+n.hot)*40;parkingPot+=pay(i,amt,null);}},
  {title:'Atajo por el casco', text:'Avanza a Calle Comercio / Ancha.', effect:async i=>{await moveToPosition(i,32,true); await resolveTile(i);}}
];

const communityCards = [
  {title:'Dado de la suerte', text:'Recibes un dado de la suerte. Tiene un uso y sustituye a un dado normal: solo puede sacar 4, 5 o 6.', effect:async i=>{grantLuckyDie(i);}},
  {title:'Error bancario a tu favor', text:'Cobras 200€.', effect:async i=>{changeMoney(i,200);}},
  {title:'Factura médica', text:'Pagas 100€.', effect:async i=>{parkingPot+=pay(i,100,null);}},
  {title:'Devolución de impuestos', text:'Cobras 50€.', effect:async i=>{changeMoney(i,50);}},
  {title:'Seguro vencido', text:'Cobras 100€.', effect:async i=>{changeMoney(i,100);}},
  {title:'Gastos escolares', text:'Pagas 50€.', effect:async i=>{parkingPot+=pay(i,50,null);}},
  {title:'Cumpleaños', text:'Cada jugador te da 10€.', effect:async i=>{players.forEach((p,j)=>{if(j!==i&&p.alive)pay(j,10,i)})}},
  {title:'Ve a la cárcel', text:'Sin pasar por Salida.', effect:async i=>{await sendToJail(i)}},
  {title:'Segundo premio local', text:'Cobras 25€.', effect:async i=>{changeMoney(i,25);}},
  {title:'Honorarios profesionales', text:'Cobras 25€.', effect:async i=>{changeMoney(i,25);}},
  {title:'Obras de comunidad', text:'Paga 40€ por casa y 115€ por hotel.', effect:async i=>{let n=ownedBuildings(i);let amt=n.h*40+n.hot*115;parkingPot+=pay(i,amt,null);}},
  {title:'Herencia familiar', text:'Cobras 100€.', effect:async i=>{changeMoney(i,100);}},
  {title:'Donación municipal', text:'Cobras 20€.', effect:async i=>{changeMoney(i,20);}},
  {title:'Paga a todos', text:'Da 25€ a cada jugador.', effect:async i=>{players.forEach((p,j)=>{if(j!==i&&p.alive)pay(i,25,j)})}},
  {title:'Recuperas una fianza', text:'Cobras 75€.', effect:async i=>{changeMoney(i,75);}},
  {title:'Multa administrativa', text:'Pagas 25€.', effect:async i=>{parkingPot+=pay(i,25,null);}},
  {title:'Avanza a Zocodover', text:'Cobra 200€.', effect:async i=>{await moveToPosition(i,0,true);}}
];


function deckIconHTML(kind){
  const src=iconFor(kind);
  const fallback=commonIconFor(kind);
  const onerror=fallback ? ` onerror="this.onerror=null;this.src='${fallback}'"` : '';
  if(src)return `<img src="${src}" alt="${kind==='chance'?'Suerte':'Caja de comunidad'}"${onerror}>`;
  return kind==='chance'?chanceSvg():communitySvg();
}


function themedCardText(card){
  const map=getBoardTheme().cardText || {};
  const v=map[card.title];
  return v ? {title:v[0], text:v[1]} : {title:card.title, text:card.text};
}

async function drawCard(idx,kind){
  const deck=kind==='chance'?chanceCards:communityCards;
  const card=deck[rand(0,deck.length-1)];
  const display=themedCardText(card);
  const symbol=deckIconHTML(kind);
  const previousCardRoll=resolvingCardRollTotal;
  resolvingCardRollTotal=currentRentRoll();
  try{
    await showCardModal(kind==='chance'?'Suerte':'Caja de Comunidad', symbol, display.title, display.text, players[idx].human);
    await card.effect(idx);
    await handleCardLanding(idx);
    log(`${players[idx].name} · <b>${kind==='chance'?'Suerte':'Caja'}:</b> ${display.title}.`);
  } finally {
    resolvingCardRollTotal=previousCardRoll;
  }
}

function showCardModal(deckName,symbol,title,text,isHuman){
  return new Promise(resolve=>{
    const pop=document.getElementById('tilePop');
    const col=document.getElementById('popColor');
    const name=document.getElementById('popName');
    const sub=document.getElementById('popSub');
    const acts=document.getElementById('popActions');
    col.style.background='transparent';
    name.innerHTML='';
    sub.innerHTML=`<div class="card-flip-wrap">
      <div id="drawCardFlip" class="card-flip" title="Pulsa para cerrar">
        <div class="card-face draw-card-face card-front">${symbol}</div>
        <div class="card-face draw-card-face card-back">
          <div class="card-deck-label">${deckName}</div>
          <h4>${title}</h4>
          <p>${text}</p>
        </div>
      </div>
    </div>`;
    acts.innerHTML='';
    pop.classList.remove('hiding','notice-only');
    pop.classList.add('card-only','show');
    let done=false, flipped=false;
    const close=()=>{ if(done || !flipped) return; done=true; pop.classList.add('hiding'); setTimeout(()=>{pop.classList.remove('show','hiding','card-only'); pop.onclick=null; resolve();},310); };
    const flip=()=>{
      if(done || flipped) return;
      flipped=true;
      pop.onclick=null;
      playFlipSound();
      document.getElementById('drawCardFlip')?.classList.add('flipped');
      if(isHuman) setTimeout(()=>{ pop.onclick=close; document.getElementById('drawCardFlip')?.addEventListener('click', close, {once:true}); },460);
    };
    if(isHuman){
      setTimeout(()=>{ pop.onclick=flip; document.getElementById('drawCardFlip')?.addEventListener('click', flip, {once:true}); },140);
    } else {
      setTimeout(flip,920);
      setTimeout(close,2380);
    }
  });
}

function ownedBuildings(idx){
  let h=0, hot=0;
  tiles.forEach(t=>{ if(t.owner===idx && t.type==='property'){ if(t.houses===5) hot++; else h+=t.houses||0; } });
  return {h,hot};
}

async function sendToJail(idx){
  playJailSound();
  const jailDir=players[idx].pos<10 ? 1 : -1;
  await slideTokenToPosition(idx,10,jailDir);
  players[idx].pos=10;
  players[idx].jail=1;
  players[idx].jailAttempts=0;
  players[idx].doubles=0;
  log(`${players[idx].name} va a la cárcel.`);
  render();
}
function liquidateForPayment(idx,targetAmount){
  let guard=0;
  while(players[idx]?.alive && players[idx].money<targetAmount && guard++<80){
    const sellable=tiles.map((t,i)=>({t,i})).filter(o=>canSellBuilding(idx,o.i)).sort((a,b)=>(b.t.house||0)-(a.t.house||0))[0];
    if(sellable){ sellBuilding(idx,sellable.i); continue; }
    const mortgageable=tiles.map((t,i)=>({t,i,val:mortgageValue(t)})).filter(o=>canMortgageTile(idx,o.i)).sort((a,b)=>b.val-a.val)[0];
    if(mortgageable){ mortgageTile(idx,mortgageable.i); continue; }
    break;
  }
}
function settleDebt(from,amount,to){
  amount=Math.max(0,amount||0);
  if(!players[from]?.alive || !amount) return 0;
  lastDebtCreditor[from]=to;
  if(!players[from].human){
    liquidateForPayment(from,amount);
    const paid=Math.min(amount,Math.max(0,players[from].money||0));
    if(paid>0){
      changeMoney(from,-paid);
      if(to!==null) changeMoney(to,paid);
    }
    if(paid<amount) declareBankruptcy(from);
    return paid;
  }
  changeMoney(from,-amount);
  if(to!==null)changeMoney(to,amount);
  return amount;
}
function pay(from,amount,to){
  return settleDebt(from,amount,to);
}


function canMortgageTile(idx,tileIdx){
  const t=tiles[tileIdx];
  if(!isOwnable(t) || t.owner!==idx || t.mortgaged) return false;
  if(t.type==='property'){
    const group=tiles.filter(x=>x.color===t.color);
    if(group.some(x=>(x.houses||0)>0)) return false;
  }
  return true;
}
function mortgageValue(t){ return Math.floor((t.price||0)/2); }
function unmortgageCost(t){ return Math.ceil(mortgageValue(t)*1.1); }
function canSellBuilding(idx,tileIdx){
  const t=tiles[tileIdx];
  if(!t || t.owner!==idx || t.type!=='property' || (t.houses||0)<=0) return false;
  const group=tiles.filter(x=>x.color===t.color && x.owner===idx);
  const max=Math.max(...group.map(x=>x.houses||0));
  return (t.houses||0)===max;
}
function sellBuilding(idx,tileIdx){
  const t=tiles[tileIdx];
  if(!canSellBuilding(idx,tileIdx)) return false;
  t.houses-=1;
  changeMoney(idx,Math.floor((t.house||0)/2));
  log(`${players[idx].name} vende una construcción en ${t.name}.`);
  return true;
}
function mortgageTile(idx,tileIdx){
  const t=tiles[tileIdx];
  if(!canMortgageTile(idx,tileIdx)) return false;
  t.mortgaged=true;
  changeMoney(idx,mortgageValue(t));
  log(`${players[idx].name} hipoteca ${t.name} por ${mortgageValue(t)}€.`);
  return true;
}
function unmortgageTile(idx,tileIdx){
  const t=tiles[tileIdx];
  const cost=unmortgageCost(t);
  if(!t || t.owner!==idx || !t.mortgaged || players[idx].money<cost) return false;
  t.mortgaged=false;
  changeMoney(idx,-cost);
  log(`${players[idx].name} deshipoteca ${t.name} por ${cost}€.`);
  render();
  return true;
}
function csvEscape(v){
  const s=String(v ?? '');
  return /[",\n]/.test(s) ? '"' + s.replace(/"/g,'""') + '"' : s;
}
function playerStatsSummary(idx){
  const owned=tiles.filter(t=>t.owner===idx);
  const houses=owned.reduce((s,t)=>s+(t.type==='property'&&t.houses<5?(t.houses||0):0),0);
  const hotels=owned.filter(t=>t.type==='property'&&t.houses===5).length;
  const mortgaged=owned.filter(t=>t.mortgaged).length;
  return {owned:owned.length,houses,hotels,mortgaged,money:players[idx]?.money||0};
}
function matchStatsCsvHeader(){
  return ['end_time','start_time','duration_seconds','board','result','winner','winner_type','turns','players','humans','ais','total_rent','final_money','owned_summary','parking_pot','difficulty'].join(',');
}
function buildMatchStatsRow(winnerIdx, mode='normal'){
  const end=new Date();
  const duration=matchStartedAt?Math.round((Date.now()-matchStartedAt)/1000):0;
  const winner=players[winnerIdx];
  const humans=players.filter(p=>p.human).length;
  const result=mode==='bankruptcy' ? 'bankruptcy' : (winner?.human ? 'victory' : 'defeat');
  const money=players.map((p,i)=>`${p.name}:${p.money}`).join('|');
  const owned=players.map((p,i)=>{const s=playerStatsSummary(i);return `${p.name}:props=${s.owned};houses=${s.houses};hotels=${s.hotels};mortgaged=${s.mortgaged}`;}).join('|');
  const row=[end.toISOString(), matchStartedAt?new Date(matchStartedAt).toISOString():'', duration, activeBoardTheme, result, winner?.name||'', winner?.human?'human':'ai', turnCounter, players.length, humans, players.length-humans, rentIncome.reduce((s,v)=>s+(v||0),0), money, owned, parkingPot, players[0]?.diff||''];
  return row.map(csvEscape).join(',');
}
function appendMatchStats(winnerIdx, mode='normal'){
  if(matchStatsSaved) return;
  matchStatsSaved=true;
  try{
    const key='oligopoly.matchStatsCsv';
    const existing=localStorage.getItem(key)||'';
    const row=buildMatchStatsRow(winnerIdx,mode);
    localStorage.setItem(key, existing ? existing + '\n' + row : matchStatsCsvHeader() + '\n' + row);
  }catch(e){}
}
function downloadMatchStatsCsv(){
  try{
    const csv=localStorage.getItem('oligopoly.matchStatsCsv') || matchStatsCsvHeader() + '\n';
    const blob=new Blob([csv],{type:'text/csv;charset=utf-8'});
    const a=document.createElement('a');
    a.href=URL.createObjectURL(blob);
    a.download='oligopoly_stats.csv';
    document.body.appendChild(a);
    a.click();
    setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove();},0);
  }catch(e){}
}

function showEndGame(winnerIdx, mode='normal'){
  if(gameOver) return;
  gameOver=true;
  const bankruptcy=mode==='bankruptcy';
  appendMatchStats(winnerIdx,mode);
  const humanWon=!bankruptcy && !!players[winnerIdx]?.human;
  if(humanWon) playVictorySound(); else playDefeatSound();
  const m=document.getElementById('modal'), mt=document.getElementById('modalTitle'), tx=document.getElementById('modalText'), ac=document.getElementById('modalActions');
  mt.textContent='';
  tx.innerHTML=humanWon
    ? '<div class="final-state win"><div class="final-word">Victoria</div><p>Has dejado al resto fuera de juego. Pulsa para una nueva partida.</p></div>'
    : (bankruptcy
      ? '<div class="final-state lose"><div class="final-word">Bancarrota</div><p>Te has quedado fuera de la partida. Pulsa para volver a configurar.</p></div>'
      : '<div class="final-state lose"><div class="final-word">Derrota</div><p>Bancarrota. Pulsa para volver a configurar la partida.</p></div>');
  ac.innerHTML='';
  m.onclick=e=>{ if(e.target===m || e.target.closest('.final-state')) showSetup(); };
  m.classList.remove('hiding','win','lose','property-detail-modal');
  m.classList.add('show','end-modal',humanWon?'win':'lose');
}
function showBankruptcyNotice(idx,freedCount=0){
  const p=players[idx];
  if(!p) return;
  document.querySelector('.bankruptcy-toast')?.remove();
  document.querySelector('.bankruptcy-backdrop')?.remove();
  const shade=document.createElement('div');
  shade.className='bankruptcy-backdrop';
  const box=document.createElement('div');
  box.className='bankruptcy-toast';
  box.innerHTML=`<span>Bancarrota</span><b>${escapeHtml(p.name)}</b><small>${freedCount?`${freedCount} propiedades vuelven al mercado`:'Sin propiedades que liberar'}</small>`;
  document.body.appendChild(shade);
  document.body.appendChild(box);
  requestAnimationFrame(()=>{shade.classList.add('show');box.classList.add('show');});
  setTimeout(()=>{
    box.classList.remove('show');
    shade.classList.remove('show');
    box.classList.add('hiding');
    setTimeout(()=>{box.remove();shade.remove();},360);
  },4000);
}
function declareBankruptcy(idx){
  const p=players[idx];
  const creditor=lastDebtCreditor[idx];
  const overpaid=creditor!==null&&players[creditor]?Math.max(0,-(p.money||0)):0;
  if(overpaid)changeMoney(creditor,-overpaid);
  const freed=[];
  p.alive=false;
  p.money=0; moneyShown[idx]=0;
  p.luckyDice=0;
  if(idx===current) luckyDieArmed=false;
  tiles.forEach(t=>{
    if(t.owner===idx){
      freed.push(t.name);
      t.owner=null;
      t.houses=0;
      t.mortgaged=false;
    }
  });
  log(`<b>${p.name}</b> cae en bancarrota. ${freed.length?`Sus ${freed.length} propiedades vuelven al mercado.`:'No tenía propiedades que liberar.'}`);
  showBankruptcyNotice(idx,freed.length);
  debtLock=false;
  closeModal();
  render();
  const alive=players.map((pl,i)=>pl.alive?i:null).filter(x=>x!==null);if(!players[current]?.alive&&alive.length)current=nextAlive(current);
  if(p.human){ showEndGame(alive[0] ?? null,'bankruptcy'); return; }
  if(alive.length===1){ showEndGame(alive[0]); }
}
function autoResolveDebt(idx){
  let guard=0;
  while(players[idx].money<0 && guard++<80){
    const sellable=tiles.map((t,i)=>({t,i})).filter(o=>canSellBuilding(idx,o.i)).sort((a,b)=>(b.t.house||0)-(a.t.house||0))[0];
    if(sellable){ sellBuilding(idx,sellable.i); continue; }
    const mortgageable=tiles.map((t,i)=>({t,i,val:mortgageValue(t)})).filter(o=>canMortgageTile(idx,o.i)).sort((a,b)=>b.val-a.val)[0];
    if(mortgageable){ mortgageTile(idx,mortgageable.i); continue; }
    break;
  }
  if(players[idx].money<0) declareBankruptcy(idx);
}
function showDebtModal(idx){
  debtLock=true;
  const p=players[idx];
  const m=document.getElementById('modal'), mt=document.getElementById('modalTitle'), tx=document.getElementById('modalText'), ac=document.getElementById('modalActions');
  mt.textContent='Deuda: debes resolverla';
  const sellables=tiles.map((t,i)=>({t,i})).filter(o=>canSellBuilding(idx,o.i));
  const mortgages=tiles.map((t,i)=>({t,i})).filter(o=>canMortgageTile(idx,o.i));
  tx.innerHTML=`<p>Estás en negativo: <b>${p.money}€</b>. Debes vender casas/hoteles a mitad de su coste, hipotecar propiedades o declararte en bancarrota.</p>
    <div class="debt-actions">
      ${sellables.length?'<h4>Vender construcciones</h4>'+sellables.map(o=>`<div class="debt-row"><span>${o.t.name} · +${Math.floor(o.t.house/2)}€</span><button onclick="humanSellBuilding(${o.i})">Vender</button></div>`).join(''):''}
      ${mortgages.length?'<h4>Hipotecar</h4>'+mortgages.map(o=>`<div class="debt-row"><span>${o.t.name} · +${mortgageValue(o.t)}€</span><button onclick="humanMortgage(${o.i})">Hipotecar</button></div>`).join(''):''}
      ${(!sellables.length&&!mortgages.length)?'<p>No tienes activos suficientes para cubrir la deuda.</p>':''}
    </div>`;
  ac.innerHTML='';
  const b=document.createElement('button'); b.className='danger'; b.textContent='Declararme en bancarrota'; b.onclick=()=>declareBankruptcy(idx);
  ac.appendChild(b);
  m.classList.add('show');
}
function humanSellBuilding(tileIdx){ const idx=activeHumanIdx(); sellBuilding(idx,tileIdx); render(); ensureSolvent(idx); }
function humanMortgage(tileIdx){ const idx=activeHumanIdx(); mortgageTile(idx,tileIdx); render(); ensureSolvent(idx); }
function shouldShowHumanDebtModal(idx){
  return !!players[idx]?.human && idx===current && !gameOver && !auctionActive;
}
function ensureSolvent(idx){
  if(!players[idx] || !players[idx].alive) return false;
  if(players[idx].money>=0){
    if(players[idx].human && debtLock){ debtLock=false; closeModal(); log('Deuda resuelta. Puedes continuar.'); render(); showTurnActions(); }
    return true;
  }
  if(players[idx].human){
    if(shouldShowHumanDebtModal(idx)) showDebtModal(idx);
  } else {
    autoResolveDebt(idx);
  }
  return players[idx].money>=0;
}
function checkBankruptcies(){
  players.forEach((p,i)=>{
    if(!p.alive || p.money>=0) return;
    if(p.human && i!==current) return;
    ensureSolvent(i);
  });
  const alive=players.map((p,i)=>p.alive?i:null).filter(x=>x!==null);
  if(alive.length===1 && !gameOver){
    showEndGame(alive[0]);
  }
}

function ownsColorSet(idx,color){
  const group=tiles.filter(t=>t.color===color);
  return group.length && group.every(t=>t.owner===idx);
}
function canBuild(idx,tileIdx){
  const t=tiles[tileIdx], p=players[idx];
  if(!t || t.type!=='property' || t.owner!==idx || t.mortgaged || !ownsColorSet(idx,t.color) || t.houses>=5) return false;
  if(tiles.filter(x=>x.color===t.color).some(x=>x.mortgaged)) return false;
  if(p.money<t.house) return false;
  const group=tiles.filter(x=>x.color===t.color);
  const min=Math.min(...group.map(x=>x.houses||0));
  return (t.houses||0)===min;
}
function buildOn(tileIdx,idx=activeHumanIdx()){
  const t=tiles[tileIdx], p=players[idx];
  if(players[idx]?.human && (idx!==current || !rolled || busy || auctionActive || debtLock || gameOver)) return;
  if(!canBuild(idx,tileIdx)) return;
  changeMoney(idx,-t.house); t.houses=(t.houses||0)+1;
  log(`${p.name} construye en ${t.name}. Ahora tiene ${t.houses===5?'hotel':t.houses+' casa(s)'}.`);
  render();
}
function aiBuild(idx){
  const p=players[idx];
  if(!p.human && p.money>700){
    const mort=tiles.map((t,i)=>({t,i})).filter(o=>o.t.owner===idx&&o.t.mortgaged&&p.money>unmortgageCost(o.t)+350).sort((a,b)=>propTradeValue(idx,b.i)-propTradeValue(idx,a.i))[0];
    if(mort) unmortgageTile(idx,mort.i);
  }
  let built=true, guard=0;
  while(built && guard++<3){
    built=false;
    for(const color of Object.keys(COLORS)){
      if(!ownsColorSet(idx,color)) continue;
      const group=tiles.map((t,i)=>({t,i})).filter(o=>o.t.color===color).sort((a,b)=>(a.t.houses||0)-(b.t.houses||0));
      for(const o of group){
        const reserve=p.diff==='hard'?330:p.diff==='medium'?430:650;
        if(canBuild(idx,o.i) && p.money-o.t.house>reserve){
          changeMoney(idx,-o.t.house); o.t.houses=(o.t.houses||0)+1; built=true;
          log(`${p.name} construye en ${o.t.name}.`);
          break;
        }
      }
    }
  }
}


function ownedProps(idx){
  return tiles.map((t,i)=>({t,i})).filter(o=>isOwnable(o.t) && o.t.owner===idx);
}
function colorGroupHasBuildingsForTile(tileIdx){
  const t=tiles[tileIdx];
  return t?.type==='property' && tiles.some(x=>x.color===t.color && (x.houses||0)>0);
}
function canTradeTile(tileIdx){
  return isOwnable(tiles[tileIdx]) && !colorGroupHasBuildingsForTile(tileIdx);
}
function transferableProps(idx){
  return ownedProps(idx).filter(o=>canTradeTile(o.i));
}
function pairKey(a,b){ return [Math.min(a,b),Math.max(a,b)].join('-'); }
function canNegotiate(a,b){ return players[a]?.alive && players[b]?.alive; }
function activeTradePenaltiesFor(idx){
  return tradeBlocked.filter(b=>b.players.includes(idx) && (b.turns[idx]||0)>0).length;
}
function activeTradePenaltiesBetween(a,b){
  const key=pairKey(a,b);
  return tradeBlocked.filter(x=>x.key===key && x.players.some(p=>(x.turns[p]||0)>0)).length;
}
function blockTrade(a,b){
  if(!players[a] || !players[b]) return;
  if(activeTradePenaltiesBetween(a,b)>=3) return;
  const x=Math.min(a,b), y=Math.max(a,b);
  tradeBlocked.push({key:pairKey(a,b),players:[x,y],turns:{[x]:3,[y]:3}});
}
function resetTradeBlocksFor(idx){
  tradeBlocked.forEach(b=>{
    if(b.players.includes(idx)) b.turns[idx]=Math.max(0,(b.turns[idx]||0)-1);
  });
  tradeBlocked=tradeBlocked.filter(b=>b.players.some(p=>(b.turns[p]||0)>0));
}
function finishTradeConversation(result=false){
  if(tradeConversation && typeof tradeConversation.resolve==='function'){
    const r=tradeConversation.resolve;
    tradeConversation=null;
    r(result);
  }
}
function propTradeValue(forPlayerIdx, tileIdx){
  const t=tiles[tileIdx];
  if(!isOwnable(t)) return 0;
  let v=aiValuation(forPlayerIdx,tileIdx,false)*1.08;
  if(t.type==='property'){
    const same=tiles.filter(x=>x.color===t.color);
    const ownedByReceiver=same.filter(x=>x.owner===forPlayerIdx).length;
    const ownedByCurrentOwner=same.filter(x=>x.owner===t.owner).length;
    v += (t.houses||0)*(t.house||0)*0.65;
    if(ownedByReceiver===same.length-1) v += 110;
    if(ownedByCurrentOwner===same.length) v += Math.max(180,Math.round((t.price||0)*0.8));
    if(same.length===2) v += 15;
  }
  if(t.type==='station'){
    const n=tiles.filter(x=>x.type==='station'&&x.owner===forPlayerIdx).length;
    v += n*35;
  }
  if(t.type==='utility'){
    const n=tiles.filter(x=>x.type==='utility'&&x.owner===forPlayerIdx).length;
    v += n*25;
  }
  return Math.max(0,Math.round(v));
}

function playerNetWorth(idx){
  return (players[idx]?.money||0) + ((players[idx]?.luckyDice||0)*LUCKY_DIE_VALUE) + tiles.reduce((s,t)=>{
    if(t.owner!==idx) return s;
    const base=(t.price||0)-(t.mortgaged?unmortgageCost(t):0);
    return s+base+((t.houses||0)*(t.house||0));
  },0);
}
function passivePotential(idx,tileIdx){
  const t=tiles[tileIdx];
  if(!isOwnable(t)) return 0;
  if(t.type==='property'){
    const g=tiles.filter(x=>x.color===t.color);
    const have=g.filter(x=>x.owner===idx).length;
    let score=80*have;
    if(have===g.length-1) score+=280;
    if(have===g.length) score+=180;
    score += (t.rent?.[0]||0)*12 + (t.house||0)*0.15;
    return score;
  }
  if(t.type==='station') return 60+tiles.filter(x=>x.type==='station'&&x.owner===idx).length*110;
  if(t.type==='utility') return 45+tiles.filter(x=>x.type==='utility'&&x.owner===idx).length*70;
  return 0;
}
function offerSignature(offer){
  return [offer.from,offer.to,[...(offer.giveProps||[])].sort((a,b)=>a-b).join('.'),[...(offer.askProps||[])].sort((a,b)=>a-b).join('.'),Math.round((offer.giveMoney||0)/10)*10,Math.round((offer.askMoney||0)/10)*10,offer.giveLuckyDice||0,offer.askLuckyDice||0].join('|');
}

function tradeValueFor(receiverIdx, propIds, money, luckyDice=0){
  let total=Number(money)||0;
  (propIds||[]).forEach(id=>total+=propTradeValue(receiverIdx, Number(id)));
  total += (Number(luckyDice)||0)*LUCKY_DIE_VALUE;
  return Math.round(total);
}
function offerValues(offer){
  return {
    toReceiver: tradeValueFor(offer.to, offer.giveProps, offer.giveMoney, offer.giveLuckyDice),
    toSender: tradeValueFor(offer.from, offer.askProps, offer.askMoney, offer.askLuckyDice)
  };
}
function ownerAfterOffer(offer,tileIdx){
  if(offer.giveProps.includes(tileIdx)) return offer.to;
  if(offer.askProps.includes(tileIdx)) return offer.from;
  return tiles[tileIdx]?.owner;
}
function completedColorsAfterOffer(offer,idx){
  const touched=new Set([...offer.giveProps,...offer.askProps].map(id=>tiles[id]).filter(t=>t?.type==='property').map(t=>t.color));
  return [...touched].filter(color=>{
    const group=tiles.map((t,i)=>({t,i})).filter(o=>o.t.color===color);
    return group.length && group.every(o=>ownerAfterOffer(offer,o.i)===idx);
  });
}
function selectedTradeProps(prefix){
  return [...document.querySelectorAll(`input[name="${prefix}"]:checked`)].map(x=>Number(x.value));
}
function luckyDiceTradeText(count){
  count=Number(count)||0;
  if(count<=0) return '';
  return `${count} dado${count===1?'':'s'} de la suerte`;
}
function offerSummary(offer){
  const giveNames=[...(offer.giveProps||[]).map(i=>tiles[i].name),luckyDiceTradeText(offer.giveLuckyDice)].filter(Boolean).join(', ') || 'nada';
  const askNames=[...(offer.askProps||[]).map(i=>tiles[i].name),luckyDiceTradeText(offer.askLuckyDice)].filter(Boolean).join(', ') || 'nada';
  return `<b>${players[offer.from].name}</b> ofrece: ${giveNames}${offer.giveMoney?` + ${offer.giveMoney}€`:''}<br>
  <b>${players[offer.from].name}</b> pide: ${askNames}${offer.askMoney?` + ${offer.askMoney}€`:''}`;
}
function tradeVisualNameHTML(idx){
  return `<span class="trade-viz-name"><span class="trade-viz-token p${idx}"></span>${escapeHtml(players[idx]?.name||'Jugador')}</span>`;
}
function tradeVisualCardHTML(tileIdx){
  const t=tiles[tileIdx];
  if(!t) return '';
  return `<div class="trade-viz-item trade-viz-card" style="--bar:${tileCardBarColor(t)}"><span></span><b>${escapeHtml(t.name)}</b><small>${t.price||0}€</small></div>`;
}
function tradeVisualMoneyHTML(amount){
  return amount>0 ? `<div class="trade-viz-item trade-viz-money">+${amount}€</div>` : '';
}
function tradeVisualLuckyDiceHTML(count){
  const n=Math.max(0,Math.min(MAX_LUCKY_DICE,Number(count)||0));
  return Array.from({length:n},()=>`<div class="trade-viz-item trade-viz-lucky" title="Dado de la suerte">${luckyDiePipsHTML(6)}<small>Dado suerte</small></div>`).join('');
}
function tradeVisualSideHTML(idx, props, money, side, luckyDice=0){
  const cards=(props||[]).map(tradeVisualCardHTML).join('') + tradeVisualLuckyDiceHTML(luckyDice);
  const moneyHTML=tradeVisualMoneyHTML(money);
  return `<div class="trade-viz-side ${side}" data-side="${side}">
    <div class="trade-viz-player">${tradeVisualNameHTML(idx)}</div>
    <div class="trade-viz-stack ${moneyHTML?'has-money':''}">
      <div class="trade-viz-cards">${cards || (!moneyHTML?'<div class="trade-viz-empty">Sin cesiones</div>':'')}</div>
      ${moneyHTML?`<div class="trade-viz-money-slot">${moneyHTML}</div>`:''}
    </div>
  </div>`;
}
function tradeVisualTitleHTML(prefix,a,b=null){
  return b===null ? `${prefix} ${tradeVisualNameHTML(a)}` : `${prefix} ${tradeVisualNameHTML(a)} e ${tradeVisualNameHTML(b)}`;
}
function tradeVisualHTML(offer,title){
  return `<div class="trade-viz-shell">
    <div class="trade-viz-title">${title}</div>
    <div class="trade-viz-board">
      ${tradeVisualSideHTML(offer.from,offer.giveProps,offer.giveMoney,'from',offer.giveLuckyDice)}
      <div class="trade-viz-arrow">↔</div>
      ${tradeVisualSideHTML(offer.to,offer.askProps,offer.askMoney,'to',offer.askLuckyDice)}
    </div>
  </div>`;
}
function animateTradeVisual(root=document){
  const shell=root.querySelector?.('.trade-viz-shell') || document.querySelector('.trade-viz-shell');
  if(!shell) return;
  const from=shell.querySelector('.trade-viz-side.from .trade-viz-stack');
  const to=shell.querySelector('.trade-viz-side.to .trade-viz-stack');
  if(from && to){
    const fromItems=[...from.querySelectorAll('.trade-viz-item')];
    const toItems=[...to.querySelectorAll('.trade-viz-item')];
    const setSwapToPoint=(item,x,y)=>{
      const r=item.getBoundingClientRect();
      const dx=x-(r.left+r.width/2);
      const dy=y-(r.top+r.height/2);
      item.style.setProperty('--swap-x', dx+'px');
      item.style.setProperty('--swap-y', dy+'px');
    };
    const stackSlots=(stack,items)=>{
      const r=stack.getBoundingClientRect();
      if(!items.length) return [];
      const moneyItems=items.filter(item=>item.classList.contains('trade-viz-money'));
      const cardItems=items.filter(item=>!item.classList.contains('trade-viz-money'));
      const moneyW=moneyItems.length?Math.min(150,Math.max(112,r.width*.32)):0;
      const cardW=Math.max(80,r.width-(moneyW?moneyW+12:0));
      const cols=Math.min(cardItems.length,2);
      const rows=Math.ceil(cardItems.length/Math.max(1,cols));
      const xGap=Math.min(162,Math.max(92,cardW/Math.max(1,cols)));
      const yGap=190;
      const slots=new Map();
      cardItems.forEach((item,i)=>{
        const row=Math.floor(i/cols);
        const col=i%cols;
        const usedCols=(row===rows-1 && cardItems.length%cols) ? cardItems.length%cols : cols;
        const x=r.left+cardW/2+(col-(usedCols-1)/2)*xGap;
        const y=r.top+r.height/2+(row-(rows-1)/2)*yGap;
        slots.set(item,{x,y});
      });
      moneyItems.forEach((item,i)=>{
        const x=r.left+r.width-moneyW/2;
        const y=r.top+r.height/2+(i-(moneyItems.length-1)/2)*70;
        slots.set(item,{x,y});
      });
      return items.map(item=>slots.get(item)||{x:r.left+r.width/2,y:r.top+r.height/2});
    };
    const fromTargets=stackSlots(to,fromItems);
    const toTargets=stackSlots(from,toItems);
    fromItems.forEach((item,i)=>setSwapToPoint(item,fromTargets[i]?.x||0,fromTargets[i]?.y||0));
    toItems.forEach((item,i)=>setSwapToPoint(item,toTargets[i]?.x||0,toTargets[i]?.y||0));
  }
  shell.classList.remove('exchange-animate');
  void shell.offsetWidth;
  shell.classList.add('exchange-animate');
}
function showAITradeSummary(offer,label='Intercambio IA'){
  return new Promise(resolve=>{
  document.querySelector('.ai-trade-toast')?.remove();
  document.querySelector('.ai-trade-backdrop')?.remove();
  const shade=document.createElement('div');
  shade.className='ai-trade-backdrop';
  const box=document.createElement('div');
  box.className='ai-trade-toast trade-visual-toast';
  box.innerHTML=tradeVisualHTML(offer,tradeVisualTitleHTML('Intercambio entre',offer.from,offer.to));
  document.body.appendChild(shade);
  document.body.appendChild(box);
  requestAnimationFrame(()=>{
    shade.classList.add('show');
    box.classList.add('show');
    setTimeout(()=>animateTradeVisual(box),1050);
  });
  setTimeout(()=>{
    box.classList.remove('show');
    shade.classList.remove('show');
    box.classList.add('hiding');
    setTimeout(()=>{box.remove();shade.remove();resolve();},520);
  },3900);
  });
}
function validateOfferOwnership(offer){
  offer.giveProps=offer.giveProps||[];
  offer.askProps=offer.askProps||[];
  if(offer.giveMoney>players[offer.from].money) return `${players[offer.from].name} no tiene tanto dinero.`;
  if(offer.askMoney>players[offer.to].money) return `${players[offer.to].name} no tiene tanto dinero.`;
  const giveLucky=Number(offer.giveLuckyDice)||0;
  const askLucky=Number(offer.askLuckyDice)||0;
  if(giveLucky>(players[offer.from].luckyDice||0)) return `${players[offer.from].name} no tiene tantos dados de la suerte.`;
  if(askLucky>(players[offer.to].luckyDice||0)) return `${players[offer.to].name} no tiene tantos dados de la suerte.`;
  if((players[offer.to].luckyDice||0)-askLucky+giveLucky>MAX_LUCKY_DICE) return `${players[offer.to].name} no puede acumular mas de ${MAX_LUCKY_DICE} dados de la suerte.`;
  if((players[offer.from].luckyDice||0)-giveLucky+askLucky>MAX_LUCKY_DICE) return `${players[offer.from].name} no puede acumular mas de ${MAX_LUCKY_DICE} dados de la suerte.`;
  if(offer.giveProps.some(id=>tiles[id].owner!==offer.from)) return 'Una propiedad ofrecida ya no pertenece a quien la ofrece.';
  if(offer.askProps.some(id=>tiles[id].owner!==offer.to)) return 'Una propiedad pedida ya no pertenece a quien la tiene.';
  const blocked=[...offer.giveProps,...offer.askProps].find(id=>colorGroupHasBuildingsForTile(Number(id)));
  if(blocked!==undefined) return `No se puede intercambiar ${tiles[blocked].name}: antes vende todas las casas/hoteles de ese grupo de color.`;
  return null;
}
function aiThreshold(idx){
  const d=players[idx].diff;
  return d==='easy'?0.88:d==='hard'?1.18:1.04;
}

function evaluateOffer(offer){
  const invalid=validateOfferOwnership(offer);
  if(invalid) return {ok:false,html:invalid};
  const {toReceiver,toSender}=offerValues(offer);
  if(toReceiver<=0 || toSender<=0) return {ok:false,html:`Oferta inválida: ambos lados deben entregar algo de valor.<br>Recibe ${players[offer.to].name}: <b>${toReceiver}€</b> · Recibe ${players[offer.from].name}: <b>${toSender}€</b>`};
  const ratio=toReceiver/toSender;
  if(ratio<0.45 || ratio>2.20) return {ok:false,html:`Oferta demasiado desequilibrada; parece regalo o abuso.<br>Recibe ${players[offer.to].name}: <b>${toReceiver}€</b> · Recibe ${players[offer.from].name}: <b>${toSender}€</b>`};
  let receiverNeed=aiThreshold(offer.to);
  const receiver=players[offer.to], sender=players[offer.from];
  const receiverCashBefore=receiver.money;
  const receiverCashAfter=receiver.money + offer.giveMoney - offer.askMoney;
  const senderCashAfter=sender.money - offer.giveMoney + offer.askMoney;
  const receiverWorth=Math.max(1,playerNetWorth(offer.to));
  const cashRatio=receiverCashBefore/receiverWorth;
  if(receiverCashAfter<180) receiverNeed += 0.28;
  if(receiverCashAfter<350) receiverNeed += 0.12;
  if(offer.giveMoney>0 && receiverCashBefore<260) receiverNeed -= 0.18;
  if(offer.giveMoney>0 && cashRatio<0.18) receiverNeed -= 0.12;
  if(offer.giveMoney>0 && receiverCashBefore>900) receiverNeed += 0.10;
  if(offer.giveMoney>0 && cashRatio>0.48) receiverNeed += 0.10;
  if(senderCashAfter>receiverCashAfter+600) receiverNeed += 0.10;
  const receiverCompletes=completedColorsAfterOffer(offer,offer.to);
  const senderCompletes=completedColorsAfterOffer(offer,offer.from);
  const mutualCompletion=receiverCompletes.length>0 && senderCompletes.length>0;
  // Si el trato entrega grupo completo o posición estratégica al rival, exigir prima.
  const penalizedColors=new Set();
  const brokenReceiverColors=new Set();
  for(const id of offer.askProps){
    const t=tiles[id];
    if(t.type==='property'){
      if(penalizedColors.has(t.color)) continue;
      penalizedColors.add(t.color);
      const g=tiles.map((x,i)=>({t:x,i})).filter(o=>o.t.color===t.color);
      const senderHas=g.filter(o=>o.t.owner===offer.from).length;
      const receiverHadComplete=g.length && g.every(o=>o.t.owner===offer.to);
      const receiverKeepsComplete=g.length && g.every(o=>ownerAfterOffer(offer,o.i)===offer.to);
      if(receiverHadComplete && !receiverKeepsComplete) brokenReceiverColors.add(t.color);
      if(senderHas===g.length-1){
        let penalty=receiver.diff==='hard'?0.38:receiver.diff==='medium'?0.26:0.14;
        if(mutualCompletion) penalty*=0.18;
        else if(receiverCompletes.length) penalty*=0.55;
        receiverNeed += penalty;
      }
    }
  }
  if(brokenReceiverColors.size){
    let breakPenalty=(receiver.diff==='hard'?0.42:receiver.diff==='medium'?0.32:0.22)*brokenReceiverColors.size;
    if(mutualCompletion) breakPenalty*=0.62;
    else if(receiverCompletes.length) breakPenalty*=0.75;
    receiverNeed += breakPenalty;
  }
  // Si recibe potencial de crecimiento pasivo, baja algo la exigencia.
  const incomingPassive=offer.giveProps.reduce((s,id)=>s+passivePotential(offer.to,id),0);
  if(incomingPassive>350) receiverNeed -= 0.10;
  const strategicGap=Math.abs(toReceiver-toSender);
  const mutualBalanced=mutualCompletion && strategicGap<=Math.max(140,Math.min(toReceiver,toSender)*0.35);
  if(mutualCompletion) receiverNeed-=0.12;
  if(mutualBalanced) receiverNeed=Math.min(receiverNeed,0.98);
  const receiverNeedCap=brokenReceiverColors.size ? 1.58 : 1.30;
  receiverNeed=Math.max(0.85,Math.min(receiverNeedCap,receiverNeed));
  const margin=Math.round(toReceiver - toSender*receiverNeed);
  const acceptThreshold=mutualBalanced ? (receiver.diff==='hard'?-20:receiver.diff==='medium'?-45:-70) : (receiver.diff==='hard'?35:receiver.diff==='medium'?5:-35);
  return {
    ok:true,
    accept: players[offer.to].human ? null : margin >= acceptThreshold,
    toReceiver,toSender,margin,receiverNeed,
    html:`<div class="trade-eval ${margin>=0?'positive':'negative'}">
      <div class="trade-eval-card"><span>Valor para ${escapeHtml(players[offer.to].name)}</span><b>${toReceiver}€</b></div>
      <div class="trade-eval-card"><span>Valor cedido</span><b>${toSender}€</b></div>
      <div class="trade-eval-verdict">${players[offer.to].human?`Decide ${escapeHtml(players[offer.to].name)}.`:(margin>=0?`Puede aceptar · margen +${margin}€`:`Probable rechazo · faltan ${Math.abs(margin)}€`)}</div>
    </div>`
  };
}


function openTradeModal(targetIdx=null, forceHuman=false){
  const traderIdx=forceHuman && tradeConversation?.from!=null ? tradeConversation.from : current;
  if(!forceHuman && (!players[traderIdx]?.human || !rolled || busy || auctionActive || debtLock || gameOver)) return;
  hideTurnActions();
  selectedTradeFrom=traderIdx;
  const opponents=players.map((p,i)=>({p,i})).filter(o=>o.i!==traderIdx && o.p.alive && canNegotiate(traderIdx,o.i) && (targetIdx===null || o.i===targetIdx));
  const m=document.getElementById('modal'), mt=document.getElementById('modalTitle'), tx=document.getElementById('modalText'), ac=document.getElementById('modalActions');
  m.classList.add('trade-modal');
  mt.textContent='Negociar intercambio';
  if(!opponents.length){
    tx.innerHTML='<p>No hay jugadores disponibles para negociar ahora.</p>';
    ac.innerHTML='';
    const b=document.createElement('button'); b.textContent='Cerrar'; b.onclick=()=>{closeModal(); finishTradeConversation(false); if(players[current]?.human) showTurnActions();}; ac.appendChild(b);
    m.classList.add('show');
    return;
  }
  selectedTradeTarget=opponents[0].i;
  tx.innerHTML=`<p>Elige rival y prepara una oferta. Si se rechaza sin contraoferta, no se podrá insistir hasta el siguiente turno de este jugador.</p>
    <div id="tradeTargets" class="trade-targets">${opponents.map(o=>`<button class="trade-target ${o.i===selectedTradeTarget?'active':''}" onclick="setTradeTarget(${o.i})"><span class="swatch" style="background:${PLAYER_COLORS[o.i]}"></span>${o.p.name}</button>`).join('')}</div>
    <div id="tradeBody"></div>
    <div id="tradeResult" class="trade-result">Configura una oferta.</div>`;
  ac.innerHTML='';
  const send=document.createElement('button'); send.className='primary'; send.textContent='Enviar oferta'; send.onclick=submitTradeOffer;
  const cancel=document.createElement('button'); cancel.textContent='Cerrar'; cancel.onclick=()=>{ if(forceHuman && targetIdx!==null) blockTrade(traderIdx,targetIdx); closeModal(); finishTradeConversation(false); if(players[current]?.human) showTurnActions();};
  ac.appendChild(send); ac.appendChild(cancel);
  m.classList.add('show');
  renderTradeBody();
}
function setTradeTarget(idx){
  selectedTradeTarget=idx;
  document.querySelectorAll('.trade-target').forEach(b=>b.classList.remove('active'));
  const buttons=[...document.querySelectorAll('.trade-target')];
  const btn=buttons.find(b=>b.getAttribute('onclick')===`setTradeTarget(${idx})`);
  if(btn) btn.classList.add('active');
  renderTradeBody();
}
function renderTradeBody(){
  const fromIdx=selectedTradeFrom;
  const aiIdx=selectedTradeTarget;
  const your=sortedPropsByQuality(ownedProps(fromIdx),fromIdx);
  const theirs=sortedPropsByQuality(ownedProps(aiIdx),fromIdx);
  const body=document.getElementById('tradeBody');
  body.innerHTML=`<div class="trade-grid">
    <div class="trade-col">
      <h4>Ofreces</h4>
      <div class="trade-card-list">${your.length?your.map(o=>tradeCheck('giveProps',o,aiIdx)).join(''):'<span class="small">No tienes propiedades.</span>'}</div>
      ${luckyDiceTradeControl('giveLuckyDice',players[fromIdx].luckyDice||0)}
      <input id="giveMoney" class="trade-money" type="number" min="0" max="${players[fromIdx].money}" step="10" placeholder="Dinero que das"/>
    </div>
    <div class="trade-col">
      <h4>Pides</h4>
      <div class="trade-card-list">${theirs.length?theirs.map(o=>tradeCheck('askProps',o,fromIdx)).join(''):'<span class="small">Este jugador no tiene propiedades.</span>'}</div>
      ${luckyDiceTradeControl('askLuckyDice',players[aiIdx].luckyDice||0)}
      <input id="askMoney" class="trade-money" type="number" min="0" max="${players[aiIdx].money}" step="10" placeholder="Dinero que pides"/>
    </div>
  </div>`;
  [...body.querySelectorAll('input,select')].forEach(x=>{x.oninput=updateTradePreview;x.onchange=updateTradePreview;});
  updateTradePreview();
}
function luckyDiceTradeControl(id,count){
  count=Math.max(0,Math.min(MAX_LUCKY_DICE,Number(count)||0));
  if(!count) return '';
  const options=Array.from({length:count+1},(_,i)=>`<option value="${i}">${i}</option>`).join('');
  return `<label class="trade-lucky-row"><span>Dado de la suerte</span><select id="${id}">${options}</select></label>`;
}
function tradeCheck(name,o,receiverIdx){
  const c=tileCardBarColor(o.t);
  const blocked=!canTradeTile(o.i);
  return `<label class="trade-card ${blocked?'disabled':''}">
    <input type="checkbox" name="${name}" value="${o.i}" ${blocked?'disabled':''}>
    <div class="mini-bar" style="background:${c}"></div>
    <div class="mini-body">
      <div class="mini-name">${escapeHtml(o.t.name)}</div>
      <div class="mini-yield">${o.t.price||0}€</div>
      ${blocked?'<div class="small">Vende casas del grupo</div>':(o.t.mortgaged?'<div class="small">Hipotecada</div>':'')}
    </div>
  </label>`;
}
function getTradeOffer(){
  const aiIdx=selectedTradeTarget;
  return {
    from:selectedTradeFrom,to:aiIdx,
    giveProps:selectedTradeProps('giveProps'),
    askProps:selectedTradeProps('askProps'),
    giveMoney:Math.max(0, Number(document.getElementById('giveMoney')?.value)||0),
    askMoney:Math.max(0, Number(document.getElementById('askMoney')?.value)||0),
    giveLuckyDice:Math.max(0, Number(document.getElementById('giveLuckyDice')?.value)||0),
    askLuckyDice:Math.max(0, Number(document.getElementById('askLuckyDice')?.value)||0)
  };
}
function updateTradePreview(){
  const r=document.getElementById('tradeResult');
  if(!r) return;
  const offer=getTradeOffer();
  const ev=evaluateOffer(offer);
  r.innerHTML=ev.html;
}
function submitTradeOffer(){
  const offer=getTradeOffer();
  const ev=evaluateOffer(offer);
  const r=document.getElementById('tradeResult');
  if(!ev.ok){ r.innerHTML=ev.html; return; }
  if(players[offer.to]?.human){
    r.innerHTML=`<b>Oferta para humano local:</b><br>${offerSummary(offer)}<br><br>${ev.html}`;
    const ac=document.getElementById('modalActions'); ac.innerHTML='';
    const accept=document.createElement('button'); accept.className='good'; accept.textContent='Aceptar';
    accept.onclick=()=>{executeOffer(offer);log(`<b>Intercambio:</b> ${players[offer.from].name} y ${players[offer.to].name} llegan a un trato.`);render();closeModal();finishTradeConversation(true);showTurnActions();};
    const reject=document.createElement('button'); reject.className='danger'; reject.textContent='Rechazar';
    reject.onclick=()=>{blockTrade(offer.from,offer.to);rejectedOfferMemory.add(offerSignature(offer));log(`${players[offer.to].name} rechaza la oferta de ${players[offer.from].name}.`);closeModal();finishTradeConversation(false);showTurnActions();};
    ac.appendChild(accept); ac.appendChild(reject);
    return;
  }
  const ai=players[offer.to];
  const jitter = ai.diff==='easy'?rand(-70,35):ai.diff==='hard'?rand(0,95):rand(-25,55);
  const accepted = ev.accept && (ev.toReceiver + jitter >= ev.toSender*aiThreshold(offer.to));
  if(accepted){
    executeOffer(offer);
    r.innerHTML=`<b>${ai.name} acepta.</b> Intercambio realizado.`;
    log(`<b>Intercambio:</b> ${players[offer.from].name} y ${ai.name} cierran un trato.`);
    render();
    setTimeout(()=>{closeModal();finishTradeConversation(true);showTurnActions();},2100);
    return;
  }
  const counter=generateAICounterOffer(offer);
  if(counter){
    const cev=evaluateOffer(counter);
    r.innerHTML=`${ai.name} rechaza, pero manda una contraoferta:<br><br>${offerSummary(counter)}<br><br>${cev.html}`;
    const ac=document.getElementById('modalActions'); ac.innerHTML='';
    const accept=document.createElement('button'); accept.className='good'; accept.textContent='Aceptar contraoferta'; accept.onclick=()=>{executeOffer(counter);log(`<b>Contraoferta aceptada:</b> trato con ${ai.name}.`);render();closeModal();finishTradeConversation(true);showTurnActions();};
    const reject=document.createElement('button'); reject.className='danger'; reject.textContent='Rechazar'; reject.onclick=()=>{blockTrade(offer.from,offer.to);rejectedOfferMemory.add(offerSignature(counter));log(`${players[offer.from].name} rechaza la contraoferta de ${ai.name}.`);closeModal();finishTradeConversation(false);showTurnActions();};
    ac.appendChild(accept); ac.appendChild(reject);
  } else {
    blockTrade(offer.from,offer.to);
    rejectedOfferMemory.add(offerSignature(offer));
    r.innerHTML=`${ai.name} rechaza la oferta y no propone contraoferta.<br><span class="small">No podrás negociar con este jugador hasta el siguiente turno.</span>`;
    log(`${ai.name} rechaza una propuesta de intercambio.`);
    finishTradeConversation(false);
  }
}
function generateAICounterOffer(offer){
  const ev=evaluateOffer(offer);
  if(!ev.ok) return null;
  const needed=Math.ceil((ev.toSender*aiThreshold(offer.to)-ev.toReceiver+30)/10)*10;
  if(needed<=0) return null;
  const counter=JSON.parse(JSON.stringify(offer));
  if(players[offer.from].money-offer.giveMoney >= needed){
    counter.giveMoney += needed;
    return counter;
  }
  if(counter.askMoney>=needed){
    counter.askMoney -= needed;
    return counter;
  }
  if(counter.askProps.length>1){
    counter.askProps.pop();
    return counter;
  }
  return null;
}
function executeOffer(offer){
  offer.giveProps=(offer.giveProps||[]);
  offer.askProps=(offer.askProps||[]);
  offer.giveProps.forEach(id=>{tiles[id].owner=offer.to; newlyOwnedTile=id;});
  offer.askProps.forEach(id=>{tiles[id].owner=offer.from; newlyOwnedTile=id;});
  const giveLucky=Math.max(0,Number(offer.giveLuckyDice)||0);
  const askLucky=Math.max(0,Number(offer.askLuckyDice)||0);
  players[offer.from].luckyDice=Math.max(0,Math.min(MAX_LUCKY_DICE,(players[offer.from].luckyDice||0)-giveLucky+askLucky));
  players[offer.to].luckyDice=Math.max(0,Math.min(MAX_LUCKY_DICE,(players[offer.to].luckyDice||0)+giveLucky-askLucky));
  luckyDieArmed=false; luckyDieSwapPending=false;
  setTimeout(()=>{newlyOwnedTile=null;render();},520);
  changeMoney(offer.from,-offer.giveMoney);
  changeMoney(offer.to,offer.giveMoney);
  changeMoney(offer.to,-offer.askMoney);
  changeMoney(offer.from,offer.askMoney);
}

function generateSmartOffer(from,to){
  if(!canNegotiate(from,to)) return null;
  const fromProps=transferableProps(from), toProps=transferableProps(to);
  if(!toProps.length) return null;
  const fromWorth=playerNetWorth(from), toWorth=playerNetWorth(to);
  const diff=players[from].diff;
  const aggression=diff==='hard'?1.06:diff==='medium'?0.96:0.84;
  const candidates=toProps.map(o=>{
    const t=o.t;
    let want=propTradeValue(from,o.i);
    let danger=propTradeValue(to,o.i)*0.35;
    if(t.type==='property'){
      const g=tiles.filter(x=>x.color===t.color);
      const fromHas=g.filter(x=>x.owner===from).length;
      const toHas=g.filter(x=>x.owner===to).length;
      if(fromHas===g.length-1) want+=250;
      if(toHas===g.length) danger+=180;
    }
    if(toWorth<fromWorth-500) danger+=120;
    return {id:o.i,score:want-danger,want,danger};
  }).sort((a,b)=>b.score-a.score);
  for(const ask of candidates.slice(0,4)){
    if(ask.score<70 && diff!=='hard') continue;
    let giveProps=[];
    let giveMoney=Math.ceil((ask.want*aggression)/10)*10;
    const useful=fromProps.map(o=>({id:o.i,val:propTradeValue(to,o.i),self:propTradeValue(from,o.i)}))
      .filter(x=>x.val>x.self*.75)
      .sort((a,b)=>(b.val-b.self)-(a.val-a.self));
    const propChance=diff==='hard'?0.70:diff==='medium'?0.50:0.30;
    if(useful[0] && useful[0].val>140 && Math.random()<propChance){
      giveProps.push(useful[0].id);
      giveMoney=Math.max(0,giveMoney-Math.floor(useful[0].val*.90/10)*10);
    }
    if(useful[1] && giveMoney>220 && diff!=='easy' && Math.random()<0.28){
      giveProps.push(useful[1].id);
      giveMoney=Math.max(0,giveMoney-Math.floor(useful[1].val*.70/10)*10);
    }
    const reserve=diff==='hard'?220:diff==='medium'?330:470;
    giveMoney=Math.min(giveMoney, Math.max(0,players[from].money-reserve));
    let giveLuckyDice=0;
    if((players[from].luckyDice||0)>0 && (players[to].luckyDice||0)<MAX_LUCKY_DICE && giveMoney>LUCKY_DIE_VALUE+40 && Math.random()<(diff==='hard'?0.30:diff==='medium'?0.20:0.10)){
      giveLuckyDice=1;
      giveMoney=Math.max(0,giveMoney-LUCKY_DIE_VALUE);
    }
    if(giveMoney<20 && !giveProps.length && !giveLuckyDice) continue;
    const offer={from,to,giveProps,askProps:[ask.id],giveMoney,askMoney:0,giveLuckyDice,askLuckyDice:0};
    if(rejectedOfferMemory.has(offerSignature(offer))){
      if(players[from].money-giveMoney>reserve+80) offer.giveMoney+=80;
      else continue;
    }
    const ev=evaluateOffer(offer);
    if(ev.ok && (ev.accept || (players[to]?.human && diff!=='easy') || diff==='hard')) return offer;
  }
  return null;
}

async function maybeAITrade(idx){
  const p=players[idx];
  if(!p || p.human || !p.alive || gameOver) return;
  const owned=ownedProps(idx).length;
  // Más activa: no siempre, pero sí visible. Baja si muchos rechazos activos.
  const activeBlocks=activeTradePenaltiesFor(idx);
  let chance=(p.diff==='hard'?0.40:p.diff==='medium'?0.30:0.20) + Math.min(.22, owned*.035) - activeBlocks*.08;
  chance=Math.max(.10, Math.min(.70,chance));
  if(Math.random()>chance) return;
  let targets=players.map((q,i)=>i).filter(i=>i!==idx && players[i].alive && canNegotiate(idx,i));
  if(!targets.length) return;
  // Que a veces prioricen al humano para que se vea el sistema.
  const humans=targets.filter(i=>players[i].human);
  if(humans.length && Math.random()<0.55) {
    const h=humans[rand(0,humans.length-1)];
    targets=[h,...targets.filter(x=>x!==h)];
  }
  let best=null, bestScore=-Infinity;
  for(const t of targets){
    const o=generateSmartOffer(idx,t);
    if(!o) continue;
    const ev=evaluateOffer(o);
    const score=(ev.toSender||0)-(ev.toReceiver||0)*0.12 + (players[t].human?35:0) + Math.random()*70;
    if(score>bestScore){best=o;bestScore=score;}
  }
  if(!best) return;
  if(players[best.to]?.human){
    await showIncomingOffer(best);
  } else {
    await resolveAITrade(best);
  }
}

async function resolveAITrade(offer){
  const ev=evaluateOffer(offer);
  const receiver=players[offer.to];
  if(ev.ok && ev.accept){
    executeOffer(offer);
    log(`<b>Intercambio IA:</b> ${players[offer.from].name} y ${players[offer.to].name} comercian.`);
    await showAITradeSummary(offer,'Intercambio IA');
    return true;
  }
  const counter=generateAICounterOffer({from:offer.from,to:offer.to,giveProps:offer.giveProps,askProps:offer.askProps,giveMoney:offer.giveMoney,askMoney:offer.askMoney,giveLuckyDice:offer.giveLuckyDice||0,askLuckyDice:offer.askLuckyDice||0});
  if(counter && evaluateOffer(counter).accept){
    executeOffer(counter);
    log(`<b>Contraoferta IA:</b> ${players[offer.from].name} y ${players[offer.to].name} llegan a un trato.`);
    await showAITradeSummary(counter,'Contraoferta IA');
    return true;
  }
  blockTrade(offer.from,offer.to);
  rejectedOfferMemory.add(offerSignature(offer));
  log(`${players[offer.to].name} rechaza negociar con ${players[offer.from].name}.`);
  return false;
}
function showIncomingOffer(offer){
  return new Promise(resolve=>{
    const m=document.getElementById('modal'), mt=document.getElementById('modalTitle'), tx=document.getElementById('modalText'), ac=document.getElementById('modalActions');
    mt.textContent='';
    evaluateOffer(offer);
    tx.innerHTML=tradeVisualHTML(offer,tradeVisualTitleHTML('Oferta de',offer.from));
    ac.innerHTML='';
    const accept=document.createElement('button'); accept.className='good'; accept.textContent='Aceptar'; accept.onclick=()=>{
      animateTradeVisual(m);
      setTimeout(()=>{executeOffer(offer);log(`<b>Aceptas oferta:</b> trato con ${players[offer.from].name}.`);closeModal();render();resolve(true);},980);
    };
    const counter=document.createElement('button'); counter.className='primary'; counter.textContent='Mandar contraoferta'; counter.onclick=()=>{closeModal();tradeConversation={resolve,from:offer.to,to:offer.from};openTradeModal(offer.from,true);};
    const reject=document.createElement('button'); reject.className='danger'; reject.textContent='Rechazar'; reject.onclick=()=>{blockTrade(offer.to,offer.from);rejectedOfferMemory.add(offerSignature(offer));log(`${players[offer.to].name} rechaza la oferta de ${players[offer.from].name}.`);closeModal();render();resolve(false);};
    ac.appendChild(accept); ac.appendChild(counter); ac.appendChild(reject);
    m.classList.add('show','trade-visual-modal');
  });
}

function clockwiseAliveOrder(){
  return CLOCKWISE_PLAYER_ORDER.filter(i=>players[i]?.alive);
}
function nextAlive(start){
  const order=clockwiseAliveOrder();
  if(!order.length) return start;
  const pos=order.indexOf(start);
  if(pos<0) return order[0];
  return order[(pos+1)%order.length];
}
async function endTurn(){
  if(gameOver || busy || auctionActive || extraRollAvailable || debtLock) return;
  if(players[current]?.human && players[current].money<0){ ensureSolvent(current); return; }
  hideTilePop();
  hideTurnActions();
  luckyDieArmed=false;
  busy=true; render();
  if(!players[current].human){
    aiBuild(current);
    await maybeAITrade(current);
  }
  maybeRecordCapital();
  current=nextAlive(current);
  resetTradeBlocksFor(current);
  rolled=false; extraRollAvailable=false; lastRollTotal=0; luckyDieArmed=false; luckyDieSwapPending=false;
  busy=false; render();
  if(players[current]?.human && players[current].money<0){ ensureSolvent(current); return; }
  maybeAI();
}
function maybeAI(){
  const p=players[current];
  if(!p || gameOver) return;
  if(startingRollActive){
    if(!p.human && !busy) setTimeout(()=>rollDice(true), 900);
    return;
  }
  if(p.human) return;
  setTimeout(()=>rollDice(true), 2000);
}

function escapeRegExp(s){
  return String(s).replace(/[.*+?^\\${}()|[\]\\]/g,'\\$&').replace(/\s+/g,'\\s+');
}
function colorizeLogPlayers(msg){
  let html=String(msg);
  if(!players?.length) return html;
  const names=players.map((p,i)=>({name:p?.name||'',color:PLAYER_COLORS[i]||'#fff'})).filter(x=>x.name).sort((a,b)=>b.name.length-a.name.length);
  names.forEach(({name,color})=>{
    const re=new RegExp(`(?![^<]*>)(${escapeRegExp(name)})`,'g');
    html=html.replace(re,`<span class="log-player-name" style="color:${color}">$1</span>`);
  });
  return html;
}
function log(msg){
  const l=document.getElementById('log');
  if(!l) return;
  const before=[...l.children].map(el=>[el,el.getBoundingClientRect()]);
  const d=document.createElement('div');
  d.className='log-entry';
  d.innerHTML=colorizeLogPlayers(msg);
  l.prepend(d);
  requestAnimationFrame(()=>{
    d.classList.add('log-entry-visible');
    before.forEach(([el,first])=>{
      const last=el.getBoundingClientRect();
      const dy=first.top-last.top;
      if(Math.abs(dy)>1) el.animate([{transform:`translateY(${dy}px)`},{transform:'translateY(0)'}],{duration:360,easing:'cubic-bezier(.2,.8,.2,1)'});
    });
  });
}

function modal(title,html,actions){
  const m=document.getElementById('modal');
  m.onclick=null;
  m.classList.remove('end-modal','win','lose','hiding','property-detail-modal','trade-modal','auction-modal','jail-modal','trade-visual-modal','new-game-modal');
  document.getElementById('modalTitle').textContent=title;
  document.getElementById('modalText').innerHTML=html;
  const a=document.getElementById('modalActions'); a.innerHTML='';
  (actions||[]).forEach(x=>{const b=document.createElement('button'); b.textContent=x.txt; if(x.cls)b.className=x.cls; b.onclick=x.fn; a.appendChild(b);});
  m.classList.add('show');
}
function closeModal(){
  const m=document.getElementById('modal');
  if(!m) return;
  m.classList.remove('show');
  m.onclick=null;
  setTimeout(()=>{ if(!m.classList.contains('show')) m.classList.remove('end-modal','win','lose','hiding','property-detail-modal','trade-modal','auction-modal','jail-modal','trade-visual-modal','new-game-modal'); },310);
}
function toggleFullscreen(){
  const doc=document;
  if(!doc.fullscreenElement){
    (doc.documentElement.requestFullscreen?.()||Promise.resolve()).catch(()=>{});
  } else {
    (doc.exitFullscreen?.()||Promise.resolve()).catch(()=>{});
  }
}
function requestNewGame(){
  if(!gameStarted || gameOver || document.body.classList.contains('in-setup')){ showSetup(); return; }
  modal('Nueva partida', '<div class="new-game-question"><p>¿Seguro que quieres salir de la partida actual?</p></div>', [
    {txt:'Cancelar',fn:closeModal},
    {txt:'Salir',cls:'danger',fn:showSetup}
  ]);
  document.getElementById('modal')?.classList.add('new-game-modal');
}

function showHelp(){
  modal('Reglas rápidas',
  `<div class="rules-copy">
    <h4>Objetivo</h4>
    <p>Compra propiedades, cobra alquileres y deja al resto de jugadores sin capital.</p>
    <h4>Propiedades</h4>
    <p>Si caes en una propiedad libre puedes comprarla o mandarla a subasta. Si pertenece a otro jugador, pagas el alquiler. Las propiedades hipotecadas no cobran alquiler.</p>
    <h4>Grupos y construccion</h4>
    <p>Cuando tienes todas las calles de un color puedes construir casas y hoteles desde la tarjeta de propiedad. La construccion debe mantenerse equilibrada dentro del grupo.</p>
    <h4>Subastas e intercambios</h4>
    <p>Las calles no compradas salen a subasta. Durante tu turno puedes negociar intercambios; no se pueden intercambiar grupos que tengan casas u hoteles.</p>
    <h4>Salida, cartas y carcel</h4>
    <p>Al pasar por Salida cobras 200€; si vas ultimo en patrimonio cobras 350€ y recibes un dado de la suerte si tienes menos de dos. Las cartas pueden mover fichas, cobrar, pagar, dar dados de la suerte o enviarte a la carcel. En la carcel sales pagando o sacando dobles.</p>
  </div>`,
  [{txt:'Cerrar',fn:closeModal}]);
}

function handleButtonSfxClick(e){
  const btn=e.target.closest('button, summary.tool-btn');
  if(!btn || btn.disabled || btn.dataset?.skipButtonSfx==='true') return;
  playButtonSound();
}
document.addEventListener('click',handleButtonSfxClick,true);
document.addEventListener('pointerdown',noteHumanInteraction,true);
document.addEventListener('pointerdown',()=>{ if(document.body.classList.contains('in-setup')&&!gameStarted) ensureMenuMusic(); },true);
document.addEventListener('keydown',noteHumanInteraction,true);

function syncFancySelect(select){
  if(!select) return;
  const root=select.nextElementSibling?.classList?.contains('fancy-select') ? select.nextElementSibling : null;
  if(!root) return;
  const current=select.options[select.selectedIndex];
  const btn=root.querySelector('.fancy-select-button');
  const list=root.querySelector('.fancy-select-list');
  if(btn) btn.textContent=current?.textContent || '';
  if(list){
    list.querySelectorAll('.fancy-select-option').forEach(opt=>{
      opt.classList.toggle('selected', opt.dataset.value===select.value);
    });
  }
}

let boardPickerIndex=0;
function boardThemeKeys(){
  const preferred=['toledo','portal','fallout'];
  const keys=Object.keys(BOARD_THEMES||{});
  return preferred.filter(k=>keys.includes(k)).concat(keys.filter(k=>!preferred.includes(k)));
}
function boardMiniPath(key){
  return `src/common/assets/miniboards/${key}.png`;
}
function renderBoardSelection(){
  const overlay=document.getElementById('boardSelectionOverlay');
  if(!overlay) return;
  const keys=boardThemeKeys();
  if(!keys.length) return;
  boardPickerIndex=(boardPickerIndex+keys.length)%keys.length;
  const selectedKey=keys[boardPickerIndex];
  const theme=BOARD_THEMES[selectedKey]||{};
  const stage=overlay.querySelector('.board-selection-stage');
  if(stage?.dataset.boards!==keys.join('|')){
    stage.dataset.boards=keys.join('|');
    stage.innerHTML=keys.map(key=>`<button class="board-choice-card" type="button" data-board="${key}">
      <img src="${boardMiniPath(key)}" alt="${escapeHtml(BOARD_THEMES[key]?.name||key)}">
    </button>`).join('');
  }
  stage?.querySelectorAll('.board-choice-card').forEach((card,i)=>{
    const offset=i-boardPickerIndex;
    const wrapped=offset>keys.length/2 ? offset-keys.length : (offset<-keys.length/2 ? offset+keys.length : offset);
    const visible=Math.abs(wrapped)<=1;
    const pos=wrapped===0?'center':(wrapped<0?'left':'right');
    card.className=`board-choice-card ${pos} ${visible?'visible':'hidden'}`;
    card.onclick=()=> wrapped===0 ? chooseBoardSelection() : shiftBoardSelection(wrapped);
  });
  overlay.querySelector('.board-selection-name').textContent=theme.name||selectedKey;
  overlay.querySelector('.board-selection-desc').textContent=theme.preview||theme.subtitle||'';
  const select=document.getElementById('setupBoardTheme');
  if(select){
    select.value=selectedKey;
    syncFancySelect(select);
  }
  applyBoardTheme(selectedKey,true);
}
function shiftBoardSelection(delta){
  const keys=boardThemeKeys();
  if(!keys.length) return;
  boardPickerIndex=(boardPickerIndex+delta+keys.length)%keys.length;
  renderBoardSelection();
}
function openBoardSelection(){
  const keys=boardThemeKeys();
  if(!keys.length) return;
  let overlay=document.getElementById('boardSelectionOverlay');
  if(!overlay){
    overlay=document.createElement('div');
    overlay.id='boardSelectionOverlay';
    overlay.className='board-selection-overlay';
    overlay.tabIndex=-1;
    overlay.innerHTML=`<div class="board-selection-window">
      <button class="board-selection-close" type="button" onclick="closeBoardSelection(false)" aria-label="Cerrar">×</button>
      <h3>Selección de tablero</h3>
      <div class="board-selection-stage"></div>
      <div class="board-selection-meta">
        <button type="button" class="board-selection-arrow" onclick="shiftBoardSelection(-1)" aria-label="Anterior">‹</button>
        <div><b class="board-selection-name"></b><p class="board-selection-desc"></p></div>
        <button type="button" class="board-selection-arrow" onclick="shiftBoardSelection(1)" aria-label="Siguiente">›</button>
      </div>
      <button type="button" class="board-selection-pick" onclick="chooseBoardSelection()">Elegir tablero</button>
    </div>`;
    document.getElementById('setupOverlay')?.appendChild(overlay);
  }
  boardPickerIndex=Math.max(0,keys.indexOf(getSetupThemeKey()));
  renderBoardSelection();
  overlay.classList.remove('closing');
  requestAnimationFrame(()=>{
    overlay.classList.add('show');
    overlay.focus({preventScroll:true});
  });
}
function chooseBoardSelection(){
  const keys=boardThemeKeys();
  const key=keys[boardPickerIndex]||getSetupThemeKey();
  const select=document.getElementById('setupBoardTheme');
  if(select){
    select.value=key;
    select.dispatchEvent(new Event('change',{bubbles:true}));
    syncFancySelect(select);
  }
  closeBoardSelection(true);
}
function closeBoardSelection(keepSelection=true){
  const overlay=document.getElementById('boardSelectionOverlay');
  if(!overlay) return;
  if(!keepSelection) previewSetupTheme();
  overlay.classList.add('closing');
  overlay.classList.remove('show');
  setTimeout(()=>overlay.remove(),280);
}
function closeFancySelect(root){
  root?.classList.remove('open');
  root?.querySelector('.fancy-select-button')?.setAttribute('aria-expanded','false');
}
function enhanceFancySelect(select){
  if(!select || select.dataset.fancySelect==='1') return;
  const root=document.createElement('div');
  root.className='fancy-select';
  if(select.id==='setupBoardTheme') root.classList.add('board-picker-trigger');
  const btn=document.createElement('button');
  btn.type='button';
  btn.className='fancy-select-button';
  btn.disabled=select.disabled;
  btn.setAttribute('aria-haspopup','listbox');
  btn.setAttribute('aria-expanded','false');
  const list=document.createElement('div');
  list.className='fancy-select-list';
  list.setAttribute('role','listbox');
  [...select.options].forEach(option=>{
    const item=document.createElement('button');
    item.type='button';
    item.className='fancy-select-option';
    item.dataset.value=option.value;
    item.textContent=option.textContent;
    item.onclick=()=>{
      if(select.disabled) return;
      select.value=option.value;
      select.dispatchEvent(new Event('change',{bubbles:true}));
      closeFancySelect(root);
    };
    list.appendChild(item);
  });
  btn.onclick=e=>{
    e.stopPropagation();
    if(select.id==='setupBoardTheme'){
      openBoardSelection();
      return;
    }
    if(select.disabled) return;
    document.querySelectorAll('.fancy-select.open').forEach(open=>{ if(open!==root) closeFancySelect(open); });
    const open=!root.classList.contains('open');
    root.classList.toggle('open',open);
    btn.setAttribute('aria-expanded',String(open));
  };
  root.append(btn,list);
  select.classList.add('fancy-native-select');
  select.dataset.fancySelect='1';
  select.insertAdjacentElement('afterend',root);
  select.addEventListener('change',()=>syncFancySelect(select));
  syncFancySelect(select);
}
function handleBoardSelectionKey(e){
  const overlay=document.getElementById('boardSelectionOverlay');
  if(!overlay?.classList.contains('show')) return;
  if(e.key==='ArrowLeft'){
    e.preventDefault();
    playSound(BUTTON_SOUND,.55);
    shiftBoardSelection(-1);
  }else if(e.key==='ArrowRight'){
    e.preventDefault();
    playSound(BUTTON_SOUND,.55);
    shiftBoardSelection(1);
  }else if(e.key==='Enter'){
    e.preventDefault();
    playSound(BUTTON_SOUND,.55);
    chooseBoardSelection();
  }else if(e.key==='Escape'){
    e.preventDefault();
    playSound(BUTTON_SOUND,.55);
    closeBoardSelection(false);
  }
}
function initFancySetupSelects(){
  document.querySelectorAll('#setupOverlay select').forEach(enhanceFancySelect);
  document.addEventListener('pointerdown',e=>{
    if(!e.target.closest('.fancy-select')) document.querySelectorAll('.fancy-select.open').forEach(closeFancySelect);
  });
  document.addEventListener('keydown',handleBoardSelectionKey);
}

function closeAudioMenuSmooth(menu=document.querySelector('.audio-menu[open]')){
  if(!menu || menu.classList.contains('closing')) return;
  menu.classList.add('closing');
  setTimeout(()=>{ menu.open=false; menu.classList.remove('closing'); },310);
}
function initAudioMenu(){
  const menu=document.querySelector('.audio-menu');
  const summary=menu?.querySelector('summary');
  if(!menu || !summary) return;
  summary.addEventListener('click',e=>{
    if(menu.open){ e.preventDefault(); closeAudioMenuSmooth(menu); }
  });
  document.addEventListener('pointerdown',e=>{
    if(menu.open && !menu.contains(e.target)) closeAudioMenuSmooth(menu);
  });
}
initAudioMenu();
initFancySetupSelects();

showSetup();
