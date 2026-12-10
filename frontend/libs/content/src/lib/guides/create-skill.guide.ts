import { GuideContent, Lang } from '../types';

export const createSkillGuide: Record<Lang, GuideContent> = {
  en: {
    slug: `how-to-create-a-claude-skill`,
    title: `How to Create a Claude Skill: SKILL.md Step by Step`,
    metaTitle: `How to Create a Claude Skill (SKILL.md Guide) | Toolvance`,
    metaDescription: `Create a Claude Agent Skill step by step: folder layout, SKILL.md frontmatter, a description Claude actually triggers on, extra files, and how to install and test it.`,
    publishedAt: `2026-12-10`,
    summary: `Build a working Claude skill from an empty folder: the SKILL.md format, how to write a description that makes Claude use it, how to organize extra files, and how to install it in Claude Code, claude.ai or the API.`,
    intro: [
      `A Claude skill is a folder of instructions, and optionally scripts and reference files, that Claude loads when a task calls for it. Instead of pasting the same long prompt every time ("format our reports like this", "follow these brand rules"), you write it once in a skill and Claude picks it up on its own when the request matches.`,
      `The only required file is SKILL.md. This guide walks through creating one from scratch, the mistakes that make a skill fail to upload or never trigger, and how to install and test it. The rules below follow Anthropic's Agent Skills documentation and the open Agent Skills specification.`,
    ],
    sections: [
      {
        heading: `How Claude uses a skill`,
        paragraphs: [
          `Skills rely on progressive disclosure. At the start of a conversation, Claude only sees the name and description of each installed skill, a few dozen words each. When your request matches a description, Claude reads the full SKILL.md. If SKILL.md points to other files, Claude opens them only when it needs them.`,
          `Two consequences shape everything else. First, the description decides whether the skill is ever used: if it does not say when to use the skill, Claude will not think of it. Second, you can ship a lot of reference material without filling the context, as long as SKILL.md stays short and points to the details.`,
        ],
      },
      {
        heading: `Step 1: create the folder`,
        paragraphs: [
          `Create a folder named after your skill, in lowercase with hyphens, for example weekly-report. Inside, create a file named SKILL.md, in uppercase. A minimal skill looks like this:`,
        ],
        list: [
          `weekly-report/SKILL.md: the instructions (required).`,
          `weekly-report/template.md: a template Claude copies (optional).`,
          `weekly-report/reference/style.md: detailed rules read only when needed (optional).`,
          `weekly-report/scripts/build_chart.py: a script Claude can run (optional).`,
        ],
      },
      {
        heading: `Step 2: write the frontmatter`,
        paragraphs: [
          `SKILL.md starts with a YAML block between two lines containing only three hyphens. The very first line of the file must be ---. Two fields are required:`,
        ],
        list: [
          `name: up to 64 characters, lowercase letters, digits and single hyphens only, for example weekly-report. It cannot contain the words "anthropic" or "claude", and it should match the folder name.`,
          `description: up to 1024 characters of plain text, without XML or HTML tags. Keep it under 200 characters if you upload the skill to the Claude apps.`,
          `Optional portable fields: license, compatibility (1 to 500 characters), metadata (keys mapped to text values, such as version: "1.0") and allowed-tools.`,
          `Claude Code accepts extra fields, such as model or disable-model-invocation, but the Claude apps and the API reject them on upload. Leave them out if the skill must work everywhere.`,
        ],
      },
      {
        heading: `Step 3: write a description Claude will trigger on`,
        paragraphs: [
          `The description is the most important line of the skill. It must say both what the skill does and when to use it, in the third person, with the words a user would actually type.`,
          `Weak: "Helps with reports." Too vague: Claude cannot tell when it applies. Weak: "I can write your weekly report." Written in the first person, and it gives no trigger.`,
          `Good: "Writes the team's weekly status report from notes or a task list, using the company template and tone. Use when the user asks for a weekly report, status update or Friday recap." It names the output, the input and the phrases that should activate it.`,
          `If YAML complains, quote the description: a colon followed by a space inside an unquoted value breaks parsing. Writing description: "Formats reports: weekly and monthly" avoids the problem.`,
        ],
      },
      {
        heading: `Step 4: write the instructions`,
        paragraphs: [
          `Below the frontmatter, write the instructions in Markdown, as you would brief a capable colleague who has never seen your project. Claude is already smart: explain what is specific to you, not general knowledge.`,
        ],
        list: [
          `Start with the goal and the expected output, then give the steps in order.`,
          `Include one short, concrete example of a good result.`,
          `State the rules that matter and why, for example "Never include client names: the report is shared outside the company."`,
          `Keep the body under 500 lines. Move long material, such as a style guide, a schema or a list of codes, into separate files and say when to read them: "For chart colors, read reference/style.md."`,
          `Link reference files directly from SKILL.md, one level deep, rather than chaining files that point to other files.`,
          `Use forward slashes in paths, such as reference/style.md, even on Windows.`,
          `Avoid instructions that expire, such as "until next March". Put dated details in a clearly labelled section.`,
        ],
      },
      {
        heading: `Step 5: add scripts only when they help`,
        paragraphs: [
          `A script is useful when a task must be done the same way every time, such as a calculation, a file conversion or a validation. Claude runs it and only reads its output, which is more reliable and uses less context than generating the same code each time. Say in SKILL.md exactly how to call it and what it returns.`,
          `Keep secrets out of the skill: never put an API key or password in a file, read it from an environment variable instead. Also note that skills run without network access on the Claude API, so a script that downloads something will fail there.`,
        ],
      },
      {
        heading: `Step 6: install the skill`,
        list: [
          `Claude Code: copy the folder to ~/.claude/skills/ to use it in all your projects, or to .claude/skills/ inside a project to share it with your team through the repository.`,
          `Claude apps (claude.ai, desktop): zip the folder itself, not its contents, so the .zip contains weekly-report/SKILL.md, then upload it in the Skills section of the settings. Code execution must be enabled.`,
          `Claude API: upload the same files through the Skills API, then reference the skill in your requests. The uncompressed content must stay under 30 MB.`,
        ],
      },
      {
        heading: `Step 7: test that it triggers`,
        paragraphs: [
          `Open a new conversation and ask for the task in your own words, without naming the skill. If Claude does not use it, the description is the problem: add the phrases you just used. If Claude uses it but gets the result wrong, fix the instructions or add an example.`,
          `Test a few different phrasings, plus one request that should not trigger it, to check that the skill does not fire on unrelated tasks.`,
        ],
      },
      {
        heading: `Common reasons a skill fails`,
        list: [
          `The first line is not ---, often because of a blank line or an invisible character at the top of the file.`,
          `The name contains capitals, spaces, underscores or the word "claude".`,
          `The file is named skill.md or Skill.md instead of SKILL.md.`,
          `The .zip contains the files directly instead of the skill folder, or system files such as __MACOSX or .DS_Store.`,
          `The description is too long for the Claude apps (over 200 characters) or does not say when to use the skill.`,
          `Claude Code-only fields are present in a skill uploaded to claude.ai or the API.`,
        ],
      },
      {
        heading: `Check your skill before uploading`,
        paragraphs: [
          `The Toolvance Claude Skill Validator checks a SKILL.md or a .zip against all these rules in your browser: frontmatter, name, description, file names, archive layout, size limits and leaked secrets. It tells you where the skill can be installed, explains how to fix each problem, and can repackage the archive with the right folder layout. Nothing is uploaded.`,
        ],
      },
    ],
    relatedTool: 'skill-validator',
  },
  fr: {
    slug: `creer-un-skill-claude`,
    title: `Créer un skill Claude : le fichier SKILL.md pas à pas`,
    metaTitle: `Créer un skill Claude (guide SKILL.md) | Toolvance`,
    metaDescription: `Créez un skill Claude pas à pas : structure du dossier, en-tête de SKILL.md, description qui déclenche le skill, fichiers annexes, installation et test.`,
    publishedAt: `2026-12-10`,
    summary: `Construisez un skill Claude fonctionnel à partir d'un dossier vide : le format SKILL.md, une description qui pousse Claude à l'utiliser, l'organisation des fichiers annexes et l'installation dans Claude Code, claude.ai ou l'API.`,
    intro: [
      `Un skill Claude est un dossier d'instructions, avec éventuellement des scripts et des fichiers de référence, que Claude charge quand une tâche le demande. Au lieu de coller à chaque fois le même long prompt (« mets nos rapports en forme comme ceci », « respecte notre charte »), vous l'écrivez une fois dans un skill et Claude l'utilise de lui-même quand la demande correspond.`,
      `Le seul fichier obligatoire est SKILL.md. Ce guide explique comment en créer un de zéro, les erreurs qui empêchent l'import ou le déclenchement du skill, et comment l'installer et le tester. Les règles suivent la documentation Agent Skills d'Anthropic et la spécification ouverte Agent Skills.`,
    ],
    sections: [
      {
        heading: `Comment Claude utilise un skill`,
        paragraphs: [
          `Les skills fonctionnent par chargement progressif. Au début d'une conversation, Claude ne voit que le nom et la description de chaque skill installé, quelques dizaines de mots chacun. Quand votre demande correspond à une description, Claude lit le SKILL.md complet. Si SKILL.md renvoie vers d'autres fichiers, Claude ne les ouvre que lorsqu'il en a besoin.`,
          `Deux conséquences en découlent. D'abord, c'est la description qui décide si le skill sera utilisé : si elle ne dit pas quand s'en servir, Claude n'y pensera pas. Ensuite, vous pouvez fournir beaucoup de documentation sans encombrer le contexte, tant que SKILL.md reste court et renvoie vers les détails.`,
        ],
      },
      {
        heading: `Étape 1 : créer le dossier`,
        paragraphs: [
          `Créez un dossier qui porte le nom du skill, en minuscules avec des tirets, par exemple rapport-hebdo. À l'intérieur, créez un fichier nommé SKILL.md, en majuscules. Un skill simple ressemble à ceci :`,
        ],
        list: [
          `rapport-hebdo/SKILL.md : les instructions (obligatoire).`,
          `rapport-hebdo/modele.md : un modèle que Claude recopie (facultatif).`,
          `rapport-hebdo/reference/style.md : des règles détaillées lues seulement au besoin (facultatif).`,
          `rapport-hebdo/scripts/graphique.py : un script que Claude peut exécuter (facultatif).`,
        ],
      },
      {
        heading: `Étape 2 : écrire l'en-tête`,
        paragraphs: [
          `SKILL.md commence par un bloc YAML placé entre deux lignes qui ne contiennent que trois tirets. La toute première ligne du fichier doit être ---. Deux champs sont obligatoires :`,
        ],
        list: [
          `name : 64 caractères au plus, uniquement des minuscules, des chiffres et des tirets simples, par exemple rapport-hebdo. Il ne peut pas contenir les mots « anthropic » ou « claude » et doit correspondre au nom du dossier.`,
          `description : 1024 caractères au plus, en texte brut, sans balises XML ni HTML. Restez sous 200 caractères si vous importez le skill dans les applications Claude.`,
          `Champs facultatifs reconnus partout : license, compatibility (1 à 500 caractères), metadata (des clés associées à des valeurs texte, comme version: "1.0") et allowed-tools.`,
          `Claude Code accepte des champs supplémentaires, comme model ou disable-model-invocation, mais les applications Claude et l'API les refusent à l'import. Retirez-les si le skill doit fonctionner partout.`,
        ],
      },
      {
        heading: `Étape 3 : écrire une description qui déclenche le skill`,
        paragraphs: [
          `La description est la ligne la plus importante du skill. Elle doit dire ce que fait le skill et quand l'utiliser, à la troisième personne, avec les mots qu'un utilisateur taperait vraiment. Vous pouvez l'écrire en français si vos demandes sont en français.`,
          `À éviter : « Aide pour les rapports. » Trop vague, Claude ne sait pas quand l'appliquer. À éviter aussi : « Je rédige votre rapport hebdomadaire. » Écrit à la première personne, sans déclencheur.`,
          `Bien : « Rédige le rapport d'avancement hebdomadaire de l'équipe à partir de notes ou d'une liste de tâches, avec le modèle et le ton de l'entreprise. À utiliser quand l'utilisateur demande un rapport hebdo, un point d'avancement ou un récap du vendredi. » Elle nomme le résultat, la matière de départ et les formulations qui doivent l'activer.`,
          `Si le YAML renvoie une erreur, mettez la description entre guillemets : un deux-points suivi d'une espace dans une valeur sans guillemets casse la lecture. Écrire description: "Met en forme les rapports : hebdo et mensuels" évite le problème.`,
        ],
      },
      {
        heading: `Étape 4 : rédiger les instructions`,
        paragraphs: [
          `Sous l'en-tête, rédigez les instructions en Markdown, comme si vous briefiez un collègue compétent qui ne connaît pas votre projet. Claude sait déjà beaucoup de choses : expliquez ce qui vous est propre, pas les généralités.`,
        ],
        list: [
          `Commencez par l'objectif et le résultat attendu, puis donnez les étapes dans l'ordre.`,
          `Ajoutez un exemple court et concret d'un bon résultat.`,
          `Énoncez les règles importantes et leur raison, par exemple « Ne cite jamais le nom des clients : le rapport est diffusé hors de l'entreprise. »`,
          `Gardez le corps sous 500 lignes. Placez les contenus longs, comme une charte, un schéma ou une liste de codes, dans des fichiers séparés et dites quand les lire : « Pour les couleurs des graphiques, lis reference/style.md. »`,
          `Faites pointer SKILL.md directement vers les fichiers de référence, sur un seul niveau, plutôt que d'enchaîner des fichiers qui renvoient vers d'autres fichiers.`,
          `Utilisez des barres obliques « / » dans les chemins, comme reference/style.md, même sous Windows.`,
          `Évitez les consignes qui expirent, comme « jusqu'en mars prochain ». Regroupez les informations datées dans une section clairement identifiée.`,
        ],
      },
      {
        heading: `Étape 5 : n'ajouter des scripts que s'ils sont utiles`,
        paragraphs: [
          `Un script est utile quand une tâche doit être faite exactement de la même façon à chaque fois : un calcul, une conversion de fichier, une vérification. Claude l'exécute et ne lit que son résultat, ce qui est plus fiable et consomme moins de contexte que de réécrire le même code à chaque fois. Indiquez dans SKILL.md comment l'appeler et ce qu'il renvoie.`,
          `Ne mettez aucun secret dans le skill : jamais de clé d'API ni de mot de passe dans un fichier, lisez-les depuis une variable d'environnement. Sachez aussi que les skills s'exécutent sans accès réseau sur l'API Claude : un script qui télécharge quelque chose y échouera.`,
        ],
      },
      {
        heading: `Étape 6 : installer le skill`,
        list: [
          `Claude Code : copiez le dossier dans ~/.claude/skills/ pour l'utiliser dans tous vos projets, ou dans .claude/skills/ à l'intérieur d'un projet pour le partager avec votre équipe via le dépôt.`,
          `Applications Claude (claude.ai, bureau) : compressez le dossier lui-même, et non son contenu, pour que le .zip contienne rapport-hebdo/SKILL.md, puis importez-le dans la section Skills des paramètres. L'exécution de code doit être activée.`,
          `API Claude : envoyez les mêmes fichiers via l'API Skills, puis référencez le skill dans vos requêtes. Le contenu décompressé doit rester sous 30 Mo.`,
        ],
      },
      {
        heading: `Étape 7 : vérifier qu'il se déclenche`,
        paragraphs: [
          `Ouvrez une nouvelle conversation et demandez la tâche avec vos propres mots, sans nommer le skill. Si Claude ne l'utilise pas, c'est la description qu'il faut revoir : ajoutez-y les formulations que vous venez d'employer. Si Claude l'utilise mais que le résultat est mauvais, corrigez les instructions ou ajoutez un exemple.`,
          `Testez plusieurs formulations, ainsi qu'une demande qui ne devrait pas le déclencher, pour vérifier que le skill ne s'active pas sur des tâches sans rapport.`,
        ],
      },
      {
        heading: `Les causes d'échec les plus fréquentes`,
        list: [
          `La première ligne n'est pas ---, souvent à cause d'une ligne vide ou d'un caractère invisible en haut du fichier.`,
          `Le nom contient des majuscules, des espaces, des tirets bas, des accents ou le mot « claude ».`,
          `Le fichier s'appelle skill.md ou Skill.md au lieu de SKILL.md.`,
          `Le .zip contient directement les fichiers au lieu du dossier du skill, ou des fichiers système comme __MACOSX ou .DS_Store.`,
          `La description est trop longue pour les applications Claude (plus de 200 caractères) ou ne dit pas quand utiliser le skill.`,
          `Des champs propres à Claude Code sont présents dans un skill importé dans claude.ai ou l'API.`,
        ],
      },
      {
        heading: `Vérifier votre skill avant de l'importer`,
        paragraphs: [
          `Le validateur de skill Claude de Toolvance contrôle un SKILL.md ou un .zip selon toutes ces règles, directement dans votre navigateur : en-tête, nom, description, noms de fichiers, structure de l'archive, limites de taille et secrets oubliés. Il indique où le skill peut être installé, explique comment corriger chaque problème et peut reconditionner l'archive avec la bonne structure de dossier. Rien n'est envoyé.`,
        ],
      },
    ],
    relatedTool: 'skill-validator',
  },
};
