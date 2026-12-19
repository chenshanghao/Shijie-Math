const chapters=[],topics=[];
function addPoint(ch,row){
 const [name,definition,type,raw,tip,sample,method,prompt,items,explain]=row.trim().split('|').map(x=>x.trim())
 const choices=items.split('~').map(x=>x.trim()), steps=raw.split('~'), solution=method.split('~')
 const t={name,definition,type,steps,tip,sample,solution,prompt,choices,explain, chapter:ch.id, grade:ch.grade,cat:ch.cat,id:ch.id+'-'+(ch.ids.length+1)}
 ch.ids.push(t.id)
 topics.push(t)
}
function unit(grade,term,name,cat,summary,rows){
 const n=chapters.filter(x=>x.grade===grade).length+1
 const ch={id:grade+'-'+n,n,grade,term,name,cat,summary,ids:[]}
 chapters.push(ch)
 rows.trim().split(/\r?\n/).filter(x=>x.trim()).forEach(x=>addPoint(ch,x))
}
