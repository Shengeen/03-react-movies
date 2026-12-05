import { useCallback, useEffect, useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import ErrorMessage from "../ErrorMessage/ErrorMessage";
import Loader from "../Loader/Loader";
import MovieGrid from "../MovieGrid/MovieGrid";
import MovieModal from "../MovieModal/MovieModal";
import SearchBar from "../SearchBar/SearchBar";
import { fetchMovies } from "../../services/movieService";
import type { Movie } from "../../types/movie";
import styles from "./App.module.css";

interface SearchRequest {
  query: string;
  id: number;
}

function App() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
  const [searchRequest, setSearchRequest] = useState<SearchRequest | null>(
    null,
  );
  const [isLoading, setIsLoading] = useState(false);
  const [hasError, setHasError] = useState(false);

  const handleSearch = useCallback((query: string) => {
    setMovies([]);
    setHasError(false);
    setSelectedMovie(null);
    setSearchRequest((previousRequest) => ({
      query,
      id: (previousRequest?.id ?? 0) + 1,
    }));
  }, []);

  const handleSelectMovie = useCallback((movie: Movie) => {
    setSelectedMovie(movie);
  }, []);

  const handleCloseModal = useCallback(() => {
    setSelectedMovie(null);
  }, []);

  useEffect(() => {
    if (!searchRequest) {
      return;
    }

    const controller = new AbortController();

    const loadMovies = async () => {
      setIsLoading(true);
      setHasError(false);

      try {
        const results = await fetchMovies(
          searchRequest.query,
          controller.signal,
        );

        if (controller.signal.aborted) {
          return;
        }

        setMovies(results);

        if (results.length === 0) {
          toast.error("No movies found for your request.");
        }
      } catch {
        if (!controller.signal.aborted) {
          setHasError(true);
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    };

    void loadMovies();

    return () => {
      controller.abort();
    };
  }, [searchRequest]);

  return (
    <div className={styles.app}>
      <Toaster position="top-center" />
      <SearchBar onSubmit={handleSearch} />
      {isLoading && <Loader />}
      {hasError && !isLoading && <ErrorMessage />}
      {!isLoading && !hasError && movies.length > 0 && (
        <MovieGrid movies={movies} onSelect={handleSelectMovie} />
      )}
      {selectedMovie && (
        <MovieModal movie={selectedMovie} onClose={handleCloseModal} />
      )}
    </div>
  );
}

export default App;
