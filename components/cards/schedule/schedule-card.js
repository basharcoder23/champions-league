
// SCROLL SCHEDULE CARDS -----
const scrollScheduleCards = () => {

    // Select Cards Container
    const cards = document.querySelector(".schedule-section .container .cards");

    // card width
    let cardsWidth = cards.firstElementChild.offsetWidth;

    // next and previous buttons
    const nextBtn = document.querySelector(".schedule-section .next-btn");
    const prevBtn = document.querySelector(".schedule-section .prev-btn");

    // button events
    nextBtn.addEventListener("click", () => {

        cards.scrollBy({left: cardsWidth, behavior: "smooth"});

    });
    prevBtn.addEventListener("click", () => {

        cards.scrollBy({left: -cardsWidth, behavior: "smooth"});

    });

};



// RENDER SCHEDULE CARDS -----
const renderScheduleCards = (num = 1, variant = "p") => {

    // select cards container
    const cards = document.querySelector(".schedule-section .container .cards");
    
    fetch(`./components/cards/schedule/schedule-card-${variant === "p" ? "primary" : "secondary"}.html`)
    .then(response => response.text())
    .then(data => {

        // insert schedule cards into HTML
        for (let i = 0; i < num; i++) {

            cards.insertAdjacentHTML("beforeend", data);

        }

        // initialize cards slider
        scrollScheduleCards();

    });

};
renderScheduleCards(7,"p");
