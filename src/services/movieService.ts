import axios, { type AxiosResponse } from "axios";
import type { Movie } from "../types/movie";

interface TMDBResponse {
  results: Movie[];
}

const TMDB_API_URL = "https://api.themoviedb.org/3/search/movie";

export const fetchMovies = async (
  query: string,
  signal?: AbortSignal,
): Promise<Movie[]> => {
  const response: AxiosResponse<TMDBResponse> = await axios.get<TMDBResponse>(
    TMDB_API_URL,
    {
      params: {
        query,
      },
      headers: {
        Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`,
      },
      signal,
    },
  );

  return response.data.results;
};
