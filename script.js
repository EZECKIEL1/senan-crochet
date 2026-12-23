// =========================================================
// Senan Shop — interactions du site
// =========================================================

document.addEventListener('DOMContentLoaded', () => {

  /* ----- Menu mobile ----- */
  const boutonMenu = document.getElementById('bouton-menu');
  const navLiens = document.getElementById('nav-liens');

  if (boutonMenu && navLiens) {
    boutonMenu.addEventListener('click', () => {
      const estOuvert = navLiens.classList.toggle('ouvert');
      boutonMenu.setAttribute('aria-expanded', estOuvert ? 'true' : 'false');
    });

    // Ferme le menu après avoir cliqué un lien (mobile)
    navLiens.querySelectorAll('a').forEach(lien => {
      lien.addEventListener('click', () => {
        navLiens.classList.remove('ouvert');
        boutonMenu.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ----- Filtres du catalogue ----- */
  const filtres = document.querySelectorAll('.filtre');
  const galerie = document.getElementById('galerie');

  filtres.forEach(bouton => {
    bouton.addEventListener('click', () => {
      filtres.forEach(b => b.classList.remove('actif'));
      bouton.classList.add('actif');

      const categorie = bouton.dataset.filtre;

      galerie.querySelectorAll('.carte-produit').forEach(carte => {
        const correspond = categorie === 'tous' || carte.dataset.categorie === categorie;
        carte.hidden = !correspond;
      });
    });
  });

  /* ----- Réalisations publiées via Pages CMS ----- */
  const statutPublications = document.getElementById('statut-publications');
  const filtrePublications = document.querySelector('[data-filtre="nouvelles-creations"]');

  function creerCartePublication(creation) {
    const carte = document.createElement('article');
    carte.className = 'carte-produit carte-publication';
    carte.dataset.categorie = 'nouvelles-creations';

    const images = document.createElement('div');
    images.className = 'publication-images';

    creation.images.forEach((chemin, index) => {
      const url = new URL(chemin, document.baseURI);
      const dossierImages = new URL('images/publications/', document.baseURI);
      if (url.origin !== window.location.origin || !url.pathname.startsWith(dossierImages.pathname)) {
        throw new Error(`Chemin d’image de publication invalide : ${chemin}`);
      }

      const lien = document.createElement('a');
      lien.className = 'voir-produit';
      lien.href = url.href;
      lien.dataset.img = url.href;
      lien.dataset.titre = creation.title;
      lien.setAttribute('aria-label', `${creation.title}, image ${index + 1}`);

      const image = document.createElement('img');
      image.src = url.href;
      image.alt = `${creation.title} — image ${index + 1}`;
      image.loading = 'lazy';
      lien.append(image);
      images.append(lien);
    });

    const informations = document.createElement('div');
    informations.className = 'info';

    const categorie = document.createElement('p');
    categorie.className = 'categorie';
    categorie.textContent = 'Nouvelle réalisation';

    const titre = document.createElement('h3');
    titre.textContent = creation.title;

    informations.append(categorie, titre);

    if (creation.description.trim()) {
      const description = document.createElement('p');
      description.className = 'description';
      description.textContent = creation.description;
      informations.append(description);
    }

    carte.append(images, informations);
    return carte;
  }

  async function chargerPublications() {
    try {
      const reponse = await fetch(new URL('content/creations.json', document.baseURI), { cache: 'no-cache' });
      if (!reponse.ok) {
        throw new Error(`Chargement des publications impossible (HTTP ${reponse.status})`);
      }

      const creations = await reponse.json();
      if (!Array.isArray(creations)) {
        throw new Error('Le fichier des publications doit contenir une liste.');
      }

      creations.forEach(creation => {
        if (
          !creation ||
          typeof creation.title !== 'string' ||
          !creation.title.trim() ||
          typeof creation.description !== 'string' ||
          !Array.isArray(creation.images) ||
          creation.images.length === 0 ||
          !creation.images.every(image => typeof image === 'string')
        ) {
          throw new Error('Une publication est incomplète dans content/creations.json.');
        }
      });

      const cartes = creations.map(creerCartePublication);
      galerie.append(...cartes);
      filtrePublications.hidden = creations.length === 0;
    } catch (erreur) {
      console.error('Erreur lors du chargement des nouvelles réalisations :', erreur);
      statutPublications.textContent = 'Les nouvelles réalisations ne peuvent pas être chargées pour le moment.';
    }
  }

  chargerPublications();

  /* ----- Lightbox (aperçu image) ----- */
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxTitre = document.getElementById('lightbox-titre');
  const lightboxFermer = document.getElementById('lightbox-fermer');

  function ouvrirLightbox(src, titre) {
    lightboxImg.src = src;
    lightboxImg.alt = titre;
    lightboxTitre.textContent = titre;
    lightbox.classList.add('ouverte');
    document.body.style.overflow = 'hidden';
  }

  function fermerLightbox() {
    lightbox.classList.remove('ouverte');
    document.body.style.overflow = '';
  }

  document.addEventListener('click', (e) => {
    if (!(e.target instanceof Element)) return;
    const lien = e.target.closest('.voir-produit');
    if (!lien) return;

    e.preventDefault();
    ouvrirLightbox(lien.dataset.img, lien.dataset.titre || '');
  });

  if (lightboxFermer) lightboxFermer.addEventListener('click', fermerLightbox);

  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) fermerLightbox();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') fermerLightbox();
  });

});
