// 날짜 계산 (한국 시간 기준). 이 파일은 고칠 필요 없어요.
function todayKST() {
  // "YYYY-MM-DD" 형태의 한국 날짜
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Seoul" }).format(new Date());
}
function addDays(ymd, n) {
  const [y, m, d] = ymd.split("-").map(Number);
  const t = new Date(Date.UTC(y, m - 1, d + n));
  return t.toISOString().slice(0, 10);
}
function dayDate(day) { return addDays(CONFIG.startDate, day.day - 1); }
function daysUntil(ymd) {
  const a = Date.parse(todayKST() + "T00:00:00Z"), b = Date.parse(ymd + "T00:00:00Z");
  return Math.round((b - a) / 86400000);
}
function isOpen(day) { return CONFIG.previewAll || daysUntil(dayDate(day)) <= 0; }
function prettyDate(ymd) {
  const [, m, d] = ymd.split("-").map(Number);
  const w = ["일", "월", "화", "수", "목", "금", "토"][new Date(ymd + "T00:00:00Z").getUTCDay()];
  return `${m}월 ${d}일 (${w})`;
}
function dayUrl(day) { return "day.html?k=" + encodeURIComponent(day.key); }
function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
function markOpened(day) {
  try { localStorage.setItem("advent-opened-" + day.day, "1"); } catch (e) {}
}
function wasOpened(day) {
  try { return localStorage.getItem("advent-opened-" + day.day) === "1"; } catch (e) { return false; }
}
// 눈 내리는 효과
function letItSnow(count = 28) {
  const box = document.createElement("div");
  box.className = "snow";
  box.setAttribute("aria-hidden", "true");
  for (let i = 0; i < count; i++) {
    const s = document.createElement("span");
    s.textContent = Math.random() < 0.5 ? "❄" : "•";
    s.style.left = Math.random() * 100 + "vw";
    s.style.fontSize = 6 + Math.random() * 12 + "px";
    s.style.animationDuration = 7 + Math.random() * 10 + "s";
    s.style.animationDelay = -Math.random() * 15 + "s";
    s.style.opacity = 0.3 + Math.random() * 0.6;
    box.appendChild(s);
  }
  document.body.appendChild(box);
}
