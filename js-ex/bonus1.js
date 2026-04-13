async function getDashboardData(query) {

    try {
        const [destinationPromise, weatherPromise, airportPromise] = await Promise.all([
            fetch(`${API_URL}/destinations?search=${query}`),
            fetch(`${API_URL}/weathers?search=${query}`),
            fetch(`${API_URL}/airports?search=${query}`)
        ]);

        const [destData, weatherData, airportData] = await Promise.all([
            destinationPromise.json(),
            weatherPromise.json(),
            airportPromise.json()
        ]);

        const destination = destData[0] || null;
        const weather = weatherData[0] || null;
        const airport = airportData[0] || null;

        return {
            city: destination ? destination.name : null, // avrei potuto scrivere city: destination?.name ?? null
            country: destination ? destination.country : null,
            temperature: weather ? weather.temperature : null,
            weather: weather ? weather.weather_description : null,
            airport: airport ? airport.name : null
        };
    } catch (error) {
        throw new Error(`Errore nel recupero dei dati: ${error.message}`)
    }
}



getDashboardData('vienna')
    .then(data => {
        let message = "";

        if (data.city && data.country) {
            message += `${data.city} is in ${data.country}.\n`;
        }

        // Se meteo e temperatura sono null non verrà stampato il messaggio
        if (data.temperature !== null && data.weather !== null) {
            message += `Today there are ${data.temperature} degrees and the weather is ${data.weather}.\n`;
        }

        if (data.airport) {
            message += `The main airport is ${data.airport}.\n`;
        }

        console.log("BONUS 1:");
        console.log(message);
    })
    .catch(error => console.error(error));