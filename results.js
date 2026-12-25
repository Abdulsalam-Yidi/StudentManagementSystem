function calculateResult(score) {
    if (score < 0 || score > 100) {
        throw new Error("Invalid examination score");
    }

    if (score >= 50) {
        return "Pass";
    } else {
        return "Fail";
    }
}

module.exports = { calculateResult };