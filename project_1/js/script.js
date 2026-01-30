// Navbar hover animation
const navItems = document.querySelectorAll("header ul li");

navItems.forEach(item => {
    item.addEventListener("mouseenter", () => {
        item.style.transform = "translateY(-4px) scale(1.05)";
        item.style.color = "#ffd6d6";
    });

    item.addEventListener("mouseleave", () => {
        item.style.transform = "translateY(0) scale(1)";
        item.style.color = "white";
    });
});

// Search box glow effect
const searchBox = document.querySelector("main input");

searchBox.addEventListener("focus", () => {
    searchBox.style.boxShadow = "0 0 25px rgba(255,0,0,0.9)";
});

searchBox.addEventListener("blur", () => {
    searchBox.style.boxShadow = "none";
});

// Floating animation for center Zomato logo
const heroLogo = document.querySelector("main img:nth-child(2)");

let float = true;

setInterval(() => {
    if (float) {
        heroLogo.style.transform = "translateY(-10px)";
    } else {
        heroLogo.style.transform = "translateY(0)";
    }
    float = !float;
}, 1400);

// Fade-in effect when page loads
window.addEventListener("load", () => {
    document.querySelector("main h3").style.opacity = "1";
    document.querySelector("main input").style.opacity = "1";
});

// Fake search action
searchBox.addEventListener("keypress", function(e) {
    if (e.key === "Enter") {
        alert("Searching for: " + searchBox.value);
        searchBox.value = "";
    }
});
