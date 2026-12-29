let tasks = [];

const taskInput = document.querySelector("#text-input"); // ← あなたのHTMLの #text-input に合わせました！
const addBtn = document.querySelector("#add-btn");
const taskList = document.querySelector("#task-list");

function renderTasks() {
  taskList.innerHTML = "";

  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.textContent = task + " ";

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "削除";

    deleteBtn.addEventListener("click", () => {
      tasks.splice(index, 1); // 配列から index 番目を 1個 消す
      renderTasks();          // 画面を描き直す
    });

    li.appendChild(deleteBtn);
    taskList.appendChild(li);
  });
}

addBtn.addEventListener("click", () => {
  const text = taskInput.value;
  if (text === "") return;

  tasks.push(text);
  taskInput.value = "";
  renderTasks();
});

