function calculateScores(studentName, subject, ...scores) {
    let sum = 0

    for (let score of scores) {
        sum += score
    }

    let average = sum / scores.length
    let result

    if (average >= 90) {
        result = "Excellent"
    } else if (average >= 70) {
        result = "Good"
    } else {
        result = "Needs Improvement"
    }

    console.log(studentName, subject, sum, average, result)

    return result
}

calculateScores("Nika", "Math", 95, 90, 100)
calculateScores("Giorgi", "English", 80, 75, 85)
calculateScores("Ana", "History", 50, 60, 65)