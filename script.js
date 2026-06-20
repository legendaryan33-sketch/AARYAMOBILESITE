// LOADER

window.addEventListener("load", () => {

const loader = document.getElementById("loader");

setTimeout(() => {

loader.style.opacity = "0";

setTimeout(() => {

loader.style.display = "none";

}, 800);

}, 1200);

});

// CURSOR GLOW

const glow = document.querySelector(".cursor-glow");

document.addEventListener("mousemove", (e) => {

glow.style.left = e.clientX + "px";
glow.style.top = e.clientY + "px";

});

// SCROLL REVEAL

const revealElements = document.querySelectorAll(
".glass-card, .brand-card, .product-card, .contact-card"
);

const revealObserver = new IntersectionObserver(

(entries) => {

entries.forEach((entry) => {

if (entry.isIntersecting) {

entry.target.style.opacity = "1";

entry.target.style.transform = "translateY(0)";

}

});

},

{
threshold: 0.15,
}

);

revealElements.forEach((el) => {

el.style.opacity = "0";

el.style.transform = "translateY(50px)";

el.style.transition =
"all .9s cubic-bezier(.16,1,.3,1)";

revealObserver.observe(el);

});

// PARALLAX HERO

window.addEventListener("scroll", () => {

const scroll = window.scrollY;

const hero = document.querySelector(".hero-content");

hero.style.transform =
`translateY(${scroll * 0.15}px)`;

});

// BUTTON HOVER GLOW

const buttons =
document.querySelectorAll(".glass-btn");

buttons.forEach((button) => {

button.addEventListener("mouseenter", () => {

button.style.boxShadow =
"0 20px 60px rgba(0,0,0,.15)";

});

button.addEventListener("mouseleave", () => {

button.style.boxShadow =
"0 20px 60px rgba(0,0,0,.08)";

});

});

// NAVBAR SCROLL EFFECT

const navbar =
document.querySelector(".navbar");

window.addEventListener("scroll", () => {

if (window.scrollY > 50) {

navbar.style.background =
"rgba(255,255,255,.85)";

navbar.style.backdropFilter =
"blur(30px)";

navbar.style.boxShadow =
"0 10px 30px rgba(0,0,0,.06)";

} else {

navbar.style.background =
"rgba(255,255,255,.55)";

navbar.style.boxShadow =
"none";

}

});

// FLOATING ANIMATION

const floatingCards =
document.querySelectorAll(
".glass-card,.product-card"
);

floatingCards.forEach((card, index) => {

card.animate(

[
{
transform: "translateY(0px)"
},
{
transform: "translateY(-8px)"
},
{
transform: "translateY(0px)"
}
],

{
duration: 3500 + index * 300,
iterations: Infinity,
easing: "ease-in-out"
}

);

});

// SMOOTH SECTION APPEAR

const sections =
document.querySelectorAll(".section");

const sectionObserver =
new IntersectionObserver(

(entries) => {

entries.forEach((entry) => {

if (entry.isIntersecting) {

entry.target.animate(

[
{
opacity: 0,
transform:
"translateY(40px)"
},

{
opacity: 1,
transform:
"translateY(0px)"
}
],

{
duration: 1000,
fill: "forwards",
easing:
"cubic-bezier(.16,1,.3,1)"
}

);

}

});

},

{
threshold: 0.1
}

);

sections.forEach((section) => {

sectionObserver.observe(section);

});

// HERO TEXT ENTRANCE

const heroTitle =
document.querySelector(".hero h1");

heroTitle.animate(

[
{
opacity: 0,
transform:
"translateY(50px)"
},

{
opacity: 1,
transform:
"translateY(0px)"
}
],

{
duration: 1500,
fill: "forwards",
easing:
"cubic-bezier(.16,1,.3,1)"
}

);

// PREMIUM CONSOLE SIGNATURE

console.log(
"%cAarya Mobile Premium Edition",
"font-size:20px;font-weight:bold;color:black;"
);