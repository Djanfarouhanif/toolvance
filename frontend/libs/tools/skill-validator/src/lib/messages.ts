import { Lang } from '@toolvance/content';
import { Finding, FindingCode } from './skill-check';

interface Message {
  /** What is wrong. */
  text: string;
  /** How to fix it (optional). */
  fix?: string;
}

const MESSAGES: Record<Lang, Record<FindingCode, Message>> = {
  en: {
    'archive-size': { text: 'The archive is larger than 10 MB.', fix: 'Remove large assets or load them from reference files kept outside the skill.' },
    'not-zip': { text: 'This file is not a readable .zip archive (or uses ZIP64).', fix: 'Re-create it with your system\'s "Compress" command or `zip -r`.' },
    'too-many-files': { text: 'The archive contains {count} files (max {max}).', fix: 'Keep only what Claude needs: SKILL.md, scripts and reference files.' },
    backslash: { text: '`{path}` uses backslashes.', fix: 'Zip the folder with a tool that writes forward slashes (7-Zip, Explorer, `zip`).' },
    'path-traversal': { text: '`{path}` points outside the skill folder.', fix: 'Paths must be relative and must not contain `..`.' },
    symlink: { text: '`{path}` is a symbolic link.', fix: 'Replace the link with a copy of the real file.' },
    encrypted: { text: '`{path}` is password-protected.', fix: 'Create the archive without encryption.' },
    'zip-bomb': { text: '`{path}` has a suspicious compression ratio.', fix: 'Very repetitive or huge files are rejected; remove it.' },
    'junk-file': { text: '`{path}` is a system file.', fix: 'Remove it (the repackaged .zip below drops it for you).' },
    'uncompressed-size': { text: 'The uncompressed content exceeds 30 MB, the Skills API limit.', fix: 'Remove large files or split the skill.' },
    'skill-md-missing': { text: 'No SKILL.md at the root of the archive or of its single top-level folder.', fix: 'Every skill needs a SKILL.md file. Zip the skill folder itself, not its parent.' },
    'no-root-folder': { text: 'SKILL.md sits at the archive root: Claude apps expect the skill folder at the root of the .zip.', fix: 'Zip the folder, not its contents, or use the repackaged .zip below.' },
    'skill-md-case': { text: '`{path}` should be named `SKILL.md`, in uppercase.', fix: 'Rename the file (the repackaged .zip below does it).' },
    'skill-md-encoding': { text: 'SKILL.md is not UTF-8 text.', fix: 'Save it as UTF-8 in your editor.' },
    secret: { text: '`{path}` seems to contain a credential (API key, password or private key).', fix: 'Never ship secrets in a skill: read them from environment variables instead.' },
    'frontmatter-missing': { text: 'SKILL.md does not start with YAML frontmatter between `---` lines.', fix: 'The very first line must be `---`, followed by `name:` and `description:`, then a closing `---`.' },
    'frontmatter-yaml': { text: 'The frontmatter is not valid YAML: {detail}', fix: 'Quote values that contain a colon, e.g. description: "Does X: Y".' },
    'frontmatter-type': { text: 'The frontmatter must be a list of `key: value` fields.' },
    'name-missing': { text: 'The `name` field is required.', fix: 'Add a line such as `name: processing-pdfs`.' },
    'name-length': { text: '`name` is {count} characters long (max 64).' },
    'name-format': { text: '`name` may only use lowercase letters, digits and single hyphens.', fix: 'Example: `processing-pdfs`. No spaces, capitals, underscores or accents.' },
    'name-reserved': { text: '`name` contains the reserved word “{word}”.', fix: 'Names containing “anthropic” or “claude” are rejected: pick another one.' },
    'name-folder': { text: 'The folder `{folder}` is not named like the skill (`{name}`).', fix: 'Rename the folder, or use the repackaged .zip below.' },
    'description-missing': { text: 'The `description` field is required and cannot be empty.', fix: 'Describe what the skill does and when Claude should use it.' },
    'description-length': { text: '`description` is {count} characters long (max 1024).', fix: 'Move details into the body of SKILL.md.' },
    'description-apps': { text: '`description` is {count} characters long: the Claude apps ask for 200 at most (the API accepts 1024).', fix: 'Shorten it if you upload the skill to claude.ai.' },
    'description-xml': { text: '`description` contains XML or HTML tags.', fix: 'Use plain text only.' },
    'description-person': { text: 'The description is not written in the third person.', fix: 'Write “Extracts tables from PDFs…”, not “I can…” or “You can…”.' },
    'description-trigger': { text: 'The description does not say when to use the skill.', fix: 'Add a trigger, e.g. “Use when the user asks for…”: Claude picks skills from this text.' },
    compatibility: { text: '`compatibility` must be text of 1 to 500 characters.' },
    metadata: { text: '`metadata` must map keys to text values.', fix: 'Example: metadata: { version: "1.0" } (quote numbers).' },
    'claude-code-keys': { text: 'Claude Code-only keys: {keys}. Claude apps and the API reject them on upload.', fix: 'Keep them for Claude Code, remove them for claude.ai and the API.' },
    'unknown-keys': { text: 'Unknown frontmatter keys: {keys}.', fix: 'Allowed: name, description, license, compatibility, metadata, allowed-tools.' },
    'body-length': { text: 'The SKILL.md body is {count} lines long.', fix: 'Keep it under 500 lines and move details into reference files Claude reads when needed.' },
    scripts: { text: 'The skill contains executable scripts.', fix: 'Read them before installing: they run with your permissions.' },
    network: { text: 'Scripts seem to access the network.', fix: 'This fails on the Claude API, where skills run without network access.' },
    'single-file': { text: 'You checked a single SKILL.md.', fix: 'To upload it, put it in a folder named like the skill and zip the folder. Once it has no errors, the .zip below does it for you.' },
  },
  fr: {
    'archive-size': { text: "L'archive dépasse 10 Mo.", fix: 'Retirez les fichiers volumineux.' },
    'not-zip': { text: "Ce fichier n'est pas une archive .zip lisible (ou utilise ZIP64).", fix: 'Recréez-la avec la commande « Compresser » de votre système ou `zip -r`.' },
    'too-many-files': { text: "L'archive contient {count} fichiers (maximum {max}).", fix: 'Ne gardez que ce dont Claude a besoin : SKILL.md, scripts et fichiers de référence.' },
    backslash: { text: '`{path}` utilise des barres obliques inversées.', fix: 'Compressez le dossier avec un outil qui écrit des « / » (7-Zip, Explorateur, `zip`).' },
    'path-traversal': { text: '`{path}` pointe en dehors du dossier du skill.', fix: 'Les chemins doivent être relatifs et sans `..`.' },
    symlink: { text: '`{path}` est un lien symbolique.', fix: 'Remplacez le lien par une copie du vrai fichier.' },
    encrypted: { text: '`{path}` est protégé par un mot de passe.', fix: "Créez l'archive sans chiffrement." },
    'zip-bomb': { text: '`{path}` a un taux de compression suspect.', fix: 'Les fichiers énormes ou très répétitifs sont refusés : retirez-le.' },
    'junk-file': { text: '`{path}` est un fichier système.', fix: 'Retirez-le (le .zip reconditionné ci-dessous le supprime pour vous).' },
    'uncompressed-size': { text: "Le contenu décompressé dépasse 30 Mo, la limite de l'API Skills.", fix: 'Retirez les gros fichiers ou divisez le skill.' },
    'skill-md-missing': { text: "Aucun SKILL.md à la racine de l'archive ou de son unique dossier.", fix: 'Chaque skill a besoin d\'un fichier SKILL.md. Compressez le dossier du skill lui-même, pas son parent.' },
    'no-root-folder': { text: "SKILL.md est à la racine de l'archive : les applications Claude attendent le dossier du skill à la racine du .zip.", fix: 'Compressez le dossier et non son contenu, ou utilisez le .zip reconditionné ci-dessous.' },
    'skill-md-case': { text: '`{path}` doit s\'appeler `SKILL.md`, en majuscules.', fix: 'Renommez le fichier (le .zip reconditionné ci-dessous le fait).' },
    'skill-md-encoding': { text: "SKILL.md n'est pas un texte UTF-8.", fix: "Enregistrez-le en UTF-8 dans votre éditeur." },
    secret: { text: '`{path}` semble contenir un identifiant (clé d\'API, mot de passe ou clé privée).', fix: "Ne livrez jamais de secret dans un skill : lisez-les depuis des variables d'environnement." },
    'frontmatter-missing': { text: 'SKILL.md ne commence pas par un en-tête YAML entre deux lignes `---`.', fix: 'La première ligne doit être `---`, suivie de `name:` et `description:`, puis d\'un `---` de fermeture.' },
    'frontmatter-yaml': { text: "L'en-tête n'est pas du YAML valide : {detail}", fix: 'Mettez entre guillemets les valeurs qui contiennent deux-points, par ex. description: "Fait X : Y".' },
    'frontmatter-type': { text: "L'en-tête doit être une liste de champs `clé: valeur`." },
    'name-missing': { text: 'Le champ `name` est obligatoire.', fix: 'Ajoutez une ligne comme `name: processing-pdfs`.' },
    'name-length': { text: '`name` fait {count} caractères (maximum 64).' },
    'name-format': { text: '`name` ne doit contenir que des minuscules, des chiffres et des tirets simples.', fix: 'Exemple : `processing-pdfs`. Sans espaces, majuscules, tirets bas ni accents.' },
    'name-reserved': { text: '`name` contient le mot réservé « {word} ».', fix: 'Les noms contenant « anthropic » ou « claude » sont refusés : choisissez-en un autre.' },
    'name-folder': { text: "Le dossier `{folder}` ne porte pas le nom du skill (`{name}`).", fix: 'Renommez le dossier ou utilisez le .zip reconditionné ci-dessous.' },
    'description-missing': { text: 'Le champ `description` est obligatoire et ne peut pas être vide.', fix: 'Décrivez ce que fait le skill et quand Claude doit l\'utiliser.' },
    'description-length': { text: '`description` fait {count} caractères (maximum 1024).', fix: 'Déplacez les détails dans le corps de SKILL.md.' },
    'description-apps': { text: "`description` fait {count} caractères : les applications Claude en demandent 200 au plus (l'API en accepte 1024).", fix: 'Raccourcissez-la si vous importez le skill dans claude.ai.' },
    'description-xml': { text: '`description` contient des balises XML ou HTML.', fix: 'Utilisez uniquement du texte.' },
    'description-person': { text: "La description n'est pas écrite à la troisième personne.", fix: 'Écrivez « Extracts tables from PDFs… », pas « I can… » ni « You can… ».' },
    'description-trigger': { text: 'La description ne dit pas quand utiliser le skill.', fix: 'Ajoutez un déclencheur, par ex. « Use when the user asks for… » : Claude choisit les skills à partir de ce texte.' },
    compatibility: { text: '`compatibility` doit être un texte de 1 à 500 caractères.' },
    metadata: { text: '`metadata` doit associer des clés à des valeurs texte.', fix: 'Exemple : metadata: { version: "1.0" } (mettez les nombres entre guillemets).' },
    'claude-code-keys': { text: "Clés propres à Claude Code : {keys}. Les applications Claude et l'API les refusent à l'import.", fix: "Gardez-les pour Claude Code, retirez-les pour claude.ai et l'API." },
    'unknown-keys': { text: "Clés d'en-tête inconnues : {keys}.", fix: 'Autorisées : name, description, license, compatibility, metadata, allowed-tools.' },
    'body-length': { text: 'Le corps de SKILL.md fait {count} lignes.', fix: 'Restez sous 500 lignes et déplacez les détails dans des fichiers de référence que Claude lit au besoin.' },
    scripts: { text: 'Le skill contient des scripts exécutables.', fix: "Lisez-les avant l'installation : ils s'exécutent avec vos droits." },
    network: { text: 'Des scripts semblent accéder au réseau.', fix: "Cela échoue sur l'API Claude, où les skills s'exécutent sans accès réseau." },
    'single-file': { text: 'Vous avez vérifié un SKILL.md seul.', fix: 'Pour l\'importer, placez-le dans un dossier qui porte le nom du skill et compressez ce dossier. Une fois sans erreur, le .zip ci-dessous le fait pour vous.' },
  },
};

export function findingMessage(finding: Finding, lang: Lang): Message {
  const base = MESSAGES[lang][finding.code];
  const fill = (s: string) => s.replace(/\{(\w+)\}/g, (_, key: string) => String(finding.params?.[key] ?? ''));
  return { text: fill(base.text), fix: base.fix ? fill(base.fix) : undefined };
}
