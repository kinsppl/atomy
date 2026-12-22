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
// The Revival collection comes after these in the list, so saved items and shared links keep working, but it shows first.
const DEMO=data.length, revival=window.REVIVAL.products
revival.forEach(p=>data.push([p.ko,p.name,p.aboutKo,p.about,p.cat.toLowerCase()+' revival 리바이벌 '+p.words]))
const order=data.map((_,i)=>i).slice(DEMO).concat(data.map((_,i)=>i).slice(0,DEMO))
const rev=i=>revival[i-DEMO], money=n=>'$'+n.toFixed(2)
const pic=i=>rev(i)?window.REVIVAL.photos+(rev(i).look||rev(i).id+'-look.jpg'):`media/${i}.jpg`
const small=i=>rev(i)&&rev(i).shots?window.REVIVAL.photos+rev(i).id+'-1.jpg':pic(i)
const $=s=>document.querySelector(s), feed=$('main'), modal=$('dialog'), body=$('section')
let en=1, // English first; the round button switches to Korean
     favorites=JSON.parse(localStorage.kinSaved||'[]'), turns=[]
const L=(k,e)=>en?e:k, title=i=>data[i][en], desc=i=>data[i][2+en], at=()=>Math.min(order.length-1,Math.max(0,Math.round(feed.scrollTop/feed.clientHeight))), current=()=>order[at()]
function paint(){
 const pos=at()
 document.documentElement.lang=L('ko','en')
 $('#language').textContent=L('EN','KO')
 $('#language').ariaLabel=L('View in English','한국어로 보기')
 $('#hint').textContent=L('어떤 제품을 찾으세요?','Ask Kinshop')
 $('#bag').ariaLabel=L('장바구니','Bag')
 $('#saved').ariaLabel=L('저장한 제품','Saved items')
 $('#saved').innerHTML='<svg width=22 height=22 viewBox="0 0 24 24" stroke=currentColor stroke-width=1.7 fill=none><path d="M5 3H19V21L12 16L5 21Z"/></svg>'
 feed.innerHTML=order.map((i,n)=>`<article class="${rev(i)?'rev':''}" style="--photo:url(${pic(i)})"><div class="info"><div><small>${String(n+1).padStart(2,'0')}　/　${order.length}</small><h1>${title(i)}</h1>${rev(i)?`<a class="price" href="collection.html"><b>${money(rev(i).price)}</b> · ${L('리바이벌 컬렉션','Revival collection')}</a>`:''}<button class="${glass}" onclick="details(${i})">${L('자세히 보기','Details')}　↗</button></div><button aria-label="${L('저장','Save')}" aria-pressed="${favorites.includes(i)}" class="${glass} save" onclick="save(${i})">${favorites.includes(i)?'♥':'♡'}</button></div></article>`).join('')
 feed.scrollTop=pos*feed.clientHeight
}
function save(i){favorites=favorites.includes(i)?favorites.filter(x=>x!==i):[...favorites,i];localStorage.kinSaved=JSON.stringify(favorites);paint()}
function go(i){modal.close();feed.scrollTop=order.indexOf(i)*feed.clientHeight;history.replaceState(null,'','#'+i)}
function panel(name,html){body.innerHTML='<h2>'+name+'</h2>'+html;modal.ariaLabel=name;if(!modal.open)modal.showModal();modal.scrollTop=0}
const rows=ids=>ids.map(i=>`<button class="row" onclick="go(${i})"><img src="${small(i)}" alt=""><span><b>${title(i)}</b><br><small>${desc(i)}</small></span></button>`).join('')
function library(){panel(L('저장한 제품','Saved'),rows(favorites)||L('♡를 눌러 제품을 저장하세요.','Tap ♡ to save products.'))}
function details(i){
 if(rev(i))return panel(title(i),`<img class="cover tall" src="${pic(i)}" alt=""><p><b>${money(rev(i).price)}</b> · ${L('예약 주문','Pre-order')}</p><p>${desc(i)}</p><button class="chip" onclick="focus=${i};log=[];chat()">${L('제품 질문','Ask about this')}</button><button class="chip" onclick="shareItem(${i},this)">${L('공유','Share')}</button><a class="primary" href="product.html?id=${rev(i).id}">${L('사진과 사이즈 보기','See photos and sizes')}</a><small>${L('미리보기예요. 카드는 저장되거나 청구되지 않아요.','Preview: no card is saved or charged.')}</small>`)
 panel(title(i),`<img class="cover" src="media/${i}.jpg" alt=""><p>${desc(i)}</p><button class="chip" onclick="focus=${i};log=[];chat()">${L('제품 질문','Ask about this')}</button><button class="chip" onclick="shareItem(${i},this)">${L('공유','Share')}</button><button class="primary" onclick="buy(${i})">${L('구매하기','Buy')} ↗</button><small>${L('예시 상품 및 사진','Illustrative product and photo')}</small>`)
}
async function shareItem(i,b){let url=location.href.split('#')[0]+'#'+i;try{if(navigator.share)await navigator.share({url});else{await navigator.clipboard.writeText(url);b.textContent=L('복사됨','Copied')}}catch(e){if(e.name!=='AbortError')prompt('URL',url)}}
function buy(i){
 if(rev(i))return location.href='product.html?id='+rev(i).id
 panel(title(i),`<p>${L('Amazon.ca에서 비슷한 상품을 검색합니다. 가격과 재고를 확인하고 Amazon에서 결제하세요.','Browse matching items on Amazon.ca. Check prices and availability and complete checkout there.')}</p><small>${L('미리보기 링크입니다. 제휴 수수료가 발생하지 않습니다.','Preview link. No affiliate commission is earned.')}</small><a class="primary" target="_blank" rel="noopener noreferrer" href="https://www.amazon.ca/s?k=${encodeURIComponent(data[i][1])}">${L('Amazon.ca에서 검색','Search Amazon.ca')} ↗</a><button class="chip" onclick="details(${i})">← ${L('제품 정보','Details')}</button>`)
}
// Product facts used by the chat. Illustrative, like the photos.
// [type ko, type en, best for ko, best for en, fits in a pocket, travel friendly]
const facts=[
['헤드폰','Headphones','책상, 집','Desk, home',0,0],
['이어폰','Earbuds','출퇴근, 운동','Commute, workouts',1,1],
['헤드폰','Headphones','홈 스튜디오','Home studio',0,0],
['시계','Watch','매일','Every day',1,1],
['카메라','Camera','여행, 촬영','Travel, shoots',0,1],
['운동화','Shoes','달리기','Running',0,1],
['컵','Cups','집 커피','Coffee at home',0,0],
['키보드','Keyboard','책상','Desk',0,1],
['카메라','Camera','파티, 친구','Parties, friends',0,1],
['가방','Bag','매일, 여행','Every day, travel',0,1]]
revival.forEach(p=>facts.push(p.facts))
// Chat state: what the customer is talking about, the last cards shown, and the messages.
let focus=null, shown=[], list=[], log=[]
const esc=t=>{const x=document.createElement('span');x.textContent=t;return x.innerHTML}
const ORD=[[/\b(first|1st)\b|첫\s*번째|첫번째|1번/,0],[/\b(second|2nd)\b|두\s*번째|두번째|2번/,1],[/\b(third|3rd)\b|세\s*번째|세번째|3번/,2],[/\b(fourth|4th)\b|네\s*번째|4번/,3],[/\b(last)\b|마지막/,-1]]
function pick(s){for(const [r,n] of ORD)if(r.test(s)){const l=list;if(!l.length)return null;return n<0?l[l.length-1]:l[n]??null}return null}
function words(s){return data.flatMap((p,j)=>[...p[0].split(' '),...p[1].toLowerCase().split(' '),...p[4].split(' ')].filter(x=>x.length>1).some(x=>s.includes(x.toLowerCase()))?[j]:[])}
function say(text,extra={}){log.push({who:'bot',text,...extra});if(extra.cards){shown=extra.cards;if(extra.cards.length>1)list=extra.cards}}
function answer(s){
 const it=pick(s), cmp=/compare|vs|비교/.test(s)
 if(it!==null&&!(cmp&&focus!==null&&it!==focus))focus=it
 const f=focus??current(), name=title(f)
 if(/(show|see|view|open|보여|볼래|보자)/.test(s)&&/(saved|저장한|찜한)/.test(s)||/^(saved|저장한 제품)$/.test(s)){
  return favorites.length?say(L('저장한 제품이에요.','Here are your saved items.'),{cards:favorites}):say(L('아직 저장한 제품이 없어요. "저장해 줘"라고 말해 보세요.','Nothing saved yet. Say "save it" on any item.'))}
 if(/\b(save|keep|like)\b|저장|찜/.test(s)){
  if(!favorites.includes(f)){favorites=[...favorites,f];localStorage.kinSaved=JSON.stringify(favorites);paintSoft()}
  return say(L('저장했어요: '+name,'Saved '+name+'.'),{cards:[f]})}
 if(/\b(buy|purchase|order|get it)\b|구매|살래|사고 싶|주문/.test(s)){focus=f;return say(rev(f)?L('예약 주문할 수 있어요: '+name,'You can pre-order '+name+' here.'):L('Amazon.ca에서 구매할 수 있어요: '+name,'You can finish buying '+name+' on Amazon.ca.'),{buy:f})}
 if(cmp){
  // Compare the item in focus with the one the customer names ("the first one"), or with another card shown.
  let other=it!==null&&it!==f?it:(shown.find(x=>x!==f)??list.find(x=>x!==f)??null)
  if(other===null){const same=data.map((_,j)=>j).filter(j=>j!==f&&facts[j][1]===facts[f][1]);other=same[0]??null}
  if(other===null)return say(L('비교할 제품을 하나 더 골라 주세요.','Pick one more item to compare with.'),{cards:data.map((_,j)=>j).filter(j=>j!==f).slice(0,3),chips:[L('전체 제품','All products')]})
  return say(L(title(f)+' 대 '+title(other),'Here is '+title(f)+' next to '+title(other)+'.'),{compare:[f,other],cards:[f,other]})}
 if(/pocket|portable|commut|carry|travel|주머니|휴대|출퇴근|여행|가볍/.test(s)){
  const pocket=/pocket|주머니/.test(s), ids=data.map((_,j)=>j).filter(j=>pocket?facts[j][4]:facts[j][5])
  return say(pocket?L('주머니에 들어가는 제품이에요.','These fit in a pocket.'):L('들고 다니기 좋은 제품이에요.','These are easy to carry.'),{cards:ids,chips:[L('두 번째 거 보여줘','Show me the second one'),L('첫 번째랑 비교해 줘','Compare with the first one')]})}
 if(/gift|present|선물/.test(s))return say(L('선물로 좋은 제품이에요.','Good gift ideas.'),{cards:[15,13,3,6,8],chips:[L('두 번째 거 보여줘','Show me the second one')]})
 if(/all|everything|전체|다 보여/.test(s))return say(L('전체 제품이에요.','All products.'),{cards:order})
 if(it!==null)return say(desc(f),{cards:[f],chips:[L('저장해 줘','Save it'),L('구매하고 싶어','I want to buy it'),L('비교해 줘','Compare it')]})
 if(/(this|it|이거|이 제품|이건)/.test(s)&&/(good|fit|work|어때|괜찮|좋아)/.test(s))return say(desc(f)+' '+L('추천 용도: ','Best for: ')+facts[f][2+en]+'.',{cards:[f],chips:[L('비슷한 제품 비교','Compare similar'),L('저장해 줘','Save it')]})
 const ids=words(s)
 if(ids.length)return say(ids.length>1?L(ids.length+'개 찾았어요.','Found '+ids.length+'.'):desc(ids[0]),{cards:ids,chips:ids.length>1?[L('두 번째 거 보여줘','Show me the second one'),L('비교해 줘','Compare them')]:[L('저장해 줘','Save it')]})
 return say(L('아직 그 질문에는 답할 수 없어요. 제품 이름, "주머니에 들어가는 거", "두 번째 거", "저장해 줘", "비교해 줘"처럼 말해 보세요.','I can\'t answer that one yet. Try a product name, "fits in my pocket", "the second one", "save it" or "compare".'),{chips:[L('전체 제품','All products'),L('선물 추천','Gift ideas')]})
}
function query(q){const s=q.toLowerCase().trim();if(!s)return;log.push({who:'me',text:q});answer(s);log=log.slice(-30);chat(true)}
function paintSoft(){const pos=feed.scrollTop;paint();feed.scrollTop=pos}
const card=i=>`<div class="c-card"><button class="c-pic" onclick="focus=${i};go(${i})"><img src="${small(i)}" alt=""></button><b>${title(i)}</b><span><button class="c-heart" aria-label="${L('저장','Save')}" aria-pressed="${favorites.includes(i)}" onclick="save(${i});chat()">${favorites.includes(i)?'♥':'♡'}</button><button class="c-more" onclick="focus=${i};details(${i})">${L('자세히','Details')}</button></span></div>`
const table=([a,b])=>`<table class="c-cmp"><tr><th></th><th>${title(a)}</th><th>${title(b)}</th></tr>`+[...(rev(a)&&rev(b)?[[L('가격','Price'),x=>money(rev(x).price)]]:[]),[L('종류','Type'),x=>facts[x][en]],[L('추천 용도','Best for'),x=>facts[x][2+en]],[L('주머니','Pocket'),x=>facts[x][4]?L('들어가요','Fits'):L('안 들어가요','No')],[L('여행','Travel'),x=>facts[x][5]?L('좋아요','Good'):L('집용','Home')]].map(([k,fn])=>`<tr><td>${k}</td><td>${fn(a)}</td><td>${fn(b)}</td></tr>`).join('')+'</table>'
const handoff=i=>rev(i)?`<div class="c-buy"><p>${L('미리보기예요. 카드는 저장되거나 청구되지 않아요.','Preview: no card is saved or charged.')}</p><a class="primary" href="product.html?id=${rev(i).id}">${L('사진과 사이즈 보기','See photos and sizes')}</a></div>`:`<div class="c-buy"><p>${L('가격과 재고는 Amazon.ca에서 확인하고 결제해요. 미리보기 링크라 제휴 수수료는 없어요.','Check the price and stock, then pay on Amazon.ca. Preview link: no affiliate commission.')}</p><a class="primary" target="_blank" rel="noopener noreferrer" href="https://www.amazon.ca/s?k=${encodeURIComponent(data[i][1])}">${L('Amazon.ca에서 계속','Continue on Amazon.ca')} ↗</a></div>`
function chat(end=false){
 const f=focus??current()
 if(!log.length)log.push({who:'bot',text:L('이 제품에 대해 물어보세요: '+title(f),'Ask anything about '+title(f)+'.'),cards:[f],chips:[L('출퇴근에 괜찮아?','Is this good for my commute?'),L('주머니에 들어가는 거','Which one fits in my pocket?'),L('선물 추천','Gift ideas'),L('저장한 제품 보여줘','Show my saved items')]})
 panel('Kinshop',`<div class="c-log">`+log.map(m=>m.who==='me'?`<p class="c-me">${esc(m.text)}</p>`:`<div class="c-bot"><p><span class="c-dot">✳</span>${esc(m.text)}</p>${m.compare?table(m.compare):''}${m.cards&&m.cards.length?'<div class="c-cards">'+m.cards.map(card).join('')+'</div>':''}${m.buy!==undefined?handoff(m.buy):''}${(m.chips||[]).map(x=>'<button class="chip" onclick="query(this.textContent)">'+esc(x)+'</button>').join('')}</div>`).join('')+`</div><small class="c-note">${L('예시 상품이에요. 대화는 새로고침하면 지워지고, 저장한 제품은 이 기기에 남아요.','Illustrative items. Chat clears on reload; saved items stay on this device.')}</small><form><input placeholder="${L('무엇이든 물어보세요','Ask anything')}" maxlength="100" required><button aria-label="${L('보내기','Send')}">↑</button></form>`)
 $('form').onsubmit=e=>{e.preventDefault();query($('input').value)}
 if(end){const last=body.querySelector('.c-log').lastElementChild;last&&last.scrollIntoView({block:'start'})}
}
$('#ask').onclick=()=>{if(focus!==current()){focus=current();log=[]}chat()}
$('#language').onclick=()=>{en=1-en;log=[];paint()}
$('#close').onclick=()=>modal.close()
$('#saved').onclick=library
feed.onclick=e=>{if(!e.target.closest('button,a'))details(current())}
paint();{const h=+location.hash.slice(1);go(/^#\d+$/.test(location.hash)&&data[h]?h:order[0])}
// The bag of pre-orders, kept in this browser by store.js
function badge(){let n=0;try{n=JSON.parse(localStorage.kp_store_bag_v1||'[]').reduce((s,l)=>s+l.qty,0)}catch{}$('#bagn').textContent=n;$('#bagn').hidden=!n}
badge();addEventListener('pageshow',badge)
