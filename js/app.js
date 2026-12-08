/* ==========================================================================
   Lógica Interactiva y Música — Invitación Arturo Muñoz Herbas
   Promoción 2026 "SULANS" • U.E. 1ro de Septiembre
   Canción: Coldplay - Viva La Vida (Karaoke Version)
   ========================================================================== */

const INVITE_CONFIG = {
  graduateName: "Arturo Muñoz Herbas",
  promoName: "SULANS",
  schoolName: 'Unidad Educativa "1ro de Septiembre"',
  eventDateISO: "2026-12-19T19:30:00",
  // Número de WhatsApp Bolivia (+591 71045808)
  whatsappNumber: "59171045808",
  mapsUrl: "https://maps.app.goo.gl/MRq4sYGy1qRgwiis9"
};

/* ==========================================================================
   1. REPRODUCTOR DE MÚSICA (VIVA LA VIDA)
   ========================================================================== */
class InvitationAudioController {
  constructor(audioElement) {
    this.audioEl = audioElement;
    this.isPlaying = false;
    if (this.audioEl) {
      this.audioEl.volume = 0.88;
    }
  }

  async play() {
    if (!this.audioEl) return;
    try {
      await this.audioEl.play();
      this.isPlaying = true;
      this._syncUI();
    } catch (err) {
      console.warn("No se pudo iniciar el audio automáticamente:", err);
      this.isPlaying = false;
      this._syncUI();
    }
  }

  pause() {
    if (!this.audioEl) return;
    this.audioEl.pause();
    this.isPlaying = false;
    this._syncUI();
  }

  toggle() {
    if (this.isPlaying) {
      this.pause();
    } else {
      this.play();
    }
  }

  _syncUI() {
    const btn = document.getElementById("btn-toggle-music");
    const lbl = document.getElementById("music-status-label");
    if (!btn || !lbl) return;
    if (this.isPlaying) {
      btn.classList.add("playing");
      lbl.textContent = "Viva La Vida";
    } else {
      btn.classList.remove("playing");
      lbl.textContent = "Silencio";
    }
  }
}

/* ==========================================================================
   2. PARTÍCULAS LUMINOSAS DORADAS Y CELESTES
   ========================================================================== */
function initAmbientParticles() {
  const canvas = document.getElementById("particles-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  let w = 0;
  let h = 0;
  let particles = [];

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  }

  function createParticles() {
    const count = Math.min(60, Math.floor((w * h) / 20000));
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 2.3 + 0.7,
      vy: -(Math.random() * 0.3 + 0.08),
      vx: (Math.random() - 0.5) * 0.22,
      alpha: Math.random() * 0.65 + 0.2,
      phase: Math.random() * Math.PI * 2,
      gold: Math.random() > 0.35
    }));
  }

  resize();
  createParticles();
  window.addEventListener("resize", () => {
    resize();
    createParticles();
  });

  function draw() {
    ctx.clearRect(0, 0, w, h);
    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      p.phase += 0.024;

      if (p.y < -10) p.y = h + 10;
      if (p.x < -10) p.x = w + 10;
      if (p.x > w + 10) p.x = -10;

      const twinkle = p.alpha * (0.65 + 0.35 * Math.sin(p.phase));
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.gold
        ? `rgba(255, 212, 92, ${twinkle})`
        : `rgba(135, 206, 255, ${twinkle})`;
      ctx.fill();
    }
    requestAnimationFrame(draw);
  }

  requestAnimationFrame(draw);
}

/* ==========================================================================
   3. CUENTA REGRESIVA (SÁBADO 19 DE DICIEMBRE DE 2026 - 19:30)
   ========================================================================== */
function initCountdown() {
  const target = new Date(INVITE_CONFIG.eventDateISO).getTime();
  const elDays = document.getElementById("cd-days");
  const elHours = document.getElementById("cd-hours");
  const elMins = document.getElementById("cd-mins");
  const elSecs = document.getElementById("cd-secs");
  const elNote = document.getElementById("countdown-note");

  function pad(n) {
    return String(Math.max(0, n)).padStart(2, "0");
  }

  function tick() {
    const diff = target - Date.now();
    if (diff <= 0) {
      elDays.textContent = "00";
      elHours.textContent = "00";
      elMins.textContent = "00";
      elSecs.textContent = "00";
      if (elNote) {
        elNote.textContent = "¡Hoy celebramos la Graduación de Arturo Muñoz Herbas!";
      }
      return;
    }

    elDays.textContent = pad(Math.floor(diff / (1000 * 60 * 60 * 24)));
    elHours.textContent = pad(Math.floor((diff / (1000 * 60 * 60)) % 24));
    elMins.textContent = pad(Math.floor((diff / (1000 * 60)) % 60));
    elSecs.textContent = pad(Math.floor((diff / 1000) % 60));
  }

  tick();
  setInterval(tick, 1000);
}

/* ==========================================================================
   4. GUARDAR RECORDATORIO EN CALENDARIO (.ICS)
   ========================================================================== */
function downloadCalendarEvent() {
  const icsLines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Invitacion Graduacion Arturo Munoz Herbas//ES",
    "BEGIN:VEVENT",
    "UID:graduacion-arturo-2026@sulans",
    "DTSTAMP:20261208T000000Z",
    "DTSTART:20261219T193000",
    "DTEND:20261219T233000",
    `SUMMARY:Graduación ${INVITE_CONFIG.graduateName} - Promo ${INVITE_CONFIG.promoName}`,
    `LOCATION:${INVITE_CONFIG.schoolName} (${INVITE_CONFIG.mapsUrl})`,
    `DESCRIPTION:Acto de Promoción 2026 "${INVITE_CONFIG.promoName}" de ${INVITE_CONFIG.graduateName}. Ubicación: ${INVITE_CONFIG.mapsUrl}`,
    "END:VEVENT",
    "END:VCALENDAR"
  ].join("\r\n");

  const blob = new Blob([icsLines], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "Graduacion-Arturo-Munoz-2026.ics";
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

/* ==========================================================================
   5. INICIALIZACIÓN DE EVENTOS
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  const audioCtrl = new InvitationAudioController(document.getElementById("bg-audio"));

  initAmbientParticles();
  initCountdown();

  const overlay = document.getElementById("envelope-overlay");
  const btnOpenSound = document.getElementById("btn-open-sound");
  const btnOpenSilent = document.getElementById("btn-open-silent");
  const btnToggleMusic = document.getElementById("btn-toggle-music");
  const btnToggleStudio = document.getElementById("btn-toggle-studio");
  const studioPanel = document.getElementById("studio-panel");
  const btnCalendar = document.getElementById("btn-calendar");
  const wishesForm = document.getElementById("wishes-form");
  const btnMaps = document.getElementById("btn-maps");

  if (btnMaps && INVITE_CONFIG.mapsUrl) {
    btnMaps.href = INVITE_CONFIG.mapsUrl;
  }

  function showToast(message) {
    const toast = document.getElementById("toast-msg");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => toast.classList.remove("show"), 3200);
  }

  function openInvitation(withSound) {
    if (!overlay || overlay.classList.contains("opened")) return;
    if (withSound) {
      audioCtrl.play();
    } else {
      audioCtrl.pause();
    }
    overlay.classList.add("opened");
    document.body.classList.remove("locked");
  }

  btnOpenSound?.addEventListener("click", () => openInvitation(true));
  btnOpenSilent?.addEventListener("click", () => openInvitation(false));

  btnToggleMusic?.addEventListener("click", () => {
    audioCtrl.toggle();
  });

  btnToggleStudio?.addEventListener("click", (e) => {
    e.stopPropagation();
    studioPanel?.classList.toggle("active");
  });

  document.addEventListener("click", (e) => {
    if (
      studioPanel?.classList.contains("active") &&
      !studioPanel.contains(e.target) &&
      !btnToggleStudio.contains(e.target)
    ) {
      studioPanel.classList.remove("active");
    }
  });

  document.querySelectorAll("[data-set-theme]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const theme = btn.getAttribute("data-set-theme");
      document.documentElement.setAttribute("data-theme", theme);
      document.querySelectorAll("[data-set-theme]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      studioPanel?.classList.remove("active");
      showToast(`Color cambiado: ${btn.textContent.trim()}`);
    });
  });

  btnCalendar?.addEventListener("click", () => {
    downloadCalendarEvent();
    showToast("Fecha guardada para tu calendario (19 Dic 2026 • 7:30 PM)");
  });

  wishesForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const guestName = document.getElementById("guest-name")?.value.trim();
    const greetingLine = guestName
      ? `¡Hola! Soy *${guestName}* y confirmo mi asistencia para acompañar a *${INVITE_CONFIG.graduateName}* en su Acto de Graduación (Promoción 2026 "${INVITE_CONFIG.promoName}"). ¡Muchas felicidades! 🎓✨`
      : `¡Hola! Confirmo mi asistencia para acompañar a *${INVITE_CONFIG.graduateName}* en su Acto de Graduación (Promoción 2026 "${INVITE_CONFIG.promoName}", Sábado 19 de diciembre a hrs. 7:30 PM). ¡Muchas felicidades! 🎓✨`;

    const phone = INVITE_CONFIG.whatsappNumber.replace(/\D/g, "");
    const waUrl = `https://wa.me/${phone}?text=${encodeURIComponent(greetingLine)}`;
    window.open(waUrl, "_blank", "noopener,noreferrer");
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
});
