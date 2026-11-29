
function openInvitation() {
  const welcome = document.getElementById("welcome");
  const invitation = document.getElementById("invitation");
  const music = document.getElementById("music");

  welcome.style.display = "none";
  invitation.classList.remove("hidden");

  music.play().catch(function(error) {
    console.log("Music could not start:", error);
  });
}
