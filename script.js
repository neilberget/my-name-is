const params = new URLSearchParams(window.location.search);
const nameView = document.querySelector("#nameView");
const questionView = document.querySelector("#questionView");
const greetingView = document.querySelector("#greetingView");
const nameForm = document.querySelector("#nameForm");
const nameInput = document.querySelector("#nameInput");
const questionText = document.querySelector("#questionText");
const greetingTitle = document.querySelector("#greetingTitle");
const greetingMessage = document.querySelector("#greetingMessage");
const yesButton = document.querySelector("#yesButton");
const noButton = document.querySelector("#noButton");

let currentName = cleanName(params.get("name"));

function cleanName(value) {
  return (value || "")
    .replace(/[^a-zA-Z0-9 '\-]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 32);
}

function showQuestion(name) {
  currentName = name || "Joanna";
  document.title = `My name is ${currentName} 🙂`;
  questionText.textContent = `Is your name actually ${currentName} for real?`;
  greetingTitle.textContent = `Hey, what's up, ${currentName}?`;
  greetingMessage.textContent = `The page checked the records and confirmed: maximum ${currentName} detected.`;
  nameView.classList.add("hidden");
  questionView.classList.remove("hidden");
  greetingView.classList.add("hidden");
}

nameForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = cleanName(nameInput.value);
  if (!name) return;
  showQuestion(name);
  const url = new URL(window.location);
  url.searchParams.set("name", name);
  window.history.replaceState({}, "", url);
});

yesButton.addEventListener("click", () => {
  questionView.classList.add("hidden");
  greetingView.classList.remove("hidden");
});

noButton.addEventListener("click", () => {
  document.body.classList.add("blackout");
});

if (currentName) {
  showQuestion(currentName);
} else {
  nameInput.focus();
}
