// Glimmerdeep – lore, dialogs and chronicle pages in German and English.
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
    l('oma', 'Da bist du ja. Seit einem Monat pusten wir auf diesen Rest Glut, damit er nicht auch noch ausgeht. Alle fünf Flammen sind weg.', 'There you are. Good. We’ve spent a month blowing on that one ember so it doesn’t go out as well. All five flames are gone.'),
    l('hero', 'Weiß man inzwischen, wer das war?', 'Do we know who took them yet?'),
    l('oma', 'Etwas mit Händen. Die Riegel hat es ordentlich aufgeschoben. Es kam aus dem Brunnen und ist auch wieder dorthin verschwunden.', 'Something with hands. The latches weren’t broken, somebody had undone them. It came up out of the well and went back the same way.'),
    l('hero', 'Dann steige ich hinterher.', 'Then I’ll climb down after it.'),
    l('oma', 'Haben wir versucht. Wir haben alle Seile im Dorf aneinandergeknotet und sind nicht auf Grund gestoßen. Du musst außen herum. Die Tiefen haben alle ihren eigenen Eingang, irgendwo draußen im Land.', 'We tried that. We tied every rope in the village together and never touched the bottom. You’ll have to go the long way round. Each of the depths has its own way in, somewhere out there.'),
    l('oma', 'Ohne die Flammen wacht das Dunkel auf, und was es anrührt, verdirbt. Erst war es das Korn, dann die Ratten, inzwischen trifft es auch Menschen. Fang in den Fäulniskellern an. Geh durchs Feldtor und dann über die Felder. Da unten hat sich etwas Großes eingenistet, und es sitzt auf einer unserer Flammen.', 'With the flames gone, the Dark is waking up. Whatever it touches goes bad. First it was the grain, then the rats, and now it’s people. Start with the Rot Cellars. Go out by the field gate and across the fields. Something big is nesting down there, and it’s sitting on one of our flames.'),
    l('oma', 'Noch etwas. Du hast auf die Laterne geschworen. Solange hier ein Rest Glut brennt, stehst du wieder auf, wenn es dich da unten erwischt. Weh tut es trotzdem, also pass auf dich auf. Und geh bei Krimm vorbei. Seine Preise sind eine Frechheit, aber sein Heiltrank wirkt.', 'One more thing. You swore on the lantern, so as long as there’s an ember in it, you’ll get back up when you fall. Don’t rely on it, though. It hurts like anything. And look in on Krimm. His prices are a disgrace, but his healing potion works.'),
  ],
  [
    l('oma', 'Die Herdflamme brennt wieder, und die Öfen ziehen. Ich habe heute zum ersten Mal seit einem Monat die Handschuhe ausgezogen.', 'The Hearth Flame is burning again. Can you feel it? The stoves are drawing. It’s the first time in a month that anyone here has been warm.'),
    l('oma', 'Als Nächstes die Sporengrotte. Der Waldweg führt hin, wir haben die Bretter abgenommen. Knoll, unser Gärtner, ist vor drei Wochen hinuntergestiegen, weil auf seinen Beeten nichts mehr wuchs. Er wollte wissen, woran es liegt.', 'The Spore Grotto is next. Take the forest path, we’ve pulled the boards off. Knoll, our gardener, climbed down there three weeks ago. He wanted to know why nothing would grow in his beds any more.'),
    l('hero', 'Und?', 'And?'),
    l('oma', 'Da unten wächst jetzt alles, auch auf ihm. Atme flach, wenn die Sporen fliegen. Und wenn du ihn findest, schau genau hin: Unter dem ganzen Zeug steckt immer noch Knoll. Hol ihn raus, wenn du kannst.', 'Now everything grows down there, and some of it grows on him. Take shallow breaths when the spores are flying. And if you find him: there’s still a man somewhere inside that thing. Get him out if you can.'),
  ],
  [
    l('oma', 'Das war die zweite. Auf den Beeten keimt wieder etwas. Knoll steht jeden Morgen davor und schaut zu. Viel redet er nicht.', 'Two flames. Something’s sprouting in the beds again. Knoll stands there every morning and watches it. He doesn’t say much.'),
    l('oma', 'Als Nächstes sind die Scherbenminen dran. Steiger Brack war mit zwölf Mann unter Tage, als die Laterne ausging. Von denen ist keiner wieder heraufgekommen.', 'Next, the Shard Mines. Foreman Brack and his shift were underground when the lantern went out. Twelve men. None of them came back up.'),
    l('oma', 'Der Kristall da unten wächst jetzt, und zwar durch Balken, Werkzeug und alles andere, was lange genug stillhält. Bleib also in Bewegung. Die Straße zu den Minen fängt in Graustein an. Der Fuhrmann nimmt dich mit.', 'The crystal down there has started growing. Through beams, through tools, through anything that stands still. So don’t stand still. The road to the mines starts in Greystone. The carter will take you.'),
  ],
  [
    l('oma', 'Drei haben wir. Die Schmiede arbeitet wieder, und das Eisen hält. Und Brack lebt. Was er von seiner Schicht erzählt hat, schreibe ich nicht auf.', 'Three flames. The forge is working again and the iron holds. And Brack’s alive. I’m not going to write down what he told me about his shift.'),
    l('oma', 'Unten am Ufer liegt das Archiv der Nachtwache. Du kommst über den Landungssteg hin. Vor sechzig Jahren ist es vollgelaufen, und der Archivar ist mit ertrunken. Corvin hieß er. Er wollte seine Bücher nicht im Stich lassen.', 'The archive of the Night Watch is down by the shore, past the landing stage. It flooded sixty years ago with the archivist still inside. Corvin wouldn’t leave his books.'),
    l('hero', 'Nachtwache? Ich kenne nur die Laternenwacht.', 'The Night Watch? I’ve only heard of the Lantern Watch.'),
    l('oma', 'Eben. Lies, was du da unten findest, und dann frag mich noch mal. Und beeil dich bitte. Ich vergesse die Namen der Leute, die uns fehlen. Gestern waren es drei.', 'Exactly. Read what you find down there, then come back and ask me again. And hurry. I keep losing names, and it’s always somebody who’s missing.'),
  ],
  [
    l('oma', 'Vier Flammen, und die Namen sind wieder da. Alle. Ich hatte gar nicht gemerkt, wie viele mir schon fehlten.', 'Four flames. I’ve got the names back. All of them. There are more than I thought.'),
    l('oma', 'Du hast es sicher gelesen, aber du sollst es auch von mir hören. Früher ist alle zehn Jahre einer von uns hinabgestiegen und hat am Tor über dem Dunkel Wache gehalten. Das war die Nachtwache. Der Letzte hieß Wolfram, und das ist hundert Jahre her.', 'You’ve read it by now, so I may as well say it. Every ten years one of us used to go down and keep watch at the gate above the Dark. That was the Night Watch. The last one was called Wolfram. He went down a hundred years ago.'),
    l('oma', 'Nach zehn Jahren hätte ihn jemand ablösen müssen. Aber der Winter war hart, und keiner hat sich gemeldet. Im Jahr darauf auch nicht, und irgendwann hat niemand mehr danach gefragt. Wolfram hat weiter Wache gehalten. Solange die Laterne brennt, lässt der Schwur einen Wächter nicht sterben.', 'Somebody should have relieved him after ten years. It was a hard winter and nobody came forward. Nobody did the year after, either. At some point people stopped asking. He just kept watching. The oath won’t let a watchman die while the lantern burns.'),
    l('oma', 'Er war es, der aus dem Brunnen kam. Ich habe ihn gesehen und mich nicht gerührt. Die Feste liegt hinter dem Frostpass, der Weg geht in Graustein los. Hol die letzte Flamme. Und falls von ihm noch etwas übrig ist: In den alten Wachbüchern steht, was man bei der Ablösung sagt. „Ich löse dich ab.“ Mehr braucht es nicht. Es hätte nur einmal einer hingehen müssen.', 'It was him who came out of the well. I saw him, and I did nothing. The keep is beyond the Frost Pass. The road starts in Greystone. Bring back the last flame. And if there’s anything left of him, the words of relief are in the old watch books: “I relieve you.” That’s all there is to it. Nobody has said them in a hundred years.'),
  ],
  [
    l('oma', 'Alle fünf. Das Dunkel schläft wieder. Wolfram sitzt an der Laterne und schaut dem Regen zu. Lass ihn einfach.', 'Five flames. The Dark’s asleep. Wolfram’s sitting by the lantern watching the rain. Leave him be.'),
    l('oma', 'Unter der Feste geht es noch weiter hinab, in den Abgrund. Das Tor steht jetzt offen, und jemand muss nachsehen, was sich da unten regt. Du kannst den Brunnen nehmen. Wolfram sagt, in der Wand sind Sprossen, man muss nur wissen, wo. Die Wache hast ja jetzt du. Die Beute soll dort besser sein, sagt Krimm. Der war allerdings noch nie da.', 'It goes on below the keep, down into the Abyss. The gate is open now, and somebody has to see what’s moving about down there. You can use the well. Wolfram says there are rungs in the wall, you just have to know where. The watch is yours. Krimm says the loot is better in the Abyss. Krimm has never been.'),
  ],
];

export const KRIMS = [
  l('krims', 'Krimm mein Name. Ich grabe Sachen aus und verkaufe sie. Wem sie vorher gehört haben, steht meistens nicht drauf. Heiltrank? Versiegelte Kiste? Bezahlt wird im Voraus. Ist nichts Persönliches, aber du gehst ja da runter.', 'Krimm’s the name. I dig things up and I sell them. Don’t ask who had them before. Healing potion? Sealed crate? You pay in advance. You’re the one going down there, after all.'),
];

export const BOSS_PRE = {
  ratqueen: [
    l('ratqueen', 'Warm. So warm hier. Tausend Junge, und keines friert mehr. … Du riechst nach oben. Nach Laterne.', 'Warm. So warm here. A thousand young, and none of them cold any more… You smell of up there. Of lantern.'),
    l('hero', 'Du sitzt auf einer Flamme, die dir nicht gehört.', 'You’re sitting on a flame that doesn’t belong to you.'),
    l('ratqueen', 'Sie ist herabgefallen. In MEIN Nest. Seitdem habe ich Worte. Und Hunger. Immer Hunger. Komm näher – die Kleinen haben heute noch nichts gefressen.', 'It fell down. Into MY nest. Now I have words. And hunger. Always hunger. Come closer. The little ones have not eaten today.'),
  ],
  knollo: [
    l('knollo', 'Leise. Sie wachsen gerade. Hörst du das Knistern? Dreißig Jahre habe ich mich mit den Schnecken um jeden Salatkopf gestritten, und hier unten wächst alles von allein.', 'Shh. They’re growing. Hear that crackling? Thirty years I fought the slugs for every single lettuce. Down here it all just grows.'),
    l('hero', 'Knoll, Hedda schickt mich. Du bist ja völlig zugewachsen.', 'Knoll, Hedda sent me. That stuff is growing all over you.'),
    l('knollo', 'Angewachsen. Das ist etwas anderes. Ich bin jetzt das Beet. … Du hast gute Erde an den Stiefeln. Bleib doch stehen. Schlag Wurzeln.', 'All over me? No, no. I’m taking ROOT. I’m the bed now… Good soil on your boots, that. Stand still a moment. Put some roots down.'),
  ],
  crab: [
    l('crab', 'Die Schicht … ist nicht … zu Ende. Keiner fährt aus. Keiner. Der Berg hat gesagt: weitermachen.', 'The shift… isn’t… over. Nobody goes up. Nobody. The mountain said carry on.'),
    l('hero', 'Steiger Brack? Deine Schicht ist seit einem Monat vorbei.', 'Foreman Brack? Your shift ended a month ago.'),
    l('crab', 'Zwölf Mann. Ich zähle sie jeden Abend. Sie stehen im Stollen und glitzern. Sie sind so STILL. … Du störst den Abbau. Zurück an die Wand!', 'Twelve men. I count them every evening. They stand in the tunnel and glitter. They’re so QUIET… You’re holding up the work. Back to the rock face!'),
  ],
  kleckso: [
    l('kleckso', 'Ruhe im Archiv. Ich schreibe. Was ich nicht aufschreibe, geht verloren, jeder Name, jede Stunde. Tinte ist genug da, das Wasser ist voll davon.', 'Silence in the archive. I am writing. I must write all of it down, or it will be lost. Every name, every hour. I shall not run out of ink. The water is full of it.'),
    l('hero', 'Du bist Corvin. Du bist vor sechzig Jahren hier ertrunken.', 'You’re Corvin. You drowned here sixty years ago.'),
    l('kleckso', 'Das steht in Band neunhundertzwölf. Ich habe es selbst eingetragen. … Du atmest zu laut. Du bringst die Seiten durcheinander. Ich trage dich ein. Unter „Verluste“.', 'That is in volume nine hundred and twelve. I made the entry myself… You breathe too loudly. You are disturbing the pages. I shall have to enter you as well. Under “Losses”.'),
  ],
  king: [
    l('king', 'Halt. Wer da? … Die Losung. Sag die Losung.', 'Halt. Who goes there? The watchword. Give me the watchword.'),
    l('hero', 'Die kenne ich nicht. Ich bin von der Laternenwacht, aus Laternenau. Ich hole die letzte Flamme.', 'I don’t know it. I’m with the Lantern Watch, from Lanternbrook. I’ve come for the last flame.'),
    l('king', 'Laternenau. Das gibt es also noch. Ich war oben, weißt du. Nach hundert Jahren bin ich durch euren Brunnen hinaufgeklettert, und alles schlief, warm und satt, mit geschlossenen Läden. Erkannt hat mich keiner. Wer mich gekannt hat, liegt ja längst unter der Erde.', 'Lanternbrook. So it’s still there. I went up, you know. After a hundred years I climbed up through your well. Everyone was asleep, warm and fed, with the shutters closed. Nobody knew me. There was nobody left who could have.'),
    l('king', 'Da habe ich die Flammen genommen. Ich wollte das Dunkel ausbrennen, bis auf den Grund, damit hier nie wieder einer stehen muss. Es hat gelacht und sie mir aus den Händen gezogen. Eine hat es mir gelassen, damit ich wach bleibe. Die gebe ich nicht her.', 'So I took the flames. I was going to burn the Dark out, right down to the bottom, so that nobody would ever have to stand here again. It laughed and pulled them out of my hands. It let me keep one, so I’d stay awake. You’re not getting that one.'),
  ],
};

/** Hedda's talk for this hero. She does not write off somebody who is back already. */
export const JOST = 5, HANNE = 3, ALMA = 9;
export const omaFor = (P) => {
  const st = Math.min(P.acts, 5);
  if (st !== 2 || !P.saved.includes(JOST)) return OMA[st];
  return OMA[st].map((x, i) => (i === 1 ? l('oma', 'Als Nächstes sind die Scherbenminen dran. Steiger Brack war mit zwölf Mann unter Tage, als die Laterne ausging. Jost hast du schon herausgeholt. Von den anderen ist keiner zurück.', 'Next, the Shard Mines. Foreman Brack and his shift were underground when the lantern went out. Twelve men. You’ve brought Jost back. Nobody has seen the others.') : x));
};
/** What a guardian says after the fight. It matters who has been brought home by then. */
export const bossPost = (type, saved) => {
  if (type === 'crab' && saved.includes(JOST)) return BRACK_JOST;
  if (type === 'knollo' && saved.includes(HANNE)) return [BOSS_POST.knollo[0], ...KNOLL_HANNE, BOSS_POST.knollo[1]];
  if (type === 'king' && saved.includes(ALMA)) return [...BOSS_POST.king, ...KING_ALMA];
  return BOSS_POST[type];
};
export const KNOLL_HANNE = [
  l('hero', 'Hanne ist wieder zu Hause. Sie ist dir nachgegangen, und deine Blumen haben sie festgehalten.', 'Hanne’s home again. She went down after you, and your flowers got hold of her.'),
  l('knollo', 'Hanne war hier unten? … Dann muss ich mich entschuldigen. Und zwar ohne Blumen.', 'Hanne was down here? … Then I’ve got an apology to make. Without flowers.'),
];
export const KING_ALMA = [
  l('hero', 'Oben wartet jemand auf dich. Sie heißt Alma. Sie war sieben, als sie deine Ablösung gestrichen haben.', 'There’s somebody waiting for you up there. Her name’s Alma. She was seven when they crossed out your relief.'),
  l('king', 'Sieben. Dann ist sie jetzt …', 'Seven. So now she’s…'),
  l('hero', 'Siebenundneunzig. Und sie hat sich aufgeschrieben, was sie dir sagen will. Elf Seiten.', 'Ninety-seven. And she’s written down what she wants to say to you. Eleven pages.'),
  l('king', '… Dann sitze ich lieber nicht zu lange.', '…Then I’d better not sit here too long.'),
];
/** What is said instead after the Brack fight if Jost is already free. */
export const BRACK_JOST = [
  l('crab', 'Der Panzer reißt. Ich spüre meine Hände. … Zwölf Mann. Wo sind meine zwölf Mann?', 'The shell’s cracking. I can feel my hands… Twelve men. Where are my twelve men?'),
  l('hero', 'Jost ist oben. Die anderen elf habe ich nicht mehr retten können. Es tut mir leid.', 'Jost made it out. I couldn’t save the other eleven. I’m sorry.'),
  l('crab', 'Jost? Der kam jeden Morgen zu spät. … Dann sag ihm, er soll einen Tee aufsetzen, ich komme gleich. Die Flamme liegt im Flöz, hinter mir. Nimm sie. Ich will das Ding nie wiedersehen.', 'Jost? He was late every morning… Tell him to put the kettle on, I’ll be right up. The flame’s in the seam behind me. Take it. I never want to see it again.'),
];
export const BOSS_POST = {
  ratqueen: [
    l('ratqueen', 'Kalt. Es wird kalt. Die Worte … sie gehen weg. … Gut. Sie waren schwer.', 'Cold. It is getting cold. The words… they are going… Good. They were heavy.'),
    l('ratqueen', 'Nimm sie. Nimm das Brennen mit. Ich war … eine Ratte. Ich will wieder Ratte sein.', 'Take it. Take the burning away. I was… a rat. I want to be rat again.'),
  ],
  knollo: [
    l('knollo', '… Luft. Ich kriege wieder Luft. Wie lange war ich … Nein, sag es lieber nicht. Ich sehe es dir an.', '…Air. I can breathe. How long was I… No. Don’t tell me. I can see it in your face.'),
    l('knollo', 'Die Flamme steckt da drüben zwischen den Wurzeln. Nimm sie mit, bevor ich sie wiederhaben will. Hinauf finde ich allein. Es dauert nur ein bisschen.', 'The flame’s in there, in among the roots. Take it before I start wanting it back. I can get up there on my own. It’ll take me a while, but I’ll get there.'),
  ],
  crab: [
    l('crab', 'Der Panzer reißt. Ich spüre meine Hände. … Zwölf Mann. Wo sind meine zwölf Mann?', 'The shell’s cracking. I can feel my hands… Twelve men. Where are my twelve men?'),
    l('hero', 'Der Berg hat sie behalten. Es tut mir leid.', 'The mountain kept them. I’m sorry.'),
    l('crab', '… Dann fahre ich als Letzter aus. So gehört sich das. Die Flamme liegt im Flöz, hinter mir. Nimm sie. Ich will das Ding nie wiedersehen.', '…Then I’ll go up last. That’s how it’s done. The flame’s in the seam behind me. Take it. I never want to see it again.'),
  ],
  kleckso: [
    l('kleckso', 'Die Flamme hat mir alles zurückgegeben. Sechzig Jahre unter Wasser, und ich weiß jeden Tropfen. Unter „Gedächtnis“ würde ich das nicht einordnen. Eher unter „Ertrinken“.', 'The flame gave all of it back to me. Sixty years under water, every single drop. I would not file that under “Memory”. Under “Drowning”, rather.'),
    l('hero', 'In deinem Verzeichnis fehlt ein Eintrag. Wolframs Ablösung.', 'There’s an entry missing from your register. Wolfram’s relief.'),
    l('kleckso', 'Er fehlt nicht. Es gab nie einen. Ich habe jede Nacht nachgesehen. … Nimm die Flamme mit hinauf, und das Verzeichnis auch. Die da oben sollen es ruhig lesen. Und rot werden sollen sie dabei.', 'It is not missing. It was never written. I looked every night… Take the flame up with you, and take the register. It ought to be read by someone who can still blush.'),
  ],
  king: [
    l('king', 'Hundert Jahre. Ich habe die Tage in die Wand geritzt, bis die Wand voll war. Dann in die nächste. … Na los. Mach ein Ende.', 'A hundred years. I scratched the days into the wall until the wall was full. Then I started on the next one… Go on. Get it over with.'),
    l('hero', 'Wächter Wolfram. Ich löse dich ab.', 'Watchman Wolfram. I relieve you.'),
    l('king', '… Sag das noch mal. Nein, lass. Ich habe es gehört. … Nimm die Flamme. Meine Wache ist um. Ich glaube, ich setze mich einen Moment hin.', '…Say that again. No, don’t. I heard it… Take the flame. My watch is over. I think I’ll sit down for a moment.'),
  ],
};

// One-liners of the freed flame bearers once they have made it up to the village
export const TOWN_BOSS = {
  ratqueen: [l('ratqueen', '… Kalt hier. Gut kalt. Die Alte lässt mich im Kornspeicher. Dafür: keine Ratten mehr. Nur ich.', '…Cold here. Good cold. The old one lets me have the granary. For that: no more rats. Only me.')],
  knollo: [l('knollo', 'Ich huste noch Sporen. Hedda sagt, das gibt sich. Hedda sagt viel. Die Beete mache ich trotzdem. Irgendwer muss.', 'I’m still coughing up spores. Hedda says it’ll pass. Hedda says a lot of things. I’m doing the beds anyway. Somebody has to.')],
  crab: [l('crab', 'Der halbe Panzer geht nicht mehr ab. Ich beschwere mich nicht. Nur durch die meisten Türen passe ich nicht mehr.', 'Half the shell won’t come off. Hedda says I should be grateful. I am. I just don’t fit through most doors any more.'), l('crab', 'Ich wohne erst mal hier. In Graustein weiß ich bei jedem Haus, wer fehlt.', 'I’m staying here for now. In Greystone I know who’s missing from every house.')],
  kleckso: [l('kleckso', 'Ich führe jetzt die Liste der Vermissten. Dreiundvierzig Namen. Falls du unten etwas findest, einen Ring oder ein Messer, bring es mir bitte. Die Angehörigen möchten etwas haben, das sie begraben können.', 'I keep the list of the missing now. Forty-three names. Should you find anything down there, a ring or a knife, bring it to me. People want something to bury.')],
  king: [l('king', 'Regen. Ich hatte vergessen, wie der riecht. … Geh ruhig. Ich sitze hier nur und passe auf gar nichts auf.', 'Rain. I’d forgotten what it smells like… Off you go. I’m only sitting here. For once I haven’t got anything to guard.')],
};

// The same, once all five flames are home
export const TOWN_LATE = {
  ratqueen: [l('ratqueen', 'Neues Korn. Viel. Ich passe auf. Ich esse nur, was herunterfällt. … Es fällt viel herunter.', 'New grain. Much. I guard it. I eat only what falls down… Much falls down.')],
  knollo: [l('knollo', 'Der Husten ist weg, und der erste Salat ist reif. Gestern saß eine Schnecke drauf. Ich habe sie sitzen lassen.', 'The cough’s gone and the first lettuce is ready. There was a slug on it yesterday. I let it stay.')],
  crab: [l('crab', 'Abends zünde ich Lampen an, eine für jeden, der nicht wieder heraufgekommen ist. Danach trinke ich mein Bier. In der Reihenfolge.', 'In the evenings I light lamps, one for every man who didn’t come back up. Then I have my beer. In that order.')],
  kleckso: [l('kleckso', 'Die Liste ist wieder etwas kürzer. Hinter jeden Namen, den ich streichen darf, setze ich das Datum. Es ist die schönste Arbeit, die ich je hatte.', 'The list has grown a little shorter. Beside every name I may cross out, I put the date. It is the finest work I have ever been given.')],
};
export const townBoss = (id, acts) => (acts >= 5 && TOWN_LATE[id]) || TOWN_BOSS[id];

// Collectible lost pages, five per act (see PAGE_SPOTS in data.js)
export const PAGES = [
  { t: { de: 'Die Große Laterne', en: 'The Great Lantern' }, de: 'Aus der Dorfchronik: Als die ersten Siedler den Brunnen gruben, stießen sie auf etwas, das sie besser hätten schlafen lassen. Zuschütten ließ sich das Loch nicht mehr. Also bauten sie eine Laterne daneben und entzündeten darin fünf Flammen. Seitdem heißt der Ort Laternenau.', en: 'From the village chronicle: when the first settlers dug the well, they struck something that should have been left asleep. The hole could not be filled in, so they built a lantern beside it and lit five flames. The place has been called Lanternbrook ever since.' },
  { t: { de: 'Aushang am Dorfplatz', en: 'Notice on the Square' }, de: 'Alle Keller sind ab sofort zu verriegeln. Wer nachts Kratzen hört, macht nicht auf. Wer Glut durch die Luft treiben sieht, hält Abstand, denn sie sucht sich etwas zum Brennen. Vermisste bitte bei Hedda melden.', en: 'All cellars are to be barred from now on. If you hear scratching at night, do not open the door. If you see embers drifting through the air, keep away: they are looking for something to burn. Report missing persons to Hedda.' },
  { t: { de: "Heddas Liste", en: "Hedda’s List" }, de: "Vermisst, seit die Flammen weg sind: der Müller. Die beiden Jungen vom Fährmann. Knoll, der Gärtner. Steiger Brack mit zwölf Mann. Ich schreibe die Namen auf, damit ich sie nachts nicht dauernd durchgehen muss. Heute kamen wieder zwei dazu.", en: "Missing since the flames disappeared: the miller. The ferryman’s two boys. Knoll, the gardener. Foreman Brack and twelve men. I’m writing the names down so I don’t have to keep them in my head. Two more were added today." },
  { t: { de: "Was im Keller frisst", en: "What Feeds in the Cellar" }, de: "Jagdnotiz der Wacht: Die Gruftfresser waren einmal Leute von hier, man erkennt es an den Stiefeln. Sie graben die Toten aus, weil in denen noch ein wenig Wärme steckt. Nicht ansprechen. Sie antworten.", en: "Hunting note of the Watch: the crypt ghouls used to be people from here. You can tell by their boots. They dig up the dead for the warmth that is still in them. Do not talk to them. They answer." },
  { t: { de: 'Zettel des Müllers', en: "The Miller’s Note" }, de: 'Das Korn lassen die Ratten neuerdings liegen. Sie holen Stoff, Stroh und Haare und schleppen alles nach unten. Da will es wohl jemand warm haben. Ich sehe morgen mal nach.', en: 'The rats have stopped taking the grain. Now it’s cloth, straw, hair, anything that keeps you warm. They carry it down below. Something down there doesn’t want to be cold. I’ll go and have a look tomorrow.' },
  { t: { de: 'Knolls Gartenbuch', en: "Knoll’s Garden Book" }, de: 'Erster Tag: Oben sind die Beete tot, aber hier unten schimmelt es prächtig. Vierter Tag: Man kann den Pilzen beim Wachsen zusehen. Neunter Tag: Habe Moos am Handgelenk. Geht nicht ab. Stört mich aber auch nicht mehr.', en: 'Day one: the beds up top are dead, but the mould down here is doing splendidly. Day four: you can watch the mushrooms grow. Day nine: there is moss on my wrist. It won’t come off. I’ve stopped minding.' },
  { t: { de: 'Die Laternenwacht', en: 'The Lantern Watch' }, de: 'Dienstordnung: Sieben Leute halten Wache an der Laterne. Geschworen wird auf die Flammen. Solange in der Laterne noch Glut ist, steht ein Gefallener der Wacht wieder auf. Ein Einspruch dagegen ist nicht vorgesehen.', en: 'Standing orders: seven keep watch at the lantern. Those who join swear on the flames, and the flames do not forget it. As long as there is an ember in the lantern, any member of the Watch who falls will get up again. They are not asked first.' },
  { t: { de: "Sporenwarnung", en: "Spore Warning" }, de: "An die Wand gepinselt: Tuch vor den Mund! Nicht einschlafen! Wer hier unten einschläft, wacht mit Wurzeln auf. Wer anfängt zu husten, kehrt sofort um. Wer wieder aufhört, braucht nicht mehr umzukehren.", en: "Painted on the wall: cloth over your mouth. Don’t fall asleep. People who sleep down here wake up with roots. If you start coughing, turn back. If you’ve stopped coughing, it’s too late." },
  { t: { de: "Brief an Knoll", en: "Letter to Knoll" }, de: "Knoll, komm rauf. Vergiss die Beete. Deine Schwester hat drei Wochen lang jeden Abend eine Lampe ins Fenster gestellt. Seit gestern ist das Fenster dunkel. Komm rauf, solange du die Treppe noch findest.", en: "Knoll, come back up. Nobody cares about the beds. Your sister put a lamp in the window every evening for three weeks. Last night she didn’t. Come up while you can still find the stairs." },
  { t: { de: 'Was die Flammen geben', en: 'What the Flames Give' }, de: 'Aus Heddas Aufzeichnungen: Von der Herdflamme kommt die Wärme, von der Saatflamme das Wachstum. Die Schmiedeflamme macht das Eisen hart, die Gedenkflamme bewahrt die Erinnerung, und die Wachflamme hält einen wach. In der Laterne gleichen sie sich aus. Draußen findet keine von ihnen ein Ende.', en: "From Hedda’s notes: the Hearth Flame gives warmth, the Seed Flame growth, the Forge Flame hard iron, the Memory Flame memory and the Watch Flame the strength to stay awake. In the lantern they keep each other in balance. Outside it, they don’t know when to stop." },
  { t: { de: 'Schichtbuch, letzter Eintrag', en: 'Shift Log, Last Entry' }, de: 'Steiger Brack: Alle Lampen sind im selben Moment ausgegangen. Im Flöz glüht etwas Rotes. Der Kristall knackt, als würde er wachsen. Hier fährt keiner aus, bevor ich weiß, was das ist.', en: 'Foreman Brack: all the lamps went out at the same moment. There is something red glowing in the seam. The crystal is creaking as if it were growing. Nobody goes up until I know what this is.' },
  { t: { de: 'Die Knochen der Alten', en: 'The Bones of the Old Guard' }, de: 'Eine Knochenruferin weckt keine Fremden. Unter Laternenau liegen die Wächter von früher, und deren Schwur gilt für manche auch nach dem Tod noch. Wenn man sie ruft, stehen sie auf. Beschwert hat sich bisher keiner.', en: 'A Bonecaller does not wake strangers. Under Lanternbrook lie the watchmen of old, and they swore the oath. Some of them still consider themselves on duty. They get up when called. None of them has complained so far.' },
  { t: { de: "Lohnliste", en: "Payroll" }, de: "Lohnliste der Scherbenmine, letzte Woche: zwölf Namen, zwölf Kreuze. Daneben in Bracks Schrift: Ausgezahlt wird, wenn alle wieder oben sind. Ohne meine Leute fahre ich nicht aus.", en: "Payroll of the Shard Mines, last week: twelve names, twelve crosses. Next to them, in Brack’s handwriting: wages will be paid once everyone is back up top. I’m not leaving without my men." },
  { t: { de: "Vom Kristall", en: "On the Crystal" }, de: "Aus Heddas Aufzeichnungen: Der Kristall wächst nur dort, wo die Schmiedeflamme zu lange gebrannt hat. Erst wird das Werkzeug hart, dann die Hand, die es hält. Es soll nicht wehtun, sagen die, die noch reden können.", en: "From Hedda’s notes: the crystal only grows where the Forge Flame has burned too long. It turns soft things hard, first the tool and then the hand holding it. It isn’t supposed to hurt. At least that’s what the ones who can still talk say." },
  { t: { de: 'In die Stollenwand geritzt', en: 'Scratched into the Tunnel Wall' }, de: 'Jost ist stehen geblieben, mitten im Gehen. Ich habe ihn angefasst. Er ist kalt und hart, und er glitzert. Brack sagt, wir sollen weiterarbeiten. Brack glitzert auch schon.', en: 'Jost has stopped moving. Just like that. I touched him. He’s cold and hard, and he glitters. Brack says we’re to keep working. Brack is starting to glitter too.' },
  { t: { de: 'Das Archiv der Nachtwache', en: 'The Archive of the Night Watch' }, de: 'Aus dem Findbuch: Hier liegen die Wachbücher der Nachtwache. Jeder Wächter dient zehn Jahre am Tor über dem Dunkel und wird dann abgelöst. Vierzehn Bücher sind es, und alle enden mit denselben Worten: „Ich löse dich ab.“ Das Fach für das fünfzehnte ist leer.', en: 'From the archive catalogue: here are kept the watch books of the Night Watch. Each watchman serves ten years at the gate above the Dark and is then relieved. There are fourteen books, and all of them close with the same words: “I relieve you.” The shelf space for the fifteenth is empty.' },
  { t: { de: 'Fuchs und Bär', en: 'The Beast in the Shifter' }, de: 'Ein Gestaltwandler denkt sich seine Tiere nicht aus, er hat sie in sich. Den Fuchs, wenn es schnell gehen muss. Und für alles andere den schwarz-weißen Bären aus den Bambuswäldern im Osten: vier Zentner schwer, mit einem Biss, der Knochen bricht. Wer ihn niedlich fand, hat es nur einmal gesagt.', en: 'Shapeshifters do not make up their beasts. They carry them around inside. The fox is for when speed matters. For everything else there is the black-and-white bear from the bamboo forests of the east: four hundred pounds, with a bite that breaks bone. People have called it cute. Once.' },
  { t: { de: "Ausleihzettel", en: "Lending Slip" }, de: "Entliehen: Wachbuch des vierzehnten Nachtwächters. Entleiher: unleserlich. Rückgabe: seit sechzig Jahren überfällig. Vermerk des Archivars: Wer das Buch gelesen hat, weiß, dass dort unten noch einer steht. Zurückgebracht hat er es nicht. Gemeldet hat er es auch nicht.", en: "On loan: watch book of the fourteenth night watchman. Borrower: illegible. Due back: sixty years ago. Archivist’s note: whoever has this book knows that someone is still standing guard down there. He never brought it back, and he never told anyone either." },
  { t: { de: "Die gestrichene Zeile", en: "The Crossed-Out Line" }, de: "Aus dem Haushaltsbuch von Laternenau, vor neunzig Jahren: Posten „Ablösung Nachtwache, Proviant und Lampenöl für zehn Jahre“, durchgestrichen. Darunter in anderer Tinte: Nicht nötig. Dort unten ist seit Jahren Ruhe.", en: "From the village accounts, ninety years ago: “Relief of the Night Watch, provisions and lamp oil for ten years”. Crossed out. Below it, in different ink: not needed. It has been quiet down there for years." },
  { t: { de: 'Corvins letzte Seite', en: "Corvin’s Last Page" }, de: 'Das Wasser steht mir bis zur Brust und ist schwarz von der Tinte. Ich könnte noch gehen. Aber dann weiß bald niemand mehr, dass Wolfram dort unten steht. Einer muss es aufschreiben. Diese Seite mache ich noch fertig.', en: 'The water is up to my chest and black with ink. I could leave. But then nobody would know that Wolfram is still standing down there. Somebody has to put it in writing. I shall just finish this page.' },
  { t: { de: 'Wachbuch, Jahr 10', en: 'Watch Book, Year 10' }, de: 'Wolfram: Heute ist der Tag. Ich habe das Tor gefegt und die Lampe geputzt, damit der Neue alles ordentlich vorfindet. Gekommen ist niemand. Sicher hat der Winter sie aufgehalten. Dann eben morgen.', en: 'Wolfram: today is the day. I’ve swept the gate and cleaned the lamp so that everything is in order for the next one. Nobody came. The winter must have held them up. Tomorrow, then.' },
  { t: { de: "Wachbuch, Jahr 23", en: "Watch Book, Year 23" }, de: "Ich habe die Stufen nach oben gezählt. Vierhundertzwölf. Ich könnte einfach gehen. Aber wer geschworen hat, bleibt, bis er die Worte hört. Heute habe ich sie mir selbst vorgesagt. Das zählt nicht.", en: "I’ve counted the steps to the top. Four hundred and twelve. I could climb them. But if you’ve sworn the oath, you stay until you hear the words. Today I tried saying them to myself. It doesn’t count." },
  { t: { de: 'Wachbuch, Jahr 41', en: 'Watch Book, Year 41' }, de: 'Außer den Tagen zähle ich jetzt auch die Geräusche hinter dem Tor. Es redet jetzt mit mir und kennt meinen Namen. Oben kennt ihn wohl keiner mehr. Ich höre nicht hin. Meistens.', en: 'Besides the days, I now count the noises behind the gate. It talks to me these days. It knows my name. I doubt anyone up there does any more. I don’t listen. Mostly.' },
  { t: { de: "Wachbuch, Jahr 77", en: "Watch Book, Year 77" }, de: "Die Lampe brennt ohne Öl. Ich esse nicht mehr und werde trotzdem nicht dünner. Geschlafen habe ich seit siebenundsiebzig Jahren nicht, dafür sorgt die Wachflamme. Jede Nacht fragt es mich, ob ich müde bin.", en: "The lamp burns without oil. I don’t eat any more, and I don’t get any thinner. The Watch Flame does its job: I don’t sleep. I haven’t slept in seventy-seven years. Every night the thing behind the gate asks me if I’m tired." },
  { t: { de: 'Wachbuch, letzte Seite', en: 'Watch Book, Last Page' }, de: 'Es sagt, mit allen fünf Flammen könnte ich es ausbrennen, bis auf den Grund. Dann wäre endlich Schluss. Ich weiß, dass es lügt. Aber ich bin so müde, und in hundert Jahren hat sonst niemand mit mir gesprochen. Ich gehe hinauf.', en: 'It says I could burn it out with all five flames, right down to the bottom. Then it would be over. I know it’s lying. But I’m so tired, and nobody else has spoken to me in a hundred years. I’m going up.' },
];

export const WORLD = [
  { t: { de: 'Graustein', en: 'Greystone' }, de: 'Bergmannsdorf am Fuß des Frostpasses. Seit die Laterne aus ist, reißt auch hier der Boden auf. Die Leute arbeiten hart, reden wenig und würfeln schlecht. Hauptfrau Brakka führt Buch darüber, wer hinabgeht und wer zurückkommt.', en: 'A mining village at the foot of the Frost Pass. Since the lantern went out, the ground has been cracking open here too. People work hard, don’t talk much and play dice badly. Captain Brakka keeps the lists: who goes down, who goes with them and who comes back.' },
  { t: { de: 'Das Land darüber', en: 'The Land Above' }, de: 'Zu jeder Tiefe führt ein eigener Weg. Von Laternenau aus geht es zu den Feldern, die niemand mehr bestellt, in den Pilzwald, den es voriges Jahr noch nicht gab, und hinunter ans Ufer. In Graustein beginnen die Straße zu den Minen und der Frostpass. Den Eingang in die Tiefe muss man sich dort jedes Mal neu suchen.', en: 'Each depth has its own way in. From Lanternbrook you can reach the fields nobody farms any more, the Fungal Woods, which weren’t there last year, and the shore. The road to the mines and the Frost Pass both start in Greystone. Once you’re out there, you have to find the entrance yourself. It’s never where it was last time.' },
  { t: { de: 'Laternenau', en: 'Lanternbrook' }, de: 'Ein Dorf rund um ein Loch, das sich nicht zuschütten ließ. Hier leben Hedda, die Laternenwärterin, und Krimm, der Händler. Und viele von denen, die du befreist, stehen irgendwann wieder am Dorfplatz.', en: 'A village around a hole that couldn’t be filled in. This is where you’ll find Hedda the lantern keeper and Krimm the trader. Many of the people you free from the Dark make their way back here.' },
  { t: { de: 'Das Glimmerdeep', en: 'The Glimmerdeep' }, de: 'Unter dem Land liegen fünf Tiefen: die Fäulniskeller, die Sporengrotte, die Scherbenminen, das Versunkene Archiv und die Wachtfeste. Der Name kommt vom Kristall, der im Fels glitzert. Die Gänge verschieben sich, sobald keiner hinsieht. Karten lohnen sich also nicht.', en: 'Five depths lie beneath the land: the Rot Cellars, the Spore Grotto, the Shard Mines, the Sunken Archive and the Watch Keep. The Glimmerdeep is named after the crystal that glitters in the rock. The tunnels shift whenever nobody is looking, so don’t bother with a map.' },
  { t: { de: 'Tod und Schwur', en: 'Death and the Oath' }, de: 'Was das Dunkel verdorben hat, kannst du nicht mehr retten, nur noch erschlagen. Bei den Flammenträgern ist das anders: Schlägst du ihnen die Flamme heraus, kommt wieder zum Vorschein, wer sie vorher waren. Fällst du selbst, holt dich die Glut der Laterne an den Anfang der Ebene zurück, und du bist wütender als vorher.', en: 'There is no saving what the Dark has spoiled. All you can do is kill it. The flame bearers are different: knock the flame out of them and you get back whoever they used to be. If you fall yourself, the lantern’s ember brings you back to the start of the floor. You come back angrier.' },
];
