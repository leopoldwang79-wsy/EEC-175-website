(function () {
  document.querySelectorAll("img[data-fallback]").forEach(function (img) {
    var tried = false;
    img.addEventListener("error", function onImgError() {
      if (tried) return;
      tried = true;
      var fb = img.getAttribute("data-fallback");
      if (fb && img.src.indexOf(fb) === -1) {
        img.src = fb;
      }
    });
  });

  var header = document.getElementById("site-header");
  var scrollTicking = false;
  function updateHeaderScrolled() {
    if (!header) return;
    if (!scrollTicking) {
      window.requestAnimationFrame(function () {
        var y = window.scrollY || document.documentElement.scrollTop;
        header.classList.toggle("is-scrolled", y > 10);
        scrollTicking = false;
      });
      scrollTicking = true;
    }
  }
  window.addEventListener("scroll", updateHeaderScrolled, { passive: true });
  updateHeaderScrolled();

  var dialogIds = { search: "dialog-search", account: "dialog-account" };
  document.querySelectorAll("[data-open-dialog]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var key = btn.getAttribute("data-open-dialog");
      var el = key && document.getElementById(dialogIds[key]);
      if (el && typeof el.showModal === "function") {
        try {
          el.showModal();
        } catch (e) {
          /* duplicate showModal */
        }
      }
    });
  });
  document.querySelectorAll(".js-dialog-close").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var dlg = btn.closest("dialog");
      if (dlg && typeof dlg.close === "function") {
        dlg.close();
      }
    });
  });

  var teamHotspots = document.querySelectorAll(".team-hotspot");
  if (teamHotspots.length) {
    var coarseOrTouch = window.matchMedia("(hover: none), (pointer: coarse)");

    function closeTeamPopovers(except) {
      teamHotspots.forEach(function (btn) {
        if (btn !== except) {
          btn.classList.remove("is-open");
          btn.setAttribute("aria-expanded", "false");
        }
      });
    }

    teamHotspots.forEach(function (btn) {
      btn.addEventListener("click", function (e) {
        if (!coarseOrTouch.matches) return;
        e.stopPropagation();
        var willOpen = !btn.classList.contains("is-open");
        closeTeamPopovers(willOpen ? btn : null);
        btn.classList.toggle("is-open", willOpen);
        btn.setAttribute("aria-expanded", willOpen ? "true" : "false");
      });
    });

    document.addEventListener("click", function () {
      if (coarseOrTouch.matches) closeTeamPopovers(null);
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeTeamPopovers(null);
    });
  }

  var prefersReduced =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (prefersReduced) {
    document.querySelectorAll(".reveal").forEach(function (el) {
      el.classList.add("is-visible");
    });
    return;
  }

  var nodes = document.querySelectorAll(".reveal");
  if (!nodes.length || !("IntersectionObserver" in window)) {
    nodes.forEach(function (el) {
      el.classList.add("is-visible");
    });
    return;
  }

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { root: null, rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
  );

  nodes.forEach(function (el) {
    observer.observe(el);
  });

  window.requestAnimationFrame(function () {
    document.querySelectorAll(".hero .reveal").forEach(function (el) {
      el.classList.add("is-visible");
    });
  });
})();
