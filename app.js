const phrases = [
  ["good morning","శుభోదయం"],["thank you","ధన్యవాదాలు"],["please","దయచేసి"],
  ["study","చదువు"],["history","చరిత్ర"],["constitution","రాజ్యాంగం"],
  ["how are you","మీరు ఎలా ఉన్నారు?"],["good night","శుభరాత్రి"]
];
const phraseSearch = document.querySelector("#phraseSearch");
const phraseResult = document.querySelector("#phraseResult");
phraseSearch.addEventListener("input", () => {
  const q = phraseSearch.value.trim().toLowerCase();
  if (!q) { phraseResult.textContent = "Try “good morning”, “thank you” or “study”."; return; }
  const matches = phrases.filter(([en,te]) => en.includes(q) || te.includes(q));
  phraseResult.textContent = matches.length
    ? matches.map(([en,te]) => `${en}  →  ${te}`).join("\\n")
    : "No match in this small demo phrase list.";
});

document.querySelector("#makePlan").addEventListener("click", () => {
  const topic = document.querySelector("#studyTopic").value.trim() || "Your topic";
  const hours = Math.max(1, Math.min(16, Number(document.querySelector("#studyHours").value) || 1));
  const blocks = [
    ["Learn the basics", .4], ["Make short notes", .25],
    ["Revise and recall", .2], ["Practice questions", .15]
  ];
  let remaining = hours;
  const plan = blocks.map(([name,share],i) => {
    const h = i === blocks.length-1 ? remaining : Math.max(0.25, Math.round(hours*share*4)/4);
    remaining = Math.max(0, remaining-h);
    return `${name}: ${h} hour(s)`;
  });
  document.querySelector("#planResult").textContent = `Study plan: ${topic}\\n\\n${plan.join("\\n")}\\n\\nTip: Take a 5–10 minute break between long sessions.`;
});

let latestPrompt = "";
document.querySelector("#buildPrompt").addEventListener("click", () => {
  const topic = document.querySelector("#promptTopic").value.trim() || "[enter topic]";
  const level = document.querySelector("#promptLevel").value;
  latestPrompt = `Explain "${topic}" in clear, natural Telugu for a ${level.toLowerCase()} learner. Start with the basics, use simple examples, organise the answer with headings and finish with 5 practice questions. If a fact is uncertain, say so rather than guessing.`;
  document.querySelector("#promptResult").textContent = latestPrompt;
  document.querySelector("#copyPrompt").classList.remove("hidden");
});
document.querySelector("#copyPrompt").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(latestPrompt);
    document.querySelector("#copyPrompt").textContent = "Copied!";
  } catch {
    document.querySelector("#copyPrompt").textContent = "Copy unavailable — select the prompt text.";
  }
});
