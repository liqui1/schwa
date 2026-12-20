/* Roach, English Phonetics and Phonology (2nd ed.), chapters 5–7: questions written for study, in our own words. */
(function(P){
const add=(k,arr)=>P[k].push(...arr);

/* [question, answer, [3 distractors], explanation, tag] */
add('terms',[
 ['When we study speech, we divide the continuous stream of sound into small pieces called…','segments',['phonemes','syllables','morphemes'],'"man" has three segments: m, æ, n.','ch5'],
 ['The complete set of phonemes of a language is called its…','phonemic system',['phonetic alphabet','allophonic set','suprasegmental system'],'Roach compares it to the fixed set of pieces in chess.','ch5'],
 ['According to Roach, how many phonemes does RP have?','44',['24','20','52'],'24 consonants and 20 vowels (12 pure vowels + 8 diphthongs).','ch5'],
 ['The b in "bad" may be voiceless or fully voiced with no change in meaning. The two realisations are in…','free variation',['complementary distribution','contrastive distribution','defective distribution'],'Either can be used in the same place without changing the word.','ch5'],
 ['Aspirated t in "tea" never occurs where unaspirated t in "eat" does, and vice versa. They are in…','complementary distribution',['free variation','contrastive distribution','phonotactic variation'],'Each realisation has its own set of contexts: these are allophones.','ch5'],
 ['Different realisations of the same phoneme are called…','allophones',['minimal pairs','segments','diacritics'],'e.g. aspirated and unaspirated allophones of t.','ch5'],
 ['Substituting æ for e in "bed" gives "bad". What does this show?','e and æ are different phonemes',['e and æ are allophones','e and æ are in free variation','æ is a diacritic'],'If swapping sounds changes the meaning, they are separate phonemes.','ch5'],
 ['Saying "bad" with cardinal vowel [a] instead of æ still gives "bad". What does this show?','they are realisations of the same phoneme',['they are different phonemes','they form a minimal pair','[a] is an English phoneme'],'No change in meaning = no phonemic difference.','ch5'],
 ['In Roach’s alphabet analogy, capital A and small a (one appears only where the other cannot) are like sounds in…','complementary distribution',['free variation','contrastive distribution','a minimal pair'],'A starts sentences and names; a never does.','ch5'],
 ['In the analogy, printed a and handwritten ɑ can replace each other freely. This is like…','free variation',['complementary distribution','contrastive distribution','assimilation'],'Swapping them never changes meaning.','ch5'],
 ['tʃ is written with two characters. How many phonemes is it?','one',['two','three','it depends on the word'],'A phoneme symbol may consist of two characters (t and ʃ).','ch5'],
 ['A transcription that uses only phoneme symbols is a…','phonemic transcription',['narrow phonetic transcription','broad phonetic transcription','orthographic transcription'],'Quick to learn, but it hides allophonic detail.','ch5'],
 ['A transcription with a lot of information about the exact quality of the sounds is a…','narrow phonetic transcription',['broad phonetic transcription','phonemic transcription','suprasegmental transcription'],'One with only a little more than a phonemic one is "broad phonetic".','ch5'],
 ['Symbols used to show precise phonetic values are placed in…','square brackets [ ]',['slant brackets / /','round brackets ( )','braces { }'],'Many books put phoneme symbols in slant brackets; Roach finds this unnecessary and leaves them unbracketed.','ch5'],
 ['Why does Roach write "bit" with ɪ and "beat" with iː?','to show both the quality and the length difference',['to show only the length difference','to show only the quality difference','because ɪ is easier to type'],'Different shape = quality; length mark = quantity.','ch5'],
 ['Studying how phonemes function and relate to one another (the abstract side) is…','phonology',['phonetics','orthography','acoustics'],'Chapters 2–4 were mainly phonetics.','ch5'],
 ['No English word begins with zbf and none ends in æh. This area of phonology studies…','phoneme sequences (syllable structure)',['suprasegmentals','free variation','allophones'],'Restrictions on sequences are best studied through syllables.','ch5'],
 ['"import" as a noun vs a verb, and "right" with rising vs falling pitch, are examples of…','suprasegmental contrasts',['phonemic contrasts','allophonic variation','free variation'],'Stress and intonation extend over several segments.','ch5'],
 ['Which set of words shows six short vowels contrasting between p and t?','pit, pet, pat, putt, pot, put',['pit, peat, pat, part, pot, port','pin, pen, pan, pun, pong, ping','tip, tap, top, tup, tep, tuck'],'/ɪ e æ ʌ ɒ ʊ/ each make a different word.','ch5'],
 ['In a phonetic transcription of "car", the k is written…','[kʰ]',['[k]','[ɡ̊]','[k̚]'],'Fortis plosive before a stressed vowel: aspirated.','ch5'],
 ['Which is Roach’s phonetic transcription of "speed"?','[spiːd̥]',['[spʰiːd]','[spi·t]','[sbiːd]'],'p after s is unaspirated; final d is devoiced; iː is full length before a lenis consonant.','ch5'],
 ['Which is Roach’s phonetic transcription of "stalk"?','[stɔ·k]',['[stʰɔːk]','[stɔːkʰ]','[stɔːɡ̊]'],'t after s is unaspirated; ɔː is shortened before fortis k.','ch5'],
 ['Which is Roach’s phonetic transcription of "toast"?','[tʰə̆ʊst]',['[təʊst]','[tʰəʊst]','[dʰəʊst]'],'Initial t aspirated; the diphthong is clipped before fortis s (Roach puts the breve on its first element, ə).','ch5'],
 ['Which is Roach’s phonetic transcription of "bad"?','[b̥æd̥]',['[bʰæd]','[bæ̆t]','[pæt]'],'Initial and final lenis plosives are devoiced; æ is not clipped.','ch5'],
 ['Consonants that can be continued for as long as you have air are called…','continuants',['plosives','affricates','obstruents'],'Fricatives are continuants; plosives are not.','ch6'],
 ['Fricatives are produced when air escapes…','through a small passage, making a hissing sound',['through the nose','after a complete closure is suddenly released','without any narrowing at all'],'Lower the tongue during a long s and the hiss stops.','ch6'],
 ['An affricate begins as a ___ and ends as a ___.','plosive, fricative',['fricative, plosive','nasal, fricative','plosive, approximant'],'"church" begins with t-closure released into ʃ.','ch6'],
 ['The plosive and fricative of an affricate must be made with the same articulators. They must be…','homorganic',['homophonous','heterorganic','fortis'],'t and ʃ (both made with the tongue blade against the alveolar ridge) are homorganic.','ch6'],
 ['Why is the kf in the middle of "breakfast" NOT an affricate?','k and f are not homorganic',['f is a lenis consonant','k is aspirated','it is not word-initial'],'They are made with different articulators.','ch6'],
 ['How many phonemes does "church" contain?','three: tʃ, ɜː, tʃ',['five: t, ʃ, ɜː, t, ʃ','four','two'],'Affricates count as single phonemes.','ch6'],
 ['Which English fricative has no fortis–lenis partner?','/h/',['/ʃ/','/θ/','/f/'],'It is glottal; the fortis/lenis distinction does not apply.','ch6'],
 ['Compared with lenis fricatives, fortis fricatives are…','articulated with more force and have louder friction',['always voiced','longer and quieter','made further back in the mouth'],'Lenis fricatives have little voicing initially and finally.','ch6'],
 ['In "ice" and "eyes", the aɪ is shorter in…','"ice", because s is fortis',['"eyes", because z is lenis','neither: they are the same length','"ice", because s is voiced'],'Fortis consonants shorten a preceding vowel.','ch6'],
 ['For /θ ð/, the tongue is normally placed…','inside the teeth: tip behind the lower teeth, blade against the upper teeth',['between the teeth, sticking out','against the alveolar ridge','against the soft palate'],'The between-the-teeth version is a teaching trick, not the normal articulation.','ch6'],
 ['Which pair of fricatives produces comparatively intense (strong) friction?','/s z/',['/f v/','/θ ð/','/h/ alone'],'/f v/ and /θ ð/ have weak friction.','ch6'],
 ['An important difference between /ʃ ʒ/ and /s z/ in RP is that /ʃ ʒ/…','are usually made with rounded lips and a wider air passage',['are made with the lips spread','are glottal','are never voiced'],'The tongue is also slightly further back.','ch6'],
 ['Where is /ʒ/ found most commonly?','in the middle of words, e.g. "measure", "usual"',['at the start of words','at the end of words','only in loanwords from German'],'Very few words begin or end with it.','ch6'],
 ['Phonetically, Roach describes /h/ as…','a voiceless vowel with the quality of the following vowel',['a voiced dental fricative','a velar approximant','a glottal stop'],'Phonologically it is a consonant.','ch6'],
 ['Between voiced sounds, as in "ahead", /h/ is pronounced with…','breathy voice',['creaky voice','no friction at all','aspiration'],'Learners don’t need to copy this, but must not drop h where RP has it.','ch6'],
 ['In RP, the voiceless sound some speakers use in "which", "why" is…','not treated as a phoneme (it is h + w, or just w)',['the phoneme /ʍ/','an allophone of /f/','a glottal stop'],'Roach excludes it from the RP system.','ch6'],
 ['The first sound of "huge" is phonetically [ç]. How is it usually transcribed phonemically?','/hj/',['/ç/','/h/','/j/'],'Treated as h + j by convention.','ch6'],
 ['The affricate /tʃ/ is…','slightly aspirated where p, t, k are aspirated',['never aspirated','always strongly aspirated','a lenis consonant'],'Not enough for learners to worry about.','ch6'],
 ['In "play", "tray", "quick", the l, r, w are…','devoiced after the fortis plosive',['fully voiced','nasalised','dropped'],'"tray" with a fully voiced r would sound like "dray".','ch6'],
 ['In "belt", "bump", "bent", "bank", the l, m, n, ŋ are…','shortened by the following fortis consonant',['lengthened','devoiced completely','deleted'],'Same effect as on vowels: pre-fortis clipping.','ch6'],
 ['Glottalisation means that a glottal stop occurs…','just before p, t, k or tʃ',['instead of every vowel','after every h','before every voiced consonant'],'e.g. nature [neɪʔtʃə], actor [æʔktə]; becoming more common in RP.','ch6'],
 ['The air passage in /s z/ is said to be ___, while in /ʃ ʒ/ it is ___.','grooved, slit',['slit, grooved','nasal, oral','wide, closed'],'From the chapter notes (Gimson, O’Connor).','ch6'],
 ['The basic characteristic of a nasal consonant is that…','air escapes through the nose because the soft palate is lowered',['air escapes over the sides of the tongue','there is a narrow gap causing friction','the vocal folds are closed'],'There is a complete closure in the mouth.','ch7'],
 ['The three nasals /m n ŋ/ correspond in place to which plosives?','/p b/, /t d/, /k ɡ/',['/f v/, /s z/, /h/','/p b/, /tʃ dʒ/, /k ɡ/','/b/, /d/, /j/'],'Bilabial, alveolar, velar.','ch7'],
 ['Which consonant can never occur at the beginning of an English word?','/ŋ/',['/m/','/l/','/w/'],'Possibly also /ʒ/, but /ŋ/ is the clear case.','ch7'],
 ['Why does "singer" have no /ɡ/ but "finger" does?','"singer" = sing + -er (ŋ at the end of a morpheme); "finger" is one morpheme',['"finger" is a noun','"singer" has a long vowel','"finger" is a loanword'],'ŋ without ɡ at a morpheme end; ŋɡ in the middle of a morpheme.','ch7'],
 ['Which words are the main exception to the ŋ / ŋɡ rule?','comparatives and superlatives like "longer", "longest"',['plurals like "songs"','past tenses like "banged"','"-ing" forms like "singing"'],'"longer" (comparative) /ˈlɒŋɡə/ has a /ɡ/.','ch7'],
 ['/ŋ/ is only ever found after which vowels?','short vowels: ɪ, e, æ, ʌ, ɒ',['long vowels','diphthongs','any vowel'],'Never after a long vowel or diphthong.','ch7'],
 ['Roach sums up /ŋ/ as…','phonetically simple but phonologically complex',['phonetically complex but phonologically simple','both simple','both complex'],'Easy to say; hard to describe where it occurs.','ch7'],
 ['A lateral consonant is one where…','the centre of the tongue closes against the roof and air escapes along the sides',['air escapes through the nose','the tip curls back','there is friction at the glottis'],'For /l/ the contact is at the alveolar ridge.','ch7'],
 ['Clear l and dark l are…','allophones of /l/ in complementary distribution',['two separate phonemes','in free variation','found only in American English'],'Clear before vowels; dark before consonants or a pause.','ch7'],
 ['Dark l has a quality similar to…','an [u] vowel, with the back of the tongue raised',['an [i] vowel, with the front of the tongue raised','a nasal vowel','a fricative'],'Clear l resembles [i].','ch7'],
 ['After p or k at the start of a stressed syllable (as in "play", "clean"), /l/ is…','devoiced',['dark','syllabic','nasalised'],'Like aspiration spilling into the next sound.','ch7'],
 ['The RP /r/ is described as a…','post-alveolar approximant',['alveolar trill','uvular fricative','alveolar tap'],'The tip approaches the alveolar area but never touches.','ch7'],
 ['A consonant made with the tongue tip slightly curled back is called…','retroflex',['lateral','velar','labial-velar'],'Typical of the RP /r/ articulation.','ch7'],
 ['In "press", "tress", "cress", the /r/ is…','voiceless and slightly fricative',['fully voiced','silent','a tap'],'This happens after p, t, k at the start of a syllable.','ch7'],
 ['In RP, /r/ only occurs…','before vowels',['before consonants','at the end of words','after long vowels'],'"car" /kɑː/, "hard" /hɑːd/ have no /r/.','ch7'],
 ['Accents that pronounce /r/ before a pause or a consonant (e.g. most American, Scottish) are…','rhotic',['non-rhotic','retroflex','lateral'],'RP is non-rhotic.','ch7'],
 ['Why are /j w/ treated as consonants phonologically?','they only occur before vowels, and we say "a year", "the way" with the pre-consonant forms',['they have strong friction','they can end a syllable','they are made with complete closure'],'Phonetically they are vowel-like (j ≈ iː, w ≈ uː).','ch7'],
 ['Another name for /j w/ used by many writers is…','semivowels',['liquids','affricates','glides of friction'],'Roach prefers "approximants".','ch7'],
 ['In "pure", "tune", "queue", "twin", the /j w/ are…','devoiced and slightly fricative',['dropped','fully voiced','nasalised'],'After p, t, k at the start of a syllable.','ch7'],
 ['For place of articulation, Roach classes /j/ as ___ and /w/ as ___ in his chart.','palatal, bilabial',['velar, labiodental','alveolar, bilabial','palatal, glottal'],'Many courses call /w/ labial-velar; Roach’s Table 2 puts it under bilabial.','ch7'],
 ['Which is a minimal pair supporting /ŋ/ as a separate phoneme?','sin – sing',['sing – singer','finger – singer','long – longer'],'Also sinner – singer.','ch7'],
 ['In accents with "sing" pronounced /sɪŋɡ/ (e.g. the Midlands), /ŋ/ can be analysed as…','an allophone of /n/ before /k ɡ/',['a separate phoneme','an allophone of /m/','a vowel'],'This is the first argument against ŋ as a phoneme.','ch7'],
 ['"rain-coat" can be pronounced [reɪŋkəʊt], but "tram-car" stays [træmkɑː]. This shows that…','n (not m) turns into ŋ before k or ɡ',['m turns into ŋ before k','k turns into ɡ','both nasals become velar'],'Rule 1: n is realised as [ŋ] before k or ɡ.','ch7'],
 ['Rule 2 in the ŋ argument says…','ɡ is deleted after ŋ before a morpheme boundary',['n becomes m before p','ŋ is deleted at the end of words','k is inserted after ŋ'],'It applies to "sing", "singer" but not "finger".','ch7'],
 ['"longer" (a person who longs) vs "longer" (comparative) differ as…','/ˈlɒŋə/ vs /ˈlɒŋɡə/',['/ˈlɒŋɡə/ vs /ˈlɒŋə/','/ˈlɒnɡə/ vs /ˈlɒŋə/','they are pronounced the same'],'A real minimal pair from the chapter notes.','ch7'],
 ['For "banner", what does the soft palate do?','raised for b and æ, lowered for n, raised again for ə',['lowered throughout','raised throughout','lowered for b, raised for n'],'From Roach’s answer key.','ch7'],
 ['For "angle", what does the soft palate do?','raised for æ, lowered for ŋ, raised for ɡ and l',['lowered for æ and l','raised throughout','lowered for ɡ'],'From Roach’s answer key.','ch7']
]);

/* [statement, answer, explanation, tag] */
add('tf',[
 ['The number of phonemic symbols must equal the number of phonemes in the language.',true,'Like keys on a typewriter.','ch5'],
 ['Phonemes are concrete physical sounds.',false,'Phonemes are abstract; their realisations are concrete.','ch5'],
 ['Allophones of one phoneme can change the meaning of a word.',false,'Swapping allophones never changes meaning.','ch5'],
 ['A phonemic transcription can show aspiration.',false,'That needs phonetic symbols or diacritics in [ ].','ch5'],
 ['Phonetics is mainly concerned with describing the sounds we use in speaking.',true,'Phonology studies how they function.','ch5'],
 ['Stress and intonation are suprasegmental features.',true,'They extend over several segments.','ch5'],
 ['Different books on RP have sometimes used different symbols for the same phoneme.',true,'e.g. a or æ for the vowel in "cat".','ch5'],
 ['Plosives are continuants.',false,'Fricatives are continuants; plosives are not.','ch6'],
 ['Every sequence of a plosive plus a fricative is an affricate.',false,'They must be homorganic and act as a unit.','ch6'],
 ['/ts/ could also count as an affricate because t and s are homorganic.',true,'Roach mentions this possibility.','ch6'],
 ['/tʃ/ and /dʒ/ are the only two affricate phonemes of English.',true,'They form a fortis/lenis pair.','ch6'],
 ['The friction noise of /v/ is scarcely audible.',true,'Labiodental friction is weak, especially for v.','ch6'],
 ['Lenis fricatives are fully voiced in initial and final positions.',false,'They have little or no voicing there; voiced between voiced sounds.','ch6'],
 ['/ʒ/ is common at the beginning of English words.',false,'Very few words begin with it, mostly French loans.','ch6'],
 ['/h/ always takes the quality of the vowel that follows it.',true,'You could tell "hit" from "hat" by the h alone.','ch6'],
 ['Most English speakers drop /h/ in unstressed "her", "him", "has".',true,'Even careful speakers do.','ch6'],
 ['The place of articulation of /tʃ/ is further back than that of the plosive /t/.',true,'It is palato-alveolar.','ch6'],
 ['Foreign learners must learn glottalisation to sound like RP.',false,'Roach says it’s simpler to keep the conservative pronunciation.','ch6'],
 ['Voiceless fricatives are always produced with an open glottis.',true,'Airflow is essential for friction.','ch6'],
 ['Roach suggests /ð/ often has so little friction it is more like a weak dental plosive.',true,'From the chapter notes.','ch6'],
 ['All nasals, laterals and approximants are continuants.',true,'They also usually have no friction.','ch7'],
 ['For all English sounds except nasals, the soft palate is raised.',true,'This blocks air from the nose.','ch7'],
 ['In RP, words spelt with final "ng" always end in /ŋ/ with no /ɡ/.',true,'sing /sɪŋ/, long /lɒŋ/.','ch7'],
 ['"finger" and "singer" rhyme in RP.',false,'/ˈfɪŋɡə/ vs /ˈsɪŋə/.','ch7'],
 ['/ŋ/ can follow a diphthong.',false,'Only short vowels ɪ e æ ʌ ɒ.','ch7'],
 ['Dark l is found before vowels.',false,'Dark l: before consonants or a pause.','ch7'],
 ['The RP /r/ involves the tongue tip touching the alveolar ridge.',false,'It approaches but never makes contact.','ch7'],
 ['The lips are usually slightly rounded for RP /r/.',true,'Too much rounding makes it sound like w.','ch7'],
 ['RP is a rhotic accent.',false,'It is non-rhotic: r only before vowels.','ch7'],
 ['/j/ is articulated much like a very short close front vowel.',true,'And /w/ like a short uː.','ch7'],
 ['/j w/ should be pronounced as fricatives.',false,'That is a common mispronunciation.','ch7'],
 ['No English word begins with /pw/.',true,'Noted in the chapter.','ch7']
]);

add('sorts',[
 {q:'Free variation or complementary distribution?',bins:['free variation','complementary distribution'],tag:'ch5',
  items:[['voiced or voiceless b in "bad"',0],['released or unreleased final p in "stop"',0],['printed a vs handwritten ɑ',0],['aspirated t in "tea" vs unaspirated t in "eat"',1],['clear l in "lea" vs dark l in "eel"',1],['capital A vs small a',1]],
  x:'Free variation: either can occur in the same place. Complementary: each has its own contexts, so they never compete.'},
 {q:'Phonemic or phonetic?',bins:['phonemic','phonetic'],tag:'ch5',
  items:[['/tiː/',0],['/ʃɪp/',0],['/ˈmeʒə/',0],['[tʰiː]',1],['[ɫ]',1],['[spiːd̥]',1]],
  x:'Slant brackets and plain phoneme symbols = phonemic; square brackets with allophonic detail = phonetic.'},
 {q:'Fortis or lenis fricative?',bins:['fortis','lenis'],tag:'ch6',
  items:[['/f/',0],['/θ/',0],['/s/',0],['/ʃ/',0],['/v/',1],['/ð/',1],['/z/',1],['/ʒ/',1]],
  x:'Fortis f θ s ʃ, lenis v ð z ʒ. /h/ is neither.'},
 {q:'Is the vowel clipped by a fortis fricative?',bins:['clipped (fortis follows)','full length (lenis follows)'],tag:'ch6',
  items:[['ice',0],['safe',0],['half',0],['loose',0],['eyes',1],['save',1],['halve',1],['lose',1]],
  x:'Fortis fricatives shorten a preceding vowel, just like fortis plosives: "ice" has a shorter aɪ than "eyes".'},
 {q:'Is the l, r, w or j devoiced?',bins:['devoiced (after p, t, k)','voiced'],tag:'ch6',
  items:[['play',0],['tray',0],['quick',0],['tune',0],['lay',1],['ray',1],['wick',1],['dray',1]],
  x:'After a fortis plosive at the start of a syllable, l r w j lose their voicing.'},
 {q:'ŋ alone or ŋ + ɡ?',bins:['ŋ (no ɡ)','ŋɡ'],tag:'ch7',
  items:[['singer',0],['hanger',0],['singing',0],['song',0],['finger',1],['anger',1],['longer (comparative)',1],['hunger',1]],
  x:'At the end of a morpheme ŋ has no ɡ (sing+er); inside a morpheme it is ŋɡ (finger). Comparatives are the exception.'},
 {q:'Is the spelt r pronounced in RP?',bins:['r pronounced (before a vowel)','no r (non-rhotic)'],tag:'ch7',
  items:[['red',0],['arrive',0],['hearing',0],['very',0],['car',1],['ever',1],['hard',1],['cares',1]],
  x:'In RP /r/ only occurs before a vowel.'},
 {q:'Which articulation? Sort the consonants.',bins:['nasal','lateral','approximant'],tag:'ch7',
  items:[['/m/',0],['/n/',0],['/ŋ/',0],['/l/',1],['/r/',2],['/w/',2],['/j/',2]],
  x:'Roach’s answer key: nasals m n ŋ, lateral l, approximants r w j.'}
]);

add('pairs',[
 {q:'Tap every real minimal pair for /n/ vs /ŋ/.',tag:'ch7',o:[['sin','sing',1],['sinner','singer',1],['ban','bang',1],['ton','tongue',1],['win','wing',1],['thin','thing',1],['sing','sink',0],['sin','sit',0]],
  x:'sing–sink adds /k/; sin–sit is /n/ vs /t/.'},
 {q:'Tap every real minimal pair for /s/ vs /ʃ/.',tag:'ch6',o:[['sip','ship',1],['sore','shore',1],['mass','mash',1],['see','she',1],['seat','sheet',1],['save','shave',1],['sip','chip',0],['ice','eyes',0]],
  x:'sip–chip is /s/ vs /tʃ/; ice–eyes is /s/ vs /z/.'},
 {q:'Tap every real minimal pair for /f/ vs /v/.',tag:'ch6',o:[['fan','van',1],['safer','saver',1],['half','halve',1],['fine','vine',1],['ferry','very',1],['leaf','leave',1],['fat','vet',0],['few','view',1]],
  x:'fat–vet differs in two sounds.'}
]);

add('orders',[
 {q:'Order the English fricatives’ places of articulation from front to back.',tag:'ch6',items:['labiodental','dental','alveolar','palato-alveolar','glottal'],x:'f v → θ ð → s z → ʃ ʒ → h.'},
 {q:'Put the stages of "church" /tʃ/ in order.',tag:'ch6',items:['closure (like t)','hold','release into ʃ-like friction'],x:'An affricate starts like a plosive and is released into a fricative.'},
 {q:'Soft palate in "mid": put the events in order.',tag:'ch7',items:['lowered for m','raised for ɪ','stays raised for d'],x:'From Roach’s answer key: lowered during m, then raised for the rest.'}
]);

/* chapter words (BrE, Roach answer key where given) */
P.words.push(
 ['fishes','ˈfɪʃɪz',0],['shaver','ˈʃeɪvə',0],['sixth','sɪksθ',0],['these','ðiːz',0],['achieves','əˈtʃiːvz',0],['others','ˈʌðəz',0],['ahead','əˈhed',0],
 ['steering','ˈstɪərɪŋ',0],['breadcrumb','ˈbredkrʌm',0],['anger','ˈæŋɡə',0],['bought','bɔːt',0],['nineteen','ˌnaɪnˈtiːn',0],
 ['speed','spiːd',0],['partake','pɑːˈteɪk',0],['toast','təʊst',0],['stalk','stɔːk',0],['appeared','əˈpɪəd',0],
 ['hanger','ˈhæŋə',0],['longer','ˈlɒŋɡə',0],['longest','ˈlɒŋɡɪst',0],['younger','ˈjʌŋɡə',0],['singing','ˈsɪŋɪŋ',0],['hunger','ˈhʌŋɡə',0],['song','sɒŋ',0],['hang','hæŋ',0],
 ['thumb','θʌm',0],['thus','ðʌs',0],['ether','ˈiːθə',0],['breath','breθ',0],['sip','sɪp',0],['zip','zɪp',0],['facing','ˈfeɪsɪŋ',0],['phasing','ˈfeɪzɪŋ',0],
 ['rice','raɪs',0],['rise','raɪz',0],['Russia','ˈrʌʃə',0],['Irish','ˈaɪrɪʃ',0],['greenhouse','ˈɡriːnhaʊs',0],['huge','hjuːdʒ',0],['human','ˈhjuːmən',0],
 ['which','wɪtʃ',0],['whale','weɪl',0],['belt','belt',0],['bump','bʌmp',0],['bent','bent',0],['play','pleɪ',0],['tray','treɪ',0],
 ['catching','ˈkætʃɪŋ',0],['riches','ˈrɪtʃɪz',0],['actor','ˈæktə',0],['petrol','ˈpetrəl',0],['football','ˈfʊtbɔːl',0],
 ['banner','ˈbænə',0],['mid','mɪd',0],['angle','ˈæŋɡl',0],['eel','iːl',0],['eels','iːlz',0],['press','pres',0],['tune','tjuːn',0],['queue','kjuː',0],['twin','twɪn',0],
 ['arrive','əˈraɪv',0],['hearing','ˈhɪərɪŋ',0],['ever','ˈevə',0],['hard','hɑːd',0],['verse','vɜːs',0],['cares','keəz',0],
 ['fan','fæn',0],['van','væn',0],['safer','ˈseɪfə',0],['saver','ˈseɪvə',0],['halve','hɑːv',0],['ice','aɪs',0],['eyes','aɪz',0],
 ['pit','pɪt',0],['bad','bæd',0],['pet','pet',0],['pat','pæt',0],['pot','pɒt',0],['man','mæn',0],['mine','maɪn',0],['tea','tiː',0],['eat','iːt',0],['breakfast','ˈbrekfəst',0]
);

P.chapters={
 ch5:{words:['speed','partake','book','goat','car','bad','appeared','toast','stalk','pit','pet','pat','pot','put','man','mine','tea','eat','bed']},
 ch6:{words:['fishes','shaver','sixth','these','achieves','others','measure','ahead','thumb','thus','ether','breath','sip','zip','facing','phasing','rice','rise','Russia','Irish','greenhouse','huge','human','which','church','judge','nature','catching','riches','fan','van','safer','saver','halve','ice','eyes','breakfast'],sounds:['f','v','θ','ð','s','z','ʃ','ʒ','h','tʃ','dʒ']},
 ch7:{words:['sofa','verse','steering','breadcrumb','square','anger','bought','nineteen','finger','singer','hanger','longer','longest','younger','singing','hunger','song','hang','sing','long','banner','mid','angle','eel','eels','press','tune','queue','twin','arrive','hearing','ever','hard','cares','red','car','here','pure','yes','wet'],sounds:['m','n','ŋ','l','r','w','j']}
};
/* is there a ɡ after ŋ? [word, has ɡ] */
P.ngRule=[['finger',1],['anger',1],['longer (comparative)',1],['longest',1],['younger',1],['stronger',1],['hunger',1],['English',1],['singer',0],['hanger',0],['singing',0],['longing',0],['sing',0],['hang',0],['song',0],['bang',0],['ringing',0],['longer (person who longs)',0]];
/* is the spelt r pronounced in RP? */
P.rRule=[['red',1],['arrive',1],['hearing',1],['very',1],['carry',1],['sorry',1],['bring',1],['story',1],['car',0],['ever',0],['here',0],['hard',0],['verse',0],['cares',0],['farm',0],['bird',0],['four',0],['north',0]];

P.notes.ch5=['A phoneme is an abstract unit; allophones are its concrete realisations (aspirated and unaspirated t).','Swapping phonemes changes meaning (bed → bad); swapping allophones does not.','Free variation: either realisation in the same place (voiced or voiceless b in "bad"). Complementary distribution: each has its own contexts (tea vs eat).','RP has 44 phonemes. tʃ is one phoneme written with two characters.','Phonemic transcription uses only phoneme symbols; phonetic (narrow or broad) adds detail in [ ].','Phonology = how phonemes function: the phonemic system, phoneme sequences, suprasegmentals (stress, intonation).'];
P.notes.ch6=['Fricatives: air through a narrow passage makes hissing; they are continuants.','Affricates start as a plosive and end as a fricative made with the same articulators (homorganic): tʃ, dʒ.','Fortis f θ s ʃ vs lenis v ð z ʒ. /h/ has no partner. Fortis consonants clip a preceding vowel (ice vs eyes).','θ ð: tongue inside the teeth. s z: strong friction. ʃ ʒ: further back, wider passage, rounded lips. ʒ: mostly medial.','h = a voiceless vowel phonetically; breathy between voiced sounds. "huge" = /hj/; "which" ʍ is not an RP phoneme.','p t k devoice following l r w j (play, tray, quick). Glottalisation: ʔ before p t k tʃ (nature, actor).'];
P.notes.ch7=['Nasals: soft palate lowered, complete closure in the mouth: m (bilabial), n (alveolar), ŋ (velar).','ŋ: never word-initial; only after short vowels ɪ e æ ʌ ɒ.','ŋ at the end of a morpheme has no ɡ (sing, singer); inside a morpheme it’s ŋɡ (finger). Exception: longer, longest.','l is lateral: clear before vowels, dark ([u]-like) before consonants or a pause; devoiced after p, k.','r is a post-alveolar approximant (no contact, slightly retroflex). RP is non-rhotic: r only before vowels.','j w are approximants (semivowels): vowel-like phonetically, consonants phonologically ("a year", "the way").'];
})(window.PQ);
