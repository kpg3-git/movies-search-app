import { createSlice } from "@reduxjs/toolkit";
import axios from "axios";

const API_KEY = "c46d8078";
const BASE_URL = "https://www.omdbapi.com/";

const movieSlice = createSlice({
  name : "movies",
  initialState : 
  {
    movies : [],
    selectedMovie : null,
    loading : false,
    error : null ,
    search : '',
    type : '',
    totalResults : 0,
    page : 1
  },
  reducers : 
  {
    setLoading : (state) => {
      state.loading = true;
      state.error = null;
    },

    setMovies : (state, action) => {
      state.movies = action.payload.Search || [];
      state.totalResults = action.payload.totalResults || 0;
      state.loading = false;
    },

    setMovieDetails : (state,action) => {
      state.selectedMovie = action.payload;
      state.loading = false;
    },

    setError : (state,action) => {
      state.error = action.payload;
      state.loading = false;
    },

    setSearch : (state,action) => {
      state.search = action.payload;
    },

    setType : (state,action) => {
      state.type = action.payload;
      state.page = 1;
    },

    setPage : (state,action) => {
      state.page = action.payload;
    }
  } 
});

// {k:v,k:{},k:{f1,f2,f3,f4,f5,f6}}

export const {setLoading, setMovies, setMovieDetails, setError, setSearch, setType, setPage} = movieSlice.actions

export default movieSlice.reducer

export const fetchMovies = async (dispatch, search, page, type) => {
  try {
    dispatch(setLoading());

    const response = await axios.get(BASE_URL, {
      params: {
        apikey: API_KEY,
        s: search,
        page,
        type
      }
    });

    if (response.data.Response === "False") {
      dispatch(setError(response.data.Error));
    } else {
      dispatch(setMovies(response.data));
    }
  } catch (error) {
    dispatch(setError("Something went wrong"));
  }
};

export const fetchMovieDetails = async (dispatch, imdbId) => {
  try {
    dispatch(setLoading());

    const response = await axios.get(BASE_URL, {
      params: {
        apikey: API_KEY,
        i: imdbId
      }
    });

    if (response.data.Response === "False") {
      dispatch(setError(response.data.Error));
    } else {
      dispatch(setMovieDetails(response.data));
    }
  } catch (error) {
    dispatch(setError("Failed to fetch movie details"));
  }
};
