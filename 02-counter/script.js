const value = document.getElementById("value");
const buttons = document.querySelectorAll(".btn");
let count = 0;
buttons.forEach(function (btn) {
  btn.addEventListener("click", function (e) {
    const action = e.currentTarget.classList;
    if (action.contains("increase")) {
        count++;
    }else if (action.contains("decrease")) {
        count--; 
    }else {
        count = 0;
    }

    if (count > 0) {
      value.style.color = "green";
    } else if (count < 0) {
      value.style.color = "red";
    } else {
      value.style.color = "black";
    }

    value.textContent = count;
  });
});
