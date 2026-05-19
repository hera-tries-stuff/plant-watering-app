const waterBtn = document.getElementById("waterBtn");
const plant = document.getElementById("plant");
const message = document.getElementById("message");

let watered = false;

waterBtn.addEventListener("click", () => {

  // Plant animation
  plant.classList.add("watered");

  // Changes message
  message.textContent = "The plant is happy 💧🌿";

  // Swaps image
  if (!watered) {
    plant.src = "assets/plant-watered.png";
    watered = true;
  }

  // Removes animation after a short time
  setTimeout(() => {
    plant.classList.remove("watered");
  }, 300);

});