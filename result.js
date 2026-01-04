const params = new URLSearchParams(window.location.search);
const score = params.get("score");
const total = params.get("total");

if(score === null || total === null){
    document.getElementById("scoreText").innerText = "No result found!";
}
else{
    document.getElementById("scoreText").innerText = `You scored ${score} out of ${total}`;
}
