const click = document.querySelector(".click");
const overlay = document.querySelector(".overlay");
const contentopen = document.querySelector(".contentopen");
const close = document.querySelector(".close");

click.addEventListener("click" , () => {
    overlay.classList.remove("hidden");
    contentopen.classList.remove("hidden");
    console.log("hello");
});

close.addEventListener("click", () => {
    overlay.classList.add("hidden");
    contentopen.classList.add("hidden");
})

overlay.addEventListener("click", (e) => {
  if (e.target === overlay) {
    overlay.classList.add("hidden");
  }
});