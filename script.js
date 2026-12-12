
// MY LITTLE SPACE 🌷

// 1. Storage functions
function getData(key) {
    return JSON.parse(localStorage.getItem(key) || "[]");
}

function saveData(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
}

// 2. Display today's date
document.getElementById("today").textContent =
    new Date().toLocaleDateString("en-IN", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    });

// 3. Navigation
const navButtons = document.querySelectorAll(".nav-btn");
const views = document.querySelectorAll(".view");

navButtons.forEach(button => {
    button.addEventListener("click", () => {
        navButtons.forEach(btn => btn.classList.remove("active"));
        views.forEach(view => view.classList.remove("active"));

        button.classList.add("active");
        document.getElementById(button.dataset.view).classList.add("active");
    });
});

// 4. Create a saved card safely
function createCard(title, content, date, onDelete) {
    const card = document.createElement("article");
    card.className = "saved-card";

    const heading = document.createElement("h3");
    heading.textContent = title;

    const preview = document.createElement("p");
    preview.textContent =
        content.length > 80
            ? content.substring(0, 80) + "..."
            : content;

    const dateText = document.createElement("small");
    dateText.textContent = date;

    const viewButton = document.createElement("button");
    viewButton.textContent = "View Details";

    viewButton.addEventListener("click", () => {
        alert(
            title + "\n\n" +
            content + "\n\n" +
            "Date: " + date
        );
    });

    const deleteButton = document.createElement("button");
    deleteButton.className = "delete-btn";
    deleteButton.textContent = "Delete";
    deleteButton.addEventListener("click", onDelete);

    card.append(
        heading,
        preview,
        dateText,
        viewButton,
        deleteButton
    );

    return card;
}

// 5. Daily Planner
let tasks = getData("mls_tasks");

function renderTasks() {
    const list = document.getElementById("task-list");
    list.replaceChildren();

    tasks.forEach((task, index) => {
        const li = document.createElement("li");
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.done;

        checkbox.addEventListener("change", () => {
            task.done = checkbox.checked;
            saveData("mls_tasks", tasks);
            renderTasks();
        });

        const span = document.createElement("span");
        span.textContent = " " + task.text;
        span.style.textDecoration = task.done ? "line-through" : "none";

        const remove = document.createElement("button");
        remove.className = "delete-btn";
        remove.textContent = "Delete";

        remove.addEventListener("click", () => {
            tasks.splice(index, 1);
            saveData("mls_tasks", tasks);
            renderTasks();
        });

        li.append(checkbox, span, remove);
        list.appendChild(li);
    });

    document.getElementById("task-count").textContent = tasks.length;
}

document.getElementById("task-form").addEventListener("submit", event => {
    event.preventDefault();

    const input = document.getElementById("task-input");
    tasks.push({ text: input.value, done: false });

    saveData("mls_tasks", tasks);
    input.value = "";
    renderTasks();
});

// 6. Digital Diary
let diaries = getData("mls_diaries");

function renderDiaries() {
    const list = document.getElementById("diary-list");
    list.replaceChildren();

    diaries.forEach((entry, index) => {
        list.appendChild(createCard(
            entry.title,
            entry.text,
            entry.date,
            () => {
                diaries.splice(index, 1);
                saveData("mls_diaries", diaries);
                renderDiaries();
            }
        ));
    });

    document.getElementById("diary-count").textContent = diaries.length;
}

document.getElementById("diary-form").addEventListener("submit", event => {
    event.preventDefault();

    diaries.unshift({
        title: document.getElementById("diary-title").value,
        text: document.getElementById("diary-text").value,
        date: new Date().toLocaleDateString()
    });

    saveData("mls_diaries", diaries);
    event.target.reset();
    renderDiaries();
});

// 7. Habit Tracker
const habitChecks = document.querySelectorAll(".habit-check");
const habitDate = new Date().toLocaleDateString("en-CA");
const habitKey = "mls_habits_" + habitDate;

const savedHabits = JSON.parse(localStorage.getItem(habitKey) || "[]");

habitChecks.forEach((checkbox, index) => {
    checkbox.checked = !!savedHabits[index];

    checkbox.addEventListener("change", updateHabits);
});

function updateHabits() {
    const values = Array.from(habitChecks).map(box => box.checked);

    localStorage.setItem(habitKey, JSON.stringify(values));

    const completed = values.filter(Boolean).length;

    document.getElementById("habit-progress").textContent =
        completed + " / " + habitChecks.length + " habits completed";
}

updateHabits();

// 8. Coding Tracker
let codingLogs = getData("mls_coding");

function renderCoding() {
    const list = document.getElementById("coding-list");
    list.replaceChildren();

    codingLogs.forEach((entry, index) => {
        list.appendChild(createCard(
            entry.topic,
            entry.notes,
            entry.date,
            () => {
                codingLogs.splice(index, 1);
                saveData("mls_coding", codingLogs);
                renderCoding();
            }
        ));
    });

    document.getElementById("coding-count").textContent = codingLogs.length;
}

document.getElementById("coding-form").addEventListener("submit", event => {
    event.preventDefault();

    codingLogs.unshift({
        topic: document.getElementById("coding-topic").value,
        notes: document.getElementById("coding-notes").value,
        date: new Date().toLocaleDateString()
    });

    saveData("mls_coding", codingLogs);
    event.target.reset();
    renderCoding();
});

// 9. Goals
let goals = getData("mls_goals");

function renderGoals() {
    const list = document.getElementById("goal-list");
    list.replaceChildren();

    goals.forEach((goal, index) => {
        const li = document.createElement("li");
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = goal.done;

        checkbox.addEventListener("change", () => {
            goal.done = checkbox.checked;
            saveData("mls_goals", goals);
        });

        const span = document.createElement("span");
        span.textContent = " " + goal.text;
        span.style.textDecoration = goal.done ? "line-through" : "none";

        const remove = document.createElement("button");
        remove.className = "delete-btn";
        remove.textContent = "Delete";

        remove.addEventListener("click", () => {
            goals.splice(index, 1);
            saveData("mls_goals", goals);
            renderGoals();
        });

        li.append(checkbox, span, remove);
        list.appendChild(li);
    });

    document.getElementById("goal-count").textContent = goals.length;
}

document.getElementById("goal-form").addEventListener("submit", event => {
    event.preventDefault();

    goals.push({
        text: document.getElementById("goal-input").value,
        done: false
    });

    saveData("mls_goals", goals);
    event.target.reset();
    renderGoals();
});

// 10. Weekend Recap
let recaps = getData("mls_recaps");

function renderRecaps() {
    const list = document.getElementById("recap-list");
    list.replaceChildren();

    recaps.forEach((entry, index) => {
        const content =
            "Best moment: " + entry.moment +
            "\nMovies/K-dramas: " + entry.movies +
            "\nFavourite songs: " + entry.songs +
            "\nWhat I learned: " + entry.learned +
            "\nWhat made me happy: " + entry.happy +
            "\nWeekend rating: " + entry.rating;

        list.appendChild(createCard(
            "My Weekend 🌷",
            content,
            entry.date,
            () => {
                recaps.splice(index, 1);
                saveData("mls_recaps", recaps);
                renderRecaps();
            }
        ));
    });
}

document.getElementById("recap-form").addEventListener("submit", event => {
    event.preventDefault();

    recaps.unshift({
        moment: document.getElementById("best-moment").value,
        movies: document.getElementById("movies").value,
        songs: document.getElementById("songs").value,
        learned: document.getElementById("learned").value,
        happy: document.getElementById("happy").value,
        rating: document.getElementById("rating").value,
        date: new Date().toLocaleDateString()
    });

    saveData("mls_recaps", recaps);
    event.target.reset();
    renderRecaps();
});

// 11. Load saved information
renderTasks();
renderDiaries();
renderCoding();
renderGoals();
renderRecaps();

// 12. PHOTO MEMORIES - IndexedDB

let photoDB;
let photoURLs = [];

function openPhotoDatabase() {
    return new Promise((resolve, reject) => {
        const request = indexedDB.open("MyLittleSpacePhotos", 1);

        request.onupgradeneeded = () => {
            const db = request.result;

            if (!db.objectStoreNames.contains("photos")) {
                db.createObjectStore("photos", {
                    keyPath: "id",
                    autoIncrement: true
                });
            }
        };

        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
    });
}

function getPhotos() {
    return new Promise((resolve, reject) => {
        const transaction = photoDB.transaction("photos", "readonly");
        const request = transaction.objectStore("photos").getAll();

        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
    });
}

function addPhoto(photo) {
    return new Promise((resolve, reject) => {
        const transaction = photoDB.transaction("photos", "readwrite");

        transaction.objectStore("photos").add(photo);

        transaction.oncomplete = resolve;
        transaction.onerror = () => reject(transaction.error);
    });
}

function deletePhoto(id) {
    return new Promise((resolve, reject) => {
        const transaction = photoDB.transaction("photos", "readwrite");

        transaction.objectStore("photos").delete(id);

        transaction.oncomplete = resolve;
        transaction.onerror = () => reject(transaction.error);
    });
}

async function renderPhotos() {
    const gallery = document.getElementById("photo-gallery");

    photoURLs.forEach(url => URL.revokeObjectURL(url));
    photoURLs = [];

    gallery.replaceChildren();

    const photos = await getPhotos();

    photos.reverse().forEach(photo => {
        const card = document.createElement("div");
        card.className = "photo-card";

        const img = document.createElement("img");
        const url = URL.createObjectURL(photo.image);

        photoURLs.push(url);
        img.src = url;
        img.alt = photo.caption || "My memory";

        const caption = document.createElement("p");
        caption.textContent = photo.caption || "A little memory ♡";

        const date = document.createElement("small");
        date.textContent = photo.date;

        const remove = document.createElement("button");
        remove.className = "delete-btn";
        remove.textContent = "Delete";

        remove.addEventListener("click", async () => {
            await deletePhoto(photo.id);
            await renderPhotos();
        });

        card.append(img, caption, date, remove);
        gallery.appendChild(card);
    });
}

async function initializePhotos() {
    try {
        photoDB = await openPhotoDatabase();
        await renderPhotos();

        document.getElementById("photo-form")
            .addEventListener("submit", async event => {

                event.preventDefault();

                const file = document.getElementById("photo-file").files[0];
                const caption = document.getElementById("photo-caption").value;

                if (!file) return;

                if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
                    alert("Please select a JPG, PNG or WebP image.");
                    return;
                }

                if (file.size > 3 * 1024 * 1024) {
                    alert("Please choose a photo smaller than 3 MB.");
                    return;
                }

                try {
                    await addPhoto({
                        image: file,
                        caption: caption,
                        date: new Date().toLocaleDateString()
                    });

                    event.target.reset();
                    await renderPhotos();

                    alert("Your photo was saved! ♡");
                } catch (error) {
                    alert("Could not save the photo. Please check browser storage.");
                    console.error(error);
                }
            });

    } catch (error) {
        console.error("Photo storage error:", error);
        alert("Photo storage could not be opened in this browser.");
    }
}

initializePhotos();
