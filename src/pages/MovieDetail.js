import { useEffect, useState } from "react";
import { useParams } from "react-router-dom"
import { useFetch } from "../hooks/useFetch";


export const MovieDetail = () => {
  const param = useParams();
  const [movie, setMovie] = useState({});
  //const { id, title, overview, poster_path } = movie;
  console.log("MovieDetail param:", param);
  // const {data: movie} = useFetch({api: `movie/${param.id}`});
  // console.log("Fetched movie details:", movie);

  const imageUrl = movie.poster_path ? `https://image.tmdb.org/t/p/w500${movie.poster_path}` : 'https://picsum.photos/500/500?random=2';

  useEffect(() => {
    async function getMovieDetails(){
      const response = await fetch(`https://api.themoviedb.org/3/movie/${param.id}`, { 
                                          method: 'GET', 
                                          headers: new Headers({
                                              'Authorization': 'Bearer ' + process.env.REACT_APP_API_TOKEN,
                                              'accept': 'application/json'
                                          })
                                        });
      const data = await response.json();
      setMovie(data);
      console.log("Movie details data:", data);
    }
    getMovieDetails();
  }, []);

  
  return (
    <main>
      <section className="flex flexjustify-around items-start max-w-7xl mx-auto py-5">
        <div className="max-w-sm px-4">
            <img className="rounded-t-lg" src={imageUrl} alt="" />
        </div>
        <div className="max-w-2xl">
          <h1 className="text-white text-3xl">{movie.title}</h1>
          <p className="text-white text-lg mt-3">{movie.overview}</p>
        </div>
      </section>
    </main>
  )
}
