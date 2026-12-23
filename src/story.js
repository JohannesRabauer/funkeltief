// Funkeltief – lore, dialogs and storybook pages in German and English.
const l = (who, de, en) => ({ who, de, en });

export const NPCS = {
  oma: { de: 'Oma Funzel', en: 'Granny Glimmer' },
  krims: { de: 'Krimskrams', en: 'Knickknack' },
  hero: { de: 'Du', en: 'You' },
  ratqueen: { de: 'Ratzefatz', en: 'Ratzefatz' },
  knollo: { de: 'Onkel Knollo', en: 'Uncle Knollo' },
  crab: { de: 'Zwick-Zwack', en: 'Snip-Snap' },
  kleckso: { de: 'Kleckso', en: 'Blotto' },
  king: { de: 'Schnarchibald', en: 'Snorebert' },
};

export const LIGHTS = [
  { de: 'Traumlicht des Lachens', en: 'Dreamlight of Laughter' },
  { de: 'Traumlicht der Neugier', en: 'Dreamlight of Curiosity' },
  { de: 'Traumlicht des Mutes', en: 'Dreamlight of Courage' },
  { de: 'Traumlicht des Trostes', en: 'Dreamlight of Comfort' },
  { de: 'Traumlicht des Schlummers', en: 'Dreamlight of Slumber' },
];

export const INTRO = [
  { art: 'lights', de: 'Hoch über dem Funkeltief liegt das Dorf Laternenau. Mitten auf dem Dorfplatz steht die Große Traumlaterne.', en: 'High above the Glimmerdeep lies the village of Lanternbrook. In the middle of the village square stands the Great Dream Lantern.' },
  { art: 'lights', de: 'In ihr wohnen fünf Traumlichter: Lachen, Neugier, Mut, Trost und Schlummer. Jede Nacht schicken sie allen Kindern gute Träume.', en: 'Five Dreamlights live inside it: Laughter, Curiosity, Courage, Comfort and Slumber. Every night they send good dreams to all the children.' },
  { art: 'lantern', de: 'Doch eines Nachts kroch grauer Grummelnebel aus dem Brunnen. Am Morgen war die Laterne dunkel. Die Traumlichter waren fort!', en: 'But one night a grey grumble-fog crept out of the well. In the morning the lantern was dark. The Dreamlights were gone!' },
  { art: 'oma', de: '„Seit drei Nächten träumt niemand mehr“, sagt Oma Funzel, die Laternenwärterin. „Alle sind müde und grummelig. Jemand muss hinunter ins Funkeltief.“', en: '"Nobody has dreamed for three nights," says Granny Glimmer, the lantern keeper. "Everyone is tired and grumpy. Someone has to go down into the Glimmerdeep."' },
  { art: 'hero', de: 'Dieser Jemand bist du. Du gehörst zur Laternenwacht – und du hast überhaupt keine Angst. Na gut: fast keine.', en: 'That someone is you. You belong to the Lantern Watch – and you are not scared at all. Well: almost not at all.' },
];

export const ENDING = [
  { art: 'king', de: 'Schnarchibald gähnt so lange, dass sein Schloss wackelt. Du stellst das Traumlicht des Schlummers neben sein Kissen.', en: 'Snorebert yawns for so long that his castle wobbles. You set the Dreamlight of Slumber beside his pillow.' },
  { art: 'lights', de: 'Zum ersten Mal seit hundert Jahren schläft der Nachtwächter der Träume ein. Und er träumt: von Käse, von Pilzen, von Kristallen und von sehr vielen Büchern.', en: 'For the first time in a hundred years the night watchman of dreams falls asleep. And he dreams: of cheese, of mushrooms, of crystals and of a great many books.' },
  { art: 'lantern', de: 'In Laternenau leuchtet die Große Traumlaterne wieder. Von nun an wechseln sich alle ab: Jede Nacht hält jemand anderes Wache, damit auch Schnarchibald schlafen darf.', en: 'In Lanternbrook the Great Dream Lantern shines again. From now on everyone takes turns: each night someone else keeps watch, so that Snorebert may sleep too.' },
  { art: 'oma', de: '„Das hast du gut gemacht“, sagt Oma Funzel und drückt dir einen Kakao in die Hand. „Und merk dir: Wer grummelt, braucht meistens nur ein Nickerchen. Oder ein Danke.“', en: '"Well done," says Granny Glimmer and presses a cocoa into your hands. "And remember: whoever grumbles usually just needs a nap. Or a thank-you."' },
  { art: 'hero', de: 'ENDE … oder doch nicht? Im Brunnen funkelt etwas Neues: die Traumtiefen. Dort träumt Schnarchibald weiter – und seine Träume gehen niemals aus.', en: 'THE END … or is it? Something new glitters in the well: the Dream Depths. Snorebert keeps dreaming down there – and his dreams never run out.' },
];

// Granny's talk, by number of finished acts (0..5)
export const OMA = [
  [
    l('oma', 'Da bist du ja! Die Laterne ist dunkel, und meine Knie sagen: Das war der Grummelnebel aus dem Funkeltief.', 'There you are! The lantern is dark, and my knees tell me: that was the grumble-fog from the Glimmerdeep.'),
    l('hero', 'Was macht der Nebel denn?', 'What does the fog do?'),
    l('oma', 'Er macht alle grummelig. Die Ratten, die Pilze, sogar den Staub! Aber keine Sorge: Ein kleiner Knuff, und – PUFF – ist der Grummel raus. Dann sind sie wieder lieb.', 'It makes everyone grumpy. The rats, the mushrooms, even the dust! But do not worry: one little bop, and – POOF – the grumble is out. Then they are sweet again.'),
    l('oma', 'Spring in den Brunnen und fang im Krümelkeller an. Dort unten herrscht Ratzefatz, die Käsekönigin. Ich wette, sie hat eines unserer Lichter.', 'Hop into the well and start in the Crumb Cellar. Ratzefatz the Cheese Queen rules down there. I bet she has one of our lights.'),
    l('oma', 'Und sprich mit Krimskrams, dem Maulwurf. Der verkauft Honigmilch. Die hilft gegen alles.', 'And talk to Knickknack the mole. He sells honey milk. It helps against everything.'),
  ],
  [
    l('oma', 'Das Lachen ist zurück! Hörst du? Der Bäcker kichert schon wieder über seine eigenen Witze.', 'Laughter is back! Do you hear it? The baker is already giggling at his own jokes again.'),
    l('oma', 'Unter dem Keller liegt die Pilzgrotte. Dort gärtnert Onkel Knollo. Früher wollte er alles wissen. Jetzt sagt er nur noch „Ist mir egal“.', 'Below the cellar lies the Mushroom Grotto. Uncle Knollo gardens there. He used to want to know everything. Now all he says is "I do not care".'),
    l('hero', 'Dann hat er bestimmt die Neugier.', 'Then he surely has Curiosity.'),
    l('oma', 'Kluges Kind. Pass auf seine Sporen auf. Die kitzeln in der Nase.', 'Clever child. Watch out for his spores. They tickle your nose.'),
  ],
  [
    l('oma', 'Zwei Lichter! Die Kinder fragen wieder „Warum?“. Den ganzen Tag. Es ist herrlich. Und ein bisschen anstrengend.', 'Two lights! The children are asking "Why?" again. All day long. It is wonderful. And a little exhausting.'),
    l('oma', 'Tiefer unten glitzern die Kristallminen. Dort wohnt Zwick-Zwack, die Klunkerkrabbe. Groß, laut und zwickig.', 'Deeper down the Crystal Mines glitter. Snip-Snap the Gem Crab lives there. Big, loud and pinchy.'),
    l('oma', 'Aber unter uns: Wer so laut klappert, hat oft selber Angst. Sei mutig für euch beide.', 'But between you and me: whoever rattles that loudly is often scared himself. Be brave for both of you.'),
  ],
  [
    l('oma', 'Drei Lichter. Gestern ist der kleine Emil ganz allein in den dunklen Keller gegangen. Um Marmelade zu holen. So viel Mut!', 'Three lights. Yesterday little Emil went into the dark cellar all by himself. To fetch jam. Such courage!'),
    l('oma', 'Unter den Minen liegt eine versunkene Bibliothek. Dort spukt Kleckso, der Tintengeist. Er hat Tausende Geschichten geschrieben, und keiner hat sie je gelesen.', 'Below the mines lies a sunken library. Blotto the Ink Ghost haunts it. He wrote thousands of stories, and nobody ever read them.'),
    l('hero', 'Das ist traurig.', 'That is sad.'),
    l('oma', 'Ja. Darum hält er den Trost so fest. Vielleicht braucht er nur jemanden, der zuhört.', 'Yes. That is why he clings to Comfort. Perhaps he only needs someone who listens.'),
  ],
  [
    l('oma', 'Vier Lichter! Nur der Schlummer fehlt noch. Alle sind fröhlich, neugierig, mutig und getröstet … und hundemüde.', 'Four lights! Only Slumber is missing. Everyone is cheerful, curious, brave and comforted … and dog-tired.'),
    l('oma', 'Ganz unten steht das Schlummerschloss. Dort wohnt Schnarchibald. Er war einmal der Nachtwächter der Träume. Hundert Jahre lang hat er jede Nacht die Träume zu uns heraufgetragen.', 'At the very bottom stands Slumber Castle. Snorebert lives there. He was once the night watchman of dreams. For a hundred years he carried the dreams up to us every night.'),
    l('oma', 'Und wir? Wir haben geschlafen und nie Danke gesagt. Er selbst durfte nie schlafen. Kein Wunder, dass er zum Grummelkönig wurde.', 'And us? We slept and never said thank you. He himself was never allowed to sleep. No wonder he became the Grumble King.'),
    l('oma', 'Geh zu ihm. Hol das Licht. Aber sei nicht böse auf ihn. Versprochen?', 'Go to him. Fetch the light. But do not be cross with him. Promise?'),
  ],
  [
    l('oma', 'Alle fünf Lichter leuchten. Und unten im Schloss schnarcht jemand sehr zufrieden.', 'All five lights are shining. And down in the castle someone is snoring very contentedly.'),
    l('oma', 'Wenn dir langweilig ist: Im Brunnen geht es jetzt in die Traumtiefen. Dort ist alles ein bisschen verrückter. Und die Schätze sind größer.', 'If you get bored: the well now leads into the Dream Depths. Everything is a little crazier there. And the treasures are bigger.'),
  ],
];

export const KRIMS = [
  l('krims', 'Krimskrams mein Name! Ich grabe, ich finde, ich verkaufe. Honigmilch? Überraschungstüte? Alles ganz frisch aus der Erde!', 'Knickknack is the name! I dig, I find, I sell. Honey milk? Surprise bag? All fresh from the earth!'),
];

export const BOSS_PRE = {
  ratqueen: [
    l('ratqueen', 'HALT! Wer trampelt da durch MEINEN Keller? Willst du etwa an MEINEN Käse?', 'STOP! Who is stomping through MY cellar? Are you after MY cheese?'),
    l('hero', 'Ich will nur das Traumlicht zurück. Deinen Käse kannst du behalten.', 'I only want the Dreamlight back. You can keep your cheese.'),
    l('ratqueen', 'Das Glitzerding? Das bleibt hier! Seit ich es habe, muss ich nie wieder lachen. Lachen ist albern. GRUMMEL!', 'The glittery thing? It stays here! Since I have had it I never need to laugh again. Laughing is silly. GRUMBLE!'),
  ],
  knollo: [
    l('knollo', 'Hm. Ein Besuch. Ist mir egal.', 'Hm. A visitor. I do not care.'),
    l('hero', 'Onkel Knollo? Willst du gar nicht wissen, wer ich bin?', 'Uncle Knollo? Do you not even want to know who I am?'),
    l('knollo', 'Nö. Früher wollte ich alles wissen. Warum Pilze im Dunkeln leuchten. Wohin der Regen geht. Anstrengend! Jetzt weiß ich nichts mehr und grummle. Geh weg.', 'Nope. I used to want to know everything. Why mushrooms glow in the dark. Where the rain goes. Exhausting! Now I know nothing and grumble. Go away.'),
  ],
  crab: [
    l('crab', 'KLACK-KLACK! Keinen Schritt weiter! Ich bin riesig! Und gefährlich! Und … äh … überhaupt nicht ängstlich!', 'CLACK-CLACK! Not one step further! I am huge! And dangerous! And … er … not scared at all!'),
    l('hero', 'Warum versteckst du dich dann hinter dem Kristall?', 'Then why are you hiding behind the crystal?'),
    l('crab', 'Ich verstecke mich nicht! Ich … bewache ihn. Von hinten. ZWICK!', 'I am not hiding! I am … guarding it. From behind. SNIP!'),
  ],
  kleckso: [
    l('kleckso', 'Psssst! Das ist eine Bibliothek. Hier wird nicht getrampelt, nicht geknufft und schon gar nicht gelesen. Es liest ja sowieso keiner.', 'Shhhh! This is a library. No stomping, no bopping, and certainly no reading. Nobody reads anyway.'),
    l('hero', 'Hast du all diese Bücher geschrieben?', 'Did you write all these books?'),
    l('kleckso', 'Jedes einzelne. Dreitausendundvier Geschichten. Und wer hat sie gelesen? Niemand! Jetzt kleckse ich nur noch. KLECKS!', 'Every single one. Three thousand and four stories. And who read them? Nobody! Now I only make blots. SPLAT!'),
  ],
  king: [
    l('king', 'Wer … gääähn … wer stört den Grummelkönig?', 'Who … yaaawn … who disturbs the Grumble King?'),
    l('hero', 'Ich komme aus Laternenau. Wir brauchen das Traumlicht des Schlummers.', 'I come from Lanternbrook. We need the Dreamlight of Slumber.'),
    l('king', 'Ihr braucht! Ihr braucht! Hundert Jahre habe ich euch Träume gebracht. Hat einer Danke gesagt? Hat einer gefragt, ob ICH müde bin?', 'You need! You need! For a hundred years I brought you dreams. Did anyone say thank you? Did anyone ask whether I was tired?'),
    l('king', 'Ich wollte doch nur einmal schlafen. Aber das Licht leuchtet nicht für Grummler. Also grummle ich weiter. Und du auch gleich!', 'I only wanted to sleep, just once. But the light does not shine for grumblers. So I keep grumbling. And so will you in a moment!'),
  ],
};

export const BOSS_POST = {
  ratqueen: [
    l('ratqueen', 'Hihi … hihihi! Hör auf, das kitzelt! Oh. Ich … lache ja.', 'Hee hee … hee hee hee! Stop it, that tickles! Oh. I am … laughing.'),
    l('ratqueen', 'Der Grummel ist weg. Weißt du was? Käse schmeckt viel besser, wenn man dabei lacht. Nimm das Licht. Und nimm ein Stück Gouda.', 'The grumble is gone. You know what? Cheese tastes much better when you laugh. Take the light. And take a piece of gouda.'),
  ],
  knollo: [
    l('knollo', 'Puh. Sag mal … wie hast du das eigentlich gemacht? Und was ist das für ein Hut? Und warum ist der Himmel oben? Oh! Ich frage ja wieder!', 'Phew. Tell me … how did you actually do that? And what kind of hat is that? And why is the sky at the top? Oh! I am asking questions again!'),
    l('knollo', 'Nimm das Licht mit. Und ich komme nach oben. Ich muss dringend herausfinden, wie Kuchen funktioniert.', 'Take the light with you. And I am coming upstairs. I urgently need to find out how cake works.'),
  ],
  crab: [
    l('crab', 'Na gut. Ich gebe es zu. Ich habe Angst im Dunkeln. Darum habe ich das Licht des Mutes behalten. Es ist so schön hell.', 'All right. I admit it. I am scared of the dark. That is why I kept the Light of Courage. It is so nice and bright.'),
    l('hero', 'Mutig ist nicht, wer keine Angst hat. Mutig ist, wer es zugibt.', 'Being brave does not mean having no fear. Being brave means admitting it.'),
    l('crab', 'Dann … bin ich gerade sehr mutig! KLACK! Hier, nimm es. Ich komme mit nach oben. Da gibt es doch Laternen, oder?', 'Then … I am being very brave right now! CLACK! Here, take it. I am coming up with you. There are lanterns up there, right?'),
  ],
  kleckso: [
    l('kleckso', 'Du hast … beim Kämpfen eins meiner Bücher aufgeschlagen. Und gelächelt. Seite zwölf. Die Stelle mit dem Igel?', 'You … opened one of my books while fighting. And you smiled. Page twelve. The part with the hedgehog?'),
    l('hero', 'Die Stelle mit dem Igel ist super.', 'The part with the hedgehog is great.'),
    l('kleckso', 'Schnief. Dann brauche ich den Trost nicht mehr für mich allein. Nimm ihn mit. Und sag den Kindern oben: Ab heute ist Vorlesestunde.', 'Sniff. Then I do not need Comfort all to myself any more. Take it with you. And tell the children upstairs: story time starts today.'),
  ],
  king: [
    l('king', 'Uff. Ich kann nicht mehr grummeln. Ich bin so … gääähn … so furchtbar müde.', 'Oof. I cannot grumble any more. I am so … yaaawn … so terribly tired.'),
    l('hero', 'Danke, Schnarchibald. Für hundert Jahre Träume. Das hätte dir längst jemand sagen müssen.', 'Thank you, Snorebert. For a hundred years of dreams. Someone should have told you long ago.'),
    l('king', 'Danke … Jemand hat Danke gesagt. Oh. Mir wird ganz warm. Schau – das Licht … es leuchtet wieder.', 'Thank you … Someone said thank you. Oh. I feel all warm. Look – the light … it is shining again.'),
  ],
};

// One-liners of the bosses once they have moved into the village
export const TOWN_BOSS = {
  ratqueen: [l('ratqueen', 'Warum hat der Käse Löcher? Weil er sich kaputtgelacht hat! Hihihi!', 'Why does cheese have holes? Because it laughed itself to bits! Hee hee hee!')],
  knollo: [l('knollo', 'Ich habe heute siebenundvierzig Fragen gestellt. Der Bäcker versteckt sich schon vor mir. Warum wohl?', 'I asked forty-seven questions today. The baker is already hiding from me. I wonder why?')],
  crab: [l('crab', 'Ich habe jetzt ein Nachtlicht. Es heißt Herbert. Mit Herbert habe ich vor gar nichts Angst.', 'I have a night light now. Its name is Herbert. With Herbert I am scared of nothing.')],
  kleckso: [l('kleckso', 'Heute lese ich Kapitel vier vor. Das mit dem Igel und dem Gewitter. Bring ein Kissen mit!', 'Today I am reading chapter four aloud. The one with the hedgehog and the thunderstorm. Bring a pillow!')],
  king: [l('king', 'Chrrr … pfffff … noch fünf Minuten …', 'Zzzz … pfffff … five more minutes …')],
};

// Collectible "dream pages", one per campaign floor
export const PAGES = [
  { t: { de: 'Wie Laternenau entstand', en: 'How Lanternbrook Began' }, de: 'Vor langer Zeit fiel ein Stern in einen Brunnen. Er zerbrach in fünf Lichter. Die Leute bauten eine Laterne um sie herum – und ein Dorf um die Laterne.', en: 'Long ago a star fell into a well. It broke into five lights. People built a lantern around them – and a village around the lantern.' },
  { t: { de: 'Der Grummel', en: 'The Grumble' }, de: 'Grummel ist grauer Nebel. Er kriecht in Ohren und Nasen und macht schlechte Laune. Gegen Grummel hilft: ein Knuff, ein Lachen oder ein Butterbrot.', en: 'Grumble is grey fog. It creeps into ears and noses and puts you in a bad mood. Things that help against grumble: a bop, a laugh or a sandwich.' },
  { t: { de: 'Ratzefatz', en: 'Ratzefatz' }, de: 'Ratzefatz sammelt Käse seit ihrer Kindheit. Ihr größter Schatz ist ein Gouda, so alt, dass er schon eigene Meinungen hat.', en: 'Ratzefatz has collected cheese since she was little. Her greatest treasure is a gouda so old it has opinions of its own.' },
  { t: { de: 'Warum Pilze leuchten', en: 'Why Mushrooms Glow' }, de: 'Die Pilze der Grotte haben einst vom Sternenwasser getrunken. Seitdem leuchten sie. Am hellsten, wenn jemand ihnen eine Frage stellt.', en: 'The grotto mushrooms once drank from the star water. They have glowed ever since. Brightest of all when someone asks them a question.' },
  { t: { de: 'Die Laternenwacht', en: 'The Lantern Watch' }, de: 'Sieben Wächter beschützen die Laterne: eine Knochenflüsterin, ein Topfritter, ein Knuffmönch, eine Funkelzauberin, ein Wandelwicht, eine Schelmin und ein Schattenhüpfer.', en: 'Seven watchers guard the lantern: a Bone Whisperer, a Pot Knight, a Bop Monk, a Sparkle Sorceress, a Shiftling, a Rascal and a Shadow Hopper.' },
  { t: { de: 'Onkel Knollos Garten', en: "Uncle Knollo's Garden" }, de: 'Onkel Knollo hat jedem seiner Pilze einen Namen gegeben. Es sind elftausend. Er hat sich nur einmal vertan, bei Gisela.', en: 'Uncle Knollo gave each of his mushrooms a name. There are eleven thousand. He only got it wrong once, with Gisela.' },
  { t: { de: 'Die singenden Kristalle', en: 'The Singing Crystals' }, de: 'Wenn man in den Minen ganz still ist, hört man die Kristalle summen. Sie summen das Schlaflied, das der Stern beim Fallen gesungen hat.', en: 'If you are very quiet in the mines you can hear the crystals hum. They hum the lullaby the star sang as it fell.' },
  { t: { de: 'Klapperfreunde', en: 'Rattle Buddies' }, de: 'Die Skelette der Knochenflüsterin sind gar nicht gruselig. Sie sind die alten Wächter von früher. Sie helfen gern – und sie lieben Verstecken spielen.', en: "The Bone Whisperer's skeletons are not scary at all. They are the watchers of old. They love to help – and they love playing hide and seek." },
  { t: { de: 'Zwick-Zwacks Geheimnis', en: "Snip-Snap's Secret" }, de: 'Die große Krabbe sammelt glitzernde Steine, weil sie im Dunkeln Angst hat. Mit tausend Kristallen ist es nie ganz finster.', en: 'The big crab collects glittering stones because it is scared of the dark. With a thousand crystals it never gets fully dark.' },
  { t: { de: 'Die versunkene Bibliothek', en: 'The Sunken Library' }, de: 'Früher stand die Bibliothek oben im Dorf. Dann wurde sie so schwer von Geschichten, dass sie langsam im Boden versank. Niemand hat es bemerkt.', en: 'The library used to stand up in the village. Then it grew so heavy with stories that it slowly sank into the ground. Nobody noticed.' },
  { t: { de: 'Der Panda im Wandelwicht', en: 'The Panda in the Shiftling' }, de: 'Wandelwichte lernen ihre Gestalten von Tieren, mit denen sie befreundet sind. Der Panda war der erste. Er verlangte dafür nur etwas Bambus und einen Mittagsschlaf.', en: 'Shiftlings learn their shapes from animals they befriend. The panda was the first. All it asked for was some bamboo and an afternoon nap.' },
  { t: { de: 'Klecksos erstes Buch', en: "Blotto's First Book" }, de: 'Klecksos erste Geschichte handelt von einem Igel, der das Gewitter fürchtet. Am Ende merkt der Igel: Donner ist nur der Himmel, der sich räuspert.', en: "Blotto's first story is about a hedgehog who fears the thunderstorm. In the end the hedgehog learns: thunder is only the sky clearing its throat." },
  { t: { de: 'Der Nachtwächter', en: 'The Night Watchman' }, de: 'Schnarchibald trug jede Nacht einen Sack voll Träume die tausend Stufen hinauf. Er durfte dabei nie einschlafen. Nicht ein einziges Mal in hundert Jahren.', en: 'Every night Snorebert carried a sack full of dreams up the thousand steps. He was never allowed to fall asleep. Not once in a hundred years.' },
  { t: { de: 'Die Zählschafe', en: 'The Counting Sheep' }, de: 'Die Schafe im Schloss sind zum Zählen da. Schnarchibald kam jede Nacht bis 99.999. Dann musste er wieder los, Träume tragen.', en: 'The sheep in the castle are there for counting. Every night Snorebert got to 99,999. Then he had to leave again to carry dreams.' },
  { t: { de: 'Das vergessene Danke', en: 'The Forgotten Thank-You' }, de: 'Auf dem Kissen des Grummelkönigs liegt ein Zettel. Darauf steht in krakeliger Schrift: „Hat mich eigentlich jemand lieb?“', en: "On the Grumble King's pillow lies a note. In wobbly writing it says: \"Does anybody actually like me?\"" },
];

export const WORLD = [
  { t: { de: 'Laternenau', en: 'Lanternbrook' }, de: 'Ein kleines Dorf über dem Funkeltief. Hier wohnen Oma Funzel, der Maulwurf Krimskrams und alle, die du unten vom Grummel befreist.', en: 'A little village above the Glimmerdeep. Granny Glimmer lives here, and Knickknack the mole, and everyone you free from the grumble down below.' },
  { t: { de: 'Das Funkeltief', en: 'The Glimmerdeep' }, de: 'Unter dem Brunnen liegen fünf Reiche übereinander: Krümelkeller, Pilzgrotte, Kristallminen, Spukbibliothek und Schlummerschloss. Die Gänge sehen jedes Mal anders aus.', en: 'Five realms lie stacked beneath the well: Crumb Cellar, Mushroom Grotto, Crystal Mines, Spooky Library and Slumber Castle. The tunnels look different every time.' },
  { t: { de: 'Niemand wird verletzt', en: 'Nobody Gets Hurt' }, de: 'Wenn du einen Grummel knuffst, macht es PUFF und der Nebel fliegt heraus. Das Wesen hüpft danach fröhlich davon. Fällt dir selbst das Leben aus, nickst du nur kurz ein.', en: 'When you bop a grumbler it goes POOF and the fog flies out. Afterwards the creature hops away happily. If your own health runs out, you just nod off for a moment.' },
];
