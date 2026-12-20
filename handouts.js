/* Words from the student's course handout (pronunciation coursebook, sections 28 θ, 29 ð, 34 ŋ).
   Transcriptions are copied as printed. A word already in the list keeps its form; a differing
   handout form is added as an accepted alternative. */
(function(){const P=window.PQ;
const H=[
 {id:'28',s:'θ',title:'28. θ – panther',words:[
  ['panther','ˈpænθə'],
  ['thing','θɪŋ'],['thief','θiːf'],['theft','θeft'],['thatch','θætʃ'],['thank','θæŋk'],['thumb','θʌm'],['thought','θɔːt'],['third','θɜːd'],['thigh','θaɪ'],['thorn','θɔːn'],
  ['earth','ɜːθ'],['worth','wɜːθ'],['both','bəʊθ'],['oath','əʊθ'],['youth','juːθ'],['truth','truːθ'],['cloth','klɒθ'],['moth','mɒθ'],['stealth','stelθ'],['wealth','welθ'],['mouth','maʊθ'],['south','saʊθ'],
  ['thermal','ˈθɜːml̩'],['thousand','ˈθaʊzn̩d'],['thesis','ˈθiːsɪs'],['theory','ˈθɪəri'],['thirsty','ˈθɜːsti'],['thorough','ˈθʌrə'],
  ['healthy','ˈhelθi'],['wealthy','ˈwelθi'],['worthless','ˈwɜːθləs'],['breathless','ˈbreθləs'],['author','ˈɔːθə'],['method','ˈmeθəd'],
  ['athletic','æθˈletɪk'],['pathetic','pəˈθetɪk'],['authentic','ɔːˈθentɪk'],
  ['ether','ˈiːθə'],['ethos','ˈiːθɒs'],['pathos','ˈpeɪθɒs'],['anthem','ˈænθəm'],['lethal','ˈliːθl̩'],['theses','ˈθiːsiːz'],['diphthong','ˈdɪfθɒŋ'],['triphthong','ˈtrɪfθɒŋ'],
  ['apathy','ˈæpəθi'],['sympathy','ˈsɪmpəθi'],['hyacinth','ˈhaɪəsɪnθ'],['labyrinth','ˈlæbərɪnθ'],['therapist','ˈθerəpɪst'],['stethoscope','ˈsteθəskəʊp'],
  ['apathetic','ˌæpəˈθetɪk'],['arithmetic','əˈrɪθmətɪk'],['thermometer','θəˈmɒmɪtə'],['methodical','məˈθɒdɪkl̩'],['orthography','ɔːˈθɒɡrəfi'],
  ['sympathetic','ˌsɪmpəˈθetɪk'],['therapeutic','ˌθerəˈpjuːtɪk'],['theoretic','θɪəˈretɪk'],['philanthropic','ˌfɪlənˈθrɒpɪk'],
  ['thyme','taɪm'],['Thames','temz'],['Thompson','ˈtɒmpsən'],['Thomas','ˈtɒməs'],['Anthony','ˈæntəni'],['Thailand','ˈtaɪlænd'],['Theresa','təˈriːzə'],['Mathilda','məˈtɪldə'],
  ['Ruth','ruːθ'],['Ethel','ˈeθl̩'],['Edith','ˈiːdɪθ'],['Judith','ˈdʒuːdɪθ'],['Arthur','ˈɑːθə'],['Matthew','ˈmæθjuː'],['Elizabeth','ɪˈlɪzəbəθ'],['Bartholomew','bɑːˈθɒləmjuː'],
  ['Pythia','ˈpɪθiə'],['Ethiopia','ˌiːθiˈəʊpiə'],['Parthenon','ˈpɑːθənən'],['Bethlehem','ˈbeθlɪhem'],['Goliath','ɡəˈlaɪəθ'],['Othello','əˈθeləʊ'],['Smithsonian','ˌsmɪθˈsəʊniən'],['Lithuania','ˌlɪθjuˈeɪniə'],
  ['thick','θɪk'],['thin','θɪn'],['three','θriː'],['through','θruː'],['throw','θrəʊ'],['sixth','sɪksθ'],['birthday','ˈbɜːθdeɪ'],['throbbing','ˈθrɒbɪŋ'],['Thursday','ˈθɜːzdeɪ'],['thrush','θrʌʃ'],['throb','θrɒb']]},
 {id:'29',s:'ð',title:'29. ð – leather carp',words:[
  ['leather','ˈleðə'],
  ['this','ðɪs'],['these','ðiːz'],['that','ðæt'],['those','ðəʊz'],['they','ðeɪ'],['then','ðen'],['though','ðəʊ'],['their','ðeə'],['there','ðeə'],["they're",'ðeə'],
  ['seethe','siːð'],['teethe','tiːð'],['lathe','leɪð'],['bathe','beɪð'],['mouth (v.)','maʊð'],['booth','buːð'],['smooth','smuːð'],['soothe','suːð'],
  ['mother','ˈmʌðə'],['brother','ˈbrʌðə'],['father','ˈfɑːðə'],['rather','ˈrɑːðə'],['lather','ˈlɑːðə'],['gather','ˈɡæðə'],['bother','ˈbɒðə'],['heather','ˈheðə'],['feather','ˈfeðə'],['weather','ˈweðə'],['either','ˈaɪðə'],['neither','ˈnaɪðə'],
  ['clothes','kləʊðz'],['mouths','maʊðz'],['youths','juːðz'],['paths','pɑːðz'],['truths','truːðz'],['rhythms','ˈrɪðəmz'],
  ['southern','ˈsʌðən'],['northern','ˈnɔːðən'],['worthy','ˈwɜːði'],['heathen','ˈhiːðən'],
  ['thou','ðaʊ'],['thy','ðaɪ'],['thus','ðʌs'],['loathe','ləʊð'],['blithe','blaɪð'],['scythe','saɪð'],
  ['scathing','ˈskeɪðɪŋ'],['brethren','ˈbreðrən'],['fathom','ˈfæðəm'],['loathsome','ˈləʊðsəm'],['swarthy','ˈswɔːði'],['smithy','ˈsmɪði'],
  ['hither','ˈhɪðə'],['thither','ˈðɪðə'],['bequeath','bɪˈkwiːð'],['betrothal','bɪˈtrəʊðl̩'],
  ['breathe','briːð'],['clothe','kləʊð'],['other','ˈʌðə'],['than','ðæn']]},
 {id:'34',s:'ŋ',title:'34. ŋ – nightingale',words:[
  ['nightingale','ˈnaɪtɪŋɡeɪl'],
  ['bang','bæŋ'],['slang','slæŋ'],['hang','hæŋ'],['sing','sɪŋ'],['ring','rɪŋ'],['king','kɪŋ'],['wrong','rɒŋ'],['gong','ɡɒŋ'],['strong','strɒŋ'],['tongue','tʌŋ'],['lung','lʌŋ'],['sung','sʌŋ'],
  ['singer','ˈsɪŋə'],['singing','ˈsɪŋɪŋ'],['ringer','ˈrɪŋə'],['ringing','ˈrɪŋɪŋ'],['hanger','ˈhæŋə'],['hanging','ˈhæŋɪŋ'],['banger','ˈbæŋə'],['banging','ˈbæŋɪŋ'],['long (v.)','lɒŋ'],['longing','ˈlɒŋɪŋ'],
  ['long','lɒŋ'],['longer','ˈlɒŋɡə'],['longest','ˈlɒŋɡəst'],['stronger','ˈstrɒŋɡə'],['strongest','ˈstrɒŋɡəst'],['young','jʌŋ'],['younger','ˈjʌŋɡə'],['youngest','ˈjʌŋɡəst'],
  ['Birmingham','ˈbɜːmɪŋəm'],['Buckingham','ˈbʌkɪŋəm'],['Nottingham','ˈnɒtɪŋəm'],['Sandringham','ˈsændrɪŋəm'],['Singapore','ˌsɪŋəˈpɔː'],
  ['mingle','ˈmɪŋɡl̩'],['single','ˈsɪŋɡl̩'],['angle','ˈæŋɡl̩'],['tangle','ˈtæŋɡl̩'],['wrangle','ˈræŋɡl̩'],['bangle','ˈbæŋɡl̩'],
  ['hungry','ˈhʌŋɡri'],['angry','ˈæŋɡri'],['finger','ˈfɪŋɡə'],['linger','ˈlɪŋɡə'],['congress','ˈkɒŋɡres'],['conger','ˈkɒŋɡə'],['language','ˈlæŋɡwɪdʒ'],
  ['lynx','lɪŋks'],['monks','mʌŋks'],['thanks','θæŋks'],['banks','bæŋks'],['ankle','ˈæŋkl̩'],['uncle','ˈʌŋkl̩'],
  ['monkey','ˈmʌŋki'],['donkey','ˈdɒŋki'],['anchor','ˈæŋkə'],['anxious','ˈæŋkʃəs'],['conquer','ˈkɒŋkə'],['banquet','ˈbæŋkwɪt'],
  ['syncope','ˈsɪŋkəpi'],['thanksgiving','ˈθæŋksɡɪvɪŋ'],
  ['turning','ˈtɜːnɪŋ'],['twisting','ˈtwɪstɪŋ'],['wedding','ˈwedɪŋ'],['spring','sprɪŋ'],['song','sɒŋ'],['charming','ˈtʃɑːmɪŋ'],['shaking','ˈʃeɪkɪŋ'],['lungs','lʌŋz']]}
];
/* extra accepted forms (handout prints an optional schwa or a variant) */
const XALT={rhythms:['ˈrɪðm̩z','ˈrɪðmz'],Thursday:['ˈθɜːzdi'],Singapore:['ˌsɪŋɡəˈpɔː'],Ethel:['ˈeθəl'],lethal:['ˈliːθəl'],methodical:['məˈθɒdɪkəl'],betrothal:['bɪˈtrəʊðəl'],
 mingle:['ˈmɪŋɡəl'],single:['ˈsɪŋɡəl'],angle:['ˈæŋɡəl'],tangle:['ˈtæŋɡəl'],wrangle:['ˈræŋɡəl'],bangle:['ˈbæŋɡəl'],ankle:['ˈæŋkəl'],uncle:['ˈʌŋkəl'],theoretic:['ˌθɪəˈretɪk','ˌθiːəˈretɪk'],syncope:['ˈsɪŋkəpiː']};
const nrm=s=>String(s).replace(/[ˈˌ\s]/g,'');
const have={};P.words.forEach(w=>have[w[0]]=w);
P.alt=P.alt||{};const addAlt=(w,f)=>{const b=w.replace(/ \(.*\)/,'');const L=P.alt[b]=P.alt[b]||[];if(!L.some(x=>nrm(x)===nrm(f)))L.push(f)};
H.forEach(h=>h.words.forEach(([w,tr])=>{const e=have[w];if(!e){const n=[w,tr,0];P.words.push(n);have[w]=n}else if(nrm(e[1])!==nrm(tr))addAlt(w,tr)}));
Object.entries(XALT).forEach(([w,L])=>L.forEach(f=>addAlt(w,f)));
P.handouts=H.map(h=>({id:h.id,s:h.s,title:h.title,words:h.words.map(x=>x[0])}));
/* meanings from the student's own margin notes */
P.gloss=Object.assign(P.gloss||{},{scathing:'severe (of criticism)',fathom:'1) to measure the depth of water (1 fathom ≈ 1.8 m); 2) to understand',swarthy:'having dark skin',smithy:'kuźnia',
 thither:'in that direction',bequeath:'zapisać (coś komuś) w testamencie',betrothal:'engagement',thrush:'a brown bird with spots on its front',throb:'a long, strong, regular beat',
 lathe:'a machine that shapes wood or metal',lather:'a white mass of bubbles',heathen:'not connected with the Christian religion'});
/* minimal pairs from the handout (28.2, 29.2) */
P.pairs=P.pairs||[];P.pairs.push(
 {q:'Tap every real minimal pair for θ vs s.',tag:'ch6',o:[['thick','sick',1],['thumb','sum',1],['thong','song',1],['thank','sank',1],['fourth','force',1],['thigh','sigh',1],['mouth','mouse',1],['thick','tick',0],['three','free',0]],x:'Handout 28.2: thick–sick, thin–sin, thumb–sum, thong–song, thank–sank, thought–sort, fourth–force, thigh–sigh, mouth–mouse. thick–tick is θ vs t, three–free is θ vs f.'},
 {q:'Tap every real minimal pair for θ vs t.',tag:'ch6',o:[['thin','tin',1],['thank','tank',1],['three','tree',1],['thought','taught',1],['heath','heat',1],['thrill','trill',1],['pith','pit',1],['thin','sin',0],['thirst','first',0]],x:'Handout 28.2: thick–tick, thin–tin, thank–tank, three–tree, thought–taught, thigh–tie, heath–heat, thrill–trill, pith–pit. thin–sin is θ vs s, thirst–first is θ vs f.'},
 {q:'Tap every real minimal pair for θ vs f.',tag:'ch6',o:[['three','free',1],['thread','Fred',1],['therm','firm',1],['thirst','first',1],['thought','fought',1],['thrill','frill',1],['troth','trough',1],['three','tree',0],['thigh','sigh',0]],x:'Handout 28.2: three–free, thread–Fred, thin–fin, therm–firm, thirst–first, thought–fought, thrill–frill, think–fink, troth–trough.'},
 {q:'Tap every real minimal pair for ð vs z.',tag:'ch6',o:[['seethe','sees',1],['lathe','laze',1],['clothe','close (v.)',1],['breathe','breeze',1],['bathe','bays',1],['loathe','lows',1],['then','den',0],['teeth','teethe',0]],x:'Handout 29.2: seethe–sees, lathe–laze, clothe–close (v.), breathe–breeze, bathe–bays, loathe–lows. then–den is ð vs d, teeth–teethe is θ vs ð.'},
 {q:'Tap every real minimal pair for ð vs d.',tag:'ch6',o:[['then','den',1],['than','Dan',1],['other','udder',1],['seethe','seed',1],['lathe','laid',1],['there','dare',1],['lathe','laze',0],['thigh','thy',0]],x:'Handout 29.2: then–den, than–Dan, other–udder, seethe–seed, lathe–laid, there–dare.'},
 {q:'Tap every real minimal pair for θ vs ð.',tag:'ch6',o:[['thigh','thy',1],['teeth','teethe',1],['mouth (n.)','mouth (v.)',1],['wreath (n.)','wreathe (v.)',1],['breath','breathe',0],['bath','bathe',0]],x:'Handout 29.2: thigh–thy, teeth–teethe, mouth (n.) maʊθ – mouth (v.) maʊð, wreath–wreathe. breath–breathe and bath–bathe change the vowel too (e–iː, ɑː–eɪ), so they are not minimal pairs.'},
 {q:'Tap every word where ŋ is followed by a ɡ sound.',tag:'ch7',o:[['finger','',1],['longer (comparative)','',1],['hungry','',1],['language','',1],['younger','',1],['singer','',0],['hanger','',0],['longing','',0]],x:'Handout 34.1–34.3: ŋɡ inside a single morpheme (finger, hungry, language) and in comparatives and superlatives of long, strong, young. Not in sing+er, hang+er, long+ing: there the ending is added to a word that ends in ŋ.'});
})();
