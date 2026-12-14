const DEFAULT_BASE = "https://YOUR-API-DOMAIN.com";
const input = document.getElementById("apiBase");
const status = document.getElementById("baseStatus");
let apiBase = DEFAULT_BASE;

function cleanBase(value) {
  return value.trim().replace(/\/+$/, "");
}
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
    document.getElementById(id).href = href;
  });
}
document.getElementById("saveBase").addEventListener("click", () => {
  const value = cleanBase(input.value);
  if (!/^https?:\/\/[^/\s]+$/i.test(value)) {
    status.textContent = "กรุณาใส่ URL ที่ถูกต้อง เช่น https://api.example.com";
    status.style.color = "#ff7b8d";
    return;
  }
  apiBase = value;
  updateLinks();
  status.textContent = "อัปเดตลิงก์เอกสารเป็น " + apiBase + " แล้ว";
  status.style.color = "#63d9aa";
});
document.querySelectorAll(".tab").forEach(tab => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach(x => x.classList.remove("active"));
    document.querySelectorAll(".code-example").forEach(x => x.classList.remove("active"));
    tab.classList.add("active");
    document.getElementById("code-" + tab.dataset.tab).classList.add("active");
  });
});
document.getElementById("copyCode").addEventListener("click", async () => {
  const code = document.querySelector(".code-example.active code").innerText;
  const button = document.getElementById("copyCode");
  try {
    await navigator.clipboard.writeText(code);
    button.textContent = "คัดลอกแล้ว ✓";
    setTimeout(() => button.textContent = "คัดลอกโค้ด", 1600);
  } catch {
    button.textContent = "คัดลอกไม่สำเร็จ";
  }
});
updateLinks();
