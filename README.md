#  Interactive Counter App

## 📌 Project Title & Objective
**Interactive Counter App** – A customizable and visually appealing counter built with React and TailwindCSS, allowing users to increment, decrement, and reset values with advanced settings like adjustable step size, range limits, and negative value toggling.

## 📄 Brief Description
This app is a fully interactive counter designed with a modern UI and smooth animations.  
It lets users:
- Increment/decrement by a chosen step size.
- Set custom upper and lower bounds.
- Toggle whether negative values are allowed.
- View real-time range and step size information.
  
The goal was to practice **React state management** with `useState` and `useEffect`, while enhancing user experience using **TailwindCSS** for styling.

## 🔗 Links
- **GitHub Repository:** (https://github.com/codebysuruchi/counter-app)
- **Live Demo:** (https://counter-app-indol-ten.vercel.app/)

## 🛠 Technologies Used
- **React** – Frontend framework for building UI
- **JavaScript (ES6+)** – Core programming logic
- **HTML5** – Markup structure
- **TailwindCSS** – Utility-first CSS framework for styling
- **Vite** – Fast development server & build tool

## ⚙️ How to Run the App Locally
1. **Clone the repository**
   ```bash
   git clone https://github.com/codebysuruchi/counter-app.git

## 🧪 Challenges Faced & Solutions
 **Challenge**	
- Managing counter bounds dynamically	
- Styling with Tailwind while keeping it responsive	
- Keeping the last action animation state temporary	
- Simulating local storage without actual persistence	

**Solution**
- Used conditional checks before updating the count state to prevent exceeding limits.
- Leveraged Tailwind's responsive classes and gradient utilities.
- Used `setTimeout` to reset `lastAction` after a short delay.
- Used a `savedCount` state to mimic data retrieval and saving.

## 🔧 Features
- Increment, decrement, and reset functionality.
- Adjustable step size (1–20).
- Upper and lower bound configuration.
- Negative value toggle.
- Real-time range & step display.
- Button disable state when limits are reached.
- Smooth animations and transitions.
- Responsive design for mobile and desktop.

## 🎯 Bonus Features Implemented

- Dynamic text & background color changes based on counter value.
- Animated feedback for last action performed.
- Gradient background with animated floating blobs for a modern look.
- Tooltips & icons indicating disabled actions.