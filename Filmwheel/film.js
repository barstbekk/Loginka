const films = {
    avatar: {
        poster: "avatar.png",
        title: "Avatar: Fire and Ash",
        meta: "2025 16+ 3h 17m",
        director: "James Cameron",
        actors: "Sam Worthington, Zoe Saldana, Sigourney Weaver",
        description: "Jake and Neytiri's family grapples with grief, encountering a new, aggressive Na'vi tribe, the Ash People, who are led by the fiery Varang, as the conflict on Pandora escalates and a new moral focus emerges.",
        genres: ["Epic", "Action", "Adventure", "Fantasy"],
        rating: "7.2/10",
    },
    avatartwo: {
        poster: "avatartwo.png",
        title: "Avatar: The Way of Water",
        meta: "2022 16+ 3h 12m",
        director: "James Cameron",
        actors: "Sam Worthington, Zoe Saldana, Sigourney Weaver, Kate Winslet",
        description: "Jake Sully lives with his newfound family on the planet of Pandora. When a familiar threat returns, Jake must work with Neytiri and the army of the Na'vi race to protect their home.",
        genres: ["Action", "Adventure", "Fantasy", "Sci-Fi"],
        rating: "7.5/10",
    },
    bloodlines: {
        poster: "bloodlines.jpg",
        title: "Final Destination: Bloodlines",
        meta: "2025 18+ 1h 50m",
        directors: "Zach Lipovsky, Adam B. Stein",
        actors: "Kaitlyn Santa Juana, Teo Briones, Rya Kihlstedt",
        description: "Plagued by a recurring violent nightmare, a college student returns home to find the one person who can break the cycle and save her family from the horrific fate that inevitably awaits them.",
        genres: ["Supernatural Horror", "Thriller", "Horror", "Dark Comedy"],
        rating: "6.7/10",
    },
    dune: {
        poster: "dune.png",
        title: "Dune",
        meta: "2021 16+ 2h 35m",
        director: "Denis Villeneuve",
        actors: "Timothée Chalamet, Josh Brolin, Zendaya",
        description: "Paul Atreides arrives on the desert planet Arrakis with his noble family. When betrayal destroys his house, he must join the Fremen and embrace his destiny to survive.",
        genres: ["Action", "Adventure", "Drama", "Sci-Fi"],
        rating: "8.0/10",
    },
    zootopiatwo: {
        poster: "zootopiatwo.jpg",
        title: "Zootopia 2",
        meta: "2025 6+ 1h 48m",
        directors: "Byron Howard, Jared Bush",
        actors: "Ginnifer Goodwin, Jason Bateman, Ke Huy Quan",
        description: "Brave rabbit cop Judy Hopps and her friend, the fox Nick Wilde, team up again to crack a new case, the most perilous and intricate of their careers.",
        genres: ["Animation", "Adventure", "Comedy", "Family"],
        rating: "7.3/10",
    },
    cruella: {
        poster: "cruella.jpg",
        title: "Cruella",
        meta: "2021 16+ 2h 14m",
        director: "Craig Gillespie",
        actors: "Emma Stone, Emma Thompson, Joel Fry",
        description: "During the 1970s London punk rock revolution, young grifter Estella transforms herself into the raucous, revenge-bent Cruella de Vil.",
        genres: ["Comedy", "Crime", "Drama", "Fashion"],
        rating: "7.3/10",
    },
    insideouttwo: {
        poster: "insideouttwo.jpg",
        title: "Inside Out 2",
        meta: "2024 6+ 1h 36m",
        director: "Kelsey Mann",
        actors: "Amy Poehler, Maya Hawke, Phyllis Smith",
        description: "A sequel that features Riley entering puberty and experiencing brand new, more complex emotions as a result. As Riley tries to adapt to her teenage years, her old emotions try to adapt to the possibility of being replaced.",
        genres: ["Animation", "Adventure", "Comedy", "Family"],
        rating: "7.5/10",
    },
    brainonfire: {
        poster: "brainonfire.webp",
        title: "Brain on Fire",
        meta: "2016 16+ 1h 28m",
        director: "Gerard Barrett",
        actors: "Chloë Grace Moretz, Thomas Mann, Richard Armitage",
        description: "A young New York Post reporter begins to lose her memory, behave erratically, and experience seizures. Doctors struggle to diagnose her until one finally identifies a rare autoimmune disease attacking her brain.",
        genres: ["Biography", "Drama", "Mystery", "Medical"],
        rating: "6.6/10",
    },
    onepiecered: {
        poster: "onepiecered.jpg",
        title: "One Piece Film: Red",
        meta: "2022 12+ 1h 55m",
        director: "Gorō Taniguchi",
        actors: "Mayumi Tanaka, Kazuya Nakai, Akemi Okamura",
        description: "Uta, the most beloved singer on the planet, is known for hiding her own identity when performing. Now, for the first time, she will reveal herself to the world. All of Uta's fans, including the Straw Hats led by Luffy, await.",
        genres: ["Anime", "Action", "Adventure", "Fantasy"],
        rating: "6.7/10",
    },
    demonslayer: {
        poster: "demonslayer.jpg",
        title: "Demon Slayer: Infinity Castle",
        meta: "2025 16+ 2h 35m",
        directors: "Hikaru Kondo, Haruo Sotozaki",
        actors: "Zach Aguilar, Saeko Akiho, Yohei Azakami",
        description: "The Demon Slayer Corps are drawn into the Infinity Castle, where Tanjiro and the Hashira face terrifying Upper Rank demons in a desperate fight as the final battle against Muzan Kibutsuji begins.",
        genres: ["Anime", "Action", "Adventure", "Supernatural"],
        rating: "8.4/10",
    },
};

const mainPoster = document.querySelector("#main-poster");
const mainTitle = document.querySelector("#main-title");
const mainMeta = document.querySelector("#main-meta");
const mainDirector = document.querySelector("#main-director");
const mainActors = document.querySelector("#main-actors");
const mainDescription = document.querySelector("#main-description");
const mainGenres = document.querySelector("#main-genres");
const mainRating = document.querySelector("#main-rating");

const track = document.querySelector(".films-track");
const leftButton = document.querySelector(".left-button button");
const rightButton = document.querySelector(".right-button button");
const carousel = document.querySelector(".inside-carousel");

let currentMainFilmId = "avatar";
let index = 0;

function getFilmYear(film) {
    return film.meta.split(" ")[0];
}

function updateMainDisplay(filmId) {
    const film = films[filmId];
    if (!film) {
        return;
    }

    mainPoster.src = film.poster;
    mainPoster.alt = `${film.title} poster`;
    mainTitle.textContent = film.title;
    mainMeta.textContent = film.meta;
    mainDirector.textContent = `Director: ${film.director}`;
    mainActors.textContent = `Actors: ${film.actors}`;
    mainDescription.textContent = film.description;
    mainRating.textContent = film.rating;

    mainGenres.innerHTML = film.genres
        .map((genre) => `<h3>${genre}</h3>`)
        .join("");
}

function updateFilmCard(card, filmId) {
    const film = films[filmId];
    if (!film) {
        return;
    }

    card.dataset.filmId = filmId;
    card.querySelector(".posters img").src = film.poster;
    card.querySelector(".posters img").alt = `${film.title} poster`;

    const overlayLines = card.querySelectorAll(".overlay h3");
    overlayLines[0].textContent = film.title;
    overlayLines[1].textContent = getFilmYear(film);
}

function swapWithMain(clickedCard) {
    const newMainId = clickedCard.dataset.filmId;
    const oldMainId = currentMainFilmId;

    if (newMainId === oldMainId) {
        return;
    }

    updateMainDisplay(newMainId);
    updateFilmCard(clickedCard, oldMainId);
    currentMainFilmId = newMainId;
}

track.addEventListener("click", (event) => {
    const clickedCard = event.target.closest(".film-card");
    if (!clickedCard) {
        return;
    }

    swapWithMain(clickedCard);
});

function getCarouselItems() {
    return track.querySelectorAll(".film-card");
}

function getStep() {
    const items = getCarouselItems();
    if (!items.length) {
        return 0;
    }

    const gap = parseFloat(getComputedStyle(track).gap) || 16;
    return items[0].offsetWidth + gap;
}

function getMaxIndex() {
    const step = getStep();
    if (!step) {
        return 0;
    }

    const visibleWidth = carousel.offsetWidth;
    const maxScroll = track.scrollWidth - visibleWidth;
    return Math.max(0, Math.ceil(maxScroll / step));
}

function updateCarousel() {
    track.style.transform = `translateX(-${index * getStep()}px)`;
}

leftButton.addEventListener("click", () => {
    if (index > 0) {
        index--;
        updateCarousel();
    }
});

rightButton.addEventListener("click", () => {
    if (index < getMaxIndex()) {
        index++;
        updateCarousel();
    }
});

window.addEventListener("resize", () => {
    index = Math.min(index, getMaxIndex());
    updateCarousel();
});

updateMainDisplay(currentMainFilmId);
