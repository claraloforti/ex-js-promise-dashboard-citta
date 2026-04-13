const API_URL = "http://localhost:3333";


async function getDashboardData(query) {

    try {
        const [destinationPromise, weatherPromise, airportPromise] = await Promise.all([
            fetch(`${API_URL}/destinations?search=${query}`),
            fetch(`${API_URL}/weathers?search=${query}`),
            fetch(`${API_URL}/airports?search=${query}`)
        ]);

        const [destination, weather, airport] = await Promise.all([
            destinationPromise.json(),
            weatherPromise.json(),
            airportPromise.json()
        ]);

        return {
            city: destination[0].name,
            country: destination[0].country,
            temperature: weather[0].temperature,
            weather: weather[0].weather_description,
            airport: airport[0].name
        };
    } catch (error) {
        throw new Error(`Errore nel recupero dei dati: ${error.message}`)
    }
}



getDashboardData('london')
    .then(data => {
        console.log('Dashboard data:', data);

        console.log(
            `${data.city} is in ${data.country}.\n` +
            `Today there are ${data.temperature} degrees and the weather is ${data.weather}.\n` +
            `The main airport is ${data.airport}.\n`
        );
    })
    .catch(error => console.error(error));