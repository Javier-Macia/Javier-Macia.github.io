/**
 * Aside show and hide
 */
var aside_toggle = document.getElementById('aside-toggle');

// Actualiza el icono del botón y su estado accesible (aria-expanded)
function setToggle(iconClass, expanded) {
    aside_toggle.innerHTML = '<i class="bx ' + iconClass + '" aria-hidden="true"></i>';
    aside_toggle.setAttribute('aria-expanded', expanded ? 'true' : 'false');
}

// ─── Helpers ───────────────────────────────────────────────────────────────

function isDesktop() {
    return window.innerWidth > 1024;
}

function getStorageKey() {
    return isDesktop() ? 'aside-state-desktop' : 'aside-state-mobile';
}

function saveState(state) {
    localStorage.setItem(getStorageKey(), state);
}

function loadState() {
    // Desktop: default open. Mobile: default closed.
    var defaultState = isDesktop() ? 'expanded' : 'collapsed';
    return localStorage.getItem(getStorageKey()) || defaultState;
}

// ─── Mobile open / close ───────────────────────────────────────────────────

function openMobile(aside) {
    aside.style.display = 'block';
    // Force reflow so the animation starts from translateX(-100%)
    aside.getBoundingClientRect();
    aside.animate([
        { transform: 'translateX(-100%)' },
        { transform: 'translateX(0)' }
    ], { duration: 400, fill: 'forwards' });
    aside_toggle.innerHTML = '<i class="bx bx-x" aria-hidden="true"></i>';
    aside_toggle.setAttribute('aria-expanded', 'true');
    saveState('expanded');
}

function closeMobile(aside) {
    var anim = aside.animate([
        { transform: 'translateX(0)' },
        { transform: 'translateX(-100%)' }
    ], { duration: 400, fill: 'forwards' });
    anim.onfinish = function () {
        aside.style.display = 'none';
        // Clear the web-animation so CSS can take over cleanly next time
        anim.cancel();
    };
    aside_toggle.innerHTML = '<i class="bx bx-menu" aria-hidden="true"></i>';
    aside_toggle.setAttribute('aria-expanded', 'false');
    saveState('collapsed');
}

// ─── Desktop open / close ─────────────────────────────────────────────────

function openDesktop(aside) {
    aside.classList.remove('collapsed');
    setToggle('bx-menu', true);
    saveState('expanded');
}

function closeDesktop(aside) {
    aside.classList.add('collapsed');
    setToggle('bx-menu', false);
    saveState('collapsed');
}

// ─── Toggle ────────────────────────────────────────────────────────────────

function toggleMenu() {
    var aside = document.getElementById('aside-nav');
    var state = loadState();

    if (isDesktop()) {
        if (state === 'expanded') {
            closeDesktop(aside);
        } else {
            openDesktop(aside);
        }
    } else {
        if (state === 'expanded') {
            closeMobile(aside);
        } else {
            openMobile(aside);
        }
    }
}

// ─── Restore state on load ─────────────────────────────────────────────────

window.addEventListener('DOMContentLoaded', function () {
    var aside = document.getElementById('aside-nav');
    var state = loadState();

    if (isDesktop()) {
        // Apply collapsed class without transition on initial load
        aside.style.transition = 'none';
        if (state === 'collapsed') {
            aside.classList.add('collapsed');
            setToggle('bx-menu', false);
        } else {
            aside.classList.remove('collapsed');
            setToggle('bx-menu', true);
        }
        // Re-enable transition after a tick
        requestAnimationFrame(function () {
            aside.style.transition = '';
        });
    } else {
        // On mobile the aside starts hidden via CSS; nothing extra needed
        // unless it was left open (unlikely across page loads, but handle it)
        if (state === 'expanded') {
            openMobile(aside);
        } else {
            setToggle('bx-menu', false);
        }
    }
});

// ─── Resize: re-apply the saved state for the new breakpoint ──────────────

function onResize() {
    var aside = document.getElementById('aside-nav');
    var state = loadState();

    if (isDesktop()) {
        // Clear any mobile inline styles
        aside.style.display = '';
        aside.style.transform = '';

        if (state === 'collapsed') {
            aside.classList.add('collapsed');
            setToggle('bx-menu', false);
        } else {
            aside.classList.remove('collapsed');
            setToggle('bx-menu', true);
        }
    } else {
        // Clear desktop collapsed class; mobile visibility is via display
        aside.classList.remove('collapsed');
        if (state === 'expanded') {
            aside.style.display = 'block';
            setToggle('bx-x', true);
        } else {
            aside.style.display = 'none';
            setToggle('bx-menu', false);
        }
    }
}

var resizeTimer;
window.addEventListener('resize', function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(onResize, 150);
});

// ─── Background images ────────────────────────────────────────────────────

// Se ejecuta en cuanto el script está disponible (al final del <body>) para
// que las imágenes de fondo empiecen a descargarse cuanto antes (mejora el LCP).
function applyBackgrounds() {
    var bg = document.getElementsByClassName('bg');
    for (var i = 0; i < bg.length; i++) {
        var url = bg[i].getAttribute('data-bg');
        if (url) bg[i].style.backgroundImage = 'url(' + url + ')';
    }
}
applyBackgrounds();

// ─── Click handler ────────────────────────────────────────────────────────

aside_toggle.addEventListener('click', toggleMenu);
