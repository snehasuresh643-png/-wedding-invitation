
function openInvitation() {
  document.getElementById("welcome").style.display = "none";

  document.getElementById("invitation").classList.remove("hidden");

  const music = document.getElementById("music");

  music.play().catch(function(error) {
    console.log("Music unavailable:", error);
  });
}

function updateCountdown() {
  const weddingDate = new Date(
    "2029-12-24T00:00:00+05:30"
  ).getTime();

  const now = new Date().getTime();
  const difference = weddingDate - now;

  if (difference <= 0) {
    document.getElementById("days").textContent = "0";
    document.getElementById("hours").textContent = "0";
    document.getElementById("minutes").textContent = "0";
    document.getElementById("seconds").textContent = "0";
    return;
  }

  document.getElementById("days").textContent =
    Math.floor(difference / (1000 * 60 * 60 * 24));

  document.getElementById("hours").textContent =
    Math.floor((difference / (1000 * 60 * 60)) % 24);

  document.getElementById("minutes").textContent =
    Math.floor((difference / (1000 * 60)) % 60);

  document.getElementById("seconds").textContent =
    Math.floor((difference / 1000) % 60);
}

updateCountdown();
setInterval(updateCountdown, 1000);

