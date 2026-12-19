'use strict';
const labels={student:'Student',parent:'Parent',teacher:'Teacher',admin:'School admin'};
const names={home:'Home',classes:'Library',academics:'Academics',work:'Assignments',submissions:'Submissions',grades:'Results',broadsheet:'Results Broadsheet',attendance:'Attendance',leave:'Leave requests',live:'Live Classroom',calendar:'Timetable & Calendar',assessments:'Practice quizzes',exams:'Exam sessions',announcements:'Communication Center',people:'People',teacherAccess:'Teacher access',billing:'Plan preview'};
const menus={student:['home','work','academics','classes','announcements','grades','attendance'],parent:['home','work','academics','classes','announcements','grades','attendance'],teacher:['home','work','submissions','academics','classes','announcements','grades','attendance'],admin:['home','people','teacherAccess','academics','work','submissions','classes','announcements','grades','broadsheet','attendance','billing']};
for(const menu of Object.values(menus)){menu.splice(menu.indexOf('academics')+1,0,'calendar','assessments','exams');menu.splice(menu.indexOf('attendance')+1,0,'leave');if(menu!==menus.parent)menu.splice(menu.indexOf('announcements'),0,'live');}
const originalGroups={aya:'pre-a',leo:'y4-a',maya:'y9-a'};
function className(g){return g?g.year+' '+g.arm:''}
const seed={people:[
{id:'aya',name:'Aya Demo',level:'Preschool',group:'Sunshine Room',subject:'Early learning',contact:'Jordan Demo',active:true,resource:'Colour hunt: Find three objects in different colours. Name the colour of each object aloud before you draw it.'},
{id:'leo',name:'Leo Demo',level:'Primary',group:'Year 4',subject:'Mathematics',contact:'Morgan Demo',active:true,resource:'Fractions starter: Draw a rectangle and divide it into four equal parts. Shade one part. You have shaded one quarter.'},
{id:'maya',name:'Maya Demo',level:'Secondary',group:'Year 9',subject:'Biology',contact:'Sam Demo',active:true,resource:'Cell lab notes: Sketch a plant cell and identify the cell wall, nucleus and chloroplasts. Explain one job each structure does.'}
 ],work:Object.entries(schoolSample.work).flatMap(([student,items])=>items.map(([id,subject,title,kind,due,task,submission='',grade='',feedback=''])=>({id,student,subject,title,kind,due,task,submission,grade,feedback,submitted:Boolean(submission)}))),
 attendance:{aya:'Present',leo:'Present',maya:'Present'},attendanceHistory:schoolSample.attendanceHistory,announcements:schoolSample.announcements,resources:[]};
for(const p of seed.people){p.groupId=originalGroups[p.id];p.group=className(groupById(p.groupId))}
for(const p of armB){
 const g=groupById(p.groupId);
 seed.people.push({...p,level:g.level,group:className(g),active:true});
 const extras={
 nia:[['Language & Literacy','Tell a two-part story','Describe what happens first and next in a story about two friends finding a red kite.'],['Creative Play','Shapes around us','Find two circles and one triangle indoors. Draw one of them.']],
 isaac:[['Mathematics','Compare two fractions','Draw the same rectangle twice. Shade one half of the first and one quarter of the second. Which is larger?'],['Science','The shadow investigation','Place a toy in sunlight. Draw its shadow, then check it again one hour later.']],
 imani:[['Mathematics','Read a line graph','Plot (0,0), (1,4), and (2,8). Describe what the slope tells you.'],['Chemistry','Particles in solids and liquids','Sketch how particles are arranged in ice and water. Label one difference.']]
 };
 schoolSample.curriculum[p.id]=[[p.subject,p.title+' · Lesson guide',p.resource],...extras[p.id]];
 seed.work.push({id:p.id+'-open',student:p.id,subject:p.subject,title:p.title,kind:'Homework',due:'2026-12-17',task:p.task,submission:'',grade:'',feedback:'',submitted:false},{id:p.id+'-graded',student:p.id,subject:p.subject,title:p.title+' · Practice',kind:'Classwork',due:'2026-12-14',task:p.task,submission:p.answer,grade:90,feedback:p.feedback,submitted:true});
 seed.attendance[p.id]='Present';seed.attendanceHistory[p.id]=[['2026-12-15','Present'],['2026-12-14','Present'],['2026-12-11','Present']];
}
for(const p of armB){for(const [i,[title,task,submission]] of subjectWork[p.id].entries()){seed.work.push({id:p.id+'-extra-'+i,student:p.id,subject:p.subject,title,kind:i===0?'Homework':'Classwork',due:['2026-12-11','2026-12-14','2026-12-18'][i],task,submission,grade:'',feedback:'',submitted:Boolean(submission)})}}
seed.register=Object.fromEntries(seed.people.map(p=>[p.id,Object.fromEntries([...monthNovember(p.id),...(seed.attendanceHistory[p.id]||[])])]));
const pendingTeacher={id:'pending-y4-b',name:'Ms. Hart',groupId:'y4-b'};
const teacherProfiles=[...schoolGroups.map(g=>({id:g.id,name:g.teacher,groupId:g.id})),pendingTeacher];
const teacherProfile=id=>teacherProfiles.find(t=>t.id===id);
const teacherGroup=id=>groupById(teacherProfile(id)?.groupId);
seed.teacherAccess=Object.fromEntries(teacherProfiles.map(t=>[t.id,t.id!==pendingTeacher.id]));
seed.audit=['14 Dec · Mr. Cole published Leo Demo’s multiplication result.','12 Dec · Ms. Ellis posted a Reception A reading reminder.','10 Dec · School office verified Reception B’s teacher assignment.'];
seed.messages=[{student:'leo',from:'teacher',body:'Hi Morgan, Leo’s multiplication feedback is ready in Academics → Results.'},{student:'isaac',from:'teacher',body:'Hi Avery, Isaac’s opening-line feedback is ready in Academics → Results.'}];
for(const p of seed.people){
 const story=classStories[p.groupId];
 seed.announcements.push({id:'sample-notice-'+p.groupId,groupId:p.groupId,audience:p.group,title:story[5],body:story[6],date:'2026-12-14'});
 seed.messages.push({id:'sample-chat-'+p.id+'-reply',student:p.id,from:'teacher',body:story[8],date:'2026-12-15'},{id:'sample-chat-'+p.id+'-question',student:p.id,from:'parent',body:story[7],date:'2026-12-14'});
}
seed.quizAttempts={};
seed.exams=sampleExams(seed.people);
seed.live=schoolGroups.map(g=>({id:'sample-'+g.id,groupId:g.id,title:classStories[g.id][0]+' help room',day:'2026-12-18',time:'14:30',link:'',description:'Bring one question from this week’s classwork.',chat:[{from:'teacher',body:'Welcome. What would you like to go over after class?'},{from:'student',body:'Could you show us one more worked example?'}]}));
seed.leave=seed.people.map((p,i)=>({id:'seed-leave-'+p.id,student:p.id,day:'2026-12-'+[17,18,21,17,22,23][i],reason:['Family appointment','Medical appointment','Family appointment','Scheduled appointment','Family commitment','Medical appointment'][i],status:i%3===0?'Approved':i%3===1?'Pending':'Declined'}));
const emptyClone=()=>JSON.parse(JSON.stringify(seed));
let data;try{data=JSON.parse(localStorage.getItem('bf-school-demo-v2'))||emptyClone()}catch{data=emptyClone()}
// Preserve earlier demo edits and add new class-arm records.
for(const p of seed.people){const old=data.people.find(x=>x.id===p.id);if(old){old.groupId=p.groupId;old.group=p.group}else{data.people.push(p);data.work.push(...seed.work.filter(w=>w.student===p.id));data.attendance[p.id]=seed.attendance[p.id]}}
data.attendanceHistory={...seed.attendanceHistory,...data.attendanceHistory};
for(const w of seed.work){if(!data.work.some(x=>x.id===w.id)&&w.id.includes('-extra-'))data.work.push(w)}
data.teacherAccess={...seed.teacherAccess,...data.teacherAccess};
data.register??=JSON.parse(JSON.stringify(seed.register));
for(const p of data.people){data.register[p.id]??={...seed.register[p.id],...Object.fromEntries(data.attendanceHistory[p.id]||[]),[schoolSample.today]:data.attendance[p.id]||'Present'}}
data.audit??=[];
data.messages??=JSON.parse(JSON.stringify(seed.messages));
for(const a of seed.announcements.filter(x=>x.id)) if(!data.announcements.some(x=>x.id===a.id))data.announcements.push(a);
for(const m of seed.messages.filter(x=>x.id)) if(!data.messages.some(x=>x.id===m.id))data.messages.push(m);
const auditSample=seed.audit;
data.audit??=[];
data.quizAttempts??={};
data.exams??=JSON.parse(JSON.stringify(seed.exams));
data.leave??=JSON.parse(JSON.stringify(seed.leave));
data.live??=JSON.parse(JSON.stringify(seed.live));
let portal=null;
try{portal=JSON.parse(sessionStorage.getItem('bf-demo-portal-v4')||'null')}catch{}
let studentId='leo',parentId='leo',timer,filters={},reviewFilter='all',attendanceMonth='2026-11',chatFocus='',scheduleWeeks=1,scheduleGroup='',calendarDay='',examTerm=examTerms[0],examGroup='';
const $=x=>document.querySelector(x);
const esc=x=>String(x??'').replace(/[&<>"']/g,a=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[a]));
const save=()=>{try{localStorage.setItem('bf-school-demo-v2',JSON.stringify(data));return true}catch{return false}};
const who=id=>data.people.find(p=>p.id===id);
const roster=()=>data.people.filter(p=>p.active);
const route=()=> (location.hash.slice(1)||'').split('/');
const mode=()=>{const [r,p]=route();return menus[r]&&portal?.role===r&&(r!=='teacher'||data.teacherAccess[portal.id]===true)&&(!['student','parent'].includes(r)||who(portal.id)?.active)?[r,menus[r].includes(p)?p:'home']:['','home']};
function portalSave(){try{if(portal)sessionStorage.setItem('bf-demo-portal-v4',JSON.stringify(portal));else sessionStorage.removeItem('bf-demo-portal-v4')}catch{}}

const heading=(t,d)=>'<div class="section"><h2>'+t+'</h2>'+(d?'<p class="muted">'+d+'</p>':'')+'</div>';
const tag=(s,t='')=>'<span class="chip '+t+'">'+esc(s)+'</span>';
const button=(label,extra='')=>'<button class="action '+extra+'" type="submit">'+label+'</button>';
const FILE_LIMIT=10*1024*1024;
const fileInput='<input type="file" name="files" multiple><small>Up to 4 files, 10 MB each. Documents, images, audio, video, and other non-executable files.</small>';
const fileLinks=(list,label)=>Array.isArray(list)&&list.length?'<div class="chips block">'+list.map(a=>'<button type="button" class="action alt sm" data-asset="'+esc(a.key)+'">'+esc(label+' '+a.name)+'</button>').join('')+'</div>':'';
function noteLink(w,label,body){return '<button type="button" class="action alt sm" data-download="'+esc(encodeURIComponent(w.title+'\n\n'+body))+'" data-filename="'+esc(w.title.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||'schoolwork')+'.txt">'+label+'</button>';}
function assignmentFiles(w){
 return '<div class="chips block">'+noteLink(w,'Download assignment instructions',w.task)+'</div>'+fileLinks(w.files,'Download');
}
function submittedFiles(w){
 return (w.submission?'<div class="chips block">'+noteLink(w,'Download written answer',w.submission)+'</div>':'')+fileLinks(w.submissionFiles,'Download submitted file:');
}
const field=(title,html)=>'<label class="field">'+title+html+'</label>';
const select=(list,selected)=>list.map(([v,l])=>'<option value="'+esc(v)+'" '+(v===selected?'selected':'')+'>'+esc(l)+'</option>').join('');
const stage=['Preschool','Primary','Secondary'];
const message=t=>{clearTimeout(timer);$('#notice').textContent=t;timer=setTimeout(()=>$('#notice').textContent='',3300)};
const loginCopy={student:'Do homework and see your own class resources and results.',parent:'Follow your linked child’s work, attendance and updates.',teacher:'Post work, review submissions and communicate with your assigned class.',admin:'Manage year groups and class arms across the school.'};
const home=()=>{
 const [r,p]=route(),target=menus[r]?r:'';
 const chooser=target?'<section class="card login-form"><a class="homeLink" href="#home">Choose a different role</a><h2 class="block">Sign in as '+(target==='admin'?'a school admin':'a '+labels[target].toLowerCase())+'</h2><p class="muted">Use a fictional profile. No password or personal information is needed.</p><form data-action="login" data-role="'+target+'" data-page="'+esc(p||'home')+'">'+field(target==='teacher'?'Assigned class':'Demo profile','<select name="profile" required>'+select(target==='teacher'?teacherProfiles.map(t=>[t.id,t.name+' · '+className(teacherGroup(t.id))+(data.teacherAccess[t.id]?'':' · Pending approval')]):target==='admin'?[['office','School Office · All year groups']]:roster().map(x=>[x.id,(target==='parent'?x.contact:x.name)+' · '+x.group]),target==='teacher'?'y4-a':target==='admin'?'office':'leo')+'</select>')+button('Enter demo portal')+'</form></section>':
 '<div class="roles role-login">'+Object.entries(labels).map(([k,l],i)=>'<a class="role" href="#'+k+'/home"><span class="icon">'+['S','P','T','A'][i]+'</span><h3>Sign in as '+(k==='admin'?'school admin':l.toLowerCase())+'</h3><p>'+loginCopy[k]+'</p></a>').join('')+'</div>';
 return '<div class="entry-layout"><div class="entry-lead"><div class="eyebrow">SUNBRIDGE DEMO SCHOOL</div><h1>'+ (target?'Your school portal':'Welcome. Who are you?')+'</h1><p>Explore with a sample profile. No account is needed.</p>'+chooser+'</div><figure class="entry-art"><figcaption><div class="eyebrow">PRESCHOOL · PRIMARY · SECONDARY</div><h2>Buildforge<br>Learning Management</h2><p>One place for lessons, school progress and conversations with families.</p></figcaption><img src="media/learning-campus.svg" width="760" height="475" alt="Illustration of a teacher and two learners working together in a sunlit classroom"></figure></div>';
};
function scope(role){if(['student','parent'].includes(role))return [portal.id];if(role==='teacher')return roster().filter(p=>p.groupId===teacherGroup(portal.id)?.id).map(p=>p.id);return roster().map(p=>p.id)}
function chrome(role,page){
 const ids=scope(role), current=who(ids[0]), g=role==='teacher'?teacherGroup(portal.id):groupById(current?.groupId);
 const tagline=role==='admin'?'School-wide access':g?g.level+' · '+className(g):'Assigned class';
 return '<div class="toolbar portal-context"><span class="chip">'+labels[role]+' portal</span><span class="chip">'+esc(tagline)+'</span></div><section class="content single-view" aria-label="'+names[page]+'">'+content(role,page,ids,current)+'</section>';
}
function doorMenu(role,page){
 const menu=$('#portal-menu'),toggle=$('#menu-button');toggle.hidden=!role;toggle.setAttribute('aria-expanded',String(menu.open));
 if(!role){if(menu.open)menu.close();return}
 menu.innerHTML='<div class="rowtop"><div><div class="eyebrow">PORTAL MENU</div><h2>'+labels[role]+'</h2></div><button type="button" class="action alt sm" data-dismiss-menu>Close</button></div><nav class="drawer-nav" aria-label="Portal sections">'+menus[role].map(k=>'<a '+(k===page?'aria-current="page" ':'')+'href="#'+role+'/'+k+'">'+names[k]+'</a>').join('')+'</nav><hr class="divider"><button type="button" class="action alt" data-signout>Sign out / change demo role</button>';
}
function status(w){return w.grade!==''?'Graded':w.submitted?'Submitted':w.due<schoolSample.today?'Overdue':'To do'}
function state(w){const k=status(w);return tag(k,k==='Graded'?'good':k==='Overdue'?'late':k==='Submitted'?'wait':'')}
function fmt(d){if(!/^\d{4}-\d{2}-\d{2}$/.test(d||'')) return d||'';return new Intl.DateTimeFormat('en-GB',{dateStyle:'medium',timeZone:'UTC'}).format(new Date(d+'T12:00:00Z'))}
function jump(role,page,label){return '<a class="action alt sm" href="#'+role+'/'+page+'">'+label+'</a>'}
function tiles(rows){return '<div class="grid section">'+rows.map(([n,l])=>'<div class="card statcard"><div class="stat">'+n+'</div>'+l+'</div>').join('')+'</div>'}
function registerRows(p){return Object.entries(data.register[p.id]||{}).filter(([d])=>d.startsWith(attendanceMonth)).sort(([a],[b])=>a.localeCompare(b))}
function weekOf(date){const d=new Date(date+'T12:00:00Z');d.setUTCDate(d.getUTCDate()-(d.getUTCDay()+6)%7);return d.toISOString().slice(0,10)}
function metrics(rows){const attended=rows.filter(([,x])=>x==='Present'||x==='Late').length,absent=rows.filter(([,x])=>x==='Absent').length,total=attended+absent;return {attended,absent,total,rate:total?(attended*100/total).toFixed(1)+'%':'—'}}
function register(p,teach){
 const rows=registerRows(p),stats=metrics(rows),weeks=Object.groupBy?Object.groupBy(rows,([d])=>weekOf(d)):rows.reduce((a,r)=>((a[weekOf(r[0])]??=[]).push(r),a),{});
 return '<article class="card register"><div class="rowtop"><div><h3>'+esc(p.name)+'</h3><p class="muted">'+esc(p.group)+'</p></div><div><span class="eyebrow">MONTHLY ATTENDANCE</span><div class="stat">'+stats.rate+'</div></div></div>'+
 '<div class="chips">'+tag(stats.attended+' present','good')+tag(stats.absent+' absent',stats.absent?'late':'')+tag(stats.total+' counted days')+'</div><h4>Weekly attendance</h4><ul class="checklist compact">'+Object.entries(weeks).map(([date,items])=>{const v=metrics(items);return '<li><div><strong>Week of '+fmt(date)+'</strong><small>'+v.attended+' present · '+v.absent+' absent'+'</small></div>'+tag(v.rate,v.absent?'wait':'good')+'</li>'}).join('')+'</ul>'+
 attendanceCalendar(rows)+'<details class="block"><summary>View daily register ('+rows.length+' days)</summary><ul class="checklist compact">'+rows.map(([date,st])=>'<li><time datetime="'+date+'">'+fmt(date)+'</time>'+tag(st,st==='Absent'?'late':st==='Present'?'good':'wait')+'</li>').join('')+'</ul></details>'+
 (teach?'<details><summary>Mark attendance for a date</summary><form data-action="attendance" data-id="'+p.id+'">'+field('School day','<select name="day" required>'+select(rows.map(([date,st])=>[date,fmt(date)+' · '+st]))+'</select>')+field('Mark as','<select name="status"><option>Present</option><option>Absent</option></select>')+button('Save attendance','sm')+'</form></details>':'')+'</article>';
}
function lessonVideo(p){const v=videoLessons[p.level];return v?'<article class="card lesson video-lesson"><div class="chips">'+tag(p.level)+tag('Video lesson')+'</div><h3 class="block">'+esc(v.title)+'</h3><p>'+esc(v.intro)+'</p><video controls playsinline preload="none" poster="media/'+v.id+'.jpg" aria-label="'+esc(v.title)+'"><source src="media/'+v.id+'.mp4" type="video/mp4"><track kind="captions" srclang="en" label="English" src="media/'+v.id+'.vtt" default></video><a class="homeLink" href="media/'+v.id+'.mp4">Open video file</a></article>':''}
function assignmentList(items,role){return items.map(w=>'<li><div><strong>'+esc(w.title)+'</strong><small>'+esc(w.subject)+' · '+esc(w.kind)+' · Due '+esc(fmt(w.due))+(role==='teacher'||role==='admin'?' · '+esc(who(w.student)?.name):'')+'</small></div>'+state(w)+'</li>').join('')}
function panelList(title,items,role){return '<section class="card"><div class="rowtop"><h3>'+title+'</h3>'+jump(role,role==='teacher'?'submissions':'work',role==='teacher'?'Open submissions':'Open assignments')+'</div>'+(items.length?'<ul class="checklist">'+assignmentList(items,role)+'</ul>':'<p class="muted">Nothing needs attention here.</p>')+'</section>'}
function lesson(p,[subject,title,body],kind='Lesson notes',asset){const filename=p.id+'-'+title.toLowerCase().replace(/[^a-z0-9]+/g,'-')+'.txt';const note=encodeURIComponent(subject+' · '+p.group+'\n\n'+body);const link=kind==='Lesson notes'&&!armB.some(x=>x.id===p.id)?'<a class="action alt sm" href="resources/'+esc(filename)+'" download>Download resource</a>':'<button class="action alt sm" type="button" data-download="'+esc(note)+'" data-name="'+esc(filename)+'">Download resource</button>';return '<article class="card lesson"><div class="chips">'+tag(p.level)+tag(kind)+'</div><h3 class="block">'+esc(title)+'</h3><p class="muted">'+esc(subject)+' · '+esc(p.group)+'</p><p>'+esc(body)+'</p>'+(asset?'<button type="button" class="action sm" data-asset="'+esc(asset.key)+'">Download '+esc(asset.name)+'</button>':link)+'</article>';}

function workCard(w,role){
const teaching=['teacher','admin'].includes(role),own=role==='student';
const p=who(w.student);
return '<article class="card"><div class="rowtop"><h3>'+esc(w.title)+'</h3>'+state(w)+'</div><p class="muted">'+esc(w.subject)+' · '+esc(w.kind)+' · '+esc(p?.name)+' · Due '+esc(fmt(w.due))+'</p><p>'+esc(w.task)+'</p>'+
assignmentFiles(w)+(w.submitted?'<div class="paper"><strong>Submission</strong><br>'+esc(w.submission||'File-only submission')+'</div>'+submittedFiles(w):'')+
(own&&!w.submitted?'<form data-action="submit" data-id="'+w.id+'">'+field('Your answer','<textarea name="answer" maxlength="1200" placeholder="Type an answer or attach a fictional file"></textarea>')+field('Attach homework files',fileInput)+button('Submit homework')+'</form>':'')+
(w.grade!==''?'<p><strong>'+esc(w.grade)+' / 100</strong> · '+esc(w.feedback)+'</p>'+fileLinks(w.returnFiles,'Download marked work:'):'')+
(teaching&&w.submitted?'<details '+(w.grade===''?'open':'')+'><summary>'+ (w.grade===''?'Grade this submission':'Update grade or feedback')+'</summary><form data-action="grade" data-id="'+w.id+'">'+field('Score out of 100','<input type="number" name="score" min="0" max="100" required value="'+esc(w.grade)+'">')+field('Feedback','<textarea name="feedback" maxlength="500" placeholder="Brief feedback">'+esc(w.feedback)+'</textarea>')+field('Attach marked work',fileInput)+button('Save result')+'</form></details>':'')+'</article>';
}
function classCard(p){
const note=encodeURIComponent(p.subject+' · '+p.group+'\n\n'+p.resource);
return '<article class="card">'+tag(p.level)+'<h3 class="block">'+esc(p.group)+' · '+esc(p.subject)+'</h3><p>'+esc(p.resource)+'</p><a class="action alt sm" href="data:text/plain;charset=utf-8,'+note+'" download="'+esc(p.id)+'-class-resource.txt">Download resource</a></article>';
}
function reviewCard(w,role){
 const p=who(w.student),marked=w.grade!=='';
 return '<article class="card review" id="review-'+esc(w.id)+'"><div class="rowtop"><div><div class="eyebrow">SUBMITTED BY</div><h3>'+esc(p?.name)+'</h3><p class="muted">'+esc(p?.level)+' · '+esc(p?.group)+' · '+esc(w.subject)+'</p></div>'+state(w)+'</div>'+
 '<div class="review-layout"><section><h4>'+esc(w.kind)+': '+esc(w.title)+'</h4><p class="muted">Due '+esc(fmt(w.due))+'</p><p>'+esc(w.task)+'</p>'+assignmentFiles(w)+'</section><section><h4>'+esc(p?.name)+'’s submitted answer</h4><div class="paper">'+esc(w.submission||'File-only submission')+'</div>'+submittedFiles(w)+'</section></div>'+
 (marked?'<div class="grade-strip"><div><span>Recorded mark</span><strong>'+esc(w.grade)+' / 100</strong></div><div><span>Teacher feedback</span><p>'+esc(w.feedback||'No written feedback recorded.')+'</p>'+fileLinks(w.returnFiles,'Download marked work:')+'</div></div>':'')+
 '<details'+(marked?'':' open')+'><summary>'+(marked?'Edit mark or feedback':'Grade submission')+'</summary><form data-action="grade" data-id="'+esc(w.id)+'">'+field('Score out of 100','<input type="number" name="score" min="0" max="100" required value="'+esc(w.grade)+'">')+field('Feedback','<textarea name="feedback" maxlength="500" placeholder="What did the learner do well? What can improve?">'+esc(w.feedback)+'</textarea>')+field('Attach marked work',fileInput)+button('Save result')+'</form></details></article>';
}
const weekdays=['Monday','Tuesday','Wednesday','Thursday','Friday'];
const sampleEvents=[
 ['2026-12-16','School assembly','08:45 · All stages',''],
 ['2026-12-18','Learning showcase','14:00 · Families welcome',''],
 ['2026-12-24','Term closes','12:00 · Early dismissal',''],
 ['2026-12-25','School closed','No lessons',''],
 ['2026-12-17','Reading circle','10:15 · Reception A','pre-a'],
 ['2026-12-18','Shape walk','09:00 · Reception B','pre-b'],
 ['2026-12-18','Seedling observation','10:15 · Year 4 A','y4-a'],
 ['2026-12-17','Reading circle','09:00 · Year 4 B','y4-b'],
 ['2026-12-17','Microscope practical','10:15 · Year 9 A','y9-a'],
 ['2026-12-18','Physics recap','10:15 · Year 9 B','y9-b']
];
function calendarCard(students,role,full=false){
 const groups=[...new Set(students.map(p=>p.groupId))];
 const events=[...sampleEvents,...groups.map(id=>['2026-12-18',classStories[id][0]+' check-in',className(groupById(id))+' · Sample assessment',id])]
 .filter(x=>!x[3]||groups.includes(x[3])).sort((a,b)=>a[0].localeCompare(b[0]));
 const list=calendarDay?events.filter(x=>x[0]===calendarDay):events.filter(x=>x[0]>=schoolSample.today);
 const dateButtons=[...Array(31)].map((_,i)=>{
  const d='2026-12-'+String(i+1).padStart(2,'0'),n=events.filter(e=>e[0]===d).length, today=d===schoolSample.today;
  return '<button class="cal-day'+(today?' today':'')+'" type="button" data-cal-day="'+d+'" aria-pressed="'+(calendarDay===d)+'" aria-label="'+esc(fmt(d)+', '+n+(n===1?' event':' events'))+'"><span>'+ (i+1)+'</span>'+(n?'<span class="cal-dot" aria-hidden="true"></span>':'')+'</button>';
 }).join('');
 return '<section class="card school-calendar '+(full?'block':'dash-panel')+'" aria-label="School calendar"><div class="dash-panel-heading"><div><h2>School calendar</h2><p>December 2026 · Select a date to see its events.</p></div>'+(full?'':jump(role,'calendar','Full timetable'))+'</div><div class="cal-grid" aria-label="December 2026"><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span><span aria-hidden="true"></span>'+dateButtons+'</div><div class="rowtop cal-list-head"><h3>'+esc(calendarDay?fmt(calendarDay):'Upcoming events')+'</h3><button type="button" class="action alt sm" data-cal-day=""'+(calendarDay?'':' hidden')+'>Show all dates</button></div><ul class="checklist cal-events">'+(list.length?list.slice(0,full?30:4).map(([d,t,x])=>'<li><div><strong>'+esc(t)+'</strong><small>'+esc(fmt(d)+' · '+x)+'</small></div></li>').join(''):'<li>No events on this date.</li>')+'</ul></section>';
}
function classSchedule(students,role){
 const groups=[...new Set(students.map(p=>p.groupId))];
 const chosen=groups.includes(scheduleGroup)?scheduleGroup:groups[0], p=students.find(p=>p.groupId===chosen);
 if(!p)return '<p class="card">No active class timetable in this view.</p>';
 const g=groupById(chosen), subjects=schoolSample.curriculum[p.id].map(x=>x[0]);
 const cells=[['09:00',[0,2,1,0,1]],['10:15',[1,0,2,2,0]]];
 return '<div class="card"><div class="rowtop sched-controls"><div><h3>'+esc(className(g))+' timetable</h3><p>'+esc(g.teacher+' · '+g.level)+'</p></div><div class="chips">'+(groups.length>1?field('Class','<select id="schedule-group">'+select(groups.map(id=>[id,className(groupById(id))]),chosen)+'</select>'):'')+field('Show','<select id="schedule-span">'+select([['1','One week'],['2','Two weeks']],String(scheduleWeeks))+'</select>')+'</div></div><div class="stack">'+Array.from({length:scheduleWeeks},(_,w)=>{
  const first=14+w*7, caption=first+'–'+(first+4)+' December 2026';
  return '<div class="timetable-scroll" role="region" aria-label="Scrollable timetable, '+esc(caption)+'" tabindex="0"><table class="lesson-table"><caption>'+esc(caption)+'</caption><thead><tr><th scope="col">Time</th>'+weekdays.map((d,i)=>'<th scope="col"><span>'+d+'</span><small>'+String(first+i)+' Dec</small></th>').join('')+'</tr></thead><tbody>'+cells.map(([time,idx])=>'<tr><th scope="row">'+time+'</th>'+idx.map((i,day)=>'<td>'+ (w===1&&day===4?'<span class="chip wait">School closed</span>':esc(subjects[i%subjects.length]))+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
 }).join('')+'</div></div>';
}
function conferenceLink(raw){
 try{
  const u=new URL(raw),h=u.hostname.toLowerCase();
  if(u.protocol!=='https:'||u.username||u.password||u.port||!u.pathname||u.pathname==='/')return '';
  if(h==='meet.google.com'&&/^\/[a-z]{3}-[a-z]{4}-[a-z]{3}\/?$/i.test(u.pathname))return u.href;
  if((h==='zoom.us'||h.endsWith('.zoom.us')||h==='zoom.com'||h.endsWith('.zoom.com'))&&/^\/(j|my)\//.test(u.pathname))return u.href;
  if((h==='teams.microsoft.com'||h==='teams.live.com')&&/^\/(l\/meetup-join|meet)\//.test(u.pathname))return u.href;
 }catch{}
 return '';
}
function livePage(role,students){
 const staff=['teacher','admin'].includes(role), groups=[...new Set(students.map(p=>p.groupId))], visible=data.live.filter(x=>groups.includes(x.groupId));
 return heading('Live Classroom','Schedule class sessions and try the classroom chat. Sample sessions do not start calls.')+
 (staff?'<details class="card block"><summary>Schedule a live session</summary><form data-action="liveCreate"><div class="grid">'+field('Class','<select name="group" required>'+select(groups.map(g=>[g,className(groupById(g))]))+'</select>')+field('Session title','<input name="title" maxlength="100" required>')+field('Date','<input name="day" type="date" required min="'+schoolSample.today+'">')+field('Time (school time)','<input name="time" type="time" required>')+'</div>'+field('Meet, Zoom or Teams link (optional)','<input name="link" type="url" maxlength="600" placeholder="Paste the meeting invite URL">')+field('Agenda','<textarea name="description" maxlength="500"></textarea>')+button('Schedule session')+'</form><p class="muted">Create the call in your meeting service first, then paste the invite here. Publishing here does not create a meeting on the provider.</p></details>':'')+
 '<div class="stack">'+visible.map(x=>{const link=conferenceLink(x.link);return '<article class="card"><div class="rowtop"><h3>'+esc(x.title)+'</h3>'+tag(className(groupById(x.groupId)))+'</div><p>'+esc(fmt(x.day)+' · '+x.time+' school time')+'</p><p>'+esc(x.description)+'</p>'+
 (link?'<a class="action" href="'+esc(link)+'" target="_blank" rel="noopener noreferrer">Join live meeting</a>':'<p class="muted">Practice room · no external meeting link</p>')+
 '<details class="block live-chat" id="chat-'+esc(x.id)+'"><summary>Classroom chat · '+x.chat.length+' messages</summary><div class="stack block">'+x.chat.map(m=>'<div class="bubble"><strong>'+esc(m.from==='teacher'?'Class teacher':m.from==='admin'?'School office':'Learner')+'</strong><p>'+esc(m.body)+'</p></div>').join('')+'</div><form data-action="liveMessage" data-id="'+esc(x.id)+'">'+field('Classroom message','<textarea name="body" required maxlength="400"></textarea>')+button('Post to demo chat')+'</form></details></article>';}).join('')+'</div>';
}
function leaveView(role,students,current){
 const staff=role==='admin'||role==='teacher', ids=students.map(p=>p.id);
 const visible=data.leave.filter(x=>ids.includes(x.student));
 return heading('Leave requests',staff?'Review requests raised for the learners in your care.':'Report a planned absence and follow the school’s decision.')+
 (staff?'':'<section class="card block"><h3>Request a day of leave</h3><form data-action="leaveAsk">'+field('Day of absence','<input name="day" required type="date" min="'+schoolSample.today+'" max="2026-12-24">')+field('Short fictional reason','<input name="reason" maxlength="120" required>')+button('Submit leave request')+'</form></section>')+
 '<div class="stack">'+visible.map(x=>'<article class="card"><div class="rowtop"><h3>'+esc(who(x.student)?.name+' · '+fmt(x.day))+'</h3>'+tag(x.status,x.status==='Approved'?'good':x.status==='Pending'?'wait':'late')+'</div><p>'+esc(x.reason)+'</p>'+(staff&&x.status==='Pending'?'<form data-action="leaveReview" data-id="'+esc(x.id)+'" class="chips"><button class="action sm" type="submit" name="decision" value="Approved">Approve</button><button class="action sm alt" type="submit" name="decision" value="Declined">Decline</button></form>':'')+'</article>').join('')+'</div>';
}
function assessmentCards(students,role,graded){
 return students.map(p=>{
  const a=classStories[p.groupId], submitted=data.quizAttempts[p.id], items=graded.filter(x=>x.student===p.id);
  const rows=schoolSample.curriculum[p.id].map(([subject,topic],i)=>[subject,topic,[88,92,84,95,90,86][(i+seed.people.findIndex(x=>x.id===p.id))%6]]);
  return '<article class="card"><div class="rowtop"><h3>'+esc(p.name)+' · '+esc(p.group)+'</h3>'+tag(p.level)+'</div><p><strong>18 December · '+esc(a[0])+' check-in</strong><br>'+esc(a[1])+'</p><details class="quiz-details"><summary>Try the sample practice quiz</summary><p>'+esc(a[2])+'</p>'+
  (submitted!==undefined?'<p><strong>Practice result:</strong> '+(submitted?'Correct':'Not quite')+'. Answer: '+esc(a[3][a[4]])+'.</p>':role==='student'?'<form data-action="quiz">'+a[3].map((op,i)=>'<label class="quiz-option"><input required type="radio" name="choice" value="'+i+'"> '+esc(op)+'</label>').join('')+button('Check answer')+'</form>':'<p class="muted">Open the Student portal to answer this practice question.</p>')+'</details>'+jump(role,'grades','View term report')+'</article>';
 }).join('');
}
function dashboard(role,students,work,graded,notices,current){
 const byId=(a,b)=>a.due.localeCompare(b.due), todo=work.filter(w=>!w.submitted).sort(byId), pending=work.filter(w=>w.submitted&&w.grade==='').sort(byId), late=todo.filter(w=>status(w)==='Overdue');
 const teach=role==='teacher', admin=role==='admin', parent=role==='parent';
 const activeGroup=teach?teacherGroup(portal.id):groupById(current?.groupId);
 const roleName=teach?'Teacher workspace':admin?'School overview':parent?'Family dashboard':'Student dashboard';
 const actor=teach?teacherProfile(portal.id)?.name:parent?current?.contact:current?.name;
 const hello=admin?'Sunbridge at a glance':'Welcome, '+(actor||'Demo learner').replace(/ Demo$/,'');
 const subtitle=admin?'School-wide snapshot across all three stages.':parent?'Following '+current?.name+' · '+current?.group:teach?'Your classroom · '+className(activeGroup):current?.group+' · '+current?.level;
 const membership=students.flatMap(p=>Object.entries(data.register[p.id]||{}).filter(([d])=>d.startsWith('2026-11')));
 const att=metrics(membership);
 const rate=att.total?(att.attended*100/att.total).toFixed(1)+'%':'—';
 const subjects=current?schoolSample.curriculum[current.id]||[]:[];
 const nextDay='Thursday', at=()=>jump(role,'attendance','View register');
 const metric=(icon,label,value,page,note,theme)=>'<a class="dash-metric '+theme+'" href="#'+role+'/'+page+'"><span class="dash-icon" aria-hidden="true">'+icon+'</span><small>'+label+'</small><strong>'+value+'</strong><span>'+note+'</span></a>';
 const widget=(title,sub,html,link='')=>'<article class="card dash-panel"><div class="dash-panel-heading"><div><h2>'+title+'</h2><p>'+sub+'</p></div>'+link+'</div>'+html+'</article>';
 const list=(items,render,empty)=>items.length?'<ul class="checklist dash-list">'+items.map(render).join('')+'</ul>':'<p class="dash-clear">'+empty+'</p>';
 const entries=items=>list(items,w=>'<li><div><strong>'+esc(w.title)+'</strong><small>'+esc(w.subject+(teach?' · '+who(w.student)?.name:' · Due '+fmt(w.due)))+'</small></div>'+state(w)+'</li>',teach?'All submitted work is graded.':'No work due in this view.');
 const firstWidget=admin?widget('Classes by stage','Open Academics to browse the class arms.',list(stage.map(l=>[l,students.filter(p=>p.level===l),schoolGroups.filter(g=>g.level===l)]),([l,ps,gs])=>'<li><div><strong>'+l+'</strong><small>'+gs.map(g=>esc(className(g))).join(' · ')+'</small></div>'+tag(ps.length+(ps.length===1?' learner':' learners'))+'</li>','No active stages.'),jump(role,'academics','Browse classes')):widget(teach?'Grading queue':parent?'Homework to follow':'Homework to do',teach?'Names, answers and marks are in Submissions.':'Due dates and completion status for this learner.',entries((teach?pending:todo).slice(0,4)),jump(role,teach?'submissions':'work',teach?'Open submissions':'Open homework'));
 const markProgress=subjects.map(([sub,topic],i)=>{
  const matching=work.filter(w=>w.student===current.id&&w.subject===sub);
  const done=matching.filter(w=>w.submitted).length,total=matching.length;
  const n=total?Math.round(done*100/total):null;
  return '<li><div class="dash-grow"><strong>'+esc(sub)+'</strong><small>'+esc(n===null?topic:done+' of '+total+' assignments submitted')+'</small>'+(n===null?'':'<progress max="100" value="'+n+'" aria-label="'+esc(sub+' submissions: '+n+' percent')+'"></progress>')+'</div>'+tag(n===null?'Lesson ready':n+'%')+'</li>';
 });
 const nextClasses=subjects.length?list(timetableSlots.filter(x=>x[0]===nextDay),([day,time,j])=>'<li><div><strong>'+esc(subjects[j%subjects.length][0])+'</strong><small>'+esc(activeGroup?.teacher||'Class teacher')+' · '+esc(className(activeGroup))+'</small></div>'+tag(time)+'</li>','No classes scheduled.'): '<p class="dash-clear">No active learner timetable.</p>';
 const attWidgets=widget('Attendance snapshot','November 2026 · '+att.attended+' attended days of '+att.total+' recorded.', '<div class="dash-att"><strong>'+rate+'</strong><progress max="100" value="'+(att.total?att.attended*100/att.total:0)+'" aria-label="November attendance"></progress></div>',at());
 const noticesWidget=widget('Notice board','School and class announcements.',list(notices.filter(x=>x.groupId).concat(notices.filter(x=>!x.groupId)).slice(0,3),a=>'<li><div><strong>'+esc(a.title)+'</strong><small>'+esc(a.body)+'</small></div></li>','You’re caught up.'),jump(role,'announcements','Open notices'));
 const lastMarks=widget(parent?'Recent results and feedback':'Recent results','Graded work with teacher comments.',list(graded.slice(0,3),w=>'<li><div><strong>'+esc(w.title)+'</strong><small>'+esc(w.feedback||w.subject)+'</small></div>'+tag(w.grade+' / 100','good')+'</li>','No published results.'),jump(role,'grades','View results'));
 const adminQueue=widget('School office queue','Staff approvals and school-wide submissions.',list([['Teacher approvals',Object.values(data.teacherAccess).filter(x=>!x).length+' pending','teacherAccess'],['Submissions',pending.length+' awaiting review','submissions'],['Results broadsheets','One class or a whole year group','broadsheet']],([l,n,path])=>'<li><div><strong>'+l+'</strong><small>'+n+'</small></div>'+jump(role,path,'Open')+'</li>','No open tasks.'));
 const familyNote=parent?data.messages.find(m=>m.student===current?.id&&m.from==='teacher'):null;
 const chatPanel=widget(parent?'Message from the teacher':'Contact families',parent?'Your child’s class conversation.':'Conversations are linked to your assigned learners.',familyNote?'<p class="dash-quote">'+esc(familyNote.body)+'</p>':'<p class="dash-clear">'+students.length+' '+(students.length===1?'family':'families')+' in '+esc(className(activeGroup))+'.</p>',jump(role,'announcements',parent?'Open family chat':'Open communication'));
 const cards=admin?[firstWidget,adminQueue,attWidgets,noticesWidget]:teach?[firstWidget,widget('Upcoming lessons',nextDay+' · your assigned timetable.',nextClasses,jump(role,'calendar','Full timetable')),chatPanel,noticesWidget]:parent?[firstWidget,attWidgets,lastMarks,chatPanel,noticesWidget,widget('Upcoming lessons',nextDay+'’s class schedule.',nextClasses,jump(role,'calendar','Full timetable'))]:[firstWidget,widget('Upcoming lessons',nextDay+'’s class schedule.',nextClasses,jump(role,'calendar','Full timetable')),widget('Subject progress','Assignment progress, not overall grades.','<ul class="checklist dash-list">'+markProgress.join('')+'</ul>',jump(role,'academics','Open subjects')),noticesWidget,lastMarks,attWidgets];
 const stats=admin?metric('CL','Class sections',schoolGroups.length,'academics','3 school stages','blue')+metric('ST','Active learners',students.length,'people','School roster','green')+metric('HW','Work posted',work.length,'work','Homework and classwork','amber')+metric('AT','Attendance',rate,'attendance','November average','purple'):
 teach?metric('CL','Active learners',students.length,'attendance','Assigned class','blue')+metric('GR','To grade',pending.length,'submissions','Submitted work','amber')+metric('RE','Results posted',graded.length,'grades','Published grades','green')+metric('AT','Attendance',rate,'attendance','November average','purple'):
 metric('HW','Work to do',todo.length,'work',late.length+' overdue','blue')+metric('SU','Submitted',pending.length,parent?'work':'work','Waiting for feedback','amber')+metric('RE','Results posted',graded.length,'grades','With grades or feedback','green')+metric('AT','Attendance',rate,'attendance','November average','purple');
 return '<div class="dash dash-'+role+'"><section class="dash-welcome"><div><div class="eyebrow">'+esc(roleName)+' · '+esc(schoolSample.term)+'</div><h1>'+esc(hello)+'</h1><p>'+esc(subtitle)+'</p></div><div class="dash-date"><span>TUE</span><strong>15</strong><span>DEC 2026</span></div></section><nav class="dash-shortcuts" aria-label="Dashboard shortcuts">'+jump(role,admin?'people':teach?'submissions':'work',admin?'Manage learners':teach?'Review submissions':'Open assignments')+jump(role,'calendar','Timetable')+jump(role,'announcements','Communication Center')+(parent?'':jump(role,'live','Live Classroom'))+'</nav><div class="dash-metrics">'+stats+'</div><div class="dash-panels">'+calendarCard(students,role)+cards.join('')+'</div></div>';
}
function content(role,page,ids,current){
const students=ids.map(who).filter(Boolean), work=data.work.filter(w=>ids.includes(w.student)), graded=work.filter(w=>w.grade!=='');
const teach=['teacher','admin'].includes(role), stageFilter=['student','parent'].includes(role)?[current?.level,'All stages']:['All stages',...stage];
const classIds=new Set(students.map(p=>p.groupId));
const announcements=data.announcements.filter(a=>role==='admin'||(a.groupId?classIds.has(a.groupId):a.audience==='All stages'||(role!=='teacher'?stageFilter.includes(a.audience):a.audience===teacherGroup(portal.id)?.level)));
if(page==='calendar')return heading('Timetable & Calendar','Compare one or two weeks at a time. On small screens, swipe the table sideways to see all five days.')+classSchedule(students,role)+calendarCard(students,role,true);
if(page==='live') return livePage(role,students);
if(page==='leave')return leaveView(role,students,current);
if(page==='exams')return examSchedule(role,students);
if(page==='assessments')return heading('Practice quizzes','Try a practice question for your class. Formal marks and comments are under Results.')+'<div class="grid">'+assessmentCards(students,role,graded)+'</div>';
if(page==='academics'){const groups=role==='admin'?schoolGroups:schoolGroups.filter(g=>classIds.has(g.id));return heading('Academics','Browse subjects and academic records for your assigned classes.')+'<div class="chips">'+jump(role,'work','Assignments')+jump(role,'grades','Results')+jump(role,'attendance','Attendance')+jump(role,'calendar','Weekly timetable')+jump(role,'assessments','Quizzes & reports')+'</div>'+[...new Set(groups.map(x=>x.year))].map(y=>heading(esc(y))+'<div class="grid">'+groups.filter(g=>g.year===y).map(g=>'<article class="card">'+tag(g.level)+'<h3 class="block">'+esc(className(g))+'</h3><p>Class teacher: '+esc(g.teacher)+'</p><p>'+esc([...new Set(students.filter(p=>p.groupId===g.id).flatMap(p=>(schoolSample.curriculum[p.id]||[]).map(row=>row[0])))].join(' · ')||'No active sample learners')+'</p>'+jump(role,'classes','Open class library')+'</article>').join('')+'</div>').join('')}

const cards=(xs,fn,empty)=>xs.length?xs.map(fn).join(''):'<div class="card muted">'+empty+'</div>';
if(page==='home')return dashboard(role,students,work,graded,announcements,current);
if(page==='classes')return heading('Library','Read or download original sample worksheets and lesson notes for your class.')+
(teach?'<details class="card"><summary>Add a resource</summary><form data-action="resource">'+field('Class','<select name="learner" required>'+select(students.map(p=>[p.id,p.level+' · '+p.group]))+'</select>')+field('Subject','<input name="subject" required maxlength="70">')+field('Resource title','<input name="title" required maxlength="90">')+field('Resource notes','<textarea name="body" maxlength="1500"></textarea>')+field('Attach a fictional file (optional, up to 2 MB)','<input type="file" name="asset" accept=".pdf,.png,.jpg,.jpeg,.mp4,.txt">')+button('Add class resource')+'</form></details>':'')+
students.map(p=>heading(esc(p.group)+' · '+esc(p.level),esc(p.subject)+' and more')+'<div class="grid">'+lessonVideo(p)+(schoolSample.curriculum[p.id]||[]).map(x=>lesson(p,x)).join('')+data.resources.filter(x=>x.student===p.id).map(x=>lesson(p,[x.subject,x.title,x.body||'Open the attached material below.'],'Teacher resource',x.asset)).join('')+'</div>').join('');
if(page==='work'){
const chosen=filters[role]||'All work', visible=work.filter(w=>chosen==='All work'||status(w)===chosen);
return heading('Homework and classwork',teach?'Post assignments and review what each learner has turned in.':'Find work to do, late homework, submissions and graded work.')+
(teach?'<details class="card"><summary>Post an assignment</summary><form data-action="createWork">'+field('Demo learner','<select name="learner" required>'+select(students.map(p=>[p.id,p.group+' · '+p.name]))+'</select>')+'<div class="grid">'+field('Subject','<input name="subject" required maxlength="70" placeholder="Mathematics">')+field('Work type','<select name="kind"><option>Homework</option><option>Classwork</option></select>')+field('Title','<input name="title" required maxlength="90">')+field('Due date','<input type="date" name="due" required>')+'</div>'+field('Instructions','<textarea name="task" required maxlength="900"></textarea>')+field('Attach assignment materials',fileInput)+button('Post assignment')+'</form></details>':'')+
'<div class="chips filters block" aria-label="Filter assignments">'+['All work','To do','Overdue','Submitted','Graded'].map(k=>'<button type="button" class="chip filter" data-filter="'+k+'" aria-pressed="'+(chosen===k)+'">'+k+' <span>'+work.filter(w=>k==='All work'||status(w)===k).length+'</span></button>').join('')+'</div><div class="stack block">'+cards(visible,w=>workCard(w,role),'No assignments in this view.')+'</div>';
}
if(page==='submissions'&&teach){
const submitted=work.filter(w=>w.submitted),pending=submitted.filter(w=>w.grade===''),marked=submitted.filter(w=>w.grade!=='');
const pFilter=reviewFilter;
const visible=pFilter==='pending'?pending:pFilter==='graded'?marked:submitted;
return heading('Student submissions','See the learner’s name, the original homework, their full answer and any recorded mark together.')+
'<div class="chips filters block" aria-label="Filter submissions">'+[['all','All submissions',submitted.length],['pending','Needs grading',pending.length],['graded','Graded',marked.length]].map(([k,l,n])=>'<button type="button" class="chip filter" data-review-filter="'+k+'" aria-pressed="'+(pFilter===k)+'">'+l+' '+n+'</button>').join('')+'</div>'+
'<div class="stack block">'+cards(visible,w=>reviewCard(w,role),'No submissions match this filter.')+'</div>';
}
if(page==='broadsheet'&&role==='admin')return broadPage();
if(page==='grades')return heading('Results','Published tests, exams, and graded homework.')+(role==='admin'?jump(role,'broadsheet','Open Results Broadsheet'):'')+formalResults(role,students)+heading('Homework results','Scores and feedback for graded assignments.')+'<div class="stack">'+cards(graded,w=>'<article class="card"><div class="rowtop"><h3>'+esc(w.title)+'</h3>'+tag(w.grade+' / 100','good')+'</div><p>'+esc(who(w.student)?.name)+' · '+esc(w.subject)+'</p><p>'+esc(w.feedback||'No written feedback.')+'</p>'+fileLinks(w.returnFiles,'Download marked work:')+(teach?'<button type="button" class="action alt sm" data-open-review="'+esc(w.id)+'">Read submitted work</button>':'')+'</article>','No results yet. Once a teacher grades an assignment, it will appear here.')+'</div>';
if(page==='attendance')return heading('Attendance','November shows a full fictional school month. Review weekly and monthly rates or open the dated register.')+'<div class="card block narrow">'+field('Register month','<select id="register-month">'+select([['2026-11','November 2026 · full demo month'],['2026-12','December 2026 · recorded days']],attendanceMonth)+'</select>')+'<small>Rates use present ÷ (present + absent). Late counts as present; excused days are not counted. Weekly totals use the recorded days in the selected month.</small></div><div class="stack">'+cards(students,p=>register(p,teach),'No learners.')+'</div>';
if(page==='announcements'){
const family=role==='parent'&&current;
const selected=family?current?.id:ids.includes(chatFocus)?chatFocus:ids[0];
const relevant=data.messages.filter(m=>m.student===selected).slice().reverse();
const messageArea=(family||role==='teacher')?heading('Direct parent chat','This conversation is limited to the linked parent and class teacher in this demo.')+
(role==='teacher'?'<div class="card narrow block">'+field('Choose a family conversation','<select id="chat-family">'+select(students.map(p=>[p.id,p.contact+' · '+p.name]),selected)+'</select>')+'</div>':'')+
(selected?'<div class="card chat-thread"><h3>'+esc(who(selected)?.contact)+' & '+esc(teacherGroup(who(selected)?.groupId)?.teacher||groupById(who(selected)?.groupId)?.teacher)+'</h3><p class="muted">About '+esc(who(selected)?.name)+'</p><div class="stack">'+cards(relevant,m=>'<div class="bubble '+(m.from===role?'mine':'')+'"><strong>'+esc(m.from==='teacher'?'Class teacher':who(m.student)?.contact)+'</strong>'+(m.date?'<small> · '+esc(fmt(m.date))+'</small>':'')+'<p>'+esc(m.body)+'</p></div>','No messages yet.')+'</div><form data-action="message" data-student="'+esc(selected)+'">'+field('Demo message','<textarea name="body" maxlength="700" required></textarea>')+button('Send in demo')+'</form></div>':'<div class="card">No active families in this class.</div>'):'';
return heading('Communication Center','Class announcements and family messages in one place.')+heading('Class broadcasts')+(teach?'<details class="card"><summary>Compose a broadcast</summary><form data-action="announce">'+field('Audience',role==='teacher'?'<span>'+esc(className(teacherGroup(portal.id)))+' only</span>':'<select name="audience">'+select([...['All stages',...stage].map(x=>[x,x]),...schoolGroups.map(g=>['class:'+g.id,className(g)])])+'</select>')+field('Title','<input name="title" required maxlength="100">')+field('Message','<textarea name="body" required maxlength="700"></textarea>')+button('Post class broadcast')+'</form></details>':'')+'<div class="stack block">'+cards(announcements,a=>'<article class="card">'+tag(a.audience)+'<h3 class="block">'+esc(a.title)+'</h3><p>'+esc(a.body)+'</p>'+(a.date?'<small>'+esc(fmt(a.date))+'</small>':'')+'</article>','No announcements.')+'</div>'+messageArea;
}
if(page==='teacherAccess'&&role==='admin')return heading('Teacher access','Only approved fictional teachers can enter their assigned class. This simulates authorization for the sales demo.')+'<div class="stack">'+teacherProfiles.map(t=>'<article class="card"><div class="rowtop"><h3>'+esc(t.name)+'</h3>'+tag(data.teacherAccess[t.id]?'Approved':'Not approved',data.teacherAccess[t.id]?'good':'wait')+'</div><p>Assigned class: '+esc(className(teacherGroup(t.id)))+'</p><form data-action="teacherAccess" data-id="'+esc(t.id)+'">'+button(data.teacherAccess[t.id]?'Revoke demo approval':'Approve demo teacher','alt sm')+'</form></article>').join('')+'</div>'+heading('Recent demo changes')+'<div class="card">'+(data.audit.length||auditSample.length?'<ul class="checklist compact">'+[...new Set([...data.audit,...auditSample])].slice(0,8).map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>':'<p>No register or access changes in this browser yet.</p>')+'</div>';
if(page==='people')return heading('People','Manage access for sample learners; no accounts are created.')+'<div class="stack">'+schoolGroups.map(g=>'<section>'+heading(esc(className(g)),esc(g.level)+' · '+esc(g.teacher))+data.people.filter(p=>p.groupId===g.id).map(p=>'<article class="card"><div class="rowtop"><h3>'+esc(p.name)+'</h3>'+tag(p.active?'Active':'Paused',p.active?'good':'wait')+'</div><p>'+esc(p.level)+' · '+esc(p.group)+' · Linked parent: '+esc(p.contact)+'</p><form data-action="access" data-id="'+p.id+'">'+button(p.active?'Pause demo learner':'Restore demo learner','alt sm')+'</form></article>').join('')+'</section>').join('')+'</div>';
return heading('Student-based plan preview','Illustrative billing only. No payment is set up or collected.')+'<div class="grid"><div class="card"><h3>Active demo seats</h3><div class="stat">'+roster().length+'</div><p>Only active learners count.</p></div><div class="card"><h3>Monthly estimate</h3><p>Choose your own sample rate per student.</p>'+field('Rate per student','<input type="number" id="rate" min="0" max="1000000" step="0.01" placeholder="Enter a rate">')+'<output id="estimate" aria-live="polite">Enter a rate to see an estimate.</output></div></div><details class="card block"><summary>Reset demo</summary><p>Restore the sample data in this browser. This clears demo edits only.</p><form data-action="reset">'+button('Restore sample data','alt')+'</form></details>';
}
function render(){const [role,page]=mode();if(role==='student')studentId=portal.id;if(role==='parent')parentId=portal.id;$('#app').innerHTML=role?chrome(role,page):home();doorMenu(role,page)}
window.addEventListener('hashchange',()=>{if($('#portal-menu').open)$('#portal-menu').close();render();$('#app').focus({preventScroll:true});window.scrollTo(0,0)});
$('#portal-menu').addEventListener('close',()=>$('#menu-button').setAttribute('aria-expanded','false'));
const demoAssetDB=()=>new Promise((resolve,reject)=>{const op=indexedDB.open('bf-demo-attachments',1);op.onupgradeneeded=()=>op.result.createObjectStore('files');op.onsuccess=()=>resolve(op.result);op.onerror=()=>reject(op.error)});
async function storeSchoolFiles(formData){
 const files=formData.getAll('files').filter(f=>f?.size>0);
 if(files.length>4||files.some(f=>f.size>FILE_LIMIT))throw Error('Choose up to four files of 10 MB each.');
 if(files.some(f=>/\.(exe|dll|com|msi|bat|cmd|ps1|sh|js|mjs|vbs|jar|apk|app|dmg|scr|html?|svg)$/i.test(f.name)))throw Error('Script, webpage and executable files are not accepted. Use a document, image or another non-executable file.');
 const out=[];
 for(const f of files){const key=crypto.randomUUID();await demoAsset(key,f);out.push({key,name:f.name});}
 return out;
}
async function demoAsset(key,file){const db=await demoAssetDB();try{return await new Promise((resolve,reject)=>{const tx=db.transaction('files',file?'readwrite':'readonly'),store=tx.objectStore('files'),op=file?store.put(file,key):store.get(key);tx.oncomplete=()=>resolve(op.result);tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error)})}finally{db.close()}}
document.addEventListener('change',e=>{const k=e.target.id;if(k.startsWith('broad-')&&mode()[0]==='admin'){
  if(k==='broad-year'&&broadYears.includes(e.target.value)){broadYear=e.target.value;broadClass='';broadSubject=''}
  if(k==='broad-class'&&(e.target.value===''||schoolGroups.some(g=>g.id===e.target.value&&g.year===broadYear))){broadClass=e.target.value;broadSubject=''}
  if(k==='broad-term'&&examTerms.includes(e.target.value))broadTerm=e.target.value;
  if(k==='broad-subject')broadSubject=e.target.value;
  render();document.getElementById(k)?.focus();return;
}if(e.target.id==='exam-term'){examTerm=e.target.value;render();$('#exam-term')?.focus()}if(e.target.id==='exam-group'){examGroup=e.target.value;render();$('#exam-group')?.focus()}if(e.target.id==='schedule-span'){scheduleWeeks=e.target.value==='2'?2:1;render();$('#schedule-span')?.focus()}if(e.target.id==='schedule-group'){scheduleGroup=e.target.value;render();$('#schedule-group')?.focus()}if(e.target.id==='register-month'){attendanceMonth=e.target.value;render();$('#register-month')?.focus()}if(e.target.id==='chat-family'){chatFocus=e.target.value;render();$('#chat-family')?.focus()}});
document.addEventListener('click',async e=>{
const menu=$('#portal-menu');
if(e.target.closest('#menu-button')){menu.showModal();$('#menu-button').setAttribute('aria-expanded','true');return}
if(e.target.closest('[data-dismiss-menu]')||e.target===menu){menu.close();$('#menu-button').focus();return}
if(e.target.closest('[data-signout]')){portal=null;portalSave();menu.close();location.hash='home';render();return}
if(e.target.closest('.drawer-nav a'))menu.close();
const exportButton=e.target.closest('[data-broad-export]');if(exportButton){if(mode()[0]!=='admin')return;const csv=broadCSV();const url=URL.createObjectURL(new Blob([csv.body],{type:'text/csv;charset=utf-8'}));const link=document.createElement('a');link.href=url;link.download=csv.name;document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);return}
const day=e.target.closest('[data-cal-day]');if(day){calendarDay=day.dataset.calDay;render();const next=calendarDay?document.querySelector('[data-cal-day="'+calendarDay+'"]'):$('[data-cal-day]');next?.focus({preventScroll:true});return}const attachment=e.target.closest('[data-asset]');if(attachment){try{const file=await demoAsset(attachment.dataset.asset);if(!file)return message('This sample attachment is not available in this browser.');const url=URL.createObjectURL(file);const link=document.createElement('a');link.href=url;link.download=file.name;document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),3000)}catch{message('This browser could not open the sample attachment.')}return}
const download=e.target.closest('[data-download]');if(download){const url=URL.createObjectURL(new Blob([decodeURIComponent(download.dataset.download)],{type:'text/plain;charset=utf-8'}));const link=document.createElement('a');link.href=url;link.download=download.dataset.filename||download.dataset.name||"schoolwork.txt";document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);return}
const reviewJump=e.target.closest('[data-open-review]');if(reviewJump){const [r]=mode();if(!['teacher','admin'].includes(r))return;reviewFilter='graded';location.hash=r+'/submissions';requestAnimationFrame(()=>requestAnimationFrame(()=>{const el=document.getElementById('review-'+reviewJump.dataset.openReview);if(el){el.tabIndex=-1;el.focus({preventScroll:true});el.scrollIntoView({block:'start'})}}));return}
const rf=e.target.closest('[data-review-filter]');if(rf){reviewFilter=rf.dataset.reviewFilter;render();document.querySelector('[data-review-filter="'+reviewFilter+'"]')?.focus();return}
const filter=e.target.closest('[data-filter]');if(filter){const [r]=mode();filters[r]=filter.dataset.filter;render();Array.from(document.querySelectorAll('[data-filter]')).find(b=>b.dataset.filter===filters[r])?.focus();}
});
document.addEventListener('input',e=>{if(e.target.id!=='rate')return;const r=e.target.valueAsNumber;$('#estimate').textContent=e.target.validity.valid&&Number.isFinite(r)?'Monthly estimate: '+(r*roster().length).toLocaleString(undefined,{maximumFractionDigits:2})+' in your chosen currency.':'Enter a rate to see an estimate.'});
document.addEventListener('submit',async e=>{
const f=e.target,a=f.dataset.action;if(!a)return;e.preventDefault();const [role]=mode(),v=new FormData(f),w=data.work.find(x=>x.id===f.dataset.id),id=f.dataset.id;
const val=k=>String(v.get(k)||'').trim();
if(a==='login'){
 const r=f.dataset.role, profile=val('profile');
 if(!menus[r]||(r==='teacher'?!teacherProfile(profile):r==='admin'?profile!=='office':!who(profile)?.active))return;
 if(r==='teacher'&&!data.teacherAccess[profile])return message('This demo teacher is not approved. Ask the school admin to approve the profile.');portal={role:r,id:profile};portalSave();filters={};reviewFilter='all';chatFocus='';calendarDay='';scheduleGroup='';scheduleWeeks=1;examTerm=examTerms[0];examGroup='';
 location.hash=r+'/'+(menus[r].includes(f.dataset.page)?f.dataset.page:'home');render();$('#app').focus();return
}
const allowed=role?scope(role):[];
let msg='';
if(a==='examCreate'&&['teacher','admin'].includes(role)){
 let group,subject;try{[group,subject]=JSON.parse(val('subject'));}catch{return}
 if(!allowed.some(id=>who(id)?.groupId===group)||!subjectList(group).includes(subject)||!examTerms.includes(val('term'))||!examParts.some(x=>x[0]===val('kind'))||!/^\d{4}-\d{2}-\d{2}$/.test(val('date'))||!val('title'))return;
 if(data.exams.some(x=>x.group===group&&x.subject===subject&&x.term===val('term')&&x.kind===val('kind')))return message('That subject already has this assessment type in the selected term. Open its existing session or choose a different term.');
 data.exams.push({id:'exam-'+crypto.randomUUID(),group,subject,term:val('term'),kind:val('kind'),date:val('date'),title:val('title'),prompt:val('prompt'),open:!!val('prompt')&&val('open')==='yes',answers:{},marks:{}});examTerm=val('term');examGroup=group;msg='Exam session created.';
}
if(a==='examMark'&&['teacher','admin'].includes(role)){
 const x=data.exams.find(y=>y.id===id), target=f.dataset.student;
 const score=Number(val('points')), max=examParts.find(k=>k[0]===x?.kind)?.[2], decision=e.submitter?.value;
 if(!x||!allowed.includes(target)||who(target)?.groupId!==x.group||!val('points')||!Number.isFinite(score)||score<0||score>max||!val('comment')||!['draft','publish'].includes(decision))return;
 x.marks[target]={points:score,comment:val('comment'),published:decision==='publish'};
 data.audit.unshift(who(target).name+': '+x.title+' '+(decision==='publish'?'published':'saved as draft'));
 msg=decision==='publish'?'Result published to the student and linked parent.':'Result saved as staff-only draft.';
}
if(a==='examToggle'&&['teacher','admin'].includes(role)){
 const x=data.exams.find(y=>y.id===id&&y.prompt&&allowed.some(i=>who(i)?.groupId===y.group));if(!x)return;x.open=!x.open;msg=x.open?'Online submissions opened.':'Online submissions closed.';
}
if(a==='examAnswer'&&role==='student'){
 const x=data.exams.find(y=>y.id===id&&y.group===who(portal.id)?.groupId&&y.prompt&&y.open);
 if(!x||x.answers[portal.id]||!val('answer'))return;x.answers[portal.id]=val('answer');msg='Exam answer submitted.';
}
if(a==='quiz'&&role==='student'&&data.quizAttempts[portal.id]===undefined&&['0','1','2'].includes(val('choice'))){data.quizAttempts[portal.id]=Number(val('choice'))===classStories[who(portal.id).groupId][4];msg='Practice result saved in this browser.';}

if(a==='submit'&&role==='student'&&w&&w.student===studentId&&!w.submitted){const answer=val('answer');let files;try{files=await storeSchoolFiles(v)}catch(err){return message(err.message||'Unable to save the attachment.')}if(!answer&&!files.length)return message('Type an answer or attach a homework file.');w.submission=answer;w.submissionFiles=files;w.submitted=true;msg='Homework submitted. Switch to Teacher to grade it.'}
if(a==='grade'&&['teacher','admin'].includes(role)&&w?.submitted&&allowed.includes(w.student)){const score=Number(v.get('score'));if(!val('score')||!Number.isFinite(score)||score<0||score>100)return;let files;try{files=await storeSchoolFiles(v)}catch(err){return message(err.message||'Unable to save the attachment.')}if(files.length)w.returnFiles=files;w.grade=score;w.feedback=val('feedback');data.audit.unshift(who(w.student)?.name+': result saved for '+w.title);msg='Result saved. It now appears in the linked parent view.'}
if(a==='createWork'&&['teacher','admin'].includes(role)&&allowed.includes(val('learner'))&&val('title')&&val('subject')&&val('due')&&val('task')){let files;try{files=await storeSchoolFiles(v)}catch(err){return message(err.message||'Unable to save the attachment.')}data.work.unshift({files,id:'work-'+Date.now(),student:val('learner'),title:val('title'),subject:val('subject'),kind:val('kind'),due:val('due'),task:val('task'),submission:'',grade:'',feedback:'',submitted:false});msg='Assignment posted in the demo.'}
if(a==='resource'&&['teacher','admin'].includes(role)&&allowed.includes(val('learner'))&&val('subject')&&val('title')){
const upload=v.get('asset');let asset;
if(upload?.size){if(upload.size>2097152||!/\.(pdf|png|jpe?g|mp4|txt)$/i.test(upload.name))return message('Choose a PDF, image, MP4 or text file up to 2 MB.');asset={key:crypto.randomUUID(),name:upload.name};try{await demoAsset(asset.key,upload)}catch{return message('This browser could not save the demo attachment.')}}if(!val('body')&&!asset)return message('Add resource notes or attach a fictional file.');
data.resources.unshift({student:val('learner'),subject:val('subject'),title:val('title'),body:val('body'),asset});msg='Class resource added.';
}
if(a==='attendance'&&['teacher','admin'].includes(role)&&allowed.includes(id)&&Object.hasOwn(data.register[id]||{},val('day'))&&['Present','Absent'].includes(val('status'))){const day=val('day');data.register[id][day]=val('status');if(day===schoolSample.today)data.attendance[id]=val('status');data.audit.unshift(who(id)?.name+': '+fmt(day)+' marked '+val('status'));msg='Attendance saved and percentages recalculated.';}
if(a==='teacherAccess'&&role==='admin'&&teacherProfile(id)){data.teacherAccess[id]=!data.teacherAccess[id];data.audit.unshift(teacherProfile(id).name+': demo approval '+(data.teacherAccess[id]?'granted':'revoked'));msg='Teacher approval updated in the demo.';}
if(a==='announce'&&['teacher','admin'].includes(role)&&val('title')&&val('body')){
 const selected=val('audience'),g=role==='teacher'?teacherGroup(portal.id):selected.startsWith('class:')?groupById(selected.slice(6)):null;
 if(role==='teacher'?!g:!g&&!['All stages',...stage].includes(selected))return;
 data.announcements.unshift({title:val('title'),body:val('body'),audience:g?className(g):selected,groupId:g?.id||null,date:schoolSample.today});msg='Announcement published inside demo.';
}
if(a==='leaveAsk'&&['student','parent'].includes(role)&&/^2026-12-(1[5-9]|2[0-4])$/.test(val('day'))&&val('reason')){
 if(data.leave.some(x=>x.student===portal.id&&x.day===val('day')&&x.status!=='Declined'))return message('There is already a leave request for that day.');
 data.leave.unshift({id:'leave-'+Date.now(),student:portal.id,day:val('day'),reason:val('reason'),status:'Pending'});msg='Leave request sent for demo review.';
}
if(a==='leaveReview'&&['teacher','admin'].includes(role)&&['Approved','Declined'].includes(e.submitter?.value)){
 const request=data.leave.find(x=>x.id===id&&allowed.includes(x.student)&&x.status==='Pending');if(!request)return;
 request.status=e.submitter.value;
 if(request.status==='Approved'){data.register[request.student][request.day]='Excused';if(request.day===schoolSample.today)data.attendance[request.student]='Excused';}
 data.audit.unshift(who(request.student)?.name+': leave '+request.status.toLowerCase()+' for '+fmt(request.day));msg='Leave decision saved in the demo.';
}
if(a==='message'&&['teacher','parent'].includes(role)&&val('body')){const student=role==='teacher'?f.dataset.student:portal.id;if(allowed.includes(student)){data.messages.unshift({student,from:role,body:val('body'),date:schoolSample.today});msg='Message saved inside demo.'}}
if(a==='liveCreate'&&['teacher','admin'].includes(role)&&val('title')&&/^\d{4}-\d{2}-\d{2}$/.test(val('day'))&&val('day')>=schoolSample.today&&/^([01]\d|2[0-3]):[0-5]\d$/.test(val('time'))&&allowed.some(i=>who(i)?.groupId===val('group'))){
 const raw=val('link'),link=conferenceLink(raw);if(raw&&!link)return message('Use a valid HTTPS Google Meet, Zoom or Microsoft Teams join link.');
 data.live.unshift({id:'classroom-'+Date.now(),groupId:val('group'),title:val('title'),day:val('day'),time:val('time'),description:val('description'),link,chat:[]});msg='Live session scheduled in the demo.';
}
if(a==='liveMessage'&&['student','teacher','admin'].includes(role)&&val('body')){
 const live=data.live.find(l=>l.id===id&&allowed.some(i=>who(i)?.groupId===l.groupId));if(!live)return;live.chat.push({from:role,body:val('body')});msg='Message posted in the demo classroom.';
}
if(a==='access'&&role==='admin'&&who(id)){if(who(id).active&&roster().length===1)return message('Keep at least one demo learner active.');who(id).active=!who(id).active;msg='Demo roster updated.'}
if(a==='reset'&&role==='admin'){resetBroad();data=emptyClone();studentId='leo';parentId='leo';filters={};reviewFilter='all';attendanceMonth='2026-11';chatFocus='';msg='Sample data restored.'}
if(msg){const ok=save();if(a==='grade'&&mode()[1]==='submissions'&&reviewFilter==='pending')reviewFilter='graded';render();if(a==='quiz')document.querySelector('.quiz-details')?.setAttribute('open','');if(a==='liveMessage')document.getElementById('chat-'+id)?.setAttribute('open','');message(ok?msg:msg+' Browser storage is unavailable, so this change will not survive a reload.');const gradedCard=a==='grade'?document.getElementById('review-'+id):null;if(gradedCard){gradedCard.tabIndex=-1;gradedCard.focus({preventScroll:true});gradedCard.scrollIntoView({block:'start'})}else $('#app').focus({preventScroll:true})}
});
render();
