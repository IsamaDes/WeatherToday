//blockers..... was not able to get the text from input fields because i was accessing it without a .value which was returning an object.

//needed the specific location of the user to get accurate weather data, so i had to use his zipcode and country code to access his geolocation then used the data in the one call weather api;

//getting invalid zip code because my zip code was initialized outside the function.

//used the one call weather Api but got unauthorized error, so i had to default to the 2.5 weather API

//free version doesnt return data for nigeria with zipcode and country code so i had to use city and country code

//locationApi_url structure
//response structure
//         [
//   {
//     "name": "Lekki",
//     "lat": 6.4123323,
//     "lon": 4.0947395,
//     "country": "NG",
//     "state": "Lagos State"
//   }
// ]

//weatherApi_url structure
//response structure
//         {
//   "coord": {
//     "lon": 4.0947,
//     "lat": 6.4123
//   },
//   "weather": [
//     {
//       "id": 804,
//       "main": "Clouds",
//       "description": "overcast clouds",
//       "icon": "04n"
//     }
//   ],
//   "base": "stations",
//   "main": {
//     "temp": 23.66,
//     "feels_like": 24.43,
//     "temp_min": 23.66,
//     "temp_max": 23.66,
//     "pressure": 1016,
//     "humidity": 94
//   },
//   "visibility": 10000,
//   "wind": {
//     "speed": 3.99,
//     "deg": 245,
//     "gust": 6.09
//   },
//   "clouds": {
//     "all": 100
//   },
//   "dt": 1755229084,
//   "sys": {
//     "country": "NG",
//     "sunrise": 1755236301,
//     "sunset": 1755280685
//   },
//   "timezone": 3600,
//   "id": 2343252,
//   "name": "Epe",
//   "cod": 200
// }
// ]

// Function to fetch weather data based on user input
const getWeather = () => {
  // get updated user input to avoid stale data,
  let current_city = document.getElementById("city").value;
  let country_code = document.getElementById("country_code").value;

  const api_key = "3d73a33dbcda5ec50bff4716c591c483";

  const locationApi_url = `http://api.openweathermap.org/geo/1.0/direct?q=${current_city},${country_code}&appid=${api_key}`;

  //fetch user geolocation details then fetch weather details
  fetch(locationApi_url)
    .then((response) => response.json())
    .then((data) => {
      //access first object in possible list of objects
      const latitude = data[0].lat;
      const longitude = data[0].lon;
      console.log(latitude, longitude);

      const api_url = `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&units=metric&appid=${api_key}`;

      //fetch weather details from weatherAPI
      fetch(api_url)
        .then((response) => response.json())
        .then((data) => {
          console.log(data);
          //store the weather details in a div so we can display data in index.html
          let weatherDiv = document.createElement("div");
          weatherDiv.innerHTML = `<h3>Name: ${data.name}</h3>
                            <p>Temperature: ${data.main.temp}°C</p>
                            <p>Weather: ${data.weather[0].main}</p>
                            <p>Weather: ${data.weather[0].description}</p>

                            `;

          document.body.appendChild(weatherDiv);
        });
    });
};

let clickWeather = document
  .getElementById("fetchWeather")
  .addEventListener("click", getWeather);
