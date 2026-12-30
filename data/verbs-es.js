/**
 * Spanische Verben für das Nachschlagen konjugierter Formen (quiero → querer).
 * Die Formen berechnet js/core/spanish.js, hier stehen nur Grundform und Bedeutung.
 *
 * Format: "infinitiv [stammwechsel] = deutsch"
 * Stammwechsel: e>ie (querer: quiero), o>ue (poder: puedo), e>i (pedir: pido), u>ue (jugar),
 *               i>í (enviar: envío), u>ú (continuar: continúo)
 * Ausnahmen (tener, ir, decir …) stehen unten in IRREGULAR_ES.
 */
const RAW = `
abandonar = verlassen, im Stich lassen
abrazar = umarmen
abrir = öffnen
aburrir = langweilen
acabar = beenden, aufhören
acariciar = streicheln
aceptar = annehmen, akzeptieren
acercar = näher bringen
acompañar = begleiten
acordar o>ue = vereinbaren; (sich) erinnern
acostar o>ue = hinlegen
acostumbrar = gewöhnen
adorar = anbeten, sehr lieben
agarrar = greifen, packen
aguantar = aushalten
alejar = entfernen
amar = lieben
andar = gehen, laufen
apagar = ausschalten, löschen
aparecer = auftauchen, erscheinen
aprender = lernen
apretar e>ie = drücken
arrancar = herausreißen
arrepentir e>ie = bereuen
arriesgar = riskieren
asustar = erschrecken
atrapar = fangen
atrever = wagen
ayudar = helfen
bailar = tanzen
bajar = senken, hinuntergehen
bañar = baden
beber = trinken
besar = küssen
borrar = löschen, ausradieren
brillar = glänzen, strahlen
brindar = anstoßen; bieten
buscar = suchen
caer = fallen
calentar e>ie = wärmen
callar = schweigen
calmar = beruhigen
cambiar = ändern, wechseln
caminar = gehen, laufen
cansar = ermüden
cantar = singen
casar = heiraten
castigar = bestrafen
cerrar e>ie = schließen
comenzar e>ie = anfangen
comer = essen
compartir = teilen
comprar = kaufen
comprender = verstehen
confesar e>ie = gestehen
confiar i>í = vertrauen
conocer = kennen, kennenlernen
conquistar = erobern
consolar o>ue = trösten
contar o>ue = erzählen; zählen
continuar u>ú = weitermachen
controlar = kontrollieren
correr = laufen, rennen
cortar = schneiden
costar o>ue = kosten
crecer = wachsen
creer = glauben
cruzar = überqueren, kreuzen
cuidar = aufpassen, pflegen
culpar = beschuldigen
cumplir = erfüllen
curar = heilen
dar = geben
deber = müssen, sollen
decidir = entscheiden
decir = sagen
dejar = lassen, verlassen
demostrar o>ue = beweisen, zeigen
desaparecer = verschwinden
descansar = ausruhen
descubrir = entdecken
desear = wünschen, begehren
despedir e>i = verabschieden
despertar e>ie = aufwecken, aufwachen
destruir = zerstören
detener = anhalten
devolver o>ue = zurückgeben
disfrutar = genießen
doler o>ue = wehtun
dormir o>ue = schlafen
dudar = zweifeln
durar = dauern
echar = werfen; vermissen (echar de menos)
elegir e>i = auswählen
empezar e>ie = anfangen
enamorar = verliebt machen
encantar = begeistern
encender e>ie = anzünden
encontrar o>ue = finden, treffen
engañar = betrügen, täuschen
enloquecer = verrückt machen
enseñar = zeigen, lehren
entender e>ie = verstehen
entrar = eintreten
entregar = übergeben, hingeben
enviar i>í = schicken
equivocar = verwechseln; sich irren
escapar = fliehen, entkommen
esconder = verstecken
escribir = schreiben
escuchar = zuhören
esperar = warten; hoffen
estar = sein (Zustand)
existir = existieren
explicar = erklären
extrañar = vermissen
fallar = versagen, enttäuschen
faltar = fehlen
fingir = vortäuschen
fumar = rauchen
ganar = gewinnen
gozar = genießen
gritar = schreien
guardar = aufbewahren
gustar = gefallen
haber = haben (Hilfsverb)
hablar = sprechen
hacer = machen
herir e>ie = verletzen
huir = fliehen
imaginar = sich vorstellen
importar = wichtig sein
intentar = versuchen
ir = gehen
jugar u>ue = spielen
jurar = schwören
juzgar = verurteilen, urteilen
lastimar = verletzen
levantar = heben, aufstehen
llamar = rufen, anrufen
llegar = ankommen
llenar = füllen
llevar = tragen, mitnehmen
llorar = weinen
lograr = schaffen, erreichen
luchar = kämpfen
mandar = schicken; befehlen
marcar = markieren, prägen
marchar = weggehen
matar = töten
mentir e>ie = lügen
merecer = verdienen (wert sein)
mirar = ansehen
morder o>ue = beißen
morir o>ue = sterben
mover o>ue = bewegen
nacer = geboren werden
necesitar = brauchen
negar e>ie = verneinen, leugnen
ocultar = verbergen
odiar = hassen
ofrecer = anbieten
oír = hören
olvidar = vergessen
pagar = bezahlen
parar = anhalten
parecer = scheinen
partir = aufbrechen; teilen
pasar = passieren; verbringen
pedir e>i = bitten, verlangen
pelear = streiten, kämpfen
pensar e>ie = denken
perder e>ie = verlieren
perdonar = verzeihen
permitir = erlauben
poder o>ue = können
poner = stellen, legen
preferir e>ie = bevorzugen
preguntar = fragen
prender = anmachen, anzünden
prestar = leihen
prohibir i>í = verbieten
prometer = versprechen
probar o>ue = probieren
provocar = provozieren, auslösen
quedar = bleiben
quemar = verbrennen
querer e>ie = wollen; lieben
quitar = wegnehmen
recordar o>ue = sich erinnern
regalar = schenken
regresar = zurückkehren
reír = lachen
respirar = atmen
responder = antworten
robar = stehlen
rogar o>ue = anflehen
romper = zerbrechen
saber = wissen
sacar = herausholen
salir = ausgehen, hinausgehen
saltar = springen
salvar = retten
sanar = heilen
seguir e>i = folgen, weitermachen
sentar e>ie = setzen
sentir e>ie = fühlen
ser = sein
soltar o>ue = loslassen
sonar o>ue = klingen
sonreír = lächeln
soñar o>ue = träumen
soportar = ertragen
subir = hochgehen, steigen
sufrir = leiden
suplicar = anflehen
suspirar = seufzen
temblar e>ie = zittern
temer = fürchten
tener = haben
terminar = beenden
tirar = werfen, ziehen
tocar = berühren; spielen
tomar = nehmen; trinken
trabajar = arbeiten
traer = bringen
traicionar = verraten
tratar = versuchen; behandeln
usar = benutzen
valer = wert sein
vencer = besiegen
vender = verkaufen
venir = kommen
ver = sehen
vestir e>i = anziehen
viajar = reisen
vivir = leben
volar o>ue = fliegen
volver o>ue = zurückkommen
`;

/** [{ inf, change: ['e','ie'] | null, de }] */
export const VERBS_ES = RAW.trim().split('\n').map((line) => {
  const [head, de] = line.split(' = ');
  const [inf, change] = head.trim().split(' ');
  return { inf, change: change ? change.split('>') : null, de: de.trim() };
});

/**
 * Ausnahmen. Felder (alle optional):
 *  pres/pret/imperf: sechs Formen (yo, tú, él, nosotros, vosotros, ellos)
 *  yo: Präsens 1. Person (der Subjuntivo leitet sich davon ab)
 *  pretStem: starker Präteritum-Stamm (tuv → tuve, tuviste …)
 *  fut: Futur-Stamm · sub: Subjuntivo Präsens (sechs Formen) · imp: Befehl (tú)
 *  pp: Partizip · ger: Gerundium
 */
export const IRREGULAR_ES = {
  abrir: { pp: 'abierto' },
  andar: { pretStem: 'anduv' },
  caer: { yo: 'caigo' },
  dar: { pres: 'doy das da damos dais dan', pret: 'di diste dio dimos disteis dieron', sub: 'dé des dé demos deis den' },
  decir: { yo: 'digo', pres: 'digo dices dice decimos decís dicen', pretStem: 'dij', fut: 'dir', imp: 'di', pp: 'dicho', ger: 'diciendo' },
  descubrir: { pp: 'descubierto' },
  detener: { yo: 'detengo', pres: 'detengo detienes detiene detenemos detenéis detienen', pretStem: 'detuv', fut: 'detendr', imp: 'detén' },
  devolver: { pp: 'devuelto' },
  escribir: { pp: 'escrito' },
  estar: { pres: 'estoy estás está estamos estáis están', pretStem: 'estuv', sub: 'esté estés esté estemos estéis estén', imp: 'está' },
  haber: { pres: 'he has ha hemos habéis han', pretStem: 'hub', fut: 'habr', sub: 'haya hayas haya hayamos hayáis hayan', imp: 'he' },
  hacer: { yo: 'hago', pretStem: 'hic', fut: 'har', imp: 'haz', pp: 'hecho' },
  ir: { pres: 'voy vas va vamos vais van', imperf: 'iba ibas iba íbamos ibais iban', pret: 'fui fuiste fue fuimos fuisteis fueron', sub: 'vaya vayas vaya vayamos vayáis vayan', imp: 've', ger: 'yendo', pp: 'ido' },
  morir: { pp: 'muerto' },
  oír: { yo: 'oigo', pres: 'oigo oyes oye oímos oís oyen', imp: 'oye' },
  poder: { pretStem: 'pud', fut: 'podr', ger: 'pudiendo' },
  poner: { yo: 'pongo', pretStem: 'pus', fut: 'pondr', imp: 'pon', pp: 'puesto' },
  querer: { pretStem: 'quis', fut: 'querr' },
  reír: { pres: 'río ríes ríe reímos reís ríen', pret: 'reí reíste rió reímos reísteis rieron', sub: 'ría rías ría riamos riáis rían', imp: 'ríe', ger: 'riendo', pp: 'reído' },
  romper: { pp: 'roto' },
  saber: { yo: 'sé', pretStem: 'sup', fut: 'sabr', sub: 'sepa sepas sepa sepamos sepáis sepan' },
  salir: { yo: 'salgo', fut: 'saldr', imp: 'sal' },
  ser: { pres: 'soy eres es somos sois son', imperf: 'era eras era éramos erais eran', pret: 'fui fuiste fue fuimos fuisteis fueron', sub: 'sea seas sea seamos seáis sean', imp: 'sé' },
  sonreír: { pres: 'sonrío sonríes sonríe sonreímos sonreís sonríen', pret: 'sonreí sonreíste sonrió sonreímos sonreísteis sonrieron', sub: 'sonría sonrías sonría sonriamos sonriáis sonrían', imp: 'sonríe', ger: 'sonriendo', pp: 'sonreído' },
  tener: { yo: 'tengo', pres: 'tengo tienes tiene tenemos tenéis tienen', pretStem: 'tuv', fut: 'tendr', imp: 'ten' },
  traer: { yo: 'traigo', pretStem: 'traj' },
  valer: { yo: 'valgo', fut: 'valdr' },
  venir: { yo: 'vengo', pres: 'vengo vienes viene venimos venís vienen', pretStem: 'vin', fut: 'vendr', imp: 'ven', ger: 'viniendo' },
  ver: { yo: 'veo', pres: 'veo ves ve vemos veis ven', imperf: 'veía veías veía veíamos veíais veían', pret: 'vi viste vio vimos visteis vieron', pp: 'visto' },
  volver: { pp: 'vuelto' },
};
