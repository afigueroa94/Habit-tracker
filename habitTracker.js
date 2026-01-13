/* 1. INITIAL DATA & DATE INFO */
const date = new Date();
const currentMonth = date.getMonth();
const currentDate = date.getDate();
const currentYear = date.getFullYear();

const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
];

/* 2. UPDATE UI HEADERS */
const title = document.getElementById("title");
if (title) title.innerHTML = months[currentMonth];

const addHabitButton = document.getElementById("addHabitButton");
if (addHabitButton) {
    addHabitButton.onclick = function () {
        let habit = prompt("What's your habit?", "Exercise");
        if (habit) {
            addHabitButton.innerHTML = habit;
        }
    };
}

/* 3. CALENDAR GENERATION FUNCTION */
function renderCalendar() {
    const daysGrid = document.getElementById("daysGrid");
    if (!daysGrid) return;

    daysGrid.innerHTML = ""; // Clear existing boxes

    const date = new Date();
    const currentMonth = date.getMonth();
    const currentYear = date.getFullYear();
    const currentDate = date.getDate();

    // Calculate alignment (0 = Sun, 1 = Mon, etc.)
    const firstDayIndex = new Date(currentYear, currentMonth, 1).getDay();
    // Calculate total days in current month
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();

    // A. Create Empty Spacers (for alignment)
    for (let i = 0; i < firstDayIndex; i++) {
        const spacer = document.createElement("div");
        spacer.classList.add("day", "hidden"); // Invisible but takes up space
        daysGrid.appendChild(spacer);
    }

    // B. Create Actual Numbered Days
    for (let i = 1; i <= daysInMonth; i++) {
        const dayDiv = document.createElement("div");
        dayDiv.classList.add("day");
        dayDiv.innerText = i;
        dayDiv.id = "day-" + i;

        // HIGHLIGHT TODAY
        if (i === currentDate) {
            dayDiv.classList.add("today");
        }

        // CLICK TOGGLE (Completed state)
        dayDiv.addEventListener("click", function() {
            dayDiv.classList.toggle("completed");
        });

        daysGrid.appendChild(dayDiv);
    }
}

/* 4. RUN ON LOAD */
window.onload = renderCalendar;

/* 5. RESET BUTTON LOGIC */
const resetButton = document.getElementById("resetButton");
if (resetButton) {
    resetButton.onclick = function() {
        const allDays = document.querySelectorAll('.day');
        allDays.forEach(day => day.classList.remove('completed'));
    };
}