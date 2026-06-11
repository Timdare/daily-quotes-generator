# 📌 Daily Quotes App

A simple **Daily Quotes web application** built with **Vanilla JavaScript**.  
This project fetches and displays a new quote each day, allows users to save their favorite quotes, and manage them easily.

---

## 🚀 Features

- 📅 **Daily Quote**
  - Displays a new quote every day
  - Persists the quote using `localStorage`

- ❤️ **Save Quotes**
  - Users can save quotes they like
  - Saved quotes are stored locally

- 📂 **View Saved Quotes**
  - Access all saved quotes on the same page

- 🗑️ **Delete Quotes**
  - Remove saved quotes individually

---

## Screenshot

![Daily quotes generator screenshot](app-screenshot.png)

---

## 🛠️ Built With

- HTML5  
- CSS3  
- Vanilla JavaScript (ES6+)  
- Local Storage API  

---

## 🧠 What I Learned

- Working with APIs using `fetch()`
- Handling asynchronous JavaScript (`.then()` chaining)
- Managing data with `localStorage`
- Date handling for daily updates
- DOM manipulation and dynamic rendering
- Basic state management without frameworks

---

## 📦 How It Works

1. On page load:
   - The app checks if a quote has already been shown today
   - If yes → it loads from `localStorage`
   - If no → it fetches a new quote from the API

2. Users can:
   - Save quotes
   - View saved quotes
   - Delete saved quotes

---

## ⚙️ Installation / Usage

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/daily-quotes-app.git
2. Open the project folder
3. Run with a local server (recommended)

---

## 🌐 Deployment

You can deploy this project easily using:

   - Netlify
   - Vercel
   - GitHub Pages

---

## 📌 Future Improvements
   - Add quote categories (e.g. motivation, life, success)
   - Search functionality for saved quotes
   - Dark/light mode toggle
   - Animations and UI improvements