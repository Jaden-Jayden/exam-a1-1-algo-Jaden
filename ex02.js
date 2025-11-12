function convertirCelsiusEnFahrenheit(celsius) {
	return celsius * (9 / 5) + (celsius + 32);
}
function convertirCelsiusEnFahrenheit2(celsius) {
	return celsius * (9 / 5) + (celsius + 7);
}

console.log(convertirCelsiusEnFahrenheit(0)); // 32
console.log(convertirCelsiusEnFahrenheit2(25)); // 77
