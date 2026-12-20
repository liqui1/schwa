/* Roach, English Phonetics and Phonology (2nd ed., 1991), chapters 8–11.
   Written for study, in our own words, from the book, its answer keys and Tape Units 8–11. */
(function(P){
const add=(k,arr)=>P[k].push(...arr);

/* ---------- words (book transcriptions; stress marks as printed or added for polysyllables) ---------- */
const NW=[
 // ch8
 ['err','ɜː'],['ask','ɑːsk'],['try','traɪ'],['bar','bɑː'],['am','æm'],['ought','ɔːt'],['ease','iːz'],['run','rʌn'],['sat','sæt'],['going','ˈɡəʊɪŋ'],['extra','ˈekstrə'],['sting','stɪŋ'],['sway','sweɪ'],['smoke','sməʊk'],['few','fjuː'],
 ['spin','spɪn'],['stick','stɪk'],['skin','skɪn'],['sphere','sfɪə'],['smell','smel'],['snow','snəʊ'],['slip','slɪp'],['swim','swɪm'],['clay','kleɪ'],['black','blæk'],['glue','ɡluː'],['fly','flaɪ'],['pray','preɪ'],['cry','kraɪ'],['bring','brɪŋ'],['drip','drɪp'],['grin','ɡrɪn'],['fry','fraɪ'],['throw','θrəʊ'],['shrew','ʃruː'],['twin','twɪn'],['dwell','dwel'],['thwart','θwɔːt'],['beauty','ˈbjuːti'],['huge','hjuːdʒ'],['muse','mjuːz'],['news','njuːz'],['lewd','ljuːd'],
 ['split','splɪt'],['stream','striːm'],['splay','spleɪ'],['spray','spreɪ'],['spew','spjuː'],['string','strɪŋ'],['stew','stjuː'],['screen','skriːn'],['squeak','skwiːk'],['skewer','ˈskjuːə'],
 ['bets','bets'],['beds','bedz'],['backed','bækt'],['bagged','bæɡd'],['eighth','eɪtθ'],['axe','æks'],['helped','helpt'],['banks','bæŋks'],['bonds','bɒndz'],['twelfth','twelfθ'],['fifths','fɪfθs'],['next','nekst'],['lapsed','læpst'],['twelfths','twelfθs'],['prompts','prɒmpts'],['sixths','sɪksθs'],['texts','teksts'],['students','ˈstjuːdn̩ts'],
 ['cramped','kræmpt'],['squealed','skwiːld'],['eighths','eɪtθs'],['splash','splæʃ'],['spot','spɒt'],['plough','plaʊ'],['stone','stəʊn'],['twist','twɪst'],['skate','skeɪt'],['cream','kriːm'],['smile','smaɪl'],['flame','fleɪm'],['shrink','ʃrɪŋk'],['slam','slæm'],['switch','swɪtʃ'],['stray','streɪ'],['screw','skruː'],['squash','skwɒʃ'],['skew','skjuː'],
 ['packed','pækt'],['rigged','rɪɡd'],['duct','dʌkt'],['dropped','drɒpt'],['leapt','lept'],['robbed','rɒbd'],['grabbed','ɡræbd'],['helps','helps'],['ranged','reɪndʒd'],['thanked','θæŋkt'],['risks','rɪsks'],['edged','edʒd'],['reached','riːtʃt'],
 ['scraped','skreɪpt'],['grudged','ɡrʌdʒd'],['scripts','skrɪpts'],['crunched','krʌnʃt'],['thrones','θrəʊnz'],['plunged','plʌndʒd'],['quench','kwenʃ'],
 // ch9
 ['father','ˈfɑːðə'],['bottle','ˈbɒtl̩'],['attend','əˈtend'],['character','ˈkærəktə'],['barracks','ˈbærəks'],['particular','pəˈtɪkjələ'],['molar','ˈməʊlə'],['monarchy','ˈmɒnəki'],['intimate','ˈɪntɪmət'],['accurate','ˈækjərət'],['desolate','ˈdesələt'],['private','ˈpraɪvɪt'],['tomorrow','təˈmɒrəʊ'],['carrot','ˈkærət'],['forget','fəˈɡet'],['ambassador','æmˈbæsədə'],['settlement','ˈsetl̩mənt'],['violet','ˈvaɪələt'],['postmen','ˈpəʊstmən'],['perhaps','pəˈhæps'],['stronger','ˈstrɒŋɡə'],['superman','ˈsuːpəmæn'],['autumn','ˈɔːtəm'],['support','səˈpɔːt'],['halibut','ˈhælɪbət'],['thorough','ˈθʌrə'],['borough','ˈbʌrə'],['gracious','ˈɡreɪʃəs'],['callous','ˈkæləs'],
 ['easy','ˈiːzi'],['busy','ˈbɪzi'],['happy','ˈhæpi'],['valley','ˈvæli'],['happier','ˈhæpiə'],['easiest','ˈiːziəst'],['hurrying','ˈhʌriɪŋ'],['react','riˈækt'],['deactivate','diˈæktɪveɪt'],['appreciate','əˈpriːʃieɪt'],['hilarious','hɪˈleəriəs'],['resist','rɪˈzɪst'],['inane','ɪˈneɪn'],['incident','ˈɪnsɪdn̩t'],['orchestra','ˈɔːkɪstrə'],['artichoke','ˈɑːtɪtʃəʊk'],['swimming','ˈswɪmɪŋ'],['liquid','ˈlɪkwɪd'],['optic','ˈɒptɪk'],['evacuation','ɪˌvækjuˈeɪʃn̩'],['influenza','ˌɪnfluˈenzə'],
 ['cattle','ˈkætl̩'],['muddle','ˈmʌdl̩'],['tunnel','ˈtʌnl̩'],['wrestle','ˈresl̩'],['couple','ˈkʌpl̩'],['trouble','ˈtrʌbl̩'],['struggle','ˈstrʌɡl̩'],['knuckle','ˈnʌkl̩'],['bottling','ˈbɒtl̩ɪŋ'],['muddling','ˈmʌdl̩ɪŋ'],['struggling','ˈstrʌɡl̩ɪŋ'],['coddling','ˈkɒdl̩ɪŋ'],['codling','ˈkɒdlɪŋ'],['panel','ˈpænl̩'],['papal','ˈpeɪpl̩'],['petal','ˈpetl̩'],['parcel','ˈpɑːsl̩'],['kernel','ˈkɜːnl̩'],['pedal','ˈpedl̩'],['ducal','ˈdjuːkl̩'],
 ['tonight','təˈnaɪt'],['canary','kəˈneəri'],['threaten','ˈθretn̩'],['threatening','ˈθretn̩ɪŋ'],['eaten','ˈiːtn̩'],['sullen','ˈsʌlən'],['pigeon','ˈpɪdʒən'],['toboggan','təˈbɒɡən'],['wagon','ˈwæɡən'],['happen','ˈhæpn̩'],['ribbon','ˈrɪbn̩'],['seven','ˈsevn̩'],['heaven','ˈhevn̩'],['often','ˈɒfn̩'],['lantern','ˈlæntən'],['abandon','əˈbændən'],
 ['history','ˈhɪstri'],['flattery','ˈflætəri'],['Hungary','ˈhʌŋɡəri'],['hungry','ˈhʌŋɡri'],['national','ˈnæʃn̩l̩'],['literal','ˈlɪtr̩l̩'],['veteran','ˈvetr̩n̩'],
 ['about','əˈbaʊt'],['ahead','əˈhed'],['again','əˈɡen'],['oppose','əˈpəʊz'],['offend','əˈfend'],['suppose','səˈpəʊz'],['suggest','səˈdʒest'],['forbid','fəˈbɪd'],['percent','pəˈsent'],['survive','səˈvaɪv'],['surprise','səˈpraɪz'],
 ['ballad','ˈbæləd'],['necklace','ˈnekləs'],['melon','ˈmelən'],['purpose','ˈpɜːpəs'],['hundred','ˈhʌndrəd'],['circus','ˈsɜːkəs'],['album','ˈælbəm'],['tankard','ˈtæŋkəd'],['custard','ˈkʌstəd'],['standard','ˈstændəd'],['juror','ˈdʒʊərə'],['major','ˈmeɪdʒə'],['manor','ˈmænə'],['longer','ˈlɒŋɡə'],['eastern','ˈiːstən'],['nature','ˈneɪtʃə'],['posture','ˈpɒstʃə'],['creature','ˈkriːtʃə'],['vicious','ˈvɪʃəs'],['colour','ˈkʌlə'],['customer','ˈkʌstəmə'],['pantomime','ˈpæntəmaɪm'],['jeopardy','ˈdʒepədi'],['yesterday','ˈjestədeɪ'],
 ['excite','ɪkˈsaɪt'],['exist','ɪɡˈzɪst'],['device','dɪˈvaɪs'],['resume','rɪˈzjuːm'],['relate','rɪˈleɪt'],['effect','ɪˈfekt'],['city','ˈsɪti'],['funny','ˈfʌni'],['lazy','ˈleɪzi'],['many','ˈmeni'],['only','ˈəʊnli'],['lady','ˈleɪdi'],
 ['bottled','ˈbɒtl̩d'],['tunnelled','ˈtʌnl̩d'],['wrestling','ˈresl̩ɪŋ'],['burden','ˈbɜːdn̩'],['frighten','ˈfraɪtn̩'],['frightened','ˈfraɪtn̩d'],['listen','ˈlɪsn̩'],['listening','ˈlɪsn̩ɪŋ'],
 ['gardener','ˈɡɑːdn̩ə'],['column','ˈkɒləm'],['handles','ˈhændl̩z'],['alive','əˈlaɪv'],['pretend','prɪˈtend'],['sudden','ˈsʌdn̩'],['polite','pəˈlaɪt'],['puzzle','ˈpʌzl̩'],
 // ch10
 ['open','ˈəʊpən'],['camera','ˈkæmr̩ə'],['potato','pəˈteɪtəʊ'],['apartment','əˈpɑːtmənt'],['relation','rɪˈleɪʃn̩'],['receive','rɪˈsiːv'],['around','əˈraʊnd'],['photographic','ˌfəʊtəˈɡræfɪk'],['anthropology','ˌænθrəˈpɒlədʒi'],['poetic','pəʊˈetɪk'],['pathetic','pəˈθetɪk'],
 ['apply','əˈplaɪ'],['arrive','əˈraɪv'],['attract','əˈtrækt'],['assist','əˈsɪst'],['enter','ˈentə'],['envy','ˈenvi'],['equal','ˈiːkwəl'],['follow','ˈfɒləʊ'],['borrow','ˈbɒrəʊ'],['permit','pəˈmɪt (verb)'],['lovely','ˈlʌvli'],['even','ˈiːvn̩'],['hollow','ˈhɒləʊ'],['divine','dɪˈvaɪn'],['correct','kəˈrekt'],['honest','ˈɒnɪst'],['money','ˈmʌni'],['product','ˈprɒdʌkt'],['larynx','ˈlærɪŋks'],['estate','ɪˈsteɪt'],['balloon','bəˈluːn'],['design','dɪˈzaɪn'],
 ['encounter','ɪŋˈkaʊntə'],['determine','dɪˈtɜːmɪn'],['entertain','ˌentəˈteɪn'],['resurrect','ˌrezəˈrekt'],['mimosa','mɪˈməʊzə'],['disaster','dɪˈzɑːstə'],['synopsis','sɪˈnɒpsɪs'],['quantity','ˈkwɒntɪti'],['cinema','ˈsɪnəmə'],['emperor','ˈempr̩ə'],['custody','ˈkʌstədi'],['intellect','ˈɪntəlekt'],['alkali','ˈælkəlaɪ'],['marigold','ˈmærɪɡəʊld'],['stalactite','ˈstæləktaɪt'],['opportune','ˈɒpətjuːn'],['derelict','ˈderəlɪkt'],['insolent','ˈɪnsələnt'],['anthropoid','ˈænθrəpɔɪd'],
 ['protect','prəˈtekt'],['clamber','ˈklæmbə'],['festoon','fesˈtuːn'],['detest','dɪˈtest'],['bellow','ˈbeləʊ'],['menace','ˈmenɪs'],['language','ˈlæŋɡwɪdʒ'],['captain','ˈkæptɪn'],['career','kəˈrɪə'],['paper','ˈpeɪpə'],['event','ɪˈvent'],['injury','ˈɪndʒəri'],
 ['enemy','ˈenɪmi'],['collect','kəˈlekt'],['capital','ˈkæpɪtl̩'],['carnation','kɑːˈneɪʃn̩'],['paradise','ˈpærədaɪs'],['subtract','səbˈtrækt'],['elephant','ˈelɪfənt'],['observer','əbˈzɜːvə'],['profit','ˈprɒfɪt'],
 ['deceive','dɪˈsiːv'],['sharpen','ˈʃɑːpən'],['pronounce','prəˈnaʊns'],['copy','ˈkɒpi'],['conquer','ˈkɒŋkə'],['polish','ˈpɒlɪʃ'],['depend','dɪˈpend'],['complete','kəmˈpliːt'],['alone','əˈləʊn'],['below','bɪˈləʊ'],['yellow','ˈjeləʊ'],['early','ˈɜːli'],['sublime','səˈblaɪm'],['heavy','ˈhevi'],
 ['bishop','ˈbɪʃəp'],['aspect','ˈæspekt'],['affair','əˈfeə'],['carpet','ˈkɑːpɪt'],['defeat','dɪˈfiːt'],['office','ˈɒfɪs'],['array','əˈreɪ'],['patrol','pəˈtrəʊl'],['dentist','ˈdentɪst'],
 ['deliver','dɪˈlɪvə'],['interrupt','ˌɪntəˈrʌpt'],['elicit','ɪˈlɪsɪt'],['commandeer','ˌkɒmənˈdɪə'],['imagine','ɪˈmædʒɪn'],['important','ɪmˈpɔːtn̩t'],['enormous','ɪˈnɔːməs'],['decimal','ˈdesɪml̩'],['abnormal','æbˈnɔːml̩'],['fantastic','fænˈtæstɪk'],['negative','ˈneɡətɪv'],['unlikely','ʌnˈlaɪkli'],
 ['furniture','ˈfɜːnɪtʃə'],['disciple','dɪˈsaɪpl̩'],['ambulance','ˈæmbjələns'],['cathedral','kəˈθiːdrəl'],['holocaust','ˈhɒləkɔːst'],['transistor','trænˈzɪstə'],['accident','ˈæksɪdn̩t'],['tomato','təˈmɑːtəʊ'],
 // ch11
 ['careful','ˈkeəfl̩'],['careless','ˈkeələs'],['semicircle','ˈsemɪsɜːkl̩'],['personality','ˌpɜːsn̩ˈælɪti'],['pleasant','ˈplezn̩t'],['unpleasant','ʌnˈplezn̩t'],['market','ˈmɑːkɪt'],['marketing','ˈmɑːkɪtɪŋ'],['magnet','ˈmæɡnət'],['magnetic','mæɡˈnetɪk'],['Japan','dʒəˈpæn'],['Japanese','ˌdʒæpəˈniːz'],
 ['ascertain','ˌæsəˈteɪn'],['refugee','ˌrefjʊˈdʒiː'],['evacuee','ɪˌvækjuˈiː'],['mountaineer','ˌmaʊntɪˈnɪə'],['volunteer','ˌvɒlənˈtɪə'],['Portuguese','ˌpɔːtʃəˈɡiːz'],['journalese','ˌdʒɜːnl̩ˈiːz'],['cigarette','ˌsɪɡəˈret'],['launderette','ˌlɔːndəˈret'],['picturesque','ˌpɪktʃəˈresk'],['unique','juːˈniːk'],
 ['comfort','ˈkʌmfət'],['comfortable','ˈkʌmftəbl̩'],['anchor','ˈæŋkə'],['anchorage','ˈæŋkərɪdʒ'],['refusal','rɪˈfjuːzl̩'],['widen','ˈwaɪdn̩'],['wonderful','ˈwʌndəfl̩'],['amazing','əˈmeɪzɪŋ'],['devil','ˈdevl̩'],['devilish','ˈdevl̩ɪʃ'],['birdlike','ˈbɜːdlaɪk'],['powerless','ˈpaʊələs'],['hurriedly','ˈhʌrɪdli'],['punish','ˈpʌnɪʃ'],['punishment','ˈpʌnɪʃmənt'],['yellowness','ˈjeləʊnəs'],['poison','ˈpɔɪzn̩'],['poisonous','ˈpɔɪzn̩əs'],['glory','ˈɡlɔːri'],['glorify','ˈɡlɔːrɪfaɪ'],['otherwise','ˈʌðəwaɪz'],['replenish','rɪˈplenɪʃ'],['demolish','dɪˈmɒlɪʃ'],
 ['advantage','ədˈvɑːntɪdʒ'],['advantageous','ˌædvənˈteɪdʒəs'],['photography','fəˈtɒɡrəfi'],['proverb','ˈprɒvɜːb'],['proverbial','prəˈvɜːbiəl'],['climate','ˈklaɪmɪt'],['climatic','klaɪˈmætɪk'],['perfection','pəˈfekʃn̩'],['injure','ˈɪndʒə'],['injurious','ɪnˈdʒʊəriəs'],['tranquil','ˈtræŋkwɪl'],['tranquillity','træŋˈkwɪlɪti'],['reflex','ˈriːfleks'],['reflexive','rɪˈfleksɪv'],
 ['importance','ɪmˈpɔːtn̩s'],['centenary','senˈtiːnəri'],['consonant','ˈkɒnsənənt'],['military','ˈmɪlɪtri'],
 ['typewriter','ˈtaɪpraɪtə'],['sunrise','ˈsʌnraɪz'],['suitcase','ˈsjuːtkeɪs'],['armchair','ˈɑːmtʃeə'],['sunflower','ˈsʌnflaʊə'],['controversy','ˈkɒntrəvɜːsi'],['formidable','ˈfɔːmɪdəbl̩'],['confirmation','ˌkɒnfəˈmeɪʃn̩'],['defective','dɪˈfektɪv'],['Javanese','ˌdʒɑːvəˈniːz']
];
{const have=new Set(P.words.map(w=>w[0].replace(/ \(.*\)/,'')));NW.forEach(([w,t])=>{if(/ \(/.test(t))return;if(!have.has(w)){P.words.push([w,t,0]);have.add(w)}})}
{const FIX={bottle:'ˈbɒtl̩',careful:'ˈkeəfl̩',poison:'ˈpɔɪzn̩'};P.words.forEach(w=>{if(FIX[w[0]])w[1]=FIX[w[0]]})}
P.alt=Object.assign(P.alt||{},{monarchy:['ˈmɒnəkɪ'],private:['ˈpraɪvət'],history:['ˈhɪstr̩i'],flattery:['ˈflætr̩i'],Hungary:['ˈhʌŋɡr̩i'],national:['ˈnæʃənl̩','ˈnæʃn̩əl'],literal:['ˈlɪtərəl','ˈlɪtrəl'],veteran:['ˈvetrən','ˈvetərn̩','ˈvetərən'],happen:['ˈhæpən','ˈhæpm̩'],ribbon:['ˈrɪbən'],seven:['ˈsevən'],heaven:['ˈhevən'],often:['ˈɒfən','ˈɒftən'],emperor:['ˈempərə'],camera:['ˈkæmərə'],insolent:['ˈɪnsl̩ənt'],alkali:['ˈælkl̩aɪ'],injury:['ˈɪndʒr̩i'],anchorage:['ˈæŋkr̩ɪdʒ'],centenary:['senˈtiːnr̩i'],consonant:['ˈkɒnsn̩ənt'],military:['ˈmɪlɪtr̩i'],controversy:['kənˈtrɒvəsi'],formidable:['fəˈmɪdəbl̩'],unique:['ˌjuːˈniːk'],launderette:['ˌlɔːndr̩ˈet'],cigarette:['ˌsɪɡr̩ˈet'],comfortable:['ˈkʌmfətəbl̩'],derelict:['ˈderɪlɪkt'],thicken:['ˈθɪkən','ˈθɪkŋ̩'],crunched:['krʌntʃt'],quench:['kwentʃ'],bottle:['ˈbɒtl'],careful:['ˈkeəfl'],poison:['ˈpɔɪzn']});

/* ---------- chapter word / sound lists ---------- */
Object.assign(P.chapters,{
 ch8:{words:['spot','plough','stone','twist','skate','cream','sphere','pure','smile','flame','snow','shrink','slam','view','switch','thwart','splay','stray','screw','spray','stew','squash','spew','skew','packed','rigged','bagged','duct','dropped','leapt','robbed','grabbed','helps','next','sixth','ranged','thanked','risks','edged','reached','twelfths','texts','scraped','grudged','clothes','scripts','crunched','thrones','plunged','quench','split','stream','square','helped','banks','bonds','twelfth','fifths','lapsed','prompts','sixths','eighths','splash','squealed','cramped','bets','beds','backed','bump','bent','bank','belt','ask','play','try','quick','few','sting','sway','smoke'],sounds:[]},
 ch9:{words:['father','bottle','attend','character','particular','intimate','accurate','tomorrow','potato','carrot','forget','settlement','perhaps','stronger','autumn','support','thorough','gracious','callous','easy','busy','happy','valley','happier','react','appreciate','hilarious','resist','enough','incident','swimming','liquid','cattle','muddle','tunnel','wrestle','couple','trouble','struggle','bottling','coddling','codling','panel','petal','parcel','pedal','tonight','canary','threaten','eaten','sullen','pigeon','wagon','seven','often','lantern','national','about','ahead','again','oppose','suppose','suggest','forbid','survive','ballad','necklace','melon','purpose','hundred','circus','album','custard','standard','major','longer','eastern','nature','creature','vicious','colour','customer','yesterday','excite','exist','device','relate','effect','city','funny','lazy','many','only','lady','burden','frighten','listen','gardener','column','handles','alive','pretend','sudden','threatening','polite','puzzle'],sounds:[]},
 ch10:{words:['father','open','camera','potato','apartment','relation','about','receive','perhaps','around','apply','arrive','attract','assist','enter','envy','equal','lovely','even','hollow','divine','correct','alive','money','product','estate','balloon','design','encounter','determine','entertain','disaster','quantity','cinema','custody','intellect','marigold','protect','clamber','detest','bellow','menace','language','captain','career','paper','event','enemy','collect','capital','carnation','paradise','subtract','elephant','observer','profit','deceive','sharpen','pronounce','copy','depend','complete','alone','yellow','early','heavy','bishop','aspect','affair','carpet','defeat','office','patrol','dentist','deliver','interrupt','imagine','important','enormous','fantastic','negative','furniture','cathedral','accident','tomato'],sounds:[]},
 ch11:{words:['careful','careless','semicircle','personality','pleasant','unpleasant','market','marketing','magnet','magnetic','Japanese','entertain','refugee','mountaineer','volunteer','Portuguese','cigarette','picturesque','unique','comfortable','refusal','widen','wonderful','amazing','devilish','powerless','punishment','poisonous','glorify','otherwise','advantageous','photography','proverbial','climatic','perfection','injurious','tranquillity','reflexive','importance','consonant','military','typewriter','sunrise','suitcase','armchair','sunflower','confirmation','defective'],sounds:[]}
});

/* ---------- stress items: [word, syllables, stressed index (0-based), transcription, why, tag] ---------- */
const V2L='Two-syllable verb: the 2nd syllable has a long vowel or diphthong, or ends with more than one consonant, so it is stressed.';
const V2S='Two-syllable verb: the 2nd syllable has a short vowel and one (or no) final consonant, so the 1st syllable is stressed.';
const V2O='Two-syllable verb: a final syllable with əʊ is unstressed too.';
const A2='Two-syllable adjectives follow the same rule as verbs.';
const N2S='Two-syllable noun: the 2nd syllable has a short vowel, so the stress usually goes on the 1st.';
const N2L='Two-syllable noun: the 2nd syllable does not have a short vowel, so it takes the stress.';
const V3P='Three-syllable verb: the last syllable has a short vowel and at most one consonant, so the stress goes on the penultimate syllable.';
const V3F='Three-syllable verb: the final syllable has a long vowel or diphthong, or ends with more than one consonant, so it is stressed.';
const N3M='Three-syllable noun: the final syllable is weak (short vowel or əʊ) and the middle one has a long vowel or diphthong or ends with more than one consonant, so the middle is stressed.';
const N3F='Three-syllable noun: final and middle syllables both have short vowels (middle ends with at most one consonant), so the 1st syllable is stressed.';
const N3S='Three-syllable simple nouns with a "strong" final syllable (long vowel or diphthong, or several consonants) usually take stress on the 1st syllable.';
const A3='Three-syllable adjectives follow the same rule as these nouns: stress on the 1st syllable.';
const EXC='An exception to Roach’s rule: learn this one as it is.';
P.stress=[
 ['father','fa-ther',0,'ˈfɑːðə','One of Roach’s first examples of first-syllable stress.','ch10'],['camera','ca-me-ra',0,'ˈkæmr̩ə','One of Roach’s examples of first-syllable stress.','ch10'],
 ['potato','po-ta-to',1,'pəˈteɪtəʊ',N3M,'ch10'],['apartment','a-part-ment',1,'əˈpɑːtmənt','One of Roach’s examples of middle-syllable stress.','ch10'],['relation','re-la-tion',1,'rɪˈleɪʃn̩','One of Roach’s examples of middle-syllable stress.','ch10'],
 ['receive','re-ceive',1,'rɪˈsiːv',V2L,'ch10'],['perhaps','per-haps',1,'pəˈhæps','One of Roach’s examples of final-syllable stress.','ch10'],['around','a-round',1,'əˈraʊnd','The first syllable is weak; the second carries primary stress with a falling pitch.','ch10'],
 ['apply','ap-ply',1,'əˈplaɪ',V2L,'ch10'],['arrive','ar-rive',1,'əˈraɪv',V2L,'ch10'],['attract','at-tract',1,'əˈtrækt',V2L,'ch10'],['assist','as-sist',1,'əˈsɪst',V2L,'ch10'],
 ['enter','en-ter',0,'ˈentə',V2S,'ch10'],['envy','en-vy',0,'ˈenvi',V2S,'ch10'],['open','o-pen',0,'ˈəʊpən',V2S,'ch10'],['equal','e-qual',0,'ˈiːkwəl',V2S,'ch10'],['follow','fol-low',0,'ˈfɒləʊ',V2O,'ch10'],['borrow','bor-row',0,'ˈbɒrəʊ',V2O,'ch10'],
 ['lovely','love-ly',0,'ˈlʌvli',A2,'ch10'],['even','e-ven',0,'ˈiːvn̩',A2,'ch10'],['hollow','hol-low',0,'ˈhɒləʊ',A2,'ch10'],['divine','di-vine',1,'dɪˈvaɪn',A2,'ch10'],['correct','cor-rect',1,'kəˈrekt',A2,'ch10'],['alive','a-live',1,'əˈlaɪv',A2,'ch10'],
 ['honest','hon-est',0,'ˈɒnɪst','An exception Roach mentions: it ends with two consonants but is stressed on the 1st syllable.','ch10'],
 ['money','mo-ney',0,'ˈmʌni',N2S,'ch10'],['product','pro-duct',0,'ˈprɒdʌkt',N2S,'ch10'],['larynx','la-rynx',0,'ˈlærɪŋks',N2S,'ch10'],['estate','es-tate',1,'ɪˈsteɪt',N2L,'ch10'],['balloon','bal-loon',1,'bəˈluːn',N2L,'ch10'],['design','de-sign',1,'dɪˈzaɪn',N2L,'ch10'],
 ['encounter','en-coun-ter',1,'ɪŋˈkaʊntə',V3P,'ch10'],['determine','de-ter-mine',1,'dɪˈtɜːmɪn',V3P,'ch10'],['entertain','en-ter-tain',2,'ˌentəˈteɪn',V3F,'ch10'],['resurrect','re-sur-rect',2,'ˌrezəˈrekt',V3F,'ch10'],
 ['mimosa','mi-mo-sa',1,'mɪˈməʊzə',N3M,'ch10'],['disaster','di-sas-ter',1,'dɪˈzɑːstə',N3M,'ch10'],['synopsis','sy-nop-sis',1,'sɪˈnɒpsɪs',N3M,'ch10'],
 ['quantity','quan-ti-ty',0,'ˈkwɒntɪti',N3F,'ch10'],['cinema','ci-ne-ma',0,'ˈsɪnəmə',N3F,'ch10'],['emperor','em-pe-ror',0,'ˈempr̩ə',N3F,'ch10'],['custody','cus-to-dy',0,'ˈkʌstədi',N3F,'ch10'],
 ['intellect','in-tel-lect',0,'ˈɪntəlekt',N3S,'ch10'],['alkali','al-ka-li',0,'ˈælkəlaɪ',N3S,'ch10'],['marigold','ma-ri-gold',0,'ˈmærɪɡəʊld',N3S,'ch10'],['stalactite','sta-lac-tite',0,'ˈstæləktaɪt',N3S,'ch10'],
 ['opportune','op-por-tune',0,'ˈɒpətjuːn',A3,'ch10'],['derelict','de-re-lict',0,'ˈderəlɪkt',A3,'ch10'],['insolent','in-so-lent',0,'ˈɪnsl̩ənt',A3,'ch10'],['anthropoid','an-thro-poid',0,'ˈænθrəpɔɪd',A3,'ch10'],
 ['protect','pro-tect',1,'prəˈtekt',V2L,'ch10'],['clamber','clam-ber',0,'ˈklæmbə',V2S,'ch10'],['festoon','fes-toon',1,'fesˈtuːn',V2L,'ch10'],['detest','de-test',1,'dɪˈtest',V2L,'ch10'],['bellow','bel-low',0,'ˈbeləʊ',V2O,'ch10'],['menace','me-nace',0,'ˈmenɪs',V2S,'ch10'],
 ['language','lan-guage',0,'ˈlæŋɡwɪdʒ',N2S,'ch10'],['captain','cap-tain',0,'ˈkæptɪn',N2S,'ch10'],['career','ca-reer',1,'kəˈrɪə',N2L,'ch10'],['paper','pa-per',0,'ˈpeɪpə',N2S,'ch10'],['event','e-vent',1,'ɪˈvent','An exception to the noun rule: the 2nd syllable has a short vowel, yet the answer key gives ɪˈvent.','ch10'],['jonquil','jon-quil',0,'ˈdʒɒŋkwɪl',N2S,'ch10'],['injury','in-ju-ry',0,'ˈɪndʒəri',N3F,'ch10'],
 ['enemy','e-ne-my',0,'ˈenɪmi','Tape Unit 10, exercise 1 (answer key).','ch10'],['collect','col-lect',1,'kəˈlekt',V2L,'ch10'],['capital','ca-pi-tal',0,'ˈkæpɪtl̩','Tape Unit 10, exercise 1 (answer key).','ch10'],['carnation','car-na-tion',1,'kɑːˈneɪʃn̩','Tape Unit 10, exercise 1 (answer key).','ch10'],['paradise','pa-ra-dise',0,'ˈpærədaɪs',N3S,'ch10'],['subtract','sub-tract',1,'səbˈtrækt',V2L,'ch10'],['elephant','e-le-phant',0,'ˈelɪfənt','Tape Unit 10, exercise 1 (answer key).','ch10'],['observer','ob-ser-ver',1,'əbˈzɜːvə','Tape Unit 10, exercise 1 (answer key).','ch10'],['profit','pro-fit',0,'ˈprɒfɪt','Tape Unit 10, exercise 1 (answer key).','ch10'],
 ['Shrewsbury','Shrews-bu-ry',0,'ˈʃrəʊzbr̩i','A British place name from Tape Unit 10.','ch10'],['Polperro','Pol-per-ro',1,'pɒlˈperəʊ','A British place name from Tape Unit 10.','ch10'],['Aberdeen','A-ber-deen',2,'æbəˈdiːn','A British place name from Tape Unit 10.','ch10'],['Birmingham','Bir-ming-ham',0,'ˈbɜːmɪŋəm','A British place name from Tape Unit 10.','ch10'],['Northampton','North-amp-ton',1,'nɔːˈθæmptən','A British place name from Tape Unit 10.','ch10'],['Dundee','Dun-dee',1,'dʌnˈdiː','A British place name from Tape Unit 10.','ch10'],['Canterbury','Can-ter-bu-ry',0,'ˈkæntəbr̩i','A British place name from Tape Unit 10.','ch10'],['Basingstoke','Ba-sing-stoke',0,'ˈbeɪzɪŋstəʊk','A British place name from Tape Unit 10.','ch10'],
 ['deceive','de-ceive',1,'dɪˈsiːv',V2L,'ch10'],['sharpen','shar-pen',0,'ˈʃɑːpən',V2S,'ch10'],['pronounce','pro-nounce',1,'prəˈnaʊns',V2L,'ch10'],['copy','co-py',0,'ˈkɒpi',V2S,'ch10'],['conquer','con-quer',0,'ˈkɒŋkə',V2S,'ch10'],['polish','po-lish',0,'ˈpɒlɪʃ',V2S,'ch10'],['depend','de-pend',1,'dɪˈpend',V2L,'ch10'],
 ['complete','com-plete',1,'kəmˈpliːt',A2,'ch10'],['alone','a-lone',1,'əˈləʊn','Stressed on the 2nd syllable in RP. Roach’s əʊ clause (follow, borrow) would predict the 1st, so treat alone as an exception.','ch10'],['yellow','yel-low',0,'ˈjeləʊ',A2,'ch10'],['heavy','hea-vy',0,'ˈhevi',A2,'ch10'],['sublime','sub-lime',1,'səˈblaɪm',A2,'ch10'],
 ['bishop','bi-shop',0,'ˈbɪʃəp',N2S,'ch10'],['affair','af-fair',1,'əˈfeə',N2L,'ch10'],['carpet','car-pet',0,'ˈkɑːpɪt',N2S,'ch10'],['defeat','de-feat',1,'dɪˈfiːt',N2L,'ch10'],['office','of-fice',0,'ˈɒfɪs',N2S,'ch10'],['array','ar-ray',1,'əˈreɪ',N2L,'ch10'],['patrol','pa-trol',1,'pəˈtrəʊl',N2L,'ch10'],['dentist','den-tist',0,'ˈdentɪst',N2S,'ch10'],
 ['deliver','de-li-ver',1,'dɪˈlɪvə',V3P,'ch10'],['imagine','i-ma-gine',1,'ɪˈmædʒɪn',V3P,'ch10'],['elicit','e-li-cit',1,'ɪˈlɪsɪt',V3P,'ch10'],['interrupt','in-ter-rupt',2,'ˌɪntəˈrʌpt',V3F,'ch10'],['commandeer','com-man-deer',2,'ˌkɒmənˈdɪə',V3F,'ch10'],
 ['furniture','fur-ni-ture',0,'ˈfɜːnɪtʃə',N3F,'ch10'],['cathedral','ca-the-dral',1,'kəˈθiːdrəl',N3M,'ch10'],['transistor','tran-sis-tor',1,'trænˈzɪstə',N3M,'ch10'],['tomato','to-ma-to',1,'təˈmɑːtəʊ',N3M,'ch10'],['holocaust','ho-lo-caust',0,'ˈhɒləkɔːst',N3S,'ch10'],
 // ch11
 ['semicircle','se-mi-cir-cle',0,'ˈsemɪsɜːkl̩','Affix effect (i): the prefix semi- takes the primary stress.','ch11'],['personality','per-so-na-li-ty',2,'ˌpɜːsn̩ˈælɪti','Affix effect (i): -ality takes the primary stress.','ch11'],['unpleasant','un-plea-sant',1,'ʌnˈplezn̩t','Affix effect (ii): stressed as if un- were not there.','ch11'],['marketing','mar-ke-ting',0,'ˈmɑːkɪtɪŋ','Affix effect (ii): -ing does not change the stress.','ch11'],['magnetic','mag-ne-tic',1,'mæɡˈnetɪk','Affix effect (iii): the stress stays on the stem but moves (ˈmæɡnət → mæɡˈnetɪk).','ch11'],
 ['Japanese','Ja-pa-nese',2,'ˌdʒæpəˈniːz','-ese carries the primary stress; the secondary moves off the stem’s last syllable to the first.','ch11'],['ascertain','as-cer-tain',2,'ˌæsəˈteɪn','-ain (verbs only) carries the primary stress.','ch11'],['refugee','re-fu-gee',2,'ˌrefjʊˈdʒiː','-ee carries the primary stress.','ch11'],['evacuee','e-va-cu-ee',3,'ɪˌvækjuˈiː','-ee carries the primary stress.','ch11'],['mountaineer','moun-tai-neer',2,'ˌmaʊntɪˈnɪə','-eer carries the primary stress.','ch11'],['volunteer','vo-lun-teer',2,'ˌvɒlənˈtɪə','-eer carries the primary stress.','ch11'],['Portuguese','Por-tu-guese',2,'ˌpɔːtʃəˈɡiːz','-ese carries the primary stress.','ch11'],['cigarette','ci-ga-rette',2,'ˌsɪɡəˈret','-ette carries the primary stress.','ch11'],['picturesque','pic-tu-resque',2,'ˌpɪktʃəˈresk','-esque carries the primary stress.','ch11'],['unique','u-nique',1,'ˌjuːˈniːk','-ique carries the primary stress.','ch11'],
 ['comfortable','com-fort-able',0,'ˈkʌmftəbl̩','-able does not affect stress: ˈcomfort → ˈcomfortable.','ch11'],['anchorage','an-cho-rage',0,'ˈæŋkr̩ɪdʒ','-age does not affect stress.','ch11'],['refusal','re-fu-sal',1,'rɪˈfjuːzl̩','-al does not affect stress: reˈfuse → reˈfusal.','ch11'],['wonderful','won-der-ful',0,'ˈwʌndəfl̩','-ful does not affect stress.','ch11'],['amazing','a-ma-zing',1,'əˈmeɪzɪŋ','-ing does not affect stress.','ch11'],['devilish','de-vi-lish',0,'ˈdevl̩ɪʃ','-ish (adjective) does not affect stress.','ch11'],['replenish','re-ple-nish',1,'rɪˈplenɪʃ','Verbs in -ish with 2+ syllable stems stress the syllable right before -ish.','ch11'],['demolish','de-mo-lish',1,'dɪˈmɒlɪʃ','Verbs in -ish with 2+ syllable stems stress the syllable right before -ish.','ch11'],['powerless','po-wer-less',0,'ˈpaʊələs','-less does not affect stress.','ch11'],['punishment','pu-nish-ment',0,'ˈpʌnɪʃmənt','-ment does not affect stress.','ch11'],['poisonous','poi-so-nous',0,'ˈpɔɪzn̩əs','-ous does not affect stress.','ch11'],['glorify','glo-ri-fy',0,'ˈɡlɔːrɪfaɪ','-fy does not affect stress.','ch11'],['otherwise','o-ther-wise',0,'ˈʌðəwaɪz','-wise does not affect stress.','ch11'],
 ['advantageous','ad-van-ta-geous',2,'ˌædvənˈteɪdʒəs','-eous puts the primary stress on the last syllable of the stem.','ch11'],['photography','pho-to-gra-phy',1,'fəˈtɒɡrəfi','-graphy puts the primary stress on the last syllable of the stem.','ch11'],['proverbial','pro-ver-bi-al',1,'prəˈvɜːbiəl','-ial puts the primary stress on the last syllable of the stem.','ch11'],['climatic','cli-ma-tic',1,'klaɪˈmætɪk','-ic puts the primary stress on the last syllable of the stem.','ch11'],['perfection','per-fec-tion',1,'pəˈfekʃn̩','-ion puts the primary stress on the last syllable of the stem.','ch11'],['injurious','in-ju-ri-ous',1,'ɪnˈdʒʊəriəs','-ious puts the primary stress on the last syllable of the stem.','ch11'],['tranquillity','tran-quil-li-ty',1,'træŋˈkwɪlɪti','-ty puts the primary stress on the last syllable of the stem.','ch11'],['reflexive','re-flex-ive',1,'rɪˈfleksɪv','-ive puts the primary stress on the last syllable of the stem.','ch11'],
 ['importance','im-por-tance',1,'ɪmˈpɔːtn̩s','-ance: the stem’s last syllable has a long vowel, so it is stressed.','ch11'],['centenary','cen-te-na-ry',1,'senˈtiːnr̩i','-ary: the stem’s last syllable has a long vowel, so it is stressed.','ch11'],['consonant','con-so-nant',0,'ˈkɒnsn̩ənt','-ant: the stem’s last syllable is short, so the syllable before it is stressed.','ch11'],['military','mi-li-ta-ry',0,'ˈmɪlɪtr̩i','-ary: the stem’s last syllable is short, so the syllable before it is stressed.','ch11'],
 ['typewriter','type-wri-ter',0,'ˈtaɪpraɪtə','Noun + noun compound: stress on the first element.','ch11'],['sunrise','sun-rise',0,'ˈsʌnraɪz','Noun + noun compound: stress on the first element.','ch11'],['suitcase','suit-case',0,'ˈsjuːtkeɪs','Noun + noun compound: stress on the first element.','ch11'],['tea-cup','tea-cup',0,'ˈtiːkʌp','Noun + noun compound: stress on the first element.','ch11'],['car-ferry','car-fer-ry',0,'ˈkɑːferi','Noun + noun compound: stress on the first element.','ch11'],
 ['bad-tempered','bad-tem-pered',1,'ˌbædˈtempəd','Adjective first element + -ed: final (second-element) stress.','ch11'],['heavy-handed','hea-vy-han-ded',2,'ˌheviˈhændɪd','Adjective first element + -ed: final (second-element) stress.','ch11'],['second-class','se-cond-class',2,'ˌsekəndˈklɑːs','A number as the first element: final stress.','ch11'],['three-wheeler','three-whee-ler',1,'ˌθriːˈwiːlə','A number as the first element: final stress.','ch11'],['head-first','head-first',1,'ˌhedˈfɜːst','Compounds working as adverbs are usually final-stressed.','ch11'],['downstream','down-stream',1,'ˌdaʊnˈstriːm','Compounds working as adverbs are usually final-stressed.','ch11'],['downgrade (verb)','down-grade',1,'ˌdaʊnˈɡreɪd','A verb compound with an adverbial first element: final stress.','ch11'],['ill-treat','ill-treat',1,'ˌɪlˈtriːt','A verb compound with an adverbial first element: final stress.','ch11'],
 ['open-ended','o-pen-en-ded',2,'ˌəʊpn̩ˈendɪd','Written exercise answer: adjective + -ed compound, final stress.','ch11'],['birth-mark','birth-mark',0,'ˈbɜːθˌmɑːk','Written exercise answer: noun + noun, first-element stress.','ch11'],['eight-sided','eight-si-ded',1,'ˌeɪtˈsaɪdɪd','Written exercise answer: number first element, final stress.','ch11'],['anti-clockwise','an-ti-clock-wise',2,'ˌæntiˈklɒkwaɪz','Written exercise answer: final stress.','ch11'],['confirmation','con-fir-ma-tion',2,'ˌkɒnfəˈmeɪʃn̩','Answer key: ˌkɒnfəˈmeɪʃn̩ — primary stress just before -ion, secondary on the first syllable.','ch11'],['defective','de-fec-tive',1,'dɪˈfektɪv','-ive: primary stress on the last syllable of the stem.','ch11'],['Javanese','Ja-va-nese',2,'ˌdʒɑːvəˈniːz','-ese carries the primary stress.','ch11'],
 ['record (noun)','re-cord',0,'ˈrekɔːd','Word-class pair: noun or adjective → 1st syllable; verb → 2nd syllable.','ch11'],['record (verb)','re-cord',1,'rɪˈkɔːd','Word-class pair: verb → 2nd syllable.','ch11'],['object (noun)','ob-ject',0,'ˈɒbdʒɪkt','Word-class pair: noun → 1st syllable.','ch11'],['object (verb)','ob-ject',1,'əbˈdʒekt','Word-class pair: verb → 2nd syllable.','ch11'],['present (adjective)','pre-sent',0,'ˈprezn̩t','Word-class pair: adjective → 1st syllable.','ch11'],['present (verb)','pre-sent',1,'prɪˈzent','Word-class pair: verb → 2nd syllable.','ch11'],['desert (noun)','de-sert',0,'ˈdezət','Word-class pair: noun → 1st syllable.','ch11'],['desert (verb)','de-sert',1,'dɪˈzɜːt','Word-class pair: verb → 2nd syllable.','ch11'],['perfect (adjective)','per-fect',0,'ˈpɜːfɪkt','Word-class pair: adjective → 1st syllable.','ch11'],['perfect (verb)','per-fect',1,'pəˈfekt','Word-class pair: verb → 2nd syllable.','ch11'],['contrast (noun)','con-trast',0,'ˈkɒntrɑːst','Word-class pair: noun → 1st syllable.','ch11'],['contrast (verb)','con-trast',1,'kənˈtrɑːst','Word-class pair: verb → 2nd syllable.','ch11'],['export (noun)','ex-port',0,'ˈekspɔːt','Word-class pair: noun → 1st syllable.','ch11'],['export (verb)','ex-port',1,'ɪkˈspɔːt','Word-class pair: verb → 2nd syllable.','ch11'],['rebel (noun)','re-bel',0,'ˈrebl̩','Word-class pair: noun → 1st syllable.','ch11'],['rebel (verb)','re-bel',1,'rɪˈbel','Word-class pair: verb → 2nd syllable.','ch11'],['protest (noun)','pro-test',0,'ˈprəʊtest','Word-class pair: noun → 1st syllable.','ch11'],['protest (verb)','pro-test',1,'prəˈtest','Word-class pair: verb → 2nd syllable.','ch11'],['abstract (adjective)','ab-stract',0,'ˈæbstrækt','Word-class pair: adjective → 1st syllable.','ch11'],['conduct (verb)','con-duct',1,'kənˈdʌkt','Word-class pair: verb → 2nd syllable.','ch11'],['insult (verb)','in-sult',1,'ɪnˈsʌlt','Word-class pair: verb → 2nd syllable.','ch11'],['permit (noun)','per-mit',0,'ˈpɜːmɪt','Word-class pair: noun → 1st syllable.','ch11'],['produce (noun)','pro-duce',0,'ˈprɒdjuːs','Word-class pair: noun → 1st syllable.','ch11'],['subject (verb)','sub-ject',1,'səbˈdʒekt','Word-class pair: verb → 2nd syllable.','ch11']
];

/* ---------- syllable structure (ch. 8): which slot is this consonant in? ---------- */
const ROLES=['pre-initial','initial','post-initial','pre-final','final','post-final','post-final 1','post-final 2','post-final 3'];
const ANAL=[
 ['split','splɪt',[['s','pre-initial'],['p','initial'],['l','post-initial'],['t','final']]],
 ['stream','striːm',[['s','pre-initial'],['t','initial'],['r','post-initial'],['m','final']]],
 ['square','skweə',[['s','pre-initial'],['k','initial'],['w','post-initial']]],
 ['sting','stɪŋ',[['s','pre-initial'],['t','initial']]],
 ['smoke','sməʊk',[['s','pre-initial'],['m','initial']]],
 ['play','pleɪ',[['p','initial'],['l','post-initial']]],
 ['few','fjuː',[['f','initial'],['j','post-initial']]],
 ['quick','kwɪk',[['k','initial'],['w','post-initial']]],
 ['bump','bʌmp',[['m','pre-final'],['p','final']]],
 ['bank','bæŋk',[['ŋ','pre-final'],['k','final']]],
 ['belt','belt',[['l','pre-final'],['t','final']]],
 ['ask','ɑːsk',[['s','pre-final'],['k','final']]],
 ['bets','bets',[['t','final'],['s','post-final']]],
 ['bagged','bæɡd',[['ɡ','final'],['d','post-final']]],
 ['eighth','eɪtθ',[['t','final'],['θ','post-final']]],
 ['helped','helpt',[['l','pre-final'],['p','final'],['t','post-final']]],
 ['banks','bæŋks',[['ŋ','pre-final'],['k','final'],['s','post-final']]],
 ['bonds','bɒndz',[['n','pre-final'],['d','final'],['z','post-final']]],
 ['twelfth','twelfθ',[['l','pre-final'],['f','final'],['θ','post-final']]],
 ['fifths','fɪfθs',[['θ','post-final 1'],['s','post-final 2']]],
 ['next','nekst',[['k','final'],['s','post-final 1'],['t','post-final 2']]],
 ['lapsed','læpst',[['p','final'],['s','post-final 1'],['t','post-final 2']]],
 ['twelfths','twelfθs',[['l','pre-final'],['f','final'],['θ','post-final 1'],['s','post-final 2']]],
 ['prompts','prɒmpts',[['p','initial'],['r','post-initial'],['m','pre-final'],['p','final'],['t','post-final 1'],['s','post-final 2']]],
 ['sixths','sɪksθs',[['s','initial'],['k','final'],['s','post-final 1'],['θ','post-final 2'],['s','post-final 3']]],
 ['texts','teksts',[['t','initial'],['k','final'],['s','post-final 1'],['t','post-final 2'],['s','post-final 3']]],
 ['cramped','kræmpt',[['k','initial'],['r','post-initial'],['m','pre-final'],['p','final'],['t','post-final']]],
 ['squealed','skwiːld',[['s','pre-initial'],['k','initial'],['w','post-initial'],['l','final'],['d','post-final']]],
 ['splash','splæʃ',[['s','pre-initial'],['p','initial'],['l','post-initial'],['ʃ','final']]],
 ['eighths','eɪtθs',[['t','final'],['θ','post-final 1'],['s','post-final 2']]]
];
const near={'pre-initial':['initial','post-initial','pre-final'],'initial':['pre-initial','post-initial','final'],'post-initial':['initial','pre-initial','post-final'],'pre-final':['final','post-final','pre-initial'],'final':['pre-final','post-final','initial'],'post-final':['final','pre-final','post-initial'],'post-final 1':['post-final 2','final','pre-final'],'post-final 2':['post-final 1','post-final 3','final'],'post-final 3':['post-final 2','post-final 1','final']};
P.clusterQ=[];
ANAL.forEach(([w,t,segs])=>{const seen={};segs.forEach(([c,role])=>{seen[c]=(seen[c]||0)+1;const nth=seen[c]>1||segs.filter(s=>s[0]===c).length>1?` (the ${seen[c]===1?'first':seen[c]===2?'second':'third'} ${c})`:'';
 P.clusterQ.push([`In ${w==='squealed'?'Roach’s preferred analysis of':''} "${w}" /${t}/, which slot does /${c}/${nth} fill?`.replace(/^In  /,'In '),role,w+c+seen[c],near[role],`Roach’s analysis of "${w}": ${segs.map(s=>s[0]+' = '+s[1]).join(', ')}.`,'ch8'])})});

/* ---------- terms ---------- */
add('terms',[
 /* ch8 */
 ['Roach notes that when people count syllables, they often…','tap a finger as they count',['clap at every vowel','count the letters','nod at every stress'],'This shows how important the syllable is in the rhythm of speech.','ch8'],
 ['Phonetically, a syllable has a centre with…','little or no obstruction to airflow, sounding comparatively loud',['a total closure','the most consonants','the highest pitch'],'Before and after the centre there is more obstruction and/or less loud sound.','ch8'],
 ['A single vowel said alone, like "are" ɑː or "err" ɜː, is a…','minimum syllable',['zero syllable','weak syllable','syllabic consonant'],'Preceded and followed by silence.','ch8'],
 ['"bar" bɑː, "key" kiː and "more" mɔː have an onset but…','no coda',['no vowel','no peak','two codas'],'Something before the centre, nothing after.','ch8'],
 ['"am" æm, "ought" ɔːt and "ease" iːz have…','no onset but a coda',['an onset but no coda','both onset and coda','neither'],'Roach’s type (iii).','ch8'],
 ['Isolated sounds like m (agreeing) or ʃ (asking for silence) are…','also syllables',['not syllables','consonant clusters','codas'],'Roach says they must be regarded as syllables.','ch8'],
 ['How does Roach conclude about the phonetic approach to syllables?','it seems obvious but turns out not to be very useful',['it is the only reliable method','it always shows where syllables divide','it replaces the phonological approach'],'The phonological approach looks at possible phoneme combinations instead.','ch8'],
 ['How many syllables do most English speakers feel "extra" ekstrə has?','two',['one','three','four'],'By some definitions the s would count as a syllable too, which speakers reject.','ch8'],
 ['Which divisions of "extra" are usually chosen?','ek+strə or eks+trə',['e+kstrə or ekstr+ə','ekst+rə only','ekstrə can’t be divided'],'Roach says it is not possible to say which of these two is correct.','ch8'],
 ['The most consonants an English word can begin with is…','three',['two','four','five'],'e.g. split, stream, square.','ch8'],
 ['The most consonants an English word can end with is…','four',['three','five','two'],'e.g. twelfths, prompts, texts.','ch8'],
 ['A syllable that begins with a vowel has a…','zero onset',['zero coda','minimum onset','null peak'],'Any vowel may start a word, though ʊ is rare.','ch8'],
 ['A single initial consonant can be any consonant except…','ŋ',['ʒ','h','r'],'ʒ is possible, but rare.','ch8'],
 ['Two or more consonants together are called a…','consonant cluster',['coda','syllabic consonant','diphthong'],'Roach’s own definition.','ch8'],
 ['In "sting", "spin", "smoke", the s is the…','pre-initial consonant',['initial consonant','post-initial consonant','pre-final consonant'],'The t, w, m are the initial consonants.','ch8'],
 ['In "play", "try", "quick", "few", the l, r, w, j are…','post-initial consonants',['pre-initial consonants','initial consonants','pre-final consonants'],'They follow one of about fifteen initial consonants.','ch8'],
 ['Which consonant can never follow pre-initial s?','b (s + voiced plosive)',['p','m','f'],'Table 3 has sp, st, sk, sf, sm, sn only.','ch8'],
 ['How does Roach treat clusters like sl, sw, sj?','as initial s + post-initial l, w, j',['as pre-initial s + initial l, w, j','as single phonemes','as impossible in English'],'He says there is no clear answer; he chooses this analysis.','ch8'],
 ['Which post-initial consonant combines with the widest range of initial consonants?','j',['l','r','w'],'pj, tj, kj, bj, dj, fj, sj, hj, vj, mj, nj, lj.','ch8'],
 ['Which is listed as a possible initial three-consonant cluster?','skw (squeak)',['stw','spw','stl'],'Possible: spl, spr, spj, str, stj, skl, skr, skw, skj.','ch8'],
 ['Any consonant can be a final consonant except…','h, r, w, j',['ŋ, ʒ','p, t, k','m, n'],'In RP, r is not pronounced finally.','ch8'],
 ['The pre-final consonants are…','m, n, ŋ, l, s',['s, z, t, d, θ','p, t, k','l, r, w, j'],'e.g. bump, bent, bank, belt, ask.','ch8'],
 ['The post-final consonants are…','s, z, t, d, θ',['m, n, ŋ, l, s','l, r, w, j','p, b, f, v'],'e.g. bets, beds, backed, bagged, eighth.','ch8'],
 ['Post-final consonants can often be identified as…','separate morphemes',['syllabic consonants','pre-initial consonants','allophones of vowels'],'But not always: the s of "axe" æks has no separate meaning.','ch8'],
 ['In "bagged" bæɡd and "backed" bækt, the first plosive is usually released…','without plosion, so it is practically inaudible',['with strong aspiration','with nasal release','with a glottal stop only'],'Only the last plosive is audibly released.','ch8'],
 ['In "dropped back" vs "drop back", the main difference is that…','the three-consonant cluster is longer',['the p is aspirated','the b is voiced','the vowel changes'],'From Tape Unit 8, exercise 3.','ch8'],
 ['Roach analyses "sixths" and "texts" as…','final + three post-finals',['pre-final + final + two post-finals','three pre-finals + final','two finals'],'A small number of cases need this analysis.','ch8'],
 ['Why isn’t "students" one syllable with onset stj and coda dnts?','English speakers feel it has two syllables, so we treat it as if there were a vowel between d and n',['dnts is longer than four consonants','s cannot begin a syllable','j cannot follow t'],'The second syllable ends with n̩ts.','ch8'],
 ['In recent phonology, the vowel plus the coda is called the…','rhyme',['onset','peak','cluster'],'Rhyming verse matches just this part.','ch8'],
 ['The rhyme is divided into the…','peak and the coda',['onset and the peak','onset and the coda','centre and the margin'],'The coda is optional, as in "me".','ch8'],
 ['Which part of the syllable is obligatory?','the peak',['the onset','the coda','the rhyme’s coda'],'Onset and coda can both be absent.','ch8'],
 ['Why is syllable structure useful for learners, according to Roach?','it shows exactly which consonant clusters cause problems',['it explains English spelling','it replaces phonemic transcription','it predicts intonation'],'Most learners find some clusters hard, few find all of them hard.','ch8'],
 ['An idea raised in Fudge’s (1969) paper (first discussed by earlier writers) was to treat sp, st, sk as…','single phonemes',['two syllables','post-final clusters','allophones of s'],'This would remove the pre-initial slot and take s out of the pre-final set.','ch8'],
 ['The book transcribes "crunched" and "quench" with…','ʃ (krʌnʃt, kwenʃ)',['tʃ (krʌntʃt, kwentʃ)','s (krʌnst, kwens)','ʒ'],'From Tape Unit 8, exercise 6.','ch8'],
 ['When l, r, w, j follow p, t, k in syllable-initial position, they are…','voiceless and slightly fricative',['fully voiced','nasalised','syllabic'],'Tape Unit 8, exercise 1: play, tray, clear.','ch8'],

 /* ch9 */
 ['A strong syllable can have any vowel as its peak except…','ə',['ɪ','ʊ','iː'],'Strong syllables can have any Chapter 3 vowel (or maybe a triphthong), but not ə.','ch9'],
 ['How many types of peak can a weak syllable have?','four',['two','three','six'],'ə; a close front unrounded vowel; a close back rounded vowel; a syllabic consonant.','ch9'],
 ['Compared with strong vowels, weak vowels tend to be…','shorter, quieter and different in quality',['longer and louder','higher in pitch','always rounded'],'e.g. the 2nd syllable of "father".','ch9'],
 ['The weak second syllable of "bottle" bɒtl̩ contains…','no vowel at all, just a syllabic l',['ə','ɪ','a long vowel'],'This is a syllabic consonant.','ch9'],
 ['The most frequently occurring vowel in English is…','ə',['ɪ','e','iː'],'It is always associated with weak syllables.','ch9'],
 ['Roach describes ə as…','mid, central and lax',['close, front and tense','open, back and rounded','mid, back and tense'],'Lax = not articulated with much energy.','ch9'],
 ['To predict where ə occurs, Roach says we must consider…','spelling',['etymology','intonation','the speaker’s accent'],'Something traditional phoneme theory would not accept as relevant.','ch9'],
 ['The key question for predicting ə is: if this weak syllable were strong, which vowel would it have…','according to the usual rules of English spelling',['in American English','in the dictionary','in Latin'],'It gives only a rough guide.','ch9'],
 ['In "attend", "character", "barracks", ə is spelt…','a',['ar','o','e'],'Strong pronunciation would be æ.','ch9'],
 ['In "particular", "molar", "monarchy", ə is spelt…','ar',['a','or','er'],'Strong pronunciation would be ɑː.','ch9'],
 ['Adjectival "-ate" (intimate, accurate) is usually pronounced…','ət',['eɪt','ɪt always','æt'],'An exception: "private" is usually praɪvɪt.','ch9'],
 ['In "tomorrow", "potato", "carrot", ə is spelt…','o',['or','u','ou'],'Strong pronunciation would be ɒ.','ch9'],
 ['In "forget", "ambassador", "opportunity", ə is spelt…','or',['o','er','ar'],'Strong pronunciation would be ɔː.','ch9'],
 ['In "perhaps", "stronger", "superman", ə is spelt…','er',['e','ur','ar'],'Strong pronunciation would be ɜː.','ch9'],
 ['In "Autumn", "support", "halibut", ə is spelt…','u',['o','ou','ar'],'Strong pronunciation would be ʌ.','ch9'],
 ['"thorough" and "borough" end in…','ə (spelt "ough")',['əʊ','uː','ɒf'],'Many other pronunciations of "ough" exist.','ch9'],
 ['In weak syllables, the contrast between iː and ɪ is…','neutralised in RP',['clearer than in strong syllables','always kept','replaced by ʊ'],'The distinction exists only in strong syllables.','ch9'],
 ['Close front and back weak vowels sound more like iː or uː when…','another vowel follows',['a consonant follows','they are stressed','a pause follows'],'Less so before a consonant or a pause.','ch9'],
 ['Roach’s solution for the weak vowel in "easy", "busy" is the symbol…','i (no length mark)',['iː','ɪ','ɪə'],'It is neither the iː of beat nor the ɪ of bit.','ch9'],
 ['Using i and u means the transcription is…','no longer a true phonemic transcription in the traditional sense',['a narrow phonetic transcription','an American transcription','the same as before'],'Roach thinks the objection is not too serious.','ch9'],
 ['Are i and u English phonemes, according to Roach?','no, just extra symbols to make transcription easier',['yes, two new phonemes','only i is','only in American English'],'Roach stresses this in his notes.','ch9'],
 ['Which two dictionaries adopted the i and u convention?','the Longman Dictionary of Contemporary English and the Longman Pronunciation Dictionary',['the Oxford English Dictionary and Collins','Jones’s and Gimson’s','Webster’s and Merriam'],'This gives the idea substantial support.','ch9'],
 ['Weak i is found in…','final "-y"/"-ey" words like "happy", "valley"',['the first syllable of "resist"','the last syllable of "liquid"','the middle of "incident"'],'Also before vowel-initial suffixes: happier, easiest.','ch9'],
 ['In "react", "preoccupied", "deactivate", the prefix vowel is…','i',['ɪ','ə','iː'],'Prefixes re-, pre-, de- before a vowel, unstressed.','ch9'],
 ['In two-syllable "-iate" and "-ious" (appreciate, hilarious), the weak vowel is…','i',['ɪ','ə','aɪ'],'əpriːʃieɪt, hɪleəriəs.','ch9'],
 ['"the" has the weak vowel i when…','it comes before a vowel',['it comes before a consonant','it is stressed','it ends a sentence'],'Like unstressed he, she, we, me, be.','ch9'],
 ['The weak vowel in the first syllable of "resist", "inane", "enough" is…','ɪ',['i','ə','iː'],'Most other weak close front vowels are assigned to ɪ.','ch9'],
 ['Weak ɪ is most often spelt…','"i" and "e"',['"y" and "ey"','"a" and "o"','"u" and "ou"'],'e.g. liquid, resist.','ch9'],
 ['Weak u is found most often in…','unstressed "you", "to", "into", "do" (not before a consonant)',['stressed "who"','"book", "good"','final "-y"'],'Also "through" and "who" in all positions when unstressed.','ch9'],
 ['In "evacuation" and "influenza", u appears…','before another vowel inside the word',['at the end of the word','in a stressed syllable','after a pause'],'ɪvækjueɪʃn̩, ɪnfluenzə.','ch9'],
 ['Which consonants can be syllabic?','l, r or a nasal',['any fricative','p, t, k','s and z'],'They stand at the centre of the syllable instead of a vowel.','ch9'],
 ['A syllabic consonant is marked with…','a small vertical mark',['a length mark','a stress mark','a tilde'],'Roach puts it under the symbol in all cases.','ch9'],
 ['After an alveolar (bottle, muddle), the sides of the tongue drop for syllabic l. This is…','lateral release',['nasal release','aspiration','glottalisation'],'The tip and blade stay where they are.','ch9'],
 ['Syllabic l̩ is…','a dark l',['a clear l','voiceless','a vowel'],'As explained in Chapter 7.','ch9'],
 ['In London accents, instead of syllabic l̩ you often hear…','a close back rounded vowel',['a glottal stop','ə + clear l','r'],'Roach’s note on accents.','ch9'],
 ['"coddling" and "codling" show a contrast between…','syllabic and non-syllabic l',['clear and dark l','l and r','ə and ɪ'],'kɒdl̩ɪŋ vs kɒdlɪŋ.','ch9'],
 ['For "missal" and "acquittal", syllabic l̩ is…','not obligatory: əl is also possible',['impossible','the only pronunciation','replaced by r̩'],'Less common or technical words.','ch9'],
 ['The most frequent and important syllabic nasal is…','n̩',['m̩','ŋ̩','none of them'],'Most common after alveolar plosives and fricatives.','ch9'],
 ['In "tonight" and "canary", the weak first syllable has…','ə before n',['syllabic n̩','i','a long vowel'],'Plosive/fricative + ən is common only in initial syllables.','ch9'],
 ['In "eaten" iːtn̩, the t is…','nasally released',['laterally released','aspirated','glottalised'],'The soft palate lowers at the end of t.','ch9'],
 ['Syllabic n̩ is never found after…','l, tʃ, dʒ',['t, d','f, v','p, b'],'So "sullen" sʌlən, "pigeon" pɪdʒən.','ch9'],
 ['"toboggan" and "wagon" usually end with…','ən',['n̩','ŋ̩','m̩'],'After velars in "an"/"on" spellings, n̩ is rare.','ch9'],
 ['For "happen", "ribbon", after a bilabial…','n̩ and ən are equally acceptable',['only ən is possible','only n̩ is possible','only m̩ is possible'],'hæpn̩ or hæpən; m̩ is also possible.','ch9'],
 ['After f or v (seven, heaven, often), syllabic n̩ is…','more common than ən',['impossible','rarer than ən','always replaced by m̩'],'sevn̩, hevn̩, ɒfn̩.','ch9'],
 ['"London", "lantern", "abandon" normally have…','ə in the last syllable',['syllabic n̩','syllabic m̩','no vowel at all'],'Nasal + plosive + syllabic nasal is very unusual.','ch9'],
 ['Syllabic m̩ and ŋ̩ only appear as a result of…','assimilation and elision',['spelling','stress','lateral release'],'Processes described in a later chapter.','ch9'],
 ['Syllabic r̩ is very common in…','rhotic accents such as most American accents',['RP','London accents','Welsh accents'],'Americans might say pr̩tɪkjəlr̩.','ch9'],
 ['"history" can be hɪstr̩i or…','hɪstri',['hɪstəri','hɪstr̩ə','hɪsətri'],'Type (a): more than one consonant precedes, so non-syllabic r is fine.','ch9'],
 ['"flattery" can be flætr̩i or…','flætəri',['flætri','flætr̩ə','flætɪri'],'Type (b): only one consonant precedes, so ər is fine.','ch9'],
 ['Which pair seems to differ only in whether r is syllabic?','Hungary – hungry',['history – mystery','bottle – battle','national – rational'],'hʌŋɡr̩i vs hʌŋɡri.','ch9'],
 ['"national" næʃn̩l̩ shows…','two syllabic consonants together',['no syllabic consonants','a syllabic r','a weak i'],'Also literal, visionary, veteran.','ch9'],
 ['Roach warns that transcription tends to…','make things seem simpler and more clear-cut than they really are',['make speech seem faster','hide stress','exaggerate accents'],'e.g. "veteran" has several possible pronunciations.','ch9'],
 ['Why was schwa delayed until Chapter 9?','to present it in the context of weak syllables in general',['because it is rare','because it is a consonant','because it is American'],'From the notes for teachers.','ch9'],

 /* ch10 */
 ['Roach studies stress from two points of view:','production and perception',['spelling and grammar','accent and dialect','vowels and consonants'],'Closely related, but not identical.','ch10'],
 ['Producing a stressed syllable is believed to involve…','more muscular energy',['less air from the lungs','a lowered velum','whispering'],'The muscles that expel air from the lungs are more active, producing higher subglottal pressure.','ch10'],
 ['From the listener’s point of view, all stressed syllables share…','prominence',['a long vowel','a high pitch','a voiceless onset'],'They stand out from unstressed syllables.','ch10'],
 ['Roach names four factors of prominence: loudness, length, pitch and…','quality',['spelling','voicing','aspiration'],'In that order: (i)–(iv).','ch10'],
 ['Which factor of prominence has the strongest effect?','pitch',['loudness','quality','length'],'Length is also powerful; loudness and quality have much less effect.','ch10'],
 ['Changing only the loudness of one syllable in bɑːbɑːbɑːbɑː gives…','not a very strong effect',['the strongest stress','no change at all','a new vowel'],'It is hard to make a syllable louder without changing other things.','ch10'],
 ['In bɑːbiːbɑːbɑː, the odd syllable biː tends to be heard as stressed because of…','quality',['loudness','pitch','length'],'A different vowel quality stands out.','ch10'],
 ['Putting a pitch movement (rise or fall) on a syllable is…','even more effective than a different level pitch',['less effective than loudness','not noticeable','the same as quality'],'Pitch movement is very prominent.','ch10'],
 ['A stress mark ˈ is written…','high up, just before the stressed syllable',['after the stressed vowel','under the syllable','at the end of the word'],'e.g. pəˈteɪtəʊ.','ch10'],
 ['On the second syllable of "around", the pitch usually…','falls from higher to lower',['stays level','rises','disappears'],'This pitch movement, or tone, gives primary stress.','ch10'],
 ['The strongest type of stress is called…','primary stress',['secondary stress','unstressed','a fourth level of stress'],'It comes from a pitch movement.','ch10'],
 ['The first syllables of "photographic" and "anthropology" carry…','secondary stress',['primary stress','no stress at all','a fourth level of stress'],'Weaker than primary, stronger than the 1st syllable of "around".','ch10'],
 ['Secondary stress is marked with…','a low mark ˌ',['a high mark ˈ','a dot','an underline'],'Used only where necessary in the course.','ch10'],
 ['How many levels of stress does Roach use?','three: primary, secondary, unstressed',['two: stressed and unstressed','four','five'],'A fourth level would be unnecessarily complex.','ch10'],
 ['The first syllable of "poetic" is more prominent than that of "pathetic" because…','it doesn’t contain ə, ɪ, ʊ or a syllabic consonant',['it is louder','it has primary stress','it has more consonants'],'Roach doesn’t make this a separate stress level.','ch10'],
 ['In Polish, which syllable is usually stressed?','the penultimate',['the last','the first','any syllable'],'French: usually the last; Czech: the first.','ch10'],
 ['Which is NOT one of the four kinds of information Roach needs for stress placement?','the word’s etymology',['whether it is morphologically simple or complex','its grammatical category','its number of syllables'],'The fourth is the phonological structure of its syllables.','ch10'],
 ['Two-syllable verb rule: the 2nd syllable is stressed if it has a long vowel or diphthong, or…','ends with more than one consonant',['begins with a vowel','has ə','is spelt with -y'],'e.g. attract, assist.','ch10'],
 ['A two-syllable verb whose final syllable has əʊ ("follow") is stressed on…','the first syllable',['the second syllable','both syllables','neither'],'A final əʊ is also unstressed.','ch10'],
 ['How might "permit" pəˈmɪt be explained as a two-syllable exception?','as morphologically complex: per + mit',['as a loan word','as a noun','as a compound'],'Or such verbs can simply be listed as exceptions.','ch10'],
 ['Two-syllable adjectives are stressed…','by the same rule as verbs',['by the noun rule','always on the 1st syllable','always on the 2nd syllable'],'lovely, divine, correct.','ch10'],
 ['"honest" and "perfect" are exceptions because they…','end with two consonants but are stressed on the 1st syllable',['have three syllables','are loan words','have no vowel'],'Exceptions to the adjective rule.','ch10'],
 ['Two-syllable noun rule: if the 2nd syllable has a short vowel, the stress usually goes on…','the 1st syllable',['the 2nd syllable','both','neither'],'money, product, larynx.','ch10'],
 ['Two-syllable adverbs and prepositions seem to behave like…','verbs and adjectives',['nouns','compounds','function words only'],'From Roach’s two-syllable section.','ch10'],
 ['"encounter" and "determine" are stressed on the…','penultimate syllable',['first syllable','last syllable','last two'],'The last syllable has a short vowel and at most one consonant.','ch10'],
 ['Three-syllable nouns like "quantity", "cinema" are stressed on…','the first syllable',['the middle','the last','the middle and last'],'Both final and middle syllables are short.','ch10'],
 ['"intellect", "marigold" (3-syllable nouns with a strong final syllable) are stressed on…','the first syllable',['the final syllable','the middle syllable','no syllable'],'The last syllable is quite prominent, maybe with secondary stress.','ch10'],
 ['Three-syllable adjectives like "opportune", "derelict" follow…','the same rule as these nouns',['the verb rule','no rule at all','the compound rule'],'Stress on the first syllable.','ch10'],
 ['Roach’s simple-word stress rules apply only to…','major lexical words: nouns, verbs and adjectives',['function words','loan words','words of four or more syllables'],'Not to articles, prepositions, etc.','ch10'],
 ['"controversy" ˈkɒntrəvɜːsi or kənˈtrɒvəsi shows…','alternative possible stress patterns',['a spelling mistake','a word-class pair','a compound'],'Discussed further in Chapter 11.','ch10'],
 ['Roach avoids the term "accent" for stress because…','it adds complexity, writers disagree, and it also means a variety of pronunciation',['it is American','it is too old','it only applies to French'],'His three reasons in the notes.','ch10'],
 ['Roach calls the major cause of intelligibility problems for foreign learners…','incorrect stress placement',['wrong vowel length','aspiration','spelling pronunciation'],'So stress must be taken seriously.','ch10'],
 ['In generative phonology (Chomsky and Halle), at the abstract level…','there is no stress; it comes from phonological rules',['stress is fixed on each word','stress is marked in spelling','every syllable is stressed'],'Roach says this has little to offer the classroom.','ch10'],
 ['Who did the pioneering work on the perception of stress?','Fry',['Ladefoged','Gimson','Jones'],'e.g. Fry 1958.','ch10'],

 /* ch11 */
 ['A "simple" word is one that is…','not composed of more than one grammatical unit',['one syllable long','stressed on the first syllable','borrowed from Latin'],'"care" is simple; "careful" is complex.','ch11'],
 ['"carefully" and "carelessness" are made of…','three grammatical units',['two grammatical units','one grammatical unit','four grammatical units'],'care + ful + ly; care + less + ness.','ch11'],
 ['Why don’t we split "parallelepiped" into its Greek units?','English morphology can’t depend on the morphology of other languages',['it is a compound','it has no stem','it is too short'],'That would force ridiculous analyses.','ch11'],
 ['Roach’s two major types of complex words are…','affix words and compound words',['simple and complex words','nouns and verbs','prefixes and suffixes'],'Affix word = stem + affix.','ch11'],
 ['Affix effect (i) means…','the affix itself takes the primary stress',['the stress ignores the affix','the stress moves within the stem','the word loses its stress'],'semi + circle → ˈsemɪsɜːkl̩.','ch11'],
 ['"pleasant" → "unpleasant" ʌnˈplezn̩t shows affix effect…','(ii): stressed as if the affix wasn’t there',['(i): the affix takes the stress','(iii): the stress shifts in the stem','none'],'Same for market → marketing.','ch11'],
 ['"magnet" → "magnetic" shows affix effect…','(iii): the stress stays in the stem but moves',['(i)','(ii)','none'],'ˈmæɡnət → mæɡˈnetɪk.','ch11'],
 ['With stress-carrying suffixes, primary stress falls on…','the first syllable of the suffix',['the first syllable of the stem','the last syllable of the stem','the last syllable of the suffix'],'A secondary stress goes on the stem.','ch11'],
 ['With a stress-carrying suffix, the secondary stress can’t fall on…','the last syllable of the stem',['the first syllable of the stem','a long vowel','a prefix'],'That’s why Japan dʒəˈpæn → Japanese ˌdʒæpəˈniːz.','ch11'],
 ['Which suffix carries primary stress for verbs only?','-ain',['-ee','-ese','-ette'],'entertain, ascertain.','ch11'],
 ['Which of these suffixes carries the primary stress itself?','-eer',['-ful','-ness','-ic'],'mountaineer, volunteer.','ch11'],
 ['Which of these suffixes does not affect stress placement?','-ness',['-ese','-ive','-eer'],'yellow → yellowness.','ch11'],
 ['Which suffix puts the primary stress on the last syllable of the stem?','-ic',['-ful','-able','-ee'],'climate → climatic klaɪˈmætɪk.','ch11'],
 ['"photo" → "photography" fəˈtɒɡrəfi shows that -graphy…','puts the primary stress on the last syllable of the stem',['takes the stress itself','doesn’t affect stress','removes all stress'],'Same group as -eous, -ial, -ic, -ion, -ious, -ty, -ive.','ch11'],
 ['For verbs in -ish with stems of more than one syllable, the stress goes on…','the syllable immediately before -ish',['-ish itself','the first syllable','the last syllable'],'replenish rɪˈplenɪʃ, demolish dɪˈmɒlɪʃ.','ch11'],
 ['With -ance, -ant, -ary and a one-syllable stem, the stress is…','almost always on the stem',['always on the suffix','on the last syllable','variable'],'For two-syllable stems, use a syllable-structure rule.','ch11'],
 ['"importance" is stressed on -por- because that stem syllable…','has a long vowel',['is short','begins with p','is the first syllable'],'ɪmˈpɔːtn̩s.','ch11'],
 ['"consonant" and "military" are stressed on the first syllable because…','the stem’s last syllable is short, so the one before it is stressed',['the suffix takes the stress','they are compounds','they are word-class pairs'],'The -ance/-ant/-ary rule.','ch11'],
 ['What does Roach say about prefixes and stress?','no 1- or 2-syllable prefix always carries primary stress; use the simple-word rules',['prefixes always take the stress','prefixes never affect stress','prefixes work like -ese'],'They lack the regularity of suffixes.','ch11'],
 ['A compound word can be analysed into…','two words that can each exist independently',['a stem and a suffix','a prefix and a stem','two syllables'],'e.g. armchair, desk lamp.','ch11'],
 ['Why is "photograph" usually not counted as a compound?','we treat it as an affix word',['it has three syllables','"graph" is not English','it is stressed on the first syllable'],'A graph about photos might be a "photo-graph" compound!','ch11'],
 ['Compounds can be written…','as one word, with a hyphen, or as two words',['only as one word','only with a hyphen','only as two words'],'armchair, fruit-cake, desk lamp.','ch11'],
 ['Noun + noun compounds like "typewriter", "suitcase" are normally stressed on…','the first element',['the second element','both elements equally','neither element'],'The safest default for learners.','ch11'],
 ['"bad-tempered", "half-timbered" take stress on the second element because they have…','an adjectival first element and -ed at the end',['a number as the first element','an adverb function','a noun as the first element'],'Final stress.','ch11'],
 ['"three-wheeler", "second-class" take final stress because…','the first element is a number',['they are verbs','they are nouns','they end in -ed'],'A type of final-stressed compound.','ch11'],
 ['"head-first", "North-East", "downstream" are usually final-stressed because they…','function as adverbs',['are nouns','end in -ed','contain numbers'],'Another final-stress type.','ch11'],
 ['"downgrade", "back-pedal", "ill-treat" take final stress because they are…','verbs with an adverbial first element',['nouns with a numeral','adjectives with -ed','noun + noun'],'The last of Roach’s final-stress types.','ch11'],
 ['"a ˈbad-tempered ˈteacher": why does the stress move to "bad"?','a strongly stressed syllable follows, so the stress moves to the preceding syllable',['"bad" is a noun','the speaker is angry','it is a spelling rule'],'This belongs to connected speech (Chapter 14).','ch11'],
 ['"controversy", "kilometer", "formidable" show…','stress that varies because RP speakers don’t agree',['word-class pairs','stress-carrying suffixes','compound rules'],'Neither version is wrong.','ch11'],
 ['In a word-class pair (prefix + stem, same spelling), the verb is stressed on…','the second syllable',['the first syllable','the prefix','both syllables'],'The noun or adjective takes the 1st syllable.','ch11'],
 ['"record" as a noun is…','ˈrekɔːd',['rɪˈkɔːd','rekˈɔːd','ˈrɪkɔːd'],'The verb is rɪˈkɔːd.','ch11'],
 ['"object" as a verb is…','əbˈdʒekt',['ˈɒbdʒɪkt','ˈəbdʒekt','ɒbˈdʒɪkt'],'The noun is ˈɒbdʒɪkt.','ch11'],
 ['"present" as a noun or adjective is…','ˈprezn̩t',['prɪˈzent','preˈzent','ˈprɪzent'],'The verb is prɪˈzent.','ch11'],
 ['"desert" as a noun is…','ˈdezət',['dɪˈzɜːt','ˈdɪzɜːt','deˈzət'],'The verb is dɪˈzɜːt.','ch11'],
 ['Roach says word-class pairs number…','several dozen',['exactly eighteen','a few hundred','about five'],'He lists 18 common ones.','ch11'],
 ['To study compound stress more deeply, Roach says you should first study…','English word formation',['Latin','intonation','phonetics of French'],'Recommended: Bauer (1983).','ch11']
]);

/* ---------- true / false ---------- */
add('tf',[
 ['English speakers always agree on how many syllables a recorded sentence has.',false,'There is often a considerable amount of disagreement.','ch8'],
 ['The syllable can be defined both phonetically and phonologically.',true,'Like vowels and consonants in Chapter 2.','ch8'],
 ['Roach finds the phonetic description of syllables very useful.',false,'It turns out not to be very useful.','ch8'],
 ['ʊ is common at the start of English words.',false,'Any vowel may begin a word, but ʊ is rare.','ch8'],
 ['ŋ can begin an English word.',false,'Any consonant except ŋ can be a single initial consonant.','ch8'],
 ['s can be followed by b, d or ɡ at the start of a word.',false,'No s + voiced plosive in Table 3.','ch8'],
 ['"spl", "str" and "skw" are possible initial clusters.',true,'split, stream, square.','ch8'],
 ['h can be a final consonant in English.',false,'Not h, r, w or j.','ch8'],
 ['The s of "axe" is a separate morpheme.',false,'It has no separate meaning.','ch8'],
 ['In "packed" pækt, the k is usually released with clear plosion.',false,'It is practically inaudible.','ch8'],
 ['There must be a vowel at the centre of the syllable, except for syllabic consonants.',true,'From the end of section 8.2.','ch8'],
 ['The onset of a syllable is obligatory.',false,'Only the peak is needed.','ch8'],
 ['The rhyme can have no coda, as in "me".',true,'The coda is optional.','ch8'],
 ['English has a more complex syllable structure than most languages.',true,'From the note for teachers.','ch8'],
 ['Roach uses the word "nucleus" for the centre of the syllable.',false,'He says "centre" and "peak".','ch8'],
 ['Most learners find every English consonant cluster difficult.',false,'Most find some clusters difficult; few find all of them difficult.','ch8'],
 ['ə can be the peak of a strong syllable.',false,'Strong syllables can have any vowel but ə.','ch9'],
 ['ə is always associated with weak syllables.',true,'And it is the most frequent English vowel.','ch9'],
 ['Spelling can never help predict ə.',false,'Roach uses spelling as a rough guide.','ch9'],
 ['"private" is usually pronounced with ət at the end.',false,'It is an exception: praɪvɪt.','ch9'],
 ['Welsh accents have an iː-like vowel at the end of "easy".',true,'Yorkshire accents have a more ɪ-like vowel.','ch9'],
 ['Most RP speakers are happy writing ɪ at the end of "easy".',false,'Roach’s students felt puzzled and frustrated.','ch9'],
 ['i and u are new phonemes of English.',false,'They are extra symbols, not phonemes.','ch9'],
 ['Weak u is more common than weak i.',false,'Weak close back vowels are not so commonly found.','ch9'],
 ['Syllabic l̩ is found in all accents of English.',false,'It would be wrong to expect it in all accents.','ch9'],
 ['In RP, inserting a vowel in "bottle" (bɒtəl) is a mispronunciation.',true,'Some accents do it, but not RP.','ch9'],
 ['"bottling" keeps a syllabic l.',true,'bɒtl̩ɪŋ.','ch9'],
 ['"sullen" can be pronounced with syllabic n̩.',false,'No n̩ after l: sʌlən.','ch9'],
 ['Syllabic n̩ is most common after alveolar plosives and fricatives.',true,'e.g. threaten, listen.','ch9'],
 ['Syllabic r̩ is more common in RP than in American English.',false,'It is very common in rhotic accents, less common in RP.','ch9'],
 ['Every syllabic r̩ in RP could be replaced by r or ər.',true,'Type (a) with r, type (b) with ər.','ch9'],
 ['It is always easy to tell if a speaker used a syllabic consonant.',false,'It is often not possible to say with certainty.','ch9'],
 ['In this course the syllabic mark always goes under the symbol.',true,'The usual convention puts it above symbols like ŋ.','ch9'],
 ['Stressed syllables use more muscular energy.',true,'Higher subglottal pressure.','ch10'],
 ['Loudness is the most powerful factor of prominence.',false,'Pitch is the strongest; length is also powerful.','ch10'],
 ['The four factors of prominence usually work together.',true,'But sometimes only one or two are used.','ch10'],
 ['Roach uses a two-level analysis of stress.',false,'He uses three levels.','ch10'],
 ['Words said in isolation are a rather artificial situation.',true,'But they show stress clearly.','ch10'],
 ['A single-syllable word said in isolation has primary stress.',true,'So it presents no problem.','ch10'],
 ['In a two-syllable simple word, the primary stress can fall on both syllables at once.',false,'Either the first or the second — not both.','ch10'],
 ['English stress can be decided simply by counting syllables, as in Czech.',false,'English is not one of those languages.','ch10'],
 ['Roach prefers writing stress rules, even with exceptions.',true,'Better than claiming there is no regularity.','ch10'],
 ['Roach’s rules cover simple words of more than three syllables.',false,'There is no space for those or for loan words.','ch10'],
 ['Roach thinks generative phonology is very useful in the classroom.',false,'It has little to offer and could confuse.','ch10'],
 ['Some words change their stress pattern depending on context.',true,'Studied in connected speech.','ch10'],
 ['Any modern dictionary can provide word stress practice material.',true,'From the notes for teachers.','ch10'],
 ['It is always easy to decide whether a word is simple or complex.',false,'The distinction is difficult to draw.','ch11'],
 ['A suffix comes before the stem.',false,'A prefix comes before; a suffix after.','ch11'],
 ['Foreign learners may do better to learn uncommon stem + suffix combinations one by one.',true,'For the less productive suffixes.','ch11'],
 ['"-ee" carries the primary stress.',true,'refugee, evacuee.','ch11'],
 ['"-ful" moves the stress in the stem.',false,'It doesn’t affect stress: ˈwonderful.','ch11'],
 ['"-ive" puts primary stress on the last syllable of the stem.',true,'reflex → reflexive.','ch11'],
 ['Some prefix always carries primary stress.',false,'No one- or two-syllable prefix always does.','ch11'],
 ['Roach discusses compounds of three or more words in detail.',false,'They are not considered.','ch11'],
 ['There is a clear dividing line between compounds and frequent word pairs.',false,'There is no clear dividing line.','ch11'],
 ['It is safest for learners to assume compounds are stressed on the first element.',true,'Though many take final stress.','ch11'],
 ['The element without primary stress in a compound normally has secondary stress.',true,'Not marked in the chapter for simplicity.','ch11'],
 ['One pronunciation of "controversy" is correct and the other wrong.',false,'Neither is incorrect.','ch11'],
 ['In word-class pairs, the noun is stressed on the second syllable.',false,'The noun/adjective on the first; the verb on the second.','ch11'],
 ['Chapter 11 has its own "Notes for teachers" section.',false,'Only "Notes on problems and further reading".','ch11']
]);

/* ---------- sorting ---------- */
add('sorts',[
 {q:'Pre-initial, initial or post-initial?',bins:['pre-initial','initial','post-initial'],tag:'ch8',items:[['s in "spin"',0],['s in "stream"',0],['p in "split"',1],['t in "string"',1],['k in "square"',1],['l in "play"',2],['j in "few"',2],['w in "quick"',2]],x:'s before a plosive is pre-initial; l, r, w, j after the initial are post-initial.'},
 {q:'Pre-final or post-final?',bins:['pre-final (m n ŋ l s)','post-final (s z t d θ)'],tag:'ch8',items:[['m in "bump"',0],['n in "bent"',0],['ŋ in "bank"',0],['l in "belt"',0],['s in "ask"',0],['s in "bets"',1],['z in "beds"',1],['t in "backed"',1],['θ in "eighth"',1]],x:'Note s can be both: pre-final in "ask", post-final in "bets".'},
 {q:'Possible English initial cluster or not?',bins:['possible','not possible'],tag:'ch8',items:[['spr',0],['skw',0],['stj',0],['pl',0],['θr',0],['sb',1],['tl',1],['ŋk',1],['spw',1],['dl',1]],x:'From Tables 3 and 4 and the three-consonant table.'},
 {q:'Which type of syllable?',bins:['minimum','onset only','coda only','onset + coda'],tag:'ch8',items:[['"are" ɑː',0],['"err" ɜː',0],['"bar" bɑː',1],['"key" kiː',1],['"am" æm',2],['"ease" iːz',2],['"run" rʌn',3],['"fill" fɪl',3]],x:'Roach’s four types (i)–(iv).'},
 {q:'What is the peak of the weak syllable?',bins:['ə','i or ɪ','u','syllabic consonant'],tag:'ch9',items:[['"father" (2nd syllable)',0],['"tomorrow" (1st)',0],['"happy" (2nd)',1],['"resist" (1st)',1],['"to" before a vowel',2],['"influenza" (2nd)',2],['"bottle" (2nd)',3],['"eaten" (2nd)',3]],x:'The four types of weak peak.'},
 {q:'Syllabic n̩ or ən?',bins:['usually n̩','usually ən'],tag:'ch9',items:[['threaten',0],['eaten',0],['seven',0],['often',0],['sullen',1],['pigeon',1],['tonight',1],['London',1],['wagon',1]],x:'No n̩ after l, tʃ, dʒ; rare after velars in "an/on"; ə in initial syllables and after nasal + plosive.'},
 {q:'Weak i or weak ɪ?',bins:['i','ɪ'],tag:'ch9',items:[['end of "happy"',0],['end of "valley"',0],['"re-" in "react"',0],['"the" before a vowel',0],['start of "resist"',1],['start of "enough"',1],['end of "liquid"',1],['middle of "incident"',1]],x:'i: final -y or -ey, prefixes before vowels, unstressed he, she, we, me, be, and "the" before vowels. ɪ: most others.'},
 {q:'Syllabic r̩: which alternative is fine?',bins:['type (a): plain r','type (b): ər'],tag:'ch9',items:[['history',0],['wanderer',0],['buttering',1],['flattery',1]],x:'(a) more than one consonant before; (b) only one consonant before.'},
 {q:'Order the factors of prominence by strength.',bins:['strongest','also powerful','much less effect'],tag:'ch10',items:[['pitch',0],['length',1],['loudness',2],['quality',2]],x:'Experimental work: pitch > length > loudness and quality.'},
 {q:'Which language stresses which syllable?',bins:['last syllable','penultimate','first syllable'],tag:'ch10',items:[['French',0],['Polish',1],['Czech',2]],x:'English is not this simple.'},
 {q:'Two-syllable verbs: which syllable is stressed?',bins:['1st','2nd'],tag:'ch10',items:[['enter',0],['envy',0],['follow',0],['open',0],['apply',1],['arrive',1],['attract',1],['assist',1]],x:'2nd if it has a long vowel/diphthong or ends with 2+ consonants.'},
 {q:'Two-syllable nouns: which syllable is stressed?',bins:['1st','2nd'],tag:'ch10',items:[['money',0],['product',0],['larynx',0],['captain',0],['estate',1],['balloon',1],['design',1],['career',1]],x:'1st if the 2nd syllable has a short vowel.'},
 {q:'Three-syllable nouns: where is the stress?',bins:['1st','2nd (middle)'],tag:'ch10',items:[['quantity',0],['cinema',0],['intellect',0],['marigold',0],['potato',1],['disaster',1],['mimosa',1],['synopsis',1]],x:'Middle if it is strong and the last is weak; otherwise mostly the first.'},
 {q:'What does this suffix do to stress?',bins:['takes the stress','no effect','stress on last syllable of stem'],tag:'ch11',items:[['-ee',0],['-eer',0],['-ese',0],['-ette',0],['-able',1],['-ness',1],['-ful',1],['-ment',1],['-ic',2],['-ive',2],['-ion',2],['-graphy',2]],x:'Roach’s three suffix groups.'},
 {q:'Compound stress: first or second element?',bins:['first element','second element'],tag:'ch11',items:[['typewriter',0],['suitcase',0],['tea-cup',0],['sunrise',0],['bad-tempered',1],['three-wheeler',1],['head-first',1],['ill-treat',1]],x:'Noun + noun → first; adj + -ed, numbers, adverbs, adverb + verb → second.'},
 {q:'Which affix effect is it?',bins:['(i) affix stressed','(ii) no change','(iii) stress moves in the stem'],tag:'ch11',items:[['semicircle',0],['personality',0],['unpleasant',1],['marketing',1],['magnetic',2],['photography',2]],x:'Roach’s three possible effects of affixes.'}
]);

/* ---------- pick all that apply ---------- */
add('pairs',[
 {q:'Tap every word that ends in a final cluster of three or more consonants.',tag:'ch8',o:[['helped','/helpt/',1],['twelfths','/twelfθs/',1],['next','/nekst/',1],['texts','/teksts/',1],['bump','/bʌmp/',0],['eighth','/eɪtθ/',0],['ask','/ɑːsk/',0]],x:'bump, eighth, ask end in two consonants.'},
 {q:'Tap every word that begins with a three-consonant cluster.',tag:'ch8',o:[['split','/splɪt/',1],['square','/skweə/',1],['stew','/stjuː/',1],['screen','/skriːn/',1],['sphere','/sfɪə/',0],['thwart','/θwɔːt/',0],['play','/pleɪ/',0]],x:'Three-consonant onsets always start with s.'},
 {q:'Tap every pair that contrasts syllabic and non-syllabic consonants.',tag:'ch9',o:[['coddling','codling',1],['Hungary','hungry',1],['adulterous','adultress',1],['bottle','battle',0],['happy','happen',0]],x:'kɒdl̩ɪŋ – kɒdlɪŋ, hʌŋɡr̩i – hʌŋɡri, ədʌltr̩əs – ədʌltrəs.'},
 {q:'Tap every word that has two syllabic consonants in a row.',tag:'ch9',o:[['national','/næʃn̩l̩/',1],['literal','/lɪtr̩l̩/',1],['visionary','/vɪʒn̩r̩i/',1],['veteran','/vetr̩n̩/',1],['bottle','/bɒtl̩/',0],['eaten','/iːtn̩/',0]],x:'bottle and eaten have only one.'},
 {q:'Tap every word stressed on the 2nd syllable.',tag:'ch10',o:[['collect','',1],['carnation','',1],['observer','',1],['subtract','',1],['enemy','',0],['profit','',0],['capital','',0],['paradise','',0]],x:'Tape Unit 10, exercise 1 answers.'},
 {q:'Tap every word whose suffix carries the primary stress.',tag:'ch11',o:[['refugee','',1],['mountaineer','',1],['Portuguese','',1],['picturesque','',1],['comfortable','',0],['climatic','',0],['powerless','',0]],x:'-ee, -eer, -ese, -esque take the stress; -able, -less don’t; -ic moves it in the stem.'},
 {q:'Tap every item stressed on the 1st syllable.',tag:'ch11',o:[['record (noun)','',1],['subject (noun)','',1],['abstract (adjective)','',1],['protest (noun)','',1],['record (verb)','',0],['conduct (verb)','',0],['insult (verb)','',0]],x:'Word-class pairs: noun/adjective 1st, verb 2nd.'}
]);

/* ---------- put in order ---------- */
add('orders',[
 {q:'Put the slots of the English syllable in order.',tag:'ch8',items:['pre-initial','initial','post-initial','vowel (peak)','pre-final','final','post-final'],x:'Roach’s maximum structure (post-final can go up to 3).'},
 {q:'Order the tree of the syllable from the top.',tag:'ch8',items:['syllable','onset + rhyme','peak + coda (inside the rhyme)'],x:'The rhyme splits into peak and coda.'},
 {q:'"twelfths" twelfθs: order its coda slots.',tag:'ch8',items:['l (pre-final)','f (final)','θ (post-final 1)','s (post-final 2)'],x:'A four-consonant coda.'},
 {q:'"eaten" iːtn̩: order what happens.',tag:'ch9',items:['tongue makes the t closure','soft palate lowers','air escapes through the nose','n̩ is heard'],x:'Nasal release: the tongue doesn’t move.'},
 {q:'Rank Roach’s stress levels, strongest first.',tag:'ch10',items:['primary stress','secondary stress','unstressed'],x:'Three levels.'},
 {q:'Rank the factors of prominence, strongest first.',tag:'ch10',items:['pitch','length','loudness / quality'],x:'Loudness and quality have much less effect.'},
 {q:'"Japanese": put the stress story in order.',tag:'ch11',items:['Japan dʒəˈpæn (stress on the last syllable)','add stress-carrying -ese','primary stress moves to -ese','secondary stress moves to the 1st syllable: ˌdʒæpəˈniːz'],x:'Secondary stress can’t stay on the stem’s last syllable.'}
]);

/* ---------- notes ---------- */
P.notes.ch8=['Phonetically a syllable has a centre with little obstruction; phonologically we study possible phoneme combinations.','Up to 3 consonants can start a word, up to 4 can end it.','Onset slots: pre-initial (s) + initial + post-initial (l r w j). Codas: pre-final (m n ŋ l s) + final + post-final (s z t d θ), up to post-final 3.','Initial consonant: any but ŋ. Final consonant: any but h, r, w, j. No s + b/d/ɡ.','Syllable = onset + rhyme; rhyme = peak + coda. Only the peak is obligatory.','First plosive of a final plosive pair (bæɡd, bækt) is practically inaudible.'];
P.notes.ch9=['Strong syllables: any vowel but ə. Weak peaks: ə, i, u, syllabic consonant.','ə: mid, central, lax, the most frequent vowel. Predict it from spelling: what vowel would it have if strong?','i and u (no length mark): weak vowels where iː–ɪ and uː–ʊ are neutralised. Not phonemes, just symbols.','i: final -y or -ey, re-, pre-, de- before a vowel, -iate and -ious, unstressed he, she, we, me, be, "the" before a vowel. Elsewhere ɪ.','Syllabic l̩ after consonants (bottle, -le, -al, -el); dark l, lateral release. Syllabic n̩ after alveolars (eaten: nasal release); never after l, tʃ, dʒ.','Syllabic r̩ is common in rhotic accents; in RP it can always be replaced by r or ər.'];
P.notes.ch10=['Stress: production (more muscular energy) and perception (prominence).','Prominence factors: loudness, length, pitch, quality. Pitch strongest, length strong, loudness and quality weak.','Three levels: primary (pitch movement), secondary (ˌ), unstressed.','2-syllable verbs and adjectives: stress the 2nd if it has a long vowel or diphthong or ends in 2+ consonants; else the 1st. Final əʊ is unstressed.','2-syllable nouns: 2nd syllable short → stress the 1st; otherwise the 2nd.','3-syllable verbs: weak last syllable → penultimate. Nouns: strong middle → middle; else first. Strong final in nouns/adjectives → first.'];
P.notes.ch11=['Simple = one grammatical unit. Complex = affix words or compounds.','Affix effects: (i) affix takes stress; (ii) no change; (iii) stress moves in the stem.','Stress-carrying: -ain (verbs), -ee, -eer, -ese, -ette, -esque, -ique. No effect: -able -age -al -en -ful -ing -ish -like -less -ly -ment -ness -ous -fy -wise -y.','Stress on last stem syllable: -eous, -graphy, -ial, -ic, -ion, -ious, -ty, -ive. -ance, -ant, -ary: syllable-structure rule.','Compounds: noun + noun → first element. Final stress: adj + -ed, number first, adverbs, adverb + verb.','Word-class pairs: noun or adjective → 1st syllable; verb → 2nd (ˈrecord – reˈcord).'];

/* ---------- theory pages ---------- */
const T=P.theory;
const PAGES=[
 {id:'ch8',title:'Roach 8: The syllable',sub:'Onsets, codas and consonant clusters',sections:[
  {h:'What is a syllable?',body:['People can usually count syllables, often tapping a finger as they go, but they disagree on recorded speech. Phonetically a syllable has a centre with little obstruction, sounding loud, with more obstruction before and after it.','Four types: minimum syllable ("are" ɑː), onset only ("bar"), coda only ("am"), onset + coda ("run"). Isolated m or ʃ also count.']},
  {h:'Where syllables divide',body:['The phonetic view runs into trouble: is "extra" e+kstrə, ek+strə, eks+trə…? Usually ek+strə or eks+trə, but nobody can say which is right. So Roach turns to phonology: which phonemes can combine.','A word can start with up to 3 consonants and end with up to 4.']},
  {h:'Onsets',fig:'sylltree',body:['{{zero onset}}: starts with a vowel. One consonant: anything but ŋ (ʒ is rare).','Two-consonant {{consonant clusters|consonant cluster}}: pre-initial s + initial (sp st sk sf sm sn), or initial + post-initial l r w j (play, try, quick, few). No s + b d ɡ.','Three: s + p/t/k + l/r/w/j: split, stream, square, spew, stew, skewer.']},
  {h:'Codas',body:['Final consonant: anything but h, r, w, j. Pre-final m n ŋ l s (bump, bent, bank, belt, ask). Post-final s z t d θ (bets, beds, backed, bagged, eighth), often separate morphemes.','Three: helped (pre-final + final + post-final), fifths (final + post-final 1 + 2). Four: twelfths, prompts; or sixths, texts (final + 3 post-finals).','In bæɡd or bækt the first plosive is released without plosion.']},
  {h:'Onset, rhyme, peak, coda',body:['Newer phonology splits the syllable into {{onset}} and {{rhyme}}, and the rhyme into {{peak}} and {{coda}}. Only the peak is obligatory: "me" has no coda.','"students" has two syllables, as if a vowel came between d and n̩.']}
 ]},
 {id:'ch9',title:'Roach 9: Strong and weak syllables',sub:'Schwa, i, u and syllabic consonants',sections:[
  {h:'Strong and weak',body:['A {{strong syllable}} can have any vowel except ə. A {{weak syllable}} has one of four peaks: ə, a close front vowel (i/ɪ), a close back vowel (u), or a {{syllabic consonant}}. Weak vowels are shorter, quieter and different in quality: "father" fɑːðə, "bottle" bɒtl̩.']},
  {h:'Schwa',fig:'weakspell',body:['{{schwa}} ə is the most frequent English vowel: mid, central, lax. To predict it, ask which vowel the syllable would have if it were strong, by normal spelling rules.','a: attend · ar: particular · -ate (adjectives): intimate · o: tomorrow · or: forget · e: settlement · er: perhaps · u: support · ough: thorough · ous: gracious']},
  {h:'Close front and back weak vowels',body:['In weak syllables iː–ɪ and uː–ʊ are {{neutralised|neutralisation}}. Roach writes i and u, with no length mark: "easy" iːzi, "busy" bɪzi. They are not phonemes, just helpful symbols (used by Longman dictionaries).','i: happy, valley, happier; react, preoccupied; appreciate, hilarious; unstressed he, she, we, me, be; "the" before a vowel. Elsewhere ɪ: resist, incident, liquid.','u: unstressed you, to, into, do (not before a consonant), through, who; before a vowel: evacuation, influenza.']},
  {h:'Syllabic l and n',body:['Syllabic l̩ comes after a consonant: cattle, couple, bottling; panel, petal. After alveolars the sides of the tongue drop: {{lateral release}}. It is a dark l. coddling kɒdl̩ɪŋ ≠ codling kɒdlɪŋ.','Syllabic n̩ is most common after alveolars: threaten, eaten (the t is {{nasally released|nasal release}}). Never after l, tʃ, dʒ: sullen, pigeon. Usually ə in first syllables (tonight) and after nasal + plosive (London).']},
  {h:'m, ŋ, r and combinations',body:['m̩ and ŋ̩ come only from assimilation and elision: hæpm̩, θɪkŋ̩.','Syllabic r̩ is common in rhotic accents. In RP it can always be swapped: history hɪstri (a), flattery flætəri (b). Hungary hʌŋɡr̩i vs hungry hʌŋɡri.','Two together: national næʃn̩l̩, veteran vetr̩n̩. Transcription makes things look more clear-cut than they are.']}
 ]},
 {id:'ch10',title:'Roach 10: Stress in simple words',sub:'Prominence, levels of stress and placement rules',sections:[
  {h:'What stress is',fig:'prominence',body:['Stress can be studied through production (more muscular energy, higher subglottal pressure) and perception ({{prominence}}). Four factors make a syllable prominent: loudness, length, pitch and quality. Pitch is strongest, length is also powerful, loudness and quality matter much less.']},
  {h:'Levels of stress',body:['{{primary stress}} comes with a pitch movement, like the fall on "around" əˈraʊnd. {{secondary stress}} (ˌ) is weaker: ˌfəʊtəˈɡræfɪk. Unstressed syllables have no recognisable prominence. Three levels are enough.']},
  {h:'What decides stress',body:['English is not like French (last syllable), Polish (penultimate) or Czech (first). Roach looks at: is the word simple or complex, its word class, its number of syllables and the structure of its syllables.']},
  {h:'Two syllables',body:['Verbs and adjectives: the 2nd syllable is stressed if it has a long vowel or diphthong or ends with 2+ consonants (apply, attract, divine); otherwise the 1st (enter, open, lovely). Final əʊ is unstressed (follow). Exceptions: honest, perfect.','Nouns: if the 2nd syllable has a short vowel, stress the 1st (money, product); otherwise the 2nd (estate, balloon).']},
  {h:'Three syllables',body:['Verbs: weak last syllable → penultimate (encounter, determine); strong last syllable → last (entertain, resurrect).','Nouns: weak last + strong middle → middle (potato, disaster); weak last + weak middle → first (quantity, cinema); strong last → usually first (intellect, marigold). Adjectives work like these nouns (opportune, derelict).','The rules are rough, with many exceptions, but better than claiming there is no regularity.']}
 ]},
 {id:'ch11',title:'Roach 11: Complex word stress',sub:'Suffixes, prefixes, compounds, word-class pairs',sections:[
  {h:'Complex words',body:['A simple word is one grammatical unit ("care"); "careful" has two, "carefully" three. Complex words are {{affix}} words (stem + {{prefix}} or {{suffix}}) or {{compound words|compound word}}. Affixes can (i) take the stress (semicircle), (ii) change nothing (unpleasant), or (iii) move the stress within the stem (magnet → magnetic).']},
  {h:'Suffixes',fig:'suffixsort',body:['Stress-carrying (first syllable of the suffix; secondary stress on the stem, never its last syllable): -ain (verbs), -ee, -eer, -ese, -ette, -esque, -ique. Japan → ˌdʒæpəˈniːz.','No effect: -able, -age, -al, -en, -ful, -ing, -ish, -like, -less, -ly, -ment, -ness, -ous, -fy, -wise, -y. But verbs in -ish stress the syllable before it: replenish.','Primary stress on the last syllable of the stem: -eous, -graphy, -ial, -ic, -ion, -ious, -ty, -ive.','-ance, -ant, -ary: one-syllable stems almost always take the stress; with two-syllable stems, a long vowel/diphthong or 2+ consonants in the last syllable takes it (importance), otherwise the one before (consonant, military).']},
  {h:'Prefixes',body:['No one- or two-syllable prefix always carries primary stress, so prefixed words follow the simple-word rules.']},
  {h:'Compounds',body:['Two independent words: armchair, fruit-cake, desk lamp. Noun + noun takes first-element stress (ˈtypewriter, ˈsuitcase), the safest default.','Final stress: adjective + -ed (bad-ˈtempered), a number first (three-ˈwheeler), adverbs (head-ˈfirst), adverb + verb (down-ˈgrade).']},
  {h:'Variable stress and word-class pairs',body:['Final stress can move before a strong stress: a ˈbad-tempered ˈteacher. Some words vary between speakers: controversy, kilometer, formidable.','{{word-class pairs}}: same spelling, prefix + stem. Noun or adjective → 1st syllable, verb → 2nd: ˈrecord – rɪˈkɔːd, ˈobject – əbˈdʒekt, ˈpresent – prɪˈzent.']}
 ]}
];
{const at=T.pages.findIndex(p=>p.id==='ch5');const after=T.pages.findIndex(p=>p.id==='ch7');T.pages.splice(after<0?T.pages.length:after+1,0,...PAGES)}

const GL=[
 ['peak','The centre of the syllable, normally the vowel; part of the rhyme.','szczyt sylaby (jądro sylaby)','ch8'],
 ['onset','The consonants before the peak of a syllable; it can be zero.','nagłos','ch8'],
 ['coda','The consonants after the peak; part of the rhyme; optional.','koda (wygłos sylaby)','ch8'],
 ['rhyme','The peak plus the coda of a syllable.','rym (sylaby)','ch8'],
 ['zero onset','No consonant before the vowel at the start of a syllable.','brak nagłosu (nagłos zerowy)','ch8'],
 ['consonant cluster','Two or more consonants together.','zbitka spółgłoskowa','ch8'],
 ['minimum syllable','A single vowel said alone, like "are" ɑː.','sylaba minimalna','ch8'],
 ['strong syllable','A syllable whose peak is any vowel except ə.','sylaba mocna','ch9'],
 ['weak syllable','A syllable whose peak is ə, i, u or a syllabic consonant.','sylaba słaba','ch9'],
 ['syllabic consonant','l, r or a nasal acting as the centre of a syllable, e.g. bɒtl̩.','spółgłoska sylabiczna','ch9'],
 ['neutralisation','Loss of a contrast in some position, e.g. iː/ɪ in weak syllables.','neutralizacja','ch9'],
 ['lateral release','Releasing a closure by lowering the sides of the tongue, as in bɒtl̩.','plozja boczna (zwolnienie boczne)','ch9'],
 ['nasal release','Releasing a plosive by lowering the soft palate, as in iːtn̩.','plozja nosowa (zwolnienie nosowe)','ch9'],
 ['prominence','The quality of standing out; shared by all stressed syllables.','wyrazistość (prominencja)','ch10'],
 ['primary stress','The strongest stress, produced by a pitch movement (ˈ).','akcent główny','ch10'],
 ['secondary stress','Stress weaker than primary but stronger than unstressed (ˌ).','akcent poboczny','ch10'],
 ['affix','A prefix or a suffix added to a stem.','afiks','ch11'],
 ['prefix','An affix that comes before the stem, e.g. un-.','przedrostek (prefiks)','ch11'],
 ['suffix','An affix that comes after the stem, e.g. -ness.','przyrostek (sufiks)','ch11'],
 ['compound word','A word made of two independent words, e.g. armchair.','wyraz złożony (złożenie)','ch11'],
 ['word-class pairs','Same-spelling pairs where the verb is stressed on the 2nd syllable and the noun/adjective on the 1st.','pary wyrazów o różnym akcencie (rzeczownik/czasownik)','ch11']
];
{const have=new Set(T.glossary.map(g=>g[0]));GL.forEach(g=>{if(!have.has(g[0]))T.glossary.push(g)})}
})(window.PQ);
