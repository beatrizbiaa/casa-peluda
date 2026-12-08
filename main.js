// ======================================================
// DADOS DOS ANIMAIS
// ======================================================

const pets = [
  {
    id: 1,
    name: 'Marina',
    type: 'Cão',
    age: '2 anos',
    size: 'Médio',
    neighborhood: 'Vila Mariana',
    image: 'img/cao 1.jpg',
    accent: 'yorkshire',
    caption: 'Olhar doce, rabo feliz.'
  },

  {
    id: 2,
    name: 'Nina',
    type: 'Gato',
    age: '5 meses',
    size: 'Pequeno',
    neighborhood: 'Pinheiros',
    image: 'img/gato 1.jpg',
    accent: 'azul',
    caption: 'Especialista em janelas ensolaradas.'
  },

  {
    id: 3,
    name: 'Luisa',
    type: 'Gato',
    age: '11 meses',
    size: 'Pequeno',
    neighborhood: 'Pinheiros',
    image: 'img/gato 4.jpg',
    accent: 'azul',
    caption: 'Especialista em janelas ensolaradas.'
  },

  {
    id: 2,
    name: 'Zé',
    type: 'Gato',
    age: '6 meses',
    size: 'Pequeno',
    neighborhood: 'Pinheiros',
    image: 'img/gato 5.jpg',
    accent: 'azul',
    caption: 'Especialista em janelas ensolaradas.'
  },

  {
    id: 2,
    name: 'Mariano',
    type: 'Cão',
    age: '3 meses',
    size: 'Pequeno',
    neighborhood: 'Pinheiros',
    image: 'img/cao 2.jpg',
    accent: 'azul',
    caption: 'Especialista em janelas ensolaradas.'
  },

  {
    id: 2,
    name: 'Jully',
    type: 'Cão',
    age: '9 anos',
    size: 'Pequeno',
    neighborhood: 'Pinheiros',
    image: 'img/jully.jpeg',
    accent: 'azul',
    caption: 'Especialista em janelas ensolaradas.'
  },

  {
    id: 2,
    name: 'Bubbaloo ',
    type: 'Cão',
    age: '3 meses',
    size: 'Pequeno',
    neighborhood: 'Pinheiros',
    image: 'img/babaloo.jpg',
    accent: 'azul',
    caption: 'Especialista em janelas ensolaradas.'
  },

  {
    id: 2,
    name: 'Tobias',
    type: 'Cão',
    age: '3 meses',
    size: 'Pequeno',
    neighborhood: 'Pinheiros',
    image: 'img/tobias.jpg',
    accent: 'azul',
    caption: 'Especialista em janelas ensolaradas.'
  },

  {
    id: 5,
    name: 'Jurema',
    type: 'Cão',
    age: '3 meses',
    size: 'Pequeno',
    neighborhood: 'Pinheiros',
    image: 'img/jurema.jpg',
    accent: 'azul',
    caption: 'Especialista em janelas ensolaradas.'
  },

  {
    id: 2,
    name: 'Tobias',
    type: 'Cão',
    age: '3 meses',
    size: 'Pequeno',
    neighborhood: 'Pinheiros',
    image: 'img/tobias.jpg',
    accent: 'azul',
    caption: 'Especialista em janelas ensolaradas.'
  },

  {
    id: 3,
    name: 'Lola',
    type: 'Gato',
    age: '1 ano',
    size: 'Pequeno',
    neighborhood: 'Santa Cecília',
    image: 'img/gato 3.jpg',
    accent: 'chocolate',
    caption: 'Elegante, curiosa e muito gentil.'
  }
];


// ======================================================
// ELEMENTOS DO HTML
// ======================================================

const grid = document.querySelector('#pet-grid');
const toast = document.querySelector('#toast');


// ======================================================
// FAVORITOS E NOTIFICAÇÕES
// ======================================================

const favorites = new Set();

let toastTimer;


// ======================================================
// MOSTRAR NOTIFICAÇÃO
// ======================================================

function showToast(message) {
  toast.innerHTML = `✓ <span>${message}</span>`;

  toast.hidden = false;

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    toast.hidden = true;
  }, 2400);
}


// ======================================================
// MOSTRAR OS ANIMAIS
// ======================================================

function renderPets(filter = 'Todos') {
  const filteredPets = pets.filter(
    (pet) => filter === 'Todos' || pet.type === filter
  );

  grid.innerHTML = filteredPets
    .map(
      (pet, index) => `
        <article class="pet-card pet-card-${index + 1}">

          <!-- Imagem do animal -->
          <div class="pet-image ${pet.accent}">

            <img
              src="${pet.image}"
              alt="${pet.name}, ${pet.type.toLowerCase()} para adoção"
            />

            <!-- Favoritar -->
            <button
              class="favorite-button ${favorites.has(pet.id) ? 'is-favorite' : ''}"
              data-favorite="${pet.id}"
              aria-label="Favoritar ${pet.name}"
            >
              ${favorites.has(pet.id) ? '♥' : '♡'}
            </button>

            <!-- Tipo do animal -->
            <span class="pet-type">
              ${pet.type}
            </span>

            <!-- Frase -->
            <p class="pet-caption">
              ${pet.caption}
            </p>

          </div>


          <!-- Informações do animal -->
          <div class="pet-info">

            <div>
              <h3>${pet.name}</h3>

              <p>
                ${pet.age}
                <span>•</span>
                Porte ${pet.size}
              </p>
            </div>

            <!-- Abrir perfil -->
            <button
              class="card-arrow"
              data-profile="${pet.id}"
              aria-label="Ver perfil de ${pet.name}"
            >
              ↗
            </button>

          </div>


          <!-- Localização -->
          <div class="pet-card-footer">
            ⌖ ${pet.neighborhood}
          </div>

        </article>
      `
    )
    .join('');
}


// ======================================================
// ABRIR MODAL DO ANIMAL
// ======================================================

function openModal(pet) {
  const modal = document.querySelector('#modal-backdrop');
  const modalImage = document.querySelector('#modal-image');
  const modalTitle = document.querySelector('#modal-title');
  const modalDescription = document.querySelector('#modal-description');
  const modalButton = document.querySelector('#modal-cta');

  modalImage.src = pet.image;

  modalTitle.textContent = pet.name;

  modalDescription.textContent =
    `${pet.name} tem ${pet.age.toLowerCase()}, ` +
    `é de porte ${pet.size.toLowerCase()} ` +
    `e está em ${pet.neighborhood}.`;

  modalButton.textContent =
    `Quero conhecer ${pet.name} →`;

  modalButton.onclick = () => {
    closeModal();

    showToast(
      `Que alegria! Vamos organizar um encontro com ${pet.name}.`
    );
  };

  modal.hidden = false;
}


// ======================================================
// FECHAR MODAL
// ======================================================

function closeModal() {
  document.querySelector('#modal-backdrop').hidden = true;
}


// ======================================================
// RENDERIZA OS ANIMAIS AO ABRIR A PÁGINA
// ======================================================

renderPets();


// ======================================================
// CLIQUES NOS CARDS DOS ANIMAIS
// ======================================================

grid.addEventListener('click', (event) => {

  // Botão de favorito
  const favorite = event.target.closest('[data-favorite]');

  // Botão de perfil
  const profile = event.target.closest('[data-profile]');


  // --------------------------------------------
  // FAVORITAR / DESFAVORITAR
  // --------------------------------------------

  if (favorite) {

    const id = Number(favorite.dataset.favorite);

    const pet = pets.find(
      (item) => item.id === id
    );

    if (favorites.has(id)) {
      favorites.delete(id);
    } else {
      favorites.add(id);
    }

    const activeFilter =
      document.querySelector(
        '.filter-pills .active'
      ).dataset.filter;

    renderPets(activeFilter);

    showToast(
      favorites.has(id)
        ? `${pet.name} entrou nos seus favoritos.`
        : `${pet.name} saiu dos seus favoritos.`
    );
  }


  // --------------------------------------------
  // ABRIR PERFIL
  // --------------------------------------------

  if (profile) {

    const id = Number(
      profile.dataset.profile
    );

    const pet = pets.find(
      (item) => item.id === id
    );

    openModal(pet);
  }
});


// ======================================================
// FILTROS: TODOS, CÃES E GATOS
// ======================================================

document
  .querySelectorAll('[data-filter]')
  .forEach((button) => {

    button.addEventListener('click', () => {

      // Remove o active dos outros botões
      document
        .querySelectorAll('[data-filter]')
        .forEach((item) => {
          item.classList.remove('active');
        });

      // Ativa o botão clicado
      button.classList.add('active');

      // Mostra os animais do filtro
      renderPets(button.dataset.filter);
    });
  });


// ======================================================
// BOTÕES COM NOTIFICAÇÃO
// ======================================================

document
  .querySelectorAll('[data-toast]')
  .forEach((button) => {

    button.addEventListener('click', () => {
      showToast(button.dataset.toast);
    });

  });


// ======================================================
// ROLAGEM SUAVE
// ======================================================

document
  .querySelectorAll('[data-scroll]')
  .forEach((button) => {

    button.addEventListener('click', () => {

      const target =
        document.querySelector(
          button.dataset.scroll
        );

      target.scrollIntoView({
        behavior: 'smooth'
      });
    });

  });


// ======================================================
// FECHAR MODAL PELO BOTÃO
// ======================================================

document
  .querySelector('#close-modal')
  .addEventListener('click', closeModal);


// ======================================================
// FECHAR MODAL CLICANDO FORA
// ======================================================

document
  .querySelector('#modal-backdrop')
  .addEventListener('click', (event) => {

    if (event.target.id === 'modal-backdrop') {
      closeModal();
    }

  });


// ======================================================
// MENU MOBILE
// ======================================================

const menuButton =
  document.querySelector('#menu-button');

const mobileNav =
  document.querySelector('#mobile-nav');


// Abrir / fechar menu
menuButton.addEventListener('click', () => {

  mobileNav.classList.toggle('is-open');

  menuButton.textContent =
    mobileNav.classList.contains('is-open')
      ? '×'
      : '☰';

});


// Fechar menu ao clicar em um link
mobileNav
  .querySelectorAll('a')
  .forEach((link) => {

    link.addEventListener('click', () => {

      mobileNav.classList.remove('is-open');

      menuButton.textContent = '☰';
    });

  });