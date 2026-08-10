async function main(searchTerm = "lord of the rings") {
     const movieListEl = document.querySelector(`.movie-grid`);
     
  movieListEl.innerHTML = `
    <div class="loading">
      <i class="fas fa-spinner fa-spin"></i>
      <p>Loading movies...</p>
    </div>
  `;

  await new Promise(resolve => setTimeout(resolve, 1000));

    const movies = await fetch(`https://www.omdbapi.com/?apikey=406683ec&s=${encodeURIComponent(searchTerm)}`); 
    const moviesData = await movies.json();
   

    movieListEl.innerHTML = moviesData.Search
    .map(
        (movie) => movieHTML(movie)).join("")
}



function movieHTML(movie) {
    return  `<div class="card">
                    <img class="movie__img" src=${movie.Poster}>
                    <a class="card__link" href=#>${movie.Title}</a>
                    <p><b>Year:</b> ${movie.Year}</p>
                </div>`}



const searchInput = document.querySelector("#search");

searchInput.addEventListener("keyup", (event) => {
  if (event.key === "Enter" && event.target.value.trim()) {
    main(event.target.value.trim());
  }
});



main();