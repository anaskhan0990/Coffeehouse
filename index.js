const menuBtn = document.getElementById("menu-btn");
        const mobileMenu = document.getElementById("mobile-menu");

        menuBtn.addEventListener("click", () => {
            mobileMenu.classList.toggle("hidden");
        });


        
// swiper slider
const track = document.getElementById("track");
const originalSlides = document.querySelectorAll(".slide");
const section = document.getElementById("Testimonial");
const indicators = document.getElementById("indicators");

let index = 0;
let interval;

const visible = () => window.innerWidth < 768 ? 1 : 3;

// ===============================
// CLONE ONCE (IMPORTANT FIX)
// ===============================
function setupClones() {
    const items = [...originalSlides];

    items.forEach(item => {
        const clone = item.cloneNode(true);
        track.appendChild(clone);
    });
}

setupClones();

// ===============================
// INDICATORS
// ===============================
function createIndicators() {
    if (!indicators) return;

    indicators.innerHTML = "";

    for (let i = 0; i < originalSlides.length; i++) {
        const dot = document.createElement("button");
        dot.className = "w-4 h-2 rounded-full bg-gray-400";
        dot.onclick = () => goTo(i);
        indicators.appendChild(dot);
    }
}

function updateIndicators(i) {
    if (!indicators) return;

    [...indicators.children].forEach((dot, idx) => {
        dot.className =
            idx === i
                ? "w-4 h-2 rounded-full bg-[#8B6F47]"
                : "w-4 h-2 rounded-full bg-gray-400";
    });
}

// ===============================
// MOVE SLIDE (FIXED LOGIC)
// ===============================
function moveSlide() {
    const v = visible();
    const slideWidth = originalSlides[0].offsetWidth;

    index++;

    track.style.transition = "transform 0.7s ease-in-out";
    track.style.transform = `translateX(-${index * slideWidth}px)`;

    // RESET without flicker
    if (index >= originalSlides.length) {
        setTimeout(() => {
            track.style.transition = "none";
            index = 0;
            track.style.transform = `translateX(0px)`;
        }, 700);
    }

    updateIndicators(index % originalSlides.length);
}

// ===============================
// GO TO DOT
// ===============================
function goTo(i) {
    const slideWidth = originalSlides[0].offsetWidth;

    index = i;

    track.style.transition = "transform 0.7s ease-in-out";
    track.style.transform = `translateX(-${index * slideWidth}px)`;

    updateIndicators(i);
}

// ===============================
// AUTO PLAY (FIXED)
// ===============================
function start() {
    stop();
    interval = setInterval(moveSlide, 2000);
}

function stop() {
    clearInterval(interval);
}

// ===============================
// HOVER PAUSE
// ===============================
section.addEventListener("mouseenter", stop);
section.addEventListener("mouseleave", start);

// ===============================
// RESIZE FIX
// ===============================
window.addEventListener("resize", () => {
    index = 0;
    track.style.transition = "none";
    track.style.transform = "translateX(0px)";
});

// ===============================
// INIT
// ===============================
createIndicators();
start();