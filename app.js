const form = document.getElementById("searchForm");
const input = document.getElementById("searchInput");
const resultDiv = document.getElementById("result");
const errorMessage = document.getElementById("errorMessage");
const savedWordsList = document.getElementById("savedWords");

let savedWords = [];

form.addEventListener("submit", (e) => {
    e.preventDefault();
    let word = input.value.trim();

    if (word === "") {
        displayError("Please enter a word.");
        return;
    }

    fetchWord(word);
});

function fetchWord(word) {
    fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`)
        .then(res => res.json())
        .then(data => {
            if (data.title === "No Definitions Found") {
                displayError("Word not found. Try again.");
                return;
            }

            displayWord(data[0]);
        })
        .catch(() => displayError("Network error. Try again later."));
}

function displayWord(wordData) {
    errorMessage.textContent = "";

    const { word, phonetic, phonetics, meanings } = wordData;

    const audio = phonetics[0]?.audio || "";
    const meaning = meanings[0];
    const definition = meaning.definitions[0];

    resultDiv.innerHTML = `
        <h2>${word}</h2>
        <p><strong>Phonetic:</strong> ${phonetic || "N/A"}</p>
        <button onclick="playSound('${audio}')">▶ Play Sound</button>

        <p><strong>Part of Speech:</strong> ${meaning.partOfSpeech}</p>
        <p><strong>Definition:</strong> ${definition.definition}</p>
        <p><strong>Example:</strong> ${definition.example || "No example available"}</p>

        <p><strong>Synonyms:</strong> ${definition.synonyms?.join(", ") || "None"}</p>

        <button onclick="saveWord('${word}')">Save Word ⭐</button>
    `;
}

function playSound(audioUrl) {
    if (!audioUrl) {
        alert("No audio available.");
        return;
    }
    const audio = new Audio(audioUrl);
    audio.play();
}

function displayError(msg) {
    errorMessage.textContent = msg;
    resultDiv.innerHTML = "";
}

function saveWord(word) {
    if (!savedWords.includes(word)) {
        savedWords.push(word);

        const li = document.createElement("li");
        li.textContent = word;
        li.classList.add("saved");
        savedWordsList.appendChild(li);
    }
}
