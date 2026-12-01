
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

/* 1. Geological era information */
const eras = {
  triassic: {
    name: "The Triassic",
    years: "252 – 201 MILLION YEARS AGO",
    number: "01",
    climate: "CLIMATE · HOT & DRY",
    plants: "LANDSCAPE · FERNS & CONIFERS",
    description: "Life began recovering after a mass extinction. The first dinosaurs appeared in a world dominated by the supercontinent Pangaea.",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1800&q=85"
  },
  jurassic: {
    name: "The Jurassic",
    years: "201 – 145 MILLION YEARS AGO",
    number: "02",
    climate: "CLIMATE · WARM & HUMID",
    plants: "LANDSCAPE · FERNS & CONIFERS",
    description: "A warm, green world filled with giant long-necked dinosaurs, lush forests and towering conifers.",
    image: "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1800&q=85"
  },
  cretaceous: {
    name: "The Cretaceous",
    years: "145 – 66 MILLION YEARS AGO",
    number: "03",
    climate: "CLIMATE · WARM & CHANGING",
    plants: "LANDSCAPE · FLOWERING PLANTS",
    description: "Flowering plants spread across the planet. Tyrannosaurus rex and Triceratops lived during this final dinosaur age.",
    image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1800&q=85"
  }
};

/* 2. Change the living habitat */
function changeEra(key) {
  const era = eras[key];
  if (!era) return;

  const image = $("#eraImage");
  image.style.opacity = "0";

  setTimeout(() => {
    image.src = era.image;
    image.alt = `${era.name} prehistoric landscape`;
    image.style.opacity = "1";
  }, 180);

  $("#eraName").textContent = era.name;
  $("#eraYears").textContent = era.years;
  $("#eraNumber").textContent = era.number;
  $("#eraDescription").textContent = era.description;
  $("#eraClimate").textContent = era.climate;
  $("#eraPlants").textContent = era.plants;

  $$("[data-era].era-tab").forEach(button => {
    const active = button.dataset.era === key;
    button.classList.toggle("active", active);
    button.setAttribute("aria-selected", String(active));
  });
}

$$(".era-tab").forEach(button => {
  button.addEventListener("click", () => changeEra(button.dataset.era));
});

$$(".timeline-link").forEach(button => {
  button.addEventListener("click", () => {
    changeEra(button.dataset.era);
    $("#habitat").scrollIntoView({ behavior: "smooth" });
  });
});

/* 3. Scroll progress and navigation */
const progress = $("#progress");
const navbar = $("#navbar");

function updateScroll() {
  const scrollable =
    document.documentElement.scrollHeight - window.innerHeight;

  const percentage = scrollable > 0
    ? window.scrollY / scrollable
    : 0;

  progress.style.transform = `scaleX(${percentage})`;
  navbar.classList.toggle("scrolled", window.scrollY > 40);
}

window.addEventListener("scroll", updateScroll, { passive: true });
updateScroll();

/* 4. Cursor glow */
const glow = $("#glow");

window.addEventListener("mousemove", event => {
  glow.style.left = `${event.clientX}px`;
  glow.style.top = `${event.clientY}px`;
});

/* 5. Dinosaur classification quiz */
const creatures = [
  {
    emoji: "🦖",
    name: "Tyrannosaurus rex",
    dinosaur: true,
    explanation: "T. rex was a large theropod dinosaur that lived near the end of the Cretaceous."
  },
  {
    emoji: "🦕",
    name: "Brachiosaurus",
    dinosaur: true,
    explanation: "Brachiosaurus was a long-necked sauropod dinosaur from the Jurassic."
  },
  {
    emoji: "🐘",
    name: "Woolly mammoth",
    dinosaur: false,
    explanation: "The woolly mammoth was an Ice Age mammal, not a dinosaur."
  },
  {
    emoji: "🐊",
    name: "Crocodile",
    dinosaur: false,
    explanation: "Crocodiles are archosaurs related to dinosaurs, but they are not dinosaurs."
  },
  {
    emoji: "🐦",
    name: "Bird",
    dinosaur: true,
    explanation: "Modern birds are living dinosaurs descended from theropod ancestors."
  },
  {
    emoji: "🦈",
    name: "Shark",
    dinosaur: false,
    explanation: "Sharks are fish, not dinosaurs."
  },
  {
    emoji: "🐧",
    name: "Penguin",
    dinosaur: true,
    explanation: "Penguins are birds, and birds are living dinosaurs."
  },
  {
    emoji: "🦎",
    name: "Lizard",
    dinosaur: false,
    explanation: "Lizards are reptiles, but they belong to a different group from dinosaurs."
  }
];

let questions = [];
let current = 0;
let score = 0;
let answered = false;

function shuffle(array) {
  return [...array].sort(() => Math.random() - 0.5);
}

function startQuiz() {
  questions = shuffle(creatures);
  current = 0;
  score = 0;
  answered = false;

  $("#score").textContent = "0";
  $("#quizPlay").hidden = false;
  $("#quizResult").hidden = true;

  loadQuestion();
}

function loadQuestion() {
  const creature = questions[current];

  answered = false;

  $("#questionCount").textContent =
    `QUESTION ${String(current + 1).padStart(2, "0")} / ${questions.length}`;

  $("#score").textContent = score;
  $("#creatureSymbol").textContent = creature.emoji;
  $("#creatureSymbol").classList.remove("reveal");

  $("#creatureName").textContent = "Who am I?";
  $("#feedback").textContent = "";
  $("#nextButton").hidden = true;

  $("#yesButton").disabled = false;
  $("#noButton").disabled = false;

  $("#quizBar").style.width =
    `${(current / questions.length) * 100}%`;
}

function submitAnswer(choice) {
  if (answered) return;

  answered = true;

  const creature = questions[current];
  const correct = choice === creature.dinosaur;

  if (correct) score++;

  $("#score").textContent = score;
  $("#creatureSymbol").classList.add("reveal");
  $("#creatureName").textContent = creature.name;

  $("#feedback").innerHTML =
    `<strong class="${correct ? "correct" : "incorrect"}">
      ${correct ? "Correct!" : "Not quite."}
    </strong> ${creature.explanation}`;

  $("#yesButton").disabled = true;
  $("#noButton").disabled = true;

  $("#quizBar").style.width =
    `${((current + 1) / questions.length) * 100}%`;

  $("#nextButton").textContent =
    current === questions.length - 1
      ? "View your results →"
      : "Next creature →";

  $("#nextButton").hidden = false;
}

function showResults() {
  const total = questions.length;
  let rank;

  if (score >= 7) rank = "Master Paleontologist";
  else if (score >= 5) rank = "Field Researcher";
  else if (score >= 3) rank = "Curious Explorer";
  else rank = "Fossil Rookie";

  $("#quizPlay").hidden = true;
  $("#quizResult").hidden = false;
  $("#resultRank").textContent = rank;
  $("#resultText").textContent =
    `You correctly classified ${score} out of ${total} creatures. Keep exploring the prehistoric world!`;
}

$("#yesButton").addEventListener("click", () => submitAnswer(true));
$("#noButton").addEventListener("click", () => submitAnswer(false));

$("#nextButton").addEventListener("click", () => {
  current++;

  if (current < questions.length) {
    loadQuestion();
  } else {
    showResults();
  }
});

$("#restartButton").addEventListener("click", startQuiz);

/* 6. Start the experience */
changeEra("jurassic");
startQuiz();
