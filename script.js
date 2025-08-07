const API_KEY = '2a44318a88c074e4bdbd09721e9f08b6'
const API_URL = 'https://api.openweathermap.org/data/2.5/weather?q=bishkek&appid='

 const name =  document.getElementById ('name')
 const temp =  document.getElementById ('temp')
 const w =  document.getElementById ('w')
 const wind =  document.getElementById ('wind')
 const hum =  document.getElementById ('hum')

// async - await 

async function getWeater() {
    const response = await fetch (API_URL+API_KEY)
    const weather = await response.json ()
    console.log(weather);  
    name.innerHTML = weather.name + `<span>${weather.sys.country}
    </span>`
    const t =( weather.main.temp-273.15 ).toFixed (1)
    temp.innerHTML =`${t}°c` 
}
getWeater ()

fetch(API_URL+API_KEY)
  .then(response => response.json())
  .then(data => {
    const humidity = data.main.humidity;
    document.getElementById('humidity').textContent = `${humidity}%`;
  })
  .catch(error => {
    console.error('Ошибка при получении данных о погоде:', error);
  });
