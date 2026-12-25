# Versions

## 1.3.2 — 26/12/2026
- **Glisser la bulle sur la croix la ferme, sans jamais l'ouvrir.** Le téléphone envoyait encore un « click » après le
  glissé : il rouvrait la fenêtre ou touchait « Annuler ». Il est ignoré, et le geste compte même s'il est interrompu.
- La croix réagit dès que la bulle la touche, plus seulement le bout du doigt.

## 1.3.1
- **La bulle se déplace même après un appui un peu long.** Garder le doigt une demi-seconde sur la bulle avant de la glisser lançait la dictée : la fenêtre de dictée du téléphone coupait le geste, et la place choisie n'était pas enregistrée (la bulle revenait dans son coin à l'ouverture suivante). Désormais l'appui long fait seulement grossir la bulle ; la dictée part au relâcher si le doigt n'a pas bougé, et un glissé après l'appui long déplace la bulle normalement.

## 1.3.0
- **La bulle se pose de nouveau n'importe où sur l'écran** et y reste. Depuis la 1.2.0, elle était ramenée d'office contre le bord gauche ou droit. L'ancien réglage, enregistré sans avoir été choisi, est ignoré : rien à changer sur les téléphones.
- Le rangement au bord reste possible, sur demande : onglet Interface › Bulle › « Rangée au bord ».
- Quand le clavier s'ouvre ou que l'écran tourne, la bulle reste visible, puis retrouve la place où elle avait été posée.

## 1.2.0
- **Bulle rangée au bord** (par défaut) : un peu plus de la moitié de la bulle dépasse du bord de l'écran, l'icône et le compteur restent dans la partie visible. Elle ne cache plus les montants, les touches du pavé ni les boutons placés à droite dans l'appli testée (relevé dans Mes comptes à 320 px).
- Après un déplacement, la bulle se range contre le bord le plus proche (gauche ou droite) à la hauteur choisie ; sa place est retenue.
- Onglet Interface › Bulle : réglage « Rangée au bord » (Oui / Non) pour revenir à la bulle libre.

## 1.1.0
- **Sélection des notes** : « ☑ Sélectionner » dans la liste, puis copier pour Claude, ZIP ou export pour le tableau de bord ; raccourcis Tout / Non copiées / Aucune.
- **Copie suivie** : chaque note retient quand elle a été copiée pour Claude (« ⧉ copiée », ×2…) ou exportée (« ⬇ exportée ») ; filtre « Non copiées » et bouton « Copier les non copiées ».
- **Historique** (onglet de la liste) : copies, exports, validations, réouvertures, annulations et imports, par jour ; « Sélectionner ces notes » et « Recopier ce lot ».
- **Tableau de bord général** : l'export emporte l'historique ; le tableau de bord affiche l'historique de tous les projets, permet de sélectionner et copier, et produit un « Retour pour l'appli » que l'appli importe (corrections, réouvertures et priorités reprises, la modification la plus récente faisant foi).
- **Android** : plus de relance automatique de la dictée (qui rouvrait la fenêtre de Google et bloquait l'écran) ; une phrase par appui, arrêt après deux échecs ; option `ecouterContinu: true` pour une reconnaissance native sans fenêtre.
- **Bulle** : s'ouvre toujours au toucher, même sans avoir été déplacée (geste annulé par certains WebView).
- **Anciens navigateurs** : propriétés de repli pour `inset` et `color-mix`, écarts flexbox remplacés par des marges quand `gap` n'est pas géré, base de style (police, couleur) sans `:where`.
- **Intégration** : `dist/debogage.js` ne contient plus aucune balise de fin de script, il peut être collé tel quel dans une page (reprend les correctifs faits dans les copies des applis).

## 1.0.0
Première version : bulle déplaçable avec compteur, fenêtre déplaçable, dictée et écoute continue, écran noté automatiquement, suivi À traiter / Corrigées / Toutes, vérification une par une, version de correction et réouverture, file d'attente hors ligne ; outils Capture (zones à main levée avec consigne), Élément, Texte, Mesure ; contexte technique joint à chaque note ; export texte pour Claude, ZIP et JSON ; tableau de bord multi-projets ; onglet Interface (apparences de fermeture avec aperçus, façons de fermer la fenêtre, icônes déplaçables et masquables, éléments masqués, taille de la bulle) ; couleurs adaptées à l'appli (fond, couleur principale, police) ; outil Texte compatible avec la sélection native du téléphone. Fenêtres des outils déplaçables qui retiennent leur place ; bouton « Vérifier une par une » en barre fixe en bas de la liste ; « ‹ Notes » et « ‹ Précédente » en haut de la vérification ; modification d'une note sur toute la largeur ; zone de texte de taille fixe dont le texte défile pour garder la fin visible pendant la dictée ; notes réordonnables par appui long (priorité reprise dans l'export) ; date et heure en gras.
