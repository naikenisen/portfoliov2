/**
 * Test « Votre projet est-il prêt ? » : cinq questions, un verdict GO / À instruire / NO GO,
 * et, pour chaque point faible, la décision à éclairer et l'option de conseil qui la couvre.
 *
 * Balisage attendu dans `root` ([data-readiness]) :
 *   - un formulaire [data-readiness-form] avec un groupe radio par clé de QUESTIONS ;
 *   - un panneau [data-verdict] contenant [data-verdict-progress], [data-verdict-word],
 *     [data-verdict-text], [data-verdict-reco] et [data-verdict-send].
 * L'adresse de contact est lue sur root.dataset.contactEmail.
 */

const QUESTIONS = {
  besoin: { label: 'Besoin', fix: ['Clarifier ce que doit apporter le projet', 'Option Décider'] },
  donnees: { label: 'Données', fix: ['Vérifier ce que vos données permettent', 'Option Décider'] },
  techno: { label: 'Choix avec ou sans IA', fix: ['Choisir la solution, avec ou sans IA', 'Option Concevoir'] },
  infra: { label: 'Coûts et infrastructure', fix: ['Chiffrer l’investissement', 'Option Concevoir'] },
  equipe: { label: 'Compétences', fix: ['Définir les profils à recruter', 'Option Préparer'] },
};

const KEYS = Object.keys(QUESTIONS);

/** Ce qui bloque tout : sans besoin ni données, pas de projet. */
const BLOCKING = ['besoin', 'donnees'];

const ANSWER_TEXT = { oui: 'oui', incertain: 'pas sûr', non: 'non' };

const GO_NEXT_STEPS = [
  ['Choisir la solution, avec ou sans IA', 'Option Concevoir'],
  ['Savoir vérifier la fiabilité de la solution', 'Option Préparer'],
];

const PENDING = {
  state: 'pending',
  word: 'GO ?',
  text: 'Répondez aux cinq questions pour obtenir une première lecture de votre projet.',
  reco: [],
};

/** Calcule le verdict à partir des réponses complètes. Fonction pure, testable seule. */
export function evaluate(answers) {
  const gaps = KEYS.filter((key) => answers[key] !== 'oui');

  if (BLOCKING.some((key) => answers[key] === 'non')) {
    return {
      state: 'nogo',
      word: 'NO GO',
      text: 'Pour l’instant. Sans besoin formulé ou sans données exploitables, un modèle ne produira rien d’utilisable. Commencez par clarifier le besoin et vérifier vos données : c’est là que se décide l’investissement.',
      reco: BLOCKING.filter((key) => answers[key] !== 'oui').map((key) => QUESTIONS[key].fix),
    };
  }

  if (gaps.length === 0) {
    return {
      state: 'go',
      word: 'GO',
      text: 'Les fondations sont là. Reste à choisir une solution proportionnée, et à savoir vérifier sa fiabilité avant de la mettre en service.',
      reco: GO_NEXT_STEPS,
    };
  }

  const remaining = gaps.length > 1 ? `${gaps.length} points restent` : 'un point reste';
  return {
    state: 'review',
    word: 'À instruire',
    text: `Le projet tient peut-être, mais ${remaining} à vérifier avant d’engager un budget.`,
    reco: gaps.map((key) => QUESTIONS[key].fix),
  };
}

function buildMailto(email, answers, verdict) {
  const lines = KEYS.map((key) => `- ${QUESTIONS[key].label} : ${ANSWER_TEXT[answers[key]]}`);
  const subject = `Projet IA : résultat du test (${verdict.word})`;
  const body = [
    'Bonjour Isen,',
    '',
    'Voici mes réponses au test de votre site :',
    ...lines,
    '',
    `Résultat : ${verdict.word}`,
    '',
    'Mon projet en quelques mots :',
    '',
  ].join('\n');
  return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function initReadinessTest(root) {
  if (!root) return;

  const form = root.querySelector('[data-readiness-form]');
  const panel = root.querySelector('[data-verdict]');
  const ui = {
    progress: panel.querySelector('[data-verdict-progress]'),
    word: panel.querySelector('[data-verdict-word]'),
    text: panel.querySelector('[data-verdict-text]'),
    reco: panel.querySelector('[data-verdict-reco]'),
    send: panel.querySelector('[data-verdict-send]'),
  };
  const email = root.dataset.contactEmail;
  let lastState = PENDING.state;

  function render(verdict) {
    panel.dataset.state = verdict.state;
    ui.text.textContent = verdict.text;

    ui.reco.replaceChildren(
      ...verdict.reco.map(([title, where]) => {
        const item = document.createElement('li');
        const strong = document.createElement('b');
        strong.textContent = title;
        item.append(strong, document.createTextNode(where));
        return item;
      }),
    );
    ui.reco.hidden = verdict.reco.length === 0;
    ui.send.hidden = verdict.state === PENDING.state;

    const resolved = verdict.state !== lastState && verdict.state !== PENDING.state;
    if (resolved) {
      // Repart de la largeur la plus étroite, puis la transition CSS élargit le mot.
      ui.word.classList.add('is-resolving');
      ui.word.textContent = verdict.word;
      void ui.word.offsetWidth;
      ui.word.classList.remove('is-resolving');
    } else {
      ui.word.textContent = verdict.word;
    }
    lastState = verdict.state;
  }

  function update() {
    const data = new FormData(form);
    const answers = Object.fromEntries(KEYS.map((key) => [key, data.get(key)]));
    const answered = KEYS.filter((key) => answers[key]).length;

    ui.progress.textContent = `${answered} ${answered > 1 ? 'réponses' : 'réponse'} sur ${KEYS.length}`;

    if (answered < KEYS.length) {
      render(PENDING);
      return;
    }

    const verdict = evaluate(answers);
    render(verdict);
    ui.send.href = buildMailto(email, answers, verdict);
  }

  form.addEventListener('change', update);
  form.addEventListener('submit', (event) => event.preventDefault());
}
