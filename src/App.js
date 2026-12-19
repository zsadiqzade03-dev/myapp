import React, { useState } from "react";
import "./App.css";

const movies = [
  {
    id: 1,
    name: "Interstellar",
    genre: "Science Fiction",
    director: "Christopher Nolan",
    imdb: 8.7,
    finance: "$773M",
    description: "A team of explorers travels through space to find a new home for humanity.",
    img: "/images/interstellar.jpg"
  },
  {
    id: 2,
    name: "Inception",
    genre: "Action, Sci-Fi",
    director: "Christopher Nolan",
    imdb: 8.8,
    finance: "$839M",
    description: "A thief enters people's dreams to steal their secrets.",
    img: "/images/inception.jpg"
  },
  {
    id: 3,
    name: "Titanic",
    genre: "Romance, Drama",
    director: "James Cameron",
    imdb: 7.9,
    finance: "$2.2B",
    description: "A romantic story about two people aboard the Titanic.",
    img: "/images/titanic.jpg"
  }
];

function App() {
  const [selectedMovie, setSelectedMovie] = useState(movies[0]);
  const [search, setSearch] = useState("");
  const [feedback, setFeedback] = useState("");

  const [feedbacks, setFeedbacks] = useState([
    "Great cinema!",
    "Excellent service!"
  ]);

  const filteredMovies = movies.filter((movie) =>
    movie.name.toLowerCase().includes(search.toLowerCase())
  );

  function addFeedback(e) {
    e.preventDefault();

    if (feedback.trim() !== "") {
      setFeedbacks([...feedbacks, feedback]);
      setFeedback("");
    }
  }

  return (
    <div className="app">

      <header className="header">
        <h1>MOVIE & CINEMA</h1>
        <p>Movie Information System</p>
      </header>

      <main className="container">

      

        <section className="panel movies-panel">

          <h2>Movies</h2>

          <input
            className="search"
            type="text"
            placeholder="Search movie..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <div className="movie-list">

            {filteredMovies.map((movie) => (
              <div
                key={movie.id}
                className={`movie-card ${
                  selectedMovie.id === movie.id ? "active" : ""
                }`}
                onClick={() => setSelectedMovie(movie)}
              >

                <img
                  src={movie.img}
                  alt={movie.name}
                />

                <h3>{movie.name}</h3>

                <span>IMDb {movie.imdb}</span>

              </div>
            ))}

            {filteredMovies.length === 0 && (
              <p className="not-found">Movie not found!</p>
            )}

          </div>

        </section>


       

        <section className="panel details-panel">

          <h2>Movie Details</h2>

          {filteredMovies.length > 0 && (

            <>
              <img
                className="movie-image"
                src={selectedMovie.img}
                alt={selectedMovie.name}
              />

              <div className="information">

                <div className="info-item">
                  <span>Name</span>
                  <p>{selectedMovie.name}</p>
                </div>

                <div className="info-item">
                  <span>Genre</span>
                  <p>{selectedMovie.genre}</p>
                </div>

                <div className="info-item">
                  <span>Director</span>
                  <p>{selectedMovie.director}</p>
                </div>

                <div className="info-item">
                  <span>IMDb</span>
                  <p>{selectedMovie.imdb}</p>
                </div>

                <div className="info-item">
                  <span>Finance</span>
                  <p>{selectedMovie.finance}</p>
                </div>

                <div className="info-item">
                  <span>Description</span>
                  <p>{selectedMovie.description}</p>
                </div>

              </div>
            </>

          )}

        </section>


        

        <section className="panel cinema-panel">

          <h2>Cinema</h2>

          <div className="cinema-info">

            <div className="info-item">
              <span>Name</span>
              <p>Movie Star Cinema</p>
            </div>

            <div className="info-item">
              <span>Address</span>
              <p>Baku, Azerbaijan</p>
            </div>

            <div className="info-item">
              <span>Rating</span>
              <p className="rating">4.8 / 5</p>
            </div>

          </div>


         

          <div className="feedback-section">

            <h2>Cinema Feedbacks</h2>

            <div className="feedback-list">

              {feedbacks.map((item, index) => (
                <div className="feedback" key={index}>
                  {item}
                </div>
              ))}

            </div>

            <form onSubmit={addFeedback}>

              <textarea
                placeholder="Write feedback..."
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
              />

              <button type="submit">
                Add Feedback
              </button>

            </form>

          </div>

        </section>

      </main>

      <footer>
        Movie & Cinema Portal
      </footer>

    </div>
  );
}

export default App;
