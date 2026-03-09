tailwind.config = {
    theme: {
        extend: {
            colors: {
                "light-gray": "#000",
                seconds: "rgba(6, 252, 63, 1)",
                minutes: "rgba(252, 230, 0, 1)",
                hours: "rgba(253, 41, 112, 1)"
            },
            fontFamily: {
                body: ['Courier New', "Courier", "monospace"]
            }
        }
    }
};
// Selectors
const hourSpan = document.querySelector("#hour");
const minSpan = document.querySelector("#minutes");
const secSpan = document.querySelector("#seconds");
const amPMSpan = document.querySelector("#ampm"); // Add this selector for AM/PM indication
const hourDot = document.querySelector("#dot-hour");
const minDot = document.querySelector("#dot-minute");
const secDot = document.querySelector("#dot-second");
const hourContainer = hourDot.parentElement;
const minContainer = minDot.parentElement;
const secContainer = secDot.parentElement;

// main clock logic
setInterval(() => {
    const now = new Date();
    let hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();
    const period = hours >= 12 ? "PM" : "AM"; // Determine AM/PM

    // Convert hours to 12-hour format
    hours = hours % 12 || 12;

    // update time in document
    hourSpan.textContent = padWithZeroes(hours, 2); // Display hours in 12-hour format
    minSpan.textContent = padWithZeroes(minutes, 2);
    secSpan.textContent = padWithZeroes(seconds, 2);
    amPMSpan.textContent = period; // Display AM/PM indication

    // update bar fill
    hourContainer.style.setProperty("--p", `${(hours / 12) * 100}`); // Update based on 12-hour format
    minContainer.style.setProperty("--p", `${(minutes / 60) * 100}`);
    secContainer.style.setProperty("--p", `${(seconds / 60) * 100}`);

    // update dot location
    hourDot.style.transform = `rotate(${(hours * 360) / 12 + hours * 360}deg)`; // Update based on 12-hour format
    minDot.style.transform = `rotate(${(minutes * 360) / 60 + hours * 360}deg)`; // Update based on 12-hour format
    secDot.style.transform = `rotate(${(seconds * 360) / 60 + minutes * 360}deg)`;
}, 1000);

// utility functions
/**
 *
 * @param {number} number the number which you want to pad with zeroes to left
 * @param {number} length total length of number including zeroes
 * @returns {string}
 */
function padWithZeroes(number, length) {
    const zeroes = Array(length - number.toString().length)
        .fill("0")
        .join("");
    return zeroes + number.toString(); // concatenating zeroes to given number
}
