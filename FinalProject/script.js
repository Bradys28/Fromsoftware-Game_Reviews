function showRating() {
    let game = document.getElementById("game").value;
    let score = document.getElementById("score").value;
    let review = document.getElementById("review").value;

    document.getElementById("result").textContent = game + ": " + score + "/10 - " + review;
}
