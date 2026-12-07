// Click to play: swap the poster for a YouTube embed only when the visitor asks.
// Nothing loads from YouTube until then, so the page stays fast on a phone.
(function () {
  var frames = document.querySelectorAll(".video-media");

  Array.prototype.forEach.call(frames, function (frame) {
    var button = frame.querySelector(".video-play");
    if (!button) return;

    button.addEventListener("click", function () {
      var id = frame.getAttribute("data-video-id");
      if (!id) return;

      var iframe = document.createElement("iframe");
      iframe.src = "https://www.youtube-nocookie.com/embed/" + id + "?autoplay=1&rel=0&modestbranding=1";
      iframe.title = frame.getAttribute("data-video-title") || "Video";
      iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
      iframe.allowFullscreen = true;
      iframe.setAttribute("loading", "lazy");

      frame.innerHTML = "";
      frame.appendChild(iframe);
    });
  });
})();
