const notes = [
  {
    category: "background",
    text: "I especially enjoy visual design and creating simple, user-friendly interfaces.",
    hint: "This note is about the kind of work I enjoy, not a class project.",
  },
  {
    category: "coursework",
    text: "In Robotics, I programmed a LEGO robot to perform basic movements.",
    hint: "Look for the note that names a course activity.",
  },
  {
    category: "next-goal",
    text: "I want to improve my programming and web design skills and combine functionality with visual aesthetics.",
    hint: "This note describes what I want to learn next.",
  },
];

const controls = document.querySelector("#notes-game-controls");
const fallback = document.querySelector("#notes-game-fallback");
const progress = document.querySelector("#notes-progress");
const noteCard = document.querySelector("#notes-card");
const noteText = document.querySelector("#notes-text");
const choicesGroup = document.querySelector("#notes-choices");
const choiceButtons = [...document.querySelectorAll(".game-choice")];
const status = document.querySelector("#notes-status");
const completion = document.querySelector("#notes-complete");
const retryButton = document.querySelector("#notes-retry");
const nextButton = document.querySelector("#notes-next");
const replayButton = document.querySelector("#notes-replay");

let shuffledNotes = [];
let currentIndex = 0;
let matchedCount = 0;
let phase = "choosing";

function shuffle(items) {
  const shuffled = [...items];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
  }
  return shuffled;
}

function setProgress() {
  progress.textContent = `Note ${currentIndex + 1} of ${shuffledNotes.length} · ${matchedCount} matched`;
}

function showNote({ focusChoice = false } = {}) {
  phase = "choosing";
  noteText.textContent = shuffledNotes[currentIndex].text;
  setProgress();
  status.textContent = "Choose the notebook tab that matches this note.";
  completion.hidden = true;
  noteCard.hidden = false;
  choicesGroup.hidden = false;
  retryButton.hidden = true;
  nextButton.hidden = false;
  nextButton.disabled = true;
  nextButton.textContent = currentIndex === shuffledNotes.length - 1 ? "Finish" : "Next note";
  replayButton.hidden = true;
  for (const button of choiceButtons) button.disabled = false;
  if (focusChoice) choiceButtons[0].focus();
}

function showCompletion() {
  phase = "complete";
  noteCard.hidden = true;
  choicesGroup.hidden = true;
  retryButton.hidden = true;
  nextButton.hidden = true;
  completion.hidden = false;
  completion.textContent = `Notebook complete — ${matchedCount} of ${shuffledNotes.length} notes matched.`;
  status.textContent = "You sorted all the notes.";
  progress.textContent = `Complete · ${matchedCount} of ${shuffledNotes.length} matched`;
  replayButton.hidden = false;
  replayButton.focus();
}

function handleChoice(event) {
  if (phase !== "choosing") return;
  const selectedCategory = event.currentTarget.dataset.category;
  const currentNote = shuffledNotes[currentIndex];
  for (const button of choiceButtons) button.disabled = true;

  if (selectedCategory === currentNote.category) {
    phase = "matched";
    matchedCount += 1;
    setProgress();
    status.textContent = "That’s the matching tab. Continue when you’re ready.";
    nextButton.disabled = false;
    nextButton.focus();
    return;
  }

  phase = "retry";
  status.textContent = `Not quite. Hint: ${currentNote.hint}`;
  retryButton.hidden = false;
  retryButton.focus();
}

function handleRetry() {
  if (phase !== "retry") return;
  phase = "choosing";
  for (const button of choiceButtons) button.disabled = false;
  retryButton.hidden = true;
  status.textContent = "Try the same note again.";
  choiceButtons[0].focus();
}

function handleNext() {
  if (phase !== "matched") return;
  currentIndex += 1;
  if (currentIndex === shuffledNotes.length) {
    showCompletion();
    return;
  }
  showNote({ focusChoice: true });
}

function startGame({ focusChoice = false } = {}) {
  shuffledNotes = shuffle(notes);
  currentIndex = 0;
  matchedCount = 0;
  controls.hidden = false;
  fallback.hidden = true;
  showNote({ focusChoice });
}

for (const button of choiceButtons) button.addEventListener("click", handleChoice);
retryButton.addEventListener("click", handleRetry);
nextButton.addEventListener("click", handleNext);
replayButton.addEventListener("click", () => {
  if (phase !== "complete") return;
  startGame({ focusChoice: true });
});

startGame();
