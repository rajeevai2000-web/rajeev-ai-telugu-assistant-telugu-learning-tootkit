const $ = (id) => document.getElementById(id);

$("planBtn").addEventListener("click", () => {
  const topic = $("topic").value.trim() || "మీ ఎంపిక చేసిన విషయం";
  const hours = Math.min(16, Math.max(1, Number($("hours").value) || 1));
  const tasks = [
    ["ప్రాథమిక అంశాలు చదవడం", .40],
    ["ముఖ్యమైన పాయింట్ల నోట్స్", .25],
    ["విరామం తర్వాత పునశ్చరణ", .20],
    ["ప్రాక్టీస్ ప్రశ్నలు", .15]
  ];
  let used = 0;
  const lines = tasks.map(([name, ratio], i) => {
    const duration = i === tasks.length - 1 ? hours - used : Math.round(hours * ratio * 4) / 4;
    used += duration;
    return `${name}: ${duration} గంటలు`;
  });
  $("planOutput").textContent = `ఈరోజు విషయం: ${topic}\\nమొత్తం సమయం: ${hours} గంటలు\\n\\n${lines.join("\\n")}\\n\\nచిట్కా: ప్రతి 45–60 నిమిషాల చదువు తర్వాత చిన్న విరామం తీసుకోండి.`;
});

const questions = [
  {q:"భారత రాజ్యాంగం అమల్లోకి వచ్చిన తేదీ ఏది?",a:["15 ఆగస్టు 1947","26 జనవరి 1950","26 నవంబర్ 1949","2 అక్టోబర్ 1950"],correct:1,why:"భారత రాజ్యాంగం 26 జనవరి 1950న అమల్లోకి వచ్చింది."},
  {q:"భారత రాజ్యాంగ సభ అధ్యక్షుడు ఎవరు?",a:["డా. రాజేంద్ర ప్రసాద్","డా. బి.ఆర్. అంబేద్కర్","జవహర్‌లాల్ నెహ్రూ","సర్దార్ పటేల్"],correct:0,why:"రాజ్యాంగ సభకు డా. రాజేంద్ర ప్రసాద్ అధ్యక్షత వహించారు."},
  {q:"భారత రాజ్యాంగ ముసాయిదా కమిటీ అధ్యక్షుడు ఎవరు?",a:["డా. రాజేంద్ర ప్రసాద్","డా. బి.ఆర్. అంబేద్కర్","కె.ఎం. మున్షీ","అల్లాడి కృష్ణస్వామి అయ్యర్"],correct:1,why:"ముసాయిదా కమిటీకి డా. బి.ఆర్. అంబేద్కర్ అధ్యక్షుడు."}
];
let qi=0, score=0, answered=false;
function renderQuestion(){
  const q=questions[qi]; answered=false;
  $("qCount").textContent=`ప్రశ్న ${qi+1} / ${questions.length}`;
  $("score").textContent=`స్కోరు: ${score}`;
  $("question").textContent=q.q; $("feedback").textContent="";
  $("nextBtn").disabled=true; $("nextBtn").textContent=qi===questions.length-1?"మళ్లీ ప్రారంభించు":"తదుపరి ప్రశ్న";
  $("choices").replaceChildren();
  q.a.forEach((answer,index)=>{
    const b=document.createElement("button"); b.textContent=answer;
    b.addEventListener("click",()=>choose(index)); $("choices").append(b);
  });
}
function choose(index){
  if(answered)return; answered=true;
  const q=questions[qi], buttons=[...$("choices").children];
  buttons.forEach((b,i)=>{b.disabled=true;if(i===q.correct)b.classList.add("correct");else if(i===index)b.classList.add("wrong");});
  if(index===q.correct)score++;
  $("score").textContent=`స్కోరు: ${score}`;
  $("feedback").textContent=(index===q.correct?"సరైన సమాధానం! ":"సరైన సమాధానం: "+q.a[q.correct]+". ")+q.why;
  $("nextBtn").disabled=false;
}
$("nextBtn").addEventListener("click",()=>{if(qi===questions.length-1){qi=0;score=0;}else qi++;renderQuestion();});
renderQuestion();

function getNotes(){try{return JSON.parse(localStorage.getItem("rajeevAiNotes")||"[]");}catch{return [];}}
function showNotes(){
  const host=$("savedNotes");host.replaceChildren();
  getNotes().forEach((note,index)=>{
    const article=document.createElement("article"),h=document.createElement("h4"),p=document.createElement("p"),del=document.createElement("button");
    h.textContent=note.title;p.textContent=note.text;del.textContent="తొలగించు";del.className="secondary";del.style.marginTop="10px";
    del.addEventListener("click",()=>{const notes=getNotes();notes.splice(index,1);localStorage.setItem("rajeevAiNotes",JSON.stringify(notes));showNotes();});
    article.append(h,p,del);host.append(article);
  });
}
$("saveNote").addEventListener("click",()=>{
  const title=$("noteTitle").value.trim(),text=$("noteText").value.trim();
  if(!title||!text){$("noteStatus").textContent="దయచేసి శీర్షిక మరియు నోట్స్ రెండూ నమోదు చేయండి.";return;}
  const notes=getNotes();notes.unshift({title,text});localStorage.setItem("rajeevAiNotes",JSON.stringify(notes));
  $("noteTitle").value="";$("noteText").value="";$("noteStatus").textContent="మీ నోట్ ఈ బ్రౌజర్‌లో సేవ్ అయింది.";showNotes();
});
$("clearNote").addEventListener("click",()=>{$("noteTitle").value="";$("noteText").value="";$("noteStatus").textContent="";});
showNotes();
