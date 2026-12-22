/* ========================================
   ALOV - GLOBAL ANIMATION SYSTEM
======================================== */

document.addEventListener("DOMContentLoaded", () => {
  const revealElements = document.querySelectorAll("[data-reveal]");

  // 애니메이션을 지원하지 않는 환경에서는 바로 표시
  if (!("IntersectionObserver" in window)) {
    revealElements.forEach((element) => {
      element.classList.add("is-visible");
    });
    return;
  }

  // 화면에 들어왔을 때 애니메이션 실행
  const observer = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");

          // 한 번 등장하면 다시 관찰하지 않음
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.15,
      rootMargin: "0px 0px -50px 0px",
    }
  );

  revealElements.forEach((element) => {
    observer.observe(element);
  });
});