function gradeMe(grade) {

    grade = A2

	if (A2 > 0.75 < 0.99 )
        return A2
    if (A1 > 0.74 < 0.66)
        return A1
    if (EC > 0.65 < 0.33)
        return EC
    if (NA > 0.32 < 0)
        return NA

    

    
}

console.log(gradeMe(0.2)); // "NA:
console.log(gradeMe(0.75)); // "A2"
console.log(gradeMe(0.66)); // "A1"
console.log(gradeMe(0.33)); // "EC"