const g = document.getElementById('greeting');
const btn = document.getElementById('askName');
const form = document.querySelector('.contact-form');

// === Приветствие ===
function showGreeting(name) {
  g.textContent = name ? `Привет, ${name}!` : 'Добро пожаловать!';
}

function askName() {
  const name = prompt('Как тебя зовут?');
  if (name) {
    localStorage.setItem('visitorName', name);
  } else {
    localStorage.removeItem('visitorName');
  }
  showGreeting(localStorage.getItem('visitorName'));
}

btn.addEventListener('click', askName);
showGreeting(localStorage.getItem('visitorName'));

// === Обработка формы "Contact Me" ===
form.addEventListener('submit', (event) => {
  event.preventDefault(); // не перезагружать страницу

  const name = form.querySelector('input[type="text"]').value.trim();
  const email = form.querySelector('input[type="email"]').value.trim();
  const message = form.querySelector('textarea').value.trim();

  if (!name || !email || !message) {
    alert('Пожалуйста, заполните все поля.');
    return;
  }

  // Можно добавить имитацию "отправки"
  alert(`Спасибо, ${name}! Я свяжусь с тобой по адресу ${email}.`);
  
  // Очистка формы
  form.reset();
});
