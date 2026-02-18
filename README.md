# 🚀 Portfolio Personnel

Un site portfolio moderne et responsive créé avec HTML5, CSS3 et JavaScript vanilla.

## ✨ Fonctionnalités

- **Design Moderne** : Interface élégante avec animations fluides
- **Mode Sombre/Clair** : Basculez entre les thèmes selon vos préférences
- **Responsive** : S'adapte à tous les appareils (mobile, tablette, desktop)
- **Animations au Scroll** : Éléments qui apparaissent lors du défilement
- **Filtrage des Projets** : Filtrez vos projets par catégorie
- **Formulaire de Contact** : Avec validation côté client
- **Effet de Texte Tapé** : Animation d'écriture sur la page d'accueil
- **Navigation Fluide** : Smooth scroll et menu mobile

## 📁 Structure du Projet

```
portefolio/
├── index.html          # Page principale
├── css/
│   └── style.css       # Styles CSS
├── js/
│   └── main.js         # JavaScript
├── assets/
│   ├── profile.svg     # Image de profil
│   ├── about.svg       # Image section À propos
│   ├── project1.svg    # Images des projets
│   ├── project2.svg
│   ├── project3.svg
│   ├── project4.svg
│   └── cv.pdf          # Votre CV (à ajouter)
└── README.md
```

## 🛠️ Installation

1. **Cloner ou télécharger** le projet
2. **Ouvrir** `index.html` dans votre navigateur

C'est tout ! Aucune dépendance à installer.

## 🎨 Personnalisation

### Modifier vos informations

1. Ouvrez `index.html`
2. Recherchez et remplacez :
   - `Votre Nom` par votre nom
   - `votre@email.com` par votre email
   - Les liens vers vos réseaux sociaux
   - Les descriptions et textes

### Modifier les couleurs

1. Ouvrez `css/style.css`
2. Modifiez les variables CSS au début du fichier :

```css
:root {
    --primary-color: #6366f1;     /* Couleur principale */
    --secondary-color: #10b981;   /* Couleur secondaire */
    /* ... autres couleurs */
}
```

### Ajouter vos projets

1. Dans `index.html`, trouvez la section `#projects`
2. Copiez un bloc `<article class="project__card">` existant
3. Modifiez le contenu (titre, description, image, liens, tags)
4. Définissez la catégorie avec `data-category="web|app|design"`

### Ajouter vos images

Remplacez les images SVG placeholder dans `assets/` par vos propres images :
- Format recommandé : WebP ou JPEG optimisé
- Taille recommandée pour les projets : 600x400px

### Modifier l'effet de texte tapé

Dans `js/main.js`, trouvez et modifiez le tableau `texts` :

```javascript
const texts = ['Développeur Frontend', 'Développeur Backend', 'Designer UI/UX', 'Freelance'];
```

## 📱 Responsive Design

Le site s'adapte à toutes les tailles d'écran :
- **Desktop** : > 992px
- **Tablette** : 768px - 992px
- **Mobile** : < 768px
- **Petit mobile** : < 480px

## 🔧 Technologies Utilisées

- **HTML5** : Structure sémantique
- **CSS3** : Flexbox, Grid, Variables CSS, Animations
- **JavaScript ES6+** : Vanilla JS, Intersection Observer
- **Font Awesome** : Icônes
- **Google Fonts** : Police Poppins

## 📄 Licence

Ce projet est libre d'utilisation pour vos projets personnels et commerciaux.

## 💡 Améliorations Possibles

- [ ] Intégrer un service d'envoi d'emails (Formspree, EmailJS)
- [ ] Ajouter plus d'animations
- [ ] Créer des pages de détail pour chaque projet
- [ ] Ajouter un blog
- [ ] Optimiser les images avec lazy loading
- [ ] Ajouter des tests de performance

---

Fait avec ❤️
