/* ============================================================
   MIFTAH — LE QUOTIDIEN (darija marocaine)
   Ce que Duolingo ne donnera jamais : les formules figées que les
   gens sortent VRAIMENT, et le déclencheur qui les appelle.

   Principe du module : une expression figée sans son déclencheur
   ne se place jamais. Chaque item porte donc un champ `quand` —
   la situation exacte qui l'appelle — et, quand elle existe, la
   `rep` : la réponse rituelle que l'autre va te renvoyer.

   item = { ar, az, pr, fr, quand, rep?:{ar,az,pr,fr}, note? }
     ar = script arabe · az = arabizi (clavier) · pr = prononciation
     fr = sens · quand = le déclencheur · rep = la réplique attendue

   ⚠️ La darija s'écrit peu et son orthographe arabe n'est pas
   normée. Les graphies ci-dessous sont les plus courantes, pas
   les seules : tes potes écriront souvent autrement, et en
   arabizi la plupart du temps.
   ============================================================ */

window.QUOT = {};

/* ---------- La légende de prononciation ----------
   Trois symboles reviennent partout. On les redéfinit ici même
   plutôt que de renvoyer à l'onglet Sons. */
window.QUOT.cles = [
  { s:'3', ar:'ع', t:'la voix écrasée',  d:"Serre le fond de la gorge comme pour retenir un bâillement, et fais sonner. <b>3afak</b> = s'il te plaît." },
  { s:'7', ar:'ح', t:'le H soufflé chaud', d:"Comme si tu embuais une vitre, gorge serrée. Jamais muet. <b>7ut</b> = poisson." },
  { s:'9', ar:'ق', t:'le K du fond',     d:"Un k produit tout au fond, contre la luette. <b>9ahwa</b> = café. On l'écrit aussi <i>q</i>." },
  { s:'kh',ar:'خ', t:'la jota espagnole', d:"Le <i>ch</i> allemand de <i>Bach</i>. Tu l'as déjà. <b>khubz</b> = pain." },
  { s:'gh',ar:'غ', t:'ton R français',   d:"Exactement le r de « Paris ». Tu l'as déjà. <b>ghali</b> = cher." }
];

/* ---------- LES SCÈNES ---------- */
window.QUOT.scenes = [

{
  id:'dieu', t:'Les formules à Dieu', ic:'🕌',
  sous:"Le socle de toute la darija",
  pourquoi:"Ce ne sont pas des marques de piété, c'est de la <b>grammaire sociale</b> : on les dit croyant ou pas, comme « bonjour ». Les sauter s'entend immédiatement — c'est le signe numéro un de l'étranger. Si tu n'en retiens qu'un groupe dans toute l'app, prends celui-là.",
  items:[
    { ar:'بسم الله', az:'bismillah', pr:'bis-mi-llah', fr:'au nom de Dieu',
      quand:"Avant de commencer quoi que ce soit : première bouchée, démarrer la voiture, entrer quelque part, soulever une charge. Si tu manges sans le dire, quelqu'un te le soufflera." },
    { ar:'الحمد لله', az:'l7amdulillah', pr:'l-7am-dou-li-llah', fr:'Dieu merci',
      quand:"Après avoir mangé, après un éternuement, et surtout comme réponse à « ça va ? ». C'est la réponse par défaut à labas — pas « oui »." },
    { ar:'إن شاء الله', az:'inshallah', pr:'in-cha-llah', fr:'si Dieu veut',
      quand:"Sur <b>tout</b> futur, même à dix minutes. « On se voit à 8h inshallah. » Sans lui, annoncer un futur sonne arrogant.",
      note:"Il sert aussi de refus poli : « inshallah » seul, sans date, veut souvent dire « probablement jamais ». Tu l'entendras des deux façons." },
    { ar:'تبارك الله', az:'tbarkallah', pr:'tbar-ka-llah', fr:'que Dieu bénisse (= waouh, bravo)',
      quand:"Devant ce qui est beau ou réussi : un enfant, une maison, une note, un plat. Complimenter <b>sans</b> le dire revient à jeter le mauvais œil — le compliment nu met mal à l'aise.",
      rep:{ ar:'الله يبارك فيك', az:'llah ybarek fik', pr:'llah y-ba-rek fik', fr:'que Dieu te bénisse' } },
    { ar:'الله يعطيك الصحة', az:'llah y3tik se77a', pr:'llah ya3-tik ss-7a', fr:'que Dieu te donne la santé',
      quand:"Le merci qu'on dit à quelqu'un qui a <b>fourni un effort</b> : le serveur, le chauffeur, le coiffeur, le pote qui t'a aidé à porter. Beaucoup plus chaleureux que shukran.",
      rep:{ ar:'الله يعطيك الصحة', az:'llah y3tik se77a', pr:'llah ya3-tik ss-7a', fr:'(on te le renvoie tel quel)' } },
    { ar:'بالصحة', az:'besse77a', pr:'b-ssa-7a', fr:'à ta santé / grand bien te fasse',
      quand:"À quelqu'un qui <b>sort de la douche</b>, du coiffeur, qui finit de manger, ou qui étrenne un vêtement neuf. Il n'y a pas d'équivalent français — et on te le dira, donc autant savoir répondre.",
      rep:{ ar:'الله يعطيك الصحة', az:'llah y3tik se77a', pr:'llah ya3-tik ss-7a', fr:'merci (réponse rituelle)' } },
    { ar:'الله يعاون', az:'llah y3awn', pr:'llah y3a-oun', fr:'que Dieu aide (= courage)',
      quand:"En passant devant quelqu'un qui travaille dur : un ouvrier, un commerçant qui décharge, un pote qui révise." },
    { ar:'الله يرحم الوالدين', az:'llah yrhem lwalidin', pr:'llah yr-7em l-oua-li-dine', fr:'que Dieu ait pitié de tes parents',
      quand:"Pour demander un service et le rendre difficile à refuser. « Passe-moi le sel, llah yrhem lwalidin. » C'est l'arme polie du quotidien." },
    { ar:'مبروك', az:'mabruk', pr:'ma-brouk', fr:'félicitations',
      quand:"Réussite, achat, mariage, nouveau téléphone. Tout ce qui est neuf se félicite.",
      rep:{ ar:'الله يبارك فيك', az:'llah ybarek fik', pr:'llah y-ba-rek fik', fr:'merci (littéralement : que Dieu te bénisse)' } },
    { ar:'على سلامتك', az:'3la slamtek', pr:'3la sla-m-tek', fr:'content de te voir rentré sain et sauf',
      quand:"À quelqu'un qui revient de voyage, ou qui sort de maladie. Le premier mot qu'on te dira en arrivant au Maroc.",
      rep:{ ar:'الله يسلمك', az:'llah ysellmek', pr:'llah y-sel-mek', fr:'que Dieu te garde' } }
  ]
},

{
  id:'cafe', t:'Le café', ic:'☕',
  sous:"Commander, payer, repartir",
  pourquoi:"La scène la plus rentable du Maroc : tu la rejoues tous les jours, toujours avec les mêmes dix phrases. C'est là que tu dois être parfait avant tout le reste.",
  items:[
    { ar:'واش كاين شي طابلة؟', az:'wesh kayn shi Tabla ?', pr:'ouech kayn chi Ta-bla', fr:'est-ce qu’il y a une table ?',
      quand:"En entrant. <b>wesh</b> ouvre toute question à laquelle on répond par oui/non — c'est ton « est-ce que »." },
    { ar:'بغيت أتاي بالنعناع عفاك', az:'bghit atay b na3na3 3afak', pr:'bghit a-tay b-na3-na3 3a-fak', fr:'je veux un thé à la menthe s’il te plaît',
      quand:"La commande type. Le moule <b>bghit ___ 3afak</b> suffit pour tout commander dans le pays." },
    { ar:'قهوة نص نص', az:'qahwa nes nes', pr:'9ah-oua ness ness', fr:'un café moitié café moitié lait',
      quand:"La commande de café la plus courante au Maroc. <i>nes</i> = moitié, dit deux fois.",
      note:"Les autres : <b>qahwa kehla</b> (noir, قهوة كحلة), <b>mherresa</b> (une goutte de lait, مهرسة)." },
    { ar:'بلا سكر', az:'bla sukkar', pr:'bla sou-kkar', fr:'sans sucre',
      quand:"À dire tout de suite : le thé marocain est sucré par défaut, et très. <b>bla</b> = sans, il se branche sur n'importe quoi." },
    { ar:'شي كاس ديال الما', az:'shi kas dyal lma', pr:'chi kass dyal l-ma', fr:'un verre d’eau',
      quand:"<b>shi</b> devant un nom = « un quelconque », la façon normale de demander. <b>dyal</b> = « de » : kas dyal lma, le verre d'eau." },
    { ar:'الحساب عفاك', az:'l7sab 3afak', pr:'l-7sab 3a-fak', fr:'l’addition s’il te plaît',
      quand:"Au moment de partir. Un geste de signature en l'air marche aussi, mais autant le dire." },
    { ar:'شحال؟', az:'sh7al ?', pr:'ch-7al', fr:'combien ?',
      quand:"Partout où il y a un prix. Le mot le plus utile de la liste." },
    { ar:'خليه ليك', az:'khellih lik', pr:'khel-li-h lik', fr:'garde la monnaie',
      quand:"Au serveur, en lui laissant la pièce." },
    { ar:'الله يعطيك الصحة', az:'llah y3tik se77a', pr:'llah ya3-tik ss-7a', fr:'merci (à celui qui t’a servi)',
      quand:"En partant. Dit au serveur, ça vaut dix shukran." }
  ]
},

{
  id:'taxi', t:'Le taxi', ic:'🚕',
  sous:"Monter, guider, descendre",
  pourquoi:"Le petit taxi se négocie ou se compteur selon la ville, et tout se joue en quatre phrases. Les connaître évite exactement le moment où l'on te prend pour un touriste.",
  items:[
    { ar:'وصلني ل...', az:'wesselni l...', pr:'oues-sel-ni l', fr:'emmène-moi à…',
      quand:"En montant. <b>wesselni l + le lieu</b>, rien d'autre à ajouter." },
    { ar:'خدم العداد عفاك', az:'khdem l3eddad 3afak', pr:'khdem l-3ed-dad 3a-fak', fr:'mets le compteur s’il te plaît',
      quand:"Dès que tu t'assieds, avant de démarrer. Le dire en darija change le prix." },
    { ar:'نيشان', az:'nishan', pr:'ni-chane', fr:'tout droit',
      quand:"Pour guider. Avec <b>lisr</b> (gauche, ليسر) et <b>limn</b> (droite, ليمن), tu diriges n'importe quel trajet." },
    { ar:'هنا صافي', az:'hna safi', pr:'h-na sa-fi', fr:'ici c’est bon, arrête-toi',
      quand:"Pour descendre. <b>safi</b> seul (= ça suffit, c'est bon) marche aussi, c'est le mot à tout faire du pays." },
    { ar:'شحال خصني نعطيك؟', az:'sh7al khessni n3tik ?', pr:'ch-7al khes-ni na3-tik', fr:'combien je te dois ?',
      quand:"À l'arrivée. <b>khessni</b> = il me faut / je dois." },
    { ar:'ما عنديش الصرف', az:'ma 3ndish sserf', pr:'ma 3and-ich sserf', fr:'je n’ai pas de monnaie',
      quand:"Le problème quotidien du Maroc. Attends-toi à l'entendre du chauffeur aussi." },
    { ar:'سير بشوية عفاك', az:'sir bshwiya 3afak', pr:'sir b-chouï-ya 3a-fak', fr:'roule doucement s’il te plaît',
      quand:"Quand ça va trop vite. <b>bshwiya</b> = doucement, s'emploie aussi pour « parle moins vite »." }
  ]
},

{
  id:'souk', t:'Le souk', ic:'🛒',
  sous:"Marchander sans se faire avoir",
  pourquoi:"Le marchandage est un dialogue codé, pas un affrontement. Les phrases ci-dessous sont les répliques du script : les sortir calmement, en souriant, fait baisser le prix plus que n'importe quel argument.",
  items:[
    { ar:'شحال هادا؟', az:'sh7al hada ?', pr:'ch-7al ha-da', fr:'combien ça coûte ?',
      quand:"L'ouverture. <b>hada</b> = celui-ci (masculin), <b>hadi</b> = celle-ci (هادي)." },
    { ar:'غالي بزاف', az:'ghali bezzaf', pr:'gha-li bez-zaf', fr:'c’est trop cher',
      quand:"La première réplique, toujours. Dite sans agacement : elle fait partie du rituel, on l'attend de toi." },
    { ar:'نقص شوية', az:'naqes shwiya', pr:'na-9ess chouï-ya', fr:'baisse un peu',
      quand:"La contre-offre polie, après ghali bezzaf." },
    { ar:'آخر ثمن؟', az:'akhir taman ?', pr:'a-khir ta-mane', fr:'dernier prix ?',
      quand:"Pour clore la négociation. Signale que tu es sérieux et que tu vas acheter ou partir." },
    { ar:'غير كنشوف', az:'ghir kanshuf', pr:'ghir kan-chouf', fr:'je regarde seulement',
      quand:"Pour qu'on te laisse tranquille sans vexer personne. <b>ghir</b> = seulement, juste." },
    { ar:'عطيني هادا', az:'3tini hada', pr:'3-ti-ni ha-da', fr:'donne-moi celui-ci',
      quand:"Quand tu achètes. <b>3tini</b> = donne-moi, utilisable partout." },
    { ar:'صافي، بركة', az:'safi, baraka', pr:'sa-fi, ba-ra-ka', fr:'ça suffit, c’est bon',
      quand:"Pour arrêter une insistance — vendeur, serveur qui resert. Ferme mais pas agressif." },
    { ar:'الله يسهل', az:'llah ysehhel', pr:'llah y-seh-hel', fr:'que Dieu facilite',
      quand:"La formule qu'on dit à un mendiant à qui l'on ne donne pas. Elle évite à la fois le mensonge et le mépris.",
      note:"Sert aussi comme encouragement général : « que ça se passe bien pour toi »." }
  ]
},

{
  id:'secours', t:'Se sauver', ic:'🆘',
  sous:"Quand tu ne comprends plus rien",
  pourquoi:"La vraie compétence de débutant n'est pas de parler : c'est de <b>rester dans la conversation</b> quand elle te dépasse. Ces sept phrases valent cent mots de vocabulaire, parce qu'elles t'achètent du temps au lieu de te faire basculer en français.",
  items:[
    { ar:'ما فهمتش', az:'ma fhemtsh', pr:'ma fhem-tch', fr:'je n’ai pas compris',
      quand:"Tout de suite, sans attendre la fin. La négation darija encadre : <b>ma</b> + verbe + <b>sh</b>." },
    { ar:'عاود عفاك', az:'3awed 3afak', pr:'3a-oued 3a-fak', fr:'répète s’il te plaît',
      quand:"La demande de base. <b>3awed</b> = refais, redis." },
    { ar:'بشوية عفاك', az:'bshwiya 3afak', pr:'b-chouï-ya 3a-fak', fr:'plus lentement s’il te plaît',
      quand:"Plus utile que « répète » : souvent tu connais les mots, c'est le débit qui t'a eu." },
    { ar:'كيفاش كتقول...؟', az:'kifash katqul... ?', pr:'ki-fach kat-goul', fr:'comment tu dis… ?',
      quand:"La phrase qui transforme chaque pote en prof. Montre l'objet, puis pose la question.",
      note:"Le ق de <i>qal</i> (dire) se prononce très souvent <b>g</b> au Maroc : tu entendras <i>katgul</i>. Les deux se disent." },
    { ar:'شنو معناها؟', az:'shnu me3naha ?', pr:'ch-nou ma3-na-ha', fr:'ça veut dire quoi ?',
      quand:"Sur un mot que tu viens d'entendre. Répète d'abord le mot, puis pose la question." },
    { ar:'كنتعلم الدارجة', az:'kante3allem ddarija', pr:'kan-ta3-al-lem dda-ri-ja', fr:'j’apprends la darija',
      quand:"Dès la deuxième phrase d'une conversation. Elle fait ralentir ton interlocuteur et évite qu'il passe au français — c'est son réflexe par défaut avec un Français." },
    { ar:'عافاك بالدارجة ماشي بالفرنسية', az:'3afak b ddarija mashi b lfransiya', pr:'3a-fak b-dda-ri-ja ma-chi b-l-fran-si-ya', fr:'en darija s’il te plaît, pas en français',
      quand:"Quand on te répond systématiquement en français. Il faut le demander explicitement, sinon ça n'arrivera jamais." }
  ]
},

{
  id:'reagir', t:'Réagir', ic:'😮',
  sous:"Les bruits de la conversation",
  pourquoi:"Ce sont les mots qui font croire que tu parles darija : des réactions courtes, placées au bon moment. Ils coûtent une syllabe et portent toute la couleur de la langue.",
  items:[
    { ar:'إيوا؟', az:'ewa ?', pr:'é-oua', fr:'et alors ? / eh bien ?',
      quand:"Pour relancer quelqu'un qui raconte. Seul mot, ton montant. <b>ewa safi</b> = bon, voilà." },
    { ar:'ياك؟', az:'yak ?', pr:'yak', fr:'n’est-ce pas ? / tout va bien ?',
      quand:"En fin de phrase pour chercher l'accord, ou seul pour demander à quelqu'un qui a l'air contrarié si ça va." },
    { ar:'وعرة!', az:'wa3ra !', pr:'oua3-ra', fr:'c’est dingue / c’est fort',
      quand:"Admiration, familier. Littéralement « rude, difficile », devenu un compliment chez les jeunes." },
    { ar:'مسكين', az:'meskin', pr:'mes-kine', fr:'le pauvre',
      quand:"Compassion, très fréquent — sur quelqu'un qui a eu un pépin, pas forcément grave.",
      note:"Au féminin : <b>meskina</b> مسكينة." },
    { ar:'والو', az:'walu', pr:'oua-lou', fr:'rien du tout',
      quand:"Réponse complète à elle seule : « — T'as trouvé ? — Walu. »" },
    { ar:'ما كاين مشكل', az:'ma kayn mushkil', pr:'ma kayn mouch-kil', fr:'il n’y a pas de problème',
      quand:"Pour rassurer, ou répondre à des excuses. <b>mashi mushkil</b> (ماشي مشكل) dit la même chose." },
    { ar:'زوين', az:'zwin', pr:'z-ouine', fr:'beau / joli / chouette',
      quand:"Sur un objet, un lieu, une idée. Le compliment courant, à tout propos.",
      note:"Au féminin : <b>zwina</b> زوينة." },
    { ar:'الله يخلف', az:'llah ykhlef', pr:'llah ykh-lef', fr:'que Dieu te le rende',
      quand:"Quand on t'offre ou qu'on te rend un service. Plus fort que shukran." }
  ]
},

{
  id:'oui_non', t:'Oui, non, d’accord', ic:'🤝',
  sous:"Accepter, refuser, temporiser",
  pourquoi:"Refuser sans vexer est la compétence sociale la plus utile au Maroc, où l'on te proposera beaucoup. Un « non » sec passe mal ; ces formules disent non en gardant la relation.",
  items:[
    { ar:'واخا', az:'wakha', pr:'oua-kha', fr:'d’accord / ok',
      quand:"Partout. Le mot darija le plus fréquent après safi. Doublé — <b>wakha wakha</b> — il veut dire « oui oui, c'est bon »." },
    { ar:'صافي', az:'safi', pr:'sa-fi', fr:'c’est bon / terminé / ça suffit',
      quand:"Fin d'une action, accord, ou stop. Le couteau suisse : « safi ? » = c'est bon ? · « safi. » = c'est réglé." },
    { ar:'إيه', az:'iyeh', pr:'i-yeh', fr:'oui',
      quand:"Le oui courant, plus que <i>na3am</i> qui fait fuṣḥā. <b>wah</b> (واه) est encore plus familier." },
    { ar:'لا، شكرا', az:'la, shukran', pr:'la, chou-krane', fr:'non merci',
      quand:"Refus neutre et parfaitement acceptable — la main droite sur le cœur en même temps le rend chaleureux." },
    { ar:'ماشي دابا', az:'mashi daba', pr:'ma-chi da-ba', fr:'pas maintenant',
      quand:"Refus qui laisse la porte ouverte. <b>mashi</b> nie un nom ou un adverbe, <b>ma…sh</b> nie un verbe : deux négations différentes." },
    { ar:'يمكن', az:'yemken', pr:'yem-ken', fr:'peut-être / c’est possible',
      quand:"Pour ne pas t'engager. Avec <i>inshallah</i>, c'est la façon normale de ne pas dire non." },
    { ar:'ما عرفتش', az:'ma 3reftsh', pr:'ma 3ref-tch', fr:'je ne sais pas',
      quand:"Honnête et très courant. À distinguer de <b>ma fhemtsh</b> (je n'ai pas compris)." },
    { ar:'علاش لا', az:'3lash la', pr:'3-lach la', fr:'pourquoi pas',
      quand:"Acceptation molle, exactement comme en français." }
  ]
},

{
  id:'temps', t:'Le temps', ic:'🕐',
  sous:"Se donner rendez-vous",
  pourquoi:"Fixer une heure est la chose qu'on fait le plus souvent par message. Six mots suffisent — et ils reviennent dans toutes les conversations écrites avec tes potes.",
  items:[
    { ar:'دابا', az:'daba', pr:'da-ba', fr:'maintenant',
      quand:"<b>daba daba</b> = tout de suite. <b>men daba shwiya</b> (من دابا شوية) = dans un petit moment." },
    { ar:'من بعد', az:'men be3d', pr:'men ba3d', fr:'plus tard / après',
      quand:"Pour reporter sans donner d'heure. Extrêmement courant." },
    { ar:'غدا', az:'ghedda', pr:'ghed-da', fr:'demain',
      quand:"Avec <b>lyum</b> (aujourd'hui, اليوم) et <b>lbare7</b> (hier, البارح), tu couvres l'essentiel." },
    { ar:'فوقاش؟', az:'fuqash ?', pr:'fou-9ach', fr:'quand ?',
      quand:"La question d'heure. <b>imta</b> (إمتى) marche aussi, un peu plus classique." },
    { ar:'نتلاقاو فـ...', az:'ntlaqaw f...', pr:'nt-la-9aou f', fr:'on se retrouve à…',
      quand:"Pour proposer un rendez-vous : <i>ntlaqaw f setta</i> = on se voit à six heures. <b>f</b> = dans, à." },
    { ar:'أنا جاي', az:'ana jay', pr:'a-na jay', fr:'j’arrive',
      quand:"Le message qu'on envoie quand on est déjà en chemin.",
      note:"Si c'est une femme qui parle : <b>jaya</b> جاية." },
    { ar:'عطيني خمس دقايق', az:'3tini khams d9ayq', pr:'3-ti-ni khams d9ayy9', fr:'donne-moi cinq minutes',
      quand:"Le mensonge universel, et il se dit aussi en darija." },
    { ar:'شوية بشوية', az:'shwiya b shwiya', pr:'chouï-ya b chouï-ya', fr:'petit à petit',
      quand:"Sur un apprentissage, un travail long. C'est aussi la réponse qu'on te fera quand tu diras que ta darija est mauvaise." }
  ]
},

{
  id:'maison', t:'Chez quelqu’un', ic:'🚪',
  sous:"Être invité et s’en sortir",
  pourquoi:"L'hospitalité marocaine a ses répliques obligées. Ne pas les connaître ne vexe personne, mais les connaître change complètement la façon dont on te reçoit la fois suivante.",
  items:[
    { ar:'مرحبا بيك', az:'mer7ba bik', pr:'mer7-ba bik', fr:'bienvenue (à toi)',
      quand:"On te le dira en entrant, plusieurs fois. Réponds <b>llah ybarek fik</b> ou simplement shukran." },
    { ar:'الله يخليك', az:'llah ykhellik', pr:'llah y-khel-lik', fr:'que Dieu te garde',
      quand:"Remerciement chaleureux, ou supplique affectueuse (« s'il te plaît, vraiment »). Très employé entre proches." },
    { ar:'شبعت، الله يرحم الوالدين', az:'shbe3t, llah yrhem lwalidin', pr:'chba3t, llah yr-7em l-oua-li-dine', fr:'je suis rassasié, vraiment',
      quand:"Pour arrêter qu'on te resserve. Il <b>faut</b> insister deux ou trois fois : un premier refus est traité comme de la politesse." },
    { ar:'بنين بزاف', az:'bnin bezzaf', pr:'b-nine bez-zaf', fr:'c’est très bon',
      quand:"Sur un plat, pendant qu'on mange. À dire haut : on l'attend de toi.",
      note:"Accord avec le plat : <b>bnina</b> بنينة au féminin." },
    { ar:'الله يعطيك الصحة', az:'llah y3tik se77a', pr:'llah ya3-tik ss-7a', fr:'merci (à celui qui a cuisiné)',
      quand:"À la personne qui a cuisiné, à la fin du repas. La formule juste, bien plus que shukran." },
    { ar:'خصني نمشي', az:'khessni nemshi', pr:'khes-ni nem-chi', fr:'il faut que j’y aille',
      quand:"Pour partir. Annonce-le largement en avance : le départ prend un quart d'heure de formules." },
    { ar:'تهلا فراسك', az:'thella f rasek', pr:'thel-la f ra-sek', fr:'prends soin de toi',
      quand:"Au revoir affectueux, bien plus chaud que bslama. <b>thella</b> seul suffit." }
  ]
},

{
  id:'tel', t:'Le téléphone', ic:'📞',
  sous:"Appels et messages",
  pourquoi:"C'est là que tu vas écrire de la darija tous les jours, en arabizi. Six formules couvrent la quasi-totalité de tes messages.",
  items:[
    { ar:'الو، شكون؟', az:'allo, shkun ?', pr:'al-lo, ch-koune', fr:'allô, qui est-ce ?',
      quand:"Décrocher sur un numéro inconnu. <b>shkun</b> = qui." },
    { ar:'عيط ليا', az:'3ayet liya', pr:'3ay-yet li-ya', fr:'appelle-moi',
      quand:"Pour demander qu'on te rappelle, en fin de message ou de conversation.",
      note:"Le verbe sert aussi pour héler quelqu'un de la voix. <b>ghadi n3ayet lik</b> غادي نعيط ليك = je t'appellerai." },
    { ar:'صيفط ليا', az:'sifeT liya', pr:'si-fet li-ya', fr:'envoie-moi',
      quand:"Pour une photo, une adresse, un document. Le verbe des messageries." },
    { ar:'ما كنسمعكش مزيان', az:'ma kansm3ekash mezyan', pr:'ma kan-sem-3ek-ach mez-yane', fr:'je t’entends mal',
      quand:"Le classique. <b>mezyan</b> = bien, bon — un des mots les plus utiles de la langue." },
    { ar:'غادي نعاود ليك', az:'ghadi n3awed lik', pr:'gha-di n3a-oued lik', fr:'je te rappelle',
      quand:"Pour raccrocher. <b>ghadi</b> + verbe = le futur, aussi simple que ça." },
    { ar:'شنو كاين؟', az:'shnu kayn ?', pr:'ch-nou kayn', fr:'quoi de neuf ?',
      quand:"L'ouverture de message par défaut entre potes. <b>kayn</b> = il y a ; <b>makaynsh</b> = il n'y a pas." }
  ]
}

];

/* ---------- LES PETITS MOTS ----------
   Ceux qui ne se traduisent pas seuls mais qui tiennent les
   phrases. Chacun avec un exemple — un mot-outil sans exemple
   ne sert à rien.
   m = { ar, az, pr, fr, role, ex:{ar,az,fr} }
*/
window.QUOT.mots = [
  { ar:'ديال', az:'dyal', pr:'dyal', fr:'de (appartenance)', role:'Le mot le plus fréquent de la darija après safi. Il relie deux noms là où le français met « de ».',
    ex:{ ar:'الكتاب ديالي', az:'lktab dyali', fr:'mon livre (le livre de moi)' } },
  { ar:'ديما', az:'dima', pr:'di-ma', fr:'toujours', role:"Fréquence. Se place après le verbe ou en tête.",
    ex:{ ar:'ديما كنمشي تما', az:'dima kanmshi temma', fr:'je vais toujours là-bas' } },
  { ar:'بزاف', az:'bezzaf', pr:'bez-zaf', fr:'beaucoup / trop', role:"Se met APRÈS ce qu'il intensifie, jamais avant.",
    ex:{ ar:'غالي بزاف', az:'ghali bezzaf', fr:'trop cher' } },
  { ar:'شوية', az:'shwiya', pr:'chouï-ya', fr:'un peu', role:"L'inverse de bezzaf, même position.",
    ex:{ ar:'كنهضر شوية', az:'kanhder shwiya', fr:'je parle un peu' } },
  { ar:'غير', az:'ghir', pr:'ghir', fr:'seulement / juste', role:"Restreint, et sert aussi à adoucir un ordre : « ghir sir » = vas-y donc.",
    ex:{ ar:'غير شوف', az:'ghir shuf', fr:'regarde juste' } },
  { ar:'ماشي', az:'mashi', pr:'ma-chi', fr:'ce n’est pas', role:"Nie un NOM ou un adjectif. Pour nier un verbe, c'est ma…sh : deux outils distincts.",
    ex:{ ar:'ماشي غالي', az:'mashi ghali', fr:'ce n’est pas cher' } },
  { ar:'كاين', az:'kayn', pr:'kayn', fr:'il y a', role:"Existence. Féminin kayna (كاينة), pluriel kaynin (كاينين). Négatif : makaynsh.",
    ex:{ ar:'كاين الما؟', az:'kayn lma ?', fr:'il y a de l’eau ?' } },
  { ar:'خصني', az:'khessni', pr:'khes-ni', fr:'il me faut / je dois', role:"Suivi d'un nom ou d'un verbe. khessek = il te faut.",
    ex:{ ar:'خصني نمشي', az:'khessni nemshi', fr:'il faut que j’y aille' } },
  { ar:'غادي', az:'ghadi', pr:'gha-di', fr:'(marqueur du futur)', role:"Devant le verbe, il fabrique tout le futur. C'est le ka- du futur.",
    ex:{ ar:'غادي ناكل', az:'ghadi nakul', fr:'je vais manger' } },
  { ar:'باقي', az:'baqi', pr:'ba-9i', fr:'encore / pas encore', role:"État en cours. Avec une négation : pas encore.",
    ex:{ ar:'باقي ما كليتش', az:'baqi ma klitsh', fr:'je n’ai pas encore mangé' } },
  { ar:'عاد', az:'3ad', pr:'3ad', fr:'juste / seulement maintenant', role:"Place l'action à l'instant même, comme « je viens de ».",
    ex:{ ar:'عاد جيت', az:'3ad jit', fr:'je viens juste d’arriver' } },
  { ar:'دغيا', az:'deghya', pr:'degh-ya', fr:'vite', role:"Vitesse. Son opposé est bshwiya.",
    ex:{ ar:'أجي دغيا', az:'aji deghya', fr:'viens vite' } },
  { ar:'بشوية', az:'bshwiya', pr:'b-chouï-ya', fr:'doucement', role:"Vaut pour la vitesse, le volume et le débit de parole.",
    ex:{ ar:'هضر بشوية', az:'hder bshwiya', fr:'parle doucement' } },
  { ar:'مزيان', az:'mezyan', pr:'mez-yane', fr:'bien / bon', role:"Qualité générale. Féminin mezyana (مزيانة).",
    ex:{ ar:'هادشي مزيان', az:'hadshi mezyan', fr:'c’est bien' } },
  { ar:'هادشي', az:'hadshi', pr:'had-chi', fr:'ça / cette chose-là', role:"Désigne une situation entière, pas un objet. Très employé.",
    ex:{ ar:'هادشي صعيب', az:'hadshi s3ib', fr:'c’est difficile' } },
  { ar:'شي', az:'shi', pr:'chi', fr:'un / quelque', role:"Devant un nom, il joue l'article indéfini : shi 7aja = quelque chose.",
    ex:{ ar:'شي حاجة', az:'shi 7aja', fr:'quelque chose' } },
  { ar:'كلشي', az:'kulshi', pr:'koul-chi', fr:'tout / tout le monde', role:"Mot unique pour les deux sens, le contexte tranche.",
    ex:{ ar:'كلشي مزيان', az:'kulshi mezyan', fr:'tout va bien' } },
  { ar:'بلا', az:'bla', pr:'bla', fr:'sans', role:"Se branche sur n'importe quel nom.",
    ex:{ ar:'بلا سكر', az:'bla sukkar', fr:'sans sucre' } },
  { ar:'حتى', az:'7ta', pr:'7ta', fr:'même / jusqu’à / aucun', role:"Trois emplois. Avec une négation, il donne « aucun ».",
    ex:{ ar:'حتى واحد', az:'7ta wa7ed', fr:'personne / aucun' } },
  { ar:'مع', az:'m3a', pr:'m3a', fr:'avec (quelqu’un)', role:"Accompagnement. Pour l'instrument, c'est b.",
    ex:{ ar:'غادي معاك', az:'ghadi m3ak', fr:'je viens avec toi' } },
  { ar:'عند', az:'3and', pr:'3and', fr:'chez / avoir', role:"Sert à la possession (3ndi = j'ai) ET au lieu (3and sa7bi = chez mon ami).",
    ex:{ ar:'عند صاحبي', az:'3and sa7bi', fr:'chez mon ami' } },
  { ar:'فـ', az:'f', pr:'f', fr:'dans / à', role:"Collé au mot suivant : f dar = à la maison.",
    ex:{ ar:'فالدار', az:'f ddar', fr:'à la maison' } },
  { ar:'بـ', az:'b', pr:'b', fr:'avec (moyen) / par', role:"Instrument, manière, langue : b ddarija = en darija.",
    ex:{ ar:'بالدارجة', az:'b ddarija', fr:'en darija' } },
  { ar:'ليـ', az:'l', pr:'l', fr:'à / vers', role:"Destination et destinataire.",
    ex:{ ar:'نمشي للدار', az:'nemshi l ddar', fr:'je vais à la maison' } },
  { ar:'من', az:'men', pr:'men', fr:'de / depuis', role:"Origine, point de départ.",
    ex:{ ar:'أنا من فرنسا', az:'ana men fransa', fr:'je viens de France' } },
  { ar:'على', az:'3la', pr:'3la', fr:'sur / à propos de', role:"Lieu et sujet de conversation.",
    ex:{ ar:'كنهضر عليك', az:'kanhder 3lik', fr:'je parle de toi' } },
  { ar:'واش', az:'wesh', pr:'ouech', fr:'(est-ce que)', role:"Ouvre une question fermée. Facultatif à l'oral — l'intonation suffit — mais systématique à l'écrit.",
    ex:{ ar:'واش عندك؟', az:'wesh 3ndek ?', fr:'est-ce que tu as ?' } },
  { ar:'يالله', az:'yallah', pr:'ya-llah', fr:'allez ! / viens / à peine', role:"Trois sens selon le ton : pour presser, pour inviter à partir, ou pour dire « tout juste ».",
    ex:{ ar:'يالله نمشيو', az:'yallah nemshiw', fr:'allez, on y va' } },
  { ar:'بركة', az:'baraka', pr:'ba-ra-ka', fr:'assez / stop', role:"Arrête une action en cours. Plus net que safi.",
    ex:{ ar:'بركة عليا', az:'baraka 3liya', fr:'laisse-moi tranquille' } },
  { ar:'عندك', az:'3andak', pr:'3an-dak', fr:'attention !', role:"Avertissement immédiat. Littéralement « tu as » — le ton fait tout.",
    ex:{ ar:'عندك الطوموبيل', az:'3andak TTomobil', fr:'attention, la voiture' } },
  { ar:'أجي', az:'aji', pr:'a-ji', fr:'viens', role:"Impératif très courant. aji pour un homme, ajiy pour une femme.",
    ex:{ ar:'أجي هنا', az:'aji hna', fr:'viens ici' } },
  { ar:'سير', az:'sir', pr:'sir', fr:'vas-y / va', role:"Impératif d'aller. Féminin siri (سيري).",
    ex:{ ar:'سير دغيا', az:'sir deghya', fr:'vas-y vite' } },
  { ar:'عطيني', az:'3tini', pr:'3-ti-ni', fr:'donne-moi', role:"Avec 3afak, c'est la demande la plus polie et la plus simple.",
    ex:{ ar:'عطيني الما عفاك', az:'3tini lma 3afak', fr:'donne-moi l’eau s’il te plaît' } },
  { ar:'بغيت', az:'bghit', pr:'bghit', fr:'je veux', role:"Le moule universel. Suivi d'un nom ou d'un verbe. Attention : avec ka-, kanbghi veut dire « j'aime ».",
    ex:{ ar:'بغيت نمشي', az:'bghit nemshi', fr:'je veux partir' } },
  { ar:'عفاك', az:'3afak', pr:'3a-fak', fr:'s’il te plaît', role:"Se met en fin de phrase. Féminin 3afik (عفاك / عافاك selon les graphies).",
    ex:{ ar:'الحساب عفاك', az:'l7sab 3afak', fr:'l’addition s’il te plaît' } }
];

/* ---------- LE CORPUS À PLACER ----------
   Tout ce qui porte un `quand` est candidat à la mission du jour :
   une expression ne vaut que si elle sort dans la vraie vie. */
window.QUOT.corpus = function () {
  const out = [];
  window.QUOT.scenes.forEach(sc => {
    sc.items.forEach((it, k) => {
      if (it.quand) out.push({ id: sc.id + ':' + k, sc: sc.id, scT: sc.t, scIc: sc.ic, it });
    });
  });
  return out;
};
