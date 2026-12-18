# Vitrine typophilia.fr

Site statique construit avec Eleventy, à partir de l'export WordPress du 13 décembre 2026.

## Où est quoi

- `src/journal/` : les billets de Journal•ia, un fichier Markdown par billet. Ils gardent leur adresse d'origine (typophilia.fr/aigiarism/, etc.).
- `src/_data/livres.json` : la liste des livres et leurs liens Amazon (page Livres et accueil).
- `src/*.md` : les pages (Typophilia, Tapuscrits, Orthotypographie, Contact, Mentions légales, Confidentialité).
- `src/medias/` : les images (reprises de la médiathèque WordPress, redimensionnées à 1600 px).
- `.pages.yml` : la configuration de l'éditeur en ligne Pages CMS.
- `.github/workflows/deploy.yml` : publication automatique sur GitHub Pages à chaque enregistrement.
- `src/static/CNAME` : le domaine du site (typophilia.fr). Le domaine se règle aussi dans GitHub, Settings > Pages > Custom domain.

## Travailler en local

    npm install
    npm start        # aperçu sur http://localhost:8080
    npm run build    # site final dans _site/
