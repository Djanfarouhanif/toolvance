import { GuideContent, Lang } from '../types';

export const jsonErrorsGuide: Record<Lang, GuideContent> = {
  en: {
    slug: `common-json-syntax-errors`,
    title: `Common JSON Syntax Errors: What Each Error Message Means and How to Fix It`,
    metaTitle: `JSON Error Messages Explained, With Fixes | Toolvance`,
    metaDescription: `Unexpected token, unexpected end of JSON input, Expecting value line 1 column 1: what each JSON error message means in Chrome, Firefox and Python, and the fix.`,
    publishedAt: `2026-11-30`,
    summary: `A practical tour of the JSON mistakes that break parsers most often, with a wrong and a corrected version of each, plus the silent big-integer trap in JavaScript.`,
    intro: [
      `JSON looks like JavaScript, and that resemblance causes most of its errors. Many habits that are perfectly fine in JavaScript, Python or YAML are forbidden in JSON, whose grammar is deliberately tiny and strict. A single stray comma is enough for a parser to reject the whole document.`,
      `Error messages differ from one parser to another, and browsers often word them vaguely, such as “Unexpected token” or “Expected double-quoted property name”, along with a position. The position usually points at, or just after, the real mistake. The first sections below list the exact messages of Chrome, Node.js, Firefox and Python, so you can find yours with Ctrl+F; the next ones cover the mistakes behind them, each with a short wrong and right example.`,
    ],
    sections: [
      {
        heading: `Unexpected token '<', "<!DOCTYPE "... is not valid JSON`,
        paragraphs: [
          `This Chrome and Node.js message means your code received an HTML page instead of JSON. The < is the start of <!DOCTYPE html> or <html>. It almost never comes from the JSON itself: the server answered with an error page, a login page or your app's index.html, usually because the URL is wrong, the API route does not exist, the session has expired or a proxy intercepted the request.`,
          `Open the URL in a new tab or check the Network tab of the developer tools to see what the server actually sent, and check the status code and the Content-Type header before calling response.json(). Older Chrome versions word it Unexpected token < in JSON at position 0.`,
        ],
      },
      {
        heading: `JSON.parse: unexpected character at line 1 column 1 of the JSON data`,
        paragraphs: [
          `This is Firefox's wording, and Python's json module says Expecting value: line 1 column 1 (char 0). Both mean the parser failed on the very first character, so the text is not JSON at all: an HTML page, an empty string, plain text such as an error message, or the word undefined.`,
          `Log the raw text before parsing it. If it starts with <, see the previous section; if it is empty, see the next one. An invisible byte order mark (BOM) at the start of a file saved by some Windows editors causes the same error: save the file as UTF-8 without BOM, or in Python open it with encoding="utf-8-sig", as the message Unexpected UTF-8 BOM suggests.`,
        ],
      },
      {
        heading: `Unexpected end of JSON input: empty or truncated JSON`,
        paragraphs: [
          `The parser reached the end of the text while it still expected something: a closing brace, a closing bracket or a value. The most common cause is an empty response, for example a 204 No Content or an error with no body, passed to response.json() or JSON.parse(""). The other cause is a document cut short: a download interrupted, a log line truncated, or a closing } forgotten at the end of a file.`,
          `Firefox says JSON.parse: unexpected end of data. Check that the response has a body before parsing it, and count the opening and closing braces and brackets of the document.`,
        ],
      },
      {
        heading: `Expected double-quoted property name in JSON at position N`,
        paragraphs: [
          `Chrome and Node.js expected a key in double quotes and found something else. It is almost always a trailing comma before a closing brace, such as {"a": 1,}, a key in single quotes, or a key without quotes. Firefox says JSON.parse: expected property name or '}', and Python says Expecting property name enclosed in double quotes, or since Python 3.13 Illegal trailing comma before end of object when a trailing comma is the cause.`,
          `The position points at the character just after the mistake. The fixes are in the sections on commas and on quotes below.`,
        ],
      },
      {
        heading: `Expected ',' or '}' after property value in JSON`,
        paragraphs: [
          `A comma is missing between two items, or a string is broken by an unescaped double quote. In {"a": 1 "b": 2}, the parser finishes reading 1 and then meets "b" where it expected a comma. In an array, the message reads Expected ',' or ']' after array element. Python says Expecting ',' delimiter.`,
          `Look at the end of the line before the reported position: a comma is usually missing there, or a quote inside the previous string needs a backslash.`,
        ],
      },
      {
        heading: `Bad control character in string literal in JSON`,
        paragraphs: [
          `A string contains a real line break, tab or other control character instead of its escaped form. JSON strings must stay on one line: a line break inside a string is written \\n and a tab \\t. Python says Invalid control character at, and both messages match what the JSON standard, RFC 8259, requires.`,
          `This happens when multi-line text is pasted into a value by hand, or when a program builds JSON by joining strings instead of using a serializer such as JSON.stringify or json.dumps, which escape these characters for you.`,
        ],
      },
      {
        heading: `Unexpected non-whitespace character after JSON at position N`,
        paragraphs: [
          `The parser read one complete JSON value and then found more text after it. Common causes: two objects one after the other, such as {} {}, a file in JSON Lines format with one object per line read as a single document, or a stray character left after the final brace. Python says Extra data.`,
          `Wrap several objects in an array, [{...}, {...}], or read a JSON Lines file line by line and parse each line separately.`,
        ],
      },
      {
        heading: `"[object Object]" is not valid JSON, and "undefined" is not valid JSON`,
        paragraphs: [
          `Here the text is not the problem: JSON.parse received something that was not a string. Given an object, JavaScript first converts it to the text [object Object], which is not JSON. Given undefined, it parses the word undefined. Older versions say Unexpected token o in JSON at position 1 and Unexpected token u in JSON at position 0.`,
          `The data is often already parsed: fetch's response.json(), axios and many libraries return an object, so parsing it again fails. Remove the extra JSON.parse, or check that the value you read from localStorage or a variable actually exists before parsing it.`,
        ],
      },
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
    title: `Erreurs de syntaxe JSON : ce que veut dire chaque message d'erreur et comment le corriger`,
    metaTitle: `Messages d'erreur JSON expliqués et corrigés | Toolvance`,
    metaDescription: `Unexpected token, Unexpected end of JSON input, Expecting value line 1 column 1 : le sens de chaque erreur JSON dans Chrome, Firefox et Python, et la solution.`,
    publishedAt: `2026-11-30`,
    summary: `Un tour d'horizon des erreurs qui font le plus souvent échouer l'analyse d'un JSON, avec pour chacune une version fautive et une version corrigée, sans oublier le piège silencieux des grands entiers en JavaScript.`,
    intro: [
      `Le JSON ressemble à du JavaScript, et cette ressemblance est à l'origine de la plupart des erreurs. Bien des habitudes parfaitement valables en JavaScript, en Python ou en YAML sont interdites en JSON, dont la grammaire est volontairement minuscule et stricte. Une seule virgule mal placée suffit à faire rejeter tout le document.`,
      `Les messages d'erreur varient d'un analyseur à l'autre, et les navigateurs restent souvent évasifs, du type « Unexpected token » ou « Expected double-quoted property name », accompagnés d'une position. Celle-ci désigne en général l'erreur elle-même ou l'élément qui la suit immédiatement. Les premières sections ci-dessous reprennent les messages exacts de Chrome, Node.js, Firefox et Python, pour retrouver le vôtre avec Ctrl+F ; les suivantes couvrent les fautes qui les provoquent, chacune avec un court exemple fautif et sa correction.`,
    ],
    sections: [
      {
        heading: `Unexpected token '<', "<!DOCTYPE "... is not valid JSON`,
        paragraphs: [
          `Ce message de Chrome et de Node.js signifie que votre code a reçu une page HTML au lieu de JSON. Le < est le début de <!DOCTYPE html> ou de <html>. Il ne vient presque jamais du JSON lui-même : le serveur a répondu par une page d'erreur, une page de connexion ou le fichier index.html de votre application, en général parce que l'URL est fausse, que la route de l'API n'existe pas, que la session a expiré ou qu'un proxy a intercepté la requête.`,
          `Ouvrez l'URL dans un nouvel onglet ou regardez l'onglet Réseau des outils de développement pour voir ce que le serveur a vraiment envoyé, et vérifiez le code de statut et l'en-tête Content-Type avant d'appeler response.json(). Les anciennes versions de Chrome écrivent Unexpected token < in JSON at position 0.`,
        ],
      },
      {
        heading: `JSON.parse: unexpected character at line 1 column 1 of the JSON data`,
        paragraphs: [
          `C'est la formulation de Firefox ; le module json de Python dit Expecting value: line 1 column 1 (char 0). Les deux signifient que l'analyse a échoué dès le premier caractère : le texte n'est pas du JSON du tout. Il s'agit d'une page HTML, d'une chaîne vide, d'un texte brut comme un message d'erreur, ou du mot undefined.`,
          `Affichez le texte brut avant de l'analyser. S'il commence par <, voyez la section précédente ; s'il est vide, la suivante. Une marque d'ordre des octets (BOM) invisible au début d'un fichier enregistré par certains éditeurs Windows provoque la même erreur : enregistrez le fichier en UTF-8 sans BOM, ou en Python ouvrez-le avec encoding="utf-8-sig", comme le suggère le message Unexpected UTF-8 BOM.`,
        ],
      },
      {
        heading: `Unexpected end of JSON input : JSON vide ou tronqué`,
        paragraphs: [
          `L'analyseur a atteint la fin du texte alors qu'il attendait encore quelque chose : une accolade fermante, un crochet fermant ou une valeur. La cause la plus fréquente est une réponse vide, par exemple un 204 No Content ou une erreur sans contenu, passée à response.json() ou à JSON.parse(""). L'autre cause est un document coupé : téléchargement interrompu, ligne de journal tronquée, ou accolade } oubliée à la fin d'un fichier.`,
          `Firefox écrit JSON.parse: unexpected end of data. Vérifiez que la réponse a un contenu avant de l'analyser, et comptez les accolades et crochets ouvrants et fermants du document.`,
        ],
      },
      {
        heading: `Expected double-quoted property name in JSON at position N`,
        paragraphs: [
          `Chrome et Node.js attendaient une clé entre guillemets doubles et ont trouvé autre chose. C'est presque toujours une virgule en trop avant une accolade fermante, comme {"a": 1,}, une clé entre apostrophes ou une clé sans guillemets. Firefox écrit JSON.parse: expected property name or '}', et Python Expecting property name enclosed in double quotes, ou depuis Python 3.13 Illegal trailing comma before end of object quand la cause est une virgule en trop.`,
          `La position désigne le caractère qui suit juste l'erreur. Les corrections se trouvent dans les sections sur les virgules et sur les guillemets, plus bas.`,
        ],
      },
      {
        heading: `Expected ',' or '}' after property value in JSON`,
        paragraphs: [
          `Il manque une virgule entre deux éléments, ou une chaîne est coupée par un guillemet double non échappé. Dans {"a": 1 "b": 2}, l'analyseur lit 1 puis rencontre "b" là où il attendait une virgule. Dans un tableau, le message devient Expected ',' or ']' after array element. Python écrit Expecting ',' delimiter.`,
          `Regardez la fin de la ligne avant la position indiquée : il y manque généralement une virgule, ou un guillemet de la chaîne précédente doit être précédé d'une barre oblique inverse.`,
        ],
      },
      {
        heading: `Bad control character in string literal in JSON`,
        paragraphs: [
          `Une chaîne contient un vrai retour à la ligne, une tabulation ou un autre caractère de contrôle au lieu de sa forme échappée. Une chaîne JSON doit tenir sur une ligne : un saut de ligne s'y écrit \\n et une tabulation \\t. Python écrit Invalid control character at, et les deux messages correspondent à ce qu'exige la norme JSON, la RFC 8259.`,
          `Cela arrive quand on colle à la main un texte sur plusieurs lignes dans une valeur, ou quand un programme construit le JSON en assemblant des chaînes au lieu d'utiliser un sérialiseur comme JSON.stringify ou json.dumps, qui échappent ces caractères pour vous.`,
        ],
      },
      {
        heading: `Unexpected non-whitespace character after JSON at position N`,
        paragraphs: [
          `L'analyseur a lu une valeur JSON complète, puis a trouvé du texte après. Causes fréquentes : deux objets à la suite, comme {} {}, un fichier au format JSON Lines, avec un objet par ligne, lu comme un seul document, ou un caractère oublié après l'accolade finale. Python écrit Extra data.`,
          `Placez plusieurs objets dans un tableau, [{...}, {...}], ou lisez un fichier JSON Lines ligne par ligne en analysant chaque ligne séparément.`,
        ],
      },
      {
        heading: `"[object Object]" is not valid JSON, et "undefined" is not valid JSON`,
        paragraphs: [
          `Ici, ce n'est pas le texte qui pose problème : JSON.parse a reçu autre chose qu'une chaîne. Avec un objet, JavaScript le convertit d'abord en texte [object Object], qui n'est pas du JSON. Avec undefined, il analyse le mot undefined. Les anciennes versions écrivent Unexpected token o in JSON at position 1 et Unexpected token u in JSON at position 0.`,
          `Les données sont souvent déjà analysées : response.json() de fetch, axios et de nombreuses bibliothèques renvoient un objet, et l'analyser une seconde fois échoue. Supprimez le JSON.parse en trop, ou vérifiez que la valeur lue dans localStorage ou dans une variable existe bien avant de l'analyser.`,
        ],
      },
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
