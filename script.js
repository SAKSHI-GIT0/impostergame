/* ---------------- DATA ---------------- */

const WORDS = {
  fruits: [
    { word: "Apple", hint: "Red", altHint: "Teacher" },
    { word: "Banana", hint: "Yellow", altHint: "Slip" },
    { word: "Mango", hint: "King", altHint: "Summer" },
    { word: "Orange", hint: "Citrus", altHint: "Ball" },
    { word: "Grapes", hint: "Bunch", altHint: "Wine" },
    { word: "Pineapple", hint: "Spiky", altHint: "Crown" },
    { word: "Strawberry", hint: "Seeds", altHint: "Heart" },
    { word: "Watermelon", hint: "Summer", altHint: "Picnic" },
    { word: "Papaya", hint: "Tropical", altHint: "Breakfast" },
    { word: "Guava", hint: "Green", altHint: "Street" },
    { word: "Pear", hint: "Juicy", altHint: "Lightbulb" },
    { word: "Peach", hint: "Fuzzy", altHint: "Blush" },
    { word: "Kiwi", hint: "Brown", altHint: "Passport" },
    { word: "Cherry", hint: "Tiny", altHint: "Topper" },
    { word: "Pomegranate", hint: "Seeds", altHint: "Messy" },
    { word: "Raspberry", hint: "Soft", altHint: "Tongue" },
    { word: "Lemon", hint: "Sour", altHint: "Face" },
    { word: "Lime", hint: "Zesty", altHint: "Party" },
    { word: "Coconut", hint: "Hard", altHint: "Island" },
    { word: "Fig", hint: "Sweet", altHint: "Newton" },
    { word: "Date", hint: "Desert", altHint: "Calendar" },
    { word: "Plum", hint: "Purple", altHint: "Royalty" },
    { word: "Apricot", hint: "Soft", altHint: "Jam" },
    { word: "Avocado", hint: "Creamy", altHint: "Toast" }
  ],

  animals: [  { word: "Giraffe", hint: "Tall", altHint: "Neck" },
    { word: "Zebra", hint: "Lines", altHint: "Crossing" },
    { word: "Dog", hint: "Loyal", altHint: "Tail" },
    { word: "Goat", hint: "Horns", altHint: "Stubborn" },
    { word: "Bear", hint: "Strong", altHint: "Hibernate" },
    { word: "Deer", hint: "Antlers", altHint: "Headlights" },
    { word: "Fox", hint: "Clever", altHint: "Trickster" },
    { word: "Wolf", hint: "Pack", altHint: "Howl" },
    { word: "Rabbit", hint: "Hop", altHint: "Magic" },
    { word: "Camel", hint: "Desert", altHint: "Hump" },
    { word: "Crocodile", hint: "Teeth", altHint: "Tears" },
    { word: "Dolphin", hint: "Smart", altHint: "Smile" },
    { word: "Shark", hint: "Fins", altHint: "Circles" },
    { word: "Penguin", hint: "Ice", altHint: "Suit" },
    { word: "Eagle", hint: "Sharp", altHint: "Freedom" }],
  cities: [   { word: "New York", hint: "Sleepless", altHint: "Taxi" },
  { word: "London", hint: "Fog", altHint: "Queue" },
  { word: "Tokyo", hint: "Neon", altHint: "Vending" },
  { word: "Dubai", hint: "Mirage", altHint: "Skyline" },
  { word: "Rome", hint: "Ruins", altHint: "Crowds" },
  { word: "Barcelona", hint: "Mosaic", altHint: "Beach" },
  { word: "Amsterdam", hint: "Bicycles", altHint: "Canals" },
  { word: "Berlin", hint: "Rebuilt", altHint: "Clubs" },
  { word: "Madrid", hint: "Midnight", altHint: "Siesta" },
  { word: "Venice", hint: "Floating", altHint: "Masks" },
  { word: "Prague", hint: "Spires", altHint: "Cobblestone" },
  { word: "Vienna", hint: "Classical", altHint: "Opera" },
  { word: "Budapest", hint: "Bridges", altHint: "Thermal" },{ word: "Istanbul", hint: "Crossroads", altHint: "Bazaar" },
  { word: "Moscow", hint: "Onion", altHint: "Red" },
  { word: "Beijing", hint: "Dynasty", altHint: "Walls" },
  { word: "Shanghai", hint: "Skyline", altHint: "Bund" },
  { word: "Hong Kong", hint: "Vertical", altHint: "Harbor" },
  { word: "Singapore", hint: "Strict", altHint: "Clean" },
  { word: "Bangkok", hint: "Chaotic", altHint: "TukTuk" },
  { word: "Sydney", hint: "Sails", altHint: "Harbor" },
  { word: "Melbourne", hint: "Lanes", altHint: "Coffee" },
  { word: "Los Angeles", hint: "Spotlight", altHint: "Traffic" },
  { word: "San Francisco", hint: "Steep", altHint: "Foggy" },
  { word: "Las Vegas", hint: "Neon", altHint: "Jackpot" },
  { word: "Chicago", hint: "Windy", altHint: "DeepDish" },
  { word: "Toronto", hint: "Diverse", altHint: "CN" },
  { word: "Vancouver", hint: "Rainy", altHint: "Mountains" },
  { word: "Rio de Janeiro", hint: "Carnival", altHint: "Statue" },
  { word: "São Paulo", hint: "Concrete", altHint: "Traffic" },
  { word: "Buenos Aires", hint: "Tango", altHint: "Late" },
  { word: "Mexico City", hint: "Layered", altHint: "Altitude" },
  { word: "Cairo", hint: "Ancient", altHint: "Dust" },
  { word: "Cape Town", hint: "Table", altHint: "Cliffs" },
  { word: "Nairobi", hint: "Safari", altHint: "Plains" },
  { word: "Marrakech", hint: "Souks", altHint: "Maze" },
  { word: "Dubai", hint: "Excess", altHint: "Gold" },
  { word: "Doha", hint: "Desert", altHint: "Stadiums" }],
  occupations: [
     { word: "Doctor", hint: "hehe", altHint: "Google" },
  { word: "Teacher", hint: "hehe", altHint: "Attendance" },
  { word: "Engineer", hint: "hehe", altHint: "Fix" },
  { word: "Lawyer", hint: "hehe", altHint: "Argue" },
  { word: "Police Officer", hint: "Sirens", altHint: "Authority" },
  { word: "Firefighter", hint: "Hose", altHint: "Brave" },
  { word: "Chef", hint: "Burnt", altHint: "Taste" },
  { word: "Baker", hint: "Flour", altHint: "Dawn" },
  { word: "Barber", hint: "hehe", altHint: "Mirror" },
  { word: "Carpenter", hint: "Measure", altHint: "Saw" },
  { word: "Plumber", hint: "Leak", altHint: "Wrench" },
  { word: "Electrician", hint: "Shock", altHint: "Fuse" },
  { word: "Mechanic", hint: "Grease", altHint: "Engine" },
  { word: "Driver", hint: "hehe", altHint: "Horn" },
  { word: "Pilot", hint: "hehe", altHint: "Autopilot" }, { word: "Flight Attendant", hint: "Smile", altHint: "Aisle" },
  { word: "Farmer", hint: "Mud", altHint: "Sunrise" },
  { word: "Gardener", hint: "Dirt", altHint: "Shears" },
  { word: "Painter", hint: "Mess", altHint: "Canvas" },
  { word: "Photographer", hint: "Angles", altHint: "Click" },
  { word: "Actor", hint: "Drama", altHint: "Mask" },
  { word: "Singer", hint: "Shower", altHint: "Mic" },
  { word: "Dancer", hint: "Sweat", altHint: "Beat" },
  { word: "Musician", hint: "Practice", altHint: "Tune" },
  { word: "DJ", hint: "Bass", altHint: "Night" },
  { word: "Software Developer", hint: "Bugs", altHint: "StackOverflow" },
  { word: "Game Tester", hint: "Rage", altHint: "Restart" },
  { word: "YouTuber", hint: "hehe", altHint: "Algorithm" },
  { word: "Influencer", hint: "hehe", altHint: "Filter" },
  { word: "Journalist", hint: "Deadline", altHint: "Notebook" },
  { word: "Writer", hint: "Blank", altHint: "Cursor" },
  { word: "Editor", hint: "Delete", altHint: "Cut" },
  { word: "Designer", hint: "Pixels", altHint: "Grid" },
  { word: "Architect", hint: "Blueprint", altHint: "Scale" },
  { word: "Scientist", hint: "Eureka", altHint: "Lab" },
  { word: "Researcher", hint: "Coffee", altHint: "Footnotes" },
  { word: "Psychologist", hint: "hehe", altHint: "Why" },
  { word: "Astronaut", hint: "Floating", altHint: "Silence" },
  { word: "Security Guard", hint: "Bored", altHint: "Nightshift" },
  { word: "Watchman", hint: "Whistle", altHint: "Gate" }],
  objects: [
     { word: "Alarm Clock", hint: "hehe", altHint: "Enemy" },
    { word: "Backpack", hint: "hehe", altHint: "Escape" },
    { word: "Bean Bag", hint: "hehe", altHint: "Lazy" },
    { word: "Bubble Wrap", hint: "Phehe", altHint: "Therapy" },
    { word: "Calculator", hint: "hehe", altHint: "Cheating" },
    { word: "Candle", hint: "Glow", altHint: "Dinner" },
    { word: "Cardboard Box", hint: "Mystery", altHint: "Cat" },
    { word: "Coffee Mug", hint: "Fuel", altHint: "Morning" },
    { word: "Crayon", hint: "Rainbow", altHint: "Kindergarten" },
    { word: "Desk Lamp", hint: "Focus", altHint: "Midnight" },
    { word: "Doorbell", hint: "Arrival", altHint: "Interrupt" },
    { word: "Earphones", hint: "Escape", altHint: "Ignore" },
    { word: "Flashlight", hint: "Search", altHint: "Blackout" },
    { word: "Frisbee", hint: "Fly", altHint: "Park" },
    { word: "Game Controller", hint: "Victory", altHint: "Rage" },
    { word: "Hair Dryer", hint: "Storm", altHint: "Rush" },
    { word: "Headphones", hint: "Silence", altHint: "Bubble" },
    { word: "Ice Cube Tray", hint: "Freeze", altHint: "Party" },
    { word: "Keychain", hint: "Jingle", altHint: "Pocket" },
    { word: "Laptop", hint: "Portal", altHint: "Overheat" },
    { word: "Lunchbox", hint: "Break", altHint: "School" },
    { word: "Magnifying Glass", hint: "Detective", altHint: "Clue" },
    { word: "Makeup Brush", hint: "Blend", altHint: "Swipe" },
    { word: "Measuring Tape", hint: "Exact", altHint: "Waist" },
    { word: "Microwave", hint: "Rush", altHint: "Beep" },
    { word: "Mouse Pad", hint: "Glide", altHint: "Desk" },
    { word: "Nail Cutter", hint: "Trim", altHint: "Click" },
    { word: "Notebook", hint: "Thoughts", altHint: "Doodles" },
    { word: "Paper Clip", hint: "Twist", altHint: "Chain" },
    { word: "Pencil Sharpener", hint: "Edge", altHint: "Crank" },
    { word: "Pillow", hint: "Dream", altHint: "Nap" },
    { word: "Power Bank", hint: "Rescue", altHint: "Lifeline" },
    { word: "Puzzle Cube", hint: "Chaos", altHint: "Hands" },
    { word: "Remote Control", hint: "Authority", altHint: "Couch" },
    { word: "Rubber Duck", hint: "Bath", altHint: "Debug" },
    { word: "Scissors", hint: "Split", altHint: "Snip" },
    { word: "Shoe Rack", hint: "Order", altHint: "Entrance" },
    { word: "Sticky Notes", hint: "Reminder", altHint: "Yellow" },
    { word: "Sunglasses", hint: "Cool", altHint: "Hide" },
    { word: "Tea Kettle", hint: "Whistle", altHint: "Boil" },
    { word: "Teddy Bear", hint: "Comfort", altHint: "Hug" },
    { word: "Thermos", hint: "Forever", altHint: "Temperature" },
    { word: "Toothpaste", hint: "Mint", altHint: "Morning" },
    { word: "Toy Car", hint: "Zoom", altHint: "Floor" },
    { word: "Trash Bin", hint: "Gone", altHint: "Oops" },
    { word: "Umbrella", hint: "Shelter", altHint: "Forecast" },
    { word: "USB Cable", hint: "Link", altHint: "Missing" },
    { word: "Water Bottle", hint: "Hydrate", altHint: "Gym" },
    { word: "Whistle", hint: "Signal", altHint: "Attention" },
    { word: "Yoga Mat", hint: "Balance", altHint: "Excuse" }
  ],
  indianCelebrities: [
    { word: "Deepika Padukone", hint: "hehe", altHint: "Elegance" },
    { word: "Katrina Kaif", hint: "hehe", altHint: "Steps" },
    { word: "Priyanka Chopra", hint: "hehe", altHint: "Accent" },
    { word: "Salman Khan", hint: "hehe", altHint: "Bracelet" },
    { word: "Aamir Khan", hint: "hehe", altHint: "Delay" },
    { word: "Ranbir Kapoor", hint: "hehe", altHint: "Confused" },
    { word: "Hrithik Roshan", hint: "hehe", altHint: "Abs" },
    { word: "Ratan Tata", hint: "hehe", altHint: "Trust" },
    { word: "Mukesh Ambani", hint: "hehe", altHint: "Signals" },
    { word: "Sundar Pichai", hint: "hehe", altHint: "Tabs" }
  ]
};

/* ---------------- STATE ---------------- */

let gameData = {};
let selectedCategories = [];
let currentPlayer = 0;
let timerInterval = null;
let seconds = 0;

/* ---------------- SETUP PAGE ---------------- */

const playerCountInput = document.getElementById("playerCount");
const playerNamesDiv = document.getElementById("playerNames");
const imposterCountInput = document.getElementById("imposterCount");

function updatePlayerInputs() {
  playerNamesDiv.innerHTML = "";
  const count = +playerCountInput.value;

  for (let i = 1; i <= count; i++) {
    const input = document.createElement("input");
    input.placeholder = `Player ${i}`;
    playerNamesDiv.appendChild(input);
  }

  imposterCountInput.max = count - 1;
}

updatePlayerInputs();
playerCountInput.addEventListener("change", updatePlayerInputs);

document.getElementById("goCategory").onclick = () => {
  gameData.names = [...document.querySelectorAll("#playerNames input")]
    .map((i, idx) => i.value || `Player ${idx + 1}`);

  gameData.playerCount = +playerCountInput.value;
  gameData.imposterCount = +imposterCountInput.value;

  document.getElementById("setupPage").classList.add("hidden");
  document.getElementById("categoryPage").classList.remove("hidden");
};

/* ---------------- CATEGORY PAGE ---------------- */

document.querySelectorAll(".category").forEach(btn => {
  btn.onclick = () => {
    const cat = btn.dataset.cat;
    btn.classList.toggle("selected");

    selectedCategories.includes(cat)
      ? selectedCategories = selectedCategories.filter(c => c !== cat)
      : selectedCategories.push(cat);
  };
});

document.getElementById("goReveal").onclick = () => {
  if (!selectedCategories.length) return alert("Select at least one category");

  prepareGame();
  currentPlayer = 0;

  document.getElementById("categoryPage").classList.add("hidden");
  document.getElementById("revealPage").classList.remove("hidden");

  showPlayer();
};

/* ---------------- GAME PREP ---------------- */

function prepareGame() {
  let usableCategories;

  if (selectedCategories.includes("random")) {
    usableCategories = Object.keys(WORDS);
  } else {
    usableCategories = selectedCategories;
  }

  // 🔴 FILTER OUT EMPTY CATEGORIES
  usableCategories = usableCategories.filter(
    cat => WORDS[cat] && WORDS[cat].length > 0
  );

  if (!usableCategories.length) {
    alert("Selected categories have no words!");
    return;
  }

  const category =
    usableCategories[Math.floor(Math.random() * usableCategories.length)];

  const entry =
    WORDS[category][Math.floor(Math.random() * WORDS[category].length)];

  gameData.selectedWord = entry;
  gameData.word = entry.word;

  const shuffled = [...Array(gameData.playerCount).keys()]
    .sort(() => Math.random() - 0.5);

  gameData.imposters = shuffled.slice(0, gameData.imposterCount);
}



function getImposterHint(item) {
  return Math.random() < 0.5 ? item.hint : item.altHint;
}

/* ---------------- PLAYER REVEAL ---------------- */

const playerLabel = document.getElementById("playerLabel");
const cardInner = document.querySelector(".card-inner");
const cardText = document.getElementById("cardText");
const continueBtn = document.getElementById("continueBtn");

function showPlayer() {
  playerLabel.textContent = gameData.names[currentPlayer];
  cardInner.classList.remove("flipped");
  cardText.textContent = "";
  continueBtn.classList.add("hidden");
}

document.getElementById("revealCard").onclick = () => {
  if (cardInner.classList.contains("flipped")) return;

  const isImposter = gameData.imposters.includes(currentPlayer);

  cardText.textContent = isImposter
    ? `"${getImposterHint(gameData.selectedWord)}"\nYou are an IMPOSTER 😈`
    : `"${gameData.word}"\nYou are a CIVILIAN 🎉`;

  cardInner.classList.add("flipped");
  continueBtn.classList.remove("hidden");
};

continueBtn.onclick = () => {
  currentPlayer++;

  if (currentPlayer < gameData.playerCount) {
    showPlayer();
  } else {
    document.getElementById("revealPage").classList.add("hidden");
    document.getElementById("timerPage").classList.remove("hidden");
    startTimer();
  }
};

/* ---------------- TIMER ---------------- */

function startTimer() {
  clearInterval(timerInterval);
  seconds = 0;
  timerInterval = setInterval(() => {
    seconds++;
    document.getElementById("timerDisplay").textContent =
      `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;
  }, 1000);
}

document.getElementById("stopTimer").onclick = () => clearInterval(timerInterval);

/* ---------------- RESULT ---------------- */

document.getElementById("revealImposter").onclick = () => {
  clearInterval(timerInterval);

  document.getElementById("timerPage").classList.add("hidden");
  document.getElementById("resultPage").classList.remove("hidden");

  document.getElementById("imposterText").textContent =
    `Imposter(s): ${gameData.imposters.map(i => gameData.names[i]).join(", ")}`;

  document.getElementById("wordText").textContent =
    `Correct word: ${gameData.word}`;
};

/* ---------------- PLAY AGAIN ---------------- */

document.getElementById("playAgain").onclick = () => {
  clearInterval(timerInterval);

  gameData = {};
  selectedCategories = [];
  currentPlayer = 0;
  seconds = 0;

  document.querySelectorAll(".category").forEach(b =>
    b.classList.remove("selected")
  );

  cardInner.classList.remove("flipped");
  cardText.textContent = "";
  continueBtn.classList.add("hidden");

  document.getElementById("resultPage").classList.add("hidden");
  document.getElementById("categoryPage").classList.remove("hidden");
};

