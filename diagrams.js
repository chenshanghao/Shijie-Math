const models={
 number:['拖动点的位置',-5,5,1,-3], angle:['改变夹角',25,155,5,55], quad:['改变对称轴的位置',-3,3,1,1],
 line:['改变斜率',-2,2,.5,1], inverse:['改变横坐标',1,6,1,2], slope:['改变锐角的度数',15,70,5,40],
 tangent:['改变切线段的长度',1,5,1,4], area:['改变三角形的高',1,5,1,4],circle:['改变圆心角',30,170,10,90],
 coordinate:['改变点的横坐标',-5,5,1,3], right:['改变一条直角边',1,6,1,3],sector:['改变所占百分比',5,95,5,25],
 symmetry:['改变点到对称轴的距离',1,5,1,3]
}
function scene(kind,v){
 const blue='#3479df',orange='#ed691d',gray='#8192ab',dark='#233650'
 const L=(d,color=blue,fill='none',extra='')=>`<path d="${d}" stroke="${color}" fill="${fill}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" ${extra}/>`
 const P=(x,y,s,c=dark,size=15)=>`<text x="${x}" y="${y}" font-size="${size}" fill="${c}" text-anchor="middle">${s}</text>`
 const dot=(x,y,c=orange,r=5)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`
 const circle=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" stroke="${blue}" fill="#eaf3ff" stroke-width="2.3"/>`
 const dash='stroke-dasharray="4 5"'
 const rng=(a,b)=>Array.from({length:b-a+1},(_,i)=>i+a)
 const val=x=>Number(x.toFixed(2))
 let s='',cap='',height=212
 if(kind==='number'){
  height=88
  s=L('M15 43H390l-8-5m8 5-8 5',gray)+rng(-5,5).map(i=>L('M'+(200+32*i)+' 37v6',gray)+P(200+32*i,66,i,i===v?orange:dark)).join('')+L(`M200 43H${200+32*v}`,orange)+dot(200+32*v,43)+P(200+32*v,24,'P',orange)
  cap=`P 表示 ${v}，到原点的距离是 ${Math.abs(v)}，它的相反数是 ${-v}。`
 }else if(kind==='angle'){
  let a=v*Math.PI/180,x=r=>r*Math.cos(a),y=r=>r*Math.sin(a)
  s=L('M40 106H360',gray)+L(`M${200-x(93)} ${106+y(93)}L${200+x(93)} ${106-y(93)}`)+L(`M200 106h35A35 35 0 0 0 ${200+x(35)} ${106-y(35)}Z`,orange,'#ffe8d6')+P(200+76*Math.cos(a/2),112-76*Math.sin(a/2),v+'°',orange)+P(200-85*Math.sin(a/2),112-85*Math.cos(a/2),180-v+'°')
  cap=`这两个邻补角的和始终是 ${v}°＋${180-v}°＝180°。`
 }else if(['quad','line','inverse','coordinate','symmetry'].includes(kind)){
  const X=x=>200+24*x,Y=y=>106-24*y
  const graph=fn=>L(rng(-148,148).filter(i=>isFinite(fn(i/20))).map((i,j)=>(!j||kind==='inverse'&&i===1?'M':'L')+X(i/20)+' '+Y(fn(i/20))).join(''))
  s=`<path d="${rng(-7,7).map(i=>'M'+X(i)+' 10v192').join('')+rng(-4,4).map(i=>'M32 '+Y(i)+'h336').join('')}" stroke="#e2ecf9"/>`+L('M20 106H382l-7-4m7 4-7 4M200 202V7l-4 7m4-7 4 7',gray)+P(389,126,'x')+P(217,19,'y')+P(187,122,'O')+P(224,122,1,gray,13)+P(188,87,1,gray,13)
  if(kind==='quad'){
   s+=L(`M${X(v)} 10v192`,orange,'none',dash)+graph(x=>(x-v)**2-2)+dot(X(v),Y(-2))
   cap=`y＝${v?'(x'+(v>0?'−':'＋')+Math.abs(v)+')':'x'}²−2，顶点为 (${v}，−2)，对称轴为 x＝${v}。`
  }else if(kind==='line'){
   s+=graph(x=>v*x+1)+dot(200,Y(1))+dot(X(1),Y(1+v))
   cap=`y＝${v===0?'1':(v===1?'':v===-1?'−':v)+'x＋1'}。${v===0?'斜率为 0，此时是常值函数。':'x 每增加 1，y 就'+(v>0?'增加 ':'减少 ')+Math.abs(v)+'。'}`
  }else if(kind==='inverse'){
   s+=L(`M200 106H${X(v)}V${Y(4/v)}H200Z`,orange,'#ffd69a70')+graph(x=>4/x)+dot(X(v),Y(4/v))
   cap=`y＝4/x，横坐标为 ${v} 时，纵坐标为 ${v===3?'4/3':v===6?'2/3':4/v}。矩形面积始终是 4。`
  }else if(kind==='symmetry'){
   s+=L(`M${X(-v)} 58H${X(v)}`,orange,'none',dash)+dot(X(-v),58)+dot(X(v),58,blue)+P(X(v),45,'A',blue)+P(X(-v),45,'B',orange)
   cap=`A(${v}，2) 与 B(${-v}，2) 关于 y 轴对称，纵坐标相同。`
  }else{
   s+=L(`M200 58H${X(v)}V106`,orange,'none',dash)+dot(X(v),58)+P(X(v),45,'P',orange)
   cap=`P(${v}，2) ${v===0?'在 y 轴上':'在第'+(v>0?'一':'二')+'象限'}，到 y 轴的距离为 ${Math.abs(v)}。`
  }
 }else if(kind==='tangent'){
  s=circle(140,121,72)+L('M140 121H212V'+(121-18*v)+'Z')+L('M212 14V204',orange)+L('M201 121v-11h11',gray)+P(127,133,'O')+P(227,133,'A')+P(229,126-18*v,'P')+P(176,141,4)+P(233,125-9*v,v,orange)+dot(212,121)+dot(212,121-18*v)
  cap=`半径 OA 垂直于切线 PA。OP²＝4²＋${v}²＝${16+v*v}。`
 }else if(kind==='circle'||kind==='sector'){
  const d=kind==='circle'?v:v*3.6,a=d*Math.PI/180,x=200+84*Math.sin(a),y=106-84*Math.cos(a)
  s=circle(200,106,84)+L(`M200 106V22A84 84 0 ${d>180?1:0} 1 ${x} ${y}Z`,orange,'#ffe4c7')+dot(200,106,blue,3)
  if(kind==='circle'){s+=L(`M200 22L116 106L${x} ${y}`)+P(200,16,'A')+P(298,110,'')+P(x+14,y+3,'B')+P(101,111,'C')+P(185,123,'O');cap=`同弧 AB 所对的圆心角是 ${v}°，圆周角 ∠ACB 是 ${v/2}°。`}
  else cap=`橙色部分占 ${v}%，对应圆心角为 360° × ${v}% ＝ ${val(d)}°。`
 }else if(kind==='area'){
  const y=175-v*28
  s=L(`M55 175 142 ${y} 345 175Z`,blue,'#e7f2ff')+L(`M142 ${y}L200 175H55Z`,orange,'#ffe7d1')+L(`M142 175V${y}`,gray,'none',dash)+P(142,y-12,'A')+P(55,198,'B')+P(200,198,'D')+P(345,198,'C')
  cap=`BC＝10，高为 ${v}。中线 AD 将面积 ${5*v} 平分，每部分是 ${2.5*v}。`
 }else{
  const a=v*Math.PI/180,w=kind==='right'?100:155*Math.cos(a),h=kind==='right'?v*25:155*Math.sin(a)
  s=L(`M120 179H${120+w}L120 ${179-h}Z`,blue,'#e8f2ff')+L('M120 167h12v12',gray)+P(120+w,199,'A')+P(108,181,'C')+P(112,169-h,'B')
  if(kind==='right'){s+=P(170,199,4)+P(95,183-h/2,v)+P(187,167-h/2,'c',orange);cap=`c²＝4²＋${v}²＝${16+v*v}，斜边长约为 ${val(Math.hypot(v,4))}。`}
  else{cap=`∠A＝${v}°，sin A ≈ ${val(Math.sin(a))}，cos A ≈ ${val(Math.cos(a))}，tan A ≈ ${val(Math.tan(a))}。`}
 }
 return `<svg role="img" aria-label="${cap}" viewBox="0 0 400 ${height}">${s}</svg><figcaption>${cap}</figcaption>`
}
function diagram(t){
 const key=Object.entries({
 number:/^7-1-|^7-8-3$/,angle:/^7-7-1$|^7-6-6$/,line:/^8-9-[234]$/,quad:/^9-2-[12]$/,inverse:/^9-6-[123]$/,slope:/^9-8-/,circle:/^9-4-[34]$/,sector:/^7-12-2$|^9-4-9$/,coordinate:/^7-9-1$/,symmetry:/^8-3-1$/,right:/^8-7-[12]$/,tangent:/^9-4-6$/,area:/^8-1-2$/
 }).find(([,re])=>re.test(t.id))?.[0]
 if(!key)return ''
 const [label,min,max,step,value]=models[key]
 return `<div class="model"><figure>${scene(key,value)}</figure><input type="range" aria-label="${label}" min="${min}" max="${max}" value="${value}" step="${step}" data-model="${key}"><figcaption>${label}，观察图形变化</figcaption></div>`
}
document.addEventListener('input',e=>{const m=e.target.dataset.model;if(m)document.querySelector('.model figure').innerHTML=scene(m,+e.target.value)})
