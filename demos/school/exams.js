'use strict';
const examTerms=['Autumn Term 2026','Spring Term 2027'];
const examParts=[['first','First Test',20],['second','Second Test',20],['exam','Exam',60]];
function subjectList(group){
 return [...new Set(seed.people.filter(p=>p.groupId===group).flatMap(p=>(schoolSample.curriculum[p.id]||[]).map(x=>x[0])))];
}
function sampleExams(people){
 return people.flatMap((p,i)=>(schoolSample.curriculum[p.id]||[]).flatMap(([subject,topic],j)=>examParts.map(([kind,label,max],k)=>{
  const points=k===2?46+(i+j*2)%12:14+(i+j+k*2)%7;
  const comments=[`Making progress in ${topic.toLowerCase()}. Practise explaining one answer aloud.`,`More confident with ${topic.toLowerCase()}. Review one example before the next assessment.`,`Good understanding of ${topic.toLowerCase()}. Next term, show the steps behind each answer.`];
  return {id:'sample-exam-'+p.id+'-'+j+'-'+kind,group:p.groupId,subject,term:examTerms[0],kind,date:['2026-10-23','2026-11-20','2026-12-11'][k],title:subject+' · '+label,open:false,prompt:'',marks:{[p.id]:{points,comment:comments[k],published:true}},answers:{}};
 })));
}
function examSchedule(role,students){
 const groups=[...new Set(students.map(p=>p.groupId))],staff=['teacher','admin'].includes(role), student=role==='student'?students[0]:null;
 const all=data.exams.filter(e=>e.term===examTerm&&groups.includes(e.group));
 const visible=all.filter(e=>!examGroup||e.group===examGroup).slice().reverse().sort((a,b)=>b.date.localeCompare(a.date));
 const options=groups.flatMap(group=>subjectList(group).map(subject=>[JSON.stringify([group,subject]),className(groupById(group))+' · '+subject]));
 const create=staff?'<details class="card block"><summary>Create an exam or test</summary><form data-action="examCreate"><div class="grid">'+field('Class and subject','<select name="subject" required>'+select(options)+'</select>')+field('Term','<select name="term">'+select(examTerms.map(t=>[t,t]),examTerms[1])+'</select>')+field('Assessment type','<select name="kind">'+select(examParts.map(([id,label,max])=>[id,label+' · '+max+' marks']))+'</select>')+field('Date','<input type="date" name="date" required>')+'</div>'+field('Session name','<input name="title" maxlength="100" required placeholder="Example: Fractions check">')+field('Online question (optional)','<textarea name="prompt" maxlength="2000" placeholder="Leave blank for a classroom assessment."></textarea>')+'<label class="chips block"><input type="checkbox" name="open" value="yes"> Open for online answers now</label>'+button('Create session')+'</form></details>':'';
 const rows=visible.map(e=>{
  const [_,label,max]=examParts.find(x=>x[0]===e.kind);
  const learners=students.filter(p=>p.groupId===e.group);
  return '<article class="card"><div class="rowtop"><h3>'+esc(e.title)+'</h3>'+tag(e.open?'Open online':e.date>=schoolSample.today?'Scheduled':'Completed')+'</div><p>'+esc(className(groupById(e.group))+' · '+e.subject+' · '+label+' · '+fmt(e.date)+' · '+max+' marks')+'</p>'+
  (staff? '<details><summary>Enter marks and subject comments</summary>'+learners.map(p=>{
   const m=e.marks[p.id],answer=e.answers[p.id];
   return '<form class="exam-mark" data-action="examMark" data-id="'+esc(e.id)+'" data-student="'+esc(p.id)+'"><div class="rowtop"><h4>'+esc(p.name)+'</h4>'+tag(m?.published?'Published':m?'Draft':'No mark',m?.published?'good':'wait')+'</div>'+(answer?'<p class="paper"><strong>Submitted online</strong><br>'+esc(answer)+'</p>':'')+field('Mark out of '+max,'<input name="points" type="number" min="0" max="'+max+'" step="0.01" value="'+esc(m?.points??'')+'" required>')+field('Teacher comment for '+e.subject,'<textarea name="comment" maxlength="700" required>'+esc(m?.comment??'')+'</textarea>')+'<div class="chips"><button type="submit" class="action alt" value="draft">Save draft</button><button type="submit" class="action" value="publish">Publish result</button></div></form>';
  }).join('')+'</details>'+(e.prompt?'<p class="paper">'+esc(e.prompt)+'</p><form data-action="examToggle" data-id="'+esc(e.id)+'">'+button(e.open?'Close online submissions':'Open online submissions','alt sm')+'</form>':''):
  student&&e.prompt?(e.answers[student.id]?'<p class="paper"><strong>Your submitted answer</strong><br>'+esc(e.answers[student.id])+'</p>':e.open?'<form data-action="examAnswer" data-id="'+esc(e.id)+'"><p class="paper">'+esc(e.prompt)+'</p>'+field('Your exam answer','<textarea name="answer" required maxlength="3000"></textarea>')+button('Submit exam answer')+'</form>':''):'')+'</article>';
 }).join('');
 return heading('Exam sessions','First Test, Second Test and Exam are scheduled separately from practice quizzes.')+create+
 '<div class="card block"><div class="chips">'+field('Term','<select id="exam-term">'+select(examTerms.map(t=>[t,t]),examTerm)+'</select>')+(groups.length>1?field('Class section','<select id="exam-group">'+select([['','All assigned classes'],...groups.map(id=>[id,className(groupById(id))])],examGroup)+'</select>'):'')+jump(role,'grades','Open Results')+'</div></div>'+
 '<div class="stack">'+(rows||'<p class="card">No exam sessions in this term and class.</p>')+'</div>';
}
function formalResults(role,students){
 const staff=['teacher','admin'].includes(role);
 const shown=students.filter(p=>!examGroup||examGroup===p.groupId);
 return '<section class="block" aria-label="Formal exam results"><div class="rowtop"><div><h2>Term report cards</h2><p class="muted">'+(staff?'Edit or publish assessment marks in Exam sessions. Draft marks are staff-only.':'Only published marks and subject comments appear here.')+'</p></div>'+jump(role,'exams','Exam sessions')+'</div><div class="card block chips">'+field('Report term','<select id="exam-term">'+select(examTerms.map(t=>[t,t]),examTerm)+'</select>')+
 (new Set(students.map(p=>p.groupId)).size>1?field('Class section','<select id="exam-group">'+select([['','All assigned classes'],...[...new Set(students.map(p=>p.groupId))].map(id=>[id,className(groupById(id))])],examGroup)+'</select>'):'')+'</div><div class="stack">'+shown.map(p=>{
  const exams=data.exams.filter(e=>e.group===p.groupId&&e.term===examTerm);
  const subjects=subjectList(p.groupId);
  const records=(subject,kind)=>{const found=exams.find(e=>e.subject===subject&&e.kind===kind&&e.marks[p.id]);const m=found?.marks[p.id];return m&&(staff||m.published)?m:null;};
  return '<article class="card"><div class="rowtop"><h3>'+esc(p.name)+'</h3>'+tag(p.group)+'</div><p>'+esc(examTerm)+'</p><div class="timetable-scroll" tabindex="0" role="region" aria-label="Scrollable term report"><table class="lesson-table exam-report"><caption>Assessment breakdown by subject</caption><thead><tr><th scope="col">Subject</th>'+examParts.map(([_,label,max])=>'<th scope="col">'+label+'<small>out of '+max+'</small></th>').join('')+'<th scope="col">Total<small>out of 100</small></th></tr></thead><tbody>'+
 subjects.map(subject=>{const marks=examParts.map(([kind])=>records(subject,kind));const allPublic=marks.every(m=>m?.published);return '<tr><th scope="row">'+esc(subject)+'</th>'+marks.map(m=>'<td>'+(m?esc(m.points)+(m.published?'':' <small>Draft</small>'):'<span class="muted">—</span>')+'</td>').join('')+'<td>'+(allPublic?esc(Math.round(marks.reduce((a,m)=>a+m.points,0)*100)/100):'—')+'</td></tr>'}).join('')+'</tbody></table></div>'+
 '<details class="block" open><summary>Teacher comments by subject</summary><ul class="checklist">'+subjects.map(subject=>'<li><div><strong>'+esc(subject)+'</strong>'+examParts.map(([kind,label])=>{const m=records(subject,kind);return m?'<small><b>'+esc(label)+(m.published?'':' · Draft')+':</b> '+esc(m.comment)+'</small>':''}).join('')+(examParts.some(([kind])=>records(subject,kind))?'':'<small>No comments published for this subject yet.</small>')+'</div></li>').join('')+'</ul></details></article>';
 }).join('')+'</div></section>';
}
function attendanceCalendar(rows){
 const map=Object.fromEntries(rows), d=new Date(attendanceMonth+'-01T12:00:00Z'), days=new Date(Date.UTC(d.getUTCFullYear(),d.getUTCMonth()+1,0)).getUTCDate();
 const labels={Present:['P','good'],Absent:['A','late'],Late:['L','wait'],Excused:['E','wait']};
 const cells=[...Array((d.getUTCDay()+6)%7)].map(()=>'<td></td>').concat(Array.from({length:days},(_,i)=>{
  const date=attendanceMonth+'-'+String(i+1).padStart(2,'0'),st=map[date], style=labels[st]||['',''];
  return '<td><time datetime="'+date+'">'+(i+1)+'</time><span class="chip '+style[1]+'" title="'+esc(st||'Not recorded')+'" aria-label="'+esc(st||'Not recorded')+'">'+(style[0]||'·')+'</span></td>';
 }));
 while(cells.length%7)cells.push('<td></td>');
 return '<details class="block"><summary>View monthly attendance grid</summary><div class="attendance-grid" tabindex="0" role="region" aria-label="Attendance calendar"><table><caption>'+esc(new Intl.DateTimeFormat('en',{year:'numeric',month:'long',timeZone:'UTC'}).format(d))+'</caption><thead><tr>'+['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map(x=>'<th scope="col">'+x+'</th>').join('')+'</tr></thead><tbody>'+Array.from({length:cells.length/7},(_,i)=>'<tr>'+cells.slice(i*7,i*7+7).join('')+'</tr>').join('')+'</tbody></table></div><small>P Present · A Absent · L Late · E Excused · · Not recorded</small></details>';
}
