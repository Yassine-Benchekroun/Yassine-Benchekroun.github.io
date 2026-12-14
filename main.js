/* Portfolio — Yassine Hamda Benchekroun
   Plain JavaScript, no dependencies. */
(function () {
'use strict';

// ---------------------------------------------------------------
// Translations
// ---------------------------------------------------------------
const translations = {
    en: {
        skip: "Skip to content",
        nav_about: "About",
        nav_education: "Education",
        nav_projects: "Projects",
        nav_skills: "Skills",
        nav_certifications: "Certifications",
        nav_contact: "Contact",

        hero_role: "AI engineering student at UEMF, Fez",
        hero_lede: "I build machine-learning models and the software around them, from Python data pipelines to desktop applications in C++ and Java.",
        hero_cv: "Download CV",
        hero_projects: "See projects",
        hero_cv_meta: "PDF, English",
        hero_hint: "Move your cursor over the network, or click it to send a signal through.",
        hero_hint_touch: "Tap the network to send a signal through it.",
        a11y_stack: "Tools I work with",
        a11y_pause_motion: "Pause animation",
        a11y_play_motion: "Play animation",
        a11y_home: "Yassine Hamda Benchekroun, back to top",
        a11y_nav: "Main",
        a11y_facts: "Quick facts",
        a11y_portrait: "Portrait of Yassine Hamda Benchekroun",
        a11y_viewer: "Image viewer",
        a11y_copy: "Copy email address",
        a11y_copied: "Email address copied",
        a11y_copy_fail: "Couldn’t copy. Select the address and copy it manually.",
        a11y_tech: "Technologies",
        a11y_certificate: "certificate",
        hero_status: "Open to a 2–3 month internship from July\u00a02027",

        m_uni: "University", m_uni_v: "UEMF, Fez",
        m_prog: "Program", m_prog_v: "AI engineering, 4th year",
        m_year: "Year", m_year_v: "4th year",
        m_langs: "Languages", m_langs_v: "Arabic, English, French, Spanish",
        m_avail: "Available", m_avail_v: "July 2027",

        about_title: "About",
        about_lead: "From mathematics to machine learning.",
        about_p1: "I’m a fourth-year AI engineering student at UEMF with a solid base in machine learning. I work mainly in Python, Java and C++, and I like connecting models to back-end systems and full-stack applications so they become practical, usable tools.",
        about_p2: "I’m drawn to cybersecurity, robotics and strategy games, and I bring a mathematical habit of mind to every problem. I’m familiar with common web vulnerabilities such as SQL injection, phishing and whaling.",
        about_p3: "I work independently and analytically, adapt quickly in team projects, and focus on turning theory into working software.",
        fact_years: "Years writing code",
        fact_projects: "Projects shipped",
        fact_certs: "Certifications",

        edu_title: "Education",
        edu_uemf: "Euro-Mediterranean University of Fez (UEMF)",
        edu1_date: "Sep 2025 – present",
        edu1_title: "Engineering degree in Artificial Intelligence",
        edu1_desc: "Advanced machine learning, deep learning and intelligent systems.",
        edu1_course: "Coursework: linear algebra, calculus, data structures and algorithms, object-oriented programming (Java, C, C++, Python), machine learning fundamentals, database systems (SQL), software engineering (UML).",
        edu2_date: "Sep 2023 – Jun 2025",
        edu2_title: "Integrated preparatory classes",
        edu2_desc: "Intensive mathematics, physics and computer science ahead of the engineering cycle.",
        edu3_date: "Sep 2022 – Jul 2023",
        edu3_title: "Baccalaureate in Mathematical Sciences (Option B)",
        edu3_org: "High school",
        edu3_desc: "Strong theoretical grounding in mathematics and engineering sciences.",

        proj_title: "Projects",
        proj_intro: "Select a project to read about the problem, the approach and what I’d improve next.",
        proj_read: "Read the case study",
        proj_code: "View the code on GitHub",

        skills_title: "Skills",
        sk_prog: "Programming languages",
        sk_ai: "AI & machine learning",
        sk_ai_algos: "Classical ML algorithms",
        sk_ai_eval: "Model evaluation (ROC-AUC, F1)",
        sk_sec: "Cybersecurity",
        sk_sec_eh: "Ethical hacking",
        sk_sec_net: "Network security",
        sk_se: "Software engineering",
        sk_se_ds: "Data structures & algorithms",
        sk_se_uml: "UML design",
        sk_se_game: "Game development (SFML)",
        sk_se_web: "Web front end (HTML, CSS, JavaScript)",
        sk_tools: "Tools",
        sk_soft: "Working style",
        sk_soft_1: "Problem solving",
        sk_soft_2: "Fast learning and adaptability",
        sk_soft_3: "Team collaboration",
        sk_soft_4: "Time management",
        sk_soft_5: "Leadership",

        cert_title: "Certifications",
        cert_intro: "Select one to see the certificate and what it covered.",
        cert_view: "View",
        cert_covered: "What it covered",

        contact_title: "Contact",
        contact_lede: "I’m looking for a 2–3 month internship starting July 2027, ideally building end-to-end applications, working with data, or putting machine learning models into real products.",
        cv_en: "CV in English",
        cv_fr: "CV in French",
        foot_built: "Fez, Morocco. Built with HTML, CSS and JavaScript.",

        a11y_lang: "FR, passer en français",
        a11y_dark: "Switch to dark theme",
        a11y_light: "Switch to light theme",
        a11y_menu_open: "Open menu",
        a11y_menu_close: "Close menu",
        a11y_close: "Close",
        a11y_zoom: "View image full size",
        a11y_prev: "Previous image",
        a11y_next: "Next image",
        a11y_screenshot: "Screenshot",
        a11y_of: "of"
    },
    fr: {
        skip: "Aller au contenu",
        nav_about: "À propos",
        nav_education: "Formation",
        nav_projects: "Projets",
        nav_skills: "Compétences",
        nav_certifications: "Certifications",
        nav_contact: "Contact",

        hero_role: "Élève ingénieur en IA à l’UEMF, Fès",
        hero_lede: "Je conçois des modèles d’apprentissage automatique et les logiciels qui les entourent, des pipelines de données en Python aux applications de bureau en C++ et Java.",
        hero_cv: "Télécharger le CV",
        hero_projects: "Voir les projets",
        hero_cv_meta: "PDF, français",
        hero_hint: "Survolez le réseau avec la souris, ou cliquez pour y envoyer un signal.",
        hero_hint_touch: "Touchez le réseau pour y envoyer un signal.",
        a11y_stack: "Outils que j’utilise",
        a11y_pause_motion: "Mettre l’animation en pause",
        a11y_play_motion: "Relancer l’animation",
        a11y_home: "Yassine Hamda Benchekroun, retour en haut",
        a11y_nav: "Principale",
        a11y_facts: "En bref",
        a11y_portrait: "Portrait de Yassine Hamda Benchekroun",
        a11y_viewer: "Visionneuse d’images",
        a11y_copy: "Copier l’adresse e-mail",
        a11y_copied: "Adresse e-mail copiée",
        a11y_copy_fail: "Copie impossible. Sélectionnez l’adresse et copiez-la manuellement.",
        a11y_tech: "Technologies",
        a11y_certificate: "certificat",
        hero_status: "Disponible pour un stage de 2 à 3 mois à partir de juillet\u00a02027",

        m_uni: "Université", m_uni_v: "UEMF, Fès",
        m_prog: "Filière", m_prog_v: "Cycle ingénieur IA, 4e année",
        m_year: "Année", m_year_v: "4e année",
        m_langs: "Langues", m_langs_v: "Arabe, anglais, français, espagnol",
        m_avail: "Disponible", m_avail_v: "Juillet 2027",

        about_title: "À propos",
        about_lead: "Des mathématiques au machine learning.",
        about_p1: "Élève ingénieur en quatrième année d’IA à l’UEMF, j’ai une solide base en apprentissage automatique. Je travaille principalement en Python, Java et C++, et j’aime relier les modèles à des systèmes back-end et à des applications full-stack pour en faire des outils concrets et utilisables.",
        about_p2: "Passionné de cybersécurité, de robotique et de jeux de stratégie, j’aborde chaque problème avec une rigueur mathématique. Je connais les vulnérabilités web courantes comme l’injection SQL, le phishing et le whaling.",
        about_p3: "Autonome et analytique, je m’adapte rapidement en équipe et je m’attache à transformer la théorie en logiciels qui fonctionnent.",
        fact_years: "Années de code",
        fact_projects: "Projets réalisés",
        fact_certs: "Certifications",

        edu_title: "Formation",
        edu_uemf: "Université Euro-Méditerranéenne de Fès (UEMF)",
        edu1_date: "Sept. 2025 – aujourd’hui",
        edu1_title: "Cycle ingénieur en intelligence artificielle",
        edu1_desc: "Machine learning avancé, deep learning et systèmes intelligents.",
        edu1_course: "Cours : algèbre linéaire, analyse, structures de données et algorithmes, programmation orientée objet (Java, C, C++, Python), fondamentaux du machine learning, bases de données (SQL), génie logiciel (UML).",
        edu2_date: "Sept. 2023 – juin 2025",
        edu2_title: "Classes préparatoires intégrées",
        edu2_desc: "Mathématiques, physique et informatique intensives en préparation du cycle ingénieur.",
        edu3_date: "Sept. 2022 – juil. 2023",
        edu3_title: "Baccalauréat Sciences Mathématiques (option B)",
        edu3_org: "Lycée",
        edu3_desc: "Solides bases théoriques en mathématiques et en sciences de l’ingénieur.",

        proj_title: "Projets",
        proj_intro: "Sélectionnez un projet pour découvrir le problème, l’approche et les pistes d’amélioration.",
        proj_read: "Lire l’étude de cas",
        proj_code: "Voir le code sur GitHub",

        skills_title: "Compétences",
        sk_prog: "Langages de programmation",
        sk_ai: "IA et machine learning",
        sk_ai_algos: "Algorithmes de ML classiques",
        sk_ai_eval: "Évaluation de modèles (ROC-AUC, F1)",
        sk_sec: "Cybersécurité",
        sk_sec_eh: "Hacking éthique",
        sk_sec_net: "Sécurité réseau",
        sk_se: "Génie logiciel",
        sk_se_ds: "Structures de données et algorithmes",
        sk_se_uml: "Conception UML",
        sk_se_game: "Développement de jeux (SFML)",
        sk_se_web: "Front-end web (HTML, CSS, JavaScript)",
        sk_tools: "Outils",
        sk_soft: "Savoir-être",
        sk_soft_1: "Résolution de problèmes",
        sk_soft_2: "Apprentissage rapide et adaptabilité",
        sk_soft_3: "Travail d’équipe",
        sk_soft_4: "Gestion du temps",
        sk_soft_5: "Leadership",

        cert_title: "Certifications",
        cert_intro: "Sélectionnez-en une pour voir le certificat et son contenu.",
        cert_view: "Voir",
        cert_covered: "Contenu",

        contact_title: "Contact",
        contact_lede: "Je recherche un stage de 2 à 3 mois à partir de juillet 2027, idéalement pour développer des applications de bout en bout, travailler sur des données ou intégrer des modèles de machine learning dans de vrais produits.",
        cv_en: "CV en anglais",
        cv_fr: "CV en français",
        foot_built: "Fès, Maroc. Réalisé en HTML, CSS et JavaScript.",

        a11y_lang: "EN, switch to English",
        a11y_dark: "Passer au thème sombre",
        a11y_light: "Passer au thème clair",
        a11y_menu_open: "Ouvrir le menu",
        a11y_menu_close: "Fermer le menu",
        a11y_close: "Fermer",
        a11y_zoom: "Voir l’image en grand",
        a11y_prev: "Image précédente",
        a11y_next: "Image suivante",
        a11y_screenshot: "Capture",
        a11y_of: "sur"
    }
};

// Short card copy for each project (the long write-ups live in projectsData)
const projectCards = {
    sudoku: {
        en: "A desktop Sudoku game with a backtracking puzzle generator, hints, pencil mode, undo/redo and save/load.",
        fr: "Un Sudoku de bureau avec générateur de grilles par backtracking, indices, mode crayon, annuler/rétablir et sauvegarde."
    },
    matrix: {
        en: "A matrix calculator GUI that handles numeric and symbolic linear algebra, from determinants to eigenvalues.",
        fr: "Une calculatrice matricielle graphique pour l’algèbre linéaire numérique et symbolique, des déterminants aux valeurs propres."
    },
    ml: {
        en: "SVM kernels and logistic regression compared on one leak-free pipeline and ranked by ROC-AUC.",
        fr: "Noyaux SVM et régression logistique comparés dans un même pipeline sans fuite de données, classés par ROC-AUC."
    },
    parking: {
        en: "An Arduino parking system that uses two IR sensors to tell entries from exits and drive a servo barrier.",
        fr: "Un parking Arduino qui distingue entrées et sorties grâce à deux capteurs IR et pilote une barrière à servomoteur."
    },
    evil_twin: {
        en: "A lab demonstration of a rogue Wi-Fi access point and the traffic it can intercept, built to teach defence.",
        fr: "Une démonstration en laboratoire d’un point d’accès Wi-Fi malveillant et du trafic intercepté, à visée défensive."
    },
    ecommerce: {
        en: "A storefront and cart in plain JavaScript, with a localStorage mock API and four-state inventory tracking.",
        fr: "Une boutique et un panier en JavaScript natif, avec une API simulée via localStorage et un suivi de stock à quatre états."
    }
};

const projectThumbs = {
    sudoku: 'images/thumbs/sudoku.webp',
    matrix: 'images/thumbs/matrix.webp',
    ml: 'images/thumbs/ml.webp',
    parking: 'images/thumbs/parking.webp',
    evil_twin: 'images/thumbs/evil_twin.webp',
    ecommerce: 'images/thumbs/ecommerce.webp'
};

// Covers that are diagrams and should be shown whole rather than cropped
const containFit = new Set(['sudoku']);

// Certificate dates (shown newest first)
const certDates = {
    'ethical-hacking': '2025-02',
    'github-foundations': '2024-11',
    'prompt-engineering': '2024-11',
    'python-ds': '2022-06',
    'python-beginners': '2022-02'
};

// Certificate details
const certificationsData = {
    'github-foundations': {
        title: "GitHub Foundations", subtitle_en: "Digi Club (University)", subtitle_fr: "Digi Club (Université)",
        desc_en: "Certification covering core GitHub functionalities, including repository management and collaboration workflows.",
        desc_fr: "Certification couvrant les fonctionnalités essentielles de GitHub, notamment la gestion des dépôts et les flux de collaboration.",
        learnings_en: ["Git branching strategies", "Pull request workflows", "Repository security"],
        learnings_fr: ["Stratégies de branches Git", "Flux de pull requests", "Sécurité des dépôts"],
        image: "images/Certifications/certif1.jpeg"
    },
    'ethical-hacking': {
        title: "Ethical Hacking", subtitle_en: "SparkSec Club (University)", subtitle_fr: "SparkSec Club (Université)",
        desc_en: "Focused on identifying vulnerabilities responsibly. Covered penetration testing and security auditing tools.",
        desc_fr: "Axé sur l’identification responsable des vulnérabilités. A couvert les tests d’intrusion et les outils d’audit.",
        learnings_en: ["Malicious software types", "Encryption concepts", "Hash functions"],
        learnings_fr: ["Types de logiciels malveillants", "Concepts de chiffrement", "Fonctions de hachage"],
        image: "images/Certifications/certif2.jpeg"
    },
    'prompt-engineering': {
        title: "Prompt Engineering", subtitle_en: "IAMAI", subtitle_fr: "IAMAI",
        desc_en: "Crafting effective prompts for LLMs to generate precise outputs.",
        desc_fr: "Création de prompts efficaces pour les LLM afin de générer des résultats précis.",
        learnings_en: ["Zero-shot/Few-shot prompting", "Chain-of-thought", "Code generation"],
        learnings_fr: ["Prompting Zero-shot/Few-shot", "Chain-of-thought", "Génération de code"],
        image: "images/Certifications/certif3.jpeg"
    },
    'python-ds': {
        title: "Python for Data Structures", subtitle_en: "SoloLearn", subtitle_fr: "SoloLearn",
        desc_en: "Deep dive into fundamental data structures using Python.",
        desc_fr: "Plongée approfondie dans les structures de données fondamentales avec Python.",
        learnings_en: ["List/Tuples/Sets", "Stack/Queues", "Binary Trees"],
        learnings_fr: ["Listes/Tuples/Ensembles", "Piles/Files", "Arbres Binaires"],
        image: "images/Certifications/certif4.jpeg"
    },
    'python-beginners': {
        title: "Python for Beginners", subtitle_en: "SoloLearn", subtitle_fr: "SoloLearn",
        desc_en: "Foundational course covering Python syntax and control flow.",
        desc_fr: "Cours fondamental couvrant la syntaxe Python et le flux de contrôle.",
        learnings_en: ["Variables & Ops", "Control structures", "Functions"],
        learnings_fr: ["Variables & Opérateurs", "Structures de contrôle", "Fonctions"],
        image: "images/Certifications/certif5.jpeg"
    }
};

// Project write-ups
const projectsData = {
    'sudoku': {
        title: { en: 'Sudoku Game', fr: 'Jeu de Sudoku' },
        desc: {
            en: `
                <h3>Description</h3>
                <p>A desktop Sudoku application built with a focus on robust game logic, intuitive user experience, and scalable architecture. Designed to deliver a polished, feature-rich puzzle experience with room for future enhancements.</p>
                
                <h3>Challenges</h3>
                <ul>
                    <li><strong>Unique Puzzle Generation:</strong> Ensuring every generated Sudoku board is both valid and solvable while maintaining appropriate difficulty without repetition across playthroughs.</li>
                    <li><strong>State Management & Persistence:</strong> Managing complex game states including pencil marks, move history, and user progress while ensuring smooth save/load functionality without data loss.</li>
                    <li><strong>Extensible Architecture:</strong> Designing a scalable system that supports future features like coin systems and settings panels without requiring major refactoring of existing code.</li>
                </ul>
                
                <h3>Solution</h3>
                <p>Implemented a backtracking algorithm with validation checks for puzzle generation, ensuring uniqueness and solvability. Developed a centralized state management system with serialization capabilities for reliable save/load operations. Adopted a modular, component-based architecture with clear separation of concerns, allowing seamless integration of new features while maintaining code maintainability and scalability.</p>
                
                <h3>Improvements</h3>
                <ul>
                    <li>Coin-based progression system integration</li>
                    <li>Settings panel for customization options</li>
                    <li>Implement a full backend for the game</li>
                    <li>Online leaderboard and achievements system</li>
                </ul>
            `,
            fr: `
                <h3>Description</h3>
                <p>Une application Sudoku de bureau conçue avec un accent sur une logique de jeu robuste, une expérience utilisateur intuitive et une architecture évolutive. Conçue pour offrir une expérience de puzzle soignée et riche en fonctionnalités avec de la place pour de futures améliorations.</p>
                
                <h3>Défis</h3>
                <ul>
                    <li><strong>Génération de Puzzle Unique :</strong> S’assurer que chaque grille de Sudoku générée est à la fois valide et résoluble tout en maintenant une difficulté appropriée sans répétition entre les parties.</li>
                    <li><strong>Gestion d’État & Persistance :</strong> Gérer des états de jeu complexes, y compris les marques de crayon, l’historique des coups et la progression de l’utilisateur tout en assurant une fonctionnalité sauvegarde/chargement fluide sans perte de données.</li>
                    <li><strong>Architecture Extensible :</strong> Concevoir un système évolutif qui supporte de futures fonctionnalités comme des systèmes de pièces et des panneaux de paramètres sans nécessiter une refonte majeure du code existant.</li>
                </ul>
                
                <h3>Solution</h3>
                <p>Implémentation d’un algorithme de backtracking avec des vérifications de validation pour la génération de puzzles, assurant unicité et solvabilité. Développement d’un système de gestion d’état centralisé avec des capacités de sérialisation pour des opérations de sauvegarde/chargement fiables. Adoption d’une architecture modulaire basée sur des composants avec une séparation claire des préoccupations, permettant une intégration transparente de nouvelles fonctionnalités tout en maintenant la maintenabilité et l’évolutivité du code.</p>
                
                <h3>Améliorations</h3>
                <ul>
                    <li>Intégration d’un système de progression basé sur les pièces</li>
                    <li>Panneau de paramètres pour les options de personnalisation</li>
                    <li>Implémentation d’un backend complet pour le jeu</li>
                    <li>Classement en ligne et système de succès</li>
                </ul>
            `
        },
        tags: ['C++', 'SFML', 'Algorithms'],
        mainImg: 'images/Projects-Screenshot/sudoku/main_page.png',
        // Mixed array of objects for better control
        screenshots: [
            { type: 'image', src: 'images/Projects-Screenshot/sudoku/state_diagram.jpg' },
            { type: 'image', src: 'images/Projects-Screenshot/sudoku/dark_mode_first_page_with_language_menu.jpg' },
            { type: 'image', src: 'images/Projects-Screenshot/sudoku/first_page.jpg' },
            { type: 'image', src: 'images/Projects-Screenshot/sudoku/game_entrance.jpg' },
            { type: 'image', src: 'images/Projects-Screenshot/sudoku/game_screen.jpg' }
        ]
    },
    'matrix': {
        title: { en: 'Linear Algebra Matrix Library', fr: 'Bibliothèque d\'Algèbre Linéaire' },
        desc: {
            en: `
                <h3>Description</h3>
                <p>A desktop matrix calculator application designed to perform comprehensive linear algebra operations with an intuitive graphical interface. Built to handle both numerical and symbolic matrix computations efficiently using NumPy and SymPy libraries.</p>
                
                <h3>Challenges</h3>
                <ul>
                    <li><strong>Symbolic and Numerical Integration:</strong> Combining SymPy’s symbolic computation capabilities with NumPy’s numerical efficiency while maintaining accurate results across both modes and handling conversions between symbolic expressions (like 1/2, √2) and numerical values.</li>
                    <li><strong>Dynamic Input Parsing:</strong> Designing a robust parser that accepts and validates diverse input formats including fractions, radicals, variables, and standard decimals while preventing syntax errors and ensuring compatibility with matrix operations.</li>
                    <li><strong>Matrix Size Management:</strong> Handling variable matrix dimensions while maintaining a clean, usable interface and preventing display overflow or formatting issues with large matrices in text input fields.</li>
                </ul>
                
                <h3>Solution</h3>
                <p>Leveraged SymPy for parsing and evaluating symbolic expressions, then integrated seamlessly with NumPy for efficient numerical computations through automatic type conversion. Developed an intelligent input parser using SymPy’s sympify function with error handling that validates expressions and provides clear feedback. Implemented fixed-size matrix input constraints with scrollable text areas, limiting matrices to manageable dimensions that balance computational performance with interface usability, while clearly communicating size restrictions to users during input.</p>
                
                <h3>Improvements</h3>
                <ul>
                    <li>Support for larger matrix dimensions with optimized rendering</li>
                    <li>Export results to LaTeX or PDF format</li>
                    <li>Step-by-step solution display for educational purposes</li>
                    <li>Matrix visualization with graphical representations</li>
                </ul>
            `,
            fr: `
                <h3>Description</h3>
                <p>Une application de calculatrice matricielle de bureau conçue pour effectuer des opérations d’algèbre linéaire complètes avec une interface graphique intuitive. Conçue pour gérer efficacement les calculs matriciels numériques et symboliques en utilisant les bibliothèques NumPy et SymPy.</p>
                
                <h3>Défis</h3>
                <ul>
                    <li><strong>Intégration Symbolique et Numérique :</strong> Combiner les capacités de calcul symbolique de SymPy avec l’efficacité numérique de NumPy tout en maintenant des résultats précis dans les deux modes et en gérant les conversions entre les expressions symboliques (comme 1/2, √2) et les valeurs numériques.</li>
                    <li><strong>Analyse d’Entrée Dynamique :</strong> Concevoir un analyseur robuste qui accepte et valide divers formats d’entrée, y compris les fractions, les radicaux, les variables et les décimales standard, tout en prévenant les erreurs de syntaxe et en assurant la compatibilité avec les opérations matricielles.</li>
                    <li><strong>Gestion de la Taille des Matrices :</strong> Gérer des dimensions de matrice variables tout en maintenant une interface propre et utilisable et en évitant les débordements d’affichage ou les problèmes de formatage avec de grandes matrices dans les champs de saisie de texte.</li>
                </ul>
                
                <h3>Solution</h3>
                <p>Exploitation de SymPy pour l’analyse et l’évaluation des expressions symboliques, puis intégration transparente avec NumPy pour des calculs numériques efficaces grâce à la conversion automatique de type. Développement d’un analyseur d’entrée intelligent utilisant la fonction sympify de SymPy avec gestion des erreurs qui valide les expressions et fournit un retour clair. Implémentation de contraintes d’entrée de matrice à taille fixe avec des zones de texte déroulantes, limitant les matrices à des dimensions gérables qui équilibrent la performance de calcul avec l’utilisabilité de l’interface, tout en communiquant clairement les restrictions de taille aux utilisateurs lors de la saisie.</p>
                
                <h3>Améliorations</h3>
                <ul>
                    <li>Support de dimensions de matrices plus grandes avec rendu optimisé</li>
                    <li>Export des résultats en format LaTeX ou PDF</li>
                    <li>Affichage de la solution étape par étape à des fins éducatives</li>
                    <li>Visualisation matricielle avec représentations graphiques</li>
                </ul>
            `
        },
        tags: ['Python', 'Algorithms', 'Math'],
        github: 'https://github.com/Yassine-Benchekroun/advanced-scientific-calculator',
        mainImg: 'images/Projects-Screenshot/Matrix_gui/main_page.png',
        screenshots: [
            'images/Projects-Screenshot/Matrix_gui/Handling_Division_by_0.jpg',
            'images/Projects-Screenshot/Matrix_gui/Handling_complex_numbers.jpg',
            'images/Projects-Screenshot/Matrix_gui/Result_eigenvalue-sympy.jpg',
            'images/Projects-Screenshot/Matrix_gui/matrix_operations.jpg'
        ]
    },
    'ml': {
        title: { en: 'Classification Models Analysis', fr: 'Analyse de Modèles de Classification' },
        desc: {
            en: `
                <h3>Description</h3>
                <p>A machine learning classification comparison project that evaluates multiple algorithms (SVM with linear, polynomial, and RBF kernels, plus logistic regression) on a social network dataset. The system performs comprehensive performance analysis and ranks models based on ROC-AUC scores.</p>
                
                <h3>Challenges</h3>
                <ul>
                    <li><strong>Multi-Model Evaluation Framework:</strong> Designing a unified pipeline that trains multiple SVM variants with different kernels and logistic regression while ensuring fair comparison through consistent data preprocessing, standardized scaling, and uniform metric calculation across all models.</li>
                    <li><strong>Comprehensive Metrics Collection:</strong> Computing and organizing a complete set of binary classification metrics (accuracy, precision, sensitivity, specificity, F1-score, ROC-AUC) for each model, requiring probability predictions and proper confusion matrix extraction.</li>
                    <li><strong>Data Preprocessing Consistency:</strong> Handling categorical variables (gender mapping), feature scaling across train/test splits without data leakage, and ensuring all models receive identically preprocessed data for valid comparison.</li>
                </ul>
                
                <h3>Solution</h3>
                <p>Developed a modular pipeline with separate functions for each classifier, ensuring consistent probability prediction outputs for ROC-AUC calculation. Implemented StandardScaler with proper fit on training data and transform on test data to prevent leakage. Created a centralized collect_metrics function that extracts all four confusion matrix values (TP, TN, FP, FN) to compute sensitivity, specificity, and other metrics uniformly. Compiled results into a structured DataFrame sorted by ROC-AUC in descending order, enabling clear visualization of which algorithm performs best on the social network purchase prediction task.</p>
                
                <h3>Improvements</h3>
                <ul>
                    <li>Add more classification algorithms (Random Forest, XGBoost, Neural Networks)</li>
                    <li>Implement cross-validation for more robust performance estimates</li>
                    <li>Add hyperparameter tuning with GridSearchCV</li>
                    <li>Interactive visualization dashboard for model comparison</li>
                </ul>
            `,
            fr: `
                <h3>Description</h3>
                <p>Un projet de comparaison de classification par apprentissage automatique qui évalue plusieurs algorithmes (SVM avec noyaux linéaire, polynomial et RBF, plus la régression logistique) sur un jeu de données de réseau social. Le système effectue une analyse de performance complète et classe les modèles en fonction des scores ROC-AUC.</p>
                
                <h3>Défis</h3>
                <ul>
                    <li><strong>Cadre d’Évaluation Multi-Modèles :</strong> Concevoir un pipeline unifié qui entraîne plusieurs variantes de SVM avec différents noyaux et la régression logistique tout en assurant une comparaison équitable grâce à un prétraitement cohérent des données, une mise à l’échelle standardisée et un calcul uniforme des métriques pour tous les modèles.</li>
                    <li><strong>Collecte Complète des Métriques :</strong> Calculer et organiser un ensemble complet de métriques de classification binaire (exactitude, précision, sensibilité, spécificité, F1-score, ROC-AUC) pour chaque modèle, nécessitant des prédictions de probabilité et une extraction appropriée de la matrice de confusion.</li>
                    <li><strong>Cohérence du Prétraitement des Données :</strong> Gérer les variables catégorielles (mappage du genre), la mise à l’échelle des caractéristiques entre les ensembles d’entraînement et de test sans fuite de données, et s’assurer que tous les modèles reçoivent des données prétraitées de manière identique pour une comparaison valide.</li>
                </ul>
                
                <h3>Solution</h3>
                <p>Développement d’un pipeline modulaire avec des fonctions séparées pour chaque classificateur, assurant des sorties de prédiction de probabilité cohérentes pour le calcul du ROC-AUC. Implémentation de StandardScaler avec un ajustement approprié sur les données d’entraînement et une transformation sur les données de test pour prévenir les fuites. Création d’une fonction centralisée collect_metrics qui extrait les quatre valeurs de la matrice de confusion (VP, VN, FP, FN) pour calculer la sensibilité, la spécificité et d’autres métriques de manière uniforme. Compilation des résultats dans un DataFrame structuré trié par ROC-AUC dans l’ordre décroissant, permettant une visualisation claire de l’algorithme le plus performant pour la tâche de prédiction d’achat sur réseau social.</p>
                
                <h3>Améliorations</h3>
                <ul>
                    <li>Ajouter plus d’algorithmes de classification (Random Forest, XGBoost, réseaux de neurones)</li>
                    <li>Implémenter la validation croisée pour des estimations de performance plus robustes</li>
                    <li>Ajouter le réglage des hyperparamètres avec GridSearchCV</li>
                    <li>Tableau de bord de visualisation interactif pour la comparaison des modèles</li>
                </ul>
            `
        },
        tags: ['Python', 'Scikit-Learn', 'Data Science'],
        github: 'https://github.com/Yassine-Benchekroun/ClassiBench-ML-Comparison',
        mainImg: 'images/Projects-Screenshot/ml_comparaison/main_page.png',
        screenshots: [
            'images/Projects-Screenshot/ml_comparaison/Result.jpeg'
        ]
    },
    'parking': {
        title: { en: 'Smart Parking System', fr: 'Système de Parking Intelligent' },
        desc: {
            en: `
                <h3>Description</h3>
                <p>An embedded smart parking management system built using Arduino R3 that automates barrier control and tracks available parking slots in real time. The system relies on dual IR sensors to reliably detect vehicle entry and exit, with an LCD providing live slot availability feedback.</p>
                
                <h3>Challenges</h3>
                <ul>
                    <li>Preventing false triggers when vehicles stop or reverse near the entrance</li>
                    <li>Correctly identifying vehicle direction (entry vs exit)</li>
                    <li>Synchronizing sensor input with servo motor control and display updates</li>
                </ul>
                
                <h3>Solution</h3>
                <p>Implemented a dual-IR, state-based validation logic where vehicle movement is confirmed only after a sequential trigger of both sensors. For entry, the entrance sensor opens the barrier via a servo motor, and slot count is updated only after the internal sensor confirms full entry. The process is reversed for exit. The LCD continuously displays remaining slots and locks the entrance automatically when parking capacity is reached.</p>
                
                <h3>Future Improvements</h3>
                <ul>
                    <li>Ultrasonic sensors for distance-based detection</li>
                    <li>Wireless monitoring (Wi-Fi / Bluetooth)</li>
                    <li>Per-slot LED indicators</li>
                    <li>Mobile application integration</li>
                </ul>
            `,
            fr: `
                <h3>Description</h3>
                <p>Un système de gestion de parking intelligent embarqué construit avec Arduino R3 qui automatise le contrôle des barrières et suit les places de parking disponibles en temps réel. Le système s’appuie sur deux capteurs IR pour détecter de manière fiable l’entrée et la sortie des véhicules, avec un écran LCD fournissant un retour en direct sur la disponibilité des places.</p>
                
                <h3>Défis</h3>
                <ul>
                    <li>Prévenir les faux déclenchements lorsque les véhicules s’arrêtent ou reculent près de l’entrée</li>
                    <li>Identifier correctement la direction du véhicule (entrée vs sortie)</li>
                    <li>Synchroniser les entrées des capteurs avec le contrôle du servomoteur et les mises à jour de l’affichage</li>
                </ul>
                
                <h3>Solution</h3>
                <p>Implémentation d’une logique de validation basée sur l’état à double IR où le mouvement du véhicule n’est confirmé qu’après un déclenchement séquentiel des deux capteurs. Pour l’entrée, le capteur d’entrée ouvre la barrière via un servomoteur, et le nombre de places n’est mis à jour qu’après que le capteur interne confirme l’entrée complète. Le processus est inversé pour la sortie. L’écran LCD affiche en continu les places restantes et verrouille automatiquement l’entrée lorsque la capacité du parking est atteinte.</p>
                
                <h3>Améliorations Futures</h3>
                <ul>
                    <li>Capteurs ultrasoniques pour la détection basée sur la distance</li>
                    <li>Surveillance sans fil (Wi-Fi / Bluetooth)</li>
                    <li>Indicateurs LED par place</li>
                    <li>Intégration d’application mobile</li>
                </ul>
            `
        },
        tags: ['Arduino', 'C++', 'Embedded Systems', 'IoT'],
        mainImg: 'images/Projects-Screenshot/parking/main_page.png',
        screenshots: [
            'images/Projects-Screenshot/parking/parking_image.jpg'
        ]
    },
    'evil_twin': {
        title: { en: 'Evil Twin Attack Demo', fr: 'Démo Attaque Evil Twin' },
        desc: {
            en: `
                <h3>Description</h3>
                <p>A Man-in-the-Middle (MitM) attack demonstration that creates a rogue WiFi access point to intercept network traffic from unsuspecting users. This project showcases the severe security risks posed by rogue access points in public WiFi environments through practical implementation and traffic analysis.</p>
                
                <h3>Challenges</h3>
                <ul>
                    <li><strong>Monitor Mode Configuration:</strong> Configuring the wireless adapter to switch into monitor mode, which required disabling conflicting network manager services and using airmon-ng/iwconfig commands to ensure proper driver compatibility (nl80211).</li>
                    <li><strong>Access Point Authenticity:</strong> Creating a convincing fake access point that mimics legitimate networks while maintaining stability for connected clients.</li>
                    <li><strong>Traffic Interception:</strong> Capturing and analyzing network packets in real-time while filtering relevant data from the massive stream of network traffic.</li>
                </ul>
                
                <h3>Solution</h3>
                <p>Configured hostapd with optimized parameters (interface=wlan0, driver=nl80211, cloned SSID like "Free_High_Speed_WiFi", 2.4GHz legacy mode hw_mode=g, channel 6) to create the fake access point. Used Wireshark for real-time packet capture combined with custom Python scripts leveraging Scapy to parse, filter, and analyze captured network data. Demonstrated how unencrypted traffic such as DNS queries and HTTP requests can be exposed when users connect to rogue access points, highlighting the risk of credential leakage in insecure public WiFi environments.</p>
                
                <h3>Results</h3>
                <ul>
                    <li><strong>Image 1 (DNS Traffic Analysis):</strong> Displays intercepted DNS query history from a device connected to the rogue access point, including repeated requests to Google and Googlecast services. The traffic metadata and browser fingerprinting information indicate an Android 10 device, illustrating how device characteristics and browsing behavior can be inferred during an Evil Twin attack.</li>
                    <li><strong>Image 2 (MITM Traffic Evidence):</strong> Shows anonymized packet capture data collected from the rogue access point, including target device fingerprinting (Mobile/Linux), timestamps, source and destination IPs, protocols (ICMP, UDP, TCP), and packet sizes. This confirms successful traffic interception and analysis in a Man-in-the-Middle position.</li>
                </ul>
                
                <p><em>⚠️ This project was conducted in a controlled lab environment for educational and defensive security purposes only.</em></p>
            `,
            fr: `
                <h3>Description</h3>
                <p>Une démonstration d’attaque Man-in-the-Middle (MitM) qui crée un point d’accès WiFi malveillant pour intercepter le trafic réseau des utilisateurs non méfiants. Ce projet met en évidence les risques de sécurité graves posés par les points d’accès malveillants dans les environnements WiFi publics à travers une implémentation pratique et une analyse du trafic.</p>
                
                <h3>Défis</h3>
                <ul>
                    <li><strong>Configuration du Mode Moniteur :</strong> Configurer l’adaptateur sans fil pour passer en mode moniteur, ce qui nécessitait de désactiver les services de gestionnaire de réseau conflictuels et d’utiliser les commandes airmon-ng/iwconfig pour assurer la compatibilité du pilote (nl80211).</li>
                    <li><strong>Authenticité du Point d’Accès :</strong> Créer un faux point d’accès convaincant qui imite les réseaux légitimes tout en maintenant la stabilité pour les clients connectés.</li>
                    <li><strong>Interception du Trafic :</strong> Capturer et analyser les paquets réseau en temps réel tout en filtrant les données pertinentes du flux massif de trafic réseau.</li>
                </ul>
                
                <h3>Solution</h3>
                <p>Configuration de hostapd avec des paramètres optimisés (interface=wlan0, driver=nl80211, SSID cloné comme "Free_High_Speed_WiFi", mode legacy 2.4GHz hw_mode=g, canal 6) pour créer le faux point d’accès. Utilisation de Wireshark pour la capture de paquets en temps réel combinée avec des scripts Python personnalisés utilisant Scapy pour analyser, filtrer et traiter les données réseau capturées. Démontré comment le trafic non chiffré tel que les requêtes DNS et les requêtes HTTP peut être exposé lorsque les utilisateurs se connectent à des points d’accès malveillants, soulignant le risque de fuite d’informations d’identification dans les environnements WiFi publics non sécurisés.</p>
                
                <h3>Résultats</h3>
                <ul>
                    <li><strong>Image 1 (Analyse du Trafic DNS) :</strong> Affiche l’historique des requêtes DNS interceptées d’un appareil connecté au point d’accès malveillant, incluant des requêtes répétées vers les services Google et Googlecast. Les métadonnées du trafic et les informations d’empreinte du navigateur indiquent un appareil Android 10, illustrant comment les caractéristiques de l’appareil et le comportement de navigation peuvent être déduits lors d’une attaque Evil Twin.</li>
                    <li><strong>Image 2 (Preuve de Trafic MITM) :</strong> Montre les données de capture de paquets anonymisées collectées depuis le point d’accès malveillant, incluant l’empreinte de l’appareil cible (Mobile/Linux), les horodatages, les IP source et destination, les protocoles (ICMP, UDP, TCP), et les tailles de paquets. Cela confirme l’interception et l’analyse réussies du trafic en position Man-in-the-Middle.</li>
                </ul>
                
                <p><em>⚠️ Ce projet a été réalisé dans un environnement de laboratoire contrôlé à des fins éducatives et de sécurité défensive uniquement.</em></p>
            `
        },
        tags: ['Kali Linux', 'Python', 'Wireshark', 'Scapy', 'Cybersecurity'],
        mainImg: 'images/Projects-Screenshot/evil_twin/main_page.png',
        screenshots: [
            'images/Projects-Screenshot/evil_twin/history.jpeg',
            'images/Projects-Screenshot/evil_twin/evidence.png'
        ]
    },
    'ecommerce': {
        title: { en: 'Custom E-commerce Storefront Cart System', fr: 'Système E-commerce Personnalisé' },
        desc: {
            en: `
                <h3>Description</h3>
                <p>This e-commerce application delivers a highly responsive and scalable frontend experience built entirely with HTML, CSS, and JavaScript. To manage data without a backend server, the project utilizes a local mock API powered by JavaScript and the browser’s localStorage. This client-side database seamlessly stores and feeds information to the intuitive product grid and detailed product pages, which are further enhanced by interactive image galleries featuring custom zoom functionality.</p>
                <p>At the core of the application is a robust, dynamic shopping cart engine that handles real-time price calculations and item management. By querying the localStorage database, the cart deeply integrates with a complex inventory tracking mechanism, actively monitoring product availability across four distinct states—Available, Low Stock, Out of Stock, and Unavailable—to ensure accurate stock representation and a frictionless shopping journey.</p>

                <h3>Core Features</h3>
                <ul>
                    <li><strong>Responsive Frontend:</strong> Built entirely with HTML, CSS, and JavaScript.</li>
                    <li><strong>Local Mock API:</strong> Utilizes localStorage as a client-side database, bypassing the need for a backend server.</li>
                    <li><strong>Interactive Galleries:</strong> Features custom image zoom functionality on detailed product pages.</li>
                    <li><strong>Dynamic Shopping Cart:</strong> Engine that handles real-time price calculations and item management.</li>
                    <li><strong>Inventory Tracking:</strong> Monitors product availability across four distinct states.</li>
                </ul>
            `,
            fr: `
                <h3>Description</h3>
                <p>Cette application e-commerce offre une expérience frontend très réactive et évolutive, entièrement construite avec HTML, CSS et JavaScript. Pour gérer les données sans serveur backend, le projet utilise une API fictive locale alimentée par JavaScript et le localStorage du navigateur. Cette base de données côté client stocke et fournit de manière transparente des informations à la grille de produits intuitive et aux pages de détails des produits, qui sont en outre améliorées par des galeries d’images interactives dotées d’une fonctionnalité de zoom personnalisée.</p>
                <p>Au cœur de l’application se trouve un moteur de panier d’achat dynamique et robuste qui gère les calculs de prix en temps réel et la gestion des articles. En interrogeant la base de données localStorage, le panier s’intègre profondément à un mécanisme complexe de suivi des stocks, surveillant activement la disponibilité des produits à travers quatre états distincts pour assurer une représentation précise des stocks et un parcours d’achat sans friction.</p>

                <h3>Fonctionnalités Principales</h3>
                <ul>
                    <li><strong>Frontend Réactif :</strong> Entièrement construit avec HTML, CSS et JavaScript.</li>
                    <li><strong>API Locale Fictive :</strong> Utilise localStorage comme base de données côté client, évitant ainsi le besoin d’un serveur backend.</li>
                    <li><strong>Galeries Interactives :</strong> Fonctionnalité de zoom d’image personnalisée sur les pages détaillées des produits.</li>
                    <li><strong>Panier Dynamique :</strong> Moteur gérant les calculs de prix en temps réel et la gestion des articles.</li>
                    <li><strong>Suivi des Stocks :</strong> Surveille la disponibilité des produits à travers quatre états distincts pour assurer une représentation précise.</li>
                </ul>
            `
        },
        tags: ['HTML', 'CSS', 'JavaScript', 'E-commerce'],
        github: 'https://github.com/Yassine-Benchekroun/Custom-E-commerce-Storefront-Cart-System',
        mainImg: 'images/Projects-Screenshot/Custom%20E-commerce%20Storefront%20Cart%20System/responsive-frontend.png',
        screenshots: [
            'images/Projects-Screenshot/Custom%20E-commerce%20Storefront%20Cart%20System/interactive-galleries.png',
            'images/Projects-Screenshot/Custom%20E-commerce%20Storefront%20Cart%20System/inventory-tracking.png',
            'images/Projects-Screenshot/Custom%20E-commerce%20Storefront%20Cart%20System/mock-api.png',
            'images/Projects-Screenshot/Custom%20E-commerce%20Storefront%20Cart%20System/shopping-cart.png'
        ]
    }
};

// ---------------------------------------------------------------
// State helpers
// ---------------------------------------------------------------
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* storage unavailable */ } }
};
const root = document.documentElement;

// Language: saved choice, else the browser's language (never IP-based)
let lang = store.get('language') || ((navigator.language || '').toLowerCase().startsWith('fr') ? 'fr' : 'en');
if (!translations[lang]) lang = 'en';
const t = (key) => (translations[lang] && translations[lang][key]) || translations.en[key] || key;
window.portfolioT = t;
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

const formatMonth = (iso) => {
    const [y, m] = iso.split('-').map(Number);
    return new Intl.DateTimeFormat(lang === 'fr' ? 'fr-FR' : 'en-GB', { month: 'short', year: 'numeric' })
        .format(new Date(Date.UTC(y, m - 1, 1)));
};

const ICON_ARROW = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-5-5 5 5-5 5"/></svg>';
const ICON_GITHUB = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 19c-4 1.2-4-2-6-2.5M15 21v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.3 4.3 0 0 0-.1-3.2s-1-.3-3.4 1.3a11.7 11.7 0 0 0-6.2 0C6.6 2.8 5.6 3.1 5.6 3.1a4.3 4.3 0 0 0-.1 3.2A4.6 4.6 0 0 0 4.2 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"/></svg>';

// ---------------------------------------------------------------
// Project cards
// ---------------------------------------------------------------
const grid = $('#projectGrid');
const renderProjects = () => {
    grid.innerHTML = '';
    Object.keys(projectsData).forEach((id) => {
        const p = projectsData[id];
        const art = document.createElement('article');
        art.className = 'project';

        const media = document.createElement('div');
        media.className = 'project-media' + (containFit.has(id) ? ' fit-contain' : '');
        const img = document.createElement('img');
        img.src = projectThumbs[id] || p.mainImg;
        img.alt = '';
        img.width = 960;
        img.height = 600;
        img.loading = 'lazy';
        img.decoding = 'async';
        media.appendChild(img);

        const h3 = document.createElement('h3');
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.textContent = p.title[lang];
        btn.setAttribute('aria-haspopup', 'dialog');
        btn.addEventListener('click', () => openProject(id, btn));
        h3.appendChild(btn);

        const desc = document.createElement('p');
        desc.textContent = (projectCards[id] && projectCards[id][lang]) || '';

        const tags = document.createElement('ul');
        tags.className = 'tags';
        tags.translate = false;
        tags.setAttribute('aria-label', t('a11y_tech'));
        (p.tags || []).forEach((tag) => {
            const li = document.createElement('li');
            li.textContent = tag;
            tags.appendChild(li);
        });

        const cta = document.createElement('span');
        cta.className = 'project-cta';
        cta.setAttribute('aria-hidden', 'true');
        cta.textContent = t('proj_read');
        cta.insertAdjacentHTML('beforeend', ICON_ARROW);

        art.append(media, h3, desc, tags, cta);
        grid.appendChild(art);
    });
    $('#factProjects').textContent = Object.keys(projectsData).length;
};

// ---------------------------------------------------------------
// Certifications list (newest first)
// ---------------------------------------------------------------
const certList = $('#certList');
const renderCerts = () => {
    certList.innerHTML = '';
    Object.keys(certificationsData)
        .sort((a, b) => (certDates[b] || '').localeCompare(certDates[a] || ''))
        .forEach((id) => {
            const c = certificationsData[id];
            const li = document.createElement('li');
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'cert-btn';
            btn.setAttribute('aria-haspopup', 'dialog');

            const date = document.createElement('span');
            date.className = 'cert-date';
            date.textContent = certDates[id] ? formatMonth(certDates[id]) : '';
            const name = document.createElement('span');
            name.className = 'cert-name';
            name.translate = false;
            name.textContent = c.title;
            const issuer = document.createElement('span');
            issuer.className = 'cert-issuer';
            issuer.textContent = lang === 'fr' ? c.subtitle_fr : c.subtitle_en;
            const view = document.createElement('span');
            view.className = 'cert-view';
            view.setAttribute('aria-hidden', 'true');
            view.textContent = t('cert_view');
            view.insertAdjacentHTML('beforeend', ICON_ARROW);

            btn.append(date, name, issuer, view);
            btn.addEventListener('click', () => openCert(id, btn));
            li.appendChild(btn);
            certList.appendChild(li);
        });
    $('#factCerts').textContent = Object.keys(certificationsData).length;
};

// ---------------------------------------------------------------
// Dialogs (native <dialog>: focus moves in, Esc closes, focus returns)
// ---------------------------------------------------------------
const lightbox = $('#lightbox');
const projectDialog = $('#projectDialog');
const certDialog = $('#certDialog');
let lastTrigger = null;

const setHash = (hash) => {
    const url = location.pathname + location.search + (hash ? '#' + hash : '');
    try { history.replaceState(null, '', url); } catch (e) { /* file:// or sandbox */ }
};

const openDialog = (dlg, trigger) => {
    if (trigger) lastTrigger = trigger;
    if (typeof dlg.showModal === 'function') dlg.showModal();
    else dlg.setAttribute('open', '');
    document.body.classList.add('no-scroll');
};
const closeDialog = (dlg) => {
    if (typeof dlg.close === 'function') dlg.close();
    else dlg.removeAttribute('open');
};
$$('dialog').forEach((dlg) => {
    dlg.addEventListener('close', () => {
        const anyOpen = $$('dialog').some((d) => d.open);
        if (!anyOpen) document.body.classList.remove('no-scroll');
        if (dlg !== lightbox) {
            setHash('');
            if (lastTrigger && !anyOpen && document.contains(lastTrigger)) lastTrigger.focus({ preventScroll: true });
        }
    });
    // clicking the backdrop closes
    dlg.addEventListener('click', (e) => {
        if (e.target === dlg) closeDialog(dlg);
    });
    $$('[data-close]', dlg).forEach((b) => b.addEventListener('click', () => closeDialog(dlg)));
});

// Project dialog
const pdMain = $('#pdMain');
const pdThumbs = $('#pdThumbs');
let pdImages = [];
let pdIndex = 0;
let currentProject = null;

const shotLabel = (i, n) => `${t('a11y_screenshot')} ${i + 1} ${t('a11y_of')} ${n}`;

const setProjectImage = (i) => {
    pdIndex = i;
    pdMain.src = pdImages[i];
    pdMain.alt = `${projectsData[currentProject].title[lang]}, ${shotLabel(i, pdImages.length).toLowerCase()}`;
    $$('.pd-thumb', pdThumbs).forEach((b, j) => b.setAttribute('aria-pressed', String(j === i)));
};

const fillProject = (id) => {
    const p = projectsData[id];
    currentProject = id;
    $('#pdTitle').textContent = p.title[lang];
    // Descriptions are trusted static HTML authored in this file
    $('#pdDesc').innerHTML = p.desc[lang];

    const tags = $('#pdTags');
    tags.innerHTML = '';
    tags.setAttribute('aria-label', t('a11y_tech'));
    (p.tags || []).forEach((tag) => {
        const li = document.createElement('li');
        li.textContent = tag;
        tags.appendChild(li);
    });

    pdImages = [p.mainImg].concat((p.screenshots || []).map((s) => (typeof s === 'string' ? s : s.src)));
    pdThumbs.innerHTML = '';
    if (pdImages.length > 1) {
        pdImages.forEach((src, i) => {
            const b = document.createElement('button');
            b.type = 'button';
            b.className = 'pd-thumb';
            b.setAttribute('aria-label', shotLabel(i, pdImages.length));
            const im = document.createElement('img');
            im.src = src;
            im.alt = '';
            im.loading = 'lazy';
            im.decoding = 'async';
            b.appendChild(im);
            b.addEventListener('click', () => setProjectImage(i));
            pdThumbs.appendChild(b);
        });
    }
    setProjectImage(0);

    const linkWrap = $('#pdLinkWrap');
    linkWrap.innerHTML = '';
    if (p.github) {
        const a = document.createElement('a');
        a.className = 'btn btn-ghost has-icon-start pressable';
        a.href = p.github;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        a.innerHTML = ICON_GITHUB;
        a.appendChild(document.createTextNode(t('proj_code')));
        linkWrap.appendChild(a);
    }
};

const openProject = (id, trigger) => {
    if (!projectsData[id]) return;
    fillProject(id);
    openDialog(projectDialog, trigger);
    $('.pd-text', projectDialog).scrollTop = 0;
    $('.pd-media', projectDialog).scrollTop = 0;
    $('.dialog-inner', projectDialog).scrollTop = 0;
    setHash('project/' + id);
};
$('#pdMainBtn').addEventListener('click', () => openLightbox(pdImages, pdIndex));

// Certificate dialog
let currentCert = null;
const fillCert = (id) => {
    const c = certificationsData[id];
    currentCert = id;
    $('#cdTitle').textContent = c.title;
    $('#cdMeta').textContent = [lang === 'fr' ? c.subtitle_fr : c.subtitle_en, certDates[id] ? formatMonth(certDates[id]) : ''].filter(Boolean).join(', ');
    $('#cdDesc').textContent = lang === 'fr' ? c.desc_fr : c.desc_en;
    const img = $('#cdImg');
    img.src = c.image;
    img.alt = `${c.title}, ${t('a11y_certificate')}`;
    const list = $('#cdLearn');
    list.innerHTML = '';
    (lang === 'fr' ? c.learnings_fr : c.learnings_en).forEach((l) => {
        const li = document.createElement('li');
        li.textContent = l;
        list.appendChild(li);
    });
};
const openCert = (id, trigger) => {
    if (!certificationsData[id]) return;
    fillCert(id);
    openDialog(certDialog, trigger);
    setHash('certificate/' + id);
};

// Lightbox
const lbImg = $('#lbImg');
let lbImages = [];
let lbIndex = 0;
const showLb = () => {
    lbImg.src = lbImages[lbIndex];
    lbImg.alt = shotLabel(lbIndex, lbImages.length);
    $('#lbCount').textContent = lbImages.length > 1 ? `${lbIndex + 1} / ${lbImages.length}` : '';
    $('#lbPrev').hidden = $('#lbNext').hidden = lbImages.length < 2;
};
const openLightbox = (images, index) => {
    lbImages = images;
    lbIndex = index || 0;
    showLb();
    openDialog(lightbox);
};
const stepLb = (d) => {
    lbIndex = (lbIndex + d + lbImages.length) % lbImages.length;
    showLb();
};
$('#lbPrev').addEventListener('click', () => stepLb(-1));
$('#lbNext').addEventListener('click', () => stepLb(1));
lightbox.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') stepLb(1);
    if (e.key === 'ArrowLeft') stepLb(-1);
});
lightbox.addEventListener('close', () => {
    // keep the project gallery in step with where the viewer ended up
    if (projectDialog.open && lbImages === pdImages) setProjectImage(lbIndex);
});

// Deep links: #project/<id> and #certificate/<id>
const openFromHash = () => {
    const m = location.hash.match(/^#(project|certificate)\/([\w-]+)$/);
    if (!m) return;
    if (m[1] === 'project' && projectsData[m[2]]) {
        const btn = $$('#projectGrid h3 button')[Object.keys(projectsData).indexOf(m[2])];
        openProject(m[2], btn);
    } else if (m[1] === 'certificate' && certificationsData[m[2]]) {
        openCert(m[2], null);
    }
};

// ---------------------------------------------------------------
// Copy email (mailto fails on machines without a mail app)
// ---------------------------------------------------------------
const copyBtn = $('#copyEmail');
const copyStatus = $('#copyStatus');
let copyTimer = null;
if (navigator.clipboard && window.isSecureContext) {
    copyBtn.hidden = false;
    copyBtn.addEventListener('click', async () => {
        const address = $('.contact-email').textContent.trim();
        try {
            await navigator.clipboard.writeText(address);
            copyBtn.classList.add('copied');
            copyStatus.textContent = t('a11y_copied');
        } catch (e) {
            copyStatus.textContent = t('a11y_copy_fail');
        }
        clearTimeout(copyTimer);
        copyTimer = setTimeout(() => {
            copyBtn.classList.remove('copied');
            copyStatus.textContent = '';
        }, 2000);
    });
}

// ---------------------------------------------------------------
// Language
// ---------------------------------------------------------------
const applyLanguage = () => {
    root.lang = lang;
    const hint = $('.hero-hint');
    if (hint) hint.setAttribute('data-i18n', finePointer ? 'hero_hint' : 'hero_hint_touch');
    $$('[data-i18n]').forEach((el) => {
        const val = translations[lang][el.getAttribute('data-i18n')];
        if (val) el.textContent = val;
    });
    $$('[data-i18n-aria]').forEach((el) => {
        const val = translations[lang][el.getAttribute('data-i18n-aria')];
        if (val) el.setAttribute('aria-label', val);
    });
    $$('[data-i18n-alt]').forEach((el) => {
        const val = translations[lang][el.getAttribute('data-i18n-alt')];
        if (val) el.alt = val;
    });
    $('#langLabel').textContent = lang === 'en' ? 'FR' : 'EN';
    $('#langToggle').setAttribute('aria-label', t('a11y_lang'));
    $('#heroCv').href = lang === 'fr' ? 'CV/CV_Yassine_HAMDA__BENCHEKROUN_FR.pdf' : 'CV/CV_Yassine_HAMDA__BENCHEKROUN_EN%20(1).pdf';
    $$('[data-close]').forEach((b) => b.setAttribute('aria-label', t('a11y_close')));
    $('#pdMainBtn').setAttribute('aria-label', t('a11y_zoom'));
    $('#lbPrev').setAttribute('aria-label', t('a11y_prev'));
    $('#lbNext').setAttribute('aria-label', t('a11y_next'));
    copyBtn.setAttribute('aria-label', t('a11y_copy'));
    renderProjects();
    renderCerts();
    if (projectDialog.open && currentProject) fillProject(currentProject);
    if (certDialog.open && currentCert) fillCert(currentCert);
    syncTheme();
    syncMenu();
    document.dispatchEvent(new CustomEvent('portfolio:lang'));
};
$('#langToggle').addEventListener('click', () => {
    lang = lang === 'en' ? 'fr' : 'en';
    store.set('language', lang);
    applyLanguage();
});

// ---------------------------------------------------------------
// Theme (follows the system until the visitor picks one)
// ---------------------------------------------------------------
const themeMeta = $('meta[name="theme-color"]');
const isDark = () => root.getAttribute('data-theme') !== 'light';
const syncTheme = () => {
    const dark = isDark();
    root.classList.toggle('is-dark', dark);
    themeMeta.content = dark ? '#070B14' : '#F4F6FA';
    $('#themeToggle').setAttribute('aria-label', dark ? t('a11y_light') : t('a11y_dark'));
};
$('#themeToggle').addEventListener('click', () => {
    const next = isDark() ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    store.set('theme', next);
    syncTheme();
    document.dispatchEvent(new CustomEvent('portfolio:theme'));
});

// ---------------------------------------------------------------
// Header: mobile menu, scrolled state, current section
// ---------------------------------------------------------------
const nav = $('#site-nav');
const menuBtn = $('#menuToggle');
const syncMenu = () => {
    const open = nav.classList.contains('open');
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? t('a11y_menu_close') : t('a11y_menu_open'));
};
const closeMenu = (refocus) => {
    if (!nav.classList.contains('open')) return;
    nav.classList.remove('open');
    syncMenu();
    if (refocus) menuBtn.focus();
};
menuBtn.addEventListener('click', () => {
    nav.classList.toggle('open');
    syncMenu();
});
$$('a', nav).forEach((a) => a.addEventListener('click', () => closeMenu(false)));
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMenu(true);
});
document.addEventListener('click', (e) => {
    if (!nav.contains(e.target) && !menuBtn.contains(e.target)) closeMenu(false);
});

const head = $('.site-head');
const onScroll = () => head.classList.toggle('scrolled', window.scrollY > 8);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

if ('IntersectionObserver' in window) {
    const links = new Map($$('a', nav).map((a) => [a.getAttribute('href').slice(1), a]));
    const io = new IntersectionObserver((entries) => {
        entries.forEach((en) => {
            if (en.isIntersecting) {
                links.forEach((a) => a.removeAttribute('aria-current'));
                const a = links.get(en.target.id);
                if (a) a.setAttribute('aria-current', 'true');
            }
        });
    }, { rootMargin: '-45% 0px -50% 0px' });
    links.forEach((_, id) => { const s = document.getElementById(id); if (s) io.observe(s); });
    io.observe(document.getElementById('top')); // clears the highlight while in the hero
}

$('#year').textContent = new Date().getFullYear();

applyLanguage();
openFromHash();
})();
