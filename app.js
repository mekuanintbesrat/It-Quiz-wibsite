/* Web Basics Quiz - Mekuanint Assefa
   Shows one question at a time, checks the answer, and keeps a score. */

const questions = [
  { q: "Which HTML tag creates the largest heading?", options: ["<h6>", "<h1>", "<head>", "<header>"], answer: 1 },
  { q: "Which CSS property changes the text color?", options: ["font-color", "text-style", "color", "background"], answer: 2 },
  { q: "Which Bootstrap class makes a responsive fixed-width page container?", options: [".container", ".wrapper", ".page", ".box-fixed"], answer: 0 },
  { q: "Which method stops a form from reloading the page on submit?", options: ["event.stop()", "event.preventDefault()", "form.cancel()", "window.hold()"], answer: 1 },
  { q: "Which JavaScript method adds or removes a class on an element?", options: ["classList.toggle()", "style.class()", "addClass()", "element.swap()"], answer: 0 },
  { q: "What does CSS stand for?", options: ["Computer Style Sheets", "Creative Style System", "Cascading Style Sheets", "Colorful Style Sheets"], answer: 2 }
];

let index = 0;
let score = 0;
let answered = false;

const progress = document.getElementById("progress");
const question = document.getElementById("question");
const optionsBox = document.getElementById("options");
const feedback = document.getElementById("feedback");
const nextBtn = document.getElementById("nextBtn");

function showQuestion() {
  const current = questions[index];
  answered = false;
  progress.textContent = `Question ${index + 1} of ${questions.length}`;
  question.textContent = current.q;
  feedback.textContent = "";
  nextBtn.classList.add("d-none");
  nextBtn.textContent = index === questions.length - 1 ? "See my score" : "Next question";
  optionsBox.innerHTML = "";

  current.options.forEach((text, i) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn btn-outline-dark text-start";
    btn.textContent = text;
    btn.addEventListener("click", () => choose(i, btn));
    optionsBox.appendChild(btn);
  });
}

function choose(i, btn) {
  if (answered) return;           // ignore extra clicks
  answered = true;
  const correct = questions[index].answer;
  const buttons = optionsBox.querySelectorAll("button");

  if (i === correct) {
    score++;
    btn.className = "btn btn-success text-start";
    feedback.textContent = "Correct.";
    feedback.style.color = "#1e7d4a";
  } else {
    btn.className = "btn btn-danger text-start";
    buttons[correct].className = "btn btn-success text-start";
    feedback.textContent = "Not quite. The correct answer is highlighted in green.";
    feedback.style.color = "#c0392b";
  }
  buttons.forEach(b => b.disabled = true);
  nextBtn.classList.remove("d-none");
}

function showScore() {
  const percent = Math.round((score / questions.length) * 100);
  progress.textContent = "Quiz finished";
  question.textContent = `You scored ${score} out of ${questions.length} (${percent}%).`;
  optionsBox.innerHTML = "";
  feedback.textContent = percent >= 80 ? "Strong result. Keep building." :
                         percent >= 50 ? "Good start. Review the missed topics and try again." :
                                         "Keep practicing. Try again after reviewing HTML, CSS and JavaScript basics.";
  feedback.style.color = "#12263a";
  nextBtn.textContent = "Try again";
  nextBtn.classList.remove("d-none");
  nextBtn.onclick = () => { index = 0; score = 0; nextBtn.onclick = advance; showQuestion(); };
}

function advance() {
  index++;
  if (index < questions.length) showQuestion(); else showScore();
}

nextBtn.onclick = advance;
showQuestion();
