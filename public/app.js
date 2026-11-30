(function () {
  "use strict";

  var LANGS = {
    hi: { rec: "hi-IN", tts: "hi-IN" },
    mr: { rec: "mr-IN", tts: "mr-IN" }
  };
  var UI = {
    hn: {
      brandSub: "Aapka kheti saathi", greeting: "NAMASTE, KISAAN",
      title: "Your farm, one good answer away.", tag: "Bolo, khet ka jawab suno.",
      weatherEyebrow: "AAJ AAPKE KHET KE PAAS", weatherTitle: "Mausam ka haal",
      mandiEyebrow: "BAZAAR KI JHALAK", mandiTitle: "Mandi ke bhaav",
      voiceEyebrow: "AAPKA KHETI SAATHI", voiceTitle: "Kheti Saathi se poochhiye",
      voiceHint: "Mic dabaiye aur apne shabdon mein poochhiye.",
      tap: "Mic dabaiye aur boliye", lis: "Main sun raha hoon…",
      thk: "Soch raha hoon…", spk: "Bol raha hoon…",
      handsfree: "Hey Kheti Saathi", handsfreeOn: "Hands-free band karein",
      handsfreeNote: "Wake word sirf tab kaam karta hai jab yeh page khula ho.",
      wakeReady: "“Hey Kheti Saathi” bolkar apna sawaal poochhiye.",
      wakeHeard: "Ji, boliye. Aap kya poochhna chahenge?",
      demo: "60-sec demo", demoRunning: "Demo chal raha hai",
      demoWelcome: "60-second demo shuru. Sample mausam aur mandi ke bhaav dekhiye; koi bhi sawaal poochh sakte hain.",
      demoDone: "Demo poora hua. Aap jab chahein sawaal poochh sakte hain.",
      demoOnly: "Demo samay poora hua. Sample sawaal ya apna sawaal poochhiye.",
      answerEyebrow: "AAPKA JAWAB", hAns: "Jawab",
      empty: "Jawab yahan dikhega.", rep: "Phir se sunao", stp: "Ruko",
      farmEyebrow: "AAPKE KHET KI JAANKARI", hFarm: "Meri kheti",
      farmHint: "Fasal, zameen aur boyaai ke din bolkar ya likhkar batayein.",
      promptEyebrow: "SHURU KARNE KE LIYE", hTry: "Aaj kya poochhein?",
      quickSpray: "Fawarni karun?", quickWater: "Paani doon?", quickFarm: "Meri fasal set karein",
      sampleLabel: "Ya ek namoona sawaal chunein",
      ph: "Yahan likhiye…", inputLabel: "Apna sawaal likhiye", go: "Poochho",
      crop: "Fasal", area: "Zameen", age: "Boyaai ko",
      acre: "acre",             days: "din", none: "Abhi bataya nahi",
      stageNames: ["Boyaai / ankuran", "Shuruaati badhat", "Phool / phali banna", "Pakna / katai"],
      stageTips: [
        "Beej aur mitti ki nami dekhein; paani jama na hone dein.",
        "Nayi badhat aur keeton par nazar rakhein; kisi bhi input se pehle label dekhein.",
        "Phool aur phali ki sthiti dekhein; spray se pehle mausam aur label jaanchein.",
        "Pakne ke lakshan dekhein; katai ke samay ke liye sthaniya krishi salah lein."
      ],
      stageToday: "Boyaai ke {d} din baad", stageProgress: "Fasal ki pragati",
      stageApproxNote: "Din ke hisaab se andaazaa; variety aur sthaan ke anusaar stage badal sakta hai.",
      setupConfirm: "Theek hai — {details}. Aapki fasal ka andaazi stage: {stage}.",
      setupTip: "Is stage ke liye salah: {tip}",
      setupSaved: "Theek hai, {details} ki jaankari save ho gayi.",
      setupNoAge: "Boyaai ke din batayenge to main crop stage aur uski salah dikha paunga.",
      farmNeedCrop: "Pehle fasal ka naam batayein. Bina fasal ke zameen ya boyaai ke din save nahi kiye gaye.",
      profileSaveFailed: "Fasal ki jaankari is session mein dikh rahi hai, lekin browser mein save nahi ho saki.",
      invalidArea: "Zameen ka area zero se zyada hona chahiye. Kripya acre dobara batayein.",
      setupSpeech: "Theek hai, {details} ki jaankari save ho gayi. Abhi stage {stage} hai. {tip}",
      setupNoAgeSpeech: "Theek hai, {details} ki jaankari save ho gayi. Boyaai ke din batayenge to stage aur salah bhi bataunga.",
      notLiveWeather: "Sample mausam — live seva abhi uplabdh nahi.",
      liveWeather: "Live mausam · Open-Meteo", today: "Aaj shaam", tom: "Kal subah",
      temp: "taapmaan", rain: "baarish", wind: "hawa",
      conditions: "Baarish {r}%, hawa {w} km/h, taapmaan {t}°C.",
      weatherAnswer: "Aaj shaam: {t}°C, baarish {r}%, hawa {w} km/h. Kal subah: {tt}°C, baarish {rr}%, hawa {ww} km/h.",
      weatherSpeech: "Aaj shaam taapmaan {t} degree Celsius, baarish {r} pratishat aur hawa {w} kilometer prati ghanta rahegi. Kal subah taapmaan {tt} degree Celsius, baarish {rr} pratishat aur hawa {ww} kilometer prati ghanta rahegi.",
      context: "Aapki saved kheti: {crop}{stage}.",
      contextStage: ", stage {stage}",
      contextSpeech: "Aapki {crop} fasal{area}{age}{stage} mein hai.",
      contextArea: ", {area} acre",
      contextAge: ", {age} din purani",
      conditionsSpeech: "Baarish {r} pratishat, hawa {w} kilometer prati ghanta aur taapmaan {t} degree Celsius hai.",
      sprayNo: "NAHI — aaj spray na karein.",
      sprayYes: "HAAN — forecast ke hisaab se spray kar sakte hain; yeh guarantee nahi hai.",
      sprayReason: "Wajah: {reason}.",
      sprayRainRisk: "baarish ki sambhavana {limit} pratishat ya usse zyada",
      sprayWindRisk: "hawa {limit} kilometer prati ghanta ya usse tez",
      sprayHeatRisk: "taapmaan {limit} degree Celsius ya usse zyada",
      sprayClearReason: "baarish, hawa aur garmi app ke saavdhani star ke andar hain",
      waterNo: "NAHI — aaj paani na dein; mitti dekhein aur paani jama na hone dein.",
      waterYes: "HAAN — mitti sookhi ho to aaj paani de sakte hain.",
      sprayNoSpeech: "Nahi, aaj spray na karein kyunki {reason}.",
      sprayYesSpeech: "Haan, forecast mein filhaal {reason}.",
      waterNoSpeech: "Nahi, aaj paani na dein; baarish zyada hai.",
      waterYesSpeech: "Haan, mitti sookhi ho to aaj paani de sakte hain.",
      sampleMandi: "Sample mandi bhaav · keval demo, vyapar ke liye nahi",
      liveMandi: "Data.gov.in ke taaza mandi bhaav · saptahik trend uplabdh nahi",
      mandiError: "Mandi jaankari abhi load nahi hui.",
      mandiAskCrop: "Mandi rate ke liye pehle fasal batayein ya apni kheti set karein.",
      mandiMissingCrop: "{crop} ka bhaav is mandi jaankari mein nahi mila. Apni mandi se taaza bhaav jaanchein.",
      mandiFetchError: "Mandi ka rate abhi load nahi ho saka. Kripya baad mein phir koshish karein.",
      mandiRate: "{crop} ka mandi rate: ₹{price} per quintal. {trend} Source: {source}.",
      sampleWeeklyTrend: "Sample weekly trend: {trend} (sirf demo, asli mandi data nahi).",
      liveWeeklyTrend: "Saptahik trend taaza mandi jaankari mein uplabdh nahi.",
      mandiSampleSpeech: "{crop} ka sample mandi bhav {price} rupaye prati quintal hai. Is hafte ka sample trend {trend}. Yeh demo data hai, apni mandi mein aaj ka rate jaanch lein.",
      mandiLiveSpeech: "{crop} ka taaza report hua bhav {price} rupaye prati quintal hai. Live feed mein haftavaar trend uplabdh nahi. Apni mandi mein aaj ka bhav jaanch lein.",
      trendUpSpeech: "{value} pratishat badha",
      trendDownSpeech: "{value} pratishat ghata",
      trendFlatSpeech: "lagbhag sthir raha",
      trendUnavailableSpeech: "haftavaar trend uplabdh nahi hai",
      trendUnavailable: "saptahik trend uplabdh nahi",
      unknownSpeech: "Mujhe iski pakki jaankari nahi. Kripya Krishi Vigyan Kendra se poochhiye.",
      sampleSource: "sample",
      liveSource: "Data.gov.in",
      wxLive: "Live mausam · Open-Meteo se, bina API key.",
      wxSample: "Sample mausam data (sample) · yeh live forecast nahi hai.",
      safe: "Hamesha product label follow karein. Local agriculture officer ya KVK se salah lein. Yahan exact dose ya brand nahi bataye jaate.",
      again: "Phir se boliye.", nomic: "Is browser mein mic support nahi hai. Neeche likhein ya sample sawaal chunein.",
      deny: "Mic ki ijazat nahi mili. Browser settings mein mic allow karein, ya neeche likhein.",
      nospeech: "Kuch sunai nahi diya. Mic ke paas se phir boliye.",
      unsupportedSpeech: "Aapke browser mein bolkar jawab dena supported nahi hai.",
      speechError: "Awaaz mein jawab nahi chal paaya. Jawab screen par dikh raha hai.",
      unk: "Mujhe iski pakki jaankari nahi, kripya Krishi Vigyan Kendra se poochhiye.",
      ask: "Pehle fasal ka naam batayein; zameen aur boyaai ke din baad mein jod sakte hain.",
      sourceFooter: "Yeh prototype hai; mausam/mandi sample saaf taur par label hain. Krishi nirnay se pehle local salah lein.",
      openNote: "Voice aur wake word tabhi kaam karte hain jab page khula ho.",
      themeDay: "Day", themeNight: "Night", nightLabel: "Dark mode par switch karein", dayLabel: "Light mode par switch karein"
    },
    hi: {
      brandSub: "आपका खेती साथी", greeting: "नमस्ते, किसान",
      title: "आपकी खेती के लिए, एक अच्छा जवाब।", tag: "बोलिए, खेत का जवाब सुनिए।",
      weatherEyebrow: "आज आपके खेत के पास", weatherTitle: "मौसम की जानकारी",
      mandiEyebrow: "बाज़ार की झलक", mandiTitle: "मंडी भाव",
      voiceEyebrow: "आपका खेती साथी", voiceTitle: "खेती साथी से पूछें",
      voiceHint: "माइक दबाकर अपने शब्दों में पूछें।",
      tap: "माइक दबाइए और बोलिए", lis: "मैं सुन रहा हूँ…",
      thk: "सोच रहा हूँ…", spk: "बोल रहा हूँ…",
      handsfree: "Hey Kheti Saathi", handsfreeOn: "हैंड्स-फ्री बंद करें",
      handsfreeNote: "वेक वर्ड तभी काम करता है जब यह पेज खुला हो।",
      wakeReady: "“Hey Kheti Saathi” बोलकर अपना सवाल पूछें।",
      wakeHeard: "जी, बताइए। आप क्या पूछना चाहेंगे?",
      demo: "60 सेकंड डेमो", demoRunning: "डेमो चल रहा है",
      demoWelcome: "60 सेकंड का डेमो शुरू। नमूना मौसम और मंडी भाव देखें; कोई भी सवाल पूछें।",
      demoDone: "डेमो पूरा हुआ। आप जब चाहें सवाल पूछ सकते हैं।",
      demoOnly: "डेमो का समय पूरा हुआ। नमूना या अपना सवाल पूछें।",
      answerEyebrow: "आपका जवाब", hAns: "जवाब",
      empty: "जवाब यहाँ दिखेगा।", rep: "फिर से सुनें", stp: "रुकें",
      farmEyebrow: "आपके खेत की जानकारी", hFarm: "मेरी खेती",
      farmHint: "फसल, ज़मीन और बुवाई के दिन बोलकर या लिखकर बताएँ।",
      promptEyebrow: "शुरू करने के लिए", hTry: "आज क्या पूछें?",
      quickSpray: "छिड़काव करूँ?", quickWater: "पानी दूँ?", quickFarm: "मेरी फसल सेट करें",
      sampleLabel: "या एक नमूना सवाल चुनें",
      ph: "यहाँ लिखिए…", inputLabel: "अपना सवाल लिखें", go: "पूछें",
      crop: "फसल", area: "ज़मीन", age: "बुवाई को",
      acre: "एकड़", days: "दिन", none: "अभी नहीं बताया",
      stageNames: ["बुवाई / अंकुरण", "शुरुआती बढ़त", "फूल / फलियाँ बनना", "पकना / कटाई"],
      stageTips: [
        "बीज और मिट्टी की नमी देखें; खेत में पानी जमा न होने दें।",
        "नई बढ़त और कीटों पर नज़र रखें; किसी भी सामग्री से पहले लेबल देखें।",
        "फूल और फलियों की स्थिति देखें; छिड़काव से पहले मौसम और लेबल जाँचें।",
        "पकने के लक्षण देखें; कटाई के समय के लिए स्थानीय कृषि सलाह लें।"
      ],
      stageToday: "बुवाई के {d} दिन बाद", stageProgress: "फसल की प्रगति",
      stageApproxNote: "दिनों के आधार पर अनुमान; किस्म और स्थान के अनुसार चरण बदल सकता है।",
      setupConfirm: "ठीक है — {details}। फसल का अनुमानित चरण: {stage}।",
      setupTip: "इस चरण के लिए सलाह: {tip}",
      setupSaved: "ठीक है, {details} की जानकारी सहेज ली।",
      setupNoAge: "बुवाई के दिन बताएँगे तो मैं फसल का चरण और उसकी सलाह दिखा पाऊँगा।",
      farmNeedCrop: "पहले फसल का नाम बताएँ। फसल के बिना ज़मीन या बुवाई के दिन सहेजे नहीं गए।",
      profileSaveFailed: "फसल की जानकारी इस सत्र में दिख रही है, लेकिन ब्राउज़र में सहेजी नहीं जा सकी।",
      invalidArea: "ज़मीन का क्षेत्रफल शून्य से अधिक होना चाहिए। कृपया एकड़ फिर से बताएँ।",
      setupSpeech: "ठीक है, {details} की जानकारी सहेज ली। अभी चरण {stage} है। {tip}",
      setupNoAgeSpeech: "ठीक है, {details} की जानकारी सहेज ली। बुवाई के दिन बताएँगे तो चरण और सलाह भी बता दूँगा।",
      notLiveWeather: "नमूना मौसम — लाइव सेवा अभी उपलब्ध नहीं है।",
      liveWeather: "ताज़ा मौसम · Open-Meteo", today: "आज शाम", tom: "कल सुबह",
      temp: "तापमान", rain: "बारिश", wind: "हवा",
      conditions: "बारिश {r}%, हवा {w} km/h, तापमान {t}°C।",
      weatherAnswer: "आज शाम: {t}°C, बारिश {r}%, हवा {w} km/h। कल सुबह: {tt}°C, बारिश {rr}%, हवा {ww} km/h।",
      weatherSpeech: "आज शाम तापमान {t} डिग्री सेल्सियस, बारिश {r} प्रतिशत और हवा {w} किलोमीटर प्रति घंटा रहेगी। कल सुबह तापमान {tt} डिग्री सेल्सियस, बारिश {rr} प्रतिशत और हवा {ww} किलोमीटर प्रति घंटा रहेगी।",
      context: "आपकी सहेजी खेती: {crop}{stage}।",
      contextStage: ", चरण {stage}",
      contextSpeech: "आपकी {crop} फसल{area}{age}{stage} में है।",
      contextArea: ", {area} एकड़",
      contextAge: ", {age} दिन पुरानी",
      conditionsSpeech: "बारिश {r} प्रतिशत, हवा {w} किलोमीटर प्रति घंटा और तापमान {t} डिग्री सेल्सियस है।",
      sprayNo: "नहीं — आज छिड़काव न करें।",
      sprayYes: "हाँ — पूर्वानुमान के अनुसार छिड़काव कर सकते हैं; यह गारंटी नहीं है।",
      sprayReason: "कारण: {reason}।",
      sprayRainRisk: "बारिश की संभावना {limit} प्रतिशत या उससे अधिक",
      sprayWindRisk: "हवा {limit} किलोमीटर प्रति घंटा या उससे तेज़",
      sprayHeatRisk: "तापमान {limit} डिग्री सेल्सियस या उससे अधिक",
      sprayClearReason: "बारिश, हवा और गर्मी इस ऐप की सावधानी सीमा के भीतर हैं",
      waterNo: "नहीं — आज पानी न दें; मिट्टी देखें और खेत में पानी जमा न होने दें।",
      waterYes: "हाँ — मिट्टी सूखी हो तो आज पानी दे सकते हैं।",
      sprayNoSpeech: "नहीं, आज छिड़काव न करें क्योंकि {reason}।",
      sprayYesSpeech: "हाँ, पूर्वानुमान में फिलहाल {reason}।",
      waterNoSpeech: "नहीं, आज पानी न दें; बारिश की संभावना अधिक है।",
      waterYesSpeech: "हाँ, मिट्टी सूखी हो तो आज पानी दे सकते हैं।",
      sampleMandi: "नमूना मंडी भाव · केवल डेमो, व्यापार के लिए नहीं",
      liveMandi: "Data.gov.in के ताज़ा मंडी भाव · साप्ताहिक रुझान उपलब्ध नहीं",
      mandiError: "मंडी की जानकारी अभी लोड नहीं हुई।",
      mandiAskCrop: "मंडी भाव के लिए पहले फसल बताएँ या अपनी खेती सेट करें।",
      mandiMissingCrop: "{crop} का भाव इस मंडी जानकारी में नहीं मिला। अपनी मंडी से ताज़ा भाव जाँचें।",
      mandiFetchError: "मंडी भाव अभी लोड नहीं हो सका। कृपया बाद में फिर कोशिश करें।",
      mandiRate: "{crop} का मंडी भाव: ₹{price} प्रति क्विंटल। {trend} स्रोत: {source}।",
      sampleWeeklyTrend: "नमूना साप्ताहिक रुझान: {trend} (केवल डेमो, वास्तविक मंडी डेटा नहीं)।",
      liveWeeklyTrend: "साप्ताहिक रुझान ताज़ा मंडी जानकारी में उपलब्ध नहीं।",
      mandiSampleSpeech: "{crop} का नमूना मंडी भाव {price} रुपये प्रति क्विंटल है। इस हफ्ते का नमूना रुझान {trend}। यह डेमो डेटा है, अपनी मंडी में आज का भाव जाँचें।",
      mandiLiveSpeech: "{crop} का ताज़ा रिपोर्ट किया गया भाव {price} रुपये प्रति क्विंटल है। लाइव feed में साप्ताहिक रुझान उपलब्ध नहीं है। अपनी मंडी में आज का भाव जाँचें।",
      trendUpSpeech: "{value} प्रतिशत बढ़ा",
      trendDownSpeech: "{value} प्रतिशत घटा",
      trendFlatSpeech: "लगभग स्थिर रहा",
      trendUnavailableSpeech: "साप्ताहिक रुझान उपलब्ध नहीं है",
      trendUnavailable: "साप्ताहिक रुझान उपलब्ध नहीं",
      unknownSpeech: "मुझे इसकी पक्की जानकारी नहीं है। कृपया कृषि विज्ञान केंद्र से पूछें।",
      sampleSource: "नमूना",
      liveSource: "Data.gov.in",
      wxLive: "लाइव मौसम · Open-Meteo से, बिना API key.",
      wxSample: "नमूना मौसम · यह ताज़ा पूर्वानुमान नहीं है।",
      safe: "हमेशा उत्पाद के लेबल का पालन करें। स्थानीय कृषि अधिकारी या कृषि विज्ञान केंद्र से सलाह लें। यहाँ सटीक मात्रा या ब्रांड नहीं बताए जाते।",
      again: "फिर से बोलिए।", nomic: "इस ब्राउज़र में माइक सपोर्ट नहीं है। नीचे लिखें या नमूना सवाल चुनें।",
      deny: "माइक की अनुमति नहीं मिली। ब्राउज़र सेटिंग में माइक चालू करें या नीचे लिखें।",
      nospeech: "कुछ सुनाई नहीं दिया। माइक के पास से फिर बोलें।",
      unsupportedSpeech: "आपके ब्राउज़र में बोलकर जवाब देना समर्थित नहीं है।",
      speechError: "आवाज़ में जवाब नहीं चल पाया। जवाब स्क्रीन पर उपलब्ध है।",
      unk: "मुझे इसकी पक्की जानकारी नहीं है, कृपया कृषि विज्ञान केंद्र (KVK) से पूछें।",
      ask: "पहले फसल का नाम बताएँ; ज़मीन और बुवाई के दिन बाद में जोड़ सकते हैं।",
      sourceFooter: "यह prototype है; नमूना मौसम/मंडी को साफ़ label किया गया है। खेती के निर्णय से पहले स्थानीय सलाह लें।",
      openNote: "Voice और wake word तभी काम करते हैं जब पेज खुला हो।",
      themeDay: "Day", themeNight: "Night", nightLabel: "डार्क मोड चालू करें", dayLabel: "लाइट मोड चालू करें"
    },
    mr: {
      brandSub: "तुमचा शेतीसोबती", greeting: "नमस्कार, शेतकरी",
      title: "शेतीच्या प्रश्नांची सोपी उत्तरे.", tag: "तुमचा प्रश्न विचारा, उपयोगी उत्तर मिळवा.",
      weatherEyebrow: "आज तुमच्या शेताजवळ", weatherTitle: "हवामानाची माहिती",
      mandiEyebrow: "बाजाराची झलक", mandiTitle: "बाजारभाव",
      voiceEyebrow: "तुमचा शेती साथी", voiceTitle: "शेती साथीला विचारा",
      voiceHint: "माइक दाबून तुमचा प्रश्न विचारा.",
      tap: "माइक दाबा आणि बोला", lis: "मी ऐकत आहे…",
      thk: "विचार करत आहे…", spk: "बोलत आहे…",
      handsfree: "Hey Kheti Saathi", handsfreeOn: "स्वयंचलित ऐकणे थांबवा",
      handsfreeNote: "वेक वर्ड फक्त हे पेज उघडे असेपर्यंत काम करतो.",
      wakeReady: "“Hey Kheti Saathi” म्हणा आणि तुमचा प्रश्न विचारा.",
      wakeHeard: "हो, सांगा. तुम्हाला काय विचारायचे आहे?",
      demo: "६० सेकंद डेमो", demoRunning: "डेमो सुरू आहे",
      demoWelcome: "६० सेकंदांचा डेमो सुरू. नमुना हवामान आणि बाजारभाव पाहा; कोणताही प्रश्न विचारा.",
      demoDone: "डेमो पूर्ण झाला. तुम्ही कधीही प्रश्न विचारू शकता.",
      demoOnly: "डेमोची वेळ संपली. नमुना किंवा तुमचा प्रश्न विचारा.",
      answerEyebrow: "तुमचे उत्तर", hAns: "उत्तर",
      empty: "उत्तर येथे दिसेल.", rep: "पुन्हा ऐका", stp: "थांबा",
      farmEyebrow: "तुमच्या शेताची माहिती", hFarm: "माझी शेती",
      farmHint: "पीक, क्षेत्रफळ आणि पेरणीचे दिवस बोलून किंवा लिहून सांगा.",
      promptEyebrow: "सुरुवात करण्यासाठी", hTry: "आज काय विचाराल?",
      quickSpray: "फवारणी करू?", quickWater: "पाणी देऊ?", quickFarm: "पिकाची माहिती भरा",
      sampleLabel: "किंवा नमुना प्रश्न निवडा",
      ph: "येथे लिहा…", inputLabel: "तुमचा प्रश्न लिहा", go: "विचारा",
      crop: "पीक", area: "जमीन", age: "पेरणीला",
      acre: "एकर", days: "दिवस", none: "अजून सांगितले नाही",
      stageNames: ["पेरणी / अंकुरण", "सुरुवातीची वाढ", "फुले / शेंगा येणे", "पक्वता / कापणी"],
      stageTips: [
        "बियाणे आणि जमिनीतील ओलावा पाहा; शेतात पाणी साचू देऊ नका.",
        "नवीन वाढ आणि किडींकडे लक्ष द्या; कोणतीही निविष्ठा वापरण्यापूर्वी लेबल वाचा.",
        "फुले आणि शेंगांची स्थिती पाहा; फवारणीपूर्वी हवामान व लेबल तपासा.",
        "पक्वतेची लक्षणे पाहा; कापणीच्या वेळेसाठी स्थानिक कृषी सल्ला घ्या."
      ],
      stageToday: "पेरणीनंतर {d} दिवस", stageProgress: "पिकाची वाढ",
      stageApproxNote: "दिवसांवर आधारित अंदाज; वाण आणि ठिकाणानुसार टप्पा बदलू शकतो.",
      setupConfirm: "ठीक आहे — {details}. पिकाचा अंदाजे टप्पा: {stage}.",
      setupTip: "या टप्प्यासाठी सूचना: {tip}",
      setupSaved: "ठीक आहे, {details} ची माहिती जतन केली.",
      setupNoAge: "पेरणीनंतरचे दिवस सांगितल्यास मी पिकाचा टप्पा आणि सूचना दाखवू शकतो.",
      farmNeedCrop: "पीक, क्षेत्रफळ आणि पेरणीचे दिवस सांगा. पीक नसताना माहिती जतन होणार नाही.",
      profileSaveFailed: "पिकाची माहिती या सत्रात दिसत आहे, पण ब्राउझरमध्ये जतन करता आली नाही.",
      invalidArea: "जमिनीचे क्षेत्रफळ शून्यापेक्षा जास्त असावे. कृपया एकर पुन्हा सांगा.",
      setupSpeech: "ठीक आहे, {details} ची माहिती जतन केली. सध्या टप्पा {stage} आहे. {tip}",
      setupNoAgeSpeech: "ठीक आहे, {details} ची माहिती जतन केली. पेरणीचे दिवस सांगितल्यास टप्पा आणि सूचना सांगेन.",
      notLiveWeather: "नमुना हवामान — थेट सेवा सध्या उपलब्ध नाही.",
      liveWeather: "थेट हवामान · ओपन मेटियो", today: "आज संध्याकाळी", tom: "उद्या सकाळी",
      temp: "तापमान", rain: "पाऊस", wind: "वारा",
      conditions: "पावसाची शक्यता {r}%, वारा {w} कि.मी./तास, तापमान {t}°C.",
      weatherAnswer: "आज संध्याकाळी: {t}°C, पाऊस {r}%, वारा {w} कि.मी./तास. उद्या सकाळी: {tt}°C, पाऊस {rr}%, वारा {ww} कि.मी./तास.",
      weatherSpeech: "आज संध्याकाळी तापमान {t} अंश सेल्सिअस, पावसाची शक्यता {r} टक्के आणि वारा ताशी {w} किलोमीटर असेल. उद्या सकाळी तापमान {tt} अंश सेल्सिअस, पाऊस {rr} टक्के आणि वारा ताशी {ww} किलोमीटर असेल.",
      context: "तुमची जतन केलेली शेती: {crop}{stage}.",
      contextStage: ", टप्पा {stage}",
      contextSpeech: "तुमचे {crop} पीक{area}{age}{stage} आहे.",
      contextArea: ", {area} एकर",
      contextAge: ", {age} दिवसांचे",
      conditionsSpeech: "पावसाची शक्यता {r} टक्के, वारा ताशी {w} किलोमीटर आणि तापमान {t} अंश सेल्सिअस आहे.",
      sprayNo: "नाही — आज फवारणी करू नका.",
      sprayYes: "हो — अंदाजानुसार फवारणी करू शकता; ही हमी नाही.",
      sprayReason: "कारण: {reason}.",
      sprayRainRisk: "पावसाची शक्यता {limit} टक्के किंवा अधिक",
      sprayWindRisk: "वारा ताशी {limit} किलोमीटर किंवा अधिक",
      sprayHeatRisk: "तापमान {limit} अंश सेल्सिअस किंवा अधिक",
      sprayClearReason: "पाऊस, वारा आणि उष्णता यांची पातळी कमी आहे",
      waterNo: "नाही — आज पाणी देऊ नका; माती पाहा आणि शेतात पाणी साचू देऊ नका.",
      waterYes: "हो — माती कोरडी असल्यास आज पाणी देऊ शकता.",
      sprayNoSpeech: "नाही, आज फवारणी करू नका कारण {reason}.",
      sprayYesSpeech: "हो, अंदाजानुसार सध्या {reason}.",
      waterNoSpeech: "नाही, आज पाणी देऊ नका; पावसाची शक्यता जास्त आहे.",
      waterYesSpeech: "हो, माती कोरडी असल्यास आज पाणी देऊ शकता.",
      sampleMandi: "नमुना बाजारभाव · फक्त डेमोसाठी, व्यापारासाठी नाही",
      liveMandi: "शासकीय बाजारमाहितीतील ताजे दर · साप्ताहिक कल उपलब्ध नाही",
      mandiError: "बाजारभावाची माहिती सध्या लोड झाली नाही.",
      mandiAskCrop: "बाजारभावासाठी आधी पीक सांगा किंवा तुमची शेती सेट करा.",
      mandiMissingCrop: "{cropGenitive} भाव या बाजार माहितीत मिळाला नाही. बाजार समितीकडून ताजा भाव तपासा.",
      mandiFetchError: "बाजारभाव सध्या मिळू शकला नाही. कृपया नंतर पुन्हा प्रयत्न करा.",
      mandiRate: "{cropGenitive} बाजारभाव: ₹{price} प्रति क्विंटल. {trend} माहितीचा स्रोत: {source}.",
      sampleWeeklyTrend: "नमुना साप्ताहिक कल: {trend} (फक्त डेमो, प्रत्यक्ष बाजारभाव नाही).",
      liveWeeklyTrend: "साप्ताहिक कल ताज्या बाजार माहितीत उपलब्ध नाही.",
      mandiSampleSpeech: "{cropGenitive} नमुना बाजारभाव {price} रुपये प्रति क्विंटल आहे. या आठवड्यातील नमुना कल {trend}. हा डेमो आहे; आजचा भाव बाजार समितीकडून तपासा.",
      mandiLiveSpeech: "{cropGenitive} ताजा नोंदवलेला भाव {price} रुपये प्रति क्विंटल आहे. थेट माहितीत साप्ताहिक कल उपलब्ध नाही. आजचा भाव बाजार समितीकडून तपासा.",
      trendUpSpeech: "{value} टक्क्यांनी वाढला",
      trendDownSpeech: "{value} टक्क्यांनी घसरला",
      trendFlatSpeech: "जवळपास स्थिर राहिला",
      trendUnavailableSpeech: "साप्ताहिक कल उपलब्ध नाही",
      trendUnavailable: "साप्ताहिक कल उपलब्ध नाही",
      unknownSpeech: "मला याची खात्रीशीर माहिती नाही. कृपया कृषी विज्ञान केंद्राला विचारा.",
      sampleSource: "नमुना",
      liveSource: "शासकीय बाजारमाहिती",
      wxLive: "थेट हवामान · ओपन मेटियोकडून; विशेष संकेतशब्दाची गरज नाही.",
      wxSample: "नमुना हवामान · हा थेट अंदाज नाही.",
      safe: "खताच्या पिशवीवरील सूचना वाचा. हातमोजे व मास्क वापरा आणि सुरक्षितपणे हाताळा. स्थानिक कृषी अधिकारी किंवा कृषी विज्ञान केंद्राचा सल्ला घ्या; नेमकी मात्रा किंवा ब्रँड सांगितले जात नाहीत.",
      again: "पुन्हा बोला.", nomic: "या ब्राउझरमध्ये माइकची सुविधा नाही. खाली लिहा किंवा नमुना प्रश्न निवडा.",
      deny: "माइकची परवानगी मिळाली नाही. ब्राउझर सेटिंगमध्ये माइक सुरू करा किंवा खाली लिहा.",
      nospeech: "काही ऐकू आले नाही. माइकजवळून पुन्हा बोला.",
      unsupportedSpeech: "या ब्राउझरमध्ये बोलून उत्तर देण्याची सुविधा नाही.",
      speechError: "आवाजातील उत्तर सुरू होऊ शकले नाही. उत्तर स्क्रीनवर उपलब्ध आहे.",
      mrVoiceUnavailable: "या उपकरणावर मराठी आवाज उपलब्ध नाही. उत्तर स्क्रीनवर वाचा.",
      unk: "मला याची खात्रीशीर माहिती नाही. कृपया कृषी विज्ञान केंद्राला विचारा.",
      ask: "पीक, क्षेत्रफळ आणि पेरणीचे दिवस सांगा; पीक नसताना माहिती जतन होणार नाही.",
      sourceFooter: "ही नमुना सेवा आहे; नमुना हवामान आणि बाजारभाव स्पष्टपणे दाखवले आहेत. शेतीचा निर्णय घेण्यापूर्वी स्थानिक सल्ला घ्या.",
      openNote: "आवाजातील प्रश्न आणि जागृत शब्द हे पेज उघडे असेपर्यंतच काम करतात.",
      footerMark: "भारतीय शेतीसाठी बनवले",
      themeDay: "दिवस", themeNight: "रात्र", nightLabel: "रात्रीची रंगसंगती सुरू करा", dayLabel: "दिवसाची रंगसंगती सुरू करा"
    }
  };

  var CROPS = {
    soybean: { keys: ["soybean", "soyabean", "सोयाबीन"], names: ["Soybean", "सोयाबीन", "सोयाबीन"] },
    cotton: { keys: ["cotton", "kapas", "कपास", "कापूस"], names: ["Cotton", "कपास", "कापूस"] },
    wheat: { keys: ["wheat", "gehu", "गेहूं", "गहू"], names: ["Wheat", "गेहूं", "गहू"] },
    tur: { keys: ["tur", "toor", "arhar", "तूर", "अरहर"], names: ["Tur", "तूर", "तूर"] },
    onion: { keys: ["onion", "pyaz", "प्याज", "कांदा"], names: ["Onion", "प्याज", "कांदा"] }
  };
  var LANG_INDEX = { hi: 1, mr: 2 };
  var GUIDE = {
    urea: {
      keys: ["urea", "यूरिया", "युरिया"],
      text: {
        hn: "Urea nitrogen deta hai jo patton ki hari badhat mein madad karta hai. Label padhein; mask aur dastane pehenkar dhool aur tez hawa se bachte hue sambhalein, aur bachchon se door rakhein.",
        hi: "यूरिया में नाइट्रोजन होता है, जो पत्तों की हरी बढ़त में मदद करता है। लेबल पढ़ें; मास्क और दस्ताने पहनकर धूल और तेज़ हवा से बचते हुए संभालें और बच्चों से दूर रखें।",
        mr: "युरियामध्ये नायट्रोजन असतो, जो पानांच्या हिरव्या वाढीस मदत करतो. लेबल वाचा; मास्क व हातमोजे वापरून धूळ आणि जोराच्या वाऱ्यापासून बचाव करा व मुलांपासून दूर ठेवा."
      }
    },
    dap: {
      keys: ["dap", "डीएपी", "डी ए पी"],
      text: {
        hn: "DAP nitrogen aur phosphorus deta hai jo jadon ki shuruaati badhat mein madad karte hain. Label padhein; mask aur dastane pehenkar tez hawa se bachte hue surakshit jagah sambhalein, aankhon se door rakhein aur baad mein haath dhoyein.",
        hi: "DAP नाइट्रोजन और फॉस्फोरस देता है, जो जड़ों की शुरुआती बढ़त में मदद करते हैं। लेबल पढ़ें; मास्क और दस्ताने पहनकर तेज़ हवा से बचते हुए सुरक्षित जगह संभालें, आँखों से दूर रखें और बाद में हाथ धोएँ।",
        mr: "डीएपीमधून नायट्रोजन व स्फुरद मिळते, जे मुळांच्या सुरुवातीच्या वाढीस मदत करतात. लेबल वाचा; मास्क व हातमोजे वापरून जोराच्या वाऱ्यापासून दूर सुरक्षित ठिकाणी हाताळा, डोळ्यांपासून दूर ठेवा आणि नंतर हात धुवा."
      }
    },
    potash: {
      keys: ["potash", "mop", "पोटाश", "पोटॅश"],
      text: {
        hn: "Potash potassium deta hai jo fasal ki majbooti mein madad karta hai. Label padhein; mask aur dastane pehenkar tez hawa se bachte hue sambhalein, nami se door surakshit rakhein aur baad mein haath dhoyein.",
        hi: "पोटाश से पोटैशियम मिलता है, जो फसल की मज़बूती में मदद करता है। लेबल पढ़ें; मास्क और दस्ताने पहनकर तेज़ हवा से बचते हुए संभालें, नमी से दूर सुरक्षित रखें और बाद में हाथ धोएँ।",
        mr: "पोटॅशमधून पोटॅशियम मिळते, जे पिकाच्या मजबुतीस मदत करते. लेबल वाचा; मास्क व हातमोजे वापरून जोराच्या वाऱ्यापासून दूर हाताळा, ओलाव्यापासून दूर सुरक्षित ठेवा आणि नंतर हात धुवा."
      }
    },
    ssp: {
      keys: ["ssp", "एसएसपी"],
      text: {
        hn: "SSP phosphorus aur sulphur deta hai jo jadon aur telhan fasalon mein madad karte hain. Label padhein; mask aur dastane pehenkar tez hawa se bachte hue sambhalein, bachchon se door surakshit rakhein aur baad mein haath dhoyein.",
        hi: "SSP में फॉस्फोरस और सल्फर होते हैं, जो जड़ों और तिलहन फसलों में मदद करते हैं। लेबल पढ़ें; मास्क और दस्ताने पहनकर तेज़ हवा से बचते हुए संभालें, बच्चों से दूर सुरक्षित रखें और बाद में हाथ धोएँ।",
        mr: "एसएसपीमधून स्फुरद व गंधक मिळते, जे मुळे आणि तेलबिया पिकांना मदत करतात. लेबल वाचा; मास्क व हातमोजे वापरून जोराच्या वाऱ्यापासून दूर हाताळा, मुलांपासून दूर सुरक्षित ठेवा आणि नंतर हात धुवा."
      }
    }
  };
  var SPRAY_LIMITS = { rainPercent: 50, windKmh: 15, temperatureC: 35 };
  var SAMPLE_WEATHER = {
    live: false, source: "sample",
    today: { e: "🌧️", temp: 31, rain: 70, wind: 12 },
    tom: { e: "☀️", temp: 27, rain: 10, wind: 6 }
  };
  var SAMPLE_MANDI = {
    source: "sample", market: "Indicative demo rates",
    rates: [
      { crop: "Soybean", price: 4650, unit: "₹/quintal", trend: "↑ 1.8%" },
      { crop: "Wheat", price: 2425, unit: "₹/quintal", trend: "→ 0.4%" },
      { crop: "Cotton", price: 7120, unit: "₹/quintal", trend: "↓ 0.7%" }
    ]
  };
  var SAMPLES = {
    hn: [
      "Meri kheti ki jaankari jodni hai",
      "Aaj fawarni karun ya nahi?", "Aaj paani doon?",
      "DAP kis liye daalte hain?", "Urea kya hai?"
    ],
    hi: [
      "मेरी खेती की जानकारी जोड़नी है",
      "आज छिड़काव करूँ या नहीं?", "आज पानी दूँ?",
      "DAP किस लिए डालते हैं?", "यूरिया क्या है?"
    ],
    mr: [
      "माझ्या शेतीची माहिती नोंदवायची आहे",
      "आज फवारणी करू का?", "आज पाणी देऊ का?",
      "DAP कशासाठी वापरतात?", "युरिया म्हणजे काय?"
    ]
  };

  var lang = "hi";
  var state = "idle";
  var profile = null;
  var lastQuery = "";
  var lastText = "";
  var lastSpeech = "";
  var answerSequence = 0;
  var speechSequence = 0;
  var currentUtterance = null;
  var speechWatchdogTimer = null;
  var rec = null;
  var wakeRec = null;
  var handsfreeActive = false;
  var wakeRestartTimer = null;
  var demoTimer = null;
  var demoEndsAt = 0;
  var demoProfile = null;
  var demoStepTimers = [];
  var weather = SAMPLE_WEATHER;
  var mandi = SAMPLE_MANDI;
  var actualWeather = null;
  var actualMandi = null;
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  var $ = function (id) { return document.getElementById(id); };

  try {
    var saved = localStorage.getItem("ks_profile");
    if (saved) {
      var parsed = JSON.parse(saved);
      if (parsed && typeof parsed.crop === "string" && parsed.crop.trim().length > 0 && parsed.crop.length <= 60) {
        var savedAcres = parsed.acres == null ? null : Number(parsed.acres);
        var savedDays = parsed.days == null ? null : Number(parsed.days);
        profile = {
          crop: CROPS[parsed.crop] ? parsed.crop : parsed.crop.trim(),
          acres: Number.isFinite(savedAcres) && savedAcres > 0 ? savedAcres : null,
          days: Number.isInteger(savedDays) && savedDays >= 0 ? savedDays : null
        };
      }
    }
  } catch (error) {
    profile = null;
  }

  function tr(key) { return UI[lang][key]; }
  function cropName(crop) {
    return CROPS[crop] ? CROPS[crop].names[LANG_INDEX[lang]] : String(crop || "");
  }
  function saveProfile() {
    try {
      localStorage.setItem("ks_profile", JSON.stringify(profile));
      return true;
    } catch (error) {
      console.error("Could not save farm details:", error);
      return false;
    }
  }
  function setStatus(next, override, isError) {
    state = next;
    var mic = $("mic");
    mic.className = "mic-button" + (next === "idle" ? "" : " " + next);
    mic.setAttribute("aria-label", next === "listening" ? tr("lis") : tr("tap"));
    var status = override || (next === "idle" && handsfreeActive ? tr("wakeReady") : tr(next === "idle" ? "tap" : next === "listening" ? "lis" : next === "processing" ? "thk" : "spk"));
    $("status").textContent = status;
    $("status").classList.toggle("status-error", Boolean(isError));
    $("mic").querySelector(".mic-glyph").textContent = next === "listening" ? "👂" : next === "processing" ? "⏳" : next === "speaking" ? "🔊" : "🎙️";
    $("stop").disabled = next !== "speaking" && next !== "listening";
  }

  function renderTheme() {
    var selected = null;
    try { selected = localStorage.getItem("ks_theme"); } catch (error) { selected = null; }
    if (selected === "dark" || selected === "light") document.documentElement.dataset.theme = selected;
    var dark = document.documentElement.dataset.theme === "dark" ||
      (!document.documentElement.dataset.theme && window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches);
    $("themeIcon").textContent = dark ? "☀" : "☾";
    $("themeLabel").textContent = dark ? tr("themeDay") : tr("themeNight");
    $("themeToggle").setAttribute("aria-label", dark ? tr("dayLabel") : tr("nightLabel"));
  }

  function renderStatic() {
    var ui = UI[lang];
    document.documentElement.lang = lang === "mr" ? "mr" : lang === "hi" ? "hi" : "en";
    document.title = lang === "mr" ? "Kheti Saathi — शेतीचा सोबती" : "Kheti Saathi — Your farming companion";
    document.querySelector(".langs").setAttribute("aria-label", lang === "mr" ? "भाषा" : "Language");
    $("brandLink").setAttribute("aria-label", lang === "mr" ? "शेतीसोबतीचे मुख्यपृष्ठ" : "Kheti Saathi home");
    $("snapshotGrid").setAttribute("aria-label", lang === "mr" ? "स्थानिक शेतीमाहिती" : "Local updates");
    $("brandSub").textContent = ui.brandSub;
    $("greeting").textContent = ui.greeting;
    $("pageTitle").textContent = ui.title;
    $("tag").textContent = ui.tag;
    $("weatherEyebrow").textContent = ui.weatherEyebrow;
    $("weatherTitle").textContent = ui.weatherTitle;
    $("mandiEyebrow").textContent = ui.mandiEyebrow;
    $("mandiTitle").textContent = ui.mandiTitle;
    $("voiceEyebrow").textContent = ui.voiceEyebrow;
    $("voiceTitle").textContent = ui.voiceTitle;
    $("voiceHint").textContent = ui.voiceHint;
    $("handsfree").textContent = handsfreeActive ? ui.handsfreeOn : ui.handsfree;
    $("handsfree").setAttribute("aria-pressed", String(handsfreeActive));
    $("handsfreeNote").textContent = ui.handsfreeNote;
    $("demo").textContent = demoTimer ? ui.demoRunning : ui.demo;
    $("answerEyebrow").textContent = ui.answerEyebrow;
    $("hAns").textContent = ui.hAns;
    $("answer").dataset.empty = ui.empty;
    $("replay").textContent = ui.rep;
    $("stop").textContent = ui.stp;
    $("farmEyebrow").textContent = ui.farmEyebrow;
    $("hFarm").textContent = ui.hFarm;
    $("farmHint").textContent = ui.farmHint;
    $("promptEyebrow").textContent = ui.promptEyebrow;
    $("hTry").textContent = ui.hTry;
    $("sampleLabel").textContent = ui.sampleLabel;
    $("t").placeholder = ui.ph;
    $("inputLabel").textContent = ui.inputLabel;
    $("go").textContent = ui.go;
    $("foot").textContent = ui.sourceFooter;
    $("globalSafety").textContent = ui.safe;
    $("openNote").textContent = ui.openNote;
    $("footerMarkText").textContent = ui.footerMark || "Made for Indian farms";
    renderTheme();
    renderProfile();
    renderQuickActions();
    renderSamples();
    renderWeatherSnapshot();
    renderMandiSnapshot();
    setStatus(state);
  }

  function renderProfile() {
    var container = $("prof");
    container.textContent = "";
    var values = [
      [tr("crop"), profile ? cropName(profile.crop) : tr("none")],
      [tr("area"), profile && profile.acres ? formatNumber(profile.acres) + " " + tr("acre") : tr("none")],
      [tr("age"), profile && Number.isFinite(profile.days) ? formatNumber(profile.days) + " " + tr("days") : tr("none")]
    ];
    values.forEach(function (value) {
      var item = document.createElement("div");
      var label = document.createElement("b");
      var text = document.createElement("span");
      label.textContent = value[0];
      text.textContent = value[1];
      item.appendChild(label);
      item.appendChild(text);
      container.appendChild(item);
    });
    $("farmHint").textContent = profile && Number.isFinite(profile.days)
      ? tr("stageApproxNote")
      : tr("farmHint");
    renderCropStage();
  }

  function cropStageIndex(days) {
    if (days < 15) return 0;
    if (days < 45) return 1;
    if (days < 80) return 2;
    return 3;
  }

  function renderCropStage() {
    var panel = $("cropStage");
    panel.hidden = !profile || !Number.isFinite(profile.days);
    if (panel.hidden) return;
    var day = Math.max(0, profile.days);
    var names = tr("stageNames");
    var tips = tr("stageTips");
    var stage = cropStageIndex(day);
    var position = Math.min(100, Math.max(2, day / 120 * 100));
    $("stageName").textContent = tr("stageProgress") + ": " + names[stage];
    $("stageAge").textContent = tr("stageToday").replace("{d}", formatNumber(day));
    $("stageFill").style.width = position + "%";
    $("stageMarker").style.left = position + "%";
    $("stageTrack").setAttribute("aria-label", names[stage] + ", " + formatNumber(day) + " " + tr("days"));
    var labels = $("stageLabels");
    labels.textContent = "";
    names.forEach(function (name, index) {
      var item = document.createElement("span");
      item.textContent = name;
      if (index === stage) item.className = "current";
      labels.appendChild(item);
    });
    $("stageTip").textContent = tips[stage];
  }

  function renderQuickActions() {
    var actions = [
      { label: tr("quickSpray"), prompt: SAMPLES[lang][1] },
      { label: tr("quickWater"), prompt: SAMPLES[lang][2] },
      { label: tr("quickFarm"), prompt: SAMPLES[lang][0] }
    ];
    var container = $("quickActions");
    container.textContent = "";
    actions.forEach(function (action) {
      var button = document.createElement("button");
      var label = document.createElement("strong");
      button.type = "button";
      button.className = "quick-action";
      button.setAttribute("aria-label", action.label);
      label.textContent = action.label;
      button.appendChild(label);
      button.addEventListener("click", function () { handle(action.prompt); });
      container.appendChild(button);
    });
  }

  function renderSamples() {
    var container = $("chips");
    container.textContent = "";
    SAMPLES[lang].forEach(function (sample) {
      var button = document.createElement("button");
      button.type = "button";
      button.className = "chip";
      button.textContent = sample;
      button.addEventListener("click", function () { handle(sample); });
      container.appendChild(button);
    });
  }

  function renderWeatherSnapshot() {
    var container = $("weatherSnapshot");
    container.textContent = "";
    var windUnit = lang === "mr" ? "कि.मी./तास" : "km/h";
    [
      { key: "today", value: weather.today },
      { key: "tom", value: weather.tom }
    ].forEach(function (row) {
      var item = document.createElement("div");
      var heading = document.createElement("strong");
      var details = document.createElement("span");
      item.className = "weather-item";
      heading.textContent = tr(row.key);
      details.textContent = row.value.e + " " + formatNumber(row.value.temp) + "°C · " + tr("rain") + " " + formatNumber(row.value.rain) + "% · " + tr("wind") + " " + formatNumber(row.value.wind) + " " + windUnit;
      item.appendChild(heading);
      item.appendChild(details);
      container.appendChild(item);
    });
    $("weatherSource").textContent = weather.live ? tr("liveWeather") : tr("notLiveWeather");
  }

  function renderMandiSnapshot() {
    var container = $("mandiSnapshot");
    container.textContent = "";
    (mandi.rates || []).forEach(function (rate) {
      var row = document.createElement("div");
      var crop = document.createElement("strong");
      var price = document.createElement("span");
      var trend = document.createElement("span");
      row.className = "mandi-row";
      var cropKey = localizedCropKey(rate.crop);
      crop.textContent = cropKey ? cropName(cropKey) : rate.crop;
      price.className = "mandi-price";
      price.textContent = "₹" + formatNumber(rate.price);
      trend.className = "mandi-trend";
      trend.textContent = formatTrend(rate.trend);
      row.appendChild(crop);
      row.appendChild(price);
      row.appendChild(trend);
      container.appendChild(row);
    });
    $("mandiSource").textContent = mandi.source === "sample" ? tr("sampleMandi") : tr("liveMandi");
  }

  function has(query, keys) {
    return keys.some(function (key) { return query.indexOf(key) > -1; });
  }

  function hasCrop(query, keys) {
    return keys.some(function (key) {
      if (/^[a-z ]+$/.test(key)) {
        var escaped = key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        return new RegExp("\\b" + escaped + "\\b").test(query);
      }
      return query.indexOf(key) > -1;
    });
  }

  function format(template, values) {
    return template.replace(/\{(\w+)\}/g, function (match, key) {
      return Object.prototype.hasOwnProperty.call(values, key) ? values[key] : match;
    });
  }

  function formatNumber(value) {
    var locale = lang === "mr" ? "mr-IN" : lang === "hi" ? "hi-IN" : "en-IN";
    return new Intl.NumberFormat(locale, { maximumFractionDigits: 2 }).format(Number(value));
  }

  function formatTrend(value) {
    var trend = String(value || "").trim();
    if (!trend || /unavailable/i.test(trend)) return tr("trendUnavailable");
    return trend.replace(/\d+(?:\.\d+)?/g, function (number) {
      return formatNumber(number);
    });
  }

  function farmContext() {
    if (!profile) return "";
    var details = [cropName(profile.crop)];
    if (profile.acres) details.push(formatNumber(profile.acres) + " " + tr("acre"));
    if (Number.isFinite(profile.days)) details.push(formatNumber(profile.days) + " " + tr("days"));
    var stage = Number.isFinite(profile.days)
      ? format(tr("contextStage"), { stage: tr("stageNames")[cropStageIndex(profile.days)] })
      : "";
    return format(tr("context"), { crop: details.join(", "), stage: stage });
  }

  function farmContextSpeech() {
    if (!profile) return "";
    var area = profile.acres ? format(tr("contextArea"), { area: formatNumber(profile.acres) }) : "";
    var age = Number.isFinite(profile.days) ? format(tr("contextAge"), { age: formatNumber(profile.days) }) : "";
    var stage = Number.isFinite(profile.days)
      ? format(tr("contextStage"), { stage: tr("stageNames")[cropStageIndex(profile.days)] })
      : "";
    return format(tr("contextSpeech"), {
      crop: cropName(profile.crop), area: area, age: age, stage: stage
    });
  }

  function naturalSpeech(value) {
    var speech = String(value || "")
      .replace(/कि\.मी\.\/तास/g, "किलोमीटर प्रति तास")
      .replace(/km\/h/gi, lang === "mr" ? "किलोमीटर प्रति तास" : lang === "hi" ? "किलोमीटर प्रति घंटा" : "kilometer prati ghanta")
      .replace(/Open-Meteo/gi, lang === "mr" ? "ओपन मेटियो" : "ओपन मेटियो")
      .replace(/\bDAP\b/gi, lang === "mr" ? "डी ए पी" : lang === "hi" ? "डी ए पी" : "डी ए पी")
      .replace(/\bSSP\b/gi, lang === "mr" ? "एस एस पी" : lang === "hi" ? "एस एस पी" : "एस एस पी")
      .replace(/\bMOP\b/gi, lang === "mr" ? "एम ओ पी" : lang === "hi" ? "एम ओ पी" : "एम ओ पी")
      .replace(/\bUrea\b/gi, lang === "mr" ? "युरिया" : lang === "hi" ? "यूरिया" : "यूरिया")
      .replace(/\bPotash\b/gi, lang === "mr" ? "पोटॅश" : lang === "hi" ? "पोटाश" : "potash")
      .replace(/[₹%°↑↓→·•—–()[\]{}]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
    return speech;
  }

  function normalizeDigits(value) {
    return String(value || "").replace(/[०-९]/g, function (digit) {
      return String("०१२३४५६७८९".indexOf(digit));
    });
  }

  function extractCustomCrop(query) {
    var value = normalizeDigits(query).toLowerCase()
      .replace(/\d+(?:\.\d+)?\s*(?:acres?|एकड़|एकर(?:ात)?|एकड)(?:\s*(?:में|मध्ये|मधे))?/g, " ")
      .replace(/\d+\s*(?:days?|din|दिन|दिवस)(?:ांपूर्वी|पूर्वी|आधी|पहले|पहिले|ago|pehle)?/g, " ");
    var stopWords = [
      "i", "we", "my", "our", "farm", "field", "crop", "grow", "grows", "growing", "cultivate",
      "cultivates", "cultivating", "plant", "planted", "sowed", "sow", "sowing", "since", "ago",
      "acre", "acres", "day", "days", "in", "on", "what", "is", "the", "for", "of", "please",
      "tell", "give", "me", "batao", "bataye", "batayiye", "mandi", "market", "rate", "rates", "price", "prices", "bhav", "bhaav",
      "today", "crop", "बाजार", "बाज़ार", "बाजारात", "मंडी", "मंडीत", "भाव", "दर", "किंमत",
      "किती", "कितना", "क्या", "का", "के", "की", "किस", "बताएं", "बताइए", "बताओ", "सांगा", "सांगावे", "आज",
      "मैं", "हम", "मेरा", "मेरी", "मेरे", "खेत", "खेती", "फसल", "उगाता", "उगाती", "उगाते",
      "करता", "करती", "करते", "हूँ", "हूं", "है", "हैं", "बोया", "बोई", "बोये", "बोता", "बोती", "बोते", "बुवाई",
      "पहले", "में", "पर", "दिन", "एकड़", "लगाई", "लगाया", "लगाते",
      "मी", "आम्ही", "माझे", "माझी", "माझ्या", "माझा", "शेत", "शेती", "पीक", "घेतो", "घेते",
      "घेतात", "उगवतो", "उगवते", "लावतो", "लावते", "लावले", "लागवड", "पेरले", "पेरलं", "पेरली",
      "पेरला", "पेरतो", "पेरते", "पेरत",
      "केले", "केली", "आहे", "आहेत", "झाले", "झालेत", "दिवस", "पूर्वी", "आधी", "एकर", "मध्ये",
      "नंतर", "माहिती", "नोंदवायची", "नोंद", "सांगा", "सांग", "करू", "काय", "का", "ची", "चा", "चे",
      "आजचा", "आजची", "आजचे", "लावला", "लावली", "लावलं", "शेतात", "शेतामध्ये"
    ];
    var words = value.split(/[\s,।.!?;:]+/).map(function (word) {
      return word.replace(/^[,।.!?;:]+|[,।.!?;:]+$/g, "").replace(/(?:ाचा|ाची|ाचे|चा|ची|चे|च्या)$/g, "");
    }).filter(function (word) {
      return word && stopWords.indexOf(word) === -1;
    });
    if (!words.length || words.length > 4) return "";
    var crop = words.join(" ").trim();
    return crop.length <= 60 ? crop.replace(/\b[a-z]/g, function (letter) { return letter.toUpperCase(); }) : "";
  }

  function detectIntent(raw) {
    var query = " " + normalizeDigits(raw.toLowerCase()) + " ";
    var crop = null;
    Object.keys(CROPS).some(function (key) {
      if (hasCrop(query, CROPS[key].keys)) { crop = key; return true; }
      return false;
    });
    var area = query.match(/(\d+(?:\.\d+)?)\s*(acre|एकड़|एकर|एकड)/);
    var days = query.match(/(\d+)\s*(?:days?|din|दिन|दिवस)/);
    var acres = area ? parseFloat(area[1]) : null;
    if (area && !(acres > 0)) return { type: "invalidArea" };
    var setupCue = has(query, [
      "ugata", "ugaata", "ugate", "ugati", "i grow", "we grow", "i farm", "i cultivate", "we cultivate",
      "i plant", "we plant", "planted", "sowed", "sowing", "उगाता", "उगाती", "उगाते",
      "घेतो", "घेते", "लावतो", "लावते", "लावला", "लावली", "लावले", "लावलं", "पिकवतो", "पिकवते",
      "लागवड", "पेरले", "पेरलं", "पेरली", "पेरला", "पेरतो", "पेरते", "पेरत",
      "खेती करता", "खेती करती", "लगाया", "लगाती", "बोया", "बोता", "बोती", "बोते",
      "my farm", "my crop", "mera khet", "meri kheti", "meri fasal", "मेरा खेत", "मेरी खेती",
      "मेरी फसल", "माझे शेत", "माझी शेती", "माझे पीक", "माझ्या शेतीची माहिती",
      "माझी शेती नोंद", "माझ्या शेताची माहिती", "माहिती नोंदवायची"
    ]);
    if (crop && (area || days || setupCue)) {
      return { type: "setup", crop: crop, acres: acres, days: days ? parseInt(days[1], 10) : null };
    }
    var guideKey = Object.keys(GUIDE).find(function (key) { return has(query, GUIDE[key].keys); });
    if (guideKey) return { type: "guide", item: guideKey };
    if (has(query, [
      "chemical", "pesticide", "fungicide", "insecticide", "herbicide", "weedkiller", "medicine",
      "fertilizer", "input", "कीटनाशक", "रसायन", "दवा", "औषध", "खाद", "खत", "निविष्ट"
    ])) return { type: "unknown" };
    var spray = has(query, ["fawarni", "fawara", "फवारणी", "फवारा", "फवारावे", "फवारायचे", "फव्वारा", "spray", "स्प्रे", "छिड़काव", "chhidkav"]);
    var water = has(query, ["paani", "pani", "पानी", "पाणी", "पाणी द्यावे", "water", "irrigat", "sinchai", "सिंचाई", "सिंचन"]);
    if (spray) return { type: "spray", crop: crop };
    if (water) return { type: "water", crop: crop };
    var asksPrice = has(query, ["rate", "price", "bhav", "bhaav", "भाव", "दर", "कीमत", "किंमत"]);
    var asksMandi = has(query, ["mandi", "मंडी", "market", "बाजार", "बाज़ार", "बाजारभाव"]);
    var askedCrop = asksMandi || asksPrice ? extractCustomCrop(query) : "";
    if (asksMandi || ((crop || profile || askedCrop) && asksPrice)) {
      return { type: "mandi", crop: crop || askedCrop || null };
    }
    if (has(query, ["weather", "mausam", "मौसम", "हवामान", "हवामानाचा", "forecast", "rain", "baarish", "barish", "बारिश", "पाऊस", "पावसाची", "temperature", "तापमान", "wind", "hawa", "हवा", "वारा", "वाऱ्याचा"])) {
      return { type: "weather" };
    }
    if (setupCue || (area && days)) {
      var customCrop = extractCustomCrop(query);
      if (customCrop) {
        return { type: "setup", crop: customCrop, acres: acres, days: days ? parseInt(days[1], 10) : null };
      }
    }
    var dayUpdateCue = has(query, [
      "ho gaye", "ho gaye hain", "hue", "ho chuke", "din beet", "days since sowing",
      "दिन हो गए", "दिन हुए", "दिवस झाले", "दिवस झालेत"
    ]);
    if (profile && !crop && (area || (days && dayUpdateCue))) {
      return {
        type: "profileUpdate",
        acres: area ? acres : undefined,
        days: days && (area || dayUpdateCue) ? parseInt(days[1], 10) : undefined
      };
    }
    if ((!profile && !crop && (area || days)) || (!crop && setupCue)) return { type: "farmNeedCrop" };
    return { type: "unknown" };
  }

  function mandiCropName(rate) {
    return String(rate.crop || "").trim().toLowerCase();
  }

  function localizedCropKey(value) {
    var name = String(value || "").trim().toLowerCase();
    return Object.keys(CROPS).find(function (key) {
      return CROPS[key].names.concat(CROPS[key].keys).some(function (alias) {
        var normalized = alias.toLowerCase();
        return name === normalized || name.indexOf(normalized) > -1;
      });
    }) || null;
  }

  function localizedCropGenitive(crop) {
    var forms = {
      soybean: "सोयाबीनचा",
      cotton: "कापसाचा",
      wheat: "गव्हाचा",
      tur: "तुरीचा",
      onion: "कांद्याचा"
    };
    return lang === "mr" ? (forms[crop] || cropName(crop) + " पिकाचा") : cropName(crop);
  }

  async function answerMandi(cropKey) {
    var demoCrop = demoTimer ? localizedCropKey(SAMPLE_MANDI.rates[0].crop) : null;
    var crop = cropKey || (profile && profile.crop) || demoCrop;
    if (!crop) return { text: tr("mandiAskCrop"), safe: true };
    var cropLabel = cropName(crop);
    var cropInfo = CROPS[crop] || null;
    var response;
    try {
      var data;
      if (demoTimer) {
        data = SAMPLE_MANDI;
      } else {
        response = await fetch("/api/mandi?crop=" + encodeURIComponent(cropInfo ? cropInfo.names[0] : cropLabel));
        if (!response.ok) throw new Error("mandi request failed with status " + response.status);
        data = await response.json();
      }
      var aliases = (cropInfo ? cropInfo.names.concat(cropInfo.keys) : [cropLabel]).map(function (name) { return name.toLowerCase(); });
      var rate = (data.rates || []).find(function (item) {
        var value = mandiCropName(item);
        return aliases.some(function (alias) { return value === alias || value.indexOf(alias) > -1; });
      });
      if (!rate || !Number.isFinite(Number(rate.price))) {
        return {
          text: format(tr("mandiMissingCrop"), {
            crop: cropLabel,
            cropGenitive: localizedCropGenitive(crop)
          }),
          safe: true
        };
      }
      var weeklyTrend = data.source === "sample"
        ? format(tr("sampleWeeklyTrend"), { trend: formatTrend(rate.trend) })
        : tr("liveWeeklyTrend");
      var source = data.source === "sample" ? tr("sampleSource") : tr("liveSource");
      var price = formatNumber(Number(rate.price));
      var text = format(tr("mandiRate"), {
        crop: cropLabel,
        cropGenitive: localizedCropGenitive(crop),
        price: price,
        trend: weeklyTrend,
        source: source
      });
      var context = farmContext();
      if (context) text += "\n" + context;
      var spokenTrend = tr("trendUnavailableSpeech");
      var trendMatch = String(rate.trend || "").match(/([+-]?\d+(?:\.\d+)?)\s*%/);
      if (trendMatch) {
        var value = formatNumber(trendMatch[1]);
        if (/↑|\+|up/i.test(rate.trend)) spokenTrend = format(tr("trendUpSpeech"), { value: value });
        else if (/↓|-|down/i.test(rate.trend)) spokenTrend = format(tr("trendDownSpeech"), { value: value });
        else spokenTrend = tr("trendFlatSpeech");
      }
      var speechTemplate = data.source === "sample" ? tr("mandiSampleSpeech") : tr("mandiLiveSpeech");
      var speech = format(speechTemplate, {
        crop: cropLabel,
        cropGenitive: localizedCropGenitive(crop),
        price: formatNumber(Number(rate.price)),
        trend: spokenTrend
      });
      return { text: text, speech: speech, safe: true };
    } catch (error) {
      console.error("Could not load crop-specific mandi rate:", error);
      return { text: tr("mandiFetchError"), safe: true };
    }
  }

  async function answer(raw) {
    var detected = detectIntent(raw);
    var text = "";
    var showWx = false;
    var safe = false;
    var speech = "";
    if (detected.type === "invalidArea") {
      return { text: tr("invalidArea"), speech: tr("invalidArea"), weather: false, safe: false };
    } else if (detected.type === "farmNeedCrop") {
      return { text: tr("farmNeedCrop"), speech: tr("farmNeedCrop"), weather: false, safe: false };
    } else if (detected.type === "setup" || detected.type === "profileUpdate") {
      if (detected.type === "profileUpdate") {
        profile = Object.assign({}, profile);
        if (detected.acres !== undefined) profile.acres = detected.acres;
        if (detected.days !== undefined) profile.days = detected.days;
      } else {
        var oldProfile = profile;
        var cropChanged = Boolean(oldProfile && oldProfile.crop !== detected.crop);
        profile = {
          crop: detected.crop,
          acres: detected.acres !== null ? detected.acres : (oldProfile ? oldProfile.acres : null),
          days: detected.days !== null
            ? detected.days
            : (!cropChanged && oldProfile ? oldProfile.days : null)
        };
      }
      if (!demoTimer && !saveProfile()) {
        renderProfile();
        return { text: tr("profileSaveFailed"), speech: tr("profileSaveFailed"), weather: false, safe: false };
      }
      var details = [cropName(profile.crop)];
      if (profile.acres) details.push(formatNumber(profile.acres) + " " + tr("acre"));
      if (Number.isFinite(profile.days)) details.push(formatNumber(profile.days) + " " + tr("days"));
      if (Number.isFinite(profile.days)) {
        var stage = tr("stageNames")[cropStageIndex(profile.days)];
        text = format(tr("setupConfirm"), { details: details.join(", "), stage: stage }) + "\n" +
          format(tr("setupTip"), { tip: tr("stageTips")[cropStageIndex(profile.days)] }) + "\n" +
          tr("stageApproxNote");
        speech = format(tr("setupSpeech"), {
          details: details.join(", "),
          stage: stage,
          tip: tr("stageTips")[cropStageIndex(profile.days)]
        });
      } else {
        text = format(tr("setupSaved"), { details: details.join(", ") }) + " " + tr("setupNoAge");
        speech = format(tr("setupNoAgeSpeech"), { details: details.join(", ") });
      }
      renderProfile();
      return { text: text, speech: speech, weather: false, safe: false };
    } else if (detected.type === "guide") {
      text = GUIDE[detected.item].text[lang];
      if (farmContext()) text += "\n" + farmContext();
      speech = text.indexOf("\n") > -1
        ? text.slice(0, text.indexOf("\n")) + " " + farmContextSpeech()
        : text;
      safe = true;
    } else if (detected.type === "mandi") {
      return answerMandi(detected.crop);
    } else if (detected.type === "weather") {
      text = format(tr("weatherAnswer"), {
        t: formatNumber(weather.today.temp), r: formatNumber(weather.today.rain), w: formatNumber(weather.today.wind),
        tt: formatNumber(weather.tom.temp), rr: formatNumber(weather.tom.rain), ww: formatNumber(weather.tom.wind)
      });
      speech = format(tr("weatherSpeech"), {
        t: formatNumber(weather.today.temp), r: formatNumber(weather.today.rain), w: formatNumber(weather.today.wind),
        tt: formatNumber(weather.tom.temp), rr: formatNumber(weather.tom.rain), ww: formatNumber(weather.tom.wind)
      });
      showWx = true;
      var weatherContext = farmContext();
      if (weatherContext) text += "\n" + weatherContext;
      if (weatherContext) speech += " " + farmContextSpeech();
    } else if (detected.type === "spray" || detected.type === "water") {
      var sprayRisks = [];
      if (weather.today.rain >= SPRAY_LIMITS.rainPercent) {
        sprayRisks.push(format(tr("sprayRainRisk"), { limit: formatNumber(SPRAY_LIMITS.rainPercent) }));
      }
      if (weather.today.wind >= SPRAY_LIMITS.windKmh) {
        sprayRisks.push(format(tr("sprayWindRisk"), { limit: formatNumber(SPRAY_LIMITS.windKmh) }));
      }
      if (weather.today.temp >= SPRAY_LIMITS.temperatureC) {
        sprayRisks.push(format(tr("sprayHeatRisk"), { limit: formatNumber(SPRAY_LIMITS.temperatureC) }));
      }
      var noSpray = sprayRisks.length > 0;
      var noWater = weather.today.rain >= SPRAY_LIMITS.rainPercent;
      var responseKey = detected.type === "spray"
        ? (noSpray ? "sprayNo" : "sprayYes")
        : (noWater ? "waterNo" : "waterYes");
      var speechKey = detected.type === "spray"
        ? (noSpray ? "sprayNoSpeech" : "sprayYesSpeech")
        : (noWater ? "waterNoSpeech" : "waterYesSpeech");
      var currentConditions = format(tr("conditions"), {
        r: formatNumber(weather.today.rain), w: formatNumber(weather.today.wind), t: formatNumber(weather.today.temp)
      });
      var spokenConditions = format(tr("conditionsSpeech"), {
        r: formatNumber(weather.today.rain), w: formatNumber(weather.today.wind), t: formatNumber(weather.today.temp)
      });
      if (detected.type === "spray") {
        var sprayReason = sprayRisks.length ? sprayRisks.join(", ") : tr("sprayClearReason");
        text = tr(responseKey) + " " + format(tr("sprayReason"), { reason: sprayReason }) + " " + currentConditions;
        speech = format(tr(speechKey), { reason: sprayReason }) + " " + spokenConditions;
      } else {
        text = tr(responseKey) + " " + currentConditions;
        speech = tr(speechKey) + " " + spokenConditions;
      }
      var fieldContext = farmContext();
      if (fieldContext) text += "\n" + fieldContext;
      if (fieldContext) speech += " " + farmContextSpeech();
      showWx = true;
      safe = detected.type === "spray";
    } else {
      text = tr("unk");
      speech = tr("unknownSpeech");
      safe = true;
    }
    return { text: text, speech: speech || text, weather: showWx, safe: safe };
  }

  function showWeatherDetails(show) {
    var container = $("wx");
    var note = $("wxnote");
    container.hidden = !show;
    note.hidden = !show;
    if (!show) return;
    container.textContent = "";
    var windUnit = lang === "mr" ? "कि.मी./तास" : "km/h";
    [
      { key: "today", value: weather.today },
      { key: "tom", value: weather.tom }
    ].forEach(function (row) {
      var item = document.createElement("div");
      var title = document.createElement("b");
      var details = document.createElement("span");
      title.textContent = tr(row.key);
      details.textContent = row.value.e + " " + formatNumber(row.value.temp) + "°C · " + tr("rain") + " " + formatNumber(row.value.rain) + "% · " + tr("wind") + " " + formatNumber(row.value.wind) + " " + windUnit;
      item.appendChild(title);
      item.appendChild(details);
      container.appendChild(item);
    });
    $("wxnote").textContent = weather.live ? tr("wxLive") : tr("wxSample");
  }

  function startWakeRecognition() {
    if (!handsfreeActive || !SR || state === "processing" || state === "speaking" || wakeRec) return;
    var recognition = new SR();
    wakeRec = recognition;
    recognition.lang = LANGS[lang].rec;
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.onresult = function (event) {
      for (var index = event.resultIndex; index < event.results.length; index += 1) {
        var transcript = event.results[index][0].transcript.trim();
        var normalized = transcript.toLowerCase();
        var match = normalized.match(/(?:hey\s*)?kheti\s*(?:saathi|sathi)|hey\s*kheti|हे\s*खेती\s*साथी/);
        if (!match) continue;
        var remainder = transcript.slice(match.index + match[0].length).replace(/^[\s,।.!?]+/, "").trim();
        wakeRec = null;
        try { recognition.stop(); } catch (error) { /* Recognition may already have stopped. */ }
        if (remainder.length > 2) {
          handle(remainder);
        } else {
          setStatus("idle", tr("wakeHeard"));
          window.clearTimeout(wakeRestartTimer);
          wakeRestartTimer = window.setTimeout(startWakeRecognition, 900);
        }
        return;
      }
    };
    recognition.onerror = function (event) {
      wakeRec = null;
      if (event.error === "not-allowed" || event.error === "service-not-allowed") {
        handsfreeActive = false;
        renderStatic();
        setStatus("idle", tr("deny"), true);
      } else if (handsfreeActive) {
        window.clearTimeout(wakeRestartTimer);
        wakeRestartTimer = window.setTimeout(startWakeRecognition, 1200);
      }
    };
    recognition.onend = function () {
      if (wakeRec === recognition) wakeRec = null;
      if (handsfreeActive && state !== "processing" && state !== "speaking") {
        window.clearTimeout(wakeRestartTimer);
        wakeRestartTimer = window.setTimeout(startWakeRecognition, 400);
      }
    };
    try {
      recognition.start();
      setStatus("listening", tr("wakeReady"));
    } catch (error) {
      wakeRec = null;
      handsfreeActive = false;
      renderStatic();
      setStatus("idle", tr("again"), true);
    }
  }

  function cancelSpeech() {
    speechSequence += 1;
    currentUtterance = null;
    if (speechWatchdogTimer) window.clearTimeout(speechWatchdogTimer);
    speechWatchdogTimer = null;
    try {
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    } catch (error) {
      console.warn("Could not cancel speech synthesis:", error);
    }
  }

  function bestVoice(voices, locale) {
    if (!Array.isArray(voices)) return null;
    var language = locale.toLowerCase();
    var prefix = language.split("-")[0];
    var matches = voices.filter(function (voice) {
      return voice && typeof voice.lang === "string" && voice.lang.toLowerCase().split("-")[0] === prefix;
    });
    matches.sort(function (a, b) {
      function score(voice) {
        var value = voice.lang.toLowerCase() === language ? 100 : 0;
        if (voice.localService) value += 5;
        if (/google|microsoft|natural|neural/i.test(voice.name || "")) value += 10;
        if (/espeak|robot/i.test(voice.name || "")) value -= 20;
        return value;
      }
      return score(b) - score(a);
    });
    return matches[0] || null;
  }

  function readVoices(synthesis) {
    try {
      var voices = synthesis.getVoices();
      return Array.isArray(voices) ? voices : [];
    } catch (error) {
      console.warn("Could not read speech synthesis voices:", error);
      return null;
    }
  }

  function waitForVoice(locale) {
    var synthesis;
    try {
      synthesis = window.speechSynthesis;
    } catch (error) {
      console.warn("Speech synthesis is unavailable:", error);
      return Promise.resolve(null);
    }
    if (!synthesis || typeof synthesis.getVoices !== "function") return Promise.resolve(null);
    var voices = readVoices(synthesis);
    if (voices === null) return Promise.resolve(null);
    var match = bestVoice(voices, locale);
    if (match) return Promise.resolve(match);
    var fallback = locale === "mr-IN" ? bestVoice(voices, "hi-IN") : null;
    if (fallback) return Promise.resolve(fallback);
    return new Promise(function (resolve) {
      var done = false;
      var timer = null;
      var handler;
      function cleanup() {
        if (timer) window.clearTimeout(timer);
        try {
          if (synthesis.removeEventListener) synthesis.removeEventListener("voiceschanged", handler);
          else if (synthesis.onvoiceschanged === handler) synthesis.onvoiceschanged = null;
        } catch (error) {
          console.warn("Could not remove the speech voice listener:", error);
        }
      }
      function finish(timedOut) {
        if (done) return;
        var currentVoices = readVoices(synthesis);
        var available = currentVoices === null ? null : bestVoice(currentVoices, locale);
        if (!available && currentVoices && locale === "mr-IN") {
          available = bestVoice(currentVoices, "hi-IN");
        }
        if (currentVoices !== null && !available && !timedOut) return;
        if (!available && timedOut && locale === "mr-IN" && currentVoices && currentVoices.length) {
          available = currentVoices[0];
        }
        done = true;
        cleanup();
        resolve(available);
      }
      handler = function () { finish(false); };
      try {
        if (synthesis.addEventListener) synthesis.addEventListener("voiceschanged", handler);
        else synthesis.onvoiceschanged = handler;
      } catch (error) {
        console.warn("Could not wait for speech voices:", error);
        done = true;
        cleanup();
        resolve(null);
        return;
      }
      if (!done) timer = window.setTimeout(function () { finish(true); }, 1200);
    });
  }

  function resumeWakeAfterSpeech() {
    if (!handsfreeActive) return;
    window.clearTimeout(wakeRestartTimer);
    wakeRestartTimer = window.setTimeout(startWakeRecognition, 350);
  }

  function speechFailure(error) {
    if (speechWatchdogTimer) window.clearTimeout(speechWatchdogTimer);
    speechWatchdogTimer = null;
    currentUtterance = null;
    if (error) console.error("Speech synthesis failed:", error);
    setStatus("idle", tr("speechError"), true);
    resumeWakeAfterSpeech();
  }

  function speak(text) {
    var supported;
    try {
      supported = "speechSynthesis" in window && Boolean(window.SpeechSynthesisUtterance);
    } catch (error) {
      speechFailure(error);
      return;
    }
    if (!supported) {
      setStatus("idle", tr("unsupportedSpeech"), true);
      resumeWakeAfterSpeech();
      return;
    }
    cancelSpeech();
    var sequence = speechSequence;
    var locale = (LANGS[lang] || LANGS.hi).tts;
    var spoken;
    try {
      spoken = naturalSpeech(text);
    } catch (error) {
      speechFailure(error);
      return;
    }
    if (!spoken) {
      setStatus("idle");
      return;
    }
    setStatus("speaking");
    waitForVoice(locale).then(function (voice) {
      if (sequence !== speechSequence || state !== "speaking") return;
      try {
        var utterance = new window.SpeechSynthesisUtterance(spoken);
        utterance.lang = locale;
        utterance.rate = 0.95;
        utterance.pitch = 1.0;
        if (voice) utterance.voice = voice;
        currentUtterance = utterance;
        utterance.onend = function () {
          if (sequence !== speechSequence || currentUtterance !== utterance) return;
          if (speechWatchdogTimer) window.clearTimeout(speechWatchdogTimer);
          speechWatchdogTimer = null;
          currentUtterance = null;
          setStatus("idle");
          resumeWakeAfterSpeech();
        };
        utterance.onerror = function (event) {
          if (sequence !== speechSequence || currentUtterance !== utterance) return;
          speechFailure(event && event.error ? event.error : "unknown error");
        };
        speechWatchdogTimer = window.setTimeout(function () {
          if (sequence !== speechSequence || currentUtterance !== utterance) return;
          speechWatchdogTimer = null;
          currentUtterance = null;
          try {
            window.speechSynthesis.cancel();
          } catch (error) {
            console.warn("Could not stop timed-out speech synthesis:", error);
          }
          console.warn("Speech synthesis timed out.");
          setStatus("idle", tr("speechError"), true);
          resumeWakeAfterSpeech();
        }, Math.min(60000, Math.max(12000, spoken.length * 180)));
        window.speechSynthesis.speak(utterance);
      } catch (error) {
        if (sequence === speechSequence) speechFailure(error);
      }
    }).catch(function (error) {
      if (sequence === speechSequence) {
        console.error("Could not load speech voices:", error);
        speechFailure(error);
      }
    });
  }

  function handle(raw) {
    raw = (raw || "").trim();
    if (!raw) return;
    lastQuery = raw;
    var sequence = ++answerSequence;
    if (wakeRec) {
      var activeWake = wakeRec;
      wakeRec = null;
      try { activeWake.stop(); } catch (error) { /* Recognition may already have stopped. */ }
    }
    cancelSpeech();
    setStatus("processing");
    $("heard").textContent = "“" + raw + "”";
    window.setTimeout(async function () {
      var result;
      try {
        result = await answer(raw);
      } catch (error) {
        if (sequence !== answerSequence) return;
        console.error("Could not prepare an answer:", error);
        fail(tr("again"));
        return;
      }
      if (sequence !== answerSequence) return;
      if (!result || typeof result.text !== "string" || !result.text.trim()) {
        fail(tr("again"));
        return;
      }
      lastText = result.text;
      lastSpeech = result.speech || result.text;
      $("answer").textContent = result.text;
      try {
        showWeatherDetails(result.weather);
        $("safe").hidden = !result.safe;
        if (result.safe) $("safe").textContent = tr("safe");
        $("replay").disabled = false;
      } catch (error) {
        console.error("Could not render answer details:", error);
      }
      speak(lastSpeech);
    }, 350);
  }

  function fail(message) {
    setStatus("idle", message, true);
    $("answer").textContent = message;
    $("heard").textContent = "";
    showWeatherDetails(false);
    $("safe").hidden = true;
    lastText = message;
    lastSpeech = naturalSpeech(message);
  }

  function listen() {
    if (state === "listening" && rec) {
      try { rec.stop(); } catch (error) { /* Recognition may already have stopped. */ }
      return;
    }
    if (state === "speaking" || state === "processing") answerSequence += 1;
    cancelSpeech();
    if (wakeRec) {
      try { wakeRec.stop(); } catch (error) { /* Recognition may already have stopped. */ }
      wakeRec = null;
    }
    if (!SR) { fail(tr("nomic")); return; }
    var recognition = new SR();
    rec = recognition;
    recognition.lang = LANGS[lang].rec;
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    var received = false;
    recognition.onresult = function (event) {
      received = true;
      handle(event.results[0][0].transcript);
    };
    recognition.onerror = function (event) {
      received = true;
      if (event.error === "not-allowed" || event.error === "service-not-allowed") fail(tr("deny"));
      else if (event.error === "no-speech") fail(tr("nospeech"));
      else fail(tr("again"));
    };
    recognition.onend = function () {
      if (!received && state === "listening") fail(tr("nospeech"));
      if (rec === recognition) rec = null;
      if (handsfreeActive && state !== "processing" && state !== "speaking") startWakeRecognition();
    };
    try {
      recognition.start();
      setStatus("listening");
    } catch (error) {
      rec = null;
      fail(tr("nomic"));
    }
  }

  function toggleHandsfree() {
    if (handsfreeActive) {
      handsfreeActive = false;
      window.clearTimeout(wakeRestartTimer);
      if (wakeRec) {
        var current = wakeRec;
        wakeRec = null;
        try { current.stop(); } catch (error) { /* Recognition may already have stopped. */ }
      }
      renderStatic();
      setStatus("idle");
      return;
    }
    if (!SR) { fail(tr("nomic")); return; }
    handsfreeActive = true;
    renderStatic();
    startWakeRecognition();
  }

  function updateDemoClock() {
    var remaining = Math.max(0, Math.ceil((demoEndsAt - Date.now()) / 1000));
    $("demoTimer").hidden = !demoTimer;
    if (demoTimer) {
      var minutes = Math.floor(remaining / 60);
      var seconds = remaining % 60;
      $("demoTimer").textContent = tr("demoRunning") + " · " +
        String(minutes).padStart(2, "0") + ":" + String(seconds).padStart(2, "0");
    }
    if (remaining <= 0 && demoTimer) {
      window.clearInterval(demoTimer);
      demoTimer = null;
      demoStepTimers.forEach(function (timer) { window.clearTimeout(timer); });
      demoStepTimers = [];
      weather = actualWeather || SAMPLE_WEATHER;
      mandi = actualMandi || SAMPLE_MANDI;
      profile = demoProfile;
      demoProfile = null;
      renderProfile();
      renderWeatherSnapshot();
      renderMandiSnapshot();
      $("demoTimer").hidden = true;
      $("demo").textContent = tr("demo");
      $("answer").textContent = tr("demoDone");
      $("heard").textContent = "";
      $("safe").hidden = true;
      showWeatherDetails(false);
      lastText = tr("demoDone");
      lastSpeech = tr("demoDone");
      answerSequence += 1;
      cancelSpeech();
      setStatus("idle", tr("demoDone"));
    }
  }

  function startDemo() {
    if (!demoTimer) demoProfile = profile ? Object.assign({}, profile) : null;
    window.clearInterval(demoTimer);
    demoStepTimers.forEach(function (timer) { window.clearTimeout(timer); });
    demoStepTimers = [];
    answerSequence += 1;
    cancelSpeech();
    window.clearTimeout(wakeRestartTimer);
    if (wakeRec) {
      try { wakeRec.stop(); } catch (error) { /* Recognition may already have stopped. */ }
      wakeRec = null;
    }
    handsfreeActive = false;
    renderStatic();
    setStatus("idle");
    if (rec) {
      try { rec.abort(); } catch (error) { /* Recognition may already have stopped. */ }
      rec = null;
    }
    weather = SAMPLE_WEATHER;
    mandi = SAMPLE_MANDI;
    renderWeatherSnapshot();
    renderMandiSnapshot();
    demoEndsAt = Date.now() + 60000;
    demoTimer = window.setInterval(updateDemoClock, 250);
    $("demo").textContent = tr("demoRunning");
    $("demoTimer").hidden = false;
    updateDemoClock();
    $("answer").textContent = tr("demoWelcome");
    $("heard").textContent = "";
    showWeatherDetails(false);
    $("safe").hidden = true;
    lastText = tr("demoWelcome");
    lastSpeech = tr("demoWelcome");
    var demoPrompts = [
      SAMPLES[lang][0],
      SAMPLES[lang][1],
      ["mandi rate batao", "मंडी भाव बताइए", "बाजारभाव सांगा"][LANG_INDEX[lang]],
      SAMPLES[lang][3]
    ];
    [1000, 14500, 28000, 41500].forEach(function (delay, index) {
      demoStepTimers.push(window.setTimeout(function () {
        if (demoTimer) handle(demoPrompts[index]);
      }, delay));
    });
  }

  $("mic").addEventListener("click", listen);
  $("handsfree").addEventListener("click", toggleHandsfree);
  $("demo").addEventListener("click", startDemo);
  $("themeToggle").addEventListener("click", function () {
    var currentDark = document.documentElement.dataset.theme === "dark" ||
      (!document.documentElement.dataset.theme && window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches);
    var theme = currentDark ? "light" : "dark";
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem("ks_theme", theme); } catch (error) { /* Theme still applies for this page view. */ }
    renderTheme();
  });
  $("stop").addEventListener("click", function () {
    if (rec) {
      try { rec.abort(); } catch (error) { /* Recognition may already have stopped. */ }
      rec = null;
    }
    if (wakeRec) {
      try { wakeRec.stop(); } catch (error) { /* Recognition may already have stopped. */ }
      wakeRec = null;
    }
    cancelSpeech();
    setStatus("idle");
    if (handsfreeActive) startWakeRecognition();
  });
  $("replay").addEventListener("click", function () { if (lastSpeech) speak(lastSpeech); });
  $("f").addEventListener("submit", function (event) {
    event.preventDefault();
    var input = $("t");
    handle(input.value);
    input.value = "";
  });
  document.querySelectorAll(".langs button").forEach(function (button) {
    button.addEventListener("click", function () {
      lang = button.dataset.l;
      document.querySelectorAll(".langs button").forEach(function (item) {
        item.setAttribute("aria-pressed", String(item === button));
      });
      if (wakeRec) {
        var current = wakeRec;
        wakeRec = null;
        try { current.stop(); } catch (error) { /* Recognition may already have stopped. */ }
      }
      cancelSpeech();
      state = "idle";
      renderStatic();
      if (lastQuery) handle(lastQuery);
      if (handsfreeActive) startWakeRecognition();
    });
  });
  window.addEventListener("beforeunload", function () {
    handsfreeActive = false;
    window.clearTimeout(wakeRestartTimer);
    window.clearInterval(demoTimer);
    demoStepTimers.forEach(function (timer) { window.clearTimeout(timer); });
    cancelSpeech();
  });

  renderStatic();
  fetch("/api/weather")
    .then(function (response) { if (!response.ok) throw new Error("weather request failed"); return response.json(); })
    .then(function (result) {
      if (result && result.today && result.tom) {
        actualWeather = result;
        if (!demoTimer) {
          weather = result;
          renderWeatherSnapshot();
        }
      }
    })
    .catch(function () {
      weather = SAMPLE_WEATHER;
      renderWeatherSnapshot();
    });
  fetch("/api/mandi")
    .then(function (response) { if (!response.ok) throw new Error("mandi request failed"); return response.json(); })
    .then(function (result) {
      if (result && Array.isArray(result.rates)) {
        actualMandi = result;
        if (!demoTimer) {
          mandi = result;
          renderMandiSnapshot();
        }
      }
    })
    .catch(function () {
      mandi = SAMPLE_MANDI;
      renderMandiSnapshot();
    });
})();
