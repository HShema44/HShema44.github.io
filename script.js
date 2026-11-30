(function () {
  "use strict";

  var root = document.documentElement;
  var motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  var desktopQuery = window.matchMedia("(min-width: 881px)");
  var header = document.querySelector(".site-header");
  var menuButton = document.querySelector(".menu-toggle");
  var nav = document.getElementById("site-nav");
  var heroGrid = document.querySelector(".hero-grid");
  var heroFrame = document.querySelector(".hero-media");
  var heroImg = heroFrame ? heroFrame.querySelector("img") : null;

  root.classList.add("js");

  function revealPassed() {
    if (motionQuery.matches) {
      document.querySelectorAll(".reveal").forEach(function (el) {
        el.classList.add("is-in");
      });
      return;
    }
    document.querySelectorAll(".reveal:not(.is-in)").forEach(function (el) {
      var top = el.getBoundingClientRect().top;
      if (top < window.innerHeight * 0.9) {
        if (top < window.innerHeight * 0.15) el.classList.add("no-delay");
        el.classList.add("is-in");
      }
    });
  }

  revealPassed();
  window.addEventListener("scroll", revealPassed, { passive: true });
  window.addEventListener("hashchange", revealPassed);
  window.addEventListener("resize", revealPassed);

  function onHeaderScroll() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  }

  onHeaderScroll();
  window.addEventListener("scroll", onHeaderScroll, { passive: true });

  function setMenu(open) {
    if (!menuButton || !nav) return;
    menuButton.setAttribute("aria-expanded", open ? "true" : "false");
    nav.classList.toggle("is-open", open);
  }

  if (menuButton && nav) {
    menuButton.addEventListener("click", function () {
      var open = menuButton.getAttribute("aria-expanded") === "true";
      setMenu(!open);
      if (!open) {
        var first = nav.querySelector("a");
        if (first) first.focus();
      }
    });

    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setMenu(false);
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key !== "Escape") return;
      if (menuButton.getAttribute("aria-expanded") !== "true") return;
      setMenu(false);
      menuButton.focus();
    });

    document.addEventListener("click", function (event) {
      if (!header.contains(event.target)) setMenu(false);
    });
  }

  var sections = [];
  if (nav) {
    nav.querySelectorAll("a[href^='#']").forEach(function (link) {
      var id = link.getAttribute("href").slice(1);
      var section = document.getElementById(id);
      if (section) sections.push({ link: link, section: section });
    });
  }

  function markCurrent() {
    if (!sections.length) return;
    var line = window.scrollY + Math.min(180, window.innerHeight * 0.3);
    var current = null;
    sections.forEach(function (item) {
      var top = item.section.getBoundingClientRect().top + window.scrollY;
      if (top <= line) current = item;
    });
    sections.forEach(function (item) {
      if (current && item === current) item.link.setAttribute("aria-current", "true");
      else item.link.removeAttribute("aria-current");
    });
  }

  markCurrent();
  window.addEventListener("scroll", markCurrent, { passive: true });

  function hideImage(img) {
    img.hidden = true;
    if (img.closest(".hero-media")) {
      heroFrame.hidden = true;
      if (heroGrid) heroGrid.classList.add("is-text-only");
      stopParallax();
    }
  }

  function watchImage(img) {
    if (!img) return;
    var fail = function () {
      hideImage(img);
    };
    img.addEventListener("error", fail);
    if (img.complete && img.naturalWidth === 0) fail();
  }

  document.querySelectorAll("img").forEach(watchImage);

  var parallax = false;
  var frameId = 0;
  var onParallaxScroll = null;

  function parallaxFrame() {
    frameId = 0;
    if (!parallax || !heroFrame || !heroImg || heroFrame.hidden) return;
    var rect = heroFrame.getBoundingClientRect();
    var viewH = window.innerHeight || 1;
    var progress = (viewH - rect.top) / (viewH + rect.height);
    var shift = Math.max(-10, Math.min(10, (progress - 0.45) * 20));
    heroImg.style.transform = "translate3d(-50%, calc(-36% + " + shift.toFixed(2) + "px), 0)";
  }

  function startParallax() {
    if (parallax || motionQuery.matches || !desktopQuery.matches) return;
    if (!heroFrame || !heroImg || heroFrame.hidden || heroImg.hidden) return;
    if (heroImg.naturalWidth === 0) return;
    parallax = true;
    onParallaxScroll = function () {
      if (!frameId) frameId = window.requestAnimationFrame(parallaxFrame);
    };
    window.addEventListener("scroll", onParallaxScroll, { passive: true });
    onParallaxScroll();
  }

  function stopParallax() {
    parallax = false;
    if (onParallaxScroll) {
      window.removeEventListener("scroll", onParallaxScroll);
      onParallaxScroll = null;
    }
    if (heroImg) heroImg.style.transform = "";
  }

  if (heroImg) {
    if (heroImg.complete && heroImg.naturalWidth > 0) startParallax();
    heroImg.addEventListener("load", startParallax);
  }

  function onMotionChange() {
    if (motionQuery.matches) {
      document.querySelectorAll(".reveal").forEach(function (el) {
        el.classList.add("is-in");
      });
      stopParallax();
    } else {
      startParallax();
    }
  }

  if (typeof motionQuery.addEventListener === "function") {
    motionQuery.addEventListener("change", onMotionChange);
  }

  if (typeof desktopQuery.addEventListener === "function") {
    desktopQuery.addEventListener("change", function () {
      if (desktopQuery.matches) startParallax();
      else stopParallax();
    });
  }
})();
