const btn = document.getElementById("btn");
const colorText = document.getElementById("color");

// for the hex code version
const hexChars = "0123456789ABCDEF";

btn.addEventListener("click", function () {
  let hexColor = "#";
  for (let i = 0; i < 6; i++) {
    const randomIndex = Math.floor(Math.random() * hexChars.length);
    hexColor += hexChars[randomIndex];
  }
  document.body.style.backgroundColor = hexColor;
  colorText.textContent = hexColor;
});


// simple version 
// const colors = ["red", "blue", "green", "yellow", "purple"];
// btn.addEventListener("click", function () {
//   const randomIndex = Math.floor(Math.random() * colors.length);
//   const color = colors[randomIndex];

//   document.body.style.backgroundColor = color;
//   colorText.textContent = color;
// });