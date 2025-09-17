import { useState, useEffect } from "react";

export const useFetch = ({api, searchQuery = ""}) => {

    const [data, setData] = useState(null);

    const url = searchQuery ? `https://api.themoviedb.org/3/${api}?query=${searchQuery}` : `https://api.themoviedb.org/3/${api}`;  

    console.log("API prop:", url);
    useEffect(() => {
        const fetchMovies = async () => {
          try {
            console.error('fetching movies:');
            const response = await fetch(url, { 
                                          method: 'GET', 
                                          headers: new Headers({
                                              'Authorization': 'Bearer ' + process.env.REACT_APP_API_TOKEN,
                                              'accept': 'application/json'
                                          })
                                        });
            const json = await response.json();
            setData(json.results);
          } catch (error) {
            console.error('Error fetching movies:', error);
          }
        }
        fetchMovies();
      }, [url]);

      return { data };
}
