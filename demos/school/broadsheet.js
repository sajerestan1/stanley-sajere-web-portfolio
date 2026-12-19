'use strict';
const broadYears=[...new Set(schoolGroups.map(g=>g.year))];
let broadYear='Year 4',broadClass='',broadTerm=examTerms[0],broadSubject='';
function broadModel(){
 const groups=schoolGroups.filter(g=>g.year===broadYear&&(!broadClass||g.id===broadClass));
 const keys=new Set(groups.map(g=>g.id));
 const subjects=[...new Set(groups.flatMap(g=>subjectList(g.id)))].sort();
 const selected=broadSubject&&subjects.includes(broadSubject)?[broadSubject]:subjects;
 const exams=data.exams.filter(e=>e.term===broadTerm&&keys.has(e.group));
 const index=new Map(exams.map(e=>[JSON.stringify([e.group,e.subject,e.kind]),e]));
 const rows=data.people.filter(p=>keys.has(p.groupId)).slice().sort((a,b)=>a.group.localeCompare(b.group)||a.name.localeCompare(b.name)).map(p=>{
  const enrolled=new Set(subjectList(p.groupId));
  const fields=selected.map(subject=>{
   if(!enrolled.has(subject))return null;
   const marks=examParts.map(([kind])=>index.get(JSON.stringify([p.groupId,subject,kind]))?.marks[p.id]).map(m=>m?.published?m:null);
   return {marks,total:marks.every(Boolean)?Math.round(marks.reduce((t,m)=>t+m.points,0)*100)/100:null};
  });
  const required=fields.filter(Boolean), complete=required.length&&required.every(f=>f.total!==null);
  return {p,fields,mean:complete?Math.round(required.reduce((t,f)=>t+f.total,0)*100/required.length)/100:null};
 });
 return {groups,selected,rows,caption:(broadClass?className(groupById(broadClass)):broadYear+' · all sections')+' · '+broadTerm};
}
const broadNum=n=>n==null?'—':String(n);
function broadCSV(){
 const {caption,selected,rows}=broadModel();
 const multi=selected.length!==1;
 const col=['Student','Class','Enrollment','Term',...selected.flatMap(s=>[
  ...examParts.flatMap(([,label,max])=>[s+' '+label+' /'+max,s+' '+label+' comment']),s+' Total /100'
 ]),...(multi?['Average of selected subjects /100']:[])];
 const values=rows.map(({p,fields,mean})=>[
  p.name,p.group,p.active?'Active':'Paused',broadTerm,
  ...fields.flatMap(f=>f?[...f.marks.flatMap(m=>[m?.points??'',m?.comment??'']),f.total??'']:['','','','','','','']),
  ...(multi?[mean??'']:[])
 ]);
 const safe=v=>{
  const t=String(v??'');
  const literal=typeof v==='string'&&/^\s*[=+\-@\t\r\n]/.test(t)?"'"+t:t;
  return '"'+literal.replace(/"/g,'""')+'"';
 };
 return {name:'buildforge-'+caption.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/-$/,'')+'.csv',body:'\uFEFF'+[col,...values].map(row=>row.map(safe).join(',')).join('\r\n')+'\r\n'};
}
function broadPage(){
 const allGroups=schoolGroups.filter(g=>g.year===broadYear);
 const subjectOptions=[...new Set(allGroups.filter(g=>!broadClass||g.id===broadClass).flatMap(g=>subjectList(g.id)))].sort();
 const {groups,selected,rows,caption}=broadModel(), multi=selected.length!==1;
 const rowCells=rows.map(({p,fields,mean})=>'<tr><th scope="row">'+esc(p.name)+(p.active?'':'<small>Paused</small>')+'</th><td>'+esc(p.group)+'</td>'+
 fields.map(f=>!f?'<td><span class="muted" aria-label="Not enrolled">N/E</span></td>':multi?'<td>'+esc(broadNum(f.total))+'</td>':f.marks.map(m=>'<td>'+esc(broadNum(m?.points))+(m?.comment?'<small>'+esc(m.comment)+'</small>':'')+'</td>').join('')+'<td><strong>'+esc(broadNum(f.total))+'</strong></td>').join('')+
 (multi?'<td><strong>'+esc(broadNum(mean))+'</strong></td>':'')+'</tr>').join('');
 return heading('Results Broadsheet','Compare published exam marks across a class or a whole year group. This view is for school admins.')+
 '<div class="card block"><div class="grid broad-pickers">'+field('Year group','<select id="broad-year">'+select(broadYears.map(y=>[y,y]),broadYear)+'</select>')+
 field('Class section','<select id="broad-class">'+select([['','All sections'],...allGroups.map(g=>[g.id,className(g)])],broadClass)+'</select>')+
 field('Term','<select id="broad-term">'+select(examTerms.map(t=>[t,t]),broadTerm)+'</select>')+
 field('Subject','<select id="broad-subject">'+select([['','All subjects'],...subjectOptions.map(s=>[s,s])],broadSubject)+'</select>')+
 '</div><div class="rowtop"><p>'+esc(rows.length+' '+(rows.length===1?'learner':'learners')+' · '+groups.length+' '+(groups.length===1?'section':'sections'))+'</p><button type="button" class="action" data-broad-export>Download CSV</button></div></div>'+
 '<div class="timetable-scroll" tabindex="0" role="region" aria-label="Scrollable results broadsheet"><table class="lesson-table broad-table"><caption>'+esc(caption+(multi?'':' · '+selected[0]))+'</caption><thead><tr><th scope="col">Student</th><th scope="col">Class</th>'+
 (multi?selected.map(s=>'<th scope="col">'+esc(s)+'<small>out of 100</small></th>').join('')+'<th scope="col">Average<small>out of 100</small></th>':examParts.map(([,label,max])=>'<th scope="col">'+esc(label)+'<small>out of '+max+'</small></th>').join('')+'<th scope="col">Total<small>out of 100</small></th>')+
 '</tr></thead><tbody>'+rowCells+'</tbody></table></div><p class="muted block"><small>— means the result is not fully published; it is not zero. N/E means the learner is not enrolled in that subject. Select one subject to see its test marks and comments. The CSV includes published component marks and comments for the subjects shown.</small></p>';
}
function resetBroad(){
 broadYear='Year 4';broadClass='';broadTerm=examTerms[0];broadSubject='';
}
