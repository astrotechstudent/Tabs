const tabButtons = document.querySelectorAll(".tab-container .tab-box");
const tabContents = document.querySelectorAll(
  ".tab-box:not(.tab-container .tab-box)",
);

tabButtons.forEach((button, index) => {
  button.addEventListener("click", () => {
    // Remove active class from all buttons and contents
    tabButtons.forEach((btn) => btn.classList.remove("active"));
    tabContents.forEach((content) => {
      content.classList.remove("active");
      content.querySelector("p")?.classList.remove("show");
    });

    // Add active class to clicked button and corresponding content
    button.classList.add("active");
    tabContents[index].classList.add("active");
    tabContents[index].querySelector("p")?.classList.add("show");
  });
});
