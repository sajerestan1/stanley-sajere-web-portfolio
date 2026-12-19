/* All curriculum, names, dates and results below are fictional sample data. */
const schoolSample = {
 term:'Autumn Term 2026', today:'2026-12-15',
 curriculum:{
 aya:[['Language & Literacy','Rhyming cards','Say cat, hat and mat aloud. Clap once for each word. Pick two words that sound alike at the end.'],['Early Maths','Counting to five','Put five spoons in a row. Move one at a time and count aloud. Ask a grown-up to mix them up and count again.'],['Creative Play','Colour and shape hunt','Find a red circle, a blue rectangle and a yellow object. Name the colours and draw what you found.']],
 leo:[['Mathematics','Equivalent fractions worksheet','Draw a bar split into four equal parts. Shade two. Draw a second bar split in half and shade one part. Compare the shaded areas.'],['English','Reading detective','Read: “Amara picked up her umbrella before leaving. Grey clouds were gathering over the playground.” Underline one clue that suggests rain.'],['Science','Plant growth observation sheet','Draw a seedling on day one and day three. Record how many leaves it has and what happened when it received water and light.']],
 maya:[['Biology','Cell structures field guide','Compare the nucleus, cell membrane and chloroplast in plant and animal cells. Label a diagram and explain what each structure does.'],['Mathematics','Linear graphs practice','Complete a table for y = 2x + 1 with x values −2, −1, 0, 1 and 2. Plot the points and identify the gradient and intercept.'],['History','Reading a primary source','Use this fictional diary entry: “The mill bell rang before sunrise, and we left after dark.” Identify the viewpoint and explain what the source cannot tell you about other workers.']]
 },
 work:{
 aya:[
 ['aya-count','Early Maths','Count five objects','Homework','2026-12-17','Find five safe objects and count them out loud. A grown-up can type what you counted.'],
 ['aya-rhyme','Language & Literacy','Find the rhyming pair','Classwork','2026-12-18','Say cat, dog and hat aloud. Which two sound alike at the end?'],
 ['aya-shapes','Creative Play','Draw a shape picture','Homework','2026-12-11','Draw a picture using a circle and a square. Tell us which part used each shape.'],
 ['aya-sounds','Language & Literacy','Listen for the first sound','Classwork','2026-12-14','Which starts with the same sound as sun: sock or ball?','Sock starts with the same sound.'],
 ['aya-colours','Creative Play','My colour hunt','Homework','2026-12-10','Name or draw three things with different colours.','A yellow cup, a red sock and a green leaf.',100,'You named all three colours. Next time, try describing the shape too.']],
 leo:[
 ['leo-fractions','Mathematics','Fractions in the kitchen','Homework','2026-12-17','Draw four equal slices of a pizza. Explain what fraction two slices represent and give an equivalent fraction.'],
 ['leo-reading','English','Clues in the text','Classwork','2026-12-18','Read the passage in Reading detective. Use one detail from the text to explain why Amara took an umbrella.'],
 ['leo-plants','Science','My seedling observation','Homework','2026-12-12','Compare your two seedling drawings and explain one change.'],
 ['leo-summary','English','A three-sentence summary','Homework','2026-12-14','Summarise the story of Amara’s rainy walk in your own words.','Amara packed an umbrella. It rained on her way. She arrived at school dry.'],
 ['leo-number','Mathematics','Multiplication check','Classwork','2026-12-10','Solve 7 × 6 and explain how you checked the answer.','42. I used 6 × 6 = 36 and added 6.',92,'Strong method. Show each calculation clearly on the next task.']],
 maya:[
 ['maya-graphs','Mathematics','Graph a straight line','Homework','2026-12-17','Plot y = 2x + 1 for five x-values. In your answer, state the gradient and y-intercept.'],
 ['maya-source','History','What can a diary prove?','Classwork','2026-12-18','Use the diary excerpt in the primary source lesson. Explain one useful detail and one limitation.'],
 ['maya-compare','History','Compare two viewpoints','Homework','2026-12-11','Contrast the diary writer’s perspective with that of a factory owner.'],
 ['maya-cells','Biology','Compare two cells','Homework','2026-12-14','Give two differences between plant and animal cells, and explain what chloroplasts do.','Plant cells have a wall and chloroplasts. Chloroplasts help make sugars using light.'],
 ['maya-lab','Biology','Lab safety check','Classwork','2026-12-10','Describe two precautions before using a microscope and explain why they matter.','Carry the microscope with both hands; keep the slide flat and handle it at the edges.',88,'Good handling steps. Add why keeping the stage dry matters.']]
 },
 attendanceHistory:{
 aya:[['2026-12-15','Present'],['2026-12-14','Present'],['2026-12-11','Excused'],['2026-12-10','Present'],['2026-12-09','Present']],
 leo:[['2026-12-15','Present'],['2026-12-14','Late'],['2026-12-11','Present'],['2026-12-10','Present'],['2026-12-09','Present']],
 maya:[['2026-12-15','Present'],['2026-12-14','Present'],['2026-12-11','Present'],['2026-12-10','Absent'],['2026-12-09','Present']]
 },
 announcements:[
 {title:'School-wide · Learning showcase',body:'Families are invited to review a piece of classwork together on Friday 18 December. Bring one question about what your learner enjoyed.',audience:'All stages'},
 {title:'Sunshine Room · Bring a story',body:'Please choose a favourite picture book for our reading circle on 17 December. A story from home in any language is welcome.',audience:'Preschool'},
 {title:'Year 4 · Science materials',body:'Bring a clean recycled cup for Friday’s seedling activity. The classroom has spares if you need one.',audience:'Primary'},
 {title:'Year 9 · Biology revision',body:'The cells field guide is in Classes. Review the labelled structures before the next practical.',audience:'Secondary'}
 ]
};
const schoolGroups=[
 {id:'pre-a',level:'Preschool',year:'Reception',arm:'A',teacher:'Ms. Ellis'},
 {id:'pre-b',level:'Preschool',year:'Reception',arm:'B',teacher:'Ms. Okafor'},
 {id:'y4-a',level:'Primary',year:'Year 4',arm:'A',teacher:'Mr. Cole'},
 {id:'y4-b',level:'Primary',year:'Year 4',arm:'B',teacher:'Ms. Bello'},
 {id:'y9-a',level:'Secondary',year:'Year 9',arm:'A',teacher:'Dr. Reed'},
 {id:'y9-b',level:'Secondary',year:'Year 9',arm:'B',teacher:'Ms. Mensah'}
];
const groupById=id=>schoolGroups.find(g=>g.id===id);
const armB=[
 {id:'nia',groupId:'pre-b',name:'Nia Demo',contact:'Robin Demo',subject:'Early Maths',resource:'Line up four blocks. Take one away. Count the blocks that are left.',title:'Blocks on the rug',task:'Tell a grown-up how many blocks remain after you take one from four.',answer:'Three blocks are left.',feedback:'Great counting. Try it starting with five blocks.'},
 {id:'isaac',groupId:'y4-b',name:'Isaac Demo',contact:'Avery Demo',subject:'English',resource:'A strong opening sentence introduces the main idea. Read your first line aloud and check if the reader can tell what the paragraph is about.',title:'A strong opening line',task:'Write an opening sentence for a paragraph about a busy market.',answer:'At sunrise, the market filled with bright umbrellas and the sound of traders setting up their stalls.',feedback:'Clear setting and vivid detail. Keep your next sentence focused on the same scene.'},
 {id:'imani',groupId:'y9-b',name:'Imani Demo',contact:'Casey Demo',subject:'Physics',resource:'Average speed is total distance divided by total time. Use units consistently before dividing.',title:'Speed and distance',task:'A cyclist travels 18 km in 45 minutes. Calculate their average speed in km/h.',answer:'45 minutes is 0.75 h. 18 ÷ 0.75 = 24 km/h.',feedback:'Correct units and conversion. Show the original formula on the next exercise.'}
];
const videoLessons={
 Preschool:{id:'counting',title:'Count to five',intro:'Touch the blocks, count out loud, then count again after moving one away.'},
 Primary:{id:'fractions',title:'Why two quarters equal one half',intro:'Watch four equal pieces turn into halves, then try the fractions homework.'},
 Secondary:{id:'speed',title:'Calculate average speed',intro:'Convert minutes to hours, then divide distance by time.'}
};
const absences={aya:[3,19],leo:[4,12,24],maya:[6],nia:[10,25],isaac:[5,16],imani:[2,13,30]};
const subjectWork={
 nia:[['Match two shapes','Find a circle and a square. Name both and say which has corners.',''],['Listen and repeat','Say “blue balloon” and name another word starting with the same sound.','Ball starts with the same sound.'],['Draw three shapes','Draw three shapes and count them aloud.','']],
 isaac:[['Find the main idea','Read the opening line from the market exercise. In one sentence, explain what the paragraph will be about.',''],['Check the punctuation','Write a question you could ask a market trader. Add the correct punctuation.','How much are the tomatoes?'],['Write a closing line','Finish a paragraph about the market with a sentence that wraps up the main idea.','']],
 imani:[['Compare two journeys','Cyclist A covers 12 km in 30 minutes. Cyclist B covers 15 km in 45 minutes. Who has the higher average speed?',''],['Units check','Explain why the time must be converted to hours when reporting average speed in kilometres per hour.','The time unit must match the per-hour unit, so minutes need to be converted to hours.'],['Plot a distance-time graph','Use points at 0, 10 and 20 minutes for distances of 0, 2 and 4 km. State what the slope describes.','']]
};
const monthNovember=id=>Array.from({length:30},(_,i)=>i+1).filter(d=>![0,6].includes(new Date(Date.UTC(2026,10,d)).getUTCDay())).map(d=>['2026-11-'+String(d).padStart(2,'0'),(absences[id]||[]).includes(d)?'Absent':'Present']);

/* Connected examples for the client walkthrough. No real school records. */
const classStories={
 'pre-a':['Early Maths','Counting collections','How many counters are left when one is removed from five?',['Three','Four','Six'],1,'Bring five small objects','We will count safe classroom objects on Thursday. The classroom has spares.','Aya loved the colour hunt. Can we repeat it at home?','Yes. Ask Aya to name a colour and a shape for each item.'],
 'pre-b':['Creative Play','Shapes around us','Which shape has three sides?',['Rectangle','Circle','Triangle'],2,'Shape walk on Friday','We will look for circles and triangles around the classroom.','Nia spotted a triangle on the way home. What should we try next?','Try finding a rectangle and counting its corners together.'],
 'y4-a':['Mathematics','Fractions in everyday life','Which fraction is equal to two quarters?',['One half','One quarter','Three quarters'],0,'Bring a clean cup for science','Friday’s seedling observation starts at 10:15. A recycled cup is fine.','Leo understands the pizza example. Can we practise without drawing?','Yes. Ask Leo to explain how four quarters make one whole.'],
 'y4-b':['English','Opening lines and main ideas','What should a strong opening sentence introduce?',['The main idea','Every detail','Only the ending'],0,'Reading circle on Thursday','Bring one opening sentence from a book you enjoyed. No printing needed.','Isaac rewrote the opening line. Can he share it in class?','Absolutely. He can read both versions at Thursday’s reading circle.'],
 'y9-a':['Biology','Cells and living systems','Which structure controls most cell activities?',['Cell wall','Chloroplast','Nucleus'],2,'Cells practical preparation','Review the labelled cell diagram before Thursday’s microscope practical.','Maya wants to review the practical before class. Where should she start?','Start with the field guide in the Library and label a plant cell from memory.'],
 'y9-b':['Physics','Average speed and units','How long is 30 minutes in hours?',['0.3 h','0.5 h','2 h'],1,'Physics quiz preparation','Bring a calculator and review time conversions before Friday’s recap.','Imani is mixing up minutes and hours. What is a quick way to check?','Divide minutes by 60 before using a formula that expects hours.']
};
const timetableSlots=[
 ['Monday','09:00',0],['Monday','10:15',1],['Tuesday','09:00',2],['Tuesday','10:15',0],['Wednesday','09:00',1],['Wednesday','10:15',2],['Thursday','09:00',0],['Thursday','10:15',2],['Friday','09:00',1],['Friday','10:15',0]
];
