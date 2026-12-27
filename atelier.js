/* ============================================================
   MIFTAH — L'ATELIER : décomposer au lieu de mémoriser
   Modèle Hanly, transposé à l'arabe : une expression figée n'est
   pas un bloc opaque, c'est un assemblage de pièces qui servent
   ailleurs. On montre les pièces, la RACINE quand il y en a une,
   la famille de mots qu'elle engendre, et un mnémo.

   Pourquoi ça rend plus en arabe qu'ailleurs : la langue est
   bâtie sur des racines de trois consonnes. ك ت ب (k-t-b) =
   l'idée d'écrire ; coulée dans des moules, elle donne ktab (livre),
   katib (écrivain), maktab (bureau), maktaba (bibliothèque),
   mektub (ce qui est écrit, le destin). Apprendre la racine, c'est
   désamorcer dix mots d'un coup.

   d = { m:[{ar,pr,fr,r?}], lit, r:[racines], mnemo?, pont?, sur? }
     m    = les morceaux, dans l'ordre de l'arabe (droite→gauche)
     lit  = la traduction LITTÉRALE, morceau à morceau
     r    = les racines à trois consonnes présentes
     pont = le mot français qui vient de là (un cadeau gratuit)
     sur  = false quand l'étymologie est discutée — on le dit.
   ============================================================ */

window.ATELIER = {};

/* ---------- 1. LES DÉCOMPOSITIONS ----------
   Clé = l'arabizi exact de l'expression dans QUOT. */
window.ATELIER.decomp = {

/* --- les formules à Dieu --- */
/* --- LE SOCLE : les mots et blocs du parcours (data.js) ---
   Les clés reprennent l'arabizi exact de MOTS et de BLOCS. */
'salam 3likum': {
  m:[{ar:'سلام',pr:'salam',fr:'paix',r:'س ل م'},{ar:'عليـ',pr:'3li',fr:'sur'},{ar:'ـكم',pr:'kum',fr:'vous'}],
  lit:"paix sur-vous", r:['س ل م'],
  mnemo:"Trois pièces, pas un bloc. <b>salam</b> سلام (la paix) + <b>3la</b> على (sur) + <b>-kum</b> كم (vous). Le <b>-kum</b> est un pluriel : on salue la personne <i>et</i> les siens, même si elle est seule.<br>La réponse renverse l'ordre : <b>wa 3likum salam</b> وعليكم السلام — « et sur vous la paix ». C'est un échange symétrique, pas un mot de passe.",
  pont:"« Faire des <b>salamalecs</b> » en français vient de cette formule : les politesses qui n'en finissent pas."
},
'salam': {
  m:[{ar:'سلام',pr:'salam',fr:'paix',r:'س ل م'}],
  lit:"paix", r:['س ل م'],
  mnemo:"La version courte entre jeunes, comme « salut ». Racine س ل م = être intact : <b>islam</b> (s'en remettre), <b>muslim</b>, <b>bslama</b> (au revoir), <b>slama</b> (le salut)."
},
'sba7 lkhir': {
  m:[{ar:'صباح',pr:'sba7',fr:'matin',r:'ص ب ح'},{ar:'الخير',pr:'lkhir',fr:'le bien',r:'خ ي ر'}],
  lit:"matin du-bien", r:['ص ب ح','خ ي ر'],
  mnemo:"Ce n'est pas « bonjour », c'est « <b>matin de bien</b> ». On te répond <b>sba7 nnur</b> صباح النور — « matin de lumière ». La réponse monte d'un cran : du bien vers la lumière.<br>Racine ص ب ح → <b>misbah</b> مصباح (la lampe) : ce qui fait le matin."
},
'msa lkhir': {
  m:[{ar:'مسا',pr:'msa',fr:'soir',r:'م س و'},{ar:'الخير',pr:'lkhir',fr:'le bien',r:'خ ي ر'}],
  lit:"soir du-bien", r:['م س و','خ ي ر'],
  mnemo:"Même moule que <b>sba7 lkhir</b> : on change juste le moment. Et même réponse montante : <b>msa nnur</b> مسا النور."
},
'labas ?': {
  m:[{ar:'لا',pr:'la',fr:'pas de'},{ar:'باس',pr:'bas',fr:'mal, dommage',r:'ب أ س'}],
  lit:"pas-de mal ?", r:['ب أ س'],
  mnemo:"Littéralement « <b>pas de mal ?</b> ». On ne demande pas si ça va bien, on demande s'il n'y a rien de mauvais. Et la réponse est le même mot : <b>labas</b> = « pas de mal ».<br>Racine ب أ س → <b>ba2s</b> بأس (le mal, la rigueur), et <b>ba2is</b> (misérable)."
},
'labas': {
  m:[{ar:'لا',pr:'la',fr:'pas de'},{ar:'باس',pr:'bas',fr:'mal',r:'ب أ س'}],
  lit:"pas-de mal", r:['ب أ س'],
  mnemo:"Question et réponse sont le mot identique : seule l'intonation change. Comme le français « ça va ? — ça va »."
},
'bikhir': {
  m:[{ar:'بـ',pr:'bi',fr:'en, avec'},{ar:'خير',pr:'khir',fr:'bien',r:'خ ي ر'}],
  lit:"en-bien", r:['خ ي ر'],
  mnemo:"Même <b>khir</b> خير que dans <i>sba7 lkhir</i>. Être « en bien » = aller bien. Et <b>khir</b> sert aussi à comparer : <b>khir men</b> = mieux que."
},
'shukran': {
  m:[{ar:'شكر',pr:'shukr',fr:'remerciement',r:'ش ك ر'},{ar:'ـاً',pr:'an',fr:'(complément de manière)'}],
  lit:"[en] remerciement", r:['ش ك ر'],
  mnemo:"Le <b>-an</b> final est une marque de cas, l'accusatif : il transforme le nom en complément. <i>Shukran</i> = « [je dis ceci] en remerciement ». Tu retrouves ce -an dans <b>3afwan</b> عفواً (de rien), <b>ahlan</b> أهلاً (bienvenue), <b>marhaban</b> مرحباً."
},
'3afak': {
  m:[{ar:'عفا',pr:'3afa',fr:'pardonner, dispenser',r:'ع ف و'},{ar:'ـك',pr:'k',fr:'toi'}],
  lit:"qu’il te dispense", r:['ع ف و'],
  mnemo:"Ce n'est pas « s'il te plaît » : c'est « <b>que tu sois excusé</b> ». On s'excuse du dérangement <i>avant</i> de demander. Au féminin <b>3afik</b>.<br>Racine ع ف و → <b>3afwan</b> عفواً (de rien, pardon) et <b>3afya</b> عافية (la santé, la vigueur)."
},
'smeh li': {
  m:[{ar:'سمح',pr:'smeh',fr:'permets, pardonne',r:'س م ح'},{ar:'ليـ',pr:'li',fr:'à moi'}],
  lit:"pardonne à-moi", r:['س م ح'],
  mnemo:"Racine س م ح = être tolérant, permettre → <b>samih</b> سامح (indulgent), <b>tasamuh</b> تسامح (la tolérance). Demander pardon, c'est demander de l'indulgence."
},
'bslama': {
  m:[{ar:'بـ',pr:'b',fr:'avec'},{ar:'السلامة',pr:'slama',fr:'le salut, l’intégrité',r:'س ل م'}],
  lit:"avec-le-salut", r:['س ل م'],
  mnemo:"« Va avec le salut » — on souhaite que l'autre arrive intact. Même racine que <b>salam</b> et <b>3la slamtek</b> : toute la politesse marocaine tourne autour de l'idée d'être entier."
},
'marhba': {
  m:[{ar:'مرحبا',pr:'mer7ba',fr:'[il y a] de la place',r:'ر ح ب'}],
  lit:"de-l’espace-large", r:['ر ح ب'],
  mnemo:"Racine ر ح ب = être vaste. Accueillir, c'est déclarer qu'il y a de la place. Le mot complet est <b>mer7ba bik</b> : « de la place pour toi »."
},
'kif dayr ?': {
  m:[{ar:'كيف',pr:'kif',fr:'comment'},{ar:'داير',pr:'dayr',fr:'faisant',r:'د و ر'}],
  lit:"comment faisant", r:['د و ر'],
  mnemo:"Littéralement « comment es-tu <b>faisant</b> » — encore un participe, comme <i>kayn</i>, <i>ghadi</i>, <i>jay</i>. Féminin <b>dayra</b> دايرة, et l'accord s'entend tout de suite : à une femme, <i>kif dayra</i>.<br>Racine د و ر = tourner → <b>dar</b> دار (la maison, ce qui entoure), <b>dawra</b> دورة (un tour, un cycle)."
},
'smiti...': {
  m:[{ar:'سمية',pr:'smiya',fr:'nom',r:'س م و'},{ar:'ـتي',pr:'ti',fr:'mon'}],
  lit:"mon-nom [est]", r:['س م و'],
  mnemo:"L'arabe n'a pas besoin du verbe « être » au présent : <i>smiti Thomas</i> = « mon nom Thomas ». Le russe fait pareil. Racine س م و → <b>ism</b> اسم (le nom), et le <b>sm</b> de <b>bismillah</b>."
},
'ana men fransa': {
  m:[{ar:'أنا',pr:'ana',fr:'moi'},{ar:'من',pr:'men',fr:'de'},{ar:'فرنسا',pr:'fransa',fr:'France'}],
  lit:"moi de France", r:[],
  mnemo:"Trois mots, pas de verbe. <b>men</b> من marque l'origine partout : <i>men Paris</i>, <i>men daba</i> (à partir de maintenant), <i>men be3d</i> (après)."
},
'shnu / ash': {
  m:[{ar:'أش',pr:'ash',fr:'quoi'},{ar:'نو',pr:'nu',fr:'lui, c’est'}],
  lit:"quoi c’est", r:[],
  mnemo:"<b>ash</b> أش est la brique de toutes les questions marocaines : <b>sh7al</b> (quoi-état = combien), <b>shkun</b> (quoi-est = qui), <b>3lash</b> (sur-quoi = pourquoi), <b>kifash</b> (comment-quoi), <b>fuqash</b> (sur-quoi = quand), <b>wesh</b> (est-ce que). Six mots pour une seule brique."
},
'shkun': {
  m:[{ar:'أش',pr:'ash',fr:'quoi'},{ar:'كون',pr:'kun',fr:'être',r:'ك و ن'}],
  lit:"quoi-est", r:['ك و ن'],
  mnemo:"« Quelle chose est [celle-là] » → qui. L'arabe pose la question de l'identité avec le verbe être, là où le français a un mot dédié."
},
'fin / win': {
  m:[{ar:'فـ',pr:'f',fr:'dans'},{ar:'أين',pr:'ayn',fr:'où'}],
  lit:"dans-où", r:[],
  mnemo:"Contraction de <b>f</b> + <b>ayn</b> أين (où, en classique). Le français double pareil : « <b>d</b>'où », « par où »."
},
'3lash': {
  m:[{ar:'على',pr:'3la',fr:'sur'},{ar:'أش',pr:'ash',fr:'quoi'}],
  lit:"sur-quoi", r:[],
  mnemo:"Exactement « <b>pour</b>-quoi » en français, ou l'anglais <i>what for</i>. Préposition + interrogatif : les trois langues demandent la cause de la même façon."
},
'kifash': {
  m:[{ar:'كيف',pr:'kif',fr:'comment'},{ar:'أش',pr:'ash',fr:'quoi'}],
  lit:"comment-quoi", r:[],
  mnemo:"<b>kif</b> seul sert aussi à comparer : <b>kif kif</b> كيف كيف = « comme comme » = pareil — passé tel quel dans le français familier."
},
'kan3ref': {
  m:[{ar:'كا',pr:'ka',fr:'(présent)'},{ar:'نـ',pr:'n',fr:'je'},{ar:'عرف',pr:'3ref',fr:'savoir',r:'ع ر ف'}],
  lit:"en-train-de-je-sais", r:['ع ر ف'],
  mnemo:"Le train à trois wagons du présent marocain : <b>ka</b> + personne + racine. Change le wagon du milieu : <b>ka-t-3ref</b> (tu sais), <b>ka-y-3ref</b> (il sait), <b>ka-n-3erfu</b> (nous savons)."
},
'ma kan3refsh': {
  m:[{ar:'ما',pr:'ma',fr:'ne'},{ar:'كا',pr:'ka',fr:'(présent)'},{ar:'نـ',pr:'n',fr:'je'},{ar:'عرف',pr:'3ref',fr:'savoir',r:'ع ر ف'},{ar:'ـش',pr:'sh',fr:'pas'}],
  lit:"ne en-train-de-je-sais pas", r:['ع ر ف'],
  mnemo:"La négation vient <b>encadrer</b> tout le train : <i>ma</i> devant, <i>-sh</i> derrière. Exactement « <b>ne</b> … <b>pas</b> » en français. Les deux langues ont inventé cette pince chacune de leur côté."
},
'3ndi lwqt': {
  m:[{ar:'عند',pr:'3nd',fr:'chez'},{ar:'ـي',pr:'i',fr:'moi'},{ar:'الوقت',pr:'lweqt',fr:'le temps',r:'و ق ت'}],
  lit:"chez-moi le-temps", r:['و ق ت'],
  mnemo:"L'arabe n'a pas de verbe « avoir » : il dit « <b>chez moi</b> le temps ». Change le pronom et tu conjugues : <b>3ndek</b> (tu as), <b>3ndu</b> (il a), <b>3ndna</b> (nous avons).<br>Racine و ق ت → <b>mu2aqqat</b> مؤقت (temporaire), <b>tawqit</b> توقيت (l'horaire)."
},
'ma 3ndish flus': {
  m:[{ar:'ما',pr:'ma',fr:'ne'},{ar:'عند',pr:'3nd',fr:'chez'},{ar:'ـي',pr:'i',fr:'moi'},{ar:'ـش',pr:'sh',fr:'pas'},{ar:'فلوس',pr:'flus',fr:'argent'}],
  lit:"ne chez-moi pas argent", r:[],
  pont:"<b>flouze</b> en français d'argot vient de فلوس <i>flus</i> — pluriel de <i>fels</i>, une petite pièce de cuivre.",
  mnemo:"Le <b>-sh</b> se colle au pronom, pas au verbe : <i>3ndi</i> → <i>ma-3ndi-sh</i>. Tout le bloc « avoir » se nie d'un coup."
},

'bismillah': {
  m:[{ar:'بـ',pr:'bi',fr:'avec / au nom de'},{ar:'سم',pr:'sm',fr:'nom',r:'س م و'},{ar:'الله',pr:'llah',fr:'Dieu'}],
  lit:"au-nom-de Dieu", r:['س م و'],
  mnemo:"Le mot <b>ism</b> (nom) est le même que dans <i>Ismaïl</i> (إسماعيل, « Dieu entend ») et dans <b>bismillah</b>. Le « b- » collé devant, c'est la préposition « avec » — la même que dans <b>b ddarija</b> (en darija)."
},
'l7amdulillah': {
  m:[{ar:'الـ',pr:'l',fr:'le / la'},{ar:'حمد',pr:'7amd',fr:'louange',r:'ح م د'},{ar:'لـ',pr:'li',fr:'à / pour'},{ar:'الله',pr:'llah',fr:'Dieu'}],
  lit:"la-louange à-Dieu", r:['ح م د'],
  mnemo:"Même racine ح م د que <b>Mohammed</b> (محمد = « le très loué ») et <b>Ahmed</b> (أحمد = « le plus digne de louange »). Tu connais déjà cette racine par deux prénoms que tu entends tous les jours."
},
'inshallah': {
  m:[{ar:'إن',pr:'in',fr:'si'},{ar:'شاء',pr:'sha',fr:'a voulu',r:'ش ي أ'},{ar:'الله',pr:'llah',fr:'Dieu'}],
  lit:"si a-voulu Dieu", r:['ش ي أ'],
  mnemo:"C'est une <b>vraie subordonnée</b>, pas une interjection : « si Dieu l'a voulu ». La racine ش ي أ donne aussi <b>shi</b> شي (une chose) et <b>shwiya</b> شوية (un peu = une petite chose)."
},
'tbarkallah': {
  m:[{ar:'تبارك',pr:'tbarek',fr:'est béni / soit béni',r:'ب ر ك'},{ar:'الله',pr:'llah',fr:'Dieu'}],
  lit:"béni-soit Dieu", r:['ب ر ك'],
  pont:"Le français a pris <b>baraka</b> telle quelle : « avoir la baraka », c'est avoir la bénédiction.",
  mnemo:"Racine ب ر ك : <b>baraka</b> بركة (bénédiction), <b>mabruk</b> مبروك (béni → félicitations), <b>Moubarak</b> مبارك (le béni). Trois mots, une racine."
},
'llah y3tik se77a': {
  m:[{ar:'الله',pr:'llah',fr:'Dieu'},{ar:'يعطي',pr:'y3ti',fr:'il donne',r:'ع ط و'},{ar:'ـك',pr:'k',fr:'à toi'},{ar:'الصحة',pr:'ṣṣe77a',fr:'la santé',r:'ص ح ح'}],
  lit:"Dieu il-donne à-toi la-santé", r:['ع ط و','ص ح ح'],
  mnemo:"Le <b>ـك</b> collé au bout, c'est « toi » — le même que dans <b>3ndek</b> (tu as), <b>lik</b> (à toi), <b>3lik</b> (sur toi). Un seul signe pour « toi » partout."
},
'besse77a': {
  m:[{ar:'بـ',pr:'b',fr:'avec'},{ar:'الصحة',pr:'ṣṣe77a',fr:'la santé',r:'ص ح ح'}],
  lit:"avec-la-santé", r:['ص ح ح'],
  mnemo:"Exactement la construction de l'espagnol <i>¡salud!</i> ou du français « à la tienne » : on souhaite la santé. Racine ص ح ح → <b>s7i7</b> صحيح (exact, vrai, sain) : dire que quelque chose est « sain », c'est dire que c'est juste."
},
'llah y3awn': {
  m:[{ar:'الله',pr:'llah',fr:'Dieu'},{ar:'يعاون',pr:'y3awn',fr:'il aide',r:'ع و ن'}],
  lit:"Dieu il-aide", r:['ع و ن'],
  mnemo:"Racine ع و ن → <b>mu3awana</b> معاونة (assistance) et <b>ta3awun</b> تعاون (coopération). Le mot que tu verras sur les panneaux de coopératives."
},
'llah yrhem lwalidin': {
  m:[{ar:'الله',pr:'llah',fr:'Dieu'},{ar:'يرحم',pr:'yr7em',fr:'il fait miséricorde',r:'ر ح م'},{ar:'الوالدين',pr:'lwalidin',fr:'les deux parents',r:'و ل د'}],
  lit:"Dieu il-a-pitié-de les-deux-parents", r:['ر ح م','و ل د'],
  mnemo:"Racine ر ح م : c'est celle de <b>Ra7man</b> et <b>Ra7im</b>, les deux premiers noms de Dieu de la basmala — et aussi de <b>ra7im</b> رحم, l'utérus. La miséricorde et la matrice, même racine : l'image est celle du ventre qui protège.<br>والدين <b>walidin</b> est un <b>duel</b> : l'arabe a un nombre spécial pour « exactement deux ». Pas « les parents », mais « les deux parents »."
},
'mabruk': {
  m:[{ar:'مـ',pr:'ma',fr:'(ce qui est…)'},{ar:'برك',pr:'bruk',fr:'béni',r:'ب ر ك'}],
  lit:"ce-qui-est-béni", r:['ب ر ك'],
  mnemo:"Le moule <b>ma- + racine</b> fabrique des participes passifs : مبروك <b>mabruk</b> (béni), مكتوب <b>mektub</b> (écrit → le destin), مشكور <b>mashkur</b> (remercié). Repère le م en tête : tu sauras que quelque chose <i>subit</i> l'action."
},
'3la slamtek': {
  m:[{ar:'على',pr:'3la',fr:'sur'},{ar:'سلامة',pr:'slama',fr:'salut, fait d’être intact',r:'س ل م'},{ar:'ـك',pr:'k',fr:'toi'}],
  lit:"sur ton-intégrité", r:['س ل م'],
  mnemo:"Racine س ل م = être intact, sauf. Elle donne <b>salam</b> سلام (paix), <b>islam</b> إسلام (le fait de se remettre), <b>muslim</b> مسلم, <b>bslama</b> بسلامة (au revoir = « avec le salut »), et le prénom <b>Salim</b> (sain)."
},
'llah ybarek fik': {
  m:[{ar:'الله',pr:'llah',fr:'Dieu'},{ar:'يبارك',pr:'ybarek',fr:'il bénit',r:'ب ر ك'},{ar:'فيـ',pr:'fi',fr:'dans'},{ar:'ـك',pr:'k',fr:'toi'}],
  lit:"Dieu il-bénit dans-toi", r:['ب ر ك'],
  mnemo:"« Bénir <i>dans</i> toi », pas « bénir toi » : l'arabe loge la bénédiction à l'intérieur de la personne."
},
'llah ysellmek': {
  m:[{ar:'الله',pr:'llah',fr:'Dieu'},{ar:'يسلم',pr:'ysellem',fr:'il garde intact',r:'س ل م'},{ar:'ـك',pr:'k',fr:'toi'}],
  lit:"Dieu il-te-garde-sauf", r:['س ل م'],
  mnemo:"Encore س ل م. Quand on te dit <b>3la slamtek</b>, tu réponds avec la même racine : la conversation entière tourne autour de « être intact »."
},

/* --- le café, le taxi, le souk --- */
'wesh kayn shi Tabla ?': {
  m:[{ar:'واش',pr:'wesh',fr:'est-ce que'},{ar:'كاين',pr:'kayn',fr:'étant → il y a',r:'ك و ن'},{ar:'شي',pr:'shi',fr:'une quelconque'},{ar:'طابلة',pr:'Tabla',fr:'table'}],
  lit:"est-ce-que il-y-a une-quelconque table", r:['ك و ن'],
  pont:"<b>Tabla</b> طابلة vient du français <i>table</i> (ou de l'espagnol <i>tabla</i>) : la darija est pleine d'emprunts romans. Tu en connais déjà des centaines sans le savoir.",
  mnemo:"<b>kayn</b> est le participe de كان <i>kan</i> (être) : littéralement « étant ». L'arabe dit « il y a » avec le verbe être, comme l'anglais <i>there is</i>."
},
'bghit atay b na3na3 3afak': {
  m:[{ar:'بغيت',pr:'bghit',fr:'j’ai voulu → je veux',r:'ب غ ي'},{ar:'أتاي',pr:'atay',fr:'thé'},{ar:'بـ',pr:'b',fr:'avec'},{ar:'النعناع',pr:'na3na3',fr:'la menthe'},{ar:'عفاك',pr:'3afak',fr:'s’il te plaît',r:'ع ف و'}],
  lit:"j’ai-voulu thé avec-menthe que-tu-sois-excusé", r:['ب غ ي','ع ف و'],
  pont:"<b>atay</b> أتاي vient du chinois <i>chá/te</i> par la route maritime, comme l'anglais <i>tea</i> — alors que le mot russe <i>chaï</i> a pris la route terrestre. Le thé marocain est une importation anglaise du XIX<sup>e</sup>.",
  mnemo:"<b>3afak</b> est bâti sur ع ف و (pardonner, exempter) : « que tu sois excusé [du dérangement] ». On ne dit pas « s'il te plaît », on s'excuse d'avance."
},
'qahwa nes nes': {
  m:[{ar:'قهوة',pr:'qahwa',fr:'café'},{ar:'نص',pr:'nes',fr:'moitié',r:'ن ص ف'},{ar:'نص',pr:'nes',fr:'moitié',r:'ن ص ف'}],
  lit:"café moitié moitié", r:['ن ص ف'],
  pont:"Le français <b>café</b> vient de قهوة <i>qahwa</i>, passé par le turc <i>kahve</i> puis l'italien <i>caffè</i>. Quand tu commandes un café à Casablanca, tu rends le mot à sa maison."
},
'bla sukkar': {
  m:[{ar:'بلا',pr:'bla',fr:'sans'},{ar:'سكر',pr:'sukkar',fr:'sucre'}],
  lit:"sans sucre", r:[],
  pont:"<b>sucre</b> ← سكر <i>sukkar</i> ← sanskrit <i>śarkarā</i>. L'arabe a servi de relais entre l'Inde et l'Europe — comme pour le coton (قطن <i>quṭn</i>) et l'orange (نارنج <i>nāranj</i>)."
},
'shi kas dyal lma': {
  m:[{ar:'شي',pr:'shi',fr:'un quelconque'},{ar:'كاس',pr:'kas',fr:'verre'},{ar:'ديال',pr:'dyal',fr:'de'},{ar:'الما',pr:'lma',fr:'l’eau'}],
  lit:"une-quelconque verre de l’eau", r:[], sur:false,
  mnemo:"<b>dyal</b> ديال est LE marqueur de possession marocain, là où l'arabe classique collerait les deux mots (<i>kas ma</i>). Son origine est discutée : probablement <i>d-</i> (de) + un élément <i>-yal</i>, mais aucune explication ne fait consensus. L'Algérie et la Tunisie disent <b>mta3</b> متاع à la place."
},
'l7sab 3afak': {
  m:[{ar:'الحساب',pr:'l7sab',fr:'le compte, le calcul',r:'ح س ب'},{ar:'عفاك',pr:'3afak',fr:'s’il te plaît',r:'ع ف و'}],
  lit:"le-compte que-tu-sois-excusé", r:['ح س ب','ع ف و'],
  mnemo:"Racine ح س ب = compter. Elle donne <b>7seb</b> (calculer), <b>7isab</b> حساب (compte, addition) et <b>mu7asaba</b> محاسبة — <i>la comptabilité</i>. Ton métier porte un nom arabe à trois consonnes."
},
'sh7al ?': {
  m:[{ar:'أش',pr:'ash',fr:'quoi'},{ar:'حال',pr:'7al',fr:'état, quantité',r:'ح و ل'}],
  lit:"quel état → combien", r:['ح و ل'],
  mnemo:"Toutes les questions darija sont des <b>composés avec أش <i>ash</i> (quoi)</b> : <b>sh7al</b> (quoi-état = combien), <b>shkun</b> (quoi-est = qui), <b>3lash</b> (sur-quoi = pourquoi), <b>kifash</b> (comment-quoi), <b>shnu</b> (quoi-lui). Une fois ce ash repéré, cinq mots interrogatifs s'expliquent seuls."
},
'khellih lik': {
  m:[{ar:'خلي',pr:'khelli',fr:'laisse',r:'خ ل و'},{ar:'ـه',pr:'h',fr:'le / lui'},{ar:'لـ',pr:'li',fr:'à'},{ar:'ـك',pr:'k',fr:'toi'}],
  lit:"laisse-le à-toi", r:['خ ل و'],
  mnemo:"Deux pronoms collés à la suite : <b>-h</b> (le) puis <b>lik</b> (à toi). L'arabe empile les pronoms sur le verbe au lieu de les mettre devant."
},
'wesselni l...': {
  m:[{ar:'وصل',pr:'wessel',fr:'fais arriver',r:'و ص ل'},{ar:'ـني',pr:'ni',fr:'moi'},{ar:'لـ',pr:'l',fr:'vers'}],
  lit:"fais-arriver-moi vers…", r:['و ص ل'],
  mnemo:"Racine و ص ل = arriver, relier. En doublant la consonne du milieu (<i>wsel</i> → <i>wessel</i>), l'arabe passe de « arriver » à « faire arriver ». Ce doublement est une machine à fabriquer des causatifs : <b>3ref</b> (savoir) → <b>3erref</b> (faire savoir, présenter)."
},
'khdem l3eddad 3afak': {
  m:[{ar:'خدم',pr:'khdem',fr:'fais travailler',r:'خ د م'},{ar:'العداد',pr:'l3eddad',fr:'le compteur',r:'ع د د'},{ar:'عفاك',pr:'3afak',fr:'s’il te plaît'}],
  lit:"fais-travailler le-compteur", r:['خ د م','ع د د'],
  mnemo:"<b>3eddad</b> عداد suit le moule <b>fe33al</b>, celui des métiers et des machines : <b>khebbaz</b> خباز (boulanger, de khubz le pain), <b>7ellaq</b> حلاق (coiffeur). Un 3eddad, c'est « le compteur professionnel »."
},
'hna safi': {
  m:[{ar:'هنا',pr:'hna',fr:'ici'},{ar:'صافي',pr:'safi',fr:'pur, clair',r:'ص ف و'}],
  lit:"ici pur", r:['ص ف و'],
  mnemo:"<b>safi</b> veut dire <i>pur, limpide</i> en arabe classique (une eau safi = une eau claire). Le sens darija « c'est bon, terminé » vient de là : l'affaire est <i>claire</i>, on n'y revient pas. Même logique qu'en français « c'est net »."
},
'sh7al khessni n3tik ?': {
  m:[{ar:'شحال',pr:'sh7al',fr:'combien'},{ar:'خصني',pr:'khessni',fr:'il me manque',r:'خ ص ص'},{ar:'نعطي',pr:'n3ti',fr:'je donne',r:'ع ط و'},{ar:'ـك',pr:'k',fr:'à toi'}],
  lit:"combien me-manque je-donne à-toi", r:['خ ص ص','ع ط و'],
  mnemo:"<b>khessni</b> ne veut pas dire « je dois » mais « il me manque » : le besoin est le sujet, pas toi. L'arabe dit « il me manque de partir » là où le français dit « je dois partir »."
},
'ma 3ndish sserf': {
  m:[{ar:'ما',pr:'ma',fr:'ne'},{ar:'عند',pr:'3nd',fr:'chez'},{ar:'ـي',pr:'i',fr:'moi'},{ar:'ـش',pr:'sh',fr:'pas'},{ar:'الصرف',pr:'sserf',fr:'la monnaie',r:'ص ر ف'}],
  lit:"ne chez-moi pas la-monnaie", r:['ص ر ف'],
  mnemo:"L'arabe n'a pas de verbe « avoir » : il dit <b>3ndi</b> = « chez moi ». Et la négation <b>ma … sh</b> encadre, exactement comme le français <i>ne … pas</i> — ce n'est pas une coïncidence, voir la fiche du mot <b>mashi</b>.<br>Racine ص ر ف = échanger : <b>serf</b> (monnaie, change) et <b>masraf</b> مصرف (banque) en viennent."
},
'ghali bezzaf': {
  m:[{ar:'غالي',pr:'ghali',fr:'cher',r:'غ ل و'},{ar:'بزاف',pr:'bezzaf',fr:'beaucoup'}],
  lit:"cher beaucoup", r:['غ ل و'], sur:false,
  mnemo:"<b>bezzaf</b> بزاف viendrait de <b>b</b> + <b>jizaf</b> جزاف, « à l'estime, en vrac » — la vente au tas, sans compter. D'où « en masse » → « beaucoup ». L'explication est la plus répandue mais reste une hypothèse."
},
'naqes shwiya': {
  m:[{ar:'نقص',pr:'naqes',fr:'diminue',r:'ن ق ص'},{ar:'شوية',pr:'shwiya',fr:'un peu'}],
  lit:"diminue un-petit-peu", r:['ن ق ص'],
  mnemo:"<b>shwiya</b> شوية est le <b>diminutif</b> de <b>shi</b> شي (chose) : « une petite chose » → un peu. L'arabe fabrique ses diminutifs en insérant un -w- : <b>zin</b> (beauté) → <b>zwin</b> (joli, mignon)."
},
'ghir kanshuf': {
  m:[{ar:'غير',pr:'ghir',fr:'seulement'},{ar:'كا',pr:'ka',fr:'(en train de)'},{ar:'نـ',pr:'n',fr:'je'},{ar:'شوف',pr:'shuf',fr:'regarder',r:'ش و ف'}],
  lit:"seulement en-train-de-je-regarde", r:['ش و ف'],
  mnemo:"Le verbe darija s'assemble comme un train : <b>ka</b> (présent) + <b>n</b> (je) + la racine. Change la deuxième lettre et tu changes de personne : <b>ka-t-shuf</b> (tu regardes), <b>ka-y-shuf</b> (il regarde)."
},
'3tini hada': {
  m:[{ar:'عطي',pr:'3ti',fr:'donne',r:'ع ط و'},{ar:'ـني',pr:'ni',fr:'moi'},{ar:'هادا',pr:'hada',fr:'celui-ci'}],
  lit:"donne-moi celui-ci", r:['ع ط و'],
  mnemo:"<b>hada / hadi / hadu</b> (celui-ci / celle-ci / ceux-ci) contiennent tous le <b>ha-</b> de la désignation, comme le ه de <b>hna</b> هنا (ici). Un même geste de la main, trois mots."
},
'safi, baraka': {
  m:[{ar:'صافي',pr:'safi',fr:'c’est clair',r:'ص ف و'},{ar:'بركة',pr:'baraka',fr:'bénédiction → assez',r:'ب ر ك'}],
  lit:"clair, bénédiction", r:['ص ف و','ب ر ك'],
  mnemo:"Dire « assez » avec le mot <b>bénédiction</b> : on ne refuse pas, on déclare que ce qu'on a reçu est déjà une grâce. C'est une politesse, pas un stop. Même racine que <b>mabruk</b> et <b>Moubarak</b>."
},
'llah ysehhel': {
  m:[{ar:'الله',pr:'llah',fr:'Dieu'},{ar:'يسهل',pr:'ysehhel',fr:'il rend facile',r:'س ه ل'}],
  lit:"Dieu il-rend-facile", r:['س ه ل'],
  mnemo:"Encore le doublement causatif : <b>sahl</b> سهل (facile) → <b>sehhel</b> (rendre facile). Repère la consonne doublée, tu repères le « faire en sorte que »."
},

/* --- se sauver --- */
'ma fhemtsh': {
  m:[{ar:'ما',pr:'ma',fr:'ne'},{ar:'فهم',pr:'fhem',fr:'comprendre',r:'ف ه م'},{ar:'ـت',pr:'t',fr:'je (passé)'},{ar:'ـش',pr:'sh',fr:'pas'}],
  lit:"ne j’ai-compris pas", r:['ف ه م'],
  mnemo:"Le passé darija se marque <b>après</b> le verbe : fhem<b>t</b> = j'ai compris, fhem<b>ti</b> = tu as compris, fhem = il a compris. Et la négation vient se refermer par-dessus : ma-…-sh."
},
'3awed 3afak': {
  m:[{ar:'عاود',pr:'3awed',fr:'refais, redis',r:'ع و د'},{ar:'عفاك',pr:'3afak',fr:'s’il te plaît'}],
  lit:"refais que-tu-sois-excusé", r:['ع و د'],
  mnemo:"Racine ع و د = revenir. On la retrouve dans <b>3id</b> عيد (la fête — ce qui revient chaque année) et dans <b>3ada</b> عادة (habitude, ce qui revient)."
},
'kifash katqul... ?': {
  m:[{ar:'كيف',pr:'kif',fr:'comment'},{ar:'أش',pr:'ash',fr:'quoi'},{ar:'كا',pr:'ka',fr:'(présent)'},{ar:'تـ',pr:'t',fr:'tu'},{ar:'قول',pr:'qul',fr:'dire',r:'ق و ل'}],
  lit:"comment-quoi en-train-de-tu-dis", r:['ق و ل'],
  mnemo:"<b>kif</b> كيف (comment) + <b>ash</b> (quoi) soudés. Et <b>kif</b> seul sert à comparer : <b>kif kif</b> كيف كيف = « comme comme » = pareil — passé tel quel en français familier."
},
'shnu me3naha ?': {
  m:[{ar:'أش',pr:'ash',fr:'quoi'},{ar:'نو',pr:'nu',fr:'lui / c’est'},{ar:'معنى',pr:'me3na',fr:'sens',r:'ع ن ي'},{ar:'ـها',pr:'ha',fr:'elle, de ça'}],
  lit:"quoi-c’est son-sens", r:['ع ن ي'],
  mnemo:"Racine ع ن ي = vouloir dire. <b>ma3na</b> معنى (le sens) est le même mot que dans <b>ya3ni</b> يعني (« ça veut dire », le « genre, euh » de l'arabe parlé) : tu l'entendras dix fois par conversation."
},
'kante3allem ddarija': {
  m:[{ar:'كا',pr:'ka',fr:'(présent)'},{ar:'نـ',pr:'n',fr:'je'},{ar:'تعلم',pr:'t3allem',fr:'apprendre (pour soi)',r:'ع ل م'},{ar:'الدارجة',pr:'ddarija',fr:'la darija',r:'د ر ج'}],
  lit:"en-train-de-j’apprends la-courante", r:['ع ل م','د ر ج'],
  mnemo:"Racine ع ل م = savoir → <b>3ilm</b> علم (science), <b>m3allem</b> معلم (le maître, le patron), <b>ta3lim</b> تعليم (enseignement). Et <b>t3allem</b> avec son t- initial = « faire entrer le savoir en soi ».<br><b>darija</b> دارجة vient de د ر ج (marcher, être en usage) : la langue « qui court », par opposition à la langue écrite."
},

/* --- réagir, oui/non --- */
'meskin': {
  m:[{ar:'مسكين',pr:'meskin',fr:'immobile, démuni',r:'س ك ن'}],
  lit:"celui-qui-ne-bouge-pas", r:['س ك ن'],
  pont:"Le français <b>mesquin</b> vient directement de مسكين <i>miskīn</i>, via l'italien <i>meschino</i>. Le sens a tourné (pauvre → petit, étriqué), mais c'est le même mot.",
  mnemo:"Racine س ك ن = être immobile, habiter → <b>sken</b> (habiter), <b>maskan</b> مسكن (logement), <b>sakin</b> ساكن (habitant). Un <i>miskīn</i>, c'est littéralement celui que la misère a immobilisé."
},
'walu': {
  m:[{ar:'ولا',pr:'wla',fr:'ni / pas même'},{ar:'هو',pr:'hu',fr:'lui'}],
  lit:"pas-même lui", r:[], sur:false,
  mnemo:"L'explication la plus courante : <b>wa la huwa</b> « et pas même lui » → rien du tout. Même mouvement qu'en français : « rien » vient du latin <i>rem</i>, « une chose », et « pas » vient du pas qu'on fait. Les langues fabriquent leurs « rien » avec des petites choses."
},
'ma kayn mushkil': {
  m:[{ar:'ما',pr:'ma',fr:'ne'},{ar:'كاين',pr:'kayn',fr:'il y a',r:'ك و ن'},{ar:'مشكل',pr:'mushkil',fr:'problème',r:'ش ك ل'}],
  lit:"ne il-y-a problème", r:['ك و ن','ش ك ل'],
  mnemo:"Racine ش ك ل = forme, configuration → un <b>mushkil</b> est « ce qui est embrouillé, mal formé ». Et <b>shakl</b> شكل veut dire la forme, l'allure."
},
'zwin': {
  m:[{ar:'زوين',pr:'zwin',fr:'joli',r:'ز ي ن'}],
  lit:"petit-beau", r:['ز ي ن'],
  mnemo:"Diminutif de <b>zin</b> زين (la beauté) : littéralement « mignon ». Même racine que <b>mezyan</b> مزيان (bien, bon → « orné »), et que le prénom <b>Zineb</b>. Trois mots que tu entends tous les jours, une racine."
},
'llah ykhlef': {
  m:[{ar:'الله',pr:'llah',fr:'Dieu'},{ar:'يخلف',pr:'ykhlef',fr:'il remplace, il succède',r:'خ ل ف'}],
  lit:"Dieu il-remplace", r:['خ ل ف'],
  mnemo:"Racine خ ل ف = venir après, succéder → <b>khalifa</b> خليفة (le calife = le successeur). Dire <i>llah ykhlef</i>, c'est « que Dieu remplace ce que tu as dépensé pour moi »."
},
'wakha': {
  m:[{ar:'واخا',pr:'wakha',fr:'d’accord'}],
  lit:"—", r:[], sur:false,
  mnemo:"⚠︎ <b>Aucune étymologie ne fait consensus.</b> On a proposé une origine amazighe, et un composé arabe <i>wa akhā</i>. Je ne sais pas, et personne ne tranche clairement. À retenir tel quel — ce qui est rare dans cette app, mais honnête."
},
'safi': {
  m:[{ar:'صافي',pr:'safi',fr:'pur, limpide',r:'ص ف و'}],
  lit:"pur", r:['ص ف و'],
  mnemo:"Racine ص ف و = être clair → <b>safi</b> (une eau pure), et le prénom <b>Safiya</b>. Le sens « c'est bon, terminé » est une métaphore de la limpidité : l'affaire est claire."
},
'la, shukran': {
  m:[{ar:'لا',pr:'la',fr:'non'},{ar:'شكر',pr:'shukr',fr:'remerciement',r:'ش ك ر'},{ar:'ـاً',pr:'an',fr:'(complément)'}],
  lit:"non, [en] remerciement", r:['ش ك ر'],
  mnemo:"Le <b>-an</b> final de <b>shukran</b> n'est pas décoratif : c'est la marque du cas <b>accusatif</b>, qui transforme un nom en complément de manière. <i>Shukran</i> = « [je te dis cela] en remerciement ». Même -an dans <b>3afwan</b> عفواً (de rien) et <b>ahlan</b> أهلاً (bienvenue)."
},
'mashi daba': {
  m:[{ar:'ما',pr:'ma',fr:'ne… pas'},{ar:'شي',pr:'shi',fr:'une chose'},{ar:'دابا',pr:'daba',fr:'maintenant'}],
  lit:"pas-une-chose maintenant", r:[], sur:false,
  mnemo:"<b>mashi</b> = <b>ma</b> + <b>shi</b>, « pas une chose ». C'est exactement l'histoire du français : « je ne marche <b>pas</b> » voulait dire « je ne marche pas d'un pas », et le petit mot a fini par porter toute la négation. Arabe et français ont fait le même chemin, chacun de son côté — les linguistes appellent ça le cycle de Jespersen.<br>⚠︎ L'origine de <b>daba</b> est en revanche discutée (peut-être « ce temps-ci »), sans certitude."
},
'yemken': {
  m:[{ar:'يمكن',pr:'yemken',fr:'il est possible',r:'م ك ن'}],
  lit:"il-est-possible", r:['م ك ن'],
  mnemo:"Racine م ك ن = pouvoir, être en mesure → <b>mumkin</b> ممكن (possible), <b>imkaniya</b> إمكانية (possibilité). <i>Yemken</i> est une phrase complète à lui seul : « ça se peut »."
},
'ma 3reftsh': {
  m:[{ar:'ما',pr:'ma',fr:'ne'},{ar:'عرف',pr:'3ref',fr:'savoir',r:'ع ر ف'},{ar:'ـت',pr:'t',fr:'je'},{ar:'ـش',pr:'sh',fr:'pas'}],
  lit:"ne j’ai-su pas", r:['ع ر ف'],
  mnemo:"Racine ع ر ف = connaître → <b>ma3rifa</b> معرفة (la connaissance), <b>ta3arruf</b> تعرّف (faire connaissance). À distinguer de ع ل م (savoir une science) : ع ر ف, c'est connaître quelqu'un ou quelque chose."
},
'3lash la': {
  m:[{ar:'على',pr:'3la',fr:'sur'},{ar:'أش',pr:'ash',fr:'quoi'},{ar:'لا',pr:'la',fr:'non'}],
  lit:"sur-quoi non", r:[],
  mnemo:"Le français fait pareil : « <b>pour</b>-quoi ». Le latin <i>quare</i>, l'anglais <i>what for</i> — toutes ces langues demandent la cause avec une préposition + « quoi »."
},

/* --- le temps, la maison, le téléphone --- */
'men be3d': {
  m:[{ar:'من',pr:'men',fr:'depuis'},{ar:'بعد',pr:'be3d',fr:'après',r:'ب ع د'}],
  lit:"depuis après", r:['ب ع د'],
  mnemo:"Racine ب ع د = être loin → <b>b3id</b> بعيد (loin), <b>bu3d</b> بعد (la distance, la dimension). Le temps est traité comme de l'espace : « plus tard » = « plus loin »."
},
'ntlaqaw f...': {
  m:[{ar:'نـ',pr:'n',fr:'nous'},{ar:'تلاقا',pr:'tlaqa',fr:'se rencontrer',r:'ل ق ي'},{ar:'ـو',pr:'w',fr:'(pluriel)'},{ar:'فـ',pr:'f',fr:'à / dans'}],
  lit:"nous-nous-rencontrons à…", r:['ل ق ي'],
  mnemo:"Le <b>t-</b> devant la racine marque la réciprocité : <b>lqa</b> (trouver) → <b>tlaqa</b> (se trouver l'un l'autre). Et le <b>-w</b> final met au pluriel, comme dans <b>nemshiw</b> (on y va)."
},
'3tini khams d9ayq': {
  m:[{ar:'عطيني',pr:'3tini',fr:'donne-moi',r:'ع ط و'},{ar:'خمس',pr:'khams',fr:'cinq'},{ar:'دقايق',pr:'d9ayq',fr:'minutes',r:'د ق ق'}],
  lit:"donne-moi cinq minutes", r:['ع ط و','د ق ق'],
  mnemo:"<b>d9iqa</b> دقيقة (minute) vient de د ق ق = être fin, précis. Une minute, c'est « la fine ». Et <b>daqiq</b> دقيق veut dire exact, minutieux."
},
'shwiya b shwiya': {
  m:[{ar:'شوية',pr:'shwiya',fr:'un peu'},{ar:'بـ',pr:'b',fr:'par'},{ar:'شوية',pr:'shwiya',fr:'un peu'}],
  lit:"un-peu par un-peu", r:[],
  mnemo:"Calque exact de « petit à petit ». L'espagnol dit <i>poco a poco</i>, l'italien <i>piano piano</i> : toutes ces langues doublent le mot pour dire la lenteur."
},
'mer7ba bik': {
  m:[{ar:'مرحبا',pr:'mer7ba',fr:'[il y a] de la place large',r:'ر ح ب'},{ar:'بـ',pr:'b',fr:'pour'},{ar:'ـك',pr:'k',fr:'toi'}],
  lit:"de-la-place-large pour-toi", r:['ر ح ب'],
  mnemo:"Racine ر ح ب = être vaste. Accueillir quelqu'un, c'est lui dire « il y a de l'espace pour toi ». Compare au français « faites comme chez vous » : même idée, image différente."
},
'llah ykhellik': {
  m:[{ar:'الله',pr:'llah',fr:'Dieu'},{ar:'يخلي',pr:'ykhelli',fr:'il laisse, il préserve',r:'خ ل و'},{ar:'ـك',pr:'k',fr:'toi'}],
  lit:"Dieu il-te-laisse [en vie]", r:['خ ل و'],
  mnemo:"Même verbe que dans <b>khellih lik</b> (laisse-le toi). Ici le sens est « que Dieu te laisse parmi nous » : une façon très chaleureuse de remercier ou de supplier."
},
'bnin bezzaf': {
  m:[{ar:'بنين',pr:'bnin',fr:'savoureux'},{ar:'بزاف',pr:'bezzaf',fr:'beaucoup'}],
  lit:"savoureux beaucoup", r:[], sur:false,
  mnemo:"<b>bnin</b> est propre au Maghreb : l'arabe oriental dira <b>ladhidh</b> لذيذ. Son origine n'est pas clairement établie — je ne l'invente pas. Féminin <b>bnina</b>, pour un plat (le mot s'accorde avec ce que tu manges)."
},
'thella f rasek': {
  m:[{ar:'تهلا',pr:'thella',fr:'prends soin'},{ar:'فـ',pr:'f',fr:'dans'},{ar:'راس',pr:'ras',fr:'tête',r:'ر أ س'},{ar:'ـك',pr:'k',fr:'toi'}],
  lit:"prends-soin dans ta-tête", r:['ر أ س'],
  mnemo:"<b>ras</b> رأس (la tête) sert de « soi-même » en darija : <b>rasi</b> = moi-même. Même racine que <b>ra2is</b> رئيس (le président, « celui qui est en tête ») et que <b>Ras el-7anout</b> رأس الحانوت — « la tête de la boutique », le meilleur mélange du marchand."
},
'allo, shkun ?': {
  m:[{ar:'ألو',pr:'allo',fr:'allô'},{ar:'أش',pr:'ash',fr:'quoi'},{ar:'كون',pr:'kun',fr:'être',r:'ك و ن'}],
  lit:"allô, quoi-est", r:['ك و ن'],
  mnemo:"<b>shkun</b> = ash + kun, « quelle chose est [là] ». La racine ك و ن (être) donne aussi <b>kayn</b> (il y a), <b>kan</b> (il était) et <b>makan</b> مكان (le lieu — « là où ça est »)."
},
'ghadi n3awed lik': {
  m:[{ar:'غادي',pr:'ghadi',fr:'allant',r:'غ د و'},{ar:'نـ',pr:'n',fr:'je'},{ar:'عاود',pr:'3awed',fr:'refaire',r:'ع و د'},{ar:'لـ',pr:'l',fr:'à'},{ar:'ـك',pr:'k',fr:'toi'}],
  lit:"allant je-refais à-toi", r:['غ د و','ع و د'],
  mnemo:"<b>ghadi</b> est le participe de <i>ghda</i> (aller) : littéralement « allant ». La darija fabrique son futur exactement comme l'anglais <i>I'm <b>going to</b> do it</i> et comme le français « je <b>vais</b> faire ». Trois langues, même métaphore."
},
/* --- complément : les 19 expressions qui restaient opaques --- */
'nishan': {
  m:[{ar:'نيشان',pr:'nishan',fr:'droit devant'}],
  lit:"marque, cible", r:[],
  mnemo:"Mot <b>persan</b> (نشان <i>nishān</i> = marque, signe, cible) passé par le turc ottoman <i>nişan</i>. Viser la marque → aller droit. La darija est pleine de ces mots turco-persans arrivés avec l'administration ottomane — même si le Maroc, lui, n'a jamais été ottoman : ils ont voyagé par l'arabe."
},
'sir bshwiya 3afak': {
  m:[{ar:'سير',pr:'sir',fr:'va',r:'س ي ر'},{ar:'بـ',pr:'b',fr:'avec'},{ar:'شوية',pr:'shwiya',fr:'un peu'},{ar:'عفاك',pr:'3afak',fr:'s’il te plaît',r:'ع ف و'}],
  lit:"va avec-un-peu que-tu-sois-excusé", r:['س ي ر','ع ف و'],
  mnemo:"« Avec un peu » = doucement. L'arabe construit la manière avec <b>b-</b> + un nom : <b>b sor3a</b> بسرعة (avec vitesse = vite), <b>b 3aql</b> بعقل (avec raison = calmement). Repère ce b-, tu fabriques tes propres adverbes.<br>Racine س ي ر = aller, circuler → <b>sayara</b> سيارة (voiture, « la circulante »)."
},
'sh7al hada ?': {
  m:[{ar:'أش',pr:'ash',fr:'quoi'},{ar:'حال',pr:'7al',fr:'état',r:'ح و ل'},{ar:'هادا',pr:'hada',fr:'celui-ci'}],
  lit:"quel-état celui-ci", r:['ح و ل'],
  mnemo:"<b>7al</b> حال (état, situation) est partout : <b>kif 7alek</b> كيف حالك (comment va ton état = comment vas-tu), <b>f7al</b> فحال (comme, dans l'état de). Racine ح و ل = changer d'état, d'où aussi <b>ta7wil</b> تحويل (virement bancaire)."
},
'akhir taman ?': {
  m:[{ar:'آخر',pr:'akhir',fr:'dernier',r:'أ خ ر'},{ar:'ثمن',pr:'taman',fr:'prix',r:'ث م ن'}],
  lit:"dernier prix", r:['أ خ ر','ث م ن'],
  mnemo:"Le ث de ثمن se prononce <b>t</b> en darija (<i>taman</i>), alors que l'arabe classique dit <i>thaman</i>. C'est une règle régulière : le son « th » anglais a disparu du marocain, il tombe sur t ou s.<br>Racine أ خ ر = être dernier → <b>akhira</b> الآخرة (l'au-delà, la vie dernière)."
},
'bshwiya 3afak': {
  m:[{ar:'بـ',pr:'b',fr:'avec'},{ar:'شوية',pr:'shwiya',fr:'un peu'},{ar:'عفاك',pr:'3afak',fr:'s’il te plaît',r:'ع ف و'}],
  lit:"avec-un-peu que-tu-sois-excusé", r:['ع ف و'],
  mnemo:"Même formule que pour le taxi : <b>b</b> + un nom = la manière. Ici elle ralentit la parole au lieu de la voiture."
},
'3afak b ddarija mashi b lfransiya': {
  m:[{ar:'عفاك',pr:'3afak',fr:'s’il te plaît',r:'ع ف و'},{ar:'بـ',pr:'b',fr:'en'},{ar:'الدارجة',pr:'ddarija',fr:'la courante',r:'د ر ج'},{ar:'ماشي',pr:'mashi',fr:'pas'},{ar:'بـ',pr:'b',fr:'en'},{ar:'الفرنسية',pr:'lfransiya',fr:'la française'}],
  lit:"excuse-toi en-la-courante pas en-la-française", r:['ع ف و','د ر ج'],
  mnemo:"Les noms de langues sont des adjectifs féminins : <b>l-fransiya</b> الفرنسية (la française), <b>l-3arabiya</b> العربية (l'arabe), <b>l-ingliziya</b> الإنجليزية. Sous-entendu « la langue ». Le français fait pareil quand il dit « parler la française » en vieux style."
},
'ewa ?': {
  m:[{ar:'إيوا',pr:'ewa',fr:'alors ?'}],
  lit:"—", r:[], sur:false,
  mnemo:"⚠︎ Étymologie incertaine : on propose un composé de <i>ī</i> (oui) + <i>wa</i> (et). Aucune certitude. Ce qui est sûr, c'est son emploi : elle relance, elle conclut, elle s'impatiente — toute la différence est dans le ton."
},
'yak ?': {
  m:[{ar:'ياك',pr:'yak',fr:'n’est-ce pas ?'}],
  lit:"—", r:[], sur:false,
  mnemo:"⚠︎ Origine discutée. Fonction limpide en revanche : c'est le <b>question tag</b> du marocain, l'équivalent exact de l'anglais <i>isn't it?</i>, de l'espagnol <i>¿verdad?</i> et du français « hein ? ». Il attend l'accord, pas l'information."
},
'wa3ra !': {
  m:[{ar:'وعرة',pr:'wa3ra',fr:'rude, accidentée',r:'و ع ر'}],
  lit:"accidentée", r:['و ع ر'],
  mnemo:"En arabe classique, وعر <b>wa3r</b> décrit un terrain <i>escarpé, difficile</i>. L'argot marocain en a fait un compliment : ce qui est rude est impressionnant. Le français fait exactement le même tour avec « c'est <b>monstrueux</b> », « c'est <b>fou</b> », « ça <b>déchire</b> » — la force dit l'admiration."
},
'iyeh': {
  m:[{ar:'إيه',pr:'iyeh',fr:'oui'}],
  lit:"oui", r:[],
  mnemo:"Vient de l'arabe classique <b>إي</b> <i>ī</i>, « oui », qu'on trouve dans la formule <i>ī wallāh</i> (« oui, par Dieu »). Le <b>na3am</b> نعم des manuels existe, mais sonne scolaire en darija : personne ne te répondra na3am au café."
},
'daba': {
  m:[{ar:'دابا',pr:'daba',fr:'maintenant'}],
  lit:"—", r:[], sur:false,
  mnemo:"⚠︎ Étymologie discutée. L'hypothèse la plus répandue est une contraction de quelque chose comme <i>d-ha-l-waqt</i> (« de ce temps-ci »), mais ce n'est pas établi. Usage sûr : <b>daba daba</b> = tout de suite, <b>men daba shwiya</b> = dans un instant."
},
'ghedda': {
  m:[{ar:'غدا',pr:'ghedda',fr:'demain',r:'غ د و'}],
  lit:"demain", r:['غ د و'],
  mnemo:"Même racine que <b>ghadi</b> غادي, le marqueur du futur. En arabe, « demain » et « aller » sortent de la même idée : ce qui vient est ce vers quoi on marche. Le français dit « je <b>vais</b> partir » exactement pareil."
},
'fuqash ?': {
  m:[{ar:'فوق',pr:'fuq',fr:'sur, au-dessus'},{ar:'أش',pr:'ash',fr:'quoi'}],
  lit:"sur-quoi [moment]", r:[],
  mnemo:"Encore un composé avec <b>ash</b>. Et <b>fuq</b> فوق veut dire « au-dessus » : demander le moment, c'est demander « sur quoi » ça tombe. Le français dit « <b>à</b> quelle heure » — même mécanique, préposition + interrogatif."
},
'ana jay': {
  m:[{ar:'أنا',pr:'ana',fr:'moi'},{ar:'جاي',pr:'jay',fr:'venant',r:'ج ي أ'}],
  lit:"moi venant", r:['ج ي أ'],
  mnemo:"Troisième participe de la série, après <b>kayn</b> (étant) et <b>ghadi</b> (allant) : <b>jay</b> (venant). La darija adore dire l'action en cours avec un participe plutôt qu'un verbe conjugué — exactement comme l'anglais <i>I'm coming</i>."
},
'shbe3t, llah yrhem lwalidin': {
  m:[{ar:'شبع',pr:'shbe3',fr:'être rassasié',r:'ش ب ع'},{ar:'ـت',pr:'t',fr:'je (passé)'},{ar:'الله يرحم الوالدين',pr:'llah yrhem lwalidin',fr:'que Dieu ait pitié de tes parents'}],
  lit:"je-suis-rassasié, Dieu ait-pitié-des-deux-parents", r:['ش ب ع','ر ح م'],
  mnemo:"Racine ش ب ع → <b>shab3an</b> شبعان (rassasié). Et le fait d'accrocher la formule aux parents n'est pas de l'emphase : c'est ce qui rend le refus acceptable. Refuser seul serait brutal ; refuser au nom des parents de l'hôte, c'est admis."
},
'khessni nemshi': {
  m:[{ar:'خص',pr:'khess',fr:'manquer',r:'خ ص ص'},{ar:'ـني',pr:'ni',fr:'à moi'},{ar:'نـ',pr:'n',fr:'je'},{ar:'مشي',pr:'mshi',fr:'aller, marcher',r:'م ش ي'}],
  lit:"il-me-manque je-vais", r:['خ ص ص','م ش ي'],
  mnemo:"Le besoin est le sujet : « il me manque de partir ». Et <b>mshi</b> (marcher) sert pour « aller » — comme le français « ça <b>marche</b> », qui ne parle plus de pieds."
},
'3ayet liya': {
  m:[{ar:'عيط',pr:'3ayeT',fr:'crie, appelle',r:'ع ي ط'},{ar:'ليـ',pr:'li',fr:'à'},{ar:'ـيا',pr:'ya',fr:'moi'}],
  lit:"appelle à-moi", r:['ع ي ط'],
  mnemo:"Le verbe veut dire <b>crier</b> à l'origine : on « crie vers » quelqu'un. Le téléphone a hérité du verbe qui servait à héler quelqu'un dans la rue — comme l'anglais <i>to call</i>."
},
'sifeT liya': {
  m:[{ar:'صيفط',pr:'sifeT',fr:'envoie'},{ar:'ليـ',pr:'li',fr:'à'},{ar:'ـيا',pr:'ya',fr:'moi'}],
  lit:"envoie à-moi", r:[], sur:false,
  mnemo:"⚠︎ Verbe proprement marocain, dont l'origine n'est pas clairement établie. L'arabe oriental dit <b>ab3ath</b> ابعث ou <b>arsil</b> أرسل. Si tu le dis au Caire, on ne te comprendra pas — c'est l'un des marqueurs les plus nets du marocain."
},
'ma kansm3ekash mezyan': {
  m:[{ar:'ما',pr:'ma',fr:'ne'},{ar:'كا',pr:'ka',fr:'(présent)'},{ar:'نـ',pr:'n',fr:'je'},{ar:'سمع',pr:'sme3',fr:'entendre',r:'س م ع'},{ar:'ـك',pr:'ek',fr:'toi'},{ar:'ـش',pr:'ash',fr:'pas'},{ar:'مزيان',pr:'mezyan',fr:'bien',r:'ز ي ن'}],
  lit:"ne en-train-de-je-t’entends pas bien", r:['س م ع','ز ي ن'],
  mnemo:"Regarde l'empilement : <b>ma</b> + <b>ka</b> + <b>n</b> + racine + <b>k</b> + <b>sh</b>. Six morceaux autour de trois consonnes. Le pronom « toi » se glisse <i>à l'intérieur</i> de la négation, entre le verbe et le -sh.<br>Racine س م ع → <b>masmu3</b> مسموع (audible), <b>sami3</b> سميع (qui entend, nom divin)."
},
'shnu kayn ?': {
  m:[{ar:'أش',pr:'ash',fr:'quoi'},{ar:'نو',pr:'nu',fr:'c’est'},{ar:'كاين',pr:'kayn',fr:'étant → il y a',r:'ك و ن'}],
  lit:"quoi-c’est étant", r:['ك و ن'],
  mnemo:"Mot pour mot : « quoi y a-t-il ». L'anglais <i>what's up</i>, le français « quoi de neuf » : la question est la même partout, seul le complément change."
}

};

/* ---------- 2. LES RACINES ----------
   La vraie économie de l'arabe : trois consonnes = une idée.
   On ne liste que des racines déjà rencontrées dans l'app. */
window.ATELIER.racines = [
  { r:'س ل م', pr:'s-l-m', idee:"être intact, sauf, entier",
    mots:[{ar:'سلام',az:'salam',fr:'paix'},{ar:'بسلامة',az:'bslama',fr:'au revoir'},{ar:'سلامة',az:'slama',fr:'le fait d’être sauf'},{ar:'إسلام',az:'islam',fr:'le fait de s’en remettre'},{ar:'مسلم',az:'muslim',fr:'celui qui s’en remet'},{ar:'سليم',az:'salim',fr:'sain (prénom)'}],
    pont:"Le français familier « faire des <b>salamalecs</b> » vient de <i>salam 3alaykum</i> : les politesses interminables." },
  { r:'ح م د', pr:'7-m-d', idee:"louer",
    mots:[{ar:'الحمد لله',az:'l7amdulillah',fr:'la louange à Dieu'},{ar:'محمد',az:'Mu7ammad',fr:'le très loué'},{ar:'أحمد',az:'A7mad',fr:'le plus louable'},{ar:'محمود',az:'Ma7mud',fr:'digne de louange'}],
    pont:"Trois prénoms que tu croises chaque semaine sont la même racine conjuguée différemment." },
  { r:'ب ر ك', pr:'b-r-k', idee:"bénédiction, abondance qui dure",
    mots:[{ar:'بركة',az:'baraka',fr:'bénédiction / assez'},{ar:'مبروك',az:'mabruk',fr:'béni → félicitations'},{ar:'تبارك الله',az:'tbarkallah',fr:'que Dieu bénisse'},{ar:'مبارك',az:'Mubarak',fr:'le béni (nom)'}],
    pont:"« Avoir la <b>baraka</b> » est passé tel quel en français." },
  { r:'ك ت ب', pr:'k-t-b', idee:"écrire",
    mots:[{ar:'كتاب',az:'ktab',fr:'livre'},{ar:'كاتب',az:'katib',fr:'écrivain'},{ar:'مكتب',az:'mektab',fr:'bureau'},{ar:'مكتبة',az:'mektaba',fr:'bibliothèque'},{ar:'مكتوب',az:'mektub',fr:'écrit → le destin'}],
    pont:"« C'était <b>mektoub</b> » = « c'était écrit ». Le mot est entré en français avec l'Algérie.",
    note:"La racine-école : elle montre les moules à nu. <b>ma-</b> + racine = le lieu (maktab, le lieu où l'on écrit) ou le résultat subi (maktub, ce qui est écrit)." },
  { r:'ح س ب', pr:'7-s-b', idee:"compter, calculer, tenir pour",
    mots:[{ar:'حساب',az:'7isab',fr:'compte, addition'},{ar:'حسب',az:'7seb',fr:'calculer'},{ar:'محاسبة',az:'mu7asaba',fr:'comptabilité'},{ar:'حاسوب',az:'7asub',fr:'ordinateur'}],
    pont:"La comptabilité porte un nom arabe à trois consonnes. Au café, <b>l7sab</b> = l'addition." },
  { r:'ك و ن', pr:'k-w-n', idee:"être, exister",
    mots:[{ar:'كاين',az:'kayn',fr:'il y a'},{ar:'كان',az:'kan',fr:'il était'},{ar:'مكان',az:'makan',fr:'lieu'},{ar:'شكون',az:'shkun',fr:'qui'},{ar:'كون',az:'kawn',fr:'l’univers'}],
    note:"L'univers s'appelle « l'étant ». C'est de la métaphysique logée dans le vocabulaire courant." },
  { r:'ع ل م', pr:'3-l-m', idee:"savoir",
    mots:[{ar:'علم',az:'3ilm',fr:'science'},{ar:'معلم',az:'m3allem',fr:'maître, patron'},{ar:'تعليم',az:'ta3lim',fr:'enseignement'},{ar:'كنتعلم',az:'kante3allem',fr:'j’apprends'},{ar:'عالم',az:'3alim',fr:'savant'}],
    pont:"« Le <b>maalem</b> » (le patron, l'artisan) est passé dans le français d'Afrique du Nord." },
  { r:'ع ر ف', pr:'3-r-f', idee:"connaître (quelqu’un, quelque chose)",
    mots:[{ar:'عرف',az:'3ref',fr:'savoir, connaître'},{ar:'معرفة',az:'ma3rifa',fr:'la connaissance'},{ar:'تعريفة',az:'ta3rifa',fr:'tarif, barème'}],
    pont:"<b>Tarif</b> vient de تعريفة <i>ta3rīfa</i> : la notification, ce qu'on fait connaître." },
  { r:'ص ح ح', pr:'ṣ-7-7', idee:"être sain, exact",
    mots:[{ar:'صحة',az:'se77a',fr:'santé'},{ar:'صحيح',az:'s7i7',fr:'vrai, exact, sain'},{ar:'بالصحة',az:'besse77a',fr:'à ta santé'},{ar:'صح',az:'s7',fr:'c’est juste'}],
    note:"Le même mot dit « sain » et « vrai ». Une idée juste est une idée en bonne santé." },
  { r:'ر ح م', pr:'r-7-m', idee:"miséricorde, matrice",
    mots:[{ar:'رحمة',az:'ra7ma',fr:'miséricorde'},{ar:'الرحمن',az:'Ra7man',fr:'le Tout-Miséricordieux'},{ar:'رحم',az:'ra7im',fr:'utérus'},{ar:'مرحوم',az:'mar7um',fr:'le défunt (« qui a reçu miséricorde »)'}],
    note:"Miséricorde et utérus sont le même mot. L'image de départ est le ventre qui abrite." },
  { r:'ش ك ر', pr:'sh-k-r', idee:"remercier",
    mots:[{ar:'شكرا',az:'shukran',fr:'merci'},{ar:'شكر',az:'shukr',fr:'gratitude'},{ar:'مشكور',az:'mashkur',fr:'remercié'}] },
  { r:'ع ف و', pr:'3-f-w', idee:"effacer, pardonner, dispenser",
    mots:[{ar:'عفاك',az:'3afak',fr:'s’il te plaît'},{ar:'عفوا',az:'3afwan',fr:'de rien / pardon'},{ar:'عافية',az:'3afya',fr:'santé, vigueur'}],
    note:"Dire « s'il te plaît » en arabe, c'est demander d'être <i>excusé</i> du dérangement, pas de « faire plaisir »." },
  { r:'س ك ن', pr:'s-k-n', idee:"être immobile, habiter",
    mots:[{ar:'مسكين',az:'meskin',fr:'le pauvre'},{ar:'سكن',az:'sken',fr:'habiter'},{ar:'مسكن',az:'maskan',fr:'logement'},{ar:'ساكن',az:'sakin',fr:'habitant, immobile'}],
    pont:"Le français <b>mesquin</b> vient de مسكين, via l'italien <i>meschino</i>." },
  { r:'ز ي ن', pr:'z-y-n', idee:"beauté, ornement",
    mots:[{ar:'زين',az:'zin',fr:'beauté'},{ar:'زوين',az:'zwin',fr:'joli'},{ar:'مزيان',az:'mezyan',fr:'bien, bon'},{ar:'زينب',az:'Zineb',fr:'prénom'}] },
  { r:'ق و ل', pr:'9-w-l', idee:"dire",
    mots:[{ar:'قال',az:'qal / gal',fr:'il a dit'},{ar:'كيقول',az:'kayqul',fr:'il dit'},{ar:'مقال',az:'maqal',fr:'article'},{ar:'قول',az:'qawl',fr:'parole'}],
    note:"Au Maroc, le ق de ce verbe se prononce très souvent <b>g</b> : <i>gal</i>, <i>kaygul</i>. C'est l'un des rares mots où la lettre change de son selon la région." },
  { r:'و ص ل', pr:'w-ṣ-l', idee:"arriver, relier",
    mots:[{ar:'وصل',az:'wsel',fr:'il est arrivé'},{ar:'وصلني',az:'wesselni',fr:'fais-moi arriver'},{ar:'مواصلات',az:'muwasalat',fr:'transports'},{ar:'وصلة',az:'wasla',fr:'liaison'}] },
  { r:'خ د م', pr:'kh-d-m', idee:"travailler, servir",
    mots:[{ar:'خدمة',az:'khedma',fr:'travail'},{ar:'خدام',az:'kheddam',fr:'travailleur'},{ar:'خدم',az:'khdem',fr:'il a travaillé'}],
    note:"En arabe oriental خدمة <i>khidma</i> veut dire « service » ; au Maroc, c'est le mot ordinaire pour « boulot »." },
  { r:'ف ه م', pr:'f-h-m', idee:"comprendre",
    mots:[{ar:'فهمت',az:'fhemt',fr:'j’ai compris'},{ar:'مفهوم',az:'mafhum',fr:'concept, compris'},{ar:'فهامة',az:'fhama',fr:'la compréhension'}] },
  { r:'ع ط و', pr:'3-ṭ-w', idee:"donner",
    mots:[{ar:'عطيني',az:'3tini',fr:'donne-moi'},{ar:'عطية',az:'3atiya',fr:'don'},{ar:'إعطاء',az:'i3ta2',fr:'le fait de donner'}] },
  { r:'ص ف و', pr:'ṣ-f-w', idee:"être pur, limpide",
    mots:[{ar:'صافي',az:'safi',fr:'pur → c’est bon'},{ar:'صفا',az:'sfa',fr:'il s’est clarifié'},{ar:'صفية',az:'Safiya',fr:'prénom : la pure'}] },
  { r:'غ د و', pr:'gh-d-w', idee:"aller, partir au matin",
    mots:[{ar:'غادي',az:'ghadi',fr:'allant → futur'},{ar:'غدا',az:'ghedda',fr:'demain'}],
    note:"« Demain » et le marqueur du futur sont la même racine : ce qui vient, c'est ce vers quoi on va." },
  { r:'ب غ ي', pr:'b-gh-y', idee:"vouloir, désirer",
    mots:[{ar:'بغيت',az:'bghit',fr:'je veux'},{ar:'كنبغي',az:'kanbghi',fr:'j’aime'},{ar:'بغا',az:'bgha',fr:'il a voulu'}],
    note:"Piège : au passé <b>bghit</b> = je veux, mais au présent <b>kanbghi</b> = j’aime. Le même verbe change de sens selon le temps." },
  { r:'ش و ف', pr:'sh-w-f', idee:"voir, regarder",
    mots:[{ar:'شاف',az:'shaf',fr:'il a vu'},{ar:'شوف',az:'shuf',fr:'regarde'},{ar:'كنشوف',az:'kanshuf',fr:'je vois'}],
    note:"Propre au Maghreb et à l’Égypte. L’arabe classique dit رأى <i>ra2a</i>, qui a donné <b>ra2y</b> رأي (l’opinion : ce qu’on voit)." },
  { r:'ع و د', pr:'3-w-d', idee:"revenir, recommencer",
    mots:[{ar:'عاود',az:'3awed',fr:'refais, redis'},{ar:'عيد',az:'3id',fr:'fête'},{ar:'عادة',az:'3ada',fr:'habitude'}],
    note:"La fête (<b>3id</b>) est « ce qui revient » ; l’habitude (<b>3ada</b>), « ce qu’on refait ». Deux mots très courants, une seule image." },
  { r:'خ ل و', pr:'kh-l-w', idee:"laisser, être vide",
    mots:[{ar:'خلي',az:'khelli',fr:'laisse'},{ar:'الله يخليك',az:'llah ykhellik',fr:'que Dieu te préserve'},{ar:'خالي',az:'khali',fr:'vide'}] },
  { r:'ص ر ف', pr:'ṣ-r-f', idee:"échanger, dépenser, détourner",
    mots:[{ar:'صرف',az:'serf',fr:'monnaie, change'},{ar:'مصرف',az:'masraf',fr:'banque'},{ar:'مصروف',az:'masruf',fr:'argent de poche'}],
    note:"Et en grammaire, الصرف <b>as-sarf</b> est le nom de la morphologie : la science qui fait « tourner » la racine dans ses moules." },
  { r:'ن ص ف', pr:'n-ṣ-f', idee:"moitié, équité",
    mots:[{ar:'نص',az:'nes',fr:'moitié'},{ar:'نصف',az:'nisf',fr:'la moitié (classique)'},{ar:'إنصاف',az:'insaf',fr:'équité'}],
    note:"L’équité, c’est littéralement « le partage en deux ». Comme le latin <i>aequus</i> derrière « égal »." },
  { r:'م ك ن', pr:'m-k-n', idee:"pouvoir, être en mesure",
    mots:[{ar:'يمكن',az:'yemken',fr:'il se peut'},{ar:'ممكن',az:'mumkin',fr:'possible'},{ar:'إمكانية',az:'imkaniya',fr:'possibilité'}] },
  { r:'ب ع د', pr:'b-3-d', idee:"être loin, venir après",
    mots:[{ar:'من بعد',az:'men be3d',fr:'plus tard'},{ar:'بعيد',az:'b3id',fr:'loin'},{ar:'بُعد',az:'bu3d',fr:'distance, dimension'}],
    note:"Le temps dit avec l’espace : « après » et « loin » sont la même racine." },
  { r:'ش ك ل', pr:'sh-k-l', idee:"forme, configuration",
    mots:[{ar:'مشكل',az:'mushkil',fr:'problème'},{ar:'شكل',az:'shakl',fr:'forme, allure'},{ar:'أشكال',az:'ashkal',fr:'formes'}],
    note:"Un problème, c’est ce qui est <i>embrouillé</i>, mal formé. Le français dit pareil : « ça ne prend pas forme »." },
  { r:'خ ل ف', pr:'kh-l-f', idee:"venir après, succéder, remplacer",
    mots:[{ar:'الله يخلف',az:'llah ykhlef',fr:'que Dieu te le rende'},{ar:'خليفة',az:'khalifa',fr:'le calife, le successeur'},{ar:'مخالفة',az:'mukhalafa',fr:'infraction'}] },
  { r:'ع ن ي', pr:'3-n-y', idee:"vouloir dire, avoir pour sens",
    mots:[{ar:'معنى',az:'ma3na',fr:'le sens'},{ar:'يعني',az:'ya3ni',fr:'c’est-à-dire'},{ar:'معاني',az:'ma3ani',fr:'les sens'}],
    note:"<b>ya3ni</b> est le mot de remplissage de tout le monde arabe, l’équivalent de « genre », « en fait », « je veux dire »." },
  { r:'د ر ج', pr:'d-r-j', idee:"marcher, être en usage, degré",
    mots:[{ar:'الدارجة',az:'ddarija',fr:'la langue courante'},{ar:'درجة',az:'daraja',fr:'degré, niveau'},{ar:'تدريجي',az:'tadriji',fr:'progressif'}],
    note:"La darija, c’est « la courante » — la langue qui marche, par opposition à la langue écrite. Le nom contient déjà tout le débat sur son statut." },
  { r:'ر ح ب', pr:'r-7-b', idee:"être vaste, large",
    mots:[{ar:'مرحبا',az:'mer7ba',fr:'bienvenue'},{ar:'رحب',az:'ra7b',fr:'vaste'}],
    note:"Accueillir, c’est déclarer de l’espace disponible pour l’autre." },
  { r:'س م و', pr:'s-m-w', idee:"nom, élévation",
    mots:[{ar:'سم',az:'sm / ism',fr:'nom'},{ar:'سميتي',az:'smiti',fr:'je m’appelle'},{ar:'سماء',az:'sama',fr:'ciel'}],
    note:"Nom et ciel, même racine : ce qui est élevé, ce qui s’élève au-dessus de la chose. Les grammairiens arabes en discutent depuis mille ans." },
  { r:'ح و ل', pr:'7-w-l', idee:"état, changement, autour",
    mots:[{ar:'حال',az:'7al',fr:'état'},{ar:'شحال',az:'sh7al',fr:'combien'},{ar:'تحويل',az:'ta7wil',fr:'virement'},{ar:'حوالي',az:'7awali',fr:'environ'}] },
  { r:'س م ع', pr:'s-m-3', idee:"entendre",
    mots:[{ar:'سمع',az:'sme3',fr:'il a entendu'},{ar:'مسموع',az:'masmu3',fr:'audible'},{ar:'السميع',az:'as-Sami3',fr:'Celui qui entend (nom divin)'}] },
  { r:'ش ي أ', pr:'sh-y-2', idee:"vouloir — et « chose »",
    mots:[{ar:'شاء',az:'sha',fr:'il a voulu'},{ar:'إن شاء الله',az:'inshallah',fr:'si Dieu veut'},{ar:'مشيئة',az:'mashi2a',fr:'la volonté'},{ar:'شيء',az:'shay2',fr:'chose'},{ar:'شي',az:'shi',fr:'un, quelque'},{ar:'شوية',az:'shwiya',fr:'un peu'}],
    note:"La racine la plus rentable de la liste. Les lexicographes arabes rattachent <b>shay2</b> شيء (la chose) à <b>sha</b> شاء (vouloir) : une chose, c'est « ce qui est voulu ». Si c'est juste, alors <b>inshallah</b>, <b>shi</b> (un quelconque), <b>shwiya</b> (un peu) et le <b>-sh</b> de la négation <i>ma…sh</i> sortent tous du même puits. Je le donne comme l'analyse classique, pas comme un fait démontré." },
  { r:'ع و ن', pr:'3-w-n', idee:"aider, prêter main-forte",
    mots:[{ar:'الله يعاون',az:'llah y3awn',fr:'courage (que Dieu aide)'},{ar:'معاونة',az:'mu3awana',fr:'assistance'},{ar:'تعاون',az:'ta3awun',fr:'coopération'},{ar:'تعاونية',az:'ta3awuniya',fr:'coopérative'}],
    note:"<b>ta3awuniya</b> تعاونية est écrit sur des milliers de devantures au Maroc — coopératives d'huile d'argan, de safran, d'artisanat. Tu liras le mot avant de savoir lire le reste du panneau." },
  { r:'و ل د', pr:'w-l-d', idee:"enfanter, naître",
    mots:[{ar:'ولد',az:'wld',fr:'garçon, fils'},{ar:'ولاد',az:'wlad',fr:'les enfants'},{ar:'الوالدين',az:'lwalidin',fr:'les deux parents'},{ar:'مولود',az:'mawlud',fr:'nouveau-né'},{ar:'ميلاد',az:'milad',fr:'naissance'}],
    note:"Tu la lis déjà sur les panneaux routiers : <b>Oulad</b> Teima, <b>Oulad</b> Berhil, <b>Oulad</b> Ziane — « les fils de ». Des dizaines de villes marocaines portent le nom de la tribu fondatrice." },
  { r:'ع د د', pr:'3-d-d', idee:"compter, nombre",
    mots:[{ar:'عدد',az:'3adad',fr:'nombre'},{ar:'عداد',az:'3eddad',fr:'compteur'},{ar:'تعداد',az:'ta3dad',fr:'recensement'},{ar:'متعدد',az:'muta3addid',fr:'multiple'}],
    note:"Le moule <b>fe33al</b> فعّال fabrique l'outil et le métier : <b>3eddad</b> (ce qui compte), <b>khebbaz</b> خباز (celui qui fait le pain), <b>7ellaq</b> حلاق (celui qui rase). Consonne du milieu doublée = le spécialiste de l'action." },
  { r:'خ ص ص', pr:'kh-ṣ-ṣ', idee:"être propre à quelqu’un, d’où : manquer",
    mots:[{ar:'خصني',az:'khessni',fr:'il me faut'},{ar:'خاص',az:'khass',fr:'spécial, propre à'},{ar:'خصوصي',az:'khususi',fr:'privé'},{ar:'تخصص',az:'takhassus',fr:'spécialisation'}],
    note:"Ta <b>double spécialisation</b> se dirait <i>takhassus muzdawij</i> تخصص مزدوج. La même racine donne « il me manque » : ce qui m'est propre et que je n'ai pas encore." },
  { r:'غ ل و', pr:'gh-l-w', idee:"être cher, aller trop loin",
    mots:[{ar:'غالي',az:'ghali',fr:'cher (prix) / cher (affection)'},{ar:'غلاء',az:'ghala2',fr:'la vie chère'},{ar:'مغالاة',az:'mughalat',fr:'exagération'}],
    note:"Comme le français : « c'est <b>cher</b> » et « mon <b>cher</b> ami » sont le même mot. <i>Ghali 3liya</i> غالي عليا = « il m'est précieux ». Le prix et l'attachement se disent pareil dans les deux langues, séparément." },
  { r:'ن ق ص', pr:'n-q-ṣ', idee:"diminuer, être incomplet",
    mots:[{ar:'نقص',az:'naqes',fr:'diminue / il manque'},{ar:'ناقص',az:'naqis',fr:'incomplet'},{ar:'نقصان',az:'nuqsan',fr:'déficit, manque'},{ar:'انتقاص',az:'intiqas',fr:'dépréciation'}],
    note:"Au souk, <i>naqes shwiya</i> = « diminue un peu ». En finance arabe, <b>nuqsan</b> نقصان est le déficit, l'opposé de <b>ziyada</b> زيادة (l'augmentation)." },
  { r:'س ه ل', pr:'s-h-l', idee:"être facile — et plat",
    mots:[{ar:'سهل',az:'sahl',fr:'facile'},{ar:'الله يسهل',az:'llah ysehhel',fr:'que Dieu facilite'},{ar:'تسهيل',az:'tashil',fr:'facilitation'},{ar:'سهل',az:'sahl',fr:'une plaine'}],
    note:"Le même mot dit « facile » et « plaine ». L'image de départ est le terrain plat qu'on traverse sans effort — et son contraire est <b>wa3r</b> وعر, l'escarpé, qui a donné l'argot <i>wa3ra</i>." },
  { r:'ل ق ي', pr:'l-q-y', idee:"trouver, rencontrer",
    mots:[{ar:'لقا',az:'lqa',fr:'il a trouvé'},{ar:'تلاقى',az:'tlaqa',fr:'se rencontrer'},{ar:'لقاء',az:'liqa2',fr:'rencontre, entretien'},{ar:'ملتقى',az:'multaqa',fr:'carrefour, forum'}],
    note:"Un entretien d'embauche est un <b>liqa2</b> لقاء. Et le <b>t-</b> de <i>tlaqa</i> marque la réciprocité : trouver → se trouver l'un l'autre. Même préfixe dans <b>t3allem</b> (apprendre = faire entrer en soi)." },
  { r:'د ق ق', pr:'d-q-q', idee:"être fin, précis, menu",
    mots:[{ar:'دقيقة',az:'daqiqa',fr:'minute'},{ar:'دقيق',az:'daqiq',fr:'précis, minutieux'},{ar:'دقيق',az:'daqiq',fr:'la farine'},{ar:'تدقيق',az:'tadqiq',fr:'audit, vérification'}],
    note:"<b>tadqiq</b> تدقيق, c'est <i>l'audit</i> — le métier que tu as pratiqué à la Caisse des Dépôts. Littéralement « le fait de rendre minutieux ». Et la minute est « la fine » : l'heure découpée menu, comme la farine." },
  { r:'س ي ر', pr:'s-y-r', idee:"aller, circuler, parcourir",
    mots:[{ar:'سير',az:'sir',fr:'vas-y'},{ar:'سيارة',az:'sayyara',fr:'voiture'},{ar:'مسيرة',az:'masira',fr:'marche, parcours'},{ar:'سيرة ذاتية',az:'sira dhatiya',fr:'curriculum vitae'}],
    note:"Ton <b>CV</b> s'appelle en arabe <i>sira dhatiya</i> سيرة ذاتية — « le parcours personnel ». Exactement la métaphore du latin <i>curriculum vitae</i>, « la course de la vie ». Et la biographie du Prophète s'appelle <b>la Sira</b>, le même mot." },
  { r:'أ خ ر', pr:'2-kh-r', idee:"être dernier, venir après",
    mots:[{ar:'آخر',az:'akhir',fr:'dernier'},{ar:'الآخرة',az:'al-akhira',fr:'l’au-delà'},{ar:'متأخر',az:'muta2akhir',fr:'en retard'},{ar:'أخيرا',az:'akhiran',fr:'enfin'}],
    note:"⚠︎ Piège de lecture : <b>آخِر</b> <i>akhir</i> (dernier) et <b>آخَر</b> <i>akhar</i> (autre) s'écrivent presque pareil. Seule la voyelle change, et la darija ne l'écrit pas. Le contexte tranche." },
  { r:'ث م ن', pr:'th-m-n', idee:"prix, valeur",
    mots:[{ar:'ثمن',az:'taman',fr:'prix'},{ar:'ثمين',az:'tamin',fr:'précieux'},{ar:'تثمين',az:'tathmin',fr:'valorisation'}],
    note:"<b>tathmin</b> تثمين est le mot des rapports financiers arabes pour <i>valorisation</i>. Et le ث se prononce <b>t</b> en darija : <i>taman</i>, pas <i>thaman</i>.<br>Les mêmes consonnes servent à ثمانية <i>tmanya</i> (huit), mais les lexicographes y voient deux racines homonymes, sans lien de sens établi — je ne te vends pas le rapprochement." },
  { r:'و ع ر', pr:'w-3-r', idee:"être rude, escarpé",
    mots:[{ar:'وعر',az:'wa3r',fr:'terrain accidenté'},{ar:'وعرة',az:'wa3ra',fr:'dingue, impressionnant (argot)'},{ar:'وعورة',az:'wu3ura',fr:'rugosité, difficulté'}],
    note:"Famille courte, glissement de sens spectaculaire : d'un terrain difficile à un compliment de jeunes. Le français fait le même tour — « c'est <b>monstrueux</b> », « ça <b>déchire</b> », « c'est <b>fou</b> ». La force dit l'admiration." },
  { r:'ج ي أ', pr:'j-y-2', idee:"venir",
    mots:[{ar:'جا',az:'ja',fr:'il est venu'},{ar:'جاي',az:'jay',fr:'venant → j’arrive'},{ar:'أجي',az:'aji',fr:'viens'},{ar:'مجيء',az:'maji2',fr:'la venue'}],
    note:"<b>jay</b> complète le trio des participes du quotidien : <b>kayn</b> (étant → il y a), <b>ghadi</b> (allant → futur), <b>jay</b> (venant → j'arrive). Trois mots qui disent l'action sans conjuguer." },
  { r:'ش ب ع', pr:'sh-b-3', idee:"être rassasié, saturé",
    mots:[{ar:'شبعت',az:'shbe3t',fr:'je suis rassasié'},{ar:'شبعان',az:'shab3an',fr:'rassasié'},{ar:'إشباع',az:'ishba3',fr:'saturation'}],
    note:"<b>ishba3</b> إشباع est le mot arabe pour la <i>saturation</i> d'un marché. Le moule <b>fe3lan</b> فعلان de <i>shab3an</i> dit l'état passager : <b>jo3an</b> جوعان (affamé), <b>3atshan</b> عطشان (assoiffé), <b>farhan</b> فرحان (joyeux)." },
  { r:'م ش ي', pr:'m-sh-y', idee:"marcher, aller",
    mots:[{ar:'مشى',az:'msha',fr:'il est allé'},{ar:'كنمشي',az:'kanmshi',fr:'je vais'},{ar:'نمشيو',az:'nemshiw',fr:'on y va'},{ar:'مشي',az:'mshi',fr:'le fait de marcher'}],
    note:"⚠︎ Deux <b>mashi</b> différents, et c'est une vraie source d'erreur. <b>ماشي</b> « allant » vient de cette racine ; <b>ماشي</b> « ce n'est pas » vient de <i>ma</i> + <i>shi</i> (pas une chose). Même son, deux origines. Le contexte seul les sépare." },
  { r:'ع ي ط', pr:'3-y-T', idee:"crier, appeler",
    mots:[{ar:'عيط',az:'3ayeT',fr:'appelle'},{ar:'عياط',az:'3yaT',fr:'cris, pleurs'},{ar:'العيطة',az:'l-3ayta',fr:'l’aïta, chant populaire marocain'}],
    note:"L'<b>aïta</b> العيطة — littéralement « l'appel » — est un genre musical marocain, le chant des plaines, porté par les cheikhates. Le mot que tu emploies pour « appelle-moi » est le nom d'un répertoire entier." },
  { r:'ر أ س', pr:'r-2-s', idee:"tête",
    mots:[{ar:'راس',az:'ras',fr:'tête / soi-même'},{ar:'رئيس',az:'ra2is',fr:'président'},{ar:'رأسمال',az:'ra2smal',fr:'capital (tête-de-bien)'}],
    pont:"<b>ra2s mal</b> رأس مال = « la tête du bien » = le capital. Le français dit pareil : <i>capital</i> vient de <i>caput</i>, la tête." }
];

/* ---------- 3. L'ARABE QUE TU PARLES DÉJÀ ----------
   Des centaines de mots français viennent de l'arabe. C'est le
   stock gratuit : rien à apprendre, juste à reconnaître. */
window.ATELIER.emprunts = [
  { fr:'café',     ar:'قهوة',   az:'qahwa',   via:'turc kahve, italien caffè' },
  { fr:'sucre',    ar:'سكر',    az:'sukkar',  via:'italien zucchero ; venu du sanskrit' },
  { fr:'coton',    ar:'قطن',    az:'qoTn',    via:'direct' },
  { fr:'orange',   ar:'نارنج',  az:'naranj',  via:'persan, puis italien arancia' },
  { fr:'sirop',    ar:'شراب',   az:'sharab',  via:'latin médiéval ; même mot que sorbet' },
  { fr:'alcool',   ar:'الكحل',  az:'al-ko7l', via:'« le khôl », la poudre très fine, puis l’esprit distillé' },
  { fr:'algèbre',  ar:'الجبر',  az:'al-jabr', via:'le titre du traité d’al-Khwārizmī' },
  { fr:'chiffre et zéro', ar:'صفر', az:'sifr', via:'« le vide » ; un seul mot arabe a donné les deux' },
  { fr:'hasard',   ar:'الزهر',  az:'az-zahr', via:'le dé à jouer' },
  { fr:'magasin',  ar:'مخزن',   az:'makhzan', via:'« l’entrepôt » ; au Maroc, le Makhzen désigne aussi l’État' },
  { fr:'douane',   ar:'ديوان',  az:'diwan',   via:'le registre, le bureau ; a aussi donné divan' },
  { fr:'amiral',   ar:'أمير',   az:'amir',    via:'amīr al-baḥr, « commandant de la mer »' },
  { fr:'gazelle',  ar:'غزال',   az:'ghazal',  via:'direct' },
  { fr:'matelas',  ar:'مطرح',   az:'maTra7',  via:'« ce qu’on jette à terre »' },
  { fr:'jupe',     ar:'جبة',    az:'jubba',   via:'italien giubba ; a aussi donné jupon' },
  { fr:'échec et mat', ar:'شاه مات', az:'shah mat', via:'persan shāh (roi) ; pour « mat », l’arabe māta (mourir) et le persan māt (stupéfait) sont tous deux proposés' },
  { fr:'mesquin',  ar:'مسكين',  az:'meskin',  via:'italien meschino' },
  { fr:'toubib',   ar:'طبيب',   az:'Tbib',    via:'argot militaire d’Algérie' },
  { fr:'bled',     ar:'بلاد',   az:'blad',    via:'« le pays »' },
  { fr:'flouze',   ar:'فلوس',   az:'flus',    via:'« l’argent » ; pluriel de fels, une petite monnaie' }
];

/* index : une expression a-t-elle une décomposition ? */
/* Recherche tolérante : les mêmes expressions s'écrivent avec des
   espaces, une ponctuation ou une casse différentes selon le fichier
   (MOTS, BLOCS, QUOT). On cherche la clé exacte, puis une clé
   normalisée, puis le script arabe. */
window.ATELIER.norm = function (s) {
  return (s || '').toLowerCase().replace(/[.…?!,]/g, '').replace(/\s*\/\s*/g, ' / ').replace(/\s+/g, ' ').trim();
};
window.ATELIER._idx = null;
window.ATELIER.find = function (az, ar) {
  const D = window.ATELIER.decomp;
  if (az && D[az]) return D[az];
  if (!window.ATELIER._idx) {
    const ix = { az: {}, ar: {} };
    for (const k in D) {
      ix.az[window.ATELIER.norm(k)] = D[k];
      const pieces = D[k].m.map(p => p.ar).join(' ');
      if (pieces) ix.ar[pieces.replace(/[ـ\s]/g, '')] = D[k];
    }
    window.ATELIER._idx = ix;
  }
  const ix = window.ATELIER._idx;
  const n = window.ATELIER.norm(az);
  if (ix.az[n]) return ix.az[n];
  /* « ah / iyeh » dans MOTS, « iyeh » dans l'Atelier : on tente chaque variante */
  for (const part of n.split(' / ')) if (ix.az[part.trim()]) return ix.az[part.trim()];
  if (ar) { const a = ar.replace(/[ـ\s]/g, ''); if (ix.ar[a]) return ix.ar[a]; }
  return null;
};
window.ATELIER.a = function (az, ar) { return !!window.ATELIER.find(az, ar); };
