const paths={
 book:'M12 6C8 3 5 4 2 4.8v14C5 18 8 17 12 20c4-3 7-2 10-1.2v-14C19 4 16 3 12 6v14',
 stack:'m12 3 10 5-10 5L2 8z M2 12l10 5 10-5 M2 16l10 5 10-5',
 dice:'M8 3h8q5 0 5 5v8q0 5-5 5H8q-5 0-5-5V8q0-5 5-5 M7.8 7.8h.4v.4h-.4z M15.8 7.8h.4v.4h-.4z M11.8 11.8h.4v.4h-.4z M7.8 15.8h.4v.4h-.4z M15.8 15.8h.4v.4h-.4z',
 search:'M18.4 10.6a7.8 7.8 0 1 0-15.6 0 7.8 7.8 0 0 0 15.6 0ZM16 16l5.3 5.3',
 mark:'M5.3 5q0-2.3 2.3-2.3h8.8q2.3 0 2.3 2.3v15.1q0 1.6-1.3.7L12 17l-5.4 3.8q-1.3.9-1.3-.7Z',
 star:'m12 2 3.2 6.4 7 .98-5.1 5L18.4 22 12 18.5 5.6 22l1.3-7.6-5.1-5 7-.98Z',
 check:'m5 12 4.5 4.5 9.8-10',
 chevron:'m6 9 6 6 6-6',
 next:'m9 6 6 6-6 6',
 close:'M6 6l12 12M6 18 18 6',
 grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 list:'M8 5h13M8 12h13M8 19h13M3 5h.2M3 12h.2M3 19h.2',
 note:'M14 3H6q-2 0-2 2v14q0 2 2 2h12q2 0 2-2V9l-6-6v6h6 M8 12h8M8 16h5',
 pen:'m3 21 5-1L21 7c1-1-3-5-4-4L4 16zM14 6l4 4M4 16l4 4',
 target:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0ZM12 12h.1',
 idea:'M9 17c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9z M10 21h4M12 17v-6l2-2m-2 2-2-2',
 clock:'M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 1 1 19 0ZM12 6v6l4 2',
 alert:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM12 7v6m0 3v.2',
 chart:'M5 20v-7m7 7V4m7 16V9',
 retry:'M3 4v6h6M3.5 10a9 9 0 1 1 2 8',
 user:'M16 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM4 21v-1a6 5 0 0 1 6-5h4a6 5 0 0 1 6 5v1'
}
function ico(k,w=20){return '<svg class="ico i-'+k+'" width="'+w+'" height="'+w+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+paths[k]+'"/></svg>'}
const logo='<svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true"><path fill="#ff742f" d="M1 11Q1 8 4 9l13 5q3 1 3 4v21L4 33q-3-1-3-4z"/><path fill="#ff5617" d="M22 19q0-3 3-4l13-6q3-1 3 2v18q0 3-3 4l-16 6z"/><path fill="#ffa928" d="M9 5q-1-3 3-2l10 4 7-3q4-1 3 3l-10 6z"/><path d="m27 26 8-4m-8 9 8-4" stroke="white" stroke-width="2.4" stroke-linecap="round"/></svg>'
const coverColors=[['#407dfb','#eaf2ff'],['#10b38b','#e2f8f1'],['#8956e8','#f1ebff'],['#f0971a','#fff3da'],['#18a6cf','#e2f7ff'],['#fb704a','#ffede7']]
function cover(c){
 let ix= (c.n-1)%6, [ink,bg]=coverColors[ix],n=c.name
 const sym=(s,size=26,y=34)=>'<text x="24" y="'+y+'" font-family="Cambria, Georgia, serif" font-size="'+size+'" font-weight="bold" font-style="italic" fill="currentColor" stroke="none" text-anchor="middle">'+s+'</text>'
 const p=d=>'<path d="'+d+'"/>',poly=d=>'<path fill="currentColor" fill-opacity=".15" d="'+d+'"/>'
 const ring=(x,y,r,fill='none')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'"/>'
 const axis=p('M4 35h39l-4-4m4 4-4 4M13 44V5l-4 4m4-4 4 4')
 const icons=[
 p('M4 26h40m-5-5 5 5-5 5M9 22v4m9-6v6m9-4v4m8-6v6')+'<g font-size="13" fill="currentColor" stroke="none" font-weight="800"><text x="5" y="16">−1</text><text x="14" y="41">0</text><text x="30" y="16">1</text></g>',
 p('M6 14h13m-6.5-6.5v13M29 14h13M8 30l10 10M8 40l10-10M29 35h13m-6.5-6h.1m-.1 12h.1'),
 sym('x²',35,36),sym('x+y',22,31),
 p('m7 13 34-4M24 6v33M16 40h16M11 14l-7 14h14zM37 11l-7 14h14z')+poly('M4 28q7 11 14 0zM30 25q7 11 14 0z'),
 poly('m24 4 17 9-17 10-17-10zM24 23v20l17-10V13')+p('M7 13v20l17 10'),
 ]
 let shape=icons[ix]
 if(n.includes('平行线'))shape=p('M5 17h38M5 33h38M14 43 33 5')+poly('M27 17h10a10 10 0 0 0-5-9Z')
 else if(n.includes('坐标'))shape=axis+p('M18 26 37 11')+ring(37,11,2,'currentColor')
 else if(n.includes('实数')||n.includes('根式'))shape=sym('√2',28)
 else if(n.includes('不等式'))shape=sym('x≥2',22,31)
 else if(n.includes('方程组'))shape=sym('{x,y}',19,30)
 else if(n.includes('一元二次'))shape=sym('x²+a',19,30)
 else if(n.includes('圆'))shape=ring(24,24,18)+poly('M24 6v18l16-8A18 18 0 0 0 24 6Z')+ring(24,24,1.5,'currentColor')
 else if(n.includes('轴对称'))shape=p('M24 4v4m0 6v4m0 6v4m0 6v4m0 5v1')+poly('M5 34h13V10zM43 34H30V10z')
 else if(n.includes('三角')||n.includes('勾股'))shape=poly('M6 38h36L6 9Z')+p('M6 31h7v7')
 else if(n.includes('旋转'))shape=poly('M8 24h14V7ZM24 40V26h17Z')+p('M29 6q10 3 12 12m-6-2 6 2 1-6')
 else if(n.includes('四边形'))shape=poly('M15 10h28L33 38H5z')+p('M15 10 33 38')
 else if(n.includes('相似')||n.includes('全等'))shape=poly('M5 32V9l25 23zM43 16v23L18 16z')
 else if(n.includes('函数'))shape=axis+p(n.includes('二次')?'M6 10Q23 57 41 6':n.includes('反比例')?'M18 6Q19 28 42 29M4 38Q9 38 9 44':'M5 39 41 7')
 else if(n.includes('数据'))shape=poly('M6 25h7v15H6zM21 15h7v25h-7zM36 6h7v34h-7z')
 else if(n.includes('概率'))shape=poly('M22 7a17 17 0 1 0 19 19H22Z M27 4v17h17A17 17 0 0 0 27 4Z')
 else if(n==='分式')shape=p('M11 24h26')+sym('a',20,19)+sym('b',20,43)
 else if(n.includes('乘法'))shape=sym('ab',28)
 else if(c.cat==='综合与实践')shape=poly('M6 40h35L6 6z')+p('M13 32h9l-9-9zM6 16h3m-3 6h3')
 return '<span class="cover" style="color:'+ink+';background:'+bg+'"><svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="'+(ix===1?'4':'3')+'" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+shape+'</svg></span>'
}
