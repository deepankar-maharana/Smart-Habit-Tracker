let habits = [];
let currentDate = new Date();

function formatDate(date) {
  return date.toISOString().split("T")[0];
}

function updateDate() {
  document.getElementById("date").innerText =
    "Today: " + formatDate(currentDate);
}

class Habit {
  constructor(name) {
    this.name = name;
    this.streak = 0;
    this.lastCompletionDate = null;
  }

  markComplete() {
    let today = formatDate(currentDate);

    if (this.lastCompletionDate) {
      let last = new Date(this.lastCompletionDate);
      let diff = (currentDate - last) / (1000 * 60 * 60 * 24);

      if (diff === 1) this.streak++;
      else if (diff > 1) this.streak = 1;
    } else {
      this.streak = 1;
    }

    this.lastCompletionDate = today;
  }

  getStatus() {
    if (!this.lastCompletionDate) return "New";

    let last = new Date(this.lastCompletionDate);
    let diff = (currentDate - last) / (1000 * 60 * 60 * 24);

    if (diff === 0) return "Completed Today";
    if (diff === 1) return "Due Today";
    return "Relapsed";
  }
}

function addHabit() {
  let input = document.getElementById("habitInput");
  let name = input.value.trim();

  if (!name) return;

  habits.push(new Habit(name));
  input.value = "";
  render();
}

function render() {
  updateDate();
  let list = document.getElementById("habitList");
  list.innerHTML = "";

  habits.forEach((h, index) => {
    let li = document.createElement("li");
    li.innerHTML = `
      ${h.name} | Streak: ${h.streak} | ${h.getStatus()}
      <button onclick="complete(${index})">Done</button>
    `;
    list.appendChild(li);
  });
}

function complete(index) {
  habits[index].markComplete();
  render();
}

function advanceTime() {
  currentDate.setDate(currentDate.getDate() + 1);
  render();
}

updateDate();