import Home from './pages/Home'
import MovieDetails from './pages/MovieDetails'
import { Route,Routes } from 'react-router-dom'
import './App.css'

function App() {
  return (
    <>
      <Routes>
        <Route index element = {<Home />} />
        <Route path = '/movie/:id' element = {<MovieDetails />} />
      </Routes>
    </>
  )
}

export default App
