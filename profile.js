/**
 * profile.js
 * ==========
 * Handles the Profile page.
 *
 * STORAGE USED:
 *   Cookies      → "username"       — 7-day login session (set / read / deleted here)
 *   localStorage → "savedUsername"  — demo credentials stored during sign-up
 *   localStorage → "savedPassword"
 *   localStorage → "favorites"      — read to show favourite count
 *   localStorage → "cart"           — read to show cart count
 *   localStorage → "recentlyViewed" — read to show viewed count
 *   sessionStorage → "compareList"  — referenced in the storage explanation panel
 */

/* ── Decide which view to show ───────────────────────────── */

function initProfilePage() {
  const user = getCookie("username"); // read COOKIE from shared.js

  if (user) {
    /* ── Logged in ── */
    document.getElementById("loggedOutView").style.display = "none";
    document.getElementById("loggedInView").style.display  = "block";

    /* Display username */
    document.getElementById("profileDisplayName").textContent = user.toUpperCase();

    /* Read counts from localStorage */
    const favs    = JSON.parse(localStorage.getItem("favorites"))       || [];
    const cart    = JSON.parse(localStorage.getItem("cart"))            || [];
    const viewed  = JSON.parse(localStorage.getItem("recentlyViewed")) || [];
    const cartQty = cart.reduce((sum, i) => sum + i.qty, 0);

    document.getElementById("statFavs").textContent   = favs.length;
    document.getElementById("statCart").textContent   = cartQty;
    document.getElementById("statViewed").textContent = viewed.length;

  } else {
    /* ── Not logged in ── */
    document.getElementById("loggedOutView").style.display = "block";
    document.getElementById("loggedInView").style.display  = "none";
  }
}

/* ── Toggle between Login / Sign-up panels ───────────────── */

document.getElementById("goToSignup")?.addEventListener("click", function (e) {
  e.preventDefault();
  document.getElementById("profileLoginBox").style.display  = "none";
  document.getElementById("profileSignupBox").style.display = "block";
});

document.getElementById("goToLogin")?.addEventListener("click", function (e) {
  e.preventDefault();
  document.getElementById("profileSignupBox").style.display = "none";
  document.getElementById("profileLoginBox").style.display  = "block";
});

/* ── Sign-up form on profile page ────────────────────────── */

document.getElementById("profileSignupForm")?.addEventListener("submit", function (e) {
  e.preventDefault();
  const u  = document.getElementById("psUsername").value.trim();
  const p  = document.getElementById("psPassword").value.trim();
  const cp = document.getElementById("psConfirm").value.trim();

  if (!u || !p || !cp) { showToast("Please fill in all fields.", "error"); return; }
  if (p !== cp)         { showToast("Passwords do not match.", "error");   return; }

  /* Store credentials in localStorage (demo only — never do this in production) */
  localStorage.setItem("savedUsername", u); // LOCALSTORAGE
  localStorage.setItem("savedPassword", p);

  showToast("Account created! You can now log in.");
  this.reset();

  /* Switch to login panel */
  document.getElementById("profileSignupBox").style.display = "none";
  document.getElementById("profileLoginBox").style.display  = "block";
});

/* ── Login form on profile page ──────────────────────────── */

document.getElementById("profileLoginForm")?.addEventListener("submit", function (e) {
  e.preventDefault();
  const u = document.getElementById("plUsername").value.trim();
  const p = document.getElementById("plPassword").value.trim();

  if (!u || !p) { showToast("Please enter username and password.", "error"); return; }

  /* Check against credentials saved in localStorage */
  const savedU = localStorage.getItem("savedUsername"); // LOCALSTORAGE
  const savedP = localStorage.getItem("savedPassword");

  if (u === savedU && p === savedP) {
    setCookie("username", u, 7); // Set COOKIE — 7-day login session
    showToast(`Welcome, ${u}! 🎮`);
    this.reset();
    setTimeout(() => {
      updateAuthButton(); // update navbar button text
      initProfilePage();  // switch to logged-in view
    }, 500);
  } else {
    showToast("Invalid username or password.", "error");
  }
});

/* ── Logout button ───────────────────────────────────────── */

document.getElementById("logoutBtn")?.addEventListener("click", function () {
  deleteCookie("username"); // Delete COOKIE — ends login session
  updateAuthButton();       // reset navbar button to "Login"
  showToast("Logged out successfully.");
  setTimeout(initProfilePage, 500); // switch back to login view
});

/* ── Init ─────────────────────────────────────────────────── */
document.addEventListener("DOMContentLoaded", initProfilePage);
