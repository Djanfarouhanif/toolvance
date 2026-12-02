import { Faq, Lang, PageContent } from '../types';

// Institutional pages for Toolvance (toolvance.tech).
// Placeholders {{PUBLISHER_NAME}}, {{PUBLISHER_COUNTRY}} and {{CONTACT_EMAIL}}
// are substituted by the app at render time. All strings are plain text.

export const aboutPage: Record<Lang, PageContent> = {
  en: {
    title: "About Toolvance",
    metaTitle: "About Toolvance: free, private browser tools | Toolvance",
    metaDescription:
      "Learn what Toolvance is, who runs it, how its free browser tools are built and tested, and why your text, passwords and images never leave your device.",
    intro: [
      "Toolvance is a small collection of free web tools for everyday tasks: counting words, generating passwords, formatting JSON, creating QR codes and compressing images. Every tool opens directly in your browser, without an account and without installing anything.",
      "The idea behind the site is simple. Many online utilities ask you to upload your files or paste your data into a form that sends everything to a remote server. For most of these small jobs, that is not necessary: a modern browser is perfectly able to do the work on your own device. Toolvance is built around that principle.",
    ],
    sections: [
      {
        heading: "Why Toolvance exists",
        paragraphs: [
          "We wanted tools that are quick to use, easy to understand and respectful of the people who use them. When you paste a draft into the word counter, generate a password or compress a photo, the processing happens locally in your browser. Your text, your passwords, your JSON data and your images are not sent to our servers, and we do not keep a copy of them.",
          "This matters most for the content you would rather not share: a confidential document you want to count, a password you are about to use, a configuration file containing internal settings, or a personal photo. With Toolvance, that content stays on your device.",
        ],
      },
      {
        heading: "Our principles",
        paragraphs: [
          "A few rules guide every decision we make about the site:",
        ],
        list: [
          "No sign-up. Every tool works immediately, without an account, an email address or a trial period.",
          "No file uploads for the current tools. Text, passwords, JSON, QR code content and images are processed locally in your browser.",
          "No deceptive advertising. The site is funded by ads, but ads are clearly separated from the content and never disguised as download buttons or tool results.",
          "Ads are never placed next to action buttons, so you will not click on an ad by mistake when you mean to copy, download or generate something.",
          "Honest limitations. When a tool has limits (a maximum file size, a format it does not support, a result that should be checked), we say so plainly on the tool page.",
        ],
      },
      {
        heading: "Who runs Toolvance",
        paragraphs: [
          "Toolvance is published and maintained by {{PUBLISHER_NAME}}, based in {{PUBLISHER_COUNTRY}}. The same publisher is responsible for the content of the site, for its privacy policy and for answering messages sent through the contact page.",
          "If you need to reach the publisher about anything related to the site, the quickest way is the contact form, or the email address {{CONTACT_EMAIL}}.",
        ],
      },
      {
        heading: "How the tools are built and tested",
        paragraphs: [
          "Each tool relies on standard web technologies supported by current browsers. Image compression, for example, uses the browser's own image decoding and encoding features, and password generation uses the browser's cryptographically secure random number generator rather than a predictable one.",
          "Before a tool is published, it is tested on recent versions of the main desktop and mobile browsers, with ordinary inputs as well as edge cases: empty text, very long text, invalid JSON, large images, special characters and accented letters. When a bug is reported, it is reproduced, fixed and checked again before the update goes live.",
          "Every tool page also includes a short explanation of how the tool works, practical advice and a FAQ, so that you understand what the result means and when you should double-check it.",
        ],
      },
      {
        heading: "How we choose new tools",
        paragraphs: [
          "The catalogue grows slowly, and on purpose. A new tool is added only when it is genuinely useful, when it can be done well in the browser, and when we can explain it clearly. We would rather offer a handful of reliable tools than hundreds of thin pages.",
          "Suggestions from visitors play a real part in these choices. If several people ask for the same tool and it fits these criteria, it moves up the list.",
        ],
      },
      {
        heading: "Report a bug or suggest a tool",
        paragraphs: [
          "If a tool gives an unexpected result, if a translation sounds wrong, or if you have an idea for a new tool, please write to us through the contact page. Describing what you did, what you expected and which browser you used helps a lot. Please do not include passwords or confidential files in your message: a description of the problem is enough.",
        ],
      },
    ],
  },
  fr: {
    title: "À propos de Toolvance",
    metaTitle: "À propos : des outils web gratuits et privés | Toolvance",
    metaDescription:
      "Découvrez ce qu'est Toolvance, qui l'édite, comment ses outils gratuits sont conçus et testés, et pourquoi vos textes et images restent sur votre appareil.",
    intro: [
      "Toolvance est une petite collection d'outils web gratuits pour les tâches du quotidien : compter les mots d'un texte, générer un mot de passe, mettre en forme du JSON, créer un QR code ou compresser une image. Chaque outil s'ouvre directement dans votre navigateur, sans compte et sans rien installer.",
      "L'idée de départ est simple. Beaucoup d'utilitaires en ligne vous demandent d'envoyer vos fichiers ou de coller vos données dans un formulaire qui transmet tout à un serveur distant. Pour la plupart de ces petites tâches, ce n'est pas nécessaire : un navigateur récent sait parfaitement faire le travail sur votre propre appareil. Toolvance est construit autour de ce principe.",
    ],
    sections: [
      {
        heading: "Pourquoi Toolvance existe",
        paragraphs: [
          "Nous voulions des outils rapides à utiliser, faciles à comprendre et respectueux de leurs utilisateurs. Quand vous collez un brouillon dans le compteur de mots, générez un mot de passe ou compressez une photo, le traitement a lieu localement, dans votre navigateur. Vos textes, mots de passe, données JSON et images ne sont pas envoyés à nos serveurs, et nous n'en gardons aucune copie.",
          "C'est particulièrement important pour ce que vous préférez ne pas partager : un document confidentiel dont vous voulez compter les mots, un mot de passe que vous allez utiliser, un fichier de configuration contenant des paramètres internes ou une photo personnelle. Avec Toolvance, ce contenu reste sur votre appareil.",
        ],
      },
      {
        heading: "Nos principes",
        paragraphs: [
          "Quelques règles guident chacune de nos décisions concernant le site :",
        ],
        list: [
          "Aucune inscription. Chaque outil fonctionne immédiatement, sans compte, sans adresse e-mail et sans période d'essai.",
          "Aucun envoi de fichier pour les outils actuels. Les textes, mots de passe, données JSON, contenus de QR code et images sont traités localement dans votre navigateur.",
          "Aucune publicité trompeuse. Le site est financé par la publicité, mais les annonces sont clairement séparées du contenu et ne sont jamais déguisées en bouton de téléchargement ou en résultat d'outil.",
          "Les annonces ne sont jamais placées à côté des boutons d'action : vous ne cliquerez pas sur une publicité par erreur en voulant copier, télécharger ou générer quelque chose.",
          "Des limites assumées. Quand un outil a des limites (taille maximale de fichier, format non pris en charge, résultat à vérifier), nous l'indiquons clairement sur la page de l'outil.",
        ],
      },
      {
        heading: "Qui édite Toolvance",
        paragraphs: [
          "Toolvance est édité et maintenu par {{PUBLISHER_NAME}} ({{PUBLISHER_COUNTRY}}). Cet éditeur est responsable du contenu du site, de sa politique de confidentialité et des réponses aux messages envoyés via la page de contact.",
          "Pour joindre l'éditeur au sujet du site, le plus simple est d'utiliser le formulaire de contact ou d'écrire à {{CONTACT_EMAIL}}.",
        ],
      },
      {
        heading: "Comment les outils sont conçus et testés",
        paragraphs: [
          "Chaque outil s'appuie sur des technologies web standard, prises en charge par les navigateurs actuels. La compression d'images, par exemple, utilise les fonctions de décodage et d'encodage d'images du navigateur lui-même, et la génération de mots de passe repose sur le générateur aléatoire cryptographiquement sûr du navigateur, et non sur un générateur prévisible.",
          "Avant sa mise en ligne, un outil est testé sur les versions récentes des principaux navigateurs, sur ordinateur comme sur mobile, avec des cas ordinaires et des cas limites : texte vide, texte très long, JSON invalide, images volumineuses, caractères spéciaux et lettres accentuées. Lorsqu'un bug nous est signalé, il est reproduit, corrigé, puis vérifié de nouveau avant la publication de la mise à jour.",
          "Chaque page d'outil comprend aussi une courte explication de son fonctionnement, des conseils pratiques et une FAQ, pour que vous sachiez ce que signifie le résultat et quand il vaut mieux le vérifier.",
        ],
      },
      {
        heading: "Comment nous choisissons les nouveaux outils",
        paragraphs: [
          "Le catalogue s'agrandit lentement, et c'est voulu. Un nouvel outil n'est ajouté que s'il est réellement utile, s'il peut être bien réalisé dans le navigateur et si nous pouvons l'expliquer clairement. Nous préférons proposer quelques outils fiables plutôt que des centaines de pages creuses.",
          "Les suggestions des visiteurs comptent vraiment dans ces choix. Si plusieurs personnes demandent le même outil et qu'il répond à ces critères, il remonte dans la liste.",
        ],
      },
      {
        heading: "Signaler un bug ou proposer un outil",
        paragraphs: [
          "Si un outil donne un résultat inattendu, si une traduction vous semble maladroite ou si vous avez l'idée d'un nouvel outil, écrivez-nous via la page de contact. Indiquer ce que vous avez fait, ce que vous attendiez et le navigateur utilisé nous aide beaucoup. N'incluez ni mot de passe ni fichier confidentiel dans votre message : une description du problème suffit.",
        ],
      },
    ],
  },
};

export const contactPage: Record<Lang, PageContent> = {
  en: {
    title: "Contact",
    metaTitle: "Contact Toolvance | Toolvance",
    metaDescription:
      "Contact Toolvance to report a bug, suggest a new tool, point out a translation error, make a privacy request or discuss a partnership.",
    intro: [
      "Have a question or a remark about Toolvance? Use the form below to send us a message. We read every message and we try to reply within a few business days.",
    ],
    sections: [
      {
        heading: "What you can write to us about",
        list: [
          "Bug reports: a tool that does not work as expected, a result that looks wrong or a display problem. Please mention your browser and device.",
          "Tool suggestions: a tool you would find useful and that is missing from the site.",
          "Translation errors: a sentence that is incorrect or sounds unnatural in English or French.",
          "Privacy requests: access to or deletion of the data you sent us through this form, or any question about our privacy policy.",
          "Partnerships: any professional proposal related to the site.",
        ],
      },
      {
        heading: "Other ways to reach us",
        paragraphs: [
          "If you prefer, you can also write directly to {{CONTACT_EMAIL}}.",
          "Important: never send passwords, personal identification documents or confidential files, whether through this form or by email. To report a problem with a tool, a short description of what happened is enough.",
        ],
      },
    ],
  },
  fr: {
    title: "Contact",
    metaTitle: "Contacter Toolvance | Toolvance",
    metaDescription:
      "Contactez Toolvance pour signaler un bug, proposer un nouvel outil, relever une erreur de traduction, faire une demande liée à vos données ou un partenariat.",
    intro: [
      "Une question ou une remarque à propos de Toolvance ? Utilisez le formulaire ci-dessous pour nous écrire. Nous lisons tous les messages et nous essayons de répondre sous quelques jours ouvrés.",
    ],
    sections: [
      {
        heading: "Pour quoi nous écrire",
        list: [
          "Signaler un bug : un outil qui ne fonctionne pas comme prévu, un résultat qui semble faux ou un problème d'affichage. Pensez à préciser votre navigateur et votre appareil.",
          "Proposer un outil : un outil qui vous serait utile et qui manque sur le site.",
          "Signaler une erreur de traduction : une phrase incorrecte ou peu naturelle en français ou en anglais.",
          "Faire une demande relative à vos données : accès ou suppression des informations envoyées via ce formulaire, ou toute question sur notre politique de confidentialité.",
          "Proposer un partenariat : toute proposition professionnelle en lien avec le site.",
        ],
      },
      {
        heading: "Autre moyen de nous joindre",
        paragraphs: [
          "Si vous préférez, vous pouvez aussi écrire directement à {{CONTACT_EMAIL}}.",
          "Important : n'envoyez jamais de mot de passe, de pièce d'identité ni de fichier confidentiel, que ce soit par ce formulaire ou par e-mail. Pour signaler un problème sur un outil, une courte description de ce qui s'est passé suffit.",
        ],
      },
    ],
  },
};

export const privacyPage: Record<Lang, PageContent> = {
  en: {
    title: "Privacy policy",
    metaTitle: "Privacy policy | Toolvance",
    metaDescription:
      "How Toolvance handles your data: tool inputs stay in your browser, anonymous usage statistics, contact messages, optional Google cookies and your GDPR rights.",
    intro: [
      "Last updated: 2026-12-02.",
      "This policy explains what data is processed when you use Toolvance (toolvance.tech), why, for how long, and what your rights are. The short version: what you type, paste or drop into our tools stays in your browser. We only collect what we need to run the site, answer your messages and understand which tools are useful.",
      "The site is published by {{PUBLISHER_NAME}}, based in {{PUBLISHER_COUNTRY}}, who is the data controller for the processing described below. You can reach the publisher at {{CONTACT_EMAIL}}.",
    ],
    sections: [
      {
        heading: "1. What you enter in the tools stays on your device",
        paragraphs: [
          "The content you use with our tools is processed locally, in your browser, on your own device. This includes the text you analyse with the word counter, the passwords you generate, the JSON you format or validate, the text or links you turn into QR codes, and the images you compress.",
          "This content is never sent to our servers and never stored by us. We cannot see it, and we could not give it to anyone even if asked, because we never receive it. When you close or reload the page, it disappears unless you have saved or copied the result yourself.",
        ],
      },
      {
        heading: "2. Anonymous usage statistics",
        paragraphs: [
          "To know which tools are actually useful and which pages need improvement, we record anonymous, aggregated usage events. These events are limited to:",
        ],
        list: [
          "the fact that a page was viewed;",
          "the fact that a tool was used (for example, “a QR code was generated”), without any of the content you entered or produced;",
          "the language of the page;",
          "the country, derived from the request at the time it is received.",
        ],
      },
      {
        heading: "How this measurement protects your privacy",
        paragraphs: [
          "Your IP address is not stored as part of these statistics: it is only used momentarily to determine the country, then discarded. No tool content is ever included. This first-party measurement does not use cookies or any similar identifier stored on your device, and it does not allow us to follow an individual visitor from one page or one visit to the next.",
          "Because these statistics are anonymous and aggregated, they serve only to count usage, for example how many times a given tool was used in a given language over a month.",
        ],
      },
      {
        heading: "3. Contact form",
        paragraphs: [
          "When you write to us through the contact form, we store your name, your email address and your message. We use this information only to read your message and reply to you. It is not used for marketing and it is not sold or shared with anyone.",
          "These messages are deleted after 12 months at most. You can ask us to delete your message earlier by writing to {{CONTACT_EMAIL}}. Please never send passwords or confidential files through the form.",
        ],
      },
      {
        heading: "4. Google Analytics and Google AdSense",
        paragraphs: [
          "Toolvance is free and is funded by advertising. The following optional services, provided by Google as an independent third party, may set cookies and process data:",
        ],
        list: [
          "Google Analytics 4, an audience measurement service that helps us understand how the site is used in more detail.",
          "Google AdSense, the advertising service that displays the ads on the site. Depending on the choices you make, ads may be personalized based on your interests, or non-personalized.",
        ],
      },
      {
        heading: "How we ask for your consent",
        paragraphs: [
          "If you are in the European Economic Area, the United Kingdom or Switzerland, these services do not use cookies for analytics or personalized advertising until you have given your consent. Your choice is collected either by the Toolvance consent banner or by Google's consent message, a consent management platform certified under the IAB Transparency & Consent Framework, which also lists Google's advertising partners. Google Analytics 4 is only used with the Toolvance banner.",
          "In other regions, the Toolvance banner may still ask for your choice. Where Google's consent message is used instead, ads may be shown without a prior request, in line with the law that applies to you.",
        ],
      },
      {
        heading: "How Google uses this data and how to change your choice",
        paragraphs: [
          "When these services are active, Google may collect information such as identifiers stored in cookies, your IP address and the pages you visit. How Google processes this data is described in its own documents, in particular “How Google uses information from sites or apps that use its services”, available at policies.google.com/technologies/partner-sites, and in the Google Privacy Policy.",
          "If you refuse, these services do not set cookies for analytics or personalized advertising. You can change your choice at any time using the “Cookie settings” link in the footer of every page. You can also manage ad personalization in your Google account settings or delete cookies in your browser settings.",
        ],
      },
      {
        heading: "5. Server logs",
        paragraphs: [
          "Like any website, our servers keep technical logs of incoming requests (for example the date and time, the requested address, the technical response and information used to detect abuse). These logs are used only to keep the site secure and available, for example to detect attacks or investigate an error. They are kept for up to 30 days and then deleted. They never contain the content you process with the tools.",
        ],
      },
      {
        heading: "6. Your rights",
        paragraphs: [
          "Under the General Data Protection Regulation (GDPR) and applicable data protection laws, you have the following rights regarding your personal data:",
        ],
        list: [
          "the right of access, to know which data about you we hold;",
          "the right to rectification, to correct inaccurate data;",
          "the right to erasure, to have your data deleted;",
          "the right to object to certain processing, and to withdraw your consent at any time through the “Cookie settings” link;",
          "the right to lodge a complaint with a supervisory authority, such as the CNIL in France or the data protection authority of your country.",
        ],
      },
      {
        heading: "How to exercise your rights",
        paragraphs: [
          "To exercise these rights, write to {{CONTACT_EMAIL}}, specifying your request. We may ask you for information to confirm that the request concerns you, for example the email address you used in the contact form. Note that we cannot provide or delete the content you entered in the tools or the anonymous statistics, since we do not hold the former and the latter cannot be linked to you.",
        ],
      },
      {
        heading: "7. Children",
        paragraphs: [
          "Toolvance is a general-audience site and is not specifically intended for children. We do not knowingly collect personal data from children through the contact form. If you believe a child has sent us personal data, contact us and we will delete it.",
        ],
      },
      {
        heading: "8. Changes to this policy",
        paragraphs: [
          "We may update this policy, for example when we add a new tool or change a service provider. The date of the last update is shown at the top of this page. If a change significantly affects how your data is handled, we will make it clearly visible on the site and, where required, ask for your consent again.",
        ],
      },
    ],
  },
  fr: {
    title: "Politique de confidentialité",
    metaTitle: "Politique de confidentialité | Toolvance",
    metaDescription:
      "Comment Toolvance traite vos données : saisies traitées dans votre navigateur, statistiques anonymes, formulaire de contact, cookies Google et droits RGPD.",
    intro: [
      "Dernière mise à jour : 2026-12-02.",
      "Cette politique explique quelles données sont traitées lorsque vous utilisez Toolvance (toolvance.tech), pourquoi, pendant combien de temps et quels sont vos droits. En résumé : ce que vous saisissez, collez ou déposez dans nos outils reste dans votre navigateur. Nous ne collectons que ce qui est nécessaire pour faire fonctionner le site, répondre à vos messages et savoir quels outils sont utiles.",
      "Le site est édité par {{PUBLISHER_NAME}} ({{PUBLISHER_COUNTRY}}), responsable des traitements décrits ci-dessous. Vous pouvez joindre l'éditeur à l'adresse {{CONTACT_EMAIL}}.",
    ],
    sections: [
      {
        heading: "1. Ce que vous saisissez dans les outils reste sur votre appareil",
        paragraphs: [
          "Le contenu que vous utilisez avec nos outils est traité localement, dans votre navigateur, sur votre propre appareil. Cela concerne le texte analysé par le compteur de mots, les mots de passe générés, le JSON que vous mettez en forme ou validez, le texte ou les liens transformés en QR code et les images que vous compressez.",
          "Ce contenu n'est jamais envoyé à nos serveurs et nous ne le conservons jamais. Nous ne pouvons pas le voir, et nous ne pourrions le transmettre à personne même si on nous le demandait, puisque nous ne le recevons pas. Lorsque vous fermez ou rechargez la page, il disparaît, sauf si vous avez vous-même enregistré ou copié le résultat.",
        ],
      },
      {
        heading: "2. Statistiques d'utilisation anonymes",
        paragraphs: [
          "Pour savoir quels outils sont réellement utiles et quelles pages doivent être améliorées, nous enregistrons des événements d'utilisation anonymes et agrégés. Ces événements se limitent à :",
        ],
        list: [
          "le fait qu'une page a été consultée ;",
          "le fait qu'un outil a été utilisé (par exemple « un QR code a été généré »), sans rien de ce que vous avez saisi ou obtenu ;",
          "la langue de la page ;",
          "le pays, déduit de la requête au moment où elle est reçue.",
        ],
      },
      {
        heading: "Comment cette mesure protège votre vie privée",
        paragraphs: [
          "Votre adresse IP n'est pas conservée dans ces statistiques : elle sert uniquement, sur le moment, à déterminer le pays, puis elle est écartée. Aucun contenu saisi dans les outils n'est jamais inclus. Cette mesure d'audience interne n'utilise ni cookie ni autre identifiant stocké sur votre appareil, et elle ne permet pas de suivre un visiteur d'une page à l'autre ou d'une visite à l'autre.",
          "Ces statistiques étant anonymes et agrégées, elles servent seulement à compter l'utilisation, par exemple le nombre de fois où un outil a été utilisé dans une langue donnée au cours d'un mois.",
        ],
      },
      {
        heading: "3. Formulaire de contact",
        paragraphs: [
          "Lorsque vous nous écrivez via le formulaire de contact, nous conservons votre nom, votre adresse e-mail et votre message. Ces informations servent uniquement à lire votre message et à vous répondre. Elles ne sont pas utilisées à des fins commerciales et ne sont ni vendues ni partagées.",
          "Ces messages sont supprimés au bout de 12 mois au maximum. Vous pouvez demander la suppression anticipée de votre message en écrivant à {{CONTACT_EMAIL}}. N'envoyez jamais de mot de passe ni de fichier confidentiel par le formulaire.",
        ],
      },
      {
        heading: "4. Google Analytics et Google AdSense",
        paragraphs: [
          "Toolvance est gratuit et financé par la publicité. Les services facultatifs suivants, fournis par Google en tant que tiers indépendant, peuvent déposer des cookies et traiter des données :",
        ],
        list: [
          "Google Analytics 4, un service de mesure d'audience qui nous aide à comprendre plus finement l'utilisation du site.",
          "Google AdSense, le service publicitaire qui affiche les annonces du site. Selon les choix que vous faites, les annonces peuvent être personnalisées en fonction de vos centres d'intérêt, ou non personnalisées.",
        ],
      },
      {
        heading: "Comment nous recueillons votre consentement",
        paragraphs: [
          "Si vous vous trouvez dans l'Espace économique européen, au Royaume-Uni ou en Suisse, ces services n'utilisent pas de cookies de mesure d'audience ni de publicité personnalisée tant que vous n'avez pas donné votre consentement. Votre choix est recueilli soit par le bandeau de consentement de Toolvance, soit par le message de consentement de Google, une plateforme de gestion du consentement certifiée selon le Transparency & Consent Framework de l'IAB, qui présente aussi les partenaires publicitaires de Google. Google Analytics 4 n'est utilisé qu'avec le bandeau de Toolvance.",
          "Dans les autres régions, le bandeau de Toolvance peut aussi vous demander votre choix. Lorsque le message de Google est utilisé à la place, des annonces peuvent être affichées sans demande préalable, dans le respect de la loi qui vous est applicable.",
        ],
      },
      {
        heading: "Utilisation des données par Google et modification de votre choix",
        paragraphs: [
          "Lorsque ces services sont actifs, Google peut collecter des informations telles que des identifiants stockés dans des cookies, votre adresse IP et les pages consultées. La manière dont Google traite ces données est décrite dans ses propres documents, notamment « Comment Google utilise les informations des sites ou applications qui utilisent ses services », disponible à l'adresse policies.google.com/technologies/partner-sites, ainsi que dans les Règles de confidentialité de Google.",
          "Si vous refusez, ces services ne déposent pas de cookies de mesure d'audience ni de publicité personnalisée. Vous pouvez modifier votre choix à tout moment grâce au lien « Paramètres des cookies » présent en pied de page. Vous pouvez aussi gérer la personnalisation des annonces dans les paramètres de votre compte Google, ou supprimer les cookies depuis les réglages de votre navigateur.",
        ],
      },
      {
        heading: "5. Journaux du serveur",
        paragraphs: [
          "Comme tout site web, nos serveurs conservent des journaux techniques des requêtes reçues (par exemple la date et l'heure, l'adresse demandée, la réponse technique et des informations servant à détecter les abus). Ces journaux servent uniquement à assurer la sécurité et la disponibilité du site, par exemple pour repérer une attaque ou analyser une erreur. Ils sont conservés jusqu'à 30 jours, puis supprimés. Ils ne contiennent jamais le contenu que vous traitez avec les outils.",
        ],
      },
      {
        heading: "6. Vos droits",
        paragraphs: [
          "Conformément au Règlement général sur la protection des données (RGPD) et aux lois applicables, vous disposez des droits suivants sur vos données personnelles :",
        ],
        list: [
          "le droit d'accès, pour savoir quelles données vous concernant nous détenons ;",
          "le droit de rectification, pour corriger des données inexactes ;",
          "le droit à l'effacement, pour faire supprimer vos données ;",
          "le droit d'opposition à certains traitements, ainsi que le droit de retirer votre consentement à tout moment via le lien « Paramètres des cookies » ;",
          "le droit d'introduire une réclamation auprès d'une autorité de contrôle, comme la CNIL en France ou l'autorité de protection des données de votre pays.",
        ],
      },
      {
        heading: "Comment exercer vos droits",
        paragraphs: [
          "Pour exercer ces droits, écrivez à {{CONTACT_EMAIL}} en précisant votre demande. Nous pourrons vous demander des informations permettant de vérifier qu'elle vous concerne, par exemple l'adresse e-mail utilisée dans le formulaire de contact. Notez que nous ne pouvons ni communiquer ni supprimer le contenu saisi dans les outils ou les statistiques anonymes : nous ne détenons pas le premier, et les secondes ne peuvent pas être rattachées à vous.",
        ],
      },
      {
        heading: "7. Enfants",
        paragraphs: [
          "Toolvance est un site grand public qui ne s'adresse pas spécifiquement aux enfants. Nous ne collectons pas sciemment de données personnelles d'enfants via le formulaire de contact. Si vous pensez qu'un enfant nous a transmis des données personnelles, contactez-nous et nous les supprimerons.",
        ],
      },
      {
        heading: "8. Modifications de cette politique",
        paragraphs: [
          "Nous pouvons mettre à jour cette politique, par exemple lors de l'ajout d'un nouvel outil ou d'un changement de prestataire. La date de dernière mise à jour figure en haut de cette page. Si une modification change de façon importante le traitement de vos données, nous la signalerons clairement sur le site et, lorsque c'est nécessaire, nous vous demanderons à nouveau votre consentement.",
        ],
      },
    ],
  },
};

export const termsPage: Record<Lang, PageContent> = {
  en: {
    title: "Terms of use",
    metaTitle: "Terms of use | Toolvance",
    metaDescription:
      "The terms of use of Toolvance: a free service provided as is, acceptable use, your responsibility for your content and results, liability, ads and changes.",
    intro: [
      "Last updated: 2026-11-30.",
      "These terms govern your use of Toolvance (toolvance.tech), published by {{PUBLISHER_NAME}}, based in {{PUBLISHER_COUNTRY}}. By using the site, you agree to these terms. If you do not agree with them, please do not use the site.",
    ],
    sections: [
      {
        heading: "1. A free service, provided as is",
        paragraphs: [
          "Toolvance offers free online tools that run in your browser. No account is required and no payment is requested. The site is funded by advertising.",
          "The tools are provided as is and as available. We do our best to keep them working correctly, but we may change, improve, suspend or remove a tool at any time, without notice, for example to fix a problem or because a tool is no longer maintained.",
        ],
      },
      {
        heading: "2. Acceptable use",
        paragraphs: [
          "You may use Toolvance for personal or professional purposes, as long as you do so lawfully and reasonably. In particular, you agree not to:",
        ],
        list: [
          "abuse the site, attempt to disrupt it, overload it or bypass its security measures;",
          "use automated means (bots, scripts, scrapers) to access the site or its tools on a mass scale;",
          "create QR codes that contain or point to illegal content, malware, phishing pages or any content intended to deceive or harm others;",
          "use the tools to infringe the rights of others, including intellectual property rights and privacy;",
          "copy or reproduce the site in a way that misleads visitors about its origin.",
        ],
      },
      {
        heading: "3. Your content and your results",
        paragraphs: [
          "You remain the owner of, and solely responsible for, the content you use with the tools and the results you obtain. Since this content is processed in your browser and is not sent to our servers, we do not review it, store it or back it up.",
          "It is up to you to check that a result suits your needs before relying on it. For example:",
        ],
        list: [
          "scan and test a QR code with several devices before printing it on a flyer, a package or a sign;",
          "keep a copy of your original images before compressing them, since compression can reduce quality;",
          "store the passwords you generate in a safe place, such as a password manager, because we cannot recover them for you;",
          "double-check a word or character count when it matters for an official submission with strict rules.",
        ],
      },
      {
        heading: "4. No warranty",
        paragraphs: [
          "To the extent permitted by law, Toolvance is provided without any warranty, express or implied. We do not guarantee that the site will be available without interruption, that it will be free of errors, or that the results produced by the tools will be accurate, complete or suitable for a particular purpose.",
        ],
      },
      {
        heading: "5. Limitation of liability",
        paragraphs: [
          "To the extent permitted by law, the publisher cannot be held liable for any direct or indirect damage resulting from the use of the site or the inability to use it, including loss of data, loss of revenue, a misprinted QR code or a degraded image. Nothing in these terms limits liability that cannot legally be limited, nor your rights as a consumer under the law that applies to you.",
        ],
      },
      {
        heading: "6. Intellectual property",
        paragraphs: [
          "The site, its design, its texts, its guides, its logo and its source code are protected by intellectual property law and belong to the publisher, unless otherwise stated. You may link to any page of Toolvance and quote short extracts with a mention of the source. Any other reproduction of a substantial part of the site requires prior written permission.",
          "The results you create with the tools, such as a QR code, a formatted JSON file or a compressed image, belong to you, within the limits of the rights you hold on the original content.",
        ],
      },
      {
        heading: "7. Third-party advertising and links",
        paragraphs: [
          "Ads displayed on the site are provided by Google AdSense, subject to the choices you make in the cookie settings. We do not control the content of each ad and are not responsible for the products or services advertised. Links to other websites are provided for convenience: we are not responsible for their content or their privacy practices.",
          "How data is processed for advertising is explained in our privacy policy.",
        ],
      },
      {
        heading: "8. Changes to these terms",
        paragraphs: [
          "We may update these terms, for example when a new tool is added or when the law changes. The date of the last update is shown at the top of this page. Continuing to use the site after a change means you accept the updated terms.",
        ],
      },
      {
        heading: "9. Contact",
        paragraphs: [
          "For any question about these terms, use the contact page or write to {{CONTACT_EMAIL}}.",
        ],
      },
    ],
  },
  fr: {
    title: "Conditions d'utilisation",
    metaTitle: "Conditions d'utilisation | Toolvance",
    metaDescription:
      "Les conditions d'utilisation de Toolvance : un service gratuit fourni en l'état, usage acceptable, responsabilité de vos contenus, publicité et modifications.",
    intro: [
      "Dernière mise à jour : 2026-11-30.",
      "Les présentes conditions encadrent l'utilisation de Toolvance (toolvance.tech), édité par {{PUBLISHER_NAME}} ({{PUBLISHER_COUNTRY}}). En utilisant le site, vous acceptez ces conditions. Si vous n'êtes pas d'accord, merci de ne pas utiliser le site.",
    ],
    sections: [
      {
        heading: "1. Un service gratuit, fourni en l'état",
        paragraphs: [
          "Toolvance propose des outils en ligne gratuits qui fonctionnent dans votre navigateur. Aucun compte n'est nécessaire et aucun paiement n'est demandé. Le site est financé par la publicité.",
          "Les outils sont fournis en l'état et selon leur disponibilité. Nous faisons de notre mieux pour qu'ils fonctionnent correctement, mais nous pouvons modifier, améliorer, suspendre ou retirer un outil à tout moment, sans préavis, par exemple pour corriger un problème ou parce qu'un outil n'est plus maintenu.",
        ],
      },
      {
        heading: "2. Usage acceptable",
        paragraphs: [
          "Vous pouvez utiliser Toolvance à des fins personnelles ou professionnelles, à condition de le faire de manière licite et raisonnable. Vous vous engagez notamment à ne pas :",
        ],
        list: [
          "faire un usage abusif du site, tenter de perturber son fonctionnement, de le surcharger ou de contourner ses mesures de sécurité ;",
          "utiliser des moyens automatisés (robots, scripts, outils d'extraction) pour accéder au site ou à ses outils de façon massive ;",
          "créer des QR codes contenant ou renvoyant vers des contenus illicites, des logiciels malveillants, des pages d'hameçonnage ou tout contenu destiné à tromper ou à nuire à autrui ;",
          "utiliser les outils pour porter atteinte aux droits d'autrui, notamment à la propriété intellectuelle et à la vie privée ;",
          "copier ou reproduire le site d'une manière qui induirait les visiteurs en erreur sur son origine.",
        ],
      },
      {
        heading: "3. Vos contenus et vos résultats",
        paragraphs: [
          "Vous restez propriétaire et seul responsable des contenus que vous utilisez avec les outils et des résultats que vous obtenez. Ces contenus étant traités dans votre navigateur et non envoyés à nos serveurs, nous ne les examinons pas, ne les conservons pas et n'en faisons aucune sauvegarde.",
          "Il vous appartient de vérifier qu'un résultat convient à vos besoins avant de vous en servir. Par exemple :",
        ],
        list: [
          "scannez et testez un QR code avec plusieurs appareils avant de l'imprimer sur un flyer, un emballage ou un panneau ;",
          "conservez une copie de vos images d'origine avant de les compresser, car la compression peut réduire la qualité ;",
          "enregistrez les mots de passe générés dans un endroit sûr, comme un gestionnaire de mots de passe, car nous ne pouvons pas les récupérer pour vous ;",
          "vérifiez un nombre de mots ou de caractères lorsqu'il compte pour un dépôt officiel aux règles strictes.",
        ],
      },
      {
        heading: "4. Absence de garantie",
        paragraphs: [
          "Dans la mesure permise par la loi, Toolvance est fourni sans aucune garantie, expresse ou implicite. Nous ne garantissons pas que le site sera disponible sans interruption, qu'il sera exempt d'erreurs, ni que les résultats produits par les outils seront exacts, complets ou adaptés à un usage particulier.",
        ],
      },
      {
        heading: "5. Limitation de responsabilité",
        paragraphs: [
          "Dans la mesure permise par la loi, l'éditeur ne saurait être tenu responsable des dommages directs ou indirects résultant de l'utilisation du site ou de l'impossibilité de l'utiliser, notamment une perte de données, une perte de revenus, un QR code mal imprimé ou une image dégradée. Rien dans ces conditions ne limite une responsabilité qui ne peut légalement être limitée, ni vos droits de consommateur prévus par la loi qui vous est applicable.",
        ],
      },
      {
        heading: "6. Propriété intellectuelle",
        paragraphs: [
          "Le site, sa présentation, ses textes, ses guides, son logo et son code source sont protégés par le droit de la propriété intellectuelle et appartiennent à l'éditeur, sauf mention contraire. Vous pouvez créer un lien vers n'importe quelle page de Toolvance et en citer de courts extraits en mentionnant la source. Toute autre reproduction d'une partie substantielle du site nécessite une autorisation écrite préalable.",
          "Les résultats que vous créez avec les outils, comme un QR code, un fichier JSON mis en forme ou une image compressée, vous appartiennent, dans la limite des droits que vous détenez sur le contenu d'origine.",
        ],
      },
      {
        heading: "7. Publicité et liens tiers",
        paragraphs: [
          "Les annonces affichées sur le site sont fournies par Google AdSense, selon les choix que vous faites dans les paramètres des cookies. Nous ne contrôlons pas le contenu de chaque annonce et ne sommes pas responsables des produits ou services présentés. Les liens vers d'autres sites sont fournis à titre pratique : nous ne sommes responsables ni de leur contenu ni de leurs pratiques en matière de confidentialité.",
          "Le traitement des données à des fins publicitaires est expliqué dans notre politique de confidentialité.",
        ],
      },
      {
        heading: "8. Modification des conditions",
        paragraphs: [
          "Nous pouvons mettre à jour ces conditions, par exemple lors de l'ajout d'un nouvel outil ou d'une évolution de la loi. La date de dernière mise à jour figure en haut de cette page. Continuer à utiliser le site après une modification vaut acceptation des conditions mises à jour.",
        ],
      },
      {
        heading: "9. Contact",
        paragraphs: [
          "Pour toute question sur ces conditions, utilisez la page de contact ou écrivez à {{CONTACT_EMAIL}}.",
        ],
      },
    ],
  },
};

export const siteFaq: Record<Lang, Faq[]> = {
  en: [
    {
      q: "Is Toolvance really free?",
      a: "Yes. All the tools are free to use, with no limit on the number of uses and no paid version. The site is funded by advertising.",
    },
    {
      q: "Do I need to create an account?",
      a: "No. There is no sign-up and no login. You open a tool and use it straight away.",
    },
    {
      q: "Are my files or texts uploaded to your servers?",
      a: "No. With the current tools, your text, passwords, JSON, QR code content and images are processed locally in your browser. They are never sent to our servers and we never store them.",
    },
    {
      q: "Why are there ads on the site?",
      a: "Ads pay for hosting and development, which is what keeps the tools free. We keep them clearly separated from the content and never place them next to action buttons such as Copy, Download or Generate.",
    },
    {
      q: "Which browsers are supported?",
      a: "Toolvance works on recent versions of the main browsers, including Chrome, Edge, Firefox and Safari, on computers, tablets and phones. If something does not work in your browser, please let us know through the contact page.",
    },
    {
      q: "Does Toolvance work offline?",
      a: "Partially. Since the processing happens in your browser, most tools keep working if the connection drops after the page has loaded. You still need a connection to open a page for the first time or to switch to another tool.",
    },
    {
      q: "How do I report a bug?",
      a: "Use the contact page and describe what you did, what you expected and what happened, along with your browser and device. Please do not send the actual passwords or confidential files involved: a description is enough.",
    },
    {
      q: "Can I suggest a new tool?",
      a: "Yes, suggestions are welcome through the contact page. We add a tool when it is genuinely useful, can be done well in the browser and can be explained clearly.",
    },
    {
      q: "Which languages is the site available in?",
      a: "Toolvance is currently available in English and French. You can switch language from the menu on any page. If you spot a translation error, please tell us.",
    },
    {
      q: "How is my data used?",
      a: "We record anonymous, aggregated statistics (pages viewed, tools used, language and country) without storing your IP address and without any tool content. Messages sent through the contact form are used only to reply to you. In the European Economic Area, the United Kingdom and Switzerland, Google cookies for analytics and personalized ads are only set if you consent. All the details are in our privacy policy.",
    },
    {
      q: "How do I change my cookie choices?",
      a: "Click the “Cookie settings” link in the footer of any page. You can accept or refuse analytics and advertising cookies at any time.",
    },
  ],
  fr: [
    {
      q: "Toolvance est-il vraiment gratuit ?",
      a: "Oui. Tous les outils sont gratuits, sans limite d'utilisation et sans version payante. Le site est financé par la publicité.",
    },
    {
      q: "Faut-il créer un compte ?",
      a: "Non. Il n'y a ni inscription ni connexion. Vous ouvrez un outil et vous l'utilisez immédiatement.",
    },
    {
      q: "Mes fichiers ou mes textes sont-ils envoyés sur vos serveurs ?",
      a: "Non. Avec les outils actuels, vos textes, mots de passe, données JSON, contenus de QR code et images sont traités localement dans votre navigateur. Ils ne sont jamais envoyés à nos serveurs et nous ne les conservons jamais.",
    },
    {
      q: "Pourquoi y a-t-il des publicités sur le site ?",
      a: "La publicité finance l'hébergement et le développement, ce qui permet aux outils de rester gratuits. Les annonces sont clairement séparées du contenu et ne sont jamais placées à côté des boutons d'action comme Copier, Télécharger ou Générer.",
    },
    {
      q: "Quels navigateurs sont pris en charge ?",
      a: "Toolvance fonctionne sur les versions récentes des principaux navigateurs, dont Chrome, Edge, Firefox et Safari, sur ordinateur, tablette et téléphone. Si quelque chose ne fonctionne pas dans votre navigateur, signalez-le-nous via la page de contact.",
    },
    {
      q: "Toolvance fonctionne-t-il hors ligne ?",
      a: "En partie. Comme le traitement a lieu dans votre navigateur, la plupart des outils continuent de fonctionner si la connexion est coupée après le chargement de la page. Une connexion reste nécessaire pour ouvrir une page la première fois ou passer à un autre outil.",
    },
    {
      q: "Comment signaler un bug ?",
      a: "Passez par la page de contact et décrivez ce que vous avez fait, ce que vous attendiez et ce qui s'est passé, en précisant votre navigateur et votre appareil. N'envoyez pas les mots de passe ou fichiers confidentiels concernés : une description suffit.",
    },
    {
      q: "Puis-je proposer un nouvel outil ?",
      a: "Oui, vos suggestions sont les bienvenues via la page de contact. Nous ajoutons un outil lorsqu'il est réellement utile, qu'il peut être bien réalisé dans le navigateur et que nous pouvons l'expliquer clairement.",
    },
    {
      q: "Dans quelles langues le site est-il disponible ?",
      a: "Toolvance est actuellement disponible en français et en anglais. Vous pouvez changer de langue depuis le menu de n'importe quelle page. Si vous repérez une erreur de traduction, dites-le-nous.",
    },
    {
      q: "Comment mes données sont-elles utilisées ?",
      a: "Nous enregistrons des statistiques anonymes et agrégées (pages vues, outils utilisés, langue et pays), sans conserver votre adresse IP ni aucun contenu saisi dans les outils. Les messages envoyés via le formulaire de contact servent uniquement à vous répondre. Dans l'Espace économique européen, au Royaume-Uni et en Suisse, les cookies Google de mesure d'audience et de publicité personnalisée ne sont déposés qu'avec votre consentement. Tous les détails figurent dans notre politique de confidentialité.",
    },
    {
      q: "Comment modifier mes choix en matière de cookies ?",
      a: "Cliquez sur le lien « Paramètres des cookies » en pied de page, sur n'importe quelle page. Vous pouvez accepter ou refuser les cookies de mesure d'audience et de publicité à tout moment.",
    },
  ],
};

export const homeIntro: Record<
  Lang,
  {
    heading: string;
    paragraphs: string[];
    whyHeading: string;
    why: { title: string; text: string }[];
  }
> = {
  en: {
    heading: "Free online tools that run in your browser",
    paragraphs: [
      "Count words, generate strong passwords, format JSON, create QR codes and compress images in a few seconds. No account, no installation.",
      "Your content is processed on your own device: what you type, paste or drop into a tool is never sent to our servers.",
    ],
    whyHeading: "Why Toolvance",
    why: [
      {
        title: "Private by design",
        text: "The tools work locally in your browser. Your text, passwords and images stay on your device and are never uploaded.",
      },
      {
        title: "No sign-up",
        text: "Open a tool and use it right away. No account, no email address, no trial period.",
      },
      {
        title: "Fast, and works on mobile",
        text: "Lightweight pages that load quickly and adapt to phones, tablets and computers alike.",
      },
      {
        title: "Explained tools",
        text: "Every tool comes with a guide and a FAQ, so you know how it works, what the result means and when to double-check it.",
      },
    ],
  },
  fr: {
    heading: "Des outils en ligne gratuits qui fonctionnent dans votre navigateur",
    paragraphs: [
      "Comptez les mots d'un texte, générez des mots de passe solides, mettez en forme du JSON, créez des QR codes et compressez vos images en quelques secondes. Sans compte, sans installation.",
      "Vos contenus sont traités sur votre propre appareil : ce que vous saisissez, collez ou déposez dans un outil n'est jamais envoyé à nos serveurs.",
    ],
    whyHeading: "Pourquoi Toolvance",
    why: [
      {
        title: "Confidentiel par conception",
        text: "Les outils fonctionnent localement dans votre navigateur. Vos textes, mots de passe et images restent sur votre appareil et ne sont jamais envoyés.",
      },
      {
        title: "Sans inscription",
        text: "Ouvrez un outil et utilisez-le tout de suite. Pas de compte, pas d'adresse e-mail, pas de période d'essai.",
      },
      {
        title: "Rapide, même sur mobile",
        text: "Des pages légères qui se chargent vite et s'adaptent aussi bien au téléphone qu'à la tablette ou à l'ordinateur.",
      },
      {
        title: "Des outils expliqués",
        text: "Chaque outil est accompagné d'un guide et d'une FAQ : vous savez comment il fonctionne, ce que signifie le résultat et quand le vérifier.",
      },
    ],
  },
};
