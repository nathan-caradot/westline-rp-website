# WestLine RP — Site vitrine FiveM

WestLine RP est le site vitrine d’un serveur francophone de jeu de rôle sur FiveM. Il présente l’univers du serveur et son équipe, oriente les nouveaux joueurs vers la communauté et permet de consulter le classement mensuel des votes.

![Page d’accueil de WestLine RP sur ordinateur](docs/accueil-westline.jpg)

## Fonctionnalités

- **Découvrir le serveur** — accueil, aperçu de l’univers et liens pour rejoindre la communauté.
- **Explorer l’univers** — chronologie interactive, personnages et récit consacré à Darwin Fitcher.
- **Rencontrer l’équipe** — présentation des membres et de leurs rôles.
- **Suivre les votes** — podium, statistiques et classement filtrable par pseudo. Le navigateur récupère les données de TopServeur et affiche un état adapté si le classement est vide ou si l’API ne répond pas.
- **Préparer le bilan mensuel** — un script Node.js génère un récapitulatif des votes et peut l’envoyer sur Discord via un webhook.

## Choix techniques

Le site repose sur **Next.js (App Router), React et TypeScript**, avec Tailwind CSS et des styles personnalisés. Les pages sont exportées en HTML statique pour permettre un hébergement sans serveur Node.js. Le classement reste dynamique, car les données de TopServeur sont chargées dans le navigateur. Le rapport Discord s’exécute séparément, via le script Node.js.

Le référencement s’appuie sur des métadonnées propres à chaque page, un sitemap et des données structurées JSON-LD. L’interface s’adapte aux écrans mobiles et tient compte de la préférence de réduction des animations.

## Lancer le projet

Prérequis de développement : **Node.js 22** et **npm**.

```bash
npm ci
npm run dev
```

Ouvrir [http://localhost:3000](http://localhost:3000). Aucune variable d’environnement n’est nécessaire pour lancer le site. L’affichage du classement dépend de l’API TopServeur.

| Commande | Utilité |
| --- | --- |
| `npm run lint` | Vérifier le code avec ESLint. |
| `npm run typecheck` | Vérifier les types TypeScript. |
| `npm run build` | Générer les fichiers statiques dans `out/`. |

## Configuration facultative

Copier [`.env.example`](.env.example) vers `.env.local` pour configurer le rapport Discord ou la vérification Google Search Console. Renseigner seulement les variables nécessaires.

| Variable | Rôle |
| --- | --- |
| `DISCORD_VOTE_WEBHOOK_URL` | Adresse privée du webhook auquel le script envoie le bilan. Garder la valeur dans `.env.local`, qui est ignoré par Git. |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | Code de vérification Google Search Console ajouté aux métadonnées du site. |

Avec `.env.local` présent, `npm run report:votes:dry` affiche le récapitulatif dans le terminal sans envoyer de message. Cette simulation interroge TopServeur et peut être lancée n’importe quel jour. Pour l’envoi, `npm run report:votes` est prévu pour un lancement via un planificateur externe. Le script vérifie qu’il s’agit du 30 du mois, selon l’heure de Paris, et conserve une trace locale pour éviter les envois répétés.

## Repères dans le code

- [`src/app/`](src/app/) — pages, mise en page et fichiers de référencement.
- [`src/components/`](src/components/) — composants React et interactions.
- [`src/content/`](src/content/) — contenus de l’univers et fiches de l’équipe.
- [`src/config/`](src/config/) — identité et liens du site.
- [`src/lib/topserver.ts`](src/lib/topserver.ts) — récupération et validation du classement.
- [`scripts/`](scripts/) — génération du bilan des votes et lanceur PowerShell.
