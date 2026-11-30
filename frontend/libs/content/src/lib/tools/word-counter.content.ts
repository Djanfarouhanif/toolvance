import { Lang, ToolContent } from '../types';

export const wordCounterContent: Record<Lang, ToolContent> = {
  en: {
    title: `Word Counter`,
    metaTitle: `Word Counter: Words, Characters & Reading Time | Toolvance`,
    metaDescription: `Count words, characters, sentences and paragraphs as you type, with reading and speaking time estimates and top keywords. Runs entirely in your browser.`,
    tagline: `Paste or type your text to see words, characters, sentences, reading time and top keywords update live.`,
    sections: [
      {
        heading: `What this word counter does`,
        paragraphs: [
          `The counter analyses any text you paste or type and shows, in real time, the number of words, characters with spaces, characters without spaces, sentences, paragraphs and lines. It also estimates how long the text takes to read silently and to say out loud, and lists the words you use most often.`,
          `It is useful whenever a length limit or a time slot matters: a student checking an essay against a 1,500-word requirement, a marketer fitting a meta description into roughly 155 characters, a speaker turning a five-minute slot into a script, or a translator quoting a job by the word. It works the same for English, French and most other languages, including those written in non-Latin scripts.`,
        ],
      },
      {
        heading: `How to use it`,
        ordered: true,
        list: [
          `Click in the text area and type, or paste text copied from a document, an email or a web page.`,
          `Read the counters above or beside the text: they refresh after every keystroke, so you can trim or expand while watching the numbers.`,
          `Check the reading time and speaking time if you are preparing an article, a presentation or a video voice-over.`,
          `Look at the top keywords list to spot words you repeat too often, or to confirm that the main topic of the page actually appears in it.`,
          `Use the Copy button to copy the full text back to your clipboard once you are done editing, or Clear to start over with an empty box.`,
        ],
      },
      {
        heading: `Practical examples`,
        paragraphs: [
          `Different jobs call for different counters. Here is which number to look at depending on what you are writing.`,
        ],
        list: [
          `School or university assignments: most instructions are given in words, so watch the word count; some journals and grant forms count characters instead, so check which one the guidelines use.`,
          `Search snippets: meta descriptions and titles are judged on characters (with spaces), not words.`,
          `Social posts: X (formerly Twitter) limits standard posts to 280 characters, so the characters-with-spaces figure is the one that matters.`,
          `Talks and podcasts: the speaking time, based on 150 words per minute, tells you whether a script fits your slot before you rehearse it.`,
          `Editing for repetition: if the same word sits at the top of the keyword list with a high percentage, that is often a sign to vary your vocabulary.`,
          `Translation and copywriting quotes: word counts are the usual billing unit, and the paragraph count helps estimate layout work.`,
        ],
      },
      {
        heading: `How the counting works`,
        paragraphs: [
          `Deciding what counts as a word is harder than splitting on spaces. The tool relies on Intl.Segmenter, the Unicode-aware text segmentation built into modern browsers. It treats “l'été”, “don't” and “aujourd'hui” as single words, keeps hyphenated words such as “well-known” together, handles accented letters correctly and also segments scripts that do not use spaces in the same way as English. Numbers such as 2026 or 3.5 count as words. On older browsers without Intl.Segmenter, it falls back to a regular expression that matches runs of Unicode letters and digits.`,
          `Sentences are detected at full stops, exclamation marks, question marks and ellipses, again using Intl.Segmenter's sentence mode when it is available. Paragraphs are blocks of text separated by at least one blank line, while lines are counted at every line break.`,
          `Reading time assumes 230 words per minute, a typical pace for adults reading ordinary prose silently. Speaking time assumes 150 words per minute, a comfortable pace for a presentation. Both are simple divisions of the word count, so they are estimates rather than measurements.`,
          `The keyword list counts every word of three letters or more, ignores common English and French stop words (such as “the”, “and”, “les” or “pour”), and shows the most frequent ones with their number of occurrences and their share of the total word count.`,
        ],
      },
      {
        heading: `Your text stays on your device`,
        paragraphs: [
          `All the analysis runs in JavaScript inside your browser tab. The text you type or paste is never uploaded to a server, never logged and not saved anywhere: if you close or reload the page, it is gone. That makes the tool suitable for unpublished manuscripts, confidential reports or client documents. If you need to keep your text, copy it somewhere safe before leaving the page.`,
        ],
      },
      {
        heading: `Limits and tips`,
        list: [
          `Abbreviations containing a full stop, such as “e.g.”, “etc.” or “M. Dupont”, can be read as the end of a sentence and slightly inflate the sentence count.`,
          `Reading and speaking times are averages: technical content is read more slowly, and a speech with pauses or slides will run longer than the estimate.`,
          `Word processors may count differently, for example by treating a hyphenated word or a number with spaces as two words. If an official limit applies, check with the tool your institution or publisher uses.`,
          `Text pasted from a PDF often contains hard line breaks in the middle of sentences, which raises the line count without changing the word count.`,
          `Keyword percentages are a writing aid, not a ranking formula: there is no ideal keyword density to aim for.`,
        ],
      },
    ],
    faq: [
      {
        q: `Does the word counter save or send my text?`,
        a: `No. Everything is computed in your browser. The text is not transmitted to any server and is not stored, so it disappears when you close or refresh the page.`,
      },
      {
        q: `Are words with apostrophes or hyphens counted as one word?`,
        a: `Yes. Thanks to Unicode-aware segmentation, contractions such as “don't”, elisions such as “l'été” and hyphenated words such as “twenty-one” are each counted as a single word.`,
      },
      {
        q: `Do numbers count as words?`,
        a: `Yes. A number such as 42 or 2026 is counted as one word, which matches how most word processors and editorial guidelines count.`,
      },
      {
        q: `Why is the sentence count slightly off?`,
        a: `Sentences are split at full stops, exclamation marks, question marks and ellipses. Abbreviations like “e.g.” or titles like “M.” contain a full stop and may be interpreted as a sentence boundary.`,
      },
      {
        q: `How is the reading time calculated?`,
        a: `The word count is divided by 230 words per minute for reading time and by 150 words per minute for speaking time. These are typical averages, so your own pace may differ.`,
      },
      {
        q: `What is the difference between characters with and without spaces?`,
        a: `Characters with spaces counts every character, including spaces and line breaks. Characters without spaces leaves all whitespace out. Social networks and meta tags generally use the first figure; some publishers and translators use the second.`,
      },
      {
        q: `Which words are excluded from the top keywords?`,
        a: `Words shorter than three letters and common English and French stop words such as articles, pronouns and conjunctions are ignored, so the list highlights the words that actually carry meaning.`,
      },
      {
        q: `Does it work with languages other than English and French?`,
        a: `Word, character and sentence counting relies on Unicode segmentation and works for most languages, including non-Latin scripts. The stop-word filter for keywords only covers English and French.`,
      },
    ],
  },
  fr: {
    title: `Compteur de mots`,
    metaTitle: `Compteur de mots, caractères et temps de lecture | Toolvance`,
    metaDescription: `Comptez mots, caractères, phrases et paragraphes en direct, avec temps de lecture, temps de parole et mots-clés principaux. Tout reste dans le navigateur.`,
    tagline: `Collez ou saisissez votre texte : mots, caractères, phrases, temps de lecture et mots-clés s'affichent en direct.`,
    sections: [
      {
        heading: `À quoi sert ce compteur de mots`,
        paragraphs: [
          `L'outil analyse le texte que vous collez ou tapez et affiche en temps réel le nombre de mots, de caractères avec et sans espaces, de phrases, de paragraphes et de lignes. Il estime aussi le temps nécessaire pour le lire en silence ou le prononcer à voix haute, et dresse la liste des mots que vous employez le plus.`,
          `Il rend service dès qu'une longueur ou une durée est imposée : un étudiant qui doit rendre une dissertation de 1 500 mots, un rédacteur web qui doit tenir une meta description en 155 caractères environ, un orateur qui prépare une intervention de cinq minutes, ou un traducteur qui établit un devis au mot. Il fonctionne de la même façon en français, en anglais et dans la plupart des autres langues, y compris celles qui n'utilisent pas l'alphabet latin.`,
        ],
      },
      {
        heading: `Mode d'emploi`,
        ordered: true,
        list: [
          `Cliquez dans la zone de texte, puis tapez ou collez un passage copié depuis un document, un e-mail ou une page web.`,
          `Consultez les compteurs : ils se mettent à jour à chaque frappe, ce qui permet de couper ou d'étoffer le texte en surveillant les chiffres.`,
          `Repérez le temps de lecture et le temps de parole si vous préparez un article, une présentation orale ou une voix off.`,
          `Parcourez la liste des mots-clés principaux pour détecter les répétitions ou vérifier que le sujet principal apparaît bien dans le texte.`,
          `Cliquez sur Copier pour récupérer le texte final dans le presse-papiers, ou sur Effacer pour repartir d'une zone vide.`,
        ],
      },
      {
        heading: `Quel chiffre regarder selon votre besoin`,
        paragraphs: [
          `Chaque type d'écrit se mesure à sa manière. Voici le compteur à privilégier selon la situation.`,
        ],
        list: [
          `Devoirs, mémoires et dossiers : les consignes sont souvent exprimées en mots, mais certaines revues et candidatures comptent en caractères, espaces comprises ou non ; vérifiez l'unité demandée.`,
          `Référencement : les balises title et les meta descriptions se mesurent en caractères espaces comprises, pas en mots.`,
          `Réseaux sociaux : X (ex-Twitter) limite les publications standard à 280 caractères, c'est donc le total avec espaces qui compte.`,
          `Discours, podcasts et vidéos : le temps de parole, calculé sur 150 mots par minute, indique si votre texte tient dans le créneau avant même la première répétition.`,
          `Relecture : un mot qui trône en tête des mots-clés avec un pourcentage élevé signale souvent une répétition à corriger.`,
          `Traduction et rédaction : le mot reste l'unité de facturation la plus courante, et le nombre de paragraphes aide à anticiper la mise en page.`,
        ],
      },
      {
        heading: `Comment le comptage fonctionne`,
        paragraphs: [
          `Définir ce qu'est un mot demande plus que de couper aux espaces. L'outil s'appuie sur Intl.Segmenter, la segmentation de texte conforme à Unicode intégrée aux navigateurs récents. Ainsi, « l'été », « aujourd'hui » ou « don't » comptent pour un seul mot, les mots composés comme « porte-monnaie » restent groupés, les lettres accentuées sont correctement reconnues et les écritures qui ne séparent pas les mots par des espaces à la manière du français sont également prises en charge. Les nombres, comme 2026 ou 3,5, comptent comme des mots. Sur un navigateur ancien dépourvu d'Intl.Segmenter, l'outil se rabat sur une expression régulière qui repère les suites de lettres et de chiffres Unicode.`,
          `Les phrases sont découpées au point, au point d'exclamation, au point d'interrogation et aux points de suspension, là encore via le mode « phrase » d'Intl.Segmenter lorsqu'il est disponible. Un paragraphe est un bloc séparé des autres par au moins une ligne vide ; une ligne est comptée à chaque retour à la ligne.`,
          `Le temps de lecture repose sur 230 mots par minute, un rythme courant pour un adulte qui lit un texte ordinaire en silence. Le temps de parole repose sur 150 mots par minute, un débit confortable pour une présentation. Il s'agit de simples divisions du nombre de mots : ce sont des estimations, pas des mesures.`,
          `La liste des mots-clés prend en compte les mots d'au moins trois lettres, écarte les mots vides courants du français et de l'anglais (« les », « pour », « the », « and »…) et affiche les plus fréquents avec leur nombre d'occurrences et leur part dans le total.`,
        ],
      },
      {
        heading: `Votre texte ne quitte pas votre appareil`,
        paragraphs: [
          `Toute l'analyse est exécutée en JavaScript dans l'onglet de votre navigateur. Le texte saisi ou collé n'est jamais envoyé à un serveur, ni journalisé, ni enregistré : si vous fermez ou rechargez la page, il disparaît. Vous pouvez donc y coller un manuscrit inédit, un rapport confidentiel ou un document client. Pensez simplement à copier votre texte ailleurs avant de quitter la page si vous souhaitez le conserver.`,
        ],
      },
      {
        heading: `Limites et conseils`,
        list: [
          `Les abréviations qui contiennent un point, comme « M. Dupont », « etc. » ou « p. ex. », peuvent être prises pour une fin de phrase et gonfler légèrement le nombre de phrases.`,
          `Les temps de lecture et de parole sont des moyennes : un texte technique se lit plus lentement, et un exposé ponctué de pauses ou de diapositives durera plus longtemps que prévu.`,
          `Les traitements de texte ne comptent pas tous de la même manière, par exemple pour les mots composés ou les nombres écrits avec des espaces. Si une limite officielle s'applique, vérifiez avec l'outil utilisé par votre établissement ou votre éditeur.`,
          `Un texte copié depuis un PDF contient souvent des retours à la ligne au milieu des phrases : le nombre de lignes augmente, mais pas celui des mots.`,
          `Les pourcentages de mots-clés aident à la relecture ; il n'existe pas de « densité idéale » à viser pour le référencement.`,
        ],
      },
    ],
    faq: [
      {
        q: `Le compteur enregistre-t-il ou envoie-t-il mon texte ?`,
        a: `Non. Tous les calculs sont faits dans votre navigateur. Le texte n'est transmis à aucun serveur et n'est pas conservé : il disparaît dès que vous fermez ou actualisez la page.`,
      },
      {
        q: `Les mots avec apostrophe ou trait d'union comptent-ils pour un seul mot ?`,
        a: `Oui. Grâce à la segmentation Unicode, les élisions comme « l'été » ou « qu'il », les mots composés comme « arc-en-ciel » et les contractions anglaises comme « don't » comptent chacun pour un mot.`,
      },
      {
        q: `Les nombres sont-ils comptés comme des mots ?`,
        a: `Oui. Un nombre comme 42 ou 2026 compte pour un mot, ce qui correspond à l'usage de la plupart des traitements de texte et des consignes éditoriales.`,
      },
      {
        q: `Pourquoi le nombre de phrases est-il parfois approximatif ?`,
        a: `Les phrases sont découpées aux points, points d'exclamation, points d'interrogation et points de suspension. Une abréviation comme « M. » ou « etc. » contient un point et peut être interprétée comme une fin de phrase.`,
      },
      {
        q: `Comment le temps de lecture est-il calculé ?`,
        a: `Le nombre de mots est divisé par 230 mots par minute pour la lecture et par 150 mots par minute pour la parole. Ce sont des moyennes courantes ; votre propre rythme peut être différent.`,
      },
      {
        q: `Quelle différence entre caractères avec et sans espaces ?`,
        a: `Le total avec espaces inclut tous les caractères, espaces et retours à la ligne compris. Le total sans espaces les exclut. Les réseaux sociaux et les balises méta utilisent le premier ; certains éditeurs et traducteurs facturent au second.`,
      },
      {
        q: `Quels mots sont exclus des mots-clés principaux ?`,
        a: `Les mots de moins de trois lettres et les mots vides fréquents du français et de l'anglais (articles, pronoms, conjonctions…) sont ignorés, afin de faire ressortir les mots porteurs de sens.`,
      },
      {
        q: `L'outil fonctionne-t-il avec d'autres langues ?`,
        a: `Le comptage des mots, des caractères et des phrases repose sur la segmentation Unicode et fonctionne pour la plupart des langues, y compris les alphabets non latins. Le filtre des mots vides ne couvre en revanche que le français et l'anglais.`,
      },
    ],
  },
};
