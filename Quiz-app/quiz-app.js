const quizQuestions = [
    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Tech Modern Language",
            "Hyperlink Text Management Language",
            "Home Tool Markup Language"
        ],
        answer: "Hyper Text Markup Language"
    },

    {
        question: "Which language is used to style web pages?",
        options: [
            "HTML",
            "CSS",
            "JavaScript",
            "Python"
        ],
        answer: "CSS"
    },

    {
        question: "Which language is used to make websites interactive?",
        options: [
            "HTML",
            "CSS",
            "JavaScript",
            "SQL"
        ],
        answer: "JavaScript"
    },

    {
        question: "Which keyword is used to declare a variable in JavaScript?",
        options: [
            "var",
            "variable",
            "int",
            "declare"
        ],
        answer: "var"
    },

    {
        question: "Which method is used to add an element at the end of an array?",
        options: [
            "push()",
            "pop()",
            "shift()",
            "unshift()"
        ],
        answer: "push()"
    },

    {
        question: "Which method removes the last element from an array?",
        options: [
            "push()",
            "pop()",
            "shift()",
            "slice()"
        ],
        answer: "pop()"
    },

    {
        question: "What does DOM stand for?",
        options: [
            "Document Object Model",
            "Data Object Management",
            "Document Oriented Method",
            "Digital Object Model"
        ],
        answer: "Document Object Model"
    },

    {
        question: "Which symbol is used for comments in JavaScript?",
        options: [
            "//",
            "##",
            "<!-- -->",
            "**"
        ],
        answer: "//"
    },

    {
        question: "Which function is used to print something in the console?",
        options: [
            "console.log()",
            "print()",
            "log.console()",
            "display()"
        ],
        answer: "console.log()"
    },

    {
        question: "Which data type stores true or false values?",
        options: [
            "String",
            "Number",
            "Boolean",
            "Array"
        ],
        answer: "Boolean"
    }
];



// BUTTONS ELEMENTS

const startBtn = document.querySelector(".start-quiz");
const playAgainBtn = document.querySelector(".play-agian-btn");
const goHomeBtn = document.querySelector(".go-home-btn");

// DIV ELEMEMTS
const introContainerEl = document.querySelector('.intro-hero-container')
const quizGeneratorEl = document.querySelector('.quiz-generator-section')
const resultContainerEl = document.querySelector('.result-section-container')


// ELEMENTS 
const questionCountEl = document.querySelector('.counting-question')
const countDownTimeEl = document.querySelector('.countDownTimer')
const countScoreEl = document.querySelector('.score-counting')
const countStreakEl = document.querySelector('.streak-counting')
const questionEl = document.querySelector('.question')
const answerUl = document.querySelector('.answers')
const result = document.querySelector('.result')
const bestScore = document.querySelector('.best-score-value')
const numberOfRounds = document.querySelector('.number0fRound')


let currentIndex = 0;
let question = 1;
let score = 0;
let timeCount = 15;
let timeInterval = null;
let answered = false;
let bestScoreValue = parseInt(localStorage.getItem('quizBestScore')) || 0;
let numberOfRoundsValue = parseInt(localStorage.getItem('noOfRound')) || 0

let shuffleQuestions = [...quizQuestions]



numberOfRounds.textContent = numberOfRoundsValue
bestScore.textContent = bestScoreValue





startBtn.addEventListener('click', startTheRound)

playAgainBtn.addEventListener('click',()=>{
    playAgain()
})

goHomeBtn.addEventListener('click',()=>{
    clearInterval(timeInterval)
    currentIndex = 0;
    question = 1;
    questionCountEl.textContent = question
    score = 0;
    countScoreEl.textContent = score
    
    answered = false;
    bestScore.textContent = bestScoreValue
    numberOfRounds.textContent = numberOfRoundsValue

    introContainerEl.classList.remove('hidden')
    quizGeneratorEl.classList.add('hidden')
    resultContainerEl.classList.add('hidden')
})




function startTheRound(){
    introContainerEl.classList.add('hidden')
    quizGeneratorEl.classList.remove('hidden')
    resultContainerEl.classList.add('hidden')
    shufflingTheQuestions()
    showQuestions()

}



function showQuestions(){
    answered = false
    questionEl.textContent = shuffleQuestions[currentIndex].question;
    showAnswer()
    countDownTimeFun()
}

function showAnswer(){
    answerUl.innerHTML = '';

    shuffleQuestions[currentIndex].options.forEach(options => {
        let li = document.createElement('li')
        li.textContent = options;
        li.addEventListener('click', ()=> selection(options , li))
        answerUl.appendChild(li)
    });
}

function countDownTimeFun(){
    clearInterval(timeInterval)
    timeCount = 15;
    countDownTimeEl.textContent = timeCount

    timeInterval = setInterval(()=>{
        timeCount --;
        countDownTimeEl.textContent = timeCount;

        if(timeCount === 0){
            clearInterval(timeInterval)
            goToNextQuestion()
            
        }
  
            
    },1000)
}

function goToNextQuestion(){
    question++
    currentIndex++;
    if(currentIndex < shuffleQuestions.length){
        questionCountEl.textContent = question;
        showQuestions()
    }
    else{
        
        results()

    }
}
function selection(selectedAnser,clickedLi){
    if(answered) return;
    answered = true
    clearInterval(timeInterval)

    if(selectedAnser === shuffleQuestions[currentIndex].answer){
        score++;
        clickedLi.style.cssText = "color : green; border-color: green"
        
    }else{
        clickedLi.style.cssText = "color : red; border-color: red"

    }
    countScoreEl.textContent = score;

    setTimeout(goToNextQuestion, 2000);
}
function results(){
        clearInterval(timeInterval)
        introContainerEl.classList.add('hidden')
        quizGeneratorEl.classList.add('hidden')
        resultContainerEl.classList.remove('hidden')

        numberOfRoundsValue++;
        localStorage.setItem('noOfRound',numberOfRoundsValue)

        numberOfRounds.textContent = numberOfRoundsValue

        result.textContent = score;

        if(score > bestScoreValue){
            bestScoreValue = score
            localStorage.setItem('quizBestScore',bestScoreValue)
        }
        bestScore.textContent = bestScoreValue

        
}


function playAgain(){
    clearInterval(timeInterval)
    currentIndex = 0
    score = 0
    result.textContent = score
    countScoreEl.textContent = score
    question = 1;

    questionCountEl.textContent = question
    introContainerEl.classList.add('hidden')
    resultContainerEl.classList.add('hidden')
    startTheRound()
}

function shufflingTheQuestions(){
    shuffleQuestions.sort(()=> Math.random() - 0.5)

}
