import React from "react";

const MovieCard = ({ title, genre, reason }) => {
  return (
    <div style={{ border: "1px solid #ccc", padding: "15px", margin: "10px", borderRadius: "8px" }}>
      <h3>{title}</h3>
      <p><strong>Genre:</strong> {genre}</p>
      <p><strong>Why I love it:</strong> {reason}</p>
    </div>
  );
};

const MoviesList = () => {
  const movies = [
    {
      title: "Inception",
      genre: "Sci-Fi",
      reason: "Mind-bending plot with stunning visuals."
    },
    {
      title: "The Dark Knight",
      genre: "Action",
      reason: "Brilliant storytelling and iconic performances."
    },
    {
      title: "Interstellar",
      genre: "Sci-Fi",
      reason: "Emotional depth combined with space adventure."
    },
    {
      title: "Forrest Gump",
      genre: "Drama",
      reason: "Heartwarming story and timeless lessons."
    }
  ];

  return (
    <section style={{ margin: "20px" }}>
      <h2>My Movies List</h2>
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center" }}>
        {movies.map((movie, index) => (
          <MovieCard key={index} {...movie} />
        ))}
      </div>
    </section>
  );
};

export default MoviesList;
