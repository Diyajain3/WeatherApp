const cities = [
  { name: "Delhi", lat: 28.61, lon: 77.23 },
  { name: "Bhind", lat: 26.56, lon: 78.79 },
  { name: "Gwalior", lat: 26.21, lon: 78.18 },
  { name: "Greater Noida", lat: 28.47, lon: 77.50 },
  { name: "New York (USA)", lat: 40.71, lon: -74.00 }
];

const container = document.getElementById("weather-container");
const loader = document.getElementById("loader");

function getWeatherEmoji(code){
  if(code === 0) return "☀️";
  if(code <= 3) return "⛅";
  if(code <= 48) return "🌫️";
  if(code <= 67) return "🌧️";
  if(code <= 77) return "❄️";
  if(code <= 99) return "⛈️";
  return "🌍";
}

async function fetchWeather(){
  try{

    const requests = cities.map(city =>
      fetch(`https://api.open-meteo.com/v1/forecast?latitude=${city.lat}&longitude=${city.lon}&current_weather=true`)
      .then(res => res.json())
    );

    const results = await Promise.all(requests);

    loader.style.display="none";

    results.forEach((data,index)=>{
      const temp = data.current_weather.temperature;
      const code = data.current_weather.weathercode;

      const card = document.createElement("div");
      card.className="card";

      card.innerHTML=`
        <h2>${cities[index].name}</h2>
        <div class="emoji">${getWeatherEmoji(code)}</div>
        <div class="temp">${temp}°C</div>
      `;

      container.appendChild(card);
    });

  }catch(error){
    loader.style.display="none";
    container.innerHTML="<p>⚠️ Failed to load weather data</p>";
    console.error(error);
  }
}

fetchWeather();