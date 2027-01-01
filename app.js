'use strict';

const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';
const WEB3FORMS_ACCESS_KEY = '5d18e203-bd69-4a6c-9abf-72db767e2417';

const LANG_STORAGE_KEY = 'rustbucket_site_lang';

const SHOTS = {
  hero: {
    src: './assets/images/hero-menu.jpg',
    altKey: 'alt.hero',
    capKey: 'shots.cap1',
  },
  gameplay: {
    src: './assets/images/gameplay-ship.jpg',
    altKey: 'alt.gameplay',
    capKey: 'shots.cap2',
  },
  pilot: {
    src: './assets/images/pilot-rick.jpg',
    altKey: 'alt.pilot',
    capKey: 'shots.cap3',
  },
  hangar: {
    src: './assets/images/hub-hangar.jpg',
    altKey: 'alt.hangar',
    capKey: 'shots.cap4',
  },
};

const TRANSLATIONS = {
  fr: {
    'meta.title': 'Rustbucket Run — Présentation & Support Officiel',
    'skip': 'Aller au contenu principal',
    'brand.sub': 'Site officiel & Support',
    'nav.toggle': 'Ouvrir le menu de navigation',
    'nav.presentation': 'Le jeu',
    'nav.screenshots': 'Captures',
    'nav.controls': 'Commandes',
    'nav.support': 'FAQ',
    'nav.contact': 'Contact',
    'nav.play': 'Jouer',

    'hero.eyebrow': 'RUSTBUCKET MK-IV • SUPPORT & AIDE STEAM',
    'hero.tagline':
      "Pillage d'épaves spatiales entre potes. Rafle le butin, évite les aliens… et ne finis pas en burger spatial.",
    'hero.badge1': 'Solo & Coop 2–4 pilotes',
    'hero.badge2': 'Escouades privées par code',
    'hero.badge3': 'Support officiel Steam',
    'hero.ctaPlay': 'Jouer maintenant',
    'hero.ctaSupport': 'Support & Aide',
    'hero.caption': 'Menu principal — Solo, Escouade en ligne ou privée avec code',

    'pres.kicker': 'PRÉSENTATION DU JEU',
    'pres.title': 'Pille, survis, rembourse ton vaisseau',
    'pres.desc':
      'Embarque à bord du Rustbucket MK-IV pour explorer des épaves hostiles, remplir ton sac à dos et revenir au SAS en un seul morceau.',
    'feat1.title': 'Solo & Coop 2–4 pilotes',
    'feat1.desc':
      'Pars en solo selon tes règles, rejoins une escouade en ligne au hasard ou crée une escouade privée avec un code à partager entre amis.',
    'feat2.title': "Pillage d'épaves & Extraction",
    'feat2.desc':
      'Explore des épaves comme « Le Paquebot Fantôme », rafle les caisses dans ton sac à dos et retourne au SAS pour sécuriser le butin et rembourser le prêt du vaisseau de 20 000 ¢.',
    'feat3.title': 'Survie, Gadgets & Aliens',
    'feat3.desc':
      'Échappe aux créatures grâce à ton jetpack, ralentis-les avec du Slime, de la Super-colle ou du Méga-slime, et reste en vie avec tes trousses de soins (H) et boissons énergisantes (T).',
    'feat4.title': 'Pilotes & Hangar',
    'feat4.desc':
      'Choisis ton pilote — comme Rick (Vitesse, Résistance, Chance) — puis passe chez Mama Rouille (Repairs & Refits) pour personnaliser looks, chapeaux et peintures.',

    'shots.kicker': 'APERÇU VISUEL',
    'shots.title': "Captures d'écran du jeu",
    'shots.desc': "Clique sur n'importe quelle capture pour l'agrandir.",
    'shots.cap1': 'Menu principal — Modes Solo, En ligne & Escouade privée',
    'shots.cap2': 'Le Paquebot Fantôme — Butin, jetpack, slime et aliens',
    'shots.cap3': 'Sélection du pilote — Rick et ses statistiques',
    'shots.cap4': 'Le hangar — Cantine fermée & boutique Mama Rouille',

    'alt.hero':
      'Menu principal de Rustbucket Run affichant le vaisseau Rustbucket MK-IV en orbite ainsi que les modes Solo, Escouade en ligne et Escouade privée.',
    'alt.gameplay':
      "Exploration de l'épave Le Paquebot Fantôme avec un astronaute coiffé d'un cône, des caisses de butin et un alien rôdant près d'une porte.",
    'alt.pilot':
      'Écran de sélection du pilote Rick montrant ses statistiques : Vitesse -3 %, Résistance 124 PV et Chance 12 %.',
    'alt.hangar':
      'Hangar principal avec la cantine fermée et la boutique Mama Rouille Repairs & Refits pour personnaliser son équipement.',

    'ctrl.kicker': 'GUIDE RAPIDE',
    'ctrl.title': 'Commandes clavier & souris',
    'ctrl.desc':
      'Toutes les touches peuvent être consultées et ajustées en jeu via le menu Options (TAB).',
    'ctrl.group1': 'Déplacement',
    'ctrl.move.label': 'Marcher',
    'ctrl.sprint.key': 'MAJ',
    'ctrl.sprint.label': 'Courir',
    'ctrl.jump.key': 'ESPACE',
    'ctrl.jump.label': 'Sauter',
    'ctrl.mouse.key': 'Souris',
    'ctrl.mouse.label': 'Caméra',
    'ctrl.group2': 'Actions & Survie',
    'ctrl.interact.label': 'Interagir / ramasser',
    'ctrl.medkit.label': 'Trousse de soins',
    'ctrl.drink.label': 'Boisson énergisante',
    'ctrl.group3': 'Escouade & Menus',
    'ctrl.msg.label': 'Messages rapides',
    'ctrl.emotes.label': 'Hourra / Danse / Salut militaire',
    'ctrl.social.label': 'Succès / Classement',
    'ctrl.options.label': 'Options — toutes les commandes',

    'faq.kicker': 'AIDE & DÉPANNAGE',
    'faq.title': 'Questions fréquentes (FAQ)',
    'faq.desc': 'Des réponses rapides aux problèmes courants avant de contacter le support.',
    'faq.q1': 'Comment jouer en coopération avec mes amis ?',
    'faq.a1':
      "Depuis le menu principal, clique sur « Créer une escouade privée » pour obtenir un code unique. Partage ce code avec jusqu'à 3 amis : ils n'ont plus qu'à le saisir dans « Rejoindre avec un code » puis cliquer sur « Rejoindre ». Vous pouvez aussi lancer une « Escouade en ligne » pour jouer avec des pilotes au hasard.",
    'faq.q2': 'Le jeu est lent, saccade ou affiche un écran noir (WebGL)',
    'faq.a2':
      "Vérifie que l'accélération matérielle (graphique) est activée dans les paramètres de ton navigateur, mets à jour ton navigateur et tes pilotes GPU, puis ferme les onglets gourmands en arrière-plan. Tu peux aussi ouvrir les Options (TAB) en jeu pour ajuster les réglages.",
    'faq.q3': "Je n'arrive pas à rejoindre une escouade multijoueur",
    'faq.a3':
      "Assure-toi que le code d'escouade est saisi exactement tel quel (sans espace en trop) et que la partie n'est pas déjà pleine (4 pilotes max). Si le problème persiste, rafraîchis la page et vérifie qu'un pare-feu ou VPN ne bloque pas les connexions WebSocket.",
    'faq.q4': 'Mon clavier est en AZERTY / QWERTY, puis-je adapter les touches ?',
    'faq.a4':
      'Oui. Par défaut, le jeu utilise Z Q S D en français (W A S D sur la disposition anglaise). Appuie sur TAB à tout moment pour ouvrir le panneau Options et consulter ou modifier toutes les commandes.',
    'faq.q5': 'Comment signaler un bug efficacement ?',
    'faq.a5':
      "Indique la catégorie du souci, la version de ton système / navigateur (ou client Steam), les étapes exactes pour reproduire le bug, et si le problème arrive en solo ou en escouade. Si possible, joins une capture d'écran ou le message d'erreur affiché.",
    'faq.q6': 'Confidentialité et données personnelles',
    'faq.a6':
      "Ce site de présentation et de support n'utilise aucun cookie publicitaire ni outil de pistage. Votre préférence de langue est mémorisée localement dans votre navigateur. Les messages envoyés via le formulaire de contact sont transmis de manière sécurisée via Web3Forms et servent uniquement à répondre à votre demande d'assistance.",

    'contact.kicker': 'ASSISTANCE JOUEURS',
    'contact.title': 'Contacter le support',
    'contact.desc':
      'Tu as trouvé un bug, un souci de connexion ou une question liée à Steam ? Envoie-nous un message directement via le formulaire ci-dessous.',
    'contact.directTitle': 'Support sécurisé',
    'contact.directDesc':
      "Les messages envoyés via ce formulaire sont transmis directement à l'équipe de développement sans exposer d'adresse e-mail publiquement.",
    'contact.badge': 'Envoi direct • Anti-spam actif',
    'contact.directNote':
      'Indique bien ton adresse e-mail dans le formulaire pour que nous puissions te répondre.',
    'contact.checklistTitle': 'À inclure dans ton message',
    'contact.check1': 'Mode de jeu (Solo, En ligne ou Escouade privée)',
    'contact.check2': "Système d'exploitation et navigateur / client",
    'contact.check3': 'Étapes précises pour reproduire le problème',

    'form.email': 'Ton adresse e-mail',
    'form.email.ph': 'nom@exemple.com',
    'form.category': 'Catégorie',
    'form.cat.bug': 'Bug / Erreur en jeu',
    'form.cat.multiplayer': 'Multijoueur / Escouade',
    'form.cat.performance': 'Performances / Affichage',
    'form.cat.steam': 'Compte & Steam',
    'form.cat.other': 'Autre demande',
    'form.platform': 'Système / Navigateur',
    'form.platform.ph': 'Ex. Windows 11, Chrome 130',
    'form.subject': 'Objet',
    'form.subject.ph': 'Résumé rapide du problème',
    'form.message': 'Description',
    'form.message.ph': "Décris ce qui s'est passé et comment reproduire le souci…",
    'form.submit': 'Envoyer le message',
    'form.sending': 'Envoi en cours…',

    'feedback.missing': "Merci de renseigner ton e-mail, l'objet et la description.",
    'feedback.invalidEmail': 'Merci de saisir une adresse e-mail valide.',
    'feedback.sending': 'Envoi de ton message au support…',
    'feedback.sent':
      'Merci ! Ton message a bien été envoyé au support. Nous te répondrons à ton adresse e-mail.',
    'feedback.error':
      "L'envoi a échoué pour le moment. Vérifie ta connexion et réessaie dans quelques instants.",

    'footer.copy': '© 2027 Rustbucket Run. Tous droits réservés.',
    'footer.play': 'Jouer au jeu',
    'footer.support': 'FAQ & Aide',
    'footer.contact': 'Contact support',
    'footer.moleops': 'MoleOps.eu — Minage Star Citizen',
    'lightbox.close': "Fermer l'image",
  },
  en: {
    'meta.title': 'Rustbucket Run — Official Overview & Player Support',
    'skip': 'Skip to main content',
    'brand.sub': 'Official Site & Support',
    'nav.toggle': 'Open navigation menu',
    'nav.presentation': 'The Game',
    'nav.screenshots': 'Screenshots',
    'nav.controls': 'Controls',
    'nav.support': 'FAQ',
    'nav.contact': 'Contact',
    'nav.play': 'Play',

    'hero.eyebrow': 'RUSTBUCKET MK-IV • STEAM SUPPORT & HELP',
    'hero.tagline':
      'Loot derelict spaceships with friends. Grab the cargo, dodge the aliens… and try not to become a space burger.',
    'hero.badge1': 'Solo & 2–4 Player Co-op',
    'hero.badge2': 'Private Squad Codes',
    'hero.badge3': 'Official Steam Support',
    'hero.ctaPlay': 'Play Now',
    'hero.ctaSupport': 'Help & Support',
    'hero.caption': 'Main menu — Solo, Online Squad, or Private Squad by code',

    'pres.kicker': 'GAME OVERVIEW',
    'pres.title': 'Loot, survive, pay off your ship',
    'pres.desc':
      'Board the Rustbucket MK-IV, scavenge hostile wrecks, fill your backpack, and make it back to the airlock in one piece.',
    'feat1.title': 'Solo & 2–4 Player Co-op',
    'feat1.desc':
      'Play solo by your own rules, matchmake into an online squad, or create a private squad and share the code with friends.',
    'feat2.title': 'Derelict Looting & Extraction',
    'feat2.desc':
      'Explore wrecks like "The Ghost Liner" (Le Paquebot Fantôme), grab loot crates, and return to the airlock to secure your haul and pay off the 20,000 ¢ ship loan.',
    'feat3.title': 'Survival, Gadgets & Aliens',
    'feat3.desc':
      'Outrun threats with your jetpack, slow them with Slime, Super-glue, or Mega-slime, and stay alive with medkits (H) and energy drinks (T).',
    'feat4.title': 'Pilots & Hangar',
    'feat4.desc':
      'Pick your pilot — such as Rick (Speed, Health, Luck) — then visit Mama Rouille (Repairs & Refits) for outfits, hats, and paint jobs.',

    'shots.kicker': 'VISUAL PREVIEW',
    'shots.title': 'Game Screenshots',
    'shots.desc': 'Click any screenshot to enlarge it.',
    'shots.cap1': 'Main menu — Solo, Online & Private Squad modes',
    'shots.cap2': 'Le Paquebot Fantôme — Loot crates, jetpack, slime, and aliens',
    'shots.cap3': 'Pilot selection — Rick and his stats',
    'shots.cap4': 'The hangar — Closed canteen & Mama Rouille shop',

    'alt.hero':
      'Rustbucket Run main menu showing the Rustbucket MK-IV ship in orbit with Solo, Online Squad, and Private Squad buttons.',
    'alt.gameplay':
      'Inside the derelict ship Le Paquebot Fantôme showing an astronaut wearing a traffic cone, loot crates, and an alien lurking by a doorway.',
    'alt.pilot':
      'Pilot selection screen for Rick showing stats: Speed -3%, Resistance 124 HP, and Luck 12%.',
    'alt.hangar':
      'Main hangar hub with the closed canteen doorway and the Mama Rouille Repairs & Refits cosmetics stall.',

    'ctrl.kicker': 'QUICK REFERENCE',
    'ctrl.title': 'Keyboard & Mouse Controls',
    'ctrl.desc': 'All controls can be viewed and adjusted in-game from the Options menu (TAB).',
    'ctrl.group1': 'Movement',
    'ctrl.move.label': 'Move (AZERTY / QWERTY)',
    'ctrl.sprint.key': 'SHIFT',
    'ctrl.sprint.label': 'Sprint',
    'ctrl.jump.key': 'SPACE',
    'ctrl.jump.label': 'Jump',
    'ctrl.mouse.key': 'Mouse',
    'ctrl.mouse.label': 'Camera',
    'ctrl.group2': 'Actions & Survival',
    'ctrl.interact.label': 'Interact / pick up',
    'ctrl.medkit.label': 'Use medkit',
    'ctrl.drink.label': 'Use energy drink',
    'ctrl.group3': 'Squad & Menus',
    'ctrl.msg.label': 'Quick messages',
    'ctrl.emotes.label': 'Cheer / Dance / Salute',
    'ctrl.social.label': 'Achievements / Leaderboard',
    'ctrl.options.label': 'Options — all bindings',

    'faq.kicker': 'HELP & TROUBLESHOOTING',
    'faq.title': 'Frequently Asked Questions',
    'faq.desc': 'Quick answers to common questions before reaching out to support.',
    'faq.q1': 'How do I play co-op with friends?',
    'faq.a1':
      'From the main menu, click "Create a private squad" (Créer une escouade privée) to get a unique code. Share it with up to 3 friends so they can enter it under "Join with a code". You can also pick "Online squad" to join random pilots.',
    'faq.q2': 'The game is lagging, stuttering, or showing a black screen (WebGL)',
    'faq.a2':
      'Make sure hardware acceleration is enabled in your browser settings, update your browser and GPU drivers, and close heavy background tabs. You can also open Options (TAB) in-game to tweak settings.',
    'faq.q3': "I can't join a multiplayer squad",
    'faq.a3':
      'Double-check that the squad code matches exactly (with no extra spaces) and that the lobby is not already full (4 pilots max). If the issue continues, refresh the page and check that no firewall or VPN is blocking WebSocket connections.',
    'faq.q4': 'My keyboard is QWERTY / AZERTY — can I change bindings?',
    'faq.a4':
      'Yes. The French interface shows Z Q S D by default (use W A S D on QWERTY keyboards). Press TAB at any time to open the Options menu and view or customize all bindings.',
    'faq.q5': 'How do I submit a helpful bug report?',
    'faq.a5':
      'Include the issue category, your OS and browser (or Steam client) version, exact steps to reproduce the bug, and whether it happens in solo or co-op. Screenshots or error messages are always helpful.',
    'faq.q6': 'Privacy & Personal Data',
    'faq.a6':
      'This presentation and support site uses no advertising cookies or tracking tools. Your language preference is stored locally in your browser. Messages sent through the contact form are forwarded securely via Web3Forms solely to answer your support request.',

    'contact.kicker': 'PLAYER ASSISTANCE',
    'contact.title': 'Contact Support',
    'contact.desc':
      'Found a bug, connection problem, or Steam-related question? Send us a message directly using the form below.',
    'contact.directTitle': 'Secure Support',
    'contact.directDesc':
      'Messages submitted here are delivered directly to the development team without exposing an email address publicly.',
    'contact.badge': 'Direct delivery • Spam protection active',
    'contact.directNote':
      'Make sure to include your email address in the form so we can reply to you.',
    'contact.checklistTitle': 'What to include in your message',
    'contact.check1': 'Game mode (Solo, Online Squad, or Private Squad)',
    'contact.check2': 'Operating system and browser / client version',
    'contact.check3': 'Clear steps to reproduce the issue',

    'form.email': 'Your email address',
    'form.email.ph': 'name@example.com',
    'form.category': 'Category',
    'form.cat.bug': 'Bug / In-game error',
    'form.cat.multiplayer': 'Multiplayer / Squad',
    'form.cat.performance': 'Performance / Graphics',
    'form.cat.steam': 'Account & Steam',
    'form.cat.other': 'Other inquiry',
    'form.platform': 'OS / Browser',
    'form.platform.ph': 'e.g. Windows 11, Chrome 130',
    'form.subject': 'Subject',
    'form.subject.ph': 'Short summary of the issue',
    'form.message': 'Description',
    'form.message.ph': 'Describe what happened and how to reproduce the issue…',
    'form.submit': 'Send Message',
    'form.sending': 'Sending…',

    'feedback.missing': 'Please fill in your email, subject, and description.',
    'feedback.invalidEmail': 'Please enter a valid email address.',
    'feedback.sending': 'Sending your message to support…',
    'feedback.sent':
      'Thank you! Your message has been sent to support. We will reply to your email address.',
    'feedback.error':
      'Sending failed right now. Please check your connection and try again shortly.',

    'footer.copy': '© 2027 Rustbucket Run. All rights reserved.',
    'footer.play': 'Play the Game',
    'footer.support': 'FAQ & Help',
    'footer.contact': 'Contact Support',
    'footer.moleops': 'MoleOps.eu — Star Citizen Mining',
    'lightbox.close': 'Close image',
  },
};

let currentLang = 'fr';

function getStoredLang() {
  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'fr' || saved === 'en') return saved;
  } catch {
    // Ignore storage access errors in restricted contexts.
  }
  return 'fr';
}

function setStoredLang(lang) {
  try {
    localStorage.setItem(LANG_STORAGE_KEY, lang);
  } catch {
    // Ignore storage access errors.
  }
}

function t(key) {
  return TRANSLATIONS[currentLang][key] ?? TRANSLATIONS.fr[key] ?? key;
}

function lookupTranslation(key) {
  if (!key) return undefined;
  return TRANSLATIONS[currentLang][key] ?? TRANSLATIONS.fr[key];
}

function applyLanguage(lang) {
  currentLang = lang === 'en' ? 'en' : 'fr';
  document.documentElement.lang = currentLang;
  const title = lookupTranslation('meta.title');
  if (title !== undefined) document.title = title;

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const val = lookupTranslation(el.getAttribute('data-i18n'));
    if (val !== undefined) el.textContent = val;
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const val = lookupTranslation(el.getAttribute('data-i18n-placeholder'));
    if (val !== undefined) el.setAttribute('placeholder', val);
  });

  document.querySelectorAll('[data-i18n-alt]').forEach((el) => {
    const val = lookupTranslation(el.getAttribute('data-i18n-alt'));
    if (val !== undefined) el.setAttribute('alt', val);
  });

  document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
    const val = lookupTranslation(el.getAttribute('data-i18n-aria'));
    if (val !== undefined) el.setAttribute('aria-label', val);
  });

  // Update localized keyboard hints for movement keys.
  const moveKeys = document.getElementById('ctrl-move-keys');
  if (moveKeys) {
    moveKeys.innerHTML =
      currentLang === 'en'
        ? '<kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd>'
        : '<kbd>Z</kbd><kbd>Q</kbd><kbd>S</kbd><kbd>D</kbd>';
  }

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.setAttribute('aria-pressed', String(btn.getAttribute('data-lang') === currentLang));
  });

  setStoredLang(currentLang);
}

function initNavToggle() {
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('primary-nav');
  if (!toggle || !nav) return;

  toggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
}

function initLightbox() {
  const dialog = document.getElementById('lightbox');
  const img = document.getElementById('lightbox-img');
  const caption = document.getElementById('lightbox-caption');
  const closeBtn = document.getElementById('lightbox-close');
  if (!dialog || !img || !caption || !closeBtn) return;

  document.querySelectorAll('.gallery-btn[data-shot]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const shotId = btn.getAttribute('data-shot');
      const shot = SHOTS[shotId];
      if (!shot) return;
      img.src = shot.src;
      img.alt = t(shot.altKey);
      caption.textContent = t(shot.capKey);
      if (typeof dialog.showModal === 'function') {
        dialog.showModal();
      } else {
        dialog.setAttribute('open', '');
      }
    });
  });

  closeBtn.addEventListener('click', () => {
    if (typeof dialog.close === 'function') {
      dialog.close();
    } else {
      dialog.removeAttribute('open');
    }
  });

  // Fallback for browsers without native <dialog closedby="any"> support.
  if (!('closedBy' in HTMLDialogElement.prototype)) {
    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) {
        dialog.close();
      }
    });
  }
}

function setFeedback(text, type) {
  const feedback = document.getElementById('form-feedback');
  if (!feedback) return;
  feedback.textContent = text;
  feedback.classList.remove('is-ok', 'is-err');
  if (type === 'ok') feedback.classList.add('is-ok');
  if (type === 'err') feedback.classList.add('is-err');
}

function initSupportForm() {
  const form = document.getElementById('support-form');
  const submitBtn = document.getElementById('submit-btn');
  const emailInput = document.getElementById('support-email');
  const categorySelect = document.getElementById('support-category');
  const platformInput = document.getElementById('support-platform');
  const subjectInput = document.getElementById('support-subject');
  const messageInput = document.getElementById('support-message');
  if (!form || !submitBtn || !emailInput || !subjectInput || !messageInput) return;

  form.addEventListener('submit', async (event) => {
    event.preventDefault();

    const email = emailInput.value.trim();
    const subject = subjectInput.value.trim();
    const message = messageInput.value.trim();
    const platform = platformInput ? platformInput.value.trim() : '';
    const categoryLabel =
      categorySelect && categorySelect.selectedOptions.length > 0
        ? categorySelect.selectedOptions[0].textContent.trim()
        : '';

    if (!email || !subject || !message) {
      setFeedback(t('feedback.missing'), 'err');
      return;
    }

    if (!emailInput.checkValidity()) {
      setFeedback(t('feedback.invalidEmail'), 'err');
      emailInput.focus();
      return;
    }

    const botcheck = form.querySelector('input[name="botcheck"]');
    const payload = {
      access_key: WEB3FORMS_ACCESS_KEY,
      from_name: 'Rustbucket Run Support',
      subject: `[Rustbucket Run] [${categoryLabel}] ${subject}`,
      email,
      replyto: email,
      category: categoryLabel,
      platform: platform || '-',
      language: currentLang.toUpperCase(),
      message,
      botcheck: botcheck ? botcheck.checked : false,
    };

    submitBtn.disabled = true;
    submitBtn.textContent = t('form.sending');
    setFeedback(t('feedback.sending'), '');

    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json().catch(() => null);
      if (response.ok && data && data.success) {
        setFeedback(t('feedback.sent'), 'ok');
        form.reset();
      } else {
        setFeedback(t('feedback.error'), 'err');
      }
    } catch {
      setFeedback(t('feedback.error'), 'err');
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = t('form.submit');
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  applyLanguage(getStoredLang());

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const lang = btn.getAttribute('data-lang');
      if (lang) applyLanguage(lang);
    });
  });

  initNavToggle();
  initLightbox();
  initSupportForm();
});
