import { Lang, ToolContent } from '../types';

export const skillValidatorContent: Record<Lang, ToolContent> = {
  en: {
    title: `Claude Skill Validator`,
    metaTitle: `Claude Skill Validator: check SKILL.md and .zip | Toolvance`,
    metaDescription: `Check a Claude Agent Skill before you upload it: SKILL.md frontmatter, name and description rules, zip layout, secrets. Runs in your browser, nothing is sent.`,
    tagline: `Drop a skill .zip or paste a SKILL.md: see what Claude will refuse, why, and how to fix it, before you upload anything.`,
    sections: [
      {
        heading: `What this validator does`,
        paragraphs: [
          `A Claude skill is a folder with a SKILL.md file and, optionally, scripts and reference files. Claude only accepts it if the file follows precise rules: a YAML header with a name and a description, a name in a strict format, a description of limited length, an archive laid out the right way. When one rule is broken, the upload fails, often with a short message that does not say which line is at fault.`,
          `This validator applies the rules published in Anthropic's documentation and in the open Agent Skills specification, and explains each problem in plain words with a fix. It tells you separately whether the skill will work in the Claude apps (claude.ai), on the Claude API and in Claude Code, because the three do not accept exactly the same things.`,
          `It is the same check we run on every skill of the Toolvance Claude Skills library before publishing it.`,
        ],
      },
      {
        heading: `How to use it`,
        ordered: true,
        list: [
          `Drop the .zip of your skill on the drop area, or click Choose a file. You can also open a SKILL.md file on its own.`,
          `If you are still writing the skill, open the Paste SKILL.md tab, paste the content and click Check. Load an example to see what a valid file looks like.`,
          `Read the verdict at the top: valid, or the number of blocking problems.`,
          `Check the three install targets: Claude apps, Claude API and Claude Code. “Works, with remarks” means the skill installs but something deserves attention.`,
          `Go through the errors first, then the warnings and notes. Each one says what is wrong and how to fix it.`,
          `If the only problems are about layout (no top folder, system files, SKILL.md in lowercase), download the fixed .zip: it is rebuilt in your browser, ready to upload.`,
        ],
      },
      {
        heading: `The rules it checks`,
        list: [
          `Frontmatter: SKILL.md must start with a YAML block between two --- lines. Unknown keys are refused; keys that only Claude Code understands are flagged, because the Claude apps and the API reject them.`,
          `Name: required, 64 characters at most, lowercase letters, digits and single hyphens only, and it must not contain the reserved words “anthropic” or “claude”.`,
          `Description: required, 1024 characters at most, no XML or HTML tags. The Claude apps help center asks for 200 characters, so longer descriptions get a warning.`,
          `Description quality: it should be written in the third person and say when to use the skill, because Claude decides whether to load a skill from this sentence alone.`,
          `Archive layout: one folder at the root of the .zip containing SKILL.md, ideally named like the skill. System files such as .DS_Store or __MACOSX are flagged.`,
          `Size: 10 MB for the archive, 30 MB once unpacked (the Skills API limit), 500 files at most. A SKILL.md body over 500 lines gets a warning.`,
          `Safety: paths that leave the folder, symbolic links, encrypted entries, zip bombs and credentials written in clear text (API keys, private keys, passwords) are errors.`,
          `Scripts: executable files are reported, and so is network access, which fails on the Claude API where skills have no network.`,
        ],
      },
      {
        heading: `Typical mistakes it catches`,
        list: [
          `Zipping the contents of the folder instead of the folder: SKILL.md ends up at the root of the archive and the Claude apps refuse it.`,
          `A name like “My_PDF_Skill” or “claude-helper”: capitals, underscores and reserved words are all refused.`,
          `A description containing a colon without quotes, which breaks the YAML: “description: Does X: Y” must be written “description: "Does X: Y"”.`,
          `A skill written for Claude Code, with keys such as model or hooks, then uploaded to claude.ai.`,
          `An API key left in a script while testing.`,
        ],
      },
      {
        heading: `Privacy: nothing leaves your browser`,
        paragraphs: [
          `The archive is opened in your browser's memory. It is never uploaded, never stored and never executed: the validator only reads the file list and the text of SKILL.md and of the small text files, to look for the problems listed above. You can disconnect from the internet once the page is loaded and it keeps working.`,
          `This matters because skills often contain internal procedures, prompts or scripts you would not want to send to a third-party server.`,
        ],
      },
      {
        heading: `Limits`,
        paragraphs: [
          `A valid result means the skill follows the documented format, not that it does its job well: test it with real requests in Claude. The secret and network checks are pattern-based, so they can miss a well-hidden credential or flag a harmless URL in a comment. Archives in the ZIP64 format, larger than 10 MB, are not supported. The rules were checked against Anthropic's documentation in December 2026; if Anthropic changes them, the validator will be updated.`,
        ],
      },
    ],
    faq: [
      {
        q: `Is my skill uploaded to Toolvance?`,
        a: `No. The file is read by your browser and never sent anywhere. Only an anonymous usage counter (tool used, no content) is recorded if you accepted statistics.`,
      },
      {
        q: `Why does my skill work in Claude Code but not on claude.ai?`,
        a: `Claude Code accepts extra frontmatter keys (such as model, context or hooks) that the Claude apps and the API reject. The Claude apps also expect the skill folder at the root of the .zip and a description of 200 characters at most.`,
      },
      {
        q: `What does the fixed .zip change?`,
        a: `Only the packaging: it puts every file in one folder named after the skill, renames skill.md to SKILL.md and removes system files like .DS_Store. It never edits the content of your files.`,
      },
      {
        q: `Why is the word “claude” refused in the name?`,
        a: `Anthropic reserves the words “anthropic” and “claude” in skill names. Describe what the skill does instead, for example writing-release-notes.`,
      },
      {
        q: `Can I check a .skill file?`,
        a: `Yes. A .skill file is a zip archive with another extension: drop it like a .zip.`,
      },
      {
        q: `Does a valid result mean the skill is safe?`,
        a: `It means no known dangerous pattern was found. Scripts in a skill run with your permissions, so read them before installing a skill from someone you do not know.`,
      },
    ],
  },
  fr: {
    title: `Validateur de skill Claude`,
    metaTitle: `Validateur de skill Claude : SKILL.md et .zip | Toolvance`,
    metaDescription: `Vérifiez un skill Claude avant de l'importer : en-tête SKILL.md, règles du nom et de la description, structure du .zip, secrets. Dans votre navigateur, sans envoi.`,
    tagline: `Déposez le .zip d'un skill ou collez un SKILL.md : voyez ce que Claude refusera, pourquoi et comment le corriger, avant tout import.`,
    sections: [
      {
        heading: `À quoi sert ce validateur`,
        paragraphs: [
          `Un skill Claude est un dossier qui contient un fichier SKILL.md et, si besoin, des scripts et des fichiers de référence. Claude ne l'accepte que si ce fichier respecte des règles précises : un en-tête YAML avec un nom et une description, un nom au format strict, une description de longueur limitée, une archive organisée correctement. Quand une règle n'est pas respectée, l'import échoue, souvent avec un message court qui ne dit pas quelle ligne pose problème.`,
          `Ce validateur applique les règles publiées dans la documentation d'Anthropic et dans la spécification ouverte Agent Skills, et explique chaque problème en termes simples, avec sa correction. Il indique séparément si le skill fonctionnera dans les applications Claude (claude.ai), sur l'API Claude et dans Claude Code, car les trois n'acceptent pas exactement les mêmes choses.`,
          `C'est la vérification que nous appliquons à chaque skill de la bibliothèque de skills Claude de Toolvance avant de le publier.`,
        ],
      },
      {
        heading: `Comment l'utiliser`,
        ordered: true,
        list: [
          `Déposez le .zip de votre skill dans la zone prévue, ou cliquez sur Choisir un fichier. Vous pouvez aussi ouvrir un fichier SKILL.md seul.`,
          `Si vous êtes en train d'écrire le skill, ouvrez l'onglet Coller un SKILL.md, collez le contenu et cliquez sur Vérifier. Chargez l'exemple pour voir à quoi ressemble un fichier valide.`,
          `Lisez le verdict en haut : valide, ou le nombre de problèmes bloquants.`,
          `Regardez les trois cibles d'installation : applications Claude, API Claude et Claude Code. « Fonctionne, avec remarques » signifie que le skill s'installe mais qu'un point mérite votre attention.`,
          `Traitez d'abord les erreurs, puis les avertissements et les remarques. Chacun dit ce qui ne va pas et comment le corriger.`,
          `Si les seuls problèmes concernent l'organisation (pas de dossier principal, fichiers système, skill.md en minuscules), téléchargez le .zip corrigé : il est reconstruit dans votre navigateur, prêt à importer.`,
        ],
      },
      {
        heading: `Les règles vérifiées`,
        list: [
          `En-tête : SKILL.md doit commencer par un bloc YAML entre deux lignes ---. Les clés inconnues sont refusées ; les clés propres à Claude Code sont signalées, car les applications Claude et l'API les rejettent.`,
          `Nom : obligatoire, 64 caractères au plus, uniquement des minuscules, des chiffres et des tirets simples, sans les mots réservés « anthropic » et « claude ».`,
          `Description : obligatoire, 1024 caractères au plus, sans balises XML ou HTML. L'aide des applications Claude demande 200 caractères : au-delà, un avertissement s'affiche.`,
          `Qualité de la description : elle doit être écrite à la troisième personne et dire quand utiliser le skill, car Claude décide de charger un skill à partir de cette seule phrase.`,
          `Organisation de l'archive : un dossier à la racine du .zip contenant SKILL.md, idéalement au nom du skill. Les fichiers système comme .DS_Store ou __MACOSX sont signalés.`,
          `Taille : 10 Mo pour l'archive, 30 Mo une fois décompressée (la limite de l'API Skills), 500 fichiers au plus. Un corps de SKILL.md de plus de 500 lignes déclenche un avertissement.`,
          `Sécurité : les chemins qui sortent du dossier, les liens symboliques, les fichiers chiffrés, les bombes zip et les identifiants écrits en clair (clés d'API, clés privées, mots de passe) sont des erreurs.`,
          `Scripts : les fichiers exécutables sont signalés, ainsi que l'accès au réseau, qui échoue sur l'API Claude où les skills n'ont pas de réseau.`,
        ],
      },
      {
        heading: `Les erreurs fréquentes qu'il détecte`,
        list: [
          `Compresser le contenu du dossier au lieu du dossier : SKILL.md se retrouve à la racine de l'archive et les applications Claude la refusent.`,
          `Un nom comme « Mon_Skill_PDF » ou « claude-helper » : majuscules, tirets bas et mots réservés sont refusés.`,
          `Une description qui contient deux-points sans guillemets, ce qui casse le YAML : « description: Fait X: Y » doit s'écrire « description: "Fait X: Y" ».`,
          `Un skill écrit pour Claude Code, avec des clés comme model ou hooks, puis importé dans claude.ai.`,
          `Une clé d'API oubliée dans un script pendant les tests.`,
        ],
      },
      {
        heading: `Confidentialité : rien ne quitte votre navigateur`,
        paragraphs: [
          `L'archive est ouverte dans la mémoire de votre navigateur. Elle n'est jamais envoyée, jamais stockée et jamais exécutée : le validateur lit seulement la liste des fichiers et le texte de SKILL.md et des petits fichiers texte, pour chercher les problèmes décrits ci-dessus. Une fois la page chargée, vous pouvez vous déconnecter d'internet, elle continue de fonctionner.`,
          `C'est important, car un skill contient souvent des procédures internes, des prompts ou des scripts que vous ne voulez pas envoyer à un serveur tiers.`,
        ],
      },
      {
        heading: `Limites`,
        paragraphs: [
          `Un résultat valide signifie que le skill respecte le format documenté, pas qu'il fait bien son travail : testez-le avec de vraies demandes dans Claude. La détection des secrets et du réseau repose sur des motifs : elle peut manquer un identifiant bien caché ou signaler une URL inoffensive dans un commentaire. Les archives au format ZIP64, de plus de 10 Mo, ne sont pas prises en charge. Les règles ont été vérifiées dans la documentation d'Anthropic en décembre 2026 ; si Anthropic les modifie, le validateur sera mis à jour.`,
        ],
      },
    ],
    faq: [
      {
        q: `Mon skill est-il envoyé à Toolvance ?`,
        a: `Non. Le fichier est lu par votre navigateur et n'est envoyé nulle part. Seul un compteur d'utilisation anonyme (outil utilisé, sans contenu) est enregistré si vous avez accepté les statistiques.`,
      },
      {
        q: `Pourquoi mon skill fonctionne-t-il dans Claude Code mais pas sur claude.ai ?`,
        a: `Claude Code accepte des clés d'en-tête supplémentaires (comme model, context ou hooks) que les applications Claude et l'API refusent. Les applications Claude attendent aussi le dossier du skill à la racine du .zip et une description de 200 caractères au plus.`,
      },
      {
        q: `Que change le .zip corrigé ?`,
        a: `Seulement l'emballage : il place tous les fichiers dans un dossier au nom du skill, renomme skill.md en SKILL.md et retire les fichiers système comme .DS_Store. Il ne modifie jamais le contenu de vos fichiers.`,
      },
      {
        q: `Pourquoi le mot « claude » est-il refusé dans le nom ?`,
        a: `Anthropic réserve les mots « anthropic » et « claude » dans les noms de skills. Décrivez plutôt ce que fait le skill, par exemple writing-release-notes.`,
      },
      {
        q: `Puis-je vérifier un fichier .skill ?`,
        a: `Oui. Un fichier .skill est une archive zip avec une autre extension : déposez-le comme un .zip.`,
      },
      {
        q: `Un résultat valide veut-il dire que le skill est sûr ?`,
        a: `Il signifie qu'aucun motif dangereux connu n'a été trouvé. Les scripts d'un skill s'exécutent avec vos droits : lisez-les avant d'installer un skill dont vous ne connaissez pas l'auteur.`,
      },
    ],
  },
};
