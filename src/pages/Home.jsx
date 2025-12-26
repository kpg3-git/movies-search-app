import { useDispatch, useSelector } from "react-redux"
import { useEffect, useState } from "react"
import { fetchMovies, setSearch, setPage, setType } from "../slices/movieSlice"
// import { useNavigate } from "react-router-dom"
import { Link } from "react-router-dom"


const Home = () => {
  const dispatch = useDispatch();

  const [ searchText, setSearchText] = useState("");

  const { movies, loading, error, search, page, totalResults, type } = useSelector(
    (state) => state.movies  
  );

  useEffect(() => {
    if(search) {
      fetchMovies(dispatch, search, page, type);
    }
  },[search, page, type, dispatch]);

  const handleSearch = () => {
    if (!searchText.trim()) {
    alert("Please enter a movie name 🎬");
    return;
    }
    dispatch(setSearch(searchText.trim()));
  };

  const handleNext = () => {
    if (page * 10 < totalResults) {
      dispatch(setPage(page + 1));
    }
  };

  const handlePrev = () => {
    if (page > 1) {
      dispatch(setPage(page - 1));
    }
  };


  // const navigate = useNavigate();

  return (
    <div className="home-container">
      <h2>Movies Search App 🎬</h2>

      <nav className="nav-bar">
      <input 
        type="text"
        placeholder="Explore Movies 🍿"
        value = {searchText}
        onChange={(e) => setSearchText(e.target.value)}
      />

      <select
        value={type}
        onChange={(e) => dispatch(setType(e.target.value))}
        style={{ marginLeft: "10px" }}
      >
        <option value="">All</option>
        <option value="movie">Movies</option>
        <option value="series">Series</option>
        <option value="episode">Episodes</option>
      </select>

      <button onClick = {handleSearch}>
        Search 🔎
      </button>
      </nav>

      {loading && <p>Loading.....   ⏳</p>}

      {error && <p>{error} ❌</p>}

      <ul className="movie-list">
        {movies.map((movie, index) => (
          <li
            key={`${movie.imdbID}-${page}-${index}`}
            style={{ cursor: "pointer", marginBottom: "8px" }}
          >
            <Link to={`/movie/${movie.imdbID}`}>
              {movie.Title} ({movie.Year})
            </Link>
          </li>
        ))}

        {movies.length > 0 && (
          <div style={{ marginTop: "20px" }}>
            <button onClick={handlePrev} disabled={page === 1}
            >
              ⬅ Prev
            </button>

            <span style={{ margin: "0 10px" }}>
              Page {page}
            </span>

            <button
              onClick={handleNext}
              disabled={page * 10 >= totalResults}
            >
              Next ➡
            </button>
          </div>
        )}
      </ul>
    </div>
  )
}

export default Home