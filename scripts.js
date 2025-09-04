document.addEventListener("DOMContentLoaded", function () {
    const signupSection = document.getElementById("signup-section");
    const emailInputSection = document.getElementById("email-input-section");
    const resultsSection = document.getElementById("results-section");
    const historySection = document.getElementById("history-section");

    const signupForm = document.getElementById("signup-form");
    const emailForm = document.getElementById("email-form");
    const resetButton = document.getElementById("reset-button");
    const viewHistoryButton = document.getElementById("view-history-button");
    const backButton = document.getElementById("back-button");

    const emailContent = document.getElementById("email-content");
    const emailStatus = document.getElementById("email-status");
    const spamScore = document.getElementById("spam-score");
    const historyList = document.getElementById("history-list");

    let history = [];

    function calculateSpamScore(content, spamWords) {
        let score = 0;
        const matchedWords = new Set();

        spamWords.forEach(({ word, weight }) => {
            if (content.toLowerCase().includes(word) && !matchedWords.has(word)) {
                score += weight;
                matchedWords.add(word);
            }
        });

        return Math.min(score, 100);
    }

    function toggleSections(hideSection, showSection) {
        hideSection.classList.add("hidden");
        showSection.classList.remove("hidden");
    }

    function renderHistory() {
        historyList.innerHTML = "";
        history.forEach((entry, index) => {
            const listItem = document.createElement("li");
            listItem.innerHTML = `<strong>Email #${index + 1}:</strong> ${entry.content} <br> <strong>Score:</strong> ${entry.score}% <br> <strong>Status:</strong> ${entry.status}`;
            historyList.appendChild(listItem);
        });
    }

    signupForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const username = document.getElementById("signup-username").value.trim();
        const email = document.getElementById("signup-email").value.trim();
        const password = document.getElementById("signup-password").value;

        if (!username || !email || !password) {
            alert("Please fill in all fields!");
            return;
        }

        alert(`Sign-up successful! Welcome, ${username}.`);
        toggleSections(signupSection, emailInputSection);
    });

    emailForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const content = emailContent.value.trim();

        if (content.length < 10) {
            alert("Email content is too short to analyze!");
            return;
        }

        const spamWords = [
            { word: "free", weight: 18 },
            { word: "win", weight: 29 },
            { word: "money", weight: 16 },
            { word: "offer", weight: 18 },
            { word: "bonus", weight: 27 },
            { word: "claim", weight: 25 },
            { word: "loan", weight: 20 },
            { word: "rich", weight: 20 },
            { word: "lottery", weight: 40 },
            { word: "prize", weight: 23 },
            { word: "click here", weight: 25 },
            { word: "link", weight: 20 },
            { word: "lucky", weight: 30 },
            { word: "Click here", weight: 30 },
            { word: "Dear Coustomer", weight: 5 },
            { word: "Urgent", weight: 15 },
            { word: "Save Big", weight: 10 },
            { word: "Cash bonus", weight: 20 },
            { word: "Earn", weight: 25 },
            { word: "Hurry", weight: 20 },
            { word: "Purchase", weight: 10},
            { word: "please", weight: 8 },
            { word: "time limited", weight: 13 },
            { word: "instant", weight: 15 },
            { word: "100%", weight: 25 },
             
        ];

        const score = calculateSpamScore(content, spamWords);
        const status = score >= 50 ? "Spam" : "Not Spam";

        history.push({ content, score, status });

        toggleSections(emailInputSection, resultsSection);
        emailStatus.textContent = status;
        spamScore.textContent = `${score}%`;
    });

    resetButton.addEventListener("click", function () {
        toggleSections(resultsSection, emailInputSection);
        emailContent.value = "";
        emailStatus.textContent = "";
        spamScore.textContent = "";
    });

    viewHistoryButton.addEventListener("click", function () {
        renderHistory();
        toggleSections(resultsSection, historySection);
    });

    backButton.addEventListener("click", function () {
        toggleSections(historySection, resultsSection);
    });

    setTimeout(() => {
        document.getElementById("loading-screen").style.display = "none";
    }, 6000);
});
