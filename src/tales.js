// Funkeltief – the small stories: cutscenes, village tales, campfire talk, things the village builds. Pure data, testable in Node.
const l = (who, de, en) => ({ who, de, en });
const p = (scene, de, en, o = {}) => ({ scene, de, en, ...o });

// ------------------------------------------------------------------ cutscenes (scene names are painted in scenes.js)
export const INTRO = [
  p('village', 'Unter dem Dorf Laternenau liegt das Funkeltief. Die Alten sagen, dort unten schläft etwas. Was es ist, fragt keiner.', 'Beneath the village of Lanternbrook lies the Glimmerdeep. The old folk say something sleeps down there. Nobody asks what.'),
  p('lantern', 'Mitten im Dorf steht die Große Laterne. Fünf Flammen brennen in ihr, seit es das Dorf gibt. Solange sie brennen, schläft das Dunkel weiter.', 'In the middle of the village stands the Great Lantern. Five flames have burned in it for as long as the village has stood. While they burn, the Dark sleeps on.'),
  p('theft', 'Vor einem Monat kam nachts etwas aus dem Brunnen. Am Morgen stand die Laterne offen und leer. Nur ein Rest Glut war geblieben.', 'A month ago something came out of the well at night. In the morning the lantern stood open and empty. Only a last ember was left.'),
  p('dark', 'Seitdem steigt das Dunkel. Erst verdarb das Korn. Dann kamen die Ratten. Dann verschwanden Leute. Geblieben sind die Rüben. Rüben bleiben immer.', 'Since then the Dark has been rising. First the grain spoiled. Then the rats came. Then people went missing. What stayed were the turnips. Turnips always stay.'),
  p('oath', 'Du gehörst zur Laternenwacht. Du hast auf die Flammen geschworen. Bisher hieß das: Docht schneiden und Glas putzen. Ab heute heißt es etwas anderes.', 'You belong to the Lantern Watch. You swore an oath on the flames. Until now that meant trimming wicks and polishing glass. From today it means something else.'),
  p('well', '„Jemand muss hinunter“, sagt Hedda, die Laternenwärterin. Dann sieht sie dich lange an. „Nimm eine Jacke mit. Unten zieht es.“', '"Someone has to go down," says Hedda, the lantern keeper. Then she looks at you for a long time. "Take a jacket. There is a draught down there."'),
];
/** Played once when a flame comes home; index = flames brought back - 1. */
export const HOMECOMING = [
  [
    p('home', 'Die Herdflamme brennt wieder. In jedem Haus steht heute ein Topf auf dem Herd. In den meisten sind Rüben. Niemand beschwert sich.', 'The Hearth Flame burns again. Tonight there is a pot on the stove in every house. Most of them hold turnips. Nobody complains.', { lights: 1 }),
    p('granary', 'Die Aasmutter ist dir gefolgt, mit Abstand. Hedda hält ihr die Tür zum Kornspeicher auf. Keiner sagt etwas. Dann sagt ein Kind: „Die ist aber groß.“', 'The Carrion Mother has followed you, at a distance. Hedda holds the granary door open for her. Nobody speaks. Then a child says: "She is really big."', { lights: 1 }),
  ],
  [
    p('garden', 'Am Morgen steht Knoll im Beet und starrt auf den Boden. Nach einer Stunde kommt Hedda nachsehen. Nach zwei Stunden steht das halbe Dorf dort.', 'In the morning Knoll stands in the vegetable patch, staring at the ground. After an hour Hedda comes to check. After two, half the village is there.', { lights: 2 }),
    p('garden', 'Es ist ein einzelner grüner Halm. Krimm bietet drei Goldstücke dafür. Er wird nach Hause geschickt.', 'It is a single green shoot. Krimm offers three gold for it. He is sent home.', { lights: 2, close: 1 }),
  ],
  [
    p('home', 'In der Schmiede schlägt wieder der Hammer, die ganze Nacht. Früher hätte sich jemand beschwert. Heute liegen alle wach und hören zu.', 'In the smithy the hammer is ringing again, all night long. Once, somebody would have complained. Tonight everybody lies awake and listens.', { lights: 3 }),
    p('tavern', 'Brack will auf ein Bier ins Gasthaus und passt nicht durch die Tür. Es wird kurz still. Dann tragen sie die Tische nach draußen.', 'Brack wants a beer at the inn and does not fit through the door. For a moment it is quiet. Then they carry the tables outside.', { lights: 3 }),
  ],
  [
    p('names', 'Am Abend fallen den Leuten Namen ein. Erst einer, dann zwei, dann alle auf einmal. Sie rufen sie aus den Fenstern, damit sie nicht wieder verloren gehen.', 'In the evening people start to remember names. First one, then two, then all at once. They call them out of the windows so they cannot get lost again.', { lights: 4 }),
    p('names', 'Corvin schreibt mit, bis ihm die Tinte ausgeht. Den Rest schreibt er mit Rübensaft. Die Liste ist rosa. Sie hängt bis heute am Brunnen.', 'Corvin writes them down until he runs out of ink. He writes the rest in turnip juice. The list is pink. It still hangs by the well.', { lights: 4, close: 1 }),
  ],
];
/** The ending changes with who you brought home. */
export function ending(P) {
  const out = [
    p('steps', 'Wolfram legt dir die Wachflamme in die Hände. Dann setzt er sich auf die Stufen der Feste und schließt die Augen. Zum ersten Mal seit hundert Jahren.', 'Wolfram lays the Watch Flame in your hands. Then he sits down on the steps of the keep and closes his eyes. For the first time in a hundred years.'),
    p('climb', 'Du trägst die Flamme die tausend Stufen hinauf. Den Wächter trägst du auch. Er wiegt fast nichts.', 'You carry the flame up the thousand steps. You carry the watchman too. He weighs almost nothing.'),
    p('dawn', 'Fünf Flammen brennen wieder in der Großen Laterne. Im Brunnen wird es still. In dieser Nacht lassen die Leute zum ersten Mal wieder die Fensterläden offen.', 'Five flames burn in the Great Lantern again. The well falls silent. That night, for the first time, people leave their shutters open again.'),
    p('feast', 'Die Tische stehen immer noch draußen. Es gibt Fisch und Brot. Es gibt auch Rüben. Jemand hat ihnen Gesichter geschnitzt.', 'The tables are still outside. There is fish and bread. There are also turnips. Somebody has carved faces into them.'),
  ];
  const n = (P.saved || []).length, own = P.owned || [];
  if (n >= 10) out.push(p('feast', 'Zehn Stühle sind besetzt, mit denen keiner mehr gerechnet hat. Alma sitzt neben Wolfram. Sie haben neunzig Jahre nachzuholen und fangen mit dem Wetter an.', 'Ten chairs are taken that nobody had counted on. Alma sits next to Wolfram. They have ninety years to catch up on and start with the weather.'));
  else if (n) out.push(p('feast', `Gerettet und mit am Tisch: ${n}. Für die anderen bleiben Stühle frei. Hedda räumt sie nicht weg.`, `Rescued and at the table: ${n}. Chairs are left empty for the others. Hedda will not have them put away.`));
  if ((P.qd || []).includes('hens')) out.push(p('feast', 'Keks liegt unter dem Tisch und sieht unschuldig aus. Es fehlen drei Fische.', 'Biscuit is lying under the table, looking innocent. Three fish are missing.'));
  if (own.includes('tovin')) out.push(p('fireworks', 'Um Mitternacht zündet Tovin das größte Feuerwerk, das Laternenau je gesehen hat. Der Schuppen war gewarnt. Es hat ihm nichts genützt.', 'At midnight Tovin lights the biggest fireworks Lanternbrook has ever seen. The shed had been warned. It did not help.'));
  out.push(
    p('oath', '„Ich habe die Ablösung ins Wachbuch geschrieben“, sagt Hedda. „Alle zehn Jahre. Diesmal mit Namen, damit es keiner vergessen kann. Der erste Name ist deiner. Tut mir leid. Du warst gerade da.“', '"I have written the relief into the watch book," says Hedda. "Every ten years. With names this time, so nobody can forget. The first name is yours. Sorry. You happened to be standing there."', { lights: 5 }),
    p('watch', 'ENDE … fürs Erste. Unter der Feste geht es weiter hinab, und niemand weiß, wie tief. Das Dunkel schläft. Aber es träumt. Jemand muss Wache halten. Das bist jetzt du. Du hast eine Jacke dabei.', 'THE END … for now. Below the keep the way leads further down, and nobody knows how far. The Dark is asleep. But it dreams. Someone has to keep watch. That is you now. You did bring a jacket.'),
  );
  return out;
}

// ------------------------------------------------------------------ village tales: a ✦ over somebody's head means they have something to tell
const has = (i) => (P) => P.saved.includes(i);
export const TALES = [
  { id: 'blanket', npc: 'v0', when: (P) => P.acts >= 1, lines: [
    l('v0', 'Die Decke ist wieder da. Eine Ratte hat sie mir vor die Tür gelegt. Gefaltet.', 'The blanket is back. A rat left it on my doorstep. Folded.'), l('hero', 'Gefaltet?', 'Folded?'),
    l('v0', 'Kante auf Kante. Ordentlicher als bei mir. Das darf niemand erfahren.', 'Edge to edge. Neater than I do it. Nobody must ever know.')] },
  { id: 'rat87', npc: 'v1', when: (P) => P.acts >= 1, lines: [
    l('v1', 'Ich habe eine von den Ratten behalten. Nummer siebenundachtzig.', 'I kept one of the rats. Number eighty-seven.'), l('hero', 'Woher weißt du, dass es die siebenundachtzig ist?', 'How do you know it is eighty-seven?'),
    l('v1', 'Sie hat mir zugehört, als ich beim Zählen geweint habe. Die anderen haben nur geguckt.', 'She listened when I cried while counting. The others just stared.')] },
  { id: 'frauratte', npc: 'ratqueen', when: (P) => P.acts >= 2, lines: [
    l('ratqueen', 'Ein Kind kommt. Jeden Abend. Stellt Käse hin. Rennt weg. Gestern: rennt nicht weg.', 'A child comes. Every evening. Puts down cheese. Runs away. Yesterday: does not run away.'), l('hero', 'Was hat es gesagt?', 'What did it say?'),
    l('ratqueen', '„Gute Nacht, Frau Ratte.“ … Frau Ratte. Das bin ich.', '"Good night, Mrs Rat." … Mrs Rat. That is me.')] },
  { id: 'boat', npc: 'v4', when: has(2), lines: [
    l('v4', 'Till und ich haben ein Boot gebaut. Es heißt „Richtige Richtung“.', 'Till and I built a boat. It is called "Right Way".'), l('hero', 'Und? Schwimmt es?', 'And? Does it float?'),
    l('v4', 'Es ist gesunken. Aber genau da, wo wir hinwollten.', 'It sank. But exactly where we wanted to go.')] },
  { id: 'knock', npc: 'v3', when: (P) => P.acts >= 2, lines: [
    l('v3', 'Knoll bringt mir wieder Blumen. Er klopft jetzt vorher an und hält sie hoch, damit ich sehe, dass sie stillhalten.', 'Knoll brings me flowers again. He knocks first now and holds them up, so I can see that they keep still.'),
    l('v3', 'Gestern war eine Biene dran. Wir haben beide geschrien. Dann haben wir gelacht. Das letzte Mal ist lange her.', 'Yesterday there was a bee on them. We both screamed. Then we laughed. It has been a long time.')] },
  { id: 'daisy', npc: 'knollo', when: (P) => P.acts >= 3, lines: [
    l('knollo', 'Da. Ein Gänseblümchen. Ich habe „Guten Morgen“ zu ihm gesagt.', 'There. A daisy. I said "good morning" to it.'), l('hero', 'Und?', 'And?'),
    l('knollo', 'Es hat nicht geantwortet. Das war der schönste Morgen seit Langem.', 'It did not answer. It was the best morning in a long while.')] },
  { id: 'shoes', npc: 'krims', when: (P) => P.acts >= 1 && P.flags.krims, lines: [
    l('hero', 'Man sagt, du hast dem Mädchen vom Brunnen Schuhe geschenkt.', 'They say you gave the girl by the well a pair of shoes.'), l('krims', 'Verliehen.', 'Lent.'), l('hero', 'Für wie lange?', 'For how long?'),
    l('krims', 'Sechzig Jahre. Und wenn du das weitererzählst, kosten die Heiltränke das Doppelte.', 'Sixty years. And if you tell anyone, healing potions cost double.')] },
  { id: 'sister', npc: 'krims', when: (P) => P.acts >= 3 && P.flags.t_shoes, lines: [
    l('krims', 'Du warst in Graustein? Dann kennst du Mara. Meine Schwester. Wir reden nicht. Wir schicken uns Rechnungen.', 'You have been to Greystone? Then you know Mara. My sister. We do not talk. We send each other invoices.'),
    l('krims', 'Die letzte: „Ein Geburtstagsgruß, dreißig Jahre verspätet. Sofort fällig.“ … Ich habe bezahlt. Mit Zinsen.', 'The last one: "One birthday greeting, thirty years overdue. Payable at once." … I paid. With interest.')] },
  { id: 'invoice', npc: 'mara', when: (P) => P.flags.t_sister, lines: [
    l('mara', 'Mein Bruder hat bezahlt. Beigelegt war ein Kuchen. Er war steinhart.', 'My brother paid. There was a cake enclosed. It was hard as rock.'), l('hero', 'Hast du ihn gegessen?', 'Did you eat it?'),
    l('mara', 'Jeden Krümel. Ich habe ihm eine Quittung geschickt. Und dass er am Sonntag vorbeikommen soll. Gebührenfrei.', 'Every crumb. I sent him a receipt. And told him to come by on Sunday. Free of charge.')] },
  { id: 'hen', npc: 'oma', when: (P) => P.acts >= 1 && P.qd.includes('hens'), lines: [
    l('oma', 'Eins von den Hühnern sitzt jede Nacht auf der Laterne. Es legt nicht, es schläft nicht, es schaut nur zum Brunnen.', 'One of the hens sits on the lantern every night. It does not lay, it does not sleep, it just watches the well.'), l('hero', 'Es hält Wache?', 'It is keeping watch?'),
    l('oma', 'Ich habe es ins Wachbuch geschrieben. Dienstgrad: Huhn.', 'I entered it in the watch book. Rank: hen.')] },
  { id: 'scarf', npc: 'oma', when: (P) => P.acts >= 3, lines: [
    l('hero', 'Was strickst du da?', 'What are you knitting?'), l('oma', 'Einen Schal. Oder einen Strumpf. Es kommt darauf an, wann du zurück bist.', 'A scarf. Or a sock. It depends on when you get back.'),
    l('oma', 'Komm nicht zu früh, sonst wird es ein Topflappen. Aber komm.', 'Do not come too early or it will be a pot holder. But come.')] },
  { id: 'blanket5', npc: 'oma', when: (P) => P.acts >= 5 && P.flags.t_scarf, lines: [
    l('oma', 'Fertig. Es ist eine Decke geworden. Fünf Farben, für jede Flamme eine.', 'Done. It turned into a blanket. Five colours, one for each flame.'), l('hero', 'Für wen ist die?', 'Who is it for?'),
    l('oma', 'Für den, der nach dir Wache hält. Und bis dahin für dich. Leg sie um, du frierst. Widersprich mir nicht.', 'For whoever keeps watch after you. And until then, for you. Put it on, you are cold. Do not argue.')] },
  { id: 'door', npc: 'crab', when: (P) => P.acts >= 4, lines: [
    l('crab', 'Sie haben die Tür vom Gasthaus breiter gemacht. Ohne ein Wort. Ich komme hin, und sie ist einfach breiter.', 'They widened the door of the inn. Without a word. I get there, and it is simply wider.'), l('hero', 'Was hast du gemacht?', 'What did you do?'),
    l('crab', 'Ich hatte was im Auge. In beiden. Der ganze Raum hatte was im Auge.', 'I had something in my eye. In both. The whole room had something in its eye.')] },
  { id: 'overdue', npc: 'kleckso', when: (P) => P.acts >= 5, lines: [
    l('kleckso', 'Gestern hat ein Mädchen ein Buch ausgeliehen. Das erste seit sechzig Jahren.', 'Yesterday a girl borrowed a book. The first in sixty years.'), l('hero', 'Welches?', 'Which one?'),
    l('kleckso', '„Fische, die es gibt.“ Sie bringt es am Montag zurück. Ich habe seit gestern auf den Montag gewartet. Es ist sehr schön, auf etwas zu warten, das kommt.', '"Fish That Exist." She will return it on Monday. I have been waiting for Monday ever since. It is very nice to wait for something that is coming.')] },
  { id: 'apple', npc: 'king', when: (P) => P.acts >= 5, lines: [
    l('king', 'Ein Junge hat gefragt, ob hundert Jahre lang sind. Ich habe gesagt: Die ersten neunzig gehen.', 'A boy asked whether a hundred years is long. I said: the first ninety are all right.'),
    l('king', 'Dann hat er mir seinen halben Apfel gegeben. … Ich hatte vergessen, dass es Äpfel gibt.', 'Then he gave me half of his apple. … I had forgotten that there are apples.')] },
  { id: 'list', npc: 'brakka', when: (P) => P.acts >= 2 && P.flags.brakka && P.owned.length > 0, lines: [
    l('brakka', 'Ich führe zwei Spalten: wer hinuntergeht und wer wiederkommt. Die zweite war immer kürzer.', 'I keep two columns: who goes down and who comes back. The second was always shorter.'),
    l('brakka', 'Seit du da bist, sind sie gleich lang. Mach mir die Liste nicht kaputt.', 'Since you turned up, they are the same length. Do not ruin my list.')] },
  { id: 'oswin', npc: 'wirt', when: (P) => P.qd.includes('pig'), lines: [
    l('wirt', 'Nachdem ich verloren hatte, haben sich drei Leute an meinen Tisch gesetzt. Zum ersten Mal seit elf Jahren.', 'After I lost, three people sat down at my table. For the first time in eleven years.'), l('hero', 'Und?', 'And?'),
    l('wirt', 'Ich habe sie geschlagen. Sie kommen morgen wieder. Ich verstehe das nicht. Es ist wunderbar.', 'I beat them. They are coming back tomorrow. I do not understand it. It is wonderful.')] },
  { id: 'hum', npc: 'v5', when: (P) => P.acts >= 3, lines: [
    l('v5', 'Der Stein hat da unten gesummt. Immer dieselbe Melodie. Ich summe sie jetzt beim Zwiebelschneiden.', 'The stone was humming down there. Always the same tune. I hum it now when I chop onions.'),
    l('v5', 'Neulich kam Brack vorbei und hat mitgesummt. Die zweite Stimme. Wir haben uns angesehen und dann eben weitergeschnitten.', 'The other day Brack came by and joined in. The harmony. We looked at each other, and then we just went on chopping.')] },
  { id: 'footnote', npc: 'v6', when: (P) => P.acts >= 4, lines: [
    l('v6', 'Archivar Corvin hat mir geschrieben. Zwei Seiten. Anderthalb davon sind Fußnoten.', 'Archivist Corvin has written to me. Two pages. One and a half of them are footnotes.'), l('hero', 'Ein Liebesbrief?', 'A love letter?'),
    l('v6', 'Laut Fußnote vier: „möglicherweise“.', 'According to footnote four: "possibly".')] },
  { id: 'socks', npc: 'v7', when: (P) => P.acts >= 5, lines: [
    l('v7', 'Einen Brief habe ich noch. „An den, der nach mir Wache hält.“ Das bist dann wohl du.', 'I have one letter left. "To whoever keeps watch after me." I suppose that is you.'),
    l('hero', '„Nimm warme Socken mit. Und bring jemanden zum Reden mit. Vor allem das. W.“', '"Bring warm socks. And bring someone to talk to. Above all that. W."')] },
  { id: 'sheep', npc: 'v8', when: () => true, lines: [
    l('v8', 'Das Schaf ist mir nachgelaufen. Den ganzen Weg. Es steht jetzt hinter dem Haus.', 'The sheep followed me. All the way. It is behind the house now.'), l('hero', 'Und was macht es da?', 'And what is it doing there?'),
    l('v8', 'Es guckt streng. Ich habe es Hedda genannt. Sag ihr das nicht.', 'Looking stern. I named it Hedda. Do not tell her.')] },
  { id: 'spring', npc: 'v9', when: (P) => P.acts >= 5, lines: [
    l('v9', 'Abends nimmt mich der Fuhrmann mit nach Laternenau. Wolfram erzählt von dem Winter damals, und ich erzähle ihm die neunzig Jahre danach.', 'In the evenings the carter takes me to Lanternbrook. Wolfram tells me about that winter, and I tell him the ninety years that came after.'), l('hero', 'Wie weit seid ihr?', 'How far have you got?'),
    l('v9', 'Beim ersten Frühling. Wir haben keine Eile.', 'The first spring. We are in no hurry.')] },
];
export const taleFor = (P, npc) => TALES.find((t) => t.npc === npc && !P.flags['t_' + t.id] && t.when(P)) || null;

// ------------------------------------------------------------------ campfires: one on the second outdoor floor of every act
/** Notes left by Ruven, who had the hero's job before and is found in the last act. */
export const NOTES = [
  l('hero', 'Am Feuer steckt ein Zettel im Boden: „Holz liegt unter dem Stein. Bitte neues hinlegen. R.“ … Unter dem Stein liegt Holz. Ich lege neues dazu.', 'There is a note stuck in the ground by the fire: "Wood is under the stone. Please leave some new. R." … There is wood under the stone. I add some new.'),
  l('hero', 'Wieder ein Zettel: „Nicht die lila Pilze essen. Auch nicht die anderen. Frag nicht. R.“', 'Another note: "Do not eat the purple mushrooms. Not the other ones either. Do not ask. R."'),
  l('hero', 'Ein Zettel, in Eile geschrieben: „Der Kristall singt nachts. Nicht mitsingen. Er hört sonst nicht mehr auf. R.“', 'A note, written in haste: "The crystal sings at night. Do not sing along. It will never stop. R."'),
  l('hero', 'Ein feuchter Zettel: „Füße nass. Laune auch. Falls du das liest: Du bist weiter als die meisten. Ich bin stolz auf dich, wer immer du bist. R.“', 'A damp note: "Feet wet. Mood too. If you are reading this: you made it further than most. I am proud of you, whoever you are. R."'),
  l('hero', 'Der letzte Zettel: „Zu kalt zum Schreiben. Da draußen steht ein Schaf. Ein ziemlich großes. Ich gehe mal kurz n“ … Hier hört er auf.', 'The last note: "Too cold to write. There is a sheep out there. Quite a big one. I will just go and ch" … It ends here.'),
];
export const CAMP = [
  { id: 'stick', need: ['keks'], lines: [l('keks', '*legt dir einen Stock auf den Fuß*', '*puts a stick on your foot*'), l('hero', 'Nicht jetzt.', 'Not now.'), l('keks', '*legt dir einen größeren Stock auf den Fuß*', '*puts a bigger stick on your foot*'), l('hero', '… Na gut. Einmal.', '… Fine. Once.'), l('keks', 'WUFF!', 'WOOF!')] },
  { id: 'horse', need: ['runa', 'bertram'], lines: [l('runa', 'Warum hältst du den Schild auch beim Schlafen fest?', 'Why do you hold on to that shield even when you sleep?'), l('bertram', 'Meine Tochter hat ihn bemalt. Innen. Das ist ein Pferd.', 'My daughter painted it. On the inside. That is a horse.'), l('runa', 'Das ist ein Pferd?', 'That is a horse?'), l('bertram', 'Es ist das beste Pferd, das ich je gesehen habe.', 'It is the best horse I have ever seen.'), l('runa', '… Ja. Ist es.', '… Yes. It is.')] },
  { id: 'snuggle', need: ['keks', 'nessa'], lines: [l('nessa', 'Der Hund liegt auf mir.', 'The dog is lying on me.'), l('hero', 'Soll ich ihn wegholen?', 'Shall I take him away?'), l('nessa', 'Nein.', 'No.'), l('nessa', 'Wenn du das jemandem erzählst, friere ich dir die Stiefel am Boden fest.', 'If you tell anyone, I will freeze your boots to the ground.')] },
  { id: 'fingers', need: ['ilse', 'tovin'], lines: [l('ilse', 'Zeig mir die Hand.', 'Show me your hand.'), l('tovin', 'Welche?', 'Which one?'), l('ilse', 'Die mit den Fingern.', 'The one with the fingers.'), l('tovin', 'Es sind an beiden noch welche dran.', 'There are some left on both.'), l('ilse', 'Eben. Und das bleibt so, solange ich mitgehe.', 'Exactly. And it stays that way as long as I am around.')] },
  { id: 'fire', need: ['nessa'], lines: [l('nessa', 'Ich setze mich nicht ans Feuer. Es geht dann aus.', 'I do not sit by fires. They go out.'), l('hero', 'Dann legen wir Holz nach.', 'Then we will add more wood.'), l('nessa', '… Das hat noch nie jemand vorgeschlagen.', '… Nobody has ever suggested that.')] },
  { id: 'show', need: ['tovin'], lines: [l('tovin', 'Früher habe ich Feuerwerk gemacht. Zum Erntefest. Rot, Gold, und einmal aus Versehen den Schuppen.', 'I used to make fireworks. For the harvest feast. Red, gold, and once, by accident, the shed.'), l('tovin', 'Wenn das hier vorbei ist, mache ich eins über Laternenau. Das größte. Für alle, die sich nicht mehr vor die Tür trauen.', 'When this is over, I will light one above Lanternbrook. The biggest. For everybody who is afraid to step outside.'), l('hero', 'Und der Schuppen?', 'And the shed?'), l('tovin', 'Den warne ich vor.', 'I will warn it.')] },
  { id: 'tuesday', need: ['ilse'], lines: [l('ilse', 'Ich gebe Narben Namen. Das hilft beim Zählen. Die an deinem Arm heißt Dienstag.', 'I give scars names. It helps with the counting. The one on your arm is called Tuesday.'), l('hero', 'Und die am Knie?', 'And the one on my knee?'), l('ilse', 'Auch Dienstag. Bleib dienstags bitte zu Hause.', 'Also Tuesday. Please stay home on Tuesdays.')] },
  { id: 'soup', need: ['bertram'], lines: [l('bertram', 'Suppe. Nach dem Rezept meiner Mutter: Rüben, Wasser, Geduld.', "Soup. My mother's recipe: turnips, water, patience."), l('hero', 'Schmeckt nach Wasser.', 'Tastes of water.'), l('bertram', 'Die Geduld fehlt noch.', 'The patience is still missing.')] },
  { id: 'fair', need: ['runa'], lines: [l('runa', 'Schießen habe ich auf dem Jahrmarkt gelernt. Drei Pfeile, ein Stofftier.', 'I learned to shoot at the fair. Three arrows, one stuffed animal.'), l('hero', 'Hast du je gewonnen?', 'Did you ever win?'), l('runa', 'Siebenundvierzig Mal. Sie haben alle Namen. Das bleibt an diesem Feuer.', 'Forty-seven times. They all have names. That stays at this fire.')] },
  { id: 'alone0', need: [], lines: [l('hero', 'Es ist still. Nicht das schlechte Still. Das andere.', 'It is quiet. Not the bad kind. The other one.')] },
  { id: 'alone1', need: [], lines: [l('hero', 'Eine Motte setzt sich auf mein Knie. Wir sagen beide nichts. Es ist ein gutes Gespräch.', 'A moth lands on my knee. Neither of us says anything. It is a good conversation.')] },
  { id: 'alone2', need: [], lines: [l('hero', 'Von hier oben sieht man Laternenau. Ein einziges Fenster ist hell. Hedda schläft also auch nicht.', 'You can see Lanternbrook from up here. A single window is lit. So Hedda is not asleep either.')] },
  { id: 'alone3', need: [], lines: [l('hero', 'Ich finde eine Rübe in meiner Tasche. Ich weiß nicht, wer sie da hineingetan hat. Doch, ich weiß es.', 'I find a turnip in my pocket. I do not know who put it there. Yes, I do.')] },
  { id: 'alone4', need: [], lines: [l('hero', 'Noch eine Nacht. Dann bin ich unten. Dann bin ich wieder oben. In dieser Reihenfolge, bitte.', 'One more night. Then I am down there. Then I am back up. In that order, please.')] },
];
export const CAMP_LAST = { de: 'Das Feuer knistert. Es klingt ein bisschen wie: weiter.', en: 'The fire crackles. It sounds a little like: onwards.' };
export const campFor = (P) => CAMP.find((c) => !P.flags['c_' + c.id] && c.need.every((id) => P.comp.includes(id))) || null;

/** Two companions talking to each other on the way: [first, line, second, answer] */
export const DUOS = [
  ['runa', 'Wetten, ich treffe mehr als du?', 'Bet I hit more than you?', 'bertram', 'Ich treffe nicht. Ich werde getroffen. Gewonnen.', 'I do not hit. I get hit. I win.'],
  ['bertram', 'Guter Hund.', 'Good dog.', 'keks', '*weiß das*', '*knows*'],
  ['runa', 'Der Hund hat meinen Pfeil.', 'The dog has my arrow.', 'keks', '*bringt ihn nicht zurück*', '*does not bring it back*'],
  ['tovin', 'Riecht es hier nach Rauch?', 'Do you smell smoke?', 'ilse', 'Das bist du. Dein Ärmel.', 'That is you. Your sleeve.'],
  ['nessa', 'Es ist angenehm kühl hier.', 'It is pleasantly cool here.', 'bertram', 'Meine Knie sind anderer Meinung.', 'My knees disagree.'],
  ['ilse', 'Hat jemand Schmerzen?', 'Is anybody in pain?', 'runa', 'Nur wenn Tovin singt.', 'Only when Tovin sings.'],
  ['tovin', 'Ich könnte die Tür sprengen.', 'I could blow the door open.', 'nessa', 'Sie ist offen.', 'It is open.'],
  ['bertram', 'Früher waren wir zu dritt und hatten einen Apfel.', 'Back then there were three of us and one apple.', 'ilse', 'Iss etwas, Bertram.', 'Eat something, Bertram.'],
  ['keks', 'Wuff.', 'Woof.', 'ilse', 'Er hat recht.', 'He has a point.'],
  ['nessa', 'Laut Buch endet dieser Gang hier.', 'According to the book, this tunnel ends here.', 'tovin', 'Dann schreiben wir ein neues.', 'Then we will write a new one.'],
].map(([a, ade, aen, b, bde, ben]) => ({ a, b, say: { de: ade, en: aen }, reply: { de: bde, en: ben } }));

// ------------------------------------------------------------------ what the village can build with your gold
const t = (de, en) => ({ de, en });
export const BUILDS = [
  { id: 'beds', icon: '🌼', cost: 400, x: 9.5, y: 6.6, eff: { hp: 0.04 }, perk: t('+4 % Leben', '+4% health'), name: t('Blumenbeete', 'Flower Beds'), text: t('Knoll hätte gern Blumen, die nicht zurückgucken.', 'Knoll would like some flowers that do not look back.'), done: t('Er begrüßt sie einzeln. Sie schweigen. Er strahlt.', 'He greets each of them. They say nothing. He beams.') },
  { id: 'bench', icon: '🪑', cost: 1500, x: 21.4, y: 7.4, eff: { move: 3 }, perk: t('+3 % Lauftempo', '+3% movement speed'), name: t('Eine Bank am Teich', 'A Bench by the Pond'), text: t('Die Fischer stehen seit vierzig Jahren. Keiner wollte zuerst fragen.', 'The anglers have been standing for forty years. Nobody wanted to be the first to ask.'), done: t('Zu fünft auf drei Plätzen. Keiner steht auf.', 'Five of them on three seats. Nobody gets up.') },
  { id: 'mill', icon: '🌾', cost: 5000, x: 2.7, y: 6.6, eff: { hp: 0.05 }, perk: t('+5 % Leben', '+5% health'), name: t('Das Mühlrad', 'The Mill'), text: t('Ohne Mühle kein Brot. Ohne Brot: Rüben.', 'No mill, no bread. No bread: turnips.'), done: t('Das erste Brot war schwarz und außen hart. Es war nach vier Minuten weg.', 'The first loaf was black and hard on the outside. It was gone in four minutes.') },
  { id: 'bath', icon: '🛁', cost: 14000, x: 18.6, y: 16.4, eff: { dmg: 0.05 }, perk: t('+5 % Schaden', '+5% damage'), name: t('Das Badehaus', 'The Bathhouse'), text: t('Hedda bittet darum. Sie sieht dabei dich an.', 'Hedda is asking for it. She is looking at you.'), done: t('Alle riechen besser. Auch du. Vor allem du.', 'Everybody smells better. You too. Especially you.') },
  { id: 'school', icon: '🔔', cost: 32000, x: 6.4, y: 6.4, eff: { crit: 4 }, perk: t('+4 % Volltreffer', '+4% critical hits'), name: t('Die Schule', 'The School'), text: t('Corvin möchte unterrichten. Er hat sechzig Jahre lang geübt, allein.', 'Corvin would like to teach. He has practised for sixty years, alone.'), done: t('Erste Stunde: Namen. Alle Kinder können jetzt alle.', 'First lesson: names. Every child now knows all of them.') },
  { id: 'statue', icon: '🐔', cost: 60000, x: 10.4, y: 16.2, eff: { dmg: 0.06 }, perk: t('+6 % Schaden, Ehrfurcht', '+6% damage, awe'), name: t('Ein Denkmal für das Huhn', 'A Monument to the Hen'), text: t('Niemand weiß mehr, wer das vorgeschlagen hat. Es wurde einstimmig angenommen.', 'Nobody remembers who suggested it. The vote was unanimous.'), done: t('Das Huhn hat es sich angesehen und ist gegangen. Man wertet das als Zustimmung.', 'The hen looked at it and left. This is being taken as approval.') },
];
