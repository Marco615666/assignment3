/********* create variables *********/
// useful variables might be: the cost per day, the number of days selected, and elements on the screen that will be clicked or will need to be modified.
// Do any of these variables need to be initialized when the page is loaded?
// When do they need to be reset or updated?

let dailyrate = 35;
let daycounter = 0;

const mondaybutton = document.getElementById("monday");
const tuesdaybutton = document.getElementById("tuesday");
const wednesdaybutton = document.getElementById("wednesday");
const thursdaybutton = document.getElementById("thursday");
const fridaybutton = document.getElementById("friday");

const fullbutton = document.getElementById("full");
const halfbutton = document.getElementById("half");
const clearbutton = document.getElementById("clear-button");
const calculatedcost = document.getElementById("calculated-cost");

/********* colour change days of week *********/
// when the day buttons are clicked, we will apply the "clicked" class to that element, and update any other relevant variables. Then, we can recalculate the total cost.
// added challenge: don't update the dayCounter if the same day is clicked more than once. hint: .classList.contains() might be helpful here!

function selectday(dayElement) {
  if (!dayElement.classList.contains("clicked")) {
    dayElement.classList.add("clicked");
    daycounter++;
    calculate();
  }
}

mondaybutton.addEventListener("click", function () {
  selectday(mondaybutton);
});
tuesdaybutton.addEventListener("click", function () {
  selectday(tuesdaybutton);
});
wednesdaybutton.addEventListener("click", function () {
  selectday(wednesdaybutton);
});
thursdaybutton.addEventListener("click", function () {
  selectday(thursdaybutton);
});
fridaybutton.addEventListener("click", function () {
  selectday(fridaybutton);
});

/********* clear days *********/
// when the clear-button is clicked, the "clicked" class is removed from all days, any other relevant variables are reset, and the calculated cost is set to 0.

function cleardays() {
  mondaybutton.classList.remove("clicked");
  tuesdaybutton.classList.remove("clicked");
  wednesdaybutton.classList.remove("clicked");
  thursdaybutton.classList.remove("clicked");
  fridaybutton.classList.remove("clicked");

  daycounter = 0;
  calculate();
}

clearbutton.addEventListener("click", cleardays);

/********* change rate *********/
// when the half-day button is clicked, set the daily rate to $20, add the "clicked" class to the "half" element, remove it from the "full" element, and recalculate the total cost.

// when the full-day button is clicked, the daily rate is set back to $35, the clicked class is added to "full" and removed from "half", and the total cost is recalculated.

function sethalfday() {
  dailyrate = 20;
  halfbutton.classList.add("clicked");
  fullbutton.classList.remove("clicked");
  calculate();
}

halfbutton.addEventListener("click", sethalfday);

function setfullday() {
  dailyrate = 35;
  fullbutton.classList.add("clicked");
  halfbutton.classList.remove("clicked");
  calculate();
}

fullbutton.addEventListener("click", setfullday);

/********* calculate *********/
// when a calculation is needed, set the innerHTML of the calculated-cost element to the appropriate value

function calculate() {
  let totalCost = dailyrate * daycounter;
  calculatedcost.innerHTML = totalCost;
}
