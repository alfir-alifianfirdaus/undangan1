// Ambil nama tamu dari URL
const urlParams = new URLSearchParams(window.location.search);
const guestName = urlParams.get("to");

if (guestName) {
  document.getElementById("guest-name").textContent = guestName;
}

// Tombol buka undangan
document.getElementById("open-invitation").addEventListener("click", () => {
  document.getElementById("hero").style.display = "none";
  document.getElementById("invitation").classList.remove("hidden");
});