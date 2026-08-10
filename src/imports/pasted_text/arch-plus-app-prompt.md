Prompt Figma — Application web Arch+
Conçois une maquette interactive, moderne et professionnelle d’une application web appelée Arch+, destinée à la gestion et à l’archivage sécurisé des dossiers patients dans les établissements de santé au Gabon.
1. Positionnement du produit
Arch+ est une application de gestion documentaire médicale. Elle permet de :
créer et centraliser les dossiers patients ;
numériser et archiver les documents médicaux ;
rechercher rapidement un patient ou un document ;
consulter l’historique d’un dossier ;
contrôler les accès selon le rôle de l’utilisateur ;
suivre toutes les actions grâce à un journal d’activité ;
produire des statistiques et des rapports d’archivage.
Pour cette première version, Arch+ n’est pas une plateforme de télémédecine. Elle ne permet pas les consultations vidéo, les paiements, la gestion des médicaments ou la facturation.
Les diagnostics, ordonnances et comptes rendus déjà produits peuvent être ajoutés au dossier sous forme de documents ou d’informations archivées, mais l’application ne doit pas générer elle-même de diagnostic ou de prescription.
2. Utilisateurs
Prévoir cinq profils avec des permissions différentes :
Administrateur
gérer les comptes utilisateurs ;
attribuer les rôles et permissions ;
gérer les services de l’établissement ;
consulter les journaux d’activité ;
gérer les paramètres et sauvegardes.

Médecin
rechercher un patient ;
consulter les dossiers autorisés ;
consulter l’historique médical ;
ajouter des observations ou documents médicaux ;
consulter les résultats d’examens archivés.

Secrétaire médicale
enregistrer un patient ;
modifier ses informations administratives ;
créer son dossier initial ;
numériser et classer des documents ;
rechercher et imprimer une fiche patient.

Personnel des archives
consulter les dossiers archivés ;
archiver ou restaurer un dossier ;
vérifier les documents ;
organiser les archives numériques ;
produire des rapports d’archivage.

Direction
consulter le tableau de bord ;
voir les statistiques d’utilisation ;
consulter et exporter les rapports ;
suivre les activités sans modifier les données médicales.

3. Direction artistique
Créer une interface rassurante, sobre et adaptée au domaine médical.
Style : moderne, institutionnel, accessible et épuré.
Interface en français.
Format principal : application web desktop en 1440 × 1024 px.
Prévoir également une adaptation tablette et mobile pour les écrans essentiels.
Couleur principale : vert médical profond.
Couleur secondaire : vert clair ou turquoise doux.
Arrière-plan : blanc cassé ou gris très clair.
Couleurs d’état :vert pour les confirmations ;
orange pour les alertes ;
rouge pour les erreurs et actions dangereuses ;
bleu pour les informations.

Typographie sans-serif très lisible, par exemple Inter.
Utiliser des cartes, tableaux, onglets, badges, filtres et icônes cohérentes.
Éviter les interfaces trop décoratives.
Respecter un contraste accessible et une taille de texte confortable.
Utiliser une grille de 8 px et des espacements cohérents.
Créer un design system réutilisable avec variables de couleurs, styles typographiques et composants.
4. Navigation principale
Créer une barre latérale contenant :
Tableau de bord
Patients
Dossiers médicaux
Archives
Documents
Rapports
Utilisateurs
Journal d’activité
Paramètres
Aide
Déconnexion
Adapter les éléments affichés au rôle de l’utilisateur connecté.
Ajouter une barre supérieure avec :
nom de l’établissement ;
recherche globale ;
notifications ;
aide ;
avatar et menu du profil.
5. Écrans à concevoir
Écran 1 — Connexion
Créer une page de connexion sécurisée avec :
logo Arch+ ;
nom de l’application ;
adresse e-mail ou identifiant ;
mot de passe ;
affichage ou masquage du mot de passe ;
option « Se souvenir de moi » ;
lien « Mot de passe oublié » ;
bouton « Se connecter » ;
message d’erreur en cas d’identifiants incorrects.
Écran 2 — Tableau de bord
Afficher :
nombre total de patients ;
nouveaux dossiers du mois ;
dossiers archivés ;
documents en attente de classement ;
activité récente ;
graphique de l’évolution des dossiers ;
répartition par service ;
alertes importantes ;
raccourcis « Nouveau patient », « Rechercher un dossier » et « Archiver un document ».
Prévoir des variantes du tableau de bord selon le rôle.
Écran 3 — Liste des patients
Créer une liste sous forme de tableau avec :
numéro du dossier ;
nom et prénom ;
date de naissance ;
sexe ;
téléphone ;
service ;
statut du dossier ;
date de dernière modification ;
actions disponibles.
Ajouter :
recherche instantanée ;
filtres avancés ;
tri ;
pagination ;
bouton « Nouveau patient » ;
état vide ;
état de chargement ;
message lorsqu’aucun résultat n’est trouvé.
Écran 4 — Création d’un patient
Créer un formulaire en plusieurs étapes :
identité ;
coordonnées ;
informations administratives ;
contact d’urgence ;
documents initiaux ;
récapitulatif et confirmation.
Prévoir :
validation des champs ;
détection d’un éventuel doublon ;
sauvegarde comme brouillon ;
messages d’erreur explicites ;
confirmation avant l’enregistrement final.
Écran 5 — Dossier patient
Créer une fiche patient complète avec :
photo ou initiales ;
identité ;
numéro unique ;
informations administratives ;
service responsable ;
statut ;
alertes importantes ;
date de dernière mise à jour.
Ajouter des onglets :
Vue d’ensemble
Historique
Consultations archivées
Examens
Ordonnances archivées
Documents
Activité du dossier
Prévoir des boutons selon les autorisations :
Ajouter un document
Modifier les informations
Imprimer la fiche
Archiver le dossier
Restaurer le dossier
Télécharger
Consulter l’historique
Les informations sensibles doivent être clairement distinguées.
Écran 6 — Ajout et classement d’un document
Créer une interface permettant :
le glisser-déposer d’un fichier ;
la sélection depuis l’ordinateur ;
l’affichage du nom, format et poids ;
le choix du type de document ;
l’ajout d’une date, d’un service et d’une description ;
la prévisualisation ;
la validation ;
l’annulation.
Formats possibles : PDF, JPG et PNG.
Afficher la progression du téléversement, les erreurs et la confirmation de réussite.
Écran 7 — Archives
Créer une page de gestion des archives avec :
recherche ;
filtres par service, type, date et statut ;
tableau des dossiers archivés ;
date d’archivage ;
auteur de l’action ;
motif ;
durée de conservation ;
action de restauration ;
vérification de l’intégrité ;
export du rapport.
Écran 8 — Gestion des utilisateurs
Pour les administrateurs, créer :
liste des utilisateurs ;
recherche et filtres ;
ajout d’un utilisateur ;
modification ;
activation ou désactivation ;
attribution d’un rôle ;
réinitialisation du mot de passe ;
consultation des dernières connexions.
Ajouter une fenêtre de confirmation pour les actions sensibles.
Écran 9 — Rôles et permissions
Créer une matrice claire affichant les permissions par rôle :
consulter ;
créer ;
modifier ;
archiver ;
restaurer ;
télécharger ;
exporter ;
administrer.
Utiliser des cases à cocher ou interrupteurs avec une explication claire des conséquences.
Écran 10 — Journal d’activité
Afficher :
date et heure ;
utilisateur ;
rôle ;
action ;
dossier concerné ;
adresse ou appareil utilisé ;
résultat de l’action.
Ajouter des filtres et un panneau de détails. Le journal doit être consultable, mais non modifiable.
Écran 11 — Rapports et statistiques
Créer une page comprenant :
évolution du nombre de dossiers ;
documents archivés par période ;
activité par service ;
taux de dossiers complets ;
dossiers récemment restaurés ;
utilisation de l’application ;
filtres de période ;
export PDF.
Utiliser des graphiques simples, lisibles et accompagnés de légendes.
Écran 12 — Paramètres
Inclure :
informations de l’établissement ;
services ;
règles d’archivage ;
formats de fichiers autorisés ;
durée de conservation ;
notifications ;
sécurité ;
sauvegardes ;
personnalisation légère.
6. User stories prioritaires
Construire les parcours interactifs autour des user stories suivantes :
En tant que secrétaire médicale, je veux enregistrer un nouveau patient afin de créer son dossier.
En tant que secrétaire médicale, je veux détecter un doublon avant la création du dossier.
En tant que médecin, je veux rechercher un patient afin de consulter rapidement son historique autorisé.
En tant que médecin, je veux ajouter un document médical au dossier d’un patient.
En tant que personnel des archives, je veux archiver un dossier afin d’assurer sa conservation.
En tant que personnel des archives, je veux restaurer un dossier archivé lorsque sa consultation est nécessaire.
En tant qu’administrateur, je veux attribuer des rôles afin de contrôler l’accès aux informations.
En tant qu’administrateur, je veux consulter le journal d’activité afin d’identifier les actions sensibles.
En tant que membre de la direction, je veux consulter les statistiques afin de suivre l’utilisation du système.
En tant que membre de la direction, je veux exporter un rapport au format PDF.
7. Prototype interactif
Créer les interactions suivantes :
connexion réussie vers le tableau de bord ;
erreur de connexion ;
ouverture et fermeture de la navigation mobile ;
recherche d’un patient ;
application de filtres ;
création complète d’un patient ;
alerte de doublon ;
ouverture d’un dossier ;
changement d’onglet dans le dossier patient ;
ajout d’un document ;
confirmation d’archivage ;
restauration d’un dossier ;
création d’un utilisateur ;
attribution d’un rôle ;
export d’un rapport ;
déconnexion.
Ajouter des états au survol, au clic, désactivés, de chargement, d’erreur et de réussite.
8. Composants à créer
Créer des composants réutilisables avec variantes :
boutons ;
champs de saisie ;
listes déroulantes ;
cases à cocher ;
interrupteurs ;
badges ;
cartes statistiques ;
tableaux ;
pagination ;
onglets ;
barre latérale ;
barre supérieure ;
fenêtres modales ;
notifications toast ;
messages d’alerte ;
téléversement de fichiers ;
états vides ;
squelettes de chargement.
9. Contraintes de sécurité visibles dans l’interface
Faire apparaître clairement :
les rôles et permissions ;
la date de dernière connexion ;
les actions sensibles nécessitant une confirmation ;
la déconnexion automatique après inactivité ;
les traces d’accès aux dossiers ;
les avertissements concernant les données confidentielles ;
les restrictions de téléchargement et d’impression ;
le masquage des fonctions non autorisées.
Ne jamais afficher de véritables données médicales. Utiliser uniquement des données fictives adaptées au contexte gabonais.
10. Livrable attendu
Produire :
une page de design system ;
les écrans desktop principaux ;
les versions mobiles des parcours essentiels ;
des composants avec variantes ;
un prototype navigable ;
des parcours distincts selon les rôles ;
des annotations expliquant les permissions et comportements importants.
Le résultat doit être suffisamment réaliste pour servir de base à une présentation de projet, à des tests utilisateurs et au développement futur de l’application.