import { useSearchParams } from "react-router-dom";
import { useFetch } from "../hooks/useFetch";
import { Card } from "../components/Index"

export const Search = ({api}) => {
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get("q");
  console.log("Search query:", searchQuery);
  const {data: movies} = useFetch({api, searchQuery});
  return (
     <main>
          <section className="max-w-7xl mx-auto py-7">
            <div className="flex flex-wrap justify-center">
               {movies && movies.length > 0 ? (
                  movies.map((movie) => 
                    <Card key={movie.id} movie={movie} /> ))
                  : <p className="text-white text-2xl">Loading...</p>
                }
            </div>
          </section>
        </main>
  )
}
