let currentIndex = 0;
const circles = document.querySelectorAll(".circle");
const highlightColor = "#ff9600";
const defaultColor = "#8a8a8a";

document.getElementById("nextButton").addEventListener("click", () => {

  circles.forEach(circle => circle.style.backgroundColor = defaultColor);
  circles[currentIndex].style.backgroundColor = highlightColor;
  currentIndex = (currentIndex + 1) % circles.length;
});