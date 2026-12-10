// Click-to-load YouTube videos. Each video starts as a link with a thumbnail,
// so YouTube's player (and its cookies) loads only when someone presses play.
// Without JavaScript, the link opens the video on YouTube instead.
document.querySelectorAll("[data-youtube-id]").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();

    const iframe = document.createElement("iframe");
    iframe.className = "youtube-embed";
    iframe.src = `https://www.youtube-nocookie.com/embed/${link.dataset.youtubeId}?autoplay=1`;
    iframe.title = link.dataset.title;
    iframe.allow =
      "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    iframe.referrerPolicy = "strict-origin-when-cross-origin";
    iframe.allowFullscreen = true;

    link.replaceWith(iframe);
    iframe.focus();
  });
});
