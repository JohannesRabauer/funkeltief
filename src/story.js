// Funkeltief – lore, dialogs and chronicle pages in German and English.
const l = (who, de, en) => ({ who, de, en });

import { PEOPLE } from './quests.js';

export const NPCS = {
  oma: { de: 'Hedda', en: 'Hedda' },
  krims: { de: 'Krimm', en: 'Krimm' },
  brakka: { de: 'Hauptfrau Brakka', en: 'Captain Brakka' }, wirt: { de: 'Wirt Oswin', en: 'Oswin the Innkeeper' }, mara: { de: 'Mara', en: 'Mara' },
  hero: { de: 'Du', en: 'You' },
  ...Object.fromEntries(PEOPLE.map((p, i) => ['v' + i, p.name])),
  ratqueen: { de: 'Die Aasmutter', en: 'The Carrion Mother' },
  knollo: { de: 'Knoll', en: 'Knoll' },
  crab: { de: 'Steiger Brack', en: 'Foreman Brack' },
  kleckso: { de: 'Archivar Corvin', en: 'Archivist Corvin' },
  king: { de: 'Wolfram', en: 'Wolfram' },
};

// The five flames of the Great Lantern, one per act
export const LIGHTS = [
  { de: 'Herdflamme', en: 'Hearth Flame' },
  { de: 'Saatflamme', en: 'Seed Flame' },
  { de: 'Schmiedeflamme', en: 'Forge Flame' },
  { de: 'Gedenkflamme', en: 'Memory Flame' },
  { de: 'Wachflamme', en: 'Watch Flame' },
];

export const INTRO = [
  { art: 'lights', de: 'Unter dem Dorf Laternenau liegt das Funkeltief. Die Alten sagen, dort unten schläft etwas. Was es ist, fragt keiner.', en: 'Beneath the village of Lanternbrook lies the Glimmerdeep. The old folk say something sleeps down there. Nobody asks what.' },
  { art: 'lights', de: 'Mitten im Dorf steht die Große Laterne. Fünf Flammen brennen in ihr, seit es das Dorf gibt. Solange sie brennen, schläft das Dunkel weiter.', en: 'In the middle of the village stands the Great Lantern. Five flames have burned in it for as long as the village has stood. While they burn, the Dark sleeps on.' },
  { art: 'lantern', de: 'Vor einem Monat kam nachts etwas aus dem Brunnen. Am Morgen stand die Laterne offen und leer. Nur ein Rest Glut war geblieben.', en: 'A month ago something came out of the well at night. In the morning the lantern stood open and empty. Only a last ember was left.' },
  { art: 'oma', de: 'Seitdem steigt das Dunkel. Erst verdarb das Korn in den Kellern. Dann kamen die Ratten. Dann verschwanden Leute. „Jemand muss hinunter“, sagt Hedda, die Laternenwärterin. „Und ich habe nicht mehr viele, die ich fragen kann.“', en: 'Since then the Dark has been rising. First the grain spoiled in the cellars. Then the rats came. Then people went missing. "Someone has to go down," says Hedda, the lantern keeper. "And I am running out of people to ask."' },
  { art: 'hero', de: 'Du gehörst zur Laternenwacht. Du hast auf die Flammen geschworen. Bisher hieß das: Docht schneiden und Glas putzen. Ab heute heißt es etwas anderes.', en: 'You belong to the Lantern Watch. You swore an oath on the flames. Until now that meant trimming wicks and polishing glass. From today it means something else.' },
];

export const ENDING = [
  { art: 'king', de: 'Wolfram legt dir die Wachflamme in die Hände. Dann setzt er sich auf die Stufen der Feste und schließt die Augen. Zum ersten Mal seit hundert Jahren.', en: 'Wolfram lays the Watch Flame in your hands. Then he sits down on the steps of the keep and closes his eyes. For the first time in a hundred years.' },
  { art: 'lights', de: 'Du trägst die Flamme die tausend Stufen hinauf. Den Wächter trägst du auch. Er wiegt fast nichts.', en: 'You carry the flame up the thousand steps. You carry the watchman too. He weighs almost nothing.' },
  { art: 'lantern', de: 'Fünf Flammen brennen wieder in der Großen Laterne. Im Brunnen wird es still. Laternenau zählt, wer fehlt. Es sind viele. Aber in dieser Nacht lässt zum ersten Mal wieder jemand die Fensterläden offen.', en: 'Five flames burn in the Great Lantern again. The well falls silent. Lanternbrook counts its missing. There are many. But that night, for the first time, someone leaves the shutters open again.' },
  { art: 'oma', de: '„Ich habe die Ablösung ins Wachbuch geschrieben“, sagt Hedda. „Alle zehn Jahre. Diesmal mit Namen, damit es keiner vergessen kann. Der erste Name ist deiner. Tut mir leid. Du warst gerade da.“', en: '"I have written the relief into the watch book," says Hedda. "Every ten years. With names this time, so nobody can forget. The first name is yours. Sorry. You happened to be standing there."' },
  { art: 'hero', de: 'ENDE … fürs Erste. Unter der Feste geht es weiter hinab, und niemand weiß, wie tief. Das Dunkel schläft. Aber es träumt. Jemand muss Wache halten. Das bist jetzt du.', en: 'THE END … for now. Below the keep the way leads further down, and nobody knows how far. The Dark is asleep. But it dreams. Someone has to keep watch. That is you now.' },
];

// Hedda's talk, by number of finished acts (0..5)
export const OMA = [
  [
    l('oma', 'Da bist du. Gut. Sieh dir die Laterne an: ein Rest Glut, mehr ist nicht geblieben. Fünf Flammen fehlen.', 'There you are. Good. Look at the lantern: one last ember, nothing more. Five flames are gone.'),
    l('hero', 'Was hat sie geholt?', 'What took them?'),
    l('oma', 'Etwas mit Händen. Die Riegel waren geöffnet, nicht zerbrochen. Es kam aus dem Brunnen, und dorthin ist es zurück.', 'Something with hands. The latches were opened, not broken. It came out of the well, and it went back the same way.'),
    l('oma', 'Ohne die Flammen wacht das Dunkel auf. Was es berührt, verdirbt: Ratten, Pilze, Stein. Menschen auch. Fang in den Fäulniskellern an. Dort hat sich etwas Großes eingenistet, und es sitzt auf einer unserer Flammen.', 'Without the flames the Dark wakes up. Whatever it touches goes bad: rats, fungus, stone. People too. Start in the Rot Cellars. Something big has made its nest there, and it is sitting on one of our flames.'),
    l('oma', 'Noch etwas. Du hast auf die Laterne geschworen. Solange hier ein Rest Glut brennt, bleibst du dort unten nicht liegen. Verlass dich nicht darauf – weh tut es trotzdem. Und geh bei Krimm vorbei. Seine Preise sind eine Frechheit, aber sein Heiltrank wirkt.', 'One more thing. You swore on the lantern. As long as an ember still burns here, you will not stay down when you fall. Do not lean on that – it hurts all the same. And go and see Krimm. His prices are an insult, but his healing potion works.'),
  ],
  [
    l('oma', 'Die Herdflamme brennt wieder. Merkst du es? Die Öfen ziehen. Zum ersten Mal seit einem Monat ist hier jemandem warm.', 'The Hearth Flame is burning again. Do you feel it? The stoves are drawing. For the first time in a month, someone here is warm.'),
    l('oma', 'Unter den Kellern liegt die Sporengrotte. Knoll, unser Gärtner, ist vor drei Wochen hinuntergestiegen. Er wollte wissen, warum auf seinen Beeten nichts mehr wächst.', 'Below the cellars lies the Spore Grotto. Knoll, our gardener, climbed down three weeks ago. He wanted to know why nothing would grow in his beds any more.'),
    l('hero', 'Und?', 'And?'),
    l('oma', 'Jetzt wächst dort unten alles. Auch auf ihm. Atme flach, wenn die Sporen fliegen. Und wenn du ihn findest: In dem, was da steht, steckt noch ein Mann. Hol ihn heraus, wenn du kannst.', 'Now everything grows down there. On him as well. Breathe shallow when the spores fly. And if you find him: there is still a man inside whatever is standing there. Get him out if you can.'),
  ],
  [
    l('oma', 'Zwei Flammen. Auf den Beeten keimt wieder etwas. Knoll steht jeden Morgen davor und sieht zu. Er redet wenig.', 'Two flames. Something is sprouting in the beds again. Knoll stands there every morning and watches. He does not say much.'),
    l('oma', 'Als Nächstes die Scherbenminen. Steiger Bracks Schicht war unter Tage, als die Laterne erlosch. Zwölf Mann. Heraufgekommen ist keiner.', 'Next, the Shard Mines. Foreman Brack and his shift were underground when the lantern went out. Twelve men. Not one came back up.'),
    l('oma', 'Der Kristall dort unten wächst jetzt. Durch Balken, durch Werkzeug, durch alles, was stillhält. Also halt nicht still.', 'The crystal down there is growing now. Through beams, through tools, through anything that holds still. So do not hold still.'),
  ],
  [
    l('oma', 'Drei Flammen. Die Schmiede arbeitet wieder, das Eisen hält. Und Brack lebt. Was er von seiner Schicht erzählt, schreibe ich nicht auf.', 'Three flames. The forge is working again and the iron holds. And Brack is alive. What he says about his shift, I am not writing down.'),
    l('oma', 'Unter den Minen liegt das Archiv der Nachtwache. Es ist vor sechzig Jahren vollgelaufen, mit dem Archivar darin. Corvin wollte seine Bücher nicht allein lassen.', 'Below the mines lies the archive of the Night Watch. It flooded sixty years ago, with the archivist still inside. Corvin would not leave his books.'),
    l('hero', 'Die Nachtwache? Ich kenne nur die Laternenwacht.', 'The Night Watch? I only know the Lantern Watch.'),
    l('oma', 'Eben. Lies, was du dort unten findest. Dann komm zurück und frag mich noch einmal. Und beeil dich. Mir fallen Namen nicht mehr ein. Namen von Leuten, die fehlen.', 'Exactly. Read what you find down there. Then come back and ask me again. And hurry. I keep losing names. The names of people who are missing.'),
  ],
  [
    l('oma', 'Vier Flammen. Ich weiß die Namen wieder. Alle. Es sind mehr, als ich dachte.', 'Four flames. I have the names back. All of them. There are more than I thought.'),
    l('oma', 'Du hast es gelesen, also sage ich es selbst. Früher stieg alle zehn Jahre einer von uns hinab und hielt Wache am Tor über dem Dunkel. Die Nachtwache. Der Letzte hieß Wolfram. Das ist hundert Jahre her.', 'You have read it, so I will say it myself. Every ten years one of us used to go down and keep watch at the gate above the Dark. The Night Watch. The last one was called Wolfram. That was a hundred years ago.'),
    l('oma', 'Nach zehn Jahren hätte ihn jemand ablösen müssen. Es war ein harter Winter, keiner meldete sich. Im Jahr darauf auch nicht. Irgendwann hat man aufgehört zu fragen. Er hat weiter gewacht. Der Schwur lässt einen Wächter nicht sterben, solange die Laterne brennt.', 'After ten years someone should have relieved him. It was a hard winter and nobody came forward. Nor the year after. At some point people stopped asking. He kept his watch. The oath will not let a watchman die while the lantern burns.'),
    l('oma', 'Er war es, der aus dem Brunnen kam. Ich habe ihn gesehen und nichts getan. Hol die letzte Flamme. Und falls von ihm noch etwas übrig ist: Die Worte der Ablösung stehen im Wachbuch. „Ich löse dich ab.“ Mehr ist es nicht. Hundert Jahre lang hat sie keiner gesagt.', 'He was the one who came out of the well. I saw him and did nothing. Bring back the last flame. And if anything is left of him: the words of relief are in the watch book. "I relieve you." That is all. In a hundred years nobody said them.'),
  ],
  [
    l('oma', 'Fünf Flammen. Das Dunkel schläft. Wolfram sitzt an der Laterne und sieht dem Regen zu. Lass ihn.', 'Five flames. The Dark is asleep. Wolfram sits by the lantern and watches the rain. Let him.'),
    l('oma', 'Unter der Feste geht es weiter hinab, in den Abgrund. Das Tor steht jetzt offen, und jemand muss nachsehen, was sich dort regt. Du hast die Wache. Die Beute soll dort unten besser sein – sagt Krimm, und der war noch nie da.', 'Below the keep the way goes further down, into the Abyss. The gate stands open now, and someone has to see what is stirring there. The watch is yours. The loot is said to be better down there – says Krimm, who has never been.'),
  ],
];

export const KRIMS = [
  l('krims', 'Krimm. Ich grabe, ich finde, ich verkaufe. Frag nicht, wem es vorher gehört hat. Heiltrank? Versiegelte Kiste? Bezahlt wird vorher – du gehst schließlich da runter.', 'Krimm. I dig, I find, I sell. Do not ask who owned it before. Healing potion? Sealed crate? Payment up front – you are the one going down there, after all.'),
];

export const BOSS_PRE = {
  ratqueen: [
    l('ratqueen', 'Warm. So warm hier. Tausend Junge, und keines friert mehr. … Du riechst nach oben. Nach Laterne.', 'Warm. So warm here. A thousand young, and none of them cold any more. … You smell of above. Of lantern.'),
    l('hero', 'Du sitzt auf einer Flamme, die dir nicht gehört.', 'You are sitting on a flame that is not yours.'),
    l('ratqueen', 'Sie ist herabgefallen. In MEIN Nest. Seitdem habe ich Worte. Und Hunger. Immer Hunger. Komm näher – die Kleinen haben heute noch nichts gefressen.', 'It fell down. Into MY nest. Since then I have words. And hunger. Always hunger. Come closer – the little ones have not fed today.'),
  ],
  knollo: [
    l('knollo', 'Leise. Sie wachsen gerade. Hörst du das Knistern? Dreißig Jahre habe ich um jede Rübe gekämpft. Hier unten wächst alles von selbst.', 'Quiet. They are growing. Hear that crackling? Thirty years I fought for every single turnip. Down here everything grows by itself.'),
    l('hero', 'Knoll. Hedda schickt mich. Du wächst zu.', 'Knoll. Hedda sent me. You are being overgrown.'),
    l('knollo', 'Ich wachse AN. Das ist ein Unterschied. Ich bin jetzt das Beet. … Du hast gute Erde an den Stiefeln. Bleib stehen. Schlag Wurzeln.', 'I am taking ROOT. There is a difference. I am the garden bed now. … That is good soil on your boots. Stand still. Put down roots.'),
  ],
  crab: [
    l('crab', 'Die Schicht … ist nicht … zu Ende. Keiner fährt aus. Keiner. Der Berg hat gesagt: weitermachen.', 'The shift … is not … over. Nobody goes up. Nobody. The mountain said: carry on.'),
    l('hero', 'Steiger Brack? Deine Schicht ist seit einem Monat vorbei.', 'Foreman Brack? Your shift ended a month ago.'),
    l('crab', 'Zwölf Mann. Ich zähle jeden Abend. Zwölf. Sie stehen im Stollen und glitzern. Sie sind so STILL. … Du störst den Abbau. Zurück an die Wand!', 'Twelve men. I count them every evening. Twelve. They stand in the tunnel and glitter. They are so STILL. … You are holding up the work. Back against the wall!'),
  ],
  kleckso: [
    l('kleckso', 'Ruhe im Archiv. Ich schreibe. Ich muss alles aufschreiben, sonst geht es verloren. Jeden Namen. Jede Stunde. Die Tinte reicht – das Wasser ist voll davon.', 'Silence in the archive. I am writing. I have to write everything down or it will be lost. Every name. Every hour. There is ink enough – the water is full of it.'),
    l('hero', 'Du bist Corvin. Du bist vor sechzig Jahren hier ertrunken.', 'You are Corvin. You drowned here sixty years ago.'),
    l('kleckso', 'Das steht in Band neunhundertzwölf. Ich habe es selbst eingetragen. … Du atmest zu laut. Du bringst die Seiten durcheinander. Ich trage dich ein. Unter „Verluste“.', 'That is in volume nine hundred and twelve. I entered it myself. … You breathe too loudly. You are disturbing the pages. I shall enter you. Under "Losses".'),
  ],
  king: [
    l('king', 'Halt. Wer da? … Die Losung. Sag die Losung.', 'Halt. Who goes there? … The watchword. Give the watchword.'),
    l('hero', 'Ich komme aus Laternenau. Laternenwacht. Ich hole die letzte Flamme.', 'I come from Lanternbrook. Lantern Watch. I am here for the last flame.'),
    l('king', 'Laternenau. Das gibt es also noch. Ich war oben, weißt du. Nach hundert Jahren bin ich die Stufen hinauf. Alles schlief. Warm und satt, die Läden zu. Keiner hat mich erkannt. Es gab keinen mehr, der mich hätte kennen können.', 'Lanternbrook. So it still exists. I went up, you know. After a hundred years I climbed the steps. Everyone was asleep. Warm and fed, shutters closed. Nobody knew me. There was nobody left who could have.'),
    l('king', 'Da habe ich die Flammen genommen. Ich wollte das Dunkel ausbrennen, bis auf den Grund – damit nie wieder einer hier stehen muss. Es hat gelacht und sie mir aus den Händen gezogen. Eine hat es mir gelassen. Damit ich wach bleibe. Die gebe ich nicht her.', 'So I took the flames. I meant to burn the Dark out, down to the bottom – so nobody would ever have to stand here again. It laughed and pulled them out of my hands. It left me one. To keep me awake. That one I will not give up.'),
  ],
};

export const BOSS_POST = {
  ratqueen: [
    l('ratqueen', 'Kalt. Es wird kalt. Die Worte … sie gehen weg. … Gut. Sie waren schwer.', 'Cold. It is getting cold. The words … they are leaving. … Good. They were heavy.'),
    l('ratqueen', 'Nimm sie. Nimm das Brennen mit. Ich war … eine Ratte. Das war genug.', 'Take it. Take the burning away. I was … a rat. That was enough.'),
  ],
  knollo: [
    l('knollo', '… Luft. Ich kriege Luft. Wie lange war ich … Nein. Sag nichts. Ich sehe es an deinem Gesicht.', '… Air. I can breathe. How long was I … No. Do not tell me. I can see it in your face.'),
    l('knollo', 'Die Flamme steckt dort, zwischen den Wurzeln. Nimm sie mit, bevor ich sie wieder haben will. Ich finde allein hinauf. Langsam. Aber ich finde hinauf.', 'The flame is in there, among the roots. Take it before I start wanting it back. I will find my own way up. Slowly. But I will find it.'),
  ],
  crab: [
    l('crab', 'Der Panzer reißt. Ich spüre meine Hände. … Zwölf Mann. Wo sind meine zwölf Mann?', 'The shell is cracking. I can feel my hands. … Twelve men. Where are my twelve men?'),
    l('hero', 'Der Berg hat sie behalten. Es tut mir leid.', 'The mountain kept them. I am sorry.'),
    l('crab', '… Dann fahre ich als Letzter aus. So gehört sich das. Die Flamme liegt im Flöz, hinter mir. Nimm sie. Ich will sie nie wieder sehen.', '… Then I go up last. That is how it is done. The flame is in the seam behind me. Take it. I never want to see it again.'),
  ],
  kleckso: [
    l('kleckso', 'Die Flamme hat mich nichts vergessen lassen. Nichts. Sechzig Jahre, jeden Tropfen. Das ist kein Gedächtnis. Das ist Ertrinken.', 'The flame would not let me forget. Anything. Sixty years, every single drop. That is not memory. That is drowning.'),
    l('hero', 'Im Wachbuch fehlt ein Eintrag. Wolframs Ablösung.', "There is an entry missing from the watch book. Wolfram's relief."),
    l('kleckso', 'Er fehlt nicht. Er wurde nie geschrieben. Ich habe jede Nacht nachgesehen. … Nimm die Flamme mit hinauf. Und nimm das Buch mit. Oben soll es jemand lesen, der noch rot werden kann.', 'It is not missing. It was never written. I checked every night. … Take the flame up with you. And take the book. Someone up there should read it who can still blush.'),
  ],
  king: [
    l('king', 'Hundert Jahre. Ich habe die Tage in die Wand geritzt, bis die Wand voll war. Dann in die nächste. … Na los. Mach ein Ende.', 'A hundred years. I scratched the days into the wall until the wall was full. Then into the next one. … Go on. Finish it.'),
    l('hero', 'Wächter Wolfram. Ich löse dich ab.', 'Watchman Wolfram. I relieve you.'),
    l('king', '… Sag das noch mal. Nein. Lass. Ich habe es gehört. … Nimm die Flamme. Meine Wache ist um. Ich glaube, ich setze mich einen Moment.', '… Say that again. No. Never mind. I heard it. … Take the flame. My watch is over. I think I will sit down for a moment.'),
  ],
};

// One-liners of the freed flame bearers once they have made it up to the village
export const TOWN_BOSS = {
  ratqueen: [l('ratqueen', '… Kalt hier. Gut kalt. Die Alte lässt mich im Kornspeicher. Dafür: keine Ratten mehr. Nur ich.', '… Cold here. Good cold. The old one lets me stay in the granary. In return: no more rats. Only me.')],
  knollo: [l('knollo', 'Ich huste noch Sporen. Hedda sagt, das gibt sich. Hedda sagt viel. Die Beete mache ich trotzdem. Irgendwer muss.', 'I am still coughing up spores. Hedda says it will pass. Hedda says a lot of things. I am doing the beds anyway. Somebody has to.')],
  crab: [l('crab', 'Die Hälfte vom Panzer kriege ich nicht mehr ab. Hedda sagt, ich soll dankbar sein. Bin ich. Ich passe nur durch keine Tür mehr.', 'Half the shell will not come off. Hedda says I should be grateful. I am. I just do not fit through doors any more.')],
  kleckso: [l('kleckso', 'Ich führe jetzt die Liste der Vermissten. Dreiundvierzig Namen. Wenn du unten etwas findest, einen Ring, ein Messer, dann bring es mir. Die Leute wollen etwas zum Begraben.', 'I keep the list of the missing now. Forty-three names. If you find anything down there, a ring, a knife, bring it to me. People want something to bury.')],
  king: [l('king', 'Regen. Ich hatte vergessen, wie der riecht. … Geh ruhig. Ich sitze hier nur. Zum ersten Mal muss ich auf nichts aufpassen.', 'Rain. I had forgotten the smell of it. … Go on. I am only sitting here. For the first time there is nothing I have to guard.')],
};

// Collectible lost pages, one per campaign floor
export const PAGES = [
  { t: { de: 'Die Große Laterne', en: 'The Great Lantern' }, de: 'Aus der Dorfchronik: Als die ersten Siedler den Brunnen gruben, stießen sie auf etwas, das besser weitergeschlafen hätte. Zuschütten ließ es sich nicht. Also bauten sie eine Laterne darüber und entzündeten fünf Flammen. Seitdem heißt der Ort Laternenau.', en: 'From the village chronicle: when the first settlers dug the well, they struck something that should have been left asleep. It could not be filled in. So they built a lantern over it and lit five flames. The place has been called Lanternbrook ever since.' },
  { t: { de: 'Aushang am Dorfplatz', en: 'Notice on the Square' }, de: 'Keller ab sofort verriegeln. Wer nachts Kratzen hört, öffnet nicht. Wer Glut durch die Luft treiben sieht, hält Abstand: Sie sucht sich, was brennt. Vermisste bitte bei Hedda melden.', en: 'Cellars are to be barred as of now. If you hear scratching at night, do not open. If you see embers drifting through the air, keep away: they go looking for things to burn. Report the missing to Hedda.' },
  { t: { de: "Heddas Liste", en: "Hedda's List" }, de: "Vermisst seit dem Abend, an dem die Flammen verschwanden: der Müller. Die beiden Jungen vom Fährmann. Knoll, der Gärtner. Steiger Brack mit zwölf Mann. Ich schreibe die Namen auf, damit ich sie nicht im Kopf behalten muss. Es werden trotzdem mehr.", en: "Missing since the evening the flames vanished: the miller. The ferryman's two boys. Knoll, the gardener. Foreman Brack and twelve men. I write the names down so I do not have to carry them in my head. There are more of them all the same." },
  { t: { de: "Was im Keller frisst", en: "What Feeds in the Cellar" }, de: "Jagdnotiz der Wacht: Die Gruftfresser waren einmal Leute von hier. Man erkennt es an den Stiefeln. Sie graben nicht nach den Toten, sie graben nach der Wärme, die noch in ihnen steckt. Nicht ansprechen. Sie antworten.", en: "Hunting note of the Watch: the crypt ghouls used to be people from here. You can tell by the boots. They do not dig for the dead, they dig for the warmth that is still in them. Do not speak to them. They answer." },
  { t: { de: 'Zettel des Müllers', en: "The Miller's Note" }, de: 'Die Ratten holen kein Korn mehr. Sie holen Stoff, Stroh, Haare – alles, was wärmt. Sie tragen es nach unten. Irgendetwas dort will es warm haben. Ich sehe morgen nach.', en: 'The rats have stopped taking grain. They take cloth, straw, hair – anything that keeps warm. They carry it down. Something down there wants to be warm. I will go and look tomorrow.' },
  { t: { de: 'Knolls Gartenbuch', en: "Knoll's Garden Book" }, de: 'Erster Tag: Oben sind die Beete tot, aber hier unten schimmelt es prächtig. Vierter Tag: Die Pilze wachsen, während man zusieht. Neunter Tag: Ich habe Moos am Handgelenk. Geht nicht ab. Stört auch nicht mehr.', en: 'Day one: the beds up top are dead, but down here the mould is thriving. Day four: the fungus grows while you watch. Day nine: there is moss on my wrist. It will not come off. It has stopped bothering me.' },
  { t: { de: 'Die Laternenwacht', en: 'The Lantern Watch' }, de: 'Dienstordnung: Sieben halten Wache an der Laterne. Wer schwört, schwört auf die Flammen, und die Flammen vergessen es nicht. Solange in der Laterne Glut ist, steht ein Gefallener der Wacht wieder auf. Gefragt wird er nicht.', en: 'Standing orders: seven keep watch at the lantern. Whoever swears, swears on the flames, and the flames do not forget. As long as an ember glows in the lantern, a fallen member of the Watch gets up again. Nobody asks them first.' },
  { t: { de: "Sporenwarnung", en: "Spore Warning" }, de: "An die Wand gepinselt: Tuch vor den Mund. Nicht einschlafen. Wer hier unten einschläft, wacht mit Wurzeln auf. Wer zu husten anfängt, kehrt um. Wer nicht mehr hustet, für den ist es zu spät.", en: "Painted on the wall: cloth over your mouth. Do not fall asleep. Whoever sleeps down here wakes up with roots. If you start coughing, turn back. If you have stopped coughing, it is too late." },
  { t: { de: "Brief an Knoll", en: "Letter to Knoll" }, de: "Knoll, komm rauf. Die Beete sind uns egal. Deine Schwester hat jeden Abend eine Lampe ins Fenster gestellt, drei Wochen lang. Gestern hat sie es gelassen. Komm rauf, solange du die Treppe noch findest.", en: "Knoll, come up. Nobody cares about the beds. Your sister put a lamp in the window every evening for three weeks. Yesterday she stopped. Come up while you can still find the stairs." },
  { t: { de: 'Was die Flammen geben', en: 'What the Flames Give' }, de: 'Aus Heddas Aufzeichnungen: Die Herdflamme gibt Wärme, die Saatflamme Wachstum, die Schmiedeflamme hartes Eisen, die Gedenkflamme Erinnerung, die Wachflamme wache Augen. In der Laterne halten sie einander die Waage. Draußen kennt keine von ihnen ein Maß.', en: "From Hedda's notes: the Hearth Flame gives warmth, the Seed Flame growth, the Forge Flame hard iron, the Memory Flame remembrance, the Watch Flame wakeful eyes. Inside the lantern they keep each other in balance. Outside it, none of them knows when to stop." },
  { t: { de: 'Schichtbuch, letzter Eintrag', en: 'Shift Log, Last Entry' }, de: 'Steiger Brack: Alle Lampen sind ausgegangen, zur selben Zeit. Im Flöz glüht etwas Rotes. Der Kristall knackt, als würde er wachsen. Ich lasse keinen ausfahren, bevor ich weiß, was das ist.', en: 'Foreman Brack: every lamp went out at the same moment. Something red is glowing in the seam. The crystal is creaking as if it were growing. Nobody goes up until I know what this is.' },
  { t: { de: 'Die Knochen der Alten', en: 'The Bones of the Old Guard' }, de: 'Eine Knochenruferin weckt keine Fremden. Unter Laternenau liegen die Wächter von früher, und die haben geschworen. Für manche endet ein Schwur nicht mit dem Tod. Sie stehen auf, wenn man sie ruft. Beschwert hat sich noch keiner.', en: 'A Bonecaller does not wake strangers. Under Lanternbrook lie the watchmen of old, and they swore the oath. For some, an oath does not end with death. They rise when called. So far none of them has complained.' },
  { t: { de: "Lohnliste", en: "Pay Roll" }, de: "Lohnliste der Scherbenmine, letzte Woche: zwölf Namen, zwölf Kreuze. Daneben, in Bracks Schrift: Ausgezahlt wird, wenn alle wieder oben sind. Ich fahre nicht ohne meine Leute aus.", en: "Pay roll of the Shard Mine, last week: twelve names, twelve crosses. Next to them, in Brack's hand: wages are paid when everyone is back up top. I am not leaving without my men." },
  { t: { de: "Vom Kristall", en: "On the Crystal" }, de: "Aus Heddas Aufzeichnungen: Der Kristall wächst nur dort, wo die Schmiedeflamme zu lange gebrannt hat. Er macht hart, was weich war. Erst das Werkzeug, dann die Hand, die es hält. Wehtun soll es nicht. Das sagen jedenfalls die, die noch reden können.", en: "From Hedda's notes: the crystal only grows where the Forge Flame has burned too long. It makes hard what was soft. First the tool, then the hand that holds it. They say it does not hurt. At least the ones who can still talk say so." },
  { t: { de: 'In die Stollenwand geritzt', en: 'Scratched into the Tunnel Wall' }, de: 'Jost ist stehen geblieben. Einfach so. Ich habe ihn angefasst. Er ist kalt und hart, und er glitzert. Brack sagt, wir sollen weiterarbeiten. Brack glitzert auch schon.', en: 'Jost has stopped moving. Just like that. I touched him. He is cold and hard, and he glitters. Brack says we are to keep working. Brack has started to glitter too.' },
  { t: { de: 'Das Archiv der Nachtwache', en: 'The Archive of the Night Watch' }, de: 'Aus dem Findbuch: Hier liegen die Wachbücher von fünfzehn Nachtwächtern. Jeder sollte zehn Jahre am Tor über dem Dunkel dienen und dann abgelöst werden. Vierzehn Bücher enden mit denselben Worten: „Ich löse dich ab.“ Das fünfzehnte endet nicht.', en: 'From the finding aid: here lie the watch books of fifteen night watchmen. Each was to serve ten years at the gate above the Dark and then be relieved. Fourteen books end with the same words: "I relieve you." The fifteenth does not end.' },
  { t: { de: 'Das Tier im Wandler', en: 'The Beast in the Shifter' }, de: 'Ein Gestaltwandler erfindet seine Tiere nicht, er trägt sie in sich. Den Fuchs für die schnellen Wege. Und für alles andere den schwarz-weißen Bären aus den Bambuswäldern im Osten: vier Zentner schwer, mit einem Biss, der Knochen bricht. Wer ihn niedlich fand, hat es nur einmal gesagt.', en: 'A shapeshifter does not invent his beasts, he carries them inside. The fox for the fast roads. And for everything else the black-and-white bear from the bamboo forests of the east: four hundred pounds, with a bite that breaks bone. Those who called it cute only said so once.' },
  { t: { de: "Ausleihzettel", en: "Lending Slip" }, de: "Entliehen: Wachbuch des vierzehnten Nachtwächters. Entleiher: unleserlich. Zurück bis: vor sechzig Jahren. Vermerk des Archivars: Wer dieses Buch hat, weiß, dass dort unten noch einer steht. Er hat es nicht zurückgebracht. Gesagt hat er es auch keinem.", en: "On loan: watch book of the fourteenth night watchman. Borrower: illegible. Due back: sixty years ago. Archivist's remark: whoever has this book knows that someone is still standing down there. He never brought it back. He never told anyone either." },
  { t: { de: "Die gestrichene Zeile", en: "The Struck Line" }, de: "Aus dem Dorfhaushalt, vor neunzig Jahren: Posten „Ablösung Nachtwache, Proviant und Lampenöl für zehn Jahre“. Durchgestrichen. Darunter, in anderer Tinte: Nicht nötig. Dort unten ist seit Jahren Ruhe.", en: "From the village accounts, ninety years ago: item \"Relief of the Night Watch, provisions and lamp oil for ten years\". Struck through. Below it, in different ink: not needed. It has been quiet down there for years." },
  { t: { de: 'Corvins letzte Seite', en: "Corvin's Last Page" }, de: 'Das Wasser steht mir bis zur Brust. Es ist schwarz von der Tinte. Ich könnte gehen. Aber dann weiß niemand mehr, dass Wolfram dort unten steht. Einer muss es aufgeschrieben haben. Ich schreibe weiter.', en: 'The water is up to my chest. It is black with ink. I could leave. But then nobody would know that Wolfram is still standing down there. Someone has to have written it down. I am writing on.' },
  { t: { de: 'Wachbuch, Jahr 10', en: 'Watch Book, Year 10' }, de: 'Wolfram: Heute ist der Tag. Ich habe das Tor gefegt und die Lampe geputzt, damit der Neue es ordentlich hat. Es ist niemand gekommen. Sicher hat der Winter sie aufgehalten. Morgen.', en: 'Wolfram: today is the day. I swept the gate and cleaned the lamp so the new one finds it in good order. Nobody came. No doubt the winter held them up. Tomorrow.' },
  { t: { de: "Wachbuch, Jahr 23", en: "Watch Book, Year 23" }, de: "Ich habe die Stufen gezählt, die nach oben führen. Vierhundertzwölf. Ich könnte sie gehen. Aber wer schwört, bleibt, bis er die Worte hört. Heute habe ich sie mir selbst vorgesagt. Es zählt nicht.", en: "I have counted the steps that lead up. Four hundred and twelve. I could climb them. But whoever swears stays until he hears the words. Today I said them to myself. It does not count." },
  { t: { de: 'Wachbuch, Jahr 41', en: 'Watch Book, Year 41' }, de: 'Ich zähle nicht mehr die Tage, nur noch die Geräusche hinter dem Tor. Es redet jetzt mit mir. Es kennt meinen Namen. Oben kennt ihn wohl keiner mehr. Ich höre nicht hin. Meistens.', en: 'I no longer count the days, only the sounds behind the gate. It talks to me now. It knows my name. I doubt anyone up there still does. I do not listen. Mostly.' },
  { t: { de: "Wachbuch, Jahr 77", en: "Watch Book, Year 77" }, de: "Die Lampe brennt ohne Öl. Ich esse nicht mehr und werde nicht weniger. Die Wachflamme hält, was sie verspricht: Ich schlafe nicht. Seit siebenundsiebzig Jahren nicht. Es fragt mich jede Nacht, ob ich müde bin.", en: "The lamp burns without oil. I no longer eat and I do not waste away. The Watch Flame keeps its promise: I do not sleep. Not for seventy-seven years. Every night it asks me whether I am tired." },
  { t: { de: 'Wachbuch, letzte Seite', en: 'Watch Book, Last Page' }, de: 'Es sagt, mit allen fünf Flammen könnte ich es ausbrennen, bis auf den Grund. Dann wäre Schluss. Ich weiß, dass es lügt. Aber ich bin so müde, und es ist das Einzige, was in hundert Jahren mit mir gesprochen hat. Ich gehe hinauf.', en: 'It says that with all five flames I could burn it out, down to the bottom. Then it would be over. I know it is lying. But I am so tired, and it is the only thing that has spoken to me in a hundred years. I am going up.' },
];

export const WORLD = [
  { t: { de: 'Graustein', en: 'Greystone' }, de: 'Bergmannsdorf jenseits des Passes, auf derselben Tiefe gebaut wie Laternenau. Man arbeitet hart, redet wenig und würfelt schlecht. Hauptfrau Brakka führt hier die Listen: wer hinabgeht, wer mitgeht, wer zurückkommt.', en: 'A mining village beyond the pass, built above the same depths as Lanternbrook. People work hard, say little and play dice badly. Captain Brakka keeps the lists here: who goes down, who goes along, who comes back.' },
  { t: { de: 'Das Land darüber', en: 'The Land Above' }, de: 'Der Brunnen führt längst nicht mehr gerade nach unten. Wer hinabsteigt, kommt oft erst einmal woanders heraus: auf Feldern, die niemand mehr bestellt, in Wäldern, die es vorher nicht gab. Erst dahinter liegt der Weg in die Tiefe.', en: 'The well stopped leading straight down some time ago. Whoever climbs in often comes out somewhere else first: in fields nobody tends any more, in woods that were not there before. The way into the deep lies beyond them.' },
  { t: { de: 'Laternenau', en: 'Lanternbrook' }, de: 'Ein Dorf über einem Loch, das sich nicht zuschütten ließ. Hier warten Hedda, die Laternenwärterin, und Krimm, der Händler. Wen du unten dem Dunkel entreißt, der findet hierher zurück.', en: 'A village above a hole that could not be filled in. Hedda the lantern keeper waits here, and Krimm the trader. Whoever you tear from the Dark down below finds their way back here.' },
  { t: { de: 'Das Funkeltief', en: 'The Glimmerdeep' }, de: 'Fünf Tiefen liegen unter dem Brunnen: die Fäulniskeller, die Sporengrotte, die Scherbenminen, das Versunkene Archiv und die Wachtfeste. Seinen Namen hat es vom Kristall, der im Fels glitzert. Die Gänge verschieben sich, sobald keiner hinsieht.', en: 'Five depths lie beneath the well: the Rot Cellars, the Spore Grotto, the Shard Mines, the Sunken Archive and the Watch Keep. It takes its name from the crystal that glitters in the rock. The tunnels shift as soon as nobody is looking.' },
  { t: { de: 'Tod und Schwur', en: 'Death and the Oath' }, de: 'Was das Dunkel verdorben hat, lässt sich nicht retten, nur erschlagen. Anders die Flammenträger: Schlägst du die Flamme aus ihnen heraus, bleibt übrig, wer sie einmal waren. Fällst du selbst, ruft dich die Glut der Laterne zurück an den Anfang der Ebene. Du kommst wütender wieder.', en: 'What the Dark has spoiled cannot be saved, only struck down. The flame bearers are different: beat the flame out of them, and what remains is who they once were. If you fall yourself, the ember of the lantern calls you back to the start of the floor. You come back angrier.' },
];
