import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { fetchMovieDetails } from "../slices/movieSlice";
import { useNavigate } from "react-router-dom";


const MovieDetails = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { selectedMovie, loading, error } = useSelector(
    (state) => state.movies
  );

  useEffect(() => {
    fetchMovieDetails(dispatch, id);
  }, [dispatch, id]);

  if (loading) return <p>Loading movie details ⏳</p>;
  if (error) return <p>{error} ❌</p>;
  if (!selectedMovie) return null;

  return (
  <>
    <button 
      className="back-button"
      onClick={() => navigate(-1)}
    >
        ⬅ Back
    </button>

    <div className="movie-details-container">
  
      <h2 className="movie-title">{selectedMovie.Title} ({selectedMovie.Year})</h2>

      <div className="movie-details-content">
        <img 
          className="movie-poster"
          src={selectedMovie.Poster} 
          alt={selectedMovie.Title} 
        />

        <div className="movie-info">
          <p><strong>Year : </strong> {selectedMovie.Year}</p>
          <p><strong>Genre : </strong> {selectedMovie.Genre}</p>
          <p><strong>Runtime:</strong> {selectedMovie.Runtime}</p>
          <p><strong>IMDB Rating : </strong> {selectedMovie.imdbRating}</p>
          <p><strong>Director:</strong> {selectedMovie.Director}</p>
          <p><strong>Actors : </strong> {selectedMovie.Actors}</p>          

          <p className="movie-plot">
            <strong>Plot:</strong> {selectedMovie.Plot}
          </p>
        </div>
      </div>
    </div>
  </>
  );
};

export default MovieDetails;
