
// Load Or Add A Navbar In HTML Fİle
const loadNavbar = () => {

    fetch("./components/navbar/navbar.html")
    .then(response => response.text())
    .then(data => {
        document.querySelector("#header .container").innerHTML = data;
    });

};
loadNavbar();