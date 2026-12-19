const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)]
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const C=id=>chapters.find(c=>c.id===id),T=id=>topics.find(t=>t.id===id)
const grade=g=>'〇一二三四五六七八九'[g]+'年级',term=n=>n===1?'上册':'下册'
const categories=['数与代数','图形与几何','统计与概率','综合与实践']
const nav={home:'知识地图',types:'题型精讲',practice:'专项练习',errors:'错题本',saved:'我的收藏'}
const key='shijie-v1';let db={grade:7,term:1,view:'grid',marks:[],read:[],correct:[],wrong:{},total:0,hits:0,history:[]},available=true
try{Object.assign(db,JSON.parse(localStorage.getItem(key)||'{}'))}catch{available=false}
function save(){try{localStorage.setItem(key,JSON.stringify(db))}catch{available=false}}
const app=$('#app'),modal=$('#popup')
let mode='home',ref='',origin='',test=null,inlineQ=null,toastTimer
const filters={types:{grade:'',cat:'',chapter:'',query:''},practice:{grade:'',cat:'',chapter:'',count:5},errors:{grade:'',cat:'',chapter:''}}
const countErrors=()=>Object.keys(db.wrong).filter(T).length
function toast(msg){$('#toast').textContent=msg;$('#toast').className='visible';clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').className='',2200)}
function header(){
 const selected=mode==='lesson'?origin||'home':mode==='quiz'?'practice':mode
 $('#bar').innerHTML=`<a href="#home" class="logo">${logo}拾阶数学</a>
 <nav>${Object.entries(nav).map(([k,v])=>`<a href="#${k}" class="${selected===k?'active':''}">${v}${k==='errors'&&countErrors()?`<sup>${countErrors()}</sup>`:''}</a>`).join('')}</nav>
 <div class="tools"><button class="search" data-action="search" aria-label="搜索知识点、题型">${ico('search',19)}<span>搜索知识点、题型</span><kbd>/</kbd></button>
 <button class="profile" aria-label="我的学习记录" title="我的学习记录" data-action="progress"><span class="avatar"><img src="fox.png" alt=""></span>${ico('chevron',16)}</button></div>`
}
function mark(id){let on=db.marks.includes(id);return `<button data-action="save" data-id="${id}" aria-pressed="${on}" title="${on?'取消收藏':'加入收藏'}" aria-label="${on?'取消收藏':'收藏'}${esc((C(id)||T(id)).name)}" class="bookmark ${on?'on':''}">${ico('mark',21)}</button>`}
function go(h){if(modal.open)modal.close();if(location.hash==='#'+h)route();else location.hash=h}
function shuffle(a){const b=a.slice();for(let i=b.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b}
function setup(t){return {id:t.id,order:shuffle([0,1,2,3]),pick:null}}
function route(){
 if(modal.open)modal.close()
 ;[mode,ref,origin]=location.hash.slice(1).split('/')
 if(!nav[mode]&&!(mode==='lesson'&&T(ref))&&!(mode==='quiz'&&test&&test.code===ref))mode='home'
 if(!nav[origin])origin='home'
 if(mode==='lesson'){
  const t=T(ref),c=C(t.chapter)
  db.grade=c.grade;db.term=c.term
  db.history=[ref,...db.history.filter(id=>id!==ref)].slice(0,12)
  if(!db.read.includes(ref))db.read.push(ref)
  save()
  inlineQ=setup(t)
 }
 header()
 document.title=(mode==='lesson'?T(ref).name:nav[mode]||'随堂练习')+' · 拾阶数学'
 const render={home,lesson,types,practice,errors,saved,quiz}
 app.innerHTML=render[mode]()
 window.scrollTo(0,0)
}
function banner(){
 const recent=db.history.map(T).find(t=>t&&t.grade===db.grade&&C(t.chapter).term===db.term)
 return `<section class="hero">
 <div class="art" aria-hidden="true"><div class="graph"></div>
 <svg class="doodles" viewBox="0 0 640 240" fill="none" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">
 <g stroke="#f6a041" opacity=".83"><path d="M49 148q0-13 4-16m-10 9 17-3M478 47l12-16m-1 25 20-5"/><path stroke-width="1.7" fill="#fff1bb" d="M190 130q9-2 10-13 2 11 10 13-9 2-10 12-1-10-10-12Z"/></g>
 <g transform="translate(117 52) rotate(-13)" stroke="#ffa64c"><path d="M0 0h-47v-44zM-40 0v-7h-7" transform="translate(20 24)"/></g>
 <g font-family="Georgia, serif" font-weight="bold" font-style="italic" stroke="none"><text x="156" y="73" transform="rotate(8 156 73)" font-size="29" fill="#7aa5eb">π</text><text x="524" y="89" transform="rotate(9 524 89)" font-size="27" fill="#ff9840">x²</text><text x="65" y="118" transform="rotate(-9 65 118)" font-size="21" fill="#f7a442">a²+b²=c²</text></g>
 <g stroke="#89aef1" transform="translate(570 128) rotate(13)"><path d="m0 0 19-9 19 9v21l-19 10L0 21Z M0 0l19 10L38 0M19 10v21"/><path stroke-dasharray="3 5" d="M19-9v20L0 21m19-10 19 10"/></g><path stroke="#ffb764" d="M588 55v16m-8-8h16M105 171l10 10m-10 0 10-10"/></svg>
 <img src="fox.png" alt=""></div>
 <div class="herotext"><h1>初中数学<span>知识地图<svg viewBox="0 0 180 16" fill="none"><path d="M3 13Q65 -2 175 7" stroke="#ffaf46" stroke-width="5" stroke-linecap="round"/></svg></span></h1>
 <p>覆盖初中三年<i></i><b>${chapters.length}</b> 个章节<i></i><b>${topics.length}</b> 个知识点<i></i><b>${topics.length}</b> 种常考题型</p>
 <div class="actions"><a class="btn primary" href="#lesson/${recent?.id||visible()[0].ids[0]}/home">${ico('book')}${recent?'继续学习':'开始学习'}</a><button class="btn light" data-action="random">${ico('dice')}随机练习</button></div></div>
 </section>`
}
const visible=()=>chapters.filter(c=>c.grade===db.grade&&c.term===db.term)
function card(c){
 const learned=c.ids.filter(id=>db.read.includes(id)).length
 return `<article class="card"><a class="cardlink" href="#lesson/${c.ids.find(id=>!db.read.includes(id))||c.ids[0]}/${mode}"><div class="ctop">${cover(c)}<div><span class="chapterNum">${mode==='saved'?grade(c.grade)+term(c.term)+' · ':''}${c.cat==='综合与实践'?c.cat:'第 '+c.n+' 章'}</span><h2>${c.name}</h2></div></div>
 <p>${c.summary}</p><div class="figures"><span>${ico('book',17)}${c.ids.length} 个知识点</span><i></i><span>${ico('stack',17)}${c.ids.length} 种题型</span>
 ${learned?`<small>已学 ${learned}/${c.ids.length}</small>`:''}</div></a>${mark(c.id)}</article>`
}
function home(){return `${banner()}<section class="toolbar">
 <div class="grades">${[7,8,9].map(g=>`<button class="${db.grade===g?'active':''}" data-action="grade" data-id="${g}">${grade(g)}</button>`).join('')}</div>
 <div class="switches"><div class="terms">${[1,2].map(t=>`<button class="${db.term===t?'active':''}" data-action="term" data-id="${t}">${term(t)}</button>`).join('')}</div><span class="sep"></span>
 <div class="views">${['grid','list'].map((k,i)=>`<button aria-label="${i?'列表':'卡片'}视图" aria-pressed="${db.view===k}" data-action="view" data-id="${k}" class="${db.view===k?'active':''}">${ico(k,21)}</button>`).join('')}</div></div></section>
 <div class="cards ${db.view}">${visible().map(card).join('')}</div>`}
function title(h,p){return `<div class="pagehead"><h1>${h}</h1><p>${p}</p></div>`}
function empty(icon,h,p,link='#home',text='浏览知识地图'){return `<div class="empty panel">${ico(icon,42)}<h2>${h}</h2><p>${p}</p><a class="btn primary" href="${link}">${text}</a></div>`}
function row(t,source='types',showType=true){
 const c=C(t.chapter)
 return `<div class="row"><a href="#lesson/${t.id}/${source}"><span class="label">${grade(c.grade)}${term(c.term)}</span><div><strong>${esc(showType?t.type:t.name)}</strong><div class="meta">${c.name} · ${esc(showType?t.name:t.type)}</div></div></a>${mark(t.id)}</div>`
}
function select(key,txt,items,current){
 return `<label class="select"><select data-field="${key}" aria-label="${txt}">${items.map(([v,label])=>`<option value="${v}" ${v==current?'selected':''}>${label}</option>`).join('')}</select>${ico('chevron',15)}</label>`
}
function matches(c,f){return (!f.grade||c.grade==f.grade)&&(!f.cat||c.cat===f.cat)}
function selectors(f){return select('grade','年级',[['','全部年级'],...[7,8,9].map(n=>[n,grade(n)])],f.grade)+select('cat','领域',[['','全部领域'],...categories.map(v=>[v,v])],f.cat)+select('chapter','章节',[['','全部章节'],...chapters.filter(c=>matches(c,f)).map(c=>[c.id,c.name])],f.chapter)}
function contains(t,q){return [t.name,t.type,t.definition,t.cat,C(t.chapter).name,t.sample,t.prompt,t.steps.join('')].join(' ').toLowerCase().includes(q.toLowerCase().trim())}
function filterTopics(f){return topics.filter(t=>matches(t,f)&&(!f.chapter||t.chapter===f.chapter)&&(!f.query||contains(t,f.query)))}
function typesList(){
 const a=filterTopics(filters.types)
 return `<p class="resultline">共 ${a.length} 种题型</p>`+(a.length?`<div class="panel rows">${a.map(t=>row(t)).join('')}</div>`:`<div class="panel empty">没有匹配的题型，试试其他关键词或筛选条件。<button class="btn light" data-action="clear">重置条件</button></div>`)
}
function types(){
 const f=filters.types
 return `${title('题型精讲','按知识领域查找常考题型，跟着例题学会解题方法。')}<section class="filters">${selectors(f)}<label class="inlineSearch">${ico('search')}<input type="search" id="typeQuery" placeholder="搜索题型或知识点" maxlength="80" value="${esc(f.query)}"></label></section><div id="typeList">${typesList()}</div>`
}
function saved(){
 const cs=db.marks.map(C).filter(Boolean),ts=db.marks.map(T).filter(Boolean)
 return title('我的收藏','收藏的章节和知识点保存在当前浏览器中。')+(cs.length?`<h2 class="sub">章节 · ${cs.length}</h2><div class="cards grid">${cs.map(card).join('')}</div>`:'')+(ts.length?`<h2 class="sub">知识点与题型 · ${ts.length}</h2><div class="panel rows">${ts.map(t=>row(t,'saved',false)).join('')}</div>`:'')+(!cs.length&&!ts.length?empty('mark','还没有收藏','点击章节或知识点右上方的书签，就能在这里找到它。'):'')
}
function numbered(arr){return `<ol class="numbered">${arr.map(s=>`<li>${esc(s)}</li>`).join('')}</ol>`}
function lesson(){
 const t=T(ref),c=C(t.chapter),n=c.ids.indexOf(ref)
 return `<div class="crumb"><a href="#${origin}">${nav[origin]}</a>${ico('next',16)}<span>${grade(c.grade)}${term(c.term)}</span>${ico('next',16)}${c.name}</div>
 <div class="lesson">
 <aside class="panel"><div class="ctop">${cover(c)}<div><div class="meta">${c.cat}</div><h2>${c.name}</h2></div></div>
 <div class="toc">${c.ids.map((id,i)=>`<a class="${id===ref?'current':''}" href="#lesson/${id}/${origin}"><span>${db.correct.includes(id)?ico('check',16):i+1}</span>${esc(T(id).name)}</a>`).join('')}</div>
 <button class="btn soft" data-action="chapter" data-id="${c.id}">${ico('pen',17)}本章练习（${c.ids.length} 题）</button></aside>
 <div class="detail"><section class="panel reading"><div class="spread"><h1>${esc(t.name)}</h1>${mark(ref)}</div><p>${esc(t.definition)}</p>${diagram(t)}
 <hr><div class="sectiontitle">${ico('stack')}常考题型</div><h2>${esc(t.type)}</h2>${numbered(t.steps)}
 <div class="tip">${ico('idea',21)}<div><b>易错提醒</b>　${esc(t.tip)}</div></div></section>
 <section class="panel reading example"><div class="sectiontitle">${ico('book')}例题精讲</div><p>${esc(t.sample)}</p>
 <details ${origin==='types'?'open':''}><summary>查看分步解答 ${ico('chevron',17)}</summary>${numbered(t.solution)}</details></section>
 <section class="panel reading"><div class="sectiontitle">${ico('pen')}随堂练习</div><div id="inline">${question(inlineQ,true)}</div></section>
 <div class="spread bottomnav">${n>0?`<a class="btn light" href="#lesson/${c.ids[n-1]}/${origin}">上一个知识点</a>`:'<span></span>'}${n<c.ids.length-1?`<a class="btn primary" href="#lesson/${c.ids[n+1]}/${origin}">下一个知识点</a>`:`<a class="btn primary" href="#home">返回知识地图</a>`}</div>
 </div></div>`
}
