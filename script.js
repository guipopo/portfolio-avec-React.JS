
// 1. Sélection des éléments du DOM
const form = document.querySelector('#comment-form');
const nameInput = document.querySelector('#author-name');
const commentInput = document.querySelector('#comment-text');
const errorBox = document.querySelector('#error-message');
const commentsList = document.querySelector('#comments-list');

// 2. Gestion de la soumission du formulaire
form.addEventListener('submit', (event) => {
  event.preventDefault(); // Empêche le rechargement de la page

  const name = nameInput.value.trim();
  const text = commentInput.value.trim();

  // Validation des longueurs minimales
  if (name.length < 2) {
    showError('Le nom doit contenir au moins 2 caractères.');
    return;
  }

  if (text.length < 10) {
    showError('Le commentaire doit contenir au moins 10 caractères.');
    return;
  }

  // Tout est valide : on masque l'erreur, on ajoute le commentaire et on vide le formulaire
  hideError();
  addComment(name, text);
  form.reset();
});

// 3. Fonctions d'affichage des erreurs
function showError(message) {
  errorBox.textContent = message;
  errorBox.style.display = 'block';
}

function hideError() {
  errorBox.textContent = '';
  errorBox.style.display = 'none';
}

// 4. Création et ajout d'une carte commentaire
function addComment(author, content) {
  const card = document.createElement('div');
  card.classList.add('comment-card');

  const title = document.createElement('h4');
  title.textContent = author;

  const paragraph = document.createElement('p');
  paragraph.textContent = content;

  const deleteBtn = document.createElement('button');
  deleteBtn.type = 'button';
  deleteBtn.classList.add('delete-btn');
  deleteBtn.innerHTML = '🗑️ Supprimer';

  // Suppression du commentaire au clic
  deleteBtn.addEventListener('click', () => {
    card.remove();
  });

  card.append(title, paragraph, deleteBtn);
  commentsList.prepend(card); 
}

// 5. Activer la suppression sur les commentaires déjà présents au chargement
document.querySelectorAll('.delete-btn').forEach((button) => {
  button.addEventListener('click', (event) => {
    event.target.closest('.comment-card').remove();
  });
});
