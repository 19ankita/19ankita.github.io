if (typeof particlesJS === "function") {
    particlesJS("particles-js", {
        particles: {
            number: { value: 65, density: { enable: true, value_area: 800 } },
            color: { value: "#ffffff" },
            shape: { type: "circle" },
            opacity: { value: 0.5, random: false },
            size: { value: 3, random: true },
            line_linked: {
                enable: true,
                distance: 150,
                color: "#ffffff",
                opacity: 0.35,
                width: 1
            },
            move: {
                enable: true,
                speed: 2.5,
                direction: "none",
                random: false,
                straight: false,
                out_mode: "out",
                bounce: false
            }
        },
        interactivity: {
            detect_on: "canvas",
            events: {
                onhover: { enable: true, mode: "grab" },
                onclick: { enable: true, mode: "push" },
                resize: true
            },
            modes: {
                grab: { distance: 140, line_linked: { opacity: 0.8 } },
                push: { particles_nb: 3 }
            }
        },
        retina_detect: true
    });
}

(function () {
    const copyBtn = document.getElementById("copy-email-btn");
    if (!copyBtn) return;

    const tooltip = copyBtn.querySelector(".copy-tooltip");
    const email = copyBtn.dataset.email || "ankitasarkar.it@gmail.com";
    let resetTimer;

    function fallbackCopy(text) {
        const textarea = document.createElement("textarea");
        textarea.value = text;
        textarea.setAttribute("readonly", "");
        textarea.style.position = "fixed";
        textarea.style.top = "-9999px";
        document.body.appendChild(textarea);
        textarea.select();
        const copied = document.execCommand("copy");
        document.body.removeChild(textarea);
        if (!copied) {
            throw new Error("Fallback clipboard copy failed");
        }
    }

    function showCopiedFeedback() {
        if (!tooltip) return;
        tooltip.textContent = "Copied!";
        copyBtn.classList.add("is-copied");
        clearTimeout(resetTimer);
        resetTimer = setTimeout(() => {
            copyBtn.classList.remove("is-copied");
        }, 1800);
    }

    copyBtn.addEventListener("click", async function (event) {
        event.preventDefault();
        event.stopPropagation();

        try {
            if (navigator.clipboard && window.isSecureContext) {
                await navigator.clipboard.writeText(email);
            } else {
                fallbackCopy(email);
            }
            showCopiedFeedback();
        } catch (err) {
            try {
                fallbackCopy(email);
                showCopiedFeedback();
            } catch (fallbackErr) {
                window.location.href = "mailto:" + email;
            }
        }
    });
})();