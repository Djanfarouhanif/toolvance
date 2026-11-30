import { Lang, ToolContent } from '../types';

export const passwordGeneratorContent: Record<Lang, ToolContent> = {
  en: {
    title: `Password Generator`,
    metaTitle: `Secure Random Password Generator | Toolvance`,
    metaDescription: `Generate strong random passwords from 4 to 128 characters with the Web Crypto API. Choose character sets, skip ambiguous characters, see entropy in bits.`,
    tagline: `Create truly random passwords in your browser, with the length and characters you choose and an honest strength estimate.`,
    sections: [
      {
        heading: `What this password generator does`,
        paragraphs: [
          `The generator builds random passwords from 4 to 128 characters long (16 by default) using any combination of four character sets: lowercase letters, uppercase letters, digits and symbols. You can produce up to 20 passwords in one go, copy any of them with a single click, and see an estimate of each password's strength expressed in bits of entropy.`,
          `It is meant for anyone who needs a password nobody could guess: creating a new online account, replacing a password that was reused or exposed in a breach, setting a Wi-Fi key, or filling the password field of a password manager entry. Administrators can also use it to produce a batch of temporary passwords for new users, to be changed at first login.`,
        ],
      },
      {
        heading: `How to generate a password`,
        ordered: true,
        list: [
          `Set the length with the slider or the number field. Sixteen characters is a sound default; go longer whenever the website accepts it.`,
          `Tick the character sets you want: lowercase, uppercase, digits and symbols. If a site rejects certain symbols, untick symbols and compensate with a few extra characters of length.`,
          `Enable “exclude ambiguous characters” if the password will be read on paper or typed by hand, so that characters such as I, l, 1, O, 0 and | are left out.`,
          `Choose how many passwords to generate, from 1 to 20, and click Generate.`,
          `Check the strength indicator, click the copy button next to the password you want, and paste it straight into the website or your password manager.`,
        ],
      },
      {
        heading: `Which settings for which situation`,
        list: [
          `Account stored in a password manager: 20 characters or more with all four sets. You will never type it, so length costs you nothing.`,
          `Password you must type on a TV, console or phone keyboard: lowercase and digits only, ambiguous characters excluded, and a longer length (around 20) to keep the entropy high despite the smaller pool.`,
          `Wi-Fi network key: WPA2 and WPA3 personal passphrases accept 8 to 63 characters, so a 20 to 30 character password without ambiguous characters is easy to share and very hard to crack.`,
          `Sites with strict or outdated rules: if a site caps length or forbids some symbols, use the longest length it accepts and keep the sets it allows.`,
          `Batch of temporary passwords: generate up to 20 at once and give each person a different one.`,
        ],
      },
      {
        heading: `How the randomness and strength are computed`,
        paragraphs: [
          `Every character comes from crypto.getRandomValues, the cryptographically secure random number generator of the Web Crypto API, which draws on randomness supplied by your operating system. The tool never uses Math.random, whose output is not designed to be unpredictable.`,
          `Turning a random number into a character naively, with a modulo operation, would make some characters slightly more frequent than others whenever the pool size does not divide the range of random values evenly. To avoid this modulo bias, the generator uses rejection sampling: random values that fall into the uneven remainder are discarded and drawn again, so every character in the pool has exactly the same probability.`,
          `The generator also guarantees that at least one character from each selected set appears in the password. It places one character from every set, fills the remaining positions from the full pool, then mixes everything with a Fisher–Yates shuffle driven by the same secure random source, so the guaranteed characters do not sit at predictable positions.`,
          `Strength is estimated as entropy in bits: length × log2(pool size). With all four sets enabled the pool holds 89 characters, so a 16-character password scores about 16 × 6.48 ≈ 104 bits. The labels are: very weak below 28 bits, weak below 36, reasonable below 60, strong below 100 and very strong at 100 bits or more. Each extra bit doubles the number of guesses an attacker would need.`,
        ],
      },
      {
        heading: `Privacy: passwords are generated on your device`,
        paragraphs: [
          `Passwords are created by JavaScript running in your browser. They are never sent over the network, never written to a database and never stored in cookies or local storage. Once you close or reload the page, they no longer exist anywhere except where you pasted them. The copy button only places the selected password on your clipboard; some systems keep a clipboard history, so clear it if you share your computer.`,
        ],
      },
      {
        heading: `Limits and good practice`,
        list: [
          `The entropy figure is accurate only for randomly generated passwords like these. It says nothing about a password you invent yourself, which is usually much weaker than its length suggests.`,
          `Requiring one character from each selected set slightly reduces the theoretical entropy, because passwords missing a set are never produced. The real figure is therefore a little below the displayed one; the difference is negligible for long passwords.`,
          `Excluding ambiguous characters shrinks the pool, which lowers the entropy per character. Add a couple of characters of length to compensate.`,
          `A strong password does not protect you if it is reused. Use a different password for every account and keep them in a password manager.`,
          `Turn on two-factor authentication wherever it is available: it protects the account even if the password leaks.`,
        ],
      },
    ],
    faq: [
      {
        q: `Is it safe to generate a password on a website?`,
        a: `It is safe when, as here, the password is generated locally by your browser and never transmitted. You can check this yourself by disconnecting from the internet once the page is loaded: generation still works.`,
      },
      {
        q: `How long should my password be?`,
        a: `For passwords stored in a password manager, 16 to 20 characters with all character sets is a solid choice, and longer is better if the site allows it. If you must type the password by hand, prefer more length over more symbols.`,
      },
      {
        q: `What does entropy in bits mean?`,
        a: `It measures how many possibilities an attacker would have to try. A password with n bits of entropy is one among 2 to the power of n equally likely possibilities, so each extra bit doubles the work needed to guess it.`,
      },
      {
        q: `Why exclude ambiguous characters?`,
        a: `Characters such as I, l, 1, O, 0 and | look alike in many fonts. Excluding them avoids errors when a password is read aloud, printed or copied by hand. It slightly reduces the pool, so use a slightly longer password.`,
      },
      {
        q: `Which symbols can appear in the password?`,
        a: `The symbol set is: ! @ # $ % ^ & * ( ) - _ = + [ ] { } ; : , . < > ? / ~. If a website refuses some of them, untick the symbols option and increase the length instead.`,
      },
      {
        q: `Does Toolvance keep a copy of the passwords?`,
        a: `No. Passwords exist only in your browser tab. They are not sent to a server, not logged and not saved, which means they cannot be recovered after you leave the page.`,
      },
      {
        q: `Why does every password contain at least one digit and one symbol?`,
        a: `Only when those sets are ticked: for every selected set, the generator guarantees at least one character from it, because many websites require one of each. The positions are then shuffled randomly.`,
      },
      {
        q: `Can I generate a passphrase made of words?`,
        a: `Not with this tool: it generates passwords made of random characters. Passphrases built from randomly chosen dictionary words are another good option, especially for a master password you need to memorise.`,
      },
    ],
  },
  fr: {
    title: `Générateur de mots de passe`,
    metaTitle: `Générateur de mots de passe sécurisés | Toolvance`,
    metaDescription: `Générez des mots de passe aléatoires robustes de 4 à 128 caractères grâce à Web Crypto. Choix des caractères, exclusion des ambigus, entropie affichée en bits.`,
    tagline: `Créez des mots de passe réellement aléatoires dans votre navigateur, avec la longueur et les caractères de votre choix.`,
    sections: [
      {
        heading: `À quoi sert ce générateur`,
        paragraphs: [
          `Le générateur crée des mots de passe aléatoires de 4 à 128 caractères (16 par défaut) à partir de quatre familles de caractères, combinables librement : minuscules, majuscules, chiffres et symboles. Vous pouvez en produire jusqu'à 20 d'un coup, copier chacun d'un clic et consulter une estimation de sa robustesse exprimée en bits d'entropie.`,
          `Il s'adresse à tous ceux qui ont besoin d'un mot de passe impossible à deviner : ouverture d'un nouveau compte, remplacement d'un mot de passe réutilisé ou exposé dans une fuite de données, clé Wi-Fi, ou nouvelle entrée dans un gestionnaire de mots de passe. Un administrateur peut aussi générer une série de mots de passe provisoires pour de nouveaux utilisateurs, à changer dès la première connexion.`,
        ],
      },
      {
        heading: `Générer un mot de passe pas à pas`,
        ordered: true,
        list: [
          `Réglez la longueur avec le curseur ou le champ numérique. Seize caractères constituent une bonne base ; allez au-delà dès que le site l'accepte.`,
          `Cochez les familles de caractères souhaitées : minuscules, majuscules, chiffres, symboles. Si un site refuse certains symboles, décochez-les et ajoutez quelques caractères de longueur.`,
          `Activez l'option « exclure les caractères ambigus » si le mot de passe doit être lu sur papier ou recopié à la main : I, l, 1, O, 0, | et leurs semblables seront écartés.`,
          `Choisissez le nombre de mots de passe à générer, de 1 à 20, puis cliquez sur Générer.`,
          `Vérifiez l'indicateur de robustesse, cliquez sur le bouton de copie du mot de passe retenu et collez-le directement dans le site ou dans votre gestionnaire.`,
        ],
      },
      {
        heading: `Quels réglages selon la situation`,
        list: [
          `Compte enregistré dans un gestionnaire de mots de passe : 20 caractères ou plus, toutes familles cochées. Vous ne le taperez jamais, la longueur ne vous coûte donc rien.`,
          `Mot de passe à saisir sur une télévision, une console ou un clavier de téléphone : minuscules et chiffres seulement, caractères ambigus exclus, et une longueur accrue (une vingtaine de caractères) pour compenser le jeu de caractères réduit.`,
          `Clé Wi-Fi : les phrases de passe WPA2 et WPA3 personnelles acceptent de 8 à 63 caractères ; une clé de 20 à 30 caractères sans caractères ambigus se partage facilement et résiste très bien aux attaques.`,
          `Sites aux règles strictes ou datées : si la longueur est plafonnée ou certains symboles interdits, prenez la longueur maximale autorisée et gardez les familles acceptées.`,
          `Lot de mots de passe provisoires : générez-en jusqu'à 20 à la fois et attribuez-en un différent à chaque personne.`,
        ],
      },
      {
        heading: `Comment l'aléatoire et la robustesse sont calculés`,
        paragraphs: [
          `Chaque caractère provient de crypto.getRandomValues, le générateur de nombres aléatoires cryptographiquement sûr de l'API Web Crypto, alimenté par l'aléa fourni par votre système d'exploitation. L'outil n'utilise jamais Math.random, dont les résultats ne sont pas conçus pour être imprévisibles.`,
          `Convertir naïvement un nombre aléatoire en caractère avec un modulo rendrait certains caractères un peu plus fréquents que d'autres dès que la taille du jeu de caractères ne divise pas exactement la plage des valeurs possibles. Pour éviter ce biais de modulo, le générateur pratique l'échantillonnage par rejet : les valeurs qui tombent dans le reste inégal sont écartées et retirées au sort, si bien que chaque caractère a exactement la même probabilité.`,
          `Le générateur garantit aussi la présence d'au moins un caractère de chaque famille cochée. Il place un caractère de chaque famille, complète avec des caractères tirés dans l'ensemble du jeu, puis mélange le tout avec l'algorithme de Fisher-Yates, piloté par la même source aléatoire sûre : les caractères imposés n'occupent donc pas de position prévisible.`,
          `La robustesse est estimée par l'entropie en bits : longueur × log2(taille du jeu). Avec les quatre familles, le jeu compte 89 caractères ; un mot de passe de 16 caractères atteint donc environ 16 × 6,48 ≈ 104 bits. Les niveaux affichés sont : très faible sous 28 bits, faible sous 36, correct sous 60, fort sous 100 et très fort à partir de 100 bits. Chaque bit supplémentaire double le nombre d'essais nécessaires à un attaquant.`,
        ],
      },
      {
        heading: `Confidentialité : tout est généré sur votre appareil`,
        paragraphs: [
          `Les mots de passe sont créés par du JavaScript exécuté dans votre navigateur. Ils ne transitent jamais sur le réseau, ne sont inscrits dans aucune base de données et ne sont stockés ni dans un cookie ni dans le stockage local. Une fois la page fermée ou rechargée, ils n'existent plus que là où vous les avez collés. Le bouton de copie place simplement le mot de passe dans le presse-papiers ; certains systèmes conservent un historique du presse-papiers, pensez à le vider sur un ordinateur partagé.`,
        ],
      },
      {
        heading: `Limites et bonnes pratiques`,
        list: [
          `Le calcul d'entropie n'est valable que pour des mots de passe tirés au hasard comme ceux-ci. Il ne dit rien d'un mot de passe inventé de tête, généralement bien plus faible que sa longueur ne le laisse croire.`,
          `Imposer un caractère de chaque famille réduit légèrement l'entropie théorique, puisque les combinaisons auxquelles il manque une famille ne sont jamais produites. La valeur réelle est donc un peu inférieure à celle affichée ; l'écart est négligeable pour un mot de passe long.`,
          `Exclure les caractères ambigus réduit le jeu disponible et donc l'entropie par caractère : ajoutez un ou deux caractères pour compenser.`,
          `Un mot de passe robuste ne protège de rien s'il est réutilisé. Utilisez-en un différent par compte et confiez-les à un gestionnaire de mots de passe.`,
          `Activez la double authentification partout où elle est proposée : elle protège le compte même si le mot de passe fuite.`,
        ],
      },
    ],
    faq: [
      {
        q: `Est-ce prudent de générer un mot de passe sur un site web ?`,
        a: `Oui, à condition que le mot de passe soit créé localement par le navigateur et jamais transmis, ce qui est le cas ici. Vous pouvez le vérifier : une fois la page chargée, coupez votre connexion internet, la génération fonctionne toujours.`,
      },
      {
        q: `Quelle longueur choisir ?`,
        a: `Pour un mot de passe conservé dans un gestionnaire, 16 à 20 caractères avec toutes les familles constituent un excellent choix, et davantage si le site l'accepte. Pour un mot de passe à taper à la main, misez plutôt sur la longueur que sur les symboles.`,
      },
      {
        q: `Que signifie l'entropie en bits ?`,
        a: `Elle mesure le nombre de possibilités qu'un attaquant devrait essayer. Un mot de passe de n bits d'entropie est une possibilité parmi 2 puissance n, toutes aussi probables : chaque bit supplémentaire double l'effort nécessaire pour le deviner.`,
      },
      {
        q: `Pourquoi exclure les caractères ambigus ?`,
        a: `I, l, 1, O, 0 ou | se ressemblent dans de nombreuses polices. Les écarter évite les erreurs quand un mot de passe est dicté, imprimé ou recopié. Le jeu de caractères étant un peu plus petit, allongez légèrement le mot de passe.`,
      },
      {
        q: `Quels symboles peuvent apparaître ?`,
        a: `Les symboles utilisés sont : ! @ # $ % ^ & * ( ) - _ = + [ ] { } ; : , . < > ? / ~. Si un site en refuse certains, décochez l'option symboles et augmentez la longueur.`,
      },
      {
        q: `Toolvance conserve-t-il une copie des mots de passe ?`,
        a: `Non. Les mots de passe n'existent que dans votre onglet : ils ne sont ni envoyés à un serveur, ni journalisés, ni enregistrés, et ne peuvent donc pas être récupérés après votre départ de la page.`,
      },
      {
        q: `Pourquoi mon mot de passe contient-il toujours un chiffre et un symbole ?`,
        a: `Uniquement si ces familles sont cochées : pour chaque famille sélectionnée, le générateur garantit au moins un caractère de cette famille, car de nombreux sites en exigent un de chaque. Les positions sont ensuite mélangées au hasard.`,
      },
      {
        q: `Puis-je générer une phrase de passe composée de mots ?`,
        a: `Pas avec cet outil, qui produit des suites de caractères aléatoires. Les phrases de passe formées de mots tirés au hasard dans un dictionnaire sont une autre bonne option, notamment pour un mot de passe maître à retenir.`,
      },
    ],
  },
};
