// src/app.js
let score = 0;
let words = [];
let selectedWords = [];

document.addEventListener('DOMContentLoaded', () => {
    const startButton = document.getElementById('start-button');
    startButton.addEventListener('click', startGame);
});

function startGame() {
    score = 0;
    selectedWords = [];
    document.getElementById('score').innerText = `Score: ${score}`;
    loadWords();
}

function loadWords() {
    fetch('words.json')
        .then(response => response.json())
        .then(data => {
            words = data;
            displayWords();
        });
}

function displayWords() {
    const wordPairDiv = document.getElementById('word-pair');
    wordPairDiv.innerHTML = '';
    words.forEach((word, index) => {
        const button = document.createElement('button');
        button.innerText = `${word.english} / ${word.hungarian}`;
        button.classList.add('word-button');
        button.addEventListener('click', () => selectWord(button, word));
        wordPairDiv.appendChild(button);
    });
}

function selectWord(button, word) {
    if (!selectedWords.includes(word)) {
        selectedWords.push(word);
        button.style.backgroundColor = 'green';
        score++;
        document.getElementById('score').innerText = `Score: ${score}`;
    }
}