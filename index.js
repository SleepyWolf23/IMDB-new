let movieListEl;
let moviesData;



async function main(searchTerm = "lord of the rings") {
     movieListEl = document.querySelector(`.movie-grid`);

    
     
  movieListEl.innerHTML = `
    <div class="loading">
      <i class="fas fa-spinner fa-spin"></i>
      <p>Loading movies...</p>
    </div>
  `;


  await new Promise(resolve => setTimeout(resolve, 1000));

    const movies = await fetch(`https://www.omdbapi.com/?apikey=406683ec&s=${encodeURIComponent(searchTerm)}`); 
    moviesData = await movies.json();
   

    movieListEl.innerHTML = moviesData.Search
    .map(
        (movie) => movieHTML(movie)).join("")
}


function filterMovies(event) {
  const filter = event.target.value;

  if (filter === "A_TO_Z") {
    moviesData.Search.sort((a, b) =>
      a.Title.localeCompare(b.Title)
    );
  } else if (filter === "Z_TO_A") {
    moviesData.Search.sort((a, b) =>
      b.Title.localeCompare(a.Title)
    );
  } else if (filter === "Year Ascending") {
    moviesData.Search.sort((a, b) =>
      parseInt(a.Year) - parseInt(b.Year)
    );
  }

  movieListEl.innerHTML = moviesData.Search
    .map((movie) => movieHTML(movie))
    .join("");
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