<!DOCTYPE html>
<html>
<head>
  <title>Buggy SF Weather App</title>
  <style>
    body {
      font-family: Arial, sans-serif;
      background: #e8f5e9;
      text-align: center;
      padding: 40px;
    }

    .card {
      background: white;
      padding: 25px;
      border-radius: 16px;
      max-width: 400px;
      margin: auto;
      box-shadow: 0 4px 12px #999;
    }

    .bug {
      font-size: 60px;
    }
  </style>
</head>
<body>
  <div class="card">
    <div class="bug">🐞</div>
    <h1>San Francisco Weather</h1>

    <h2 id="time">Loading local time...</h2>
    <p id="weather">Loading weather...</p>
  </div>

  <script>
    function updateTime() {
      const now = new Date();

      const sfTime = now.toLocaleTimeString("en-US", {
        timeZone: "America/Los_Angeles",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
      });

      document.getElementById("time").textContent =
        "Local Time: " + sfTime;
    }

    async function getWeather() {
      const latitude = 37.7749;
      const longitude = -122.4194;

      const url =
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`;

      const response = await fetch(url);
      const data = await response.json();

      const weather = data.current_weather;

      document.getElementById("weather").innerHTML = `
        Temperature: ${weather.temperature}°C<br>
        Wind Speed: ${weather.windspeed} km/h<br>
        Weather Code: ${weather.weathercode}
      `;
    }

    updateTime();
    setInterval(updateTime, 1000);

    getWeather();
  </script>
</body>
</html>
