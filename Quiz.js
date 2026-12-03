function getMonthName(monthNumber) {
const months = [
"January", "February", "March", "April",
"May", "June", "July", "August",
"September", "October", "November", "December"
];

if (!Number.isInteger(monthNumber) || monthNumber < 1 || monthNumber > 12) {
return "Invalid Month";
}

return months[monthNumber - 1];
}

// Examples:
console.log(getMonthName(1)); // "January"
console.log(getMonthName(12)); // "December"
console.log(getMonthName(0)); // "Invalid month"
console.log(getMonthName(13)); // "Invalid month"
console.log(getMonthName("5")); // "Invalid month"
module.exports = getMonthName; 