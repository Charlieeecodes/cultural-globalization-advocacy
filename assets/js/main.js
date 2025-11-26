// main.js
// Handles scroll animations, mobile nav toggle, and media rotation

document.addEventListener('DOMContentLoaded', () => {

  /* --------------------------
     MOBILE NAVIGATION
  -------------------------- */
  const burger = document.querySelector('.burger');
  const navLinks = document.querySelector('.nav-links');

  if (burger && navLinks) {
    burger.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });
  }

  /* --------------------------
     SCROLL ANIMATIONS
  -------------------------- */
  const animatedElements = document.querySelectorAll(
    '.section, .fade-in, .slide-up, .slide-left, .slide-right'
  );

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
        }
      });
    },
    { threshold: 0.2 }
  );

  animatedElements.forEach((el) => observer.observe(el));



  /* --------------------------
     MEDIA ROTATION (Images + MP4)
  -------------------------- */
  const items = document.querySelectorAll(".masonry-item");

  // If gallery does not exist (other pages), skip safely
  if (items.length > 0) {

    items.forEach(item => {
      let currentIndex = 0;
      const mediaList = item.dataset.media.split(",");
      let element = item.querySelector(".media-element");

      setInterval(() => {
        currentIndex = (currentIndex + 1) % mediaList.length;
        const nextFile = mediaList[currentIndex].trim();

        // Fade-out animation
        element.classList.remove("fade-in");
        element.classList.add("fade-out");

        setTimeout(() => {
          // Remove old element
          element.remove();

          // Create new media element (video or image)
          if (nextFile.endsWith(".mp4") || nextFile.endsWith(".mov")) {
            element = document.createElement("video");
            element.src = "assets/images/" + nextFile;
            element.autoplay = true;
            element.loop = true;
            element.muted = true;
            element.playsInline = true;
          } else {
            element = document.createElement("img");
            element.src = "assets/images/" + nextFile;
          }

          element.classList.add("media-element", "fade-in");
          item.prepend(element);

        }, 600); // Match CSS fade duration

      }, 5000); // Change every 5 seconds

    });
  }

});
