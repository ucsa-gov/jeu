/* =====================================================
   ENTRE NOUS — Chasse au trésor romantique
   Équipes 1-2 · 12 énigmes · Photos · Admin
   ===================================================== */

(function () {
  "use strict";

  const STORAGE = "entre_nous_v1";
  const ADMIN_PASS = "amour2026";
  const MAX_MEMBERS = 2;
  const TOTAL = 12;

  /* ---- 12 ÉNIGMES ROMANTIQUES ---- */
  const ENIGMAS = [
    {
      id: 1,
      title: "Le premier regard",
      riddle: "Là où les passants s’assoient pour regarder le monde passer, sous les arbres ou face à une place… Trouve le banc qui porte une plaque ou un message d’amour. Le mot-clé est le premier sentiment.",
      hint: "Un banc public. Réponse en un mot, minuscules.",
      answer: "amour",
      location: "Un banc public (parc, place, front de mer…)",
      photoHint: "Photo de vous deux (ou toi) assis sur le banc."
    },
    {
      id: 2,
      title: "L’eau qui unit",
      riddle: "Elle coule, elle chante, parfois elle danse sous les lumières. Cherche une fontaine. Le code est ce qui sort d’elle (4 lettres).",
      hint: "Ce qui jaillit d’une fontaine.",
      answer: "eau",
      location: "Une fontaine publique",
      photoHint: "Photo devant ou à côté de la fontaine."
    },
    {
      id: 3,
      title: "Le pont des promesses",
      riddle: "On le traverse pour passer d’une rive à l’autre. Certains y accrochent des cadenas. Le mot magique fait 4 lettres et relie deux côtés.",
      hint: "Synonyme de « traverser un cours d’eau sur une structure ».",
      answer: "pont",
      location: "Un pont (piéton ou non)",
      photoHint: "Photo au milieu ou au bout du pont."
    },
    {
      id: 4,
      title: "Café des cœurs",
      riddle: "L’endroit où l’on s’attable pour partager un moment chaud. Le code est la boisson brune la plus célèbre (4 lettres).",
      hint: "Espresso, allongé, latte… le nom générique.",
      answer: "cafe",
      location: "Un café / salon de thé",
      photoHint: "Photo de vos tasses ou de la devanture."
    },
    {
      id: 5,
      title: "Sous les étoiles fictives",
      riddle: "Un lieu où l’on regarde le ciel… ou un écran. Cinéma en plein air, toît-terrasse, colline. Le code est ce qui brille la nuit (6 lettres).",
      hint: "Astre nocturne au pluriel.",
      answer: "etoile",
      location: "Un endroit avec vue sur le ciel / terrasse / colline",
      photoHint: "Photo du ciel ou de la vue depuis ce lieu."
    },
    {
      id: 6,
      title: "La librairie des mots doux",
      riddle: "Des milliers d’histoires entre quatre murs. Trouve une librairie ou un rayon poésie. Le code est ce que l’on lit (5 lettres).",
      hint: "Objet avec des pages.",
      answer: "livre",
      location: "Une librairie",
      photoHint: "Photo devant la librairie ou avec un livre ouvert."
    },
    {
      id: 7,
      title: "Le jardin secret",
      riddle: "Fleurs, allées, silence. Un parc ou un jardin botanique. Le code est la reine des fleurs romantiques (5 lettres).",
      hint: "Fleur classique de la Saint-Valentin.",
      answer: "rose",
      location: "Un parc ou jardin fleuri",
      photoHint: "Photo près de fleurs (roses si possible)."
    },
    {
      id: 8,
      title: "La rue qui porte votre nom",
      riddle: "Une artère, une ruelle, un passage. Choisissez une rue qui a du sens pour vous. Le code est le mot « chemin » en 3 lettres (argot / court).",
      hint: "Synonyme très court de route / voie.",
      answer: "rue",
      location: "Une rue significative pour votre duo",
      photoHint: "Photo de la plaque de rue ou de vous dans la rue."
    },
    {
      id: 9,
      title: "Le monument du temps",
      riddle: "Il mesure les heures pour tout le monde. Tour, horloge publique, cadran solaire. Le code est ce qu’il indique (5 lettres).",
      hint: "Heures et minutes… le concept.",
      answer: "temps",
      location: "Une horloge publique / monument avec l’heure",
      photoHint: "Photo de l’horloge ou du monument."
    },
    {
      id: 10,
      title: "La gare des départs",
      riddle: "On y arrive, on en repart. Trains, souvenirs, retrouvailles. Le code est le moyen de transport sur rails (5 lettres).",
      hint: "Il roule sur des rails.",
      answer: "train",
      location: "Une gare (même petite)",
      photoHint: "Photo devant la gare ou sur un quai (sans gêner)."
    },
    {
      id: 11,
      title: "Le point de vue",
      riddle: "Là-haut, la ville se dévoile. Belvédère, colline, toit accessible. Le code est ce que l’on admire (3 lettres).",
      hint: "Ce que l’on voit au loin.",
      answer: "vue",
      location: "Un point de vue / belvédère",
      photoHint: "Photo du panorama."
    },
    {
      id: 12,
      title: "Le trésor final",
      riddle: "Vous avez traversé bancs, fontaines, ponts et rues. Le dernier mot est celui qui vous unit, en 5 lettres. C’est aussi le titre de cette aventure, sans espace.",
      hint: "« Entre Nous »… le second mot, ou le sentiment central.",
      answer: "nous",
      location: "L’endroit où vous vous êtes rencontrés, ou votre lieu préféré",
      photoHint: "Photo finale de vous deux (ou de toi) — le cliché souvenir."
    }
  ];

  /* ---- STATE ---- */
  let db = {
    teams: {},       // code -> { name, members[], progress{}, created }
    submissions: [], // { id, teamCode, enigmaId, photoData, status, created }
    adminLogged: false
  };

  let session = {
    teamCode: null,
    openEnigma: null
  };

  // ---------- Storage ----------
  function load() {
    try {
      const raw = localStorage.getItem(STORAGE);
      if (raw) {
        const data = JSON.parse(raw);
        db.teams = data.teams || {};
        db.submissions = data.submissions || [];
      }
      const sc = localStorage.getItem(STORAGE + "_session");
      if (sc) session.teamCode = sc;
      if (sessionStorage.getItem(STORAGE + "_admin") === "1") db.adminLogged = true;
    } catch (_) {}
  }

  function save() {
    try {
      localStorage.setItem(STORAGE, JSON.stringify({
        teams: db.teams,
        submissions: db.submissions
      }));
      if (session.teamCode) localStorage.setItem(STORAGE + "_session", session.teamCode);
      else localStorage.removeItem(STORAGE + "_session");
    } catch (e) {
      toast("Stockage plein — réduisez la taille des photos", "err");
    }
  }

  // ---------- Utils ----------
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => document.querySelectorAll(s);

  function toast(msg, type = "ok") {
    const t = $("#toast");
    t.textContent = msg;
    t.className = `toast ${type}`;
    clearTimeout(t._t);
    t._t = setTimeout(() => t.classList.add("hidden"), 2800);
  }

  function genCode() {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    let c = "EN-";
    for (let i = 0; i < 4; i++) c += chars[Math.floor(Math.random() * chars.length)];
    return c;
  }

  function currentTeam() {
    return session.teamCode ? db.teams[session.teamCode] : null;
  }

  function validatedCount(team) {
    if (!team || !team.progress) return 0;
    return Object.values(team.progress).filter((p) => p.status === "approved").length;
  }

  function getSubmission(teamCode, enigmaId) {
    return db.submissions
      .filter((s) => s.teamCode === teamCode && s.enigmaId === enigmaId)
      .sort((a, b) => b.created - a.created)[0] || null;
  }

  function compressImage(file, maxW, quality) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      const url = URL.createObjectURL(file);
      img.onload = () => {
        const scale = Math.min(1, maxW / img.width);
        const w = Math.round(img.width * scale);
        const h = Math.round(img.height * scale);
        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, w, h);
        URL.revokeObjectURL(url);
        resolve(canvas.toDataURL("image/jpeg", quality));
      };
      img.onerror = reject;
      img.src = url;
    });
  }

  // ---------- Navigation ----------
  function showView(name) {
    $$(".view").forEach((v) => v.classList.remove("active"));
    const el = $(`#view-${name}`);
    if (el) el.classList.add("active");

    $$(".nav-link").forEach((a) => {
      a.classList.toggle("active", a.dataset.view === name);
    });

    if (name === "hunt") renderHunt();
    if (name === "admin") renderAdmin();

    window.scrollTo(0, 0);
    $("#nav").classList.remove("open");
  }

  function updateHeader() {
    const team = currentTeam();
    const badge = $("#team-badge");
    const navHunt = $("#nav-hunt");
    if (team) {
      badge.hidden = false;
      badge.textContent = team.name;
      navHunt.hidden = false;
    } else {
      badge.hidden = true;
      navHunt.hidden = true;
    }
  }

  // ---------- Register ----------
  function registerTeam(name, p1, p2) {
    const code = genCode();
    const members = [p1];
    if (p2) members.push(p2);

    db.teams[code] = {
      name,
      members,
      progress: {},
      created: Date.now()
    };
    session.teamCode = code;
    save();
    updateHeader();

    $("#modal-body").innerHTML = `
      <h3>Équipe créée ♥</h3>
      <p>Notez bien votre code équipe. Il permet de retrouver votre progression.</p>
      <div class="code-big">${code}</div>
      <button class="btn btn-primary btn-block" id="btn-go-hunt">Commencer la chasse</button>
    `;
    $("#modal").classList.remove("hidden");
    $("#btn-go-hunt").onclick = () => {
      $("#modal").classList.add("hidden");
      showView("hunt");
    };
  }

  // ---------- Hunt render ----------
  function renderHunt() {
    const team = currentTeam();
    if (!team) {
      showView("login-team");
      return;
    }

    $("#hunt-team-name").textContent = team.name + " · " + team.members.join(" & ");
    const done = validatedCount(team);
    $("#hunt-progress").textContent = done;
    $("#hunt-bar").style.width = `${(done / TOTAL) * 100}%`;

    const list = $("#enigmas-list");
    list.innerHTML = "";

    ENIGMAS.forEach((e) => {
      const prog = team.progress[e.id] || {};
      const sub = getSubmission(session.teamCode, e.id);
      const prevDone = e.id === 1 || (team.progress[e.id - 1] && team.progress[e.id - 1].status === "approved");
      const answered = prog.answered === true;
      const status = prog.status; // pending | approved | rejected

      let unlocked = prevDone;
      let badgeCls = "badge-locked";
      let badgeTxt = "Verrouillée";
      let cardCls = "locked";

      if (status === "approved") {
        badgeCls = "badge-done"; badgeTxt = "Validée ✓"; cardCls = "done";
      } else if (status === "pending") {
        badgeCls = "badge-pending"; badgeTxt = "En attente"; cardCls = "open-able";
      } else if (status === "rejected") {
        badgeCls = "badge-photo"; badgeTxt = "Photo refusée"; cardCls = "open-able";
      } else if (answered) {
        badgeCls = "badge-photo"; badgeTxt = "Photo à envoyer"; cardCls = "open-able";
      } else if (unlocked) {
        badgeCls = "badge-open"; badgeTxt = "Disponible"; cardCls = "open-able";
      }

      const isOpen = session.openEnigma === e.id;
      if (isOpen) cardCls += " open";

      const card = document.createElement("div");
      card.className = `enigma ${cardCls}`;
      card.dataset.id = e.id;

      let bodyHtml = "";
      if (!unlocked && status !== "approved") {
        bodyHtml = `<p class="enigma-hint" style="padding-top:1rem">🔒 Validez l’étape précédente pour débloquer celle-ci.</p>`;
      } else if (status === "approved") {
        bodyHtml = `
          <div class="enigma-riddle">${e.riddle}</div>
          <div class="photo-status approved">✓ Étape validée par l’organisateur. Lieu : ${e.location}</div>
        `;
      } else if (!answered) {
        bodyHtml = `
          <div class="enigma-riddle">${e.riddle}</div>
          <p class="enigma-hint">💡 ${e.hint}</p>
          <form class="enigma-form" data-id="${e.id}">
            <input class="input" type="text" placeholder="Votre réponse…" autocomplete="off" spellcheck="false" />
            <button type="submit" class="btn btn-primary btn-sm">Valider</button>
          </form>
          <div class="ev-fb" id="fb-${e.id}"></div>
        `;
      } else {
        // answered → photo step
        bodyHtml = `
          <div class="enigma-riddle">${e.riddle}</div>
          <div class="photo-zone">
            <h4>📍 ${e.location}</h4>
            <p>${e.photoHint}</p>
            ${sub && sub.photoData ? `<img class="photo-preview" src="${sub.photoData}" alt="Votre photo" />` : ""}
            ${status === "pending" ? `
              <div class="photo-status pending">⏳ Photo envoyée — en attente de validation par l’organisateur.</div>
            ` : status === "rejected" ? `
              <div class="photo-status rejected">✗ Photo refusée. ${sub && sub.note ? sub.note : "Réessayez avec une meilleure photo."}</div>
              <label class="btn btn-ghost btn-sm" style="margin-top:.8rem;cursor:pointer">
                Renvoyer une photo
                <input type="file" accept="image/*" capture="environment" hidden data-enigma="${e.id}" class="photo-input" />
              </label>
            ` : `
              <label class="btn btn-primary btn-sm" style="cursor:pointer">
                📷 Prendre / choisir une photo
                <input type="file" accept="image/*" capture="environment" hidden data-enigma="${e.id}" class="photo-input" />
              </label>
            `}
          </div>
        `;
      }

      card.innerHTML = `
        <div class="enigma-head">
          <span class="enigma-num">${String(e.id).padStart(2, "0")}</span>
          <span class="enigma-title">${e.title}</span>
          <span class="enigma-badge ${badgeCls}">${badgeTxt}</span>
        </div>
        <div class="enigma-body">${bodyHtml}</div>
      `;
      list.appendChild(card);
    });

    // events
    $$(".enigma-head").forEach((h) => {
      h.addEventListener("click", () => {
        const id = parseInt(h.closest(".enigma").dataset.id, 10);
        session.openEnigma = session.openEnigma === id ? null : id;
        renderHunt();
      });
    });

    $$(".enigma-form").forEach((f) => {
      f.addEventListener("submit", (ev) => {
        ev.preventDefault();
        const id = parseInt(f.dataset.id, 10);
        const val = (f.querySelector(".input").value || "").trim().toLowerCase()
          .normalize("NFD").replace(/[\u0300-\u036f]/g, "");
        checkAnswer(id, val);
      });
    });

    $$(".photo-input").forEach((inp) => {
      inp.addEventListener("change", async (ev) => {
        const file = ev.target.files[0];
        if (!file) return;
        const id = parseInt(inp.dataset.enigma, 10);
        try {
          toast("Compression de la photo…", "ok");
          const data = await compressImage(file, 900, 0.7);
          submitPhoto(id, data);
        } catch (_) {
          toast("Impossible de lire la photo", "err");
        }
      });
    });

    // victory?
    if (done === TOTAL) {
      setTimeout(() => {
        $("#modal-body").innerHTML = `
          <h3>Trésor trouvé ♥</h3>
          <p>Vous avez validé les 12 étapes.<br>Cette chasse n’était qu’un prétexte…<br>Le vrai trésor, c’était le chemin ensemble.</p>
          <button class="btn btn-primary btn-block" id="btn-close-win">Continuer</button>
        `;
        $("#modal").classList.remove("hidden");
        $("#btn-close-win").onclick = () => $("#modal").classList.add("hidden");
      }, 400);
    }
  }

  function checkAnswer(id, val) {
    const e = ENIGMAS.find((x) => x.id === id);
    const team = currentTeam();
    if (!e || !team) return;

    const normalized = e.answer.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    if (val === normalized) {
      if (!team.progress[id]) team.progress[id] = {};
      team.progress[id].answered = true;
      save();
      session.openEnigma = id;
      toast("Bonne réponse ! À vous le lieu 📷", "ok");
      renderHunt();
    } else {
      toast("Ce n’est pas la bonne réponse…", "err");
    }
  }

  function submitPhoto(enigmaId, photoData) {
    const team = currentTeam();
    if (!team) return;

    // remove previous pending/rejected for this enigma
    db.submissions = db.submissions.filter(
      (s) => !(s.teamCode === session.teamCode && s.enigmaId === enigmaId && s.status !== "approved")
    );

    const sub = {
      id: "S" + Date.now(),
      teamCode: session.teamCode,
      teamName: team.name,
      enigmaId,
      enigmaTitle: ENIGMAS.find((e) => e.id === enigmaId).title,
      photoData,
      status: "pending",
      note: "",
      created: Date.now()
    };
    db.submissions.push(sub);

    if (!team.progress[enigmaId]) team.progress[enigmaId] = {};
    team.progress[enigmaId].status = "pending";
    team.progress[enigmaId].answered = true;

    save();
    toast("Photo envoyée — en attente de validation", "ok");
    renderHunt();
  }

  // ---------- Admin ----------
  function renderAdmin() {
    if (!db.adminLogged) {
      $("#admin-login").hidden = false;
      $("#admin-panel").hidden = true;
      return;
    }
    $("#admin-login").hidden = true;
    $("#admin-panel").hidden = false;

    const teams = Object.entries(db.teams);
    const pending = db.submissions.filter((s) => s.status === "pending");
    const validated = db.submissions.filter((s) => s.status === "approved");

    $("#adm-teams").textContent = teams.length;
    $("#adm-pending").textContent = pending.length;
    $("#adm-validated").textContent = validated.length;

    // pending list
    const list = $("#admin-pending");
    list.innerHTML = "";
    if (pending.length === 0) {
      list.innerHTML = `<p class="muted center" id="admin-empty">Aucune photo en attente.</p>`;
    } else {
      pending.forEach((s) => {
        const card = document.createElement("div");
        card.className = "pending-card";
        card.innerHTML = `
          <img src="${s.photoData}" alt="Photo soumise" />
          <div class="pending-info">
            <h4>${s.teamName}</h4>
            <p>Étape ${s.enigmaId} — ${s.enigmaTitle}</p>
            <p>${new Date(s.created).toLocaleString("fr-FR")}</p>
          </div>
          <div class="pending-actions">
            <button class="btn btn-success btn-sm" data-approve="${s.id}">Valider</button>
            <button class="btn btn-danger btn-sm" data-reject="${s.id}">Refuser</button>
          </div>
        `;
        list.appendChild(card);
      });

      $$("[data-approve]").forEach((b) => {
        b.addEventListener("click", () => moderate(b.dataset.approve, "approved"));
      });
      $$("[data-reject]").forEach((b) => {
        b.addEventListener("click", () => {
          const note = prompt("Raison du refus (optionnel) :") || "";
          moderate(b.dataset.reject, "rejected", note);
        });
      });
    }

    // teams list
    const tlist = $("#admin-teams");
    tlist.innerHTML = "";
    if (teams.length === 0) {
      tlist.innerHTML = `<p class="muted">Aucune équipe pour le moment.</p>`;
    } else {
      teams.forEach(([code, t]) => {
        const done = validatedCount(t);
        const row = document.createElement("div");
        row.className = "team-row";
        row.innerHTML = `
          <div>
            <strong>${t.name}</strong>
            <span> · ${t.members.join(" & ")} · Code ${code}</span>
          </div>
          <span>${done}/${TOTAL} validées</span>
        `;
        tlist.appendChild(row);
      });
    }
  }

  function moderate(subId, status, note = "") {
    const sub = db.submissions.find((s) => s.id === subId);
    if (!sub) return;
    sub.status = status;
    sub.note = note;

    const team = db.teams[sub.teamCode];
    if (team) {
      if (!team.progress[sub.enigmaId]) team.progress[sub.enigmaId] = {};
      team.progress[sub.enigmaId].status = status;
      team.progress[sub.enigmaId].answered = true;
    }
    save();
    toast(status === "approved" ? "Photo validée ✓" : "Photo refusée", status === "approved" ? "ok" : "err");
    renderAdmin();
  }

  // ---------- Events ----------
  function bind() {
    // nav
    $$("[data-view]").forEach((el) => {
      el.addEventListener("click", (e) => {
        e.preventDefault();
        showView(el.dataset.view);
      });
    });

    $("#btn-menu").addEventListener("click", () => {
      $("#nav").classList.toggle("open");
    });

    window.addEventListener("scroll", () => {
      $("#header").classList.toggle("scrolled", window.scrollY > 20);
    });

    // register
    $("#form-register").addEventListener("submit", (e) => {
      e.preventDefault();
      const name = $("#reg-team").value.trim();
      const p1 = $("#reg-p1").value.trim();
      const p2 = $("#reg-p2").value.trim();
      if (!name || !p1) return;
      if (p2 && p1.toLowerCase() === p2.toLowerCase()) {
        toast("Les deux prénoms doivent être différents", "err");
        return;
      }
      registerTeam(name, p1, p2 || null);
    });

    // login team
    $("#form-login-team").addEventListener("submit", (e) => {
      e.preventDefault();
      const code = $("#login-code").value.trim().toUpperCase();
      if (db.teams[code]) {
        session.teamCode = code;
        save();
        updateHeader();
        toast("Bienvenue " + db.teams[code].name, "ok");
        showView("hunt");
      } else {
        toast("Code équipe introuvable", "err");
      }
    });

    // admin login
    $("#form-admin").addEventListener("submit", (e) => {
      e.preventDefault();
      if ($("#admin-pass").value === ADMIN_PASS) {
        db.adminLogged = true;
        sessionStorage.setItem(STORAGE + "_admin", "1");
        toast("Connecté", "ok");
        renderAdmin();
      } else {
        toast("Mot de passe incorrect", "err");
      }
    });

    $("#btn-admin-logout").addEventListener("click", () => {
      db.adminLogged = false;
      sessionStorage.removeItem(STORAGE + "_admin");
      renderAdmin();
    });

    $("#btn-reset-all").addEventListener("click", () => {
      if (!confirm("Supprimer TOUTES les équipes et photos ? Irréversible.")) return;
      db.teams = {};
      db.submissions = [];
      session.teamCode = null;
      save();
      updateHeader();
      renderAdmin();
      toast("Données effacées", "ok");
    });

    $("#modal").addEventListener("click", (e) => {
      if (e.target === $("#modal")) $("#modal").classList.add("hidden");
    });
  }

  // ---------- Boot ----------
  function boot() {
    load();
    bind();
    updateHeader();
    if (session.teamCode && db.teams[session.teamCode]) {
      // stay on home, user can click "Ma chasse"
    }
    setTimeout(() => $("#loader").classList.add("done"), 1200);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
