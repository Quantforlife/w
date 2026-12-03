(function () {
  "use strict";

  if (
    !("IntersectionObserver" in window) ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    return;
  }

  var targets = document.querySelectorAll(
    ".cards > *, .meta > div, .btn-row > *, #cta > *"
  );
  if (!targets.length) return;

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, {
    rootMargin: "0px 0px -8% 0px",
    threshold: 0.12
  });

  targets.forEach(function (target) {
    var siblings = target.parentElement.children;
    var index = Array.prototype.indexOf.call(siblings, target);
    target.style.setProperty("--reveal-delay", Math.min(index, 4) * 70 + "ms");
    target.classList.add("scroll-reveal");
    observer.observe(target);
  });
})();
