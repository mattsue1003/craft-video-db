{
const $=i=>document.getElementById(i), esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const EMBED=/^(localhost|127\.0\.0\.1)$|\.github\.io$/.test(location.hostname);
const AUD={E:'適合長者',K:'適合孩童',B:'長幼一起做'},LV=['','簡單','中等','需要協助'];
// 分類：[名稱, 練到什麼, 帶長者, 帶孩童, 安全]
const CATS={craft:[
['文字花與春聯字','對摺、沿線剪、看懂字形','字形先用粗線印好，再請長輩剪；可聊聊以前過年貼什麼字','先剪大塊外形，鏤空的地方由大人幫忙','剪小洞時紙要轉、手不要跟著轉，剪刀用圓頭的'],
['紙條燈籠與花燈','排列、捏黏、左右手配合','紙條先裁好、寬度約 2 公分比較好拿，做好掛起來一起猜燈謎','讓孩子排顏色順序，邊做邊數紙條','裡面放 LED 小燈，不要放真的蠟燭'],
['紙花花藝','指尖捏、搓、拉開花瓣','皺紋紙和衛生紙最省力，花瓣先剪好可減少步驟','先做一朵大花，再加葉子','鐵絲尾端要包膠帶，衛生紙不要放進嘴裡'],
['摺紙','對齊、壓摺線、記步驟','用 20 公分以上的大色紙，正反兩色比較好分辨','一次只示範一摺，等大家跟上再往下','風車的圖釘可改用雙腳釘或吸管固定'],
['剪紙窗花','雙手配合、想像對稱','紙摺太厚會剪不動，先從四層開始','先猜打開會長什麼樣子，再打開看','剪刀用完放回盒子，坐著剪'],
['紙盤紙杯','畫、貼、剪大塊形狀','紙盤夠硬好拿，手抖的長輩也容易固定','畫完臉以後，請孩子用作品說一個故事','紙杯切口先貼膠帶，避免割手'],
['毛線編織','重複動作、手指靈活、耐心','選粗毛線和對比色，一上一下可以邊唸邊做','先用紙盤或紙條練習一上一下','毛線不要繞緊手指，也不要掛在脖子上玩'],
['毛根與黏土','捏、搓、扭轉、調整力氣','黏土先在手心搓軟再開始，手指僵硬的人從搓圓球做起','從圓球、水滴、長條三種形狀開始','毛根兩端往內摺，黏土不要讓孩子或失智長輩誤食'],
['布作香包與串珠','穿、拉、打結、手眼協調','線頭先穿好，珠子選大顆，放在淺盤裡不會滾走','用粗線和大珠子，先排好顏色再穿','針要數好收回，3 歲以下不要用小珠子'],
['繪畫與自然素材','點、按、拓印、選顏色','不會畫畫也能做，用點的、用蓋的就好','先去戶外撿葉子，再回來創作','樹葉先擦乾淨，吹畫時提醒是吹氣，不是吸氣'],
['卡片與節慶','摺、貼、寫字、表達心意','想好要送給誰再開始，寫不動可以由旁人代寫','讓孩子說一句祝福，大人幫忙寫上','亮粉小心不要揉到眼睛'],
['玩具與回收再利用','組裝、試玩、修正','竹蜻蜓、紙陀螺常能引出童年回憶，做完一起比賽','做完先試玩，再想怎樣能飛更高、轉更久','飛的東西不要對著臉，熱熔膠由大人操作']],
christmas:[
['聖誕樹','摺、剪、由大排到小','紙片先剪好，請長輩由大排到小貼上去','用貼紙和毛球裝飾，數一數有幾顆','小裝飾要收好，避免誤食'],
['聖誕老人','摺臉、貼鬍子、畫表情','鬍子用棉花黏，步驟少又有觸感','讓孩子決定聖誕老人的表情','棉花不要放進口鼻'],
['雪人','裝填、綁緊、搭配衣服','襪子裝米以後有重量，捏起來也很舒服','用棉球貼一貼，小小孩也能完成','裝米的作品封口要綁緊，鈕扣改用畫的更安全'],
['麋鹿','描手形、剪、貼','描自己的手當鹿角，可以寫上名字和年份','比一比誰的鹿角比較大','雙腳釘由大人按'],
['聖誕花圈','繞圈排列、重複貼','每人做一片，最後拼成一個大花圈','紅綠交錯排，練習找規律','掛的高度不要讓長輩踮腳'],
['吊飾小物','扭、繞、綁','毛根拐杖糖只要兩根扭在一起，很適合當暖身','紅白交錯數圈數','毛根兩端往內摺'],
['星星雪花','對摺、剪、打開','紙摺好再發，剪幾刀就有成果','每個人剪的都不一樣，貼滿一面窗','剪完的碎紙馬上收，避免地滑'],
['聖誕卡片','摺、貼、寫祝福','字可以事先印好，讓長輩貼上並簽名','寫給阿公阿嬤或照顧他們的人','美工刀的部分由大人先割好'],
['聖誕襪與禮盒','縫或貼、摺盒、包裝','不想縫就改用白膠或雙面膠','盒子裡放一張手寫的小卡','送糖前先問過敏、血糖和吞嚥狀況'],
['水晶球與燈飾','倒、攪、鎖蓋子','選廣口的塑膠罐比較好拿，也不怕摔','先猜亮粉會怎麼飄，再搖一搖','罐子鎖緊後再封膠，燈飾用 LED 燈']]};
const TXT={craft:['長輩和孩子，一起動手做','從文字花、紙條燈籠到摺紙和毛線，挑一支影片，照著做就能帶一場手作活動。'],
christmas:['聖誕節手作特別版','聖誕樹、雪人、花圈和卡片，做好就能掛上去或送出去，長輩和孩子都能參加。']};
const MATS=[['色紙','色紙|彩紙|彩色紙|卡紙|色紙'],['衛生紙','衛生紙、|紙巾|衛生紙$'],['紙捲筒','捲筒'],['紙盤','紙盤'],['紙杯','紙杯'],['紅包袋','紅包袋'],['毛線','毛線'],['毛根','毛根'],['黏土','黏土'],['冰棒棍','冰棒棍'],['不織布','不織布'],['襪子','襪'],['棉花','棉花、|棉花$|棉球'],['顏料','顏料|水彩|印泥'],['樹葉與花','葉|乾燥花|松果'],['瓶罐盒子','瓶|罐|牛奶盒|飲料盒|紙箱']];
const L=V.map((v,i)=>({i,id:v[0],n:v[1],c:v[2],x:v[3],a:v[4],l:v[5],m:v[6],d:v[7],v:v[8],g:v[9],s:v[10],ch:v[11]}));
let view,cat='',shown=24,day;
let fav=[];try{fav=JSON.parse(localStorage.craftFav||'[]').filter(id=>L.some(o=>o.id===id))}catch(e){}
const save=()=>{try{localStorage.craftFav=JSON.stringify(fav)}catch(e){}$('mineN').textContent=fav.length};
const all=()=>L.filter(o=>o.x===+(view==='christmas'));
const mmss=d=>`${d/60|0}:${String(d%60).padStart(2,'0')}`;
const pos=(k,c,r)=>`${k%c*100/(c-1)}% ${(k/c|0)*100/(r-1)}%`;
const th=(o,extra='')=>`<span class="th" style="background-image:url(img/s${o.i/20|0}.webp);background-position:${pos(o.i%20,5,4)}">${extra}</span>`;
const tile=k=>`background-image:url(img/tiles-${view==='craft'?'craft':'xmas'}.webp);background-position:${pos(k,4,3)}`;
const info=o=>CATS[o.x?'christmas':'craft'].find(c=>c[0]===o.c);
function filtered(){
 const q=$('q').value.trim().toLowerCase(),a=$('fa').value,l=$('fl').value,t=$('ft').value,g=$('fg').value,m=MATS.find(x=>x[0]===$('fm').value);
 return all().filter(o=>(!cat||o.c===cat)&&(!q||q.split(/\s+/).every(w=>(o.n+o.c+o.m+o.s+o.ch).toLowerCase().includes(w)))
 &&(!a||o.a===a||(a!=='B'&&o.a==='B'))&&(!l||o.l==l)&&(!g||o.g===g)&&(!m||RegExp(m[1]).test(o.m))
 &&(!t||(t==='s'?o.v:t==='a'?o.d<=180:t==='b'?o.d>180&&o.d<=360:o.d>360)));
}
const card=o=>`<article class="card"><button class="open" data-o="${o.i}">${th(o,`<em>${o.v?'短片 ':''}${mmss(o.d)}</em>`)}<b>${esc(o.n)}</b><span class="m">${esc(o.m)}</span></button><div class="foot"><span>${AUD[o.a]}，${LV[o.l]}</span><button class="heart" data-f="${o.id}" aria-pressed="${fav.includes(o.id)}">${fav.includes(o.id)?'已加入':'加入'}</button></div></article>`;
function draw(){
 const r=filtered();
 $('listT').textContent=`${cat||'全部作品'}，${r.length} 支影片`;
 $('grid').innerHTML=r.slice(0,shown).map(card).join('')||'<p class="none" style="grid-column:1/-1">沒有符合的影片，換個材料或清除條件試試看。</p>';
 $('more').hidden=r.length<=shown;
 const c=cat&&CATS[view].find(c=>c[0]===cat);$('tip').hidden=!c;
 if(c)$('tip').innerHTML=['練到什麼','帶長者時','帶孩童時','安全提醒'].map((h,i)=>`<div><b>${h}</b>${c[i+1]}</div>`).join('');
 document.querySelectorAll('#cats button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.c===cat));
}
// 月曆：每天固定對到一支影片
const now=new Date();
const ofDay=d=>{const a=all().filter(o=>o.l<3);return a[(now.getFullYear()*372+now.getMonth()*31+d)*47%a.length]};
function cal(){
 const y=now.getFullYear(),m=now.getMonth(),x=view==='christmas',n=new Date(y,m+1,0).getDate();
 $('calT').textContent=`${y} 年 ${m+1} 月`;
 const left=Math.round((new Date(now>new Date(y,11,25,23,59)?y+1:y,11,25)-new Date(y,m,now.getDate()))/864e5);
 $('calS').textContent=x?(left?`距離聖誕節還有 ${left} 天，點日期看當天的手作`:'聖誕快樂！點日期看當天的手作'):'點日期，看當天適合做什麼';
 $('days').innerHTML='日一二三四五六'.split('').map(s=>`<span>${s}</span>`).join('')+'<i></i>'.repeat(new Date(y,m,1).getDay())+Array.from({length:n},(_,i)=>`<button data-d="${i+1}" aria-label="${m+1} 月 ${i+1} 日" aria-pressed="${i+1===day}" class="${m===11&&i===24?'x25':''}">${i+1}</button>`).join('');
 const o=ofDay(day);$('pick').dataset.o=o.i;$('pick').innerHTML=th(o)+`<span><small>${m+1} 月 ${day} 日的手作</small><b>${esc(o.n)}</b><small>${esc(o.m)}</small></span>`;
}
function setView(v){
 view=v;cat='';shown=24;day=now.getDate();
 document.body.classList.toggle('x',v==='christmas');
 $('heroImg').src=`img/hero-${v==='craft'?'craft':'xmas'}.webp`;
 [$('h1').textContent,$('lead').textContent]=TXT[v];
 document.querySelectorAll('.tabs button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.view===v));
 const a=all();
 $('nums').innerHTML=[[a.length,'支影片'],[a.filter(o=>o.v).length,'支直式短片'],[a.filter(o=>o.l===1).length,'支簡單好上手']].map(n=>`<div><b>${n[0]}</b><span>${n[1]}</span></div>`).join('');
 $('cats').innerHTML=CATS[v].map((c,k)=>`<button data-c="${c[0]}"><i class="tile" style="${tile(k)}"></i>${c[0]}<small>${a.filter(o=>o.c===c[0]).length} 支</small></button>`).join('');
 $('stick').innerHTML=(v==='craft'?[0,1,3]:[0,1,2]).map(k=>`<button class="tile" data-c="${CATS[v][k][0]}" aria-label="${CATS[v][k][0]}" style="${tile(k)}"></button>`).join('');
 cal();draw();
}
const dlg=$('dlg');
function open(o){
 const c=info(o),u=o.v?`https://www.youtube.com/shorts/${o.id}`:`https://www.youtube.com/watch?v=${o.id}`;
 dlg.innerHTML=`<div class="dt"><h2>${esc(o.n)}</h2><button class="dk" data-close>關閉</button></div>
 <div class="play ${o.v?'v':''}">${EMBED?`<iframe src="https://www.youtube-nocookie.com/embed/${o.id}?rel=0&playsinline=1" title="${esc(o.n)}" allow="autoplay;encrypted-media;fullscreen;picture-in-picture" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`:`${th(o)}<a href="${u}" target="_blank" rel="noopener"><span>到 YouTube 播放</span></a>`}</div>
 <div class="db"><div class="row"><a class="dk f" href="${u}" target="_blank" rel="noopener">在 YouTube 開啟</a><button class="dk" data-f="${o.id}" aria-pressed="${fav.includes(o.id)}">${fav.includes(o.id)?'已加入清單':'加入活動清單'}</button><button class="dk" data-next>抽下一個</button></div>
 <div class="facts"><div><small>準備材料</small>${esc(o.m)}</div><div><small>對象</small>${AUD[o.a]}</div><div><small>難度與片長</small>${LV[o.l]}，${mmss(o.d)}</div></div>
 <div class="how">${['練到什麼','帶長者時','帶孩童時','安全提醒'].map((h,i)=>`<p><b>${h}</b>${c[i+1]}</p>`).join('')}</div>
 <p class="org">原影片：${esc(o.s)}，頻道：${esc(o.ch)}</p></div>`;
 if(!dlg.open)dlg.showModal();dlg.scrollTop=0;
}
function mine(){
 const a=fav.map(id=>L.find(o=>o.id===id));
 dlg.innerHTML=`<div class="dt"><h2>活動清單</h2><button class="dk" data-close>關閉</button></div><div class="db">${a.length?`<ul class="list">${a.map(o=>`<li><span><b>${esc(o.n)}</b><br>${esc(o.m)}</span><button class="dk" data-o="${o.i}">看影片</button><button class="dk" data-f="${o.id}" data-re>移除</button></li>`).join('')}</ul><button class="dk f" data-copy>複製清單</button>`:'<p>還沒有加入影片。在喜歡的作品上按「加入」，就會收在這裡。</p>'}</div>`;
 if(!dlg.open)dlg.showModal();
}
const draw1=()=>{const a=filtered().length?filtered():all();open(a[Math.random()*a.length|0])};
document.addEventListener('click',e=>{
 if(e.target===dlg)return dlg.close();
 const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.view){location.hash===`#${d.view}`?setView(d.view):location.hash=d.view}
 else if('c' in d){cat=cat===d.c?'':d.c;shown=24;draw();if(cat)$('list').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})}
 else if(d.o)open(L[d.o]);
 else if(d.d){day=+d.d;cal()}
 else if(d.f){fav=fav.includes(d.f)?fav.filter(x=>x!==d.f):[...fav,d.f];save();draw();
  if('re' in d)mine();else{const on=fav.includes(d.f);b.setAttribute('aria-pressed',on);b.textContent=dlg.contains(b)?(on?'已加入清單':'加入活動清單'):(on?'已加入':'加入')}}
 else if('close' in d)dlg.close();else if('next' in d)draw1();
 else if('copy' in d)navigator.clipboard.writeText(fav.map(id=>L.find(o=>o.id===id)).map(o=>`${o.n}\n材料：${o.m}\nhttps://youtu.be/${o.id}`).join('\n\n')).then(()=>b.textContent='已複製',()=>b.textContent='無法複製，請手動選取');
});
dlg.addEventListener('close',()=>dlg.innerHTML='');
$('rand').onclick=draw1;$('mine').onclick=mine;$('more').onclick=()=>{shown+=24;draw()};
$('fm').insertAdjacentHTML('beforeend',MATS.map(m=>`<option>${m[0]}</option>`).join(''));
for(const i of['fa','fl','ft','fm','fg'])$(i).onchange=()=>{shown=24;draw()};
$('q').oninput=()=>{shown=24;draw()};$('q').onkeydown=e=>{if(e.key==='Enter')$('list').scrollIntoView()};
$('clear').onclick=()=>{for(const i of['fa','fl','ft','fm','fg','q'])$(i).value='';cat='';shown=24;draw()};
{const cs=['#ffd98a','#ff6b6b','#8fd694','#ffffff'];const dr=()=>{const w=$('lights').clientWidth,n=Math.ceil(w/230);let p='M0 6',g='';for(let i=0;i<n;i++){const a=i*w/n,b=w/n;p+=` Q${a+b/2} 54 ${a+b} 6`;for(let k=1;k<7;k++){const t=k/7,x=a+b*t,y=(1-t)**2*6+2*t*(1-t)*54+t*t*6;g+=`<circle class="bulb" cx="${x}" cy="${y+5}" r="5" fill="${cs[(i*6+k)%4]}"/>`}}$('lights').innerHTML=`<path d="${p}" fill="none" stroke="#4a0b14" stroke-width="2"/>${g}`};const lro=new ResizeObserver(dr);lro.observe($('lights'))}
$('chk').textContent=`共 ${L.length} 支，2026 年 12 月 23 日逐支確認可以播放。之後若影片下架，請改用同分類的其他作品。`;
save();
const go=()=>setView(location.hash==='#christmas'?'christmas':'craft');
addEventListener('hashchange',go);go();
}
