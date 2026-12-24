/* The two controls for each card share one like state. */
const cards = document.querySelectorAll(".card");

cards.forEach((card) => {
  const heart = card.querySelector(".like-icon");
  const iconButton = card.querySelector(".card__icon-button");
  const likeButton = card.querySelector(".card__like-button");
  const text = likeButton.querySelector(".button__text");
  let textTimer;

  function toggleIsLiked() {
    const liked = heart.classList.toggle("is-liked");
    iconButton.setAttribute("aria-pressed", String(liked));
    likeButton.setAttribute("aria-pressed", String(liked));
    clearTimeout(textTimer);
    textTimer = setTimeout(() => {
      text.textContent = liked ? "Unlike" : "Like";
    }, 500);
  }

  iconButton.addEventListener("click", toggleIsLiked);
  likeButton.addEventListener("click", toggleIsLiked);
});

const dialog = document.querySelector("#memory-dialog");
const saveButton = document.querySelector(".save-button");
saveButton.addEventListener("click", () => dialog.showModal());
