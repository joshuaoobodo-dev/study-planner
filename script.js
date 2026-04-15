let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

const taskInput = document.getElementById("taskInput");
const subject = document.getElementById("subject");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

// Display Tasks
function displayTasks() {
  taskList.innerHTML = "";

  tasks.forEach((task, index) => {
    let li = document.createElement("li");
    li.className = "task";

    if (task.completed) {
      li.classList.add("completed");
    }

    li.innerHTML = `
      <strong>${task.title}</strong> (${task.subject})<br>
      <small>${task.date}</small><br>
      <button onclick="toggleTask(${index})">✔</button>
      <button onclick="deleteTask(${index})">❌</button>
    `;

    taskList.appendChild(li);
  });

  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Add Task
addBtn.addEventListener("click", () => {
  let task = {
    title: taskInput.value,
    subject: subject.value,
    date: new Date().toLocaleString(),
    completed: false,
    priority: "High",
    duration: "1hr",
    notes: "Study focus",
    status: "pending"
  };

  if (task.title.trim() === "") return;

  tasks.push(task);
  taskInput.value = "";
  displayTasks();
});

// Toggle Complete
function toggleTask(index) {
  tasks[index].completed = !tasks[index].completed;
  displayTasks();
}

// Delete Task
function deleteTask(index) {
  tasks.splice(index, 1);
  displayTasks();
}

// Load saved tasks
displayTasks();

function searchVideos() {
  let query = document.getElementById("videoSearch").value;
  let container = document.getElementById("videos");

  container.innerHTML = `
    <p>Click below to watch study videos for "${query}"</p>
    <a href="https://www.youtube.com/results?search_query=${query}+study" target="_blank">
      🔎 Watch ${query} Study Videos
    </a>
  `;
}

function searchBooks() {
  let query = document.getElementById("bookSearch").value;

  fetch(`https://www.googleapis.com/books/v1/volumes?q=${query}`)
    .then(res => res.json())
    .then(data => {
      let booksDiv = document.getElementById("books");
      booksDiv.innerHTML = "";

      data.items.slice(0, 3).forEach(book => {
        let info = book.volumeInfo;

        let div = document.createElement("div");
        div.className = "task";

        div.innerHTML = `
          <strong>${info.title}</strong><br>
          <small>${info.authors ? info.authors.join(", ") : "Unknown"}</small>
        `;

        booksDiv.appendChild(div);
      });
    });
}

// Fetch Quote (API)
function getQuote() {
  fetch("https://api.adviceslip.com/advice?timestamp=" + new Date().getTime())
    .then(res => res.json())
    .then(data => {
      document.getElementById("quote").textContent = data.slip.advice;
    })
    .catch(() => {
      document.getElementById("quote").textContent = "Stay focused and keep going!";
    });
}

// Load once on start
getQuote();
