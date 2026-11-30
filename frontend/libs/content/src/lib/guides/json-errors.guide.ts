import { GuideContent, Lang } from '../types';

export const jsonErrorsGuide: Record<Lang, GuideContent> = {
  en: {
    slug: `common-json-syntax-errors`,
    title: `The Most Common JSON Syntax Errors and How to Fix Them`,
    metaTitle: `Common JSON Syntax Errors and How to Fix Them | Toolvance`,
    metaDescription: `Trailing commas, single quotes, unquoted keys, comments, NaN, unescaped newlines, big integers: the most common JSON errors, each with a fix.`,
    publishedAt: `2026-11-30`,
    summary: `A practical tour of the JSON mistakes that break parsers most often, with a wrong and a corrected version of each, plus the silent big-integer trap in JavaScript.`,
    intro: [
      `JSON looks like JavaScript, and that resemblance causes most of its errors. Many habits that are perfectly fine in JavaScript, Python or YAML are forbidden in JSON, whose grammar is deliberately tiny and strict. A single stray comma is enough for a parser to reject the whole document.`,
      `Error messages differ from one parser to another, and browsers often word them vaguely, such as “Unexpected token” or “Expected double-quoted property name”, along with a position. The position usually points at, or just after, the real mistake. The sections below cover the errors that cause the vast majority of those messages, each with a short wrong and right example.`,
    ],
    sections: [
      {
        heading: `Trailing and missing commas`,
        paragraphs: [
          `In JSON, commas separate items; they never end a list. JavaScript and many other languages accept a comma after the last element, which makes editing easier, but JSON does not. The reverse mistake, forgetting a comma between two items, is just as common when lines are added or moved by hand.`,
        ],
        list: [
          `Wrong: {"name": "Ada", "year": 1815,}   Right: {"name": "Ada", "year": 1815}`,
          `Wrong: [1, 2, 3,]   Right: [1, 2, 3]`,
          `Wrong: {"a": 1 "b": 2}   Right: {"a": 1, "b": 2}`,
        ],
      },
      {
        heading: `Quotes: single quotes, unquoted keys and curly quotes`,
        paragraphs: [
          `JSON has exactly one kind of string delimiter: the straight double quote. Single quotes are invalid, and every object key must be a double-quoted string, even when it is a simple word. This error is frequent when someone copies a JavaScript object literal or the output of Python's print function, which uses single quotes.`,
          `A subtler version comes from word processors, chat apps and some note-taking tools, which automatically turn straight quotes into typographic “curly” quotes. They look almost identical on screen but are different characters, and a parser rejects them.`,
        ],
        list: [
          `Wrong: {'name': 'Ada'}   Right: {"name": "Ada"}`,
          `Wrong: {name: "Ada"}   Right: {"name": "Ada"}`,
          `Wrong: {“name”: “Ada”}   Right: {"name": "Ada"}`,
        ],
      },
      {
        heading: `Comments are not allowed`,
        paragraphs: [
          `Standard JSON has no comment syntax, neither // nor /* */. Some tools accept comments in their own configuration files, using variants such as JSONC or JSON5, which is why it is easy to assume they are always fine. A strict parser such as JSON.parse will fail on them.`,
          `If you need to document a value inside the data itself, use an ordinary key that your program ignores, or keep the explanation in separate documentation.`,
        ],
        list: [
          `Wrong: {"port": 8080 // default port}   Right: {"port": 8080}`,
          `Alternative: {"_comment": "8080 is the default port", "port": 8080}`,
        ],
      },
      {
        heading: `Values JSON does not have: NaN, Infinity, undefined`,
        paragraphs: [
          `JSON values are limited to strings, numbers, true, false, null, objects and arrays. NaN, Infinity, -Infinity and undefined are JavaScript concepts with no JSON equivalent, and writing them in a document makes it invalid. Python's json module can write NaN and Infinity by default, so files produced that way may fail elsewhere.`,
          `Watch the other direction too: JavaScript's JSON.stringify does not fail on these values, it silently converts NaN and Infinity to null and drops properties whose value is undefined. Numbers also have a strict format: no leading zeros, no plus sign, no hexadecimal.`,
        ],
        list: [
          `Wrong: {"ratio": NaN}   Right: {"ratio": null}`,
          `Wrong: {"middleName": undefined}   Right: {"middleName": null}, or leave the key out`,
          `Wrong: {"code": 007}   Right: {"code": 7}, or {"code": "007"} if the zeros matter`,
          `Wrong: {"mask": 0xFF}   Right: {"mask": 255}`,
        ],
      },
      {
        heading: `Unescaped characters inside strings`,
        paragraphs: [
          `Inside a string, three things must be escaped with a backslash: the double quote, the backslash itself, and control characters, which include the line break and the tab. A string therefore cannot span several lines in the file; a line break inside it must be written as \\n. This error often appears when a multi-line text, an HTML snippet or a Windows path is pasted into a JSON value by hand.`,
        ],
        list: [
          `Wrong: {"quote": "She said "hello""}   Right: {"quote": "She said \\"hello\\""}`,
          `Wrong: a string that starts with "first line and continues on the next line of the file with second line"   Right: {"text": "first line\\nsecond line"}`,
          `Wrong: {"path": "C:\\Users\\Ada"}   Right: {"path": "C:\\\\Users\\\\Ada"}, or use forward slashes: "C:/Users/Ada"`,
          `Wrong: a literal tab character inside a string   Right: \\t`,
        ],
      },
      {
        heading: `Big integers that lose precision in JavaScript`,
        paragraphs: [
          `This one is not a syntax error, which makes it dangerous: the document is valid and parses without complaint, but the value changes. JavaScript stores every number as a 64-bit floating-point value, which can represent integers exactly only up to 9007199254740991, the value of Number.MAX_SAFE_INTEGER. Above that, integers are rounded to the nearest representable value.`,
          `For example, JSON.parse on {"id": 9007199254740993} returns an object whose id is 9007199254740992. If that id is a database key, an order number or a social network post ID, you end up reading or updating the wrong record without any error. 64-bit identifiers generated by databases and distributed systems often exceed this limit.`,
          `The standard solution is to send such values as strings: {"id": "9007199254740993"}. Many public APIs already do this, sometimes offering a separate string field next to the numeric one. Other languages, such as Python or Java with the right types, can read these integers exactly, so the problem may only surface once the data reaches a browser or a Node.js service.`,
        ],
      },
      {
        heading: `How to locate an error quickly`,
        list: [
          `Read the position in the message: go to that line and column, then look just before it. A missing comma or quote is usually detected one token later.`,
          `Pretty-print the document first. In a single line of 50,000 characters, an error is invisible; formatted with indentation, it usually stands out.`,
          `Check the end of objects and arrays for trailing commas, and check every copy-pasted string for quotes and line breaks.`,
          `If a document seems to lose values after formatting, look for duplicate keys: with JSON.parse, the last occurrence wins and the earlier one disappears.`,
          `The Toolvance JSON formatter validates your document in the browser, reports the line and column of the first error, highlights the faulty line and warns about integers beyond 9007199254740991, without sending your data anywhere.`,
        ],
      },
    ],
    relatedTool: 'json-formatter',
  },
  fr: {
    slug: `erreurs-json-courantes`,
    title: `Les erreurs de syntaxe JSON les plus courantes et comment les corriger`,
    metaTitle: `Erreurs de syntaxe JSON courantes et corrections | Toolvance`,
    metaDescription: `Virgules finales, apostrophes, clés nues, commentaires, NaN, retours à la ligne, grands entiers : les erreurs JSON fréquentes et leur correction.`,
    publishedAt: `2026-11-30`,
    summary: `Un tour d'horizon des erreurs qui font le plus souvent échouer l'analyse d'un JSON, avec pour chacune une version fautive et une version corrigée, sans oublier le piège silencieux des grands entiers en JavaScript.`,
    intro: [
      `Le JSON ressemble à du JavaScript, et cette ressemblance est à l'origine de la plupart des erreurs. Bien des habitudes parfaitement valables en JavaScript, en Python ou en YAML sont interdites en JSON, dont la grammaire est volontairement minuscule et stricte. Une seule virgule mal placée suffit à faire rejeter tout le document.`,
      `Les messages d'erreur varient d'un analyseur à l'autre, et les navigateurs restent souvent évasifs, du type « Unexpected token » ou « Expected double-quoted property name », accompagnés d'une position. Celle-ci désigne en général l'erreur elle-même ou l'élément qui la suit immédiatement. Les sections ci-dessous couvrent les fautes à l'origine de l'immense majorité de ces messages, chacune avec un court exemple fautif et sa correction.`,
    ],
    sections: [
      {
        heading: `Virgules en trop ou manquantes`,
        paragraphs: [
          `En JSON, la virgule sépare les éléments ; elle ne termine jamais une liste. JavaScript et de nombreux langages acceptent une virgule après le dernier élément, ce qui facilite les modifications, mais pas le JSON. L'erreur inverse, oublier la virgule entre deux éléments, est tout aussi fréquente quand on ajoute ou déplace des lignes à la main.`,
        ],
        list: [
          `Faux : {"nom": "Ada", "annee": 1815,}   Correct : {"nom": "Ada", "annee": 1815}`,
          `Faux : [1, 2, 3,]   Correct : [1, 2, 3]`,
          `Faux : {"a": 1 "b": 2}   Correct : {"a": 1, "b": 2}`,
        ],
      },
      {
        heading: `Guillemets : apostrophes, clés nues et guillemets typographiques`,
        paragraphs: [
          `Le JSON ne connaît qu'un seul délimiteur de chaîne : le guillemet droit double. Les apostrophes (guillemets simples) sont interdites, et chaque clé d'objet doit être une chaîne entre guillemets doubles, même s'il s'agit d'un simple mot. L'erreur est fréquente quand on copie un littéral d'objet JavaScript ou l'affichage d'un dictionnaire par la fonction print de Python, qui utilise des apostrophes.`,
          `Une variante plus sournoise vient des traitements de texte, des messageries et de certaines applications de notes, qui remplacent automatiquement les guillemets droits par des guillemets typographiques “ ” ou même « ». À l'écran, la différence est minime, mais ce sont d'autres caractères, et l'analyseur les refuse.`,
        ],
        list: [
          `Faux : {'nom': 'Ada'}   Correct : {"nom": "Ada"}`,
          `Faux : {nom: "Ada"}   Correct : {"nom": "Ada"}`,
          `Faux : {“nom”: “Ada”}   Correct : {"nom": "Ada"}`,
        ],
      },
      {
        heading: `Les commentaires sont interdits`,
        paragraphs: [
          `Le JSON standard ne prévoit aucune syntaxe de commentaire, ni // ni /* */. Certains outils les acceptent dans leurs propres fichiers de configuration, via des variantes comme JSONC ou JSON5, d'où l'impression qu'ils sont toujours permis. Un analyseur strict comme JSON.parse échoue pourtant dès qu'il en rencontre un.`,
          `Pour documenter une valeur au sein même des données, utilisez une clé ordinaire que votre programme ignore, ou placez l'explication dans une documentation séparée.`,
        ],
        list: [
          `Faux : {"port": 8080 // port par défaut}   Correct : {"port": 8080}`,
          `Variante : {"_commentaire": "8080 est le port par défaut", "port": 8080}`,
        ],
      },
      {
        heading: `Des valeurs qui n'existent pas en JSON : NaN, Infinity, undefined`,
        paragraphs: [
          `Les valeurs JSON se limitent aux chaînes, nombres, true, false, null, objets et tableaux. NaN, Infinity, -Infinity et undefined sont des notions JavaScript sans équivalent JSON : les écrire rend le document invalide. Le module json de Python produit NaN et Infinity par défaut, si bien que des fichiers générés ainsi peuvent échouer ailleurs.`,
          `Attention aussi au sens inverse : JSON.stringify ne signale aucune erreur sur ces valeurs, il convertit discrètement NaN et Infinity en null et supprime les propriétés valant undefined. Les nombres obéissent en outre à un format strict : pas de zéro en tête, pas de signe plus, pas d'hexadécimal.`,
        ],
        list: [
          `Faux : {"ratio": NaN}   Correct : {"ratio": null}`,
          `Faux : {"deuxiemePrenom": undefined}   Correct : {"deuxiemePrenom": null}, ou omettre la clé`,
          `Faux : {"code": 007}   Correct : {"code": 7}, ou {"code": "007"} si les zéros comptent`,
          `Faux : {"masque": 0xFF}   Correct : {"masque": 255}`,
        ],
      },
      {
        heading: `Caractères non échappés dans les chaînes`,
        paragraphs: [
          `À l'intérieur d'une chaîne, trois choses doivent être échappées par une barre oblique inverse : le guillemet double, la barre oblique inverse elle-même et les caractères de contrôle, dont le retour à la ligne et la tabulation. Une chaîne ne peut donc pas s'étendre sur plusieurs lignes du fichier : un saut de ligne s'y écrit \\n. L'erreur survient souvent quand on colle à la main un texte sur plusieurs lignes, un fragment HTML ou un chemin Windows dans une valeur JSON.`,
        ],
        list: [
          `Faux : {"citation": "Elle a dit "bonjour""}   Correct : {"citation": "Elle a dit \\"bonjour\\""}`,
          `Faux : une chaîne qui commence par "première ligne et se poursuit à la ligne suivante du fichier par deuxième ligne"   Correct : {"texte": "première ligne\\ndeuxième ligne"}`,
          `Faux : {"chemin": "C:\\Users\\Ada"}   Correct : {"chemin": "C:\\\\Users\\\\Ada"}, ou avec des barres obliques : "C:/Users/Ada"`,
          `Faux : une tabulation littérale dans une chaîne   Correct : \\t`,
        ],
      },
      {
        heading: `Les grands entiers qui perdent leur précision en JavaScript`,
        paragraphs: [
          `Ce piège n'est pas une erreur de syntaxe, et c'est ce qui le rend dangereux : le document est valide et s'analyse sans broncher, mais la valeur change. JavaScript stocke tous les nombres en virgule flottante sur 64 bits, ce qui ne permet de représenter exactement les entiers que jusqu'à 9007199254740991, la valeur de Number.MAX_SAFE_INTEGER. Au-delà, les entiers sont arrondis à la valeur représentable la plus proche.`,
          `Par exemple, JSON.parse appliqué à {"id": 9007199254740993} renvoie un objet dont l'id vaut 9007199254740992. Si cet id est une clé de base de données, un numéro de commande ou l'identifiant d'une publication, vous lisez ou modifiez le mauvais enregistrement sans la moindre erreur. Les identifiants sur 64 bits générés par les bases de données et les systèmes distribués dépassent souvent cette limite.`,
          `La solution habituelle consiste à transmettre ces valeurs sous forme de chaînes : {"id": "9007199254740993"}. De nombreuses API publiques le font déjà, parfois en proposant un champ texte à côté du champ numérique. D'autres langages, comme Python, ou Java avec les bons types, lisent ces entiers sans perte : le problème peut donc n'apparaître qu'une fois les données arrivées dans un navigateur ou un service Node.js.`,
        ],
      },
      {
        heading: `Localiser une erreur rapidement`,
        list: [
          `Lisez la position indiquée dans le message : rendez-vous à cette ligne et cette colonne, puis regardez juste avant. Une virgule ou un guillemet manquant est généralement détecté un élément plus loin.`,
          `Formatez d'abord le document. Sur une seule ligne de 50 000 caractères, une erreur est invisible ; une fois indentée, elle saute souvent aux yeux.`,
          `Vérifiez la fin des objets et des tableaux à la recherche de virgules finales, et chaque chaîne copiée-collée à la recherche de guillemets et de retours à la ligne.`,
          `Si un document semble perdre des valeurs après mise en forme, cherchez les clés en double : avec JSON.parse, la dernière occurrence l'emporte et la précédente disparaît.`,
          `Le formateur JSON de Toolvance valide votre document dans le navigateur, indique la ligne et la colonne de la première erreur, surligne la ligne fautive et signale les entiers supérieurs à 9007199254740991, sans envoyer vos données nulle part.`,
        ],
      },
    ],
    relatedTool: 'json-formatter',
  },
};
