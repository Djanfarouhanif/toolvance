import { GuideContent, Lang } from '../types';

export const strongPasswordGuide: Record<Lang, GuideContent> = {
  en: {
    slug: `how-to-create-a-strong-password`,
    title: `How to Create and Manage Strong Passwords`,
    metaTitle: `How to Create a Strong Password | Toolvance`,
    metaDescription: `What makes a password strong: entropy with a worked example, why length beats complexity, password managers, unique passwords, 2FA and mistakes to avoid.`,
    publishedAt: `2026-11-30`,
    summary: `A plain-language explanation of password strength, with the numbers behind it, and the handful of habits that actually keep your accounts safe.`,
    intro: [
      `Most password advice is a list of rules: at least one capital letter, one digit, one symbol. Those rules produce passwords like “Summer2026!”, which tick every box and are still among the first guesses an attacker tries. Strength does not come from the kinds of characters you use, but from how many possibilities an attacker has to go through.`,
      `This guide explains how that is measured, why length matters more than complexity, and how to organise your passwords so that a strong one is also practical to use.`,
    ],
    sections: [
      {
        heading: `Entropy: measuring strength in bits`,
        paragraphs: [
          `When a password is chosen at random, its strength can be calculated. If each character is picked from a pool of N possible characters and the password is L characters long, there are N to the power of L possible passwords. Entropy expresses that number in bits: L × log2(N). Each bit doubles the number of possibilities, so 40 bits is twice as hard to guess as 39 bits, and a thousand times harder than 30.`,
          `A worked example. Take 8 random lowercase letters. The pool has 26 characters and log2(26) is about 4.7, so the password has 8 × 4.7 ≈ 37.6 bits of entropy, or about 209 billion combinations. Now imagine an offline attack where the attacker has stolen a database of password hashes and can test ten billion guesses per second, a figure chosen here only for illustration. Trying every combination would take about 21 seconds.`,
          `Keep the same 8 characters but draw them from 89 characters (lowercase, uppercase, digits and 27 symbols): log2(89) is about 6.48, so 8 × 6.48 ≈ 51.8 bits. At the same speed, exhausting all combinations takes about four and a half days. Better, but still within reach.`,
          `Real attack speeds vary enormously. A site that stores passwords with a deliberately slow hashing function such as bcrypt or Argon2 can slow attackers down by many orders of magnitude, while a poorly protected database lets them go much faster. You cannot know which kind of site you are dealing with, which is why it makes sense to aim for a comfortable margin.`,
        ],
      },
      {
        heading: `Why length beats complexity`,
        paragraphs: [
          `Continue the example with 16 random lowercase letters: 16 × 4.7 ≈ 75.2 bits. At ten billion guesses per second, trying every combination would take well over a hundred thousand years. Doubling the length of a lowercase-only password did far more than adding capitals, digits and symbols to a short one, because length sits in the exponent.`,
          `Combine both and the numbers become very large: 16 random characters from the 89-character pool give about 104 bits. Beyond around 100 bits, brute force is no longer a realistic threat; the weak points become reuse, phishing and malware instead.`,
          `There is one essential condition: these calculations only hold for randomly generated passwords. A password you invent, such as a name followed by a year and an exclamation mark, follows patterns that cracking tools test first. Its real strength is far below what its length suggests, and no formula can rescue it.`,
          `Passphrases apply the same logic with words instead of characters. With a list of 7,776 words, the size used by the Diceware method, each randomly chosen word adds about 12.9 bits. Five random words give about 64.6 bits and six give about 77.5 bits, while remaining much easier to remember and type than a string of symbols. The words must be picked at random, not chosen by you, and a famous quote or song lyric does not count.`,
        ],
      },
      {
        heading: `One password per account, kept in a password manager`,
        paragraphs: [
          `The most common way accounts get taken over is not clever guessing but reuse. When one website is breached, attackers try the leaked email and password combinations on many other services, a technique known as credential stuffing. If you reuse a password, the strength of that password stops mattering: the weakest site you ever signed up to decides the security of all the others.`,
          `Nobody can memorise a hundred unique random passwords, and nobody should try. A password manager stores them in an encrypted vault, fills them in for you and usually generates them too. The one built into your browser or operating system is already a large improvement over reusing passwords; dedicated managers add features such as sharing, breach alerts and support across all your devices.`,
          `The vault is protected by a master password, which is the one you do need to remember. Make it long, unique and never used anywhere else: a random passphrase of five or six words is a good fit. Protect the vault with two-factor authentication too, and store its recovery codes somewhere safe and offline.`,
        ],
      },
      {
        heading: `Add a second factor`,
        paragraphs: [
          `Two-factor authentication (2FA) asks for something in addition to the password, so that a stolen password alone is not enough to log in. Turn it on first for the accounts that unlock everything else: your main email address, your password manager, your bank and your phone's cloud account.`,
        ],
        list: [
          `Passkeys and hardware security keys are the strongest options: they are tied to the real website, which makes them resistant to phishing.`,
          `Authenticator apps that display a six-digit code changing every 30 seconds are a solid, widely supported choice.`,
          `Codes received by SMS are the weakest form, vulnerable to SIM swapping, but still far better than a password alone.`,
          `Keep the backup codes provided when you enable 2FA; losing your phone without them can lock you out of your own account.`,
        ],
      },
      {
        heading: `What not to do`,
        list: [
          `Do not build passwords from personal information: names, birthdays, pets, favourite teams or your street are easy to find online.`,
          `Do not rely on predictable substitutions such as “P@ssw0rd”: cracking tools try them automatically.`,
          `Do not change one character to make a “new” password (Password1, Password2…): if the old one leaks, the new one is easily guessed.`,
          `Do not send passwords by email or chat, and do not keep them in a plain text file or a note on your desk.`,
          `Do not type a password into a page you reached through a link in an unexpected message; open the site yourself instead.`,
          `Do not change strong, unique passwords on a fixed schedule for no reason. Current guidance, such as NIST's digital identity guidelines, recommends changing a password when there is a sign it has been compromised, not routinely, because forced rotation pushes people towards weaker, predictable variants.`,
        ],
      },
      {
        heading: `Generate passwords the safe way`,
        paragraphs: [
          `To get the benefit of all the calculations above, the password must come from a good source of randomness. The Toolvance password generator uses your browser's cryptographically secure generator, shows the entropy of each password in bits, and runs entirely on your device: nothing is sent or stored. Generate a password, save it straight into your password manager, and you will never need to remember it.`,
        ],
      },
    ],
    relatedTool: 'password-generator',
  },
  fr: {
    slug: `creer-un-mot-de-passe-robuste`,
    title: `Créer et gérer des mots de passe robustes`,
    metaTitle: `Créer un mot de passe robuste | Toolvance`,
    metaDescription: `Ce qui rend un mot de passe robuste : l'entropie chiffrée, la longueur face à la complexité, gestionnaires, mots de passe uniques, 2FA et erreurs à éviter.`,
    publishedAt: `2026-11-30`,
    summary: `Une explication claire de la robustesse d'un mot de passe, chiffres à l'appui, et les quelques habitudes qui protègent vraiment vos comptes.`,
    intro: [
      `La plupart des conseils sur les mots de passe se résument à des règles : au moins une majuscule, un chiffre, un caractère spécial. Ces règles produisent des mots de passe comme « Soleil2026! », qui cochent toutes les cases et figurent pourtant parmi les premiers essais d'un attaquant. La robustesse ne dépend pas des types de caractères employés, mais du nombre de possibilités qu'un attaquant doit passer en revue.`,
      `Ce guide explique comment la mesurer, pourquoi la longueur compte davantage que la complexité, et comment organiser vos mots de passe pour qu'un mot de passe solide reste pratique au quotidien.`,
    ],
    sections: [
      {
        heading: `L'entropie : mesurer la robustesse en bits`,
        paragraphs: [
          `Quand un mot de passe est tiré au hasard, sa robustesse se calcule. Si chaque caractère est choisi parmi N caractères possibles et que le mot de passe en compte L, il existe N puissance L mots de passe possibles. L'entropie exprime ce nombre en bits : L × log2(N). Chaque bit double le nombre de possibilités : 40 bits sont deux fois plus difficiles à deviner que 39, et mille fois plus que 30.`,
          `Prenons un exemple. Soit 8 lettres minuscules tirées au hasard. Le jeu compte 26 caractères et log2(26) vaut environ 4,7 : le mot de passe a donc 8 × 4,7 ≈ 37,6 bits d'entropie, soit environ 209 milliards de combinaisons. Imaginons maintenant une attaque hors ligne : l'attaquant a dérobé une base d'empreintes de mots de passe et peut tester dix milliards d'essais par seconde, un chiffre retenu ici à titre d'illustration. Passer en revue toutes les combinaisons prendrait environ 21 secondes.`,
          `Gardons 8 caractères, mais tirés parmi 89 (minuscules, majuscules, chiffres et 27 symboles) : log2(89) vaut environ 6,48, d'où 8 × 6,48 ≈ 51,8 bits. À la même vitesse, épuiser toutes les combinaisons prend environ quatre jours et demi. C'est mieux, mais toujours à portée.`,
          `Dans la réalité, la vitesse d'attaque varie énormément. Un site qui stocke les mots de passe avec une fonction de hachage volontairement lente, comme bcrypt ou Argon2, ralentit l'attaquant de plusieurs ordres de grandeur, tandis qu'une base mal protégée lui permet d'aller bien plus vite. Comme on ne sait jamais à quel type de site on a affaire, mieux vaut prévoir une marge confortable.`,
        ],
      },
      {
        heading: `Pourquoi la longueur l'emporte sur la complexité`,
        paragraphs: [
          `Poursuivons avec 16 lettres minuscules aléatoires : 16 × 4,7 ≈ 75,2 bits. À dix milliards d'essais par seconde, tester toutes les combinaisons prendrait bien plus de cent mille ans. Doubler la longueur d'un mot de passe en minuscules a donc eu bien plus d'effet qu'ajouter majuscules, chiffres et symboles à un mot de passe court, parce que la longueur se trouve dans l'exposant.`,
          `En combinant les deux, les chiffres deviennent considérables : 16 caractères aléatoires parmi les 89 donnent environ 104 bits. Au-delà d'une centaine de bits, la force brute n'est plus une menace réaliste ; les points faibles deviennent la réutilisation, l'hameçonnage et les logiciels malveillants.`,
          `Une condition essentielle : ces calculs ne valent que pour des mots de passe générés au hasard. Un mot de passe inventé, comme un prénom suivi d'une année et d'un point d'exclamation, suit des schémas que les outils de cassage testent en priorité. Sa robustesse réelle est très inférieure à ce que suggère sa longueur, et aucune formule ne peut la sauver.`,
          `Les phrases de passe appliquent la même logique avec des mots au lieu de caractères. Avec une liste de 7 776 mots, la taille utilisée par la méthode Diceware, chaque mot tiré au hasard apporte environ 12,9 bits. Cinq mots aléatoires donnent environ 64,6 bits, six environ 77,5 bits, tout en restant bien plus faciles à retenir et à taper qu'une suite de symboles. Les mots doivent être tirés au sort, pas choisis par vous ; une citation célèbre ou des paroles de chanson ne conviennent pas.`,
        ],
      },
      {
        heading: `Un mot de passe par compte, rangé dans un gestionnaire`,
        paragraphs: [
          `La plupart des comptes piratés ne le sont pas grâce à une devinette astucieuse, mais à cause de la réutilisation. Quand un site subit une fuite, les attaquants essaient les couples e-mail et mot de passe dérobés sur de nombreux autres services : c'est le « credential stuffing », ou bourrage d'identifiants. Si vous réutilisez un mot de passe, sa robustesse ne compte plus : c'est le site le moins bien protégé auquel vous vous êtes inscrit qui décide de la sécurité de tous les autres.`,
          `Personne ne peut retenir une centaine de mots de passe aléatoires différents, et personne ne devrait essayer. Un gestionnaire de mots de passe les conserve dans un coffre chiffré, les saisit à votre place et sait généralement les générer. Celui intégré à votre navigateur ou à votre système d'exploitation représente déjà un net progrès par rapport à la réutilisation ; les gestionnaires dédiés ajoutent le partage, les alertes de fuite et la synchronisation sur tous vos appareils.`,
          `Le coffre est protégé par un mot de passe maître, le seul qu'il faut vraiment retenir. Il doit être long, unique et n'être utilisé nulle part ailleurs : une phrase de passe aléatoire de cinq ou six mots convient très bien. Protégez aussi le coffre par une double authentification et rangez ses codes de récupération en lieu sûr, hors ligne.`,
        ],
      },
      {
        heading: `Ajouter un second facteur`,
        paragraphs: [
          `La double authentification (2FA) demande un élément en plus du mot de passe : un mot de passe volé ne suffit alors plus pour se connecter. Activez-la d'abord sur les comptes qui donnent accès à tous les autres : votre adresse e-mail principale, votre gestionnaire de mots de passe, votre banque et le compte cloud de votre téléphone.`,
        ],
        list: [
          `Les clés d'accès (passkeys) et les clés de sécurité physiques sont les options les plus sûres : liées au vrai site, elles résistent à l'hameçonnage.`,
          `Les applications d'authentification, qui affichent un code à six chiffres renouvelé toutes les 30 secondes, sont un choix solide et largement pris en charge.`,
          `Les codes reçus par SMS constituent la forme la plus fragile, exposée à l'usurpation de carte SIM, mais restent bien préférables à un mot de passe seul.`,
          `Conservez les codes de secours fournis à l'activation : sans eux, la perte de votre téléphone peut vous fermer l'accès à votre propre compte.`,
        ],
      },
      {
        heading: `Les erreurs à éviter`,
        list: [
          `Ne construisez pas un mot de passe à partir d'informations personnelles : prénoms, dates de naissance, animaux, club favori ou nom de rue se trouvent facilement en ligne.`,
          `Ne comptez pas sur des substitutions prévisibles comme « P@ssw0rd » : les outils de cassage les testent automatiquement.`,
          `Ne modifiez pas un seul caractère pour obtenir un « nouveau » mot de passe (MotDePasse1, MotDePasse2…) : si l'ancien fuite, le nouveau se devine sans peine.`,
          `N'envoyez pas de mot de passe par e-mail ou messagerie, et ne les gardez pas dans un fichier texte ou sur un post-it.`,
          `Ne saisissez jamais un mot de passe sur une page atteinte via le lien d'un message inattendu ; ouvrez plutôt le site vous-même.`,
          `Ne changez pas sans raison un mot de passe robuste et unique à date fixe. Les recommandations actuelles, comme les lignes directrices du NIST américain sur l'identité numérique, préconisent de le changer en cas de soupçon de compromission, pas de manière systématique : la rotation forcée pousse vers des variantes plus faibles et prévisibles.`,
        ],
      },
      {
        heading: `Générer ses mots de passe en toute sécurité`,
        paragraphs: [
          `Pour profiter de tous les calculs ci-dessus, le mot de passe doit provenir d'une bonne source d'aléa. Le générateur de mots de passe de Toolvance utilise le générateur cryptographiquement sûr de votre navigateur, affiche l'entropie de chaque mot de passe en bits et fonctionne entièrement sur votre appareil : rien n'est envoyé ni enregistré. Générez un mot de passe, enregistrez-le directement dans votre gestionnaire, et vous n'aurez jamais à le retenir.`,
        ],
      },
    ],
    relatedTool: 'password-generator',
  },
};
