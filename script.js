const urlBase = `https://api.openweathermap.org/data/2.5/weather`;
const API_KEY = 'f81ae326511814d956c0755cedb67be7';
const diffKelvin = 273.15;

document.getElementById('searchButton').addEventListener('click', () => {
  const city = document.getElementById('cityInput').value;
  if (city) {
    fetchWeather(city);
  } else {
    alert('Ingrese una ciudad válida');
  }
});

function fetchWeather(city) {
  fetch(`${urlBase}?q=${city}&appid=${API_KEY}&lang=es`)
    .then(response => response.json())
    .then(data => showWeatherData(data));
}

function showWeatherData(data){
    const divReponseData = document.getElementById('responseData')
    divReponseData.innerHTML=''

    const cityName = data.name
    const countryName=data.sys.country
    const temp = data.main.temp
    const humidity= data.main.humidity
    const description = data.weather[0].description
    const icon = data.weather[0].icon

    const cityInfo = document.createElement('h2')
    cityInfo.textContent= `${cityName}, ${countryName}`

    const tempInfo= document.createElement('p')
    tempInfo.textContent=`La temperatura es: ${Math.floor(temp-diffKelvin)}°C`

    const humidityInfo = document.createElement('p')
    humidityInfo.textContent=`La humedad es del ${humidity}%`

    const icoInfo = document.createElement('img')
    icoInfo.src =`https://openweathermap.org/img/wn/${icon}@2x.png`

    const descriptionInfo = document.createElement('p')
    descriptionInfo.textContent=`La descripción meteorológica es ${description}`

    divReponseData.appendChild(cityInfo)
    divReponseData.appendChild(tempInfo)
    divReponseData.appendChild(humidityInfo)
    divReponseData.appendChild(icoInfo)
    divReponseData.appendChild(descriptionInfo)
}

