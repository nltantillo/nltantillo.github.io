document.querySelectorAll("[data-image-carousel]").forEach((carousel) => {
  const slides = Array.from(
    carousel.querySelectorAll(".image-carousel__slide")
  );
  const imageButtons = Array.from(
    carousel.querySelectorAll("[data-carousel-toggle]")
  );
  const feedback = carousel.querySelector(".image-carousel__feedback");

  let currentIndex = 0;
  let isPaused = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  let timerId = null;

  function loadSlideImage(slide) {
    const image = slide.querySelector("img[data-src]");

    if (image) {
      image.src = image.dataset.src;
      image.removeAttribute("data-src");
    }
  }

  function showSlide(index) {
    currentIndex = (index + slides.length) % slides.length;
    loadSlideImage(slides[currentIndex]);

    slides.forEach((slide, index) => {
      slide.classList.toggle("is-active", index === currentIndex);
    });

    loadSlideImage(slides[(currentIndex + 1) % slides.length]);
  }

  function updateTimer() {
    window.clearInterval(timerId);
    timerId = null;

    if (!isPaused && !document.hidden) {
      timerId = window.setInterval(() => {
        showSlide(currentIndex + 1);
      }, 3500);
    }
  }

  function updateImageButtons() {
    feedback.dataset.state = isPaused ? "paused" : "playing";

    imageButtons.forEach((button) => {
      const image = button.querySelector("img");
      const action = isPaused ? "Resume" : "Pause";
      button.setAttribute("aria-label", `${action} slideshow. ${image.alt}`);
    });
  }

  function showFeedback() {
    feedback.classList.remove("is-animating");
    void feedback.offsetWidth;
    feedback.classList.add("is-animating");
  }

  function togglePlayback() {
    isPaused = !isPaused;
    updateImageButtons();
    showFeedback();
    updateTimer();
  }

  feedback.addEventListener("animationend", (event) => {
    if (event.target === feedback) {
      feedback.classList.remove("is-animating");
    }
  });

  imageButtons.forEach((button) => {
    button.addEventListener("click", togglePlayback);
  });

  document.addEventListener("visibilitychange", updateTimer);

  slides.forEach((slide) => slide.removeAttribute("hidden"));
  carousel.classList.add("is-ready");
  showSlide(currentIndex);
  updateImageButtons();
  updateTimer();
});
