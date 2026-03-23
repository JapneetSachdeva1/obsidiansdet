// ObsidianSDET — Auth & Session Management

const AUTH_KEY = 'obsidiansdet_users';
const SESSION_KEY = 'obsidiansdet_session';
const PROGRESS_KEY = 'obsidiansdet_progress';

// --- User Management ---

function getUsers() {
  try { return JSON.parse(localStorage.getItem(AUTH_KEY)) || {}; }
  catch { return {}; }
}

function saveUsers(users) {
  localStorage.setItem(AUTH_KEY, JSON.stringify(users));
}

function registerUser({ name, email, password }) {
  if (!name || !email || !password) return { ok: false, error: 'All fields required.' };
  if (!isValidEmail(email)) return { ok: false, error: 'Invalid email address.' };
  if (password.length < 6) return { ok: false, error: 'Password must be at least 6 characters.' };

  const users = getUsers();
  if (users[email]) return { ok: false, error: 'Email already registered. Please log in.' };

  users[email] = {
    name,
    email,
    passwordHash: simpleHash(password),
    joinedAt: new Date().toISOString(),
    avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=7c3aed&color=fff&bold=true`
  };
  saveUsers(users);
  return { ok: true, user: { name, email, avatar: users[email].avatar } };
}

function loginUser({ email, password }) {
  if (!email || !password) return { ok: false, error: 'Email and password required.' };
  const users = getUsers();
  const user = users[email];
  if (!user) return { ok: false, error: 'No account found with this email.' };
  if (user.passwordHash !== simpleHash(password)) return { ok: false, error: 'Incorrect password.' };
  return { ok: true, user: { name: user.name, email: user.email, avatar: user.avatar, joinedAt: user.joinedAt } };
}

// --- Session ---

function setSession(user) {
  sessionStorage.setItem(SESSION_KEY, JSON.stringify(user));
}

function getSession() {
  try { return JSON.parse(sessionStorage.getItem(SESSION_KEY)); }
  catch { return null; }
}

function clearSession() {
  sessionStorage.removeItem(SESSION_KEY);
}

function requireAuth(redirectTo = 'index.html') {
  const user = getSession();
  if (!user) {
    window.location.href = redirectTo;
    return null;
  }
  return user;
}

// --- Progress Tracking ---

function getProgress(email) {
  try {
    const all = JSON.parse(localStorage.getItem(PROGRESS_KEY)) || {};
    return all[email] || {};
  } catch { return {}; }
}

function saveProgress(email, problemId, result) {
  try {
    const all = JSON.parse(localStorage.getItem(PROGRESS_KEY)) || {};
    if (!all[email]) all[email] = {};
    const prev = all[email][problemId];
    // Only upgrade: save if first time or better score
    if (!prev || result.earnedPoints > (prev.earnedPoints || 0)) {
      all[email][problemId] = {
        ...result,
        solvedAt: new Date().toISOString(),
        attempts: (prev?.attempts || 0) + 1
      };
    } else {
      all[email][problemId].attempts = (prev.attempts || 0) + 1;
    }
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(all));
    return all[email][problemId];
  } catch { return null; }
}

function getStats(email) {
  const progress = getProgress(email);
  const solved = Object.values(progress).filter(p => p.accepted).length;
  const attempted = Object.keys(progress).length;
  const totalPoints = Object.values(progress).reduce((s, p) => s + (p.earnedPoints || 0), 0);
  return { solved, attempted, totalPoints };
}

// --- Utilities ---

function simpleHash(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const chr = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + chr;
    hash |= 0;
  }
  return hash.toString(36);
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// --- UI Helpers ---

function renderUserNav(user) {
  const el = document.getElementById('userNav');
  if (!el || !user) return;
  el.innerHTML = `
    <div class="flex items-center gap-3">
      <div class="text-right hidden sm:block">
        <p class="text-sm font-semibold text-on-surface leading-none">${escHtml(user.name)}</p>
        <p class="text-xs text-on-surface-variant mt-0.5">${escHtml(user.email)}</p>
      </div>
      <img src="${escHtml(user.avatar)}" alt="Avatar" class="w-8 h-8 rounded-full border border-outline-variant cursor-pointer" 
           onclick="handleLogout()" title="Click to logout">
    </div>
  `;
}

function handleLogout() {
  if (confirm('Log out of ObsidianSDET?')) {
    clearSession();
    window.location.href = 'index.html';
  }
}

function escHtml(str) {
  return String(str).replace(/[&<>"']/g, c =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function showToast(message, type = 'success') {
  const existing = document.getElementById('toast');
  if (existing) existing.remove();

  const colors = type === 'error' ? 'border-red-500/50 text-red-400' : 'border-tertiary/50 text-tertiary';
  const icon = type === 'error' ? 'error' : 'check_circle';
  const toast = document.createElement('div');
  toast.id = 'toast';
  toast.className = `fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-surface-container-high border ${colors} px-5 py-3 rounded-lg shadow-2xl flex items-center gap-3 transition-all duration-300`;
  toast.innerHTML = `<span class="material-symbols-outlined" style="font-variation-settings:'FILL' 1">${icon}</span><span class="text-on-surface text-sm font-medium">${escHtml(message)}</span>`;
  document.body.appendChild(toast);
  setTimeout(() => { toast.style.opacity = '0'; setTimeout(() => toast.remove(), 300); }, 3000);
}
