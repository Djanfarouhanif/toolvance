import { GuideContent, Lang } from '../types';

export const wordCountGuide: Record<Lang, GuideContent> = {
  en: {
    slug: `how-many-words-should-you-write`,
    title: `How Many Words Should You Write? Length Guidelines for Common Formats`,
    metaTitle: `How Many Words Should You Write? Length Guide | Toolvance`,
    metaDescription: `Typical lengths for meta titles, meta descriptions, social posts, essays, blog posts and speeches, with the hard limits that apply and how to measure them.`,
    publishedAt: `2026-11-30`,
    summary: `Practical length ranges for search snippets, social posts, essays, articles and speeches, separating real platform limits from conventions.`,
    intro: [
      `“How long should it be?” is one of the first questions people ask before writing anything. Sometimes the answer is a hard limit: a platform cuts your text off or refuses it. Much more often, it is a convention, a range that tends to work well for readers but that you can break when you have a good reason.`,
      `This guide goes through the formats people most often measure, says whether the number is a limit or a guideline, and which unit to count: words, or characters. When in doubt, the rule that always wins is the one written in your brief, assignment or style guide.`,
    ],
    sections: [
      {
        heading: `Words or characters: count the right thing`,
        paragraphs: [
          `Before aiming for a number, check its unit. Platforms and technical fields almost always count characters, because they deal with screen space and storage. Teachers, editors and publishers usually count words, because they deal with reading effort.`,
          `Characters can be counted with or without spaces. Social networks and search engines include spaces; some publishers, translators and academic forms exclude them. On average, an English word plus its following space is about six characters long, and French words run slightly longer, so a 1,000-word text is very roughly 6,000 characters with spaces. Use that only as a rough conversion, never to check a strict limit. The safest habit is to measure in the exact unit you were given, rather than converting from the other one.`,
        ],
      },
      {
        heading: `Search results: meta titles and descriptions`,
        paragraphs: [
          `Search engines do not publish a fixed character limit for titles or descriptions. Google, for example, truncates them according to the pixel width available on the results page, which varies with the device and the letters used: a title full of W and M runs out of room sooner than one full of i and l.`,
        ],
        list: [
          `Title tag: a common guideline is 50 to 60 characters. Put the most important words first so they survive any truncation.`,
          `Meta description: a common guideline is around 120 to 160 characters. Shorter descriptions are fine if they say everything that matters.`,
          `Both are suggestions, not ranking rules. Search engines may rewrite the snippet anyway if they find a passage of the page that better matches the query.`,
        ],
      },
      {
        heading: `Social posts and short messages`,
        paragraphs: [
          `Here the numbers are often genuine limits enforced by the platform, measured in characters including spaces.`,
        ],
        list: [
          `X (formerly Twitter): 280 characters for standard accounts. Links are counted as a fixed length whatever their real length, and some characters, such as emoji, count double.`,
          `LinkedIn posts: up to 3,000 characters. The feed only shows the first few lines before a “see more” link, so the opening sentence carries most of the weight.`,
          `Instagram captions: up to 2,200 characters, with the same truncation in the feed.`,
          `SMS: one message segment holds 160 characters when only basic characters are used. Some accented or special characters switch the message to Unicode encoding, where a segment holds only 70 characters, so a long text is split into several billed segments.`,
        ],
      },
      {
        heading: `Essays and academic writing`,
        paragraphs: [
          `Academic lengths are set by whoever asks for the work, so the assignment always takes precedence over any general advice. Some limits are strict: the Common App personal essay used for many US university applications is capped at 650 words. Many instructors and journals also tolerate a small margin around the target, often 10 percent, but check before relying on it, because others treat the number as a firm ceiling.`,
          `As rough orders of magnitude: a short school essay is commonly 500 to 1,000 words, an abstract 150 to 300 words, and a university coursework essay anywhere from 1,500 to 3,000 words. Find out whether references, footnotes, tables and the bibliography count towards the total; rules differ widely between institutions.`,
        ],
      },
      {
        heading: `Blog posts and articles`,
        paragraphs: [
          `There is no ideal length for a blog post. A search engine does not reward words for their own sake: it tries to show the page that answers the question best. A clear definition may need 300 words; a complete tutorial may need 3,000.`,
        ],
        list: [
          `Short news or announcements: often 300 to 600 words.`,
          `Opinion pieces and typical blog articles: often 800 to 1,500 words.`,
          `In-depth guides and tutorials: often 1,500 to 3,000 words or more, ideally broken up with headings, lists and examples.`,
          `A useful test: if you can remove a paragraph without the reader losing anything, remove it. Length that comes from padding hurts readers more than it helps rankings.`,
        ],
      },
      {
        heading: `Speeches, presentations and voice-overs`,
        paragraphs: [
          `For anything spoken, time is the real limit, and word count is how you convert it. Many speakers talk at roughly 120 to 160 words per minute; 150 words per minute is a common planning figure for a clear, unhurried delivery. A five-minute talk therefore needs about 650 to 750 words, a ten-minute talk around 1,300 to 1,500.`,
          `Leave margin: pauses, audience reactions and slide changes add time, and nervous speakers either rush or slow down. Reading the script aloud once with a timer is far more reliable than any formula. For silent reading, a figure of 200 to 250 words per minute is often used to estimate reading time, which is why a 1,500-word article is usually labelled as a six or seven minute read.`,
          `The Toolvance word counter shows both estimates as you write, using 230 words per minute for reading and 150 for speaking, along with characters with and without spaces, so you can check a draft against any of the targets above in one place.`,
        ],
      },
    ],
    relatedTool: 'word-counter',
  },
  fr: {
    slug: `combien-de-mots-ecrire`,
    title: `Combien de mots écrire ? Repères de longueur pour les formats courants`,
    metaTitle: `Combien de mots écrire ? Repères de longueur | Toolvance`,
    metaDescription: `Longueurs usuelles des balises title, meta descriptions, publications, devoirs, articles de blog et discours, avec les vraies limites et l'unité à compter.`,
    publishedAt: `2026-11-30`,
    summary: `Des repères concrets de longueur pour les résultats de recherche, les réseaux sociaux, les devoirs, les articles et les discours, en distinguant limites réelles et simples usages.`,
    intro: [
      `« Ça doit faire combien ? » C'est souvent la première question avant d'écrire quoi que ce soit. Parfois, la réponse est une limite stricte : la plateforme coupe ou refuse votre texte. Bien plus souvent, il s'agit d'un usage, une fourchette qui convient généralement aux lecteurs mais dont on peut s'écarter avec une bonne raison.`,
      `Ce guide passe en revue les formats que l'on mesure le plus souvent, précise s'il s'agit d'une limite ou d'une recommandation, et quelle unité compter : les mots ou les caractères. En cas de doute, la règle qui prime est toujours celle de votre cahier des charges, de votre consigne ou de votre charte éditoriale.`,
    ],
    sections: [
      {
        heading: `Mots ou caractères : compter la bonne unité`,
        paragraphs: [
          `Avant de viser un chiffre, vérifiez son unité. Les plateformes et les outils techniques comptent presque toujours en caractères, car ils raisonnent en place à l'écran et en stockage. Les enseignants, éditeurs et rédacteurs en chef comptent plutôt en mots, car ils raisonnent en effort de lecture.`,
          `Les caractères se comptent espaces comprises ou non. Les réseaux sociaux et les moteurs de recherche incluent les espaces ; certains éditeurs, traducteurs et formulaires universitaires les excluent. En français, un mot suivi de son espace représente en moyenne un peu plus de six caractères : un texte de 1 000 mots fait donc grossièrement 6 000 à 6 500 caractères espaces comprises. Cette conversion ne sert qu'à se faire une idée, jamais à vérifier une limite stricte.`,
        ],
      },
      {
        heading: `Résultats de recherche : balise title et meta description`,
        paragraphs: [
          `Les moteurs de recherche ne publient pas de limite fixe en caractères. Google, par exemple, tronque les titres et descriptions selon la largeur en pixels disponible sur la page de résultats, qui dépend de l'appareil et des lettres employées : un titre rempli de M et de W manque de place plus vite qu'un titre plein de i et de l.`,
        ],
        list: [
          `Balise title : on recommande couramment 50 à 60 caractères. Placez les mots importants en tête pour qu'ils restent visibles en cas de coupure.`,
          `Meta description : on recommande couramment 120 à 160 caractères environ. Une description plus courte convient très bien si elle dit l'essentiel.`,
          `Ce sont des repères, pas des critères de classement. Le moteur peut de toute façon réécrire l'extrait s'il trouve dans la page un passage plus proche de la requête.`,
        ],
      },
      {
        heading: `Réseaux sociaux et messages courts`,
        paragraphs: [
          `Ici, les chiffres sont souvent de vraies limites imposées par la plateforme, comptées en caractères espaces comprises.`,
        ],
        list: [
          `X (ex-Twitter) : 280 caractères pour les comptes standard. Un lien compte pour une longueur fixe quelle que soit sa taille réelle, et certains caractères, comme les emojis, comptent double.`,
          `Publications LinkedIn : jusqu'à 3 000 caractères. Le fil n'affiche que les premières lignes avant le lien « voir plus », la phrase d'ouverture fait donc l'essentiel du travail.`,
          `Légendes Instagram : jusqu'à 2 200 caractères, avec la même coupure dans le fil.`,
          `SMS : un segment contient 160 caractères tant que le message n'utilise que l'alphabet de base. Certains caractères accentués ou spéciaux font basculer le message en encodage Unicode, où un segment ne contient plus que 70 caractères : un texte long est alors découpé en plusieurs segments facturés.`,
        ],
      },
      {
        heading: `Devoirs, dissertations et écrits universitaires`,
        paragraphs: [
          `Dans le monde académique, la longueur est fixée par celui qui commande le travail : la consigne l'emporte toujours sur les conseils généraux. En France, elle est d'ailleurs souvent exprimée en pages ou en caractères espaces comprises plutôt qu'en mots, notamment pour les mémoires et les articles de revue. Certaines limites sont strictes, d'autres admettent une marge d'environ 10 %, mais renseignez-vous avant de compter dessus.`,
          `À titre d'ordre de grandeur : un résumé d'article fait souvent 150 à 300 mots, une copie de lycée ou un court essai 500 à 1 000 mots, et un devoir universitaire de 1 500 à 3 000 mots. Demandez aussi si les notes de bas de page, les tableaux, les annexes et la bibliographie entrent dans le total : les règles varient beaucoup d'un établissement à l'autre.`,
        ],
      },
      {
        heading: `Articles de blog et contenus web`,
        paragraphs: [
          `Il n'existe pas de longueur idéale pour un article de blog. Un moteur de recherche ne récompense pas les mots pour eux-mêmes : il cherche la page qui répond le mieux à la question. Une définition claire peut tenir en 300 mots, un tutoriel complet en demander 3 000.`,
        ],
        list: [
          `Brèves et annonces : souvent 300 à 600 mots.`,
          `Billets d'opinion et articles de blog classiques : souvent 800 à 1 500 mots.`,
          `Guides de fond et tutoriels : souvent 1 500 à 3 000 mots ou plus, de préférence aérés par des intertitres, des listes et des exemples.`,
          `Un test simple : si vous pouvez supprimer un paragraphe sans que le lecteur y perde, supprimez-le. Le remplissage nuit davantage aux lecteurs qu'il n'aide le référencement.`,
        ],
      },
      {
        heading: `Discours, présentations et voix off`,
        paragraphs: [
          `À l'oral, c'est le temps qui fait office de limite, et le nombre de mots sert à le convertir. Beaucoup d'orateurs parlent entre 120 et 160 mots par minute ; 150 mots par minute est un repère courant pour un débit clair et posé. Une intervention de cinq minutes demande donc environ 650 à 750 mots, une de dix minutes autour de 1 300 à 1 500.`,
          `Gardez de la marge : les pauses, les réactions du public et les changements de diapositives allongent la durée, et le trac fait accélérer ou ralentir. Lire son texte une fois à voix haute, chronomètre en main, reste bien plus fiable que n'importe quelle formule. Pour la lecture silencieuse, on retient souvent 200 à 250 mots par minute, ce qui explique qu'un article de 1 500 mots soit généralement annoncé comme une lecture de six à sept minutes.`,
          `Le compteur de mots de Toolvance affiche ces deux estimations au fil de la frappe, sur la base de 230 mots par minute pour la lecture et 150 pour la parole, ainsi que le nombre de caractères avec et sans espaces : de quoi vérifier un brouillon face à chacun des repères ci-dessus au même endroit.`,
        ],
      },
    ],
    relatedTool: 'word-counter',
  },
};
