/* GET THE DATE */
    var date = new Date(); // create an instance of a date object
    console.log(date); // print the date to the console
    
    /* EXTRACT THE CURRENT DATE INFO */
    var currentMonth = date.getMonth();
    var currentDay = date.getDay();
    var currentDate = date.getDate();
    var currentYear = date.getFullYear();

    console.log("The current month is " + currentMonth);
    console.log("The current weekday is " + currentDay);
    console.log("The current  date is " + currentDate);
    console.log("The current year is " + currentYear);

    /* IMPORTANT DATE INFO */
    var months = [
        "January", //0
        "February", //1
        "March", //2
        "April", //3
        "May", //4
        "June", //5
        "July", //6
        "August", //7
        "September", //8
        "October", //9
        "November", //10
        "December" //11
    ];

    /* SET CORRECT MONTH */
    var title = document.getElementById("title");
    title.innerHTML = months[currentMonth];

    /* UPDATE CALENDAR INFO */ 
    var habitTitle = document.getElementById("addHabitButton");
    addHabitButton.onclick = function () {

        //ask  question & save answer to "habits"
        let habits = prompt("What's your habit?", addHabitButton.innerHTML);
        if(habits.length == 0 ) { // if they didnt type anything
            addHabitButton.innerHTML = "Click to set your habit";
        }else{ //update the habit to show what they typed
            //addHabitButton.innerHTML = habits;
        }
    }

    /* SET TOTAL DAYS */
    var daysInTheMonthList = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    var daysInThisMonth = daysInTheMonthList[currentMonth];

    var daysCompleted = 0;
    var totalDays = document.getElementById("totalDays");

    /* SET CALENDAR DAYS */
    var dayCount = 1;
    var rowCount = 0;
    var startDay = new Date(currentYear, currentMonth, 1).getDay();
    

    var days = document.getElementsByClassName("day");

    for (var i=0; i < days.length; i++) {
        var day = days[rowCount].getElementsByClassName("day");
        for (var j=0; j < day.length; j++) {
            if (calendarCell < startDay) {
                days[j].innerHTML = "";
                days[j].style.backgroundColor = "white";
            }
            else if (dayCount <= daysInThisMonth) {
                days[j].innerHTML = dayCount;
                days[j].id = "day" + dayCount;

                if (dayCount === currentDate) {
                    days[j].style.border = "2px solid black";
                }

                dayCount++;
            }
            else {
                days[j].innerHTML = "";
                days[j].style.backgroundColor = "white";
            }

            calendarCell++;
        }
    }

    function highlightCurrentDay() {
        const today = new Date();
        const currentDayOfMonth = today.getDate();
        const dayElementId = "day-${currentDayOfMonth}";
        const todayElement = document.getElementById(dayElementId);
        if (todayElement) {
            todayElement.classList.add("is-today");
        }
    }

    window.onload = highlightCurrentDay;