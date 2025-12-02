let flashcards = [
    { question: "What is HTML?", answer: "HTML is the structure of a webpage." },
    { question: "What is CSS?", answer: "CSS is used for styling webpages." },
    { question: "What is JavaScript?", answer: "JavaScript adds interactivity to websites." },
    { question: "What is a Variable?", answer: "A container for storing data values." },
    { question: "What is an Array?", answer: "A list of items stored in a single variable." },
    { question: "What is a Function?", answer: "A block of code designed to perform a task." },
    { question: "What is a Loop?", answer: "Repeats code until a condition is met." },
    { question: "What is DOM?", answer: "Document Object Model for website structure." },
    { question: "What is React?", answer: "A JavaScript library for building UI." },
    { question: "What is Bootstrap?", answer: "A CSS framework for responsive design." },
    { question: "What is Git?", answer: "Version control system to track code changes." },
    { question: "What is GitHub?", answer: "A platform to host and share code." },
    { question: "What is API?", answer: "A way for apps to talk to each other." },
    { question: "What is JSON?", answer: "A data format for storing and sharing data." },
    { question: "What is SQL?", answer: "A language to manage databases." },
    { question: "What is a Server?", answer: "A computer that provides data/services." },
    { question: "What is UI?", answer: "User Interface — how an app looks." },
    { question: "What is UX?", answer: "User Experience — how an app feels to use." },
    { question: "What is a Framework?", answer: "A ready-made structure to speed up coding." },
    { question: "What is Hosting?", answer: "Publishing your website online." }
];

let index = 0;
let showingAnswer = false;

// Display Flashcard
function showCard() {
    let card = flashcards[index];
    document.getElementById("cardText").innerText = showingAnswer ? card.answer : card.question;
}

// Show Answer
function showAnswer() {
    showingAnswer = !showingAnswer;
    showCard();
}

// Next Card
function nextCard() {
    index = (index + 1) % flashcards.length;
    showingAnswer = false;
    showCard();
}

// Previous Card
function prevCard() {
    index = (index - 1 + flashcards.length) % flashcards.length;
    showingAnswer = false;
    showCard();
}

// Add Flashcard
function addFlashcard() {
    let q = document.getElementById("newQuestion").value;
    let a = document.getElementById("newAnswer").value;

    if (q === "" || a === "") {
        alert("Please fill both fields.");
        return;
    }

    flashcards.push({ question: q, answer: a });
    document.getElementById("newQuestion").value = "";
    document.getElementById("newAnswer").value = "";

    alert("Flashcard Added!");
}

// Edit Current Card
function editCard() {
    let q = prompt("Enter new question:", flashcards[index].question);
    let a = prompt("Enter new answer:", flashcards[index].answer);

    if (q && a) {
        flashcards[index].question = q;
        flashcards[index].answer = a;
        showingAnswer = false;
        showCard();
        alert("Card Updated!");
    }
}

// Delete Current Card
function deleteCard() {
    if (flashcards.length === 1) {
        alert("At least 1 card required.");
        return;
    }

    flashcards.splice(index, 1);
    index = 0;
    showingAnswer = false;
    showCard();
}
showCard();
