/* PHILO KIT — contenu embarqué. Aucune donnée n'est générée par une IA à l'exécution.
   Chaque citation renvoie à une édition précise ; "droits" indique le statut :
   DP = domaine public ; CC = courte citation (art. L122-5 du Code de la propriété intellectuelle) ;
   TA = traduction française établie pour l'app à partir de la traduction indiquée. */

const PENSEURS = {
  stoa:   { nom: "Les Stoïciens", court: "STOA", code: "ST" },
  epi:    { nom: "Épictète", court: "ÉPICTÈTE", code: "EP", ecole: "stoa" },
  marc:   { nom: "Marc Aurèle", court: "MARC AURÈLE", code: "MA", ecole: "stoa" },
  sen:    { nom: "Sénèque", court: "SÉNÈQUE", code: "SE", ecole: "stoa" },
  rumi:   { nom: "Rûmî", court: "RÛMÎ", code: "RU" },
  jung:   { nom: "Carl Gustav Jung", court: "JUNG", code: "JU" },
  camus:  { nom: "Albert Camus", court: "CAMUS", code: "CA" }
};

const THEMES = {
  controle: "Ce qui dépend de moi",
  emotions: "Émotions",
  temps: "Le temps",
  mort: "La mort",
  soi: "Se connaître",
  autrui: "Les autres",
  sens: "Le sens",
  adversite: "L'adversité",
  verite: "Le vrai et le faux"
};

const SRC = {
  sepStoa: { label: "Stanford Encyclopedia of Philosophy — Stoicism", url: "https://plato.stanford.edu/entries/stoicism/" },
  sepEpi: { label: "Stanford Encyclopedia of Philosophy — Epictetus", url: "https://plato.stanford.edu/entries/epictetus/" },
  sepMarc: { label: "Stanford Encyclopedia of Philosophy — Marcus Aurelius", url: "https://plato.stanford.edu/entries/marcus-aurelius/" },
  whSen: { label: "World History Encyclopedia — Seneca", url: "https://www.worldhistory.org/Seneca/" },
  wikiRumi: { label: "Wikipédia (en) — Rumi", url: "https://en.wikipedia.org/wiki/Rumi" },
  iaapJung: { label: "IAAP — Carl Gustav Jung", url: "https://iaap.org/jung-analytical-psychology/carl-gustav-jung/" },
  hlsJung: { label: "Dictionnaire historique de la Suisse — Jung, Carl Gustav", url: "https://hls-dhs-dss.ch/fr/articles/014425/" },
  nobelCamus: { label: "NobelPrize.org — Albert Camus, faits", url: "https://www.nobelprize.org/prizes/literature/1957/camus/facts/" },
  guyau: "https://fr.wikisource.org/wiki/Manuel_d%E2%80%99%C3%89pict%C3%A8te_(trad._Guyau)/Texte_entier",
  thurot: "https://open.unive.it/hitrade/translations/ThurotEpictete.pdf",
  epiGrec: "https://sententiaeantiquae.com/tag/enchiridion/",
  epiGrec1: "https://dcc.dickinson.edu/node/22851",
  couat: (n) => "https://fr.wikisource.org/wiki/Pens%C3%A9es_de_Marc-Aur%C3%A8le_(Couat)/0" + n,
  bsh6: "https://fr.wikisource.org/wiki/Pens%C3%A9es_pour_moi-m%C3%AAme/Livre_VI",
  perseus: (ref) => "https://atlas.perseus.tufts.edu/library/passage/urn:cts:greekLit:tlg0562.tlg001.perseus-grc2:" + ref + "/",
  masnavi: (b, v) => "https://www.masnavi.net/1/50/eng/" + b + "/" + v
};

const LECONS = [
/* ───────────── 01 ───────────── */
{
  id: 1, penseur: "stoa", theme: "controle",
  titre: "Le Portique : d'où vient le stoïcisme",
  cartes: [
    "Le stoïcisme naît à Athènes vers 300 av. J.-C. Son fondateur, Zénon de Kition, enseigne sous un portique décoré de peintures : la Stoa Poikilè. « Stoïcien » veut donc dire, littéralement, « les gens du Portique ».",
    "L'école traverse cinq siècles. Ses trois figures les plus lues aujourd'hui sont romaines : Sénèque (Ier siècle), Épictète (Ier–IIe siècle) et l'empereur Marc Aurèle (IIe siècle).",
    "L'idée centrale : le seul vrai bien est la vertu, c'est-à-dire bien user de sa raison. Tout le reste (santé, richesse, réputation) est « indifférent » : utile ou gênant, mais pas ce qui rend une vie bonne."
  ],
  citation: {
    vo: "τῶν ὄντων τὰ μέν ἐστιν ἐφ' ἡμῖν, τὰ δὲ οὐκ ἐφ' ἡμῖν.", langue: "Grec ancien",
    fr: "Des choses les unes dépendent de nous, les autres ne dépendent pas de nous.",
    auteur: "Épictète", oeuvre: "Manuel", passage: "chapitre 1",
    traduction: "trad. François Thurot, revue par Charles Thurot (Hachette)",
    droits: "DP", lien: SRC.thurot, lienVO: SRC.epiGrec1
  },
  sources: [SRC.sepStoa],
  quiz: [
    { q: "D'où vient le mot « stoïcien » ?", options: ["D'un portique d'Athènes", "Du nom de Zénon", "D'un mot latin pour « calme »"], bonne: 0, explication: "Zénon enseignait sous la Stoa Poikilè, le « Portique peint »." },
    { q: "Pour les stoïciens, le seul vrai bien est…", options: ["La santé", "La vertu", "La tranquillité"], bonne: 1, explication: "Santé, richesse, réputation sont des « indifférents »." }
  ],
  reflexion: "Note trois choses qui te préoccupent ce matin. Lesquelles dépendent vraiment de toi ?"
},
/* ───────────── 02 ───────────── */
{
  id: 2, penseur: "rumi", theme: "soi",
  titre: "Rûmî, le poète de Konya",
  cartes: [
    "Jalâl al-Dîn Rûmî naît le 30 septembre 1207, dans l'actuel Tadjikistan (à Wakhsh ; d'autres sources disent Balkh, en Afghanistan). Il meurt le 17 décembre 1273 à Konya, dans l'actuelle Turquie.",
    "Il écrit en persan, sa langue maternelle. C'est un savant musulman, juriste et maître soufi, avant de devenir l'un des poètes les plus lus au monde.",
    "Son grand œuvre, le Masnavi, compte six livres et environ 25 000 vers. Il s'ouvre sur un roseau arraché à sa roselière, devenu flûte, qui chante la séparation."
  ],
  citation: {
    vo: "بشنو این نی چون شکایت می‌کند / از جدایی‌ها حکایت می‌کند", langue: "Persan",
    fr: "Écoute ce roseau, comme il se plaint : il raconte une histoire de séparations.",
    auteur: "Rûmî", oeuvre: "Masnavi", passage: "livre I, vers 1",
    traduction: "traduit pour l'app depuis la trad. anglaise de R. A. Nicholson (1926) : « Listen to this reed how it complains: it is telling a tale of separations. »",
    droits: "TA", lien: "https://dar-al-masnavi.org/reedsong.html", lienVO: SRC.masnavi(1, 1)
  },
  sources: [SRC.wikiRumi],
  quiz: [
    { q: "Dans quelle langue Rûmî a-t-il écrit l'essentiel de son œuvre ?", options: ["Arabe", "Turc", "Persan"], bonne: 2, explication: "Le persan était sa langue maternelle." },
    { q: "Par quelle image s'ouvre le Masnavi ?", options: ["Un roseau devenu flûte", "Une rose", "Un derviche qui tourne"], bonne: 0, explication: "Le « chant du roseau » : la nostalgie de la source." }
  ],
  reflexion: "De quoi te sens-tu « séparé » en ce moment : une personne, un lieu, une version de toi ?"
},
/* ───────────── 03 ───────────── */
{
  id: 3, penseur: "jung", theme: "soi",
  titre: "Jung, le psychiatre de Küsnacht",
  cartes: [
    "Carl Gustav Jung naît le 26 juillet 1875 à Kesswil, au bord du lac de Constance, et meurt le 6 juin 1961 chez lui, à Küsnacht, près de Zurich.",
    "Il correspond avec Freud dès 1906 et devient un temps son héritier désigné. La relation se dégrade à partir de 1911 et se rompt en 1913.",
    "Il fonde alors sa propre approche, la psychologie analytique. Ses notions clés : l'inconscient collectif, les archétypes, la persona, l'ombre et l'individuation, le chemin vers une personnalité entière."
  ],
  citation: {
    vo: "Who looks outside, dreams; who looks inside, awakes.", langue: "Anglais (lettre écrite en anglais)",
    fr: "Qui regarde au-dehors rêve ; qui regarde au-dedans s'éveille.",
    auteur: "C. G. Jung", oeuvre: "Lettre à Fanny Bowditch, 22 octobre 1916", passage: "C. G. Jung, Letters, vol. 1 (Princeton University Press, 1973), p. 33",
    traduction: "traduction de l'app (la lettre ne semble pas publiée en français)",
    droits: "CC", lien: "https://www.guichetdusavoir.org/question/voir/48508"
  },
  sources: [SRC.iaapJung, SRC.hlsJung],
  quiz: [
    { q: "En quelle année Jung et Freud rompent-ils ?", options: ["1906", "1913", "1921"], bonne: 1, explication: "Correspondance dès 1906, dégradation en 1911, rupture en 1913." },
    { q: "Comment s'appelle l'approche fondée par Jung ?", options: ["Psychanalyse", "Psychologie analytique", "Thérapie cognitive"], bonne: 1, explication: "La psychanalyse est le nom de l'approche de Freud." }
  ],
  reflexion: "Qu'as-tu remarqué en toi hier que tu n'avais jamais remarqué avant ?"
},
/* ───────────── 04 ───────────── */
{
  id: 4, penseur: "camus", theme: "sens",
  titre: "Camus, un enfant d'Alger",
  cartes: [
    "Albert Camus naît le 7 novembre 1913 à Mondovi, en Algérie alors française. Il grandit à Alger.",
    "Romancier, dramaturge, journaliste, résistant : il publie L'Étranger et Le Mythe de Sisyphe en 1942, La Peste en 1947, L'Homme révolté en 1951.",
    "Il reçoit le prix Nobel de littérature en 1957 ; le jury salue une œuvre qui éclaire « the problems of the human conscience in our times » (les problèmes de la conscience humaine de notre temps). Il meurt dans un accident de voiture le 4 janvier 1960, près de Sens."
  ],
  citation: {
    vo: "Au milieu de l'hiver, j'apprenais enfin qu'il y avait en moi un été invincible.", langue: "Français",
    fr: null,
    auteur: "Albert Camus", oeuvre: "« Retour à Tipasa », dans L'Été", passage: "texte daté de 1952, recueil publié chez Gallimard en 1954",
    traduction: "texte original",
    droits: "CC", lien: "https://www.citation-celebre.com/citations/255419"
  },
  sources: [SRC.nobelCamus],
  quiz: [
    { q: "Où est né Camus ?", options: ["À Paris", "À Mondovi, en Algérie", "À Oran"], bonne: 1, explication: "Mondovi (aujourd'hui Dréan), 7 novembre 1913." },
    { q: "En quelle année reçoit-il le prix Nobel ?", options: ["1947", "1957", "1960"], bonne: 1, explication: "1957 ; il meurt en janvier 1960." }
  ],
  reflexion: "Quel est ton « été invincible » : la chose qui tient en toi même quand tout va mal ?"
},
/* ───────────── 05 ───────────── */
{
  id: 5, penseur: "epi", theme: "emotions",
  titre: "Ce ne sont pas les choses qui nous troublent",
  cartes: [
    "Épictète (vers 50 – vers 135) naît esclave à Hiérapolis, en Phrygie. Affranchi, il enseigne la philosophie à Rome jusqu'à ce que l'empereur Domitien chasse les philosophes de la ville ; il ouvre alors une école à Nicopolis, en Grèce.",
    "Il n'a rien écrit. Son élève Arrien a noté ses leçons : les Entretiens, et un résumé de poche, le Manuel (Enchiridion).",
    "Sa phrase la plus célèbre est aussi un outil : entre un événement et ton émotion, il y a un jugement. C'est sur ce jugement que tu as prise."
  ],
  citation: {
    vo: "ταράσσει τοὺς ἀνθρώπους οὐ τὰ πράγματα, ἀλλὰ τὰ περὶ τῶν πραγμάτων δόγματα.", langue: "Grec ancien",
    fr: "Ce qui trouble les hommes, ce ne sont pas les choses, mais leurs opinions sur les choses.",
    auteur: "Épictète", oeuvre: "Manuel", passage: "chapitre 5",
    traduction: "trad. Jean-Marie Guyau (Delagrave, 1875)",
    droits: "DP", lien: SRC.guyau, lienVO: SRC.epiGrec
  },
  sources: [SRC.sepEpi],
  quiz: [
    { q: "Qui a mis par écrit l'enseignement d'Épictète ?", options: ["Marc Aurèle", "Arrien", "Sénèque"], bonne: 1, explication: "Arrien, son élève, a noté les Entretiens et le Manuel." },
    { q: "Selon le Manuel, ce qui nous trouble, ce sont…", options: ["Les événements", "Nos opinions sur les événements", "Les autres"], bonne: 1, explication: "Le jugement s'intercale entre l'événement et l'émotion." }
  ],
  reflexion: "Pense à une contrariété récente. Quel jugement as-tu ajouté au fait brut ?"
},
/* ───────────── 06 ───────────── */
{
  id: 6, penseur: "marc", theme: "autrui",
  titre: "Le matin de Marc Aurèle",
  cartes: [
    "Marc Aurèle (121–180) est empereur de Rome de 161 à sa mort, en grande partie en campagne militaire sur le Danube.",
    "Il tient des carnets en grec, pour lui seul. Le titre transmis par les manuscrits est « À soi-même » ; on les connaît en français comme les Pensées.",
    "Le livre II s'ouvre sur un exercice du matin : anticiper qu'on croisera des gens pénibles, pour ne pas être pris au dépourvu, et se rappeler qu'ils sont, comme nous, faits pour coopérer."
  ],
  citation: {
    vo: "Texte grec : voir le lien Perseus (livre II, 1).", langue: "Grec ancien",
    fr: "Se dire à soi-même, dès le matin : je vais me rencontrer avec un fâcheux, un ingrat, un insolent, un fourbe…",
    auteur: "Marc Aurèle", oeuvre: "Pensées", passage: "livre II, 1 (début)",
    traduction: "trad. Auguste Couat (éd. posthume par Paul Fournier)",
    droits: "DP", lien: SRC.couat(2), lienVO: SRC.perseus("2.1")
  },
  sources: [SRC.sepMarc],
  quiz: [
    { q: "En quelle langue Marc Aurèle a-t-il écrit ses Pensées ?", options: ["Latin", "Grec", "Araméen"], bonne: 1, explication: "Le grec était la langue de la philosophie, même pour un empereur romain." },
    { q: "Pour qui écrivait-il ?", options: ["Pour son fils", "Pour le Sénat", "Pour lui-même"], bonne: 2, explication: "Titre transmis : « À soi-même »." }
  ],
  reflexion: "Qui risques-tu de trouver pénible aujourd'hui ? Comment veux-tu réagir, décidé à l'avance ?"
},
/* ───────────── 07 ───────────── */
{
  id: 7, penseur: "rumi", theme: "emotions",
  titre: "La maison d'hôtes",
  cartes: [
    "Dans le livre V du Masnavi, Rûmî compare le corps à une maison d'hôtes : chaque matin, un nouvel invité arrive.",
    "Ces invités sont les pensées et les états qui « viennent du monde invisible » : joie, chagrin, colère. Rûmî conseille de ne pas dire « celui-là m'encombre », car il repartira bientôt.",
    "Attention : la version anglaise virale « The Guest House » est une adaptation libre de Coleman Barks, qui ne lit pas le persan. Le texte ci-dessous suit la traduction littérale de Nicholson."
  ],
  citation: {
    vo: "هست مهمان‌خانه این تن ای جوان / هر صباحی ضیف نو آید دوان", langue: "Persan",
    fr: "Ce corps, ô jeune homme, est une maison d'hôtes : chaque matin un nouvel hôte y accourt.",
    auteur: "Rûmî", oeuvre: "Masnavi", passage: "livre V, vers 3644",
    traduction: "traduit pour l'app depuis la trad. anglaise de R. A. Nicholson : « This body, O youth, is a guest house: every morning a new guest comes running (into it). »",
    droits: "TA", lien: SRC.masnavi(5, 3642), lienVO: SRC.masnavi(5, 3642)
  },
  sources: [{ label: "Poetry Foundation — sur l'article de Rozina Ali (The New Yorker, 2017)", url: "https://poetryfoundation.org/poetry-news/76414/the-new-yorker-looks-at-rejoining-rumi-islam" }],
  quiz: [
    { q: "À quoi Rûmî compare-t-il le corps ?", options: ["Un jardin", "Une maison d'hôtes", "Une prison"], bonne: 1, explication: "Masnavi V, 3644." },
    { q: "Coleman Barks, qui a popularisé ce poème en anglais, est…", options: ["Un traducteur du persan", "Un adaptateur qui ne lit pas le persan", "Un disciple de Rûmî"], bonne: 1, explication: "Il a réécrit en vers américains des traductions anglaises du XIXe–XXe siècle." }
  ],
  reflexion: "Quel « hôte » est arrivé ce matin ? Peux-tu l'accueillir sans le chasser ni le suivre ?"
},
/* ───────────── 08 ───────────── */
{
  id: 8, penseur: "sen", theme: "temps",
  titre: "Sénèque et le temps perdu",
  cartes: [
    "Sénèque naît à Cordoue, en Espagne, vers 4 av. J.-C. Il devient précepteur puis conseiller de Néron.",
    "En 65, accusé d'avoir trempé dans la conjuration de Pison, il reçoit de Néron l'ordre de se donner la mort.",
    "Dans De la brièveté de la vie, il renverse la plainte habituelle : la vie n'est pas courte, c'est nous qui la gaspillons."
  ],
  citation: {
    vo: "Non exiguum temporis habemus, sed multum perdidimus.", langue: "Latin",
    fr: "Nous n'avons pas trop peu de temps, mais nous en perdons beaucoup.",
    auteur: "Sénèque", oeuvre: "De la brièveté de la vie", passage: "chapitre I, 3",
    traduction: "traduction française reprise dans l'édition numérique eBooksFrance (2000), traducteur non nommé",
    droits: "DP", lien: "https://www.larevuedesressources.org/IMG/pdf/De_la_brievete_de_la_vie.pdf", lienVO: "https://www.ebooksgratuits.com/ebooksfrance/seneque_de_la_brievete_de_la_vie.pdf"
  },
  sources: [SRC.whSen],
  quiz: [
    { q: "Quel empereur Sénèque a-t-il conseillé ?", options: ["Auguste", "Néron", "Marc Aurèle"], bonne: 1, explication: "Précepteur puis conseiller de Néron." },
    { q: "Selon Sénèque, le problème est que…", options: ["La vie est trop courte", "Nous perdons beaucoup de temps", "Le temps n'existe pas"], bonne: 1, explication: "« Non exiguum temporis habemus, sed multum perdidimus. »" }
  ],
  reflexion: "Où as-tu « perdu » du temps hier sans l'avoir choisi ?"
},
/* ───────────── 09 ───────────── */
{
  id: 9, penseur: "jung", theme: "soi",
  titre: "L'ombre",
  cartes: [
    "Pour Jung, l'ombre rassemble ce que nous refusons de voir en nous : traits jugés honteux, désirs, faiblesses, mais aussi des qualités non vécues.",
    "Ce que l'on ne reconnaît pas en soi, on a tendance à le projeter sur les autres : ce qui nous irrite fortement chez quelqu'un dit parfois quelque chose de nous.",
    "Le but n'est pas d'éliminer l'ombre mais de l'intégrer : la rendre consciente pour qu'elle cesse d'agir en coulisses."
  ],
  citation: {
    vo: "Everyone carries a shadow, and the less it is embodied in the individual's conscious life, the blacker and denser it is.", langue: "Anglais (trad. R. F. C. Hull de l'allemand)",
    fr: "Chacun porte une ombre, et moins elle est incarnée dans la vie consciente de l'individu, plus elle est noire et dense.",
    auteur: "C. G. Jung", oeuvre: "« Psychology and Religion » (1938)", passage: "Collected Works, vol. 11, § 131",
    traduction: "traduction de l'app depuis l'anglais des Collected Works",
    droits: "CC", lien: "https://carljungdepthpsychologysite.blog/2020/04/27/carl-jung-on-the-shadow/"
  },
  sources: [SRC.iaapJung],
  quiz: [
    { q: "Selon Jung, que faire de l'ombre ?", options: ["L'éliminer", "L'intégrer en la rendant consciente", "L'ignorer"], bonne: 1, explication: "Moins elle est consciente, « plus elle est noire et dense »." },
    { q: "Ce qui nous agace fortement chez autrui peut être…", options: ["Une projection de notre ombre", "Toujours objectif", "Un archétype"], bonne: 0, explication: "La projection est le mécanisme typique de l'ombre." }
  ],
  reflexion: "Quel trait t'agace le plus chez les autres ? Où existe-t-il, même un peu, chez toi ?"
},
/* ───────────── 10 ───────────── */
{
  id: 10, penseur: "camus", theme: "sens",
  titre: "L'absurde",
  cartes: [
    "Dans Le Mythe de Sisyphe (1942), Camus part d'un constat : l'être humain cherche du sens, de la clarté, de l'unité ; le monde, lui, ne répond pas.",
    "L'absurde n'est ni dans l'homme seul ni dans le monde seul : il naît de leur confrontation.",
    "Camus refuse deux fuites : nier le problème par un espoir qui saute par-dessus (« le saut ») ou renoncer à vivre. Il propose de vivre lucidement avec l'absurde."
  ],
  citation: {
    vo: "L'absurde naît de cette confrontation entre l'appel humain et le silence déraisonnable du monde.", langue: "Français",
    fr: null,
    auteur: "Albert Camus", oeuvre: "Le Mythe de Sisyphe", passage: "« Les murs absurdes » (Gallimard, 1942)",
    traduction: "texte original",
    droits: "CC", lien: "https://www2.hawaii.edu/~freeman/courses/phil360/16.%20Myth%20of%20Sisyphus.pdf"
  },
  sources: [SRC.nobelCamus],
  quiz: [
    { q: "Selon Camus, l'absurde naît…", options: ["Du monde seul", "De l'homme seul", "De la confrontation entre les deux"], bonne: 2, explication: "L'appel humain face au silence du monde." },
    { q: "Ce que Camus appelle « le saut », c'est…", options: ["Un espoir qui évite le problème", "Le courage", "La révolte"], bonne: 0, explication: "Il le reproche notamment aux philosophes existentialistes religieux." }
  ],
  reflexion: "Qu'est-ce qui, dans ta vie, n'a pas de « réponse » et que tu acceptes quand même de vivre pleinement ?"
},
/* ───────────── 11 ───────────── */
{
  id: 11, penseur: "epi", theme: "controle",
  titre: "Vouloir ce qui arrive",
  cartes: [
    "Le chapitre 8 du Manuel est l'un des plus radicaux : ne pas exiger que le monde se plie à nos désirs, mais apprendre à vouloir ce qui arrive.",
    "Ce n'est pas de la résignation passive. On agit de toutes ses forces sur ce qui dépend de nous ; on accueille le reste sans se battre contre le réel.",
    "Épictète promet en échange une vie qui « coule bien » : en grec, euroia, le bon cours des choses."
  ],
  citation: {
    vo: "μὴ ζήτει τὰ γινόμενα γίνεσθαι ὡς θέλεις, ἀλλὰ θέλε τὰ γινόμενα ὡς γίνεται καὶ εὐροήσεις.", langue: "Grec ancien",
    fr: "Ne demande pas que ce qui arrive arrive comme tu le veux…",
    auteur: "Épictète", oeuvre: "Manuel", passage: "chapitre 8 (début)",
    traduction: "trad. Jean-Marie Guyau (Delagrave, 1875). Suite du sens : veux ce qui arrive comme cela arrive, et ta vie coulera heureuse.",
    droits: "DP", lien: SRC.guyau, lienVO: SRC.epiGrec
  },
  sources: [SRC.sepEpi],
  quiz: [
    { q: "Épictète conseille de…", options: ["Vouloir ce qui arrive comme cela arrive", "Ne rien vouloir", "Forcer les événements"], bonne: 0, explication: "« θέλε τὰ γινόμενα ὡς γίνεται »." },
    { q: "Est-ce de la passivité ?", options: ["Oui", "Non : on agit sur ce qui dépend de nous", "Seulement pour les esclaves"], bonne: 1, explication: "L'acceptation porte sur ce qui ne dépend pas de nous." }
  ],
  reflexion: "Qu'est-ce qui t'arrive en ce moment que tu pourrais cesser de combattre ?"
},
/* ───────────── 12 ───────────── */
{
  id: 12, penseur: "marc", theme: "mort",
  titre: "Agir comme si c'était maintenant",
  cartes: [
    "Les stoïciens pratiquent la méditation de la mort, non par goût du morbide, mais pour remettre les priorités à l'endroit.",
    "Marc Aurèle s'y exerce sans cesse : se rappeler qu'on peut quitter la vie à tout instant change la qualité de ce qu'on fait maintenant.",
    "Au § 14 du même livre, il ajoute : on ne perd jamais que le moment présent, puisque c'est le seul qu'on possède."
  ],
  citation: {
    vo: "Texte grec : voir le lien Perseus (livre II, 11).", langue: "Grec ancien",
    fr: "L'idée que tu peux dès maintenant sortir de la vie doit inspirer tous tes actes, toutes tes paroles, toutes tes pensées.",
    auteur: "Marc Aurèle", oeuvre: "Pensées", passage: "livre II, 11",
    traduction: "trad. Auguste Couat",
    droits: "DP", lien: SRC.couat(2), lienVO: SRC.perseus("2.11")
  },
  sources: [SRC.sepMarc],
  quiz: [
    { q: "Pourquoi les stoïciens méditent-ils sur la mort ?", options: ["Par pessimisme", "Pour remettre les priorités en ordre", "Pour ne plus rien ressentir"], bonne: 1, explication: "La finitude donne son poids au présent." },
    { q: "Selon Marc Aurèle (II, 14), on ne perd jamais que…", options: ["Le passé", "Le moment présent", "Sa réputation"], bonne: 1, explication: "« personne ne perd que le moment de vie qu'il est en train de vivre »." }
  ],
  reflexion: "Si c'était ta dernière semaine, quelle chose ferais-tu différemment aujourd'hui ?"
},
/* ───────────── 13 ───────────── */
{
  id: 13, penseur: "rumi", theme: "verite",
  titre: "L'éléphant dans le noir",
  cartes: [
    "Au livre III du Masnavi (vers 1259 et suivants), des Indiens exposent un éléphant dans une maison obscure. Les visiteurs le touchent à tâtons.",
    "Celui qui touche la trompe dit « c'est un tuyau » ; l'oreille, « un éventail » ; la patte, « un pilier » ; le dos, « un trône ». Chacun a raison sur sa partie, et tort sur le tout.",
    "Rûmî conclut : si chacun avait eu une bougie à la main, leurs désaccords auraient disparu. La parabole existe aussi, plus ancienne, dans les traditions indiennes."
  ],
  citation: {
    vo: "Texte persan : voir le lien (Masnavi III, 1259–1268).", langue: "Persan",
    fr: "Si chacun avait eu une bougie à la main…",
    auteur: "Rûmî", oeuvre: "Masnavi", passage: "livre III, vers 1268",
    traduction: "traduit pour l'app depuis la trad. anglaise d'Ibrahim Gamard : « If there had been a candle in the hand of each person, »",
    droits: "TA", lien: "https://dar-al-masnavi.org/n.a-III-1259.html", lienVO: "https://dar-al-masnavi.org/n.a-III-1259.html"
  },
  sources: [SRC.wikiRumi],
  quiz: [
    { q: "Pourquoi les visiteurs se disputent-ils ?", options: ["Ils mentent", "Chacun ne touche qu'une partie", "L'éléphant bouge"], bonne: 1, explication: "Une perception partielle prise pour le tout." },
    { q: "Que manquait-il selon Rûmî ?", options: ["Une bougie", "Un guide", "Du temps"], bonne: 0, explication: "Masnavi III, 1268." }
  ],
  reflexion: "Sur quel sujet ne vois-tu peut-être qu'« une patte de l'éléphant » ?"
},
/* ───────────── 14 ───────────── */
{
  id: 14, penseur: "sen", theme: "emotions",
  titre: "On souffre plus en imagination",
  cartes: [
    "Les Lettres à Lucilius sont 124 lettres écrites dans les dernières années de Sénèque, à un ami plus jeune. Chacune est une petite leçon pratique.",
    "Dans la lettre 13, il observe que la plupart de nos peurs portent sur ce qui pourrait arriver, pas sur ce qui arrive.",
    "Son conseil : examiner la peur. Est-ce certain ? Est-ce déjà là ? Souvent, le mal n'existe que dans l'anticipation."
  ],
  citation: {
    vo: "Plura sunt, Lucili, quae nos terrent quam quae premunt, et saepius opinione quam re laboramus.", langue: "Latin",
    fr: "Il y a, ô Lucilius, plus de choses qui font peur qu'il n'y en a qui font mal, et nos peines sont plus souvent d'opinion que de réalité.",
    auteur: "Sénèque", oeuvre: "Lettres à Lucilius", passage: "lettre 13, § 4",
    traduction: "trad. Joseph Baillard (Hachette, 1861) pour la première moitié ; fin de phrase traduite pour l'app depuis le latin",
    droits: "DP", lien: "https://fr.wikisource.org/wiki/Lettres_%C3%A0_Lucilius/Lettre_13", lienVO: "https://www.yorku.ca/pswarney/Texts/seneca/epistula/epistula-2-13-21.htm"
  },
  sources: [SRC.whSen],
  quiz: [
    { q: "Selon Sénèque, ce qui nous effraie est…", options: ["Plus nombreux que ce qui nous fait mal", "Toujours fondé", "Inévitable"], bonne: 0, explication: "« Plura sunt quae nos terrent quam quae premunt »." },
    { q: "À qui sont adressées ces lettres ?", options: ["Néron", "Lucilius", "Épictète"], bonne: 1, explication: "Un ami plus jeune, haut fonctionnaire." }
  ],
  reflexion: "Quelle peur t'occupe en ce moment ? Est-ce déjà réel, ou seulement possible ?"
},
/* ───────────── 15 ───────────── */
{
  id: 15, penseur: "jung", theme: "soi",
  titre: "Introverti, extraverti",
  cartes: [
    "En 1921, Jung publie Types psychologiques. Il y popularise deux attitudes : l'introversion (énergie tournée vers le monde intérieur) et l'extraversion (tournée vers le monde extérieur).",
    "Il y ajoute quatre fonctions : pensée, sentiment, sensation, intuition. Chacun en privilégie certaines.",
    "Le célèbre test MBTI n'est pas de Jung : il a été conçu par Katharine Cook Briggs et sa fille Isabel Briggs Myers, en s'inspirant de son livre."
  ],
  citation: {
    vo: "One does not become enlightened by imagining figures of light, but by making the darkness conscious.", langue: "Anglais (trad. R. F. C. Hull de l'allemand)",
    fr: "On ne devient pas lumineux en imaginant des figures de lumière, mais en rendant l'obscurité consciente.",
    auteur: "C. G. Jung", oeuvre: "« L'arbre philosophique » (1945)", passage: "Collected Works, vol. 13, § 335",
    traduction: "traduction de l'app depuis l'anglais des Collected Works",
    droits: "CC", lien: "https://carljungdepthpsychologysite.blog/2020/04/27/carl-jung-on-the-shadow/"
  },
  sources: [SRC.iaapJung, { label: "Wikipédia (en) — Katharine Cook Briggs", url: "https://en.wikipedia.org/wiki/Katharine_Cook_Briggs" }],
  quiz: [
    { q: "Qui a créé le test MBTI ?", options: ["Jung", "Katharine Briggs et Isabel Briggs Myers", "Freud"], bonne: 1, explication: "Inspiré des Types psychologiques, mais pas de Jung." },
    { q: "En quelle année paraît Types psychologiques ?", options: ["1913", "1921", "1951"], bonne: 1, explication: "1921." }
  ],
  reflexion: "Après une journée chargée, qu'est-ce qui te recharge : être seul ou être entouré ?"
},
/* ───────────── 16 ───────────── */
{
  id: 16, penseur: "camus", theme: "adversite",
  titre: "Il faut imaginer Sisyphe heureux",
  cartes: [
    "Dans la mythologie grecque, Sisyphe est condamné par les dieux à rouler un rocher au sommet d'une montagne ; à chaque fois, le rocher retombe.",
    "Pour Camus, c'est l'image de la condition humaine : un effort sans fin, sans garantie de sens. Le moment qui l'intéresse est la redescente, quand Sisyphe est lucide.",
    "Sa conclusion surprend : la lucidité et la révolte suffisent à rendre cette vie digne d'être vécue, et même heureuse."
  ],
  citation: {
    vo: "La lutte elle-même vers les sommets suffit à remplir un cœur d'homme. Il faut imaginer Sisyphe heureux.", langue: "Français",
    fr: null,
    auteur: "Albert Camus", oeuvre: "Le Mythe de Sisyphe", passage: "dernières lignes de l'essai (Gallimard, 1942)",
    traduction: "texte original",
    droits: "CC", lien: "https://mediterranees.net/arago/latin_2019-20/premiere/docs/SISYPHE_Camus.pdf"
  },
  sources: [SRC.nobelCamus],
  quiz: [
    { q: "Quel moment du mythe intéresse Camus ?", options: ["La montée", "La redescente", "Le jugement des dieux"], bonne: 1, explication: "La redescente, l'heure de la conscience." },
    { q: "Ce qui suffit à remplir un cœur d'homme, c'est…", options: ["Le sommet", "La lutte vers les sommets", "Le repos"], bonne: 1, explication: "Dernières lignes de l'essai." }
  ],
  reflexion: "Quel est ton rocher quotidien ? Comment le pousser avec plus de lucidité, voire de joie ?"
},
/* ───────────── 17 ───────────── */
{
  id: 17, penseur: "marc", theme: "soi",
  titre: "La retraite intérieure",
  cartes: [
    "Au livre IV, Marc Aurèle remarque qu'on rêve de s'évader : la campagne, la mer, la montagne.",
    "Mais, dit-il, c'est un désir naïf : on peut à tout moment se retirer en soi-même, et nulle part on n'est plus au calme que dans sa propre âme.",
    "C'est l'ancêtre stoïcien de la pause intérieure : quelques instants pour revenir à ses principes, puis retourner à l'action."
  ],
  citation: {
    vo: "Texte grec : voir le lien Perseus (livre IV, 3).", langue: "Grec ancien",
    fr: "…puisque tu peux, au moment où tu le voudras, te retirer en toi-même.",
    auteur: "Marc Aurèle", oeuvre: "Pensées", passage: "livre IV, 3",
    traduction: "trad. Auguste Couat",
    droits: "DP", lien: SRC.couat(4), lienVO: SRC.perseus("4.3")
  },
  sources: [SRC.sepMarc],
  quiz: [
    { q: "Où se trouve la meilleure retraite selon Marc Aurèle ?", options: ["À la campagne", "Au bord de la mer", "En soi-même"], bonne: 2, explication: "Pensées IV, 3." },
    { q: "Cette retraite sert à…", options: ["Fuir définitivement", "Revenir à ses principes puis agir", "Dormir"], bonne: 1, explication: "Elle prépare au retour dans l'action." }
  ],
  reflexion: "Prends trente secondes, yeux fermés. Quel principe veux-tu emporter dans ta journée ?"
},
/* ───────────── 18 ───────────── */
{
  id: 18, penseur: "rumi", theme: "autrui",
  titre: "Rûmî et Shams",
  cartes: [
    "Le 15 novembre 1244, Rûmî, savant respecté, rencontre à Konya un derviche errant, Shams de Tabriz. La rencontre bouleverse sa vie.",
    "Leur amitié spirituelle suscite la jalousie des disciples ; Shams disparaît quelques années plus tard, sans qu'on sache exactement ce qu'il est devenu.",
    "De ce deuil naît une immense œuvre lyrique, le Dîvân-e Shams (environ 35 000 distiques), que Rûmî signe souvent du nom de son ami."
  ],
  citation: {
    vo: "از جدایی‌ها حکایت می‌کند", langue: "Persan",
    fr: "…il raconte une histoire de séparations.",
    auteur: "Rûmî", oeuvre: "Masnavi", passage: "livre I, vers 1 (second hémistiche)",
    traduction: "traduit pour l'app depuis la trad. anglaise de R. A. Nicholson (1926)",
    droits: "TA", lien: "https://dar-al-masnavi.org/reedsong.html", lienVO: SRC.masnavi(1, 1)
  },
  sources: [SRC.wikiRumi],
  quiz: [
    { q: "Qui était Shams de Tabriz ?", options: ["Le père de Rûmî", "Un derviche errant devenu son ami spirituel", "Un sultan"], bonne: 1, explication: "Rencontre à Konya en 1244." },
    { q: "Comment Rûmî signe-t-il souvent ses poèmes lyriques ?", options: ["De son propre nom", "Du nom de Shams", "Sans signature"], bonne: 1, explication: "D'où le titre Dîvân-e Shams." }
  ],
  reflexion: "Quelle rencontre a changé ta trajectoire ? Lui as-tu déjà dit ?"
},
/* ───────────── 19 ───────────── */
{
  id: 19, penseur: "epi", theme: "mort",
  titre: "Ne dis pas « j'ai perdu », dis « j'ai rendu »",
  cartes: [
    "Pour Épictète, rien de ce qui ne dépend pas de nous ne nous appartient vraiment : nos biens, notre corps, même nos proches nous sont prêtés.",
    "Quand on les perd, il propose de changer de verbe : non pas « j'ai perdu », mais « j'ai rendu ». Cela ne supprime pas la peine ; cela la sépare de l'injustice ressentie.",
    "Tant qu'on a la chose, dit-il, prends-en soin comme d'un bien d'autrui, comme le voyageur prend soin de l'auberge."
  ],
  citation: {
    vo: "μηδέποτε ἐπὶ μηδενὸς εἴπῃς ὅτι ‘ἀπώλεσα αὐτό,’ ἀλλ᾽ ὅτι ‘ἀπέδωκα.’", langue: "Grec ancien",
    fr: "Sur quoi que ce soit, ne dis jamais : J'ai perdu cela ; mais : Je l'ai rendu.",
    auteur: "Épictète", oeuvre: "Manuel", passage: "chapitre 11",
    traduction: "trad. Jean-Marie Guyau (Delagrave, 1875)",
    droits: "DP", lien: SRC.guyau, lienVO: SRC.epiGrec
  },
  sources: [SRC.sepEpi],
  quiz: [
    { q: "Quel verbe Épictète propose-t-il à la place de « perdre » ?", options: ["Oublier", "Rendre", "Donner"], bonne: 1, explication: "« ἀπέδωκα » : j'ai rendu." },
    { q: "Comment traiter ce que l'on possède ?", options: ["Comme un bien prêté", "Avec indifférence", "En le cachant"], bonne: 0, explication: "Comme le voyageur traite l'auberge." }
  ],
  reflexion: "Qu'est-ce qui t'est « prêté » en ce moment et que tu veux mieux apprécier ?"
},
/* ───────────── 20 ───────────── */
{
  id: 20, penseur: "jung", theme: "verite",
  titre: "Ce qui n'est pas rendu conscient",
  cartes: [
    "Une phrase circule partout sous le nom de Jung : « Tant que tu n'auras pas rendu l'inconscient conscient, il dirigera ta vie et tu appelleras cela le destin. »",
    "On ne la trouve pas telle quelle dans son œuvre. C'est une reformulation moderne d'un passage d'Aion (1951), plus sobre.",
    "L'idée de Jung : ce que l'on refuse de voir en soi revient de l'extérieur, sous forme d'événements ou de relations qui semblent « nous arriver »."
  ],
  citation: {
    vo: "The psychological rule says that when an inner situation is not made conscious, it happens outside, as fate.", langue: "Anglais (trad. R. F. C. Hull de l'allemand)",
    fr: "La règle psychologique dit que lorsqu'une situation intérieure n'est pas rendue consciente, elle se produit à l'extérieur, comme destin.",
    auteur: "C. G. Jung", oeuvre: "Aion (1951)", passage: "Collected Works, vol. 9/II, § 126",
    traduction: "traduction de l'app depuis l'anglais des Collected Works",
    droits: "CC", lien: "https://carljungdepthpsychologysite.blog/2022/04/22/outside-as-fate/"
  },
  sources: [SRC.iaapJung],
  quiz: [
    { q: "La phrase virale « …tu appelleras cela le destin » est…", options: ["Une citation exacte de Jung", "Une reformulation d'Aion", "De Freud"], bonne: 1, explication: "Le texte réel (Aion, § 126) est plus sobre." },
    { q: "Selon Jung, une situation intérieure non consciente…", options: ["Disparaît", "Se produit à l'extérieur, comme destin", "Devient un rêve"], bonne: 1, explication: "Aion, § 126." }
  ],
  reflexion: "Quelle situation se répète dans ta vie ? Qu'est-ce qu'elle pourrait te montrer de toi ?"
},
/* ───────────── 21 ───────────── */
{
  id: 21, penseur: "camus", theme: "autrui",
  titre: "Je me révolte, donc nous sommes",
  cartes: [
    "Dans L'Homme révolté (1951), Camus passe de l'absurde individuel à la révolte collective.",
    "Le révolté, c'est « un homme qui dit non » ; mais en disant non à l'injustice, il dit oui à quelque chose de commun à tous les hommes.",
    "Camus détourne le « Je pense, donc je suis » de Descartes : la révolte nous fait sortir de la solitude et fonde une solidarité."
  ],
  citation: {
    vo: "Je me révolte, donc nous sommes.", langue: "Français",
    fr: null,
    auteur: "Albert Camus", oeuvre: "L'Homme révolté", passage: "chapitre I, « L'homme révolté » (Gallimard, 1951)",
    traduction: "texte original",
    droits: "CC", lien: "https://www.bard.edu/library/pdfs/archives/2023/03/Camus-L%27HommeRevolte.pdf"
  },
  sources: [SRC.nobelCamus],
  quiz: [
    { q: "Quelle formule Camus détourne-t-il ?", options: ["« Connais-toi toi-même »", "« Je pense, donc je suis »", "« L'enfer, c'est les autres »"], bonne: 1, explication: "Le cogito de Descartes." },
    { q: "Pour Camus, la révolte…", options: ["Isole", "Fonde une solidarité", "Est inutile"], bonne: 1, explication: "« donc nous sommes »." }
  ],
  reflexion: "À quoi dis-tu « non » ? Et à quoi ce non dit-il « oui » ?"
},
/* ───────────── 22 ───────────── */
{
  id: 22, penseur: "sen", theme: "temps",
  titre: "Être nulle part à force d'être partout",
  cartes: [
    "Dans la lettre 2, Sénèque félicite Lucilius de ne pas courir de lieu en lieu, signe d'une âme agitée.",
    "Il applique la même règle à la lecture : butiner mille auteurs sans s'arrêter, c'est comme un voyageur qui a beaucoup d'hôtes et aucun ami.",
    "Conseil pratique : chaque jour, retenir une seule idée et la « digérer ». C'est exactement ce que fait cette app."
  ],
  citation: {
    vo: "Nusquam est qui ubique est.", langue: "Latin",
    fr: "C'est n'être nulle part que d'être partout.",
    auteur: "Sénèque", oeuvre: "Lettres à Lucilius", passage: "lettre 2, § 2",
    traduction: "trad. Joseph Baillard (Hachette, 1861)",
    droits: "DP", lien: "https://fr.wikisource.org/wiki/Lettres_%C3%A0_Lucilius/Lettre_2", lienVO: "https://en.wikiquote.org/wiki/Lucius_Annaeus_Seneca"
  },
  sources: [SRC.whSen],
  quiz: [
    { q: "Que conseille Sénèque pour la lecture ?", options: ["Lire le plus possible", "Peu d'auteurs, bien digérés", "Ne pas lire"], bonne: 1, explication: "Une idée par jour, bien assimilée." },
    { q: "« Nusquam est qui ubique est » signifie…", options: ["Qui est partout n'est nulle part", "Qui cherche trouve", "Le temps fuit"], bonne: 0, explication: "Lettre 2." }
  ],
  reflexion: "Sur quoi veux-tu te concentrer aujourd'hui, une seule chose ?"
},
/* ───────────── 23 ───────────── */
{
  id: 23, penseur: "marc", theme: "adversite",
  titre: "L'obstacle devient le chemin",
  cartes: [
    "Pensées V, 20 : les autres peuvent entraver mon action, mais pas mon intention ni ma disposition intérieure.",
    "L'esprit, dit Marc Aurèle, retourne l'obstacle : il en fait la matière même de son action. Patience, courage, inventivité naissent de ce qui bloque.",
    "La formule moderne « l'obstacle est le chemin » est un raccourci de ce passage ; le texte grec finit sur l'image de ce qui barre la route."
  ],
  citation: {
    vo: "…πρὸ ὁδοῦ τὸ τῆς ὁδοῦ ταύτης ἐνστατικόν.", langue: "Grec ancien (fin du passage)",
    fr: "…ce qui nous empêche d'agir nous devient le motif de notre action.",
    auteur: "Marc Aurèle", oeuvre: "Pensées", passage: "livre V, 20",
    traduction: "trad. Auguste Couat",
    droits: "DP", lien: SRC.couat(5), lienVO: SRC.perseus("5.20")
  },
  sources: [SRC.sepMarc],
  quiz: [
    { q: "Selon Marc Aurèle, les autres peuvent entraver…", options: ["Mon action, pas mon intention", "Mon intention", "Rien du tout"], bonne: 0, explication: "La disposition intérieure reste libre." },
    { q: "« L'obstacle est le chemin » est…", options: ["Une citation mot pour mot", "Un raccourci moderne de V, 20", "De Sénèque"], bonne: 1, explication: "Le sens est fidèle, la formule est moderne." }
  ],
  reflexion: "Quel obstacle actuel pourrait devenir la matière même de ton progrès ?"
},
/* ───────────── 24 ───────────── */
{
  id: 24, penseur: "rumi", theme: "verite",
  titre: "Le vrai Rûmî et le Rûmî d'Instagram",
  cartes: [
    "Rûmî est très lu en anglais (les versions de Coleman Barks se sont vendues à plus d'un demi-million d'exemplaires), mais beaucoup de « citations de Rûmî » ne viennent pas de lui.",
    "En 2017, la journaliste Rozina Ali (The New Yorker) montre comment les versions anglaises populaires ont effacé l'islam de son œuvre, alors qu'il était un savant du Coran. Deepak Chopra lui-même a reconnu que ses « poèmes de Rûmî » n'étaient pas les mots de Rûmî.",
    "Réflexe : une citation sans livre ni numéro de vers est suspecte. Le Masnavi se cite par livre et vers, comme ici."
  ],
  citation: {
    vo: "هر صباحی ضیف نو آید دوان", langue: "Persan",
    fr: "…chaque matin un nouvel hôte y accourt.",
    auteur: "Rûmî", oeuvre: "Masnavi", passage: "livre V, vers 3644 (second hémistiche)",
    traduction: "traduit pour l'app depuis la trad. anglaise de R. A. Nicholson",
    droits: "TA", lien: SRC.masnavi(5, 3642), lienVO: SRC.masnavi(5, 3642)
  },
  sources: [{ label: "Poetry Foundation — sur l'article de Rozina Ali (The New Yorker, 9 janv. 2017)", url: "https://poetryfoundation.org/poetry-news/76414/the-new-yorker-looks-at-rejoining-rumi-islam" }],
  quiz: [
    { q: "Comment repérer une fausse citation de Rûmî ?", options: ["Elle est trop belle", "Elle n'a ni livre ni numéro de vers", "Elle est en anglais"], bonne: 1, explication: "Le Masnavi se cite par livre et vers." },
    { q: "Qu'a reconnu Deepak Chopra ?", options: ["Avoir traduit du persan", "Que ses « poèmes de Rûmî » n'étaient pas de Rûmî", "Ne pas aimer Rûmî"], bonne: 1, explication: "Rapporté par The New Yorker (2017)." }
  ],
  reflexion: "Quelle citation as-tu déjà partagée sans vérifier d'où elle venait ?"
},
/* ───────────── 25 ───────────── */
{
  id: 25, penseur: "epi", theme: "controle",
  titre: "La dichotomie du contrôle",
  cartes: [
    "Le Manuel commence ainsi : certaines choses dépendent de nous (nos jugements, nos désirs, nos actions), d'autres non (le corps, les biens, la réputation, les charges).",
    "Les premières sont libres par nature ; les secondes sont fragiles et appartiennent à autrui. L'erreur est de les confondre.",
    "Exercice d'Épictète : devant chaque situation, demande-toi « est-ce que cela dépend de moi ? ». Si non, réponds : « cela ne me regarde pas »."
  ],
  citation: {
    vo: "τῶν ὄντων τὰ μέν ἐστιν ἐφ' ἡμῖν, τὰ δὲ οὐκ ἐφ' ἡμῖν.", langue: "Grec ancien",
    fr: "Parmi les choses, les unes dépendent de nous, les autres n'en dépendent pas.",
    auteur: "Épictète", oeuvre: "Manuel", passage: "chapitre 1",
    traduction: "trad. Jean-Marie Guyau (Delagrave, 1875)",
    droits: "DP", lien: SRC.guyau, lienVO: SRC.epiGrec1
  },
  sources: [SRC.sepEpi],
  quiz: [
    { q: "Lequel dépend de nous selon Épictète ?", options: ["Notre réputation", "Nos jugements", "Notre santé"], bonne: 1, explication: "Jugements, désirs, actions." },
    { q: "Que répondre face à ce qui ne dépend pas de nous ?", options: ["« Cela ne me regarde pas »", "« Je dois le contrôler »", "« C'est injuste »"], bonne: 0, explication: "Manuel, fin du chapitre 1." }
  ],
  reflexion: "Applique l'exercice à ton premier souci de la journée : de qui dépend-il ?"
},
/* ───────────── 26 ───────────── */
{
  id: 26, penseur: "camus", theme: "autrui",
  titre: "La Peste : plus à admirer qu'à mépriser",
  cartes: [
    "La Peste (1947) raconte une épidémie à Oran. On y lit souvent une allégorie de l'Occupation et, plus largement, de tout mal collectif.",
    "Le narrateur, le docteur Rieux, ne fait pas de héros : il fait son métier. Pour lui, la seule façon de lutter contre la peste, c'est « l'honnêteté », faire ce qu'on doit.",
    "Les dernières pages livrent la leçon du livre, étonnamment confiante en l'être humain."
  ],
  citation: {
    vo: "…pour dire simplement ce qu'on apprend au milieu des fléaux, qu'il y a dans les hommes plus de choses à admirer que de choses à mépriser.", langue: "Français",
    fr: null,
    auteur: "Albert Camus", oeuvre: "La Peste", passage: "dernières pages (Gallimard, 1947)",
    traduction: "texte original",
    droits: "CC", lien: "https://mediterranees.net/moyen_age/peste/docs/Denouement.pdf"
  },
  sources: [SRC.nobelCamus],
  quiz: [
    { q: "Où se déroule La Peste ?", options: ["Alger", "Oran", "Paris"], bonne: 1, explication: "Oran, dans les années 1940." },
    { q: "Selon le narrateur, au milieu des fléaux on apprend…", options: ["Que l'homme est mauvais", "Qu'il y a plus à admirer qu'à mépriser", "Que rien n'a de sens"], bonne: 1, explication: "Dernières pages du roman." }
  ],
  reflexion: "Qui as-tu vu agir avec simple honnêteté récemment ? Que pourrais-tu lui dire ?"
},
/* ───────────── 27 ───────────── */
{
  id: 27, penseur: "marc", theme: "autrui",
  titre: "La meilleure défense",
  cartes: [
    "Pensées VI, 6 tient en une ligne. C'est l'une des plus citées, souvent sous la forme « la meilleure vengeance est de ne pas ressembler à ton ennemi ».",
    "Le verbe grec (amunesthai) veut dire « se défendre, repousser », et aussi « rendre la pareille ». Les traducteurs hésitent donc entre « vengeance » et « défense ».",
    "L'idée ne change pas : face à l'injustice, la vraie victoire est de ne pas devenir injuste à son tour."
  ],
  citation: {
    vo: "Ἄριστος τρόπος τοῦ ἀμύνεσθαι τὸ μὴ ἐξομοιοῦσθαι.", langue: "Grec ancien",
    fr: "Le meilleur moyen de se défendre contre eux, c'est de ne pas leur ressembler.",
    auteur: "Marc Aurèle", oeuvre: "Pensées", passage: "livre VI, 6",
    traduction: "trad. Jules Barthélemy-Saint-Hilaire (1876)",
    droits: "DP", lien: SRC.bsh6, lienVO: SRC.perseus("6.6.1")
  },
  sources: [SRC.sepMarc],
  quiz: [
    { q: "Pourquoi trouve-t-on « vengeance » ou « défense » selon les traductions ?", options: ["Une erreur de copiste", "Le verbe grec a les deux sens", "Deux passages différents"], bonne: 1, explication: "ἀμύνεσθαι : repousser, rendre la pareille." },
    { q: "La meilleure réponse à l'injustice selon Marc Aurèle ?", options: ["Rendre coup pour coup", "Ne pas ressembler à l'offenseur", "Fuir"], bonne: 1, explication: "Pensées VI, 6." }
  ],
  reflexion: "Quelqu'un t'a-t-il blessé récemment ? Comment lui répondre sans lui ressembler ?"
},
/* ───────────── 28 ───────────── */
{
  id: 28, penseur: "jung", theme: "soi",
  titre: "La persona, le masque social",
  cartes: [
    "Jung emprunte le mot persona au théâtre antique : c'était le masque de l'acteur.",
    "La persona est le visage que nous montrons au monde : rôle professionnel, image, politesse. Elle est utile ; on ne peut pas vivre sans.",
    "Le danger, selon Jung, est de s'identifier entièrement à son masque, jusqu'à oublier qui l'on est derrière. L'individuation commence par distinguer les deux."
  ],
  citation: {
    vo: "Who looks outside, dreams; who looks inside, awakes.", langue: "Anglais",
    fr: "Qui regarde au-dehors rêve ; qui regarde au-dedans s'éveille.",
    auteur: "C. G. Jung", oeuvre: "Lettre à Fanny Bowditch, 22 octobre 1916", passage: "Letters, vol. 1 (Princeton, 1973), p. 33",
    traduction: "traduction de l'app",
    droits: "CC", lien: "https://jungiancenter.org/challenges-aids-and-rewards-of-the-path-of-individuation-insights-from-jungs-letters/"
  },
  sources: [SRC.iaapJung],
  quiz: [
    { q: "D'où vient le mot persona ?", options: ["Du masque de théâtre antique", "Du grec « personne »", "D'un patient de Jung"], bonne: 0, explication: "Le masque de l'acteur latin." },
    { q: "Le danger lié à la persona est…", options: ["D'en avoir une", "De s'y identifier totalement", "De la changer"], bonne: 1, explication: "La persona est utile ; s'y confondre ne l'est pas." }
  ],
  reflexion: "Quel masque portes-tu le plus souvent ? Qu'y a-t-il derrière que peu de gens voient ?"
},
/* ───────────── 29 ───────────── */
{
  id: 29, penseur: "sen", theme: "temps",
  titre: "Reprends-toi pour toi-même",
  cartes: [
    "La toute première lettre à Lucilius s'ouvre sur deux mots latins devenus célèbres : « vindica te tibi ».",
    "Littéralement : « revendique-toi pour toi-même », comme on revendique en justice un bien ou un esclave pour le libérer. Sénèque parle du temps qu'on nous vole, qu'on nous soustrait ou qu'on laisse filer.",
    "La plus honteuse des pertes, ajoute-t-il, est celle qui vient de la négligence."
  ],
  citation: {
    vo: "Ita fac, mi Lucili: vindica te tibi, et tempus quod adhuc aut auferebatur aut subripiebatur aut excidebat collige et serva.", langue: "Latin",
    fr: "Fais ainsi, mon cher Lucilius : revendique-toi pour toi-même ; et le temps qui jusqu'ici t'était enlevé, dérobé, ou qui t'échappait, recueille-le et garde-le.",
    auteur: "Sénèque", oeuvre: "Lettres à Lucilius", passage: "lettre 1, § 1",
    traduction: "traduction littérale de l'app depuis le latin",
    droits: "TA", lien: "https://www.yorku.ca/pswarney/Texts/seneca/epistula/epistula-1.htm", lienVO: "https://www.yorku.ca/pswarney/Texts/seneca/epistula/epistula-1.htm"
  },
  sources: [SRC.whSen],
  quiz: [
    { q: "« Vindica te tibi » signifie…", options: ["Venge-toi", "Revendique-toi pour toi-même", "Connais-toi toi-même"], bonne: 1, explication: "Un terme juridique : reprendre possession." },
    { q: "De quoi parle la lettre 1 ?", options: ["De l'argent", "Du temps", "De la mort de Néron"], bonne: 1, explication: "Le temps volé, soustrait ou perdu." }
  ],
  reflexion: "Quelle demi-heure de ta journée veux-tu reprendre pour toi ?"
},
/* ───────────── 30 ───────────── */
{
  id: 30, penseur: "marc", theme: "adversite",
  titre: "Être le promontoire",
  cartes: [
    "Au livre IV, Marc Aurèle se donne une image : le promontoire battu sans cesse par les vagues, qui tient bon, et autour duquel l'eau finit par se calmer.",
    "Il ajoute un renversement : au lieu de se dire malheureux de ce qui est arrivé, se dire heureux de rester, malgré cela, sans chagrin.",
    "La force stoïcienne n'est pas la dureté : c'est la stabilité qui permet d'encaisser sans être emporté."
  ],
  citation: {
    vo: "Texte grec : voir le lien Perseus (livre IV, 49).", langue: "Grec ancien",
    fr: "Il faut être semblable au promontoire contre lequel se brisent sans cesse les flots : il tient bon…",
    auteur: "Marc Aurèle", oeuvre: "Pensées", passage: "livre IV, 49",
    traduction: "trad. Auguste Couat",
    droits: "DP", lien: SRC.couat(4), lienVO: SRC.perseus("4.49")
  },
  sources: [SRC.sepMarc],
  quiz: [
    { q: "À quoi Marc Aurèle se compare-t-il ?", options: ["Une vague", "Un promontoire", "Un navire"], bonne: 1, explication: "Pensées IV, 49." },
    { q: "La force stoïcienne, c'est…", options: ["La dureté", "La stabilité", "L'indifférence aux autres"], bonne: 1, explication: "Tenir bon sans être emporté." }
  ],
  reflexion: "Quelle vague t'attend aujourd'hui ? Comment rester promontoire ?"
},
/* ───────────── 31 ───────────── */
{
  id: 31, penseur: "camus", theme: "verite",
  titre: "Le Camus qu'on n'a jamais écrit",
  cartes: [
    "« Ne marche pas devant moi, je ne te suivrai peut-être pas… marche à côté de moi et sois mon ami. » Cette phrase est partout attribuée à Camus.",
    "Le site Quote Investigator n'en trouve aucune trace dans ses écrits. La plus ancienne version connue est anonyme, dans un journal du Massachusetts en décembre 1971, onze ans après la mort de Camus.",
    "Même les vraies citations sont souvent rallongées : l'« été invincible » circule avec une suite (« Et cela me rend heureux… ») qui n'est pas dans le texte."
  ],
  citation: {
    vo: "Au milieu de l'hiver, j'apprenais enfin qu'il y avait en moi un été invincible.", langue: "Français",
    fr: null,
    auteur: "Albert Camus", oeuvre: "« Retour à Tipasa », dans L'Été", passage: "Gallimard, 1954",
    traduction: "texte original (sans la suite apocryphe)",
    droits: "CC", lien: "https://www.citation-celebre.com/citations/255419"
  },
  sources: [{ label: "Quote Investigator — Just Walk Beside Me and Be My Friend (2015)", url: "https://quoteinvestigator.com/2015/08/23/friend/" }],
  quiz: [
    { q: "« Ne marche pas devant moi… » est…", options: ["Dans La Peste", "Introuvable chez Camus", "Dans L'Étranger"], bonne: 1, explication: "Première trace : anonyme, 1971." },
    { q: "La suite « Et cela me rend heureux… » de l'été invincible est…", options: ["Authentique", "Un ajout apocryphe", "Une traduction"], bonne: 1, explication: "Le texte de « Retour à Tipasa » s'arrête avant." }
  ],
  reflexion: "Quelle « vérité » répètes-tu sans en connaître la source ?"
}
];

/* Les faux amis : citations célèbres mal attribuées ou déformées. */
const FAUX = [
  { attribue: "Marc Aurèle", texte: "« Tout ce que nous entendons est une opinion, pas un fait. Tout ce que nous voyons est une perspective, pas la vérité. »",
    verdict: "FAUX", explication: "Introuvable dans les Pensées. Le rapprochement le plus proche (II, 15) cite le cynique Monime : « tout est opinion ». L'idée moderne contredit même la confiance stoïcienne dans la raison.",
    source: { label: "Thomas Colligan, « Did the Stoics Really Say That? », Modern Stoicism, 18 août 2018", url: "https://modernstoicism.com/?p=7380" } },
  { attribue: "Marc Aurèle", texte: "« Vis une bonne vie. S'il y a des dieux et qu'ils sont justes… »",
    verdict: "FAUX", explication: "Absent des Pensées, et contraire à II, 11 où Marc Aurèle affirme l'existence et la providence des dieux. L'image qui l'accompagne souvent montre en plus Caracalla, pas Marc Aurèle.",
    source: { label: "Thomas Colligan, Modern Stoicism, 2018", url: "https://modernstoicism.com/?p=7380" } },
  { attribue: "Sénèque", texte: "« La chance, c'est quand la préparation rencontre l'opportunité. »",
    verdict: "FAUX", explication: "Plus ancienne trace : The Youth's Companion, 1912, sans auteur. Attribuée à Sénèque seulement depuis 1999, sans référence d'œuvre.",
    source: { label: "Barry Popik, The Big Apple", url: "https://barrypopik.com/blog/luck_is_what_happens_when_preparation_meets_opportunity" } },
  { attribue: "Rûmî", texte: "Les « poèmes d'amour de Rûmî » de Deepak Chopra",
    verdict: "FAUX", explication: "Chopra a reconnu que ces textes n'étaient pas les mots de Rûmî mais des « humeurs » inspirées du persan. Les livres de Daniel Ladinsky sont dans le même cas.",
    source: { label: "Poetry Foundation, sur Rozina Ali (The New Yorker, 2017)", url: "https://poetryfoundation.org/poetry-news/76414/the-new-yorker-looks-at-rejoining-rumi-islam" } },
  { attribue: "Rûmî", texte: "« The Guest House » (version anglaise virale)",
    verdict: "DÉFORMÉ", explication: "Adaptation libre de Coleman Barks, qui ne lit pas le persan. Le passage réel est Masnavi V, 3644–3646 (voir leçon 7).",
    source: { label: "masnavi.net — Masnavi V, 3644", url: "https://www.masnavi.net/1/50/eng/5/3642" } },
  { attribue: "C. G. Jung", texte: "« Tant que tu n'auras pas rendu l'inconscient conscient, il dirigera ta vie et tu appelleras cela le destin. »",
    verdict: "DÉFORMÉ", explication: "Reformulation moderne. Le texte réel (Aion, CW 9/II, § 126) : « lorsqu'une situation intérieure n'est pas rendue consciente, elle se produit à l'extérieur, comme destin ».",
    source: { label: "Carl Jung Depth Psychology — Aion § 126", url: "https://carljungdepthpsychologysite.blog/2022/04/22/outside-as-fate/" } },
  { attribue: "C. G. Jung", texte: "Le test MBTI (« 16 personnalités »)",
    verdict: "FAUX", explication: "Conçu par Katharine Cook Briggs et Isabel Briggs Myers à partir de Types psychologiques (1921). Jung n'en est pas l'auteur.",
    source: { label: "Wikipédia (en) — Katharine Cook Briggs", url: "https://en.wikipedia.org/wiki/Katharine_Cook_Briggs" } },
  { attribue: "Albert Camus", texte: "« Ne marche pas devant moi, je ne te suivrai peut-être pas… »",
    verdict: "FAUX", explication: "Aucune trace dans l'œuvre. Première occurrence connue : anonyme, Quincy Sun (Massachusetts), décembre 1971.",
    source: { label: "Quote Investigator, 2015", url: "https://quoteinvestigator.com/2015/08/23/friend/" } },
  { attribue: "Albert Camus", texte: "« Au milieu de l'hiver, j'ai découvert qu'il y avait en moi un été invincible. Et cela me rend heureux… »",
    verdict: "DÉFORMÉ", explication: "Le texte réel : « j'apprenais enfin qu'il y avait en moi un été invincible ». La suite est un ajout qui circule en ligne.",
    source: { label: "citation-celebre.com (note sur l'original)", url: "https://www.citation-celebre.com/citations/255419" } }
];

const BADGES = [
  { id: "premier", nom: "PREMIÈRE LEÇON", desc: "Terminer une leçon", test: s => s.done.length >= 1 },
  { id: "serie3", nom: "SÉRIE 3", desc: "3 jours d'affilée", test: s => s.best >= 3 },
  { id: "serie7", nom: "SÉRIE 7", desc: "7 jours d'affilée", test: s => s.best >= 7 },
  { id: "serie30", nom: "SÉRIE 30", desc: "30 jours d'affilée", test: s => s.best >= 30 },
  { id: "parfait", nom: "SANS FAUTE", desc: "Quiz parfait 5 fois", test: s => s.perfect >= 5 },
  { id: "journal", nom: "CARNET", desc: "5 notes au journal", test: s => Object.keys(s.journal).length >= 5 },
  { id: "favoris", nom: "COLLECTIONNEUR", desc: "5 citations en favoris", test: s => s.favs.length >= 5 },
  { id: "detective", nom: "DÉTECTIVE", desc: "Lire les faux amis", test: s => s.fauxVus },
  { id: "stoa", nom: "PORTIQUE", desc: "Toutes les leçons stoïciennes", test: s => LECONS.filter(l => ["stoa","epi","marc","sen"].includes(l.penseur)).every(l => s.done.includes(l.id)) },
  { id: "tout", nom: "KIT COMPLET", desc: "Les 31 leçons", test: s => LECONS.every(l => s.done.includes(l.id)) }
];
