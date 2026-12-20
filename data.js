/* Phonetics Quest — question bank. British English (RP / SSBE), Gimson–Cruttenden symbols as used in class: /e/ in "bed", /eə/ in "square". */
window.PQ = {

/* [symbol, voicing, place, manner, example] */
cons: [
 ['p','voiceless','bilabial','plosive','pen'],
 ['b','voiced','bilabial','plosive','bad'],
 ['t','voiceless','alveolar','plosive','tea'],
 ['d','voiced','alveolar','plosive','day'],
 ['k','voiceless','velar','plosive','key'],
 ['ɡ','voiced','velar','plosive','get'],
 ['tʃ','voiceless','palato-alveolar','affricate','church'],
 ['dʒ','voiced','palato-alveolar','affricate','judge'],
 ['m','voiced','bilabial','nasal','man'],
 ['n','voiced','alveolar','nasal','no'],
 ['ŋ','voiced','velar','nasal','sing'],
 ['f','voiceless','labio-dental','fricative','fat'],
 ['v','voiced','labio-dental','fricative','van'],
 ['θ','voiceless','dental','fricative','thin'],
 ['ð','voiced','dental','fricative','then'],
 ['s','voiceless','alveolar','fricative','sun'],
 ['z','voiced','alveolar','fricative','zoo'],
 ['ʃ','voiceless','palato-alveolar','fricative','ship'],
 ['ʒ','voiced','palato-alveolar','fricative','measure'],
 ['h','voiceless','glottal','fricative','hat'],
 ['w','voiced','labial-velar','approximant','wet'],
 ['j','voiced','palatal','approximant','yes'],
 ['r','voiced','post-alveolar','approximant','red'],
 ['l','voiced','alveolar','lateral','leg'],
 ['ʔ','','glottal','plosive','uh-oh']
],
places: ['bilabial','labio-dental','dental','alveolar','palato-alveolar','post-alveolar','palatal','velar','glottal','labial-velar'],
manners: ['plosive','affricate','nasal','fricative','approximant','lateral'],

/* [symbol, height, advancement, tense/lax, lips, example, chart x (0 front → 1 back), chart y (0 close → 1 open)] */
vowels: [
 ['iː','high','front','tense','spread','see',0.03,0.03],
 ['ɪ','high','front','lax','spread','sit',0.2,0.16],
 ['e','mid','front','lax','spread','bed',0.1,0.42],
 ['æ','low','front','lax','neutral','cat',0.12,0.84],
 ['ʌ','low','central','lax','neutral','cup',0.5,0.78],
 ['ɑː','low','back','tense','neutral','car',0.9,0.97],
 ['ɒ','low','back','lax','rounded','hot',0.98,0.86],
 ['ɔː','mid','back','tense','rounded','saw',0.96,0.4],
 ['ʊ','high','back','lax','rounded','put',0.76,0.16],
 ['uː','high','back','tense','rounded','too',0.9,0.04],
 ['ɜː','mid','central','tense','neutral','bird',0.5,0.43],
 ['ə','mid','central','lax','neutral','about',0.5,0.58]
],

/* [symbol, type, example, glides towards] */
diph: [
 ['eɪ','closing','face','ɪ'],['aɪ','closing','price','ɪ'],['ɔɪ','closing','boy','ɪ'],
 ['əʊ','closing','goat','ʊ'],['aʊ','closing','mouth','ʊ'],
 ['ɪə','centring','near','ə'],['eə','centring','square','ə'],['ʊə','centring','cure','ə']
],

/* [word, phonemic transcription (BrE), monosyllable-with-one-vowel flag] */
words: [
 ['park','pɑːk',1],['turn','tɜːn',1],['caught','kɔːt',1],['seat','siːt',1],['cure','kjʊə',1],
 ['full','fʊl',1],['bag','bæɡ',1],['head','hed',1],['young','jʌŋ',1],['dear','dɪə',1],
 ['book','bʊk',1],['bird','bɜːd',1],['cat','kæt',1],['cut','kʌt',1],['hot','hɒt',1],
 ['ship','ʃɪp',1],['sheep','ʃiːp',1],['food','fuːd',1],['good','ɡʊd',1],['pair','peə',1],
 ['square','skweə',1],['bear','beə',1],['beard','bɪəd',1],['tour','tʊə',1],['boy','bɔɪ',1],
 ['here','hɪə',1],['face','feɪs',1],['price','praɪs',1],['goat','ɡəʊt',1],['mouth','maʊθ',1],
 ['owl','aʊl',1],['house (noun)','haʊs',1],['tooth','tuːθ',1],['blood','blʌd',1],['aunt','ɑːnt',1],
 ['not','nɒt',1],['work','wɜːk',1],['third','θɜːd',1],['chef','ʃef',1],['ski','skiː',1],
 ['true','truː',1],['live (verb)','lɪv',1],['steak','steɪk',1],['give','ɡɪv',1],['big','bɪɡ',1],
 ['film','fɪlm',1],['bush','bʊʃ',1],['called','kɔːld',1],['judge','dʒʌdʒ',1],['boar','bɔː',1],
 ['thin','θɪn',1],['then','ðen',1],['sing','sɪŋ',1],['yes','jes',1],['church','tʃɜːtʃ',1],
 ['nurse','nɜːs',1],['thought','θɔːt',1],['heart','hɑːt',1],['love','lʌv',1],['foot','fʊt',1],
 ['moon','muːn',1],['wash','wɒʃ',1],['jam','dʒæm',1],['chair','tʃeə',1],['knife','naɪf',1],
 ['daughter','ˈdɔːtə',0],['leopard','ˈlepəd',0],['kitchen','ˈkɪtʃɪn',0],['method','ˈmeθəd',0],
 ['ceiling','ˈsiːlɪŋ',0],['body','ˈbɒdi',0],['Polish','ˈpəʊlɪʃ',0],['dangerous','ˈdeɪndʒərəs',0],
 ['computer','kəmˈpjuːtə',0],['brother','ˈbrʌðə',0],['sister','ˈsɪstə',0],['father','ˈfɑːðə',0],
 ['measure','ˈmeʒə',0],['mother','ˈmʌðə',0],['water','ˈwɔːtə',0],['teacher','ˈtiːtʃə',0],
 ['window','ˈwɪndəʊ',0],['about','əˈbaʊt',0],['English','ˈɪŋɡlɪʃ',0],['phonetics','fəˈnetɪks',0],
 ['vowel','ˈvaʊəl',0],['tongue','tʌŋ',1],['larynx','ˈlærɪŋks',0],
 ['tree','triː',0],['green','ɡriːn',0],['cheese','tʃiːz',0],['leaf','liːf',0],['piece','piːs',0],['key','kiː',0],['team','tiːm',0],['beach','biːtʃ',0],['three','θriː',0],['fish','fɪʃ',0],['milk','mɪlk',0],['sit','sɪt',0],['pink','pɪŋk',0],['quick','kwɪk',0],['bridge','brɪdʒ',0],['women','ˈwɪmɪn',0],['busy','ˈbɪzi',0],['king','kɪŋ',0],['chin','tʃɪn',0],['wish','wɪʃ',0],['gym','dʒɪm',0],['swim','swɪm',0],['bed','bed',0],['pen','pen',0],['friend','frend',0],['bread','bred',0],['said','sed',0],['any','ˈeni',0],['egg','eɡ',0],['desk','desk',0],['health','helθ',0],['wet','wet',0],['hand','hænd',0],['black','blæk',0],['map','mæp',0],['sad','sæd',0],['happy','ˈhæpi',0],['apple','ˈæpl',0],['thank','θæŋk',0],['that','ðæt',0],['bank','bæŋk',0],['maths','mæθs',0],['sun','sʌn',0],['cup','kʌp',0],['money','ˈmʌni',0],['come','kʌm',0],['bus','bʌs',0],['son','sʌn',0],['much','mʌtʃ',0],['enough','ɪˈnʌf',0],['one','wʌn',0],['other','ˈʌðə',0],['car','kɑː',0],['start','stɑːt',0],['half','hɑːf',0],['calm','kɑːm',0],['glass','ɡlɑːs',0],['dance','dɑːns',0],['palm','pɑːm',0],['laugh','lɑːf',0],['bath','bɑːθ',0],['large','lɑːdʒ',0],['dog','dɒɡ',0],['stop','stɒp',0],['watch','wɒtʃ',0],['sock','sɒk',0],['what','wɒt',0],['long','lɒŋ',0],['cough','kɒf',0],['wrong','rɒŋ',0],['law','lɔː',0],['door','dɔː',0],['horse','hɔːs',0],['walk','wɔːk',0],['four','fɔː',0],['ball','bɔːl',0],['saw','sɔː',0],['short','ʃɔːt',0],['north','nɔːθ',0],['put','pʊt',0],['wood','wʊd',0],['could','kʊd',0],['woman','ˈwʊmən',0],['cook','kʊk',0],['pull','pʊl',0],['sugar','ˈʃʊɡə',0],['wolf','wʊlf',0],['blue','bluː',0],['shoe','ʃuː',0],['two','tuː',0],['juice','dʒuːs',0],['school','skuːl',0],['room','ruːm',0],['move','muːv',0],['fruit','fruːt',0],['who','huː',0],['few','fjuː',0],['smooth','smuːð',0],['use (verb)','juːz',0],['girl','ɡɜːl',0],['learn','lɜːn',0],['word','wɜːd',0],['first','fɜːst',0],['her','hɜː',0],['earth','ɜːθ',0],['shirt','ʃɜːt',0],['early','ˈɜːli',0],['banana','bəˈnɑːnə',0],['sofa','ˈsəʊfə',0],['again','əˈɡen',0],['police','pəˈliːs',0],['today','təˈdeɪ',0],['hello','həˈləʊ',0],['behind','bɪˈhaɪnd',0],['day','deɪ',0],['rain','reɪn',0],['eight','eɪt',0],['great','ɡreɪt',0],['they','ðeɪ',0],['table','ˈteɪbl',0],['name','neɪm',0],['break','breɪk',0],['age','eɪdʒ',0],['page','peɪdʒ',0],['beige','beɪʒ',0],['nation','ˈneɪʃn',0],['nature','ˈneɪtʃə',0],['my','maɪ',0],['time','taɪm',0],['night','naɪt',0],['fly','flaɪ',0],['eye','aɪ',0],['buy','baɪ',0],['child','tʃaɪld',0],['island','ˈaɪlənd',0],['coin','kɔɪn',0],['noise','nɔɪz',0],['voice','vɔɪs',0],['oil','ɔɪl',0],['enjoy','ɪnˈdʒɔɪ',0],['choice','tʃɔɪs',0],['toy','tɔɪ',0],['go','ɡəʊ',0],['home','həʊm',0],['road','rəʊd',0],['snow','snəʊ',0],['phone','fəʊn',0],['coat','kəʊt',0],['both','bəʊθ',0],['show','ʃəʊ',0],['those','ðəʊz',0],['yellow','ˈjeləʊ',0],['now','naʊ',0],['town','taʊn',0],['cow','kaʊ',0],['loud','laʊd',0],['down','daʊn',0],['brown','braʊn',0],['found','faʊnd',0],['flower','ˈflaʊə',0],['near','nɪə',0],['ear','ɪə',0],['beer','bɪə',0],['idea','aɪˈdɪə',0],['cheer','tʃɪə',0],['year','jɪə',0],['clear','klɪə',0],['hair','heə',0],['there','ðeə',0],['where','weə',0],['care','keə',0],['air','eə',0],['wear','weə',0],['scarce','skeəs',0],['pure','pjʊə',0],['jury','ˈdʒʊəri',0],['Europe','ˈjʊərəp',0],['plural','ˈplʊərəl',0],['vision','ˈvɪʒn',0],['leisure','ˈleʒə',0],['television','ˈtelɪvɪʒn',0],['weather','ˈweðə',0],['breathe','briːð',0],['think','θɪŋk',0],['thing','θɪŋ',0],['singer','ˈsɪŋə',0],['finger','ˈfɪŋɡə',0],['music','ˈmjuːzɪk',0],['queen','kwiːn',0],['question','ˈkwestʃən',0],['machine','məˈʃiːn',0],['special','ˈspeʃl',0],['hat','hæt',0],['red','red',0],['thousand','ˈθaʊzənd',0]
],

/* mouth-map parts: id, English, Polish, note, x, y (in the drawing) */
parts: [
 {id:'lips',en:'lips',pl:'wargi',note:'both lips close for /p b m/ (bilabial).',x:40,y:166},
 {id:'teeth',en:'upper teeth',pl:'górne zęby',note:'the tongue tip touches them for /θ ð/; the lower lip for /f v/.',x:55,y:156},
 {id:'alv',en:'alveolar ridge',pl:'wałek dziąsłowy',note:'the bump just behind the upper teeth: /t d n s z l/.',x:69,y:145},
 {id:'hard',en:'hard palate',pl:'podniebienie twarde',note:'the bony "roof of the mouth": /j/ is palatal.',x:115,y:133},
 {id:'soft',en:'soft palate (velum)',pl:'podniebienie miękkie',note:'raised for oral sounds, lowered for nasals; /k ɡ ŋ/ are velar.',x:178,y:141},
 {id:'uvula',en:'uvula',pl:'języczek',note:'the small fleshy end of the soft palate.',x:190,y:171},
 {id:'tip',en:'tip of the tongue',pl:'czubek języka',note:'the very front point of the tongue.',x:62,y:184},
 {id:'blade',en:'blade of the tongue',pl:'ostrze języka',note:'just behind the tip, under the alveolar ridge at rest.',x:80,y:172},
 {id:'front',en:'front of the tongue',pl:'przód języka',note:'the part under the hard palate at rest.',x:112,y:163},
 {id:'back',en:'back of the tongue',pl:'tył języka',note:'the part under the soft palate; it rises for /k ɡ ŋ/.',x:152,y:162},
 {id:'root',en:'root of the tongue',pl:'nasada języka',note:'faces the back wall of the pharynx.',x:181,y:212},
 {id:'nasal',en:'nasal cavity',pl:'jama nosowa',note:'air escapes here when the velum is lowered.',x:130,y:112},
 {id:'oral',en:'oral cavity',pl:'jama ustna',note:'the space between tongue and palate.',x:100,y:150},
 {id:'pharynx',en:'pharynx',pl:'gardło',note:'the tube behind the tongue root, above the larynx.',x:203,y:196},
 {id:'epi',en:'epiglottis',pl:'nagłośnia',note:'a flap that closes over the larynx when you swallow.',x:192,y:244},
 {id:'larynx',en:'larynx (vocal folds)',pl:'krtań',note:'made mostly of cartilage; contains the vocal folds and the glottis.',x:200,y:276},
 {id:'trachea',en:'trachea (windpipe)',pl:'tchawica',note:'carries air between the lungs and the larynx.',x:200,y:330},
 {id:'oeso',en:'oesophagus',pl:'przełyk',note:'carries food to the stomach, behind the trachea.',x:228,y:330}
],
/* [sounds shown, correct part id, explanation] */
mapSounds: [
 ['/p b m/','lips','Bilabial: both lips come together.'],
 ['/θ ð/','teeth','Dental: the tongue tip is against or close to the upper teeth.'],
 ['/t d n/','alv','Alveolar: tip or blade against the alveolar ridge.'],
 ['/s z l/','alv','Alveolar: tip or blade touching or nearly touching the alveolar ridge.'],
 ['/j/','hard','Palatal: the front of the tongue rises towards the hard palate.'],
 ['/k ɡ ŋ/','soft','Velar: the back of the tongue is raised against the soft palate.'],
 ['/h/','larynx','Glottal: air passes through the open glottis, between the vocal folds.'],
 ['/ʔ/ (glottal stop)','larynx','The vocal folds close completely, then release.']
],
mapExtra: [
 ['Which part is lowered to let air out through the nose for /m n ŋ/?','soft','The soft palate (velum) is lowered for nasals and raised for all other English sounds.'],
 ['Where is voicing produced?','larynx','The vocal folds in the larynx vibrate to produce voicing.'],
 ['Which part rises against the velum for /k/?','back','The back of the tongue is the active articulator for velar sounds.'],
 ['Which part touches the alveolar ridge for /t/?','tip','The tongue tip (sometimes the blade) is the active articulator for alveolars.'],
 ['Palato-alveolar /ʃ ʒ/ are made against the BACK part of which structure?','alv','The tongue blade (and front) approaches the back of the alveolar ridge, just before the hard palate: hence "palato-alveolar".']
],

/* [Polish, English, accepted English variants] */
vocab: [
 ['krtań','larynx'],['nagłośnia','epiglottis'],['przełyk','oesophagus'],['tchawica','trachea'],
 ['języczek','uvula'],['gardło','pharynx'],['przepona','diaphragm'],['jama ustna','oral cavity'],
 ['jama nosowa','nasal cavity'],['głośnia','glottis'],['fałdy głosowe','vocal folds'],
 ['podniebienie twarde','hard palate'],['podniebienie miękkie','soft palate (velum)'],
 ['wałek dziąsłowy','alveolar ridge'],['dziąsła','gums'],['płuca','lungs'],['wargi','lips'],['zęby','teeth']
],

/* [symbol, description, distractor-pool tag] */
diacritics: [
 ['pʰ','aspirated bilabial plosive'],['tʰ','aspirated alveolar plosive'],['kʰ','aspirated velar plosive'],
 ['ʔ','glottal stop'],['ɫ','dark l (velarised lateral)'],['n̪','dental n (as in "tenth")'],
 ['p̚','unreleased p (as in "captain")'],['d̥','devoiced d'],['n̩','syllabic n (as in "button")']
],

/* odd one out by sound: [words, index of odd one, explanation] */
odd: [
 [['pair','care','wear','fear'],3,'pair, care, wear have /eə/; fear has /ɪə/.'],
 [['jam','ham','hem','lamb'],2,'jam, ham, lamb have /æ/; hem has /e/.'],
 [['sip','shoe','shy','shock'],0,'shoe, shy, shock begin with /ʃ/; sip begins with /s/.'],
 [['deep','sleep','slip','keep'],2,'deep, sleep, keep have /iː/; slip has /ɪ/.'],
 [['thin','than','theft','theme'],1,'thin, theft, theme begin with /θ/; than begins with /ð/.'],
 [['clear','gear','stare','near'],2,'clear, gear, near have /ɪə/; stare has /eə/.'],
 [['bus','fuss','mass','must'],2,'bus, fuss, must have /ʌ/; mass has /æ/.'],
 [['grin','win','scene','skin'],2,'grin, win, skin have /ɪ/; scene has /iː/.'],
 [['book','look','food','foot'],2,'book, look, foot have /ʊ/; food has /uː/.'],
 [['caught','port','cot','sort'],2,'caught, port, sort have /ɔː/; cot has /ɒ/.'],
 [['heart','part','hat','cart'],2,'heart, part, cart have /ɑː/; hat has /æ/.'],
 [['church','chip','chef','cheese'],2,'church, chip, cheese begin with /tʃ/; chef begins with /ʃ/.'],
 [['thin','thank','this','three'],2,'thin, thank, three begin with /θ/; this begins with /ð/.'],
 [['bird','word','beard','heard'],2,'bird, word, heard have /ɜː/; beard has /ɪə/.'],
 [['go','so','now','slow'],2,'go, so, slow have /əʊ/; now has /aʊ/.'],
 [['cough','enough','rough','tough'],0,'enough, rough, tough have /ʌf/; cough is /kɒf/.'],
 [['measure','pleasure','treasure','pressure'],3,'measure, pleasure, treasure have /ʒ/; pressure has /ʃ/.'],
 [['sun','son','done','gone'],3,'sun, son, done have /ʌ/; gone has /ɒ/.'],
 [['sing','long','singer','danger'],3,'sing, long, singer have /ŋ/; danger has /n/ + /dʒ/.'],
 [['blood','flood','food','mud'],2,'blood, flood, mud have /ʌ/; food has /uː/.']
],

/* missing symbol: [template with _, word, answer] */
missing: [
 ['ˈbrʌ_ə','brother','ð'],['dʒʌ_','judge','dʒ'],['h_s','house (noun)','aʊ'],['tuː_','tooth','θ'],
 ['ˈsɪst_','sister','ə'],['skw_','square','eə'],['ˈfɑː_ə','father','ð'],['_ɜːtʃ','church','tʃ'],
 ['ˈme_ə','measure','ʒ'],['s_ŋ','sing','ɪ'],['k_t','caught','ɔː'],['b_d','beard','ɪə'],
 ['j_ŋ','young','ʌ'],['f_l','full','ʊ'],['kəmˈpj_tə','computer','uː'],['_l','owl','aʊ']
],

/* spot the error: [word, wrong transcription segments, index of wrong segment, correct, 3 distractors] */
fix: [
 ['bear','b ɪə',1,'eə','ɜː eɪ ɪ'],['beard','b eə d',1,'ɪə','ɜː iː e'],['park','p ʌ k',1,'ɑː','æ ɒ ɔː'],
 ['turn','t ə n',1,'ɜː','ʌ e ɔː'],['caught','k ɒ t',1,'ɔː','əʊ ɑː ʌ'],['full','f uː l',1,'ʊ','ʌ ɒ ə'],
 ['young','j ɑː ŋ',1,'ʌ','æ ɒ ə'],['owl','əʊ l',0,'aʊ','ɔː aɪ ɒ'],['computer','k ə m ˈp j ʊ t ə',5,'uː','ɜː ɔː ʌ'],
 ['this','θ ɪ s',0,'ð','d s z'],['judge','dʒ ʌ ʒ',2,'dʒ','ʃ tʃ z'],['sing','s ɪ n',2,'ŋ','m ɡ ɲ'],
 ['book','b uː k',1,'ʊ','ɒ ʌ ɔː'],['cat','k e t',1,'æ','ʌ ɑː ɪ'],['hot','h ɔː t',1,'ɒ','ʌ əʊ ɑː'],
 ['goat','ɡ ɔː t',1,'əʊ','aʊ ɒ uː'],['measure','m e ʃ ə',2,'ʒ','dʒ z s'],['dear','d eə',1,'ɪə','iː ɜː eɪ'],
 ['square','s k w ɪə',3,'eə','ɜː eɪ e'],['church','ʃ ɜː tʃ',0,'tʃ','dʒ s ʒ']
],

/* allophone lab */
sorts: [
 {q:'Sort the /p/ words by how the /p/ is realised.',bins:['aspirated [pʰ]','unaspirated [p] after /s/','unreleased [p̚] before another plosive'],
  items:[['pin',0],['pen',0],['appear',0],['spin',1],['spot',1],['speak',1],['captain',2],['apt',2]],
  x:'Fortis plosives are aspirated at the start of a stressed syllable (pin, appear). After /s/ they lose aspiration (spin). Before another plosive the release is not heard (captain, apt).'},
 {q:'Clear or dark? Sort by the /l/.',bins:['clear [l] (before a vowel)','dark [ɫ] (before a consonant or pause)'],
  items:[['leaf',0],['light',0],['allow',0],['lip',0],['feel',1],['milk',1],['ball',1],['help',1]],
  x:'In RP, /l/ is clear before a vowel and dark (velarised, [ɫ]) before a consonant or a pause.'},
 {q:'Which /n/ is dental? Sort the words.',bins:['dental [n̪] (before /θ ð/)','alveolar [n]'],
  items:[['tenth',0],['month',0],['ninth',0],['in the',0],['ten',1],['net',1],['sun',1],['nine',1]],
  x:'/n/ takes the dental place of a following /θ/ or /ð/ (tenth, in the); elsewhere it stays alveolar.'},
 {q:'Pre-fortis clipping: is the vowel clipped or full-length?',bins:['clipped (before a fortis consonant)','full length (before a lenis consonant)'],
  items:[['beat',0],['seat',0],['rice',0],['cap',0],['bead',1],['seed',1],['rise',1],['cab',1]],
  x:'Vowels are shortened before fortis (voiceless) consonants: beat has a shorter /iː/ than bead. This is pre-fortis clipping.'},
 {q:'Which /k/? Sort by aspiration.',bins:['aspirated [kʰ]','unaspirated [k] after /s/'],
  items:[['keel',0],['cool',0],['kick',0],['cup',0],['ski',1],['scoop',1],['skunk',1],['sky',1]],
  x:'From your phoneme handout: all are /k/, but after /s/ it is unaspirated. The distribution is predictable, so these are allophones of one phoneme.'}
],

/* minimal pair duel: q, [w1, w2, isMinimalPair], x */
pairs: [
 {q:'Tap every real minimal pair for /iː/ vs /ɪ/.',o:[['sheep','ship',1],['seat','sit',1],['leave','live',1],['feel','fill',1],['sheep','shop',0],['bead','bed',0],['seed','seeds',0],['peel','pill',1]],
  x:'A minimal pair differs in exactly one sound in the same position. sheep–shop and bead–bed contrast other vowels; seed–seeds adds a sound.'},
 {q:'Tap every real minimal pair for /p/ vs /b/.',o:[['pin','bin',1],['pack','back',1],['cap','cab',1],['rope','robe',1],['pin','spin',0],['pat','bad',0],['cup','cub',1],['pie','buy',1]],
  x:'pin–spin adds a sound; pat–bad differs in two sounds.'},
 {q:'Tap every real minimal pair for /θ/ vs /s/.',o:[['think','sink',1],['thick','sick',1],['mouth','mouse',1],['path','pass',1],['thin','sin',1],['think','thing',0],['three','sea',0],['faith','face',1]],
  x:'think–thing: thing just lacks the final /k/ (/θɪŋk/ vs /θɪŋ/), and both start with /θ/; three–sea differs in more than one sound.'},
 {q:'Tap every real minimal pair for /æ/ vs /e/.',o:[['bad','bed',1],['man','men',1],['sat','set',1],['pan','pen',1],['cat','cut',0],['bag','beg',1],['had','head',1],['hat','hate',0]],
  x:'cat–cut is /æ/ vs /ʌ/; hat–hate is /æ/ vs /eɪ/.'},
 {q:'Tap every real minimal pair for /ʃ/ vs /tʃ/.',o:[['ship','chip',1],['shoe','chew',1],['wash','watch',1],['sheep','cheap',1],['share','chair',1],['shop','chop',1],['ship','sip',0],['shoe','sue',0]],
  x:'ship–sip and shoe–sue are /ʃ/ vs /s/.'},
 {q:'Tap every real minimal pair for /ʌ/ vs /ɑː/.',o:[['cut','cart',1],['hut','heart',1],['much','march',1],['luck','lark',1],['cup','cop',0],['bun','barn',1],['fun','fan',0],['come','calm',1]],
  x:'RP is non-rhotic and "calm" has no /l/, so cart /kɑːt/, march /mɑːtʃ/ and calm /kɑːm/ pair with cut, much, come. cup–cop is /ʌ/ vs /ɒ/; fun–fan is /ʌ/ vs /æ/.'}
],

/* put in order */
orders: [
 {q:'Put the phases of a plosive in order.',items:['closure','hold','release','post-release'],x:'Closure (articulators meet) → hold (air compressed) → release (plosion) → post-release.'},
 {q:'Follow the airstream out of the body.',items:['lungs','trachea','larynx','pharynx','oral cavity'],x:'Egressive pulmonic air leaves the lungs, goes up the trachea, through the larynx and pharynx, and out through the mouth.'},
 {q:'Order these places of articulation from front to back.',items:['bilabial','dental','alveolar','palatal','velar','glottal'],x:'Lips → teeth → alveolar ridge → hard palate → soft palate → glottis.'},
 {q:'Order the parts of the tongue from front to back.',items:['tip','blade','front','back','root'],x:'Tip, blade, front (under the hard palate), back (under the soft palate), root.'},
 {q:'Order the front vowels from highest to lowest.',items:['/iː/','/ɪ/','/e/','/æ/'],x:'/iː/ is close front, /ɪ/ slightly lower and centralised, /e/ mid, /æ/ open front.'},
 {q:'Order the back vowels from highest to lowest.',items:['/uː/','/ʊ/','/ɔː/','/ɒ/'],x:'/uː/ close back, /ʊ/ a little lower, /ɔː/ mid back, /ɒ/ open back.'},
 {q:'Order the roof of the mouth from front to back.',items:['upper teeth','alveolar ridge','hard palate','soft palate','uvula'],x:'Teeth → alveolar ridge → hard palate → soft palate (velum) → uvula at its end.'}
],

/* terminology multiple choice: [question, answer, [3 distractors], explanation, zone tag] */
terms: [
 ['The smallest contrastive sound unit that can distinguish words is a…','phoneme',['allophone','syllable','morpheme'],'A phoneme is abstract (written /k/); it contrasts meaning.','phon'],
 ['The actual sound that realises a phoneme in a given environment is an…','allophone',['phoneme','archiphoneme','diacritic'],'Allophones are the concrete realisations, written in square brackets.','phon'],
 ['Allophones occur in different, non-overlapping environments. They are in…','complementary distribution',['contrastive distribution','free variation','defective distribution'],'Each allophone has its own environments, e.g. [pʰ] in "pin" vs [p] in "spin".','phon'],
 ['Two sounds can occur in the same environment and change the meaning. They are in…','contrastive distribution',['complementary distribution','free variation','phonotactics'],'This is what a minimal pair (pin–bin) proves: separate phonemes.','phon'],
 ['Two sounds can swap in the same position without any change in meaning. This is…','free variation',['complementary distribution','contrastive distribution','assimilation'],'e.g. released or unreleased final /p/ in "stop".','phon'],
 ['/ŋ/ never starts an English word and /h/ never ends one. This is called…','defective distribution',['free variation','complementary distribution','elision'],'A phoneme with gaps in where it can occur has defective distribution.','phon'],
 ['The interval of voiceless airflow after a plosive release and before voicing begins is called…','voice onset time (VOT)',['glottal stop','pre-fortis clipping','plosion'],'Long VOT is heard as aspiration.','phon'],
 ['The puff of breath after fortis /p t k/ at the start of a stressed syllable is…','aspiration',['devoicing','friction','clipping'],'Written with a small h: [pʰ].','phon'],
 ['The shortening of a vowel before a voiceless consonant is called…','pre-fortis clipping',['aspiration','smoothing','elision'],'"beat" has a shorter /iː/ than "bead".','phon'],
 ['Additional marks on phonetic symbols to show details of pronunciation are called…','diacritics',['aspirations','allophones','ligatures'],'e.g. ʰ (aspiration), ̪ (dental), ̥ (devoiced).','phon'],
 ['Vibration of the vocal folds during speech produces…','voicing',['friction','aspiration','plosion'],'Friction comes from air forced through a narrow gap, not from the vocal folds.','phon'],
 ['Which notation conventionally represents phonemic transcription?','/ /',['[ ]','( )','{ }'],'Slashes = phonemic (broad); square brackets = phonetic (narrow).','phon'],
 ['A narrow (allophonic) transcription is written in…','square brackets [ ]',['slashes / /','braces { }','angle brackets ⟨ ⟩'],'Narrow transcription adds detail such as [pʰ] or [ɫ].','phon'],
 ['The aspirated [pʰ] in "pin" and the unaspirated [p] in "spin" are…','allophones of the same phoneme',['different phonemes','different syllables','a minimal pair'],'Swapping them never changes meaning and their distribution is predictable.','phon'],
 ['In which word is the initial /p/ most strongly aspirated?','pin',['spin','spot','potato'],'Strongest at the start of a stressed syllable; "potato" starts with an unstressed syllable.','phon'],
 ['Which pair is a minimal pair?','pin–bin',['cat–dog','seat–seeds','play–played'],'Only pin–bin differs in exactly one sound in the same position.','phon'],
 ['A phonemic analysis of a language consists of a phonemic inventory, allophonic rules and…','phonotactics',['morphology','intonation','orthography'],'Phonotactics: which sequences of phonemes are allowed.','phon'],
 ['The study of how sounds function and are organised in a language is…','phonology',['phonetics','morphology','acoustics'],'Phonetics studies the physical sounds; phonology their function.','phon'],
 ['Stress and intonation belong to…','suprasegmental phonology',['segmental phonology','morphology','articulatory settings'],'They stretch over more than one segment.','phon'],
 ['Fortis consonants in English are…','voiceless',['voiced','always nasal','always aspirated'],'Fortis = voiceless /p t k tʃ f θ s ʃ/; lenis = voiced /b d ɡ dʒ v ð z ʒ/.','phon'],
 ['Which statement about English /b d ɡ/ is correct?','They can be partly or completely devoiced in some contexts.',['They are always fully voiced.','They are fortis consonants.','They are produced without complete oral closure.'],'Lenis plosives are often devoiced initially and finally.','phon'],
 ['Changing a diphthong (or triphthong) into a monophthong is called…','smoothing',['clipping','elision','gliding'],'e.g. "fire" /faɪə/ → [faː].','phon'],
 ['What is the main purpose of the cardinal vowel system?','to provide reference points for describing vowels',['to represent English spelling','to identify stressed syllables','to classify consonants'],'Cardinal vowels are fixed reference points on the vowel chart.','vow'],
 ['A vowel that glides from one quality towards another is called a…','diphthong',['monophthong','pure vowel','lax vowel'],'e.g. /aɪ/ in "price".','vow'],
 ['A vowel that stays constant and does not glide is a…','pure vowel (monophthong)',['diphthong','glide','triphthong'],'All 12 English monophthongs, from /iː/ to /ə/.','vow'],
 ['The diphthongs /ɪə eə ʊə/ glide towards…','/ə/',['/ɪ/','/ʊ/','/ɑː/'],'That is why they are called centring diphthongs.','vow'],
 ['Which group contains only closing diphthongs?','/eɪ aɪ ɔɪ/',['/ɪə eə ʊə/','/iː ɪə aɪ/','/ɪ eə æ/'],'Closing diphthongs glide towards /ɪ/ or /ʊ/.','vow'],
 ['Which of the following is a centring diphthong?','/ɪə/',['/eɪ/','/aʊ/','/ɔɪ/'],'/ɪə/ glides towards schwa.','vow'],
 ['Which statement best describes English long vs short vowels?','They differ in both length and quality.',['They differ only in length.','Long vowels are always twice as long.','Short vowels are always unstressed.'],'/iː/ vs /ɪ/ differ in tongue position, not just duration.','vow'],
 ['Which set of features is used to describe vowel articulation?','tongue height, tongue position and lip position',['voicing, aspiration and place of closure','loudness, duration and pitch','air pressure, nasal airflow and syllable position'],'Height (close–open), advancement (front–back) and lips.','vow'],
 ['Which vowel occurs in "book" in the course model?','/ʊ/',['/uː/','/ʌ/','/ɔː/'],'"book" /bʊk/. Compare "food" /fuːd/.','vow'],
 ['The vowel /ə/ is commonly known as…','schwa',['shwa-glide','caret','hook'],'The most common English vowel, always unstressed.','vow'],
 ['What is the glottis?','the space between the vocal folds',['the passage behind the nose','the upper surface of the tongue','the opening between the lips'],'Glottis = głośnia.','anat'],
 ['The soft palate is also called the…','velum',['uvula','alveolus','pharynx'],'Hence "velar" sounds.','anat'],
 ['Which articulator lies immediately behind the upper front teeth?','the alveolar ridge',['the soft palate','the uvula','the hard palate'],'Then comes the hard palate, then the velum.','anat'],
 ['When the lips form a circular opening they are described as…','rounded',['spread','neutral','lax'],'e.g. /uː ʊ ɔː ɒ/.','vow'],
 ['Sounds made by bringing both lips together are…','bilabial',['labio-dental','dental','labial-velar'],'/p b m/.','cons'],
 ['The term "bilabial" refers to…','place of articulation',['manner of articulation','voicing','airstream'],'Bilabial says where; plosive says how.','cons'],
 ['The term "plosive" refers to…','manner of articulation',['place of articulation','voicing','vowel quality'],'Complete closure, compression, sudden release.','cons'],
 ['Complete closure, then a slow release that produces friction. Which manner?','affricate',['plosive','fricative','approximant'],'English affricates: /tʃ dʒ/.','cons'],
 ['The articulators approach but not closely enough for audible friction. Which manner?','approximant',['fricative','lateral','plosive'],'/w j r/ (and /l/, the lateral approximant).','cons'],
 ['Tongue tip on the alveolar ridge, air escaping over the sides of the tongue. Which manner?','lateral',['nasal','approximant','affricate'],'English /l/.','cons'],
 ['Complete closure with the soft palate lowered so air escapes through the nose. Which manner?','nasal',['plosive','lateral','fricative'],'/m n ŋ/.','cons'],
 ['The most common airstream mechanism in the world’s languages is…','egressive pulmonic',['ingressive pulmonic','egressive glottalic','ingressive velaric'],'Air pushed out from the lungs.','anat']
],

/* true / false: [statement, answer, explanation, tag] */
tf: [
 ['Fortis consonants are voiced consonants.',false,'Fortis = voiceless; lenis = voiced.','phon'],
 ['Lenis consonants are voiceless consonants.',false,'Lenis consonants are the voiced set /b d ɡ v ð z ʒ dʒ/ (often devoiced in practice).','phon'],
 ['Aspiration occurs in word-final positions.',false,'Aspiration occurs on fortis plosives at the start of a stressed syllable.','phon'],
 ['In word-initial position, voiced and voiceless plosives are told apart mainly thanks to aspiration.',true,'Initial /b d ɡ/ are largely devoiced, so aspiration of /p t k/ is the main cue.','phon'],
 ['Voiced plosives in word-final position are produced with less voicing.',true,'Final lenis plosives are partly devoiced.','phon'],
 ['Voiced plosives in word-final position are always produced with more voicing.',false,'They are partly devoiced; length of the preceding vowel is the main cue.','phon'],
 ['The term "bilabial" is related to the manner of articulation.',false,'It is a place of articulation.','cons'],
 ['The name "plosive" is related to the place of articulation.',false,'Plosive is a manner of articulation.','cons'],
 ['Egressive pulmonic airflow is the most common in the world’s languages.',true,'All English sounds use it.','anat'],
 ['A glottal stop is produced with the vocal folds slightly open.',false,'The vocal folds are firmly closed, then released.','anat'],
 ['A glottal stop is produced with vocal fold vibration.',false,'Complete closure means no vibration.','anat'],
 ['The main structure of the larynx is made of cartilage.',true,'e.g. the thyroid and cricoid cartilages.','anat'],
 ['The main structure of the larynx is made of bone.',false,'It is cartilage.','anat'],
 ['A vowel which remains constant and does not glide is called a pure vowel.',true,'Pure vowel = monophthong.','vow'],
 ['The first vowel in a diphthong is weaker.',false,'The first element is longer and stronger; the glide fades.','vow'],
 ['The second vowel in a diphthong is stronger.',false,'The first element is the stronger one.','vow'],
 ['A labiodental consonant is produced with the upper lip and lower lip.',false,'Labio-dental = lower lip + upper teeth.','cons'],
 ['A dental consonant is produced with the upper teeth and the lower lip.',false,'That is labio-dental; dental = tongue tip + upper teeth.','cons'],
 ['Alveolar sounds are produced with the upper and lower lips.',false,'Alveolar = tongue tip or blade + alveolar ridge.','cons'],
 ['The tongue is usually divided into five parts.',true,'Tip, blade, front, back, root.','anat'],
 ['The hard palate is often called the "roof of the mouth".',true,'Podniebienie twarde.','anat'],
 ['The length of a vowel before a voiceless consonant does not change; only its quality changes.',false,'It is shortened: pre-fortis clipping.','phon'],
 ['Phonemes are in complementary distribution.',false,'Allophones are; phonemes contrast.','phon'],
 ['Allophones are not in complementary distribution.',false,'Allophones typically are in complementary distribution (or free variation).','phon'],
 ['Narrow phonetic transcription provides a lot of information about the quality of the sounds.',true,'It shows allophonic detail in square brackets.','phon'],
 ['Intonation is a feature of suprasegmental phonology.',true,'It spreads over whole utterances.','phon'],
 ['Stress is not a feature of segmental phonology.',true,'Stress is suprasegmental.','phon'],
 ['Lenis plosives can be aspirated in certain conditions.',false,'Only fortis /p t k/ are aspirated.','phon'],
 ['All plosives can be aspirated in certain conditions.',false,'Only fortis plosives.','phon'],
 ['/p, t, ɡ/ are fortis plosives.',false,'/ɡ/ is lenis; the fortis set is /p t k/.','phon'],
 ['/p, t, k/ are fortis plosives.',true,'Fortis = voiceless.','phon'],
 ['/b, t, k/ are fortis plosives.',false,'/b/ is lenis.','phon'],
 ['Schwa can never be stressed.',true,'/ə/ only appears in unstressed syllables.','vow'],
 ['Schwa can be stressed in strong syllables.',false,'Schwa is the typical weak-syllable vowel.','vow'],
 ['Smoothing is the process of changing a diphthong into a monophthong.',true,'Mostly before /ə/, so typically in triphthongs: "tower" /taʊə/ → [taə] → [tɑː].','vow'],
 ['/eɪ/ is a closing diphthong.',true,'It glides towards /ɪ/.','vow'],
 ['/ʊə/ is a closing diphthong.',false,'It glides towards /ə/: centring.','vow'],
 ['/ŋ/ can begin an English word.',false,'/ŋ/ has defective distribution: never word-initial.','phon'],
 ['The soft palate is lowered for the nasal consonants.',true,'Air then escapes through the nose.','anat'],
 ['The soft palate is raised for oral sounds.',true,'This closes off the nasal cavity.','anat'],
 ['The uvula is the end of the hard palate.',false,'It hangs from the end of the soft palate.','anat'],
 ['The epiglottis closes over the larynx during swallowing.',true,'It stops food going into the trachea.','anat'],
 ['/h/ is a glottal fricative.',true,'Friction at the open glottis.','cons'],
 ['/w/ is a labial-velar approximant.',true,'Lips rounded + back of tongue raised.','cons'],
 ['/r/ in RP is a post-alveolar approximant.',true,'Tongue tip near the back of the alveolar ridge, no friction.','cons'],
 ['/θ/ is a voiced dental fricative.',false,'/θ/ is voiceless; /ð/ is voiced.','cons'],
 ['/tʃ/ and /dʒ/ are palato-alveolar affricates.',true,'Closure plus slow, fricative release.','cons'],
 ['/j/ is a velar approximant.',false,'/j/ is palatal.','cons']
],

/* study notes shown before each boss */
notes: {
 anat: ['Air: lungs → trachea → larynx (vocal folds, glottis) → pharynx → oral or nasal cavity.','The roof of the mouth, front to back: teeth, alveolar ridge, hard palate, soft palate (velum), uvula.','Tongue: tip, blade, front, back, root.','Velum raised = oral sound. Velum lowered = nasal.','Larynx = krtań (cartilage). Glottis = głośnia (gap between the vocal folds). Epiglottis = nagłośnia.'],
 cons: ['Describe a consonant as voicing + place + manner: /ŋ/ = voiced velar nasal.','Fortis = voiceless, lenis = voiced.','Plosive: closure, hold, quick release. Affricate: closure, slow release with friction.','Fricative: narrowing, hiss. Approximant: no friction. Lateral: air over the sides of the tongue.','Diacritics: ʰ aspirated, ̪ dental, ̥ devoiced, ̚ unreleased, ̩ syllabic; ɫ is dark l and ʔ the glottal stop.'],
 vow: ['Vowels are described by height (close/high – open/low), advancement (front – central – back), tense/lax and lip shape.','Long vowels are tense: /iː ɑː ɔː uː ɜː/. Short vowels are lax.','Rounded: /uː ʊ ɔː ɒ/. Central: /ɜː ə ʌ/.','Closing diphthongs glide to /ɪ/ (eɪ aɪ ɔɪ) or /ʊ/ (əʊ aʊ). Centring ones glide to /ə/ (ɪə eə ʊə).','The first element of a diphthong is the stronger one.'],
 trans: ['Use British phonemic transcription inside slashes.','park /ɑː/, turn /ɜː/, caught /ɔː/, full /ʊ/, young /ʌ/, book /ʊ/.','dear /ɪə/, bear /eə/, cure /ʊə/ (/kjʊə/), owl /aʊ/.','Put ˈ before the stressed syllable: computer /kəmˈpjuːtə/.','Non-rhotic: no /r/ before a consonant or pause (park /pɑːk/, bear /beə/).'],
 phon: ['Phoneme /k/: abstract, contrastive. Allophone [kʰ]: a concrete realisation.','Minimal pair → contrastive distribution → separate phonemes.','Complementary distribution + phonetic similarity → allophones.','Aspiration: fortis /p t k/ at the start of a stressed syllable, not after /s/.','Pre-fortis clipping: vowels shorten before voiceless consonants. VOT: the gap between release and voicing.']
}
};
