const starsContainer = document.getElementById("stars");

const starShapes = ["✦", "✧", "★", "☆", "·", "✦", "·", "✧"];

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
);

const starCount = window.innerWidth < 650 ? 45 : 95;

for (let i = 0; i < starCount; i++) {

    const star = document.createElement("span");

    star.className = "sky-star";

    star.textContent =
        starShapes[Math.floor(Math.random() * starShapes.length)];

    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";

    star.style.fontSize = Math.random() * 16 + 6 + "px";

    star.style.animationDuration =
        Math.random() * 4 + 2 + "s";

    star.style.animationDelay =
        Math.random() * -6 + "s";

    starsContainer.appendChild(star);
}

const clock = document.getElementById("clock");

function updateClock() {

    const now = new Date();

    clock.textContent = now.toLocaleTimeString("en-CA", {
        hour: "numeric",
        minute: "2-digit",
        hour12: true
    });
}

updateClock();

setInterval(updateClock, 1000);

const startButton = document.getElementById("start-button");
const startMenu = document.getElementById("start-menu");

function closeStartMenu() {

    startMenu.hidden = true;

    startButton.setAttribute("aria-expanded", "false");
}

startButton.addEventListener("click", function () {

    startMenu.hidden = !startMenu.hidden;

    startButton.setAttribute(
        "aria-expanded",
        String(!startMenu.hidden)
    );
});

document.addEventListener("click", function (event) {

    if (
        !startMenu.contains(event.target) &&
        !startButton.contains(event.target)
    ) {
        closeStartMenu();
    }
});

startMenu.querySelectorAll("a").forEach(function (link) {

    link.addEventListener("click", closeStartMenu);
});

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape" && !startMenu.hidden) {

        closeStartMenu();

        startButton.focus();
    }
});

const sparkleColours = [
    "#FFFFFF",
    "#F8C8DC",
    "#C9B6FF",
    "#BDEAFF",
    "#BDF5D5",
    "#D5A5EB"
];

let lastSparkle = 0;

document.addEventListener("pointermove", function (event) {

    if (event.pointerType !== "mouse" || reducedMotion.matches) {
        return;
    }

    const currentTime = performance.now();

    if (currentTime - lastSparkle < 45) {
        return;
    }

    lastSparkle = currentTime;

    const sparkle = document.createElement("span");

    sparkle.className = "cursor-sparkle";

    sparkle.setAttribute("aria-hidden", "true");

    const shapes = ["✦", "✧", "★", "⋆"];

    sparkle.textContent =
        shapes[Math.floor(Math.random() * shapes.length)];

    sparkle.style.left =
        event.clientX + Math.random() * 14 - 7 + "px";

    sparkle.style.top =
        event.clientY + Math.random() * 14 - 7 + "px";

    sparkle.style.fontSize =
        Math.random() * 16 + 9 + "px";

    sparkle.style.color =
        sparkleColours[
            Math.floor(Math.random() * sparkleColours.length)
        ];

    sparkle.style.textShadow = "0 0 7px white";

    document.body.appendChild(sparkle);

    setTimeout(function () {
        sparkle.remove();
    }, 800);
});
const idCard = document.getElementById("id-card");

idCard.addEventListener("pointermove", function (event) {

    if (event.pointerType !== "mouse" || reducedMotion.matches) {
        return;
    }

    const rect = idCard.getBoundingClientRect();

    const x = (event.clientX - rect.left) / rect.width;

    const y = (event.clientY - rect.top) / rect.height;

    const rotateX = (0.5 - y) * 22;

    const rotateY = (x - 0.5) * 22;

    idCard.style.transform =
        `rotate(-6deg) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.04)`;

    idCard.style.setProperty("--shine-x", `${x * 100}%`);

    idCard.style.setProperty("--shine-y", `${y * 100}%`);
});

idCard.addEventListener("pointerleave", function () {

    idCard.style.transform = "rotate(-6deg)";

    idCard.style.setProperty("--shine-x", "25%");

    idCard.style.setProperty("--shine-y", "20%");
});

const profileTabs = document.querySelectorAll(".profile-tab");

const profilePages = document.querySelectorAll(".profile-page");

profileTabs.forEach(function (tab) {

    tab.addEventListener("click", function () {

        profileTabs.forEach(function (button) {

            button.classList.remove("active-tab");

            button.setAttribute("aria-pressed", "false");
        });

        profilePages.forEach(function (page) {

            page.hidden = true;
        });

        tab.classList.add("active-tab");

        tab.setAttribute("aria-pressed", "true");

        document.getElementById(tab.dataset.tab).hidden = false;
    });
});

const profileWindow = document.getElementById("profile-window");

const aboutBody = document.getElementById("about-body");

const minimizeAbout = document.getElementById("minimize-about");

const maximizeAbout = document.getElementById("maximize-about");

const closeAbout = document.getElementById("close-about");

const restoreAbout = document.getElementById("restore-about");

function resetAboutSize() {

    profileWindow.classList.remove("maximized");

    maximizeAbout.textContent = "□";

    maximizeAbout.setAttribute(
        "aria-label",
        "Maximize window"
    );
}

minimizeAbout.addEventListener("click", function () {

    resetAboutSize();

    aboutBody.hidden = !aboutBody.hidden;

    minimizeAbout.textContent = aboutBody.hidden ? "+" : "−";

    minimizeAbout.setAttribute(
        "aria-label",
        aboutBody.hidden ? "Restore window" : "Minimize window"
    );
});

maximizeAbout.addEventListener("click", function () {

    aboutBody.hidden = false;

    minimizeAbout.textContent = "−";

    minimizeAbout.setAttribute("aria-label", "Minimize window");

    profileWindow.classList.toggle("maximized");

    const expanded = profileWindow.classList.contains("maximized");

    maximizeAbout.textContent = expanded ? "❐" : "□";

    maximizeAbout.setAttribute(
        "aria-label",
        expanded ? "Restore window size" : "Maximize window"
    );

    profileWindow.scrollTop = 0;
});

closeAbout.addEventListener("click", function () {

    resetAboutSize();

    profileWindow.hidden = true;

    restoreAbout.hidden = false;

    restoreAbout.focus();
});

restoreAbout.addEventListener("click", function () {

    profileWindow.hidden = false;

    aboutBody.hidden = false;

    restoreAbout.hidden = true;

    minimizeAbout.textContent = "−";

    minimizeAbout.setAttribute("aria-label", "Minimize window");

    minimizeAbout.focus();
});

document.addEventListener("keydown", function (event) {

    if (
        event.key === "Escape" &&
        profileWindow.classList.contains("maximized")
    ) {
        resetAboutSize();
    }
});
const projectData = {

    photobooth: {

        number: "01 / INTERACTIVE MEDIA",

        title: "Click & Tell",

        subtitle: "A vintage-inspired virtual photobooth.",

        filename: "click_and_tell.exe",

        image: "images/click-and-tell.png",

        live: "https://waniasidhu.github.io/click-and-tell/",

        github: "https://github.com/waniasidhu/click-and-tell",

        theme: "photobooth-theme",

        overview:
            "Click & Tell is a browser-based virtual photobooth inspired by vintage photography and early 2000s pop culture. I wanted to recreate the experience of stepping into a physical photobooth while giving users the freedom to personalize their photographs from any device.",

        technologies: [
            "HTML5",
            "CSS3",
            "JavaScript",
            "Canvas API",
            "MediaDevices API",
            "Web Share API",
            "Git",
            "GitHub Pages"
        ],

        features: [
            "Real-time webcam integration and live camera filters",
            "Automated four-frame photography with countdown timers",
            "Customizable photo strip colours and patterns",
            "Interactive sticker positioning and editing",
            "Personalized captions and optional date stamps",
            "High-resolution PNG exports and mobile sharing"
        ],

        technical:
            "The application uses the MediaDevices API to access the user's camera and the Canvas API to capture and combine individual photographs into a single photo strip. Coordinate transformations handle image positioning and mirroring, while pointer events allow users to interact with decorative elements across desktop and touchscreen devices. Image processing takes place locally within the browser.",

        challenge:
            "One technical challenge was maintaining consistent sticker positioning between the responsive editing interface and the exported image. Converting pointer coordinates into canvas coordinates allows decorative elements to retain their intended placement across different display sizes. Mobile sharing provides an additional way to save completed strips on supported devices."

    },

    warchive: {

        number: "02 / PERSONALIZATION SYSTEMS",

        title: "W'ARCHIVE",

        subtitle: "Personal style, archived.",

        filename: "warchive.exe",

        image: "images/warchive.png",

        live: "https://waniasidhu.github.io/warchive/",

        github: "https://github.com/waniasidhu/warchive",

        theme: "warchive-theme",

        overview:
            "W'ARCHIVE is a personal styling platform that brings together digital wardrobe management, style discovery and interactive outfit creation. Inspired by my interest in fashion, I wanted to explore how programming could translate individual preferences into personalized recommendations.",

        technologies: [
            "HTML5",
            "CSS3",
            "JavaScript",
            "IndexedDB",
            "Local Storage",
            "Canvas API",
            "Pointer Events",
            "PDF-Lib",
            "html2canvas",
            "GitHub Pages"
        ],

        features: [
            "A 25-question scenario-based style assessment",
            "Weighted aesthetic scoring and personalized style reports",
            "Digital wardrobe and wishlist management",
            "Occasion-based outfit recommendations",
            "Interactive outfit composition with resizing and rotation",
            "Wardrobe valuation and wear tracking",
            "Persistent saved collections and image storage",
            "Downloadable PNG and PDF reports"
        ],

        technical:
            "The assessment uses weighted scoring to evaluate user responses across multiple fashion aesthetics. A rule-based recommendation system considers occasion, clothing categories, colour coordination and user preferences when selecting outfits. IndexedDB stores uploaded images and wardrobe entries, while Local Storage maintains lightweight profile data and saved outfit configurations.",

        challenge:
            "A key challenge was managing image-based wardrobe data while keeping saved outfits editable. I used IndexedDB to store uploaded images and saved references to individual wardrobe items alongside their position, rotation and size. This allows users to reopen existing outfit compositions without storing a separate copy of every image."

    }

};

const projectGrid = document.getElementById("project-grid");

const projectCards = document.querySelectorAll(".project-card");

const gridView = document.getElementById("grid-view");

const listView = document.getElementById("list-view");

const projectSearch = document.getElementById("project-search");

const projectCount = document.getElementById("project-count");

const noProjects = document.getElementById("no-projects");

gridView.addEventListener("click", function () {

    projectGrid.classList.remove("list-mode");

    gridView.classList.add("active-view");

    listView.classList.remove("active-view");

    gridView.setAttribute("aria-pressed", "true");

    listView.setAttribute("aria-pressed", "false");
});

listView.addEventListener("click", function () {

    projectGrid.classList.add("list-mode");

    listView.classList.add("active-view");

    gridView.classList.remove("active-view");

    gridView.setAttribute("aria-pressed", "false");

    listView.setAttribute("aria-pressed", "true");
});

projectSearch.addEventListener("input", function () {

    const search = projectSearch.value.toLowerCase().trim();

    let visibleProjects = 0;

    projectCards.forEach(function (card) {

        const project = projectData[card.dataset.project];

        const searchText = [
            card.dataset.search,
            project.title,
            project.subtitle,
            ...project.technologies
        ].join(" ").toLowerCase();

        const matches = searchText.includes(search);

        card.hidden = !matches;

        if (matches) {
            visibleProjects++;
        }
    });

    projectCount.textContent =
        visibleProjects +
        (visibleProjects === 1 ? " project" : " projects");

    noProjects.hidden = visibleProjects !== 0;

    projectGrid.hidden = visibleProjects === 0;
});

const projectModal = document.getElementById("project-modal");

const closeProjectModal = document.getElementById("close-project-modal");

const expandProjectModal = document.getElementById("expand-project-modal");

function openProject(projectKey) {

    const project = projectData[projectKey];

    projectModal.classList.remove(
        "photobooth-theme",
        "warchive-theme",
        "wheelchair-theme",
        "eventplanner-theme",
        "large-modal"
    );

    projectModal.classList.add(project.theme);

    document.getElementById("project-window-name").textContent =
        project.filename;

    document.getElementById("modal-project-number").textContent =
        project.number;

    document.getElementById("modal-project-title").textContent =
        project.title;

    document.getElementById("modal-project-subtitle").textContent =
        project.subtitle;

    const previewImage =
        document.getElementById("modal-project-image");

    const previewBrowser =
        document.querySelector(".preview-browser");

    const projectLinks =
        document.querySelector(".project-links");

    const academicContribution =
        document.getElementById("academic-contribution");

    const oldVisual =
        previewBrowser.querySelector(".academic-visual");

    const oldCaption =
        previewBrowser.querySelector(".academic-caption");

    if (oldVisual) {
        oldVisual.remove();
    }

    if (oldCaption) {
        oldCaption.remove();
    }

    if (project.academic) {

        previewImage.hidden = true;

        projectLinks.hidden = true;

        academicContribution.hidden = false;

        document.getElementById("preview-address").textContent =
            "University of Guelph / Academic Projects";

        document.getElementById("modal-contribution").textContent =
            project.contribution;

        document.getElementById("academic-date").textContent =
            project.date;

        const source = document.querySelector(
            `.project-card[data-project="${projectKey}"] .engineering-preview`
        );

        const visual = document.createElement("div");

        visual.className = "academic-visual";

        visual.setAttribute("aria-hidden", "true");

        visual.appendChild(
            source.firstElementChild.cloneNode(true)
        );

        const caption = document.createElement("div");

        caption.className = "academic-caption";

        caption.textContent =
            projectKey === "wheelchair"
                ? "CONCEPT ILLUSTRATION · NOT TO SCALE"
                : "ILLUSTRATIVE CODE PREVIEW";

        previewBrowser.append(visual, caption);

    } else {

        previewImage.hidden = false;

        projectLinks.hidden = false;

        academicContribution.hidden = true;

        previewImage.src = project.image;

        previewImage.alt = project.title + " website preview";

        document.getElementById("preview-address").textContent =
            project.live;

        document.getElementById("live-project").href =
            project.live;

        document.getElementById("github-project").href =
            project.github;
    }

    document.getElementById("modal-overview").textContent =
        project.overview;

    document.getElementById("modal-technical").textContent =
        project.technical;

    document.getElementById("modal-challenge").textContent =
        project.challenge;

    const technologies =
        document.getElementById("modal-technologies");

    const features =
        document.getElementById("modal-features");

    technologies.replaceChildren();

    features.replaceChildren();

    project.technologies.forEach(function (technology) {

        const tag = document.createElement("span");

        tag.textContent = technology;

        technologies.appendChild(tag);
    });

    project.features.forEach(function (feature) {

        const item = document.createElement("li");

        item.textContent = feature;

        features.appendChild(item);
    });

    expandProjectModal.textContent = "□";

    expandProjectModal.setAttribute(
        "aria-label",
        "Maximize project"
    );

    projectModal.setAttribute(
        "aria-labelledby",
        "modal-project-title"
    );

    projectModal.showModal();

    projectModal.scrollTop = 0;

    document.body.style.overflow = "hidden";
}

projectCards.forEach(function (card) {

    card.addEventListener("click", function () {

        openProject(card.dataset.project);
    });
});

closeProjectModal.addEventListener("click", function () {

    projectModal.close();
});

projectModal.addEventListener("close", function () {

    document.body.style.overflow = "";

    projectModal.classList.remove("large-modal");
});

projectModal.addEventListener("click", function (event) {

    if (event.target !== projectModal) {
        return;
    }

    const rect = projectModal.getBoundingClientRect();

    const outside =
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom;

    if (outside) {
        projectModal.close();
    }
});

expandProjectModal.addEventListener("click", function () {

    const expanded =
        projectModal.classList.toggle("large-modal");

    expandProjectModal.textContent = expanded ? "❐" : "□";

    expandProjectModal.setAttribute(
        "aria-label",
        expanded ? "Restore project size" : "Maximize project"
    );
});

const explorerWindow = document.getElementById("explorer-window");

const explorerBody = document.getElementById("explorer-body");

const minimizeProjects = document.getElementById("minimize-projects");

const maximizeProjects = document.getElementById("maximize-projects");

const closeProjects = document.getElementById("close-projects");

const restoreProjects = document.getElementById("restore-projects");

function resetExplorer() {

    explorerWindow.classList.remove("expanded-explorer");

    maximizeProjects.textContent = "□";

    maximizeProjects.setAttribute(
        "aria-label",
        "Maximize projects"
    );
}

minimizeProjects.addEventListener("click", function () {

    resetExplorer();

    explorerBody.hidden = !explorerBody.hidden;

    minimizeProjects.textContent =
        explorerBody.hidden ? "+" : "−";

    minimizeProjects.setAttribute(
        "aria-label",
        explorerBody.hidden ? "Restore projects" : "Minimize projects"
    );
});

maximizeProjects.addEventListener("click", function () {

    explorerBody.hidden = false;

    minimizeProjects.textContent = "−";

    minimizeProjects.setAttribute("aria-label", "Minimize projects");

    const expanded =
        explorerWindow.classList.toggle("expanded-explorer");

    maximizeProjects.textContent = expanded ? "❐" : "□";

    maximizeProjects.setAttribute(
        "aria-label",
        expanded ? "Restore projects size" : "Maximize projects"
    );

    explorerWindow.scrollTop = 0;
});

closeProjects.addEventListener("click", function () {

    resetExplorer();

    explorerWindow.hidden = true;

    restoreProjects.hidden = false;

    restoreProjects.focus();
});

restoreProjects.addEventListener("click", function () {

    explorerWindow.hidden = false;

    explorerBody.hidden = false;

    restoreProjects.hidden = true;

    minimizeProjects.textContent = "−";

    minimizeProjects.setAttribute("aria-label", "Minimize projects");

    minimizeProjects.focus();
});

document.addEventListener("keydown", function (event) {

    if (
        event.key === "Escape" &&
        !projectModal.open &&
        explorerWindow.classList.contains("expanded-explorer")
    ) {
        resetExplorer();
    }
});
const technicalSkills = [

    {
        title: "Programming Languages",
        short: "Programming",
        description: "Languages I've explored through software development, engineering coursework and computational problem-solving.",

        skills: [

            {
                name: "C",
                icon: "C",
                description: "Used in university coursework to implement data structures, work with pointers, manage dynamic memory and develop programs in a Linux environment."
            },

            {
                name: "C++",
                icon: "C++",
                description: "Experience with programming fundamentals, structured problem-solving and object-oriented programming concepts."
            },

            {
                name: "Python",
                icon: "Py",
                description: "Experience with scripting, computational problem-solving and working with data."
            },

            {
                name: "Java",
                icon: "J",
                description: "Experience with object-oriented programming, classes, methods and fundamental software development concepts."
            },

            {
                name: "JavaScript",
                icon: "JS",
                description: "Applied across Click & Tell, W'ARCHIVE and WANIA.OS to develop interactive interfaces, manage application state and implement custom functionality."
            },

            {
                name: "SQL",
                icon: "SQL",
                description: "Experience with querying, filtering and organizing structured data using relational database concepts."
            },

            {
                name: "VHDL",
                icon: "HDL",
                description: "Applied in digital systems coursework to describe and simulate combinational and sequential logic circuits."
            }

        ]
    },

    {
        title: "Web Development",
        short: "Web Development",
        description: "Building responsive and interactive browser-based applications with an emphasis on functionality and visual design.",

        skills: [

            {
                name: "HTML5",
                icon: "</>",
                description: "Used to structure accessible web interfaces, interactive forms and multi-section applications."
            },

            {
                name: "CSS3",
                icon: "CSS",
                description: "Used to develop responsive layouts, custom animations, glass effects, gradients and interactive visual components."
            },

            {
                name: "Responsive Design",
                icon: "▣",
                description: "Applied CSS Grid, Flexbox and media queries to adapt web applications across desktop and mobile screen sizes."
            },

            {
                name: "DOM Manipulation",
                icon: "DOM",
                description: "Used JavaScript to dynamically update interface elements, process user input and manage application interactions."
            },

            {
                name: "Canvas API",
                icon: "◇",
                description: "Used in Click & Tell and W'ARCHIVE for image processing, photo composition, interactive positioning and downloadable graphics."
            },

            {
                name: "Browser APIs",
                icon: "API",
                description: "Integrated webcam access, native sharing, file uploads, pointer interactions and client-side browser storage."
            },

            {
                name: "IndexedDB",
                icon: "DB",
                description: "Implemented persistent browser-based image and clothing record storage in W'ARCHIVE."
            },

            {
                name: "Local Storage",
                icon: "LS",
                description: "Used to retain user preferences, assessment results and saved outfit configurations between browser sessions."
            }

        ]
    },

    {
        title: "Engineering & Design",
        short: "Engineering",
        description: "Engineering tools and concepts spanning computational modelling, physical prototyping and digital systems.",

        skills: [

            {
                name: "MATLAB",
                icon: "M",
                description: "Experience with numerical computation, mathematical modelling and engineering problem-solving."
            },

            {
                name: "Arduino",
                icon: "∞",
                description: "Experience with microcontroller programming and integrating software with physical electronic components."
            },

            {
                name: "AutoCAD",
                icon: "A",
                description: "Experience with computer-aided drafting, technical drawings and engineering design documentation."
            },

            {
                name: "SolidWorks",
                icon: "SW",
                description: "Experience with computer-aided design and three-dimensional mechanical modelling."
            },

            {
                name: "Circuit Prototyping",
                icon: "⌁",
                description: "Hands-on experience assembling and testing electronic circuits using breadboards and physical components."
            },

            {
                name: "Digital Logic",
                icon: "01",
                description: "Studied Boolean logic, combinational circuits, sequential circuits, registers, counters and digital system design."
            },

            {
                name: "State Machines",
                icon: "FSM",
                description: "Applied state diagrams, transition tables and Moore and Mealy machine concepts in digital systems coursework."
            },

            {
                name: "Logic Simulation",
                icon: "∿",
                description: "Used digital simulation to examine input and output behaviour and evaluate circuit functionality."
            }

        ]
    },

    {
        title: "Data & Analytics",
        short: "Data Analytics",
        description: "Working with structured information to investigate patterns, communicate findings and support informed decisions.",

        skills: [

            {
                name: "Excel",
                icon: "X",
                description: "Experience organizing spreadsheet data and using formulas, tables and charts to interpret information."
            },

            {
                name: "SQL",
                icon: "SQL",
                description: "Experience retrieving and filtering structured information through database queries."
            },

            {
                name: "Data Analysis",
                icon: "Σ",
                description: "Explored analytical processes through Google Data Analytics coursework and engineering applications."
            },

            {
                name: "Data Visualization",
                icon: "▥",
                description: "Experience representing numerical information through charts, graphs and visual summaries."
            },

            {
                name: "Data Management",
                icon: "DB",
                description: "Applied structured data storage, sorting, filtering and retrieval through the development of W'ARCHIVE."
            }

        ]
    },

    {
        title: "Development Tools",
        short: "Developer Tools",
        description: "Tools used throughout software development, debugging, version control and deployment.",

        skills: [

            {
                name: "Git",
                icon: "⑂",
                description: "Used for version control, tracking code changes and managing local and remote repositories."
            },

            {
                name: "GitHub",
                icon: "GH",
                description: "Used to maintain personal projects, document technical implementations and deploy applications through GitHub Pages."
            },

            {
                name: "GitLab",
                icon: "GL",
                description: "Used to manage coursework repositories and submit programming assignments through university infrastructure."
            },

            {
                name: "Linux",
                icon: ">_",
                description: "Experience working in remote Linux environments, navigating files, compiling programs and running command-line utilities."
            },

            {
                name: "VS Code",
                icon: "VS",
                description: "Primary development environment for web applications and programming coursework, including Remote SSH workflows."
            },

            {
                name: "Valgrind",
                icon: "VG",
                description: "Used to identify memory leaks, invalid memory access and allocation issues in C programs."
            }

        ]
    },

    {
        title: "Computer Science",
        short: "Computer Science",
        description: "Foundational concepts explored through programming coursework and independent application development.",

        skills: [

            {
                name: "Data Structures",
                icon: "{}",
                description: "Studied linked lists, stacks, queues, binary search trees and balanced tree structures."
            },

            {
                name: "Algorithms",
                icon: "ƒ",
                description: "Applied algorithmic thinking to searching, sorting, weighted scoring and rule-based recommendation systems."
            },

            {
                name: "Memory Management",
                icon: "RAM",
                description: "Worked with pointers, dynamic allocation, deallocation and memory debugging in C."
            },

            {
                name: "Object-Oriented Programming",
                icon: "OOP",
                description: "Experience with organizing programs using classes, objects and methods."
            },

            {
                name: "Debugging",
                icon: "⊕",
                description: "Used compiler feedback, browser developer tools, simulation results and memory analysis to investigate software behaviour."
            }

        ]
    },

    {
        title: "Creative & Productivity",
        short: "Creative Tools",
        description: "Tools and creative practices that help me communicate ideas and develop visually distinctive projects.",

        skills: [

            {
                name: "Canva",
                icon: "Ca",
                description: "Used for visual design, presentation development and digital content creation."
            },

            {
                name: "Microsoft Office",
                icon: "MS",
                description: "Experience with document preparation, presentations, spreadsheet management and academic reporting."
            },

            {
                name: "UI/UX Design",
                icon: "✦",
                description: "Designed distinct visual identities and interactive user experiences for personal web applications."
            },

            {
                name: "Technical Writing",
                icon: "Aa",
                description: "Experience preparing engineering lab reports, project documentation and technical descriptions."
            },

            {
                name: "Creative Development",
                icon: "♡",
                description: "Combining programming, visual design and interactive technology to turn personal interests into functional applications."
            }

        ]
    }

];

const skillCategories = document.getElementById("skill-categories");

const skillItems = document.getElementById("skill-items");

const disc = document.getElementById("holographic-disc");

const equalizer = document.getElementById("equalizer");

const toggleDisc = document.getElementById("toggle-disc");

let currentCategory = 0;

function showSkill(skill, button) {

    document.querySelectorAll(".skill-button").forEach(function (item) {

        item.classList.remove("selected-skill");

        item.setAttribute("aria-pressed", "false");
    });

    button.classList.add("selected-skill");

    button.setAttribute("aria-pressed", "true");

    document.getElementById("selected-skill-name").textContent =
        skill.name;

    document.getElementById("selected-skill-description").textContent =
        skill.description;
}

function displaySkillCategory(index) {

    currentCategory = index;

    const category = technicalSkills[index];

    document.getElementById("skill-category-title").textContent =
        category.title;

    document.getElementById("skill-category-description").textContent =
        category.description;

    const number = String(index + 1).padStart(2, "0");

    document.getElementById("skill-category-number").textContent =
        number;

    document.getElementById("track-number").textContent =
        number;

    document.getElementById("track-title").textContent =
        category.short.toUpperCase();

    document.getElementById("skill-counter").textContent =
        category.skills.length + " SKILLS";

    document.querySelectorAll(".category-button").forEach(
        function (button, buttonIndex) {

            const active = buttonIndex === index;

            button.classList.toggle("selected-category", active);

            button.setAttribute("aria-pressed", String(active));
        }
    );

    skillItems.replaceChildren();

    category.skills.forEach(function (skill, skillIndex) {

        const button = document.createElement("button");

        button.className = "skill-button";

        const icon = document.createElement("span");

        icon.className = "skill-icon";

        icon.textContent = skill.icon;

        icon.setAttribute("aria-hidden", "true");

        const name = document.createElement("span");

        name.className = "skill-name";

        name.textContent = skill.name;

        button.append(icon, name);

        button.setAttribute("aria-pressed", "false");

        button.addEventListener("click", function () {

            showSkill(skill, button);
        });

        skillItems.appendChild(button);

        if (skillIndex === 0) {
            showSkill(skill, button);
        }
    });
}

technicalSkills.forEach(function (category, index) {

    const button = document.createElement("button");

    button.className = "category-button";

    button.textContent = category.short;

    button.addEventListener("click", function () {

        displaySkillCategory(index);
    });

    skillCategories.appendChild(button);
});

displaySkillCategory(0);

document.getElementById("previous-skill").addEventListener(
    "click",
    function () {

        const previous =
            (currentCategory - 1 + technicalSkills.length)
            % technicalSkills.length;

        displaySkillCategory(previous);
    }
);

document.getElementById("next-skill").addEventListener(
    "click",
    function () {

        const next =
            (currentCategory + 1) % technicalSkills.length;

        displaySkillCategory(next);
    }
);

toggleDisc.addEventListener("click", function () {

    const paused = disc.classList.toggle("paused");

    equalizer.classList.toggle("paused", paused);

    toggleDisc.textContent = paused ? "▶" : "Ⅱ";

    toggleDisc.setAttribute(
        "aria-label",
        paused ? "Play disc animation" : "Pause disc animation"
    );
});

const terminalForm = document.getElementById("terminal-form");

const terminalInput = document.getElementById("terminal-input");

const terminalOutput = document.getElementById("terminal-output");

terminalOutput.setAttribute("aria-live", "polite");

const portfolioCommands = {

    help:
        "Available commands:\nabout\nskills\nprojects\neducation\ngithub\ncontact\nwhoami\nfunfact\nclear",

    about:
        "Wania Sidhu\nEngineering student, developer and creative.\nUniversity of Guelph.",

    skills:
        "Programming • Engineering • Web Development • Data Analytics • Creative Technology",

    projects:
        "01. Click & Tell\n02. W'ARCHIVE\n03. Autonomous Wheelchair\n04. Event Planning System\n05. WANIA.OS",

    education:
        "University of Guelph\nEngineering Systems & Computing Co-op",

    github:
        "github.com/waniasidhu",

    contact:
        "Navigate to the Contact section to connect with me.",

    whoami:
        "Wania Sidhu ♡\nEngineering student by day.\nCreative developer by midnight.",

    funfact:
        "Every project in this portfolio represents a different side of my personality.",

    pink:
        "You've discovered my favourite colour palette. ♡",

    hello:
        "Hiii! Welcome to my digital universe. ✦",

    fashion:
        "W'ARCHIVE was definitely a necessary engineering project for my wardrobe.",

    coffee:
        "System requires an iced matcha to continue. ♡"
};

terminalForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const command = terminalInput.value.trim().toLowerCase();

    if (!command) {
        return;
    }

    if (command === "clear") {

        terminalOutput.textContent = "";

    } else if (Object.hasOwn(portfolioCommands, command)) {

        terminalOutput.textContent =
            "> " + command + "\n" + portfolioCommands[command];

    } else {

        terminalOutput.textContent =
            "Command not found.\nType help to view available commands.";
    }

    terminalInput.value = "";

    terminalOutput.scrollTop = terminalOutput.scrollHeight;
});
const experienceData = [

    {
        role: "Seasonal Sales Associate",
        company: "Bath & Body Works",
        location: "Waterloo, Ontario",
        date: "NOV 2026 — PRESENT",
        type: "work",
        label: "Employment",
        colour: "pink",
        icon: "♡",

        responsibilities: [

            "Identify customer preferences and recommend fragrance, body care and gifting products through personalized consultations.",

            "Communicate product features and current promotions to help customers make informed purchasing decisions.",

            "Collaborate with team members to support point-of-sale operations, inventory replenishment and visual merchandising during high-volume holiday periods."
        ],

        skills: [
            "Communication",
            "Customer Relations",
            "Sales",
            "Teamwork",
            "Adaptability"
        ]
    },

    {
        role: "Crew Member",
        company: "Chipotle Mexican Grill",
        location: "Guelph, Ontario",
        date: "SEP 2026 — OCT 2026",
        type: "work",
        label: "Employment",
        colour: "blue",
        icon: "✦",

        responsibilities: [

            "Coordinated with team members to prepare and fulfill customer orders in a fast-paced service environment.",

            "Processed transactions and communicated customer requests while managing competing priorities.",

            "Maintained organized workstations, replenished supplies and followed food safety procedures throughout service."
        ],

        skills: [
            "Time Management",
            "Collaboration",
            "Multitasking",
            "Attention to Detail"
        ]
    },

    {
        role: "Receptionist",
        company: "Alterations by Rakhshi",
        location: "Kitchener, Ontario",
        date: "FEB 2023 — JUN 2026",
        type: "work",
        label: "Employment",
        colour: "lavender",
        icon: "◇",

        responsibilities: [

            "Managed appointment scheduling, fitting requests and customer inquiries through in-person and telephone communication.",

            "Coordinated garment pickups, incoming packages and customer orders while maintaining organized front-desk operations.",

            "Processed customer payments and communicated order requirements to support accurate and timely service."
        ],

        skills: [
            "Administrative Support",
            "Scheduling",
            "Organization",
            "Client Communication",
            "Payment Processing"
        ]
    },

    {
        role: "Communication Lead",
        company: "City of Kitchener Youth Action Council",
        location: "Kitchener, Ontario",
        date: "AUG 2024 — AUG 2025",
        type: "volunteer",
        label: "Elected Leadership",
        colour: "mint",
        icon: "★",

        responsibilities: [

            "Elected by fellow council members to lead communications and support the promotion of youth-focused community initiatives.",

            "Managed marketing and promotional responsibilities to communicate council activities and encourage community engagement.",

            "Documented weekly meetings, recorded discussions and maintained meeting minutes to support communication and organizational continuity."
        ],

        skills: [
            "Leadership",
            "Stakeholder Communication",
            "Documentation",
            "Marketing",
            "Community Engagement"
        ]
    },

    {
        role: "Museum Interpreter",
        company: "THEMUSEUM",
        location: "Kitchener, Ontario",
        date: "SEP 2024 — JUN 2025",
        type: "volunteer",
        label: "Volunteering",
        colour: "blue",
        icon: "✧",

        responsibilities: [

            "Led guided tours and explained exhibit concepts to visitors of different ages and backgrounds.",

            "Adapted explanations to audience interests and levels of understanding to create engaging educational experiences.",

            "Supported exhibit maintenance and visitor services while contributing to an organized and welcoming museum environment."
        ],

        skills: [
            "Public Speaking",
            "Presentation Skills",
            "Technical Communication",
            "Adaptability"
        ]
    },

    {
        role: "Volunteer Tutor",
        company: "HomeworkHub",
        location: "",
        date: "SEP 2023 — JUN 2024",
        type: "volunteer",
        label: "Volunteering",
        colour: "pink",
        icon: "♡",

        responsibilities: [

            "Provided English tutoring and individualized academic support to students.",

            "Adapted explanations and learning activities to accommodate different learning needs.",

            "Encouraged students to develop confidence through clear communication, constructive feedback and patient guidance."
        ],

        skills: [
            "Mentorship",
            "Teaching",
            "Problem Solving",
            "Communication"
        ]
    }

];

const experienceTimeline =
    document.getElementById("experience-timeline");

const experienceFilters =
    document.querySelectorAll(".experience-filter");

const expandExperience =
    document.getElementById("expand-experience");

const experienceCount =
    document.getElementById("experience-count");

function updateExperienceButton() {

    const cards = experienceTimeline.querySelectorAll("details");

    const allOpen =
        Array.from(cards).every(function (card) {
            return card.open;
        });

    expandExperience.textContent =
        allOpen ? "Collapse all −" : "Expand all +";
}

function renderExperience(filter = "all") {

    experienceTimeline.replaceChildren();

    const filteredExperience = experienceData.filter(
        function (entry) {

            return filter === "all" || entry.type === filter;
        }
    );

    experienceCount.textContent =
        String(filteredExperience.length).padStart(2, "0") +
        " ENTRIES";

    filteredExperience.forEach(function (entry, index) {

        const container = document.createElement("div");

        container.className = "experience-entry";

        container.dataset.colour = entry.colour;

        const node = document.createElement("div");

        node.className = "timeline-node";

        node.textContent = entry.icon;

        node.setAttribute("aria-hidden", "true");

        const card = document.createElement("details");

        card.className = "timeline-card";

        if (index === 0) {
            card.open = true;
        }

        const summary = document.createElement("summary");

        const information = document.createElement("div");

        information.className = "timeline-info";

        const meta = document.createElement("div");

        meta.className = "timeline-meta";

        const date = document.createElement("span");

        date.className = "timeline-date";

        date.textContent = entry.date;

        const type = document.createElement("span");

        type.className = "timeline-type";

        type.textContent = entry.label;

        meta.append(date, type);

        const role = document.createElement("span");

        role.className = "timeline-role";

        role.textContent = entry.role;

        const company = document.createElement("span");

        company.className = "timeline-company";

        company.textContent = entry.company;

        information.append(meta, role, company);

        if (entry.location) {

            const location = document.createElement("span");

            location.className = "timeline-location";

            location.textContent = entry.location;

            information.appendChild(location);
        }

        const toggle = document.createElement("span");

        toggle.className = "timeline-toggle";

        toggle.setAttribute("aria-hidden", "true");

        summary.append(information, toggle);

        const description = document.createElement("div");

        description.className = "timeline-description";

        const list = document.createElement("ul");

        entry.responsibilities.forEach(function (text) {

            const item = document.createElement("li");

            item.textContent = text;

            list.appendChild(item);
        });

        const tags = document.createElement("div");

        tags.className = "timeline-tags";

        entry.skills.forEach(function (skill) {

            const tag = document.createElement("span");

            tag.textContent = skill;

            tags.appendChild(tag);
        });

        description.append(list, tags);

        card.append(summary, description);

        card.addEventListener("toggle", updateExperienceButton);

        container.append(node, card);

        experienceTimeline.appendChild(container);
    });

    updateExperienceButton();
}

experienceFilters.forEach(function (button) {

    button.addEventListener("click", function () {

        experienceFilters.forEach(function (filter) {

            filter.classList.remove("active-filter");

            filter.setAttribute("aria-pressed", "false");
        });

        button.classList.add("active-filter");

        button.setAttribute("aria-pressed", "true");

        renderExperience(button.dataset.filter);
    });
});

expandExperience.addEventListener("click", function () {

    const cards = Array.from(
        experienceTimeline.querySelectorAll("details")
    );

    const allOpen = cards.every(function (card) {
        return card.open;
    });

    cards.forEach(function (card) {

        card.open = !allOpen;
    });

    updateExperienceButton();
});

renderExperience();
projectData.wheelchair = {

    number: "03 / ENGINEERING DESIGN",

    title: "Autonomous Wheelchair",

    subtitle: "Accessible mobility through engineering design.",

    filename: "wheelchair.ino",

    theme: "wheelchair-theme",

    academic: true,

    date: "September – December 2025",

    overview:
        "As part of Engineering Design I at the University of Guelph, my team developed a scaled wheelchair prototype using Arduino and a limited collection of Meccano components. The project combined mechanical design, electronic control and programming within a constrained engineering design environment.",

    technologies: [
        "Arduino",
        "Microcontroller Programming",
        "Meccano",
        "Mechanical Prototyping",
        "Hardware Integration",
        "Engineering Design",
        "Technical Communication"
    ],

    features: [
        "Programmable forward and reverse movement",
        "Command-activated mechanical arm",
        "Integration of software with physical mechanisms",
        "Scaled mobility prototype",
        "Mechanical construction using limited components"
    ],

    technical:
        "The prototype used an Arduino microcontroller to translate programmed instructions into physical movement. Control logic managed forward and reverse motion alongside a command-activated mechanical arm. The project required coordination between the mechanical assembly and the software responsible for operating it.",

    challenge:
        "The limited selection of Meccano components introduced constraints on the mechanical design and placement of individual mechanisms. The team had to work within these limitations while coordinating the physical assembly with the programmed movement and arm functions.",

    contribution:
        "I wrote the code responsible for the wheelchair's forward and reverse movement and the automated arm mechanism. I also coordinated team communication, organized meeting reminders, documented task completion and took a lead role in project presentations."

};

projectData.eventplanner = {

    number: "04 / SOFTWARE ENGINEERING",

    title: "Event Planning System",

    subtitle: "Organizing events through object-oriented design.",

    filename: "event_planner.java",

    theme: "eventplanner-theme",

    academic: true,

    date: "January – April 2026",

    overview:
        "Developed as a collaborative university programming project, the Event Planning System applies object-oriented programming principles to event organization, scheduling and user input management. The project provided practical experience translating software requirements into a functioning Java application.",

    technologies: [
        "Java",
        "Object-Oriented Programming",
        "Software Design",
        "Flowcharts",
        "Data Organization",
        "Collaborative Development"
    ],

    features: [
        "Event scheduling functionality",
        "User input management",
        "Structured organization of event information",
        "Object-oriented application design",
        "Flowchart-based program planning"
    ],

    technical:
        "The application was developed using Java and object-oriented programming principles to organize event-related information and application behaviour. Flowcharts were used to plan program logic, identify decision points and guide the implementation of individual functions.",

    challenge:
        "Developing a shared application within a five-person team required consistent communication and a common understanding of program behaviour. Breaking down functionality into flowcharts helped clarify the intended logic before implementation and supported coordination between team members.",

    contribution:
        "I contributed to software development, program logic and problem-solving within a five-person team. My work included translating flowcharts into Java code and maintaining communication with teammates throughout the development process."

};
const contactForm = document.getElementById("contact-form");

const mailName = document.getElementById("mail-name");

const mailEmail = document.getElementById("mail-email");

const mailSubject = document.getElementById("mail-subject");

const mailMessage = document.getElementById("mail-message");

const mailNote = document.getElementById("mail-note");

const characterCount = document.getElementById("character-count");

const copyEmail = document.getElementById("copy-email");

const copyFeedback = document.getElementById("copy-feedback");

const quickSubjects = document.querySelectorAll("[data-subject]");

const contactAddress = "wsidhu@uoguelph.ca";

let copyTimer;

function updateCharacterCount() {

    const length = mailMessage.value.length;

    characterCount.textContent = `${length} / 1000`;

    characterCount.style.color =
        length >= 900 ? "#a44f7a" : "#73718b";
}

mailMessage.addEventListener("input", updateCharacterCount);

quickSubjects.forEach(function (button) {

    button.setAttribute("aria-pressed", "false");

    button.addEventListener("click", function () {

        mailSubject.value = button.dataset.subject;

        quickSubjects.forEach(function (item) {

            item.classList.remove("chosen-subject");

            item.setAttribute("aria-pressed", "false");
        });

        button.classList.add("chosen-subject");

        button.setAttribute("aria-pressed", "true");

        mailMessage.focus();
    });
});

mailSubject.addEventListener("input", function () {

    quickSubjects.forEach(function (button) {

        const selected =
            button.dataset.subject === mailSubject.value;

        button.classList.toggle("chosen-subject", selected);

        button.setAttribute("aria-pressed", String(selected));
    });
});

copyEmail.addEventListener("click", async function () {

    clearTimeout(copyTimer);

    try {

        await navigator.clipboard.writeText(contactAddress);

        copyEmail.textContent = "Copied! ♡";

        copyFeedback.textContent =
            "Email address copied to clipboard.";

    } catch {

        const address = document.getElementById("mail-to");

        address.focus();

        address.select();

        copyFeedback.textContent =
            "Email selected. Use your device's copy option.";
    }

    copyTimer = setTimeout(function () {

        copyEmail.textContent = "Copy email address ♡";

        copyFeedback.textContent = "";

    }, 3500);
});

contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = mailName.value.trim();

    const email = mailEmail.value.trim();

    const subject = mailSubject.value.trim();

    const message = mailMessage.value.trim();

    if (!name || !email || !subject || !message) {

        mailNote.textContent =
            "Please complete all fields before continuing.";

        return;
    }

    const body =
        `${message}\n\n` +
        `${name}\n` +
        `${email}`;

    const mailtoLink =
        `mailto:${contactAddress}` +
        `?subject=${encodeURIComponent(subject)}` +
        `&body=${encodeURIComponent(body)}`;

    mailNote.textContent =
        "Send your message in your email app. If it doesn't open, copy my email address instead.";

    window.location.href = mailtoLink;
});

contactForm.addEventListener("reset", function () {

    quickSubjects.forEach(function (button) {

        button.classList.remove("chosen-subject");

        button.setAttribute("aria-pressed", "false");
    });

    mailNote.textContent =
        "Opens your preferred email application to send.";

    setTimeout(updateCharacterCount, 0);
});
function initializeSystemExtras() {
    const shutdownButton = document.getElementById("shutdownButton");
    const shutdownScreen = document.getElementById("shutdownScreen");
    const restartButton = document.getElementById("restartButton");
    const magicHeart = document.getElementById("magicHeart");

    let previousOverflow = "";

    shutdownButton.addEventListener("click", () => {
        shutdownScreen.hidden = false;
        previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        restartButton.focus();
    });

    function restartSystem() {
        shutdownScreen.hidden = true;
        document.body.style.overflow = previousOverflow;
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

        document.querySelector('a[href="#home"]')?.focus({
            preventScroll: true
        });
    }

    restartButton.addEventListener("click", restartSystem);

    document.addEventListener("keydown", (event) => {
        if (shutdownScreen.hidden) return;

        if (event.key === "Escape") {
            restartSystem();
        }

        if (event.key === "Tab") {
            event.preventDefault();
            restartButton.focus();
        }
    });

    magicHeart?.addEventListener("click", () => {
        const rect = magicHeart.getBoundingClientRect();

        const colors = [
            "#ffadd8",
            "#c5a8ff",
            "#a6e8ff",
            "#98edce",
            "#ffffff",
            "#ffe5a8"
        ];

        const symbols = ["✦", "★", "♡", "✧", "☆"];

        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        const count = reducedMotion ? 4 : 32;

        for (let i = 0; i < count; i++) {
            const star = document.createElement("span");

            star.className = "magic-star";
            star.setAttribute("aria-hidden", "true");

            star.textContent =
                symbols[Math.floor(Math.random() * symbols.length)];

            star.style.color =
                colors[Math.floor(Math.random() * colors.length)];

            star.style.left = rect.left + rect.width / 2 + "px";
            star.style.top = rect.top + rect.height / 2 + "px";
            star.style.fontSize = 12 + Math.random() * 26 + "px";

            document.body.appendChild(star);

            const x = (Math.random() - 0.5) * 350;
            const y = -(60 + Math.random() * 300);

            const animation = star.animate(
                [
                    {
                        transform: "translate(-50%, -50%) scale(0.4)",
                        opacity: 1
                    },
                    {
                        transform: reducedMotion
                            ? "translate(-50%, -50%) scale(1)"
                            : `translate(${x}px, ${y}px) rotate(280deg) scale(1.2)`,
                        opacity: 0
                    }
                ],
                {
                    duration: reducedMotion
                        ? 300
                        : 900 + Math.random() * 700,
                    easing: "ease-out"
                }
            );

            animation.onfinish = () => star.remove();
        }
    });
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initializeSystemExtras);
} else {
    initializeSystemExtras();
}
