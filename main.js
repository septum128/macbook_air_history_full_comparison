// ── Theme toggle ──
(function () {
    const root = document.documentElement;
    const btn = document.getElementById("theme-toggle");
    const saved = localStorage.getItem("theme"); // 'light' | 'dark' | null

    function applyTheme(theme) {
        if (theme) {
            root.setAttribute("data-theme", theme);
            btn.textContent = theme === "dark" ? "☀️" : "🌙";
        } else {
            root.removeAttribute("data-theme");
            const sysDark = window.matchMedia(
                "(prefers-color-scheme: dark)",
            ).matches;
            btn.textContent = sysDark ? "☀️" : "🌙";
        }
    }

    applyTheme(saved);

    btn.addEventListener("click", () => {
        const current = root.getAttribute("data-theme");
        const sysDark = window.matchMedia(
            "(prefers-color-scheme: dark)",
        ).matches;
        // 現在の実効テーマを判定
        const isDark = current === "dark" || (!current && sysDark);
        const next = isDark ? "light" : "dark";
        localStorage.setItem("theme", next);
        applyTheme(next);
    });

    // システム設定が変わったとき（手動指定がない場合のみ追従）
    window
        .matchMedia("(prefers-color-scheme: dark)")
        .addEventListener("change", () => {
            if (!localStorage.getItem("theme")) applyTheme(null);
        });
})();

const eraLabels = {
    intel: "Intel世代 (2008–2020)",
    m1: "Apple M1世代 (2020)",
    m2: "Apple M2世代 (2022–2023)",
    m3: "Apple M3世代 (2024)",
    m4: "Apple M4世代 (2025)",
    m5: "Apple M5世代 (2026) — 現行モデル",
};

function render(data, era) {
    const tbody = document.getElementById("table-body");
    tbody.innerHTML = "";
    let lastEra = null;
    data.forEach((row) => {
        if (era !== "all" && row.era !== era) return;
        if (row.era !== lastEra) {
            const er = document.createElement("tr");
            er.className = "era-header";
            er.innerHTML = `<td colspan="8">${eraLabels[row.era]}</td>`;
            tbody.appendChild(er);
            lastEra = row.era;
        }
        const currentBadge = row.current
            ? '<span class="current-badge">現行</span>'
            : "";
        const tr = document.createElement("tr");
        tr.innerHTML = `
      <td><strong>${row.name}</strong>${currentBadge}<br><span class="dim">${row.year}</span></td>
      <td><span class="gen-badge ${row.badge}">${row.chip}</span></td>
      <td>${row.screen}</td>
      <td>${row.ram}</td>
      <td>${row.storage}</td>
      <td>${row.battery}</td>
      <td>${row.weight}</td>
      <td>${row.price}</td>
    `;
        tbody.appendChild(tr);
        if (row.note) {
            const nt = document.createElement("tr");
            nt.innerHTML = `<td colspan="8" style="padding-top:0;padding-bottom:10px;font-size:11px;color:var(--color-text-secondary);border-bottom:0.5px solid var(--color-border-tertiary);">💡 ${row.note}</td>`;
            tbody.appendChild(nt);
        }
    });
}

fetch("/data.json")
    .then((res) => res.json())
    .then((data) => {
        let currentEra = "all";

        document.getElementById("filters").addEventListener("click", (e) => {
            const btn = e.target.closest(".chip");
            if (!btn) return;
            document
                .querySelectorAll(".chip")
                .forEach((c) => c.classList.remove("active"));
            btn.classList.add("active");
            currentEra = btn.dataset.era;
            render(data, currentEra);
        });

        render(data, currentEra);
    });
