const form = document.querySelector('.feedback-form');
const storageKey = 'feedback-form-state';
const { email, message } = form.elements;

function getFormData() {
  return {
    email: email.value.trim(),
    message: message.value.trim(),
  };
}

// Sayfa açılınca kayıtlı taslağı geri getir.
const savedData = localStorage.getItem(storageKey);

if (savedData) {
  try {
    const draft = JSON.parse(savedData);
    email.value = draft.email ?? '';
    message.value = draft.message ?? '';
  } catch {
    localStorage.removeItem(storageKey);
  }
}

// Her değişiklikte iki alanı birlikte kaydet.
form.addEventListener('input', () => {
  localStorage.setItem(storageKey, JSON.stringify(getFormData()));
});

// İki alan da doluysa verileri konsola yazdır ve taslağı temizle.
form.addEventListener('submit', event => {
  event.preventDefault();
  const data = getFormData();

  if (!data.email || !data.message) {
    alert('Lütfen tüm alanları doldurun.');
    return;
  }

  console.log(data);
  localStorage.removeItem(storageKey);
  form.reset();
});
