/* 1. INITIAL DATA */
let displayDate = new Date();
let currentMonth = displayDate.getMonth();
let currentYear = displayDate.getFullYear();

const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
];

const modal = document.getElementById("habit-modal");
const noteInput = document.getElementById("agenda-input");
const dateTitle = document.getElementById("modal-date-title");
let currentSelectedDay = null;

/* 2. CALENDAR GENERATION */
function renderCalendar() {
    const daysGrid = document.getElementById("daysGrid");
    const mainTitle = document.getElementById("title");
    
    if (!daysGrid) return;
    
    // Update the title with Month and Year
    if (mainTitle) mainTitle.innerHTML = `${months[currentMonth]} ${currentYear}`;
    
    daysGrid.innerHTML = ""; 

    const firstDayIndex = new Date(currentYear, currentMonth, 1).getDay();
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
    
    // Create Spacers
    for (let i = 0; i < firstDayIndex; i++) {
        const spacer = document.createElement("div");
        spacer.classList.add("day", "hidden");
        daysGrid.appendChild(spacer);
    }

    // Create Days
    for (let i = 1; i <= daysInMonth; i++) {
        const dayDiv = document.createElement("div");
        dayDiv.classList.add("day");
        dayDiv.innerText = i;

        // Highlight Today
        const realToday = new Date();
        if (i === realToday.getDate() &&
            currentMonth === realToday.getMonth() &&
            currentYear === realToday.getFullYear()) {
            dayDiv.classList.add("today");
        }

        // Use the specific Month/Year storage key
        const storageKey = `note-day-${i}-${currentYear}-${currentMonth}`;
        if (localStorage.getItem(storageKey)) {
            dayDiv.classList.add("has-note");
        }
        
        daysGrid.appendChild(dayDiv);
    }
}

/* 3. NAVIGATION */
document.getElementById("prevMonth")?.addEventListener("click", () => {
    currentMonth--;
    if (currentMonth < 0) {
        currentMonth = 11;
        currentYear--;
    }
    renderCalendar();
});

document.getElementById("nextMonth")?.addEventListener("click", () => {
    currentMonth++;
    if (currentMonth > 11) {
        currentMonth = 0;
        currentYear++;
    }
    renderCalendar();
});

/* 4. CLICK LOGIC (Opening Modal) */
document.getElementById("daysGrid")?.addEventListener("click", (e) => {
    const clickedDay = e.target.closest(".day");
    if (!clickedDay || clickedDay.classList.contains("hidden")) return;

    currentSelectedDay = clickedDay.innerText.trim();
    const storageKey = `note-day-${currentSelectedDay}-${currentYear}-${currentMonth}`;

    if (modal) {
        if (dateTitle) dateTitle.innerText = `Notes for ${months[currentMonth]} ${currentSelectedDay}`;
        if (noteInput) noteInput.value = localStorage.getItem(storageKey) || "";
        modal.showModal();
    }
});

/* 5. MODAL BUTTONS */
document.getElementById("save-btn")?.addEventListener("click", (e) => {
    if (currentSelectedDay) {
        const storageKey = `note-day-${currentSelectedDay}-${currentYear}-${currentMonth}`;
        localStorage.setItem(storageKey, noteInput.value);
        renderCalendar(); 
    }
    modal?.close();
});

document.getElementById("delete-btn")?.addEventListener("click", () => {
    if (currentSelectedDay) {
        const storageKey = `note-day-${currentSelectedDay}-${currentYear}-${currentMonth}`;
        localStorage.removeItem(storageKey);
        if (noteInput) noteInput.value = "";
        renderCalendar();
        modal?.close();
    }
});

document.getElementById("close-btn")?.addEventListener("click", () => {
    modal?.close();
});

/* 6. RESET BUTTON */
document.getElementById("resetButton")?.addEventListener("click", () => {
    if (confirm("Are you sure you want to reset everything?")) {
        localStorage.clear();
        renderCalendar();
    }
});

/* 7. INITIAL RUN */
renderCalendar();