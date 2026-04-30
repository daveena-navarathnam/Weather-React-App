# 🌤 Weather Dashboard Application

## 📌 Project Overview

The **Weather Dashboard Application** is a responsive web application developed using **React (Vite)** and **Tailwind CSS**. It enables users to search for any city and view real-time weather data along with a 5-day forecast. The application integrates with an external weather API to fetch accurate and up-to-date information.

---

## 🚀 Live Demo

👉 **Live Application:** https://your-live-link.vercel.app

---

## 🛠 Technologies Used

* **Frontend:** React (Vite)
* **Styling:** Tailwind CSS
* **HTTP Client:** Axios
* **API:** OpenWeatherMap API
* **Deployment:** Vercel

---

## ✨ Features

* 🔍 Search weather by city name
* 🌡 Displays current temperature and weather conditions
* 📅 5-day weather forecast
* 📊 Additional details (humidity, wind speed, pressure, feels like)
* 🌙 Dark mode UI design
* 📍 Automatic location detection (Geolocation API)
* ⚠️ Error handling for invalid inputs and API failures
* 📱 Fully responsive design using Flexbox and Grid

---

## 🧱 Project Structure

```
weatherapp/
│── src/
│   ├── components/
│   │   └── Weather.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│── public/
│── package.json
│── vite.config.js
```

---

## ⚙️ Installation and Setup

### 1. Clone the Repository

```
git clone https://github.com/your-username/weather-app.git
cd weather-app
```

### 2. Install Dependencies

```
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the root directory and add:

```
VITE_API_KEY=your_api_key_here
```

### 4. Run the Application

```
npm run dev
```

---

## 🌐 API Integration

This project uses the OpenWeatherMap API to fetch weather data.

Example API Endpoint:

```
https://api.openweathermap.org/data/2.5/weather?q={city}&appid={API_KEY}&units=metric
```

---

## ⚠️ Error Handling

* Displays error messages for invalid city names
* Handles network/API failures gracefully
* Prevents empty input submissions

---

## 📱 Responsiveness

The application is fully responsive and adapts to:

* Desktop screens
* Tablets
* Mobile devices

Implemented using:

* CSS Grid
* Flexbox
* Media Queries

---

## 🔐 Security Considerations

* API keys are stored securely using environment variables
* `.env` file is excluded via `.gitignore`
* Sensitive data is not exposed in the repository

---

## 📈 Future Enhancements

* 📊 Weather charts and data visualization
* 🌎 Multiple city comparison
* 🔔 Weather alerts and notifications
* 🎨 Advanced UI animations

---

## 👤 Author

**Your Name**
GitHub: https://github.com/your-username

---

## 📄 License

This project is for academic and educational purposes.
