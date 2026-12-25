// Glimmerdeep – the small stories: cutscenes, village tales, campfire talk, things the village builds. Pure data, testable in Node.
const l = (who, de, en) => ({ who, de, en });
const p = (scene, de, en, o = {}) => ({ scene, de, en, ...o });

// ------------------------------------------------------------------ cutscenes (scene names are painted in scenes.js)
export const INTRO = [
  p('village', 'Unter dem Dorf Laternenau liegt das Glimmerdeep. Dort unten schläft etwas, sagen die Alten. Was es ist, sagen sie nicht.', 'The village of Lanternbrook sits on top of the Glimmerdeep. The old folk say there’s something asleep down there. Nobody asks what.'),
  p('lantern', 'Mitten im Dorf steht die Große Laterne. Darin brennen fünf Flammen, seit es das Dorf gibt. Solange sie brennen, wacht das Dunkel nicht auf.', 'The Great Lantern stands in the middle of the village. Its five flames are as old as the village itself. As long as they burn, the Dark stays asleep.'),
  p('theft', 'Vor einem Monat kam nachts etwas aus dem Brunnen. Am Morgen stand die Laterne offen, und die Flammen waren fort. Nur ein Rest Glut lag noch darin.', 'One night a month ago, something came out of the well. In the morning the lantern stood open and empty, apart from one last ember.'),
  p('dark', 'Seitdem steigt das Dunkel herauf. Erst verdarb das Korn, dann kamen die Ratten, und inzwischen verschwinden Leute. Auf den Feldern wachsen nur noch Rüben. Denen ist alles egal.', 'The Dark has been rising ever since. First the grain spoiled. Then came the rats. Then people started to go missing. The turnips are fine. The turnips are always fine.'),
  p('oath', 'Du gehörst zur Laternenwacht und hast auf die Flammen geschworen. Bisher musstest du dafür vor allem Dochte schneiden und Glas putzen.', 'You belong to the Lantern Watch. You swore an oath on the flames. So far that has meant trimming wicks and polishing glass. That changes today.'),
  p('well', '„Jemand muss hinunter“, sagt Hedda, die Laternenwärterin, und sieht dich dabei ziemlich lange an. „Nimm eine Jacke mit. Unten zieht es.“', '“Someone has to go down there,” says Hedda, the lantern keeper. She looks at you for quite a while. “Take a jacket. There’s a draught.”'),
];
/** Played once when a flame comes home; index = flames brought back - 1. */
export const HOMECOMING = [
  [
    p('home', 'Die Herdflamme brennt wieder. In jedem Haus steht heute ein Topf auf dem Herd. Meistens sind Rüben drin, aber sie sind warm, und niemand beschwert sich.', 'The Hearth Flame is burning again. Every house has a pot on the stove tonight. It’s mostly turnips. Nobody complains.', { lights: 1 }),
    p('granary', 'Die Aasmutter ist dir mit etwas Abstand gefolgt. Hedda hält ihr die Tür zum Kornspeicher auf. Alle starren. Dann sagt ein Kind: „Die ist aber groß.“', 'The Carrion Mother has followed you home, keeping her distance. Hedda holds the granary door open for her. Nobody says a word. Then a child says, “She’s really big.”', { lights: 1 }),
  ],
  [
    p('garden', 'Am Morgen steht Knoll im Beet und starrt auf den Boden. Nach einer Stunde kommt Hedda nachsehen. Nach zwei Stunden steht das halbe Dorf daneben.', 'In the morning Knoll is standing in the vegetable patch, staring at the ground. After an hour Hedda comes to see if he’s all right. After two, half the village is there.', { lights: 2 }),
    p('garden', 'Es ist ein einzelner grüner Halm. Krimm bietet drei Goldstücke dafür und wird nach Hause geschickt.', 'It’s a single green shoot. Krimm offers three gold for it. He gets sent home.', { lights: 2, close: 1 }),
  ],
  [
    p('home', 'In der Schmiede wird wieder gehämmert, die ganze Nacht. Früher hätte sich längst jemand beschwert. Heute liegen alle wach und freuen sich darüber.', 'The hammer is ringing in the smithy again, all night long. People used to complain about that. Tonight they lie awake and listen.', { lights: 3 }),
    p('tavern', 'Brack möchte im Gasthaus ein Bier trinken, passt aber nicht durch die Tür. Einen Moment lang weiß keiner, wohin mit dem Blick. Dann tragen sie die Tische nach draußen.', 'Brack wants a beer at the inn and doesn’t fit through the door. There’s an awkward silence. Then they carry the tables outside.', { lights: 3 }),
  ],
  [
    p('names', 'Am Abend fallen den Leuten die Namen wieder ein. Erst einer, dann noch einer, dann alle durcheinander. Sie rufen sie aus den Fenstern, damit jemand mitschreibt.', 'That evening people start to remember names. First one, then another, then all of them at once. They shout them out of the windows so they won’t get lost again.', { lights: 4 }),
    p('names', 'Corvin schreibt mit, bis ihm die Tinte ausgeht. Den Rest schreibt er mit Rübensaft, deshalb ist die Liste rosa. Sie hängt bis heute am Brunnen.', 'Corvin takes them down until he runs out of ink. He does the rest in turnip juice. The list is pink. It still hangs by the well.', { lights: 4, close: 1 }),
  ],
];
/** The ending changes with who you brought home. */
export function ending(P) {
  const out = [
    p('steps', 'Wolfram legt dir die Wachflamme in die Hände. Dann setzt er sich auf die Stufen der Feste und macht die Augen zu, zum ersten Mal seit hundert Jahren.', 'Wolfram puts the Watch Flame in your hands. Then he sits down on the steps of the keep and closes his eyes. He hasn’t done that in a hundred years.'),
    p('climb', 'Bis nach oben sind es vierhundertzwölf Stufen. Du trägst die Flamme, und den Wächter trägst du auch. Er wiegt fast nichts.', 'You carry the flame up all four hundred and twelve steps. You carry the watchman too. He weighs next to nothing.'),
    p('dawn', 'In der Großen Laterne brennen wieder fünf Flammen, und im Brunnen ist es still geworden. In dieser Nacht lassen die Leute zum ersten Mal wieder die Fensterläden offen.', 'All five flames are burning in the Great Lantern again. The well goes quiet. That night, people leave their shutters open for the first time since the theft.'),
    p('feast', 'Die Tische stehen immer noch draußen. Es gibt Fisch und Käse und natürlich Rüben. Jemand hat ihnen Gesichter geschnitzt.', 'The tables are still outside. There’s fish and there’s cheese. There are also turnips. Somebody has carved faces into them.'),
  ];
  const n = (P.saved || []).length, own = P.owned || [];
  if (n >= 10) out.push(p('feast', 'Am Tisch sitzen zehn Leute, mit denen keiner mehr gerechnet hat. Alma sitzt neben Wolfram. Die beiden haben neunzig Jahre nachzuholen und fangen mit dem Wetter an.', 'Ten chairs are taken that nobody expected to need again. Alma sits next to Wolfram. They have ninety years to catch up on, so they start with the weather.'));
  else if (n) out.push(p('feast', `Gerettet und mit am Tisch: ${n}. Für die anderen hat Hedda Stühle hingestellt. Die bleiben heute leer, und niemand räumt sie weg.`, `Rescued and at the table: ${n}. There are empty chairs for the others. Hedda won’t let anyone put them away.`));
  if ((P.qd || []).includes('hens')) out.push(p('feast', 'Keks liegt unter dem Tisch und schaut unschuldig. Es fehlen drei Fische.', 'Biscuit is lying under the table, looking innocent. Three fish are missing.'));
  if (own.includes('tovin')) out.push(p('fireworks', 'Um Mitternacht zündet Tovin das größte Feuerwerk, das Laternenau je gesehen hat. Den Schuppen hatte er vorher gewarnt. Genützt hat es nichts.', 'At midnight Tovin sets off the biggest fireworks Lanternbrook has ever seen. He did warn the shed. It didn’t help.'));
  out.push(
    p('oath', '„Ich habe die Ablösung ins Wachbuch geschrieben“, sagt Hedda. „Alle zehn Jahre, und diesmal mit Namen, damit sich keiner herausreden kann. Deiner steht ganz oben. Tut mir leid. Du standest gerade da.“', '“I’ve put the relief in the watch book,” says Hedda. “Every ten years. With names this time, so nobody can forget. The first name is yours. Sorry. You happened to be standing there.”', { lights: 5 }),
    p('watch', 'ENDE … fürs Erste. Unter der Feste geht es weiter hinab, und niemand weiß, wie tief. Das Dunkel schläft, aber es träumt, und jemand muss Wache halten. Das bist jetzt du. Eine Jacke hast du ja.', 'THE END… for now. Below the keep it goes further down, and nobody knows how far. The Dark is asleep, but it’s dreaming, and someone has to keep watch. That’s you now. At least you brought a jacket.'),
  );
  return out;
}

// ------------------------------------------------------------------ village tales: a ✦ over somebody's head means they have something to tell
const has = (i) => (P) => P.saved.includes(i);
export const TALES = [
  { id: 'blanket', npc: 'v0', when: (P) => P.acts >= 1, lines: [
    l('v0', 'Die Decke ist wieder da. Eine Ratte hat sie mir vor die Tür gelegt. Gefaltet!', 'The blanket’s back. A rat left it on my doorstep. Folded.'), l('hero', 'Gefaltet?', 'Folded?'),
    l('v0', 'Kante auf Kante. So ordentlich kriege ich das nie hin. Erzähl das bloß keinem.', 'Corner to corner. Neater than I do it. Nobody must ever find out.')] },
  { id: 'rat87', npc: 'v1', when: (P) => P.acts >= 1, lines: [
    l('v1', 'Ich habe eine von den Ratten behalten. Nummer siebenundachtzig.', 'I kept one of the rats. Number eighty-seven.'), l('hero', 'Woher weißt du, dass es die siebenundachtzig ist?', 'How do you know it’s number eighty-seven?'),
    l('v1', 'Sie hat mir zugehört, als ich beim Zählen geweint habe. Die anderen haben nur geguckt.', 'I was crying while I counted, and she listened. The others just stared.')] },
  { id: 'frauratte', npc: 'ratqueen', when: (P) => P.acts >= 2, lines: [
    l('ratqueen', 'Ein Kind kommt. Jeden Abend. Stellt Käse hin. Rennt weg. Gestern: rennt nicht weg.', 'A child comes. Every evening. Puts down cheese. Runs away. Yesterday, does not run away.'), l('hero', 'Was hat es gesagt?', 'What did it say?'),
    l('ratqueen', '„Gute Nacht, Frau Ratte.“ … Frau Ratte. Das bin ich.', '“Good night, Mrs Rat.” … Mrs Rat. That is me.')] },
  { id: 'boat', npc: 'v4', when: has(2), lines: [
    l('v4', 'Till und ich haben ein Boot gebaut. Es heißt „Richtige Richtung“.', 'Till and I built a boat. It’s called the “Right Way”.'), l('hero', 'Und? Schwimmt es?', 'Does it float?'),
    l('v4', 'Es ist gesunken. Aber genau da, wo wir hinwollten.', 'It sank. But it sank exactly where we were going.')] },
  { id: 'knock', npc: 'v3', when: (P) => P.acts >= 2, lines: [
    l('v3', 'Knoll bringt mir wieder Blumen. Er klopft jetzt vorher an und hält sie hoch, damit ich sehe, dass sie sich nicht bewegen.', 'Knoll’s bringing me flowers again. He knocks first now, and holds them up so I can see they’re not moving.'),
    l('v3', 'Gestern saß eine Biene drin, da haben wir beide geschrien. Und dann mussten wir so lachen, dass die Nachbarn nachsehen kamen.', 'There was a bee on them yesterday. We both screamed. Then we laughed. We hadn’t done that in ages.')] },
  { id: 'daisy', npc: 'knollo', when: (P) => P.acts >= 3, lines: [
    l('knollo', 'Schau mal, ein Gänseblümchen. Ich habe „Guten Morgen“ zu ihm gesagt.', 'There. A daisy. I said “good morning” to it.'), l('hero', 'Und?', 'And?'),
    l('knollo', 'Keine Antwort. Du glaubst nicht, wie froh ich war.', 'It didn’t answer. Best morning I’ve had in ages.')] },
  { id: 'shoes', npc: 'krims', when: (P) => P.acts >= 1 && P.flags.krims, lines: [
    l('hero', 'Man sagt, du hast dem Mädchen vom Brunnen Schuhe geschenkt.', 'They say you gave the girl by the well a pair of shoes.'), l('krims', 'Verliehen.', 'Lent.'), l('hero', 'Für wie lange?', 'For how long?'),
    l('krims', 'Sechzig Jahre. Und wenn du das weitererzählst, kosten Heiltränke für dich das Doppelte.', 'Sixty years. And if you tell anyone, healing potions cost double.')] },
  { id: 'sister', npc: 'krims', when: (P) => P.acts >= 3 && P.flags.t_shoes, lines: [
    l('krims', 'Du warst in Graustein? Dann kennst du Mara, meine Schwester. Wir reden nicht miteinander. Wir schicken uns Rechnungen.', 'You’ve been to Greystone? Then you’ve met Mara. My sister. We don’t talk. We send each other invoices.'),
    l('krims', 'Auf der letzten stand: „Ein Geburtstagsgruß, dreißig Jahre überfällig. Zahlbar sofort.“ … Ich habe bezahlt. Mit Zinsen.', 'The last one said: “One birthday greeting, thirty years overdue. Payable immediately.” … I paid. With interest.')] },
  { id: 'invoice', npc: 'mara', when: (P) => P.flags.t_sister, lines: [
    l('mara', 'Mein Bruder hat bezahlt. Ein Kuchen lag auch dabei, hart wie Stein.', 'My brother paid. He put a cake in with it. Hard as a rock.'), l('hero', 'Hast du ihn gegessen?', 'Did you eat it?'),
    l('mara', 'Bis auf den letzten Krümel. Dann habe ich ihm eine Quittung geschickt. Hinten steht drauf, dass er am Sonntag vorbeikommen soll. Kostenlos.', 'Every crumb. I sent him a receipt. And told him to come round on Sunday. Free of charge.')] },
  { id: 'hen', npc: 'oma', when: (P) => P.acts >= 1 && P.qd.includes('hens'), lines: [
    l('oma', 'Eins von den Hühnern sitzt jede Nacht auf der Laterne. Es legt nicht und schläft nicht. Es schaut die ganze Zeit bloß zum Brunnen.', 'One of the hens spends every night on top of the lantern. It doesn’t lay, it doesn’t sleep, it just watches the well.'), l('hero', 'Es hält Wache?', 'So it’s keeping watch?'),
    l('oma', 'Sieht ganz so aus. Ich habe es ins Wachbuch eingetragen. Dienstgrad: Huhn.', 'I’ve put it in the watch book. Rank: hen.')] },
  { id: 'scarf', npc: 'oma', when: (P) => P.acts >= 3, lines: [
    l('hero', 'Was strickst du da?', 'What are you knitting?'), l('oma', 'Einen Schal. Oder einen Strumpf. Kommt darauf an, wann du zurück bist.', 'A scarf. Or a sock. Depends when you get back.'),
    l('oma', 'Komm nicht zu früh, sonst wird es ein Topflappen. Aber komm.', 'Don’t be too quick or it’ll be a pot holder. But do come back.')] },
  { id: 'blanket5', npc: 'oma', when: (P) => P.acts >= 5 && P.flags.t_scarf, lines: [
    l('oma', 'Fertig. Es ist doch eine Decke geworden. Fünf Farben, für jede Flamme eine.', 'Finished. It turned into a blanket. Five colours, one for each flame.'), l('hero', 'Für wen ist die?', 'Who’s it for?'),
    l('oma', 'Für den, der nach dir Wache hält. Bis dahin gehört sie dir. Na los, leg sie um, du frierst doch.', 'Whoever keeps watch after you. Until then, you. Put it on, you’re freezing. Don’t argue.')] },
  { id: 'door', npc: 'crab', when: (P) => P.acts >= 4, lines: [
    l('crab', 'Die haben im Gasthaus die Tür breiter gemacht. Gesagt hat mir das keiner. Ich komme hin und passe auf einmal durch.', 'They’ve made the inn door wider. Nobody said a word about it. I turn up, and it’s just wider.'), l('hero', 'Und was hast du gesagt?', 'What did you do?'),
    l('crab', 'Nichts. Ich hatte was im Auge. In beiden. Die anderen komischerweise auch.', 'Had something in my eye. Both eyes. So did everyone else in there.')] },
  { id: 'overdue', npc: 'kleckso', when: (P) => P.acts >= 5, lines: [
    l('kleckso', 'Gestern hat ein Mädchen ein Buch ausgeliehen. Das erste seit sechzig Jahren.', 'Yesterday a girl borrowed a book. The first in sixty years.'), l('hero', 'Welches?', 'Which one?'),
    l('kleckso', '„Fische, die es gibt.“ Am Montag bringt sie es zurück. Ich freue mich seit gestern auf den Montag. Das ist mir noch nie passiert.', '“Fish That Exist”. She will return it on Monday. I have been looking forward to Monday ever since. It is most agreeable to wait for something that will actually arrive.')] },
  { id: 'apple', npc: 'king', when: (P) => P.acts >= 5, lines: [
    l('king', 'Ein Junge hat gefragt, ob hundert Jahre lang sind. Ich habe gesagt: Die ersten neunzig gehen.', 'A boy asked me if a hundred years is a long time. I said the first ninety are all right.'),
    l('king', 'Dann hat er mir die Hälfte von seinem Apfel gegeben. … Ich hatte ganz vergessen, dass es Äpfel gibt.', 'Then he gave me half his apple… I’d forgotten there were apples.')] },
  { id: 'list', npc: 'brakka', when: (P) => P.acts >= 2 && P.flags.brakka && P.owned.length > 0, lines: [
    l('brakka', 'Ich führe zwei Spalten: wer hinuntergeht und wer wiederkommt. Die zweite war bisher immer kürzer.', 'I’ve got two columns: who goes down and who comes back. The second one was always shorter.'),
    l('brakka', 'Seit du da bist, sind sie gleich lang. Das sieht viel ordentlicher aus. Sorg bitte dafür, dass es so bleibt.', 'Since you turned up they’ve been the same length. Don’t mess up my list.')] },
  { id: 'oswin', npc: 'wirt', when: (P) => P.qd.includes('pig'), lines: [
    l('wirt', 'Nachdem ich gegen dich verloren hatte, haben sich drei Leute zu mir an den Tisch gesetzt. Das ist seit elf Jahren nicht vorgekommen.', 'After I lost, three people sat down at my table. That hasn’t happened in eleven years.'), l('hero', 'Und?', 'And?'),
    l('wirt', 'Ich habe sie alle geschlagen, und morgen wollen sie trotzdem wiederkommen. Verstehst du das? Ich nicht. Aber ich habe schon mal Bier kalt gestellt.', 'I beat them. They’re coming back tomorrow. I don’t understand it. It’s wonderful.')] },
  { id: 'hum', npc: 'v5', when: (P) => P.acts >= 3, lines: [
    l('v5', 'Der Stein da unten hat gesummt, immer dieselbe Melodie. Jetzt summe ich sie beim Zwiebelschneiden.', 'The stone down there used to hum. Always the same tune. Now I hum it when I’m chopping onions.'),
    l('v5', 'Neulich kam Brack vorbei und hat mitgesummt, die zweite Stimme. Wir haben uns kurz angeschaut. Dann hat er sich ein Messer genommen und mitgeschnitten.', 'Brack came by the other day and joined in. He did the harmony. We looked at each other, and then we got on with the onions.')] },
  { id: 'footnote', npc: 'v6', when: (P) => P.acts >= 4, lines: [
    l('v6', 'Archivar Corvin hat mir geschrieben. Zwei Seiten, davon anderthalb Fußnoten.', 'Archivist Corvin has written to me. Two pages. One and a half of them are footnotes.'), l('hero', 'Ein Liebesbrief?', 'A love letter?'),
    l('v6', 'Laut Fußnote vier: „möglicherweise“.', 'According to footnote four: “possibly”.')] },
  { id: 'socks', npc: 'v7', when: (P) => P.acts >= 5, lines: [
    l('v7', 'Wolfram hat seinen Brief endlich. Er hat ihn dreimal gelesen und mir gleich einen neuen mitgegeben: „An den, der nach mir Wache hält.“ Das bist dann wohl du.', 'Wolfram’s got his letter at last. He read it three times and gave me a new one to deliver: “To whoever keeps watch after me.” I suppose that’s you.'),
    l('hero', '„Nimm warme Socken mit. Und jemanden zum Reden. Der ist wichtiger als die Socken. W.“', '“Bring warm socks. And bring someone to talk to. That most of all. W.”')] },
  { id: 'sheep', npc: 'v8', when: () => true, lines: [
    l('v8', 'Das Schaf ist mir nachgelaufen, den ganzen Weg. Es steht jetzt hinter dem Haus.', 'The sheep followed me. All the way home. It’s behind the house now.'), l('hero', 'Und was macht es da?', 'What’s it doing there?'),
    l('v8', 'Streng gucken. Ich habe es Hedda genannt. Sag ihr das bloß nicht.', 'Looking stern. I’ve named it Hedda. Don’t tell her.')] },
  { id: 'spring', npc: 'v9', when: (P) => P.acts >= 5, lines: [
    l('v9', 'Abends nimmt mich der Fuhrmann mit nach Laternenau. Ich erzähle Wolfram, was er verpasst hat. Angefangen habe ich mit dem Winter, in dem keiner zu ihm hinunterwollte.', 'In the evenings the carter takes me over to Lanternbrook. I’m telling Wolfram everything he missed. I started with the winter when nobody would go down to him.'), l('hero', 'Wie weit seid ihr?', 'How far have you got?'),
    l('v9', 'Beim ersten Frühling. Wir haben keine Eile.', 'The first spring. We’re in no hurry.')] },
];
export const taleFor = (P, npc) => TALES.find((t) => t.npc === npc && !P.flags['t_' + t.id] && t.when(P)) || null;

// ------------------------------------------------------------------ campfires: one on the second outdoor floor of every act
/** Notes left by Ruven, who had the hero's job before and is found in the last act. */
export const NOTES = [
  l('hero', 'Am Feuer steckt ein Zettel im Boden: „Holz liegt unter dem Stein. Bitte wieder neues hinlegen. R.“ … Da liegt wirklich welches. Ich suche nachher neues.', 'There’s a note stuck in the ground by the fire: “Firewood’s under the stone. Please replace what you use. R.” … There is firewood under the stone. I replace what I use.'),
  l('hero', 'Wieder ein Zettel: „Nicht die lila Pilze essen. Auch nicht die anderen. Frag nicht. R.“', 'Another note: “Don’t eat the purple mushrooms. Or the other ones. Don’t ask. R.”'),
  l('hero', 'Ein Zettel, hastig geschrieben: „Der Kristall singt nachts. Nicht mitsingen. Sonst hört er nicht mehr auf. R.“', 'A note, scribbled in a hurry: “The crystal sings at night. Don’t sing along or it’ll never stop. R.”'),
  l('hero', 'Ein feuchter Zettel: „Füße nass, Laune im Eimer. Falls du das liest, bist du weiter gekommen als die meisten. Ich bin stolz auf dich, wer immer du bist. R.“', 'A damp note: “Feet wet. Mood no better. If you’re reading this, you’ve got further than most. I’m proud of you, whoever you are. R.”'),
  l('hero', 'Der letzte Zettel: „Zu kalt zum Schreiben. Da draußen steht ein Schaf. Ein ziemlich großes. Ich gehe mal kurz n“ … Hier hört er auf.', 'The last note: “Too cold to write. There’s a sheep out there. Quite a big one. I’ll just go and ch” … It stops there.'),
];
export const CAMP = [
  { id: 'stick', need: ['keks'], lines: [l('keks', '*legt dir einen Stock auf den Fuß*', '*puts a stick on your foot*'), l('hero', 'Nicht jetzt.', 'Not now.'), l('keks', '*legt dir einen größeren Stock auf den Fuß*', '*puts a bigger stick on your foot*'), l('hero', '… Na gut. Einmal.', '…Fine. Once.'), l('keks', 'WUFF!', 'WOOF!')] },
  { id: 'horse', need: ['runa', 'bertram'], lines: [l('runa', 'Warum lässt du den Schild nicht mal beim Schlafen los?', 'Why do you hold on to that shield even when you’re asleep?'), l('bertram', 'Meine Tochter hat ihn innen bemalt. Schau, ein Pferd.', 'My daughter painted it. On the inside. That’s a horse.'), l('runa', 'Das ist ein Pferd?', 'That’s a horse?'), l('bertram', 'Es ist das beste Pferd, das ich je gesehen habe.', 'It’s the best horse I’ve ever seen.'), l('runa', '… Ja. Ist es.', '…Yeah. It is.')] },
  { id: 'snuggle', need: ['keks', 'nessa'], lines: [l('nessa', 'Der Hund liegt auf mir.', 'The dog is lying on me.'), l('hero', 'Soll ich ihn wegholen?', 'Shall I move him?'), l('nessa', 'Nein.', 'No.'), l('nessa', 'Wenn du das jemandem erzählst, friere ich dir die Stiefel am Boden fest.', 'If you tell anyone, I will freeze your boots to the ground.')] },
  { id: 'fingers', need: ['ilse', 'tovin'], lines: [l('ilse', 'Zeig mir die Hand.', 'Show me your hand.'), l('tovin', 'Welche?', 'Which one?'), l('ilse', 'Die mit den Fingern.', 'The one with the fingers.'), l('tovin', 'Es sind an beiden noch welche dran.', 'There are some left on both.'), l('ilse', 'Eben. Und das bleibt so, solange ich mitgehe.', 'Exactly. And as long as I’m around, it stays that way.')] },
  { id: 'fire', need: ['nessa'], lines: [l('nessa', 'Ich setze mich lieber nicht ans Feuer. Das geht dann aus.', 'I do not sit by fires. They go out.'), l('hero', 'Dann legen wir Holz nach.', 'Then we’ll put more wood on.'), l('nessa', '… Auf die Idee ist noch keiner gekommen.', '…Nobody has ever suggested that.')] },
  { id: 'show', until: 5, need: ['tovin'], lines: [l('tovin', 'Früher habe ich Feuerwerk gemacht, fürs Erntefest. In Rot, in Gold und einmal aus Versehen im Schuppen.', 'I used to do fireworks. For the harvest festival. Red, gold, and once, by accident, the shed.'), l('tovin', 'Wenn das hier vorbei ist, mache ich eins über Laternenau. Das größte überhaupt. Das sieht man dann auch, wenn man sich noch nicht vor die Tür traut.', 'When this is over I’m doing one over Lanternbrook. The biggest ever. For everyone who’s scared to go outside.'), l('hero', 'Und der Schuppen?', 'And the shed?'), l('tovin', 'Den warne ich vor.', 'I’ll warn it.')] },
  { id: 'tuesday', need: ['ilse'], lines: [l('ilse', 'Ich gebe Narben Namen, dann vergesse ich keine. Die an deinem Arm heißt Dienstag.', 'I name scars. Makes them easier to count. The one on your arm is Tuesday.'), l('hero', 'Und die am Knie?', 'And the one on my knee?'), l('ilse', 'Auch Dienstag. Bleib dienstags bitte einfach zu Hause.', 'Also Tuesday. Please stay in on Tuesdays.')] },
  { id: 'soup', need: ['bertram'], lines: [l('bertram', 'Suppe. Nach dem Rezept meiner Mutter: Rüben, Wasser, Geduld.', "Soup. My mother’s recipe: turnips, water, patience."), l('hero', 'Schmeckt nach Wasser.', 'Tastes like water.'), l('bertram', 'Die Geduld fehlt noch.', 'It needs more patience.')] },
  { id: 'fair', need: ['runa'], lines: [l('runa', 'Schießen habe ich auf dem Jahrmarkt gelernt. Drei Pfeile, ein Stofftier.', 'I learned to shoot at the fair. Three arrows, one stuffed animal.'), l('hero', 'Hast du je gewonnen?', 'Did you ever win?'), l('runa', 'Siebenundvierzigmal. Sie haben alle Namen. Und das bleibt unter uns.', 'Forty-seven times. They’ve all got names. That stays between us.')] },
  { id: 'alone0', need: [], lines: [l('hero', 'Ganz schön ruhig hier. Ich warte eine Weile, ob noch irgendwo etwas knurrt. Nein. Wirklich ruhig.', 'It’s quiet. The good sort of quiet, for once.')] },
  { id: 'alone1', need: [], lines: [l('hero', 'Eine Motte setzt sich auf mein Knie. Ich erzähle ihr von meinem Tag. Sie bleibt sitzen, also war es wohl spannend.', 'A moth lands on my knee. Neither of us says anything. Good conversation.')] },
  { id: 'alone2', need: [], lines: [l('hero', 'Ganz weit weg sieht man Laternenau. Ein einziges Fenster ist noch hell. Hedda schläft also auch nicht.', 'You can just about see Lanternbrook, a long way off. There’s one window still lit. So Hedda can’t sleep either.')] },
  { id: 'alone3', need: [], lines: [l('hero', 'In meiner Jackentasche steckt eine Rübe. Hedda, natürlich.', 'There’s a turnip in my pocket. I have no idea who put it there. Actually, I do.')] },
  { id: 'alone4', need: [], lines: [l('hero', 'Morgen geht es wieder runter. Und danach bitte auch wieder rauf.', 'One more night. Then I go down. Then I come back up. In that order, please.')] },
];
export const CAMP_LAST = { de: 'Das Feuer knistert. Ich strecke die Beine aus und bleibe noch einen Moment sitzen.', en: 'The fire crackles. It sounds a bit like “get moving”.' };
export const campFor = (P) => CAMP.find((c) => !P.flags['c_' + c.id] && !(P.acts >= c.until) && c.need.every((id) => P.comp.includes(id))) || null;

/** Two companions talking to each other on the way: [first, line, second, answer, 1 = only below ground] */
export const DUOS = [
  ['runa', 'Wetten, ich treffe mehr als du?', 'Bet I hit more than you.', 'bertram', 'Wetten, ich werde öfter getroffen als du?', 'I don’t hit things. I get hit. I win.'],
  ['bertram', 'Guter Hund.', 'Good dog.', 'keks', '*weiß das*', '*knows*'],
  ['runa', 'Der Hund hat meinen Pfeil.', 'The dog’s got my arrow.', 'keks', '*bringt ihn nicht zurück*', '*isn’t bringing it back*'],
  ['tovin', 'Riecht es hier nach Rauch?', 'Can you smell smoke?', 'ilse', 'Das bist du. Dein Ärmel.', 'That’s you. Your sleeve.'],
  ['nessa', 'Es ist angenehm kühl hier.', 'It is pleasantly cool here.', 'bertram', 'Meine Knie sind anderer Meinung.', 'My knees disagree.'],
  ['ilse', 'Hat jemand Schmerzen?', 'Is anyone in pain?', 'runa', 'Nur wenn Tovin singt.', 'Only when Tovin sings.'],
  ['tovin', 'Ich könnte die Tür sprengen.', 'I could blow that door open.', 'nessa', 'Sie ist offen.', 'It is open.', 1],
  ['bertram', 'Früher waren wir zu dritt und hatten einen Apfel.', 'In my day there were three of us and one apple.', 'ilse', 'Iss etwas, Bertram.', 'Eat something, Bertram.'],
  ['keks', 'Wuff.', 'Woof.', 'ilse', 'Er hat recht.', 'He’s right.'],
  ['nessa', 'Laut Buch endet dieser Gang hier.', 'According to the book, this tunnel ends here.', 'tovin', 'Dann schreiben wir ein neues.', 'Then we’ll write a new one.', 1],
].map(([a, ade, aen, b, bde, ben, under]) => ({ a, b, under: !!under, say: { de: ade, en: aen }, reply: { de: bde, en: ben } }));

// ------------------------------------------------------------------ what the village can build with your gold
const t = (de, en) => ({ de, en });
export const BUILDS = [
  { id: 'beds', icon: '🌼', cost: 400, x: 9.5, y: 6.6, eff: { hp: 0.04 }, perk: t('+4 % Leben', '+4% health'), name: t('Blumenbeete', 'Flower Beds'), text: t('Der Dorfplatz könnte etwas Buntes vertragen.', 'The square could do with a bit of colour.'), done: t('Es sind Rübenblüten. Etwas anderes ist nicht angegangen. Alle bleiben davor stehen.', 'They’re turnip flowers. Nothing else would take. Everybody stops to look at them.') },
  { id: 'bench', icon: '🪑', cost: 1500, x: 21.4, y: 7.4, eff: { move: 3 }, perk: t('+3 % Lauftempo', '+3% move speed'), name: t('Eine Bank am Teich', 'A Bench by the Pond'), text: t('Die Angler stehen seit vierzig Jahren. Keiner wollte als Erster nach einer Bank fragen.', 'The anglers have been standing there for forty years. Nobody wanted to be the first to ask for a seat.'), done: t('Fünf Leute auf drei Plätzen, und keiner will aufstehen.', 'Five of them on three seats. Nobody’s getting up.') },
  { id: 'mill', icon: '🌾', cost: 5000, x: 2.7, y: 6.6, eff: { hp: 0.05 }, perk: t('+5 % Leben', '+5% health'), name: t('Das Mühlrad', 'The Mill'), text: t('Ohne Mühle gibt es kein Brot, und ohne Brot gibt es wieder Rüben.', 'No mill, no bread. No bread, turnips.'), done: t('Das erste Brot war ziemlich verbrannt. Nach vier Minuten war es trotzdem weg.', 'The first loaf was black and hard on the outside. It was gone in four minutes.') },
  { id: 'bath', icon: '🛁', cost: 14000, x: 18.6, y: 16.4, eff: { dmg: 0.05 }, perk: t('+5 % Schaden', '+5% damage'), name: t('Das Badehaus', 'The Bathhouse'), text: t('Hedda bittet darum. Sie sieht dabei dich an.', 'Hedda has asked for this one. She was looking at you when she did.'), done: t('Alle riechen jetzt besser, du ganz besonders.', 'Everyone smells better. Including you. Especially you.') },
  { id: 'school', icon: '🔔', cost: 32000, x: 6.4, y: 6.4, eff: { crit: 4 }, perk: t('+4 % Volltreffer', '+4% crit chance'), name: t('Die Schule', 'The School'), text: t('Seit die Flammen gestohlen wurden, haben die Kinder keinen Unterricht mehr. Beschwert hat sich keins.', 'The children haven’t had a lesson since the flames were taken. Not one of them has complained.'), done: t('Erste Stunde: Fische, die es gibt. Über den mit drei Augen wird noch gestritten.', 'First lesson: fish that exist. They’re still arguing about the one with three eyes.') },
  { id: 'statue', icon: '🐔', cost: 60000, x: 10.4, y: 16.2, eff: { dmg: 0.06 }, perk: t('+6 % Schaden, Ehrfurcht', '+6% damage, awe'), name: t('Ein Denkmal für das Huhn', 'A Monument to the Hen'), text: t('Niemand weiß mehr, wer das vorgeschlagen hat. Es wurde einstimmig angenommen.', 'Nobody remembers whose idea it was. The vote was unanimous.'), done: t('Das Huhn hat es sich angesehen und ist gegangen. Das gilt als Zustimmung.', 'The hen had a look at it and walked off. The village is taking that as a yes.') },
];
