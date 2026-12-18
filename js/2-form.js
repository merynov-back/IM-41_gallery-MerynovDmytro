const STORAGE_KEY = "feedback-form-state";

let formData = { email: "", message: "" };

const form = document.querySelector(".feedback-form");

// fill the form from storage after reload
const saved = localStorage.getItem(STORAGE_KEY);
if (saved) {
  const data = JSON.parse(saved);
  formData.email = data.email ?? "";
  formData.message = data.message ?? "";
  form.elements.email.value = formData.email;
  form.elements.message.value = formData.message;
}

// one input listener on the whole form
form.addEventListener("input", (e) => {
  const { name, value } = e.target;
  if (!(name in formData)) return;

  formData[name] = value.trim();
  localStorage.setItem(STORAGE_KEY, JSON.stringify(formData));
});

form.addEventListener("submit", (e) => {
  e.preventDefault();

  if (formData.email === "" || formData.message === "") {
    alert("Fill please all fields");
    return;
  }

  console.log(formData);

  localStorage.removeItem(STORAGE_KEY);
  formData = { email: "", message: "" };
  form.reset();
});
