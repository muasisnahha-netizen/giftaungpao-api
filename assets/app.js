
const DEFAULT_BASE = "https://gift.classicpb.xyz";

const input = document.getElementById("apiBase");
const status = document.getElementById("baseStatus");
const copyButton = document.getElementById("copyCode");

let apiBase = DEFAULT_BASE;

function cleanBase(value) {
    return value.trim().replace(/\/+$/, "");
}

// Update API documentation links
function updateLinks() {
    const base = cleanBase(apiBase);

    const links = {
        navSwagger: base + "/docs",
        heroSwagger: base + "/docs",
        swaggerLink: base + "/docs",
        redocLink: base + "/redoc",
        schemaLink: base + "/openapi.json",
        healthLink: base + "/health"
    };

    Object.entries(links).forEach(([id, href]) => {
        const element = document.getElementById(id);

        if (element) {
            element.href = href;
        }
    });
}

// Save API Base URL
const saveButton = document.getElementById("saveBase");

if (saveButton) {
    saveButton.addEventListener("click", () => {
        const value = input ? cleanBase(input.value) : "";

        if (!/^https?:\/\/[^/\s]+$/i.test(value)) {
            if (status) {
                status.textContent =
                    "กรุณาใส่ URL ที่ถูกต้อง เช่น https://api.example.com";
                status.style.color = "#ff7b8d";
            }
            return;
        }

        apiBase = value;
        updateLinks();

        if (status) {
            status.textContent = "อัปเดตลิงก์เอกสารเป็น " + apiBase + " แล้ว";
            status.style.color = "#63d9aa";
        }
    });
}

// Programming language tabs
const tabs = document.querySelectorAll(".code-tabs .tab");
const examples = document.querySelectorAll(".code-example");

tabs.forEach(tab => {
    tab.addEventListener("click", () => {
        const selected = tab.dataset.tab;

        tabs.forEach(item => {
            item.classList.toggle("active", item === tab);
        });

        examples.forEach(example => {
            example.classList.toggle(
                "active",
                example.id === "code-" + selected
            );
        });
    });
});

// Copy active code
if (copyButton) {
    copyButton.addEventListener("click", async () => {
        const activeCode = document.querySelector(
            ".code-example.active code"
        );

        if (!activeCode) return;

        try {
            await navigator.clipboard.writeText(activeCode.innerText);

            copyButton.textContent = "คัดลอกแล้ว ✓";

            setTimeout(() => {
                copyButton.textContent = "คัดลอกโค้ด";
            }, 1600);

        } catch (error) {
            console.error("Copy failed:", error);
            copyButton.textContent = "คัดลอกไม่สำเร็จ";
        }
    });
}

// Initialize
updateLinks();
