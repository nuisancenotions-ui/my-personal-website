const projects = {
    illustrations: [
        {
            title: "Commission Photobooth",
            image:"assets/illustrations/comission.png",
            description: "I haven't gotten my money for this one actually...",
            link: ""
        },
        {
            title: "Gatekeeper of Souls",
            image: "assets/illustrations/ghosts.png",
            description: "Concept art for my Grim Reaper characters!",
            link: ""
        },
        {
            title: "Happy Birthday Justin",
            image: "assets/illustrations/birthday.png",
            description: "I sent this to him a day too early. Birthday art for a friend.",
            link: ""
        },
        {
            title: "Secret Santa Exchange",
            image: "assets/illustrations/secretsanta.png",
            description: "A secret santa exchange with my group of friends.",
            link: ""
        },
        {
            title: "Commission Cosplay Gala",
            image: "assets/illustrations/comission2.png",
            description: "A commission from the first one (still waiting...)",
            link: ""
        },
        {
            title: "Azul Ashengrotto",
            image: "assets/illustrations/azulashengrotto.png",
            description: "My favorite character from the franchise Twisted Wonderland!",
            link: ""
        },
        {
            title: "Mafuyu Redraw",
            image: "assets/illustrations/blend-s.jpg",
            description: "Mafuyu Hoshikawa from Blend-S, I redrew her from an old drawing I made.",
            link: ""
        },
        {
            title: "Player Teto",
            image: "assets/illustrations/player-teto.png",
            description: "A version of Teto from the music video 'PPPP'",
            link: ""
        },
        {
            title: "Deadplate Persona",
            image: "assets/illustrations/dppersona.png",
            description: "A version of myself in the game Deadplate",
            link: ""
        },
        {
            title: "FNAF 2 Background Study",
            image: "assets/illustrations/fnaf2-bg.png",
            description: "Freddy Fazbear location 2",
            link: ""
        },
        {
            title: "TWOGK Art",
            image: "assets/illustrations/twogk-art.png",
            description: "I loved this show so much!",
            link: ""
        },
        {
            title: "Bini Concept Art",
            image: "assets/illustrations/bini-character-concept.jpg",
            description: "Concept art of one of my characters",
            link: ""
        },
    ],

    films: [
        {
            title: "EOS Script",
            image: "assets/film/eos.png",
            pdf: "assets/film/eos.pdf",
            type: "pdf",
            description: "Film script."
        },
        {
            title: "PSD Script",
            image: "assets/film/psd.png",
            pdf: "assets/film/psd.pdf",
            type: "pdf",
            description: "Film script."
        },
        {
            title: "TT Script",
            image: "assets/film/tt.png",
            pdf: "assets/film/tt.pdf",
            type: "pdf",
            description: "Film script."
        },
        {
            title: "Commecial Script",
            image: "assets/film/com.png",
            pdf: "assets/film/com.pdf",
            type: "pdf",
            description: "Film script."
        },
        {title: "Cast & Crew Reveal",
            image: "",
            video: "assets/film/cast-crew.mp4",
            type: "video",
            description: "sob",
            link: ""
        },
        {title: "EOS Trailer",
            image: "",
            video: "assets/film/trailer.mp4",
            type: "video",
            description: "sob",
            link: ""
        },
        {title: "EOS Trailer",
            image: "",
            video: "assets/film/scene13-15.mp4",
            type: "video",
            description: "sob",
            link: ""
        },
    ],
    animations: [ 
        {
            title: "Butchers Vanity",
            image: "assets/animations/butchers-vanity.png",
            video: "assets/animations/butchers-vanityw.mp4",
            type: "video",
            description: "Hor hor hor hor hor",
            link: ""
        },
        {
            title: "Run Rabbit",
            image: "assets/animations/run-rabbit.png",
            video: "assets/animations/run-rabbit.mp4",
            type: "video",
            description: "Elizabeth Afton Meme",
            link: ""
        },
        {
            title: "Zydrate Anatomy",
            image: "assets/animations/zydrate-anatomy.jpg",
            video: "assets/animations/zydrate-anatomy.mp4",
            type: "video",
            description: "Me when JavaScript",
            link: "https://youtu.be/gOyxSaOTMYY?si=Jc-Ry6XQ9Xmi0Mne"
        },
        {
            title: "Curses",
            image: "assets/animations/curses.png",
            video: "assets/animations/curses.mp4",
            type: "video",
            description: "FLOPPED.",
            link: "https://youtu.be/u1m6TyKrTLU?si=SeDr06f_t3oL3Y2I"
        }
    ],
    
    portfolio: [ 
        {
            title: "Portfolio",
            image: "assets/pop-wbg.png",
            pdf: "assets/illustrations/Low_Interweave Scholarship_Portfolio.pdf",
            type: "pdf",
            description: "An original screenplay project."
        },
        {
            title: "Animation Reel",
            image: "assets/reel.png",
            video: "assets/animations/animation-showreel.mp4",
            type: "video",
            description: "An animation reel I made not too long ago.",
            link: ""
        }
        ],

    schoolworks: [
        {
            title: "Commission Cosplay Gala",
            image: "assets/sw/jv.png",
            description: "",
            link: ""
        },
        {
            title: "Commission Cosplay Gala",
            image: "assets/sw/jvs.png",
            description: "",
            link: ""
        },
        {
            title: "Commission Cosplay Gala",
            image: "assets/sw/c.png",
            description: "",
            link: ""
        },
        {
            title: "Commission Cosplay Gala",
            image: "assets/sw/db.png",
            description: "",
            link: ""
        },
    ],
    other: []
};

const projectsPerPage = 4;

let currentCategory = "illustrations";
let currentPage = 1;
const categoryTitle = document.getElementById("category-title");

const gallery = document.getElementById("gallery");
const pageNumber = document.getElementById("page-number");
const previousButton = document.getElementById("previous-page");
const nextButton = document.getElementById("next-page");

const modal = document.getElementById("preview-modal");
const previewTitle = document.getElementById("preview-title");
const previewImage = document.getElementById("preview-image");
const previewVideo = document.getElementById("preview-video");
const previewPDF = document.getElementById("preview-pdf");
const previewDescription = document.getElementById("preview-description");
const previewLink = document.getElementById("preview-link");
const closePreviewButton = document.getElementById("preview-close");

const folderButtons = document.querySelectorAll(".folder-button");

folderButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        currentCategory = button.dataset.category;
        currentPage = 1;

        folderButtons.forEach(function(folder) {
            folder.classList.remove("active");
        });

        button.classList.add("active");
        displayProjects();
    });
});

function displayProjects() {
    gallery.innerHTML = "";
    categoryTitle.textContent = currentCategory;

    const categoryProjects = projects[currentCategory] || [];
    const totalPages = Math.max(1, Math.ceil(categoryProjects.length / projectsPerPage));
    const startIndex = (currentPage - 1) * projectsPerPage;
    const visibleProjects = categoryProjects.slice(startIndex, startIndex + projectsPerPage);

    visibleProjects.forEach(function(project) {
        const card = document.createElement("button");
        card.type = "button";
        card.className = "project-card";
        card.setAttribute("aria-label", "View " + project.title);

        const image = document.createElement("img");
        image.src = project.image;
        image.alt = project.title;

        image.addEventListener("error", function() {
            image.style.display = "none";
            card.classList.add("project-empty");
            card.textContent = "Image not found";
        });

        card.appendChild(image);
        card.addEventListener("click", function() {
            openPreview(project);
        });

        gallery.appendChild(card);
    });

    for (let i = visibleProjects.length; i < projectsPerPage; i++) {
        const emptySlot = document.createElement("div");
        emptySlot.className = "project-card project-empty";
        emptySlot.textContent = " ";
        gallery.appendChild(emptySlot);
    }

    pageNumber.textContent = currentPage + " / " + totalPages;
    previousButton.disabled = currentPage === 1;
    nextButton.disabled = currentPage === totalPages;
}

previousButton.addEventListener("click", function() {
    if (currentPage > 1) {
        currentPage--;
        displayProjects();
    }
});

nextButton.addEventListener("click", function() {
    const categoryProjects = projects[currentCategory] || [];
    const totalPages = Math.max(1, Math.ceil(categoryProjects.length / projectsPerPage));

    if (currentPage < totalPages) {
        currentPage++;
        displayProjects();
    }
});

function openPreview(project) {

    previewTitle.textContent = project.title;
    previewDescription.textContent = project.description || "";

    if (project.type === "video") {

        previewImage.style.display = "none";
        previewPDF.style.display = "none";

        previewVideo.style.display = "block";
        previewVideo.src = project.video;
        previewVideo.load();

    } else if (project.type === "pdf") {

    previewImage.style.display = "none";
    previewVideo.style.display = "none";
    previewVideo.pause();

    previewPDF.style.display = "block";
    previewPDF.src = project.pdf;

    } else {

        previewVideo.pause();
        previewVideo.removeAttribute("src");
        previewVideo.load();
        previewPDF.removeAttribute("src");

        previewVideo.style.display = "none";
        previewPDF.style.display = "none";

        previewImage.style.display = "block";
        previewImage.src = project.image;
        previewImage.alt = project.title;
    }

    if (project.link) {
        previewLink.href = project.link;
        previewLink.style.display = "inline";
    } else {
        previewLink.style.display = "none";
    }

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
}

function closePreview() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
}

closePreviewButton.addEventListener("click", closePreview);

modal.addEventListener("click", function(event) {
    if (event.target === modal) {
        closePreview();
    }
});

document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        closePreview();
    }
});

displayProjects();
