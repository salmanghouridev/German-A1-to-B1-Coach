// Exam Data Bank for German TELC B1 Trainer
export interface ReadingQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface VocabularyWord {
  word: string;
  translation: string;
  urduTranslation: string;
  example: string;
}

export interface ReadingTask {
  title: string;
  text: string;
  questions: ReadingQuestion[];
  vocabulary: VocabularyWord[];
  grammarExplanation: {
    rule: string;
    description: string;
    urduHint: string;
    example: string;
  };
}

export interface WritingTask {
  type: "formal" | "informal";
  recipient: string;
  prompt: string;
  leitpunkte: string[];
  modelAnswer: string;
  reusablePhrases: string[];
  commonMistakes: string[];
}

export interface ListeningTask {
  type: "Gespräch" | "Ansage" | "Radiosendung" | "Nachricht";
  title: string;
  script: string;
  questions: {
    question: string;
    options: string[];
    correctIndex: number;
  }[];
  vocabulary: VocabularyWord[];
}

export interface SpeakingTask {
  part1: {
    prompt: string;
    starters: string[];
    model: string;
  };
  part2: {
    prompt: string;
    imageDescription: string;
    starters: string[];
    model: string;
  };
  part3: {
    prompt: string;
    partnerResponses: {
      trigger: string; // user intent match
      reply: string;
      intent: string;
    }[];
    starters: string[];
    model: string;
  };
}

export interface TopicData {
  reading: ReadingTask;
  writing: WritingTask;
  listening: ListeningTask;
  speaking: SpeakingTask;
  generalVocab: VocabularyWord[];
  connectors: {
    word: string;
    meaning: string;
    urduMeaning: string;
    rule: string;
    example: string;
  }[];
  grammarFocus: {
    title: string;
    explanation: string;
    urduExplanation: string;
    examples: string[];
  };
}

export const EXAM_DATA: Record<string, TopicData> = {
  Wohnen: {
    reading: {
      title: "Die neue Wohnung im Stadtzentrum",
      text: "Hallo! Ich heiße Sarah und ich bin vor zwei Wochen in eine neue Wohnung in Frankfurt gezogen. Früher habe ich in einem kleinen Dorf gewohnt, aber mein Arbeitsweg war einfach zu lang. Jetzt brauche ich nur noch zehn Minuten mit der U-Bahn zur Arbeit. Meine neue Wohnung hat drei Zimmer, eine moderne Küche und einen kleinen Balkon. Sie liegt im dritten Stock eines Altbaus. Die Nachbarn sind sehr freundlich, besonders die Familie im Erdgeschoss, die mir beim Umzug geholfen hat. Die Miete ist leider ziemlich hoch, weshalb ich mir einen Mitbewohner suche. Ich möchte ein Zimmer untervermieten, um Kosten zu sparen. Nächsten Samstag veranstalte ich eine kleine Einweihungsparty. Ich habe schon alle meine Freunde und auch die neuen Nachbarn eingeladen. Wir werden zusammen kochen und Musik hören. Ich hoffe, dass das Wetter schön wird, damit wir auch auf dem Balkon sitzen können. Ich fühle mich hier schon sehr wohl, obwohl es nachts manchmal etwas laut ist, weil die U-Bahn direkt in der Nähe vorbeifährt.",
      questions: [
        {
          question: "Warum ist Sarah umgezogen?",
          options: [
            "Weil ihre alte Wohnung zu teuer war.",
            "Weil ihr Arbeitsweg auf dem Land zu lang war.",
            "Weil sie Frankfurt nicht mochte."
          ],
          correctIndex: 1,
          explanation: "Sarah schreibt: 'Früher habe ich in einem kleinen Dorf gewohnt, aber mein Arbeitsweg war einfach zu lang.'"
        },
        {
          question: "Wo befindet sich Sarahs neue Wohnung?",
          options: [
            "Im Erdgeschoss.",
            "Im dritten Stock eines Altbaus.",
            "Direkt im Bahnhof."
          ],
          correctIndex: 1,
          explanation: "Im Text steht: 'Sie liegt im dritten Stock eines Altbaus.'"
        },
        {
          question: "Was plant Sarah für das nächste Wochenende?",
          options: [
            "Sie sucht eine neue Wohnung.",
            "Sie organisiert eine Einweihungsparty.",
            "Sie zieht wieder aufs Land."
          ],
          correctIndex: 1,
          explanation: "Sie schreibt: 'Nächsten Samstag veranstalte ich eine kleine Einweihungsparty.'"
        },
        {
          question: "Warum sucht Sarah einen Mitbewohner?",
          options: [
            "Weil die Miete sehr teuer ist.",
            "Weil sie nicht alleine wohnen möchte.",
            "Weil sie Hilfe beim Putzen braucht."
          ],
          correctIndex: 0,
          explanation: "Der Text sagt: 'Die Miete ist leider ziemlich hoch, weshalb ich mir einen Mitbewohner suche.'"
        },
        {
          question: "Was stört Sarah an der neuen Wohnung?",
          options: [
            "Die unfreundlichen Nachbarn.",
            "Der Lärm der U-Bahn in der Nacht.",
            "Dass es keinen Balkon gibt."
          ],
          correctIndex: 1,
          explanation: "Sie schreibt: '...obwohl es nachts manchmal etwas laut ist, weil die U-Bahn direkt in der Nähe vorbeifährt.'"
        }
      ],
      vocabulary: [
        { word: "umziehen (ist umgezogen)", translation: "to move (house)", urduTranslation: "گھر بدلنا", example: "Ich bin letzte Woche umgezogen." },
        { word: "der Arbeitsweg, -e", translation: "commute", urduTranslation: "کام پر جانے کا راستہ", example: "Mein Arbeitsweg dauert 30 Minuten." },
        { word: "der Altbau, -ten", translation: "old building", urduTranslation: "پرانی طرز کی عمارت", example: "Altbauten haben hohe Decken." },
        { word: "die Einweihungsparty, -s", translation: "housewarming party", urduTranslation: "نئے گھر کی دعوت", example: "Kommst du zu meiner Einweihungsparty?" },
        { word: "untervermieten", translation: "to sublet", urduTranslation: "آگے کرایے پر دینا", example: "Ich möchte ein Zimmer untervermieten." },
        { word: "die Miete, -n", translation: "rent", urduTranslation: "کرایہ", example: "Die Miete ist am Ersten fällig." },
        { word: "der Mitbewohner, -", translation: "flatmate", urduTranslation: "ساتھ رہنے والا", example: "Mein Mitbewohner ist sehr nett." },
        { word: "der Umzug, ⸚e", translation: "relocation / move", urduTranslation: "نئے گھر منتقلی", example: "Der Umzug war anstrengend." },
        { word: "sich wohlfühlen", translation: "to feel comfortable", urduTranslation: "اچھا محسوس کرنا / مطمئن ہونا", example: "Ich fühle mich in der Stadt wohl." },
        { word: "einladen (lädt ein)", translation: "to invite", urduTranslation: "دعوت دینا", example: "Er lädt uns zum Abendessen ein." }
      ],
      grammarExplanation: {
        rule: "Nebensatz mit 'weshalb' (Relative Adverbs)",
        description: "The connector 'weshalb' (which is why / therefore) introduces a subordinating clause. It explains a logical consequence. In subordinating clauses, the conjugated verb goes to the very end of the clause.",
        urduHint: "جب ہم 'weshalb' استعمال کرتے ہیں تو جملے کا ورب بالکل آخر میں چلا جاتا ہے۔ یہ کسی عمل کا نتیجہ ظاہر کرتا ہے۔",
        example: "Die Miete ist ziemlich hoch, weshalb ich mir einen Mitbewohner suche."
      }
    },
    writing: {
      type: "informal",
      recipient: "einen Freund (Marcus)",
      prompt: "Du bist vor Kurzem in eine neue Wohnung eingezogen. Schreibe eine E-Mail an deinen Freund Marcus, um ihm davon zu berichten.",
      leitpunkte: [
        "Beschreibe deine neue Wohnung.",
        "Erkläre, warum du umgezogen bist.",
        "Lade Marcus zu einem Besuch oder einer Einweihungsparty ein.",
        "Frage Marcus nach seiner Hilfe beim Aufbau von Möbeln."
      ],
      modelAnswer: "Lieber Marcus,\n\nwie geht es dir? Ich hoffe, alles ist gut bei dir. Ich schreibe dir, weil ich endlich in meine neue Wohnung umgezogen bin! Sie liegt mitten in der Stadt und gefällt mir super. Sie hat zwei helle Zimmer, einen Balkon und eine Küche.\n\nIch bin umgezogen, weil meine alte Wohnung einfach zu weit von meiner Arbeit entfernt war. Jetzt brauche ich nur noch zehn Minuten mit dem Bus.\n\nNächsten Samstag feiere ich eine kleine Einweihungsparty. Du musst unbedingt kommen!\n\nÜbrigens, hättest du vielleicht Zeit, mir am Freitag beim Aufbauen meines Kleiderschranks zu helfen? Das wäre fantastisch.\n\nSchreib mir bald!\n\nViele Grüße\nDein Salman",
      reusablePhrases: [
        "Ich schreibe dir, weil ich endlich umgezogen bin.",
        "Die neue Wohnung gefällt mir super.",
        "Du musst unbedingt vorbeikommen!",
        "Hättest du Zeit, mir bei ... zu helfen?",
        "Schreib mir bald, ob du kommen kannst."
      ],
      commonMistakes: [
        "Incorrect verb placement in subordinate clause (e.g. *Ich bin umgezogen, weil meine Wohnung war zu klein.* instead of *...zu klein war.*)",
        "Missing capitalization of informal pronouns like 'du', 'dir', 'dein' in letters (though allowed lowercase in modern German, TELC examiners highly appreciate capitalization like 'Du', 'Dir' to show polite distance/focus).",
        "Forgetting to cover one of the 4 Leitpunkte completely. Every single point must be addressed to get a full 5/5 on content."
      ]
    },
    listening: {
      type: "Gespräch",
      title: "Telefongespräch mit dem Vermieter",
      script: "A: Guten Tag, Herr Müller. Hier spricht Salman Ghori. Ich rufe wegen Ihrer Anzeige für die 2-Zimmer-Wohnung an. Ist sie noch frei?\nB: Guten Tag, Herr Ghori. Ja, die Wohnung ist noch zu haben. Sie liegt im zweiten Stock und ist sehr ruhig.\nA: Das klingt wunderbar! Wie hoch ist die Warmmiete, und ab wann kann man einziehen?\nB: Die Kaltmiete beträgt 600 Euro, und die Nebenkosten sind 150 Euro. Die Warmmiete ist also 750 Euro im Monat. Einzug ist ab dem ersten Juli möglich.\nA: Super, das passt mir gut. Kann ich die Wohnung besichtigen?\nB: Ja, natürlich. Am kommenden Donnerstag um 18:00 Uhr passt es mir. Passt Ihnen das auch?\nA: Ja, das ist perfekt. Könnten Sie mir bitte noch die genaue Adresse per SMS schicken?\nB: Gerne. Ich schicke sie Ihnen gleich. Bringen Sie bitte zur Besichtigung Ihre Gehaltsnachweise der letzten drei Monate mit.\nA: Mache ich. Vielen Dank und bis Donnerstag!",
      questions: [
        {
          question: "Ist die Wohnung noch frei?",
          options: ["Nein, sie ist schon vermietet.", "Ja, sie ist noch zu haben.", "Ja, aber nur für Studenten."],
          correctIndex: 1
        },
        {
          question: "Wie hoch ist die Warmmiete?",
          options: ["600 Euro", "150 Euro", "750 Euro"],
          correctIndex: 2
        },
        {
          question: "Wann findet die Besichtigung statt?",
          options: ["Am Donnerstag um 18:00 Uhr.", "Am Dienstag um 18:00 Uhr.", "Am Donnerstag um 15:00 Uhr."],
          correctIndex: 0
        },
        {
          question: "Was soll der Anrufer zur Besichtigung mitbringen?",
          options: ["Seinen Reisepass.", "Gehaltsnachweise der letzten 3 Monate.", "Eine Kaution in bar."],
          correctIndex: 1
        }
      ],
      vocabulary: [
        { word: "die Anzeige, -n", translation: "advertisement", urduTranslation: "اشتہار", example: "Ich habe die Anzeige im Internet gelesen." },
        { word: "die Warmmiete, -n", translation: "warm rent (includes heating/utilities)", urduTranslation: "کل کرایہ (بشمول یوٹیلٹیز)", example: "Die Warmmiete is inklusive Heizung." },
        { word: "die Nebenkosten (Pl.)", translation: "utility/maintenance costs", urduTranslation: "اضافی اخراجات", example: "Die Nebenkosten betragen 150 Euro." },
        { word: "die Besichtigung, -en", translation: "apartment viewing", urduTranslation: "گھر دیکھنا", example: "Die Besichtigung dauert 20 Minuten." },
        { word: "der Gehaltsnachweis, -e", translation: "proof of salary / pay slip", urduTranslation: "تنخواہ کا ثبوت / رسید", example: "Der Vermieter verlangt drei Gehaltsnachweise." }
      ]
    },
    speaking: {
      part1: {
        prompt: "Stellen Sie sich vor (Name, Herkunft, Wohnort, Beruf, Hobbys, Sprachen).",
        starters: [
          "Ich heiße...",
          "Ich komme aus... und lebe jetzt in...",
          "Von Beruf bin ich...",
          "In meiner Freizeit mag ich...",
          "Ich lerne Deutsch, weil..."
        ],
        model: "Guten Tag! Ich möchte mich kurz vorstellen. Ich heiße Salman Waseem Ghori. Ich komme aus Pakistan, aber ich wohne und arbeite zurzeit in Deutschland. Ich bin Softwareentwickler von Beruf. In meiner Freizeit spiele ich gerne Cricket, lese Bücher und reise sehr gerne. Ich spreche Urdu, Englisch und jetzt lerne ich fleißig Deutsch, um die B1-Prüfung zu bestehen."
      },
      part2: {
        prompt: "Bildbeschreibung zum Thema: Wohnen im Hochhaus vs. auf dem Land.",
        imageDescription: "A modern city high-rise apartment block alongside a quiet village house with a green garden.",
        starters: [
          "Auf dem Bild sehe ich...",
          "Im Vordergrund / Hintergrund gibt es...",
          "Das Thema des Bildes ist...",
          "Ich persönlich bevorzuge...",
          "In meinem Heimatland wohnen die meisten Menschen..."
        ],
        model: "Auf dem Bild sehe ich einen interessanten Kontrast: Links steht ein hohes, modernes Wohnhaus in einer Stadt, rechts sieht man ein kleines, gemütliches Haus auf dem Land mit einem schönen Garten. Das Bild zeigt das Thema 'Wohnen'. Ich finde beide Wohnformen interessant. Ich persönlich lebe lieber in einer Wohnung in der Stadt, weil alles in der Nähe ist – Geschäfte, Cafés und mein Büro. Auf dem Land ist es zwar ruhiger und grüner, aber man braucht fast immer ein Auto."
      },
      part3: {
        prompt: "Gemeinsam eine Aufgabe planen: Ihr Freund zieht um. Planen Sie Hilfe beim Umzug am Samstag.",
        partnerResponses: [
          { trigger: "hallo", reply: "Hallo! Ja, unser Freund Thomas zieht ja am Samstag um. Wir müssen ihm helfen! Wie wollen wir das organisieren?", intent: "begrüßung" },
          { trigger: "auto", reply: "Gute Idee! Ich kann meinen Onkel fragen, ob er uns seinen kleinen Transporter leiht. Wer fährt den Wagen? Kannst du fahren?", intent: "transport" },
          { trigger: "essen", reply: "Absolut wichtig! Wenn wir schwer arbeiten, brauchen wir Pizza und Getränke. Ich kann die Pizza bestellen. Kümmerst du dich um die Getränke?", intent: "verpflegung" },
          { trigger: "möbel", reply: "Perfekt! Ich bin handwerklich ganz geschickt, ich kann beim Abbau der Schränke helfen. Bringst du Werkzeug mit?", intent: "arbeit" },
          { trigger: "zeit", reply: "Samstag um 9:00 Uhr morgens klingt perfekt. Da haben wir den ganzen Tag Zeit. Treffen wir uns direkt bei Thomas?", intent: "uhrzeit" }
        ],
        starters: [
          "Hallo! Wollen wir gemeinsam den Umzug für Thomas planen?",
          "Ich könnte ein großes Auto besorgen, und du?",
          "Wann wollen wir am Samstag anfangen?",
          "Sollen wir Werkzeug oder Essen mitbringen?",
          "Das klingt nach einem guten Plan!"
        ],
        model: "A: Hallo! Wollen wir gemeinsam den Umzug für Thomas planen?\nB: Ja, super Idee! Wann fangen wir am Samstag an?\nA: Ich denke, 9:00 Uhr morgens ist perfekt. Ich kann meinen PKW mitbringen, um Kartons zu transportieren. Kannst du vielleicht einen Transporter mieten?\nB: Ja, ich frage meinen Onkel nach seinem Transporter. Wer hilft noch beim Tragen?\nA: Ich habe schon Markus und Lisa gefragt, sie haben auch Zeit. Lisa bringt Werkzeug mit.\nB: Klasse. Ich bestelle mittags Pizza für alle. Bringst du die Getränke mit?\nA: Ja, das mache ich gerne. Dann haben wir alles! Treffen wir uns am Samstag um 9 Uhr bei Thomas.\nB: Abgemacht. Bis Samstag!"
      }
    },
    generalVocab: [
      { word: "das Einfamilienhaus, ⸚er", translation: "detached single-family house", urduTranslation: "اکیلے خاندان کا گھر", example: "Wir wohnen in einem gemütlichen Einfamilienhaus." },
      { word: "der Mietvertrag, ⸚e", translation: "rental contract", urduTranslation: "کرایہ نامہ / معاہدہ", example: "Ich habe den Mietvertrag gestern unterschrieben." },
      { word: "die Kaution, -en", translation: "deposit", urduTranslation: "ضمانتی رقم", example: "Die Kaution beträgt drei Monatsmieten." },
      { word: "der Hausmeister, -", translation: "caretaker / janitor", urduTranslation: "مکان کی دیکھ بھال کرنے والا", example: "Der Hausmeister repariert die Heizung." },
      { word: "die Nebenkosten (Pl.)", translation: "utilities", urduTranslation: "اضافی بل", example: "Strom ist nicht in den Nebenkosten enthalten." },
      { word: "möbliert", translation: "furnished", urduTranslation: "فرنیچر کے ساتھ", example: "Ich suche ein möbliertes Zimmer." },
      { word: "die Wohngemeinschaft, -en (WG)", translation: "shared flat", urduTranslation: "مشترکہ رہائش", example: "Viele Studenten wohnen in einer WG." },
      { word: "der Balkon, -s", translation: "balcony", urduTranslation: "بالکونی", example: "Im Sommer sitze ich gerne auf dem Balkon." },
      { word: "hell", translation: "bright / luminous", urduTranslation: "روشن", example: "Die Wohnung hat große Fenster und ist sehr hell." },
      { word: "renovieren (hat renoviert)", translation: "to renovate / redecorate", urduTranslation: "مرمت کرنا / سجانا", example: "Wir müssen das Badezimmer renovieren." }
    ],
    connectors: [
      { word: "obwohl", meaning: "although", urduMeaning: "اگرچہ / باوجود اس کے کہ", rule: "Subordinating connector (verb goes to the end). Indicates concession.", example: "Ich miete die Wohnung, obwohl sie sehr teuer ist." },
      { word: "deshalb", meaning: "therefore / that's why", urduMeaning: "اس لئے", rule: "Adverbial connector (verb comes directly after it - Position 2). Indicates cause.", example: "Die Wohnung liegt zentral, deshalb ist sie laut." },
      { word: "trotzdem", meaning: "nevertheless / anyway", urduMeaning: "پھر بھی / اس کے باوجود", rule: "Adverbial connector (verb comes directly after it - Position 2). Indicates contrast.", example: "Die Miete ist sehr hoch, trotzdem nehme ich die Wohnung." }
    ],
    grammarFocus: {
      title: "Die Nebensätze mit 'weil' und 'obwohl'",
      explanation: "Subordinating conjunctions like 'weil' (because) and 'obwohl' (although) shift the conjugated verb to the very end of the sentence. If the subordinate clause starts first, the main clause starts with the verb.",
      urduExplanation: "جب ہم 'weil' (کیونکہ) یا 'obwohl' (اگرچہ) استعمال کرتے ہیں، تو جملے کا آخری حصہ (Subordinate clause) ورب کے ساتھ ختم ہوتا ہے۔ اگر ہم جملے کا آغاز 'weil' یا 'obwohl' سے کریں، تو اگلا حصہ سیدھا ورب سے شروع ہوتا ہے۔",
      examples: [
        "Ich ziehe um, weil meine alte Wohnung zu klein ist.",
        "Obwohl die Wohnung teuer ist, gefällt sie mir sehr.",
        "Er hilft mir beim Umzug, weil er Zeit hat."
      ]
    }
  },
  Arbeit: {
    reading: {
      title: "Der neue Job im Großraumbüro",
      text: "Mein Name ist Marcus und ich arbeite seit drei Monaten als Projektmanager in einer IT-Firma in Berlin. Nach meinem Studium war ich ein Jahr auf Stellensuche, deshalb bin ich sehr froh über diese Stelle. Unser Büro ist ein modernes Großraumbüro. Das bedeutet, dass fast fünfzig Kollegen im selben Raum sitzen. Am Anfang war das sehr gewöhnungsbedürftig für mich, weil es oft ziemlich laut ist und man sich schwer konzentrieren kann. Inzwischen habe ich mich aber daran gewöhnt. Ich trage oft Kopfhörer, um ungestört zu arbeiten. Meine Aufgaben sind sehr abwechslungsreich. Ich koordiniere Termine, führe Gespräche mit Kunden und präsentiere Projektergebnisse. Meine Kollegen sind alle sehr nett und hilfsbereit. Jeden Freitag veranstalten wir ein gemeinsames Mittagessen, um das Teambuilding zu stärken. Die Arbeitszeiten sind flexibel, was mir sehr gefällt. Ich kann oft im Homeoffice arbeiten, obwohl ich den persönlichen Kontakt im Büro auch wichtig finde. Mein Gehalt ist fair, und ich habe 30 Tage Urlaub im Jahr.",
      questions: [
        {
          question: "Als was arbeitet Marcus?",
          options: ["Als Lehrer.", "Als IT-Programmierer.", "Als Projektmanager."],
          correctIndex: 2,
          explanation: "Marcus schreibt: 'ich arbeite seit drei Monaten als Projektmanager in einer IT-Firma in Berlin.'"
        },
        {
          question: "Was stört Marcus am Großraumbüro?",
          options: ["Dass es dort keine Computer gibt.", "Dass es oft laut ist und die Konzentration schwer fällt.", "Dass seine Kollegen unhöflich sind."],
          correctIndex: 1,
          explanation: "Er schreibt: '...weil es oft ziemlich laut ist und man sich schwer konzentrieren kann.'"
        },
        {
          question: "Wie löst Marcus das Problem mit dem Lärm?",
          options: ["Er geht nach Hause.", "Er trägt Kopfhörer.", "Er beschwert sich beim Chef."],
          correctIndex: 1,
          explanation: "Im Text steht: 'Ich trage oft Kopfhörer, um ungestört zu arbeiten.'"
        },
        {
          question: "Was machen die Kollegen am Freitag?",
          options: ["Sie arbeiten nicht.", "Sie essen gemeinsam zu Mittag.", "Sie machen Sport."],
          correctIndex: 1,
          explanation: "Er schreibt: 'Jeden Freitag veranstalten wir ein gemeinsames Mittagessen...'"
        },
        {
          question: "Darf Marcus von zu Hause aus arbeiten?",
          options: ["Nein, das ist verboten.", "Ja, er kann oft im Homeoffice arbeiten.", "Nur am Wochenende."],
          correctIndex: 1,
          explanation: "Er schreibt: 'Ich kann oft im Homeoffice arbeiten, obwohl ich den persönlichen Kontakt im Büro auch wichtig finde.'"
        }
      ],
      vocabulary: [
        { word: "die Stellensuche, -n", translation: "job search", urduTranslation: "ملازمت کی تلاش", example: "Nach dem Abschluss begann meine Stellensuche." },
        { word: "das Großraumbüro, -s", translation: "open-plan office", urduTranslation: "بڑا مشترکہ دفتر", example: "Im Großraumbüro ist es manchmal laut." },
        { word: "gewöhnungsbedürftig", translation: "takes getting used to", urduTranslation: "عادت ڈالنے کی ضرورت", example: "Die neue Software ist gewöhnungsbedürftig." },
        { word: "abwechslungsreich", translation: "varied / diverse", urduTranslation: "متنوع / مختلف کاموں والا", example: "Mein Job ist sehr abwechslungsreich." },
        { word: "das Gehalt, ⸚er", translation: "salary", urduTranslation: "تنخواہ", example: "Das Gehalt wird am Monatsende überwiesen." },
        { word: "ungestört", translation: "undisturbed", urduTranslation: "بغیر مداخلت کے", example: "Ich möchte ungestört arbeiten." },
        { word: "das Homeoffice, -s", translation: "working from home", urduTranslation: "گھر سے کام کرنا", example: "Heute arbeite ich im Homeoffice." },
        { word: "der Kollege, -n", translation: "colleague", urduTranslation: "دفتر کا ساتھی", example: "Meine Kollegen sind sehr nett." },
        { word: "der Urlaubstag, -e", translation: "day of leave / vacation day", urduTranslation: "چھٹی کا دن", example: "Ich habe noch fünf Urlaubstage." },
        { word: "koordinieren", translation: "to coordinate", urduTranslation: "ترتیب دینا", example: "Sie koordiniert das neue Projekt." }
      ],
      grammarExplanation: {
        rule: "Infinitivsatz mit 'um ... zu'",
        description: "The structure 'um ... zu' + infinitive express a purpose (in order to). The subject of both parts of the sentence must be identical. The 'zu' comes directly before the infinitive verb at the very end.",
        urduHint: "جب ہم 'کسی مقصد کے لئے' (in order to) کہنا چاہیں تو 'um ... zu' استعمال کرتے ہیں۔ 'zu' ہمیشہ جملے کے بالکل آخر میں موجود ورب سے پہلے آتا ہے۔",
        example: "Ich trage oft Kopfhörer, um ungestört zu arbeiten."
      }
    },
    writing: {
      type: "formal",
      recipient: "die Personalabteilung (Bewerbung)",
      prompt: "Du hast eine Anzeige für eine stelle als Bürokraft / Softwareentwickler bei einer Firma gelesen. Schreibe ein Bewerbungsschreiben (ca. 100-120 Wörter).",
      leitpunkte: [
        "Schreibe, um welche Stelle du dich bewirbst und wo du die Anzeige gesehen hast.",
        "Beschreibe deine Ausbildung und Berufserfahrung.",
        "Erkläre, warum du bei dieser Firma arbeiten möchtest.",
        "Nenne deinen frühestmöglichen Eintrittstermin."
      ],
      modelAnswer: "Sehr geehrte Damen und Herren,\n\nmit großem Interesse habe ich Ihre Anzeige auf Ihrer Webseite für die Stelle als Softwareentwickler gelesen. Ich möchte mich hiermit um diese Stelle bewerben.\n\nIch habe mein Studium der Informatik erfolgreich abgeschlossen und arbeite seit zwei Jahren in einem internationalen Team. Während dieser Zeit konnte ich viel Erfahrung in der Webentwicklung sammeln.\n\nIch möchte sehr gerne bei Ihnen arbeiten, weil Ihr Unternehmen einen hervorragenden Ruf hat und spannende Projekte anbietet.\n\nIch bin ab dem ersten September einsatzbereit. Über eine Einladung zu einem persönlichen Gespräch würde ich mich sehr freuen.\n\nMit freundlichen Grüßen\nSalman Ghori",
      reusablePhrases: [
        "Mit großem Interesse habe ich Ihre Anzeige für ... gelesen.",
        "Hiermit bewerbe ich mich um die Stelle als...",
        "Ich bringe zwei Jahre Berufserfahrung mit.",
        "Ich möchte gerne bei Ihnen arbeiten, weil...",
        "Über eine Einladung zu einem Vorstellungsgespräch würde ich mich sehr freuen."
      ],
      commonMistakes: [
        "Using informal language ('Du' or 'Liebe Grüße') for a job application. Formal letters must always use 'Sehr geehrte Damen und Herren,' and 'Mit freundlichen Grüßen'.",
        "Mixing up 'bewerben bei' (employer) and 'bewerben um' (position). E.g. *Ich bewerbe mich bei der Stelle* is wrong; it should be *Ich bewerbe mich um die Stelle bei der Firma XY*.",
        "Forgetting to capitalize the formal polite pronouns: 'Sie', 'Ihnen', 'Ihr', 'Ihre'."
      ]
    },
    listening: {
      type: "Radiosendung",
      title: "Interview über Fachkräftemangel in Deutschland",
      script: "Moderator: Guten Tag, liebe Zuhörer. Heute sprechen wir in unserer Sendung über das Thema 'Fachkräftemangel' in Deutschland. Bei mir im Studio ist Frau Dr. Becker von der Agentur für Arbeit.\nBecker: Guten Tag. Ja, das Thema ist hochaktuell. Viele deutsche Unternehmen, besonders in den Bereichen Pflege, IT und Handwerk, finden einfach keine qualifizierten Mitarbeiter mehr. Es gibt tausende offene Stellen, die monatelang unbesetzt bleiben.\nModerator: Was können Firmen tun, um dieses Problem zu lösen?\nBecker: Sie müssen flexiblere Arbeitszeiten anbieten, bessere Gehälter zahlen und vor allem Fachkräfte aus dem Ausland einladen. Auch die Ausbildung von jungen Leuten direkt im Betrieb muss gefördert werden.\nModerator: Vielen Dank, Frau Dr. Becker, für diese Einblicke. Wir machen gleich weiter mit Musik.",
      questions: [
        {
          question: "Welches Thema wird im Radio besprochen?",
          options: ["Der Fachkräftemangel in Deutschland.", "Urlaubsplanung für den Sommer.", "Die Erhöhung der Ticketpreise."],
          correctIndex: 0
        },
        {
          question: "Welche Branchen suchen besonders stark nach Mitarbeitern?",
          options: ["Gastronomie und Mode.", "Pflege, IT und Handwerk.", "Schulen und Banken."],
          correctIndex: 1
        },
        {
          question: "Was ist ein Vorschlag von Frau Dr. Becker für die Firmen?",
          options: ["Die Arbeitszeiten zu verlängern.", "Fachkräfte aus dem Ausland einzustellen.", "Weniger Steuern zu zahlen."],
          correctIndex: 1
        },
        {
          question: "Bleiben offene Stellen lange unbesetzt?",
          options: ["Nein, sie werden sofort besetzt.", "Ja, oft für viele Monate.", "Das wird im Text nicht erwähnt."],
          correctIndex: 1
        }
      ],
      vocabulary: [
        { word: "der Fachkräftemangel (Sg.)", translation: "shortage of skilled workers", urduTranslation: "ہنر مند ملازمین کی کمی", example: "Der Fachkräftemangel betrifft viele Branchen." },
        { word: "unbesetzt", translation: "vacant / unfilled", urduTranslation: "خالی (نوکری)", example: "Die Stelle ist seit Januar unbesetzt." },
        { word: "die Pflege (Sg.)", translation: "nursing / care sector", urduTranslation: "طبی دیکھ بھال کا شعبہ", example: "In der Pflege werden viele Leute gesucht." },
        { word: "fördern (hat gefördert)", translation: "to support / promote", urduTranslation: "حوصلہ افزائی کرنا / تعاون کرنا", example: "Der Staat fördert die Ausbildung." },
        { word: "der Einblick, -e", translation: "insight / glimpse", urduTranslation: "معلومات / جائزہ", example: "Der Bericht gibt gute Einblicke." }
      ]
    },
    speaking: {
      part1: {
        prompt: "Stellen Sie sich vor: Ihr Traumberuf / Ihre Arbeit.",
        starters: [
          "Zurzeit arbeite ich als...",
          "Mein Traumjob ist..., weil...",
          "Ich habe in Pakistan als ... gearbeitet.",
          "Die Arbeit in Deutschland ist anders als in...",
          "Für meine Arbeit brauche ich gute Deutschkenntnisse."
        ],
        model: "Ich möchte über meine Arbeit sprechen. In Pakistan habe ich nach meinem Bachelorstudium als Software-Ingenieur gearbeitet. Mein Traumjob ist es, in einem innovativen deutschen Technologieunternehmen zu arbeiten. Dort kann ich neue Technologien lernen. Für meine tägliche Arbeit brauche ich gute Deutschkenntnisse, weil ich mit meinen Kollegen und Kunden auf Deutsch kommunizieren möchte. In meiner Arbeit sitze ich viel am Computer, weshalb ich in meiner Freizeit gerne Sport treibe."
      },
      part2: {
        prompt: "Bildbeschreibung: Homeoffice vs. Arbeit im Büro.",
        imageDescription: "A split image: On the left, a person in comfortable clothes working on a laptop from a modern living room couch. On the right, a structured team meeting in a high-tech corporate office room.",
        starters: [
          "Auf der linken Seite des Bildes sieht man...",
          "Auf der rechten Seite sehen wir...",
          "Ein großer Vorteil vom Homeoffice ist...",
          "Im Büro hat man jedoch mehr...",
          "Ich finde eine Kombination (Hybrid) am besten, weil..."
        ],
        model: "Dieses Bild stellt zwei Arbeitsweisen dar: Links arbeitet eine Person entspannt von zu Hause aus (Homeoffice), rechts sehen wir eine Besprechung im traditionellen Büro. Homeoffice bietet viel Flexibilität und man spart Zeit, weil man nicht pendeln muss. Aber im Büro kann man sich besser mit Kollegen austauschen und es gibt weniger Ablenkungen. Meiner Meinung nach ist ein hybrides Modell ideal: drei Tage im Büro und zwei Tage im Homeoffice."
      },
      part3: {
        prompt: "Gemeinsam planen: Sie wollen mit Ihren Kollegen eine Abschiedsfeier für einen beliebten Kollegen organisieren.",
        partnerResponses: [
          { trigger: "hallo", reply: "Hallo! Ja, unser Kollege Herr Schmidt geht nächsten Monat in Rente. Wir müssen unbedingt ein Abschiedsfest organisieren! Was schlägst du vor?", intent: "begrüßung" },
          { trigger: "geschenk", reply: "Das ist eine klasse Idee. Er wandert sehr gerne. Sollen wir ihm einen Gutschein für ein Sportgeschäft und ein Buch schenken? Wer kauft das?", intent: "geschenk" },
          { trigger: "wann", reply: "Am Freitagabend nach der Arbeit wäre super. Da haben alle Zeit und können entspannt feiern. Wäre Freitag der 15. Juni um 17 Uhr gut?", intent: "uhrzeit" },
          { trigger: "essen", reply: "Ich kann mich um das Buffet kümmern. Ich frage die anderen Kollegen, ob jeder einen Salat oder Kuchen mitbringen kann. Organisierst du die Getränke?", intent: "essen" },
          { trigger: "wo", reply: "Wir könnten im Besprechungsraum feiern, wenn der Chef es erlaubt. Oder im Restaurant gegenüber. Was meinst du?", intent: "ort" }
        ],
        starters: [
          "Hallo! Lass uns eine Abschiedsfeier für Herrn Schmidt planen.",
          "Wann wollen wir die Party machen?",
          "Sollen wir im Büro feiern oder ein Restaurant reservieren?",
          "Was können wir ihm schenken?",
          "Ich besorge die Getränke, und du?"
        ],
        model: "A: Hallo! Lass uns eine Abschiedsfeier für Herrn Schmidt planen.\nB: Ja, klasse Idee! Er geht ja bald in Rente. Wann machen wir die Feier?\nA: Ich schlage Freitagabend, den 15. Juni um 17:00 Uhr vor. Da können alle Kollegen direkt nach der Arbeit bleiben.\nB: Perfekt. Wo wollen wir feiern? Im Besprechungsraum oder lieber draußen?\nA: Wenn das Wetter schön ist, können wir im Park grillen, sonst im Konferenzraum. Ich frage den Chef um Erlaubnis.\nB: Gute Idee. Was schenken wir ihm? Er liebt Wandern.\nA: Lass uns einen Gutschein für Wanderschuhe kaufen. Jeder Kollege kann 5 Euro geben.\nB: Super! Ich sammle das Geld. Kümmerst du dich um das Essen?\nA: Ja, ich erstelle eine Liste, und jeder bringt etwas mit. Bis bald!\nB: Bis bald!"
      }
    },
    generalVocab: [
      { word: "die Bewerbung, -en", translation: "job application", urduTranslation: "نوکری کے لئے درخواست", example: "Ich habe gestern drei Bewerbungen abgeschickt." },
      { word: "das Vorstellungsgespräch, -e", translation: "job interview", urduTranslation: "ملازمت کا انٹرویو", example: "Morgen habe ich ein wichtiges Vorstellungsgespräch." },
      { word: "kündigen (hat gekündigt)", translation: "to resign / quit / dismiss", urduTranslation: "استعفیٰ دینا / نوکری سے نکالنا", example: "Er hat seinen Job gekündigt, weil er unzufrieden war." },
      { word: "die Gleitzeit (Sg.)", translation: "flexible working hours", urduTranslation: "لچکدار کام کے اوقات", example: "Wir haben Gleitzeit, ich kann um 9 Uhr anfangen." },
      { word: "der Überstunden (Pl.)", translation: "overtime", urduTranslation: "اضافی وقت (اوور ٹائم)", example: "Diesen Monat habe ich zehn Überstunden gemacht." },
      { word: "die Beförderung, -en", translation: "promotion", urduTranslation: "ترقی (نوکری میں)", example: "Herzlichen Glückwunsch zur Beförderung!" },
      { word: "die Teilzeit (Sg.)", translation: "part-time", urduTranslation: "پارٹ ٹائم کام", example: "Sie arbeitet in Teilzeit, weil sie Kinder hat." },
      { word: "die Vollzeit (Sg.)", translation: "full-time", urduTranslation: "مکمل وقت کام", example: "Eine Vollzeitstelle hat meistens 40 Wochenstunden." },
      { word: "arbeitslos", translation: "unemployed", urduTranslation: "بے روزگار", example: "Er war zwei Monate arbeitslos." },
      { word: "die Besprechung, -en", translation: "meeting", urduTranslation: "میٹنگ / اجلاس", example: "Die Besprechung beginnt pünktlich um 10 Uhr." }
    ],
    connectors: [
      { word: "deshalb", meaning: "therefore", urduMeaning: "اسی لئے", rule: "Adverbial connector. Verb in position 2.", example: "Er hat viel Erfahrung, deshalb bekommt er den Job." },
      { word: "obwohl", meaning: "although", urduMeaning: "اگرچہ", rule: "Subordinating connector. Verb at the end.", example: "Er arbeitet gern, obwohl das Gehalt niedrig ist." },
      { word: "trotzdem", meaning: "nevertheless", urduMeaning: "پھر भी", rule: "Adverbial connector. Verb in position 2.", example: "Der Job ist stressig, trotzdem macht er ihm Spaß." }
    ],
    grammarFocus: {
      title: "Der Infinitiv mit 'zu' und 'um...zu'",
      explanation: "Infinitiv constructions are used to connect ideas. 'um...zu' indicates a goal or purpose. Simple verbs that depend on expressions like 'Es ist wichtig', 'Spaß machen', or 'Lust haben' take a simple 'zu' + infinitive.",
      urduExplanation: "جرمن زبان میں جب دو کاموں کو جوڑنا ہو تو ہم 'zu' پلس ورب کی آخری فارم استعمال کرتے ہیں۔ اگر مقصد بتانا ہو (تاکہ) تو 'um...zu' لگتا ہے، اور اگر عام بات ہو جیسے 'یہ ضروری ہے' تو صرف 'zu' پلس ورب لگتا ہے۔",
      examples: [
        "Ich trage Kopfhörer, um mich besser zu konzentrieren.",
        "Es ist nicht einfach, eine gute Stelle zu finden.",
        "Ich habe keine Lust, am Wochenende zu arbeiten."
      ]
    }
  },
  Freizeit: {
    reading: {
      title: "Der Sonntag im Tierpark",
      text: "Letzten Sonntag bin ich mit meiner Familie in den großen Stadtzoo gegangen. Es war ein wunderbarer Tag und die Sonne hat geschienen. Wir haben viele exotische Tiere wie Tiger, Giraffen und Pinguine gesehen. Am besten hat mir der Elefant gefallen, weil er so ruhig und klug gewirkt hat. Die Kinder waren besonders begeistert von den kleinen Affen, die lustig herumgesprungen sind. Im Zoo gab es auch ein schönes Café, in dem wir mittags ein Eis gegessen haben. Zoobesuche machen einfach Spaß, obwohl die Eintrittskarten heutzutage ziemlich teuer geworden sind. Ich finde es wichtig, dass Tiere in großen Gehegen leben, damit sie genug Platz haben. Wir haben fast fünf Stunden im Zoo verbracht und viele Fotos gemacht. Nächsten Monat wollen wir eine Fahrradtour in der Natur planen, um uns an der frischen Luft zu bewegen.",
      questions: [
        {
          question: "Wann war der Zoobesuch?",
          options: ["Letzten Sonntag.", "Am Samstag.", "Nächsten Sonntag."],
          correctIndex: 0,
          explanation: "Im Text steht: 'Letzten Sonntag bin ich mit meiner Familie in den großen Stadtzoo gegangen.'"
        },
        {
          question: "Welches Tier hat dem Erzähler am besten gefallen?",
          options: ["Der Tiger.", "Der Elefant.", "Der Affe."],
          correctIndex: 1,
          explanation: "Der Text sagt: 'Am besten hat mir der Elefant gefallen, weil er so ruhig und klug gewirkt hat.'"
        },
        {
          question: "Wo haben sie mittags gegessen?",
          options: ["Zu Hause.", "In einem Café im Zoo.", "Im Park auf einer Bank."],
          correctIndex: 1,
          explanation: "Er schreibt: 'Im Zoo gab es auch ein schönes Café, in dem wir mittags ein Eis gegessen haben.'"
        },
        {
          question: "Was stört den Erzähler ein bisschen?",
          options: ["Dass es geregnet hat.", "Dass die Eintrittskarten teuer sind.", "Dass der Zoo zu klein ist."],
          correctIndex: 1,
          explanation: "Er schreibt: '...obwohl die Eintrittskarten heutzutage ziemlich teuer geworden sind.'"
        },
        {
          question: "Was wollen sie nächsten Monat planen?",
          options: ["Einen weiteren Zoobesuch.", "Eine Fahrradtour in der Natur.", "Eine Reise nach Berlin."],
          correctIndex: 1,
          explanation: "Sie schreiben: 'Nächsten Monat wollen wir eine Fahrradtour in der Natur planen...'"
        }
      ],
      vocabulary: [
        { word: "der Tierpark, -s", translation: "zoo / animal park", urduTranslation: "چڑیا گھر", example: "Wir gehen am Wochenende in den Tierpark." },
        { word: "das Gehege, -", translation: "enclosure", urduTranslation: "باڑہ / پنجرہ", example: "Die Löwen leben in einem großen Gehege." },
        { word: "begeistert", translation: "enthusiastic / thrilled", urduTranslation: "پرجوش", example: "Ich bin begeistert von diesem Buch." },
        { word: "das Lieblingstier, -e", translation: "favorite animal", urduTranslation: "پسندیدہ جانور", example: "Mein Lieblingstier ist der Hund." },
        { word: "die Fahrradtour, -en", translation: "bicycle tour", urduTranslation: "سائیکل کا سفر", example: "Wir machen morgen eine Fahrradtour." },
        { word: "exotisch", translation: "exotic", urduTranslation: "غیر ملکی / انوکھا", example: "Im Zoo sieht man viele exotische Vögel." },
        { word: "klug", translation: "smart / clever", urduTranslation: "عقلمند", example: "Der Elefant ist ein kluges Tier." },
        { word: "herumspringen", translation: "to jump around", urduTranslation: "ادھر ادھر کودنا", example: "Die Kinder springen im Garten herum." },
        { word: "verbringen (hat verbracht)", translation: "to spend (time)", urduTranslation: "وقت گزارنا", example: "Ich habe den Urlaub in den Bergen verbracht." },
        { word: "die Eintrittskarte, -n", translation: "admission ticket", urduTranslation: "داخلی ٹکٹ", example: "Ich muss eine Eintrittskarte kaufen." }
      ],
      grammarExplanation: {
        rule: "Nebensatz mit 'damit' (Conjunction of Purpose)",
        description: "The conjunction 'damit' (so that / in order that) introduces a subordinating clause indicating purpose or goal. In subordinating clauses, the conjugated verb is pushed to the very end.",
        urduHint: "جب جملے میں کسی کام کا مقصد (تاکہ) بتانا ہو تو ہم 'damit' استعمال کرتے ہیں، اور ورب بالکل آخر میں چلا جاتا ہے۔",
        example: "Ich finde es wichtig, dass Tiere in großen Gehegen leben, damit sie genug Platz haben."
      }
    },
    writing: {
      type: "informal",
      recipient: "deine Freundin (Jana)",
      prompt: "Deine Freundin Jana hat dich in den Zoo eingeladen. Schreibe eine Antwort (ca. 100-120 Wörter).",
      leitpunkte: [
        "Reagiere auf die Einladung.",
        "Berichte über Zoos in deinem Heimatland.",
        "Erwähne dein Lieblingstier und warum.",
        "Erzähle, was du in letzter Zeit gemacht hast."
      ],
      modelAnswer: "Liebe Jana,\n\nvielen Dank für deine nette Einladung! Ich freue mich sehr darauf, mit dir in den Zoo zu gehen. Das klingt wirklich toll!\n\nIn meiner Heimat Pakistan gibt es auch einige Zoos, aber sie sind leider nicht so groß wie hier in Deutschland. Der bekannteste Zoo ist in der Hauptstadt Islamabad und hat viele exotische Tiere.\n\nMein Lieblingstier ist der Elefant, weil er so intelligent und freundlich ist. Ich hoffe sehr, dass wir welche sehen können!\n\nBei mir läuft es gerade gut. Ich lerne fleißig Deutsch und habe letzte Woche eine schwere Prüfung gemacht. Ich bin gespannt auf die Ergebnisse.\n\nWann wollen wir uns treffen? Ich habe am Samstag Zeit.\n\nLiebe Grüße,\nSalman",
      reusablePhrases: [
        "Vielen Dank für deine nette Einladung!",
        "Ich freue mich sehr darauf, mit dir zu...",
        "Das klingt wirklich toll!",
        "In meiner Heimat gibt es auch...",
        "Bei mir läuft es gerade gut."
      ],
      commonMistakes: [
        "Using formal 'Sie' inside an informal letter to a friend named Jana.",
        "Incorrect spelling of 'Liebe' as 'Lieber' when addressing a female friend (Jana).",
        "Writing 'weil er ist so intelligent' instead of 'weil er so intelligent ist'."
      ]
    },
    listening: {
      type: "Ansage",
      title: "Durchsage im Tierpark Hagenbeck",
      script: "Sehr geehrte Besucherinnen und Besucher! Wir begrüßen Sie herzlich im Tierpark Hagenbeck. Bitte beachten Sie unsere geänderten Fütterungszeiten für den heutigen Nachmittag. Die Fütterung der Robben findet nicht wie gewohnt um 14:00 Uhr statt, sondern wird auf 15:30 Uhr verschoben. Die Elefantenfütterung im Haupthaus beginnt pünktlich um 14:30 Uhr. Wir bitten Sie höflich, die Absperrungen an den Gehegen zu beachten und die Tiere keinesfalls selbst mit mitgebrachten Lebensmitteln zu füttern, da dies für unsere Tiere gesundheitsgefährdend sein kann. Unser Zoorestaurant hat heute bis 19:00 Uhr für Sie geöffnet. Wir wünschen Ihnen einen erlebnisreichen Tag!",
      questions: [
        {
          question: "Wann werden die Robben heute gefüttert?",
          options: ["Um 14:00 Uhr.", "Um 15:30 Uhr.", "Um 14:30 Uhr."],
          correctIndex: 1
        },
        {
          question: "Wo findet die Elefantenfütterung statt?",
          options: ["Im Haupthaus.", "Am großen See.", "Hinter dem Zoorestaurant."],
          correctIndex: 0
        },
        {
          question: "Warum darf man die Tiere nicht füttern?",
          options: ["Weil das Essen zu teuer ist.", "Weil es für die Tiere gesundheitsgefährdend sein kann.", "Weil die Wärter sonst schimpfen."],
          correctIndex: 1
        },
        {
          question: "Bis wann hat das Zoorestaurant heute geöffnet?",
          options: ["Bis 17:00 Uhr.", "Bis 19:00 Uhr.", "Bis 20:00 Uhr."],
          correctIndex: 1
        }
      ],
      vocabulary: [
        { word: "die Durchsage, -n", translation: "announcement", urduTranslation: "اعلان", example: "Achten Sie auf die Durchsage am Bahnhof." },
        { word: "verschieben (ist verschoben)", translation: "to postpone / delay", urduTranslation: "ملتوی کرنا / تاخیر کرنا", example: "Der Termin wurde auf morgen verschoben." },
        { word: "gesundheitsgefährdend", translation: "hazardous to health", urduTranslation: "صحت کے لیے نقصان دہ", example: "Rauchen ist gesundheitsgefährdend." },
        { word: "die Absperrung, -en", translation: "barrier / fence", urduTranslation: "روکاوٹ / باڑ", example: "Bitte bleiben Sie hinter der Absperrung." },
        { word: "erlebnisreich", translation: "eventful / exciting", urduTranslation: "دلچسپ تجربات سے بھرپور", example: "Wir hatten eine erlebnisreiche Reise." }
      ]
    },
    speaking: {
      part1: {
        prompt: "Stellen Sie sich vor: Hobbies und Freizeitaktivitäten.",
        starters: [
          "In meiner Freizeit treibe ich gerne...",
          "Mein Lieblingshobby ist..., weil...",
          "Ich gehe am Wochenende oft...",
          "Ich finde es wichtig, Freizeit zu haben, um...",
          "Zusammen mit meinen Freunden mache ich..."
        ],
        model: "In meiner Freizeit mache ich sehr gerne Sport. Mein absolutes Lieblingshobby ist Cricket, das ich jeden Sonntag mit meinen Freunden im Park spiele. Außerdem lese ich abends gerne Romane, um mich nach einem anstrengenden Arbeitstag zu entspannen. Ich finde Freizeit sehr wichtig, damit man neue Energie tanken und Zeit mit der Familie verbringen kann."
      },
      part2: {
        prompt: "Bildbeschreibung: Kochen zu Hause vs. Restaurantbesuch.",
        imageDescription: "A split image: On the left, a cozy family kitchen where a mother and child are happily cooking together. On the right, a romantic candlelit dinner in an upscale, premium restaurant with professional waiters.",
        starters: [
          "Das Bild zeigt zwei unterschiedliche...",
          "Auf der linken Seite kocht eine Familie...",
          "Rechts speisen Leute in einem...",
          "Ich persönlich koche lieber zu Hause, weil...",
          "Ein Restaurantbesuch hat den Vorteil, dass..."
        ],
        model: "Dieses Bild zeigt das Thema 'Ernährung und Freizeit'. Links sehen wir das Kochen zu Hause, was sehr familiär und gemütlich wirkt. Rechts sieht man das Essen im Restaurant, das elegant und entspannt ist. Meiner Meinung nach ist Kochen zu Hause viel besser, weil es gesünder und günstiger ist. Man weiß genau, welche frischen Zutaten man verwendet, und es macht Spaß, kreativ zu sein. Natürlich gehe ich manchmal auch ins Restaurant, zum Beispiel um Geburtstage zu feiern, aber im Alltag bevorzuge ich das Heimkochen."
      },
      part3: {
        prompt: "Gemeinsam planen: Sie wollen eine Fahrradtour am Wochenende mit Freunden planen.",
        partnerResponses: [
          { trigger: "hallo", reply: "Hallo! Ja, eine Fahrradtour am Samstag klingt fantastisch! Das Wetter soll ja herrlich werden. Wo wollen wir hinfahren?", intent: "begrüßung" },
          { trigger: "wo", reply: "Der Main-Radweg ist wunderschön! Das ist eine sehr flache und schöne Strecke. Sollen wir uns um 10 Uhr am Mainufer treffen?", intent: "strecke" },
          { trigger: "mitnehmen", reply: "Sehr gut! Ich bringe Wasser, Brötchen und Äpfel für das Picknick mit. Kannst du vielleicht eine Picknickdecke einpacken?", intent: "picknick" },
          { trigger: "wer", reply: "Klasse! Ich frage noch Lisa und Marcus, ob sie auch mitkommen wollen. Vier Leute macht sicher mehr Spaß. Bringt jemand Werkzeug mit?", intent: "teilnehmer" },
          { trigger: "regen", reply: "Hoffentlich regnet es nicht! Aber falls es doch regnet, können wir stattdessen ins Kino gehen. Was meinst du?", intent: "wetter" }
        ],
        starters: [
          "Hallo! Lass uns eine schöne Fahrradtour für Samstag planen.",
          "Wie wäre es, wenn wir am Fluss entlangfahren?",
          "Wann wollen wir uns am Samstag treffen?",
          "Was sollen wir alles mitnehmen?",
          "Ich frage Lisa und Marcus, ob sie Zeit haben!"
        ],
        model: "A: Hallo! Lass uns eine schöne Fahrradtour für Samstag planen.\nB: Ja, super Idee! Wo wollen wir hinfahren?\nA: Ich schlage vor, dass wir entlang des Flusses fahren. Die Strecke ist flach und sehr grün. Was meinst du?\nB: Das ist eine super Idee! Treffen wir uns um 10:00 Uhr morgens am Flussufer?\nA: Einverstanden. Wer kommt noch mit? Sollen wir Lisa und Marcus einladen?\nB: Ja, auf jeden Fall! Ich frage sie gleich per WhatsApp. Was nehmen wir zu essen mit?\nA: Ich bringe Wasser und ein paar Muffins mit. Kannst du das Obst und vielleicht eine Decke einpacken?\nB: Mach ich gerne. Falls wir eine Reifenpanne haben, bringe ich auch Fahrradwerkzeug mit.\nA: Perfekt. Dann steht unserer Tour nichts im Weg! Bis Samstag um 10 Uhr.\nB: Bis Samstag!"
      }
    },
    generalVocab: [
      { word: "das Hobby, -s", translation: "hobby", urduTranslation: "مشغلہ", example: "Mein Hobby ist Fotografieren." },
      { word: "der Verein, -e", translation: "club / association", urduTranslation: "انجمن / کلب", example: "Er spielt Fußball in einem Verein." },
      { word: "sich entspannen (hat entspannt)", translation: "to relax / unwind", urduTranslation: "آرام کرنا", example: "Ich lese ein Buch, um mich zu entspannen." },
      { word: "trainieren (hat trainiert)", translation: "to train / practice", urduTranslation: "تربیت کرنا / ورزش کرنا", example: "Ich trainiere dreimal pro Woche im Fitnessstudio." },
      { word: "die Veranstaltung, -en", translation: "event / function", urduTranslation: "تقریب / پروگرام", example: "Die Schule organisiert eine Kulturveranstaltung." },
      { word: "teilnehmen (nimmt teil)", translation: "to participate", urduTranslation: "شامل ہونا / حصہ لینا", example: "Ich möchte an dem Kurs teilnehmen." },
      { word: "die Eintrittskarte, -n", translation: "ticket", urduTranslation: "داخلہ ٹکٹ", example: "Hast du schon eine Eintrittskarte für das Konzert?" },
      { word: "das Freizeitangebot, -e", translation: "leisure activities / options", urduTranslation: "تفریحی سہولیات", example: "Die Stadt hat ein tolles Freizeitangebot." },
      { word: "unternehmen (unternimmt)", translation: "to undertake / do", urduTranslation: "تفریح کے لئے باہر جانا / کچھ کرنا", example: "Wollen wir am Wochenende etwas unternehmen?" },
      { word: "erholen (sich)", translation: "to recover / rest", urduTranslation: "صحت یاب ہونا / آرام کرنا", example: "Nach der Arbeit muss ich mich erst mal erholen." }
    ],
    connectors: [
      { word: "damit", meaning: "so that", urduMeaning: "تاکہ", rule: "Subordinating connector. Verb at the end.", example: "Er spart Geld, damit er reisen kann." },
      { word: "weil", meaning: "because", urduMeaning: "کیونکہ", rule: "Subordinating connector. Verb at the end.", example: "Ich gehe in den Zoo, weil ich Tiere mag." },
      { word: "obwohl", meaning: "although", urduMeaning: "اگرچہ", rule: "Subordinating connector. Verb at the end.", example: "Er geht spazieren, obwohl es regnet." }
    ],
    grammarFocus: {
      title: "Der Finalsatz mit 'damit' und 'um...zu'",
      explanation: "Final sentences express a purpose. Use 'damit' when the subject of the main clause and subordinate clause are different. Use 'um...zu' when the subjects are identical.",
      urduExplanation: "مقصد بتانے کے لئے 'damit' اور 'um...zu' استعمال ہوتا ہے۔ اگر کام کرنے والا شخص دونوں حصوں میں ایک ہی ہو تو 'um...zu' لگاتے ہیں، اور اگر الگ الگ ہوں تو 'damit' لگایا جاتا ہے۔",
      examples: [
        "Ich gebe dem Hund Futter, damit er nicht hungrig ist. (Different subjects: Ich vs Hund)",
        "Ich lerne Deutsch, um in Deutschland zu arbeiten. (Same subject: Ich)",
        "Der Lehrer spricht langsam, damit die Schüler ihn verstehen. (Different: Lehrer vs Schüler)"
      ]
    }
  },
  Gesundheit: {
    reading: {
      title: "Gesund leben im Alltag",
      text: "Ein gesundes Leben wird in unserer stressigen Gesellschaft immer wichtiger. Viele Menschen sitzen stundenlang im Büro am Computer und bewegen sich zu wenig. Ärzte empfehlen, jeden Tag mindestens 30 Minuten spazieren zu gehen und viel Wasser statt zuckerhaltiger Limonade zu trinken. Eine ausgewogene Ernährung mit viel Gemüse und Obst liefert wichtige Vitamine. Wenn man krank ist, sollte man nicht sofort schwere Medikamente einnehmen, sondern sich zuerst zu Hause im Bett ausruhen. Bei Fieber oder starken Schmerzen ist ein Arztbesuch jedoch dringend erforderlich. In der Apotheke bekommt man mit einem Rezept die passenden Medikamente. Viele gesetzliche Krankenkassen in Deutschland bezahlen inzwischen auch vorbeugende Kurse wie Yoga oder Rückentraining, damit die Mitglieder gar nicht erst krank werden. Sich regelmäßig zu erholen, stärkt das Immunsystem und beugt Krankheiten vor.",
      questions: [
        {
          question: "Was empfehlen Ärzte für den Alltag?",
          options: ["Dass man den ganzen Tag im Büro sitzt.", "Dass man täglich 30 Minuten spazieren geht.", "Dass man Limonade trinkt."],
          correctIndex: 1,
          explanation: "Ärzte empfehlen, jeden Tag mindestens 30 Minuten spazieren zu gehen."
        },
        {
          question: "Was sollte man tun, wenn man krank ist?",
          options: ["Sofort schwere Medikamente nehmen.", "Sich zu Hause im Bett ausruhen.", "Immer im Büro weiterarbeiten."],
          correctIndex: 1,
          explanation: "Der Text sagt: '...sondern sich zuerst zu Hause im Bett ausruhen.'"
        },
        {
          question: "Wann muss man dringend zum Arzt?",
          options: ["Nur bei Schnupfen.", "Bei Fieber oder starken Schmerzen.", "Wenn man Durst hat."],
          correctIndex: 1,
          explanation: "Im Text steht: 'Bei Fieber oder starken Schmerzen ist ein Arztbesuch jedoch dringend erforderlich.'"
        },
        {
          question: "Wo holt man Medikamente mit einem Rezept ab?",
          options: ["In der Arztpraxis.", "In der Apotheke.", "Im Supermarkt."],
          correctIndex: 1,
          explanation: "Im Text steht: 'In der Apotheke bekommt man mit einem Rezept die passenden Medikamente.'"
        },
        {
          question: "Warum bezahlen Krankenkassen Sportkurse?",
          options: ["Damit die Mitglieder nicht krank werden.", "Weil Sport billig ist.", "Weil sie zu viel Geld haben."],
          correctIndex: 0,
          explanation: "Sie zahlen, 'damit die Mitglieder gar nicht erst krank werden.'"
        }
      ],
      vocabulary: [
        { word: "die Erkältung, -en", translation: "cold / flu", urduTranslation: "نزلہ زکام / سردی لگنا", example: "Im Winter haben viele Menschen eine Erkältung." },
        { word: "das Fieber (Sg.)", translation: "fever", urduTranslation: "بخار", example: "Er hat 39 Grad Fieber." },
        { word: "der Arzttermin, -e", translation: "doctor's appointment", urduTranslation: "ڈاکٹر سے ملاقات کا وقت", example: "Ich habe um 10 Uhr einen Arzttermin." },
        { word: "die Krankenkasse, -n", translation: "health insurance provider", urduTranslation: "ہیلتھ انشورنس کمپنی", example: "Die Krankenkasse übernimmt die Kosten für die Therapie." },
        { word: "sich erholen", translation: "to recover / rest", urduTranslation: "صحت یاب ہونا / آرام پانا", example: "Er muss sich nach der Operation erholen." },
        { word: "die Apotheke, -n", translation: "pharmacy", urduTranslation: "فارمیسی / دوا خانہ", example: "Ich kaufe Hustensaft in der Apotheke." },
        { word: "das Rezept, -e", translation: "prescription / recipe", urduTranslation: "نسخہ (ڈاکٹر کا)", example: "Der Arzt schreibt mir ein Rezept für Tabletten." },
        { word: "krankmelden (sich)", translation: "to call in sick", urduTranslation: "بیماری کی اطلاع دینا", example: "Ich muss mich heute bei meinem Arbeitgeber krankmelden." },
        { word: "ausgewogen", translation: "balanced", urduTranslation: "متوازن (غذا)", example: "Eine ausgewogene Ernährung ist wichtig." },
        { word: "vorbeugen", translation: "to prevent", urduTranslation: "بچنا / سدِ باب کرنا", example: "Sport beugt Krankheiten vor." }
      ],
      grammarExplanation: {
        rule: "Modalverben im Präteritum (Past tense of modal verbs)",
        description: "In German narrative or letters, modal verbs are almost always used in the Präteritum (hatte, musste, sollte, durfte, wollte, konnte). The endings are simple: -te, -test, -te, -ten, -tet, -ten without umlaut.",
        urduHint: "ماضی کی بات کرتے ہوئے ہم Modal verbs کی سیکنڈ فارم (Präteritum) استعمال کرتے ہیں، جیسے musste (کرنا پڑا) یا konnte (کر سکا)۔ ان میں کوئی املاؤٹ (Umlaut) نہیں ہوتا۔",
        example: "Ich durfte gestern nicht arbeiten, weil ich krank war."
      }
    },
    writing: {
      type: "formal",
      recipient: "deinen Arbeitgeber / Vorgesetzten",
      prompt: "Du bist krank und kannst nicht zur Arbeit gehen. Schreibe eine E-Mail an deinen Chef, Herrn Lehmann (ca. 100-120 Wörter).",
      leitpunkte: [
        "Informiere, dass du krank bist und wie lange du fehlen wirst.",
        "Erwähne, dass du einen Arzttermin hast und eine Krankmeldung schicken wirst.",
        "Erkläre, wer deine aktuellen Aufgaben im Büro übernimmt.",
        "Entschuldige dich für die Unannehmlichkeiten."
      ],
      modelAnswer: "Sehr geehrter Herr Lehmann,\n\nhiermit möchte ich Sie darüber informieren, dass ich mich leider krankmelden muss. Wegen einer starken Erkältung kann ich heute nicht zur Arbeit kommen. Der Arzt hat mich bis Freitag krankgeschrieben.\n\nIch habe heute Morgen einen Arzttermin und werde Ihnen meine ärztliche Krankmeldung (AU-Bescheinigung) direkt im Anschluss per E-Mail zusenden.\n\nMeine Kollegin Lisa Meier hat sich freundlicherweise bereit erklärt, meine dringenden Aufgaben und die Kundenanfragen in dieser Woche zu übernehmen.\n\nIch hoffe auf Ihr Verständnis und entschuldige mich vielmals für die entstehenden Unannehmlichkeiten im Team.\n\nMit freundlichen Grüßen\nSalman Ghori",
      reusablePhrases: [
        "Ich muss mich leider krankmelden.",
        "Ich kann heute nicht zur Arbeit kommen.",
        "Der Arzt hat mich bis ... krankgeschrieben.",
        "Meine Aufgaben werden von ... übernommen.",
        "Ich entschuldige mich für die Unannehmlichkeiten."
      ],
      commonMistakes: [
        "Using informal pronouns (du/dir) with the boss Herrn Lehmann.",
        "Writing 'Ich bin krankgemeldet' instead of 'Ich melde mich krank' or 'Ich muss mich krankmelden'.",
        "Spelling 'entschuldigen' with mistakes or forgetting the polite formal closing."
      ]
    },
    listening: {
      type: "Ansage",
      title: "Dr. Feldmann - Terminabsage wegen Krankheit",
      script: "Hallo, hier spricht Dr. Feldmann. Ich rufe wegen Ihres Termins am kommenden Dienstag um 11:00 Uhr an. Leider muss ich den Termin absagen, da ich krank geworden bin und die Praxis geschlossen bleibt. Können Sie bitte heute noch zurückrufen, damit wir einen neuen Termin vereinbaren können? Meine Nummer ist 0371/445566. Ich bin heute bis 17:00 Uhr im Büro erreichbar. Vielen Dank für Ihr Verständnis und auf Wiederhören!",
      questions: [
        {
          question: "Warum ruft Dr. Feldmann an?",
          options: ["Um einen neuen Patienten zu begrüßen.", "Um den Termin am Dienstag abzusagen.", "Um ein Rezept zu bestellen."],
          correctIndex: 1
        },
        {
          question: "Bis wann ist Dr. Feldmann heute erreichbar?",
          options: ["Bis 15:00 Uhr.", "Bis 17:00 Uhr.", "Bis 18:00 Uhr."],
          correctIndex: 1
        },
        {
          question: "Unter welcher Telefonnummer soll man zurückrufen?",
          options: ["0371/445566", "0371/554466", "030/445566"],
          correctIndex: 0
        },
        {
          question: "Warum bleibt die Praxis geschlossen?",
          options: ["Wegen Urlaub.", "Weil Dr. Feldmann krank geworden ist.", "Wegen Umbauarbeiten."],
          correctIndex: 1
        }
      ],
      vocabulary: [
        { word: "absagen (hat abgesagt)", translation: "to cancel", urduTranslation: "منسوخ کرنا / انکار کرنا", example: "Er musste den Termin kurzfristig absagen." },
        { word: "vereinbaren (hat vereinbart)", translation: "to agree upon / arrange", urduTranslation: "طے کرنا (وقت یا ملاقات)", example: "Wir müssen einen neuen Termin vereinbaren." },
        { word: "erreichbar", translation: "reachable / accessible", urduTranslation: "دستیاب / رابطہ کے قابل", example: "Ich bin morgen telefonisch erreichbar." },
        { word: "auf Wiederhören", translation: "goodbye (on the phone)", urduTranslation: "خدا حافظ (فون پر گفتگو کے آخر میں)", example: "Vielen Dank, auf Wiederhören!" }
      ]
    },
    speaking: {
      part1: {
        prompt: "Stellen Sie sich vor: Ihre Gesundheit & Fitness.",
        starters: [
          "Für meine Gesundheit mache ich...",
          "Ich esse jeden Tag..., weil...",
          "Wenn ich krank bin, gehe ich...",
          "In meiner Freizeit treibe ich...",
          "Ich finde ausreichend Schlaf wichtig, um..."
        ],
        model: "Für meine Gesundheit versuche ich, mich ausgewogen zu ernähren. Ich trinke fast nur Wasser und esse viel Gemüse und frisches Obst. Wenn ich krank bin, gehe ich zu meinem Hausarzt und ruhe mich im Bett aus. Außerdem treibe ich regelmäßig Sport und gehe dreimal pro Woche joggen, um fit zu bleiben."
      },
      part2: {
        prompt: "Bildbeschreibung: Wasser vs. zuckerhaltige Limonade.",
        imageDescription: "A split image: On the left, a refreshing glass of pure water with ice cubes and lemon slices. On the right, various brightly colored cans and bottles of sweet, carbonated soft drinks (soda) containing high sugar.",
        starters: [
          "Auf der linken Seite sehen wir...",
          "Rechts sind verschiedene...",
          "Wasser zu trinken ist gesund, weil...",
          "Zuckerhaltige Limonade schmeckt zwar gut, aber...",
          "Meiner Meinung nach sollte man..."
        ],
        model: "Dieses Bild zeigt das Thema 'Getränke und Gesundheit'. Links sehen wir ein erfrischendes Glas reines Wasser mit Zitrone. Rechts stehen süße Limonaden in Dosen. Meiner Meinung nach ist Wasser das beste Getränk, weil es keinen Zucker enthält und den Durst perfekt löscht. Süße Getränke schmecken zwar lecker, aber sie verursachen Übergewicht und sind schlecht für die Zähne. Ich trinke im Alltag fast nur reines Wasser."
      },
      part3: {
        prompt: "Gemeinsam planen: Ihre Freundin ist krank und braucht Hilfe (Arzt, Kochen, Einkaufen).",
        partnerResponses: [
          { trigger: "hallo", reply: "Hallo! Ja, unsere Freundin Sarah ist krank. Sie hat starkes Fieber und kann nicht aufstehen. Wir müssen ihr helfen! Was meinst du?", intent: "begrüßung" },
          { trigger: "arzt", reply: "Sehr gute Idee! Sie hat kein Auto, deshalb können wir sie zum Arzt fahren oder einen Termin machen. Kannst du sie am Nachmittag hinfahren?", intent: "arztfahrt" },
          { trigger: "essen", reply: "Das stimmt, Suppe ist hervorragend bei Fieber! Ich kann eine frische Gemüsesuppe für sie kochen und vorbeibringen. Kümmerst du dich um den Einkauf?", intent: "verpflegung" },
          { trigger: "einkaufen", reply: "Perfekt! Sie braucht sicher auch Medikamente aus der Apotheke und etwas Mineralwasser. Bringst du ihr das vorbei?", intent: "apotheke" },
          { trigger: "hausarbeit", reply: "Sehr nett von dir. Ich helfe ihr dann, die Wohnung ein bisschen aufzuräumen, damit sie sich wohlfühlt. Treffen wir uns um 15 Uhr bei ihr?", intent: "hausarbeit" }
        ],
        starters: [
          "Hallo! Unsere Freundin Sarah ist krank. Lass uns planen, wie wir ihr helfen können.",
          "Ich schlage vor, dass wir einen Arzttermin für sie vereinbaren.",
          "Sollen wir ihr etwas Gesundes kochen?",
          "Ich kann Medikamente aus der Apotheke holen, und du?",
          "Wann wollen wir zu ihr fahren?"
        ],
        model: "A: Unsere Freundin Sarah ist krank. Was können wir tun, um ihr zu helfen?\nB: Ich schlage vor, dass wir ihr ein warmes Essen kochen. Was hältst du davon?\nA: Das ist eine super Idee! Eine Hühnersuppe hilft immer bei Erkältung. Wir könnten auch einen Arzttermin für sie machen, weil sie kein Auto hat.\nB: Stimmt. Und sollen wir ihr Medikamente in der Apotheke kaufen?\nA: Ja, auf jeden Fall. Ich habe das Rezept von ihr erhalten. Ich kann die Tabletten nach der Arbeit abholen.\nB: Gut. Dann übernehme ich das Kochen und bringe das Essen zu ihr nach Hause. Ich kann auch kurz staubsaugen.\nA: Einverstanden. Sie braucht absolute Ruhe. Wann treffen wir uns bei ihr?\nB: Wäre heute Nachmittag um 16:00 Uhr gut?\nA: Ja, das passt perfekt. Bis später!\nB: Bis später!"
      }
    },
    generalVocab: [
      { word: "die Erkältung, -en", translation: "cold / flu", urduTranslation: "نزلہ زکام", example: "Er hat eine schwere Erkältung." },
      { word: "das Fieber (Sg.)", translation: "fever", urduTranslation: "بخار", example: "Das Kind hat hohes Fieber." },
      { word: "der Arzttermin, -e", translation: "doctor's appointment", urduTranslation: "ڈاکٹر سے ملاقات", example: "Ich habe einen Arzttermin vereinbart." },
      { word: "die Krankenkasse, -n", translation: "health insurance", urduTranslation: "ہیلتھ انشورنس", example: "Meine Krankenkasse zahlt den Sportkurs." },
      { word: "sich erholen (hat erholt)", translation: "to recover / rest", urduTranslation: "آرام کرنا / تندرست ہونا", example: "Ich muss mich im Urlaub erholen." },
      { word: "die Apotheke, -n", translation: "pharmacy", urduTranslation: "فارمیسی / میڈیکل اسٹور", example: "Ich hole Tabletten in der Apotheke." },
      { word: "das Rezept, -e", translation: "prescription", urduTranslation: "نسخہ (ڈاکٹر کا)", example: "Der Arzt gibt mir ein Rezept." },
      { word: "krankmelden (sich)", translation: "to call in sick", urduTranslation: "بیماری کی اطلاع دینا", example: "Ich habe mich heute krankgemeldet." },
      { word: "die Besserung (Sg.)", translation: "recovery / improvement", urduTranslation: "شفا / بہتری", example: "Gute Besserung wünsche ich dir!" },
      { word: "die Praxis, Praxen", translation: "medical practice / clinic", urduTranslation: "ڈاکٹر کا کلینک / آفس", example: "Die Praxis bleibt heute geschlossen." }
    ],
    connectors: [
      { word: "damit", meaning: "so that / in order that", urduMeaning: "تاکہ", rule: "Subordinating conjunction. Verb goes to the end.", example: "Er trinkt Tee, damit er gesund wird." },
      { word: "obwohl", meaning: "although", urduMeaning: "اگرچہ", rule: "Subordinating conjunction. Verb goes to the end.", example: "Er geht zur Arbeit, obwohl er krank ist." },
      { word: "trotzdem", meaning: "nevertheless", urduMeaning: "پھر بھی", rule: "Adverbial conjunction. Verb in Position 2.", example: "Er ist krank, trotzdem arbeitet er heute." }
    ],
    grammarFocus: {
      title: "Die Modalverben im Präteritum",
      explanation: "In German past narratives (e.g., reports, letters), modal verbs are almost always used in the Präteritum rather than the Perfekt. The Präteritum forms of modal verbs (musste, konnte, durfte, sollte, wollte) lose their Umlaut.",
      urduExplanation: "ماضی میں کوئی مجبوری یا اجازت بتانے کے لئے ہم Modal verbs کا Präteritum (musste, konnte, durfte) استعمال کرتے ہیں، اور ان پر سے املاؤٹ (Umlaut) ہٹ جاتا ہے۔",
      examples: [
        "Als ich ein Kind war, durfte ich abends nicht lange fernsehen.",
        "Ich konnte gestern nicht kommen, weil ich arbeiten musste.",
        "Der Arzt sagte, ich sollte drei Tage im Bett bleiben."
      ]
    }
  },
  Alltagsprobleme: {
    reading: {
      title: "Nachbarschaftsstreit wegen Lärm",
      text: "Probleme in der Nachbarschaft sind keine Seltenheit. Das häufigste Alltagsproblem ist dabei der Lärm. Wenn Nachbarn zu später Stunde laute Musik hören, Partys feiern oder handwerkliche Arbeiten durchführen, kann das schnell zu großem Frust führen. Experten empfehlen in solchen Situationen, immer zuerst das persönliche, freundliche Gespräch zu suchen. Oft sind sich die Verursacher gar nicht bewusst, dass sie zu laut sind. Wenn ein klärendes Gespräch keine Wirkung zeigt, sollte man den Vermieter schriftlich kontaktieren und die genauen Lärmzeiten protokollieren. Als letzte Option bleibt der Gang zum Anwalt oder zur Polizei. Ein weiteres häufiges Alltagsproblem ist der Müll im Treppenhaus. Eine klare Hausordnung, an die sich alle Mieter halten müssen, hilft in den meisten Fällen, solche Alltagsprobleme friedlich zu lösen.",
      questions: [
        {
          question: "Was ist das häufigste Problem in der Nachbarschaft?",
          options: ["Zu hohe Mieten.", "Lärm zu später Stunde.", "Unfreundliche Haustiere."],
          correctIndex: 1,
          explanation: "Der Text nennt Lärm als das häufigste Nachbarschaftsproblem."
        },
        {
          question: "Was sollte man laut Experten zuerst tun?",
          options: ["Die Polizei rufen.", "Den Vermieter anzeigen.", "Das freundliche persönliche Gespräch suchen."],
          correctIndex: 2,
          explanation: "Experten empfehlen, immer zuerst das persönliche Gespräch zu suchen."
        },
        {
          question: "Wann soll man den Vermieter informieren?",
          options: ["Sofort beim ersten Geräusch.", "Wenn ein klärendes Gespräch keine Wirkung zeigt.", "Niemals."],
          correctIndex: 1,
          explanation: "Im Text steht: 'Wenn ein klärendes Gespräch keine Wirkung zeigt, sollte man den Vermieter kontaktieren.'"
        },
        {
          question: "Welches weitere Problem wird im Text genannt?",
          options: ["Müll im Treppenhaus.", "Unpünktliche Busse.", "Zu wenig Parkplätze."],
          correctIndex: 0,
          explanation: "Ein weiteres häufiges Alltagsproblem ist der Müll im Treppenhaus."
        },
        {
          question: "Was hilft meistens, Probleme friedlich zu lösen?",
          options: ["Den Nachbarn zu ignorieren.", "Eine klare Hausordnung.", "Sofort umzuziehen."],
          correctIndex: 1,
          explanation: "Sie schreiben: 'Eine klare Hausordnung... hilft in den meisten Fällen, solche Probleme friedlich zu lösen.'"
        }
      ],
      vocabulary: [
        { word: "der Nachbarschaftsstreit, -e", translation: "neighbor dispute", urduTranslation: "ہمسایوں کا جھگڑا", example: "Der Nachbarschaftsstreit dauerte mehrere Monate." },
        { word: "der Lärm (Sg.)", translation: "noise", urduTranslation: "شور شرابہ", example: "Der Lärm der Baustelle stört mich beim Lernen." },
        { word: "der Frust (Sg.)", translation: "frustration", urduTranslation: "مایوسی / غصہ", example: "Ständiger Lärm verursacht großen Frust." },
        { word: "klärend", translation: "clarifying", urduTranslation: "مسئلہ حل کرنے والی (بات چیت)", example: "Ein klärendes Gespräch kann Wunder wirken." }
      ],
      grammarExplanation: {
        rule: "Reflexive Verben (sich beschweren, sich ärgern)",
        description: "Many B1 verbs are reflexive and require a reflexive pronoun (mich, dich, sich, uns, euch) that matches the subject.",
        urduHint: "کچھ جرمن وربز کے ساتھ 'sich' لازمی لگتا ہے۔ جملے کے فاعل (subject) کے مطابق یہ mich, dich یا sich بن جاتا ہے۔",
        example: "Ich beschwere mich beim Vermieter über den Lärm."
      }
    },
    writing: {
      type: "informal",
      recipient: "deinen Freund (Jonas)",
      prompt: "Dein Freund Jonas hat dir erzählt, dass er Probleme mit seinem lauten Nachbarn hat. Schreibe ihm einen Antwortbrief (ca. 100-120 Wörter).",
      leitpunkte: [
        "Gib Tipps, wie man mit der Situation umgehen kann.",
        "Berichte von eigenen Erfahrungen mit Nachbarn.",
        "Erzähle, wie es dir in deiner Wohnung geht.",
        "Schlage ein baldiges Treffen vor (Wann und Was)."
      ],
      modelAnswer: "Lieber Jonas,\n\ntut mir leid, dass du so einen lauten Nachbar hast! Das ist wirklich stressig. Ich würde empfehlen, zuerst freundlich mit ihm zu sprechen. Manchmal weiß man gar nicht, dass man so laut ist. Wenn das nicht hilft, kannst du den Vermieter informieren.\n\nIch hatte früher auch Probleme mit einem Nachbar. Er hörte immer laute Musik am Abend. Ich habe dann einfach geklopft und es erklärt — danach war alles besser!\n\nBei mir ist alles in Ordnung. Meine neue Wohnung ist ruhig und sehr zentral. Ich bin wirklich zufrieden damit.\n\nIch würde dich gerne bald besuchen! Hast du am nächsten Wochenende Zeit? Wir könnten zusammen essen gehen oder einen Film schauen.\n\nLiebe Grüße,\nSalman",
      reusablePhrases: [
        "Tut mir leid, dass du so Probleme hast!",
        "Ich würde dir empfehlen, zuerst...",
        "Ich hatte früher auch ein ähnliches Problem.",
        "Bei mir ist zum Glück alles in Ordnung.",
        "Hast du am nächsten Wochenende Zeit?"
      ],
      commonMistakes: [
        "Mixing up 'Nachbar' and 'Nachbarn' in singular accusative (Vormerken: den Nachbarn).",
        "Incorrect spelling of 'empfehlen' (sometimes written wrongly as *empfelen*).",
        "Using formal 'Sehr geehrter' in a letter intended for a close friend Jonas."
      ]
    },
    listening: {
      type: "Nachricht",
      title: "Sprachnachricht von Ali - Einkaufshilfe",
      script: "Hi, ich bin's, Ali. Du, ich muss heute leider länger im Büro bleiben, weil wir ein wichtiges Projekt abschließen müssen. Ich werde erst sehr spät zu Hause sein. Kannst du bitte noch einkaufen gehen? Wir haben fast nichts mehr im Kühlschrank. Wir brauchen dringend Milch, Eier und ein frisches Brot für das Frühstück morgen früh. Die Bäckerei hat zum Glück bis 19:00 Uhr geöffnet. Falls du Geld brauchst, liegt noch etwas Bargeld auf dem Küchentisch. Ruf mich bitte kurz an, wenn du das liest. Danke dir, bis später!",
      questions: [
        {
          question: "Warum kommt Ali heute später nach Hause?",
          options: ["Er ist krank.", "Er muss im Büro ein wichtiges Projekt beenden.", "Er macht Sport."],
          correctIndex: 1
        },
        {
          question: "Was soll der Empfänger kaufen?",
          options: ["Cola und Pizza.", "Milch, Eier und Brot.", "Kaffee und Obst."],
          correctIndex: 1
        },
        {
          question: "Wo liegt das Geld für den Einkauf?",
          options: ["In der Jackentasche.", "Auf dem Küchentisch.", "Im Portemonnaie."],
          correctIndex: 1
        },
        {
          question: "Bis wann hat die Bäckerei geöffnet?",
          options: ["Bis 18:00 Uhr.", "Bis 19:00 Uhr.", "Bis 20:00 Uhr."],
          correctIndex: 1
        }
      ],
      vocabulary: [
        { word: "abschließen (hat abgeschlossen)", translation: "to finish / complete", urduTranslation: "مکمل کرنا / ختم کرنا", example: "Wir müssen das Projekt heute abschließen." },
        { word: "dringend", translation: "urgent / desperately", urduTranslation: "فوری طور پر / لازمی", example: "Ich brauche dringend Hilfe." },
        { word: "das Bargeld (Sg.)", translation: "cash", urduTranslation: "نقد رقم", example: "Ich bezahle lieber mit Bargeld." },
        { word: "der Kühlschrank, ⸚e", translation: "refrigerator", urduTranslation: "ریفریجریٹر / فریج", example: "Im Kühlschrank steht die Milch." }
      ]
    },
    speaking: {
      part1: {
        prompt: "Stellen Sie sich vor: Alltagsprobleme und Lösungen.",
        starters: [
          "Im Alltag habe ich manchmal Probleme mit...",
          "Wenn ein Gerät zu Hause kaputt ist, versuche ich...",
          "Ich finde es wichtig, ruhig zu bleiben, weil...",
          "Bei Konflikten mit anderen Leuten hilft es, wenn man...",
          "Ich frage oft meine Freunde um Hilfe, wenn..."
        ],
        model: "Im Alltag habe ich manchmal Probleme mit technischen Geräten, zum Beispiel wenn mein Laptop nicht funktioniert. Ich versuche dann zuerst, im Internet nach Lösungen zu suchen. Bei Konflikten in der Nachbarschaft finde ich es besonders wichtig, ruhig zu bleiben und direkt miteinander zu sprechen, um Missverständnisse schnell zu klären."
      },
      part2: {
        prompt: "Bildbeschreibung: Smartphone für kleine Kinder unter 6 Jahren.",
        imageDescription: "A small toddler under 3 years old sitting on the floor staring deeply into a bright smartphone screen, while a stack of colorful wooden traditional toys lies ignored in the background.",
        starters: [
          "Auf dem Bild sehe ich ein kleines Kind, das...",
          "Im Hintergrund liegen traditionelle Spielzeuge, aber...",
          "Ein großer Nachteil von Smartphones für Kinder ist...",
          "Ich finde, dass Kinder unter 6 Jahren...",
          "In meinem Heimatland spielen Kinder stattdessen..."
        ],
        model: "Dieses Bild zeigt das Thema 'Kinder und Technologie'. Man sieht ein kleines Kind, das intensiv auf ein Smartphone starrt und andere Spielzeuge ignoriert. Meiner Meinung nach ist ein Smartphone für Kinder unter 6 Jahren nicht gut, weil es der Gesundheit schadet und die Konzentration verschlechtert. Kinder sollten lieber draußen spielen, malen oder mit Freunden interagieren. In Pakistan spielen Kinder viel mehr an der frischen Luft als vor dem Bildschirm."
      },
      part3: {
        prompt: "Gemeinsam planen: Sie wollen für Kollegen eine Überraschungs-Abschiedsfeier planen.",
        partnerResponses: [
          { trigger: "hallo", reply: "Hallo! Ja, eine Überraschungsparty für unsere Kollegin Sarah ist eine hervorragende Idee! Wann wollen wir das machen?", intent: "begrüßung" },
          { trigger: "wann", reply: "Freitagabend um 17 Uhr direkt nach der Arbeit passt mir super. Wäre das gut für dich?", intent: "uhrzeit" },
          { trigger: "wo", reply: "Wir können den Besprechungsraum dekorieren, wenn der Chef es erlaubt. Ich kann ihn morgen fragen. Wäre das okay?", intent: "ort" },
          { trigger: "geschenk", reply: "Super Idee! Sie liebt Kaffeetrinken. Sollen wir ihr eine schöne Kaffeetasse und einen Gutschein für ihr Lieblingscafé schenken?", intent: "geschenk" },
          { trigger: "essen", reply: "Einverstanden. Jeder Kollege kann einen kleinen Snack oder Getränke mitbringen. Ich erstelle eine Liste, wer was mitbringt.", intent: "essen" }
        ],
        starters: [
          "Hallo! Lass uns eine Überraschungsparty für Sarah planen.",
          "Wann wollen wir feiern?",
          "Sollen wir im Büro feiern?",
          "Was können wir ihr schenken?",
          "Wer besorgt das Essen und die Getränke?"
        ],
        model: "A: Hallo! Lass uns eine Überraschungsfeier für Sarah planen.\nB: Ja, tolle Idee! Sie wechselt ja bald die Abteilung. Wann machen wir das?\nA: Ich schlage Freitagabend vor. Wir können direkt nach der Arbeit im Besprechungsraum feiern.\nB: Perfekt. Ich frage den Chef um Erlaubnis. Was schenken wir ihr?\nA: Da sie gerne Kaffee trinkt, können wir ihr eine bedruckte Tasse und einen Gutschein schenken. Jeder gibt 3 Euro.\nB: Super, ich sammle das Geld. Kümmerst du dich um die Musik?\nA: Ja, ich bringe einen Bluetooth-Lautsprecher mit. Für das Buffet bringt jeder Kollege einen Snack mit.\nB: Abgemacht! Das wird eine tolle Überraschung.\nA: Bis Freitag!\nB: Bis Freitag!"
      }
    },
    generalVocab: [
      { word: "der Konflikt, -e", translation: "conflict / dispute", urduTranslation: "تنازع / جھگڑا", example: "Wir müssen den Konflikt friedlich lösen." },
      { word: "das Missverständnis, -se", translation: "misunderstanding", urduTranslation: "غلط فہمی", example: "Es war nur ein kleines Missverständnis." },
      { word: "der Lärm (Sg.)", translation: "noise", urduTranslation: "شور", example: "Der Lärm stört meine Konzentration." },
      { word: "die Hausordnung, -en", translation: "house rules", urduTranslation: "مکان کے اصول و ضوابط", example: "Alle Mieter müssen die Hausordnung beachten." },
      { word: "der Frust (Sg.)", translation: "frustration", urduTranslation: "مایوسی / غصہ", example: "Ständiger Lärm verursacht Frust." },
      { word: "klären (hat geklärt)", translation: "to clarify / resolve", urduTranslation: "حل کرنا / صاف کرنا", example: "Wir haben das Problem in einem Gespräch geklärt." },
      { word: "beschweren (sich)", translation: "to complain", urduTranslation: "شکایت کرنا", example: "Ich beschwere mich über den Lärm." },
      { word: "der Vermieter, -", translation: "landlord", urduTranslation: "مکان مالک", example: "Ich schreibe einen Brief an den Vermieter." },
      { word: "ruhig", translation: "quiet / calm", urduTranslation: "پرسکون", example: "Meine Wohnung ist zum Glück sehr ruhig." },
      { word: "stressig", translation: "stressful", urduTranslation: "تھکا دینے والا / پریشان کن", example: "Mein Alltag ist zurzeit sehr stressig." }
    ],
    connectors: [
      { word: "weil", meaning: "because", urduMeaning: "کیونکہ", rule: "Subordinating connector.", example: "Ich beschwere mich, weil der Nachbar laut ist." },
      { word: "deshalb", meaning: "therefore", urduMeaning: "اس لئے", rule: "Adverbial connector.", example: "Er ist sehr laut, deshalb rufe ich den Vermieter an." },
      { word: "trotzdem", meaning: "nevertheless", urduMeaning: "اس کے باوجود / پھر بھی", rule: "Adverbial connector.", example: "Ich habe mit ihm gesprochen, trotzdem feiert er weiter." }
    ],
    grammarFocus: {
      title: "Die reflexiven Verben im Akkusativ und Dativ",
      explanation: "Reflexive verbs require a reflexive pronoun (mich/mir, dich/dir, sich) that matches the subject. Use Akkusativ if there is no other direct object in the clause, and Dativ if there is a direct object.",
      urduExplanation: "جرمن زبان میں کچھ کاموں کے ساتھ اپنے آپ کا ذکر (sich) ضروری ہوتا ہے۔ اگر جملے میں کوئی دوسرا مفعول (Direct object) نہ ہو تو Akkusativ (mich/dich) لگتا ہے، اور اگر ہو تو Dativ (mir/dir) لگاتے ہیں۔",
      examples: [
        "Ich beschwere mich über den Nachbarn. (Akkusativ - sich beschweren)",
        "Ich putze mir die Zähne. (Dativ - 'die Zähne' is the direct object)",
        "Du musst dich beeilen, sonst verpasst du den Zug. (Akkusativ - sich beeilen)"
      ]
    }
  },
  Einkaufen: {
    reading: {
      title: "Bauernmarkt vs. Supermarkt",
      text: "Das Einkaufsverhalten der Menschen hat sich in den letzten Jahren stark verändert. Während die meisten Leute ihre Lebensmittel schnell und günstig im großen Supermarkt kaufen, gewinnt der wöchentliche Bauernmarkt immer mehr an Beliebtheit. Auf dem Bauernmarkt verkaufen lokale Landwirte frisches Gemüse, Obst, Käse und Fleisch direkt aus der Region. Ein großer Vorteil ist die hohe Qualität und die Frische der Produkte. Zudem schont man die Umwelt, weil lange Transportwege entfallen. Allerdings sind die Preise auf dem Bauernmarkt meistens höher als im Discounter. Der Supermarkt hingegen punktet mit flexiblen Öffnungszeiten, einer riesigen Auswahl an internationalen Produkten und günstigen Sonderangeboten. Verbraucher müssen selbst entscheiden, ob sie beim Einkaufen mehr Wert auf Regionalität oder auf den Preis legen.",
      questions: [
        {
          question: "Was verkaufen Bauern auf dem Markt?",
          options: ["Internationale Kleidung.", "Regionale frische Lebensmittel.", "Gebrauchte Fahrräder."],
          correctIndex: 1,
          explanation: "Auf dem Markt verkaufen Bauern Gemüse, Obst, Käse und Fleisch direkt aus der Region."
        },
        {
          question: "Warum schont der Bauernmarkt die Umwelt?",
          options: ["Weil dort Plastiktüten verboten sind.", "Weil lange Transportwege entfallen.", "Weil es billiger ist."],
          correctIndex: 1,
          explanation: "Der Text sagt: 'Zudem schont man die Umwelt, weil lange Transportwege entfallen.'"
        },
        {
          question: "Was ist der Nachteil des Bauernmarkts?",
          options: ["Die schlechte Qualität.", "Die höheren Preise.", "Die unfreundlichen Verkäufer."],
          correctIndex: 1,
          explanation: "Im Text steht: 'Allerdings sind die Preise auf dem Bauernmarkt meistens höher als im Discounter.'"
        },
        {
          question: "Womit punktet der Supermarkt?",
          options: ["Mit frischer Milch direkt von der Kuh.", "Mit flexiblen Öffnungszeiten und niedrigen Preisen.", "Mit regionalen Spezialitäten."],
          correctIndex: 1,
          explanation: "Er punktet mit 'flexiblen Öffnungszeiten... und günstigen Sonderangeboten.'"
        },
        {
          question: "Worauf müssen Verbraucher beim Einkaufen selbst achten?",
          options: ["Ob sie bar oder mit Karte zahlen.", "Ob ihnen Regionalität oder der Preis wichtiger ist.", "Wann der Markt schließt."],
          correctIndex: 1,
          explanation: "Sie müssen entscheiden, 'ob sie beim Einkaufen mehr Wert auf Regionalität oder auf den Preis legen.'"
        }
      ],
      vocabulary: [
        { word: "der Bauernmarkt, ⸚e", translation: "farmers market", urduTranslation: "کسان بازار / ہفتہ وار بازار", example: "Ich kaufe mein Gemüse auf dem Bauernmarkt." },
        { word: "die Lebensmittel (Pl.)", translation: "groceries / food", urduTranslation: "غذائی اشیاء / راشن", example: "Lebensmittel sind teurer geworden." },
        { word: "schonen (hat geschont)", translation: "to protect / spare", urduTranslation: "بچانا / حفاظت کرنا (ماحول کی)", example: "Bio-Produkte schonen die Umwelt." },
        { word: "der Discounter, -", translation: "discount supermarket", urduTranslation: "سستا سپر مارکیٹ", example: "Aldi und Lidl sind bekannte Discounter." },
        { word: "die Auswahl, -en", translation: "selection / choice", urduTranslation: "انتخاب / اقسام", example: "Der Supermarkt hat eine große Auswahl an Käse." },
        { word: "günstig", translation: "cheap / reasonable", urduTranslation: "مناسب قیمت / ارزاں", example: "Obst ist im Sommer besonders günstig." }
      ],
      grammarExplanation: {
        rule: "Indirekte Fragen mit 'ob' (Indirect yes/no questions)",
        description: "Indirect questions are subordinate clauses. If the direct question is a yes/no question, the indirect question starts with 'ob' (whether/if) and the conjugated verb is pushed to the very end.",
        urduHint: "جب ہم بالواسطہ سوال (indirect question) پوچھیں جس کا جواب ہاں یا نہ ہو، تو ہم 'ob' (آیا کہ) استعمال کرتے ہیں، اور ورب بالکل آخر میں لگتا ہے۔",
        example: "Ich möchte wissen, ob der Supermarkt heute geöffnet hat."
      }
    },
    writing: {
      type: "informal",
      recipient: "einen Freund (Marcus)",
      prompt: "Dein Freund Marcus möchte wissen, wo er in deiner Stadt am besten frische Lebensmittel einkaufen kann. Schreibe ihm (ca. 100-120 Wörter).",
      leitpunkte: [
        "Beschreibe Einkaufsmöglichkeiten in deiner Stadt.",
        "Erkläre die Vorteile des Bauernmarkts gegenüber dem Supermarkt.",
        "Berichte, wo du persönlich am liebsten einkaufst.",
        "Schlage vor, am Samstag gemeinsam einkaufen zu gehen."
      ],
      modelAnswer: "Lieber Marcus,\n\nwie geht es dir? Ich schreibe dir, weil du mich nach guten Einkaufsmöglichkeiten gefragt hast. In unserer Stadt gibt es viele Supermärkte, aber auch einen tollen Bauernmarkt jeden Samstag am Marktplatz.\n\nIch empfehle dir den Bauernmarkt, weil die Lebensmittel dort viel frischer sind als im Supermarkt. Außerdem unterstützt man direkt die lokalen Bauern aus der Region.\n\nIch persönlich kaufe am liebsten auf dem Markt mein Gemüse und Fleisch, obwohl es etwas teurer ist. Für Nudeln oder Getränke gehe ich danach in den Supermarkt.\n\nWollen wir am Samstagvormittag um 10 Uhr gemeinsam zum Bauernmarkt gehen? Danach können wir zusammen kochen.\n\nLiebe Grüße,\nSalman",
      reusablePhrases: [
        "Ich schreibe dir, weil du mich gefragt hast.",
        "In unserer Stadt gibt es viele Möglichkeiten.",
        "Ich empfehle dir den Markt, weil...",
        "Ich persönlich kaufe am liebsten bei...",
        "Wollen wir am Samstag gemeinsam gehen?"
      ],
      commonMistakes: [
        "Incorrect spelling of 'Lebensmittel' (often missing the double 't').",
        "Using formal 'Ihre Stadt' instead of informal 'deine Stadt' to your friend Marcus.",
        "Placing the verb incorrectly in the 'weil' clause (e.g., *weil die Lebensmittel sind frischer*)."
      ]
    },
    listening: {
      type: "Gespräch",
      title: "Gespräch an der Supermarktkasse",
      script: "A: Guten Tag. Haben Sie eine Kundenkarte von unserem Markt?\nB: Guten Tag. Nein, eine Kundenkarte habe ich leider nicht. Aber ich möchte gerne mit Karte bezahlen, geht das?\nA: Ja, natürlich. Ab 10 Euro können Sie bei uns kontaktlos mit Karte oder Smartphone bezahlen. Das macht dann insgesamt 18 Euro und 50 Cent.\nB: Perfekt, ich halte mein Smartphone kurz an das Gerät. Hat es geklappt?\nA: Ja, wunderbar. Brauchen Sie den Kassenbon?\nB: Ja, bitte, legen Sie ihn mir in die Tüte. Hätten Sie vielleicht auch noch eine Papiertüte für mich? Meine Tasche ist leider schon voll.\nA: Gerne, die Papiertüte kostet 30 Cent extra. Ich buche das dazu. Das macht dann insgesamt 18 Euro und 80 Cent.\nB: Alles klar, vielen Dank und einen schönen Tag noch!\nA: Danke ebenfalls, auf Wiedersehen!",
      questions: [
        {
          question: "Besitzt der Kunde eine Kundenkarte?",
          options: ["Ja, er zeigt sie vor.", "Nein, er hat keine Kundenkarte.", "Er beantragt eine neue."],
          correctIndex: 1
        },
        {
          question: "Wie bezahlt der Kunde?",
          options: ["In bar mit einem 50-Euro-Schein.", "Kontaktlos mit dem Smartphone.", "Mit einer Kreditkarte aus Gold."],
          correctIndex: 1
        },
        {
          question: "Was braucht der Kunde zusätzlich, weil seine Tasche voll ist?",
          options: ["Einen Einkaufswagen.", "Eine Papiertüte.", "Einen Kassenbon."],
          correctIndex: 1
        },
        {
          question: "Wie viel kostet die Papiertüte extra?",
          options: ["10 Cent", "30 Cent", "50 Cent."],
          correctIndex: 1
        }
      ],
      vocabulary: [
        { word: "die Kundenkarte, -n", translation: "loyalty card", urduTranslation: "کسٹمر کارڈ / وفاداری کارڈ", example: "Mit der Kundenkarte sammeln Sie Punkte." },
        { word: "kontaktlos", translation: "contactless", urduTranslation: "بغیر چھوئے ادائیگی", example: "Kontaktloses Bezahlen ist sehr schnell." },
        { word: "der Kassenbon, -s", translation: "receipt", urduTranslation: "خریداری کی رسید", example: "Möchten Sie den Kassenbon mitnehmen?" },
        { word: "die Papiertüte, -n", translation: "paper bag", urduTranslation: "کاغذ کا تھیلا", example: "Papiertüten sind besser für die Umwelt als Plastiktüten." }
      ]
    },
    speaking: {
      part1: {
        prompt: "Stellen Sie sich vor: Einkaufen und Konsumverhalten.",
        starters: [
          "Ich gehe meistens im... einkaufen, weil...",
          "Ich vergleiche gerne die Preise, um...",
          "Beim Einkaufen ist mir wichtig, dass...",
          "Online-Shopping finde ich..., weil...",
          "In meinem Heimatland kauft man Lebensmittel..."
        ],
        model: "Ich gehe meistens im Supermarkt einkaufen, weil es dort sehr praktisch und günstig ist. Beim Einkaufen ist mir wichtig, dass die Produkte frisch sind. Online-Shopping mache ich nur für Elektronik oder Kleidung, weil es Zeit spart. In Pakistan kauft man frische Lebensmittel fast jeden Tag auf dem traditionellen Basar."
      },
      part2: {
        prompt: "Bildbeschreibung: Bauernmarkt vs. Supermarkt.",
        imageDescription: "A split image: On the left, a traditional wooden market stall with fresh, colorful vegetables and friendly local farmers. On the right, a massive modern supermarket aisle with neatly arranged plastic-wrapped packaged foods.",
        starters: [
          "Auf dem linken Bild sieht man einen...",
          "Auf dem rechten Bild ist ein moderner...",
          "Auf dem Markt einkaufen schont die...",
          "Im Supermarkt findet man dagegen...",
          "Ich bevorzuge den Bauernmarkt, weil..."
        ],
        model: "Dieses Bild zeigt das Thema 'Lebensmittel einkaufen'. Links sehen wir einen Bauernmarkt mit frischen, regionalen Produkten. Rechts ist ein moderner Supermarkt. Ich finde den Bauernmarkt viel besser, weil man dort frisches Gemüse direkt vom Bauern kaufen kann, das nicht in Plastik verpackt ist. Das schont die Umwelt. Aber im Supermarkt sind die Öffnungszeiten oft praktischer."
      },
      part3: {
        prompt: "Gemeinsam planen: Sie möchten mit Ihrem Partner ein Abendessen für Freunde organisieren (Rezept, Einkauf, Vorbereitung).",
        partnerResponses: [
          { trigger: "hallo", reply: "Hallo! Ja, das Abendessen mit unseren Freunden am Samstag wird sicher toll. Was wollen wir kochen?", intent: "begrüßung" },
          { trigger: "kochen", reply: "Oh, Nudeln mit Tomatensoße und frischem Salat klingt einfach und lecker! Sollen wir auch ein Dessert machen?", intent: "rezept" },
          { trigger: "einkaufen", reply: "Gute Idee! Lass uns eine Einkaufsliste schreiben. Wer kauft die Zutaten? Gehst du in den Supermarkt?", intent: "einkauf" },
          { trigger: "zeit", reply: "Am Samstag um 18 Uhr kommen unsere Gäste. Sollen wir uns um 16 Uhr in der Küche treffen, um alles vorzubereiten?", intent: "uhrzeit" },
          { trigger: "getränke", reply: "Super! Ich besorge Cola, Mineralwasser und etwas Saft. Bringt jemand Musik mit?", intent: "getränke" }
        ],
        starters: [
          "Hallo! Lass uns das Abendessen mit unseren Freunden planen.",
          "Was wollen wir für unsere Gäste kochen?",
          "Wann wollen wir einkaufen gehen?",
          "Ich schreibe eine Einkaufsliste, und du?",
          "Sollen wir uns um 16 Uhr zum Kochen treffen?"
        ],
        model: "A: Hallo! Lass uns das Abendessen für unsere Freunde am Samstag planen.\nB: Ja, tolle Idee! Was wollen wir für sie kochen?\nA: Ich schlage vor, dass wir Nudeln mit einer leckeren hausgemachten Tomatensoße und einen großen frischen Salat machen.\nB: Das klingt super und schmeckt jedem! Sollen wir auch ein Dessert machen, vielleicht ein Eis mit Erdbeeren?\nA: Ja, hervorragend. Ich schreibe eine Einkaufsliste. Wann gehen wir einkaufen?\nB: Ich kann am Freitagnachmittag nach der Arbeit im Supermarkt alles einkaufen. Kaufst du die Getränke?\nA: Ja, ich besorge Mineralwasser und Fruchtsäfte. Wann treffen wir uns am Samstag zur Vorbereitung?\nB: Unsere Gäste kommen um 18:00 Uhr. Treffen wir uns um 16:00 Uhr bei mir in der Küche zum Kochen?\nA: Abgemacht, das gibt uns genug Zeit. Ich freue mich schon!\nB: Ich mich auch, bis Samstag!"
      }
    },
    generalVocab: [
      { word: "der Supermarkt, ⸚e", translation: "supermarket", urduTranslation: "سپر مارکیٹ", example: "Ich gehe im Supermarkt einkaufen." },
      { word: "die Lebensmittel (Pl.)", translation: "groceries / food supplies", urduTranslation: "راشن / غذائی اشیاء", example: "Lebensmittel werden teurer." },
      { word: "die Auswahl, -en", translation: "selection / choice", urduTranslation: "اقسام / رینج", example: "Hier gibt es eine große Auswahl." },
      { word: "der Kassenbon, -s", translation: "receipt", urduTranslation: "خریداری کی رسید", example: "Brauchen Sie den Kassenbon?" },
      { word: "günstig", translation: "cheap / reasonable", urduTranslation: "سستا", example: "Das Angebot ist sehr günstig." },
      { word: "die Tüte, -n", translation: "bag (paper/plastic)", urduTranslation: "تھیلی / لفافہ", example: "Ich brauche eine Papiertüte." },
      { word: "die Kundenkarte, -n", translation: "loyalty card", urduTranslation: "کسٹمر کارڈ", example: "Zeigen Sie Ihre Kundenkarte vor." },
      { word: "umweltfreundlich", translation: "eco-friendly", urduTranslation: "ماحول دوست", example: "Papiertüten sind umweltfreundlich." },
      { word: "bezahlen (hat bezahlt)", translation: "to pay", urduTranslation: "ادائیگی کرنا", example: "Kann ich mit Karte bezahlen?" },
      { word: "das Sonderangebot, -e", translation: "special offer / sale", urduTranslation: "خصوصی رعایت / سیل", example: "Erdbeeren sind heute im Sonderangebot." }
    ],
    connectors: [
      { word: "weil", meaning: "because", urduMeaning: "کیونکہ", rule: "Subordinating connector.", example: "Ich gehe zum Markt, weil das Gemüse dort frisch ist." },
      { word: "obwohl", meaning: "although", urduMeaning: "اگرچہ", rule: "Subordinating connector.", example: "Ich kaufe es, obwohl es teuer ist." },
      { word: "deshalb", meaning: "therefore", urduMeaning: "اس لئے", rule: "Adverbial connector.", example: "Es ist im Sonderangebot, deshalb kaufe ich es." }
    ],
    grammarFocus: {
      title: "Die indirekten Fragen mit 'ob' und Fragewörtern",
      explanation: "Indirect questions are subordinate clauses, which means the conjugated verb is pushed to the very end. Yes/no questions start with 'ob', and open questions start with the question word (wann, wo, wie, wer, was).",
      urduExplanation: "جب ہم بالواسطہ سوال (Indirect questions) بناتے ہیں، تو جملے کا ورب آخر میں چلا جاتا ہے۔ ہاں/نہ والے سوال 'ob' سے اور دوسرے سوال اپنے مخصوص سوالیہ لفظ (wie, wo) سے شروع ہوتے ہیں۔",
      examples: [
        "Ich möchte wissen, ob der Bauernmarkt am Samstag geöffnet ist.",
        "Kannst du mir sagen, wo man hier frischen Käse kauft?",
        "Ich frage mich, wie viel die Papiertüte extra kostet."
      ]
    }
  }
};
