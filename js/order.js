const form = document.getElementById('order-form');
const tourSelect = document.getElementById('tour');
const status = document.getElementById('order-status');

for (const link of document.querySelectorAll('[data-tour]')) {
    link.addEventListener('click', () => {
        tourSelect.value = link.dataset.tour;
    });
}

form.addEventListener('submit', (event) => {
    event.preventDefault();
    status.classList.remove('d-none');
    status.textContent = 'Поля заповнено. Це демонстраційна форма.';
});
