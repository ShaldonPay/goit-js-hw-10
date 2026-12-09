const STORAGE_KEY = 'feedback-form-state';

const form = document.querySelector('.feedback-form');

const formState = { email: '', message: '' };

function loadFormState() {
  const saved = localStorage.getItem(STORAGE_KEY);

  if (!saved) {
    return;
  }

  try {
    const data = JSON.parse(saved);
    formState.email = data.email ?? '';
    formState.message = data.message ?? '';
  } catch {
    localStorage.removeItem(STORAGE_KEY);
    return;
  }

  form.elements.email.value = formState.email;
  form.elements.message.value = formState.message;
}

function onFormInput(event) {
  const { name, value } = event.target;

  if (!(name in formState)) {
    return;
  }

  formState[name] = value.trim();
  localStorage.setItem(STORAGE_KEY, JSON.stringify(formState));
}

function onFormSubmit(event) {
  event.preventDefault();

  if (!formState.email || !formState.message) {
    alert('Fill please all fields');
    return;
  }

  console.log(formState);

  localStorage.removeItem(STORAGE_KEY);
  formState.email = '';
  formState.message = '';
  form.reset();
}

loadFormState();

form.addEventListener('input', onFormInput);
form.addEventListener('submit', onFormSubmit);
