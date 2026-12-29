import { Course, Testimonial } from '../types';

export const HERO_IMAGE_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrC_JAH8TG6edbVm3RH_8GO382cxAMZ7xrZSz1QF8NcwLV_iRLy5VbK27AG2ijfs_6Ghbhb4xpUBGseZhGt_bw2-pjVH_8t0FlvaY4sKVo-4wNRLKLa9aW_-ALoV2wS0GNjM3gcqbyQQNoYMfozK42Z5KB62fIYH4xg8jcXXhlTEAmSFYPm2aLarWoDYMaxPTlQbEX7SdMnTRsvh9veH6hbUsNGcUKZ9JetYGujopoyrIqOFkEvQkWaM';

export const COURSES: Course[] = [
  {
    id: 'digital-literacy',
    title: 'Digital Literacy',
    category: 'Essentiel',
    badge: 'Essentiel',
    badgeVariant: 'primary',
    duration: '4 semaines',
    priceFcfa: 25000,
    priceFormatted: '25 000 FCFA',
    level: 'Débutant',
    summary:
      "Maîtrisez l'environnement informatique, le cloud collaboratif et les bonnes pratiques de sécurité numérique.",
    fullDescription:
      "Maîtrisez l'environnement informatique, la gestion de fichiers cloud, la navigation sécurisée et les outils de collaboration à distance.",
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrAm4LPzn9MG1Dec99-Q_0XaHGZbuTp5O3-yxUX7IwAqd25TZWpNsfptMX_K6HOD_Kq7R6dgEn2ZEBT--nxc-Mn_89Ht_jGFF7PJVDZgj28YVlFrlxjIr2TCGKd0VHl4U-TKZkjPeRVmH4wKU955Ebt69p0pHo5px4-CQn5Y8lWF5Hrv7OZk5LGVFR3svZXZUKcdDNnn-LvF0hexk7ey96_TEZHLb2z3widzceJoDQwQq85THVA3klodOMSZfC18PejmXA',
    imageAlt: 'Illustration de la formation Digital Literacy',
    featured: true,
    instructor: 'Moussa Ndiaye',
    instructorRole: 'Formateur senior en culture numérique',
    modules: [
      { id: 'dl-1', title: 'Prise en main du poste de travail et des fichiers', duration: '3 h' },
      { id: 'dl-2', title: 'Outils collaboratifs cloud et partage sécurisé', duration: '4 h' },
      { id: 'dl-3', title: 'Communication professionnelle et e-mail efficace', duration: '3 h' },
      { id: 'dl-4', title: 'Hygiène numérique, mots de passe et cybersécurité', duration: '4 h' },
    ],
  },
  {
    id: 'bureautique',
    title: 'Bureautique Professionnelle',
    shortTitle: 'Bureautique',
    category: 'Bureautique',
    badge: 'Populaire',
    badgeVariant: 'tertiary',
    duration: '6 semaines',
    priceFcfa: 40000,
    priceFormatted: '40 000 FCFA',
    level: 'Débutant',
    summary:
      'Créez des documents structurés, automatisez vos tableaux Excel et concevez des présentations percutantes.',
    fullDescription:
      'Devenez autonome sur Word, Excel (tableaux croisés dynamiques, formules avancées) et PowerPoint pour gagner en productivité au quotidien.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrBlNa-g6ZMC9V9FNsJLD5KnGRFDX94gR78mAZKNnzA7zRrcMSXYHuXk_itSIoKEfWbmqzbQCqUluMn-170Iq6vHMLtsArlxU0lSZzZpSWwejDSdd8r2i6QXYuy95z-ZiZtv5DinhkiliaOKO2U-3vm7Jg7I5Kg9kcGPlCvEgVqxSwmtkvm0NFqJeid_CmmPrIbYAn3FITIxv4V09ax0tMO4cy-unzA2D77vPBXvOaf5KKPBcEK8LtpOUiD14Nc',
    imageAlt: 'Illustration de la formation Bureautique',
    featured: true,
    instructor: 'Fatou Sow',
    instructorRole: 'Experte bureautique & contrôle de gestion',
    modules: [
      { id: 'bur-1', title: 'Mise en page professionnelle sur Word', duration: '5 h' },
      { id: 'bur-2', title: 'Formules, fonctions et mise en forme sur Excel', duration: '6 h' },
      { id: 'bur-3', title: 'Tableaux croisés dynamiques et suivi budgétaire', duration: '6 h' },
      { id: 'bur-4', title: 'Présentations PowerPoint claires et convaincantes', duration: '4 h' },
    ],
  },
  {
    id: 'infographie',
    title: 'Infographie & Design Visuel',
    shortTitle: 'Infographie',
    category: 'Design',
    badge: 'Créatif',
    badgeVariant: 'tertiary',
    duration: '8 semaines',
    priceFcfa: 60000,
    priceFormatted: '60 000 FCFA',
    level: 'Débutant',
    summary:
      "Apprenez la retouche photo, le design vectoriel et la création d'identités visuelles professionnelles.",
    fullDescription:
      'Réalisez des affiches, logos, supports réseaux sociaux et chartes graphiques complètes avec des ateliers guidés pas à pas.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrDU6QSWudP_RcBQVyJjwoa0n4UhIQGWCiUOhsT5tR_kUijGkOzXr7IzRZUgGazS-XMxiD87hyuDp01CijkqBvS_DwmagZCvQVBhH6FYHfcbF2r3iivLRDaNiAGwSmW4W7FomhkJanVd5o5V8BanQvQ6IeW73INVk1aBS55bn22DdYE_0E7UoFdUHCKgw3DA2jk7QUDXWjYZQCZFgeEvqLjLjAbAzCRtztfKh5NuF51VxdZmVgsF21Z-K51M2Q',
    imageAlt: 'Illustration de la formation Infographie',
    featured: true,
    instructor: 'Yannick Kouamé',
    instructorRole: 'Directeur artistique & formateur',
    modules: [
      { id: 'inf-1', title: 'Principes de composition, typographie et couleurs', duration: '5 h' },
      { id: 'inf-2', title: 'Retouche photo et photomontage professionnel', duration: '7 h' },
      { id: 'inf-3', title: 'Illustration vectorielle et création de logos', duration: '8 h' },
      { id: 'inf-4', title: 'Déclinaison de charte graphique et print', duration: '6 h' },
    ],
  },
  {
    id: 'developpement-web',
    title: 'Développement Web Moderne',
    shortTitle: 'Développement Web',
    category: 'Développement',
    badge: 'Certifiant',
    badgeVariant: 'primary',
    duration: '10 semaines',
    priceFcfa: 75000,
    priceFormatted: '75 000 FCFA',
    level: 'Débutant',
    summary:
      'Concevez des sites web modernes et responsives avec HTML5, CSS3 et JavaScript à travers des projets concrets.',
    fullDescription:
      "Passez de zéro à la mise en ligne d'applications web responsives avec HTML5 sémantique, CSS3 moderne et JavaScript interactif.",
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrDQeU2neoHv2P9q1LqD1TZktMFpU0Ac2PUe7P8s_QP7A6qtubc5JgMjXLeoiJf5QyaetZgznrUdKpa1c0jCvknIF7fHyqJqcblGJNOtXt3djpLP8iB2fgTvOwnbDUdBKjZPBWfAKtWLgYG26-KBPeIMLqziFdb9TrcBPcosG19jdm0vDV0K1lximXU3UFjfKhslku66tv3oTI9klev-Qmrt5xco1Te7IsQtRyaBZiMD6-qWR7zpseGySA',
    imageAlt: 'Illustration de la formation Développement Web',
    featured: true,
    instructor: 'Ibrahima Fall',
    instructorRole: 'Développeur full-stack & mentor',
    modules: [
      { id: 'web-1', title: 'Structure HTML5 sémantique et accessibilité', duration: '6 h' },
      { id: 'web-2', title: 'Mise en page responsive avec Flexbox et Grid', duration: '8 h' },
      { id: 'web-3', title: 'JavaScript moderne, DOM et interactions', duration: '10 h' },
      { id: 'web-4', title: 'Projet final : site portfolio déployé en ligne', duration: '8 h' },
    ],
  },
  {
    id: 'excel-avance',
    title: 'Excel Avancé & Tableaux de Bord',
    category: 'Bureautique',
    badge: 'Intermédiaire',
    badgeVariant: 'primary',
    duration: '5 semaines',
    priceFcfa: 45000,
    priceFormatted: '45 000 FCFA',
    level: 'Intermédiaire',
    summary:
      'Automatisez vos reportings avec Power Query, formules matricielles et tableaux de bord interactifs.',
    fullDescription:
      'Passez au niveau supérieur sur Excel pour fiabiliser vos analyses financières, commerciales et opérationnelles sans erreurs manuelles.',
    featured: false,
    instructor: 'Fatou Sow',
    instructorRole: 'Experte bureautique & contrôle de gestion',
    modules: [
      { id: 'ex-1', title: 'Fonctions de recherche avancées (INDEX/EQUIV, RECHERCHEX)', duration: '4 h' },
      { id: 'ex-2', title: 'Nettoyage automatisé avec Power Query', duration: '5 h' },
      { id: 'ex-3', title: 'Indicateurs KPI et graphiques dynamiques', duration: '5 h' },
    ],
  },
  {
    id: 'google-workspace',
    title: 'Google Workspace Collaboratif',
    category: 'Essentiel',
    badge: 'Pratique',
    badgeVariant: 'primary',
    duration: '3 semaines',
    priceFcfa: 20000,
    priceFormatted: '20 000 FCFA',
    level: 'Débutant',
    summary:
      'Travaillez en équipe avec Drive, Docs, Sheets, Meet et Agenda pour fluidifier vos projets à distance.',
    fullDescription:
      "Organisez efficacement les dossiers partagés, les réunions en ligne et le suivi collaboratif de vos équipes avec Google Workspace.",
    featured: false,
    instructor: 'Moussa Ndiaye',
    instructorRole: 'Formateur senior en culture numérique',
    modules: [
      { id: 'gw-1', title: 'Architecture de fichiers et droits sur Drive', duration: '3 h' },
      { id: 'gw-2', title: 'Co-édition en temps réel sur Docs et Sheets', duration: '4 h' },
      { id: 'gw-3', title: 'Planification Agenda et réunions Meet efficaces', duration: '3 h' },
    ],
  },
  {
    id: 'canva-pro',
    title: 'Canva pour Entreprises & Réseaux',
    category: 'Design',
    badge: 'Créatif',
    badgeVariant: 'tertiary',
    duration: '4 semaines',
    priceFcfa: 30000,
    priceFormatted: '30 000 FCFA',
    level: 'Débutant',
    summary:
      'Produisez rapidement des visuels cohérents, carrousels et présentations commerciales de qualité.',
    fullDescription:
      "Créez un kit de marque complet, des modèles réutilisables et des supports marketing percutants pour votre entreprise.",
    featured: false,
    instructor: 'Yannick Kouamé',
    instructorRole: 'Directeur artistique & formateur',
    modules: [
      { id: 'cv-1', title: 'Identité de marque et modèles réutilisables', duration: '3 h' },
      { id: 'cv-2', title: 'Formats réseaux sociaux et carrousels engageants', duration: '4 h' },
      { id: 'cv-3', title: 'Présentations clients et documents PDF interactifs', duration: '3 h' },
    ],
  },
  {
    id: 'ui-ux-figma',
    title: 'UI/UX Design avec Figma',
    category: 'Design',
    badge: 'Certifiant',
    badgeVariant: 'primary',
    duration: '8 semaines',
    priceFcfa: 65000,
    priceFormatted: '65 000 FCFA',
    level: 'Intermédiaire',
    summary:
      "Concevez des interfaces mobiles et web ergonomiques, du wireframe au prototype interactif.",
    fullDescription:
      "Apprenez la recherche utilisateur, l'architecture de l'information, les design systems et le prototypage sur Figma.",
    featured: false,
    instructor: 'Nadia Bamba',
    instructorRole: 'Product Designer senior',
    modules: [
      { id: 'ux-1', title: 'Parcours utilisateur et wireframing basse fidélité', duration: '6 h' },
      { id: 'ux-2', title: 'Auto-layout, composants et design system Figma', duration: '8 h' },
      { id: 'ux-3', title: 'Prototypage interactif et tests utilisateurs', duration: '6 h' },
    ],
  },
  {
    id: 'react-typescript',
    title: 'Applications Web avec React',
    category: 'Développement',
    badge: 'Avancé',
    badgeVariant: 'primary',
    duration: '10 semaines',
    priceFcfa: 85000,
    priceFormatted: '85 000 FCFA',
    level: 'Intermédiaire',
    summary:
      'Développez des interfaces dynamiques et maintenables avec React, Hooks et TypeScript.',
    fullDescription:
      "Construisez une application monopage complète avec gestion d'état, appels API et bonnes pratiques de déploiement.",
    featured: false,
    instructor: 'Ibrahima Fall',
    instructorRole: 'Développeur full-stack & mentor',
    modules: [
      { id: 'rc-1', title: 'Composants réutilisables, props et état local', duration: '7 h' },
      { id: 'rc-2', title: 'TypeScript pratique pour des interfaces fiables', duration: '6 h' },
      { id: 'rc-3', title: 'Formulaires, routage et déploiement continu', duration: '8 h' },
    ],
  },
  {
    id: 'wordpress-vitrine',
    title: 'Création de Sites WordPress',
    category: 'Développement',
    badge: 'Populaire',
    badgeVariant: 'tertiary',
    duration: '6 semaines',
    priceFcfa: 50000,
    priceFormatted: '50 000 FCFA',
    level: 'Débutant',
    summary:
      'Lancez des sites vitrines et boutiques en ligne professionnelles sans coder.',
    fullDescription:
      "De l'installation de l'hébergement jusqu'au référencement naturel et la maintenance de sécurité, maîtrisez WordPress de A à Z.",
    featured: false,
    instructor: 'Samuel Diop',
    instructorRole: 'Consultant web & WordPress',
    modules: [
      { id: 'wp-1', title: 'Hébergement, nom de domaine et configuration initiale', duration: '4 h' },
      { id: 'wp-2', title: 'Design de pages responsives et formulaires de contact', duration: '6 h' },
      { id: 'wp-3', title: 'Performance, sauvegardes et bases SEO', duration: '5 h' },
    ],
  },
  {
    id: 'marketing-digital',
    title: 'Fondamentaux du Marketing Digital',
    category: 'Marketing',
    badge: 'Essentiel',
    badgeVariant: 'primary',
    duration: '6 semaines',
    priceFcfa: 45000,
    priceFormatted: '45 000 FCFA',
    level: 'Débutant',
    summary:
      'Construisez une stratégie d’acquisition locale efficace avec les réseaux sociaux et l’e-mailing.',
    fullDescription:
      'Définissez votre audience, structurez votre calendrier éditorial et mesurez le retour sur investissement de vos campagnes.',
    featured: false,
    instructor: 'Aïcha Koné',
    instructorRole: 'Stratège en marketing digital',
    modules: [
      { id: 'md-1', title: 'Étude de cible et proposition de valeur', duration: '4 h' },
      { id: 'md-2', title: 'Contenu, réseaux sociaux et calendrier éditorial', duration: '5 h' },
      { id: 'md-3', title: 'E-mailing et suivi des conversions', duration: '4 h' },
    ],
  },
  {
    id: 'community-management',
    title: 'Community Management & Contenu',
    category: 'Marketing',
    badge: 'Créatif',
    badgeVariant: 'tertiary',
    duration: '5 semaines',
    priceFcfa: 40000,
    priceFormatted: '40 000 FCFA',
    level: 'Débutant',
    summary:
      'Animez et faites grandir une communauté engagée sur LinkedIn, Instagram et Facebook.',
    fullDescription:
      "Planification éditoriale, modération bienveillante, rédaction web persuasive et reporting mensuel pour vos clients.",
    featured: false,
    instructor: 'Aïcha Koné',
    instructorRole: 'Stratège en marketing digital',
    modules: [
      { id: 'cm-1', title: 'Positionnement éditorial par plateforme', duration: '4 h' },
      { id: 'cm-2', title: 'Production de posts, reels et gestion de communauté', duration: '5 h' },
      { id: 'cm-3', title: 'Analyse de performance et rapports mensuels', duration: '3 h' },
    ],
  },
  {
    id: 'seo-referencement',
    title: 'Référencement Naturel (SEO)',
    category: 'Marketing',
    badge: 'Intermédiaire',
    badgeVariant: 'primary',
    duration: '5 semaines',
    priceFcfa: 45000,
    priceFormatted: '45 000 FCFA',
    level: 'Intermédiaire',
    summary:
      'Positionnez durablement vos sites sur Google grâce à la technique, au contenu et au maillage.',
    fullDescription:
      "Audit SEO complet, recherche de mots-clés à fort potentiel et optimisation éditoriale pour générer du trafic qualifié.",
    featured: false,
    instructor: 'Samuel Diop',
    instructorRole: 'Consultant web & WordPress',
    modules: [
      { id: 'seo-1', title: 'Recherche de mots-clés et intention utilisateur', duration: '4 h' },
      { id: 'seo-2', title: 'Optimisation technique et vitesse de page', duration: '4 h' },
      { id: 'seo-3', title: 'Rédaction SEO et suivi Search Console', duration: '4 h' },
    ],
  },
  {
    id: 'power-bi',
    title: 'Analyse de Données avec Power BI',
    category: 'Data',
    badge: 'Certifiant',
    badgeVariant: 'primary',
    duration: '7 semaines',
    priceFcfa: 70000,
    priceFormatted: '70 000 FCFA',
    level: 'Intermédiaire',
    summary:
      'Transformez vos fichiers de données en rapports visuels interactifs pour éclairer la décision.',
    fullDescription:
      'Connectez vos sources Excel et CSV, modélisez vos données et publiez des tableaux de bord partagés dans Power BI.',
    featured: false,
    instructor: 'Cheikh Diagne',
    instructorRole: 'Analyste BI & Data consultant',
    modules: [
      { id: 'pbi-1', title: 'Importation et préparation des données', duration: '5 h' },
      { id: 'pbi-2', title: 'Modélisation et indicateurs DAX essentiels', duration: '6 h' },
      { id: 'pbi-3', title: 'Visualisations interactives et partage sécurisé', duration: '5 h' },
    ],
  },
  {
    id: 'sql-bases',
    title: 'Bases de Données & SQL Pratique',
    category: 'Data',
    badge: 'Essentiel',
    badgeVariant: 'primary',
    duration: '6 semaines',
    priceFcfa: 55000,
    priceFormatted: '55 000 FCFA',
    level: 'Débutant',
    summary:
      'Interrogez, filtrez et croisez des données métier de manière fiable avec le langage SQL.',
    fullDescription:
      'Apprenez à structurer une base relationnelle, écrire des requêtes complexes et produire des extractions métier précises.',
    featured: false,
    instructor: 'Cheikh Diagne',
    instructorRole: 'Analyste BI & Data consultant',
    modules: [
      { id: 'sql-1', title: 'Modèle relationnel et requêtes SELECT', duration: '4 h' },
      { id: 'sql-2', title: 'Jointures, agrégations et sous-requêtes', duration: '6 h' },
      { id: 'sql-3', title: 'Étude de cas : analyse des ventes et clients', duration: '5 h' },
    ],
  },
  {
    id: 'python-data',
    title: 'Python pour l’Analyse de Données',
    category: 'Data',
    badge: 'Avancé',
    badgeVariant: 'primary',
    duration: '9 semaines',
    priceFcfa: 80000,
    priceFormatted: '80 000 FCFA',
    level: 'Intermédiaire',
    summary:
      'Automatisez vos traitements statistiques et graphiques avec Python, Pandas et Matplotlib.',
    fullDescription:
      "Du script de base à l'analyse exploratoire complète, maîtrisez les bibliothèques incontournables de la data en entreprise.",
    featured: false,
    instructor: 'Dr. Olivier Mensah',
    instructorRole: 'Data Scientist & formateur',
    modules: [
      { id: 'py-1', title: 'Bases de Python et structures de données', duration: '6 h' },
      { id: 'py-2', title: 'Manipulation de tableaux avec Pandas', duration: '8 h' },
      { id: 'py-3', title: 'Visualisation et restitution claire des résultats', duration: '6 h' },
    ],
  },
  {
    id: 'cybersecurite-pme',
    title: 'Cybersécurité pour PME',
    category: 'Essentiel',
    badge: 'Pratique',
    badgeVariant: 'tertiary',
    duration: '4 semaines',
    priceFcfa: 35000,
    priceFormatted: '35 000 FCFA',
    level: 'Débutant',
    summary:
      'Protégez vos comptes professionnels, données clients et postes de travail contre les fraudes.',
    fullDescription:
      'Mettez en place des sauvegardes fiables, la double authentification et les réflexes anti-hameçonnage au sein de votre équipe.',
    featured: false,
    instructor: 'Moussa Ndiaye',
    instructorRole: 'Formateur senior en culture numérique',
    modules: [
      { id: 'cy-1', title: 'Reconnaître le phishing et les arnaques en ligne', duration: '3 h' },
      { id: 'cy-2', title: 'Gestion des accès et double authentification', duration: '3 h' },
      { id: 'cy-3', title: 'Plan de sauvegarde et continuité d’activité', duration: '4 h' },
    ],
  },
  {
    id: 'notion-productivite',
    title: 'Organisation de Projets avec Notion',
    category: 'Bureautique',
    badge: 'Populaire',
    badgeVariant: 'tertiary',
    duration: '4 semaines',
    priceFcfa: 30000,
    priceFormatted: '30 000 FCFA',
    level: 'Débutant',
    summary:
      'Centralisez vos notes, tâches, bases de connaissances et suivis d’équipe dans un seul espace.',
    fullDescription:
      'Concevez un espace de travail Notion sur mesure pour piloter vos projets personnels ou coordonner une petite équipe.',
    featured: false,
    instructor: 'Fatou Sow',
    instructorRole: 'Experte bureautique & contrôle de gestion',
    modules: [
      { id: 'nt-1', title: 'Pages, blocs et hiérarchie de l’information', duration: '3 h' },
      { id: 'nt-2', title: 'Bases de données relationnelles et vues Kanban', duration: '4 h' },
      { id: 'nt-3', title: 'Tableau de bord de suivi hebdomadaire', duration: '3 h' },
    ],
  },
  {
    id: 'motion-design',
    title: 'Initiation au Montage & Motion',
    category: 'Design',
    badge: 'Créatif',
    badgeVariant: 'tertiary',
    duration: '6 semaines',
    priceFcfa: 55000,
    priceFormatted: '55 000 FCFA',
    level: 'Intermédiaire',
    summary:
      'Montez des vidéos pédagogiques et promotionnelles rythmées avec sous-titres et habillage.',
    fullDescription:
      'Apprenez le dérushage, le mixage audio propre, les titres animés et l’export optimisé pour YouTube et les réseaux sociaux.',
    featured: false,
    instructor: 'Yannick Kouamé',
    instructorRole: 'Directeur artistique & formateur',
    modules: [
      { id: 'mo-1', title: 'Structure narrative et montage fluide', duration: '5 h' },
      { id: 'mo-2', title: 'Habillage graphique, logos et sous-titrage', duration: '5 h' },
      { id: 'mo-3', title: 'Étalonnage, son et formats d’export', duration: '4 h' },
    ],
  },
  {
    id: 'php-laravel-bases',
    title: 'Back-end Web avec Node.js & API',
    category: 'Développement',
    badge: 'Avancé',
    badgeVariant: 'primary',
    duration: '10 semaines',
    priceFcfa: 85000,
    priceFormatted: '85 000 FCFA',
    level: 'Avancé',
    summary:
      'Créez des API REST sécurisées, connectez une base de données et gérez l’authentification.',
    fullDescription:
      'Concevez la logique serveur de vos applications web modernes avec Node.js, Express et de bonnes pratiques de sécurité.',
    featured: false,
    instructor: 'Ibrahima Fall',
    instructorRole: 'Développeur full-stack & mentor',
    modules: [
      { id: 'nd-1', title: 'Architecture serveur REST avec Express', duration: '7 h' },
      { id: 'nd-2', title: 'Validation de données et gestion des erreurs', duration: '6 h' },
      { id: 'nd-3', title: 'Authentification et mise en production', duration: '8 h' },
    ],
  },
];

export const FEATURED_COURSES = COURSES.filter((course) => course.featured);

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'aminata-diallo',
    quote:
      "« La formation Bureautique m'a permis d'automatiser mes suivis financiers sur Excel. J'ai décroché mon poste d'assistante de gestion deux semaines après la certification. »",
    name: 'Aminata Diallo',
    roleLocation: 'Assistante de gestion • Dakar',
    avatarUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrCS9pYHVfEWYgfFDMPkq0WkuLEpwL3PuPtgRVD0qgHEdmZxBvedT2Io7eaPUCKgThN5vTRwlxmKdjzxXLFBTpn4IgXJyKbJXrWe-a7Kymm4QVF9AKHdni8ZWMJD8BUF_wesluG-Dg443IFXsKNzGkNpGTyJt2neGTB9vgSYx8eA5r9wtqW5bFiqeCkJdgfliii2xqzekgkkFBftYyKKUtw_jyyWAe5iCQ4QdYiC_BIrpJhBl4aw8ejPbA',
    avatarAlt: "Portrait d'Aminata Diallo",
  },
  {
    id: 'koffi-mensah',
    quote:
      "« Les formateurs prennent vraiment le temps de corriger nos maquettes. Grâce au module Infographie, je réalise aujourd'hui les visuels de trois PME locales. »",
    name: 'Koffi Mensah',
    roleLocation: 'Graphiste freelance • Abidjan',
    avatarUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrCV7Ebr0K1IHrGHkc-cXwNLkFCl25ssIO3-O-raAEnN7RxDk_HtH79LP3rg1qq2ex7gsQqlRnLPl5byr_Ecxn6sfjCC6NwyB4aEybs4vvpfWwOEpQS5N-KrvieweqynKKZM13mcXdomb_fUkSFHA1XUANO_FLh1c2ogXozblR1gMXteGD0L9AyXXvzCzZMCJcaXr6N_OzWJCOsCMtaSZepV03LkpvslffBaNSSr76LInPwYhimDpA',
    avatarAlt: 'Portrait de Koffi Mensah',
  },
  {
    id: 'maya-traore',
    quote:
      "« J'avais peur de coder, mais le parcours Développement Web est tellement progressif que j'ai publié mon premier site portfolio en moins de deux mois. »",
    name: 'Maya Traoré',
    roleLocation: 'Intégratrice web • Lomé',
    avatarUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrDe4E7fygKCpJVqLmYBGnyAPkNmBPKqv7DvSCK64rdRj2-11o1hLsl5K323dzZQ8NVIzSGmrf3Qz2SP7K88yiUUGOvCgWTJlreIC7O_U_BLMOe3DW_il4imhDVNltgi3K3XwSWw8v0m5AgP2qWzzG5hC4a2dQo5Wqt_IHOOOYUJM8gsDNTcygiHKBCcFNlotaJgpyQ6DuMZDYogF3Xz0bPS9BCxEoLu43_WSDbGB2Zot9OQJbpH',
    avatarAlt: 'Portrait de Maya Traoré',
  },
];

export const PILLARS = [
  {
    id: 'formateurs',
    title: 'Formateurs qualifiés',
    description:
      "Des praticiens en activité qui partagent leurs méthodes de terrain et leurs retours d'expérience.",
    variant: 'primary' as const,
    iconName: 'school' as const,
  },
  {
    id: 'pratique',
    title: 'Apprentissage pratique',
    description:
      "80 % d'exercices guidés et de cas réels pour constituer un portfolio dès la première semaine.",
    variant: 'tertiary' as const,
    iconName: 'laptop' as const,
  },
  {
    id: 'accessible',
    title: 'Formations accessibles',
    description:
      'Tarifs adaptés en FCFA et modules consultables sur ordinateur comme sur mobile, partout.',
    variant: 'primary' as const,
    iconName: 'devices' as const,
  },
  {
    id: 'accompagnement',
    title: 'Accompagnement personnalisé',
    description:
      'Sessions de questions-réponses et suivi individuel pour ne jamais rester bloqué sur une notion.',
    variant: 'tertiary' as const,
    iconName: 'support' as const,
  },
];

export const STATS = [
  {
    value: '2 450+',
    label: 'Apprenants formés',
    description: 'Étudiants, entrepreneurs et professionnels en reconversion.',
  },
  {
    value: '20',
    label: 'Formations spécialisées',
    description: 'Parcours structurés du niveau débutant au niveau avancé.',
  },
  {
    value: '18',
    label: 'Formateurs experts',
    description: 'Mentors dédiés à la réussite pratique de chaque cohorte.',
  },
];
