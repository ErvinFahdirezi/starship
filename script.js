/* ============================================================
   STARSHIP AGENCY — INTERACTIVE PORTFOLIO SCRIPT
   ============================================================ */

(function () {
  "use strict";

  // 1. DATA KREATOR INTI (Hero Arch + About Carousel)
  var membersData = [
    {
      name: "Dhannisa Carolina",
      division: "Front-End & UI Engineer",
      photo: "assets/img/members/dhannisa.jpg",
      bio: "Merancang arsitektur antarmuka HTML5, sistem warna Pastel Earth, serta pengalaman interaktif JavaScript yang hangat dan responsif untuk klien kami.",
      skills: "HTML5, CSS3, Bootstrap 4.6, JavaScript DOM, dan AI Visual Prompting untuk kebutuhan produksi media kreatif.",
      apps: [
        { code: "HTML", name: "HTML5 & CSS3" },
        { code: "JS", name: "JavaScript" },
        { code: "BS4", name: "Bootstrap 4.6" },
        { code: "AI", name: "Generative AI" }
      ]
    },
    {
      name: "Hafidz Sidiq",
      division: "Web & System Developer",
      photo: "assets/img/members/siddiq.jpg",
      bio: "Membangun sistem layout responsif dan integrasi komponen web modern berbasis HTML5, CSS3, serta Bootstrap 4.6 agar tampil konsisten di berbagai perangkat.",
      skills: "HTML5, CSS3, Bootstrap 4.6 Grid System, Responsive Web Design, Color Grading, serta AI Concept Art.",
      apps: [
        { code: "HTML", name: "HTML5 & CSS3" },
        { code: "BS4", name: "Bootstrap 4.6" },
        { code: "Pr", name: "Adobe Premiere Pro" },
        { code: "VS", name: "VS Code" }
      ]
    },
    {
      name: "Angkasa Amaanullah",
      division: "Motion & Production Lead",
      photo: "assets/img/members/angkasa.jpg",
      bio: "Memimpin produksi audio-video mulai dari pengambilan gambar menggunakan stabilizer gimbal, penyuntingan multi-kamera, hingga color grading sinematik.",
      skills: "Gimbal Camera Movement (10 Gerakan), Produksi Audio-Video Podcast, Pencahayaan Studio, dan AI Prompt Engineering.",
      apps: [
        { code: "Pr", name: "Adobe Premiere Pro" },
        { code: "Au", name: "Adobe Audition" },
        { code: "Cam", name: "Gimbal & Kamera" },
        { code: "AI", name: "Generative AI" }
      ]
    },
    {
      name: "Alif Satrio",
      division: "Creative & Visual Director",
      photo: "assets/img/members/alip.jpg",
      bio: "Merancang arah desain editorial, komposisi layout, serta identitas visual yang hangat, autentik, dan berkarakter untuk setiap proyek klien kami.",
      skills: "Art Direction, UI/UX Layout, Visual Storytelling, 9 Teknik Cutting Video Editing, dan AI Concept Art.",
      apps: [
        { code: "UI", name: "Desain & Layout" },
        { code: "Pr", name: "Adobe Premiere Pro" },
        { code: "Ai", name: "Adobe Illustrator" },
        { code: "AI", name: "Generative AI" }
      ]
    }
  ];

  var currentMemberIndex = 0;

  function renderActiveMember(index) {
    currentMemberIndex = (index + membersData.length) % membersData.length;
    var m = membersData[currentMemberIndex];

    document.getElementById("aboutMemberName").textContent = m.name;
    document.getElementById("aboutMemberBadge").textContent = m.division;
    document.getElementById("aboutMemberBio").textContent = m.bio;
    document.getElementById("aboutMemberSkills").textContent = m.skills;

    var photoEl = document.getElementById("aboutMemberPhoto");
    photoEl.src = m.photo;
    photoEl.alt = "Foto " + m.name;

    var appGrid = document.getElementById("aboutAppGrid");
    appGrid.innerHTML = m.apps
      .map(function (app, idx) {
        var padClass = idx < 3 ? "pr-2" : "";
        return (
          '<div class="col-3 ' + padClass + '">' +
          '  <div class="app-box" title="' + app.name + '">' +
          "    <span>" + app.code + "</span>" +
          "  </div>" +
          "</div>"
        );
      })
      .join("");

    document.querySelectorAll(".arch-card").forEach(function (el) {
      el.classList.toggle("active", Number(el.getAttribute("data-member-index")) === currentMemberIndex);
    });

    document.querySelectorAll("#memberDots .dot-btn").forEach(function (el) {
      el.classList.toggle("active", Number(el.getAttribute("data-member-index")) === currentMemberIndex);
    });
  }

  document.getElementById("prevMemberBtn").addEventListener("click", function () {
    renderActiveMember(currentMemberIndex - 1);
  });

  document.getElementById("nextMemberBtn").addEventListener("click", function () {
    renderActiveMember(currentMemberIndex + 1);
  });

  document.querySelectorAll(".arch-card, #memberDots .dot-btn").forEach(function (el) {
    el.addEventListener("click", function () {
      var idx = Number(el.getAttribute("data-member-index"));
      renderActiveMember(idx);
      if (el.classList.contains("arch-card")) {
        document.getElementById("about").scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  // 2. DATA VIDEO PRODUCTION
  var tpavDetails = {
    "cg-3": {
      category: "Video Color Grading",
      title: "Color Correction & Grading — Training Footage",
      desc: "Penerapan color correction dan color grading oleh tim produksi starship di Adobe Premiere Pro lengkap dengan dokumentasi timeline.",
      concept: "Penyesuaian tone hangat-natural pada footage potret dengan transisi wipe perbandingan sebelum & sesudah grading.",
      technique: "Color Correction, Exposure, Contrast, White Balance, Saturation & Nested Sequence Wipe di Adobe Premiere Pro.",
      timeline: "assets/img/tpav/timeline-color-grading-angkasa.png"
    },
    "cutting": {
      category: "9 Teknik Cutting",
      title: "Eksplorasi 9 Teknik Cutting Sinematik",
      desc: "Video produksi yang memadukan 9 teknik pemotongan adegan agar alur cerita terasa mengalir, dinamis, dan tepat ritme.",
      concept: "Menyatukan berbagai transisi adegan aksi dan dialog tanpa terasa patah menggunakan timing potongan yang presisi.",
      technique: "Jump Cut, Match Cut, Cut on Action, L-Cut, J-Cut, Cross Cut (Parallel Editing), Cutaway, Montage, dan Smash Cut di Adobe Premiere Pro.",
      timeline: "assets/img/tpav/timeline-cutting.svg"
    },
    "gimbal": {
      category: "Gimbal Movement",
      title: "10 Gerakan Kamera Stabilizer Sinematik",
      desc: "Produksi visual menggunakan stabilizer gimbal yang memadukan kelancaran pergerakan kamera dengan ketepatan komposisi objek.",
      concept: "Menampilkan 10 variasi pergerakan kamera sinematik secara berkesinambungan dan stabil.",
      technique: "Pan, Tilt, Follow/Tracking, Dolly In, Dolly Out, Truck, Orbit 360, Reveal Shot, Low Mode, dan Inception/Roll Shot.",
      timeline: "assets/img/tpav/timeline-gimbal.svg"
    }
  };

  // 3. DATA KARYA AI (35 KARYA TERUNGGAH)
  var creators = ["Dhannisa Carolina", "Hafidz Sidiq", "Angkasa Amaanullah", "Alif Satrio"];

  var novelTitles = [
    "Langit di Ujung Orbit", "Jejak Cahaya Senja", "Kronik Kota Kaca", "Di Balik Nebula",
    "Kode Rahasia Malam", "Pelayar Bintang Utara", "Gema dari Andromeda", "Pustaka Waktu",
    "Senandung Hujan Besi", "Kunci Dimensi Ketujuh", "Lentera di Stasiun 9", "Bayangan Horizon",
    "Harmoni Dua Dunia", "Melodi Komet Biru", "Arsitek Mimpi", "Ekspedisi Titik Nol"
  ];

  var mobilTitles = [
    "Hyperion EV Concept", "AeroVeloce GT-X", "Nebula Cyber Coupe",
    "Apex Drift R9", "Solaris Roadster", "Titan Offroad 4x4",
    "Vortex Le Mans Prototype", "Mirage Urban Micro-EV", "Stratos Carbon Edition",
    "Kinetix Rally Turbo", "Zenith Luxury Sedan", "Orion Track Monster"
  ];

  var posterTitles = [
    "Kopi Nusantara — Aroma Pagi", "Sneakers AeroStep 2026", "Headphone Pulse Pro", "Parfum Midnight Bloom",
    "Energi Drink VoltX", "Kamera Mirrorless Nova", "Matcha Artisan Bar", "Smartwatch Chronos S",
    "Festival Musik Senja", "Skincare HydraGlow", "Sepeda Listrik UrbanGo", "Es Krim Gelato Tropis"
  ];

  var animalTitles = [
    "Harimau Sumatra Neon", "Rubah Arktik Kristal", "Burung Hantu Mekanik", "Singa Emas Savana",
    "Kupu-Kupu Kosmik", "Serigala Aurora", "Elang Jawa Futuristik", "Paus Bintang Laut Dalam",
    "Panda Bambu Cyber", "Rusa Hutan Cahaya", "Kucing Angkasa", "Naga Komodo Obsidian"
  ];

  var realAiImages = {
    "novel-1": "assets/img/ai/novel/real-dhannisa-1.png",
    "novel-5": "assets/img/ai/novel/real-siddiq-1.jpg",
    "novel-6": "assets/img/ai/novel/real-siddiq-2.png",
    "novel-7": "assets/img/ai/novel/real-siddiq-3.png",
    "novel-9": "assets/img/ai/novel/real-angkasa-1.jpg",
    "novel-10": "assets/img/ai/novel/real-angkasa-2.jpg",
    "novel-13": "assets/img/ai/novel/real-alip-1.jpg",
    "novel-14": "assets/img/ai/novel/real-alip-2.jpg",
    "mobil-1": "assets/img/ai/mobil/real-dhannisa-1.png",
    "mobil-2": "assets/img/ai/mobil/real-dhannisa-2.png",
    "mobil-3": "assets/img/ai/mobil/real-dhannisa-3.jpeg",
    "mobil-4": "assets/img/ai/mobil/real-siddiq-1.jpg",
    "mobil-5": "assets/img/ai/mobil/real-siddiq-2.jpg",
    "mobil-6": "assets/img/ai/mobil/real-siddiq-3.jpg",
    "mobil-7": "assets/img/ai/mobil/real-angkasa-1.jpg",
    "mobil-8": "assets/img/ai/mobil/real-angkasa-2.jpg",
    "mobil-9": "assets/img/ai/mobil/real-angkasa-3.jpg",
    "poster-1": "assets/img/ai/poster/real-dhannisa-1.png",
    "poster-2": "assets/img/ai/poster/real-dhannisa-2.png",
    "poster-3": "assets/img/ai/poster/real-dhannisa-3.png",
    "poster-4": "assets/img/ai/poster/real-siddiq-1.jpg",
    "poster-5": "assets/img/ai/poster/real-siddiq-2.jpg",
    "poster-6": "assets/img/ai/poster/real-siddiq-3.jpg",
    "poster-7": "assets/img/ai/poster/real-angkasa-1.jpeg",
    "poster-8": "assets/img/ai/poster/real-angkasa-2.jpeg",
    "poster-9": "assets/img/ai/poster/real-angkasa-3.jpeg",
    "animal-1": "assets/img/ai/animal/real-dhannisa-1.png",
    "animal-2": "assets/img/ai/animal/real-dhannisa-2.png",
    "animal-3": "assets/img/ai/animal/real-dhannisa-3.png",
    "animal-4": "assets/img/ai/animal/real-siddiq-1.jpg",
    "animal-5": "assets/img/ai/animal/real-siddiq-2.jpg",
    "animal-6": "assets/img/ai/animal/real-siddiq-3.jpg",
    "animal-7": "assets/img/ai/animal/real-angkasa-1.jpeg",
    "animal-8": "assets/img/ai/animal/real-angkasa-2.jpeg",
    "animal-9": "assets/img/ai/animal/real-angkasa-3.jpeg"
  };

  var aiWorks = [];

  novelTitles.forEach(function (title, idx) {
    var i = idx + 1;
    var creator = creators[Math.floor(idx / 4)];
    var key = "novel-" + i;
    if (!realAiImages[key]) return;
    aiWorks.push({
      id: key,
      categoryKey: "novel",
      categoryLabel: "Cover Novel AI",
      title: title,
      creator: creator,
      img: realAiImages[key],
      desc: "Desain sampul novel fiksi visual yang dihasilkan menggunakan Generative AI dengan penekanan komposisi tipografi, mood atmosferik, dan storytelling visual oleh " + creator + "."
    });
  });

  mobilTitles.forEach(function (title, idx) {
    var i = idx + 1;
    var creator = creators[Math.floor(idx / 3)];
    var key = "mobil-" + i;
    if (!realAiImages[key]) return;
    aiWorks.push({
      id: key,
      categoryKey: "mobil",
      categoryLabel: "AI Mobil",
      title: title,
      creator: creator,
      img: realAiImages[key],
      desc: "Konsep desain otomotif futuristik dengan refleksi studio lighting yang realistis dan detail aerodinamika bodi oleh " + creator + "."
    });
  });

  posterTitles.forEach(function (title, idx) {
    var i = idx + 1;
    var creator = creators[Math.floor(idx / 3)];
    var key = "poster-" + i;
    if (!realAiImages[key]) return;
    aiWorks.push({
      id: key,
      categoryKey: "poster",
      categoryLabel: "Poster Iklan AI",
      title: title,
      creator: creator,
      img: realAiImages[key],
      desc: "Karya poster promosi produk komersial berbasis AI dengan fokus pencahayaan produk, hierarki visual, dan daya tarik iklan oleh " + creator + "."
    });
  });

  animalTitles.forEach(function (title, idx) {
    var i = idx + 1;
    var creator = creators[Math.floor(idx / 3)];
    var key = "animal-" + i;
    if (!realAiImages[key]) return;
    aiWorks.push({
      id: key,
      categoryKey: "animal",
      categoryLabel: "AI Binatang",
      title: title,
      creator: creator,
      img: realAiImages[key],
      desc: "Ilustrasi fauna tematik berbasis AI yang memadukan tekstur detail bulu/sisik alami dengan sentuhan pencahayaan artistik oleh " + creator + "."
    });
  });

  function createAiCardHtml(item, extraWrapClass, extraCardClass) {
    var wrapCls = extraWrapClass ? " " + extraWrapClass : "";
    var cardCls = extraCardClass ? " " + extraCardClass : "";
    return (
      '<article class="ai-card' + cardCls + '" data-ai-id="' + item.id + '" role="button" tabindex="0">' +
      '  <div class="ai-card-img-wrap' + wrapCls + '">' +
      '    <img src="' + item.img + '" alt="' + item.title + ' — ' + item.creator + '" loading="lazy">' +
      "  </div>" +
      '  <div class="ai-card-body">' +
      '    <div class="ai-card-title text-truncate">' + item.title + "</div>" +
      '    <div class="ai-card-creator">' + item.creator + "</div>" +
      "  </div>" +
      "</article>"
    );
  }

  function renderEmptyState(label) {
    return '<div class="col-12"><p class="mono-meta mb-0 py-3">Belum ada karya ' + label + " untuk anggota ini.</p></div>";
  }

  function renderAiSections(creatorFilter) {
    var filtered = aiWorks.filter(function (w) {
      return creatorFilter === "all" || w.creator === creatorFilter;
    });

    // 1. Novel (rows of 4, natural aspect ratio)
    var novels = filtered.filter(function (w) { return w.categoryKey === "novel"; });
    document.getElementById("aiNovelGrid").innerHTML = novels.length
      ? novels.map(function (item) {
          return '<div class="col-6 col-md-3 mb-4">' + createAiCardHtml(item, "", "") + "</div>";
        }).join("")
      : renderEmptyState("Cover Novel");

    // 2. Mobil (Masonry columns — natural aspect ratio, zero cropping)
    var mobils = filtered.filter(function (w) { return w.categoryKey === "mobil"; });
    var mobilGrid = document.getElementById("aiMobilGrid");
    mobilGrid.innerHTML = mobils.length
      ? '<div class="ai-masonry-grid">' +
        mobils.map(function (item) { return createAiCardHtml(item, "", ""); }).join("") +
        "</div>"
      : '<div class="row">' + renderEmptyState("AI Mobil") + "</div>";

    // 3. Poster (3 columns, natural aspect ratio, zero cropping)
    var posters = filtered.filter(function (w) { return w.categoryKey === "poster"; });
    document.getElementById("aiPosterGrid").innerHTML = posters.length
      ? posters.map(function (item) {
          return '<div class="col-6 col-md-4 mb-4">' + createAiCardHtml(item, "", "") + "</div>";
        }).join("")
      : renderEmptyState("Poster Iklan AI");

    // 4. Animal (3 columns, natural aspect ratio, zero cropping)
    var animals = filtered.filter(function (w) { return w.categoryKey === "animal"; });
    document.getElementById("aiAnimalGrid").innerHTML = animals.length
      ? '<div class="row">' +
        animals.map(function (item) {
          return '<div class="col-md-4 mb-4">' + createAiCardHtml(item, "", "") + "</div>";
        }).join("") +
        "</div>"
      : '<div class="row">' + renderEmptyState("AI Binatang") + "</div>";
  }

  renderAiSections("all");

  // Creator Filter Clicks
  document.getElementById("aiCreatorFilter").addEventListener("click", function (e) {
    var btn = e.target.closest("button[data-creator]");
    if (!btn) return;
    document.querySelectorAll("#aiCreatorFilter .btn-filter").forEach(function (b) {
      b.classList.remove("active");
    });
    btn.classList.add("active");
    renderAiSections(btn.getAttribute("data-creator"));
  });

  // 4. EVENT DELEGATION & KEYBOARD ACCESSIBILITY (TPAV MODAL + AI MODAL)
  function openTpavModal(id) {
    var data = tpavDetails[id];
    if (!data) return;
    document.getElementById("tpavModalTitle").textContent = data.title;
    document.getElementById("tpavModalCategory").textContent = data.category;
    document.getElementById("tpavModalDesc").textContent = data.desc;
    document.getElementById("tpavModalConcept").textContent = data.concept;
    document.getElementById("tpavModalTechnique").textContent = data.technique;
    document.getElementById("tpavModalTimeline").src = data.timeline;
    $("#tpavModal").modal("show");
  }

  function openAiModal(id) {
    var item = aiWorks.find(function (w) { return w.id === id; });
    if (!item) return;
    document.getElementById("aiModalTitle").textContent = item.title;
    document.getElementById("aiModalHeading").textContent = item.title;
    document.getElementById("aiModalCategory").textContent = item.categoryLabel;
    document.getElementById("aiModalCreator").textContent = item.creator;
    document.getElementById("aiModalDesc").textContent = item.desc;
    document.getElementById("aiModalImg").src = item.img;
    document.getElementById("aiModalImg").alt = item.title;
    $("#aiModal").modal("show");
  }

  document.addEventListener("click", function (e) {
    var tpavBtn = e.target.closest(".tpav-detail-btn");
    if (tpavBtn) {
      openTpavModal(tpavBtn.getAttribute("data-tpav-id"));
      return;
    }

    var aiCard = e.target.closest(".ai-card[data-ai-id]");
    if (aiCard) {
      openAiModal(aiCard.getAttribute("data-ai-id"));
      return;
    }

    var navLink = e.target.closest("#navbarNav .nav-link");
    if (navLink) {
      $("#navbarNav").collapse("hide");
    }
  });

  document.addEventListener("keydown", function (e) {
    if (e.key !== "Enter" && e.key !== " ") return;
    var active = document.activeElement;
    if (!active) return;

    if (active.classList.contains("arch-card")) {
      e.preventDefault();
      renderActiveMember(Number(active.getAttribute("data-member-index")));
      document.getElementById("about").scrollIntoView({ behavior: "smooth" });
    } else if (active.classList.contains("ai-card") && active.hasAttribute("data-ai-id")) {
      e.preventDefault();
      openAiModal(active.getAttribute("data-ai-id"));
    }
  });

  // 5. COPY EMAIL BUTTON & INTERACTIVE CONTACT FORM
  function copyTextFallback(text) {
    var temp = document.createElement("textarea");
    temp.value = text;
    temp.setAttribute("readonly", "");
    temp.style.position = "fixed";
    temp.style.opacity = "0";
    document.body.appendChild(temp);
    temp.select();
    var ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (err) {}
    document.body.removeChild(temp);
    return ok;
  }

  document.getElementById("copyEmailBtn").addEventListener("click", function () {
    var email = "hello@starship.id";
    var feedback = document.getElementById("copyFeedback");
    function showFeedback(msg) {
      feedback.textContent = msg;
      feedback.classList.remove("d-none");
      setTimeout(function () { feedback.classList.add("d-none"); }, 3000);
    }

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email).then(function () {
        showFeedback("EMAIL BERHASIL DISALIN KE CLIPBOARD.");
      }).catch(function () {
        showFeedback(copyTextFallback(email) ? "EMAIL BERHASIL DISALIN KE CLIPBOARD." : "SALIN MANUAL: " + email);
      });
    } else {
      showFeedback(copyTextFallback(email) ? "EMAIL BERHASIL DISALIN KE CLIPBOARD." : "SALIN MANUAL: " + email);
    }
  });

  var contactForm = document.getElementById("contactForm");
  var contactFormStatus = document.getElementById("contactFormStatus");

  if (contactForm && contactFormStatus) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var nameVal = document.getElementById("contactName").value.trim();
      var emailVal = document.getElementById("contactEmail").value.trim();
      var serviceVal = document.getElementById("contactService").value;
      var msgVal = document.getElementById("contactMessage").value.trim();
      var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      contactFormStatus.classList.remove("d-none", "is-error");

      if (!nameVal || !emailPattern.test(emailVal) || !msgVal) {
        contactFormStatus.classList.add("is-error");
        contactFormStatus.textContent = "Mohon lengkapi nama, alamat email yang valid, dan pesan Anda terlebih dahulu.";
        return;
      }

      var subject = encodeURIComponent("[starship.] Inquiry " + serviceVal + " — " + nameVal);
      var body = encodeURIComponent(
        "Halo tim starship Creative Agency,\n\n" +
        "Nama / Brand: " + nameVal + "\n" +
        "Email: " + emailVal + "\n" +
        "Layanan: " + serviceVal + "\n\n" +
        "Pesan:\n" + msgVal
      );
      var mailtoHref = "mailto:hello@starship.id?subject=" + subject + "&body=" + body;

      contactFormStatus.innerHTML =
        "<strong>Terima kasih, " + nameVal.replace(/</g, "&lt;") + "!</strong> Brief untuk layanan <em>" +
        serviceVal.replace(/</g, "&lt;") +
        '</em> sudah siap dikirim. <a href="' + mailtoHref + '" class="ml-1 font-weight-bold text-accent">Klik di sini untuk kirim via aplikasi Email &rarr;</a>';

      contactForm.reset();
    });
  }

  // 6. THEME TOGGLE (PASTEL EARTH / ESPRESSO NIGHT)
  var themeToggleBtn = document.getElementById("themeToggleBtn");
  var themeToggleLabel = document.getElementById("themeToggleLabel");

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    themeToggleLabel.textContent = theme === "night" ? "NIGHT" : "EARTH";
    themeToggleBtn.setAttribute("aria-pressed", theme === "night" ? "true" : "false");
    try {
      localStorage.setItem("starship_theme_v2", theme);
    } catch (err) {}
  }

  try {
    var savedTheme = localStorage.getItem("starship_theme_v2");
    if (savedTheme === "earth" || savedTheme === "night") {
      applyTheme(savedTheme);
    }
  } catch (err) {}

  themeToggleBtn.addEventListener("click", function () {
    var current = document.documentElement.getAttribute("data-theme") || "earth";
    applyTheme(current === "earth" ? "night" : "earth");
  });
})();
