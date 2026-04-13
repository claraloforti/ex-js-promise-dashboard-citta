async function getDashboardData(query) {

    try {
        const [destinationPromise, weatherPromise, airportPromise] = await Promise.allSettled([
            fetch(`${API_URL}/destinations?search=${query}`),
            fetch(`https://www.meteofittizio.it/weathers?search=${query}`), // link fittizio
            fetch(`${API_URL}/airports?search=${query}`)
        ]);

        const data = {};

        // Controllo il risultato di destination
        if (destinationPromise.status === 'rejected') {
            console.error(`Problema in destination:`, destinationPromise.reason);
            data.city = null;
            data.country = null;
        } else {
            const destination = (await destinationPromise.value.json())[0]; // Prende la Response dalla promise (value), la converte in JSON, aspetta il risultato con await ed estrae il primo elemento dell’array
            data.city = destination?.name ?? null;
            data.country = destination?.country ?? null;
        }

        // Controllo il risultato di weather
        if (weatherPromise.status === 'rejected') {
            console.error(`Problema in weather:`, weatherPromise.reason);
            data.temperature = null;
            data.weather = null;
        } else {
            const weather = (await weatherPromise.value.json())[0];
            data.temperature = weather?.temperature ?? null;
            data.weather = weather?.weather_description ?? null;
        }

        // Controllo il risultato di airport
        if (airportPromise.status === 'rejected') {
            console.error(`Problema in airport:`, airportPromise.reason);
            data.airport = null;
        } else {
            const airport = (await airportPromise.value.json())[0];
            data.airport = airport?.name ?? null;
        }

        return data;

    } catch (error) {
        throw new Error(`Errore nel recupero dei dati: ${error.message}`)
    }
}



getDashboardData('london')
    .then(data => {
        let message = "";

        if (data.city && data.country) {
            message += `${data.city} is in ${data.country}.\n`;
        }

        if (data.temperature !== null && data.weather !== null) {
            message += `Today there are ${data.temperature} degrees and the weather is ${data.weather}.\n`;
        }

        if (data.airport) {
            message += `The main airport is ${data.airport}.\n`;
        }

        console.log("BONUS 2:");
        console.log(message);
    })
    .catch(error => console.error(error));