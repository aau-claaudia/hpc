function parseServiceWindowDate(value, year) {
  const match = value.match(
    /^(\d{1,2})\/(\d{1,2})(?:\s*[–—-]\s*(\d{1,2})\/(\d{1,2}))?$/
  );
  if (!match) return null;

  const startDay = Number(match[1]);
  const startMonth = Number(match[2]);
  if (!Number.isInteger(startDay) || !Number.isInteger(startMonth)) return null;

  const start = new Date(year, startMonth - 1, startDay);
  if (Number.isNaN(start.getTime())) return null;

  if (!match[3] || !match[4]) return { start, end: start };

  const endDay = Number(match[3]);
  const endMonth = Number(match[4]);
  let endYear = year;
  if (endMonth < startMonth || (endMonth === startMonth && endDay < startDay)) {
    endYear = year + 1;
  }

  const end = new Date(endYear, endMonth - 1, endDay);
  if (Number.isNaN(end.getTime())) return null;
  return { start, end };
}

function styleServiceWindowTable(table) {
  const headerCells = Array.from(table.querySelectorAll("thead th"));
  if (headerCells.length === 0) return;

  const years = headerCells.map((th) => {
    const value = Number((th.textContent || "").trim());
    return Number.isInteger(value) && value >= 2000 && value <= 2100 ? value : null;
  });

  // Only process schedule tables with year columns.
  if (years.every((year) => year === null)) return;

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const candidates = [];
  const cells = Array.from(table.querySelectorAll("tbody td"));

  cells.forEach((cell, colIndex) => {
    if (!cell.dataset.rawDateValue) {
      cell.dataset.rawDateValue = (cell.textContent || "").trim();
    }

    const raw = cell.dataset.rawDateValue.trim();
    const year = years[colIndex % years.length];

    // Reset to raw before applying new style.
    cell.textContent = raw;

    if (!year || raw === "-") return;

    const parsed = parseServiceWindowDate(raw, year);
    if (!parsed) return;

    candidates.push({ cell, raw, start: parsed.start, end: parsed.end });
  });

  if (candidates.length === 0) return;

  let nextUpcoming = null;
  candidates.forEach((entry) => {
    if (entry.end >= today && (!nextUpcoming || entry.start < nextUpcoming.start)) {
      nextUpcoming = entry;
    }
  });

  candidates.forEach((entry) => {
    if (entry.end < today) {
      entry.cell.innerHTML = `<s>${entry.raw}</s>`;
    } else if (nextUpcoming && entry.cell === nextUpcoming.cell) {
      entry.cell.innerHTML = `<span class="service-window-next-date">${entry.raw}</span>`;
    } else {
      entry.cell.textContent = entry.raw;
    }
  });
}

function updateServiceWindowDates() {
  if (!window.location.pathname.includes("/service-windows/")) return;
  const tables = document.querySelectorAll(".md-typeset table");
  tables.forEach(styleServiceWindowTable);
}

document.addEventListener("DOMContentLoaded", updateServiceWindowDates);
if (window.document$?.subscribe) {
  window.document$.subscribe(updateServiceWindowDates);
}

/**
 * Open external (other-origin) http(s) links in a new tab. Skips links that
 * already have a target, anchors, mailto, tel, and javascript URLs.
 */
function setExternalLinksNewTab() {
  const originHost = window.location.hostname;
  document.querySelectorAll('a[href]:not([target])').forEach((anchor) => {
    const href = anchor.getAttribute("href");
    if (!href || href.startsWith("#")) return;
    let url;
    try {
      url = new URL(href, window.location.origin);
    } catch {
      return;
    }
    if (url.protocol !== "http:" && url.protocol !== "https:") return;
    if (url.hostname === originHost) return;
    anchor.target = "_blank";
    const extra = "noopener noreferrer";
    const existing = (anchor.getAttribute("rel") || "").trim();
    anchor.setAttribute("rel", existing ? `${existing} ${extra}` : extra);
  });
}

document.addEventListener("DOMContentLoaded", setExternalLinksNewTab);
if (window.document$?.subscribe) {
  window.document$.subscribe(setExternalLinksNewTab);
}

