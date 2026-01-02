# 🚀 TP 17 : Analyse Comparative des Formats de Sérialisation de Données

Bienvenue dans le projet **TP 17**, une étude comparative approfondie sur les formats de sérialisation de données les plus utilisés dans l'industrie : **JSON**, **XML**, et **Protocol Buffers (Protobuf)**.

![Aperçu du projet](image.png)

## 📋 Présentation du Projet

Ce projet utilise **Node.js** pour explorer comment différentes structures de données sont converties pour le stockage et la transmission. L'objectif est de quantifier les performances de chaque format en termes de **taille de stockage** et de **vitesse de traitement**.

### 🛠️ Fonctionnement du Script `index.js`

Le processus suit une méthodologie rigoureuse :
1. 🗂️ **Initialisation** : Création d'une collection d'objets "Employés" structurés.
2. 🔏 **Encodage** : Conversion de la collection dans les formats JSON, XML et Protobuf.
3. 💾 **Persistance** : Sauvegarde des données encodées dans les fichiers `data.json`, `data.xml`, et un flux binaire via Protobuf.
4. 📊 **Analyse** : Comparaison automatique de la taille des fichiers générés.
5. ⏱️ **Benchmarking** : Mesure précise des temps d'encodage et de décodage pour chaque format.

## 🧪 Formats Étudiés

| Format | Type | Points Forts |
| :--- | :--- | :--- |
| **JSON** | Textuel | Lisibilité humaine, standard du Web. |
| **XML** | Textuel | Structure stricte, extensibilité, auto-descriptif. |
| **Protobuf**| Binaire | Ultra-rapide, taille minimale, schéma typé. |

## 📈 Observations Clés

Les tests effectués démontrent que :
* **Efficacité** : Protocol Buffers (Protobuf) surpasse systématiquement JSON et XML en termes de compression de données.
* **Performance** : La vitesse de traitement binaire offre un avantage significatif pour les systèmes à haute performance.

## 🚀 Instructions de Démarrage

Suivez ces étapes pour exécuter l'analyse sur votre machine :

### 1. Installation des dépendances
```bash
npm install
```

### 2. Exécution de l'analyse
```bash
node index.js
```

---
*Ce projet a été réalisé dans le cadre du TP 17 sur la sérialisation des données.*
