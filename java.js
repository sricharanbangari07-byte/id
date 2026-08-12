const photoInput = document.getElementById("photoInput");
const uploadBtn = document.getElementById("uploadBtn");
const dropZone = document.getElementById("dropZone");

const intro = document.getElementById("intro");
const formScreen = document.getElementById("formScreen");
const loadingScreen = document.getElementById("loadingScreen");
const resultScreen = document.getElementById("resultScreen");

const previewImage = document.getElementById("previewImage");
const cardImage = document.getElementById("cardImage");

const nameInput = document.getElementById("nameInput");
const roleInput = document.getElementById("roleInput");

const generateBtn = document.getElementById("generateBtn");

const cardName = document.getElementById("cardName");
const cardRole = document.getElementById("cardRole");
const builderTitle = document.getElementById("builderTitle");

const progressBar = document.getElementById("progressBar");

let selectedImage = null;


/* -----------------------------
   UPLOAD
----------------------------- */

uploadBtn.addEventListener("click", () => {
    photoInput.click();
});

dropZone.addEventListener("click", (e) => {

    if (
        e.target !== uploadBtn &&
        !e.target.closest("button")
    ) {
        photoInput.click();
    }

});

photoInput.addEventListener("change", (e) => {

    const file = e.target.files[0];

    if (!file) return;

    handlePhoto(file);

});


/* -----------------------------
   DRAG & DROP
----------------------------- */

dropZone.addEventListener("dragover", (e) => {

    e.preventDefault();

    dropZone.classList.add("dragover");

});

dropZone.addEventListener("dragleave", () => {

    dropZone.classList.remove("dragover");

});

dropZone.addEventListener("drop", (e) => {

    e.preventDefault();

    dropZone.classList.remove("dragover");

    const file = e.dataTransfer.files[0];

    if (!file) return;

    handlePhoto(file);

});


/* -----------------------------
   IMAGE HANDLER
----------------------------- */

function handlePhoto(file) {

    if (!file.type.startsWith("image/")) {

        alert("Please upload an image.");

        return;
    }

    const reader = new FileReader();

    reader.onload = function(event) {

        selectedImage = event.target.result;

        previewImage.src = selectedImage;

        intro.classList.add("hidden");

        formScreen.classList.remove("hidden");

    };

    reader.readAsDataURL(file);

}


/* -----------------------------
   BUILDER TITLES
----------------------------- */

const titles = {

    "AI / ML": [
        "THE NEURAL NOMAD",
        "THE MODEL MAKER",
        "THE DATA ALCHEMIST",
        "THE ALGORITHM ARCHITECT",
        "THE MACHINE MIND"
    ],

    "WEB": [
        "THE PIXEL ARCHITECT",
        "THE WEB WIZARD",
        "THE FRONTEND FORGER",
        "THE INTERNET BUILDER"
    ],

    "CYBER": [
        "THE DIGITAL GHOST",
        "THE CYBER PHANTOM",
        "THE FIREWALL BREAKER",
        "THE ZERO-DAY HUNTER"
    ],

    "IOT": [
        "THE CIRCUIT RANGER",
        "THE CONNECTIVITY BUILDER",
        "THE SENSOR SORCERER"
    ],

    "BLOCKCHAIN": [
        "THE CHAIN FORGER",
        "THE BLOCK ARCHITECT",
        "THE DECENTRALIZED BUILDER"
    ],

    "DESIGN": [
        "THE PIXEL ALCHEMIST",
        "THE VISUAL ENGINEER",
        "THE INTERFACE ARTIST"
    ],

    "FULLSTACK": [
        "THE STACK OVERLORD",
        "THE CODE ARCHITECT",
        "THE FULLSTACK NOMAD"
    ],

    "STUDENT": [
        "THE NEXT-GEN BUILDER",
        "THE FUTURE MAKER",
        "THE CURIOUS BUILDER",
        "THE PROTOTYPE PIRATE"
    ]

};


/* -----------------------------
   RANDOM STATS
----------------------------- */

function randomStat(min = 70, max = 99) {

    return Math.floor(
        Math.random() * (max - min + 1)
    ) + min;

}


/* -----------------------------
   GENERATE
----------------------------- */

generateBtn.addEventListener("click", () => {

    const name =
        nameInput.value.trim() || "MYSTERY BUILDER";

    const role =
        roleInput.value;

    cardName.textContent =
        name.toUpperCase();

    cardRole.textContent =
        role;

    cardImage.src =
        selectedImage;


    const roleKey =
        getRoleKey(role);

    const possibleTitles =
        titles[roleKey];

    const randomTitle =
        possibleTitles[
            Math.floor(
                Math.random() *
                possibleTitles.length
            )
        ];

    builderTitle.textContent =
        randomTitle;


    setStat(
        "creativity",
        "creativityValue",
        randomStat(80, 99)
    );

    setStat(
        "speed",
        "speedValue",
        randomStat(75, 99)
    );

    setStat(
        "chaos",
        "chaosValue",
        randomStat(60, 96)
    );

    setStat(
        "coffee",
        "coffeeValue",
        randomStat(80, 100)
    );


    formScreen.classList.add("hidden");

    loadingScreen.classList.remove("hidden");

    runScanner();

});


function getRoleKey(role) {

    if (role === "AI / ML")
        return "AI / ML";

    if (role === "Web Development")
        return "WEB";

    if (role === "Cybersecurity")
        return "CYBER";

    if (role === "IoT")
        return "IOT";

    if (role === "Blockchain")
        return "BLOCKCHAIN";

    if (role === "Design")
        return "DESIGN";

    if (role === "Full Stack")
        return "FULLSTACK";

    return "STUDENT";

}


/* -----------------------------
   STATS
----------------------------- */

function setStat(
    barId,
    valueId,
    value
) {

    document.getElementById(barId)
        .style.width = value + "%";

    document.getElementById(valueId)
        .textContent = value;

}


/* -----------------------------
   SCANNER ANIMATION
----------------------------- */

function runScanner() {

    let progress = 0;

    progressBar.style.width = "0%";

    const interval = setInterval(() => {

        progress += 10;

        progressBar.style.width =
            progress + "%";

        if (progress >= 100) {

            clearInterval(interval);

            setTimeout(() => {

                loadingScreen.classList.add("hidden");

                resultScreen.classList.remove("hidden");

                window.scrollTo({
                    top: 0,
                    behavior: "smooth"
                });

            }, 300);

        }

    }, 80);

}


/* -----------------------------
   DOWNLOAD
----------------------------- */

document
    .getElementById("downloadBtn")
    .addEventListener("click", async () => {

        const card =
            document.getElementById("idCard");

        const canvas =
            await html2canvas(card, {

                scale: 3,

                backgroundColor: "#0d0d0d",

                useCORS: true

            });


        canvas.toBlob((blob) => {

            const url =
                URL.createObjectURL(blob);

            const a =
                document.createElement("a");

            a.href = url;

            a.download =
                "HH-Goa-2026-Builder-ID.png";

            document.body.appendChild(a);

            a.click();

            a.remove();

            URL.revokeObjectURL(url);

        }, "image/png");

    });


/* -----------------------------
   SHARE TO X
----------------------------- */

document
    .getElementById("shareBtn")
    .addEventListener("click", () => {

        const name =
            nameInput.value.trim() ||
            "builder";

        const title =
            builderTitle.textContent;

        const text =
`I just generated my HH Goa 2026 Builder ID 🚀

I'm ${name} — ${title}.

See you in Goa. 🌴

#FrameInGoa #HHGoa2026`;

        const url =
            "https://twitter.com/intent/tweet?text=" +
            encodeURIComponent(text);

        window.open(
            url,
            "_blank",
            "noopener,noreferrer"
        );

    });


/* -----------------------------
   CREATE ANOTHER
----------------------------- */

document
    .getElementById("againBtn")
    .addEventListener("click", () => {

        selectedImage = null;

        photoInput.value = "";

        nameInput.value = "";

        resultScreen.classList.add("hidden");

        intro.classList.remove("hidden");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });