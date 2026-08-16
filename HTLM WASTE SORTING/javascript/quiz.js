let currentQuestion = 0;
let score = 0;

let questions = [
    {
        image: "banana.jfif",
        question: "Where should this waste go?",
        answer: ["bio"]
    },
    {
        image: "plastic.jfif",
        question: "Where should this waste go?",
        answer: ["recycle", "nonbio"]
    },
    {
        image: "plasticbag.webp",
        question: "Where should this waste go?",
        answer: ["nonbio"]
    },
    {
        image: "paper.jpg",
        question: "Where should this waste go?",
        answer: ["recycle"]
    },
    {
        image: "glasswaste.webp",
        question: "Where should this waste go?",
        answer: ["recycle", "nonbio"]
    }
];


function showQuestion(){

    document.getElementById("questionImage").src =
    questions[currentQuestion].image;


    document.getElementById("question").innerHTML =
    questions[currentQuestion].question;

}



function checkAnswer(answer){

    let correctAnswers = questions[currentQuestion].answer;


    // Disable all buttons
    document.getElementById("bio").disabled = true;
    document.getElementById("nonbio").disabled = true;
    document.getElementById("recycle").disabled = true;



    // Check if selected answer is inside correct answers
    if(correctAnswers.includes(answer)){


        score++;


        document.getElementById(answer).classList.add("correct");


    }else{


        document.getElementById(answer).classList.add("wrong");


        // Show all correct answers
        correctAnswers.forEach(function(correct){

            document.getElementById(correct).classList.add("correct");

        });

    }



    setTimeout(function(){


        // Remove colors
        document.getElementById("bio")
        .classList.remove("correct","wrong");


        document.getElementById("nonbio")
        .classList.remove("correct","wrong");


        document.getElementById("recycle")
        .classList.remove("correct","wrong");



        // Enable buttons again
        document.getElementById("bio").disabled = false;
        document.getElementById("nonbio").disabled = false;
        document.getElementById("recycle").disabled = false;



        currentQuestion++;



        if(currentQuestion < questions.length){

            showQuestion();

        }else{

            showResult();

        }



    },1000);


}




function showResult(){

    let feedback = "";


    if(score == 5){

        feedback = "🌟 Excellent! You got a perfect score!";

    }

    else if(score == 4){

        feedback = "😊 Very Good! You only missed one question.";

    }

    else if(score == 3){

        feedback = "👍 Good Job! Keep practicing.";

    }

    else if(score == 2){

        feedback = "🙂 Fair. Review the waste categories and try again.";

    }

    else{

        feedback = "📚 Keep Practicing! You can do better next time.";

    }



    document.getElementById("quiz").innerHTML = `

        <h2>🎉 Quiz Finished!</h2>

        <h3>Your Score: ${score} / ${questions.length}</h3>

        <p>${feedback}</p>

        <button class="btn" onclick="location.reload()">
            Try Again
        </button>

    `;


}



showQuestion();