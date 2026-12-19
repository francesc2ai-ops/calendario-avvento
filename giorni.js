// ===============================================
//  PERSONALIZZA QUI IL CALENDARIO
// ===============================================
// nome:  come compare nel titolo
// foto:  metti l'immagine nella cartella "foto" e scrivi il nome del file
//        (es. "foto/mare.jpg"), oppure lascia "" per nessuna foto
// portatore: "Nome" sceglie quale personaggio porta il biglietto
// tutti: true  fa portare il biglietto da tutti e quattro i personaggi insieme
// effetto: "fuoco" fa partire un fuoco pieno di cuori prima del biglietto
// effetto: "pioggia" + simboli: [...] fa piovere quei simboli quando si apre il biglietto
// MODALITA_PROVA: metti true per aprire tutte le caselle e controllare i testi

const NOME = "Polla";
const MODALITA_PROVA = false;

// Giorni con il messaggio pronto. Le caselle che non sono in questa lista restano
// chiuse anche quando arriva il loro giorno (gli elfi ci stanno ancora lavorando).
const GIORNI_PRONTI = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20];

// Giorni in cui "è venuta una grande nevicata": il calendario è coperto di neve
// e bisogna spazzarla via col dito prima di poter aprire le caselle.
const GIORNI_NEVICATA = [2];

// Giorni in cui i personaggi hanno freddo: bisogna accendere il fuoco strofinando
// il dito sulla legna prima di poter aprire le caselle.
const GIORNI_FREDDO = [12];

// Giorni in cui si prepara la festa di laurea: bisogna portare gli oggetti sul tavolo
// (trascinandoli o toccandoli) prima di poter aprire le caselle.
const GIORNI_LAUREA = [14];

// Giorno della laurea: tutto il calendario si veste a festa (tocchi, festoni, coriandoli).
const GIORNI_TEMA_LAUREA = [15];

// Giorni in cui c'è da pulire dopo la festa: bisogna buttare tutto nel cestino
// (trascinando o toccando gli oggetti) prima di poter aprire le caselle.
const GIORNI_PULIZIE = [16];

// Giorni del "giallo": qualcuno ha rubato un pacco. Bisogna interrogare i personaggi,
// raccogliere gli indizi e accusare il colpevole prima di poter aprire le caselle.
const GIORNI_GIALLO = [19];

// I personaggi: ogni giorno uno di loro porta il messaggio.
// Cambia pure i nomi e le frasi che dicono quando li tocchi.
const PERSONAGGI = [
  { nome: "Polla",       disegno: "toro",   frase: "Muuu! Oggi niente cornate, solo coccole." },
  { nome: "Mc Chicken",  disegno: "drago",  frase: "Sputo fuoco solo per scaldarti le mani!" },
  { nome: "Shake Shack", disegno: "squalo", frase: "Ho tanti denti, ma mordo solo i biscotti di Natale." },
  { nome: "Polpetta",    disegno: "gatto",  frase: "Miao… apri la casella, dai!",
    // Polpetta adora essere schiacciata: ogni tocco una frase diversa e un cuore 💖
    frasi: [
      "Ihihi, schiacciami ancora! 💖",
      "Adoro le tue coccole, sono morbidissima!",
      "Più mi schiacci più ti voglio bene 🥰",
      "Squish! Ancora, ancora!",
      "Sei la mia umana preferita, Polla!",
      "Prrrr… faccio le fusa solo per te",
      "Un altro? Mi fai sciogliere come la neve ❄️",
      "Sono una polpetta felice quando ci sei tu 💕",
    ] },
];

const GIORNI = [
  { giorno: 1,  titolo: "Si comincia!",        messaggio: "24 giorni, 24 sorpresine per arrivare a Natale. Iniziano con un grosso bacino. Ci vediamo domaniiiii", foto: "" },
  { giorno: 2,  titolo: "Buongiorno",          messaggio: "Purtroppo non sarà come il calendario dei salamini, ma troverai delle belle sorprese", foto: "" },
  { giorno: 3,  titolo: "Merenda speciale",    messaggio: "🎟️ Buono valido per: una merenda speciale insieme, con Coca-Cola alla cannella! Data da scegliere insieme.", foto: "" },
  { giorno: 4,  titolo: "Un grande abbraccio", messaggio: "Oggi ti mando un grande caldo abbraccio 💖", foto: "", effetto: "fuoco" },
  { giorno: 5,  titolo: "Buono",               messaggio: "🎟️ Buono valido per: un'aletta croccante del McDonald's 🍗 Da riscattare quando vuoi!", foto: "" },
  { giorno: 6,  titolo: "Per il nonno",        messaggio: "Oggi Polla, Mc Chicken, Shake Shack e Polpetta ti portano tanta positività e tante cose belle per il tuo nonno 🍀💖 Un abbraccio grande a lui!", foto: "", tutti: true },
  { giorno: 7,  titolo: "Sorpresa in arrivo",  messaggio: "Oggi alle 14:00 riceverai su WhatsApp una sorpresa con un simpatico ricordo 📱💌 Tieni d'occhio il telefono!", foto: "" },
  { giorno: 8,  titolo: "Principessa 👑",      messaggio: "Ricordati sempre che sei una principessa: oggi, domani e tutti i giorni. La mia principessa 👑💖", foto: "" },
  { giorno: 9,  titolo: "Buona fortuna 🍀",    messaggio: "Oggi ti mando tanta fortuna e tanta forza per affrontare questa giornata con i migliori auspici. Spacca tutto, io faccio il tifo per te! 💖🍀", foto: "", effetto: "pioggia", simboli: ["💖","🍀"] },
  { giorno: 10, titolo: "Cioccolatino svizzero", messaggio: "Oggi per te c'è un cioccolatino svizzero 🍫🇨🇭 Te lo porterà Fra di persona! 💖", foto: "" },
  { giorno: 11, titolo: "Foto sorpresa 📸",    messaggio: "Oggi alle 13:00 riceverai una foto sorpresa 📸💖 Tieni d'occhio il telefono!", foto: "" },
  { giorno: 12, titolo: "Un bacio caldo 🔥",   messaggio: "Dopo tutto questo freddo ci vuole qualcosa che scaldi davvero: un bacio caldo caldo, tutto per te 💋🔥", foto: "", effetto: "pioggia", simboli: ["🔥","🔥","🔥","💋"] },
  { giorno: 13, titolo: "Buono",               messaggio: "🎟️ Buono valido per: un McFlurry 🍦 Da riscattare quando vuoi!", foto: "" },
  { giorno: 14, titolo: "Da montare insieme 🛠️", messaggio: "Il regalo di oggi è un mobile per la mia cameretta… da montare insieme! 🛠️💖 Prepara il cacciavite, io porto le coccole.", foto: "" },
  { giorno: 15, titolo: "Auguri Dottoressa! 🎓", messaggio: "Da parte di tutti, tantissimi auguri! Non c'è nessun pensierino che possa uguagliare il riconoscimento che otterrai oggi, dopo tutto il sacrificio e gli sforzi che hai fatto. Tantissimi auguri e complimenti, Dottoressa! 🎓💖", foto: "", tutti: true, effetto: "laurea" },
  { giorno: 16, titolo: "Sorpresa! 🤗",        messaggio: "Grazie per l'aiuto con le pulizie! E ora la sorpresa: tantissimi complimenti e abbracci per te, Dottoressa. Sei stata bravissima e siamo tutti fierissimi di te! 🤗💖🎓", foto: "", tutti: true, effetto: "pioggia", simboli: ["🤗","💖","👏","🎓","💕"] },
  { giorno: 17, titolo: "Buono",               messaggio: "🎟️ Buono valido per: una colazione insieme ☕🥐 Data da scegliere insieme!", foto: "" },
  { giorno: 18, titolo: "Un bacio grande 💋",  messaggio: "Oggi per te c'è un bacio grande grande, tutto per te 💋💖", foto: "", effetto: "pioggia", simboli: ["💋","💖","💋"] },
  { giorno: 19, titolo: "Caso risolto! 🕵️‍♀️",  messaggio: "Brava detective! Ecco cosa c'era nel pacco rubato: 🎟️ Buono valido per: un McFlurry 🍦 (Mc Chicken giura che non lo assaggerà… forse).", foto: "", portatore: "Mc Chicken", effetto: "pioggia", simboli: ["🍦","🕵️‍♀️","💖","🔎"] },
  { giorno: 20, titolo: "Un abbraccio caldo 🤗", messaggio: "Oggi per te c'è un abbraccio caldo caldo, di quelli lunghi che scaldano il cuore 🤗💖", foto: "", effetto: "pioggia", simboli: ["🤗","💖","🔥"] },
  { giorno: 21, titolo: "Solstizio",           messaggio: "Da oggi le giornate si allungano. Più luce, più tempo insieme.", foto: "" },
  { giorno: 22, titolo: "Quasi",               messaggio: "Mancano 2 giorni alla Vigilia! Prepara il pigiama natalizio.", foto: "" },
  { giorno: 23, titolo: "Domani…",             messaggio: "Domani è la Vigilia. Stasera però un abbraccio extra-lungo te lo meriti già.", foto: "" },
  { giorno: 24, titolo: "Buona Vigilia ❤️",    messaggio: "Ce l'hai fatta! Ultima casella, ultimo messaggio: ti amo. Il regalo vero però è sotto l'albero…", foto: "" },
];
