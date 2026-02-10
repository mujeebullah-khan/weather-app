# Weather App
 
This project is a simple **Weather App** that displays the current temperature, humidity and wind speed of a city you search.
It gathers weather data from the [Open Weather API](https://openweathermap.org/api) and displays the information in a simple card.

![](example.gif)

---

## Built With

- React
- Vite
- JavaScript
- CSS
- [Open Weather API](https://openweathermap.org/api)

---

## Getting Started

Follow these instructions to run the project locally.

### Prerequisites

Make sure you have the following installed:
- **Node.js**
- **npm**

---

### Installation & Setup

1. Clone the repository

       git clone https://github.com/mujeebullah-khan/weather-app.git
       cd weather-app

2. Install dependencies

       npm install

3. Set up environment variables

   This project uses an API key which is intentionally excluded from version control for security reasons.
   You will have to create your own free API key from [Open Weather API](https://openweathermap.org/api) after creating an account.
   A new API key may take upto 2 hours to activate.

   - Create a `.env` file in the root directory
   - Copy the contents of `.env.example` into `.env`
   - Replace the placeholder value with your own API key

       VITE_API_KEY=your_api_key_here

5. Start the development server

       npm run dev

6. Open your browser and visit:

       http://localhost:5173

---