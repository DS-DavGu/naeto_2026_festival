// @ts-check
/** @param {string} selector @returns {HTMLElement} */
const el = selector => /** @type {HTMLElement} */ (document.querySelector(selector));
const intro = /** @type {HTMLDialogElement} */(el('#intro'));
const motion = matchMedia('(prefers-reduced-motion: reduce)');
let timer = 0;
function playIntro(){
  intro.classList.remove('out');
  intro.showModal();
  timer = window.setTimeout(finishIntro, motion.matches ? 1900 : 3000);
}
function finishIntro(){
  clearTimeout(timer);
  intro.classList.add('out');
  timer = window.setTimeout(()=>intro.close(),motion.matches ? 0 : 320);
}
el('#skip').onclick=finishIntro;
el('#again').onclick=playIntro;
intro.oncancel=e=>{e.preventDefault();finishIntro()};
document.querySelectorAll('#slogan path').forEach((glyph,i)=>glyph.setAttribute('style','--i:'+([0,3,7,1,2,4,5,6][i]??i)));
playIntro();

/** @type {[string,string,string,string?,string?][]} 장소, 부스명, 소개, 동아리, 검색 별칭 */
const entries = [
 ['1-1','랄로 볼링장','듣고 싶은 음악을 신청하고 세 개 레인에서 세 팀이 겨루는 락볼링을 즐겨 보세요.'],
 ['1-2','Small Box & Small Coffee','1-2 학생들이 만든 영화를 감상하며 디저트와 음료를 즐기는 작은 영화관 겸 카페입니다.','','스몰 박스 커피'],
 ['1-3','세상이라는 울타리','1-3 학생들의 미술 작품을 감상하고 기념품을 직접 만들어 보세요.'],
 ['1-4','소프트건 다트사격&칵테일(음료)','소프트건으로 다트판을 맞혀 점수를 얻는 체험입니다.'],
 ['1-5','찬&승우의 풀타임 메이드 카페','게임에서 이기면 룰렛을 돌려 음료를 받고 메이드와 사진을 찍을 수 있어요.'],
 ['2-1','롤러코스터','롤러코스터의 스릴을 즐기며 학업 스트레스를 날려 보세요.'],
 ['2-2','귀신의 집','귀신의 집에 숨겨진 보물을 찾아 탈출구까지 가는 담력 체험입니다.'],
 ['2-3','허니의 씨크릿 꽃 배달','사랑의 메시지를 익명으로 적으면 꽃과 쪽지를 배달해 드려요.'],
 ['2-4','식혜는 핑계고','지압판 버티기와 냉탕 챌린지에 도전하고 구운 계란과 식혜로 쉬어 가는 찜질방입니다.'],
 ['2-5','추억의 오락실','추억의 놀이와 뽑기를 즐겨 보세요.'],
 ['2-6','몬스터를 피해: 히로빈의 저택','몬스터를 피해 미션을 해결하고 저택을 탈출하는 게임입니다.'],
 ['3-1','코인노래방','신나는 리액션과 함께 노래를 부르며 스트레스를 풀어 보세요.'],
 ['3-2','인간 동물원','학생들이 동물 흉내를 내는 이색 동물원입니다.'],
 ['3-3','촉감의 달인: 미스터리 박스','상자 속 물체를 촉감만으로 맞혀 보세요. 단계별 미션에 도전해 상품을 받을 수 있어요.'],
 ['3-4','용하다고 소문난 도령님','신내림 대신 AI 내림을 받은 도령님이 봐 주는 재미있는 점술 체험입니다.'],
 ['3-5','흑백오리사','눈을 가리고 미각과 후각만으로 음식을 맞히는 서바이벌 체험입니다.'],
 ['미술실','페이스 톡톡!!','페이스 페인팅과 귀여운 감성 타투 스티커를 체험해 보세요.','그린나래'],
 ['외국어실','서(書)로서(書)로','책 속의 구절이나 시어로 손글씨 책갈피를 만들어 보세요. 비즈와 압화로도 책갈피를 만들 수 있어요.','일신우일신','서로서로'],
 ['진로실','내꿈을 찍어봐♥','내 꿈을 찾고, 그 꿈을 찍어서 나만의 꿈 배지를 만들어 보세요.\n친구와 함께 사진을 찍어 추억도 남겨 보세요.','내 꿈을 찾아서','진로진학 활동실 꿈뱃지'],
 ['가우스실','벼룩시장','중고 물품을 파는 벼룩시장을 체험해 보세요.','보물장터','수학'],
 ['다솜반','바닥 컬링 ‘보치아’: 굴리고, 점수따고, 뽑고','공을 굴려 점수를 얻고 뽑기에 도전해 보세요.'],
 ['교육복지실','행운상점','새해의 행운과 따뜻한 마음을 충전하는 힐링 체험\n① 나만의 행운 키링 만들기\n② 두근두근 새해 행운 뽑기\n③ 마음 온도 1도 올리기'],
 ['1층 전체 안내','포토부스','친구들과 함께 축제에서 인생네컷을 남겨 보세요! 인화 사진도 받아 갈 수 있어요.'],
 ['3학년 상담실','마음을 잇는 우정 키링 공방','친구와 짝을 지어 우정 키링을 만들고 서로에게 짧은 편지도 남겨 보세요.\n쫀득돌, 물라스틱, 행운의 거북이, 걱정인형, 아크릴, 비즈 등 다양한 키링 중에서 고를 수 있어요.','학생자치회'],
 ['홈베이스 피아노 옆','내토분식(먹거리 부스)','학부모회에서 준비한 다양한 간식을 즐겨 보세요.\n다른 부스 체험 도장을 3번, 5번 받으면 각각 이용할 수 있어요.','학부모회','학부모회 부스'],
 ['홈베이스 도서관 앞','학교폭력 OUT 게임','두더지 잡기, 펀치 게임, 농구 슈팅 게임에 도전해 보세요.\n다른 부스 체험 도장을 2번, 3번, 4번 받으면 각각 이용할 수 있어요.','','도서실'],
 ['오일러실','필사(筆寫)적','책 속의 구절이나 시어를 다양한 재료에 필사해 보고 독서대도 직접 만들어 보세요.','책피움','필사적 수학']
];
// 세 전시는 한 공간을 공유하며 체험 부스 번호와 구분한다.
/** @type {{title:string, guide?:string}[]} */
const exhibitions=[
 {title:'교과 활동 작품'},
 {title:'동아리 / 교내 행사'},
 {title:'포토존',guide:'포토존에서 친구들과 폴라로이드 사진을 남겨 보세요!\n리플릿 도장을 모두 채운 사람은 포토존에서 투명 백팩을 들고 있는 김보경 선생님을 찾아와 상품을 받아 가세요!'}
];
const exhibitionId=entries.push(['홈베이스','전시 안내',exhibitions.map(({title,guide=''},i)=>'전시 '+(i+1)+' '+title+' '+guide).join(' ')]);
const buildings=['본관','후관','별관'];
const colors=[['#5d70bb','#4256a2','#eaf0ff'],['#d36786','#ab3659','#ffedf2'],['#359c98','#126c69','#e0f6f5']];
/** 도면의 숫자는 부스 번호, 문자열은 길찾기 표식, 0은 미운영 공간. */
/** @type {Record<number,(number|string)[]>[]} */
const plans=[
 {'-1':[0,'급식소',0,0,0,'현관',0],1:['중앙현관',0,0,0,0,0,'계단','화장실'],2:[26,25,12,13,14,22,'계단','화장실'],3:[exhibitionId,15,16,24,0,'계단','화장실']},
 {1:[0,'로비',0,'보건실',0,'출입구',0,'화장실',21],2:['도서실',26,25,11,10,9,8,7,6],3:[0,0,0,exhibitionId,20,0,27,0,0,18,17],4:[0,0,0,'홈베이스',5,4,0,3,2,1]},
 {'-1':[0,'급식소 입구'],1:[0,0,0,0,'화장실','현관',23],2:[0,0,0,0,'화장실','계단'],3:['정보검색실',19,0,0,0,'화장실','계단']}
];
let building=0, floor=2, selected=0;
/** @param {number} id */
function badge(id){return '<b class="num">'+id+'</b>'}
/** @param {number} id @param {boolean} [search] */
function row(id,search=false){
  const [room,name]=entries[id-1];
  if(id===exhibitionId)return '<button class="row exhibit" data-id="'+id+'">'+art(3)+'<span><b>전시 안내</b><em>'+locationOf(id)+'</em><em>'+exhibitions.map(item=>item.title).join(' · ')+'</em></span></button>';
  return '<button class="row" data-id="'+id+'">'+badge(id)+art(id)+'<span><b>'+name+'</b><em>'+(search?locationOf(id):room)+'</em></span></button>';
}
function render(){
  selected=0;
  document.body.dataset.theme=String(building);
  el('meta[name="theme-color"]').setAttribute('content',['#bceaff','#ffc4d7','#9ee9dd'][building]);
  const [accent,dark,pale]=colors[building];
  document.documentElement.style.cssText='--accent:'+accent+';--dark:'+dark+';--pale:'+pale;
  const focused=document.activeElement?.closest('nav')?.id;
  el('#buildings').innerHTML=buildings.map((b,i)=>'<button data-building="'+i+'" aria-pressed="'+(i===building)+'" style="--light:'+colors[i][2]+';--tone:'+colors[i][1]+'"><svg aria-hidden="true"><use href="#school"/></svg>'+b+'</button>').join('');
  el('#floors').innerHTML=Object.keys(plans[building]).map(Number).sort((a,b)=>a-b).map(f=>'<button data-floor="'+f+'" aria-pressed="'+(f===floor)+'">'+(f<0?'지하 1':f)+'층</button>').join('');
  if(focused)el('#'+focused+' [aria-pressed=true]').focus({preventScroll:true});
  const rooms=plans[building][floor];
  const ids=rooms.filter(v=>typeof v==='number').filter(Boolean).sort((a,b)=>a-b);
  const hasExhibit=ids.includes(exhibitionId);
  el('#heading').textContent=buildings[building]+' '+(floor<0?'지하 1':floor)+'층 부스'+(hasExhibit?'·전시':'');
  el('#total').textContent=hasExhibit?'부스 '+(ids.length-1)+' · 전시 '+exhibitions.length:ids.length+'개';
  el('#list').innerHTML=ids.map(id=>row(id)).join('')||'<p>이 층에는 운영하는 부스가 없어요.</p>';
  el('#map').innerHTML=drawMap(rooms);
}
el('#buildings').onclick=e=>{
 const button=/** @type {HTMLElement} */(e.target).closest('button');
 if(!button||Number(button.dataset.building)===building)return;
 building=Number(button.dataset.building);
 floor=[2,4,1][building];render();
};
el('#floors').onclick=e=>{
 const button=/** @type {HTMLElement} */(e.target).closest('button');
 if(button){floor=Number(button.dataset.floor);render()}
};
/** @param {(string|number)[]} rooms */
function drawMap(rooms){
  const key=building+':'+floor;
  const icons={
    계단:'M3 20H8V15H13V10H18V5H22M3 12L11 4M5 4H11V10',
    화장실:'M6 3v1m-3 9V8h6v5M6 10v10M18 3v1m0 16v-5m0-7-4 7h8Z',
    현관:'M5 20V4H19V20M2 20H22M9 12h1',도서실:'M3 5Q8 3 12 7Q16 3 21 5V18Q16 16 12 20Q8 16 3 18ZM12 7V20',
    출입구:'M3 12H16M11 7L16 12L11 17M13 3H21V21H13'
  };
  /** @param {string|number} v */
  const cell=v=>{
    if(v===exhibitionId)return '<button class="exhibit" data-id="'+v+'" aria-label="3층 홈베이스 전시 안내">'+art(3)+'<b>전시</b><span>홈베이스</span></button>';
    if(typeof v==='number'&&v){
      const label=({19:'진로실',23:'별관 1층 · 포토부스',25:'피아노 옆',26:'도서관 앞'})[v]||entries[v-1][0];
      return '<button data-id="'+v+'" aria-label="'+v+'번 '+label+' '+entries[v-1][1]+'">'+badge(v)+art(v)+'<span>'+label+'</span></button>';
    }
    const icon=icons[v];
    return '<div class="idle">'+(icon?'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+icon+'"/></svg>':'')+(v||'')+'</div>';
  };
  /** @param {(string|number)[]} items @param {string} [tracks] */
  const strip=(items,tracks='')=>'<div class="strip" style="grid-template-columns:'+(tracks||'repeat('+items.length+',1fr)')+'">'+items.map(cell).join('')+'</div>';
  const hall='<div class="hall">복도</div>';
  const home=floor===2?'<div class="home"><strong>공용 홈베이스</strong>'+rooms.slice(0,building===1?3:2).map(cell).join('')+'</div>':'';
  const stairs='<div class="side">'+cell('계단')+cell('화장실')+'</div>';
  let body='';
  switch(key){
    case '0:2':case '0:3':
      body=(floor===2?home:cell(rooms[0]))+'<div class="wing">'+hall+strip(rooms.slice(-6,-2))+'</div>'+stairs;break;
    case '0:1':
      body=cell('중앙현관')+'<div class="wing">'+hall+strip(rooms.slice(1,6),'1fr 1fr 1fr 1.8fr 1.7fr')+'</div>'+stairs;break;
    case '1:2':
      body='<div class="upper">'+cell('계단')+cell('화장실')+cell(0)+cell(0)+cell('계단')+'</div>'+
        home+hall+strip(rooms.slice(3));break;
    case '1:3':
      body='<div class="upper">'+cell('계단')+cell('화장실')+cell(0)+cell(0)+cell(0)+cell('계단')+'</div>'+hall+
        strip(rooms.slice(0,3))+cell(rooms[3])+strip(rooms.slice(4),'1fr .48fr 1.1fr .23fr .23fr 1.1fr 1fr');break;
    case '1:4':
      body='<div class="upper"><div class="wing">'+hall+strip([0,0,0])+'</div>'+cell(rooms[3])+cell('계단')+cell('화장실')+cell(0)+cell(0)+cell('계단')+'</div>'+hall+
        strip(rooms.slice(4),'1fr 1fr .4fr 1fr 1fr 1fr');break;
    case '1:1':
      body='<div class="upper">'+cell(0)+cell('로비')+cell('출입구')+cell('화장실')+cell(0)+cell(0)+'</div>'+hall+strip(rooms.slice(2),'1.6fr 1.2fr 1fr 1.2fr .6fr 1.2fr 1.3fr');break;
    case '2:1':
      body='<div class="photo">'+cell(23)+'</div><div class="annex">'+strip([0,0,0])+'<div class="wing">'+hall+strip([0,'화장실'])+'</div>'+cell('현관')+'</div>';break;
    case '2:2':case '2:3':
      body=cell(rooms[0])+'<div class="wing">'+hall+strip(rooms.slice(1,-1),floor===3?'1.35fr .7fr .6fr .5fr 1fr':'1fr 1fr 1fr 1fr')+'</div>'+cell('계단');break;
    default:body=strip(rooms,building===0?'.45fr 1.85fr 1fr 1fr .45fr 1fr .5fr':'4fr 1fr');
  }
  return '<div class="scene"><div class="caption">'+buildings[building]+' '+(floor<0?'지하 1':floor)+'층</div><div class="plan b'+building+' f'+floor+'">'+body+'</div>'+park+'</div>';
}
render();

const detail = /** @type {HTMLDialogElement} */ (el('#detail'));
const large = /** @type {HTMLDialogElement} */ (el('#large'));
const query = /** @type {HTMLInputElement} */ (el('#query'));
const results=el('#results');
const preview=el('#preview');
/** 도면에서 위치를 역으로 찾는다. 공용 부스는 현재 건물을 우선한다.
 * @param {number} id @returns {[number,number]} */
function findBooth(id){
 for(const b of new Set([building,0,1,2])){
   const f=Object.keys(plans[b]).find(n=>plans[b][Number(n)].includes(id));
   if(f)return [b,Number(f)];
 }
 throw Error('도면에 없는 부스 '+id);
}
/** @param {number} id */
function locationOf(id){
 const [b,f]=findBooth(id);
 return ([25,26,exhibitionId].includes(id)?'본관·후관 공용':buildings[b])+' '+f+'층'+(id===23?'':' · '+entries[id-1][0]);
}
/** @param {number} id */
function description(id){
 const [room,name,info,club]=entries[id-1];
 if(id===exhibitionId)return '<div class="copy exhibition"><h3>'+name+'</h3><strong>'+locationOf(id)+'</strong><dl>'+exhibitions.map(({title,guide},i)=>
   '<dt>전시 '+(i+1)+'</dt><dd>'+title+(guide?'<p>'+guide+'</p>':'')+'</dd>'
 ).join('')+'</dl></div>';
 const host=club||(id<17?room[0]+'학년 '+room[2]+'반':'특별 부스');
 return '<div class="hero">'+art(id)+'</div><div class="copy"><div class="host">'+badge(id)+host+'</div><h3>'+name+'</h3><strong>'+locationOf(id)+'</strong>'+(info?'<p>'+info+'</p>':'')+'</div>';
}
/** @param {number} [id] */
function highlight(id=selected){
 document.querySelectorAll('[data-id]').forEach(item=>item.classList.toggle('chosen',item.getAttribute('data-id')===String(id)));
}
function hidePreview(){preview.hidden=true;if(!detail.open)highlight()}
function closeSearch(){
 results.hidden=true;
 query.value='';
 el('#clear').hidden=true;
}
/** @param {string} text */
const clean=text=>text.normalize('NFC').toLowerCase().replace(/[^가-힣ㄱ-ㅎa-z0-9-]/g,'');
function searchAll(){
 const term=clean(query.value);
 el('#clear').hidden=!query.value;
 results.hidden=!query.value.trim();
 if(results.hidden)return;
 const matches=entries.map((_,i)=>i+1).filter(id=>{
   if(/^\d+(번)?$/.test(term))return id!==exhibitionId&&id===parseInt(term,10);
   const [room]=entries[id-1];
   const group=id<17?room[0]+'학년 '+room[2]+'반':'';
   return term&&[...entries[id-1],locationOf(id),group].some(v=>clean(v||'').includes(term));
 });
 results.innerHTML=matches.map(id=>row(id,true)).join('')||'<p role="status">일치하는 부스가 없어요.</p>';
 results.scrollTop=0;
}
query.oninput=searchAll;
query.onfocus=searchAll;
query.onkeydown=e=>{
 if(e.isComposing)return;
 const top=results.querySelector('button');
 if(e.key==='Enter'&&top)top.click();
 if(e.key==='ArrowDown'&&top){e.preventDefault();top.focus()}
};
results.onkeydown=e=>{
 if(!['ArrowUp','ArrowDown'].includes(e.key))return;
 e.preventDefault();
 const target=/** @type {HTMLElement} */(e.target);
 const next=e.key==='ArrowUp'?target.previousElementSibling||query:target.nextElementSibling;
 if(next instanceof HTMLElement)next.focus();
};
el('#clear').onclick=()=>{closeSearch();query.focus()};
el('search').addEventListener('focusout',e=>{if(e.relatedTarget&&!el('search').contains(/** @type {Node} */(e.relatedTarget)))results.hidden=true});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){
   if(!results.hidden){e.preventDefault();closeSearch();query.focus()}
   hidePreview();
 }
});
document.addEventListener('pointerdown',e=>{
 if(!el('search').contains(/** @type {Node} */(e.target)))results.hidden=true;
});
el('#zoom').onclick=()=>{
 hidePreview();
 el('#large strong').textContent=el('#heading').textContent+' 지도';
 el('.pan').innerHTML=el('#map').innerHTML;highlight();
 large.showModal();
 el('.pan').scrollLeft=0;
};
el('#large button').onclick=()=>large.close();
large.onclose=()=>{el('.pan').innerHTML=''};
document.addEventListener('click',e=>{
 const target=/** @type {HTMLElement} */(e.target);
 if(target instanceof HTMLDialogElement&&(target===large||target===detail)){
   const box=target.getBoundingClientRect();
   if(e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom)target.close();
   return;
 }
 const button=/** @type {HTMLElement} */ (target.closest('[data-id]'));
 if(!button)return;
 const id=Number(button.dataset.id);
 hidePreview();
 const locate=results.contains(button)||!!button.closest('#list');
 if(results.contains(button)){
   [building,floor]=findBooth(id);
   query.blur();closeSearch();render();
   el('#map [data-id="'+id+'"]').focus({preventScroll:true});

 }
 selected=id;
 highlight(id);
 const room=el('#map [data-id="'+id+'"]');
 if(!motion.matches)room.animate([
   {boxShadow:'0 0 0 0 var(--accent)'},
   {boxShadow:'0 0 22px 7px var(--accent)',transform:'scale(1.06)'},
   {boxShadow:'0 0 12px 2px var(--accent)'}
 ],{duration:820,iterations:2,easing:'ease-out'});
 detail.classList.toggle('located',!large.open);
 detail.innerHTML='<button aria-label="상세 닫기"><svg aria-hidden="true"><use href="#x"/></svg></button><article>'+description(id).replace('<h3>','<h3 id="title">')+'</article>';
 el('#detail button').onclick=()=>detail.close();
 detail.showModal();
 if(!large.open){
   const mapTop=el('#map').getBoundingClientRect().top;
   const bottom=innerWidth>=900?innerHeight:innerHeight-detail.offsetHeight;
   if(locate||room.getBoundingClientRect().bottom>bottom-8||room.getBoundingClientRect().top<8){
     const offset=Math.max(mapTop-10,room.getBoundingClientRect().bottom-bottom+14);
     window.scrollBy({top:offset,behavior:motion.matches?'instant':'smooth'});
   }
 }
});
detail.onclose=()=>highlight();
document.addEventListener('pointerover',e=>{
 if(e.pointerType!=='mouse'||detail.open||large.open||!matchMedia('(hover:hover)').matches)return;
 const button=/** @type {HTMLElement} */(e.target).closest('main [data-id]');
 if(!button||!(button instanceof HTMLElement)||button.contains(/** @type {Node} */(e.relatedTarget)))return;
 const id=Number(button.dataset.id);
 highlight(id);
 preview.innerHTML=description(id);
 preview.hidden=false;
 const r=button.getBoundingClientRect();
 const w=preview.offsetWidth,h=preview.offsetHeight;
 preview.style.left=Math.max(8,Math.min(innerWidth-w-8,r.left+(r.width-w)/2))+'px';
 preview.style.top=Math.max(8,Math.min(innerHeight-h-8,r.top>h+16?r.top-h-8:r.bottom+8))+'px';
});
document.addEventListener('pointerout',e=>{
 const item=/** @type {HTMLElement} */(e.target).closest('main [data-id]');
 if(item&&!item.contains(/** @type {Node} */(e.relatedTarget)))hidePreview();
});
window.addEventListener('scroll',()=>{if(!preview.hidden)hidePreview()},{passive:true});
