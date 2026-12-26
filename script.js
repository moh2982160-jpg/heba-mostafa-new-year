const scenes = document.querySelectorAll(".scene");

function showScene(id) {
  const nextScene = document.getElementById(id);
  if (!nextScene) return;

  scenes.forEach((scene) => {
    scene.classList.toggle("active", scene === nextScene);
  });

  if (id === "videos") {
    document.querySelectorAll(".videos video").forEach((video) => {
      video.load();
      window.setTimeout(() => {
        if (video.networkState === HTMLMediaElement.NETWORK_NO_SOURCE) {
          video.dispatchEvent(new Event("error"));
        }
      }, 1200);
    });
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.querySelectorAll("[data-next]").forEach((button) => {
  button.addEventListener("click", () => showScene(button.dataset.next));
});

document.getElementById("restartButton").addEventListener("click", () => {
  document.querySelectorAll("video").forEach((video) => {
    video.pause();
    video.currentTime = 0;
  });

  showScene("welcome");
});

document.querySelectorAll(".gallery img").forEach((image) => {
  image.addEventListener("error", () => {
    image.closest("figure").classList.add("image-missing");
  });
});

document.querySelectorAll(".videos video").forEach((video) => {
  const showVideoPlaceholder = () => {
    if (video.nextElementSibling?.classList.contains("media-notice")) return;
    video.classList.add("video-missing");
    video.removeAttribute("controls");
    const notice = document.createElement("p");
    notice.className = "media-notice";
    notice.textContent = `أضيفوا الفيديو هنا: ${video.querySelector("source").getAttribute("src")}`;
    video.insertAdjacentElement("afterend", notice);
  };

  video.addEventListener("error", showVideoPlaceholder);
  video.querySelector("source").addEventListener("error", showVideoPlaceholder);
});

const snow = document.querySelector(".snow");

for (let i = 0; i < 35; i += 1) {
  const flake = document.createElement("span");
  flake.textContent = "❄";
  flake.style.left = `${Math.random() * 100}%`;
  flake.style.top = `${Math.random() * 100}%`;
  flake.style.opacity = `${Math.random() * 0.7 + 0.2}`;
  flake.style.fontSize = `${Math.random() * 13 + 9}px`;
  flake.style.animationDuration = `${Math.random() * 5 + 4}s`;
  flake.style.animationDelay = `${Math.random() * 5}s`;
  snow.appendChild(flake);
}
