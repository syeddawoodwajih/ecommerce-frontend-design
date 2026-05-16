// PRODUCT GALLERY

const thumbs = document.querySelectorAll(".thumb");
const mainImage = document.querySelector(".main-image img");

thumbs.forEach((thumb) => {

  thumb.addEventListener("click", () => {

    document.querySelector(".thumb.active")
      .classList.remove("active");

    thumb.classList.add("active");

    const imgSrc = thumb.querySelector("img").src;

    mainImage.src = imgSrc;
  });

});

// TABS

const tabButtons = document.querySelectorAll(".tabs button");

tabButtons.forEach((btn) => {

  btn.addEventListener("click", () => {

    document.querySelector(".tabs button.active")
      .classList.remove("active");

    btn.classList.add("active");

  });

});

