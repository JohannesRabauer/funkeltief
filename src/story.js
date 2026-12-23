// Funkeltief – lore, dialogs and chronicle pages in German and English.
const l = (who, de, en) => ({ who, de, en });

import { FOLLOWERS, PEOPLE } from './quests.js';

export const NPCS = {
  oma: { de: 'Hedda', en: 'Hedda' },
  ...Object.fromEntries(Object.entries(FOLLOWERS).map(([id, f]) => [id, f.name])),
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

// Hedda's talk, by number of finished acts (0..5)
export const OMA = [
  [
    l('oma', 'Da bist du. Gut. Sieh dir die Laterne an: ein Rest Glut, mehr ist nicht geblieben. Fünf Flammen fehlen.', 'There you are. Good. Take a look at the lantern. One ember left, that’s all. The five flames are gone.'),
    l('hero', 'Was hat sie geholt?', 'What took them?'),
    l('oma', 'Etwas mit Händen. Die Riegel waren geöffnet, nicht zerbrochen. Es kam aus dem Brunnen, und dorthin ist es zurück.', 'Something with hands. The latches weren’t broken, somebody had undone them. It came up out of the well and went back the same way.'),
    l('oma', 'Ohne die Flammen wacht das Dunkel auf. Was es berührt, verdirbt: Ratten, Pilze, Stein. Menschen auch. Fang in den Fäulniskellern an. Dort hat sich etwas Großes eingenistet, und es sitzt auf einer unserer Flammen.', 'With the flames gone, the Dark is waking up. Whatever it touches goes bad: rats, fungus, stone. People too. Start with the Rot Cellars. Something big is nesting down there, and it’s sitting on one of our flames.'),
    l('oma', 'Noch etwas. Du hast auf die Laterne geschworen. Solange hier ein Rest Glut brennt, bleibst du dort unten nicht liegen. Verlass dich nicht darauf – weh tut es trotzdem. Und geh bei Krimm vorbei. Seine Preise sind eine Frechheit, aber sein Heiltrank wirkt.', 'One more thing. You swore on the lantern, so as long as there’s an ember in it, you’ll get back up when you fall. Don’t rely on it, though. It hurts like anything. And look in on Krimm. His prices are a disgrace, but his healing potion works.'),
  ],
  [
    l('oma', 'Die Herdflamme brennt wieder. Merkst du es? Die Öfen ziehen. Zum ersten Mal seit einem Monat ist hier jemandem warm.', 'The Hearth Flame is burning again. Can you feel it? The stoves are drawing. It’s the first time in a month that anyone here has been warm.'),
    l('oma', 'Unter den Kellern liegt die Sporengrotte. Knoll, unser Gärtner, ist vor drei Wochen hinuntergestiegen. Er wollte wissen, warum auf seinen Beeten nichts mehr wächst.', 'Below the cellars is the Spore Grotto. Knoll, our gardener, climbed down there three weeks ago. He wanted to know why nothing would grow in his beds any more.'),
    l('hero', 'Und?', 'And?'),
    l('oma', 'Jetzt wächst dort unten alles. Auch auf ihm. Atme flach, wenn die Sporen fliegen. Und wenn du ihn findest: In dem, was da steht, steckt noch ein Mann. Hol ihn heraus, wenn du kannst.', 'Now everything grows down there, and some of it grows on him. Take shallow breaths when the spores are flying. And if you find him: there’s still a man somewhere inside that thing. Get him out if you can.'),
  ],
  [
    l('oma', 'Zwei Flammen. Auf den Beeten keimt wieder etwas. Knoll steht jeden Morgen davor und sieht zu. Er redet wenig.', 'Two flames. Something’s sprouting in the beds again. Knoll stands there every morning and watches it. He doesn’t say much.'),
    l('oma', 'Als Nächstes die Scherbenminen. Steiger Bracks Schicht war unter Tage, als die Laterne erlosch. Zwölf Mann. Heraufgekommen ist keiner.', 'Next, the Shard Mines. Foreman Brack and his shift were underground when the lantern went out. Twelve men. None of them came back up.'),
    l('oma', 'Der Kristall dort unten wächst jetzt. Durch Balken, durch Werkzeug, durch alles, was stillhält. Also halt nicht still.', 'The crystal down there has started growing. Through beams, through tools, through anything that stands still. So don’t stand still.'),
  ],
  [
    l('oma', 'Drei Flammen. Die Schmiede arbeitet wieder, das Eisen hält. Und Brack lebt. Was er von seiner Schicht erzählt, schreibe ich nicht auf.', 'Three flames. The forge is working again and the iron holds. And Brack’s alive. I’m not going to write down what he told me about his shift.'),
    l('oma', 'Unter den Minen liegt das Archiv der Nachtwache. Es ist vor sechzig Jahren vollgelaufen, mit dem Archivar darin. Corvin wollte seine Bücher nicht allein lassen.', 'Under the mines is the archive of the Night Watch. It flooded sixty years ago with the archivist still inside. Corvin wouldn’t leave his books.'),
    l('hero', 'Die Nachtwache? Ich kenne nur die Laternenwacht.', 'The Night Watch? I’ve only heard of the Lantern Watch.'),
    l('oma', 'Eben. Lies, was du dort unten findest. Dann komm zurück und frag mich noch einmal. Und beeil dich. Mir fallen Namen nicht mehr ein. Namen von Leuten, die fehlen.', 'Exactly. Read what you find down there, then come back and ask me again. And hurry. I keep losing names, and it’s always somebody who’s missing.'),
  ],
  [
    l('oma', 'Vier Flammen. Ich weiß die Namen wieder. Alle. Es sind mehr, als ich dachte.', 'Four flames. I’ve got the names back. All of them. There are more than I thought.'),
    l('oma', 'Du hast es gelesen, also sage ich es selbst. Früher stieg alle zehn Jahre einer von uns hinab und hielt Wache am Tor über dem Dunkel. Die Nachtwache. Der Letzte hieß Wolfram. Das ist hundert Jahre her.', 'You’ve read it by now, so I may as well say it. Every ten years one of us used to go down and keep watch at the gate above the Dark. That was the Night Watch. The last one was called Wolfram. He went down a hundred years ago.'),
    l('oma', 'Nach zehn Jahren hätte ihn jemand ablösen müssen. Es war ein harter Winter, keiner meldete sich. Im Jahr darauf auch nicht. Irgendwann hat man aufgehört zu fragen. Er hat weiter gewacht. Der Schwur lässt einen Wächter nicht sterben, solange die Laterne brennt.', 'Somebody should have relieved him after ten years. It was a hard winter and nobody came forward. Nobody did the year after, either. At some point people stopped asking. He just kept watching. The oath won’t let a watchman die while the lantern burns.'),
    l('oma', 'Er war es, der aus dem Brunnen kam. Ich habe ihn gesehen und nichts getan. Hol die letzte Flamme. Und falls von ihm noch etwas übrig ist: Die Worte der Ablösung stehen im Wachbuch. „Ich löse dich ab.“ Mehr ist es nicht. Hundert Jahre lang hat sie keiner gesagt.', 'It was him who came out of the well. I saw him, and I did nothing. Bring back the last flame. And if there’s anything left of him, the words of relief are in the watch book: “I relieve you.” That’s all there is to it. Nobody has said them in a hundred years.'),
  ],
  [
    l('oma', 'Fünf Flammen. Das Dunkel schläft. Wolfram sitzt an der Laterne und sieht dem Regen zu. Lass ihn.', 'Five flames. The Dark’s asleep. Wolfram’s sitting by the lantern watching the rain. Leave him be.'),
    l('oma', 'Unter der Feste geht es weiter hinab, in den Abgrund. Das Tor steht jetzt offen, und jemand muss nachsehen, was sich dort regt. Du hast die Wache. Die Beute soll dort unten besser sein – sagt Krimm, und der war noch nie da.', 'It goes on below the keep, down into the Abyss. The gate is open now, and somebody has to see what’s moving about down there. The watch is yours. Krimm says the loot is better in the Abyss. Krimm has never been.'),
  ],
];

export const KRIMS = [
  l('krims', 'Krimm. Ich grabe, ich finde, ich verkaufe. Frag nicht, wem es vorher gehört hat. Heiltrank? Versiegelte Kiste? Bezahlt wird vorher – du gehst schließlich da runter.', 'Krimm’s the name. I dig things up and I sell them. Don’t ask who had them before. Healing potion? Sealed crate? You pay in advance. You’re the one going down there, after all.'),
];

export const BOSS_PRE = {
  ratqueen: [
    l('ratqueen', 'Warm. So warm hier. Tausend Junge, und keines friert mehr. … Du riechst nach oben. Nach Laterne.', 'Warm. So warm here. A thousand young, and none of them cold any more… You smell of up there. Of lantern.'),
    l('hero', 'Du sitzt auf einer Flamme, die dir nicht gehört.', 'You’re sitting on a flame that doesn’t belong to you.'),
    l('ratqueen', 'Sie ist herabgefallen. In MEIN Nest. Seitdem habe ich Worte. Und Hunger. Immer Hunger. Komm näher – die Kleinen haben heute noch nichts gefressen.', 'It fell down. Into MY nest. Now I have words. And hunger. Always hunger. Come closer. The little ones have not eaten today.'),
  ],
  knollo: [
    l('knollo', 'Leise. Sie wachsen gerade. Hörst du das Knistern? Dreißig Jahre habe ich um jede Rübe gekämpft. Hier unten wächst alles von selbst.', 'Shh. They’re growing. Hear that crackling? Thirty years I fought for every single turnip. Down here it all just grows.'),
    l('hero', 'Knoll. Hedda schickt mich. Du wächst zu.', 'Knoll, Hedda sent me. That stuff is growing all over you.'),
    l('knollo', 'Ich wachse AN. Das ist ein Unterschied. Ich bin jetzt das Beet. … Du hast gute Erde an den Stiefeln. Bleib stehen. Schlag Wurzeln.', 'All over me? No, no. I’m taking ROOT. I’m the bed now… Good soil on your boots, that. Stand still a moment. Put some roots down.'),
  ],
  crab: [
    l('crab', 'Die Schicht … ist nicht … zu Ende. Keiner fährt aus. Keiner. Der Berg hat gesagt: weitermachen.', 'The shift… isn’t… over. Nobody goes up. Nobody. The mountain said carry on.'),
    l('hero', 'Steiger Brack? Deine Schicht ist seit einem Monat vorbei.', 'Foreman Brack? Your shift ended a month ago.'),
    l('crab', 'Zwölf Mann. Ich zähle jeden Abend. Zwölf. Sie stehen im Stollen und glitzern. Sie sind so STILL. … Du störst den Abbau. Zurück an die Wand!', 'Twelve men. I count them every evening. Twelve. They stand in the tunnel and glitter. They’re so QUIET… You’re holding up the work. Back to the rock face!'),
  ],
  kleckso: [
    l('kleckso', 'Ruhe im Archiv. Ich schreibe. Ich muss alles aufschreiben, sonst geht es verloren. Jeden Namen. Jede Stunde. Die Tinte reicht – das Wasser ist voll davon.', 'Silence in the archive. I am writing. I must write all of it down, or it will be lost. Every name, every hour. I shall not run out of ink. The water is full of it.'),
    l('hero', 'Du bist Corvin. Du bist vor sechzig Jahren hier ertrunken.', 'You’re Corvin. You drowned here sixty years ago.'),
    l('kleckso', 'Das steht in Band neunhundertzwölf. Ich habe es selbst eingetragen. … Du atmest zu laut. Du bringst die Seiten durcheinander. Ich trage dich ein. Unter „Verluste“.', 'That is in volume nine hundred and twelve. I made the entry myself… You breathe too loudly. You are disturbing the pages. I shall have to enter you as well. Under “Losses”.'),
  ],
  king: [
    l('king', 'Halt. Wer da? … Die Losung. Sag die Losung.', 'Halt. Who goes there? The watchword. Give me the watchword.'),
    l('hero', 'Ich komme aus Laternenau. Laternenwacht. Ich hole die letzte Flamme.', 'I’m from Lanternbrook. Lantern Watch. I’ve come for the last flame.'),
    l('king', 'Laternenau. Das gibt es also noch. Ich war oben, weißt du. Nach hundert Jahren bin ich die Stufen hinauf. Alles schlief. Warm und satt, die Läden zu. Keiner hat mich erkannt. Es gab keinen mehr, der mich hätte kennen können.', 'Lanternbrook. So it’s still there. I went up, you know. I climbed the steps after a hundred years. Everyone was asleep, warm and fed, with the shutters closed. Nobody knew me. There was nobody left who could have.'),
    l('king', 'Da habe ich die Flammen genommen. Ich wollte das Dunkel ausbrennen, bis auf den Grund – damit nie wieder einer hier stehen muss. Es hat gelacht und sie mir aus den Händen gezogen. Eine hat es mir gelassen. Damit ich wach bleibe. Die gebe ich nicht her.', 'So I took the flames. I was going to burn the Dark out, right down to the bottom, so that nobody would ever have to stand here again. It laughed and pulled them out of my hands. It let me keep one, so I’d stay awake. You’re not getting that one.'),
  ],
};

export const BOSS_POST = {
  ratqueen: [
    l('ratqueen', 'Kalt. Es wird kalt. Die Worte … sie gehen weg. … Gut. Sie waren schwer.', 'Cold. It is getting cold. The words… they are going… Good. They were heavy.'),
    l('ratqueen', 'Nimm sie. Nimm das Brennen mit. Ich war … eine Ratte. Das war genug.', 'Take it. Take the burning away. I was… a rat. That was enough.'),
  ],
  knollo: [
    l('knollo', '… Luft. Ich kriege Luft. Wie lange war ich … Nein. Sag nichts. Ich sehe es an deinem Gesicht.', '…Air. I can breathe. How long was I… No. Don’t tell me. I can see it in your face.'),
    l('knollo', 'Die Flamme steckt dort, zwischen den Wurzeln. Nimm sie mit, bevor ich sie wieder haben will. Ich finde allein hinauf. Langsam. Aber ich finde hinauf.', 'The flame’s in there, in among the roots. Take it before I start wanting it back. I can get up there on my own. It’ll take me a while, but I’ll get there.'),
  ],
  crab: [
    l('crab', 'Der Panzer reißt. Ich spüre meine Hände. … Zwölf Mann. Wo sind meine zwölf Mann?', 'The shell’s cracking. I can feel my hands… Twelve men. Where are my twelve men?'),
    l('hero', 'Der Berg hat sie behalten. Es tut mir leid.', 'The mountain kept them. I’m sorry.'),
    l('crab', '… Dann fahre ich als Letzter aus. So gehört sich das. Die Flamme liegt im Flöz, hinter mir. Nimm sie. Ich will sie nie wieder sehen.', '…Then I’ll go up last. That’s how it’s done. The flame’s in the seam behind me. Take it. I never want to see it again.'),
  ],
  kleckso: [
    l('kleckso', 'Die Flamme hat mich nichts vergessen lassen. Nichts. Sechzig Jahre, jeden Tropfen. Das ist kein Gedächtnis. Das ist Ertrinken.', 'The flame would not let me forget anything. Sixty years, every single drop. I have been drowning all that time.'),
    l('hero', 'Im Wachbuch fehlt ein Eintrag. Wolframs Ablösung.', "There’s an entry missing from the watch book. Wolfram’s relief."),
    l('kleckso', 'Er fehlt nicht. Er wurde nie geschrieben. Ich habe jede Nacht nachgesehen. … Nimm die Flamme mit hinauf. Und nimm das Buch mit. Oben soll es jemand lesen, der noch rot werden kann.', 'It is not missing. It was never written. I looked every night… Take the flame up with you, and take the book. It ought to be read by someone who can still blush.'),
  ],
  king: [
    l('king', 'Hundert Jahre. Ich habe die Tage in die Wand geritzt, bis die Wand voll war. Dann in die nächste. … Na los. Mach ein Ende.', 'A hundred years. I scratched the days into the wall until the wall was full. Then I started on the next one… Go on. Get it over with.'),
    l('hero', 'Wächter Wolfram. Ich löse dich ab.', 'Watchman Wolfram. I relieve you.'),
    l('king', '… Sag das noch mal. Nein. Lass. Ich habe es gehört. … Nimm die Flamme. Meine Wache ist um. Ich glaube, ich setze mich einen Moment.', '…Say that again. No, don’t. I heard it… Take the flame. My watch is over. I think I’ll sit down for a moment.'),
  ],
};

// One-liners of the freed flame bearers once they have made it up to the village
export const TOWN_BOSS = {
  ratqueen: [l('ratqueen', '… Kalt hier. Gut kalt. Die Alte lässt mich im Kornspeicher. Dafür: keine Ratten mehr. Nur ich.', '…Cold here. Good cold. The old one lets me have the granary. For that: no more rats. Only me.')],
  knollo: [l('knollo', 'Ich huste noch Sporen. Hedda sagt, das gibt sich. Hedda sagt viel. Die Beete mache ich trotzdem. Irgendwer muss.', 'I’m still coughing up spores. Hedda says it’ll pass. Hedda says a lot of things. I’m doing the beds anyway. Somebody has to.')],
  crab: [l('crab', 'Die Hälfte vom Panzer kriege ich nicht mehr ab. Hedda sagt, ich soll dankbar sein. Bin ich. Ich passe nur durch keine Tür mehr.', 'Half the shell won’t come off. Hedda says I should be grateful. I am. I just don’t fit through doors any more.')],
  kleckso: [l('kleckso', 'Ich führe jetzt die Liste der Vermissten. Dreiundvierzig Namen. Wenn du unten etwas findest, einen Ring, ein Messer, dann bring es mir. Die Leute wollen etwas zum Begraben.', 'I keep the list of the missing now. Forty-three names. Should you find anything down there, a ring or a knife, bring it to me. People want something to bury.')],
  king: [l('king', 'Regen. Ich hatte vergessen, wie der riecht. … Geh ruhig. Ich sitze hier nur. Zum ersten Mal muss ich auf nichts aufpassen.', 'Rain. I’d forgotten what it smells like… Off you go. I’m only sitting here. For once I haven’t got anything to guard.')],
};

// Collectible lost pages, one per campaign floor
export const PAGES = [
  { t: { de: 'Die Große Laterne', en: 'The Great Lantern' }, de: 'Aus der Dorfchronik: Als die ersten Siedler den Brunnen gruben, stießen sie auf etwas, das besser weitergeschlafen hätte. Zuschütten ließ es sich nicht. Also bauten sie eine Laterne darüber und entzündeten fünf Flammen. Seitdem heißt der Ort Laternenau.', en: 'From the village chronicle: when the first settlers dug the well, they struck something that should have been left asleep. The hole could not be filled in, so they built a lantern over it and lit five flames. The place has been called Lanternbrook ever since.' },
  { t: { de: 'Aushang am Dorfplatz', en: 'Notice on the Square' }, de: 'Keller ab sofort verriegeln. Wer nachts Kratzen hört, öffnet nicht. Wer Glut durch die Luft treiben sieht, hält Abstand: Sie sucht sich, was brennt. Vermisste bitte bei Hedda melden.', en: 'All cellars are to be barred from now on. If you hear scratching at night, do not open the door. If you see embers drifting through the air, keep away: they are looking for something to burn. Report missing persons to Hedda.' },
  { t: { de: "Heddas Liste", en: "Hedda’s List" }, de: "Vermisst seit dem Abend, an dem die Flammen verschwanden: der Müller. Die beiden Jungen vom Fährmann. Knoll, der Gärtner. Steiger Brack mit zwölf Mann. Ich schreibe die Namen auf, damit ich sie nicht im Kopf behalten muss. Es werden trotzdem mehr.", en: "Missing since the flames disappeared: the miller. The ferryman’s two boys. Knoll, the gardener. Foreman Brack and twelve men. I’m writing the names down so I don’t have to keep them in my head. There are more of them all the time." },
  { t: { de: "Was im Keller frisst", en: "What Feeds in the Cellar" }, de: "Jagdnotiz der Wacht: Die Gruftfresser waren einmal Leute von hier. Man erkennt es an den Stiefeln. Sie graben nicht nach den Toten, sie graben nach der Wärme, die noch in ihnen steckt. Nicht ansprechen. Sie antworten.", en: "Hunting note of the Watch: the crypt ghouls used to be people from here. You can tell by their boots. They dig up the dead for the warmth that is still in them. Do not talk to them. They answer." },
  { t: { de: 'Zettel des Müllers', en: "The Miller’s Note" }, de: 'Die Ratten holen kein Korn mehr. Sie holen Stoff, Stroh, Haare – alles, was wärmt. Sie tragen es nach unten. Irgendetwas dort will es warm haben. Ich sehe morgen nach.', en: 'The rats have stopped taking the grain. Now it’s cloth, straw, hair, anything that keeps you warm. They carry it down below. Something down there doesn’t want to be cold. I’ll go and have a look tomorrow.' },
  { t: { de: 'Knolls Gartenbuch', en: "Knoll’s Garden Book" }, de: 'Erster Tag: Oben sind die Beete tot, aber hier unten schimmelt es prächtig. Vierter Tag: Die Pilze wachsen, während man zusieht. Neunter Tag: Ich habe Moos am Handgelenk. Geht nicht ab. Stört auch nicht mehr.', en: 'Day one: the beds up top are dead, but the mould down here is doing splendidly. Day four: you can watch the mushrooms grow. Day nine: there is moss on my wrist. It won’t come off. I’ve stopped minding.' },
  { t: { de: 'Die Laternenwacht', en: 'The Lantern Watch' }, de: 'Dienstordnung: Sieben halten Wache an der Laterne. Wer schwört, schwört auf die Flammen, und die Flammen vergessen es nicht. Solange in der Laterne Glut ist, steht ein Gefallener der Wacht wieder auf. Gefragt wird er nicht.', en: 'Standing orders: seven keep watch at the lantern. Those who join swear on the flames, and the flames do not forget it. As long as there is an ember in the lantern, any member of the Watch who falls will get up again. They are not asked first.' },
  { t: { de: "Sporenwarnung", en: "Spore Warning" }, de: "An die Wand gepinselt: Tuch vor den Mund. Nicht einschlafen. Wer hier unten einschläft, wacht mit Wurzeln auf. Wer zu husten anfängt, kehrt um. Wer nicht mehr hustet, für den ist es zu spät.", en: "Painted on the wall: cloth over your mouth. Don’t fall asleep. People who sleep down here wake up with roots. If you start coughing, turn back. If you’ve stopped coughing, it’s too late." },
  { t: { de: "Brief an Knoll", en: "Letter to Knoll" }, de: "Knoll, komm rauf. Die Beete sind uns egal. Deine Schwester hat jeden Abend eine Lampe ins Fenster gestellt, drei Wochen lang. Gestern hat sie es gelassen. Komm rauf, solange du die Treppe noch findest.", en: "Knoll, come back up. Nobody cares about the beds. Your sister put a lamp in the window every evening for three weeks. Last night she didn’t. Come up while you can still find the stairs." },
  { t: { de: 'Was die Flammen geben', en: 'What the Flames Give' }, de: 'Aus Heddas Aufzeichnungen: Die Herdflamme gibt Wärme, die Saatflamme Wachstum, die Schmiedeflamme hartes Eisen, die Gedenkflamme Erinnerung, die Wachflamme wache Augen. In der Laterne halten sie einander die Waage. Draußen kennt keine von ihnen ein Maß.', en: "From Hedda’s notes: the Hearth Flame gives warmth, the Seed Flame growth, the Forge Flame hard iron, the Memory Flame memory and the Watch Flame the strength to stay awake. In the lantern they keep each other in balance. Outside it, they don’t know when to stop." },
  { t: { de: 'Schichtbuch, letzter Eintrag', en: 'Shift Log, Last Entry' }, de: 'Steiger Brack: Alle Lampen sind ausgegangen, zur selben Zeit. Im Flöz glüht etwas Rotes. Der Kristall knackt, als würde er wachsen. Ich lasse keinen ausfahren, bevor ich weiß, was das ist.', en: 'Foreman Brack: all the lamps went out at the same moment. There is something red glowing in the seam. The crystal is creaking as if it were growing. Nobody goes up until I know what this is.' },
  { t: { de: 'Die Knochen der Alten', en: 'The Bones of the Old Guard' }, de: 'Eine Knochenruferin weckt keine Fremden. Unter Laternenau liegen die Wächter von früher, und die haben geschworen. Für manche endet ein Schwur nicht mit dem Tod. Sie stehen auf, wenn man sie ruft. Beschwert hat sich noch keiner.', en: 'A Bonecaller does not wake strangers. Under Lanternbrook lie the watchmen of old, and they swore the oath. Some of them still consider themselves on duty. They get up when called. None of them has complained so far.' },
  { t: { de: "Lohnliste", en: "Payroll" }, de: "Lohnliste der Scherbenmine, letzte Woche: zwölf Namen, zwölf Kreuze. Daneben, in Bracks Schrift: Ausgezahlt wird, wenn alle wieder oben sind. Ich fahre nicht ohne meine Leute aus.", en: "Payroll of the Shard Mines, last week: twelve names, twelve crosses. Next to them, in Brack’s handwriting: wages will be paid once everyone is back up top. I’m not leaving without my men." },
  { t: { de: "Vom Kristall", en: "On the Crystal" }, de: "Aus Heddas Aufzeichnungen: Der Kristall wächst nur dort, wo die Schmiedeflamme zu lange gebrannt hat. Er macht hart, was weich war. Erst das Werkzeug, dann die Hand, die es hält. Wehtun soll es nicht. Das sagen jedenfalls die, die noch reden können.", en: "From Hedda’s notes: the crystal only grows where the Forge Flame has burned too long. It turns soft things hard, first the tool and then the hand holding it. It isn’t supposed to hurt. At least that’s what the ones who can still talk say." },
  { t: { de: 'In die Stollenwand geritzt', en: 'Scratched into the Tunnel Wall' }, de: 'Jost ist stehen geblieben. Einfach so. Ich habe ihn angefasst. Er ist kalt und hart, und er glitzert. Brack sagt, wir sollen weiterarbeiten. Brack glitzert auch schon.', en: 'Jost has stopped moving. Just like that. I touched him. He’s cold and hard, and he glitters. Brack says we’re to keep working. Brack is starting to glitter too.' },
  { t: { de: 'Das Archiv der Nachtwache', en: 'The Archive of the Night Watch' }, de: 'Aus dem Findbuch: Hier liegen die Wachbücher von fünfzehn Nachtwächtern. Jeder sollte zehn Jahre am Tor über dem Dunkel dienen und dann abgelöst werden. Vierzehn Bücher enden mit denselben Worten: „Ich löse dich ab.“ Das fünfzehnte endet nicht.', en: 'From the archive catalogue: here are kept the watch books of fifteen night watchmen. Each was to serve ten years at the gate above the Dark and then be relieved. Fourteen of the books close with the same words: “I relieve you.” The fifteenth has no last entry.' },
  { t: { de: 'Das Tier im Wandler', en: 'The Beast in the Shifter' }, de: 'Ein Gestaltwandler erfindet seine Tiere nicht, er trägt sie in sich. Den Fuchs für die schnellen Wege. Und für alles andere den schwarz-weißen Bären aus den Bambuswäldern im Osten: vier Zentner schwer, mit einem Biss, der Knochen bricht. Wer ihn niedlich fand, hat es nur einmal gesagt.', en: 'Shapeshifters do not make up their beasts. They carry them around inside. The fox is for when speed matters. For everything else there is the black-and-white bear from the bamboo forests of the east: four hundred pounds, with a bite that breaks bone. People have called it cute. Once.' },
  { t: { de: "Ausleihzettel", en: "Lending Slip" }, de: "Entliehen: Wachbuch des vierzehnten Nachtwächters. Entleiher: unleserlich. Zurück bis: vor sechzig Jahren. Vermerk des Archivars: Wer dieses Buch hat, weiß, dass dort unten noch einer steht. Er hat es nicht zurückgebracht. Gesagt hat er es auch keinem.", en: "On loan: watch book of the fourteenth night watchman. Borrower: illegible. Due back: sixty years ago. Archivist’s note: whoever has this book knows that someone is still standing guard down there. He never brought it back, and he never told anyone either." },
  { t: { de: "Die gestrichene Zeile", en: "The Crossed-Out Line" }, de: "Aus dem Dorfhaushalt, vor neunzig Jahren: Posten „Ablösung Nachtwache, Proviant und Lampenöl für zehn Jahre“. Durchgestrichen. Darunter, in anderer Tinte: Nicht nötig. Dort unten ist seit Jahren Ruhe.", en: "From the village accounts, ninety years ago: “Relief of the Night Watch, provisions and lamp oil for ten years”. Crossed out. Below it, in different ink: not needed. It has been quiet down there for years." },
  { t: { de: 'Corvins letzte Seite', en: "Corvin’s Last Page" }, de: 'Das Wasser steht mir bis zur Brust. Es ist schwarz von der Tinte. Ich könnte gehen. Aber dann weiß niemand mehr, dass Wolfram dort unten steht. Einer muss es aufgeschrieben haben. Ich schreibe weiter.', en: 'The water is up to my chest and black with ink. I could leave. But then nobody would know that Wolfram is still standing down there. Somebody has to put it in writing. I shall carry on.' },
  { t: { de: 'Wachbuch, Jahr 10', en: 'Watch Book, Year 10' }, de: 'Wolfram: Heute ist der Tag. Ich habe das Tor gefegt und die Lampe geputzt, damit der Neue es ordentlich hat. Es ist niemand gekommen. Sicher hat der Winter sie aufgehalten. Morgen.', en: 'Wolfram: today is the day. I’ve swept the gate and cleaned the lamp so that everything is in order for the next one. Nobody came. The winter must have held them up. Tomorrow, then.' },
  { t: { de: "Wachbuch, Jahr 23", en: "Watch Book, Year 23" }, de: "Ich habe die Stufen gezählt, die nach oben führen. Vierhundertzwölf. Ich könnte sie gehen. Aber wer schwört, bleibt, bis er die Worte hört. Heute habe ich sie mir selbst vorgesagt. Es zählt nicht.", en: "I’ve counted the steps up to the village. Four hundred and twelve. I could climb them. But if you’ve sworn the oath, you stay until you hear the words. Today I tried saying them to myself. It doesn’t count." },
  { t: { de: 'Wachbuch, Jahr 41', en: 'Watch Book, Year 41' }, de: 'Ich zähle nicht mehr die Tage, nur noch die Geräusche hinter dem Tor. Es redet jetzt mit mir. Es kennt meinen Namen. Oben kennt ihn wohl keiner mehr. Ich höre nicht hin. Meistens.', en: 'Besides the days, I now count the noises behind the gate. It talks to me these days. It knows my name. I doubt anyone up there does any more. I don’t listen. Mostly.' },
  { t: { de: "Wachbuch, Jahr 77", en: "Watch Book, Year 77" }, de: "Die Lampe brennt ohne Öl. Ich esse nicht mehr und werde nicht weniger. Die Wachflamme hält, was sie verspricht: Ich schlafe nicht. Seit siebenundsiebzig Jahren nicht. Es fragt mich jede Nacht, ob ich müde bin.", en: "The lamp burns without oil. I don’t eat any more, and I don’t get any thinner. The Watch Flame does its job: I don’t sleep. I haven’t slept in seventy-seven years. Every night the thing behind the gate asks me if I’m tired." },
  { t: { de: 'Wachbuch, letzte Seite', en: 'Watch Book, Last Page' }, de: 'Es sagt, mit allen fünf Flammen könnte ich es ausbrennen, bis auf den Grund. Dann wäre Schluss. Ich weiß, dass es lügt. Aber ich bin so müde, und es ist das Einzige, was in hundert Jahren mit mir gesprochen hat. Ich gehe hinauf.', en: 'It says I could burn it out with all five flames, right down to the bottom. Then it would be over. I know it’s lying. But I’m so tired, and nobody else has spoken to me in a hundred years. I’m going up.' },
];

export const WORLD = [
  { t: { de: 'Graustein', en: 'Greystone' }, de: 'Bergmannsdorf jenseits des Passes, auf derselben Tiefe gebaut wie Laternenau. Man arbeitet hart, redet wenig und würfelt schlecht. Hauptfrau Brakka führt hier die Listen: wer hinabgeht, wer mitgeht, wer zurückkommt.', en: 'A mining village beyond the pass, built above the same depths as Lanternbrook. People work hard, don’t talk much and play dice badly. Captain Brakka keeps the lists: who goes down, who goes with them and who comes back.' },
  { t: { de: 'Das Land darüber', en: 'The Land Above' }, de: 'Der Brunnen führt längst nicht mehr gerade nach unten. Wer hinabsteigt, kommt oft erst einmal woanders heraus: auf Feldern, die niemand mehr bestellt, in Wäldern, die es vorher nicht gab. Erst dahinter liegt der Weg in die Tiefe.', en: 'It’s been a while since the well led straight down. Climb in, and you often come out somewhere else first: in fields nobody farms any more, or in woods that weren’t there before. The way into the deep is on the far side.' },
  { t: { de: 'Laternenau', en: 'Lanternbrook' }, de: 'Ein Dorf über einem Loch, das sich nicht zuschütten ließ. Hier warten Hedda, die Laternenwärterin, und Krimm, der Händler. Wen du unten dem Dunkel entreißt, der findet hierher zurück.', en: 'A village above a hole that couldn’t be filled in. This is where you’ll find Hedda the lantern keeper and Krimm the trader. Many of the people you free from the Dark make their way back here.' },
  { t: { de: 'Das Funkeltief', en: 'The Glimmerdeep' }, de: 'Fünf Tiefen liegen unter dem Brunnen: die Fäulniskeller, die Sporengrotte, die Scherbenminen, das Versunkene Archiv und die Wachtfeste. Seinen Namen hat es vom Kristall, der im Fels glitzert. Die Gänge verschieben sich, sobald keiner hinsieht.', en: 'Five depths lie beneath the well: the Rot Cellars, the Spore Grotto, the Shard Mines, the Sunken Archive and the Watch Keep. The Glimmerdeep is named after the crystal that glitters in the rock. The tunnels shift whenever nobody is looking.' },
  { t: { de: 'Tod und Schwur', en: 'Death and the Oath' }, de: 'Was das Dunkel verdorben hat, lässt sich nicht retten, nur erschlagen. Anders die Flammenträger: Schlägst du die Flamme aus ihnen heraus, bleibt übrig, wer sie einmal waren. Fällst du selbst, ruft dich die Glut der Laterne zurück an den Anfang der Ebene. Du kommst wütender wieder.', en: 'There is no saving what the Dark has spoiled. All you can do is kill it. The flame bearers are different: knock the flame out of them and you get back whoever they used to be. If you fall yourself, the lantern’s ember brings you back to the start of the floor. You come back angrier.' },
];
