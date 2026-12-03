// Toggle du menu mobile
const menuBtn = document.getElementById('mobile-menu-btn');
const navMenu = document.getElementById('nav-menu');

if (menuBtn && navMenu) {
  menuBtn.addEventListener('click', () => {
    navMenu.classList.toggle('hidden');
  });
}

// Boîte de confirmation avant suppression
document.querySelectorAll('.delete-form').forEach(form => {
  form.addEventListener('submit', (e) => {
    const confirmed = confirm('Confirmez-vous la suppression définitive de cet élément ?');
    if (!confirmed) {
      e.preventDefault();
    }
  });
});