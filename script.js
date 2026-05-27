const form = document.querySelector(".signup-form");
const message = document.querySelector(".form-message");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const data = new FormData(form);
  const email = data.get("email");

  message.textContent = `${email}, заявка принята. Красота уже в пути.`;
  form.reset();
});
