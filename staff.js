/* ---------- Phrases that come with the second file: the staff side, and the family's pages about labour, bags and shifts ---------- */
Object.assign(W, {
  cutAsk: ['How much was cut?', 'इस शिफ्ट में कितना कटा?'], broughtAsk: ['Any bought rice today?', 'खरीदा चावल डाला क्या?'], truckAsk: ['How much came in?', 'गाड़ी में कितना आया?'], total: ['Total', 'कुल'], before: ['Before the sortex', 'सॉर्टेक्स से पहले'], truckNo: x => [`Truck ${x}`, `गाड़ी ${x}`], theirSlip: ['On the sender\'s slip', 'केन्द्र की पर्ची पर'], ourSlip: ['On our weighbridge slip', 'हमारे कांटे की पर्ची पर'], perBag: x => [`${x} kg a bag`, `${x} किलो की बोरी`], gap: ['Gap', 'फर्क'], whole: ['Bags are whole numbers. The decimal point is for quintals.', 'बोरी पूरी गिनें। पॉइंट सिर्फ क्विंटल में लगता है।'], pointFirst: x => [`Put the point first, for example ${x}`, `पहले पॉइंट लगाएँ, जैसे ${x}`],
  none: ['None', 'कुछ नहीं'], last: x => [`Last ${x}`, `पिछली ${x}`], oddMeter: x => [`The last reading was ${x}. Is this right?`, `पिछली रीडिंग ${x} थी। क्या यह सही है?`], eveSent: a => [`Sent at ${a[0]}`, `${a[1]} भेजा`], was: x => [`Yesterday ${x || 'none'}`, `बीते कल ${x || 'कुछ नहीं'}`],
  typeOr: ['Type a number, or tap None', 'नंबर लिखें, या “कुछ नहीं” दबाएँ'], typeNum: ['Type a number first', 'पहले नंबर लिखें'], odd: x => [`Yesterday it was ${x}. Is this right?`, `बीते कल ${x} था। क्या यह सही है?`],
  oddBag: x => [`That makes ${x} kg a bag. Is this right?`, `एक बोरी ${x} किलो की बनती है। क्या यह सही है?`], oddLoose: x => [`Only ${x} quintals are in stock. Is this right?`, `स्टॉक में सिर्फ ${x} क्विंटल है। क्या यह सही है?`], oddGap: x => [`The gap is ${x} quintals. Is this right?`, `फर्क ${x} क्विंटल का है। क्या यह सही है?`], yes: ['Yes, it is right', 'हाँ, सही है'],
  next: ['Next', 'आगे'], save: ['Save', 'सेव करें'], saving: ['Saving', 'सेव हो रहा है'], kept: ['Kept on this phone', 'फोन में सेव हो गया'], sent: ['Sent', 'भेज दिया'],
  seePage: ['Open the family page', 'परिवार का पेज खोलें'], change: ['Change it', 'इसे बदलें'], load: (n, w) => [`${f(n)} bags, ${w} quintals`, `${f(n)} बोरी, ${w} क्विंटल`], loose: w => [`${w} quintals`, `${w} क्विंटल`], take: ['Take a photo', 'फोटो खींचें'], badPhoto: ['That photo did not open. Please take it again.', 'यह फोटो नहीं खुला। दोबारा खींचें।'], otherSale: ['Other money', 'दूसरा पैसा'],
  entry: {cut: ['Paddy cut', 'हौदी कटाई'], fill: ['Bags filled', 'बोरी भराई'], meter: ['Meter reading', 'मीटर रीडिंग'], set: ['How the plant is set', 'प्लांट की सेटिंग'], rerun: ['Run again', 'दोबारा चलाया'], hand: ['Handover', 'हैंडओवर'], gatein: ['Truck at the gate', 'गेट पर गाड़ी'], shift: ['Shift list', 'शिफ्ट लिस्ट'], print: ['Printing', 'छपाई'], giveback: ['Sacks given back', 'बोरे वापस'], slip: ['Labour slip', 'लेबर पर्ची'], truckin: ['Paddy in', 'धान आया'], ricein: ['Bought rice in', 'खरीदा चावल आया'], truckout: ['Truck out', 'गाड़ी गई'], reach: ['Weight on arrival', 'पहुँचने पर वजन'], count: ['Count check', 'गिनती का मिलान'], govt: ['Government lots', 'सरकारी लॉट'], close: ['Evening account', 'शाम का हिसाब'], news: ['Urgent news', 'जरूरी खबर'],
    bill: ['Paddy bill', 'धान का बिल'], pay: ['Payment', 'भुगतान'], got: ['Money received', 'आया हुआ पैसा'], spent: ['Expense', 'खर्च'], morning: ['Morning report', 'सुबह की रिपोर्ट'], noon: ['Afternoon report', 'दोपहर की रिपोर्ट'], evening: ['Evening report', 'शाम की रिपोर्ट'], lotcheck: ['Lot check', 'लॉट की जाँच'], join: ['Welcome', 'नमस्ते']},
  toEnter: n => n ? pl(n, `${n} entry left today`, `${n} entries left today`, `आज ${n} चीज लिखनी बाकी है`, `आज ${n} चीजें लिखनी बाकी हैं`) : ['All done for today', 'आज का सब लिख दिया'], half: ['Started, not finished', 'अधूरा है'], nextIs: x => [`Next: ${low(x)[0]}`, `अब: ${x[1]}`], toList: ['Back to the list', 'सूची पर वापस'],
  staffNote: ['This is a sample. The family page shows made-up figures until you enter your own. Nothing is saved.', 'यह नमूना है। जब तक आप अपनी गिनती नहीं लिखते, परिवार को बनाए हुए आँकड़े दिखते हैं। कुछ सेव नहीं होता।'], choose: ['Please choose one', 'एक चुनें'], nowShows: ['The family page now shows it.', 'परिवार के पेज पर अब यह दिख रहा है।'], another1: ['One more', 'एक और'], ownWhole: ['This is a whole number, without a point.', 'यहाँ पूरा नंबर लिखें, बिना पॉइंट के।'],
  uRs: ['rupees', 'रुपये'], uPc: ['percent', 'प्रतिशत'], uUnit: ['units', 'यूनिट'],

  fillWhat: ['What was filled?', 'क्या-क्या भरा?'], likeBefore: ['Marked like yesterday. Tap to change.', 'बीते कल जैसा लगा है। बदलने के लिए दबाएँ।'], bagKg: ['Kilos in one bag', 'एक बोरी में कितने किलो'], fillAsk: ['How many bags?', 'कितनी बोरी भरी?'], brokenRice: ['Broken rice', 'ब्रोकन'],
  box: {rice: [['Final rice', 'फाइनल'], ['For FCI or NAN', 'FCI या नान के लिए']], rice2: [['Of bought rice', 'खरीदे चावल से'], ['Final rice, kept apart', 'फाइनल, अलग रखा']], daliya: [['Brown rice', 'दलिया'], ['Not polished', 'बिना पॉलिश का']], khanda: [['Khanda', 'खंडा'], ['Three-quarter grain', 'पौन दाना']], broken: [['Sortex', 'सॉर्टेक्स'], ['Broken rice', 'ब्रोकन']], nonsort: [['Non-sortex', 'नॉन-सॉर्टेक्स'], ['Broken rice, kinki', 'ब्रोकन, किनकी']], nakku: [['Nakku', 'नक्कू'], ['Quarter grain', 'चौथाई दाना']],
    murgi: [['Murgi, clean', 'साफ मुर्गीदाना']], murgiH: [['Murgi with husk', 'भूसे वाला मुर्गीदाना']], bran: [['Bran', 'ब्रान']], disc: [['Discolour', 'डिस्कलर'], ['Black and yellow grains', 'काला-पीला दाना']], rej: [['Rejection', 'रिजेक्शन'], ['From the sortex', 'सॉर्टेक्स से निकला']]},

  /* the stop button */
  myShift: ['Old plant, day shift', 'पुराना प्लांट, डे शिफ्ट'], itRuns: ['The plant is running', 'प्लांट चल रहा है'], itStands: ['The plant is stopped', 'प्लांट बंद है'], runsSince: a => [`Running since ${a[0]}`, `${a[1]} से चालू`], isHalted: a => [`Stopped at ${a[0]}`, `${a[1]} से बंद`], haltNow: ['Plant has stopped', 'प्लांट बंद हो गया'], runNow: ['Running again', 'फिर चालू हो गया'], stopsN: (n, m) => [`${n} ${n === 1 ? 'stop' : 'stops'}, ${dur(m)[0]}`, `${n} बार बंद, ${dur(m)[1]}`],
  whyAsk: ['Why did it stop?', 'बंद क्यों हुआ?'], tellWhy: ['Give the reason', 'कारण बताएँ'], otherWhy: ['Change the reason', 'कारण बदलें'], whichOne: ['Which machine?', 'कौन सी मशीन?'], inWords: ['In a few words', 'थोड़े शब्दों में'], stillOff: ['Still stopped?', 'अभी भी बंद है?'], stillYes: ['Yes, still stopped', 'हाँ, अभी बंद है'], earlier: ['It restarted earlier', 'पहले ही चालू हो गया था'], agoAsk: ['How long ago did it restart?', 'कितनी देर पहले चालू हुआ?'], minAgo: n => [`${n} min ago`, `${n} मिनट पहले`], typedAt: a => [`typed at ${a[0]}`, `लिखा ${a[1]}`],
  stopList: ['Stops in this shift', 'इस शिफ्ट में कब बंद रहा'], underFive: ['A stop under five minutes needs no reason.', 'पाँच मिनट से कम रुकने पर कारण नहीं चाहिए।'], fast: ['In this sample one second counts as one minute.', 'इस नमूने में एक सेकंड को एक मिनट माना गया है।'],

  setAsk: ['How is the plant set?', 'प्लांट कैसे सेट है?'], polAsk: ['Polishers in use', 'कितने पॉलिशर चालू हैं'], polN: n => pl(n, `${n} polisher`, `${n} polishers`, `${n} पॉलिशर`, `${n} पॉलिशर`), silkyIs: [['silky off', 'सिल्की बंद'], ['silky on', 'सिल्की चालू']], onlyNew: ['Only when it changes. It stays like this until then.', 'सिर्फ बदलने पर लिखें। तब तक यही रहेगा।'],
  rerunFor: ['Murgi dana or rejection', 'मुर्गीदाना या रिजेक्शन'], rerunAsk: ['What was run again?', 'दोबारा क्या चलाया?'], rerunOf: [[['Murgi dana, in the blower', 'मुर्गीदाना, ब्लोअर में'], ['Takes the husk out', 'भूसा अलग होता है']], [['Rejection, in the sortex', 'रिजेक्शन, सॉर्टेक्स में'], ['Good rice comes out: resort', 'अच्छा चावल निकलता है: रीसॉर्ट']]], rerunHow: ['How many bags?', 'कितनी बोरी?'], wentIn: ['Went in', 'डाला'], cameClean: ['Came out clean', 'साफ निकला'], cameOut: ['Came out', 'निकला'], rejLeft: ['Rejection left', 'रिजेक्शन बचा'], huskGone: ['Husk taken out', 'निकला भूसा'], lostIn: ['Lost', 'कम हुआ'], oddMore: ['More came out than went in. Is this right?', 'जितना डाला उससे ज्यादा निकला। क्या यह सही है?'], oddUsual: x => [`Usually about ${x} of 100 bags come out. Is this right?`, `आम तौर पर 100 में से करीब ${x} बोरी निकलती हैं। क्या यह सही है?`],
  handAsk: ['Hand over to the night shift', 'नाइट शिफ्ट को हैंडओवर'], handGo: ['Hand over', 'हैंडओवर करें'], handOk: ['Is everything normal?', 'सब ठीक है?'], handYes: [['Yes, all normal', 'हाँ, सब ठीक'], ['No, something is not', 'नहीं, कुछ ठीक नहीं']], whatOdd: ['What is not normal?', 'क्या ठीक नहीं है?'], allMine: ['Everything is entered', 'सब लिख दिया'], handDone: ['Handed over', 'हैंडओवर हो गया'], nightSees: ['The night supervisor now sees this:', 'नाइट सुपरवाइजर को अब यह दिखता है:'], iSaw: ['I have seen this', 'मैंने देख लिया'], whoSaw: ['The night supervisor taps this when taking over.', 'नाइट सुपरवाइजर काम सँभालते समय इसे दबाते हैं।'], seenAt: a => [`Seen at ${a[0]}`, `${a[1]} देख लिया`], notSeen: ['Not seen yet', 'अभी देखा नहीं'],
  meterAsk: ['What does the meter say?', 'मीटर में कितना है?'], meterNow: ['Reading', 'रीडिंग'], onPanel: ['On the main meter', 'मेन मीटर पर'], usedToday: ['Used in this shift', 'इस शिफ्ट में लगी'], hourNow: ['Hour meter', 'घंटा मीटर'], onMotor: ['On the motor', 'मोटर पर लगा'], uHour: ['hours', 'घंटे'], ranShift: ['Ran in this shift', 'इस शिफ्ट में चला'], oddHours: (a, b) => [`Meter ${a[0]}, by the stops ${b[0]}. Is this right?`, `मीटर से ${a[1]}, रुकने के हिसाब से ${b[1]}। क्या यह सही है?`], used: x => [`${x} units used`, `${x} यूनिट लगी`],
  whichTruck: ['Which truck came?', 'कौन सी गाड़ी आई?'], plateAsk: ['Truck number', 'गाड़ी नं.'], fromWhere: ['Where from?', 'कहाँ से?'], slips: ['Photos of the slips', 'पर्ची के फोटो'], theirs: ['Sender\'s slip', 'केन्द्र की पर्ची'], ours: ['Our slip', 'हमारी पर्ची'],
  whatOut: ['What went out?', 'क्या भेजा?'], toWhere: ['Where to?', 'कहाँ के लिए?'], outAsk: ['How much went out?', 'कितना भेजा?'], oddLot: ['A lot is 580 bags. Is this right?', 'एक लॉट में 580 बोरी होती हैं। क्या यह सही है?'], oddStock: x => [`Only ${x} bags are in stock. Is this right?`, `स्टॉक में सिर्फ ${x} बोरी हैं। क्या यह सही है?`],
  whichLoad: ['Which load has arrived?', 'कौन सा माल पहुँचा?'], thereAsk: ['What did it weigh there?', 'वहाँ कितना वजन निकला?'], ourWas: x => [`Ours was ${x}`, `हमारा ${x} था`], nothingWaits: ['Every load has its weight.', 'सब माल का वजन आ गया है।'], waitN: n => n ? pl(n, `${n} load without a weight`, `${n} loads without a weight`, `${n} गाड़ी का वजन आना बाकी`, `${n} गाड़ियों का वजन आना बाकी`) : ['Nothing is waiting', 'कुछ बाकी नहीं'],
  countAsk: ['What was counted?', 'गिनती कितनी निकली?'], cutThere: ['Bags of paddy cut', 'कटी हुई बोरी'], shaken: ['After shaking out', 'झड़ाई के बाद'], torn: ['Torn', 'फटी'], toStitch: ['To be stitched', 'सिलाई के लिए'], whyThree: ['Every bag that is cut leaves one empty bag, so the three must agree.', 'हर कटी बोरी से एक खाली बोरी निकलती है, इसलिए तीनों बराबर होने चाहिए।'],
  govtAsk: ['Where has each lot reached?', 'हर लॉट कहाँ पहुँचा?'], mark: x => [`Mark as ${x[0].toLowerCase()}`, `${x[1]} लिखें`], lotNow: (k, x) => [`Lot ${k}: ${x[0].toLowerCase()}`, `लॉट ${k}: ${x[1]}`], byTruck: ['The weighbridge enters this weight.', 'यह वजन कांटा पर्ची वाले लिखते हैं।'],
  closeAsk: ['Send the evening account?', 'शाम का हिसाब भेजें?'], sendEve: ['Send to the family', 'परिवार को भेजें'], missing: ['Still missing', 'किसका लिखना बाकी है'], allIn: ['Everyone has filled in their part', 'सबने अपना काम लिख दिया'], enterCount: ['Enter the count', 'गिनती लिखें'], huskAsk: ['Was any husk sold today?', 'आज हस्क बिका क्या?'], huskNo: ['No, none', 'नहीं'], huskYes: ['Yes', 'हाँ'], forTomorrow: ['For tomorrow', 'आने वाले कल के लिए'], loadsIn: ['Truckloads of paddy', 'धान की गाड़ियाँ'], billsDue: ['Paddy bills to pay', 'धान के बिल चुकाने हैं'], lotGoes: k => [`Does Lot ${k} leave?`, `लॉट ${k} जाएगा?`], godown: ['Photo of the godown', 'गोदाम का फोटो'], picNote: ['This photo becomes the large picture on the family page.', 'परिवार के पेज की बड़ी तस्वीर यही फोटो बनेगा।'],
  closed: ['The family has it', 'परिवार को मिल गया'], theyGet: ['The family now gets this on WhatsApp:', 'परिवार को अब WhatsApp पर यह मिलता है:'], openFull: ['Tap to open the full day', 'पूरा दिन देखने के लिए दबाएँ'],
  newsAsk: ['What has happened?', 'क्या हुआ है?'], newsTo: ['Everyone who reads the family page sees it at once.', 'परिवार के पेज पर सबको तुरंत दिखेगा।'], newsSend: ['Tell the family now', 'परिवार को अभी बताएँ'], newsFor: ['Breakdown or accident', 'मशीन खराब या दुर्घटना'], sentAt: x => [`Sent at ${x[0]}`, `भेजा, ${x[1]}`],
  billFor: ['Which truck is the bill for?', 'बिल किस गाड़ी का है?'], billAsk: ['What does the bill say?', 'बिल में क्या लिखा है?'], weight: ['Weight', 'वजन'], fullSum: ['The whole bill', 'पूरा बिल'], rate: x => [`${rs(x)} a quintal`, `${rs(x)} क्विंटल`], came1: x => [`${x} arrived`, `${x} आया था`], noBills: n => n ? pl(n, `${n} truck has no bill yet`, `${n} trucks have no bill yet`, `${n} गाड़ी का बिल नहीं आया`, `${n} गाड़ियों का बिल नहीं आया`) : ['Every truck has its bill', 'सब गाड़ियों के बिल आ गए'],
  payFor: ['Which bill is this for?', 'कौन सा बिल चुकाया?'], payAsk: ['How much was paid?', 'कितना चुकाया?'], howPaid: ['How?', 'कैसे?'], receipt: ['Photo of the receipt', 'रसीद का फोटो'], paidNow: ['Paid today', 'आज चुकाया'], leftIs: x => [`${rs(x)} left`, `${rs(x)} बाकी`], oddPay: x => [`Only ${rs(x)} is left on this bill. Is this right?`, `इस बिल पर सिर्फ ${rs(x)} बाकी है। क्या यह सही है?`],
  gotFor: ['What is the money for?', 'पैसा किस माल का है?'], gotAsk: ['How much came in?', 'कितना पैसा आया?'], gotNow: ['Came today', 'आज आया'], sumToday: x => [`${rs(x)} today`, `आज ${rs(x)}`],
  spentFor: ['What was it for?', 'खर्च किस पर हुआ?'], spentAsk: ['How much was spent?', 'कितना खर्च हुआ?'], noneSpent: ['Nothing entered today', 'आज कुछ नहीं लिखा'],
  labAsk: [['Moisture and discolour', 'मॉइस्चर और डिस्कलर'], ['Broken at the huskers', 'हस्कर पर ब्रोकन'], ['Broken at the polishers', 'पॉलिशर पर ब्रोकन'], ['Broken at the end', 'आखिर में ब्रोकन']], chemAsk: ['How did the chemical test go?', 'केमिकल टेस्ट कैसा रहा?'], over40: ['Over 40: remove some', '40 से ज्यादा: थोड़ा निकालें'], upTo25: ['Limit: 25', 'सीमा: 25'], rises: ['It rises a little at every machine', 'हर मशीन पर थोड़ा बढ़ता है'],
  oddRate: x => [`That makes ${x} a quintal. Is this right?`, `यह ${x} क्विंटल पड़ता है। क्या यह सही है?`], oddFinal: ['The government takes up to 25%. Is this right?', 'सरकार 25% तक लेती है। क्या यह सही है?'], oddWet: ['FCI takes rice up to 15%. Is this right?', 'FCI 15% तक का चावल लेती है। क्या यह सही है?'], oddPc: ['That is very high. Is this right?', 'यह बहुत ज्यादा है। क्या यह सही है?'], forGroup: ['Ready for your WhatsApp group:', 'आपके WhatsApp ग्रुप के लिए तैयार:'],
  joinAsk: ['Choose your own PIN', 'अपना PIN चुनें'], pin: ['Your PIN', 'आपका PIN'], pin2: ['The same again', 'वही दोबारा'], uPin: ['4 figures', '4 अंक'], pinOnly: ['Keep it secret', 'किसी को न बताएँ'], pin4: ['The PIN has 4 figures', 'PIN में 4 अंक होते हैं'], pinSame: ['The two are not the same. Type it again.', 'दोनों अलग हैं। दोबारा लिखें।'], thisPhone: ['The link now works only on this phone.', 'लिंक अब सिर्फ इसी फोन पर चलेगा।'], joined: ['You are in', 'आप जुड़ गए'], pinNext: ['Next time you only type your PIN.', 'अगली बार सिर्फ PIN लिखना होगा।'],
  inside: n => pl(n, `${n} person inside`, `${n} people inside`, `${n} व्यक्ति अंदर`, `${n} लोग अंदर`), notCome: ['Not here yet', 'अभी नहीं आया'], cameAt: x => [`Came at ${x[0]}`, `आया ${x[1]}`], labourToday: ['Labourers today', 'आज की लेबर'], less1: ['One fewer', 'एक कम'], more1: ['One more', 'एक ज्यादा'], isIn: (x, a) => [`${x[0]} is in, ${a[0]}`, `${x[1]} आया, ${a[1]}`], isOut: (x, a) => [`${x[0]} is out, ${a[0]}`, `${x[1]} गया, ${a[1]}`],

  /* the gate */
  truckCame: ['A truck has come', 'गाड़ी आई है'], gateAsk: ['Which truck has come?', 'कौन सी गाड़ी आई?'], carriesAsk: ['What does it carry?', 'गाड़ी में क्या है?'], truckPic: ['Photo of the truck', 'गाड़ी का फोटो'], gateGo: ['Write it down', 'रजिस्टर में लिखें'], gateDone: ['It is in the register', 'रजिस्टर में लिख दिया'], gateShows: ['The weighbridge now sees this truck.', 'कांटे पर अब यह गाड़ी दिख रही है।'],
  insideBoth: (n, m) => [`${n} ${n === 1 ? 'truck' : 'trucks'} and ${m} people inside`, `${n} गाड़ी और ${m} लोग अंदर`], trucksNow: ['Trucks inside', 'अंदर खड़ी गाड़ियाँ'], noTrucks: ['No truck inside', 'अंदर कोई गाड़ी नहीं'], trucksGone: ['Trucks that left today', 'आज निकली गाड़ियाँ'], everyTruck: ['Write down every truck, also an empty one. The phone writes the time itself.', 'हर गाड़ी लिखें, खाली गाड़ी भी। समय फोन खुद लिखता है।'], staffNow: ['Labour and staff', 'लेबर और स्टाफ'], outF: ['Out', 'गई'], truckLeft: (no, a) => [`${no} is out, ${a[0]}`, `${no} गई, ${a[1]}`],
  /* the weighbridge */
  plantAsk: ['Which plant unloads it?', 'किस प्लांट पर उतरेगी?'], gangUnloads: g => [`Contractor ${'ABC'[g]} unloads today, by the shift list.`, `शिफ्ट लिस्ट में आज उतारने का काम ठेकेदार ${'ABC'[g]} का है।`], sacksAsk: ['Which sacks?', 'किन बोरों में है?'], sackKinds: [[['New', 'नए'], ['Used', 'पुराने'], ['Mixed', 'मिले-जुले']], [['Jute', 'जूट'], ['Plastic', 'प्लास्टिक'], ['Mixed', 'मिले-जुले']]], splitAsk: ['How are the sacks mixed?', 'कौन से बोरे कितने?'], newOnes: ['New sacks', 'नए बोरे'], juteOnes: ['Jute sacks', 'जूट के बोरे'], ofBags: x => [`Of ${x} bags`, `${x} बोरी में से`], theRest: ['The rest', 'बाकी'], oddMix: x => [`The truck has only ${x} bags. Is this right?`, `गाड़ी में सिर्फ ${x} बोरी हैं। क्या यह सही है?`], discAsk: ['Discoloured bags found', 'कितनी डिस्कलर बोरी मिलीं'],
  riceAsk: ['Which truck brought the rice?', 'चावल कौन सी गाड़ी लाई?'], riceMuch: ['How much rice came?', 'कितना चावल आया?'], riceHow: ['How good is the rice?', 'चावल कैसा है?'], riceFor: ['Rice for the sortex', 'सॉर्टेक्स के लिए चावल'], freshAsk: ['What did the freshness test show?', 'ताजगी की जाँच में क्या निकला?'], freshHow: ['Fresh rice turns green. Old rice does not.', 'ताजा चावल हरा हो जाता है, पुराना नहीं।'], moist: ['Moisture', 'मॉइस्चर'], upTo14: ['Limit: 14', 'सीमा: 14'], upTo3: ['Limit: 3', 'सीमा: 3'], oddDisc: ['The limit is 3%. Is this right?', 'सीमा 3% है। क्या यह सही है?'], limits: ['Limits: moisture 14, discolour 3', 'सीमा: मॉइस्चर 14, डिस्कलर 3'], limits3: ['Limits: 14, 25 and 3', 'सीमा: 14, 25 और 3'],
  freight: ['Freight slip', 'भाड़ा पर्ची'], byItself: ['Comes from the lot number by itself', 'लॉट नंबर से अपने आप आता है'], notChecked: ['The lab has not checked this lot yet', 'लैब ने यह लॉट अभी नहीं जाँचा'], loadBy: ['Loaded by', 'किसने लोड की'], stackAt: ['Stack', 'स्टैक'],
  /* the lab */
  reportAsk: ['Which plant did you check?', 'किस प्लांट की जाँच की?'], runsIt: ['Is it running?', 'प्लांट चल रहा है?'], runIs: [['Running', 'चल रहा है'], ['Stopped', 'बंद है']], stopCounts: ['A stopped plant is a report too.', 'बंद प्लांट की भी रिपोर्ट भेजनी है।'], sentOf2: n => [`${n} of 2 plants sent`, `2 में से ${n} प्लांट की भेजी`], dueAt: a => [`Two plants, due by ${a[0]}`, `दो प्लांट, ${a[1]} तक`],
  whichLot: ['Which lot is it?', 'कौन सा लॉट है?'], lotAsk: ['What did the sample show?', 'नमूने में क्या निकला?'], lotWaits: k => [`Lot ${k} is not checked yet`, `लॉट ${k} की जाँच बाकी`], lotFit: k => [[`Lot ${k} may go`, `लॉट ${k} जा सकता है`], [`Lot ${k} may go, with a price cut`, `लॉट ${k} कटौती के साथ जा सकता है`], [`Lot ${k} should not go yet`, `लॉट ${k} अभी न भेजें`]], sameNo: ['A rejected lot cannot come back under the same number this season.', 'रिजेक्ट हुआ लॉट इस सीजन में उसी नंबर से दोबारा नहीं जा सकता।'],
  /* sacks and printing */
  printAsk: ['What is being printed?', 'क्या छाप रहे हैं?'], forLot: ['For which lot?', 'किस लॉट के लिए?'], onBag: ['This must stand on the bag', 'बोरी पर यह छपना चाहिए'], crop: ['Crop year 2026-27', 'फसल वर्ष 2026-27'], net50: ['Net 50 kg', 'शुद्ध वजन 50 किलो'], contract: ['Contract 0000', 'कॉन्ट्रैक्ट 0000'], firstBag: ['Photo of the first printed bag', 'पहली छपी बोरी का फोटो'], firstWhy: ['One wrong mark sends the whole lot back.', 'एक गलत छपाई से पूरा लॉट वापस आ सकता है।'], whoPrints: ['Who printed?', 'किसने छापा?'], printers: [['Bag in-\u2060charge', 'बारदाना इंचार्ज'], ['Helper', 'हेल्पर']], printMuch: ['How many were printed?', 'कितनी बोरी छपीं?'], printedB: ['Printed', 'छपीं'], spoiled: ['Spoiled', 'खराब हुईं'], unusable: ['Cannot be used', 'काम की नहीं'], ofLot: (k, n) => [`Lot ${k}: ${f(n)} of 580`, `लॉट ${k}: 580 में से ${f(n)}`], oddPrint: (k, n) => [`Lot ${k} needs only ${f(n)} more. Is this right?`, `लॉट ${k} में सिर्फ ${f(n)} और चाहिए। क्या यह सही है?`],
  readyN: n => pl(n, `${f(n)} printed bag ready`, `${f(n)} printed bags ready`, `${f(n)} छपी बोरी तैयार`, `${f(n)} छपी बोरी तैयार`), of580: n => [`${f(n)} of 580`, `580 में से ${f(n)}`], readyIs: ['printed bags ready', 'छपी बोरी तैयार'], nightOk: ['Enough for the night', 'रात के लिए काफी'], nightFew: n => [`${f(n)} too few`, `${f(n)} कम हैं`], printHead: ['Printed bags', 'छपी हुई बोरी'],
  backAsk: ['Which truck takes them back?', 'बोरे कौन सी गाड़ी ले जाएगी?'], backMuch: ['How many went back?', 'कितने बोरे वापस गए?'], backN: ['Given back', 'वापस दिए'], withSlip: ['As on the receipt', 'जितने रसीद में लिखे हैं'], tornOk: ['Torn, accepted', 'फटे, जो मान लिए'], inWriting: ['Only if in writing', 'सिर्फ लिखित में होने पर'], stillOwe: ['Still to give back', 'अभी देने बाकी'], oweN: n => [`${f(n)} still to give back`, `${f(n)} बोरे देने बाकी`], backWhy: ['The receipt is the proof. Without it the sacks count as not given back.', 'रसीद ही सबूत है। उसके बिना बोरे वापस नहीं माने जाते।'], oddBack: x => [`Only ${x} are left to give back. Is this right?`, `सिर्फ ${x} देने बाकी हैं। क्या यह सही है?`],
  govSacks: ['Government sacks', 'सरकारी बोरे'], toBack: ['empty sacks still to give back', 'खाली बोरे देने बाकी'], whereAre: n => [`Where the ${f(n)} sacks are`, `${f(n)} बोरे कहाँ हैं`], withRice: ['Left with rice', 'चावल के साथ गए'], fullPaddy: ['Around paddy in stock', 'स्टॉक के धान में'], fullRice: ['Around rice in stock', 'स्टॉक के चावल में'], emptyNow: ['Empty, to give back', 'खाली, देने बाकी'], toLine: n => n ? [`${f(n)} more reach the line. Under 75% the mill cannot take part next season.`, `सीमा तक ${f(n)} और चाहिए। 75% से कम पर मिल अगले सीजन में काम नहीं कर सकती।`] : ['The mill can take part next season.', 'मिल अगले सीजन में काम कर सकती है।'], heapsHead: ['Empty sacks, heap by heap', 'खाली बोरे, हर ढेर अलग'], heaps: [['Government, new', 'सरकारी, नए'], ['Government, used', 'सरकारी, पुराने'], ['Our own, jute', 'अपने, जूट'], ['Our own, plastic', 'अपने, प्लास्टिक']], heapNote: ['Together the same figure as “Empty bags” in Stock.', 'कुल जोड़ वही है जो स्टॉक में “बारदाना” है।'], backHead: ['What went back', 'जो वापस गया'], backRow: n => [`${f(n)} sacks`, `${f(n)} बोरे`], receiptOk: ['Receipt kept', 'रसीद रखी है'], noBack: ['Nothing went back these days', 'इन दिनों कुछ वापस नहीं गया'],
  riceBag: ['The rice went into', 'चावल किसमें भरा'], restBag: ['Everything else went into', 'बाकी सब किसमें भरा'],
  /* labour */
  jobs4: [['Unloaded', 'अनलोडिंग'], ['Paddy cut', 'हौदी कटाई'], ['Filled, stitched', 'भराई, सिलाई'], ['Loaded', 'लोडिंग']], slipAsk: ['Whose slip is it?', 'किस ठेकेदार की पर्ची है?'], menAsk: ['How many men worked?', 'कितने लोगों ने काम किया?'], men: ['Men', 'लोग'], menN: n => pl(n, `${n} man`, `${n} men`, `${n} आदमी`, `${n} आदमी`), signedPic: ['Photo of the signed slip', 'साइन की हुई पर्ची का फोटो'], hisAsk: ['What did the contractor count?', 'ठेकेदार ने कितना गिना?'], hisCount: ['Contractor\'s count', 'ठेकेदार की अपनी गिनती'], slipsLeft: n => n ? pl(n, `${n} slip to write`, `${n} slips to write`, `${n} पर्ची बनानी बाकी`, `${n} पर्ची बनानी बाकी`) : ['Every slip is written', 'सब पर्ची बन गईं'], ourCount: ['Mill', 'मिल'], agree2: ['Both agree', 'दोनों बराबर'], slipIs: ['Labour slip', 'लेबर पर्ची'], signed: ['Signed by both', 'दोनों के साइन हैं'], notSigned: ['Not signed yet', 'साइन बाकी'], bothSign: ['The contractor\'s own count is typed first. Only then the mill\'s count appears, and both sign.', 'पहले ठेकेदार की गिनती लिखी जाती है। मिल की गिनती उसके बाद दिखती है, फिर दोनों साइन करते हैं।'],
  labourHead: n => [`${rs(n)} for labour`, `लेबर का ${rs(n)}`], sofarS: ['so far today', 'आज अभी तक'], earnedW: ['Earned', 'काम का बना'], paidW: ['Paid', 'दिया'], dueEach: ['Due to each contractor', 'हर ठेकेदार का बाकी'], rateHead: ['Rupees for one bag', 'एक बोरी के रुपये'], rateNote: ['Fixed since 31 December. A new rate counts only from its own day on.', '31 दिसंबर से तय। नया रेट अपनी तारीख से ही लगता है।'], noTwice: ['The bags come from the plants and the trucks, the contractor from the shift list. Nobody counts twice.', 'बोरी की गिनती प्लांट और गाड़ियों से आती है, ठेकेदार शिफ्ट लिस्ट से। किसी को दो बार नहीं गिनना पड़ता।'], bagsW: ['Bags', 'बोरी'], rupees: ['Rupees', 'रुपये'], rateW: ['Rate', 'रेट'], perMan: ['For each man', 'एक आदमी का'], minOk: ['Above the legal ₹484 a day', 'कानूनी ₹484 रोज से ऊपर'], minLow: ['Below the legal ₹484 a day', 'कानूनी ₹484 रोज से कम'], dayPay: ['This day', 'इस दिन का'], dueNow: ['Still due', 'अभी बाकी'], dueWas: ['Due before', 'पहले का बाकी'], noneWork: ['No work on this day', 'इस दिन कोई काम नहीं'],
  whichGang: ['Which contractor?', 'कौन सा ठेकेदार?'], oddDue: x => [`Only ${rs(x)} is due. Is this right?`, `सिर्फ ${rs(x)} बाकी है। क्या यह सही है?`], payFor2: ['What kind of payment?', 'किस तरह का पेमेंट?'], payKinds: [['For work done', 'काम का पैसा'], ['Advance', 'एडवांस']],
  /* shifts and who is in charge */
  shiftAsk: ['Who works in which shift?', 'किस शिफ्ट में कौन?'], shiftNote: ['It starts as a copy of yesterday. Tap a row to change it.', 'सूची बीते कल जैसी शुरू होती है। बदलने के लिए लाइन दबाएँ।'], shiftGo: ['Use this list', 'यही सूची रखें'], twice: x => [`${x[0]} stands in two shifts of the same time`, `${x[1]} एक ही समय की दो शिफ्ट में है`], operator: ['Operator', 'ऑपरेटर'], supN: n => [`Supervisor ${n}`, `सुपरवाइजर ${n}`], opN: n => [`Operator ${n}`, `ऑपरेटर ${n}`], trucksBy: ['Trucks, loading and unloading', 'गाड़ियाँ, लोडिंग और अनलोडिंग'], done1: ['Done', 'हो गया'],
  dutyHead: now => now ? ['Who is on duty today', 'आज किसकी ड्यूटी है'] : ['Who was on duty', 'किसकी ड्यूटी थी'], inCharge: ['Who is in charge of what', 'कौन किसका इंचार्ज'], call: ['Call', 'फोन'], noCall: ['This is a sample, so no call is made.', 'यह नमूना है, फोन नहीं लगेगा।'], with: (a, b) => [`${a[0]}, with ${b[0]}`, `${a[1]}, साथ में ${b[1]}`],
  nobody: ['Nobody named yet', 'अभी कोई तय नहीं'], vacant: [['bill', ['Daily expenses', 'रोज का खर्च']], ['hall', ['Key of the store room', 'स्टोर रूम की चाबी']], ['mill', ['Check of the building work', 'सिविल काम की जाँच']]], placeIs: (s, n) => [`${s}, place ${n}`, `${s}, नंबर ${n}`],
  charge: [['sun', ['Work by day', 'दिन का काम'], ['Head supervisor', 'हेड सुपरवाइजर'], ['two contractors and four helpers', 'दो ठेकेदार और चार हेल्पर']], ['clock', ['Work by night', 'रात का काम'], ['Night supervisor', 'नाइट सुपरवाइजर'], ['one contractor', 'एक ठेकेदार']], ['mill', ['Machines', 'मशीनें'], ['Foreman', 'फोरमैन'], ['four operators and three helpers', 'चार ऑपरेटर और तीन हेल्पर']], ['hall', ['Government work', 'सरकारी काम'], ['Government in-\u2060charge', 'सरकारी काम के इंचार्ज'], ['the lab', 'लैब']], ['bags', ['Sacks and printing', 'बारदाना और छपाई'], ['Bag in-\u2060charge', 'बारदाना इंचार्ज'], ['three helpers', 'तीन हेल्पर']], ['bill', ['Bills and buying', 'बिल और खरीदारी'], ['Accounts', 'हिसाब-किताब'], ['one buyer', 'एक खरीदने वाला']], ['truck', ['Gate', 'गेट'], ['Guard', 'गार्ड'], ['two more guards, in turns', 'दो और गार्ड, बारी-बारी']]],
});

/* ---------- Staff: what is entered ---------- */
// kinds of box: figures before the point, figures after it, the unit. Weights keep two decimals (one kilo), lab readings and hours one
const KIND = {bags: [5, 0, W.units[0]], load: [3, 2, W.units[1]], qtl: [4, 2, W.units[1]], rs: [8, 0, W.uRs], pc: [2, 1, W.uPc], meter: [7, 0, W.uUnit], hours: [5, 1, W.uHour], pin: [4, 0, W.uPin]};
const num = (kind, v) => { const d = KIND[kind][1], [a, b = ''] = v.split('.'); return a * 10 ** d + +b.padEnd(d, '0'); };   // "276.5" quintals is 27650 kilograms, read from its digits
const fig = (kind, n, v) => kind === 'pin' ? '•'.repeat(v.length) : [f, x => f(x / 10), q][KIND[kind][1]](n), typed = v => { const [a, b] = v.split('.'); return f(+a) + (b == null ? '' : '.' + b); };
const GOODS = ['rice', 'bran', 'broken', 'nonsort', 'khanda', 'murgi', 'murgiH', 'rej', 'disc', 'resort', 'rice2', 'husk'], LOOSE = GOODS.length - 1, METER = 4821350, HOURS = 12345;   // husk goes loose, the rest in bags. The last readings of the two meters
const MINE = 0, mine = () => T.runs[MINE], before = () => Y.runs[MINE];                            // the sample opens the old plant's day shift. The other three shifts have the same pages
const SOFT = ['bran', 'murgi', 'murgiH'], FILLS = MADE.filter(p => p !== 'resort');               // bags whose weight changes with their size; what the plant fills. Resort comes only from a second run
const three = l => Array.from({length: Math.ceil(l.length / 3)}, (_, k) => l.slice(k * 3, k * 3 + 3)), adds = (n, v) => { const l = n.filter(Boolean).map(f); const s = v.includes('') ? (l.length ? [...l, '…'].join(' + ') : '–') : l.length > 1 ? `${l.join(' + ')} = ${f(add(n))}` : l[0] || '0'; return s.length > 26 ? f(add(n)) : s; };
const inNow = () => T.gate.filter(g => !g.out), atGate = w => noSlip(TODAY).filter(g => g.w === w);   // trucks inside; trucks the guard wrote down that still need a slip. w: what they carry
const plates = w => [...new Set([...atGate(w).map(g => g.no), ...[5, 6].flatMap(i => D[i].trucks.map((_, k) => plate(i, k))).slice(-3).filter(no => !inNow().some(g => g.no === no))])].slice(0, 3), waits = () => D.flatMap(d => d.outs.filter(o => o.there == null)), owing = () => D.flatMap((d, i) => d.outs.filter(o => o.w !== 'rice' && !o.paid).map(o => ({o, i}))), unpaid = () => unpaidOn(TODAY);
const loadName = o => o.lot ? W.lotTo(o.lot, W.to[o.to]) : W[o.w], loadText = o => o.n ? W.load(o.n, q(o.kg)) : W.loose(q(o.kg)), soft = x => `<span class="soft">${h(x)}</span>`, big = x => `<b>${h(x)}</b>`;
const minus = (a, b) => `${a ? typed(a) : '…'} − ${b ? typed(b) : '…'}`;

// One entry: facts are choices, photos and words on a first page; boxes are figures on the number screen, up to three at a time.
// help: the small line in a box. odd: a question when a figure looks wrong. sum: the white line under the boxes. brief: what the list says once it is done.
// A box with a name (its fifth part) keeps its figure when other boxes come or go. many 1: one after the other; 2: opens as new each time.
// then: whose turn it is when the next entry is of the same kind.
// daily entries count as "left today" until they are sent. The others are written whenever something happens; wait says when one is due.
const report = r => ({i: 'lab', tab: 'lab', ask: W.reportAsk, asks2: W.labAsk, wait: () => !E.all(), all: () => T.labs[r].every(Boolean), then: () => W.plants[T.labs[r].findIndex(x => !x)], brief: () => { const n = T.labs[r].filter(Boolean).length; return n ? W.sentOf2(n) : W.dueAt(at(DUE[r])); },
  start: () => { const p = T.labs[r].findIndex(x => !x); return p < 0 ? {} : {p}; }, ends: x => x.run, many: r > 1 ? 1 : 0, preset: r < 2 && {vals: T.labs[r][1].v.map(pc), f: {p: 1, run: 0, chem: 0}},
  facts: x => [{k: 'p', as: 'pick', o: W.plants, must: 1}, {k: 'run', as: 'pick', t: W.runsIt, o: W.runIs, must: 1, s: x.run ? W.stopCounts : ''}, !x.run && {k: 'chem', as: 'pick', t: W.chemAsk, o: W.chemIs, must: 1}],
  boxes: x => x.run ? [] : [[[W.paddy, W.upTo22, 'grain', 'pc'], [W.rice, W.good, 'sack', 'pc'], [W.disc, W.badGrain, 'lab', 'pc']], [1, 2].map(n => [W.husker(n), W.brokenRice, 'grain', 'pc']), [1, 2, 3].map(n => [W.polisher(n), W.brokenRice, 'grain', 'pc']), [[W.silky, W.over40, 'grain', 'pc'], [W.final, W.upTo25, 'sack', 'pc']]],
  odd: (k, n) => k === 9 && n[9] > 250 ? W.oddFinal : k === 1 && n[1] > 150 ? W.oddWet : n[k] > 600 && W.oddPc, sum: (n, v, p) => soft([W.good, W.rises, W.rises, W.limitIs][p]),
  after: () => { const v = nums(), p = k => pc(v[k]) + '%'; return `<p class="msg">${t(W.forGroup)}</p><p class="bubble"><b>${t(words2(W.plants[E.f.p], low(W.rounds[r])))}</b><br>${E.f.run ? t(W.itStands) : [[W.husker(1), p(3)], [W.husker(2), p(4)], [W.moistOf(W.paddy), p(0)], [W.moistOf(W.rice), p(1)], ...[1, 2, 3].map(n => [W.polisher(n), p(4 + n)]), [W.silky, p(8)], [W.final, p(9)], [W.disc, p(2)], [W.chem, W.chemIs[E.f.chem]]].map(([a, b]) => `${t(a)}: ${t(b)}`).join('<br>')}</p><button class="plain" data-act="send">${ic('chat')}${t(W.send)}</button>`; },
  save: (v, x) => { const l = T.labs[r]; if (E.p) l[E.p.k] = E.p.was; E.p = {k: x.p, was: l[x.p]}; l[x.p] = x.run ? {off: 1} : {v, chem: x.chem}; }});   // sent for the wrong plant and then changed: the first plant gets back what it had
const truckOdd = (k, n, most) => { const each = one(n[1] / n[0]), gap = Math.abs(gapOf(n)); return k === 1 ? n[0] && (each < 30 || each > most) && W.oddBag(f(each)) : k === 2 && n[1] && gap > n[1] * .02 && W.oddGap(q(gap)); };
const truckSum = (n, [, a, b]) => a && b && Math.abs(gapOf(n)) <= n[1] * .05 ? soft(`${q(n[1])} − ${q(n[2])}`) + gapChip(n) : soft(W.gap) + big(a || b ? minus(a, b) : '–'), truckEnd = () => { const v = nums(); return pair([two(q(v[1]), W.sender), ''], [two(q(v[2]), W.mill), ''], gapMark(v)); };
const LOAD = [[W.bagCount, '', 'sack', 'bags', 'n'], [W.sender, W.theirSlip, 'out', 'load', 'a'], [W.mill, W.ourSlip, 'in', 'load', 'b']], bothSlips = {as: 'photo', t: W.slips, o: [['p1', W.theirs], ['p2', W.ours]]}, slipNext = w => { const [g] = atGate(w); return g && words2([g.no, g.no], low(W.noSlipYet)); };
const govt = x => x.from < 2, sackOf = x => govt(x) ? x.sg : x.so;                                 // government sacks are new or used, those of our own paddy jute or plastic
const openLot = () => { const l = lotPrint(TODAY); let k = FIRST; while (l[k] >= LOT) k++; return k; }, lotOf = x => (x.l ?? openLot()) + (x.x || 0);   // the first lot whose bags are not all printed
const JOBS = [0, 1, 2, 3], onDuty = () => GANGS.filter(g => add(worked(TODAY)[g])), noPaper = () => onDuty().filter(g => !T.slips?.[g]);   // contractors who worked today; those without a slip
Object.assign(ENTRY, {
  cut: {i: 'grain', ask: W.cutAsk, asks2: [W.cutAsk, W.broughtAsk], none: 1, daily: 1, was: () => [...before().cut, before().brought],
    boxes: () => [KINDS.map((_, k) => [W.kinds[k], W.paddy, k > 1 ? 's-hand' : 's-machine', 'bags']), [[W.brought, W.before, 'sack', 'qtl']]],
    odd: (k, n) => { const have = k > 2 ? stock(TODAY, 1).brought[3] + mine().brought : stock(TODAY)[KINDS[k]][3] + mine().cut[k], all = add(n.slice(0, 3)), was = add(before().cut);
      return n[k] > have ? (k > 2 ? W.oddLoose(q(have)) : W.oddStock(f(have))) : k === 2 && (all > was * 1.5 || all < was * .5) && W.odd(f(was)); },   // one shift cuts one kind, the next another: only the sum is compared
    sum: (n, v, p) => p ? soft(W.before) + big(v[3] && v[3] !== 'none' ? typed(v[3]) : '–') : soft(W.total) + big(adds(n.slice(0, 3), v.slice(0, 3))),
    save: ([a, b, c, brought]) => { Object.assign(mine(), {cut: [a, b, c], brought}); T.typed = 1; }, brief: () => W.bagsN(add(mine().cut))},
  fill: {i: 'sack', ask: W.fillWhat, asks2: [W.fillAsk], none: 1, daily: 1, start: () => ({...Object.fromEntries(FILLS.filter(p => filled(before(), p)).map(p => [p, 1])), kbran: 40, kmurgi: 40, kmurgiH: 40, b0: 0, b1: 0}),
    facts: x => [{k: 'what', as: 'many', o: FILLS.map(p => [p, W[p]]), must: 1, s: W.likeBefore}, SOFT.some(p => x[p]) && {as: 'count', t: W.bagKg, o: SOFT.filter(p => x[p]).map(p => ['k' + p, W[p], 30, 50])},
      x.rice && {k: 'b0', as: 'pick', t: W.riceBag, o: W.heaps.slice(0, 2)}, {k: 'b1', as: 'pick', t: W.restBag, o: W.heaps.slice(2)}],
    was: () => E.flat.map(b => filled(before(), b[4])), boxes: x => three(FILLS.filter(p => x[p]).map(p => [W.box[p][0], SOFT.includes(p) ? W.perBag(x['k' + p]) : W.box[p][1], 'sack', 'bags', p])),
    sum: n => soft(W.total) + big(add(n) ? W.bagsN(add(n)) : '–'), brief: () => words2(W.bagsN(filled(mine(), 'rice')), W.rice),
    save: (n, x) => Object.assign(mine(), {fill: Object.fromEntries(E.flat.map((b, k) => [b[4], n[k]])), kg: Object.fromEntries(SOFT.map(p => [p, x['k' + p]])), bags: [x.b0 || 0, (x.b1 || 0) + 2]})},
  meter: {i: 'bolt', ask: W.meterAsk, daily: 1, boxes: () => [[[W.meterNow, W.onPanel, 'bolt', 'meter'], [W.hourNow, W.onMotor, 'clock', 'hours']]], help: (k, n, set) => set ? W.last(k ? f(HOURS / 10) : f(METER)) : E.flat[k][1],
    odd: (k, n) => { const m = (n[1] - HOURS) * 6; return !k ? (n[0] <= METER || n[0] > METER + 12000) && W.oddMeter(f(METER)) : m <= 0 ? W.oddMeter(f(HOURS / 10)) : Math.abs(m - ran(TODAY, MINE)) > 30 && W.oddHours(dur(m), dur(ran(TODAY, MINE))); },
    sum: n => E.row ? soft(W.ranShift) + big(n[1] > HOURS ? dur((n[1] - HOURS) * 6) : '–') : soft(W.usedToday) + big(n[0] > METER ? f(n[0] - METER) : '–'), save: n => { T.units = n[0] - METER; mine().hours = n[1] - HOURS; }, brief: () => W.used(f(T.units))},
  set: {i: 'grid', ask: W.setAsk, many: 2, start: () => ({pol: mine().pol - 1, silky: mine().silky}), brief: () => words2(W.polN(mine().pol), W.silkyIs[mine().silky]),
    facts: () => [{k: 'pol', as: 'pick', t: W.polAsk, o: [1, 2, 3].map(n => [n, n].map(String))}, {k: 'silky', as: 'pick', t: W.silky, o: W.onOff, s: W.onlyNew}], save: (n, x) => Object.assign(mine(), {pol: x.pol + 1, silky: x.silky})},
  rerun: {i: 'mill', ask: W.rerunAsk, asks2: [W.rerunHow], many: 1, brief: () => T.again.length ? W.times(T.again.length) : W.rerunFor, facts: () => [{k: 'x', as: 'list', must: 1, o: W.rerunOf.map(([a, b], k) => ({i: ['grain', 'sack'][k], t: a, s: b}))}],
    boxes: x => [x.x ? [[W.wentIn, W.rej, 'in', 'bags', 'in'], [W.resort, W.box.rice[0], 'out', 'bags', 'out'], [W.rejLeft, W.rej, 'sack', 'bags', 'back']] : [[W.wentIn, W.box.murgiH[0], 'in', 'bags', 'in1'], [W.cameClean, W.box.murgi[0], 'out', 'bags', 'out1']]],
    odd: (k, n) => { const p = again2(), have = stock(TODAY)[p][3] + (E.p ? E.p[1] - E.p[3] : 0), l = D.flatMap(d => d.again).filter(a => a[0] === p && a !== E.p), usual = Math.round(add(l.map(a => a[2])) / add(l.map(a => a[1])) * 100);
      return !k ? n[0] > have && W.oddStock(f(have)) : n[1] + (n[2] || 0) > n[0] ? W.oddMore : k === 1 && Math.abs(n[1] / n[0] * 100 - usual) > 15 && W.oddUsual(usual); },
    sum: n => { const gone = n[0] - n[1] - (n[2] || 0), ok = n[0] && n[1] && gone >= 0; return soft(E.f.x ? W.lostIn : W.huskGone) + big(!ok ? '–' : E.f.x ? W.bagsN(gone) : W.kgs(f(gone * BAG.murgi / 100))); },
    save: ([a, b, c = 0]) => { const x = [again2(), a, b, c]; E.p ? Object.assign(E.p, x) : T.again.push(E.p = x); }, after: () => pair([two(f(E.p[1]), W.wentIn, W[E.p[0]]), ''], [two(f(E.p[2]), W.cameOut, W[AGAIN[E.p[0]]]), ''])},
  hand: {i: 'person', ask: W.handAsk, go: W.handGo, daily: 1, brief: () => T.hand.seen ? W.seenAt(at(T.hand.seen)) : W.notSeen, title: W.handDone, shows: W.nightSees,
    facts: x => [{as: 'html', html: handNow()}, {k: 'ok', as: 'pick', t: W.handOk, o: W.handYes, must: 1}, x.ok && {k: 'what', as: 'many', t: W.whatOdd, o: W.odds.map((w, k) => ['o' + k, w]), must: 1}, x.ok && x.o5 && {k: 'note', as: 'words', t: W.inWords}],
    save: (n, x) => T.hand = {at: clock(), odd: x.ok ? W.odds.map((_, k) => k).filter(k => x['o' + k]) : [], note: x.ok && x.o5 ? x.note : ''},
    after: () => handNow() + (T.hand.seen ? '' : `<p class="foot">${t(W.whoSaw)}</p>`), main: () => !T.hand.seen && goBtn(W.iSaw, 'data-act="saw"', 'tick')},

  gatein: {i: 'truck', tab: 'trucks', ask: W.gateAsk, go: W.gateGo, title: W.gateDone, shows: W.gateShows, many: 1, facts: () => [{k: 'no', as: 'text', t: W.plateAsk, o: plates(), must: 1}, {k: 'gw', as: 'pick', t: W.carriesAsk, o: W.carries, must: 1}, {as: 'photo', t: W.truckPic, o: [['p1', W.take]]}],
    save: (n, x) => { if (E.p) Object.assign(E.p, {no: x.no, w: x.gw}); else T.gate.push(E.p = {no: x.no, w: x.gw, at: clock()}); }},
  truckin: {i: 'in', tab: 'trucks', ask: W.whichTruck, asks2: [W.truckAsk, W.splitAsk], many: 1, wait: () => atGate(0).length, brief: () => slipNext(0) || W.trucksIn(T.trucks.length), start: () => ({bad: 0}),
    facts: x => [{k: 'no', as: 'text', t: W.plateAsk, o: plates(0), must: 1}, {k: 'from', as: 'pick', t: W.fromWhere, o: W.from.slice(0, 4), must: 1}, x.from != null && {k: govt(x) ? 'sg' : 'so', as: 'pick', t: W.sacksAsk, o: W.sackKinds[+!govt(x)], must: 1},
      {k: 'plant', as: 'pick', t: W.plantAsk, o: W.plants, v: x.from == null ? null : +govt(x), s: W.gangUnloads(dutyOf(TODAY).load.g)}, govt(x) && {k: 'order', as: 'words', t: W.orderNo}, {as: 'count', o: [['bad', W.discAsk, 0, 99]]}, bothSlips],
    boxes: x => [LOAD, sackOf(x) === 2 && [[govt(x) ? W.newOnes : W.juteOnes, '', 'bags', 'bags', 'mix']]].filter(Boolean), help: (k, n, set) => !k ? W.truckNo(E.f.no) : k > 2 ? W.ofBags(f(n[0])) : set && n[0] ? W.perBag(one(n[k] / n[0])) : E.flat[k][1],
    odd: (k, n) => k > 2 ? n[3] > n[0] && W.oddMix(f(n[0])) : truckOdd(k, n, 50), sum: (n, v, p) => p ? soft(W.theRest) + big(f(Math.max(n[0] - n[3], 0))) : truckSum(n, v), after: truckEnd,
    save: ([n, a, b, mix], x) => { const s = sackOf(x); E.n ??= T.trucks.length; T.trucks[E.n] = [n, a, b, {...x, plant: x.plant ?? +govt(x), fresh: s > 1 ? mix : s ? 0 : n, at: clock()}]; const o = NOBILL.find(b => b.n === E.n); if (o) NOBILL.splice(NOBILL.indexOf(o), 1); if (!govt(x)) NOBILL.push({day: TODAY, no: x.no, at: b, n: E.n}); }},
  ricein: {i: 'sack', tab: 'trucks', ask: W.riceAsk, asks2: [W.riceMuch, W.riceHow], many: 1, wait: () => atGate(1).length, brief: () => slipNext(1) || W.riceFor,
    facts: () => [{k: 'no', as: 'text', t: W.plateAsk, o: plates(1), must: 1}, {k: 'chem', as: 'pick', t: W.freshAsk, o: W.freshIs, must: 1, s: W.freshHow}, bothSlips], boxes: () => [LOAD, [[W.moist, W.upTo14, 'grain', 'pc'], [W.disc, W.upTo3, 'lab', 'pc']]],
    help: (k, n, set) => k > 2 ? E.flat[k][1] : ENTRY.truckin.help(k, n, set), odd: (k, n) => k === 3 ? n[3] > 150 && W.oddWet : k > 3 ? n[4] > 30 && W.oddDisc : truckOdd(k, n, 55), sum: (n, v, p) => p ? soft(W.limits) : truckSum(n, v), after: truckEnd,
    save: ([n, a, b, m, dis], x) => { E.n ??= T.trucks.length; T.trucks[E.n] = [n, a, b, {...x, from: 4, m, dis, at: clock()}]; }},
  truckout: {i: 'out', tab: 'trucks', ask: W.whatOut, asks2: [W.outAsk], many: 1, wait: () => atGate(2).length, brief: () => slipNext(2) || W.wentN(T.outs.length),
    facts: x => { const lot = E.o?.lot || nextLot(); return [{k: 'w', as: 'pick', o: GOODS.map((g, k) => k ? W[g] : W.lotN(lot)), must: 1}, x.w === 0 && {k: 'to', as: 'pick', t: W.toWhere, o: W.to.slice(0, 2), must: 1},
      x.w === 0 && {as: 'html', html: list([x.to != null && row({i: 'hall', t: W.place(x.to, ...spotOf(lot)), s: W.byItself}), !CHECK[lot] && row({i: 'bang', t: W.notChecked}, '', 'amber')].filter(Boolean))}, {k: 'no', as: 'text', t: W.plateAsk, o: plates(2), must: 1}, {as: 'photo', t: W.slips, o: [['p1', W.ours], ['p2', W.freight]]}]; },
    boxes: x => [[x.w < LOOSE && [W.bagCount, '', 'sack', 'bags'], [W.ourW, W.ourSlip, 'out', 'load']].filter(Boolean)], help: (k, n, set) => !k && E.f.w < LOOSE ? W.truckNo(E.f.no) : set && E.f.w < LOOSE && n[0] ? W.perBag(one(n[1] / n[0])) : W.ourSlip,
    odd: (k, n) => { if (E.f.w === LOOSE) return; const have = stock(TODAY)[GOODS[E.f.w]][3], each = one(n[1] / n[0]); return !k ? (!E.f.w && n[0] !== LOT ? W.oddLot : n[0] > have && W.oddStock(f(have))) : n[0] && (each < 30 || each > 55) && W.oddBag(f(each)); },
    sum: (n, v) => E.f.w < LOOSE && n[0] && n[1] ? soft(W.oneBag) + big(W.kgs(one(n[1] / n[0]))) : soft(W.units[1]) + big(v.at(-1) ? typed(v.at(-1)) : '–'),
    save: (n, x) => { const lot = x.w ? 0 : E.o?.lot || nextLot(), o = {w: GOODS[x.w], lot, to: x.w ? 2 : x.to, n: x.w < LOOSE ? n[0] : 0, kg: n.at(-1), no: x.no, p1: x.p1, p2: x.p2, at: clock()}; if (E.o) { T.outs.splice(T.outs.indexOf(E.o), 1); if (!lot) delete GOV[E.o.lot]; } T.outs.push(E.o = o); if (lot) GOV[lot] = [TODAY]; }},
  reach: {i: 'hall', tab: 'trucks', ask: W.whichLoad, asks2: [W.thereAsk], many: 1, wait: () => waits().length, brief: () => W.waitN(waits().length),
    facts: () => [{k: 'x', as: 'list', must: 1, o: waits().map(o => ({i: 'truck', t: loadName(o), s: loadText(o)})), no: W.nothingWaits}], boxes: () => [[[W.thereW, W.theirSlip, 'in', 'load']]],
    pick: x => E.o = waits()[x.x], help: () => W.ourWas(q(E.o.kg)), odd: (k, [n]) => Math.abs(n - E.o.kg) > E.o.kg * .02 && W.oddGap(q(Math.abs(n - E.o.kg))),
    sum: ([n], [v]) => v && Math.abs(n - E.o.kg) <= E.o.kg * .05 ? soft(`${q(E.o.kg)} − ${q(n)}`) + gapChip([0, E.o.kg, n]) : soft(W.gap) + big(`${q(E.o.kg)} − ${v ? typed(v) : '…'}`), after: () => pair([two(q(E.o.kg), W.ourW), ''], [two(q(E.o.there), W.thereW), ''], gapMark([0, E.o.kg, E.o.there])),
    save: ([n]) => { if (E.o.lot && E.o.there == null) GOV[E.o.lot].push(TODAY); E.o.there = n; }},

  print: {i: 'bags', tab: 'bags', ask: W.printAsk, asks2: [W.printMuch], none: 1, many: 1, wait: () => ready(TODAY) < nightUse(TODAY), brief: () => W.readyN(ready(TODAY)), start: () => ({l: openLot()}),
    facts: x => [{k: 'x', as: 'pick', t: W.forLot, o: [0, 1, 2].map(k => W.lotN(lotOf({l: x.l}) + k)), must: 1}, {k: 'to', as: 'pick', t: W.toWhere, o: W.to.slice(0, 2), must: 1}, x.x != null && x.to != null && {as: 'html', t: W.onBag, html: `<p class="stamp"><b>${t(W.to[x.to])}</b>${[W.crop, W.net50, W.contract, W.lotN(lotOf(x))].map(w => `<span>${t(w)}</span>`).join('')}</p>`},
      {as: 'photo', t: W.firstBag, s: W.firstWhy, o: [['p1', W.take]]}, {k: 'who', as: 'pick', t: W.whoPrints, o: W.printers, must: 1}],
    boxes: () => [[[W.printedB, '', 'bags', 'bags'], [W.spoiled, W.unusable, 'bang', 'bags']]], help: k => k ? W.unusable : W.ofLot(lotOf(E.f), E.had()), had: () => (lotPrint(TODAY)[lotOf(E.f)] || 0) - (E.p && E.p[0] === lotOf(E.f) ? E.p[1] - E.p[2] : 0),
    odd: (k, n) => k ? n[1] > n[0] && W.oddMore : n[0] > (LOT - E.had()) * 1.05 && W.oddPrint(lotOf(E.f), LOT - E.had()), sum: n => soft(W.readyIs) + big(f(ready(TODAY) - (E.p ? E.p[1] - E.p[2] : 0) + n[0] - n[1])),
    save: ([n, bad], x) => { const v = [lotOf(x), n, bad, x]; if (E.p) E.p.splice(0, 9, ...v); else T.print.push(E.p = v); }, after: () => { const n = ready(TODAY), m = nightUse(TODAY); return `<p class="hint ${n < m ? 'amber' : ''}">${ic(n < m ? 'bang' : 'tick')}${t(words2(W.readyN(n), low(n < m ? W.nightFew(m - n) : W.nightOk)))}</p>`; }},
  giveback: {i: 'out', tab: 'bags', ask: W.backAsk, asks2: [W.backMuch], none: 1, many: 1, brief: () => W.oweN(sacks(TODAY).owe), owe: () => sacks(TODAY).owe + (E.p ? E.p[0] + E.p[1] : 0),
    facts: () => [{k: 'no', as: 'text', t: W.plateAsk, o: plates(2), must: 1}, {as: 'photo', t: W.receipt, s: W.backWhy, o: [['p1', W.take]]}], boxes: () => [[[W.backN, W.withSlip, 'out', 'bags'], [W.tornOk, W.inWriting, 's-hand', 'bags']]], help: k => E.flat[k][1],
    odd: (k, n) => n[0] + n[1] > E.owe() && W.oddBack(f(E.owe())), sum: n => soft(W.stillOwe) + big(f(Math.max(E.owe() - n[0] - n[1], 0))), save: ([n, torn], x) => { const v = [n, torn, x.no, x]; if (E.p) E.p.splice(0, 9, ...v); else T.back.push(E.p = v); }, after: () => { const s = sacks(TODAY); return `<p class="hint ${s.need ? 'amber' : ''}">${ic(s.need ? 'bang' : 'tick')}${t(words2(W.sackHead(s.pc), low(s.need ? W.line75 : W.over75)))}</p>`; }},

  shift: {i: 'grid', tab: 'duty', ask: W.shiftAsk, go: W.shiftGo, daily: 1, facts: () => { const u = T.duty || dutyOf(TODAY), two2 = ['s', 'o'].flatMap(k => [0, 1].filter(s => u.at[s][k] === u.at[s + 2][k]).map(s => W.twice([W.supN, W.opN][+(k === 'o')](u.at[s][k] + 1)))); return [{as: 'html', s: W.shiftNote, html: shiftCards(u, 1) + two2.map(w => `<p class="hint amber">${ic('bang')}${t(w)}</p>`).join('')}]; },
    save: () => T.duty ??= structuredClone(dutyOf(TODAY)), brief: () => W.agree},
  slip: {i: 'gang', tab: 'labour', ask: W.slipAsk, asks2: [W.hisAsk], none: 1, many: 1, wait: () => noPaper().length, then: () => W.gangN(noPaper()[0]), brief: () => W.slipsLeft(noPaper().length), start: () => ({men: 8}),
    facts: () => [{k: 'x', as: 'pick', o: onDuty().map(W.gangN), must: 1}, {as: 'count', t: W.menAsk, s: W.bothSign, o: [['men', W.men, 1, 40]]}], jobs: x => x.x == null ? [] : JOBS.filter(j => worked(TODAY)[onDuty()[x.x]][j]),
    boxes: x => three(ENTRY.slip.jobs(x).map(j => [W.jobs4[j], W.hisCount, ['in', 'grain', 'sack', 'out'][j], 'bags', 'j' + j])), help: () => W.hisCount, sum: n => soft(W.total) + big(add(n) ? W.bagsN(add(n)) : '–'),
    save: (n, x) => { const g = onDuty()[x.x], l = [0, 0, 0, 0]; E.jobs(x).forEach((j, k) => l[j] = n[k]); T.slips ??= {}; if (E.o != null) delete T.slips[E.o]; T.slips[E.o = g] = {men: x.men, n: l, x}; }, after: () => slipBody(TODAY, E.o) + FACT.photo({o: [['p1', W.signedPic]]}, 0, E.f)},
  count: {i: 'sack', ask: W.countAsk, none: 1, daily: 1, boxes: () => [[[W.labourBook, W.cutThere, 'grain', 'bags'], [W.empty, W.shaken, 'sack', 'bags'], [W.torn, W.toStitch, 's-hand', 'bags']]], help: k => E.flat[k][1],
    sum: (n, [a, b]) => soft(W.gap) + big(a || b ? `${a ? f(n[0]) : '…'} − ${b ? f(n[1]) : '…'}${a && b ? ' = ' + f(Math.abs(n[0] - n[1])) : ''}` : '–'), save: n => T.count = n, brief: () => apart(T) ? W.apart(apart(T)) : W.agree,
    after: () => `<div class="card box lav"><div class="hd"><h2>${t(W.threeCounts)}</h2>${chip(apart(T) ? W.apart(apart(T)) : W.agree, apart(T))}</div>${counts3(cutOf(T), T.count)}<p class="soft" style="margin-top:12px">${t(W.whyThree)}</p></div>`},   // the supervisor's figure appears only now, after both counts are typed
  close: {i: 'tick', ask: W.closeAsk, daily: 1, go: W.sendEve, start: () => ({in: T.plan.in || 0, pay: T.plan.pay || 0}),
    facts: x => [{as: 'html', html: `<div class="card box lav"><div class="hd"><h2>${t(W.threeCounts)}</h2>${T.count ? chip(apart(T) ? W.apart(apart(T)) : W.agree, apart(T)) : ''}</div>${counts3(T.count ? cutOf(T) : null, T.count || [])}${T.count ? '' : goBtn(W.enterCount, 'data-go="count"', 'sack')}</div>`},
      {as: 'html', t: W.missing, html: list(late().length ? late().map(r => row({i: ROLE[r].i, t: W.roles[r], s: W.toEnter(dueIn(r).length)}, '', 'amber')) : [row({i: 'tick', t: W.allIn}, '', 'lime')])},
      T.noHusk && !left(T, 'w', 'husk') && {k: 'husk', as: 'pick', t: W.huskAsk, o: [W.huskNo, W.huskYes], must: 1}, {as: 'count', t: W.forTomorrow, o: [['in', W.loadsIn, 0, 9], ['pay', W.billsDue, 0, 9]]}, {k: 'lot', as: 'pick', t: W.lotGoes(nextLot()), o: W.yesNo, must: 1}, {as: 'photo', t: W.godown, s: W.picNote, o: [['pic', W.take]]}],
    save: (n, x) => { T.plan = {in: x.in, pay: x.pay, lot: x.lot ? 0 : nextLot()}; if (!x.husk) T.noHusk = 0; T.eve = at(clock()); if (x.pic) GODOWN = x.pic; }, brief: () => W.eveSent(T.eve), title: W.closed, after: () => `<p class="msg">${t(W.theyGet)}</p><p class="bubble">${story()}</p><p class="foot">${t(W.fullAt)}</p>`},
  news: {i: 'bang', ask: W.newsAsk, go: W.newsSend, many: 1, brief: () => NEWS ? W.sentAt(NEWS.at) : W.newsFor, facts: () => [{k: 'x', as: 'list', must: 1, s: W.newsTo, o: W.newsIs.map((t, k) => ({i: ['bolt', 'bang', 'sack', 'hall', 'chat'][k], t}))}],
    save: (n, x) => NEWS = {k: x.x, at: at(clock())}},

  bill: {i: 'bill', tab: 'money', ask: W.billFor, asks2: [W.billAsk], many: 1, wait: () => NOBILL.length, brief: () => W.noBills(NOBILL.length),
    facts: () => [{k: 'x', as: 'list', must: 1, o: NOBILL.map(b => ({i: 'truck', t: [b.no, b.no], s: words2(short(b.day), W.loose(q(b.at)))})), no: W.noBills(0)}, NOBILL.length && {as: 'photo', t: W.photoBill, o: [['p1', W.take]]}],
    pick: x => E.o = NOBILL[x.x], boxes: () => [[[W.weight, W.onBill, 'bill', 'load'], [W.amount, W.fullSum, 'money', 'rs']]], help: (k, n, set) => !k ? (set ? W.came1(q(E.o.at)) : W.onBill) : set && n[0] ? W.rate(Math.round(n[1] / n[0] * 100)) : W.fullSum,
    odd: (k, n) => { const r = n[1] / n[0] * 100; return !k ? Math.abs(n[0] - E.o.at) > E.o.at * .1 && W.oddGap(q(Math.abs(n[0] - E.o.at))) : (r < 1500 || r > 3500) && W.oddRate(rs(Math.round(r))); },
    sum: (n, [a]) => a && Math.abs(n[0] - E.o.at) < E.o.at * .1 ? soft(W.arrivedKg) + gapChip([0, E.o.at, n[0]]) : soft(W.arrivedKg) + big(q(E.o.at)),
    save: ([kg, sum], x) => { if (E.b) return Object.assign(E.b, {kg, sum}); NOBILL.splice(NOBILL.indexOf(E.o), 1); BILLS.push(E.b = {day: E.o.day, no: E.o.no, at: E.o.at, kg, sum, pays: [], pic: x.p1, typed: 1}); }},
  pay: {i: 'out', tab: 'money', ask: W.payFor, asks2: [W.payAsk], many: 1, brief: () => W.payHead(add(unpaid().map(b => leftOf(b, TODAY)))),
    facts: () => [{k: 'x', as: 'list', must: 1, o: unpaid().map(b => ({i: 'bill', t: W.billOf(short(b.day)), s: W.leftIs(leftOf(b, TODAY))})), no: W.payHead(0)}, ...unpaid().length ? [{k: 'how', as: 'pick', t: W.howPaid, o: W.ways, must: 1}, {as: 'photo', t: W.receipt, o: [['p1', W.take]]}] : []],
    pick: x => E.o = unpaid()[x.x], boxes: () => [[[W.amount, W.paidNow, 'money', 'rs']]], help: () => W.leftIs(E.left()), left: () => leftOf(E.o, TODAY) + (E.p ? E.p[1] : 0), odd: (k, [n]) => n > E.left() && W.oddPay(E.left()),
    sum: ([n]) => soft(W.leftPay) + big(n && n <= E.left() ? rs(E.left() - n) : rs(E.left())), save: ([n], x) => { if (E.p) E.p[1] = n; else E.o.pays.push(E.p = [TODAY, n, x.how]); }},
  got: {i: 'in', tab: 'money', ask: W.gotFor, asks2: [W.gotAsk], many: 1, brief: () => { const n = add(income(TODAY).map(x => x.day === TODAY ? x.a : 0)); return n ? W.sumToday(n) : W.noneGot; },
    facts: () => [{k: 'x', as: 'list', must: 1, o: [...owing().map(({o, i}) => ({i: 'sack', t: saleName(o.w), s: words2(short(i), loadText(o))})), {i: 'money', t: W.otherSale}]}, {k: 'how', as: 'pick', t: W.howPaid, o: W.ways, must: 1}],
    pick: x => E.o = owing()[x.x]?.o, boxes: () => [[[W.amount, W.gotNow, 'money', 'rs']]], sum: ([n]) => E.o && n ? soft(W.loose(q(E.o.kg))) + big(W.rate(Math.round(n / E.o.kg * 100))) : soft(W.amount) + big(n ? rs(n) : '–'),
    save: ([a]) => { if (E.o) E.o.paid = [TODAY, a]; else if (E.p) E.p.a = a; else EXTRA.push(E.p = {day: TODAY, a, t: W.otherSale}); }},
  spent: {i: 'bill', tab: 'money', ask: W.spentFor, asks2: [W.spentAsk], many: 1, brief: () => T.spent.length ? W.sumToday(add(T.spent.map(x => x[0]))) : W.noneSpent,
    facts: x => [{k: 'on', as: 'pick', o: W.spentOn, must: 1}, x.on === 2 && {k: 'g', as: 'pick', t: W.whichGang, o: GANGS.map(W.gangN), must: 1}, x.on === 2 && {k: 'adv', as: 'pick', t: W.payFor2, o: W.payKinds, must: 1}, {as: 'photo', t: W.photoBill, o: [['p1', W.take]]}], boxes: () => [[[W.amount, W.paidNow, 'money', 'rs']]],
    due: () => dueTo(TODAY, E.f.g) + (E.p?.[1] === 2 && E.p[2] === E.f.g ? E.p[0] : 0), odd: (k, [n]) => E.f.on === 2 && !E.f.adv && n > E.due() && W.oddDue(E.due()), help: () => E.f.on === 2 ? words2(W.gangN(E.f.g), W.payKinds[E.f.adv]) : W.paidNow,
    sum: ([n]) => E.f.on === 2 ? soft(W.dueNow) + big(rs(E.due() - n)) : soft(W.spentOn[E.f.on]) + big(n ? rs(n) : '–'),
    save: ([a], x) => { const v = x.on === 2 ? [a, 2, x.g, x.adv] : [a, x.on]; if (E.p) E.p.splice(0, 9, ...v); else T.spent.push(E.p = v); }},

  morning: report(0), noon: report(1), evening: report(2),
  lotcheck: {i: 'hall', tab: 'lab', ask: W.whichLot, asks2: [W.lotAsk], many: 1, wait: () => !CHECK[nextLot()], brief: () => { const k = nextLot(); return CHECK[k] ? W.lotFit(k)[fitOf(CHECK[k])] : W.lotWaits(k); },
    facts: () => [{k: 'x', as: 'pick', o: [0, 1, 2].map(k => W.lotN(nextLot() + k)), must: 1}, {k: 'chem', as: 'pick', t: W.freshAsk, o: W.freshIs, must: 1, s: W.freshHow}], boxes: () => [[[W.moist, W.upTo14, 'grain', 'pc'], [W.brokenRice, W.upTo25, 'sack', 'pc'], [W.disc, W.upTo3, 'lab', 'pc']]], help: k => E.flat[k][1],
    odd: (k, n) => [n[0] > 150 && W.oddWet, n[1] > 250 && W.oddFinal, n[2] > 30 && W.oddDisc][k], sum: () => soft(W.limits3), save: (n, x) => { delete CHECK[E.o]; CHECK[E.o = nextLot() + x.x] = [...n, x.chem]; },
    after: () => { const k = fitOf(CHECK[E.o]); return `<p class="hint ${k ? 'amber' : ''}">${ic(k ? 'bang' : 'tick')}${t(W.lotFit(E.o)[k])}</p>${k > 1 ? `<p class="foot">${t(W.sameNo)}</p>` : ''}`; }},
  // a new person opens the one-time link. bad: what must be put right before going on
  join: {i: 'person', ask: W.joinAsk, boxes: () => [[[W.pin, W.pinOnly, 'person', 'pin'], [W.pin2, W.pinOnly, 'tick', 'pin']]], bad: k => E.vals[k].length < 4 ? W.pin4 : k && E.vals[1] !== E.vals[0] && W.pinSame, sum: () => soft(W.thisPhone), save: () => 0, title: W.joined, shows: W.pinNext},
});
const reset = e => Object.assign(e, {vals: [...e.preset?.vals || []], row: 0, sure: [], hint: '', asks: 0, miss: '', f: {...e.preset ? e.preset.f : e.start?.()}, stage: e.preset ? 'done' : e.facts ? 'facts' : 'type', told1: 0, n: null, o: null, p: null, b: null});
const layBoxes = () => {
  const had = E.flat, old = E.vals, id = l => l.map(b => b[4]).join(); E.sets = E.boxes?.(E.f) || []; E.flat = E.sets.flat();
  if (had && id(had) !== id(E.flat)) { E.vals = E.flat.map(b => b[4] && old[had.findIndex(x => x[4] === b[4])] || ''); E.row = 0; } else if (old.length !== E.flat.length) { E.vals = E.flat.map(() => ''); E.row = 0; }
};
for (const n in ENTRY) { E = reset(Object.assign(ENTRY[n], {name: n, tab: ENTRY[n].tab || 'today'})); layBoxes(); }
const nums = () => E.vals.map((v, k) => v === '' || v === 'none' ? 0 : num(E.flat[k][3], v));
const blank = k => E.bad ? E.bad(k) : E.vals[k] === '' || !E.none && E.flat[k][3] !== 'pc' && !nums()[k];      // a truck cannot bring 0
const wasNow = k => E.was?.()[k], asked = (k, n) => E.odd ? E.odd(k, n) : wasNow(k) && Math.abs(n[k] - wasNow(k)) > 9 && (n[k] > wasNow(k) * 1.5 || n[k] < wasNow(k) * .5) && W.odd(fig(E.flat[k][3], wasNow(k)));
const odd = k => { const v = E.vals[k], x = v !== '' && v !== 'none' && asked(k, nums()); return x && E.sure[k] !== v + x[0] ? x : null; };
const helpOf = (k, n, set) => E.help ? E.help(k, n, set) : set && E.was ? W.was(wasNow(k) && fig(E.flat[k][3], wasNow(k))) : E.flat[k][1];

/* ---------- Staff: pages ---------- */
// ways to give a fact without typing: one of a few words, one row of a list, a photo, a count with − and +
Object.assign(FACT, {
  list: (x, v) => x.o.length ? `<div class="pick">${x.o.map((o, k) => `<button data-fact="${x.k}" data-v="${k}" aria-pressed="${v === k}">${dot(o.i, 'lav')}<span>${h(o.t)}${o.s ? `<small class="soft">${h(o.s)}</small>` : ''}</span></button>`).join('')}</div>` : list([row({i: 'tick', t: x.no}, '', 'lime')]),
  text: (x, v = '') => `<input class="field plate" data-fact="${x.k}" value="${v}" placeholder="MP00 1234" autocomplete="off" autocapitalize="characters" enterkeyhint="done" maxlength="13" aria-label="${t(x.t)}"><div class="picks small">${x.o.map(o => `<button data-fact="${x.k}" data-v="${o}" aria-pressed="${v === o}">${o}</button>`).join('')}</div>`,
  photo: (x, _, s) => `<div class="shots ${x.o.length < 2 ? 'one' : ''}">${x.o.map(([k, w]) => `<label class="shot take ${s[k] ? 'real' : ''}" ${s[k] ? `style="background-image:url(${s[k]})"` : ''}><input type="file" accept="image/*" capture="environment" data-photo="${k}" aria-label="${t(w)}">${dot(s[k] ? 'tick' : 'cam', s[k] ? 'lime' : 'white')}<span>${t(w)}</span></label>`).join('')}</div>`,
  count: (x, _, s) => `<div class="card list"><ul>${x.o.map(([k, w, min, max]) => `<li><span class="lbl">${t(typeof w === 'function' ? w(s[k]) : w)}</span>${stepper(s[k], min, max, v => `data-fact="${k}" data-v="${v}"`, typeof w === 'function')}</li>`).join('')}</ul></div>`,
  many: (x, _, s) => `<div class="picks">${x.o.map(([k, w]) => `<button data-fact="${k}" data-v="${s[k] ? 0 : 1}" aria-pressed="${!!s[k]}">${h(w)}</button>`).join('')}</div>`,
  words: (x, v = '') => `<input class="field" data-fact="${x.k}" value="${v}" autocomplete="off" enterkeyhint="done" maxlength="60" aria-label="${t(x.t)}">`,
  html: x => x.html,
});
const again2 = () => Object.keys(AGAIN)[E.f.x];
const stepper = (n, min, max, attr, bare) => `<span class="step"><button ${attr(Math.max(n - 1, min))} aria-disabled="${n <= min}" aria-label="${t(W.less1)}">${ic('minus')}</button>${bare ? '' : `<b>${n}</b>`}<button ${attr(Math.min(n + 1, max))} aria-disabled="${n >= max}" aria-label="${t(W.more1)}">${ic('plus')}</button></span>`;
const late = () => Object.keys(ROLE).filter(r => r !== 'head' && dueIn(r).length);
const plain = (act, w, icon) => `<button class="plain" ${act}>${icon ? ic(icon) : ''}${t(w)}</button>`, dueIn = r => ROLE[r].l.filter(n => { const e = ENTRY[n]; return e && (e.daily ? !e.told : e.wait && inside(e, e.wait)); });

/* the plant this page belongs to: running or stopped, with one large button */
let STOP = {next: 30};   // next: after how many minutes to ask "Still stopped?". late: the times to choose from are open. n: the stop whose reason is being given
const halted = () => standing().find(x => x[0] === MINE), upSince = () => Math.max(SHIFT[0][0], ...T.stops.filter(x => x[0] === MINE).map(x => x[2] || 0)), named = r => r === 'plant' ? W.myShift : W.roles[r];
function stateCard(more) {
  const x = halted(), m = x && took(x), all = stopsOf(TODAY, MINE), btn = (k, w, v = '') => `<button data-stop="${k}" data-v="${v}">${t(w)}</button>`;
  const ask = !x ? '' : STOP.late ? `<h3>${t(W.agoAsk)}</h3><div class="picks small">${[5, 10, 15, 20, 30, 45, 60].filter(v => v < m).map(v => btn('back', W.minAgo(v), v)).join('')}</div>`
    : m >= STOP.next ? `<h3>${t(W.stillOff)}</h3><div class="picks small">${btn('still', W.stillYes)}${btn('late', W.earlier)}</div>` : '';
  return `<div class="card box state ${x ? 'halt' : ''}"><div class="hd"><span><span class="soft">${t(x ? W.isHalted(at(x[1])) : W.runsSince(at(upSince())))}</span><span class="num" ${x ? `data-run="${T.stops.indexOf(x)}"` : ''}>${t(dur(x ? m : ran(TODAY, MINE)))}</span><span class="lbl">${t(x ? whyOf(x) : W.ran2)}</span></span>${dot(x ? 'stop' : 'mill', x ? 'white' : 'lime')}</div>
    ${x ? '' : strip(TODAY, MINE, [0])}${goBtn(x ? W.runNow : W.haltNow, `data-stop="${x ? 'run' : 'halt'}"`, x ? 'tick' : 'stop')}${ask}<div class="links">${x && !ask && m > 5 ? plain('data-stop="late"', W.earlier) : ''}${more ? plain('data-go="stop"', !x ? W.stopsN(all.length, lost(TODAY, MINE)) : x[3] == null ? W.tellWhy : W.otherWhy, 'go') : ''}</div></div>`;
}
function stopPage() {
  const x = halted(), l = T.stops.map((s, n) => ({s, n})).filter(o => o.s[0] === MINE), open = l.find(o => o.s[3] == null && (o.s === x || took(o.s) > 4)), {s, n} = l.find(o => o.n === STOP.n) || open || l.find(o => o.s === x) || {}, btn = (k, w, v, on) => `<button data-stop="${k}" data-n="${n}" data-v="${v}" aria-pressed="${on}">${k === 'why' ? dot(WHY[v], 'lav') + `<span>${t(w)}</span>` : t(w)}</button>`;
  return `<div class="hello"><p class="soft">${t(named('plant'))}</p><h1>${t(x ? W.itStands : W.itRuns)}</h1></div><div class="stack">${stateCard()}</div>
    ${s ? `<div class="facts"><section><h2>${t(W.whyAsk)}</h2>${s === x ? '' : `<p class="soft from">${t(W.fromTo(at(s[1]), at(s[2])))}</p>`}<div class="pick two">${W.why.map((w, k) => btn('why', w, k, s[3] === k)).join('')}</div></section>
      ${s[3] === 1 ? `<section><h2>${t(W.whichOne)}</h2><div class="picks">${W.machines.map((w, k) => btn('machine', w, k, s[4] === k)).join('')}</div></section>` : s[3] === 7 ? `<section><h2>${t(W.inWords)}</h2><input class="field" data-note="${n}" value="${s[5] || ''}" autocomplete="off" enterkeyhint="done" maxlength="60" aria-label="${t(W.inWords)}"></section>` : ''}</div>` : ''}
    <div class="sec"><h2>${t(W.stopList)}</h2>${l.some(o => o.s !== x) ? list(l.filter(o => o.s !== x).reverse().map(({s, n}) => row({i: WHY[s[3]] || 'clock', t: whyOf(s), s: words2(W.fromTo(at(s[1]), at(s[2])), s[6] && W.typedAt(at(s[6]))), go: `data-stop="edit" data-n="${n}"`}, `<span class="amt">${t(dur(took(s)))}</span>`, 'amber'))) : list([row({i: 'tick', t: W.noStops}, '', 'lime')])}<p class="foot">${t(W.underFive)} ${t(W.fast)}</p></div>${goBtn(W.toList, 'data-act="out"', 'back')}`;
}
// what one shift tells the next: running or stopped, what is still open, what is not normal
function handNow() {
  const x = halted(), l = stopsOf(TODAY, MINE), left = dueIn('plant').filter(n => n !== 'hand'), o = T.hand?.odd.length && ENTRY.hand.stage === 'done';
  return list([row({i: x ? 'stop' : 'mill', t: x ? W.itStands : W.itRuns, s: x ? words2(W.isHalted(at(x[1])), whyOf(x)) : W.runsSince(at(upSince()))}, '', x ? 'amber' : 'lime'), row({i: 'clock', t: l.length ? W.stopsN(l.length, lost(TODAY, MINE)) : W.noStops}),
    row({i: 'grid', t: words2(W.polN(mine().pol), W.silkyIs[mine().silky])}), o && row({i: 'bang', t: W.notNormal, s: oddOf(T.hand)}, '', 'amber'), ...left.length ? left.map(n => row({i: ENTRY[n].i, t: W.entry[n], s: W.notYet}, '', 'amber')) : [row({i: 'tick', t: W.allMine}, '', 'lime')]].filter(Boolean));
}

function home(r) {
  const x = standing()[0], due = dueIn(r), rows = ROLE[r].l.filter(n => n !== 'stop').map(n => { const e = ENTRY[n], wait = due.includes(n), done = e?.all ? !wait : e?.told && !e.many && !e.wait;
    const s = n === 'govt' ? W.sentLots(sentBy(TODAY), LOTS) : e.daily && !e.told ? (e.vals.some(Boolean) ? W.half : W.notYet) : inside(e, e.brief);
    return `<button class="row ${wait ? 'due' : ''} ${done ? 'set' : ''}" data-go="${n}">${dot(done ? 'tick' : e?.i || 'hall')}<span><span class="lbl">${t(W.entry[n])}</span><span class="soft">${h(s)}</span></span>${ic('go')}</button>`; });
  return `<div class="hello"><p class="soft">${t(words2(named(r), short(TODAY)))}</p><h1>${t(W.toEnter(due.length))}</h1></div>${r === 'plant' ? `<div class="stack">${stateCard(1)}</div>` : x ? `<div class="stack"><p class="wait">${ic('stop')}<span>${t(W.stands(W.plants[x[0]], at(x[1])))}<span class="soft">${t(whyOf(x))}</span></span><b data-run="${T.stops.indexOf(x)}">${t(dur(took(x)))}</b></p></div>` : ''}<div class="jobs">${rows.join('')}</div>${due[0] ? goBtn(W.nextIs(W.entry[due[0]]), `data-go="${due[0]}"`) : ''}<p class="note">${t(W.staffNote)}</p>`;
}
const inside = (e, fn) => { const now = E; E = e; const x = fn(); E = now; return x; };   // asks an entry something while another one is open
function facts() {
  const l = E.facts(E.f).filter(Boolean), none = l.some(x => x.no && !x.o.length);
  return `<div class="hello"><p class="soft">${t(W.entry[E.name])}</p><h1>${t(E.ask)}</h1></div><div class="facts">${l.map(x => `<section ${E.miss && E.miss === x.k ? 'class="miss"' : ''}>${x.t ? `<h2>${h(x.t)}</h2>` : ''}${E.miss && E.miss === x.k ? `<p class="ask">${ic('bang')}${t(x.as === 'text' ? W.typeIt : W.choose)}</p>` : ''}${FACT[x.as](x, E.f[x.k] ?? x.v, E.f)}${x.s ? `<p class="foot">${t(x.s)}</p>` : ''}</section>`).join('')}</div>${none ? goBtn(W.toList, 'data-act="out"', 'back') : `<button class="go" id="send" data-act="next"><span></span><i></i></button>`}`;
}
function done() {
  const r = roleOf(E.name), due = dueIn(r)[0], last = E.bad || E.name === 'close';                      // after these two, the family page comes next
  const main = E.main?.();
  return `<div class="fin"><i class="dot lime">${ic('tick')}</i><h1>${t(E.title || W.sent)}</h1><p class="soft">${t(E.shows || W.nowShows)}</p></div><div class="after">${E.after?.() || ''}</div>${main ? main : last ? goBtn(W.seePage, 'data-act="see"') : due ? goBtn(W.nextIs(due === E.name && E.then ? E.then() : W.entry[due]), due === E.name ? 'data-act="another"' : `data-go="${due}"`) : goBtn(W.toList, 'data-act="out"', 'back')}
    <div class="links">${main ? plain('data-act="out"', W.toList) : last ? '' : plain('data-act="see"', W.seePage)}${E.many === 1 && due !== E.name ? plain('data-act="another"', W.another1) : ''}${E.name === 'news' || E.bad ? '' : plain('data-act="change"', W.change)}</div>`;
}
const live = () => GATE || crew(TODAY).map(x => x && [x[0], x[1] < 1121 ? x[1] : 0]);        // the sample's evening: most are still inside
const gatePage = () => { const l = live(), here = inNow(), gone = gateLog(TODAY).filter(g => g.out).sort((a, b) => b.out - a.out), n = l.filter(x => x && !x[1]).length, lorry = (g, s, end = '') => `<li>${line({i: 'truck', t: [g.no, g.no], s: words2(W.carries[g.w], s)}, end)}</li>`; return `<div class="hello"><p class="soft">${t(words2(W.roles.gate, at(clock())))}</p><h1>${t(here.length ? W.insideBoth(here.length, n) : W.inside(n))}</h1></div>${goBtn(W.truckCame, 'data-go="gatein"', 'truck')}
    <div class="sec"><h2>${t(W.trucksNow)}</h2>${list(here.length ? here.map(g => lorry(g, W.gateCame(at(g.at)), `<button class="io" data-gate="${T.gate.indexOf(g)}" aria-label="${g.no}: ${t(W.outF)}">${t(W.outF)}</button>`)) : [row({i: 'tick', t: W.noTrucks}, '', 'lime')])}<p class="foot">${t(W.everyTruck)}</p></div>
    <div class="sec"><h2>${t(W.staffNow)}</h2><div class="card list"><ul><li>${line({i: 'gang', t: W.labourToday}, stepper(T.men, 0, 99, v => `data-men="${v}"`), 'lav')}</li></ul></div><div style="height:12px"></div>
    ${list(l.map((x, k) => { const here = x && !x[1]; return `<li>${line({i: 'person', t: W.crew[k], s: !x ? W.notCome : here ? W.cameAt(at(x[0])) : W.fromTo(at(x[0]), at(x[1]))}, `<button class="io ${here ? '' : 'lime'}" data-crew="${k}" aria-label="${t(W.crew[k])}: ${t(here ? W.wentOut : W.cameIn)}">${t(here ? W.wentOut : W.cameIn)}</button>`, here ? 'lime' : '')}</li>`; }))}<p class="foot">${t(W.gateNote)}</p></div>${gone.length ? `<div class="sec"><h2>${t(W.trucksGone)}</h2>${list(gone.map(g => lorry(g, W.fromTo(at(g.at), at(g.out)))))}</div>` : ''}`; };
const govtPage = () => `<div class="hello"><p class="soft">${t(W.govLots)}</p><h1>${t(W.govtAsk)}</h1></div><div class="stack">${Object.keys(GOV).reverse().map(k => { const g = GOV[k], n = g.length, to = (w, v, c) => `<button class="io ${c}" data-lot="${k}" data-v="${v}">${t(w)}</button>`;
    return `<div class="card lot"><div class="hd">${dot(g.bad ? 'bang' : n > 4 ? 'tick' : 'hall', g.bad ? 'amber' : n > 4 ? 'lime' : 'lav')}<span><span class="lbl">${t(W.lotN(k))}</span><span class="soft">${t(g.bad ? W.stepOn(W.refused, short(g.bad)) : W.stepOn(W.lotStep[n - 1], short(g[n - 1])))}</span></span><span class="mini">${lotCaps(n, 0, 5)}</span></div>${g.bad || n > 4 ? '' : `<div class="acts">${n === 1 ? `<p class="soft">${t(W.waiting(W.to[D.flatMap(d => d.outs).find(o => o.lot === k)?.to || 0]))}${['. ', '। '][S.lang]}${t(W.byTruck)}</p>` : n === 2 ? to(W.mark(W.lotStep[2]), 'next', 'lime') + to(W.mark(W.refused), 'bad', '') : to(W.mark(W.lotStep[n]), 'next', 'lime')}</div>`}</div>`; }).join('')}</div>`;
function story() {   // the evening message: the same sentences as the family page
  const d = T, s = stock(TODAY), pair2 = (a, b) => [0, 1].map(l => a[l] + ': ' + (b[l] ?? b)), have = (n, x) => [0, 1].map(l => f(n) + ' ' + x[l]), n = look(TODAY), less = off(d.trucks, -1), more = off(d.trucks, 1), l = [words2(weekday(TODAY), short(TODAY)), n.length ? W.look(n.length) : W.well, words2(W.cut(cutOf(d)), versus(TODAY)), bothRan(TODAY), words2(have(made(d, 'rice'), W.made(made(d, 'rice'))), W.lots(made(d, 'rice'))), words2(W.trucksIn(d.trucks.length), less ? W.short(...less) : more ? W.over(...more) : d.trucks.length && W.allMatched), words2(W.labourHead(labourOn(TODAY)), W.forBags(add(worked(TODAY).flat()))), ...n.filter(x => x.no || x.next).map(x => x.t),
    pair2(W.tabs.stock, words2(have(s.paddy[3], W.paddyHave(s.paddy[3])), have(s.rice[3], W.riceHave(s.rice[3])))), pair2(W.toPay, [rs(add(unpaid().map(b => leftOf(b, TODAY))))]), pair2(W.tomorrow, jobs(d.plan).length ? words2(...jobs(d.plan).map(x => x.t)) : W.rest)];
  return l.map((x, k) => k ? h(x) : `<b>${h(x)}</b>`).join('<br>') + `<u>${t(W.openFull)}</u>`;
}

/* ---------- Staff: the number screen, one screen for every figure ---------- */
$('#pad').innerHTML = [1, 2, 3, 4, 5, 6, 7, 8, 9, '.', 0, 'del'].map(k => k === 'del' ? `<button data-key="del" class="flat" data-l="erase">${ic('del')}</button>` : k === '.' ? '<button data-key="." data-l="point"></button>' : `<button data-key="${k}">${k}</button>`).join('');
const pageAt = row => { let p = 0, from = 0; while (row >= from + E.sets[p].length) from += E.sets[p++].length; return [p, from]; };
function press(btn, word, icon) {   // the main button: its words, its sign, and the lime circle that fills it while saving
  if (btn.dataset.x !== t(word)) { btn.dataset.x = t(word); btn.firstChild.textContent = t(word); btn.lastChild.innerHTML = ic(icon); }
  const busy = E.stage === 'saving' || E.stage === 'kept'; btn.disabled = busy; btn.classList.toggle('full', busy);
}
const SAVED = {saving: W.saving, kept: W.kept};
desk = fresh => {   // the staff side: a list, a first page, the number screen or the end
  if (!inView('staff')) return;
  const x = S.at, e = ENTRY[x], typing = !!e && E.sets.length > 0 && ['type', 'saving', 'kept'].includes(E.stage), had = fresh ? -1 : $$('#desk :is(button,input)').indexOf(document.activeElement);
  document.documentElement.toggleAttribute('data-typing', typing); $('#typing').hidden = !typing; $('#desk').hidden = typing; $('#who').hidden = $('#staff .brand').hidden = x !== roleOf(x); $('#out').hidden = !$('#who').hidden;
  $('#who').firstChild.innerHTML = ic(ROLE[roleOf(x)].i);
  if (typing) return staff(fresh === 'key');
  if (fresh && x === 'stop') STOP.n = null;
  $('#desk').innerHTML = x === 'gate' ? gatePage() : x === 'govt' ? govtPage() : x === 'stop' ? stopPage() : !e ? home(x) : E.stage === 'done' ? done() : facts();
  const b = $('#send'); if (b) press(b, SAVED[E.stage] || (E.boxes && !E.ends?.(E.f) ? W.next : E.go || W.save), E.stage !== 'facts' || !E.boxes || E.ends?.(E.f) ? 'tick' : 'go');
  if (had >= 0) $$('#desk :is(button,input)')[had]?.focus({preventScroll: true});   // the pressed button is a new one now
  if (fresh) fade($('#desk'));
};
function staff(fresh) {
  const {vals, row, stage, hint} = E, [p, first] = pageAt(row), boxes = E.sets[p], n = nums(), typing = stage === 'type', full = !E.sets[p + 1] && !vals.some((_, k) => blank(k)), form = $('#form'), key = [E.name, p, boxes.length, S.lang].join();
  if (form.dataset.x !== key) {
    form.dataset.x = key; form.style.setProperty('--rows', boxes.length); form.classList.toggle('solo', boxes.length < 2);
    form.innerHTML = '<i></i>' + boxes.map((b, k) => `<button class="row" data-row="${first + k}">${dot(b[2])}<span><span class="lbl"></span><span class="soft"></span></span><span class="v"></span></button>`).join('') + '<button class="nil" data-key="none"><span></span></button>';
    if (p) fade(form);
  }
  $('#what').textContent = t(W.entry[E.name]); $('#ask').textContent = t(E.asks2?.[p] || E.asks2?.[0] || E.ask);
  $('#steps').innerHTML = E.sets.length > 1 ? E.sets.map((_, k) => `<i class="${k <= p ? 'on' : ''}"></i>`).join('') : '';
  form.style.setProperty('--at', row - first); form.classList.toggle('off', !typing); form.classList.toggle('ask', typing && !!hint);
  form.classList.toggle('blank', typing && !!E.none && vals[row] === ''); form.lastChild.firstChild.textContent = t(W.none);
  $('[data-key="."]').setAttribute('aria-disabled', !KIND[boxes[row - first][3]][1]);
  boxes.forEach((r, j) => {
    const k = first + j, el = form.children[j + 1], v = vals[k], on = typing && k === row, set = !blank(k) && !on, unit = on && r[0] !== W.bagCount;
    el.setAttribute('aria-current', on); el.classList.toggle('set', set); el.disabled = !typing;
    const [a, b] = el.children[1].children, vx = el.children[2];
    a.textContent = t(r[0]); b.textContent = t(unit ? KIND[r[3]][2] : helpOf(k, n, set)); b.classList.toggle('unit', unit);
    const s = v === '' ? (on ? '' : '–') : v === 'none' ? t(W.none) : on && r[3] !== 'pin' ? typed(v) : fig(r[3], n[k], v);
    vx.classList.toggle('txt', v === 'none' || s.length > (r[3] === 'bags' ? 5 : 6)); vx.classList.toggle('tiny', s.length > (boxes.length < 2 ? 9 : 8));
    vx.innerHTML = on && fresh && v !== 'none' ? s.slice(0, -1) + `<span class="new">${s.slice(-1)}</span>` : s;
  });
  const sum = $('#sum'); sum.classList.toggle('ask', !!hint); sum.innerHTML = hint ? `<span>${h(hint)}</span>` : E.sum(n, vals, p);
  press($('#next'), SAVED[stage] || (E.asks ? W.yes : full ? W.save : W.next), typing && !full && !E.asks ? 'go' : 'tick');
}
function key(k) {
  if (E.stage !== 'type' || !E.flat.length) return;
  const i = E.row, was = E.vals[i], v = was === 'none' ? '' : was, [most, dec] = KIND[E.flat[i][3]], [a, b] = v.split('.');
  let now = was, hint = '';
  if (k === 'none') now = E.none ? k : was;
  else if (k === 'del') now = v.slice(0, -1);
  else if (k === '.') { if (!dec) hint = E.flat[i][3] === 'bags' ? W.whole : E.bad ? W.pin4 : W.ownWhole; else if (b == null) now = (a || 0) + '.'; }
  else if (b == null ? a.length >= most : b.length >= dec) hint = b == null && dec ? W.pointFirst(E.flat[i][3] === 'pc' ? '12.5' : '280.35') : '';   // two decimals of a quintal are one kilo, and no slip goes finer
  else now = (v === '0' && E.flat[i][3] !== 'pin' ? '' : v) + k;
  E.vals[i] = now; E.hint = hint; E.asks = 0; navigator.vibrate?.(8);
  staff(k !== 'del' && now !== was);
}
function next() {
  const e = E;
  if (e.stage === 'facts') {
    const miss = e.facts(e.f).find(x => x && x.must && x.o?.length !== 0 && (x.as === 'many' ? !x.o.some(([k]) => e.f[k]) : e.f[x.k] == null || x.as === 'text' && e.f[x.k].trim().length < 4)); e.miss = miss ? miss.k : '';
    if (miss) { desk(); return $('.miss').scrollIntoView({block: 'center', behavior: still.matches ? 'auto' : 'smooth'}); }
    if (e.pick && !e.told1) e.pick(e.f);
    layBoxes(); if (!e.sets.length) return save();
    e.stage = 'type'; desk(1); return top0('staff');
  }
  if (e.stage !== 'type') return;
  const stop = (k, hint = '', asks = 0) => { Object.assign(e, {row: k, hint, asks}); staff(); };
  if (blank(e.row)) { const why = e.bad?.(e.row); if (why === W.pinSame) e.vals[e.row] = ''; return stop(e.row, why || (e.none ? W.typeOr : W.typeNum)); }
  const x = odd(e.row);
  if (x) { if (!e.asks) return stop(e.row, x, 1); e.sure[e.row] = e.vals[e.row] + x[0]; }
  const all = e.vals.map((_, k) => k), left = all.find(blank), again = all.find(odd);
  if (left != null) return stop(left);
  if (again != null) return stop(again, odd(again), 1);
  const [p, first] = pageAt(e.row); if (e.sets[p + 1]) return stop(first + e.sets[p].length);   // nothing is missing, but every page can be looked at and put right before it is saved
  save();
}
function save() {   // the same three steps everywhere: saving, kept on this phone, sent
  const e = E, here = () => S.screen === 'staff' && S.at === e.name, to = x => { e.stage = x; if (here()) desk(x === 'done'); };
  e.hint = ''; e.asks = 0; to('saving'); setTimeout(() => to('kept'), 500);
  setTimeout(() => { inside(e, () => e.save(nums(), e.f)); e.told = 1; e.told1 = 1; navigator.vibrate?.([12, 60, 12]); to('done'); if (here()) top0('staff'); else desk(); draw(); }, 1300);
}

/* ---------- The family's pages about labour, sacks and shifts, and the sheets behind them ---------- */
const inShift = k => words2(W.plants[k >> 1], low(W.shift[k & 1]));   // "Old plant, day shift"
const copper = p => '₹' + (p / 100).toFixed(2), gangSpots = (i, g) => { const u = dutyOf(i); return [...u.at.flatMap((x, k) => x.g === g ? [inShift(k)] : []), ...u.load.g === g ? [W.trucksBy] : []]; };   // where a contractor works by the shift list
const slipOf = (i, g) => { const s = D[i].slips?.[g]; return s?.n ? s : i < TODAY && add(worked(i)[g]) ? {men: menOf(i, g), n: worked(i)[g], x: {p1: 1}} : null; };   // on the made-up days both sides counted the same and signed
function slipBody(i, g) {   // the contractor's own count beside the mill's, and what it comes to
  const n = worked(i)[g], s = slipOf(i, g), pay = wage(g, n), all = add(pay), men = s?.men || menOf(i, g), each = men ? Math.round(all / men) : 0, gap = s ? Math.max(...JOBS.map(j => Math.abs(s.n[j] - n[j]))) : 0, bad = j => s && s.n[j] !== n[j];
  return (s ? `<p class="hint ${gap ? 'amber' : ''}">${ic(gap ? 'bang' : 'tick')}${t(gap ? W.apart(gap) : W.agree2)}</p>` : '') + table([null, W.contractor, W.ourCount, W.rupees], JOBS.filter(j => n[j] || s?.n[j]).map(j => [t(W.jobs4[j]), bad(j) ? `<mark>${f(s.n[j])}</mark>` : s ? f(s.n[j]) : '–', f(n[j]), f(pay[j])]))
    + '<div style="height:14px"></div>' + fact(W.dayPay, rs(all)) + fact(W.men, f(men)) + fact(W.perMan, rs(each)) + `<p class="hint ${each < 484 ? 'amber' : ''}">${ic(each < 484 ? 'bang' : 'tick')}${t(each < 484 ? W.minLow : W.minOk)}</p>`;
}
const dayOf = (i, g) => { const e = earned(i, g), p = paidTo(i, g), w = paidTo(i, g, 1) ? W.advance : W.paidW, x = [e && [W.earnedW, e], p && [w, p]].filter(Boolean); return x.length ? words2(...x.map(([w, n]) => w.map(v => v + ' ' + rs(n)))) : W.noneWork; };
const signedIs = (i, g) => slipOf(i, g)?.x.p1 ? W.signed : W.notSigned;
function shiftCards(u, edit) {   // four shifts, and who does the trucks
  const l = [...u.at.map((x, k) => ({i: k & 1 ? 'clock' : 'sun', t: inShift(k), s: words2(W.supN(x.s + 1), low(W.opN(x.o + 1)), low(W.gangN(x.g)))})), {i: 'truck', t: W.trucksBy, s: W.gangN(u.load.g)}];
  return list(l.map((x, k) => row(edit ? {...x, go: `data-open="duty" data-n="${k}"`} : x, edit ? ic('go') : '')));
}
Object.assign(SHEET, {
  load: (k, i, d) => {   // one truck that left
    const o = d.outs[k], c = CHECK[o.lot], paper = o.at ? null : [o.no, q(o.kg + 11040), q(11040), q(o.kg)];
    return [o.lot ? W.lotTo(o.lot, W.to[o.to]) : W[o.w], `<div class="shots">${shot(W.slipOur, o.p1, paper)}${shot(W.freight, o.p2, paper && [o.no, W.to[o.to][S.lang], q(o.kg)])}</div>` + (o.lot && o.there != null ? pair([two(q(o.kg), W.ourW), ''], [two(q(o.there), W.thereW), ''], gapMark([0, o.kg, o.there])) : fact(W.ourW, q(o.kg)))
      + fact(W.plateAsk, o.no) + (o.n ? fact(W.bagCount, f(o.n)) + fact(W.loadBy, W.gangN(dutyOf(i).load.g)) : '') + (o.lot ? fact(W.stackAt, W.placeIs(...spotOf(o.lot))) + `<p class="hint ${c && !fitOf(c) ? '' : 'amber'}">${ic(c && !fitOf(c) ? 'tick' : 'bang')}${t(c ? W.lotFit(o.lot)[fitOf(c)] : W.notChecked)}</p>` : '') + askBtn()];
  },
  slip: (g, i) => { const s = slipOf(i, g), w = worked(i)[g]; return [W.gangN(g), `<div class="shots one">${shot(W.signedPic, s?.x.p1 !== 1 && s?.x.p1, s?.x.p1 === 1 && [t(W.gangN(g)), ...JOBS.filter(j => w[j]).map(j => f(w[j])), f(add(w))])}</div><div class="line" style="margin:16px 0 0"><h3 style="margin:0">${t(words2(W.slipIs, whole(i)))}</h3>${chip(signedIs(i, g), !s?.x.p1)}</div>` + slipBody(i, g) + `<p class="foot">${t(W.bothSign)}</p>` + askBtn()]; },
  gang: (g, i) => {   // the account of one contractor
    const days = D.slice(0, i + 1).map((_, k) => k), e = days.map(k => earned(k, g)), p = days.map(k => paidTo(k, g));
    return [W.gangN(g), table([null, W.earnedW, W.paidW], days.filter(k => e[k] || p[k]).map(k => [t(date(k, {day: 'numeric', month: 'short'})), f(e[k]), p[k] ? f(p[k]) + (paidTo(k, g, 1) ? ` <small class="soft">${t(W.advance)}</small>` : '') : '–'])) + '<div style="height:16px"></div>' + fact(W.dueWas, rs(BASE.owed[g])) + fact(W.earnedW, rs(add(e))) + fact(W.paidW, rs(add(p))) + fact(W.dueNow, rs(dueTo(i, g))) + askBtn()];
  },
  duty: n => {   // who stands in one shift. It is changed at once, the list is confirmed on the page behind
    const u = T.duty ??= structuredClone(dutyOf(TODAY)), x = FORM = n > 3 ? u.load : u.at[n], pick = (k, w, o) => label(w, FACT.pick({k, o}, x[k]));
    return [n > 3 ? W.trucksBy : inShift(n), (n > 3 ? '' : pick('s', W.supervisor, [1, 2, 3, 4].map(k => [k, k].map(String))) + pick('o', W.operator, [1, 2, 3, 4].map(k => [k, k].map(String)))) + pick('g', W.contractor, GANGS.map(g => ['ABC'[g], 'ABC'[g]])) + goBtn(W.done1, 'data-act="close"', 'tick')];
  },
});
Object.assign(page, {
  labour(i) {
    const w = worked(i), n = add(w.flat()), now = i === TODAY;
    return titled(W.labourTool, i, n ? W.labourHead(labourOn(i)) : W.noWork, n ? `<span class="soft">${t(now ? words2(W.forBags(n), W.sofarS) : W.forBags(n))}</span>` : '')
      + (n ? `<div class="stack">${GANGS.filter(g => add(w[g])).map(g => { const pay = wage(g, w[g]), m = menOf(i, g), bad = signedIs(i, g) !== W.signed; return `<div class="card box gang" ${say(W.gangN(g), words2(W.menN(m), W.forBags(add(w[g]))), rs(add(pay)))}><div class="hd">${dot('gang', 'lav')}<span><span class="lbl">${t(W.gangN(g))}</span><span class="soft">${t(W.menN(m))}</span></span>${amt(add(pay))}</div><p class="soft">${gangSpots(i, g).map(t).join('<br>')}</p>
        ${table([null, W.bagsW, W.rateW, W.rupees], JOBS.filter(j => w[g][j]).map(j => [t(W.jobs4[j]), f(w[g][j]), h(copper(BASE.rate[g][j])), f(pay[j])]))}<button class="open" data-open="slip" data-n="${g}"><span>${t(W.slipIs)}</span><span class="chip ${bad ? 'amber' : ''}">${ic(bad ? 'clock' : 'tick')}${t(bad ? W.notSigned : W.signed)}</span></button></div>`; }).join('')}</div>` : '')
      + sec(W.dueEach, list(GANGS.map(g => row({i: 'money', t: W.gangN(g), s: dayOf(i, g), fig: rs(dueTo(i, g)), go: `data-open="gang" data-n="${g}"`}))))
      + sec(W.rateHead, `<div class="card box even">${table([W.contractor, ...GANGS.map(g => ['ABC'[g], 'ABC'[g]])], JOBS.map(j => [t(W.jobs4[j]), ...GANGS.map(g => h(copper(BASE.rate[g][j])))]))}</div><p class="foot">${t(W.rateNote)} ${t(W.noTwice)}</p>`);
  },
  bags(i) {
    const s = sacks(i), n = ready(i), m = nightUse(i), l = lotPrint(i), top = Math.max(s.gone, s.paddy, s.owe), backs = D.slice(0, i + 1).flatMap((d, k) => d.back.map(b => ({b, k}))).reverse();
    return titled(W.sackTool, i, W.sackHead(s.pc), chip(s.need ? W.line75 : W.over75, s.need))
      + `<div class="stack"><div class="card box lav" ${say(f(s.owe), W.toBack, W.toLine(s.need))}><div class="hd"><h2>${t(W.govSacks)}</h2>${dot('bags', 'white')}</div><span class="num">${f(s.owe)}</span><span class="lbl">${t(W.toBack)}</span><div class="gauge" style="--p:${s.pc}%"><i></i><b></b></div><p class="soft">${t(W.toLine(s.need))}</p></div>
        <div class="card box"><h2 ${say(W.whereAre(s.came))}>${t(W.whereAre(s.came))}</h2><ul class="made">${[[W.withRice, s.gone], [W.fullPaddy, s.paddy], [W.fullRice, s.rice], [W.backN, s.back], [W.tornOk, s.torn], [W.emptyNow, s.owe]].map(([w, x]) => `<li><span>${t(w)}<b>${f(x)}</b></span><span class="caps"><i class="part" style="--p:${Math.max(x / top * 100, 1).toFixed()}%"></i></span></li>`).join('')}</ul></div>
        <div class="card box" ${say(f(n), W.readyIs, m && W.nightUsed(m))}><div class="hd"><h2>${t(W.printHead)}</h2>${m ? chip(n < m ? W.nightFew(m - n) : W.nightOk, n < m) : ''}</div><span class="num">${f(n)}</span><span class="lbl">${t(W.readyIs)}</span>${m ? `<p class="soft">${t(W.nightUsed(m))}</p>` : ''}
        <ul class="made">${Object.keys(l).slice(-4).map(k => `<li><span>${t(W.lotN(k))}<b>${t(W.of580(l[k]))}</b></span><span class="caps"><i class="part" style="--p:${Math.min(Math.round(l[k] / LOT * 100), 100)}%"></i></span></li>`).join('')}</ul></div></div>`
      + sec(W.heapsHead, `<div class="card box">${table([null, W.cameIn, W.wentOut, W.left], s.heaps.map(([, a, b, now], k) => [t(W.heaps[k]), f(a), f(b), f(now)]))}</div><p class="foot">${t(W.heapNote)}</p>`)
      + sec(W.backHead, list(backs.length ? backs.map(({b, k}) => row({i: 'out', t: W.backRow(b[0] + b[1]), s: words2(short(k), b[2] && [b[2], b[2]])}, `<span class="chip ${b[3] && !b[3].p1 ? 'amber' : ''}">${t(b[3] && !b[3].p1 ? W.noPhoto : W.receiptOk)}</span>`)) : [row({i: 'clock', t: W.noBack})]));
  },
  duty(i) {
    const off = D[i].off, call = w => `<button class="io" data-act="call" aria-label="${t(W.call)}: ${t(w)}">${t(W.call)}</button>`;
    return titled(W.dutyTool, i, off ? W.off : W.dutyHead(i === TODAY)) + (off ? '' : `<div class="sec" style="padding-top:16px">${shiftCards(dutyOf(i))}</div>`)
      + sec(W.inCharge, list([...W.charge.map(([icon, what, who, team]) => row({i: icon, t: what, s: W.with(who, team)}, call(who))), ...W.vacant.map(([icon, what]) => row({i: icon, t: what, s: W.nobody}, '', 'amber'))]));
  },
});
/* ---------- Staff: what the taps change ---------- */
// Gate and lots are saved at once, so they can be taken back for a few seconds
function tapCrew(k) {
  GATE ??= live(); const l = GATE, x = l[k], now = clock(), out = x && !x[1];
  l[k] = !x ? [now, 0] : [x[0], out ? now : 0]; redo(); toast((out ? W.isOut : W.isIn)(W.crew[k], at(now)), () => { l[k] = x; redo(); });
}
function tapGate(k) {
  const g = T.gate[k], now = clock(); g.out = now; redo(); toast(W.truckLeft(g.no, at(now)), () => { g.out = 0; redo(); });
}
function tapLot(k, v) {
  const g = GOV[k], bad = v === 'bad', x = bad ? W.refused : W.lotStep[g.length];
  bad ? g.bad = TODAY : g.push(TODAY); redo(); toast(W.lotNow(k, x), () => { bad ? delete g.bad : g.pop(); redo(); });
}
// The stop button works at once too. While a plant stands the sample runs fast, one minute a second, so that the clock can be seen moving. The real app uses the phone's clock
let ticker;
function tick() {
  clearInterval(ticker);
  ticker = setInterval(() => {
    if (!standing().length || clock() >= 1439) return clearInterval(ticker);
    lead++; $$('[data-run]').forEach(e => e.textContent = t(dur(took(T.stops[e.dataset.run]))));
    const x = halted(), m = x && took(x), due = x && [6, STOP.next].some(v => STOP.m < v && m >= v); STOP.m = m || 0; if (due && ['plant', 'stop'].includes(S.at) && !document.activeElement.matches('input')) desk();
  }, 1000);
}
function tapStop(k, v, n) {
  const x = halted(), now = clock(), s = T.stops[n]; navigator.vibrate?.(8);
  if (k === 'halt') {
    const s = [MINE, now]; T.stops.push(s); STOP = {next: 30, m: 0}; tick();
    toast(W.isHalted(at(now)), () => { T.stops.splice(T.stops.indexOf(s), 1); redo(); });
    if (S.at !== 'stop') { draw(); return go('stop'); }
  } else if (k === 'run' || k === 'back') {   // back: it had restarted before anybody typed it. Both times are kept
    x[2] = k === 'back' ? now - v : now; if (k === 'back') x[6] = now; STOP = {next: 30};
    toast(W.runNow, () => { x[2] = x[6] = null; tick(); redo(); });
  } else if (k === 'still') STOP.next = took(x) + 30;
  else if (k === 'late') STOP.late = 1;
  else if (k === 'edit') { STOP.n = n; desk(); return top0('staff'); }
  else { if (k === 'why') { s[3] = v; s[4] = null; s[5] = ''; } else s[4] = v; STOP.n = s === x || k === 'why' && (v === 1 || v === 7) ? n : null; }
  redo();
  if (k === 'why' && (v === 1 || v === 7)) $('.facts section + section').scrollIntoView({block: 'center', behavior: still.matches ? 'auto' : 'smooth'});   // the next question would stand below the edge
}
async function photo(el) {   // made small on the phone, never sent anywhere
  const e = E, file = el.files[0]; if (!file) return;
  try {
    const b = await createImageBitmap(file), s = Math.min(1, 1000 / Math.max(b.width, b.height)), c = document.createElement('canvas'); c.width = b.width * s; c.height = b.height * s;
    c.getContext('2d').drawImage(b, 0, 0, c.width, c.height); e.f[el.dataset.photo] = URL.createObjectURL(await new Promise(r => c.toBlob(r, 'image/jpeg', .7)));
  } catch { return toast(W.badPhoto); }
  if (E === e) desk();
}
Object.assign(act, {
  next,
  saw: () => { T.hand.seen = clock(); navigator.vibrate?.(8); redo(); },
  see: () => { S.day = TODAY; const x = E.stage === 'done' ? E.tab : 'today'; if (wide.matches && x === S.tab) { draw(1); top0('family'); } else go(x); },
  out: () => {
    const [p, first] = E.stage === 'type' && ENTRY[S.at] ? pageAt(E.row) : [];
    if (p) E.row = first - E.sets[p - 1].length; else if (p === 0 && E.facts && !(E.pick && E.told1)) E.stage = 'facts'; else return back(roleOf(S.at));
    E.hint = ''; E.asks = 0; desk(1); top0('staff');
  },
  another: quiet => { reset(E); layBoxes(); if (quiet !== 1) { desk(1); top0('staff'); } },
  change: () => { Object.assign(E, {stage: E.facts && !E.pick ? 'facts' : 'type', row: 0}); desk(1); top0('staff'); },
});
$('#pad').addEventListener('pointerdown', e => { const b = e.target.closest('button'); if (!b) return; b.classList.add('down'); key(b.dataset.key); });
for (const x of ['pointerup', 'pointercancel', 'pointerout']) $('#pad').addEventListener(x, () => $$('.down').forEach(b => b.classList.remove('down')));
document.addEventListener('change', e => { const x = e.target.dataset; if (x.photo) photo(e.target); else if (x.note) draw(); });
document.addEventListener('input', e => { const n = e.target.dataset.note; if (n) T.stops[n][5] = clean(e.target.value).trim(); });
document.addEventListener('keydown', e => {
  if (e.target.matches('input') || $('#sheet').open || e.ctrlKey || e.metaKey || !$('#typing').offsetParent) return;
  if (/^[\d.]$/.test(e.key)) key(e.key); else if (e.key === 'Backspace') key('del'); else if (e.key === 'Enter' && document.activeElement === document.body) next();
});

/* the first file has been waiting for this one */
if (ENTRY[S.at]) { E = ENTRY[S.at]; layBoxes(); }
desk(1); if (LATER.includes(S.tab)) draw(1);
