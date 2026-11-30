import { Lang, ToolContent } from '../types';

export const jsonFormatterContent: Record<Lang, ToolContent> = {
  en: {
    title: `JSON Formatter and Validator`,
    metaTitle: `JSON Formatter, Validator & Minifier | Toolvance`,
    metaDescription: `Format, validate and minify JSON in your browser. Pinpoints errors by line and column, sorts keys, flags unsafe big integers. Your data is never uploaded.`,
    tagline: `Pretty-print, minify and validate JSON locally, with precise error locations and a warning for numbers JavaScript cannot store exactly.`,
    sections: [
      {
        heading: `What this JSON formatter does`,
        paragraphs: [
          `JSON is the format most web APIs, configuration files and data exports use, but it often arrives as a single unreadable line or with a syntax error somewhere in thousands of characters. This tool turns that into something you can read and trust: it pretty-prints JSON with 2-space, 4-space or tab indentation, minifies it back to the smallest valid form, and validates it, telling you exactly where an error sits.`,
          `It is built for developers inspecting an API response, testers comparing payloads, data analysts opening an export, and anyone editing a configuration file such as package.json or a settings file who wants to be sure it is still valid before saving it.`,
        ],
      },
      {
        heading: `How to use it`,
        ordered: true,
        list: [
          `Paste or type JSON into the input area, or open a .json file from your computer. The file is read locally by your browser.`,
          `Pick an indentation style: 2 spaces, 4 spaces or a tab. Tick “sort keys alphabetically” if you want object keys in a stable order.`,
          `Click Format to pretty-print, Minify to remove all unnecessary whitespace, or Validate to simply check the syntax.`,
          `If the JSON is invalid, read the error message: it gives the line and column of the problem, and the offending line is highlighted in the input.`,
          `Review the result in the output panel, which shows line numbers and the size of both input and output.`,
          `Click Copy to put the result on your clipboard, or Download to save it as a .json file.`,
        ],
      },
      {
        heading: `Typical use cases`,
        list: [
          `Reading an API response: paste the compact body returned by curl or your browser's network panel and format it to see the structure at a glance.`,
          `Finding a syntax error: a configuration file refuses to load; the validator reports, for example, an unexpected character at line 14, column 3, which is usually a trailing comma or a missing quote.`,
          `Comparing two payloads: format both with sorted keys and the same indentation, then compare them with any diff tool; differences in key order no longer show up as noise.`,
          `Shrinking a payload: minify a fixture or a JSON value before embedding it in a URL parameter, an environment variable or a test file.`,
          `Checking IDs and amounts: if a payload contains integers above 9007199254740991, the tool warns you before you trust values that JavaScript would silently round.`,
        ],
      },
      {
        heading: `How it works under the hood`,
        paragraphs: [
          `The tool uses the browser's built-in JSON.parse and JSON.stringify functions, which implement the JSON standard strictly. Formatting means parsing the text into a data structure and serialising it again with the chosen indentation; minifying is the same operation with no indentation at all. Sorting keys rebuilds every object, at every level of nesting, with its keys in alphabetical order. Array order is never changed, because in JSON it is meaningful.`,
          `When parsing fails, the position reported by the browser is converted into a line and column number so you can jump straight to the problem. Because the formatter follows the standard, it rejects what other tools sometimes tolerate: comments, trailing commas, single-quoted strings, unquoted keys, NaN, Infinity or undefined.`,
          `JavaScript stores every number as a 64-bit floating-point value, which represents integers exactly only up to 9007199254740991 (Number.MAX_SAFE_INTEGER). A larger integer, such as a 64-bit database ID, would be rounded to the nearest representable value during parsing, so the formatted output could show a different number from your input. The tool detects such integers and warns you; the safe fix is to have them transmitted as strings, for example "id": "9007199254740993".`,
          `If an object contains the same key twice, standard JSON.parse keeps only the last value, and so does this formatter. The earlier value disappears from the output, which is worth knowing when a formatted document seems to have lost data.`,
        ],
      },
      {
        heading: `Privacy: your JSON never leaves the browser`,
        paragraphs: [
          `Parsing, formatting, validation and file reading all happen in your browser tab. Nothing you paste or open is uploaded, logged or stored on a server, and the Download button creates the file directly on your device. You can therefore format payloads that contain API tokens, customer records or internal configuration without exposing them to a third party. That said, it is still good practice to remove secrets from data you share with colleagues.`,
        ],
      },
      {
        heading: `Limits and tips`,
        list: [
          `Multi-megabyte documents are handled, but for a smooth experience keep inputs under roughly 10 MB; beyond that, formatting and display depend on your device's memory and speed.`,
          `The formatter accepts strict JSON only. JSON5, JSONC (JSON with comments) and JavaScript object literals must be cleaned up first: remove comments and trailing commas, and put keys and strings in double quotes.`,
          `Duplicate keys are not reported as errors: the last value wins, as in JSON.parse.`,
          `Large integers above 9007199254740991 trigger a warning and may be rounded in the output. Keep the original text if exact values matter.`,
          `Formatting normalises some notations: an escaped character such as \\u00e9 may come back as é, and a number written as 1.0 or 1e2 is output as 1 or 100. The value is the same, but the text differs.`,
        ],
      },
    ],
    faq: [
      {
        q: `Is my JSON sent to a server?`,
        a: `No. The tool runs entirely in your browser using the native JSON functions. Pasted text and opened files stay on your device and are not stored.`,
      },
      {
        q: `Why does the validator reject comments?`,
        a: `The JSON standard does not allow comments. Some editors and tools accept them in formats like JSONC or JSON5, but a strict parser, including the one in every browser, treats them as errors.`,
      },
      {
        q: `What is the difference between formatting and minifying?`,
        a: `Formatting adds line breaks and indentation so humans can read the structure. Minifying removes every unnecessary space and line break to make the text as small as possible. Both produce the same data.`,
      },
      {
        q: `Why did a large number change after formatting?`,
        a: `JavaScript can only represent integers exactly up to 9007199254740991. Larger integers are rounded when parsed. The tool warns you when this happens; store such values as strings to keep them intact.`,
      },
      {
        q: `What happens if a key appears twice in the same object?`,
        a: `Only the last value is kept, which is the standard behaviour of JSON.parse. The first occurrence will not appear in the formatted output.`,
      },
      {
        q: `Does sorting keys change my data?`,
        a: `No. Key order has no meaning in a JSON object, so sorting only changes how the document looks. Arrays keep their original order.`,
      },
      {
        q: `How big a file can I open?`,
        a: `Documents of several megabytes work well. Around 10 MB is the recommended limit for a responsive page; beyond that it depends on your device.`,
      },
      {
        q: `Which indentation should I choose?`,
        a: `Two spaces is the most common choice in JavaScript projects and keeps deep nesting compact. Four spaces is common in other ecosystems, and tabs let each reader set their own width. Use whatever your project already uses.`,
      },
    ],
  },
  fr: {
    title: `Formateur et validateur JSON`,
    metaTitle: `Formateur, validateur et minifieur JSON | Toolvance`,
    metaDescription: `Formatez, validez et minifiez du JSON dans le navigateur : erreurs localisées à la ligne et à la colonne, tri des clés, alerte sur les grands entiers.`,
    tagline: `Indentez, minifiez et validez du JSON en local, avec la position exacte des erreurs et une alerte sur les nombres que JavaScript ne peut pas stocker fidèlement.`,
    sections: [
      {
        heading: `À quoi sert ce formateur JSON`,
        paragraphs: [
          `Le JSON est le format utilisé par la plupart des API web, des fichiers de configuration et des exports de données. Il arrive pourtant souvent sur une seule ligne illisible, ou avec une erreur de syntaxe perdue au milieu de milliers de caractères. Cet outil le rend lisible et fiable : il l'indente avec 2 espaces, 4 espaces ou une tabulation, le minifie pour retrouver la forme la plus compacte, et le valide en indiquant précisément où se trouve une erreur.`,
          `Il s'adresse aux développeurs qui inspectent une réponse d'API, aux testeurs qui comparent des requêtes, aux analystes qui ouvrent un export, et à quiconque modifie un fichier de configuration comme package.json et veut s'assurer qu'il reste valide avant de l'enregistrer.`,
        ],
      },
      {
        heading: `Mode d'emploi`,
        ordered: true,
        list: [
          `Collez ou saisissez du JSON dans la zone d'entrée, ou ouvrez un fichier .json depuis votre ordinateur : il est lu localement par le navigateur.`,
          `Choisissez l'indentation : 2 espaces, 4 espaces ou tabulation. Cochez « trier les clés par ordre alphabétique » pour obtenir un ordre de clés stable.`,
          `Cliquez sur Formater pour indenter, sur Minifier pour supprimer les espaces superflus, ou sur Valider pour vérifier uniquement la syntaxe.`,
          `Si le JSON est invalide, lisez le message d'erreur : il précise la ligne et la colonne du problème, et la ligne fautive est surlignée dans la zone d'entrée.`,
          `Examinez le résultat dans le panneau de sortie, numéroté ligne par ligne, avec la taille de l'entrée et de la sortie.`,
          `Cliquez sur Copier pour placer le résultat dans le presse-papiers, ou sur Télécharger pour l'enregistrer dans un fichier .json.`,
        ],
      },
      {
        heading: `Cas d'usage courants`,
        list: [
          `Lire une réponse d'API : collez le corps compact renvoyé par curl ou par l'onglet Réseau de votre navigateur, puis formatez-le pour en saisir la structure d'un coup d'œil.`,
          `Trouver une erreur de syntaxe : un fichier de configuration refuse de se charger ; le validateur signale par exemple un caractère inattendu ligne 14, colonne 3, le plus souvent une virgule en trop ou un guillemet manquant.`,
          `Comparer deux documents : formatez-les avec tri des clés et la même indentation, puis comparez-les avec un outil de diff ; les différences d'ordre des clés ne parasitent plus la comparaison.`,
          `Alléger un contenu : minifiez un jeu de données de test ou une valeur avant de l'insérer dans un paramètre d'URL, une variable d'environnement ou un fichier de test.`,
          `Vérifier des identifiants ou des montants : si le document contient des entiers supérieurs à 9007199254740991, l'outil vous prévient avant que vous ne vous fiiez à des valeurs que JavaScript arrondirait sans rien dire.`,
        ],
      },
      {
        heading: `Comment ça marche`,
        paragraphs: [
          `L'outil s'appuie sur les fonctions natives du navigateur, JSON.parse et JSON.stringify, qui appliquent strictement la norme JSON. Formater consiste à analyser le texte pour en faire une structure de données, puis à la réécrire avec l'indentation choisie ; minifier revient à la réécrire sans aucune indentation. Le tri reconstruit chaque objet, à tous les niveaux d'imbrication, avec ses clés par ordre alphabétique. L'ordre des tableaux n'est jamais modifié, car il a un sens en JSON.`,
          `Quand l'analyse échoue, la position renvoyée par le navigateur est convertie en numéro de ligne et de colonne pour vous mener directement au problème. Fidèle à la norme, le formateur refuse ce que d'autres outils tolèrent parfois : commentaires, virgules finales, chaînes entre apostrophes, clés sans guillemets, NaN, Infinity ou undefined.`,
          `JavaScript stocke tous les nombres en virgule flottante sur 64 bits, ce qui ne permet de représenter exactement les entiers que jusqu'à 9007199254740991 (Number.MAX_SAFE_INTEGER). Un entier plus grand, comme un identifiant de base de données sur 64 bits, serait arrondi à la valeur représentable la plus proche lors de l'analyse : le résultat formaté pourrait alors afficher un autre nombre que celui de départ. L'outil détecte ces entiers et vous avertit ; la solution sûre consiste à les transmettre sous forme de chaînes, par exemple "id": "9007199254740993".`,
          `Si un objet contient deux fois la même clé, JSON.parse ne conserve que la dernière valeur, et ce formateur fait de même. La valeur précédente disparaît du résultat : c'est bon à savoir si un document formaté semble avoir perdu des données.`,
        ],
      },
      {
        heading: `Confidentialité : votre JSON reste dans le navigateur`,
        paragraphs: [
          `L'analyse, la mise en forme, la validation et la lecture des fichiers se déroulent dans l'onglet de votre navigateur. Rien de ce que vous collez ou ouvrez n'est envoyé, journalisé ou stocké sur un serveur, et le bouton Télécharger crée le fichier directement sur votre appareil. Vous pouvez donc formater des données contenant des jetons d'API, des fiches clients ou une configuration interne sans les exposer à un tiers. Il reste prudent de retirer les secrets des données que vous partagez ensuite avec vos collègues.`,
        ],
      },
      {
        heading: `Limites et conseils`,
        list: [
          `Les documents de plusieurs mégaoctets sont pris en charge, mais restez sous les 10 Mo environ pour un affichage fluide ; au-delà, tout dépend de la mémoire et de la puissance de votre appareil.`,
          `Seul le JSON strict est accepté. Le JSON5, le JSONC (JSON avec commentaires) et les littéraux d'objet JavaScript doivent d'abord être nettoyés : supprimez commentaires et virgules finales, et mettez clés et chaînes entre guillemets doubles.`,
          `Les clés en double ne sont pas signalées comme des erreurs : la dernière valeur l'emporte, comme avec JSON.parse.`,
          `Les entiers supérieurs à 9007199254740991 déclenchent une alerte et peuvent être arrondis dans le résultat. Conservez le texte d'origine si la valeur exacte compte.`,
          `La mise en forme normalise certaines écritures : un caractère échappé comme \\u00e9 peut réapparaître sous la forme é, et un nombre écrit 1.0 ou 1e2 ressort en 1 ou 100. La valeur est identique, seul le texte change.`,
        ],
      },
    ],
    faq: [
      {
        q: `Mon JSON est-il envoyé à un serveur ?`,
        a: `Non. L'outil fonctionne entièrement dans votre navigateur grâce aux fonctions JSON natives. Le texte collé et les fichiers ouverts restent sur votre appareil et ne sont pas conservés.`,
      },
      {
        q: `Pourquoi les commentaires sont-ils refusés ?`,
        a: `La norme JSON n'autorise pas les commentaires. Certains éditeurs les acceptent dans des variantes comme JSONC ou JSON5, mais un analyseur strict, comme celui de tous les navigateurs, les considère comme des erreurs.`,
      },
      {
        q: `Quelle différence entre formater et minifier ?`,
        a: `Formater ajoute retours à la ligne et indentation pour rendre la structure lisible. Minifier supprime tous les espaces et retours inutiles pour obtenir le texte le plus court possible. Les données restent les mêmes.`,
      },
      {
        q: `Pourquoi un grand nombre a-t-il changé après la mise en forme ?`,
        a: `JavaScript ne représente exactement les entiers que jusqu'à 9007199254740991. Au-delà, ils sont arrondis lors de l'analyse. L'outil vous prévient dans ce cas ; stockez ces valeurs sous forme de chaînes pour les préserver.`,
      },
      {
        q: `Que se passe-t-il si une clé apparaît deux fois dans un objet ?`,
        a: `Seule la dernière valeur est conservée, conformément au comportement standard de JSON.parse. La première occurrence n'apparaîtra pas dans le résultat.`,
      },
      {
        q: `Trier les clés modifie-t-il mes données ?`,
        a: `Non. L'ordre des clés n'a pas de signification dans un objet JSON : le tri ne change que la présentation. Les tableaux conservent leur ordre d'origine.`,
      },
      {
        q: `Quelle taille de fichier puis-je ouvrir ?`,
        a: `Les documents de plusieurs mégaoctets passent sans difficulté. Environ 10 Mo est la limite conseillée pour une page réactive ; au-delà, cela dépend de votre appareil.`,
      },
      {
        q: `Quelle indentation choisir ?`,
        a: `Deux espaces est le choix le plus répandu dans les projets JavaScript et reste compact pour les structures profondes. Quatre espaces est courant dans d'autres écosystèmes, et la tabulation laisse chaque lecteur régler sa largeur. Le mieux est de suivre la convention de votre projet.`,
      },
    ],
  },
};
