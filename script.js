
// Open and close complete poetry

function showPoetry(button) {
    const text = button.nextElementSibling;

    if (text.style.display === "block") {
        text.style.display = "none";
        button.textContent = "مکمل پڑھیں";
    } else {
        text.style.display = "block";
        button.textContent = "بند کریں";
    }
}


// Save poetry in browser

function getSavedPoetry() {
    try {
        return JSON.parse(localStorage.getItem("areezPoetry")) || [];
    } catch (error) {
        return [];
    }
}


// Display a poetry card

function createPoetryCard(item) {

    const card = document.createElement("article");
    card.className = "poetry-card";

    const icon = document.createElement("span");
    icon.className = "card-icon";
    icon.textContent = "❖";

    const heading = document.createElement("h3");
    heading.textContent = item.title;

    const preview = document.createElement("p");
    preview.textContent = item.text.split("\n")[0];

    const button = document.createElement("button");
    button.textContent = "مکمل پڑھیں";

    const fullText = document.createElement("div");
    fullText.className = "full-text";
    fullText.textContent = item.text;

    button.addEventListener("click", function () {
        if (fullText.style.display === "block") {
            fullText.style.display = "none";
            button.textContent = "مکمل پڑھیں";
        } else {
            fullText.style.display = "block";
            button.textContent = "بند کریں";
        }
    });

    card.appendChild(icon);
    card.appendChild(heading);
    card.appendChild(preview);
    card.appendChild(button);
    card.appendChild(fullText);

    return card;
}


// Add poetry to website

function addPoetry() {

    const title = document.getElementById("poetryTitle").value.trim();
    const category = document.getElementById("poetryCategory").value;
    const text = document.getElementById("poetryText").value.trim();

    if (!title || !text) {
        alert("براہ کرم عنوان اور شاعری دونوں لکھیں۔");
        return;
    }

    const item = {
        title: title,
        category: category,
        text: text
    };

    const poetry = getSavedPoetry();

    poetry.push(item);

    try {
        localStorage.setItem("areezPoetry", JSON.stringify(poetry));
    } catch (error) {
        alert("شاعری محفوظ نہیں ہو سکی۔ براہ کرم دوبارہ کوشش کریں۔");
        return;
    }

    displayPoetry();

    document.getElementById("poetryTitle").value = "";
    document.getElementById("poetryText").value = "";

    alert("مبارک ہو! آپ کی شاعری ویب سائٹ پر شامل ہو گئی ہے۔");
}


// Show saved poetry

function displayPoetry() {

    const poetry = getSavedPoetry();

    const categories = {
        ghazal: document.getElementById("ghazalList"),
        sad: document.getElementById("sadList"),
        love: document.getElementById("loveList")
    };

    Object.values(categories).forEach(function (container) {
        container.innerHTML = "";
    });

    poetry.forEach(function (item) {

        const container = categories[item.category];

        if (container) {
            container.appendChild(createPoetryCard(item));
        }

    });
}


// Load saved poetry when website opens

document.addEventListener("DOMContentLoaded", function () {
    displayPoetry();
});
