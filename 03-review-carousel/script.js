const reviews = [
  {
    id: 1,
    name: "John Doe",
    job: "Frontend Developer",
    img: "https://randomuser.me/api/portraits/men/1.jpg",
    text: "This is an amazing product!",
  },
  {
    id: 2,
    name: "Sara Smith",
    job: "Designer",
    img: "https://randomuser.me/api/portraits/women/2.jpg",
    text: "I love the UI and experience.",
  },
  {
    id: 3,
    name: "Mike Johnson",
    job: "Backend Developer",
    img: "https://randomuser.me/api/portraits/men/3.jpg",
    text: "Very clean and efficient.",
  },
  {
    id: 4,
    name: "Mike Johnson",
    job: "QA",
    img: "https://randomuser.me/api/portraits/men/4.jpg",
    text: "Very clean and efficient, good to work for you.",
  },
];

const img = document.getElementById("person-img");
const author = document.getElementById("author");
const job = document.getElementById("job");
const info = document.getElementById("info");

const prevBtn = document.querySelector(".prev-btn");
const nextBtn = document.querySelector(".next-btn");
const randomBtn = document.querySelector(".random-btn");

let currentItem = 0;
function showPerson(index) {
  const item = reviews[index];

  img.src = item.img;
  author.textContent = item.name;
  job.textContent = item.job;
  info.textContent = item.text;
}

window.addEventListener("DOMContentLoaded", function () {
  showPerson(currentItem);
});

nextBtn.addEventListener("click", function () {
  currentItem++;

  if (currentItem > reviews.length - 1) {
    currentItem = 0;
  }

  showPerson(currentItem);
});

prevBtn.addEventListener("click", function () {
  currentItem--;

  if (currentItem < 0) {
    currentItem = reviews.length - 1;
  }

  showPerson(currentItem);
});

randomBtn.addEventListener("click", function () {
  currentItem = Math.floor(Math.random() * reviews.length);
  showPerson(currentItem);
});
