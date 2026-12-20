/* Study room content: theory pages, glossary, classic mix-ups. Written for study in our own words
   from the course handouts and Roach, English Phonetics and Phonology (2nd ed.).
   Markup: {{term}} or {{shown text|glossary key}} = tappable glossary term; lines starting "• " = bullets; /…/ and […] = IPA. */
window.PQ.theory={
pages:[
 {id:'anat',title:'Speech organs',sub:'How air becomes speech',sections:[
  {h:'The airstream',fig:'flow',body:['English sounds use an {{egressive pulmonic airstream|airstream}}: air pushed out from the {{lungs}}. It travels up the {{trachea}}, through the {{larynx}} and {{pharynx}}, and leaves through the {{oral cavity}} or the {{nasal cavity}}.']},
  {h:'The larynx and voicing',body:['The {{larynx}} (krtań) is made mostly of cartilage. Inside it are the {{vocal folds}}; the gap between them is the {{glottis}} (głośnia).','• Folds vibrating → {{voicing}} (voiced sounds such as /b z/).','• Folds apart → voiceless sounds (/p s/), and /h/ is friction at the narrowed glottis.','• Folds firmly closed, then released → the {{glottal stop}} [ʔ].','The {{epiglottis}} is a flap that covers the larynx when you swallow.']},
  {h:'Above the larynx',fig:'mouth',body:['Tap the parts on the diagram. From front to back along the roof of the mouth: upper teeth → {{alveolar ridge}} → {{hard palate}} → {{soft palate|velum}} (velum) → {{uvula}} at its end.','The tongue is divided into tip, blade, front, back and root. The part that moves is the active articulator; the part it moves towards is the passive one.']},
  {h:'Oral or nasal?',fig:'velum',body:['The {{velum}} works like a door. Raised, it closes the nose: air goes only through the mouth (oral sounds). Lowered, air can go out through the nose: the {{nasal}} consonants /m n ŋ/.']}
 ]},
 {id:'cons',title:'Describing consonants',sub:'Voicing + place + manner',sections:[
  {h:'The three-term label',body:['Every consonant gets three labels, always in this order: {{voicing}}, {{place of articulation}}, {{manner of articulation}}.','• /p/ = voiceless bilabial plosive','• /ð/ = voiced dental fricative','• /ŋ/ = voiced velar nasal','{{fortis}} is the name for the voiceless set (/p t k f θ s ʃ tʃ/) and {{lenis}} for the voiced set (/b d ɡ v ð z ʒ dʒ/), which is often only partly voiced.']},
  {h:'Places of articulation',fig:'places',body:['Tap a place to see where it is and which sounds use it. Bilabial and labio-dental use the lips; dental, alveolar and palato-alveolar use the tongue tip or blade; palatal and velar use the front and back of the tongue; glottal happens in the larynx.']},
  {h:'Manners of articulation',fig:'manners',body:['• {{plosive}}: complete closure, air builds up, sudden release (/p b t d k ɡ/).','• {{affricate}}: complete closure, slow release with friction (/tʃ dʒ/).','• {{nasal}}: complete closure in the mouth, velum lowered (/m n ŋ/).','• {{fricative}}: a narrow gap, air hisses through (/f v θ ð s z ʃ ʒ h/).','• {{approximant}}: articulators close, but not enough for friction (/w j r/).','• {{lateral}}: tongue tip touches the ridge, air escapes along the sides (/l/).']},
  {h:'The consonant chart',fig:'cchart',body:['Tap any symbol to hear an example word. In each cell the voiceless (fortis) sound comes first.']},
  {h:'Diacritics',body:['{{Diacritics|diacritic}} are small marks added to symbols to show detail:','• [pʰ] aspirated  • [n̪] dental  • [d̥] devoiced  • [p̚] unreleased  • [n̩] syllabic  • [ɫ] dark l','The glottal stop has its own symbol [ʔ]. It looks like a question mark without the dot. Don’t confuse it with /ʌ/.']}
 ]},
 {id:'vow',title:'Describing vowels',sub:'Height, position, tense or lax, lips',sections:[
  {h:'Four features',body:['A vowel is described by tongue height, tongue position (advancement) and lip position, plus tense or lax:','• height: high (close), mid, low (open)','• position: front, central, back','• {{tense}} (long, /iː ɑː ɔː uː ɜː/) or {{lax}} (short)','• lips: spread, neutral, {{rounded}}','Example: /uː/ is a high back tense vowel with rounded lips.']},
  {h:'The vowel chart',fig:'vchart',body:['The chart is a map of the mouth: front on the left, back on the right, close at the top. Tap any vowel to hear it. Long and short pairs differ in quality as well as length: /iː/ is higher and more front than /ɪ/.']},
  {h:'Diphthongs',fig:'glides',body:['A {{diphthong}} glides from one vowel towards another; the first element is stronger and longer.','• {{Closing|closing diphthong}} diphthongs glide towards /ɪ/ (eɪ aɪ ɔɪ) or /ʊ/ (əʊ aʊ).','• {{Centring|centring diphthong}} diphthongs glide towards /ə/ (ɪə eə ʊə).','A vowel that does not glide is a {{monophthong}} (pure vowel).']},
  {h:'Schwa and cardinal vowels',body:['{{schwa}} /ə/ is the most common English vowel and is only found in unstressed syllables. {{cardinal vowels}} are fixed reference points used to describe the vowels of any language.']}
 ]},
 {id:'trans',title:'Transcription',sub:'Writing BrE phonemically',sections:[
  {h:'Phonemic vs phonetic',body:['{{phonemic transcription}} goes in slashes and uses only phoneme symbols: /kæt/. {{phonetic transcription}} goes in square brackets and can add detail: [kʰæt].','Heads-up: your course handout uses "broad" to mean phonemic transcription, while Roach uses "broad phonetic" for just a little more detail than phonemic. Check which one your teacher expects.']},
  {h:'Symbol traps',fig:'traps',body:['These are the vowels that most often go wrong in tests. The spelling misleads you, so learn the sound.']},
  {h:'Non-rhotic British English',body:['RP is {{non-rhotic|rhotic}}: /r/ is only pronounced before a vowel. So "park" is /pɑːk/, "bear" /beə/, "turn" /tɜːn/: no r symbol at all.']},
  {h:'Stress and weak vowels',body:['Put ˈ before the stressed syllable: "computer" /kəmˈpjuːtə/. Unstressed syllables often have /ə/ or /i/ ("happy" /ˈhæpi/). Syllabic consonants have no vowel: "table" /ˈteɪbl̩/ (the mark under l shows it is syllabic).']}
 ]},
 {id:'phon',title:'Phonemes and allophones',sub:'Aspiration, VOT, clipping',sections:[
  {h:'Phoneme vs allophone',fig:'tree',body:['A {{phoneme}} is an abstract unit that can change meaning (/p/ vs /b/: "pin" vs "bin"). Its {{allophones|allophone}} are the actual sounds you produce: [pʰ] in "pin", [p] in "spin". Swapping allophones never changes the word.']},
  {h:'Kinds of distribution',body:['• {{contrastive distribution}}: same environment, different meaning → separate phonemes (proved by a {{minimal pair}}).','• {{complementary distribution}}: each sound has its own environments → allophones.','• {{free variation}}: either sound in the same place, no change in meaning.','• {{defective distribution}}: a phoneme with gaps, e.g. /ŋ/ never begins a word.']},
  {h:'Aspiration and VOT',fig:'vot',body:['{{VOT}} (voice onset time) is the time between the release of a plosive and the start of voicing. When it is long, you hear {{aspiration}}: a puff of air after fortis /p t k/ at the start of a stressed syllable. After /s/ there is no aspiration.']},
  {h:'Pre-fortis clipping',fig:'clip',body:['Vowels (and /l m n ŋ/) are shortened before a fortis consonant. This is {{pre-fortis clipping}}. "beat" has a shorter /iː/ than "bead". This length difference is a key cue to whether the final consonant is /t/ or /d/.']},
  {h:'The phases of a plosive',fig:'phases',body:['A plosive has four phases: closure (articulators meet), hold (air pressure builds), release (plosion) and post-release.']}
 ]},
 {id:'ch5',title:'Roach 5: The phoneme',sub:'Abstract units and their realisations',sections:[
  {h:'Segments and phonemes',body:['We cut the stream of speech into {{segments|segment}}: "man" = m + æ + n. RP has 44 phonemes, and together they form the {{phonemic system}}. Roach compares it to the pieces in chess: their exact shape doesn’t matter, but the set does.']},
  {h:'Realisations',fig:'tree',body:['The phoneme is abstract; each actual pronunciation is a realisation ({{allophone}}). Roach’s alphabet analogy:','• A and a: one appears only where the other can’t → like {{complementary distribution}}.','• printed a and handwritten ɑ: interchangeable → like {{free variation}}.']},
  {h:'Free vs complementary',fig:'distrib',body:['The b in "bad" can be voiceless or fully voiced with no change in meaning: free variation. The aspirated t of "tea" and the unaspirated t of "eat" never swap places: complementary distribution.']},
  {h:'Symbols and transcription',body:['A phoneme symbol may have two characters: /tʃ/ is one phoneme. {{phonemic transcription}} uses only phoneme symbols. {{phonetic transcription}} adds detail in [ ]: narrow if it shows a lot, broad if only a little more than phonemic.','Roach writes "bit" with ɪ and "beat" with iː to show both the quality and the length difference.']},
  {h:'Phonology',body:['{{phonology}} studies the abstract side: the phonemic system, the sequences allowed (no English word starts with zbf; this is {{phonotactics}}), and {{suprasegmental}} features such as stress ("import" as a noun vs a verb) and intonation.']}
 ]},
 {id:'ch6',title:'Roach 6: Fricatives and affricates',sub:'Hiss, homorganic pairs and /h/',sections:[
  {h:'Fricatives',body:['A {{fricative}} forces air through a narrow gap, producing a hiss. Fricatives are {{continuants|continuant}}: you can hold them as long as your breath lasts. Plosives can’t be held.']},
  {h:'Affricates',fig:'affricate',body:['An {{affricate}} starts as a plosive and ends as a fricative. The two parts must be {{homorganic}} (made with the same articulators). That’s why /tʃ/ in "church" is an affricate but the kf in "breakfast" is not. "church" /tʃɜːtʃ/ is three phonemes.']},
  {h:'The English fricatives',fig:'fric',body:['Each place has a fortis–lenis pair except glottal /h/. Fortis fricatives are stronger and louder, and they clip a preceding vowel: "ice" has a shorter /aɪ/ than "eyes".','• /f v/ labiodental: weak friction','• /θ ð/ dental: the tongue is normally inside the teeth, not between them','• /s z/ alveolar: strong friction','• /ʃ ʒ/ palato-alveolar: further back, wider passage, rounded lips; /ʒ/ is mostly found in the middle of words']},
  {h:'/h/',body:['Phonetically /h/ is a voiceless vowel with the quality of the vowel that follows it. Phonologically it is a consonant. Between voiced sounds ("ahead") it has breathy voice. "huge" begins with [ç], transcribed /hj/. The voiceless "wh" [ʍ] is not an RP phoneme.']},
  {h:'Fortis effects and glottalisation',body:['• /p t k/ devoice a following /l r w j/: "play", "tray", "quick". A voiced r in "tray" would sound like "dray".','• /l m n ŋ/ are clipped before fortis consonants: "belt", "bent", "bank".','• {{glottalisation}}: a glottal stop just before /p t k tʃ/, as in "nature" [neɪʔtʃə] and "actor" [æʔktə].']}
 ]},
 {id:'ch7',title:'Roach 7: Nasals and other consonants',sub:'/m n ŋ/, /l/, /r/, /j w/',sections:[
  {h:'Nasals',fig:'velum',body:['For a {{nasal}} the soft palate is lowered and the mouth is completely closed, so air leaves through the nose. The three closures match the plosives: /m/ like /p b/ (bilabial), /n/ like /t d/ (alveolar), /ŋ/ like /k ɡ/ (velar).']},
  {h:'The /ŋ/ puzzle',fig:'ngsplit',body:['/ŋ/ never begins a word and only follows short vowels (ɪ e æ ʌ ɒ). Where you hear /ŋ/ vs /ŋɡ/ depends on morphemes:','• end of a morpheme → /ŋ/: "sing", "sing|er", "hang|er"','• inside one morpheme → /ŋɡ/: "finger", "anger"','• exception: comparatives and superlatives keep /ɡ/: "longer" /ˈlɒŋɡə/, "longest".','It is phonetically simple but phonologically complex.']},
  {h:'Clear and dark /l/',fig:'ldark',body:['/l/ is a {{lateral}}: the centre of the tongue closes against the ridge, and air escapes along the sides. {{clear l}} comes before vowels ("lea") and sounds like [i]; {{dark l}} comes before consonants or a pause ("eel", "eels") and sounds like [u]. They are allophones in complementary distribution. After /p k/, /l/ is devoiced ("play", "clean").']},
  {h:'/r/',body:['The RP /r/ is a post-alveolar {{approximant}}: the tongue tip comes close to the ridge but never touches it. The tip is often slightly curled back ({{retroflex}}) and the lips are slightly rounded. After /p t k/ it is voiceless and slightly fricative ("press"). RP is non-rhotic: /r/ only before a vowel. Most American and Scottish accents are {{rhotic}}.']},
  {h:'/j/ and /w/',body:['Also called {{semivowels|semivowel}}. Phonetically they are like very short /iː/ and /uː/, but phonologically they are consonants: we say "a year", "a way", "the year" (not "an", not /ði/). After /p t k/ they are devoiced: "pure", "tune", "queue", "twin". Roach classes /j/ as palatal and /w/ as bilabial.']}
 ]}
],

/* [key, definition, Polish, page] */
glossary:[
 ['airstream','The flow of air used to make sounds. English uses an egressive pulmonic airstream: air pushed out from the lungs.','strumień powietrza','anat'],
 ['lungs','Where the airstream starts.','płuca','anat'],
 ['trachea','The windpipe, carrying air between the lungs and the larynx.','tchawica','anat'],
 ['larynx','The structure in the throat, mostly cartilage, that contains the vocal folds.','krtań','anat'],
 ['pharynx','The tube behind the tongue root, above the larynx.','gardło (jama gardłowa)','anat'],
 ['oral cavity','The space inside the mouth.','jama ustna','anat'],
 ['nasal cavity','The space behind the nose; air passes through it when the velum is lowered.','jama nosowa','anat'],
 ['vocal folds','Two folds of tissue in the larynx; their vibration produces voicing.','fałdy (struny) głosowe','anat'],
 ['glottis','The space between the vocal folds.','głośnia','anat'],
 ['epiglottis','A flap that closes over the larynx when you swallow.','nagłośnia','anat'],
 ['alveolar ridge','The bump just behind the upper front teeth.','wałek dziąsłowy','anat'],
 ['hard palate','The bony "roof of the mouth".','podniebienie twarde','anat'],
 ['velum','The soft palate: raised for oral sounds, lowered for nasals.','podniebienie miękkie','anat'],
 ['uvula','The small fleshy end of the soft palate.','języczek','anat'],
 ['voicing','Vibration of the vocal folds during a sound.','dźwięczność','anat'],
 ['glottal stop','[ʔ]: the vocal folds close firmly, then release. No vibration.','zwarcie krtaniowe','anat'],
 ['place of articulation','Where in the vocal tract the sound is made (bilabial, alveolar, velar…).','miejsce artykulacji','cons'],
 ['manner of articulation','How the sound is made: plosive, fricative, nasal…','sposób artykulacji','cons'],
 ['fortis','Strong, voiceless consonants: /p t k f θ s ʃ tʃ/. They clip a preceding vowel.','spółgłoska mocna (fortis)','cons'],
 ['lenis','Weak, voiced consonants: /b d ɡ v ð z ʒ dʒ/, often partly devoiced.','spółgłoska słaba (lenis)','cons'],
 ['plosive','Complete closure, air pressure builds, sudden release.','spółgłoska zwarto-wybuchowa','cons'],
 ['affricate','Complete closure released slowly into friction; the parts are homorganic.','spółgłoska zwarto-szczelinowa','ch6'],
 ['fricative','Air forced through a narrow gap, producing hissing friction.','spółgłoska szczelinowa','ch6'],
 ['nasal','Complete closure in the mouth with the velum lowered, so air leaves through the nose.','spółgłoska nosowa','ch7'],
 ['approximant','Articulators come close but not enough to cause friction: /w j r/.','aproksymanta (spółgłoska półotwarta)','cons'],
 ['lateral','Air escapes along the sides of the tongue: /l/.','spółgłoska boczna','ch7'],
 ['diacritic','A small mark added to a symbol to show detail, e.g. ʰ for aspiration.','znak diakrytyczny','cons'],
 ['tense','Long vowels: /iː ɑː ɔː uː ɜː/.','samogłoska napięta','vow'],
 ['lax','Short vowels: /ɪ e æ ʌ ɒ ʊ ə/.','samogłoska nienapięta (luźna)','vow'],
 ['rounded','Lips pushed into a circle, as for /uː ʊ ɔː ɒ/.','zaokrąglony (zaokrąglenie warg)','vow'],
 ['diphthong','A vowel that glides from one quality towards another.','dyftong','vow'],
 ['monophthong','A pure vowel that does not glide.','monoftong','vow'],
 ['closing diphthong','Glides towards /ɪ/ or /ʊ/: eɪ aɪ ɔɪ əʊ aʊ.','dyftong zamykający','vow'],
 ['centring diphthong','Glides towards /ə/: ɪə eə ʊə.','dyftong centralizujący','vow'],
 ['schwa','/ə/: the mid central lax vowel, only in unstressed syllables.','szwa','vow'],
 ['cardinal vowels','Fixed reference vowels used to describe the vowels of any language.','samogłoski kardynalne','vow'],
 ['smoothing','Turning a diphthong or triphthong into a monophthong, e.g. "tower" → [tɑː].','wygładzanie (smoothing)','vow'],
 ['phonemic transcription','Uses only phoneme symbols, in slashes: /kæt/.','transkrypcja fonemiczna','trans'],
 ['phonetic transcription','Shows detail in square brackets: [kʰæt]. Narrow = lots of detail; broad = a little.','transkrypcja fonetyczna','trans'],
 ['rhotic','An accent that pronounces /r/ before consonants and pauses. RP is non-rhotic.','akcent rotyczny','trans'],
 ['phoneme','An abstract sound unit that can distinguish words.','fonem','phon'],
 ['allophone','An actual realisation of a phoneme; swapping allophones doesn’t change meaning.','alofon','phon'],
 ['minimal pair','Two words that differ in exactly one sound in the same place: pin – bin.','para minimalna','phon'],
 ['contrastive distribution','Sounds that can occur in the same environment and change meaning: separate phonemes.','dystrybucja kontrastywna','phon'],
 ['complementary distribution','Each sound occurs only where the other cannot: allophones.','dystrybucja komplementarna','phon'],
 ['free variation','Two sounds that can swap in the same place without changing meaning.','wariancja swobodna','phon'],
 ['defective distribution','A phoneme that cannot occur in some positions, e.g. /ŋ/ word-initially.','dystrybucja defektywna','phon'],
 ['VOT','Voice onset time: the gap between a plosive’s release and the start of voicing.','czas rozpoczęcia dźwięczności (VOT)','phon'],
 ['aspiration','A puff of breath after fortis /p t k/ at the start of a stressed syllable: [pʰ].','aspiracja (przydech)','phon'],
 ['pre-fortis clipping','Shortening of a vowel (or /l m n ŋ/) before a fortis consonant.','skracanie samogłoski przed spółgłoską mocną','phon'],
 ['segment','One unit cut from the stream of speech: "man" = m + æ + n.','segment','ch5'],
 ['phonemic system','The complete set of phonemes of a language (44 in RP).','system fonemiczny','ch5'],
 ['phonology','The study of how sounds function and are organised in a language.','fonologia','ch5'],
 ['phonotactics','The rules about which sequences of phonemes are allowed.','fonotaktyka','ch5'],
 ['suprasegmental','Features over more than one segment: stress, intonation.','cecha suprasegmentalna','ch5'],
 ['continuant','A consonant that can be held: fricatives, nasals, /l r w j/.','spółgłoska ciągła','ch6'],
 ['homorganic','Made with the same articulators, like t and ʃ in /tʃ/.','homorganiczny','ch6'],
 ['glottalisation','A glottal stop just before /p t k tʃ/, e.g. [neɪʔtʃə].','glotalizacja','ch6'],
 ['clear l','/l/ before a vowel, with an [i]-like quality.','jasne l','ch7'],
 ['dark l','[ɫ]: /l/ before a consonant or pause, with an [u]-like quality.','ciemne l','ch7'],
 ['retroflex','Made with the tongue tip curled back, as in the RP /r/.','spółgłoska retrofleksyjna','ch7'],
 ['semivowel','Another name for the approximants /j w/: vowel-like but used as consonants.','półsamogłoska','ch7']
],

/* classic mix-ups, many taken from errors on the student's tests */
mixups:[
 {t:'Aspiration vs VOT vs pre-fortis clipping',tag:'phon',cards:[['Aspiration','The puff of air after /p t k/ at the start of a stressed syllable: [pʰɪn].'],['VOT','The time gap between the release and the start of voicing. A long VOT is heard as aspiration.'],['Pre-fortis clipping','A vowel gets shorter before a voiceless consonant: beat < bead.']],tip:'Air puff = aspiration. Time gap = VOT. Shorter vowel = clipping.'},
 {t:'Voicing vs friction',tag:'anat',cards:[['Voicing','The vocal folds vibrate. It happens in the larynx.'],['Friction','Air squeezed through a narrow gap makes a hiss, as in /s f/. It happens in the mouth (or at the glottis for /h/).']],tip:'Vocal fold vibration = voicing, never friction.'},
 {t:'Glottal stop [ʔ] vs /ʌ/',tag:'cons',cards:[['[ʔ]','The glottal stop: a question mark without the dot. The vocal folds close tightly.'],['/ʌ/','A vowel, as in "cup" /kʌp/: low central lax. It looks like an upside-down v.']],tip:'Question-mark shape = glottal stop.'},
 {t:'Phoneme vs allophone',tag:'phon',cards:[['Phoneme /t/','Abstract, in slashes. Swapping it for another phoneme changes the word: tin → bin.'],['Allophone [tʰ]','A real pronunciation, in square brackets. Swapping it for another allophone keeps the word.']],tip:'Slashes = the idea of the sound; brackets = the actual sound.'},
 {t:'Complementary vs free vs contrastive',tag:'phon',cards:[['Complementary','Never in the same place: [tʰ] in "tea", [t] in "eat". Allophones.'],['Free variation','Either sound in the same place, with no change in meaning.'],['Contrastive','Same place, different meaning: pin – bin. Separate phonemes.']],tip:'Ask: can they appear in the same spot, and does the meaning change?'},
 {t:'Diacritics vs aspiration',tag:'cons',cards:[['Diacritics','The general name for any small mark added to a symbol.'],['Aspiration','One particular thing a diacritic can show: ʰ.']],tip:'All aspiration marks are diacritics; not all diacritics show aspiration.'},
 {t:'/ɪə/ vs /eə/ vs /ɜː/',tag:'trans',cards:[['/ɪə/','near, dear, beard, here'],['/eə/','bear, pair, square, there'],['/ɜː/','bird, turn, work, her']],tip:'Spelling lies: "bear" and "beard" have different vowels.'},
 {t:'/ʌ/ vs /ɑː/ vs /æ/',tag:'trans',cards:[['/ʌ/','cup, young, blood, love'],['/ɑː/','park, car, heart, aunt'],['/æ/','cat, bag, hand, bad']],tip:'"park" is /ɑː/, never /ʌ/: long and back.'},
 {t:'/ʊ/ vs /uː/',tag:'trans',cards:[['/ʊ/','book, full, put, good, foot'],['/uː/','food, tooth, blue, moon, too']],tip:'"book" and "full" have the short /ʊ/.'},
 {t:'/ɒ/ vs /ɔː/',tag:'trans',cards:[['/ɒ/','hot, not, dog, cot, wash'],['/ɔː/','caught, saw, law, port, walk']],tip:'"caught" is /ɔː/, long. /ɒ/ is short.'},
 {t:'Dental vs labiodental vs alveolar',tag:'cons',cards:[['Dental /θ ð/','The tongue tip against the upper teeth.'],['Labiodental /f v/','The lower lip against the upper teeth.'],['Alveolar /t d s z n l/','The tongue tip or blade against the alveolar ridge.']],tip:'Lip + teeth = labiodental. Tongue + teeth = dental.'},
 {t:'Closing vs centring diphthongs',tag:'vow',cards:[['Closing','eɪ aɪ ɔɪ glide to /ɪ/; əʊ aʊ glide to /ʊ/.'],['Centring','ɪə eə ʊə glide to /ə/, the centre of the chart.']],tip:'Ends in ə = centring. Ends in ɪ or ʊ = closing.'},
 {t:'Fortis or lenis vs voiceless or voiced',tag:'cons',cards:[['Fortis','= voiceless set: /p t k f θ s ʃ tʃ/'],['Lenis','= voiced set: /b d ɡ v ð z ʒ dʒ/ (often partly devoiced)']],tip:'"Fortis consonants are voiced" is FALSE.'},
 {t:'/ŋ/ vs /ŋɡ/',tag:'ch7',cards:[['/ŋ/','sing, singer, hanger, singing: the ŋ ends a morpheme.'],['/ŋɡ/','finger, anger, hunger, plus longer and longest.']],tip:'Can you split off -er or -ing to leave a real word? Then there’s no /ɡ/. Exception: comparatives and superlatives (longer, longest, stronger) keep /ɡ/.'},
 {t:'Phonemic vs narrow vs broad',tag:'ch5',cards:[['Phonemic','Only phoneme symbols: /tiː/'],['Broad phonetic','A little more detail than phonemic.'],['Narrow phonetic','Lots of detail: [tʰiː], [b̥æd̥]']],tip:'Square brackets don’t automatically mean narrow: count the detail.'}
]
};
