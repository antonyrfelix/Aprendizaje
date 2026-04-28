const inputCity = document.getElementById('inputCity')
const btnSearch = document.getElementById ('btnSearch')
const city = document.getElementById('city')
const temperature = document.getElementById('temperature')
const description = document.getElementById('description')


btnSearch.addEventListener('click', async function(){
    const ciudad = inputCity.value

    const respuesta = await fetch ('https://geocoding-api.open-meteo.com/v1/search?name=' + ciudad + '&count=1')
    const datos = await respuesta.json()
    city.textContent = datos.results[0].name    
    const lat = datos.results[0].latitude
    const lon = datos.results[0].longitude

    const respuestaClima = await fetch('https://api.open-meteo.com/v1/forecast?latitude=' + lat + '&longitude=' + lon + '&current=temperature_2m,weathercode&timezone=auto')
    const dataClima = await respuestaClima.json()
    temperature.textContent = dataClima.current.temperature_2m + '°C'

    const codigos = {
        0: 'Despejado',
        1: 'Mayormente despejado',
        2: 'Parcialmente nublado',
        3: 'Nublado',
        45: 'Neblina',
        51: 'Llovizna ligera',
        61: 'Lluvia ligera',
        63: 'Lluvia moderada',
        80: 'Chubascos',
        95: 'Tormenta'
    }

    const codigo = dataClima.current.weathercode
    description.textContent = codigos[codigo] || 'sin descripcion'
})