
// ==========================================
// 1. MAIN SCREEN ELEMENTS
// ==========================================

const theatreCurtains = document.getElementById("theatreCurtains");

const letterScreen = document.getElementById("letterScreen");
const openingScreen = document.getElementById("openingScreen");
const universityIntro = document.getElementById("universityIntro");
const welcomeScreen = document.getElementById("welcomeScreen");
// ==========================================
// 2. INITIAL SCREEN - MOBILE & DESKTOP FIX
// ==========================================

function initializeCampusLegacy() {

    letterScreen.style.display = "flex";
    openingScreen.style.display = "none";
    universityIntro.style.display = "none";
    welcomeScreen.style.display = "none";

    // Reset curtains before animation
    theatreCurtains.classList.remove("open");

    // Force browser to refresh curtain position
    void theatreCurtains.offsetWidth;

    // Open curtains after a short delay
    setTimeout(() => {
        theatreCurtains.classList.add("open");
    }, 700);
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initializeCampusLegacy);
} else {
    initializeCampusLegacy();
}


// ==========================================
// 3. SCREEN NAVIGATION
// ==========================================

function changeScreen(currentScreen, nextScreen) {

    currentScreen.style.display = "none";
    nextScreen.style.display = "flex";

}


// ==========================================
// 4. OPEN ENVELOPE
// ==========================================

document.getElementById("openLetter").addEventListener("click", () => {

    document.getElementById("envelope").classList.add("opened");

    document.getElementById("letterMessage").classList.add("show");

    document.getElementById("openLetter").style.display = "none";

});


// ==========================================
// 5. BEGIN JOURNEY
// ==========================================

document.getElementById("beginJourney").addEventListener("click", () => {

    changeScreen(letterScreen, openingScreen);

});


// ==========================================
// 6. ENTER CAMPUS LEGACY
// ==========================================

document.getElementById("startJourney").addEventListener("click", () => {

    changeScreen(openingScreen, universityIntro);

});


// ==========================================
// 7. EXPLORE MEMORIES
// ==========================================

document.getElementById("enterMemories").addEventListener("click", () => {

    changeScreen(universityIntro, welcomeScreen);

});


// ==========================================
// 8. OPEN MEMORY CARD
// ==========================================

document.getElementById("openButton").addEventListener("click", () => {

    welcomeScreen.innerHTML = `

        <section class="thankyou-page">

            <div class="thankyou-content">

                <p class="small-heading">A JOURNEY OF MEMORIES</p>

                <h1>Thank You!</h1>

                <p>
                    Every journey becomes beautiful because
                    of the people who walk beside us.
                </p>

                <p>
                    To our respected teachers, mentors,
                    and everyone who made these years special,
                    this memory book is dedicated to you.
                </p>

                <button id="principalButton" class="discover-btn">
                    MEET OUR PRINCIPAL →
                </button>

            </div>

        </section>

    `;

    document.getElementById("principalButton")
        .addEventListener("click", showPrincipal);

});


// ==========================================
// 9. PRINCIPAL INTRODUCTION
// ==========================================

function showPrincipal() {

    welcomeScreen.innerHTML = `

        <section class="principal-page">

            <div class="principal-content">

                <p class="small-heading">
                    THE LEADERSHIP BEHIND OUR JOURNEY
                </p>

                <h1>Our Respected Principal</h1>

                <p>
                    A leader who guides with wisdom,
                    leads with dedication, and inspires
                    generations to achieve greatness.
                </p>

                <button id="discoverPrincipal" class="discover-btn">
                    DISCOVER MORE →
                </button>

            </div>

        </section>

    `;

    document.getElementById("discoverPrincipal")
        .addEventListener("click", showPrincipalTribute);

}


// ==========================================
// 10. PRINCIPAL TRIBUTE
// ==========================================

function showPrincipalTribute() {

    welcomeScreen.innerHTML = `

        <section class="hod-page">

            <div class="hod-heading">
                <p>WITH GREAT RESPECT</p>
                <h1>Our Respected Principal</h1>
            </div>

            <div class="hod-content">

                <div class="hod-image-frame">

                    <img src="images/principal-dr-sajid-mehmood-nadeem.jpg"
                         alt="Dr. Sajid Mehmood Nadeem">

                </div>

                <div class="hod-details">

                    <h2>Dr. Sajid Mehmood Nadeem</h2>

                    <h3>Principal</h3>

                    <p>
                        A visionary leader whose dedication,
                        guidance, and commitment continue to
                        shape the future of students.
                    </p>

                    <div class="hod-poetry">
                        <p>رہبر کی رہنمائی سے منزلیں ملتی ہیں</p>
                        <p>علم کی روشنی سے زندگیاں سنورتی ہیں</p>
                    </div>

                    <button id="meetHOD" class="discover-btn">
                        MEET OUR HOD →
                    </button>

                </div>

            </div>

        </section>

    `;

    document.getElementById("meetHOD")
        .addEventListener("click", showHOD1);

}


// ==========================================
// 11. DR. RANA MUHAMMAD SALEEM
// ==========================================

function showHOD1() {

    welcomeScreen.innerHTML = `

        <section class="hod-page">

            <div class="hod-heading">
                <p>OUR RESPECTED FACULTY</p>
                <h1>A Leader & Mentor</h1>
            </div>

            <div class="hod-content">

                <div class="hod-image-frame">

                    <img src="images/HOD 1.jfif"
                         alt="Dr. Rana Muhammad Saleem">

                </div>

                <div class="hod-details">

                    <h2>Dr. Rana Muhammad Saleem</h2>

                    <h3>Head of Department</h3>

                    <p>
                        A respected academic leader whose
                        knowledge, guidance, and dedication
                        inspire students to move forward
                        with confidence and excellence.
                    </p>

                    <div class="hod-poetry">
                        <p>جو علم کی شمع جلاتے ہیں</p>
                        <p>وہ دلوں میں ہمیشہ رہ جاتے ہیں</p>
                    </div>

                    <button id="meetFemaleHOD" class="discover-btn">
                        MEET MAM SIDRA HABIB →
                    </button>

                </div>

            </div>

        </section>

    `;

    document.getElementById("meetFemaleHOD")
        .addEventListener("click", showFemaleHOD);

}


// ==========================================
// 12. MAM SIDRA HABIB
// ==========================================

function showFemaleHOD() {

    welcomeScreen.innerHTML = `

        <section class="female-hod-page">

            <div class="hod-heading">

                <p>OUR RESPECTED FACULTY</p>

                <h1>A Guiding Presence</h1>

                <span>A Mentor, A Leader, An Inspiration</span>

            </div>

            <div class="hod-content">

                <div class="hod-image-frame">

                    <img src="images/Female HOD.jpeg"
                         alt="Mam Sidra Habib">

                </div>

                <div class="hod-details">

                    <h2>Mam Sidra Habib</h2>

                    <h3>Female Head of Department</h3>

                    <p>
                        A remarkable mentor whose guidance,
                        dedication, and encouragement inspire
                        students to learn, grow, and achieve more.

                        Her contribution and leadership will
                        always remain a valuable part of our
                        university journey.
                    </p>

                    <div class="hod-poetry">
                        <p>علم کی روشنی سے جو راہیں سنوار دیتی ہیں</p>
                        <p>وہی استاد زندگی کو نکھار دیتی ہیں</p>
                    </div>

                    <h3 class="hod-thanks">
                        WITH RESPECT & GRATITUDE
                    </h3>

                    <button id="meetWaqas" class="discover-btn">
                        MEET SIR WAQAS →
                    </button>

                </div>

            </div>

        </section>

    `;

    document.getElementById("meetWaqas")
        .addEventListener("click", showWaqas);

}


// ==========================================
// 13. SIR WAQAS
// ==========================================

function showWaqas() {

    welcomeScreen.innerHTML = `

        <section class="hod-page">

            <div class="hod-heading">
                <p>A MENTOR WHO GUIDED OUR JOURNEY</p>
                <h1>Our Respected HOD</h1>
            </div>

            <div class="hod-content">

                <div class="hod-image-frame">

                    <img src="images/Sir waqas HOD.jpg"
                         alt="Sir Waqas">

                </div>

                <div class="hod-details">

                    <h2>Sir Waqas</h2>

                    <h3>Our Respected HOD | 7th Semester</h3>

                    <p>
                        A supportive mentor who has been an
                        important part of our academic journey.

                        His encouragement, understanding,
                        and guidance motivate students to
                        believe in themselves and keep moving
                        towards their goals.

                        We truly appreciate his support
                        and dedication.
                    </p>

                    <div class="hod-poetry">
                        <p>جو مشکل وقت میں حوصلہ بڑھاتے ہیں</p>
                        <p>وہی رہنما دلوں میں جگہ بناتے ہیں</p>
                    </div>

                    <h3 class="hod-thanks">
                        WITH RESPECT & GRATITUDE
                    </h3>

                    <button id="meetBajwa" class="discover-btn">
                        MEET SIR TALHA BAJWA →
                    </button>

                </div>

            </div>

        </section>

    `;

    document.getElementById("meetBajwa")
        .addEventListener("click", showBajwa);

}


// ==========================================
// 14. SIR TALHA BAJWA
// ==========================================

function showBajwa() {

    welcomeScreen.innerHTML = `

        <section class="hod-page">

            <div class="hod-heading">

                <p>WITH RESPECT & GRATITUDE</p>

                <h1>A Teacher Who Inspires</h1>

                <span>A Supportive Mentor, A Lasting Inspiration</span>

            </div>

            <div class="hod-content">

                <div class="hod-image-frame">

                    <img src="images/Sir Talha bajwa.jfif"
                         alt="Sir Talha Bajwa">

                </div>

                <div class="hod-details">

                    <h2>Sir Talha Bajwa</h2>

                    <h3>Our Respected Teacher</h3>

                    <p>
                        A supportive teacher whose kindness,
                        encouragement, and guidance make a
                        meaningful difference in students' lives.

                        His support and positive attitude
                        inspire us to learn, grow, and face
                        challenges with confidence.

                        We are truly grateful for his
                        encouragement and contribution
                        to our university journey.
                    </p>

                    <div class="hod-poetry">
                        <p>کچھ استاد صرف علم نہیں بانٹتے</p>
                        <p>وہ زندگی میں آگے بڑھنا بھی سکھاتے ہیں</p>
                    </div>

                    <h3 class="hod-thanks">
                        A HEARTFELT THANK YOU
                    </h3>

                    <button id="exploreFaculty" class="discover-btn">
                        EXPLORE OUR FACULTY →
                    </button>

                </div>

            </div>

        </section>

    `;

    document.getElementById("exploreFaculty")
        .addEventListener("click", showFacultyGallery);

}


// ==========================================
// 15. FACULTY DATA
// ==========================================

const facultyMembers = [

    {
        name: "Hafiz Muhammad Haroon",
        role: "Lecturer (Computer Science)",
        image: "images/sir haroon.jpg"
    },

    {
        name: "Mr. Muhammad Umair Zulfiqar",
        role: "Lecturer (HRM)",
        image: "images/umair-zulifqar.jpg"
    },

    {
        name: "Mr. Umair Rafiq",
        role: "Lecturer",
        image: "images/umair rafique.PNG"
    },

    {
        name: "Dr. Muhammad Ahmad",
        role: "Lecturer",
        image: "images/sir ahmad.PNG"
    },

    {
        name: "Dr. Muhammad AbuBakar",
        role: "Assistant Professor (PBG)",
        image: "images/sir abubakr.jfif"
    }

];

let activeFaculty = 0;


// ==========================================
// 16. OPEN FACULTY GALLERY
// ==========================================

function showFacultyGallery() {

    welcomeScreen.innerHTML = `

        <section class="faculty-gallery">

            <div class="faculty-top">

                <p>UAF SUB CAMPUS BUREWALA</p>

                <h1>Our Inspiring <span>Faculty</span></h1>

                <div class="faculty-line"></div>

                <h3>
                    GUIDING MINDS • SHAPING FUTURES • BUILDING EXCELLENCE
                </h3>

            </div>

            <div class="faculty-slider">

                <button class="faculty-arrow left-arrow"
                        id="facultyPrev"
                        aria-label="Previous teacher">
                    &#10094;
                </button>

                <div class="faculty-stage" id="facultyStage"></div>

                <button class="faculty-arrow right-arrow"
                        id="facultyNext"
                        aria-label="Next teacher">
                    &#10095;
                </button>

            </div>

            <div class="faculty-counter" id="facultyCounter"></div>

            <div class="faculty-quote">
                "Great teachers leave footprints on our hearts."
            </div>

            <div class="faculty-dots" id="facultyDots"></div>

            <div class="faculty-footer">
                A TRIBUTE TO THE PEOPLE BEHIND OUR JOURNEY
            </div>

            <button id="ourClassButton" class="discover-btn class-next-btn">
                MEET OUR CLASS →
            </button>

        </section>

    `;

    renderFaculty();

    document.getElementById("facultyPrev")
        .addEventListener("click", () => {

            activeFaculty =
                (activeFaculty - 1 + facultyMembers.length)
                % facultyMembers.length;

            renderFaculty();

        });

    document.getElementById("facultyNext")
        .addEventListener("click", () => {

            activeFaculty =
                (activeFaculty + 1) % facultyMembers.length;

            renderFaculty();

        });

    document.getElementById("ourClassButton")
        .addEventListener("click", showSystemAlert);

}


// ==========================================
// 17. RENDER FIVE TEACHERS
// ==========================================

function renderFaculty() {

    const stage = document.getElementById("facultyStage");
    const dots = document.getElementById("facultyDots");
    const counter = document.getElementById("facultyCounter");

    if (!stage || !dots) return;

    stage.innerHTML = "";
    dots.innerHTML = "";

    for (let slot = 0; slot < 5; slot++) {

        const offset = slot - 2;

        const index =
            (activeFaculty + offset + facultyMembers.length)
            % facultyMembers.length;

        const teacher = facultyMembers[index];

        const card = document.createElement("div");

        card.className = "faculty-card";

        if (offset === -2) card.classList.add("far-left");
        if (offset === -1) card.classList.add("near-left");
        if (offset === 0) card.classList.add("active");
        if (offset === 1) card.classList.add("near-right");
        if (offset === 2) card.classList.add("far-right");

        card.innerHTML = `

            <div class="faculty-photo-frame">

                <img src="${teacher.image}"
                     alt="${teacher.name}"
                     loading="lazy">

            </div>

            <div class="faculty-nameplate">

                <h2>${teacher.name}</h2>

                <p>${teacher.role}</p>

            </div>

        `;

        card.addEventListener("click", () => {

            activeFaculty = index;
            renderFaculty();

        });

        stage.appendChild(card);

    }

    facultyMembers.forEach((teacher, index) => {

        const dot = document.createElement("button");

        dot.className = "faculty-dot";

        dot.setAttribute("aria-label", "Show " + teacher.name);

        if (index === activeFaculty) {
            dot.classList.add("selected");
        }

        dot.addEventListener("click", () => {

            activeFaculty = index;
            renderFaculty();

        });

        dots.appendChild(dot);

    });

    if (counter) {

        counter.textContent =
            String(activeFaculty + 1).padStart(2, "0")
            + " / "
            + String(facultyMembers.length).padStart(2, "0");

    }

}


// ==========================================
// 18. OUR CLASS - BS IT 7TH SEMESTER
// ==========================================

function showClassPage() {

    welcomeScreen.innerHTML = `

        <section class="class-page">

            <div class="class-navbar">

                <div class="class-university">

                    <span class="university-emblem">✥</span>

                    <div>
                        <h2>UAF</h2>
                        <p>Sub Campus Burewala</p>
                    </div>

                </div>

                <div class="class-brand">
                    Campus Legacy
                </div>

                <div class="class-nav-label">
                    FACULTY
                    <span>OUR CLASS</span>
                    MEMORIES
                </div>

            </div>

            <div class="class-curtain class-curtain-left"></div>

            <div class="class-curtain class-curtain-right"></div>

            <div class="class-background"></div>

            <div class="class-main-content">

                <div class="class-side-photo left-photo-one">

                    <img src="images/group pic 1.jpeg"
                         alt="Class Group Photo 1">

                </div>

                <div class="class-side-photo left-photo-two">

                    <img src="images/group pic 2.jpeg"
                         alt="Class Group Photo 2">

                </div>

                <div class="class-title-area">

                    <div class="graduation-cap">
                        🎓
                    </div>

                    <p class="class-small-heading">
                        A JOURNEY OF FRIENDSHIP & LEARNING
                    </p>

                    <h1>Our Class</h1>

                    <h2>BS INFORMATION TECHNOLOGY</h2>

                    <button
                        id="semesterFinalButton"
                        class="semester-ribbon"
                        type="button">

                        <span>✦</span>

                        7th Semester

                        <span>✦</span>

                    </button>

                    <h3 class="class-batch">
                        BATCH 2023 – 2027
                    </h3>

                    <div class="class-divider">
                        ✧ ━━━━━━━━━━━━━ ✧
                    </div>

                    <p class="class-motto">
                        Together We Learned, Together We Grew
                    </p>

                </div>

                <div class="class-side-photo right-photo-one">

                    <img src="images/group pic 3.jpeg"
                         alt="Class Group Photo 3">

                </div>

                <div class="class-side-photo right-photo-two">

                    <img src="images/group photo.jpeg"
                         alt="Class Group Photo 4">

                </div>

            </div>

            <div class="class-values">

                <div class="class-value-card">
                    <span>♟</span>
                    <h3>CLASS</h3>
                </div>

                <div class="class-value-card">
                    <span>✧</span>
                    <h3>LEARNING</h3>
                </div>

                <div class="class-value-card">
                    <span>♥</span>
                    <h3>MEMORIES</h3>
                </div>

            </div>

            <button id="exploreClassMemories" class="class-explore-btn">

                EXPLORE OUR MEMORIES

                <span>→</span>

            </button>

            <div class="class-bottom-text">
                ONCE A CLASS, ALWAYS A FAMILY
            </div>

        </section>

    `;

    document.getElementById("exploreClassMemories")
        .addEventListener("click", showClassMemories);

    // 7TH SEMESTER OPENS FINAL PICTURE

    document.getElementById("semesterFinalButton")
        .addEventListener("click", showFinalPicture);

}


// ==========================================
// 19. CLASS MEMORIES PAGE
// ==========================================

function showClassMemories() {

    welcomeScreen.innerHTML = `

        <section class="class-memories-page">

            <div class="memories-heading">

                <p>
                    BS INFORMATION TECHNOLOGY · BATCH 2023–2027
                </p>

                <h1>Our Memories</h1>

                <span>
                    Moments that will last forever...
                </span>

            </div>

            <div class="memories-gallery">

                <div class="memory-photo">

                    <img src="images/group pic 1.jpeg"
                         alt="Class Group Photo 1">

                </div>

                <div class="memory-photo memory-main-photo">

                    <img src="images/group pic 2.jpeg"
                         alt="Class Group Photo 2">

                </div>

                <div class="memory-photo">

                    <img src="images/group pic 3.jpeg"
                         alt="Class Group Photo 3">

                </div>

                <div class="memory-photo">

                    <img src="images/group photo.jpeg"
                         alt="Class Group Photo 4">

                </div>

            </div>

            <p class="memories-footer">
                GOOD TIMES. GREAT FRIENDS. FOREVER MEMORIES.
            </p>

        </section>

    `;

}


// ==========================================
// 20. FINAL FULL SCREEN PICTURE
// ==========================================

function showFinalPicture() {

    welcomeScreen.innerHTML = `

        <section class="final-picture-page">

            <img
                src="images/final pic.jpeg"
                alt="Our Final Class Picture"
                class="final-full-image"
            >

        </section>

    `;

    // AFTER 5 SECONDS OPEN CREATOR GUESS PAGE

    setTimeout(() => {

        showCreatorGuess();

    }, 5000);

}


// ==========================================
// 21. CREATOR GUESS PAGE
// ==========================================

function showCreatorGuess() {

    welcomeScreen.innerHTML = `

        <section class="creator-guess-page">

            <div class="guess-glow"></div>

            <div class="guess-content">

                <p class="guess-small-heading">
                    BEFORE YOU LEAVE...
                </p>

                <h1 class="guess-quote">
                    Every beautiful story
                    <span>has a creator...</span>
                </h1>

                <div class="guess-divider"></div>

                <p class="guess-question">
                    WHO IS THE CREATOR?
                </p>

                <h2 class="guess-any">
                    ANY GUESS?
                </h2>

                <p class="guess-instruction">
                    Choose your answer!
                </p>

                <div class="guess-buttons">

                    <button
                        id="csGuessButton"
                        class="guess-option">

                        <span>01</span>

                        COMPUTER SCIENCE STUDENT

                    </button>

                    <button
                        id="itGuessButton"
                        class="guess-option">

                        <span>02</span>

                        IT STUDENT

                    </button>

                </div>

                <p class="guess-footer">
                    A LITTLE GUESS BEFORE THE BIG REVEAL ✦
                </p>

            </div>

        </section>

    `;


    // BOTH OPTIONS OPEN THE CREATOR PROFILE

    document.getElementById("csGuessButton")
        .addEventListener("click", showCreatorPage);

    document.getElementById("itGuessButton")
        .addEventListener("click", showCreatorPage);

}


// ==========================================
// 22. FINAL CREATOR PROFILE
// ==========================================

function showCreatorPage() {

    welcomeScreen.innerHTML = `

        <section class="creator-profile">

            <div class="profile-glow"></div>

            <div class="profile-container">

                <!-- CREATOR PHOTO -->

                <div class="profile-photo-area">

                    <div class="photo-orbit orbit-one"></div>

                    <div class="photo-orbit orbit-two"></div>

                    <div class="profile-photo-frame">

    <img
        src="images/Creator pic.jpeg"
        alt="Rimsha Mushtaq"
    >

</div>

                    <span class="photo-caption">
                        THE CREATOR
                    </span>

                </div>


                <!-- CREATOR INFORMATION -->

                <div class="profile-information">

                    <p class="profile-eyebrow">
                        THE MIND BEHIND THE MEMORIES
                    </p>

                    <h1>

                        RIMSHA

                        <span>MUSHTAQ</span>

                    </h1>

                    <p class="profile-role">
                        CREATOR • DESIGNER • DEVELOPER
                    </p>

                    <div class="profile-divider"></div>

                    <p class="profile-education">

                        BS Information Technology

                        <br>

                        7th Semester

                    </p>

                    <p class="profile-description">

                        Turning university memories into a
                        digital experience through creativity,
                        dedication and code.

                    </p>

                    <div class="profile-credits">

                        <div>
                            <span>01</span>
                            <p>CONCEPT</p>
                        </div>

                        <div>
                            <span>02</span>
                            <p>DESIGN</p>
                        </div>

                        <div>
                            <span>03</span>
                            <p>DEVELOPMENT</p>
                        </div>

                    </div>

                    <h3 class="profile-created">

                        Entirely Designed & Developed by Me

                    </h3>

                    <p class="profile-closing">

                        "Every memory deserves to live forever."

                    </p>

                </div>

            </div>

            <footer class="profile-footer">

                CAMPUS LEGACY ✦ A JOURNEY TO REMEMBER

            </footer>

        </section>

    `;

}


// ==========================================
// 23. SYSTEM ALERT - BEFORE OUR CLASS
// ==========================================

function showSystemAlert() {

    if (document.getElementById("systemAlertScreen")) return;

    document.body.insertAdjacentHTML("beforeend", `

        <div id="systemAlertScreen">

            <div class="alert-content">

                <div class="alert-icon">⚠</div>

                <p class="alert-small">
                    CAMPUS LEGACY SECURITY SYSTEM
                </p>

                <h1 class="alert-heading">
                    SYSTEM ALERT
                </h1>

                <div class="alert-line"></div>

                <h2 class="alert-error">
                    CONNECTION LOST!
                </h2>

                <p class="alert-message">
                    Unexpected memories detected...
                </p>

                <div class="alert-details">

                    <p>⚠ WARNING: Too many memories found</p>

                    <p>⚠ STATUS: Emotional overload</p>

                    <p>⚠ LOCATION: BS IT Classroom</p>

                </div>

                <div class="alert-loading">
                    <span></span>
                </div>

                <p class="alert-status" id="alertStatus">
                    RECONNECTING TO CLASSROOM...
                </p>

                <button id="alertContinueButton">
                    CONTINUE TO OUR CLASS →
                </button>

            </div>

            <div class="alert-scanline"></div>

        </div>

    `);


    const alertScreen =
        document.getElementById("systemAlertScreen");

    const continueButton =
        document.getElementById("alertContinueButton");

    const alertStatus =
        document.getElementById("alertStatus");

    let opened = false;


    function continueToClass() {

        if (opened) return;

        opened = true;

        alertScreen.classList.add("alert-exit");

        setTimeout(() => {

            alertScreen.remove();

            showClassPage();

        }, 700);

    }


    // SURPRISE MESSAGE

    setTimeout(() => {

        if (!opened && alertStatus) {

            alertStatus.innerText =
                "CONNECTION RESTORED — FRIENDSHIP FOREVER!";

            alertStatus.classList.add("alert-success");

        }

    }, 3500);


    // AUTOMATIC TRANSITION

    const autoContinue = setTimeout(continueToClass, 6500);


    continueButton.addEventListener("click", () => {

        clearTimeout(autoContinue);

        continueToClass();

    });
}
window.addEventListener("load", function () {

    const btn = document.createElement("button");

    btn.innerHTML = "&#10094; BACK";

    btn.style.cssText = `
        position:fixed;
        top:20px;
        left:20px;
        z-index:999999;
        background:#071426;
        color:#f4d58a;
        border:2px solid #d6b56d;
        padding:12px 22px;
        border-radius:30px;
        cursor:pointer;
    `;

    btn.onclick = function () {
        const screens = [
            "welcomeScreen",
            "universityIntro",
            "openingScreen",
            "letterScreen"
        ];

        for (let i = 0; i < screens.length; i++) {
            const screen = document.getElementById(screens[i]);

            if (screen && getComputedStyle(screen).display !== "none") {
                if (i < screens.length - 1) {
                    screen.style.display = "none";
                    document.getElementById(screens[i + 1]).style.display = "flex";
                }
                break;
            }
        }
    };

    document.body.appendChild(btn);

});
