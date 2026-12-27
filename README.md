# VendeurIA

Démo en ligne : https://vendeuria.vercel.app

Assistant IA de vente pour NovaShop, une boutique fictive au Bénin. Le client dit son besoin et son budget, l'assistant recommande les produits du catalogue disponibles en stock, sans jamais inventer un prix ou un produit.

## Fonctionnalités

- Catalogue structuré : nom, catégorie, prix en FCFA, stock, description
- Extraction du budget depuis la question du client, par exemple 150000 FCFA
- Détection de la catégorie demandée : téléphone ou ordinateur
- Filtrage avant l'appel IA : seuls les produits en stock et dans le budget sont envoyés au modèle
- Si le budget est trop bas, l'assistant le dit honnêtement et propose l'alternative la moins chère au-dessus du budget
- Un produit en rupture de stock n'est jamais recommandé comme disponible
- Réponses en Markdown avec tableaux comparatifs, et liste des produits considérés

## Stack

- React, Next.js, TypeScript
- Tailwind CSS
- react-markdown et remark-gfm pour l'affichage des réponses et tableaux
- API Groq, modèle openai/gpt-oss-120b

## Sécurité

- La clé API reste côté serveur dans .env.local
- Elle n'est jamais exposée dans le navigateur
- Les fichiers .env sont ignorés par Git
- Les règles métier, budget, stock, catégorie, sont appliquées côté serveur avant l'appel au modèle

## Lancer en local

    npm install

Créer un fichier .env.local avec GROQ_API_KEY=ta_cle_groq, puis :

    npm run dev

Ouvrir http://localhost:3000

## Limites connues

- Le catalogue est un fichier TypeScript, pas encore une base de données
- La détection de catégorie couvre téléphone et ordinateur, pas encore les autres catégories
- Pas encore de panier ni de commande, seulement la recommandation
