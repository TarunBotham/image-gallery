// ================= DATA =================
const artworks = [
    { 
        title:"Pavitra Paapi", 
        desc:"A reflection on contradictions where purity and imperfection coexist. The piece explores identity and the many versions of ourselves that the world never sees.", 
        medium:"Digital Poster", 
        category:"Concept Art" 
    },
    { 
        title:"Golden Memories", 
        desc:"Fragments of friendship and nostalgia layered together to preserve moments that quietly become timeless.", 
        medium:"Photo Collage", 
        category:"Memory Study" 
    },
    { 
        title:"Lust", 
        desc:"Not merely about desire, but about the fragile space where affection, obsession, and imagination begin to overlap.", 
        medium:"Digital Typography", 
        category:"Poster Design" 
    },
    { 
        title:"Diet Coke", 
        desc:"A blend of contemporary pop culture with traditional Indian visual aesthetics and symbolism.", 
        medium:"Mixed Media", 
        category:"Pop Art" 
    },
    { 
        title:"After Tax", 
        desc:"An editorial interpretation of modern habits, routine, and the silent cost of everyday living.", 
        medium:"Digital Illustration", 
        category:"Editorial Art" 
    },
    { 
        title:"Dil", 
        desc:"Warm colours and vintage textures come together to celebrate emotion, memory, and human connection.", 
        medium:"Poster Art", 
        category:"Vintage Collection" 
    },
    { 
        title:"50 Paise", 
        desc:"A nostalgic tribute to forgotten places and the beauty hidden in ordinary landscapes.", 
        medium:"Illustration", 
        category:"Landscape Art" 
    },
    { 
        title:"Identity", 
        desc:"An exploration of the masks people wear and the hidden parts of ourselves that remain unseen.", 
        medium:"Concept Illustration", 
        category:"Portrait Art" 
    }
];

// ================= GET ELEMENTS =================
const allCards = Array.from(document.querySelectorAll(".card"));
const viewer = document.getElementById("viewer");
const viewerImg = document.getElementById("viewerImg");
const viewerTitle = document.getElementById("viewerTitle");
const viewerDesc = document.getElementById("viewerDesc");
const viewerMedium = document.getElementById("viewerMedium");
const viewerCategory = document.getElementById("viewerCategory");
const viewerThumbs = document.getElementById("viewerThumbs");
const closeViewer = document.getElementById("closeViewer");
const nextArt = document.getElementById("nextArt");
const prevArt = document.getElementById("prevArt");

// ================= STATE =================
let currentFilter = "all";
let visibleIndices = [];
let currentPos = 0;

// ================= FILTER LOGIC =================
function getVisibleIndices() {
    if (currentFilter === "all") {
        return allCards.map((_, i) => i);
    }
    return allCards
        .map((card, i) => card.dataset.category === currentFilter ? i : -1)
        .filter(i => i !== -1);
}

// ================= FILTER BUTTONS =================
document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        currentFilter = btn.dataset.filter;
        
        // Hide/show cards based on filter
        allCards.forEach(card => {
            const shouldHide = currentFilter !== "all" && card.dataset.category !== currentFilter;
            card.classList.toggle("hidden", shouldHide);
        });
    });
});

// ================= BUILD THUMBNAILS =================
function buildThumbnails() {
    viewerThumbs.innerHTML = "";
    visibleIndices.forEach((globalIndex, position) => {
        const thumb = document.createElement("div");
        thumb.className = "vthumb" + (position === currentPos ? " active" : "");
        
        const img = document.createElement("img");
        img.src = allCards[globalIndex].querySelector("img").src;
        
        thumb.appendChild(img);
        thumb.addEventListener("click", () => {
            currentPos = position;
            renderViewer();
        });
        
        viewerThumbs.appendChild(thumb);
    });
}

// ================= RENDER VIEWER =================
function renderViewer(fade = false) {
    const globalIndex = visibleIndices[currentPos];
    const artwork = artworks[globalIndex];
    const cardImg = allCards[globalIndex].querySelector("img");
    
    if (fade) {
        viewerImg.classList.add("fade");
        setTimeout(() => {
            viewerImg.src = cardImg.src;
            viewerImg.classList.remove("fade");
        }, 220);
    } else {
        viewerImg.src = cardImg.src;
    }
    
    viewerTitle.textContent = artwork.title;
    viewerDesc.textContent = artwork.desc;
    viewerMedium.textContent = artwork.medium;
    viewerCategory.textContent = artwork.category;
    
    // Update active thumbnail
    document.querySelectorAll(".vthumb").forEach((thumb, i) => {
        thumb.classList.toggle("active", i === currentPos);
    });
    
    // Scroll thumbnail into view
    const activeThumb = viewerThumbs.children[currentPos];
    if (activeThumb) {
        activeThumb.scrollIntoView({
            behavior: "smooth",
            block: "nearest",
            inline: "center"
        });
    }
}

// ================= OPEN ARTWORK =================
function openArtwork(globalIndex) {
    visibleIndices = getVisibleIndices();
    const posInVisible = visibleIndices.indexOf(globalIndex);
    currentPos = posInVisible !== -1 ? posInVisible : 0;
    
    buildThumbnails();
    renderViewer();
    
    viewer.style.display = "block";
    document.body.style.overflow = "hidden";
}

// ================= CARD CLICK =================
allCards.forEach((card, index) => {
    card.addEventListener("click", () => {
        openArtwork(index);
    });
});

// ================= CLOSE VIEWER =================
function closeArtwork() {
    viewer.style.display = "none";
    document.body.style.overflow = "auto";
}

closeViewer.addEventListener("click", closeArtwork);

// Click outside to close
viewer.addEventListener("click", function(e) {
    if (e.target === viewer) {
        closeArtwork();
    }
});

// ================= NAVIGATION =================
nextArt.addEventListener("click", () => {
    currentPos = (currentPos + 1) % visibleIndices.length;
    renderViewer(true);
    buildThumbnails();
});

prevArt.addEventListener("click", () => {
    currentPos = (currentPos - 1 + visibleIndices.length) % visibleIndices.length;
    renderViewer(true);
    buildThumbnails();
});

// ================= KEYBOARD CONTROLS =================
document.addEventListener("keydown", (e) => {
    if (viewer.style.display !== "block") return;
    
    if (e.key === "Escape") {
        closeArtwork();
    }
    if (e.key === "ArrowRight") {
        nextArt.click();
    }
    if (e.key === "ArrowLeft") {
        prevArt.click();
    }
});