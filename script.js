const signatureProject = {name:"Email Signature",tagline:"A brand signature for every email",category:"Brand Design",slug:"email-signature",image:"./作品 邮箱签名/Frame 2147230653.png"};
const projects = [...(window.extraProjects || []), signatureProject];
const track = document.querySelector("#project-track");
const list = document.querySelector("#project-list");
const projectSection = document.querySelector(".projects");
const projectImage = project => project.image && project.image.includes('?') ? project.image + '&cover=22' : project.image + '?cover=22';
const projectHref = project => project.slug === "email-signature" ? "./email-signature.html" : `./case-study.html?project=${encodeURIComponent(project.slug)}`;
const cardMarkup = (project, index) => `<a class="project-card projects_card_wrap swiper-slide" data-project="${project.slug}" href="${projectHref(project)}" aria-label="${project.name}: ${project.tagline}"><div class="card-copy projects_card_content"><h2 class="card-title projects_card_title">${project.name}</h2><p class="card-subtitle projects_card_description">${project.tagline}</p></div><div class="card-visual projects_card_thumbnail"><img src="${projectImage(project)}" alt="${project.name}" loading="lazy" decoding="async"></div></a>`;

track.innerHTML = projects.map((project, index) => cardMarkup(project, index)).join("");
const listProjects = projects;
const galleryAssets = {
  "email-signature":[["./作品 邮箱签名/Frame 2147230653.png","portrait"],["./作品 邮箱签名/Frame 2147230654.png","portrait"],["./作品 邮箱签名/Frame 2147230655.png","portrait"],["./作品 邮箱签名/Frame 2147230656.png","portrait"],["./作品 邮箱签名/Frame 2147230657.png","portrait"],["./作品 邮箱签名/Frame 2147230658.png","portrait"],["./作品 邮箱签名/Frame 2147230659.png","portrait"],["./作品 邮箱签名/Frame 2147230660.png","portrait"],["./作品 邮箱签名/Frame 2147230661.png","portrait"],["./作品 邮箱签名/Frame 2147230667.png","portrait"]]
};
Object.assign(galleryAssets, window.extraGalleryAssets || {});
const galleryMarkup = slug => (galleryAssets[slug] || []).map(([file, ratio]) => {
  const src = file.includes("?") ? file + "&v=18" : file + "?v=18";
  return file.includes(".mp4")
    ? `<video class="list-gallery-media is-${ratio}" src="${src}" muted loop playsinline preload="metadata" aria-hidden="true"></video>`
    : `<img class="list-gallery-media is-${ratio}" src="${src}" alt="" loading="lazy" decoding="async">`;
}).join("");
list.innerHTML = listProjects.map((project, index) => `<a class="list-item" data-project="${project.slug}" style="--row:${index}" href="${projectHref(project)}"><div class="list-row"><span class="list-name">${project.name}</span><span class="list-tagline">${project.tagline}</span><span class="list-category">${project.category}</span></div><div class="list-gallery" aria-hidden="true"><div class="list-gallery-track">${galleryMarkup(project.slug)}</div></div></a>`).join("");

const languageCopy = {
  en: {labels:{footerSlogan:"Let substance surface",skipContent:"Skip to main content",navWork:"Work",navApproach:"Approach",navAbout:"About",navContact:"Contact",pageTitle:"OUR WORK",grid:"Grid",list:"List",contactUs:"Contact us",address:"Address",navLabel:"Main navigation",viewLabel:"Project view",languageLabel:"Language"}},
  zh: {
    labels:{footerSlogan:"让内在价值浮现",skipContent:"跳至主要内容",navWork:"作品",navApproach:"设计方法",navAbout:"关于我们",navContact:"联系",pageTitle:"精选作品",grid:"网格",list:"列表",contactUs:"联系我们",address:"地址",navLabel:"主导航",viewLabel:"作品视图",languageLabel:"语言"},
    projects:{"email-signature":["让每一封邮件成为品牌名片","品牌设计","邮箱签名"]}
  }
};
languageCopy.en.projects = {};
languageCopy.zh.projects = languageCopy.zh.projects || {};
(window.extraProjects || []).forEach(project => {
  languageCopy.en.projects[project.slug] = [project.tagline, project.category, project.name];
  languageCopy.zh.projects[project.slug] = [project.taglineZh, project.categoryZh, project.nameZh];
});
let currentLanguage = "en";
const languageButtons = [...document.querySelectorAll("[data-language]")];
function applyLanguage(language) {
  currentLanguage = language;
  const copy = languageCopy[language];
  document.documentElement.lang = language === "zh" ? "zh-CN" : "en";
  document.title = language === "zh" ? "作品 | inch grey" : "Work | inch grey";
  requestAnimationFrame(() => window.dispatchEvent(new Event("resize")));
  document.querySelectorAll("[data-i18n]").forEach(element => { element.textContent = copy.labels[element.dataset.i18n]; });
  document.querySelector(".nav-pill")?.setAttribute("aria-label", copy.labels.navLabel);
  document.querySelector(".view-switch").setAttribute("aria-label", copy.labels.viewLabel);
  document.querySelector(".language-switch")?.setAttribute("aria-label", copy.labels.languageLabel);
  document.querySelectorAll("[data-project]").forEach(element => {
    const translated = copy.projects?.[element.dataset.project];
    const sourceProject = projects.find(project => project.slug === element.dataset.project);
    if (!sourceProject) return;
    const name = element.querySelector(".card-title, .list-name");
    const tagline = element.querySelector(".card-subtitle, .list-tagline");
    const category = element.querySelector(".list-category");
    if (name) name.textContent = language === "zh" && translated?.[2] ? translated[2] : sourceProject.name;
    if (tagline) tagline.textContent = language === "zh" && translated?.[0] ? translated[0] : sourceProject.tagline;
    if (category) category.textContent = language === "zh" && translated?.[1] ? translated[1] : sourceProject.category;
    if (element.classList.contains("project-card")) {
      element.setAttribute("aria-label", `${name.textContent}: ${tagline.textContent}`);
    }
  });
  languageButtons.forEach(button => {
    const active = button.dataset.language === language;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
}
languageButtons.forEach(button => button.addEventListener("click", () => applyLanguage(button.dataset.language)));

const playRowVideos = row => row.querySelectorAll("video").forEach(video => { video.play().catch(() => {}); });
const pauseRowVideos = row => row.querySelectorAll("video").forEach(video => video.pause());
list.addEventListener("pointerover", event => {
  const row = event.target.closest(".list-item");
  if (row && !row.contains(event.relatedTarget)) playRowVideos(row);
});
list.addEventListener("pointerout", event => {
  const row = event.target.closest(".list-item");
  if (row && !row.contains(event.relatedTarget)) pauseRowVideos(row);
});
list.addEventListener("focusin", event => { const row = event.target.closest(".list-item"); if (row) playRowVideos(row); });
list.addEventListener("focusout", event => { const row = event.target.closest(".list-item"); if (row && !row.contains(event.relatedTarget)) pauseRowVideos(row); });

const viewButtons = [...document.querySelectorAll(".view-button")];
const projectWindow = document.querySelector(".project-window");
let viewTimer;
let carousel;
let revealFrame;
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

// Clip driven by Swiper's normalized slide progress (smooth -1 -> 0 -> 1);
// falls back to geometric distance when Swiper is unavailable.
function applyClip(sw) {
  if (projectSection.classList.contains("list-view")) return;
  const slides = sw?.slides?.length ? sw.slides : [...track.querySelectorAll(".project-card")];
  let bounds = null;
  let center = 0;
  slides.forEach(slide => {
    const thumb = slide.querySelector(".projects_card_thumbnail");
    if (!thumb) return;
    let p;
    if (typeof slide.progress === "number") {
      p = Math.abs(slide.progress);
    } else {
      if (!bounds) { bounds = projectWindow.getBoundingClientRect(); center = bounds.left + bounds.width / 2; }
      const r = slide.getBoundingClientRect();
      if (r.right < 0 || r.left > bounds.right) return;
      p = Math.abs(r.left + r.width / 2 - center) / Math.max(r.width, 1);
    }
    const inset = Math.min(60, 20 * p);
    thumb.style.clipPath = `inset(0 0 ${inset.toFixed(2)}% 0)`;
  });
}
function tickCrop(sw) {
  cancelAnimationFrame(revealFrame);
  const loop = () => {
    applyClip(sw);
    if (sw && sw.animating) revealFrame = requestAnimationFrame(loop);
  };
  revealFrame = requestAnimationFrame(loop);
}
viewButtons.forEach(button => button.addEventListener("click", () => {
  const isList = button.dataset.view === "list";
  if (projectSection.classList.contains(isList ? "list-view" : "grid-view")) return;
  clearTimeout(viewTimer);
  projectSection.classList.remove("is-switching");
  void projectSection.offsetHeight;
  projectSection.classList.add("is-switching");
  viewButtons.forEach(item => {
    const active = item === button;
    item.classList.toggle("active", active);
    item.setAttribute("aria-pressed", String(active));
  });
  list.setAttribute("aria-hidden", String(!isList));
  list.inert = !isList;
  projectWindow.inert = isList;
  if (carousel?.autoplay) isList ? carousel.autoplay.stop() : carousel.autoplay.start();
  projectSection.classList.toggle("list-view", isList);
  projectSection.classList.toggle("grid-view", !isList);
  if (!isList) tickCrop(carousel);
  viewTimer = window.setTimeout(() => projectSection.classList.remove("is-switching"), 950);
}));
list.inert = true;

function initCarousel() {
  if (!window.Swiper) return;
  try {
    if (!carousel) {
      carousel = new Swiper(projectWindow, {
        slidesPerView: "auto", watchSlidesProgress: true, followFinger: false,
        loop: true, loopAdditionalSlides: 10, centeredSlides: true, threshold: 8,
        autoplay: { delay: 2000, disableOnInteraction: false, pauseOnMouseEnter: true },
        slideToClickedSlide: false, autoHeight: false, freeMode: false,
        speed: reducedMotion.matches ? 0 : 600,
        mousewheel: { enabled: true, forceToAxis: true },
        keyboard: { enabled: true, onlyInViewport: true },
        slideActiveClass: "is-active", slideDuplicateActiveClass: "is-active",
        on: {
          init(sw) { applyClip(sw); },
          setTranslate(sw) { applyClip(sw); },
          transitionStart(sw) { tickCrop(sw); },
          resize(sw) { applyClip(sw); }
        }
      });
    }
  } catch (err) {
    carousel = null;
    console.warn("Swiper init failed:", err);
  }
  applyClip(carousel);
}
initCarousel();
window.addEventListener("load", initCarousel);
window.addEventListener("load", () => tickCrop(carousel));
window.addEventListener("resize", () => tickCrop(carousel));
// Re-tier once thumbnail images finish loading (geometry becomes final).
track.querySelectorAll("img").forEach(img => {
  if (img.complete) return;
  img.addEventListener("load", () => tickCrop(carousel), { once: true });
});

document.querySelectorAll("#year, [data-dynamic-year]").forEach(el => el.textContent = new Date().getFullYear());
applyLanguage("en");
