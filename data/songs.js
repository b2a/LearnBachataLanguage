import { CATALOG } from './catalog.js';
import { TITLES_ES } from './titles-es.js';

/**
 * Song-Katalog
 * ------------------------------------------------------------------
 * Jeder Eintrag beschreibt einen Song. Neue Songs einfach hinten anhängen
 * und in data/units.js einer Unit zuordnen.
 *
 * Felder:
 *  id          eindeutige ID (nur a-z, 0-9, -)
 *  title       Songtitel, wie er angezeigt wird
 *  artist      Original-Interpret
 *  remix       Remix / Version (optional)
 *  lang        Sprache des Songtexts: 'en' | 'es' | 'ro' | ...
 *  file        exakter Dateiname auf deiner Festplatte (für die automatische Zuordnung)
 *  match       weitere Suchbegriffe, falls der Dateiname anders aussieht
 *  lyrics      Suchanfrage für die Lyrics-Datenbank LRCLIB
 *  hue         Farbton (0–360) für das Cover
 *  level       1 = leicht, 2 = mittel, 3 = schwer
 *  mood        Stimmung in einem Wort
 *  title_lesson  Mini-Lektion rund um den Songtitel
 *  vocab       Wortfeld zum Song: { term, de, note? }
 *
 * Hinweis: Songtexte sind urheberrechtlich geschützt und werden daher NICHT
 * im Repo gespeichert. Die App lädt sie zur Laufzeit (LRCLIB) oder du fügst
 * sie selbst ein. Sie bleiben nur in deinem Browser.
 */
export const SONGS = [
  {
    id: 'bad',
    title: 'Bad',
    artist: 'Bishop Briggs',
    remix: 'DJ Cat Bachata Remix',
    lang: 'en',
    file: 'Bishop Briggs - Bad (DJ Cat Bachata Remix) (128kbit_AAC).mp3',
    match: ['bishop briggs bad'],
    lyrics: { track: 'Bad', artist: 'Bishop Briggs' },
    hue: 352, level: 1, mood: 'trotzig',
    title_lesson: {
      phrase: 'Bad',
      parts: [{ w: 'bad', g: 'schlecht / schlimm / böse' }],
      meaning: 'Je nach Zusammenhang: schlecht, schlimm oder böse. In Songs oft auch als Verstärker: „I want you so bad“ = „Ich will dich so sehr“.',
      grammar: {
        title: 'Unregelmäßige Steigerung: bad – worse – worst',
        text: '„bad“ wird nicht mit -er/-est gesteigert. Diese drei Formen tauchen in Liebesliedern ständig auf. „worst“ brauchst du gleich wieder bei „At Your Worst“.',
        examples: [
          { en: 'This is bad.', de: 'Das ist schlecht.' },
          { en: 'It got worse.', de: 'Es wurde schlimmer.' },
          { en: 'the worst day of my life', de: 'der schlimmste Tag meines Lebens' },
          { en: 'I want you so bad.', de: 'Ich will dich so sehr. (umgangssprachlich)' },
        ],
      },
    },
    vocab: [
      { term: 'bad', de: 'schlecht, schlimm, böse' },
      { term: 'worse', de: 'schlechter, schlimmer' },
      { term: 'worst', de: 'am schlechtesten, der/die/das schlimmste' },
      { term: 'badly', de: 'schlecht (Adverb); dringend', note: 'I need you badly = Ich brauche dich dringend' },
      { term: 'to feel bad', de: 'sich schlecht fühlen; ein schlechtes Gewissen haben' },
      { term: 'not bad', de: 'nicht schlecht (= ziemlich gut)' },
    ],
  },
  {
    id: 'at-your-worst',
    title: 'At Your Worst',
    artist: 'Calum Scott',
    remix: 'DJ Cat Bachata Remix',
    lang: 'en',
    file: 'Calum-Scott-At-Your-Worst-_DJ-Cat-Bachata-Remix_-_160kbit_Opus_.mp3',
    match: ['calum scott at your worst', 'at your worst'],
    lyrics: { track: 'At Your Worst', artist: 'Calum Scott' },
    hue: 205, level: 1, mood: 'zärtlich',
    title_lesson: {
      phrase: 'At Your Worst',
      parts: [{ w: 'at', g: 'an, bei, in' }, { w: 'your', g: 'dein(e)' }, { w: 'worst', g: 'Schlimmstes' }],
      meaning: 'Wörtlich „bei deinem Schlimmsten“, gemeint ist: „wenn es dir am schlechtesten geht“ oder „wenn du dich von deiner schlechtesten Seite zeigst“. Wer dich so liebt, liebt dich bedingungslos.',
      grammar: {
        title: 'at + Possessiv + Superlativ',
        text: 'Mit „at my/your/her best“ bzw. „worst“ beschreibst du einen Zustand: in Höchstform oder auf dem Tiefpunkt. Ein Superlativ wird dabei zum Nomen.',
        examples: [
          { en: 'I love you at your worst.', de: 'Ich liebe dich auch, wenn es dir am schlechtesten geht.' },
          { en: 'She is at her best in the morning.', de: 'Morgens ist sie in Höchstform.' },
          { en: 'At best, it is a mistake.', de: 'Bestenfalls ist es ein Fehler.' },
        ],
      },
    },
    vocab: [
      { term: 'at your worst', de: 'wenn es dir am schlechtesten geht' },
      { term: 'at your best', de: 'in Höchstform' },
      { term: 'to stay', de: 'bleiben' },
      { term: 'to hold', de: 'halten, festhalten' },
      { term: 'to forgive', de: 'vergeben, verzeihen' },
      { term: 'unconditional', de: 'bedingungslos' },
    ],
  },
  {
    id: 'feel-so-cold',
    title: 'Feel So Cold',
    artist: 'Carpetman',
    remix: 'DJ Cat Bachata Remix',
    lang: 'en',
    file: 'Carpetman - Feel so cold (DJ Cat Bachata Remix) (128kbit_AAC).mp3',
    match: ['carpetman feel so cold', 'feel so cold'],
    lyrics: { track: 'Feel So Cold', artist: 'Carpetman' },
    hue: 195, level: 1, mood: 'einsam',
    title_lesson: {
      phrase: 'Feel So Cold',
      parts: [{ w: 'feel', g: 'fühlen, sich fühlen' }, { w: 'so', g: 'so, sehr' }, { w: 'cold', g: 'kalt' }],
      meaning: '„Fühlt sich so kalt an“ oder „(Ich) fühle mich so kalt“. Das Subjekt fällt in Songs oft weg.',
      grammar: {
        title: 'feel + Adjektiv (nicht Adverb!)',
        text: 'Nach „feel“, „look“, „sound“, „taste“ steht ein Adjektiv: „I feel cold“, nicht „I feel coldly“. Im Deutschen gibt es diesen Unterschied nicht, deshalb ist das ein typischer Fehler.',
        examples: [
          { en: 'I feel cold.', de: 'Mir ist kalt. / Ich fühle mich kalt.' },
          { en: 'You look tired.', de: 'Du siehst müde aus.' },
          { en: 'That sounds good.', de: 'Das klingt gut.' },
          { en: 'It feels so right.', de: 'Es fühlt sich so richtig an.' },
        ],
      },
    },
    vocab: [
      { term: 'cold', de: 'kalt; Kälte' },
      { term: 'to feel', de: 'fühlen, sich fühlen (felt – felt)' },
      { term: 'so', de: 'so, sehr (Verstärker)' },
      { term: 'numb', de: 'taub, gefühllos', note: 'das b wird nicht gesprochen: [nʌm]' },
      { term: 'to freeze', de: 'frieren, gefrieren (froze – frozen)' },
      { term: 'warmth', de: 'Wärme' },
    ],
  },
  {
    id: 'whats-left-of-you',
    title: "What's Left of You",
    artist: 'Chord Overstreet',
    remix: 'DJ Cat Bachata Remix',
    lang: 'en',
    file: "Chord Overstreet - What's Left Of You (DJ Cat Bachata Remix) (128kbit_AAC).mp3",
    match: ['chord overstreet what s left of you', 'what s left of you'],
    lyrics: { track: "What's Left of You", artist: 'Chord Overstreet' },
    hue: 28, level: 2, mood: 'verletzlich',
    title_lesson: {
      phrase: "What's Left of You",
      parts: [{ w: "what's", g: 'was ist (= what is)' }, { w: 'left', g: 'übrig' }, { w: 'of', g: 'von' }, { w: 'you', g: 'dir' }],
      meaning: '„Was von dir übrig ist“: die Reste eines Menschen nach einer schweren Zeit. Wer das liebt, liebt auch die Scherben.',
      grammar: {
        title: 'to be left = übrig sein',
        text: '„left“ ist hier das Partizip von „leave“ (lassen/verlassen) und bedeutet „übrig“. Achtung, Teekesselchen: „left“ heißt auch „links“ und „verlassen“.',
        examples: [
          { en: "There's nothing left.", de: 'Es ist nichts mehr übrig.' },
          { en: 'Turn left.', de: 'Biege links ab.' },
          { en: 'She left me.', de: 'Sie hat mich verlassen.' },
          { en: "what's left of my heart", de: 'was von meinem Herzen übrig ist' },
        ],
      },
    },
    vocab: [
      { term: 'left', de: 'übrig; links; verlassen (Vergangenheit von leave)' },
      { term: 'to leave', de: 'verlassen, (übrig) lassen (left – left)' },
      { term: 'piece', de: 'Stück, Teil' },
      { term: 'broken', de: 'gebrochen, kaputt' },
      { term: 'to fall apart', de: 'zerfallen, zusammenbrechen' },
      { term: 'to pick up the pieces', de: 'die Scherben aufsammeln, neu anfangen' },
    ],
  },
  {
    id: 'learn-to-love',
    title: 'Learn To Love',
    artist: 'DJ Cat',
    remix: 'Bachata Version',
    lang: 'en',
    file: 'DJ Cat  - Learn To Love  (Bachata Version) (128kbit_AAC).mp3',
    match: ['learn to love'],
    lyrics: { track: 'Learn To Love', artist: '' },
    hue: 330, level: 1, mood: 'hoffnungsvoll',
    title_lesson: {
      phrase: 'Learn To Love',
      parts: [{ w: 'learn', g: 'lernen' }, { w: 'to', g: 'zu' }, { w: 'love', g: 'lieben' }],
      meaning: '„Lieben lernen“: Liebe als etwas, das man üben kann, so wie eine neue Sprache.',
      grammar: {
        title: 'Verb + to + Infinitiv',
        text: 'Nach vielen Verben folgt „to + Grundform“: learn to, want to, need to, try to, decide to. Und Vorsicht: „learn“ = lernen, „teach“ = jemandem etwas beibringen. „Teach me to love“, nicht „learn me“!',
        examples: [
          { en: 'I want to stay.', de: 'Ich will bleiben.' },
          { en: 'You need to know.', de: 'Du musst es wissen.' },
          { en: 'Teach me how to dance.', de: 'Bring mir bei, wie man tanzt.' },
          { en: "I'm trying to forget.", de: 'Ich versuche zu vergessen.' },
        ],
      },
    },
    vocab: [
      { term: 'to learn', de: 'lernen' },
      { term: 'to teach', de: 'lehren, beibringen (taught – taught)' },
      { term: 'to try', de: 'versuchen' },
      { term: 'to need', de: 'brauchen, müssen' },
      { term: 'to trust', de: 'vertrauen' },
      { term: 'to let go', de: 'loslassen' },
    ],
  },
  {
    id: 'devils-cigarette',
    title: "The Devil's Cigarette",
    artist: 'DJ Cat',
    remix: 'Bachata Impro Cover',
    lang: 'en',
    file: 'DJ Cat  - The Devil’s Cigarette (Bachata Impro Cover) (128kbit_AAC).mp3',
    match: ['devil s cigarette', 'devils cigarette'],
    lyrics: { track: "The Devil's Cigarette", artist: '' },
    hue: 12, level: 3, mood: 'düster',
    title_lesson: {
      phrase: "The Devil's Cigarette",
      parts: [{ w: 'the', g: 'der/die/das' }, { w: "devil's", g: 'des Teufels' }, { w: 'cigarette', g: 'Zigarette' }],
      meaning: '„Die Zigarette des Teufels“: ein Bild für eine Versuchung, die man nicht loslassen kann.',
      grammar: {
        title: "Besitz mit 's",
        text: "Englisch zeigt Besitz mit 's: the devil's cigarette = die Zigarette des Teufels. Bei Pluralen auf -s nur ein Apostroph: my parents' house.",
        examples: [
          { en: "my mother's voice", de: 'die Stimme meiner Mutter' },
          { en: "the devil's game", de: 'das Spiel des Teufels' },
          { en: "my friends' secrets", de: 'die Geheimnisse meiner Freunde' },
        ],
      },
    },
    vocab: [
      { term: 'devil', de: 'Teufel', note: 'Aussprache [ˈdɛvəl]' },
      { term: 'smoke', de: 'Rauch; rauchen' },
      { term: 'to burn', de: 'brennen, verbrennen' },
      { term: 'ash', de: 'Asche' },
      { term: 'temptation', de: 'Versuchung' },
      { term: 'sin', de: 'Sünde' },
    ],
  },
  {
    id: 'radioactive',
    title: 'Radioactive',
    artist: 'Imagine Dragons & Cathrine Lassen',
    remix: 'Mashup · DJ Cat Bachata Remix',
    lang: 'en',
    file: 'DJ Cat - Imagine Dragons & Cathrine Lassen - Radioactive (Mashup) (DJ Cat Bachata Remix).mp3',
    match: ['imagine dragons', 'radioactive'],
    lyrics: { track: 'Radioactive', artist: 'Imagine Dragons' },
    hue: 95, level: 2, mood: 'episch',
    title_lesson: {
      phrase: 'Radioactive',
      parts: [{ w: 'radio-', g: 'Strahlung' }, { w: '-active', g: 'aktiv' }],
      meaning: '„Radioaktiv“: Bild für jemanden, der nach einer Katastrophe verändert und voller Energie aufwacht.',
      grammar: {
        title: 'Present Progressive: gerade passiert es',
        text: 'Mit „am/is/are + -ing“ beschreibst du, was genau jetzt passiert. Songs lieben diese Form, weil sie unmittelbar wirkt. „I\'m waking up“ = Ich wache (gerade) auf.',
        examples: [
          { en: "I'm waking up.", de: 'Ich wache (gerade) auf.' },
          { en: "I'm breathing in.", de: 'Ich atme ein.' },
          { en: "We're dancing.", de: 'Wir tanzen (gerade).' },
        ],
      },
    },
    vocab: [
      { term: 'radioactive', de: 'radioaktiv' },
      { term: 'to wake up', de: 'aufwachen (woke – woken)' },
      { term: 'bone', de: 'Knochen' },
      { term: 'dust', de: 'Staub' },
      { term: 'to breathe', de: 'atmen', note: 'breath = der Atem (Nomen), breathe = atmen (Verb)' },
      { term: 'age', de: 'Alter; Zeitalter' },
    ],
  },
  {
    id: 'power',
    title: 'Power',
    artist: 'Isak Danielson',
    remix: 'DJ Cat Bachata Remix',
    lang: 'en',
    file: 'DJ Cat - Isak Danielson - Power (DJ Cat Bachata Remix).mp3',
    match: ['isak danielson power', 'isak danielson'],
    lyrics: { track: 'Power', artist: 'Isak Danielson' },
    hue: 265, level: 2, mood: 'kraftvoll',
    title_lesson: {
      phrase: 'Power',
      parts: [{ w: 'power', g: 'Macht, Kraft, Strom' }],
      meaning: 'Macht oder Kraft, auch die Macht, die ein Mensch über uns hat.',
      grammar: {
        title: 'Wortfamilien mit -ful und -less',
        text: '-ful heißt „voll von“, -less heißt „ohne“. Mit diesen zwei Endungen verdoppelst du deinen Wortschatz: power → powerful / powerless.',
        examples: [
          { en: 'powerful', de: 'mächtig, kraftvoll' },
          { en: 'powerless', de: 'machtlos' },
          { en: 'hopeless', de: 'hoffnungslos' },
          { en: 'beautiful', de: 'schön (voll Schönheit)' },
        ],
      },
    },
    vocab: [
      { term: 'power', de: 'Macht, Kraft' },
      { term: 'powerful', de: 'mächtig, kraftvoll' },
      { term: 'powerless', de: 'machtlos' },
      { term: 'to give in', de: 'nachgeben' },
      { term: 'weak', de: 'schwach' },
      { term: 'control', de: 'Kontrolle; kontrollieren' },
    ],
  },
  {
    id: 'hurricane',
    title: 'Hurricane',
    artist: 'Josh Alexander',
    remix: 'DJ Cat Bachata Remix',
    lang: 'en',
    file: 'DJ Cat - Josh Alexander - Hurricane (DJ Cat Bachata Remix).mp3',
    match: ['josh alexander hurricane', 'hurricane'],
    lyrics: { track: 'Hurricane', artist: 'Josh Alexander' },
    hue: 180, level: 2, mood: 'stürmisch',
    title_lesson: {
      phrase: 'Hurricane',
      parts: [{ w: 'hurricane', g: 'Hurrikan, Wirbelsturm' }],
      meaning: 'Ein Wirbelsturm, meist als Bild für eine Liebe oder einen Menschen, der alles durcheinanderwirbelt.',
      grammar: {
        title: 'Metapher vs. Vergleich',
        text: 'Ein Vergleich nutzt „like“ oder „as“: „You\'re like a hurricane“. Eine Metapher lässt es weg: „You\'re a hurricane“. Songs nutzen beides ständig. Wenn du das erkennst, verstehst du die Bilder.',
        examples: [
          { en: "You're like a hurricane.", de: 'Du bist wie ein Wirbelsturm.' },
          { en: "You're a hurricane.", de: 'Du bist ein Wirbelsturm.' },
          { en: 'as cold as ice', de: 'so kalt wie Eis' },
        ],
      },
    },
    vocab: [
      { term: 'hurricane', de: 'Hurrikan, Wirbelsturm' },
      { term: 'storm', de: 'Sturm' },
      { term: 'the eye of the storm', de: 'das Auge des Sturms' },
      { term: 'to tear apart', de: 'auseinanderreißen (tore – torn)' },
      { term: 'calm', de: 'ruhig; Ruhe', note: 'das l ist stumm: [kɑːm]' },
      { term: 'to spin', de: 'sich drehen, wirbeln' },
    ],
  },
  {
    id: 'running',
    title: 'Running',
    artist: 'NF',
    remix: 'DJ Cat Bachata Remix',
    lang: 'en',
    file: 'DJ Cat - NF - RUNNING (DJ Cat Bachata Remix).mp3',
    match: ['nf running'],
    lyrics: { track: 'Running', artist: 'NF' },
    hue: 220, level: 3, mood: 'getrieben',
    title_lesson: {
      phrase: 'Running',
      parts: [{ w: 'running', g: 'laufend, rennend; das Laufen' }],
      meaning: '„Rennen“, hier vor allem: vor sich selbst und den eigenen Problemen davonlaufen.',
      grammar: {
        title: 'run + Präposition',
        text: 'Die Präposition verändert die Bedeutung: run from (fliehen vor), run away (weglaufen), run into (zufällig treffen), run out of (ausgehen, nicht mehr haben). Unregelmäßig: run – ran – run.',
        examples: [
          { en: "I'm running from my past.", de: 'Ich laufe vor meiner Vergangenheit weg.' },
          { en: 'We ran out of time.', de: 'Uns ist die Zeit ausgegangen.' },
          { en: 'I ran into her.', de: 'Ich bin ihr zufällig begegnet.' },
        ],
      },
    },
    vocab: [
      { term: 'to run away', de: 'weglaufen' },
      { term: 'to run from', de: 'fliehen vor' },
      { term: 'to face', de: 'sich stellen, ins Auge sehen' },
      { term: 'past', de: 'Vergangenheit' },
      { term: 'fear', de: 'Angst' },
      { term: 'to hide', de: 'verstecken, sich verstecken (hid – hidden)' },
    ],
  },
  {
    id: 'dive',
    title: 'Dive',
    artist: 'Salvatore Ganacci feat. Enya & Alex Aris',
    remix: 'DJ Cat Bachata Remix',
    lang: 'en',
    file: 'DJ Cat - Salvatore Ganacci - Dive feat  Enya & Alex Aris (DJ Cat Bachata Remix).mp3',
    match: ['salvatore ganacci dive', 'ganacci'],
    lyrics: { track: 'Dive', artist: 'Salvatore Ganacci' },
    hue: 190, level: 1, mood: 'schwebend',
    title_lesson: {
      phrase: 'Dive',
      parts: [{ w: 'dive', g: 'tauchen, (hinein)springen' }],
      meaning: '„Tauch ein!“ oder „Spring!“: sich fallen lassen, ohne zu wissen, wie tief es ist.',
      grammar: {
        title: 'Der Imperativ ist die Grundform',
        text: 'Befehle sind im Englischen kinderleicht: einfach die Grundform. Verneint mit „don\'t“. Songtitel nutzen das oft: Dive! Stay! Don\'t go!',
        examples: [
          { en: 'Dive in!', de: 'Tauch ein! / Spring rein!' },
          { en: "Don't look down.", de: 'Schau nicht nach unten.' },
          { en: 'Hold my hand.', de: 'Halte meine Hand.' },
        ],
      },
    },
    vocab: [
      { term: 'to dive', de: 'tauchen, springen (dove/dived – dived)' },
      { term: 'deep', de: 'tief' },
      { term: 'ocean', de: 'Ozean' },
      { term: 'to sink', de: 'sinken (sank – sunk)' },
      { term: 'surface', de: 'Oberfläche' },
      { term: 'to float', de: 'schweben, treiben' },
    ],
  },
  {
    id: 'show-me-the-part',
    title: 'Show Me the Part of You You Hide',
    artist: 'DJ Cat',
    remix: 'Bachata Version',
    lang: 'en',
    file: 'DJ Cat - Show Me the Part of You You Hide (Bachata Version) (128kbit_AAC).mp3',
    match: ['show me the part of you'],
    lyrics: { track: 'Show Me the Part of You You Hide', artist: '' },
    hue: 300, level: 2, mood: 'intim',
    title_lesson: {
      phrase: 'Show Me the Part of You You Hide',
      parts: [{ w: 'show me', g: 'zeig mir' }, { w: 'the part of you', g: 'den Teil von dir' }, { w: 'you hide', g: '(den) du versteckst' }],
      meaning: '„Zeig mir den Teil von dir, den du versteckst.“ Das doppelte „you you“ wirkt seltsam, ist aber korrekt.',
      grammar: {
        title: 'Relativsatz ohne „that“ (contact clause)',
        text: 'Ist das Relativpronomen Objekt des Nebensatzes, darf man es weglassen: the part of you (that) you hide. Darum stehen hier zwei „you“ nebeneinander. Muttersprachler machen das ständig.',
        examples: [
          { en: 'the song (that) I love', de: 'das Lied, das ich liebe' },
          { en: 'the man (that) she met', de: 'der Mann, den sie getroffen hat' },
          { en: 'everything (that) you said', de: 'alles, was du gesagt hast' },
        ],
      },
    },
    vocab: [
      { term: 'to show', de: 'zeigen (showed – shown)' },
      { term: 'to hide', de: 'verstecken (hid – hidden)' },
      { term: 'part', de: 'Teil' },
      { term: 'to reveal', de: 'enthüllen, offenbaren' },
      { term: 'to open up', de: 'sich öffnen, sich anvertrauen' },
      { term: 'secret', de: 'Geheimnis; geheim' },
    ],
  },
  {
    id: 'high',
    title: 'High',
    artist: 'Whethan & Dua Lipa',
    remix: 'Bachata Remix 2018 · DJ Cat',
    lang: 'en',
    file: 'DJ Cat - Whethan & Dua Lipa - High (Bachata Remix 2018 DJ Cat).mp3',
    match: ['whethan dua lipa high', 'dua lipa high'],
    lyrics: { track: 'High', artist: 'Whethan & Dua Lipa' },
    hue: 45, level: 1, mood: 'euphorisch',
    title_lesson: {
      phrase: 'High',
      parts: [{ w: 'high', g: 'hoch; berauscht; in Hochstimmung' }],
      meaning: 'Doppeldeutig: hoch oben schweben oder sich wie berauscht fühlen, meistens vor Liebe.',
      grammar: {
        title: 'Ein Wort, viele Bedeutungen',
        text: '„high“ ist ein Chamäleon. Der Kontext entscheidet. Songs spielen gern mit dieser Mehrdeutigkeit.',
        examples: [
          { en: 'a high wall', de: 'eine hohe Mauer' },
          { en: "I'm high on you.", de: 'Ich bin berauscht von dir.' },
          { en: 'You get me high.', de: 'Du bringst mich in Hochstimmung.' },
          { en: 'high hopes', de: 'große Hoffnungen' },
        ],
      },
    },
    vocab: [
      { term: 'high', de: 'hoch; berauscht; Hochgefühl' },
      { term: 'to get high', de: 'high werden, abheben' },
      { term: 'to fly', de: 'fliegen (flew – flown)' },
      { term: 'sky', de: 'Himmel' },
      { term: 'to come down', de: 'herunterkommen, wieder landen' },
      { term: 'rush', de: 'Rausch, Kick' },
    ],
  },
  {
    id: 'elastic-heart',
    title: 'Elastic Heart / Love Me Like You Do',
    artist: 'Conor Maynard (orig. Sia / Ellie Goulding)',
    remix: 'DJ Tronky Bachata Remix',
    lang: 'en',
    file: 'DJ Tronky - Conor Maynard - Elastic Heart-Love Me Like You Do (DJ Tronky Bachata Remix).mp3',
    match: ['elastic heart', 'love me like you do'],
    lyrics: { track: 'Elastic Heart Love Me Like You Do', artist: 'Conor Maynard' },
    hue: 340, level: 2, mood: 'leidenschaftlich',
    title_lesson: {
      phrase: 'Love Me Like You Do',
      parts: [{ w: 'love me', g: 'lieb mich' }, { w: 'like', g: 'so wie' }, { w: 'you do', g: 'du es tust' }],
      meaning: '„Lieb mich so, wie du es tust.“ Und „Elastic Heart“ ist ein Herz, das dehnbar ist und nicht zerbricht.',
      grammar: {
        title: '„like“ als „wie“ und „do“ als Ersatzverb',
        text: 'In der Umgangssprache ersetzt „like“ oft „as“ (wie). „do“ wiederholt das Verb, damit man es nicht zweimal sagen muss: like you do = like you love me.',
        examples: [
          { en: 'Love me like you do.', de: 'Lieb mich so, wie du es tust.' },
          { en: 'Nobody sings like you do.', de: 'Niemand singt so wie du.' },
          { en: 'I have an elastic heart.', de: 'Ich habe ein dehnbares Herz.' },
        ],
      },
    },
    vocab: [
      { term: 'elastic', de: 'elastisch, dehnbar' },
      { term: 'heart', de: 'Herz' },
      { term: 'to bend', de: 'biegen, sich biegen (bent – bent)' },
      { term: 'to break', de: 'brechen (broke – broken)' },
      { term: 'like', de: 'wie; mögen' },
      { term: 'to touch', de: 'berühren' },
    ],
  },
  {
    id: 'blow',
    title: 'Blow',
    artist: 'Fabrizio Zoro x DJ Cat',
    remix: 'Bachata',
    lang: 'en',
    file: 'Fabrizio Zoro x DJ Cat - BLOW (128kbit_AAC).mp3',
    match: ['fabrizio zoro x dj cat blow', 'zoro x dj cat blow'],
    lyrics: { track: 'Blow', artist: '' },
    hue: 15, level: 2, mood: 'heiß',
    title_lesson: {
      phrase: 'Blow',
      parts: [{ w: 'blow', g: 'blasen, wehen, pusten' }],
      meaning: 'Blasen, wehen, explodieren: ein Wort mit vielen Redewendungen.',
      grammar: {
        title: 'Unregelmäßig: blow – blew – blown',
        text: 'Wie bei grow – grew – grown und know – knew – known. Merk dir die Dreierreihe als Rhythmus, ganz wie einen Bachata-Grundschritt: 1-2-3-tap.',
        examples: [
          { en: 'You blow my mind.', de: 'Du haust mich um.' },
          { en: 'I blew it.', de: 'Ich hab\'s vermasselt.' },
          { en: 'The wind blew it away.', de: 'Der Wind hat es weggeweht.' },
        ],
      },
    },
    vocab: [
      { term: 'to blow', de: 'blasen, wehen (blew – blown)' },
      { term: 'to blow someone\'s mind', de: 'jemanden umhauen' },
      { term: 'to blow it', de: 'es vermasseln' },
      { term: 'to blow up', de: 'explodieren; in die Luft jagen' },
      { term: 'breath', de: 'Atem, Atemzug' },
      { term: 'fire', de: 'Feuer' },
    ],
  },
  {
    id: 'keeping-me-alive',
    title: 'Keeping Me Alive',
    artist: 'Jonathan Roy',
    remix: 'DJ Cat x DJ Fabrizio Zoro Bachata Remix',
    lang: 'en',
    file: 'Jonathan Roy - Keeping Me Alive (DJ Cat x DJ Fabrizio Zoro Bachata Remix) (128kbit_AAC).mp3',
    match: ['jonathan roy keeping me alive', 'keeping me alive'],
    lyrics: { track: 'Keeping Me Alive', artist: 'Jonathan Roy' },
    hue: 150, level: 2, mood: 'dankbar',
    title_lesson: {
      phrase: 'Keeping Me Alive',
      parts: [{ w: 'keeping', g: 'haltend' }, { w: 'me', g: 'mich' }, { w: 'alive', g: 'am Leben' }],
      meaning: '„(Du) hältst mich am Leben“: die Person, die einem Kraft gibt.',
      grammar: {
        title: 'keep + Objekt + Adjektiv',
        text: '„keep“ bedeutet „in einem Zustand halten“. Struktur: keep + wen + wie. Mit -ing heißt es „weitermachen“: keep going, keep dancing.',
        examples: [
          { en: 'You keep me alive.', de: 'Du hältst mich am Leben.' },
          { en: 'Keep me warm.', de: 'Halt mich warm.' },
          { en: 'Keep dancing!', de: 'Tanz weiter!' },
        ],
      },
    },
    vocab: [
      { term: 'alive', de: 'lebendig, am Leben', note: 'steht nie vor dem Nomen: „a living person“, nicht „an alive person“' },
      { term: 'to keep', de: 'halten, behalten (kept – kept)' },
      { term: 'to survive', de: 'überleben' },
      { term: 'to hold on', de: 'durchhalten, festhalten' },
      { term: 'heartbeat', de: 'Herzschlag' },
      { term: 'to keep going', de: 'weitermachen' },
    ],
  },
  {
    id: 'drown',
    title: 'Drown',
    artist: 'Justin Timberlake',
    remix: 'DJ Cat Bachata Remix',
    lang: 'en',
    file: 'Justin-Timberlake-Drown-_DJ-Cat-Bachata-Remix_-_152kbit_Opus_.mp3',
    match: ['justin timberlake drown'],
    lyrics: { track: 'Drown', artist: 'Justin Timberlake' },
    hue: 210, level: 2, mood: 'reuevoll',
    title_lesson: {
      phrase: 'Drown',
      parts: [{ w: 'drown', g: 'ertrinken, ertränken' }],
      meaning: 'Ertrinken, im übertragenen Sinn in Gefühlen, Schuld oder Liebe untergehen.',
      grammar: {
        title: 'Regelmäßig: drown – drowned',
        text: 'Auch Muttersprachler sagen manchmal falsch „drownded“. Richtig ist drowned [draʊnd]. „drown out“ heißt übertönen.',
        examples: [
          { en: "I'm drowning in your eyes.", de: 'Ich ertrinke in deinen Augen.' },
          { en: 'The music drowned out the noise.', de: 'Die Musik übertönte den Lärm.' },
          { en: 'Drown your sorrows.', de: 'Ertränk deinen Kummer.' },
        ],
      },
    },
    vocab: [
      { term: 'to drown', de: 'ertrinken, ertränken' },
      { term: 'to drown out', de: 'übertönen' },
      { term: 'to sink', de: 'sinken' },
      { term: 'to save', de: 'retten; sparen' },
      { term: 'guilt', de: 'Schuld (Gefühl)' },
      { term: 'tide', de: 'Gezeiten, Flut' },
    ],
  },
  {
    id: 'im-your-fool',
    title: "I'm Your Fool",
    artist: 'Katie Hargrove & Haley',
    remix: 'DJ Cat Bachata Remix',
    lang: 'en',
    file: "Katie Hargrove & Haley - I'm Your Fool (DJ Cat Bachata Remix) (128kbit_AAC).mp3",
    match: ['i m your fool', 'katie hargrove'],
    lyrics: { track: "I'm Your Fool", artist: 'Katie Hargrove' },
    hue: 0, level: 1, mood: 'verliebt',
    title_lesson: {
      phrase: "I'm Your Fool",
      parts: [{ w: "I'm", g: 'ich bin (= I am)' }, { w: 'your', g: 'dein' }, { w: 'fool', g: 'Narr, Dummkopf' }],
      meaning: '„Ich bin dein Narr“: so verliebt, dass man alles für die andere Person tut.',
      grammar: {
        title: 'your vs. you\'re',
        text: '„your“ = dein (Besitz). „you\'re“ = you are (du bist). Gleich ausgesprochen, also hört man es nur am Zusammenhang. Klassischer Fehler, selbst bei Muttersprachlern.',
        examples: [
          { en: "I'm your fool.", de: 'Ich bin dein Narr.' },
          { en: "You're my fool.", de: 'Du bist mein Narr.' },
          { en: "You're in your head.", de: 'Du bist in deinem Kopf (gefangen).' },
        ],
      },
    },
    vocab: [
      { term: 'fool', de: 'Narr, Dummkopf' },
      { term: 'to fool', de: 'täuschen, hereinlegen' },
      { term: 'foolish', de: 'töricht, dumm' },
      { term: 'to make a fool of oneself', de: 'sich lächerlich machen' },
      { term: 'a fool for you', de: 'verrückt nach dir' },
      { term: 'crazy', de: 'verrückt' },
    ],
  },
  {
    id: 'star-walkin',
    title: "Star Walkin'",
    artist: 'Lil Nas X',
    remix: 'Bachata Remix',
    lang: 'en',
    file: "LIL NAS X - STAR WALKIN' (Bachata remix) (128kbit_AAC).mp3",
    match: ['lil nas x', 'star walkin'],
    lyrics: { track: "STAR WALKIN'", artist: 'Lil Nas X' },
    hue: 275, level: 3, mood: 'selbstbewusst',
    title_lesson: {
      phrase: "Star Walkin'",
      parts: [{ w: 'star', g: 'Stern, Star' }, { w: "walkin'", g: 'gehend (= walking)' }],
      meaning: '„Auf den Sternen laufen“: über allen Zweifeln und Hatern stehen.',
      grammar: {
        title: "-in' statt -ing",
        text: "Gesprochen wird „-ing“ oft zu „-in'“. Der Apostroph zeigt das fehlende g. In Lyrics extrem häufig: lovin', feelin', nothin', somethin'.",
        examples: [
          { en: "I'm walkin'.", de: 'Ich laufe.' },
          { en: "nothin' to lose", de: 'nichts zu verlieren' },
          { en: "keep on movin'", de: 'immer weiter machen' },
        ],
      },
    },
    vocab: [
      { term: 'star', de: 'Stern; Star' },
      { term: 'to shine', de: 'scheinen, strahlen (shone – shone)' },
      { term: 'hater', de: 'Neider, Hater' },
      { term: 'to doubt', de: 'zweifeln', note: 'das b ist stumm: [daʊt]' },
      { term: 'to rise', de: 'aufsteigen (rose – risen)' },
      { term: 'to give up', de: 'aufgeben' },
    ],
  },
  {
    id: 'lips-on-you',
    title: 'Lips on You',
    artist: 'Maroon 5',
    remix: 'DJ Khalid Versión Bachata',
    lang: 'en',
    file: 'Lips-On-You-Dj-Khalid-_Version-Bachata_-_152kbit_Opus_.mp3',
    match: ['lips on you'],
    lyrics: { track: 'Lips on You', artist: 'Maroon 5' },
    hue: 350, level: 2, mood: 'sinnlich',
    title_lesson: {
      phrase: 'Lips on You',
      parts: [{ w: 'lips', g: 'Lippen' }, { w: 'on', g: 'auf' }, { w: 'you', g: 'dir' }],
      meaning: '„Lippen auf dir“: knapp und direkt, so wie Songtitel gern sind.',
      grammar: {
        title: 'Präpositionen des Ortes',
        text: 'on (auf, mit Berührung), over (über), under (unter), in (in), against (gegen, an). Im Tanz und in Songs dreht sich viel um Nähe, also um genau diese Wörter.',
        examples: [
          { en: 'my hands on you', de: 'meine Hände auf dir' },
          { en: 'under the sheets', de: 'unter der Decke' },
          { en: 'against the wall', de: 'an der Wand' },
        ],
      },
    },
    vocab: [
      { term: 'lips', de: 'Lippen' },
      { term: 'kiss', de: 'Kuss; küssen' },
      { term: 'to taste', de: 'schmecken, kosten' },
      { term: 'skin', de: 'Haut' },
      { term: 'close', de: 'nah; schließen', note: 'nah = [kloʊs], schließen = [kloʊz]' },
      { term: 'tonight', de: 'heute Nacht' },
    ],
  },
  {
    id: 'love-in-the-dark',
    title: 'Love In The Dark',
    artist: 'Project X Anthem',
    remix: 'Bachata',
    lang: 'en',
    file: 'Love In The Dark (Project X Anthem) (128kbit_AAC).mp3',
    match: ['love in the dark'],
    lyrics: { track: 'Love In The Dark', artist: '' },
    hue: 240, level: 2, mood: 'geheimnisvoll',
    title_lesson: {
      phrase: 'Love In The Dark',
      parts: [{ w: 'love', g: 'Liebe; lieben' }, { w: 'in the dark', g: 'im Dunkeln' }],
      meaning: '„Liebe im Dunkeln“: heimlich, unsicher oder ohne zu sehen, wohin sie führt.',
      grammar: {
        title: 'in the dark: wörtlich und übertragen',
        text: '„in the dark“ heißt „im Dunkeln“, aber auch „ahnungslos“. „to keep someone in the dark“ = jemanden im Unklaren lassen.',
        examples: [
          { en: 'We danced in the dark.', de: 'Wir tanzten im Dunkeln.' },
          { en: "I'm in the dark.", de: 'Ich habe keine Ahnung.' },
          { en: 'You kept me in the dark.', de: 'Du hast mich im Unklaren gelassen.' },
        ],
      },
    },
    vocab: [
      { term: 'dark', de: 'dunkel; Dunkelheit' },
      { term: 'darkness', de: 'Dunkelheit' },
      { term: 'light', de: 'Licht; leicht; hell' },
      { term: 'shadow', de: 'Schatten' },
      { term: 'to glow', de: 'glühen, leuchten' },
      { term: 'to keep someone in the dark', de: 'jemanden im Unklaren lassen' },
    ],
  },
  {
    id: 'brate-straine',
    title: 'Brațe străine',
    artist: 'Mario Fresh & Andra',
    remix: 'Bachata Remix · DJ Cat',
    lang: 'ro',
    file: 'Mario Fresh & Andra - Brate Straine (Bachata Remix DJ Cat) (128kbit_AAC).mp3',
    match: ['brate straine', 'mario fresh'],
    lyrics: { track: 'Brate straine', artist: 'Mario Fresh' },
    hue: 55, level: 3, mood: 'sehnsüchtig',
    title_lesson: {
      phrase: 'Brațe străine',
      parts: [{ w: 'brațe', g: 'Arme' }, { w: 'străine', g: 'fremde' }],
      meaning: '„Fremde Arme“: die Angst, dass der geliebte Mensch in den Armen eines anderen liegt.',
      grammar: {
        title: 'Rumänisch: Adjektiv nach dem Nomen',
        text: 'Im Rumänischen steht das Adjektiv meist hinter dem Nomen: brațe străine (Arme fremde). Aussprache: ț = „z“ wie in Zeit, ă = „e“ wie in „bitte“, ș = „sch“.',
        examples: [
          { en: 'braț → brațe', de: 'Arm → Arme' },
          { en: 'inimă frântă', de: 'gebrochenes Herz (Herz gebrochen)' },
          { en: 'Mi-e dor de tine.', de: 'Ich vermisse dich. (wörtl.: Mir ist Sehnsucht nach dir)' },
        ],
      },
    },
    vocab: [
      { term: 'braț / brațe', de: 'Arm / Arme' },
      { term: 'străin', de: 'fremd; Fremder' },
      { term: 'dragoste', de: 'Liebe' },
      { term: 'inimă', de: 'Herz' },
      { term: 'te iubesc', de: 'ich liebe dich' },
      { term: 'dor', de: 'Sehnsucht', note: 'berühmtes rumänisches Wort, schwer übersetzbar' },
    ],
  },
  {
    id: 'no-te-vayas',
    title: 'No Te Vayas',
    artist: 'Prince Royce',
    remix: '',
    lang: 'es',
    file: 'Prince Royce - No Te Vayas.mp3',
    match: ['prince royce no te vayas', 'no te vayas'],
    lyrics: { track: 'No Te Vayas', artist: 'Prince Royce' },
    hue: 20, level: 2, mood: 'flehend',
    title_lesson: {
      phrase: 'No Te Vayas',
      parts: [{ w: 'no', g: 'nicht' }, { w: 'te', g: 'dich' }, { w: 'vayas', g: 'gehst (Subjuntivo von ir)' }],
      meaning: '„Geh nicht!“ bzw. „Verlass mich nicht!“: der Klassiker im Bachata-Liebesleid.',
      grammar: {
        title: 'Verneinter Imperativ = no + Subjuntivo',
        text: 'Im Spanischen ändert sich der Befehl, wenn er verneint wird: „¡Vete!“ (Geh!) wird zu „¡No te vayas!“ (Geh nicht!). Verneinte Befehle nutzen die Subjuntivo-Form.',
        examples: [
          { en: '¡Vete!', de: 'Geh weg!' },
          { en: '¡No te vayas!', de: 'Geh nicht!' },
          { en: '¡Quédate conmigo!', de: 'Bleib bei mir!' },
          { en: '¡No me dejes!', de: 'Verlass mich nicht!' },
        ],
      },
    },
    vocab: [
      { term: 'irse', de: 'weggehen' },
      { term: 'quedarse', de: 'bleiben' },
      { term: 'quédate conmigo', de: 'bleib bei mir' },
      { term: 'corazón', de: 'Herz' },
      { term: 'te extraño', de: 'ich vermisse dich' },
      { term: 'mi vida', de: 'mein Leben, mein Schatz' },
    ],
  },
];

/* ------------------------------------------------------------------
 * Katalog + eigene Songs zusammenführen.
 * CATALOG (data/catalog.js) wird von tools/build_catalog.py erzeugt,
 * eigene Songs legt die App selbst an (Musik → Songs hinzufügen).
 * ------------------------------------------------------------------ */
const USER_KEY = 'bachatalingo.userSongs';
const norm = (x) => x.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();

/** Fehlende Felder für automatisch angelegte Songs ergänzen. */
function complete(s) {
  let hash = 0;
  for (const c of s.id) hash = (hash * 31 + c.charCodeAt(0)) % 360;
  return {
    level: 2, mood: '', file: '', match: [], vocab: [], hue: hash, auto: true,
    lyrics: { track: s.title, artist: (s.artist || '').split(',')[0] },
    ...s,
  };
}

export const SONG_BY_ID = Object.fromEntries(SONGS.map((s) => [s.id, s]));

/** Songs zur Laufzeit hinzufügen (Katalog, eigene Songs). Gleiche Titel+Sprache werden übersprungen. */
export function registerSongs(list) {
  const taken = new Set(SONGS.map((s) => `${s.lang}|${norm(s.title)}|${norm((s.artist || '').split(/[,&]/)[0])}`));
  const added = [];
  for (const raw of list) {
    const s = complete(raw);
    const key = `${s.lang}|${norm(s.title)}|${norm((s.artist || '').split(/[,&]/)[0])}`;
    if (taken.has(key)) continue;
    let id = s.id;
    for (let n = 2; SONG_BY_ID[id]; n++) id = `${s.id}-${n}`;
    s.id = id;
    taken.add(key);
    SONGS.push(s);
    SONG_BY_ID[id] = s;
    added.push(s);
  }
  return added;
}

export function userSongs() {
  try { return JSON.parse(localStorage.getItem(USER_KEY) || '[]'); } catch { return []; }
}

/** Eigene Songs dauerhaft speichern und sofort registrieren. */
export function addUserSongs(list) {
  const added = registerSongs(list.map((s) => ({ ...s, user: true })));
  if (added.length) localStorage.setItem(USER_KEY, JSON.stringify([...userSongs(), ...added]));
  return added;
}

/** Sprache eines Songs ändern (z. B. nach Erkennung aus dem Songtext). */
export function setSongLang(id, lang) {
  const s = SONG_BY_ID[id];
  if (!s || s.lang === lang) return;
  s.lang = lang;
  const over = JSON.parse(localStorage.getItem('bachatalingo.langOverride') || '{}');
  over[id] = lang;
  localStorage.setItem('bachatalingo.langOverride', JSON.stringify(over));
}

registerSongs(CATALOG);
// Titel-Lektionen anhängen. auto: false = der Song hat ein handgeschriebenes Wortfeld
for (const [id, extra] of Object.entries(TITLES_ES)) if (SONG_BY_ID[id]) Object.assign(SONG_BY_ID[id], extra, { auto: false });
registerSongs(userSongs());
try {
  for (const [id, lang] of Object.entries(JSON.parse(localStorage.getItem('bachatalingo.langOverride') || '{}'))) {
    if (SONG_BY_ID[id]) SONG_BY_ID[id].lang = lang;
  }
} catch { /* egal */ }

export const LANGS = {
  es: { label: 'Spanisch', short: 'ES', tts: 'es-ES', flag: '🇪🇸', learnable: true },
  en: { label: 'Englisch', short: 'EN', tts: 'en-US', flag: '🇬🇧', learnable: true },
  pt: { label: 'Portugiesisch', short: 'PT', tts: 'pt-BR', flag: '🇧🇷', learnable: true },
  ro: { label: 'Rumänisch', short: 'RO', tts: 'ro-RO', flag: '🇷🇴', learnable: true },
  de: { label: 'Deutsch', short: 'DE', tts: 'de-DE' },
};
