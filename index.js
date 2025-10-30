//https://www.omdbapi.com/?apikey=c8c2f7b&s=fast


// https://www.omdbapi.com/?apikey=c8c2f7b&s=Title

// https://www.omdbapi.com/?apikey=c8c2f7b&s=Actors


// https://www.omdbapi.com/?apikey=c8c2f7b&s=Gerne


// https://www.omdbapi.com/?apikey=c8c2f7b&s=Rated

// https://www.omdbapi.com/?apikey=c8c2f7b&s=Title, Actors, Gerne, Rated



async function main() {
    const movies = await fetch("https://www.omdbapi.com/?apikey=c8c2f7b&s=fast")
    const moviesData = await movies.json();
    console.log(moviesData);
}

main();


