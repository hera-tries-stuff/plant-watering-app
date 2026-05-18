const waterBtn = document.getElementById("waterBtn");
const plant = document.getElementById("plant");
const message = document.getElementById("message");

let watered = false;

waterBtn.addEventListener("click", () => {

  // Plant animation
  plant.classList.add("watered");

  // Change message
  message.textContent = "The plant is happy 💧🌿";

  // Optional: swap image
  if (!watered) {
    plant.src = "assets/plant-watered.png";
    watered = true;
  }

  // Remove animation after a short time
  setTimeout(() => {
    plant.classList.remove("watered");
  }, 300);

});