const glass="liquid-glass-clear bg-[rgb(0_0_0/0.3)]! [background-image:linear-gradient(180deg,rgb(255_255_255/0.16),rgb(255_255_255/0.02)_50%,rgb(255_255_255/0.08))]! border-white/40! shadow-[inset_0_0.5px_0.5px_rgb(255_255_255/0.55),0_2px_8px_rgb(0_0_0/0.18)]! text-white rounded-full px-5 h-11";
const data=[
['오버이어 헤드폰','Over-ear headphones','귀를 감싸는 디자인으로 책상에서 음악을 들을 때 좋아요.','Around-ear cushions for listening at your desk.','audio music 헤드폰 음악 오디오'],
['무선 이어폰','Wireless earbuds','작은 충전 케이스에 담아 출퇴근길에 휴대하세요.','A pocket-size charging case for commuting.','audio music 이어폰 오디오 음악'],
['스튜디오 헤드폰','Studio headphones','넓은 헤드밴드와 패딩 이어컵으로 홈 스튜디오에 어울려요.','A wide headband and padded cups for a home studio.','audio music 음악 오디오 헤드폰'],
['화이트 워치','White wristwatch','둥근 다이얼과 밝은 스트랩이 특징이에요.','A round dial with a light strap.','watch 시계 패션 fashion'],
['렌즈 교환식 카메라','Interchangeable lens camera','촬영 장면에 맞게 렌즈를 교체할 수 있어요.','Switch lenses to suit the scene.','photo 사진 카메라'],
['레드 러닝화','Red running shoes','통기성 있는 메시 소재의 운동화예요.','Mesh uppers for an airy fit.','운동화 신발 패션 fashion sneakers'],
['라테 잔 세트','Latte cup set','집에서 두 잔의 라테를 즐겨 보세요.','A pair of cups for coffee at home.','kitchen coffee 주방 커피 컵'],
['미니 키보드','Compact keyboard','숫자 패드 없이 마우스를 위한 공간을 더 확보하세요.','A number-pad-free layout leaves more room for your mouse.','desk 키보드 컴퓨터'],
['즉석 카메라','Instant camera','사진을 바로 인화해 친구와 나눌 수 있어요.','Print snapshots to share on the spot.','photo 사진 카메라'],
['데일리 백팩','Everyday backpack','앞주머니에 자주 쓰는 물건을 넣어 보세요.','A front pocket keeps small essentials handy.','bag 가방 여행 travel']
]
const $=s=>document.querySelector(s), feed=$('main'), modal=$('dialog'), body=$('section')
let en=0, favorites=JSON.parse(localStorage.kinSaved||'[]'), turns=[]
const L=(k,e)=>en?e:k, title=i=>data[i][en], desc=i=>data[i][2+en], current=()=>Math.min(9,Math.max(0,Math.round(feed.scrollTop/feed.clientHeight)))
function paint(){
 const pos=current()
 document.documentElement.lang=L('ko','en')
 $('#language').textContent=L('EN','한국어')
 $('#hint').textContent=L('어떤 제품을 찾으세요?','Ask Kinshop')
 $('#saved').ariaLabel=L('저장한 제품','Saved items')
 $('#saved').innerHTML='<svg width=22 height=22 viewBox="0 0 24 24" stroke=currentColor stroke-width=1.7 fill=none><path d="M5 3H19V21L12 16L5 21Z"/></svg>'
 feed.innerHTML=data.map((p,i)=>`<article style="--photo:url(media/${i}.jpg)"><div class="info"><div><small>${String(i+1).padStart(2,'0')}　/　10</small><h1>${title(i)}</h1><button class="${glass}" onclick="details(${i})">${L('자세히 보기','Details')}　↗</button></div><button aria-label="${L('저장','Save')}" aria-pressed="${favorites.includes(i)}" class="${glass} save" onclick="save(${i})">${favorites.includes(i)?'♥':'♡'}</button></div></article>`).join('')
 feed.scrollTop=pos*feed.clientHeight
}
function save(i){favorites=favorites.includes(i)?favorites.filter(x=>x!==i):[...favorites,i];localStorage.kinSaved=JSON.stringify(favorites);paint()}
function go(i){modal.close();feed.scrollTop=i*feed.clientHeight;history.replaceState(null,'','#'+i)}
function panel(name,html){body.innerHTML='<h2>'+name+'</h2>'+html;modal.ariaLabel=name;if(!modal.open)modal.showModal();modal.scrollTop=0}
const rows=ids=>ids.map(i=>`<button class="row" onclick="go(${i})"><img src="media/${i}.jpg" alt=""><span><b>${title(i)}</b><br><small>${desc(i)}</small></span></button>`).join('')
function library(){panel(L('저장한 제품','Saved'),rows(favorites)||L('♡를 눌러 제품을 저장하세요.','Tap ♡ to save products.'))}
function details(i){
 panel(title(i),`<img class="cover" src="media/${i}.jpg" alt=""><p>${desc(i)}</p><button class="chip" onclick="chat()">${L('제품 질문','Ask about this')}</button><button class="chip" onclick="shareItem(${i},this)">${L('공유','Share')}</button><button class="primary" onclick="buy(${i})">${L('구매하기','Buy')} ↗</button><small>${L('예시 상품 및 사진','Illustrative product and photo')}</small>`)
}
async function shareItem(i,b){let url=location.href.split('#')[0]+'#'+i;try{if(navigator.share)await navigator.share({url});else{await navigator.clipboard.writeText(url);b.textContent=L('복사됨','Copied')}}catch(e){if(e.name!=='AbortError')prompt('URL',url)}}
function buy(i){
 panel(title(i),`<p>${L('Amazon.ca에서 비슷한 상품을 검색합니다. 가격과 재고를 확인하고 Amazon에서 결제하세요.','Browse matching items on Amazon.ca. Check prices and availability and complete checkout there.')}</p><small>${L('미리보기 링크입니다. 제휴 수수료가 발생하지 않습니다.','Preview link. No affiliate commission is earned.')}</small><a class="primary" target="_blank" rel="noopener noreferrer" href="https://www.amazon.ca/s?k=${encodeURIComponent(data[i][1])}">${L('Amazon.ca에서 검색','Search Amazon.ca')} ↗</a><button class="chip" onclick="details(${i})">← ${L('제품 정보','Details')}</button>`)
}
function query(q){
 const i=current(), s=q.toLowerCase().trim()
 if(!s)return
 if(/saved|저장|찜/.test(s))return library()
 if(/buy|구매/.test(s))return buy(i)
 let ids=data.flatMap((p,j)=>[...p[0].split(' '),...p[1].toLowerCase().split(' '),...p[4].split(' ')].some(x=>s.includes(x))?[j]:[])
 if(/similar|compare|비교|비슷/.test(s)){
 if(ids.length<2)ids=[...new Set([i,...ids,...data.map((_,j)=>j).filter(j=>data[j][4].split(' ')[0]===data[i][4].split(' ')[0])])]
 if(ids.length===1)ids=[]
 }
 if(/gift|선물/.test(s))ids=[3,6,8]
 if(/all products|전체/.test(s))ids=data.map((_,j)=>j)
 if(/details|설명/.test(s)&&!ids.length)ids=[i]
 const safe=document.createElement('span');safe.textContent=q
 turns.push([safe.innerHTML,ids]);turns=turns.slice(-10);chat(true)
}
function chat(end=false){
 panel(title(current()),`<small>${L('목록에서 검색합니다. 대화는 이 페이지에서만 유지되며 저장한 제품은 이 기기에 남습니다.','Catalog search. Chat clears on reload. Saved items stay on this device.')}</small>`+
 turns.map(([q,ids])=>'<p><b>'+q+'</b></p>'+(rows(ids)||L('일치하는 제품이 없어요. 다른 검색어를 입력해 주세요.','No match. Try a product name or category.'))).join('')+
 [L('비슷한 제품 비교','Compare similar'),L('선물 추천','Gift ideas'),L('전체 제품','All products'),L('저장한 제품','Saved')].map(x=>'<button class="chip" onclick="query(this.textContent)">'+x+'</button>').join('')+
 `<form><input placeholder="${L('예: 카메라','Try cameras')}" maxlength="100" required><button aria-label="${L('보내기','Send')}">↑</button></form>`)
 $('form').onsubmit=e=>{e.preventDefault();query($('input').value)}
 if(end)body.querySelector('p:last-of-type').scrollIntoView()
}
$('#ask').onclick=()=>chat()
$('#language').onclick=()=>{en=1-en;paint()}
$('#close').onclick=()=>modal.close()
$('#saved').onclick=library
$('#brand').onclick=()=>go(0)
feed.onclick=e=>{if(!e.target.closest('button'))details(current())}
paint();go(/^#[0-9]$/.test(location.hash)?+location.hash.slice(1):0)
