
import { db } from "./firebase-config.js";

import {
    collection,
    getDocs
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";


// Create poetry card

function createPoetryCard(item) {

    const card = document.createElement("article");
    card.className = "poetry-card";

    const icon = document.createElement("span");
    icon.className = "card-icon";
    icon.textContent = "❖";

    const heading = document.createElement("h3");
    heading.textContent = item.title || "AREEZ Poetry";

    const preview = document.createElement("p");
    preview.textContent = (item.text || "").split("\n")[0];

    const button = document.createElement("button");
    button.textContent = "مکمل پڑھیں";

    const fullText = document.createElement("div");
    fullText.className = "full-text";
    fullText.textContent = item.text || "";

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


// Show latest poetry in featured section

function displayFeaturedPoetry(item) {

    const featured = document.getElementById("featuredPoetry");

    if (!featured || !item) return;

    featured.innerHTML = "";

    const heading = document.createElement("h3");
    heading.textContent = item.title || "AREEZ Poetry";
    featured.appendChild(heading);

    const lines = (item.text || "").split("\n");

    lines.forEach(function (line) {
        const paragraph = document.createElement("p");
        paragraph.textContent = line || "\u00A0";
        featured.appendChild(paragraph);
    });
}


// Load poetry from Firebase

async function displayPoetry() {

    const categories = {
        ghazal: document.getElementById("ghazalList"),
        sad: document.getElementById("sadList"),
        love: document.getElementById("loveList")
    };

    Object.values(categories).forEach(function (container) {
        if (container) {
            container.innerHTML = "";
        }
    });

    try {

        const snapshot = await getDocs(collection(db, "poetry"));

        const poetry = [];

        snapshot.forEach(function (document) {
            poetry.push(document.data());
        });

        // Latest poetry first

        poetry.sort(function (a, b) {
            const dateA = a.createdAt?.seconds || 0;
            const dateB = b.createdAt?.seconds || 0;
            return dateB - dateA;
        });

        // Show latest poetry in middle section

        if (poetry.length > 0) {
            displayFeaturedPoetry(poetry[0]);
        }

        // Show poetry in their categories

        poetry.forEach(function (item) {

            const category = (item.category || "").toLowerCase();

            let container = null;

            if (category.includes("ghazal")) {
                container = categories.ghazal;
            }
            else if (category.includes("sad")) {
                container = categories.sad;
            }
            else if (category.includes("love")) {
                container = categories.love;
            }

            if (container) {
                container.appendChild(createPoetryCard(item));
            }

        });

    } catch (error) {

        console.error("Firebase Poetry Error:", error);

        alert("شاعری لوڈ نہیں ہو سکی۔ براہ کرم دوبارہ کوشش کریں۔");

    }
}


// Load poetry when website opens

document.addEventListener("DOMContentLoaded", function () {
    displayPoetry();
});
