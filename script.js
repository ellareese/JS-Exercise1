let id = prompt("Are you wearing your school ID?(yes or no)");
let answer = id.toLowerCase();

if (answer=="yes") {
    document.getElementById("ID").innerHTML="Welcome to the Event!!";
}
else {
    document.getElementById("ID").innerHTML="Please show your ID.";
}

var askStu = prompt("Are you a student? (yes or no)");
var askSen = prompt("Are you a senior citizen? (yes or no)");

var ansStu = askStu.toLowerCase();
var ansStu = askSen.toLowerCase();

if (ansStu == "yes" || ansSen == "yes"){
    document.getElementById("fare").innerHTML="You will get a discounted fare!";
}
else{
    document.getElementById("fare").innerHTML="You will pay the regular fare.";
}

var quizScore = prompt("What was your score in the quiz?");
var quizScoreNum = Number(quizScore);

if (quizScoreNum >= 90 && quizScoreNum <= 100) {
    document.getElementById("quiz").innerHTML="Quiz Feedback: Excellent!!";
}
else if (quizScoreNum >= 75 && quizScoreNum <= 89) {
    document.getElementById("quiz").innerHTML="Quiz Feedback: Good Job!";
}
else if (quizScoreNum >= 60 && quizScoreNum <= 74) {
    document.getElementById("quiz").innerHTML="Quiz Feedback: You Passed.";
}
else if (quizScoreNum < 60 && quizScoreNum >= 0) {
    document.getElementById("quiz").innerHTML="Quiz Feedback: YOU NEED TO REVIEW!";
}
else {
    document.getElementById("quiz").innerHTML="Your score is invalid. Please try again.";
}

var askPromo = prompt("What promo would you like to choose? (A, B, or C)");
var choice = askPromo.toUpperCase();

switch(choice) {
    case "A":
        document.getElementById("promo").innerHTML="1GB for 1 day.";
        break;

    case "B":
        document.getElementById("promo").innerHTML="5GB for 7 days.";
        break;

    case "C":
        document.getElementById("promo").innerHTML="10GB for 30 days.";
        break;

    default:
        document.getElementById("promo").innerHTML="Invalid choice. Please choose again from promos A, B, or C.";
}

var askName = prompt("Enter your Full name ");
var fname = askName.toUpperCase();
vowels = 0;

for (let i = 0; i < fname.length; i++){
    let letter = fname[i];

    if (letter === "a" || letter === "e" || letter === "i" || letter === "o" || letter === "u"){
        vowel++;
    }
}

document.getElementById("fullName").innerHTML="Your name has " + vowels + " vowels.";