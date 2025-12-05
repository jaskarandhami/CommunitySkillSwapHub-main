/* ============================================================
   PAGE SWITCHING (SPA NAVIGATION)
============================================================ */
function showPage(pageId) {
    document.querySelectorAll(".page").forEach(sec => sec.style.display = "none");
    document.getElementById(pageId).style.display = "block";

    // Refresh Explore or AI Tools when visiting those pages
    if (pageId === "explore") renderResources();
    if (pageId === "aiTools") renderAITools();
    if (pageId === "profile") loadProfile();

    window.scrollTo({ top: 0, behavior: "smooth" });
}

/* ============================================================
   RESOURCES STORAGE
============================================================ */
let resources = JSON.parse(localStorage.getItem("resources")) || [];

function saveResources() {
    localStorage.setItem("resources", JSON.stringify(resources));
}

/* ============================================================
   ADD RESOURCE
============================================================ */
function addResource() {
    let title = document.getElementById("resTitle").value.trim();
    let link = document.getElementById("resLink").value.trim();
    let desc = document.getElementById("resDesc").value.trim();
    let cat = document.getElementById("resCategory").value.trim();

    if (!title || !link || !desc || !cat) {
        alert("Please fill all fields");
        return;
    }

    resources.push({
        title,
        link,
        desc,
        cat,
        time: Date.now()
    });

    saveResources();
    alert("Resource added successfully!");

    document.getElementById("resTitle").value = "";
    document.getElementById("resLink").value = "";
    document.getElementById("resDesc").value = "";
    document.getElementById("resCategory").value = "";
}

/* ============================================================
   EXPLORE FILTERS + SORTING
============================================================ */
let currentExploreFilter = "all";

function filterExplore(category) {
    currentExploreFilter = category;

    document.querySelectorAll(".explore-filter-btn").forEach(btn =>
        btn.classList.remove("active")
    );
    event.target.classList.add("active");

    renderResources();
}

function renderResources() {
    let container = document.getElementById("resourceContainer");
    if (!container) return;

    let search = document.getElementById("searchInput").value.toLowerCase();
    let sortType = document.getElementById("sortSelect").value;

    let filtered = resources.filter(r =>
        (currentExploreFilter === "all" || r.cat === currentExploreFilter) &&
        (r.title.toLowerCase().includes(search) || r.desc.toLowerCase().includes(search))
    );

    // Sorting logic
    if (sortType === "az") filtered.sort((a, b) => a.title.localeCompare(b.title));
    if (sortType === "za") filtered.sort((a, b) => b.title.localeCompare(a.title));
    if (sortType === "category") filtered.sort((a, b) => a.cat.localeCompare(b.cat));
    if (sortType === "newest") filtered.sort((a, b) => b.time - a.time);

    container.innerHTML = "";

    filtered.forEach(r => {
        let card = document.createElement("div");
        card.className = "card glass fade-in";

        card.innerHTML = `
            <h3>${r.title}</h3>
            <p>${r.desc}</p>
            <p><strong>Category:</strong> ${r.cat}</p>
            <a href="${r.link}" target="_blank">
                <button class="primary-btn">Open</button>
            </a>
        `;

        container.appendChild(card);
    });
}

/* ============================================================
   AI TOOLS (10 ONLY)
============================================================ */
const aiToolsData = [
    { name: "ChatGPT", desc: "AI chat & coding assistant", link: "https://chat.openai.com" },
    { name: "Midjourney", desc: "AI image generator", link: "https://midjourney.com" },
    { name: "Leonardo AI", desc: "High-quality AI art generator", link: "https://leonardo.ai" },
    { name: "RunwayML", desc: "AI video creator", link: "https://runwayml.com" },
    { name: "Suno AI", desc: "Create AI music with vocals", link: "https://suno.com" },
    { name: "ElevenLabs", desc: "AI voice cloning tool", link: "https://elevenlabs.io" },
    { name: "GitHub Copilot", desc: "AI coding helper", link: "https://github.com/features/copilot" },
    { name: "Canva AI", desc: "Design using AI tools", link: "https://canva.com" },
    { name: "ChatPDF", desc: "Turn PDFs into chatbots", link: "https://chatpdf.com" },
    { name: "Tome AI", desc: "AI presentation creator", link: "https://tome.app" }
];

function renderAITools() {
    let container = document.getElementById("aiToolsContainer");
    if (!container) return;

    container.innerHTML = "";

    aiToolsData.forEach(tool => {
        let card = document.createElement("div");
        card.className = "card ai-card glass fade-in";

        card.innerHTML = `
            <h3>${tool.name}</h3>
            <p>${tool.desc}</p>
            <a href="${tool.link}" target="_blank">
                <button class="primary-btn">Try Now</button>
            </a>
        `;

        container.appendChild(card);
    });
}

/* ============================================================
   PROFILE DATA LOADER
============================================================ */
function loadProfile() {
    let box = document.getElementById("profileBox");
    if (!box) return;

    let user = JSON.parse(localStorage.getItem("userAccount"));

    if (!user) {
        box.innerHTML = `
            <p>No profile found.</p>
            <p>Please <a href="login.html" style="color:#ffd6ff;">log in</a>.</p>
        `;
        return;
    }

    box.innerHTML = `
        <h3>${user.name}</h3>
        <p><strong>Email:</strong> ${user.email}</p>
        <p><strong>Skills:</strong> ${user.skills}</p>
        <p><strong>Joined:</strong> ${new Date(user.joined).toLocaleDateString()}</p>
    `;
}

/* ============================================================
   AUTO INITIALIZE CONTENT
============================================================ */
document.addEventListener("DOMContentLoaded", () => {updateAuthNav();

    renderResources();
    renderAITools();
    loadProfile();
});

/* OPTIONAL: CLEAR ALL LOCALSTORAGE */
function clearAll() {
    if (confirm("This will delete all saved data. Continue?")) {
        localStorage.removeItem("resources");
        localStorage.removeItem("userAccount");
        location.reload();
    }
}
/* ============================================================
   LOGOUT SYSTEM
============================================================ */
function logoutUser() {
    localStorage.removeItem("userAccount");
    alert("Logged out successfully!");
    showPage("home");
    updateAuthNav();
}
function updateAuthNav() {
    let user = JSON.parse(localStorage.getItem("userAccount"));

    let loginBtn = document.getElementById("loginNav");
    let logoutBtn = document.getElementById("logoutNav");

    if (user) {
        loginBtn.style.display = "none";
        logoutBtn.style.display = "block";
    } else {
        loginBtn.style.display = "block";
        logoutBtn.style.display = "none";
    }
}
