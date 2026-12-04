
// Display a welcome message
window.onload = function() {
    console.log("Welcome to Kusum's Portfolio Website!");
};

// Change footer year automatically
document.querySelector("footer p").innerHTML =
    "© " + new Date().getFullYear() +
    " Kusum Choudhary | Personal Portfolio";
