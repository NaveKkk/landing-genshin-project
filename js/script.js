document.addEventListener("DOMContentLoaded", () => {
    const banner = document.getElementById("banner");
    const startBtn = document.getElementById("startBtn");
    const likeBtn = document.getElementById("likeBtn");
    const likeCount = document.getElementById("likeCount");
    const heart = document.getElementById("heart");

   
    if (startBtn && banner) {
        startBtn.addEventListener("mouseenter", () => banner.classList.add("blur"));
        startBtn.addEventListener("mouseleave", () => banner.classList.remove("blur"));
        startBtn.addEventListener("click", () => {
            window.open("https://genshin.hoyoverse.com/en/", "_blank");
        });
    }

    let count = 0;
    let userLikes = 0;
    if (likeBtn && likeCount) {
        likeBtn.addEventListener("click", () => {
            if (userLikes < 10) {
                count++; userLikes++;
                heart.innerText = "❤️";
                likeBtn.style.backgroundColor = "#dc3545";
                likeBtn.style.color = "white";
                likeCount.innerText = count;
                likeBtn.style.transform = "scale(1.1)";
                setTimeout(() => { likeBtn.style.transform = "scale(1)"; }, 100);
            }
        });
    }

    // ПІДСВІЧУВАННЯ МЕНЮ ПРИ СКРОЛІ
    const sections = document.querySelectorAll("section"); 
    const navLinks = document.querySelectorAll(".nav-link"); 

    window.addEventListener("scroll", () => {
        let current = "";

        sections.forEach((section) => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
           
            if (window.scrollY >= sectionTop - 200) {
                current = section.getAttribute("id");
            }
        });

        navLinks.forEach((link) => {
            link.classList.remove("active-link"); 
            if (link.getAttribute("href").includes(current)) {
                link.classList.add("active-link"); 
            }
        });
    });

  
    function createSparkle() {
        if (!banner) return;
        const sparkle = document.createElement("div");
        const size = Math.random() * 3 + 1 + "px";
        sparkle.style.position = "absolute";
        sparkle.style.width = size;
        sparkle.style.height = size;
        sparkle.style.backgroundColor = "white";
        sparkle.style.borderRadius = "50%";
        sparkle.style.pointerEvents = "none";
        sparkle.style.left = Math.random() * 100 + "%";
        sparkle.style.top = Math.random() * 100 + "%";
        sparkle.style.boxShadow = "0 0 10px white";
        banner.appendChild(sparkle);

        sparkle.animate([
            { transform: 'translateY(0) scale(0)', opacity: 0 },
            { opacity: 1, offset: 0.2 },
            { transform: 'translateY(-80px) scale(1.2)', opacity: 0 }
        ], { duration: 3000 });

        setTimeout(() => sparkle.remove(), 3000);
    }
    setInterval(createSparkle, 150);
});