import { links, site } from "./site.mjs";

const contact = `<a href="mailto:${site.publisher.email}">${site.publisher.email}</a>`;
const publisher = `<strong>${site.publisher.name}</strong><br>${contact}`;
const link = (url, label) => `<a href="${url}">${label}</a>`;
const section = (id, title, html) => ({ id, title, html });

// Keep the instructions identical across privacy, terms and support in each language.
const deletion = {
  fr: `<p>Dans <strong>Réglages → Compte → Supprimer mon compte Kezumi</strong>, confirme la suppression. Kezumi révoque la connexion Apple quand c’est possible. Si l’app te le demande, retire aussi son autorisation dans les réglages de ton compte Apple.</p>
          <p>Kezumi attend la confirmation de la suppression du profil d’achat associé chez RevenueCat avant de supprimer le compte, la progression et les sujets personnels dans Supabase. L’app nettoie ensuite les données du compte sur cet iPhone. Si l’opération reste en attente, choisis « Reprendre la suppression ». Effacer uniquement les données locales ne confirme pas la suppression à distance.</p>
          <p><strong>Supprimer l’app ou le compte ne résilie pas l’abonnement Apple.</strong> Pour arrêter le renouvellement, utilise ${link(links.appleSubscriptions, "les abonnements de l’App Store")}. Les archives d’achat d’Apple restent soumises à ses propres règles.</p>`,
  en: `<p>Go to <strong>Settings → Account → Delete my Kezumi account</strong> and confirm deletion. Kezumi revokes Sign in with Apple when possible. If prompted, also remove Kezumi’s authorization in your Apple Account settings.</p>
          <p>Kezumi waits for confirmation that RevenueCat has deleted the associated purchase profile before deleting your account, progress and personal subjects from Supabase. The app then clears account data on this iPhone. If deletion is pending, choose “Resume deletion”. Clearing local data alone does not confirm deletion on the server.</p>
          <p><strong>Deleting the app or your account does not cancel your Apple subscription.</strong> To stop renewal, use ${link(links.appleSubscriptions, "App Store subscriptions")}. Apple retains its own purchase records under its policies.</p>`,
};

const restoration = {
  fr: `<p>Pour retrouver un abonnement actif, vérifie que l’App Store utilise le compte Apple qui a payé. Connecte-toi au compte Kezumi voulu et choisis « Restaurer mes achats » en ligne. Cela fonctionne aussi avec un nouveau compte après suppression de l’ancien. Si le transfert est confirmé, le compte précédent perd cet accès Premium. La progression et les sujets ne sont pas transférés.</p>`,
  en: `<p>To restore an active subscription, make sure the App Store is using the Apple Account that paid for it. Sign in to the intended Kezumi account and choose “Restore my purchases” online. You can also use a new account after deleting the old one. A confirmed transfer removes that Premium access from the previous account. Progress and subjects do not transfer.</p>`,
};

export const content = {
  fr: {
    home: {
      title: "Les informations utiles, au même endroit.",
      intro:
        "Confidentialité, abonnement et utilisation de Kezumi. Des réponses accessibles avant de commencer et à tout moment dans l’app.",
      eyebrow: "Kezumi · Informations légales",
      privacy:
        "Comprendre les données utilisées par Kezumi, leur conservation et tes droits.",
      terms:
        "Retrouver les règles d’utilisation et le fonctionnement des abonnements.",
      support: "Gérer ton abonnement, supprimer ton compte ou nous contacter.",
    },
    privacy: {
      title: "Politique de confidentialité",
      intro:
        "Tes progrès servent à apprendre. Voici les données utilisées pour faire fonctionner Kezumi et les moyens de garder la main.",
      summary:
        "La sélection d’apps protégées reste sur ton iPhone. Kezumi utilise Supabase pour ton compte et ta progression, Apple et RevenueCat pour les abonnements. La création par IA, lorsqu’elle est disponible, nécessite ton accord avant tout envoi à Anthropic. Aucune publicité ni suivi publicitaire.",
      sections: [
        section(
          "responsable",
          "1. Qui est responsable des données ?",
          `<p>L’éditeur de Kezumi est responsable du traitement de tes données.</p><address>${publisher}</address><p>Cette politique couvre l’app iOS Kezumi, sa version de développement Kezumi DEV et ces pages d’information. Les environnements DEV et PROD sont séparés.</p>`,
        ),
        section(
          "donnees",
          "2. Les données utilisées dans l’app",
          `<div class="table-scroll"><table><caption>Données, utilisation et emplacement principal</caption><thead><tr><th>Données</th><th>Pourquoi ?</th><th>Où ?</th></tr></thead><tbody>
          <tr><td>Identifiant technique de compte invité ; puis identifiant de compte, informations de connexion Apple, nom et adresse e-mail si fournis par Apple, y compris une adresse de relais privé.</td><td>Créer une session, associer Apple au compte et retrouver la progression. Un invité est pseudonyme, pas nécessairement anonyme.</td><td>iPhone, Apple et Supabase.</td></tr>
          <tr><td>Questions répondues, choix, réussite, sessions, dates et crédits XP ; statistiques et maîtrise calculées à partir de ces événements.</td><td>Sauvegarder les réponses, éviter les doubles crédits et synchroniser la progression.</td><td>SQLite sur l’iPhone et Supabase pour le journal synchronisé.</td></tr>
          <tr><td>Catalogue en cache, sujets sélectionnés, difficulté, préférences et quiz en cours avec son pool figé.</td><td>Fonctionner hors ligne et reprendre une session interrompue.</td><td>iPhone. Le checkpoint du quiz et les préférences locales ne sont pas le journal synchronisé.</td></tr>
          <tr><td>Jetons opaques des apps choisies dans le sélecteur Apple, autorisation Screen Time, horaires, pauses, accès temporaires et journal technique local.</td><td>Appliquer la protection et vérifier le déblocage/reblocage.</td><td>iPhone et extensions Screen Time, via un espace local partagé. Ces jetons et la liste des apps protégées ne sont pas envoyés à Supabase ou RevenueCat par Kezumi.</td></tr>
          <tr><td>Identifiant de compte Kezumi, produit acheté, transactions, état de l’essai, échéance et droits ; informations techniques reçues par le SDK (appareil, système, langue et pays du store notamment).</td><td>Valider les achats, afficher les offres, restaurer les droits et prévenir la fraude.</td><td>Apple et RevenueCat ; cache de droits sur l’iPhone.</td></tr>
          <tr><td>Création facultative de sujets par IA. Idée, précisions, langue, notes, PDF et photos que tu choisis, avec les éventuelles métadonnées intégrées aux fichiers.</td><td>Préparer le sujet, créer et vérifier les questions, les corriger si besoin. Kezumi extrait aussi le texte des PDF pour contrôler les références.</td><td>Le brouillon reste sur ton iPhone. Quand tu touches « Envoyer », Kezumi transmet ta demande et les fichiers eux-mêmes à Anthropic via Supabase.</td></tr>
          <tr><td>Aperçu, sujet privé, questions, extraits cités, état de la création, consommation et coûts techniques.</td><td>Afficher et retrouver le sujet, suivre le quota et limiter les abus.</td><td>iPhone et Supabase. Anthropic traite aussi les réponses générées.</td></tr>
          <tr><td>Adresse IP, requêtes et traces techniques de service ; messages et coordonnées envoyés volontairement au support.</td><td>Acheminer les requêtes, sécuriser les services et traiter les demandes.</td><td>Prestataires techniques concernés et messagerie de l’éditeur.</td></tr>
        </tbody></table></div><p>Kezumi ne reçoit pas ton numéro de carte bancaire ni ton mot de passe Apple. Le nom et l’e-mail du compte ne sont pas transmis à RevenueCat par cette intégration. La démo ne crédite pas de progression réelle.</p>`,
        ),
        section(
          "finalites",
          "3. Finalités et bases juridiques",
          `<ul>
          <li>L’exécution du contrat permet de fournir la connexion, les quiz, la synchronisation et les droits d’abonnement.</li>
          <li>En touchant « Envoyer », tu autorises Kezumi à transmettre ces contenus à Anthropic pour créer ton sujet. Tu peux quitter l’écran sans rien envoyer et continuer à utiliser les autres fonctions de ton offre. Tu peux retirer ton consentement en nous écrivant à ${contact}. Le retrait ne remet pas en cause la licéité des traitements déjà effectués avec ton accord.</li>
          <li>La sécurité, la prévention des abus, le diagnostic nécessaire et la réponse aux demandes générales relèvent de l’intérêt légitime à protéger et exploiter le service. Tu peux t’y opposer selon ta situation.</li>
          <li>Les obligations légales applicables peuvent imposer la conservation de justificatifs ou la réponse à une demande légale.</li>
          </ul><p>Les autorisations iOS pour Screen Time, les notifications ou l’appareil photo sont indépendantes de cet accord. Tu peux les retirer dans les réglages iOS, ce qui peut limiter les fonctions correspondantes.</p>`,
        ),
        section(
          "prestataires",
          "4. Destinataires et transferts",
          `<p>L’éditeur et les prestataires suivants traitent les données nécessaires à leur rôle.</p><ul>
          <li><strong>Supabase</strong> assure l’authentification, le stockage du compte, de la progression et des sujets, et le traitement des demandes de création. Les projets utilisent la région européenne eu-west-1. ${link(links.supabasePrivacy, "Confidentialité")} · ${link(links.supabaseDpa, "Accord de traitement des données")}.</li>
          <li><strong>Anthropic</strong> fournit le service d’IA utilisé pour préparer, générer et vérifier les sujets personnels demandés. ${link(links.anthropicDpa, "Accord de traitement des données")}.</li>
          <li><strong>RevenueCat</strong> valide les achats, gère les droits et fournit des statistiques d’abonnement. ${link(links.revenuecatPrivacy, "Confidentialité")} · ${link(links.revenuecatDpa, "Accord de traitement des données")}.</li>
          <li><strong>Apple</strong> gère la connexion Apple, Screen Time, l’App Store et les paiements selon ${link(links.applePrivacy, "ses propres règles")}.</li></ul>
          <p>Malgré la région européenne de la base, la création par IA, le support, les transactions et certains sous-traitants peuvent impliquer des traitements hors de l’Espace économique européen, notamment aux États-Unis. Les accords de traitement des prestataires décrivent leurs garanties, dont les clauses contractuelles types lorsqu’elles sont applicables. Tu peux nous contacter pour en savoir plus.</p>
          <p>Kezumi ne vend pas tes données et n’intègre aucune publicité. Les données peuvent aussi être communiquées lorsque la loi l’exige ou pour défendre un droit dans un litige.</p>`,
        ),
        section(
          "conservation",
          "5. Conservation",
          `<ul>
          <li><strong>Compte et progression.</strong> Ils restent disponibles tant que le compte existe, y compris après expiration de l’abonnement, et sont retirés du service actif à la suppression confirmée du compte.</li>
          <li><strong>Brouillons et originaux.</strong> Un brouillon peut rester sur l’iPhone pour réessayer. Sur les serveurs de Kezumi, les originaux sont retirés en fin de traitement ou si une précision est nécessaire. Ils expirent au bout de 24 heures en cas d’abandon, puis une tâche planifiée les efface. Une demande de précision peut rester disponible pendant 24 heures.</li>
          <li><strong>Sujet privé.</strong> Son titre, sa description, ses questions et ses extraits peuvent reprendre tes contenus. Ils restent avec le sujet jusqu’à sa suppression ou celle du compte. Supprimer un sujet conserve ton historique d’apprentissage et le décompte des créations. Les relevés de coûts techniques peuvent subsister sans identifiant de compte après sa suppression.</li>
          <li><strong>Chez Anthropic.</strong> Selon sa ${link(links.anthropicRetention, "politique de conservation de l’API")}, Anthropic supprime normalement les entrées et sorties sous 30 jours. Des délais différents peuvent s’appliquer selon le contrat, la loi ou le contrôle des abus. En cas de signalement par ses systèmes de sécurité, Anthropic indique jusqu’à deux ans pour les contenus et sept ans pour les scores de classification. Effacer un sujet ou un compte Kezumi ne déclenche pas ${link(links.anthropicDeletion, "l’effacement immédiat d’un envoi chez Anthropic")}.</li>
          <li><strong>Données locales.</strong> La déconnexion réussie retire le journal de progression. Les préférences de protection peuvent rester sur l’appareil. Le journal Screen Time contient au plus 80 événements locaux récents.</li>
          <li><strong>Achats.</strong> Le profil d’achat sert à gérer les droits et les éventuelles réclamations jusqu’à sa suppression. Une restauration peut associer l’abonnement au profil d’un autre compte Kezumi. Des justificatifs peuvent rester soumis aux obligations légales des acteurs du paiement.</li>
          <li><strong>Support et traces techniques.</strong> La conservation dépend du traitement de la demande et des besoins de sécurité ou de preuve. Les traces et sauvegardes des prestataires suivent aussi leurs politiques de conservation. Leur effacement peut prendre plus de temps que celui des données du service actif.</li>
          </ul><p>Pour connaître les délais applicables à tes données ou demander leur effacement, écris à ${contact}.</p>`,
        ),
        section(
          "droits",
          "6. Tes choix et tes droits",
          `<p>Selon la réglementation applicable, tu peux demander l’accès, la rectification, l’effacement, la limitation, la portabilité et t’opposer à certains traitements. Écris à ${contact}, y compris si tu n’as plus accès à l’app. Une vérification proportionnée de ton identité peut être nécessaire. N’envoie pas ton mot de passe, ton reçu d’achat complet ou des documents d’identité sans demande justifiée.</p>
          ${deletion.fr}
          <p>Nous répondons aux demandes dans les délais légaux, en principe sous un mois, avec information si une prolongation légale est nécessaire. Tu peux adresser une réclamation à ${link(links.cnil, "la CNIL")} ou à l’autorité de protection des données compétente.</p>`,
        ),
        section(
          "securite",
          "7. Sécurité et utilisateurs mineurs",
          `<p>Les échanges avec les services distants utilisent HTTPS. L’accès aux données de progression est limité au compte concerné par des règles serveur. Ces mesures ne rendent pas un appareil ou un service infaillible : protège ton iPhone et ton compte Apple.</p><p>Kezumi n’est pas conçu spécifiquement pour collecter les données de jeunes enfants. Si tu es mineur, utilise le service avec les autorisations parentales et les conditions d’âge requises dans ton pays et par Apple. Contacte-nous si des données d’enfant ont été traitées sans l’autorisation requise.</p>`,
        ),
        section(
          "site",
          "8. Ces pages web et les changements de politique",
          `<p>Ce site statique est hébergé par <strong>GitHub Pages (GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis)</strong>. Il n’intègre aucun outil de mesure d’audience, publicité, formulaire de suivi ou cookie ajouté par Kezumi. Les polices et images sont servies depuis le même site. L’hébergeur reçoit néanmoins les données techniques nécessaires à la visite, dont l’adresse IP et des journaux de requêtes, selon ${link(links.githubPrivacy, "sa politique de confidentialité")}.</p><p>En cas de changement significatif, cette politique sera mise à jour et la date sera modifiée ; une information complémentaire dans l’app pourra être apportée si nécessaire. Pour toute question : ${contact}.</p>`,
        ),
      ],
    },
    terms: {
      title: "Conditions d’utilisation",
      intro:
        "Les règles pour apprendre avec Kezumi, gérer ton abonnement et garder le contrôle de la protection de tes apps.",
      summary:
        "Un quiz réussi peut autoriser temporairement une app que tu as choisie. Les formules mensuelle et annuelle donnent les mêmes droits. Tu peux toujours désactiver la protection et gérer ton compte sans abonnement actif.",
      sections: [
        section(
          "editeur",
          "1. Éditeur et portée",
          `<address>${publisher}</address><p>Ces conditions décrivent l’utilisation de Kezumi sur iPhone, y compris sa version de développement. Elles complètent le ${link(links.appleEula, "contrat de licence standard Apple")} et les ${link(links.appleTerms, "conditions des services Apple")} applicables aux achats App Store, sans remplacer les droits impératifs du consommateur.</p>`,
        ),
        section(
          "service",
          "2. Ce que propose Kezumi",
          `<p>Kezumi propose des quiz de micro-apprentissage et une protection des apps choisies via Screen Time d’Apple. Réussir un défi permet de demander un accès temporaire à l’app sélectionnée. L’accès et le reblocage dépendent de la confirmation d’iOS, des autorisations et des contraintes du système.</p>
          <p>Quand la création de sujets par IA est disponible, tu peux fournir une idée, des notes, des PDF ou des photos. En touchant « Envoyer », tu autorises Kezumi à transmettre ta demande et les fichiers choisis à Anthropic pour préparer le sujet, créer et vérifier les questions. Utilise uniquement des contenus que tu as le droit de transmettre. Évite les données sensibles ou confidentielles et les informations sur d’autres personnes.</p>
          <p>Les contenus pédagogiques, y compris les réponses et références générées par IA, peuvent comporter des erreurs. Vérifie les informations importantes à la source et signale les erreurs au support.</p>
          <p>La démonstration ne débloque aucune app. Les versions DEV et TestFlight sont des versions de test susceptibles de comporter des défauts. Les fonctions disponibles peuvent varier selon la version.</p>`,
        ),
        section(
          "compte",
          "3. Compte et utilisation individuelle",
          `<p>Tu peux découvrir la démo en tant qu’invité. Connecte-toi avec Apple pour accéder à ton compte Kezumi, acheter un abonnement ou le restaurer. Conserve l’accès au compte Apple utilisé pour payer et au compte Kezumi qui contient ta progression.</p>
          <p>L’abonnement est individuel. Une restauration peut transférer l’accès Premium entre comptes Kezumi. Les conditions figurent à la section <a href="#expiration">Restauration et perte des droits</a>.</p>
          <p>Respecte les droits sur les contenus et les règles du service. N’essaie pas d’accéder aux données d’un autre compte ou de perturber le service. Les mineurs doivent disposer des autorisations exigées par la loi locale et les règles Apple. Les achats sont effectués sous la responsabilité du titulaire du compte Apple.</p>`,
        ),
        section(
          "abonnements",
          "4. Abonnements, prix et essai",
          `<p>Les deux formules Premium donnent les mêmes droits au catalogue, aux quiz illimités et aux fonctions de protection disponibles dans l’app.</p>
          <ul><li>La formule <strong>mensuelle</strong> coûte 3,99 € par mois au tarif de référence en France, avec renouvellement mensuel jusqu’à résiliation.</li>
          <li>La formule <strong>annuelle</strong> coûte 19,99 € par an au tarif de référence en France, facturés en une fois à l’avance, avec renouvellement annuel jusqu’à résiliation.</li></ul>
          <p>Le prix, la devise, la période, les taxes et les offres peuvent varier selon le pays et la date. Les conditions affichées par l’App Store avant confirmation s’appliquent à ton achat. La formule mensuelle n’impose aucun engagement annuel.</p>
          <p>En France, l’offre d’essai gratuit actuellement prévue est de <strong>7 jours</strong> pour les personnes éligibles. Apple détermine ton éligibilité et indique la durée applicable avant l’achat. Sans résiliation dans le délai indiqué, la facturation débute à la fin de l’essai au tarif affiché. Les quiz hors démo et l’activation de la protection nécessitent un accès Premium actif.</p>
          <p>Si la création par IA est disponible, Premium permet de créer jusqu’à cinq sujets par mois civil (UTC). Seuls les sujets prêts sont décomptés. Supprimer un sujet ne rétablit pas ce crédit. Des limites de taille des fichiers, de fréquence et de coût de traitement peuvent empêcher une demande même si ton quota mensuel est encore disponible.</p>`,
        ),
        section(
          "paiement",
          "5. Paiement, renouvellement et résiliation",
          `<p>Apple traite le paiement sur ton compte Apple. L’abonnement se renouvelle automatiquement jusqu’à résiliation. Désactive le renouvellement avant l’échéance indiquée par Apple. Pour éviter la facturation après un essai, résilie au moins 24 heures avant sa fin.</p>
          <p>Dans Kezumi, choisis Réglages → Abonnement → Gérer mon abonnement ou ouvre ${link(links.appleSubscriptions, "la gestion des abonnements Apple")}. Vérifie auprès d’Apple la date de fin d’accès, notamment après la résiliation d’un essai, un remboursement ou une révocation.</p>
          <p>Une demande d’achat en attente, annulée ou non confirmée ne crée pas de droit Premium. Les éventuels changements de tarif sont présentés et appliqués selon les règles Apple et les obligations légales.</p>`,
        ),
        section(
          "expiration",
          "6. Restauration et perte des droits",
          `${restoration.fr}
          <p>La restauration ne déclenche aucun achat et ne réactive pas un abonnement expiré.</p>
          <p>Sans droit valide, les quiz réels et leur reprise ainsi que l’activation ou la reprise de protection sont indisponibles. Les sujets, l’historique et les réglages de compte restent accessibles. Quand une réponse récente confirme la perte des droits, Kezumi demande à iOS de suspendre la protection. Le réabonnement ne la réactive pas automatiquement.</p><p>Hors ligne, les droits déjà connus ne sont utilisés que jusqu’à l’échéance connue. Une erreur réseau seule n’est pas une confirmation d’expiration. La suspension à l’instant exact de l’expiration n’est pas garantie si l’app est fermée ou hors réseau. Tu peux toujours désactiver manuellement la protection, indépendamment de l’abonnement.</p>`,
        ),
        section(
          "suppression",
          "7. Compte, données et suppression",
          `<p>La <a href="../privacy/">politique de confidentialité</a> décrit les données utilisées et tes droits. Sans accès à l’app, demande la suppression à ${contact}.</p>
          ${deletion.fr}`,
        ),
        section(
          "garanties",
          "8. Fonctionnement, garanties et remboursements",
          `<p>Screen Time est un outil d’accompagnement volontaire. Kezumi ne garantit ni une réduction chiffrée du temps d’écran, ni un résultat pédagogique, ni un blocage infaillible. Les restrictions peuvent être affectées par les permissions, les changements iOS, la fermeture de l’app ou un défaut technique. Un message d’erreur ne doit pas être interprété comme une confirmation de protection ou de déblocage.</p><p>Les mises à jour peuvent corriger les défauts ou faire évoluer le service. Les changements substantiels ne suppriment pas les droits légaux ni les garanties applicables aux contenus et services numériques. Si le service ne fonctionne pas comme annoncé, contacte ${contact}.</p><p>Les demandes de remboursement d’un achat App Store peuvent être présentées à ${link(links.appleRefund, "Apple via reportaproblem.apple.com")}. Les droits légaux de rétractation, leurs éventuelles exceptions et les garanties du consommateur restent applicables selon le pays, les conditions d’achat et les consentements expressément recueillis ; le simple usage de Kezumi ne constitue pas une renonciation générale à ces droits.</p>`,
        ),
        section(
          "droit",
          "9. Contact et règlement des difficultés",
          `<p>Pour une réclamation, un problème d’achat ou une demande relative au compte : ${contact}. Décris le problème et ta version de l’app sans transmettre ton mot de passe Apple, les clés privées ou un reçu contenant des informations inutiles.</p><p>Ces conditions n’écartent aucune protection obligatoire du pays de résidence du consommateur et n’imposent pas une juridiction exclusive qui le priverait de ses droits. Les possibilités de recours amiable, de médiation lorsqu’elle est applicable et de saisine des juridictions compétentes restent ouvertes.</p><p>Les coordonnées de l’éditeur figurent en tête de page. Ce site d’information est hébergé par GitHub Pages, GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis.</p>`,
        ),
      ],
    },
    support: {
      title: "Assistance",
      intro:
        "Une question sur ton compte, un achat ou la protection de tes apps ?",
      summary: `Écris directement à ${site.publisher.email}. N’envoie jamais de mot de passe Apple, de clé privée ou de donnée bancaire.`,
      sections: [
        section(
          "contact",
          "Contacter l’éditeur",
          `<p>${contact}</p><address>${publisher}</address><p>Pour nous aider : indique la version de Kezumi, ton modèle d’iPhone, la version iOS, les étapes rencontrées et le message affiché. Masque les données personnelles inutiles dans les captures.</p>`,
        ),
        section(
          "abonnement",
          "Gérer un abonnement",
          `<p>Ouvre Réglages → Abonnement dans Kezumi ou ${link(links.appleSubscriptions, "les abonnements de l’App Store")}. Consulte l’offre Apple pour vérifier ton éligibilité et la durée de l’essai. En France, l’offre actuellement prévue est de 7 jours pour les personnes éligibles. Pour un remboursement, consulte ${link(links.appleRefund, "le service Apple dédié")}.</p>
          ${restoration.fr}`,
        ),
        section(
          "creation",
          "Créer ou supprimer un sujet personnel",
          `<p>Vérifie la taille des fichiers, ton quota de créations et ta connexion. Touche « Envoyer » uniquement si tu acceptes de partager ton idée, tes précisions, tes notes, tes PDF ou tes photos avec Anthropic. Pour signaler une erreur, indique le message affiché sans joindre tes documents.</p>
          <p>« Supprimer le sujet » efface le sujet privé et ses extraits. Ton historique d’apprentissage et le décompte des créations sont conservés. Consulte les <a href="../privacy/#conservation">durées de conservation chez Kezumi et Anthropic</a>.</p>`,
        ),
        section(
          "supprimer",
          "Supprimer un compte ou exercer un droit",
          `${deletion.fr}
          <p>Sans accès à l’app, écris à ${contact} avec l’objet « Suppression de compte Kezumi » ou « Données personnelles Kezumi ». Nous vérifierons le compte concerné de façon proportionnée. Consulte <a href="../privacy/#droits">tes droits</a> pour plus d’informations.</p>`,
        ),
        section(
          "protection",
          "Désactiver la protection",
          `<p>La désactivation est accessible dans les réglages de protection Kezumi, même sans abonnement actif. Tu peux aussi retirer l’autorisation Screen Time de Kezumi dans les réglages iOS. Si une action n’est pas confirmée, vérifie l’état réel de la protection sur ton iPhone.</p>`,
        ),
      ],
    },
  },
  en: {
    home: {
      title: "The useful information, in one place.",
      intro:
        "Privacy, subscriptions and using Kezumi. Information you can read before getting started and find again at any time in the app.",
      eyebrow: "Kezumi · Legal information",
      privacy: "Understand the data Kezumi uses, retention and your rights.",
      terms: "Read the rules for using Kezumi and how subscriptions work.",
      support: "Manage a subscription, delete your account or contact us.",
    },
    privacy: {
      title: "Privacy policy",
      intro:
        "Your progress helps you learn. Here is the data used to operate Kezumi and how you can stay in control.",
      summary:
        "Your selection of protected apps stays on your iPhone. Kezumi uses Supabase for accounts and progress, and Apple and RevenueCat for subscriptions. Optional AI creation, when available, requires your consent before sending anything to Anthropic. Kezumi includes no ads or ad tracking.",
      sections: [
        section(
          "controller",
          "1. Who is responsible?",
          `<p>Kezumi’s publisher is the controller of your personal data.</p><address>${publisher}</address><p>This policy covers the Kezumi iOS app, its Kezumi DEV development variant and these information pages. DEV and PROD environments are separate.</p>`,
        ),
        section(
          "data",
          "2. Data used in the app",
          `<div class="table-scroll"><table><caption>Data, purpose and main location</caption><thead><tr><th>Data</th><th>Why?</th><th>Where?</th></tr></thead><tbody>
          <tr><td>Technical guest identifier; then account ID, Apple sign-in information, name and email when provided by Apple, including a private relay address.</td><td>Create a session, link Apple and recover progress. A guest is pseudonymous, not necessarily anonymous.</td><td>iPhone, Apple and Supabase.</td></tr>
          <tr><td>Answered questions, selected choices, correctness, sessions, dates and XP credits; statistics and mastery derived from these events.</td><td>Save answers, prevent duplicate credits and sync progress.</td><td>SQLite on the iPhone and Supabase for synced progress events.</td></tr>
          <tr><td>Cached catalog, selected topics, difficulty, preferences and saved quiz with its fixed question pool.</td><td>Work offline and resume interrupted sessions.</td><td>iPhone. The quiz checkpoint and local preferences are separate from synced progress events.</td></tr>
          <tr><td>Opaque tokens for apps chosen in Apple's picker, Screen Time permission, schedules, pauses, temporary access and local technical events.</td><td>Apply protection and verify temporary access and blocking.</td><td>iPhone and Screen Time extensions in shared local storage. Kezumi does not send these tokens or the protected-app list to Supabase or RevenueCat.</td></tr>
          <tr><td>Kezumi account ID, purchased product, transactions, trial status, expiry and access; technical information received by the SDK, including device, system, language and store country.</td><td>Validate purchases, display offers, restore access and prevent fraud.</td><td>Apple and RevenueCat; cached access on the iPhone.</td></tr>
          <tr><td>Optional AI subject creation. Your idea, clarifications, language, notes, PDFs and photos you select, including any metadata embedded in the files.</td><td>Prepare the subject, generate and check questions and correct them as needed. Kezumi also extracts PDF text to check references.</td><td>Your draft stays on your iPhone. When you tap “Send”, Kezumi sends your request and the files themselves to Anthropic through Supabase.</td></tr>
          <tr><td>Preview, private subject, questions, cited excerpts, creation status, usage and processing costs.</td><td>Display and retrieve your subject, track your allowance and limit abuse.</td><td>iPhone and Supabase. Anthropic also processes generated responses.</td></tr>
          <tr><td>IP address, requests and technical service logs; messages and contact details voluntarily sent to support.</td><td>Route requests, secure services and respond to enquiries.</td><td>Relevant providers and the publisher's email service.</td></tr>
        </tbody></table></div><p>Kezumi does not receive your card number or Apple password. This integration does not send your account name or email to RevenueCat. The demo does not award real progress.</p>`,
        ),
        section(
          "purposes",
          "3. Purposes and legal bases",
          `<ul>
          <li>We process data to perform our contract with you by providing sign-in, quizzes, synchronization and subscription access.</li>
          <li>By tapping “Send”, you allow Kezumi to share this content with Anthropic to create your subject. You can leave the screen without sending anything and keep using the other features of your plan. To withdraw consent, contact us at ${contact}. Withdrawal does not affect the lawfulness of processing that took place with your consent.</li>
          <li>Security, abuse prevention, necessary diagnostics and general enquiries are based on our legitimate interest in operating and protecting the service. You may object depending on your situation.</li>
          <li>Legal obligations may require keeping transaction records or responding to a lawful request.</li>
          </ul><p>iOS permissions for Screen Time, notifications and the camera are independent of this consent. You can withdraw them in iOS settings, which may limit related features.</p>`,
        ),
        section(
          "providers",
          "4. Recipients and international processing",
          `<p>The publisher and the following providers process data as needed for their roles.</p><ul>
          <li><strong>Supabase</strong> handles authentication, account, progress and subject storage, and creation requests. The projects use the European eu-west-1 region. ${link(links.supabasePrivacy, "Privacy")} · ${link(links.supabaseDpa, "Data processing agreement")}.</li>
          <li><strong>Anthropic</strong> provides the AI service used to prepare, generate and check the personal subjects you request. ${link(links.anthropicDpa, "Data processing agreement")}.</li>
          <li><strong>RevenueCat</strong> validates purchases, manages access and provides subscription statistics. ${link(links.revenuecatPrivacy, "Privacy")} · ${link(links.revenuecatDpa, "Data processing agreement")}.</li>
          <li><strong>Apple</strong> manages Sign in with Apple, Screen Time, the App Store and payments under ${link(links.applePrivacy, "its own policies")}.</li></ul>
          <p>Even with a European database region, AI creation, support, transactions and some subprocessors may involve processing outside the European Economic Area, including in the United States. Provider data processing agreements describe safeguards, including standard contractual clauses where applicable. Contact us for details.</p>
          <p>Kezumi does not sell your data or include ads. Data may also be disclosed when legally required or to defend a right in a dispute.</p>`,
        ),
        section(
          "retention",
          "5. Retention",
          `<ul>
          <li><strong>Account and progress.</strong> These remain available while the account exists, including after subscription expiry, and are removed from the active service upon confirmed account deletion.</li>
          <li><strong>Drafts and originals.</strong> A draft may stay on your iPhone for retries. Kezumi’s servers remove originals when processing ends or clarification is needed. Abandoned inputs expire after 24 hours and a scheduled task removes them. A clarification request may remain available for 24 hours.</li>
          <li><strong>Private subject.</strong> The title, description, questions and excerpts may include your content. They stay with the subject until you delete it or your account. Deleting a subject preserves your learning history and creation count. Processing cost records may remain without your account identifier after account deletion.</li>
          <li><strong>At Anthropic.</strong> Under its ${link(links.anthropicRetention, "API retention policy")}, Anthropic normally deletes inputs and outputs within 30 days. Different periods may apply under contract, for legal reasons or to investigate abuse. For interactions flagged by its safety systems, Anthropic reports up to two years for content and seven years for classification scores. Deleting a Kezumi subject or account does not trigger ${link(links.anthropicDeletion, "immediate deletion of an individual submission at Anthropic")}.</li>
          <li><strong>Local data.</strong> Signing out successfully removes the progress log. Protection preferences may remain on the device. The Screen Time log holds up to 80 recent local events.</li>
          <li><strong>Purchases.</strong> The purchase profile supports entitlement management and claims until deletion. A restore may associate the subscription with another Kezumi account’s profile. Payment providers may need to keep records to comply with legal obligations.</li>
          <li><strong>Support and technical logs.</strong> Retention depends on handling the request and related security or evidence needs. Providers also apply their own retention policies to logs and backups. Erasure may take longer than removal from the active service.</li>
          </ul><p>Contact ${contact} for retention details about your data or to request erasure.</p>`,
        ),
        section(
          "rights",
          "6. Your choices and rights",
          `<p>Depending on applicable law, you may request access, correction, erasure, restriction or portability and object to certain processing. Contact ${contact}, including if you can no longer access the app. We may need to verify your identity proportionately. Do not send passwords, a full purchase receipt or identity documents without a justified request.</p>
          ${deletion.en}
          <p>We respond within statutory time limits, normally within one month, and explain if a legally permitted extension is needed. You may complain to ${link(links.cnil, "the CNIL")} or your competent data protection authority.</p>`,
        ),
        section(
          "security",
          "7. Security and minors",
          `<p>Connections to remote services use HTTPS. Server-side access rules restrict progress data to the relevant account. These measures do not make devices or services infallible: protect your iPhone and Apple account.</p><p>Kezumi is not specifically designed to collect young children's data. Minors must meet applicable local and Apple age and parental-permission requirements. Contact us if a child's data has been processed without the required permission.</p>`,
        ),
        section(
          "website",
          "8. This website and policy updates",
          `<p>This static site is hosted on <strong>GitHub Pages (GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, United States)</strong>. Kezumi adds no analytics, advertising, tracking forms or cookies. Fonts and images are served by this site. The host still receives technical visit data, including IP addresses and request logs, under ${link(links.githubPrivacy, "its privacy statement")}.</p><p>Material changes will be reflected in this policy and its updated date; additional in-app notice may be provided where needed. Questions: ${contact}.</p>`,
        ),
      ],
    },
    terms: {
      title: "Terms of use",
      intro:
        "The rules for learning with Kezumi, managing your subscription and staying in control of app protection.",
      summary:
        "Passing a quiz can grant temporary access to an app you selected. Monthly and annual plans provide the same access. You can always disable protection and manage your account without an active subscription.",
      sections: [
        section(
          "publisher",
          "1. Publisher and scope",
          `<address>${publisher}</address><p>These terms describe using Kezumi on iPhone, including its development variant. They supplement ${link(links.appleEula, "Apple's standard end-user license agreement")} and ${link(links.appleTerms, "Apple's service terms")} for App Store purchases, without overriding mandatory consumer rights.</p>`,
        ),
        section(
          "service",
          "2. The service",
          `<p>Kezumi offers short learning quizzes and protection for selected apps using Apple’s Screen Time APIs. Passing a challenge lets you request temporary access to an app. Access and renewed blocking depend on iOS confirmation, permissions and system constraints.</p>
          <p>When AI subject creation is available, you can provide an idea, notes, PDFs or photos. By tapping “Send”, you allow Kezumi to share your request and selected files with Anthropic to prepare the subject and generate and check questions. Only submit material you have the right to share. Avoid sensitive or confidential data and information about other people.</p>
          <p>Learning content, including AI-generated answers and references, can contain mistakes. Check important information against the source and report errors to support.</p>
          <p>The demo does not unlock any apps. DEV and TestFlight builds are test versions that may contain defects. Available features may vary by version.</p>`,
        ),
        section(
          "account",
          "3. Account and individual use",
          `<p>You can explore the demo as a guest. Sign in with Apple to access your Kezumi account, purchase a subscription or restore one. Keep access to the Apple Account used for payment and the Kezumi account containing your progress.</p>
          <p>Subscriptions are for individual use. A restore may transfer Premium access between Kezumi accounts. See <a href="#access">Restoration and loss of access</a> for details.</p>
          <p>Respect content rights and the rules of the service. Do not attempt to access another account’s data or disrupt the service. Minors need permission as required by local law and Apple’s rules. The Apple Account holder is responsible for purchases.</p>`,
        ),
        section(
          "plans",
          "4. Plans, pricing and trials",
          `<p>Both Premium plans give you the same access to the catalog, unlimited quizzes and the app’s available protection features.</p>
          <ul><li>The <strong>monthly</strong> reference price in France is €3.99 per month, renewing monthly until cancelled.</li>
          <li>The <strong>annual</strong> reference price in France is €19.99 per year, paid in full up front and renewing annually until cancelled.</li></ul>
          <p>Prices, currency, billing period, taxes and offers may vary by country and date. The terms shown by the App Store before confirmation apply to your purchase. The monthly plan has no annual commitment.</p>
          <p>In France, the currently planned free trial is <strong>7 days</strong> for eligible users. Apple determines eligibility and shows the applicable duration before purchase. Unless cancelled by Apple’s deadline, billing starts at the displayed rate when the trial ends. Quizzes outside the demo and enabling protection require active Premium access.</p>
          <p>When AI creation is available, Premium lets you create up to five subjects per calendar month (UTC). Only completed subjects count. Deleting a subject does not restore that credit. File size, request frequency and processing cost limits can prevent a request even with monthly credits remaining.</p>`,
        ),
        section(
          "billing",
          "5. Billing, renewal and cancellation",
          `<p>Apple bills your Apple Account. Subscriptions renew automatically until cancelled. Turn off renewal by the deadline specified by Apple. To avoid a charge after a trial, cancel at least 24 hours before it ends.</p>
          <p>In Kezumi, choose Settings → Subscription → Manage my subscription or open ${link(links.appleSubscriptions, "Apple subscription settings")}. Check with Apple for your access end date, especially after cancelling a trial, a refund or a revocation.</p>
          <p>A pending, cancelled or unconfirmed purchase does not grant Premium access. Price changes are disclosed and applied under Apple’s rules and applicable law.</p>`,
        ),
        section(
          "access",
          "6. Restoration and loss of access",
          `${restoration.en}
          <p>Restoring does not start a new purchase or reactivate an expired subscription.</p>
          <p>Without valid access, real quizzes and their saved sessions, enabling protection and resuming protection are unavailable. Topics, history and account settings remain accessible. When a recent response confirms loss of access, Kezumi asks iOS to suspend protection. Resubscribing does not automatically reactivate restrictions.</p><p>Offline access uses previously known rights only until their known expiry. A network error alone is not confirmed expiry. Protection cannot be guaranteed to stop at the exact expiry time while the app is closed or offline. You can always disable it manually, independently of subscription status.</p>`,
        ),
        section(
          "deletion",
          "7. Account and data deletion",
          `<p>The <a href="../privacy/">privacy policy</a> explains how we use data and your rights. If you cannot access the app, request deletion at ${contact}.</p>
          ${deletion.en}`,
        ),
        section(
          "rights",
          "8. Operation, guarantees and refunds",
          `<p>Screen Time protection is a voluntary support tool. Kezumi does not guarantee a measured reduction in screen time, a learning outcome or infallible blocking. Permissions, iOS changes, app closure and technical defects can affect restrictions. An error message is not confirmation of protection or temporary access.</p><p>Updates may fix defects or evolve the service. Material changes do not remove statutory rights or applicable digital-content and service guarantees. If the service does not work as described, contact ${contact}.</p><p>You may request an App Store refund through ${link(links.appleRefund, "reportaproblem.apple.com")}. Statutory withdrawal rights, lawful exceptions and consumer guarantees remain applicable according to your country, purchase terms and expressly obtained consents; simply using Kezumi is not a blanket waiver of those rights.</p>`,
        ),
        section(
          "contact",
          "9. Contact and disputes",
          `<p>For complaints, purchase issues or account requests: ${contact}. Describe the issue and app version without sending Apple passwords, private keys or unnecessary receipt information.</p><p>These terms do not remove mandatory protections in a consumer's country of residence or impose an exclusive court that would deprive you of your rights. Amicable resolution, mediation where applicable and competent courts remain available.</p><p>Publisher details are provided at the top of this page. These information pages are hosted by GitHub Pages, GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, United States.</p>`,
        ),
      ],
    },
    support: {
      title: "Support",
      intro:
        "Questions about your account, a purchase or protecting your apps?",
      summary: `Email ${site.publisher.email}. Never send an Apple password, private key or banking information.`,
      sections: [
        section(
          "contact",
          "Contact the publisher",
          `<p>${contact}</p><address>${publisher}</address><p>Please include your app version, iPhone model, iOS version, the steps taken and any error message. Hide unnecessary personal information in screenshots.</p>`,
        ),
        section(
          "subscription",
          "Manage a subscription",
          `<p>Open Settings → Subscription in Kezumi or ${link(links.appleSubscriptions, "App Store subscriptions")}. Check Apple’s offer for eligibility and trial duration. In France, the currently planned offer is 7 days for eligible users. For a refund, use ${link(links.appleRefund, "Apple’s refund service")}.</p>
          ${restoration.en}`,
        ),
        section(
          "creation",
          "Create or delete a personal subject",
          `<p>Check file sizes, your creation allowance and your connection. Tap “Send” only if you agree to share your idea, clarifications, notes, PDFs or photos with Anthropic. To report an error, include the message shown and leave out your documents.</p>
          <p>“Delete subject” removes the private subject and its excerpts. Your learning history and creation count remain. See <a href="../privacy/#retention">retention periods at Kezumi and Anthropic</a>.</p>`,
        ),
        section(
          "deletion",
          "Delete an account or exercise your rights",
          `${deletion.en}
          <p>Without app access, email ${contact} with the subject “Kezumi account deletion” or “Kezumi personal data”. We will verify the account proportionately. See <a href="../privacy/#rights">your rights</a> for details.</p>`,
        ),
        section(
          "protection",
          "Disable protection",
          `<p>Protection settings in Kezumi remain available without an active subscription. You can also withdraw Kezumi's Screen Time permission in iOS settings. If an action is not confirmed, check the actual protection state on your iPhone.</p>`,
        ),
      ],
    },
  },
};
