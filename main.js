onload = () => {
    const c = setTimeout(() => {
      document.body.classList.remove("not-loaded");
      clearTimeout(c);
    }, 1000);
  };

window.addEventListener("DOMContentLoaded", () => {
  const btn = document.querySelector(".love-btn--main");
  const whoBtn = document.querySelector(".love-btn--who");
  const photoBtn = document.querySelector(".love-btn--photo");
  const wall = document.querySelector(".photo-wall");
  const text = document.querySelector(".love-text");
  const name = document.querySelector(".love-name");
  let raining = false;

  // Hiện chữ với hiệu ứng pop (chạy lại mỗi lần bấm)
  const pop = (el) => {
    el.classList.remove("show");
    void el.offsetWidth;
    el.classList.add("show");
  };

  btn.addEventListener("click", () => {
    pop(text);
    whoBtn.hidden = false;

    if (raining) return;
    raining = true;
    setInterval(() => {
      const heart = document.createElement("span");
      heart.className = "heart";
      heart.textContent = "❤";
      heart.style.left = Math.random() * 100 + "vw";
      heart.style.fontSize = 14 + Math.random() * 20 + "px";
      heart.style.animationDuration = 4 + Math.random() * 4 + "s";
      heart.addEventListener("animationend", () => heart.remove());
      document.body.appendChild(heart);
    }, 250);
  });

  whoBtn.addEventListener("click", () => {
    pop(name);
    photoBtn.hidden = false;
  });

  // Bấm "Trang 12D là ai?" để ảnh bay lên, chạm vào ảnh/nền để đóng
  photoBtn.addEventListener("click", () => {
    wall.classList.remove("show");
    void wall.offsetWidth;
    wall.classList.add("show");
  });
  wall.addEventListener("click", () => wall.classList.remove("show"));
});
