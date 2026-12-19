function practice(){
 const f=filters.practice,n=filterTopics(f).length
 return title('专项练习','选择范围，系统会随机组题。每题作答后都能查看解析。')+`<div class="practice">
 <section class="panel reading config"><div class="sectiontitle">${ico('target')}自定义练习</div>
 <div class="filters">${selectors(f)}</div>
 <h3>练习题数</h3><div class="numbers">${[5,10,15,0].map(i=>`<button class="${f.count===i?'on':''}" data-id="${i}" data-action="count">${i===0?'全部':i+' 题'}</button>`).join('')}</div>
 <p class="muted">当前范围有 ${n} 道题，本次练习 ${Math.min(n,f.count||n)} 道。</p>
 <button class="btn primary" data-action="start" ${n?'':'disabled'}>${ico('pen',18)}开始练习</button></section>
 <aside class="panel quick"><img src="fox.png" alt=""><h2>快速开始</h2><p>随机抽取 5 道题，复习不同章节。</p>
 <button data-action="random" class="btn soft">${ico('dice',18)}随机练习</button><a href="#errors" class="btn light">${ico('retry',18)}错题重练（${countErrors()}）</a></aside></div>`
}
function errors(){
 const f=filters.errors,ts=filterTopics(f).filter(t=>db.wrong[t.id]).sort((a,b)=>db.wrong[b.id].when-db.wrong[a.id].when)
 return title('错题本','答错的题会自动收录。再次答对后，题目会自动移出错题本。')+(!countErrors()?empty('check','没有待复习的错题','做一组练习，看看哪些知识点还需要巩固。','#practice','去练习'):`<div class="filters">${selectors(f)}<button class="btn primary" data-action="review" ${ts.length?'':'disabled'}>${ico('retry',18)}重练筛选结果（${ts.length}）</button></div>
 <div class="mistakes">${ts.map(t=>`<section class="panel reading"><div class="spread"><span class="label">${grade(t.grade)} · ${C(t.chapter).name}</span><button data-action="one" data-id="${t.id}" class="textbtn">再做一次</button></div>
 <p>${esc(t.prompt)}</p><div class="badtext">上次选择　${esc(t.choices[db.wrong[t.id].pick])}</div>
 <details><summary>查看解析 ${ico('chevron',17)}</summary><p>正确答案　${esc(t.choices[0])}</p>${esc(t.explain)}</details>
 <a href="#lesson/${t.id}/errors" class="textbtn">${ico('book',17)}${esc(t.type)}</a></section>`).join('')||'<p>当前筛选范围内没有错题。</p>'}</div>`)
}
function start(ts,name){
 if(!ts.length)return
 test={title:name,code:Date.now().toString(36),qs:ts.map(setup),index:0,from:location.hash.slice(1)||'home'}
 go('quiz/'+test.code)
}
function question(q,inline=false){
 const t=T(q.id),chosen=q.pick!==null,right=q.pick===0
 return `<p class="prompt">${esc(t.prompt)}</p>
 <div class="answers">${q.order.map((idx,i)=>`<button data-action="answer" data-id="${idx}" class="answer ${chosen?(idx===0?'good':q.pick===idx?'bad':''):''}" ${chosen?'disabled':''}><span>${'ABCD'[i]}</span><div>${esc(t.choices[idx])}</div>${chosen&&(q.pick===idx||!idx)?ico(idx===0?'check':'close',20):''}</button>`).join('')}</div>
 ${chosen?`<div class="feedback ${right?'success':'miss'}"><b>${right?'回答正确！':('正确答案是 '+ 'ABCD'[q.order.indexOf(0)]+'，已加入错题本。')}</b><div>${esc(t.explain)}</div>
 ${inline?'':`<details><summary>回顾解题方法 ${ico('chevron',16)}</summary>${numbered(t.steps)}</details>`}</div>`:''}`
}
function quiz(){
 const {qs,index,title:name,from}=test, q=qs[index],correct=qs.filter(x=>x.pick===0).length
 if(!q)return `<section class="panel reading quiz result"><div class="sectiontitle">${ico('check')}练习完成</div>
 <h1>答对 ${correct} / ${qs.length} 题</h1><p>${correct===qs.length?'全部答对，试试其他章节吧！':'下面这些题还需要再复习一次。'}</p>
 ${qs.filter(x=>x.pick).map(x=>row(T(x.id),'errors')).join('')}
 <div class="actions">${correct!==qs.length?'<button class="btn primary" data-action="redo">重练本次错题</button>':'<button class="btn primary" data-action="again">再练一次</button>'}<a class="btn light" href="#${esc(from)}">返回</a></div></section>`
 const t=T(q.id),c=C(t.chapter)
 return `<div class="quiz"><div class="spread"><h2>${name}</h2><button class="textbtn" data-action="quit">结束练习</button></div>
 <div class="track"><div style="width:${100*(index+Number(q.pick!==null))/qs.length}%"></div></div>
 <section class="panel reading"><div class="spread"><div class="meta"><b>第 ${index+1} / ${qs.length} 题</b>　${grade(t.grade)} · ${c.name}</div>${mark(t.id)}</div>${question(q)}
 <div class="spread quizbottom"><span class="muted">已答对 ${correct} 题</span><button class="btn primary" data-action="next" ${q.pick===null?'disabled':''}>${index+1===qs.length?'查看成绩':'下一题'}</button></div></section></div>`
}
function answer(idx){
 const q=mode==='lesson'?inlineQ:test.qs[test.index]
 if(q.pick!==null)return
 q.pick=idx;db.total++
 if(!idx){db.hits++;if(!db.correct.includes(q.id))db.correct.push(q.id);delete db.wrong[q.id]}
 else db.wrong[q.id]={pick:idx,when:Date.now()}
 save();header()
 if(mode==='lesson'){$('#inline').innerHTML=question(q,true);if(!idx)$('.current span').innerHTML=ico('check',16)}
 else app.innerHTML=quiz()
 let fb=$('.feedback')
 if(fb.getBoundingClientRect().bottom>innerHeight-20)fb.scrollIntoView({block:'center',behavior:'smooth'})
}
function popup(h,body,cls=''){
 modal.className=cls
 modal.innerHTML=`<div class="spread dialogTitle"><h2>${h}</h2><button class="iconbtn" data-action="close" aria-label="关闭">${ico('close',24)}</button></div><div class="dialogBody">${body}</div>`
 if(!modal.open)modal.showModal()
}
function progress(){
 popup('我的学习记录',`<div class="stats">${[[db.read.length,'已读知识点'],[db.total,'已答题'],[db.total?Math.round(db.hits/db.total*100)+'%':'—','正确率']].map(([n,w])=>`<div><b>${n}</b>${w}</div>`).join('')}</div>
 <h3>阅读进度</h3>${[7,8,9].map(g=>{const arr=topics.filter(t=>t.grade===g),read=arr.filter(t=>db.read.includes(t.id)).length;return `<div class="spread"><span>${grade(g)}</span><span class="muted">${read} / ${arr.length}</span></div><div class="track"><div style="width:${100*read/arr.length}%"></div></div>`}).join('')}
 <h3>最近学习</h3>${db.history.map(T).filter(Boolean).map(t=>row(t,'home',false)).join('')||'<p>从知识地图中选择章节，开始学习吧。</p>'}
 <p class="muted">${available?'记录仅保存在当前浏览器中。打开知识点即计入阅读进度，正确率按所有答题次数计算。':'当前浏览器不支持本地存储，刷新后学习记录将丢失。'}</p>`)
}
function searchResults(value){
 const found=topics.filter(t=>contains(t,value))
 $('#found').innerHTML=value.trim()?`<p class="muted">找到 ${found.length} 个知识点和相关题型</p>${found.map(t=>row(t,'home',false)).join('')||'<p>换个关键词试试，比如“一次函数”。</p>'}`:`<h3>按知识领域查找</h3><div class="hot">${categories.map(k=>`<button data-action="domain" data-id="${k}">${k}</button>`).join('')}</div><h3>常见知识点</h3><div class="hot">${['绝对值','一元一次方程','勾股定理','二次函数','圆周角','概率'].map(k=>`<button data-action="keyword" data-id="${k}">${k}</button>`).join('')}</div>`
}
function search(){
 popup('搜索知识点、题型',`<label class="inlineSearch">${ico('search')}<input type="search" placeholder="输入知识点、题型或例题关键词" id="globalQuery" maxlength="80"></label><div id="found"></div>`,'searchBox')
 searchResults('');$('#globalQuery').focus()
}
function about(){
 popup('课程说明与学习记录',`<p>课程按七至九年级常见的人教版教学顺序整理，覆盖数与代数、图形与几何、统计与概率、综合与实践。不同教材的章节名称和册次可能有差异，可用搜索快速定位。</p>
 <p>选题参考<a class="textbtn" target="_blank" rel="noopener" href="https://www.moe.gov.cn/srcsite/A26/s8001/202204/t20220420_619921.html">教育部《义务教育数学课程标准》</a>。例题和练习均为自编的典型题，“常考”用于归类常见考法，不代表各地考试频次排名。</p>
 <p>打开知识点即记录阅读进度。练习作答后自动批改，错题答对后移出错题本。收藏及答题记录仅保存在本浏览器内，清理浏览数据会移除记录。</p><button class="btn primary" data-action="progress">查看学习记录</button>`)
}
document.addEventListener('click',e=>{
 if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close();return}
 const a=e.target.closest('a')
 if(a?.hash){if(modal.open)modal.close();if(a.hash===location.hash){e.preventDefault();window.scrollTo(0,0)}return}
 const el=e.target.closest('[data-action]');if(!el)return
 const {action,id}=el.dataset,f=filters[mode]
 switch(action){
 case 'grade':case 'view':case 'term':
 if(action==='grade'&&db.grade!==+id)db.term=1
 db[action]=action==='view'?id:+id;save();app.innerHTML=home();break
 case 'save':{
 const had=db.marks.includes(id)
 db.marks=had?db.marks.filter(k=>k!==id):[id,...db.marks];save()
 $$('button.bookmark').filter(b=>b.dataset.id===id).forEach(b=>b.outerHTML=mark(id))
 if(mode==='saved')app.innerHTML=saved()
 toast(had?'已取消收藏':'已加入我的收藏');break}
 case 'search':search();break
 case 'keyword':$('#globalQuery').value=id;searchResults(id);break
 case 'domain':Object.assign(filters.types,{grade:'',cat:id,chapter:'',query:''});go('types');break
 case 'clear':Object.assign(f,{grade:'',cat:'',chapter:'',query:''});app.innerHTML=types();break
 case 'progress':progress();break
 case 'about':about();break
 case 'close':modal.close();break
 case 'count':f.count=+id;app.innerHTML=practice();break
 case 'random':{const scope=mode==='home'?topics.filter(t=>visible().some(c=>c.id===t.chapter)):topics;start(shuffle(scope).slice(0,5),mode==='home'?grade(db.grade)+term(db.term)+' · 随机练习':'随机练习');break}
 case 'start':start(shuffle(filterTopics(f)).slice(0,f.count||topics.length),'专项练习');break
 case 'chapter':start(shuffle(C(id).ids.map(T)),C(id).name+' · 本章练习');break
 case 'review':start(shuffle(filterTopics(f).filter(t=>db.wrong[t.id])),'错题重练');break
 case 'one':start([T(id)],'错题重练');break
 case 'answer':answer(+id);break
 case 'next':test.index++;app.innerHTML=quiz();window.scrollTo(0,0);break
 case 'again':case 'redo':{const old=test;start(shuffle(old.qs.filter(q=>action==='again'||q.pick).map(q=>T(q.id))),action==='again'?old.title:'错题重练');test.from=old.from;break}
 case 'quit':popup('结束本次练习？',`<p>已答题目的结果已经保存，剩余题目将结束作答。</p><div class="actions"><button class="btn primary" data-action="close">继续练习</button><button class="btn light" data-action="exit">确认结束</button></div>`);break
 case 'exit':go(test.from);break
 }
})
document.addEventListener('change',e=>{
 const k=e.target.dataset.field
 if(!k)return
 const f=filters[mode];f[k]=e.target.value;if(k!=='chapter')f.chapter=''
 app.innerHTML=({types,practice,errors})[mode]()
})
document.addEventListener('input',e=>{
 if(e.target.id==='globalQuery')searchResults(e.target.value)
 if(e.target.id==='typeQuery'){filters.types.query=e.target.value;$('#typeList').innerHTML=typesList()}
})
document.addEventListener('keydown',e=>{if(e.key==='/'&&!modal.open&&!e.ctrlKey&&!e.metaKey&&!['INPUT','SELECT'].includes(e.target.tagName)){e.preventDefault();search()}})
window.addEventListener('hashchange',route)
route()
