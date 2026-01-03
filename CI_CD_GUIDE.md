# Guide CI/CD pour BentoCV

## 🤔 Qu'est-ce que le CI/CD ?

**CI/CD** signifie **Continuous Integration / Continuous Deployment** (Intégration Continue / Déploiement Continu).

### CI (Continuous Integration) - Intégration Continue

**Le problème sans CI :**
- Vous codez sur votre machine
- Vous poussez le code sur GitHub
- Mais vous ne savez pas si ça fonctionne vraiment
- Vos collègues doivent tester manuellement
- Des bugs passent inaperçus

**La solution CI :**
- À chaque fois que vous poussez du code, un robot (GitHub Actions) :
  - ✅ Vérifie que le code compile
  - ✅ Vérifie qu'il n'y a pas d'erreurs de syntaxe
  - ✅ Vérifie que le formatage est correct
  - ✅ Lance les tests (si vous en avez)
  - ✅ Vous dit si tout est OK ou s'il y a des erreurs

**Résultat :** Vous savez immédiatement si votre code est bon avant de le merger !

### CD (Continuous Deployment) - Déploiement Continu

**Le problème sans CD :**
- Vous devez build manuellement
- Vous devez uploader les fichiers sur un serveur
- Vous devez configurer le serveur
- C'est long et vous pouvez oublier des étapes

**La solution CD :**
- Quand vous mergez dans `main`, un robot :
  - ✅ Build automatiquement votre projet
  - ✅ Déploie sur GitHub Pages (ou autre serveur)
  - ✅ Votre site est en ligne automatiquement !

**Résultat :** Votre site est toujours à jour, sans effort manuel !

---

## 📋 Comment ça fonctionne dans BentoCV ?

### Structure des fichiers

```
.github/
  workflows/
    ci.yml      ← Workflow CI (vérifications)
    deploy.yml  ← Workflow CD (déploiement)
```

### Workflow 1 : CI (ci.yml)

**Quand ça se déclenche ?**
- À chaque `git push` sur n'importe quelle branche
- Sur chaque Pull Request vers `main`
- Manuellement depuis l'onglet Actions de GitHub

**Ce qui se passe :**

```yaml
1. Checkout (récupère votre code)
   ↓
2. Setup Node.js (installe Node.js version 20)
   ↓
3. Install dependencies (npm ci)
   ↓
4. Run ESLint (vérifie les erreurs de code)
   ↓
5. Run TypeScript type check (vérifie les types)
   ↓
6. Check Prettier formatting (vérifie le formatage)
   ↓
7. Build (compile le projet)
   ↓
8. Upload artifacts (sauvegarde les fichiers build)
```

**Si une étape échoue :** Le workflow s'arrête et vous recevez une notification d'erreur.

**Si tout passe :** ✅ Vous voyez un checkmark vert sur votre commit/PR.

### Workflow 2 : Deploy (deploy.yml)

**Quand ça se déclenche ?**
- Seulement quand vous poussez sur la branche `main`
- Manuellement depuis l'onglet Actions

**Ce qui se passe :**

```yaml
Job 1: Build
   ↓
1. Checkout (récupère votre code)
   ↓
2. Setup Node.js
   ↓
3. Install dependencies
   ↓
4. Build (compile avec VITE_ENABLE_LANDING=true)
   ↓
5. Setup Pages (configure GitHub Pages)
   ↓
6. Upload artifact (prépare les fichiers pour le déploiement)
   ↓
Job 2: Deploy (attend que Build soit terminé)
   ↓
7. Deploy to GitHub Pages (met en ligne)
   ↓
✅ Votre site est en ligne !
```

---

## 🛠️ Comment mettre en place le CI/CD pour votre projet

### Étape 1 : Créer un repository GitHub

1. Allez sur [GitHub.com](https://github.com)
2. Cliquez sur "New repository"
3. Nommez-le (ex: `BentoCV`)
4. Créez le repository

### Étape 2 : Pousser votre code

```bash
# Dans votre terminal, depuis le dossier du projet
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/VOTRE-USERNAME/BentoCV.git
git push -u origin main
```

### Étape 3 : Les workflows se lancent automatiquement !

Une fois que vous avez poussé le code, GitHub détecte automatiquement les fichiers dans `.github/workflows/` et les active.

### Étape 4 : Vérifier que ça fonctionne

1. Allez sur votre repository GitHub
2. Cliquez sur l'onglet **"Actions"**
3. Vous verrez les workflows en cours ou terminés
4. Cliquez sur un workflow pour voir les détails

### Étape 5 : Activer GitHub Pages

1. Allez dans **Settings** de votre repository
2. Dans le menu de gauche, cliquez sur **Pages**
3. Sous **Source**, sélectionnez **GitHub Actions**
4. Sauvegardez

Maintenant, à chaque push sur `main`, votre site sera déployé automatiquement !

---

## 📖 Explication ligne par ligne du CI

### ci.yml

```yaml
# Nom du workflow (apparaît dans l'onglet Actions)
name: CI

# Quand déclencher le workflow
on:
  # Sur chaque push vers n'importe quelle branche
  push:
    branches: ['*']  # '*' = toutes les branches
  
  # Sur chaque Pull Request vers main
  pull_request:
    branches: ['main']
  
  # Permet de lancer manuellement depuis GitHub
  workflow_dispatch:

# Les tâches à exécuter
jobs:
  lint-and-build:  # Nom du job
    name: Lint, Type Check & Build
    runs-on: ubuntu-latest  # Sur quelle machine (Ubuntu Linux)
    
    steps:  # Les étapes à exécuter
      # Étape 1: Récupérer le code
      - name: Checkout
        uses: actions/checkout@v4  # Action GitHub pré-faite
      
      # Étape 2: Installer Node.js
      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '20'  # Version de Node.js
          cache: 'npm'  # Cache npm pour aller plus vite
      
      # Étape 3: Installer les dépendances
      - name: Install dependencies
        run: npm ci  # Commande shell à exécuter
      
      # Étape 4: Lancer ESLint
      - name: Run ESLint
        run: npm run lint
      
      # Étape 5: Vérifier TypeScript
      - name: Run TypeScript type check
        run: npm run type-check
      
      # Étape 6: Vérifier le formatage
      - name: Check Prettier formatting
        run: npm run format:check
      
      # Étape 7: Build le projet
      - name: Build
        run: npm run build
        env:  # Variables d'environnement
          VITE_ENABLE_LANDING: 'true'
      
      # Étape 8: Sauvegarder les fichiers build
      - name: Upload build artifacts
        uses: actions/upload-artifact@v4
        with:
          name: dist
          path: dist/  # Dossier à sauvegarder
          retention-days: 7  # Garder 7 jours
```

### deploy.yml

```yaml
name: Deploy to GitHub Pages

on:
  # Seulement sur push vers main
  push:
    branches: ['main']
  
  # Ou manuellement
  workflow_dispatch:

# Permissions nécessaires
permissions:
  contents: read   # Lire le code
  pages: write     # Écrire sur GitHub Pages
  id-token: write  # Authentification

# Un seul déploiement à la fois
concurrency:
  group: 'pages'
  cancel-in-progress: true  # Annule le précédent si un nouveau démarre

jobs:
  build:  # Job 1: Build
    runs-on: ubuntu-latest
    steps:
      - name: Checkout
        uses: actions/checkout@v4
      
      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Build
        run: npm run build
        env:
          VITE_ENABLE_LANDING: 'true'
      
      - name: Setup Pages
        uses: actions/configure-pages@v4
      
      - name: Upload artifact
        uses: actions/upload-pages-artifact@v3
        with:
          path: './dist'  # Dossier à déployer
  
  deploy:  # Job 2: Deploy (attend que build soit terminé)
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    needs: build  # ⚠️ Important: attend que build soit terminé
    steps:
      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v4
```

---

## 🎯 Avantages du CI/CD

### Pour vous (développeur)

✅ **Détection précoce des bugs** : Vous savez immédiatement si votre code a des erreurs  
✅ **Confiance** : Vous pouvez merger sans stress, le CI vérifie tout  
✅ **Gain de temps** : Plus besoin de build/test manuellement  
✅ **Historique** : Vous voyez l'historique de tous les builds/déploiements  

### Pour votre équipe

✅ **Code de qualité** : Tout le code est vérifié avant d'être mergé  
✅ **Déploiements fiables** : Moins d'erreurs en production  
✅ **Collaboration** : Tout le monde voit l'état du projet  

### Pour vos utilisateurs

✅ **Site toujours à jour** : Dès que vous mergez, le site est mis à jour  
✅ **Moins de bugs** : Les erreurs sont détectées avant la mise en ligne  

---

## 🔧 Personnaliser les workflows

### Ajouter une étape

Par exemple, ajouter un test :

```yaml
- name: Run tests
  run: npm test
```

### Changer la version de Node.js

```yaml
node-version: '18'  # Au lieu de '20'
```

### Déployer ailleurs que GitHub Pages

Vous pouvez déployer sur :
- **Vercel** : Utiliser `vercel-action`
- **Netlify** : Utiliser `netlify-action`
- **VPS** : Utiliser `ssh-action` pour se connecter à votre serveur

---

## 📊 Voir les résultats

### Dans GitHub

1. Allez sur votre repository
2. Cliquez sur **Actions**
3. Vous voyez tous les workflows
4. Cliquez sur un workflow pour voir les détails
5. Cliquez sur un job pour voir les logs

### Les badges de statut

Vous pouvez ajouter un badge dans votre README :

```markdown
![CI](https://github.com/VOTRE-USERNAME/BentoCV/workflows/CI/badge.svg)
```

---

## 🚨 Résolution de problèmes

### Le workflow échoue

1. Cliquez sur le workflow qui a échoué
2. Regardez les logs pour voir quelle étape a échoué
3. Corrigez l'erreur
4. Poussez à nouveau

### Le déploiement ne fonctionne pas

1. Vérifiez que GitHub Pages est activé dans Settings
2. Vérifiez que vous poussez sur la branche `main`
3. Regardez les logs du workflow deploy

---

## 💡 Conseils

1. **Testez localement d'abord** : Avant de pousser, testez avec `npm run ci`
2. **Commits petits** : Plus faciles à déboguer si ça échoue
3. **Messages de commit clairs** : Aide à comprendre l'historique
4. **Surveillez les Actions** : Vérifiez régulièrement que tout fonctionne

---

## 🎓 Ressources pour aller plus loin

- [Documentation GitHub Actions](https://docs.github.com/en/actions)
- [Marketplace d'actions](https://github.com/marketplace?type=actions)
- [Exemples de workflows](https://github.com/actions/starter-workflows)

---

**En résumé :** Le CI/CD automatise les vérifications et le déploiement. Vous codez, vous poussez, et tout le reste se fait automatiquement ! 🚀

