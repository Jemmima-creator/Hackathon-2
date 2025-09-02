// Handle mood form
document.getElementById("moodForm").addEventListener("submit", function(e) {
  e.preventDefault();
  const mood = document.getElementById("moodInput").value.trim();
  if (!mood) return alert("Please enter your mood!");

  const tips = generateTips(mood);
  displayTips(tips);
});

// AI-like suggestions
function generateTips(mood) {
  const suggestions = {
    happy: [
      "Write down three things you’re grateful for ",
      "Share your happiness with a friend 💬",
      "Do something creative 🎨"
    ],
    sad: [
      "Take a short walk outside 🌿",
      "Write your feelings in your journal ✍️",
      "Listen to uplifting music 🎶"
    ],
    stressed: [
      "Try 5 minutes of deep breathing 🌬️",
      "Stretch your body 🧘‍♀️",
      "Drink a glass of water 💧"
    ],
    tired: [
      "Take a quick power nap 😴",
      "Hydrate and eat a light snack 🍎",
      "Step away from screens for a while 📵"
    ]
  };

  return suggestions[mood.toLowerCase()] || [
    "Take a deep breath and relax 🌬️",
    "Stay hydrated 💧",
    "Write your thoughts down ✍️"
  ];
}

// Display tips dynamically
function displayTips(tips) {
  const container = document.getElementById("tipsContainer");
  container.innerHTML = "";
  tips.forEach(tip => {
    const card = document.createElement("div");
    card.className = "tip-card";
    card.innerHTML = `
      <p>${tip}</p>
      <button onclick="saveTip('${tip}')">Save Tip</button>
    `;
    container.appendChild(card);
  });
}

// Save tip to localStorage
function saveTip(tip) {
  let saved = JSON.parse(localStorage.getItem("savedTips")) || [];
  saved.push(tip);
  localStorage.setItem("savedTips", JSON.stringify(saved));
  displaySavedTips();
}

// Display saved tips
function displaySavedTips() {
  const saved = JSON.parse(localStorage.getItem("savedTips")) || [];
  const container = document.getElementById("savedTipsContainer");
  container.innerHTML = "";
  saved.forEach(tip => {
    const card = document.createElement("div");
    card.className = "tip-card";
    card.innerHTML = `<p>${tip}</p>`;
    container.appendChild(card);
  });
}

// Journal feature
function saveJournal() {
  const text = document.getElementById("journalInput").value.trim();
  if (!text) return alert("Write something in your journal!");
  let entries = JSON.parse(localStorage.getItem("journalEntries")) || [];
  entries.push({ date: new Date().toLocaleString(), text });
  localStorage.setItem("journalEntries", JSON.stringify(entries));
  document.getElementById("journalInput").value = "";
  alert("Journal entry saved ✅");
}

// Premium subscription (Intersend simulation)
function subscribePremium() {
  alert("Redirecting to InterSend payment gateway... ");
  // In a real app, this would open Intersend checkout flow
}

// Load saved tips on page load
window.onload = displaySavedTips;
