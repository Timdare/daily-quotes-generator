const noteDownEl = document.getElementById("take-note");
const toolTipText = document.querySelector(".tooltiptext");
const quoteTextEl = document.getElementById("quote-text");
const authorEl = document.getElementById("author");

const dailyQuoteContainerEl = document.querySelector(".daily-quote-container");
const savedQuoteContainerEl = document.querySelector(".saved-quote-container");
const viewSavedBtn = document.getElementById("fav-quote-btn");
const gotoDailyBtn = document.getElementById("goto-daily-btn");
const savedQuoteTextEl = document.getElementById("saved-quote-text");
const savedAuthorEl = document.getElementById("saved-author");
const prevEl = document.getElementById("prev");
const nextEl = document.getElementById("next");
const deleteQuoteEl = document.getElementById("delete-quote-btn");

let randomImgId = Math.floor(Math.random() * 1085);
document.body.style.backgroundImage = `url("https://picsum.photos/id/${randomImgId}/800")`;

let quote;
let savedQuotes = JSON.parse(localStorage.getItem("savedQuotes")) || [];

const today = new Date().toISOString().split("T")[0];
const storedDate = localStorage.getItem("quoteDate");
let storedQuote = JSON.parse(localStorage.getItem("quote"));

if (storedDate === today && storedQuote) {
  displayQuote(storedQuote);
} else {
  getQuote();
}

scheduleNextUpdate();

function scheduleNextUpdate() {
  const timeLeft = msUntilMidnight();

  setTimeout(() => {
    getQuote();
    scheduleNextUpdate();
  }, timeLeft);
}

function getQuote() {
  quoteTextEl.innerHTML = "<i>Loading...</i>";
  authorEl.innerText = "N/A";

  fetch("https://dummyjson.com/quotes/random")
    .then((res) => {
      return res.json();
    })
    .then((data) => {
      quote = data;
      displayQuote(quote);
      storedQuote = quote;

      const today = new Date().toISOString().split("T")[0];

      localStorage.setItem("quote", JSON.stringify(storedQuote));
      localStorage.setItem("quoteDate", today);
    })
    .catch((err) => {
      quoteTextEl.innerHTML =
        "<i>Failed to fetch. Please refresh the page to try again</i>";
      authorEl.innerText = "N/A";
      console.error(`Error: ${err}`);
    });
}

function displayQuote(quote) {
  quoteTextEl.innerText = quote.quote;
  authorEl.innerText = quote.author;
}

noteDownEl.addEventListener("click", () => {
  addToLocalStorage();
  toolTipText.classList.remove("hide-tooltip");
  setTimeout(() => {
    toolTipText.classList.add("hide-tooltip");
  }, 1000);
  viewSavedBtn.classList.remove("invisible");
});
function addToLocalStorage() {
  let saveStatus = savedQuotes.some(
    (savedQuote) => savedQuote.id == storedQuote.id,
  );
  if (saveStatus) {
    return;
  } else {
    savedQuotes.push(storedQuote);
    localStorage.setItem("savedQuotes", JSON.stringify(savedQuotes));
  }
}

function msUntilMidnight() {
  const now = new Date();
  const tomorrow = new Date();

  tomorrow.setDate(now.getDate() + 1);
  tomorrow.setHours(0, 0, 0, 0);
  return tomorrow - now;
}

//  SAVED QUOTES

viewSavedBtn.addEventListener("click", () => {
  dailyQuoteContainerEl.classList.add("hidden");
  savedQuoteContainerEl.classList.remove("hidden");
  displayFavQuote();
});

gotoDailyBtn.addEventListener("click", () => {
  dailyQuoteContainerEl.classList.remove("hidden");
  savedQuoteContainerEl.classList.add("hidden");
});

let count = 0;

if (savedQuotes.length != 0 || savedQuotes) {
  viewSavedBtn.classList.remove("invisible");
}

displayFavQuote();
function displayFavQuote() {
  if (savedQuotes.length == 0 || !savedQuotes) {
    savedQuoteContainerEl.classList.add("hidden");
    dailyQuoteContainerEl.classList.remove("hidden");
    count = 0;
    viewSavedBtn.classList.add("invisible");
    return;
  }
  if (count >= 1) {
    prevEl.classList.remove("invisible");
  }
  if (count == 0) {
    prevEl.classList.add("invisible");
  }
  if (count == savedQuotes.length - 1) {
    nextEl.classList.add("invisible");
  } else {
    nextEl.classList.remove("invisible");
  }
  let currentQuote = savedQuotes[count];
  savedQuoteTextEl.innerText = currentQuote.quote;
  savedAuthorEl.innerText = currentQuote.author;
}

nextEl.addEventListener("click", () => {
  count++;
  displayFavQuote();
});
prevEl.addEventListener("click", () => {
  count--;
  displayFavQuote();
});

deleteQuoteEl.addEventListener("click", () => {
  savedQuotes = savedQuotes.filter(
    (quote) => quote.id !== savedQuotes[count].id,
  );
  if (count > 0) {
    count--;
  }
  localStorage.setItem("savedQuotes", JSON.stringify(savedQuotes));
  displayFavQuote();
});
