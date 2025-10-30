// List of currency and their value
const changeList = [
  ["twenty",20],
  ["ten",10],
  ["five",5],
  ["one",1],
  ["quarters",0.25],
  ["dimes",0.10],
  ["nickels",0.05],
  ["pennies",0.01]
];

// Rounds given number to currency-appropriate 2-decimal equivalent
function rnd(num) {
    return Math.round(num*100)/100;
};

// Calculates change due, called by "calculate-change" button
function calculateChange() {
    const due = rnd(parseFloat(document.getElementById("amount-due").value.replace(",",".")));
    const received = rnd(parseFloat(document.getElementById("amount-received").value.replace(",",".")));
    // Check for illegal inputs
    if (!due || !received || due < 0 || received < 0) {
        alert("Please enter only numbers and decimals. Both fields are required. Negative numbers are not allowed.");
        return;
    };
    // Check payment is greater than total sale
    if (due > received) {
        const lack = due - received;
        alert("Additional Payment Required: Customer is short $"+lack+".");
        return;
    };
    const change = received - due;
    // document.getElementById("change-due").innerHTML = "$"+change;
    intervalID = setInterval(() => animateChangeDue(change),1); // Determines animation speed
    document.getElementById("dollars-output").innerHTML = Math.trunc(change);
    splitChange(change);
};

// Global variables used in animateChangeDue()
let intervalID;
let intervalCount = 0.00;
let end = false;

// Animates the total change due to the customer, increasing from $0.01 to the total. Called by calculateChange()
function animateChangeDue(change) {
    change = rnd(change);
    document.getElementById("change-due").innerHTML = "$"+rnd(intervalCount).toFixed(2);
    intervalCount = rnd(intervalCount + 0.03); // Determines animation increase qty (affects overall animation speed)
    // Reset variables & terminate function
    if (end === true) {
        intervalCount = 0;
        end = false;
        clearInterval(intervalID);
    };
    // Catches the increased count & sets termination condition
    if (intervalCount >= change) {
        intervalCount = change;
        end = true;
    };
};

// Calculates specific change in dollars and coinage, called by calculateChange()
function splitChange(change) {
    // Resets the currency animation
    document.getElementById("currency").classList.remove("active");
    document.getElementById("currency").classList.add("reset");
    // Defines currency qty & shows/hides elements if positive
    changeList.forEach(elem => {
        const billValue = elem[1];
        const billCount = Math.floor(change / billValue);
        const idOut = elem[0]+"-output";
        document.getElementById(idOut).innerHTML = billCount;
        change = rnd(change - billCount * billValue);
        const idHidden = elem[0]+"-col"
        if (billCount === 0) {
            document.getElementById(idHidden).classList.add("is-hidden");
        }
        if (billCount > 0) {
            document.getElementById(idHidden).classList.remove("is-hidden");
        };
    });
    // Activates currency animation
    void currency.offsetWidth;
    document.getElementById("currency").classList.remove("reset");
    document.getElementById("currency").classList.add("active");
};