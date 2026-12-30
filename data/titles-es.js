/**
 * Handgeschriebene Titel-Lektionen für spanische Katalog-Songs.
 * Schlüssel = Song-ID aus data/catalog.js. songs.js hängt die Felder an den Katalog-Eintrag,
 * denn catalog.js wird erzeugt und darf nicht von Hand geändert werden.
 *
 * Aufbau wie bei den Songs in data/songs.js. In den Beispielen steht `en` für den Satz in der Songsprache.
 * Alle Beispielsätze sind selbst geschrieben, keine Songzeilen.
 */
export const TITLES_ES = {
  'corazon-sin-cara': {
    level: 1, mood: 'aufbauend', hue: 330,
    title_lesson: {
      phrase: 'Corazón Sin Cara',
      parts: [{ w: 'corazón', g: 'Herz' }, { w: 'sin', g: 'ohne' }, { w: 'cara', g: 'Gesicht' }],
      meaning: '„Herz ohne Gesicht“: Das Herz schaut nicht aufs Aussehen. Wer liebt, dem ist das Äußere egal.',
      grammar: {
        title: 'sin + Nomen: ohne Artikel',
        text: 'Nach „sin“ (ohne) steht das Nomen meist nackt, ohne un/una. Das Gegenstück ist „con“ (mit). Folgt ein Verb, steht es in der Grundform: „sin mirar“ = „ohne hinzusehen“.',
        examples: [
          { en: 'un café sin azúcar', de: 'ein Kaffee ohne Zucker' },
          { en: 'No puedo vivir sin música.', de: 'Ich kann nicht ohne Musik leben.' },
          { en: 'Se fue sin decir nada.', de: 'Sie ging, ohne etwas zu sagen.' },
          { en: 'con o sin maquillaje', de: 'mit oder ohne Schminke' },
        ],
      },
    },
    vocab: [
      { term: 'la cara', de: 'das Gesicht' },
      { term: 'sin', de: 'ohne' },
      { term: 'el espejo', de: 'der Spiegel' },
      { term: 'la belleza', de: 'die Schönheit' },
      { term: 'feo', de: 'hässlich', note: 'weiblich: fea' },
      { term: 'el maquillaje', de: 'die Schminke' },
    ],
  },
  'darte-un-beso': {
    level: 1, mood: 'verliebt', hue: 350,
    title_lesson: {
      phrase: 'Darte un Beso',
      parts: [{ w: 'dar', g: 'geben' }, { w: 'te', g: 'dir' }, { w: 'un', g: 'einen' }, { w: 'beso', g: 'Kuss' }],
      meaning: '„Dir einen Kuss geben“. Im Titel sind „dar“ und „te“ zu einem Wort verschmolzen: darte.',
      grammar: {
        title: 'Grundform + Pronomen = ein Wort',
        text: 'An eine Grundform darfst du das Pronomen direkt anhängen: dar + te = darte. Steht davor ein zweites Verb, geht beides: „Quiero darte“ oder „Te quiero dar“. Die Bedeutung bleibt gleich.',
        examples: [
          { en: 'Quiero verte.', de: 'Ich will dich sehen.' },
          { en: 'Te quiero ver.', de: 'Ich will dich sehen. (Pronomen vorne)' },
          { en: 'Necesito decirte algo.', de: 'Ich muss dir etwas sagen.' },
          { en: 'Vengo a buscarte.', de: 'Ich komme dich abholen.' },
        ],
      },
    },
    vocab: [
      { term: 'dar', de: 'geben', note: 'doy = ich gebe' },
      { term: 'el beso', de: 'der Kuss' },
      { term: 'el abrazo', de: 'die Umarmung' },
      { term: 'regalar', de: 'schenken' },
      { term: 'la mano', de: 'die Hand', note: 'endet auf -o und ist trotzdem weiblich' },
      { term: 'los labios', de: 'die Lippen' },
    ],
  },
  'llevame-contigo': {
    level: 1, mood: 'sehnsüchtig', hue: 265,
    title_lesson: {
      phrase: 'Llévame Contigo',
      parts: [{ w: 'lleva', g: 'nimm mit / bring' }, { w: 'me', g: 'mich' }, { w: 'contigo', g: 'mit dir' }],
      meaning: '„Nimm mich mit dir“. „Llevar“ heißt mitnehmen oder hinbringen, also weg von hier.',
      grammar: {
        title: 'Sonderformen: conmigo und contigo',
        text: '„Mit mir“ und „mit dir“ sind im Spanischen je ein eigenes Wort: conmigo, contigo. „Con mí“ und „con ti“ gibt es nicht. Bei allen anderen bleibt es regelmäßig: con él, con ella, con nosotros.',
        examples: [
          { en: 'Baila conmigo.', de: 'Tanz mit mir.' },
          { en: 'Quiero estar contigo.', de: 'Ich will bei dir sein.' },
          { en: 'Ella vive con él.', de: 'Sie lebt mit ihm zusammen.' },
          { en: '¿Vienes con nosotros?', de: 'Kommst du mit uns?' },
        ],
      },
    },
    vocab: [
      { term: 'llevar', de: 'mitnehmen, hinbringen', note: 'auch: Kleidung tragen' },
      { term: 'traer', de: 'herbringen', note: 'llevar = von hier weg, traer = hierher' },
      { term: 'conmigo', de: 'mit mir' },
      { term: 'contigo', de: 'mit dir' },
      { term: 'lejos', de: 'weit weg' },
      { term: 'el viaje', de: 'die Reise' },
    ],
  },
  obsesion: {
    level: 2, mood: 'besessen', hue: 5,
    title_lesson: {
      phrase: 'Obsesión',
      parts: [{ w: 'obsesión', g: 'Besessenheit' }],
      meaning: '„Besessenheit“: wenn aus Verliebtheit etwas wird, das man nicht mehr steuern kann. Mit diesem Song wurde Aventura weltbekannt.',
      grammar: {
        title: 'Wörter auf -ión sind (fast) immer weiblich',
        text: 'La obsesión, la pasión, la canción: Endet ein Nomen auf -ción oder -sión, nimm „la“. In der Mehrzahl fällt der Akzent weg: las canciones. Viele kennst du schon aus dem Deutschen, dort enden sie auf -ion.',
        examples: [
          { en: 'una canción triste', de: 'ein trauriges Lied' },
          { en: 'las canciones viejas', de: 'die alten Lieder' },
          { en: 'Es una obsesión.', de: 'Es ist eine Besessenheit.' },
          { en: 'Bailas con mucha pasión.', de: 'Du tanzt mit viel Leidenschaft.' },
        ],
      },
    },
    vocab: [
      { term: 'la obsesión', de: 'die Besessenheit' },
      { term: 'la pasión', de: 'die Leidenschaft' },
      { term: 'la ilusión', de: 'die Illusion; die Vorfreude' },
      { term: 'la canción', de: 'das Lied' },
      { term: 'los celos', de: 'die Eifersucht', note: 'im Spanischen immer Mehrzahl' },
      { term: 'enamorado', de: 'verliebt', note: 'weiblich: enamorada' },
    ],
  },
  'mi-corazoncito': {
    level: 1, mood: 'zärtlich', hue: 345,
    title_lesson: {
      phrase: 'Mi Corazoncito',
      parts: [{ w: 'mi', g: 'mein' }, { w: 'corazon', g: 'Herz' }, { w: 'cito', g: '-chen (Verkleinerung)' }],
      meaning: '„Mein Herzchen“: ein Kosename. Die Verkleinerung macht das Wort nicht kleiner, sondern zärtlicher.',
      grammar: {
        title: 'Verkleinerung: -ito, -ita, -cito, -cita',
        text: 'Wörter auf -o und -a tauschen den Endvokal gegen -ito oder -ita: beso wird zu besito. Wörter auf -n, -r oder -e bekommen meist -cito oder -cita: amor wird zu amorcito. In der Karibik hörst du das ständig.',
        examples: [
          { en: 'Dame un besito.', de: 'Gib mir ein Küsschen.' },
          { en: 'Espera un momentito.', de: 'Warte einen kleinen Moment.' },
          { en: 'Buenos días, amorcito.', de: 'Guten Morgen, Liebling.' },
          { en: 'una casita en la playa', de: 'ein Häuschen am Strand' },
        ],
      },
    },
    vocab: [
      { term: 'el corazoncito', de: 'das Herzchen' },
      { term: 'el besito', de: 'das Küsschen' },
      { term: 'el amorcito', de: 'der Liebling' },
      { term: 'despacito', de: 'schön langsam', note: 'von despacio = langsam' },
      { term: 'cerquita', de: 'ganz nah', note: 'von cerca = nah' },
      { term: 'la abuelita', de: 'die Oma', note: 'von abuela = Großmutter' },
    ],
  },
  'te-me-vas': {
    level: 3, mood: 'wehmütig', hue: 215,
    title_lesson: {
      phrase: 'Te Me Vas',
      parts: [{ w: 'te', g: 'dich (von irse, weggehen)' }, { w: 'me', g: 'mir' }, { w: 'vas', g: 'gehst' }],
      meaning: '„Du gehst mir weg“: Das „me“ zeigt, wen es trifft. Ohne „me“ wäre es nur eine Feststellung, mit „me“ tut es weh.',
      grammar: {
        title: 'Das „me“, das weh tut',
        text: 'Spanisch schiebt gern ein me, te oder le ein, um zu zeigen, wer von etwas betroffen ist. Im Deutschen geht das ähnlich: „Das Glas ist mir runtergefallen.“ Das reflexive Pronomen (te, se) steht dabei immer zuerst.',
        examples: [
          { en: 'Se me cayó el vaso.', de: 'Mir ist das Glas runtergefallen.' },
          { en: 'Se me olvidó tu nombre.', de: 'Mir ist dein Name entfallen.' },
          { en: 'No te me enfermes.', de: 'Werd mir bloß nicht krank.' },
          { en: 'Se me fue el tren.', de: 'Mir ist der Zug weggefahren.' },
        ],
      },
    },
    vocab: [
      { term: 'la despedida', de: 'der Abschied' },
      { term: 'el adiós', de: 'das Lebewohl' },
      { term: 'el aeropuerto', de: 'der Flughafen' },
      { term: 'la maleta', de: 'der Koffer' },
      { term: 'perder', de: 'verlieren', note: 'pierdo = ich verliere' },
      { term: 'la lágrima', de: 'die Träne' },
    ],
  },
  'te-extrano': {
    level: 1, mood: 'sehnsüchtig', hue: 230,
    title_lesson: {
      phrase: 'Te Extraño',
      parts: [{ w: 'te', g: 'dich' }, { w: 'extraño', g: 'ich vermisse' }],
      meaning: '„Ich vermisse dich.“ So sagt man es in Lateinamerika. In Spanien hörst du eher „Te echo de menos“.',
      grammar: {
        title: 'Das „ich“ steckt in der Endung',
        text: 'Spanisch lässt „yo“ meist weg, denn die Endung verrät die Person: extraño (ich), extrañas (du), extraña (er/sie). Nur zur Betonung kommt das Pronomen dazu: „Yo te extraño más“. Achtung: „extraño“ heißt als Adjektiv „seltsam“.',
        examples: [
          { en: '¿Me extrañas?', de: 'Vermisst du mich?' },
          { en: 'Yo te extraño más.', de: 'Ich vermisse dich noch mehr.' },
          { en: 'Extrañamos la playa.', de: 'Wir vermissen den Strand.' },
          { en: '¡Qué sueño tan extraño!', de: 'Was für ein seltsamer Traum!' },
        ],
      },
    },
    vocab: [
      { term: 'extrañar', de: 'vermissen' },
      { term: 'echar de menos', de: 'vermissen (vor allem in Spanien)' },
      { term: 'la soledad', de: 'die Einsamkeit' },
      { term: 'el recuerdo', de: 'die Erinnerung' },
      { term: 'la distancia', de: 'die Entfernung' },
      { term: 'todavía', de: 'immer noch' },
    ],
  },
  'te-robare': {
    level: 2, mood: 'spielerisch', hue: 285,
    title_lesson: {
      phrase: 'Te Robaré',
      parts: [{ w: 'te', g: 'dich / dir' }, { w: 'robaré', g: 'ich werde stehlen' }],
      meaning: '„Ich werde dich stehlen“, also entführen, ganz romantisch gemeint. Das „-é“ am Ende macht daraus Zukunft.',
      grammar: {
        title: 'Zukunft: Grundform + Endung',
        text: 'Du nimmst die ganze Grundform und hängst an: -é, -ás, -á, -emos, -éis, -án. Aus robar wird robaré. Die Endungen sind bei allen Verben gleich. Der Akzent ist wichtig, denn er wird betont gesprochen.',
        examples: [
          { en: 'Te llamaré mañana.', de: 'Ich werde dich morgen anrufen.' },
          { en: 'Bailaremos toda la noche.', de: 'Wir werden die ganze Nacht tanzen.' },
          { en: 'Volverás algún día.', de: 'Du wirst eines Tages zurückkommen.' },
          { en: 'Será un secreto.', de: 'Es wird ein Geheimnis sein.' },
        ],
      },
    },
    vocab: [
      { term: 'robar', de: 'stehlen' },
      { term: 'el ladrón', de: 'der Dieb' },
      { term: 'escapar', de: 'fliehen' },
      { term: 'el secreto', de: 'das Geheimnis' },
      { term: 'la mirada', de: 'der Blick' },
      { term: 'mañana', de: 'morgen', note: 'la mañana = der Morgen' },
    ],
  },
  'propuesta-indecente': {
    level: 2, mood: 'verführerisch', hue: 0,
    title_lesson: {
      phrase: 'Propuesta Indecente',
      parts: [{ w: 'propuesta', g: 'Vorschlag, Angebot' }, { w: 'indecente', g: 'unanständig' }],
      meaning: '„Unanständiges Angebot“. Im Spanischen steht das Adjektiv hinter dem Nomen, wörtlich also „Angebot unanständiges“.',
      grammar: {
        title: 'Adjektive stehen hinten und passen sich an',
        text: 'Erst das Ding, dann die Eigenschaft: una propuesta indecente. Adjektive auf -o wechseln zu -a, wenn das Nomen weiblich ist (rojo, roja). Adjektive auf -e bleiben gleich. In der Mehrzahl kommt ein -s dazu.',
        examples: [
          { en: 'un vestido rojo', de: 'ein rotes Kleid' },
          { en: 'una falda roja', de: 'ein roter Rock' },
          { en: 'una noche inolvidable', de: 'eine unvergessliche Nacht' },
          { en: 'dos copas vacías', de: 'zwei leere Gläser' },
        ],
      },
    },
    vocab: [
      { term: 'la propuesta', de: 'der Vorschlag, das Angebot' },
      { term: 'indecente', de: 'unanständig' },
      { term: 'proponer', de: 'vorschlagen', note: 'propongo = ich schlage vor' },
      { term: 'atrevido', de: 'gewagt, frech' },
      { term: 'el desconocido', de: 'der Unbekannte' },
      { term: 'la copa', de: 'das (Wein-)Glas, der Drink' },
    ],
  },
  'cuando-me-enamoro': {
    level: 2, mood: 'schwärmerisch', hue: 40,
    title_lesson: {
      phrase: 'Cuando Me Enamoro',
      parts: [{ w: 'cuando', g: 'wenn' }, { w: 'me', g: 'mich' }, { w: 'enamoro', g: 'verliebe' }],
      meaning: '„Wenn ich mich verliebe“. Gemeint ist: jedes Mal, wenn es passiert.',
      grammar: {
        title: 'cuando: Gewohnheit oder Zukunft?',
        text: 'Passiert etwas regelmäßig, steht nach „cuando“ die normale Gegenwart: „Cuando bailo, sonrío“. Liegt es noch in der Zukunft, kommt der Subjuntivo: „Cuando vuelvas“ (wenn du zurückkommst). Mit Akzent ist „cuándo“ das Fragewort „wann“.',
        examples: [
          { en: 'Cuando bailo, soy feliz.', de: 'Wenn ich tanze, bin ich glücklich.' },
          { en: 'Cuando llueve, me quedo en casa.', de: 'Wenn es regnet, bleibe ich zu Hause.' },
          { en: 'Llámame cuando llegues.', de: 'Ruf mich an, wenn du ankommst.' },
          { en: '¿Cuándo nos vemos?', de: 'Wann sehen wir uns?' },
        ],
      },
    },
    vocab: [
      { term: 'enamorarse', de: 'sich verlieben' },
      { term: 'cuando', de: 'wenn, als' },
      { term: '¿cuándo?', de: 'wann?' },
      { term: 'sentir', de: 'fühlen', note: 'siento = ich fühle' },
      { term: 'soñar', de: 'träumen', note: 'sueño = ich träume' },
      { term: 'el cielo', de: 'der Himmel' },
    ],
  },
};
