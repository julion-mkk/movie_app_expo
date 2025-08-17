export const TMDB_CONFIG = {
    BASE_URL: "https://api.themoviedb.org/3",
    API_KEY:  "eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI0NGFjY2I1YWViMTdhYWM4YzljOGYwZDU3NmE3NmI5ZCIsIm5iZiI6MTYwMzY5MDkwOC4wNTIsInN1YiI6IjVmOTY2MTljZTNmYTJmNzUzNmU1MDIzYiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.7DAAcu-_twZI0gJCzPPCCnYXxwBVqTDRgIIwaqu3LYo",
    headers: {
        Accept: "application/json",
        Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI0NGFjY2I1YWViMTdhYWM4YzljOGYwZDU3NmE3NmI5ZCIsIm5iZiI6MTYwMzY5MDkwOC4wNTIsInN1YiI6IjVmOTY2MTljZTNmYTJmNzUzNmU1MDIzYiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.7DAAcu-_twZI0gJCzPPCCnYXxwBVqTDRgIIwaqu3LYo'
    }
}

export const fetchMovies = async ({query}: {query: string}) => {
    const endPoint = query?
        `${TMDB_CONFIG.BASE_URL}/search/movie?query=${encodeURIComponent(query)}` :
        `${TMDB_CONFIG.BASE_URL}/discover/movie?sort_by=popularity.desc`
    console.log(endPoint)
    const response = await fetch(endPoint, {
        method: 'GET',
        headers:  TMDB_CONFIG.headers,
    })
    console.log(process.env["API_KEY "])
    console.log(response.status)
    console.log(response)
    if(!response.ok) {
        // @ts-ignore
        throw new Error("Failed to fetch movies", response.statusText)
    }
    const data = await response.json()
    return data.results
}

export const fetchMovieDetails = async (movieId: string) : Promise<MovieDetails> => {
    try {
        const response = await fetch(`${TMDB_CONFIG.BASE_URL}/movie/${movieId}?api_key=${TMDB_CONFIG.API_KEY}`, {
            method: "GET",
            headers: TMDB_CONFIG.headers,
        })
        if(!response.ok) {
            throw new Error('Fail to fetch movie details')
        }
        const data = response.json()
        return data
    }catch (error) {
        console.log(error)
        throw error
    }
}

/*
const url = 'https://api.themoviedb.org/3/discover/movie?include_adult=false&include_video=false&language=en-US&page=1&sort_by=popularity.desc';
const options = {
    method: 'GET',
    headers: {
        accept: 'application/json',
        Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI0NGFjY2I1YWViMTdhYWM4YzljOGYwZDU3NmE3NmI5ZCIsIm5iZiI6MTYwMzY5MDkwOC4wNTIsInN1YiI6IjVmOTY2MTljZTNmYTJmNzUzNmU1MDIzYiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.7DAAcu-_twZI0gJCzPPCCnYXxwBVqTDRgIIwaqu3LYo'
    }
};

fetch(url, options)
    .then(res => res.json())
    .then(json => console.log(json))
    .catch(err => console.error(err));*/
