window.CATEGORIES = [
  { id: 'all', name: 'الكل', icon: '🌟' },
  { id: 't', name: 'الوقت والتقويم', icon: '⏰' },
  { id: 'p', name: 'الناس والعائلة', icon: '👨‍👩‍👧‍👦' },
  { id: 'b', name: 'الجسم والصحة', icon: '🫀' },
  { id: 'h', name: 'المنزل والأثاث', icon: '🏠' },
  { id: 'k', name: 'الطعام والشراب', icon: '🍎' },
  { id: 'n', name: 'الطبيعة والطقس', icon: '🌦️' },
  { id: 'a', name: 'الحيوانات', icon: '🦁' },
  { id: 'l', name: 'الملابس والأغراض', icon: '👕' },
  { id: 'r', name: 'السفر والمواصلات', icon: '✈️' },
  { id: 'c', name: 'المدينة والمهن', icon: '🏙️' },
  { id: 'w', name: 'الدراسة والتقنية', icon: '💻' },
  { id: 'v', name: 'أفعال يومية 1', icon: '🏃' },
  { id: 'u', name: 'أفعال يومية 2', icon: '💡' },
  { id: 'd', name: 'الصفات والأضداد', icon: '⚖️' },
  { id: 'm', name: 'الألوان والأرقام والمشاعر', icon: '🎨' }
];

// الصيغة: en|ar|icon|cat|level
const RAW_WORDS = [
  // t: الوقت والتقويم (40)
  "day|يوم|svg:day|t|1","night|ليل|🌙|t|1","morning|صباح|🌅|t|1","afternoon|بعد الظهر|☀️|t|1","evening|مساء|🌇|t|1",
  "midnight|منتصف الليل|🌌|t|2","today|اليوم|📅|t|1","tomorrow|غدًا|⏭️|t|1","yesterday|أمس|⏮️|t|1","week|أسبوع|🗓️|t|1",
  "month|شهر|📆|t|1","year|سنة|🎆|t|1","decade|عقد|🔟|t|3","century|قرن|💯|t|3","hour|ساعة زمنية|🕐|t|1",
  "minute|دقيقة|⏱️|t|1","second|ثانية|⏲️|t|1","moment|لحظة|✨|t|2","time|وقت|⏳|t|1","clock|ساعة حائط|🕰️|t|1",
  "watch|ساعة يد|⌚|t|1","calendar|تقويم|📋|t|1","date|تاريخ|📌|t|2","monday|الإثنين|1️⃣|t|1","tuesday|الثلاثاء|2️⃣|t|1",
  "wednesday|الأربعاء|3️⃣|t|1","thursday|الخميس|4️⃣|t|1","friday|الجمعة|5️⃣|t|1","saturday|السبت|6️⃣|t|1","sunday|الأحد|7️⃣|t|1",
  "january|يناير|❄️|t|2","april|أبريل|🌷|t|2","july|يوليو|🏖️|t|2","october|أكتوبر|🎃|t|2","spring|الربيع|🌸|t|1",
  "summer|الصيف|🌞|t|1","autumn|الخريف|🍂|t|1","winter|الشتاء|⛄|t|1","season|فصل من السنة|🔄|t|2","weekend|عطلة الأسبوع|🎉|t|1",

  // p: الناس والعائلة (40)
  "person|شخص|🧍|p|1","people|ناس|👥|p|1","man|رجل|👨|p|1","woman|امرأة|👩|p|1","boy|ولد|👦|p|1",
  "girl|بنت|👧|p|1","child|طفل|🧒|p|1","baby|رضيع|👶|p|1","teenager|مراهق|🧑|p|2","adult|بالغ|🧑🏽|p|2",
  "family|عائلة|👨‍👩‍👧‍👦|p|1","mother|أم|👩🏻‍🍼|p|1","father|أب|👨🏻‍🍼|p|1","parent|أحد الوالدين|🧑‍🤝‍🧑|p|2","son|ابن|👦🏻|p|1",
  "daughter|ابنة|👧🏻|p|1","brother|أخ|👦🏽|p|1","sister|أخت|👧🏽|p|1","husband|زوج|🤵|p|2","wife|زوجة|👰|p|2",
  "grandfather|جد|👴|p|1","grandmother|جدة|👵|p|1","uncle|عم أو خال|🧔|p|2","aunt|عمة أو خالة|👩‍🦱|p|2","cousin|ابن عم/خال|🤝|p|2",
  "nephew|ابن أخ/أخت|👦🏼|p|3","niece|ابنة أخ/أخت|👧🏼|p|3","friend|صديق|🫂|p|1","neighbor|جار|🏘️|p|2","guest|ضيف|🙋|p|2",
  "stranger|غريب|🕵️|p|2","team|فريق|🏆|p|2","crowd|حشد|🏟️|p|2","leader|قائد|🧭|p|2","king|ملك|🤴|p|1",
  "queen|ملكة|👸|p|1","prince|أمير|🫅|p|2","princess|أميرة|🧚|p|2","hero|بطل|🦸|p|2","partner|شريك|🤲|p|2",

  // b: الجسم والصحة (40)
  "body|جسم|🧍‍♂️|b|1","head|رأس|🗣️|b|1","face|وجه|😊|b|1","hair|شعر|💇|b|1","eye|عين|👁️|b|1",
  "ear|أذن|👂|b|1","nose|أنف|👃|b|1","mouth|فم|👄|b|1","lip|شفة|💋|b|2","tooth|سن|🦷|b|1",
  "tongue|لسان|👅|b|2","neck|رقبة|🧣|b|1","shoulder|كتف|💪|b|2","arm|ذراع|🦾|b|1","elbow|مرفق|📐|b|3",
  "hand|يد|✋|b|1","finger|إصبع|☝️|b|1","nail|ظفر|💅|b|2","chest|صدر|👕|b|2","back|ظهر|🔙|b|1",
  "stomach|معدة / بطن|🤰|b|2","heart|قلب|❤️|b|1","blood|دم|🩸|b|2","bone|عظم|🦴|b|2","skin|بشرة / جلد|🖐️|b|2",
  "leg|ساق|🦵|b|1","knee|ركبة|🦿|b|2","foot|قدم|🦶|b|1","toe|إصبع قدم|👣|b|2","brain|دماغ|🧠|b|2",
  "voice|صوت الإنسان|🎙️|b|2","health|صحة|💚|b|2","doctor|طبيب|👨‍⚕️|b|1","nurse|ممرضة|👩‍⚕️|b|1","hospital|مستشفى|🏥|b|1",
  "medicine|دواء|🧪|b|2","pill|حبة دواء|💊|b|2","fever|حمّى|🤒|b|2","pain|ألم|🤕|b|2","smile|ابتسامة|😁|b|1",

  // h: المنزل والأثاث (40)
  "house|منزل|🏡|h|1","home|بيت|🏠|h|1","room|غرفة|🚪|h|1","bedroom|غرفة نوم|🛏️|h|1","kitchen|مطبخ|🍳|h|1",
  "bathroom|حمام|🛁|h|1","garden|حديقة منزل|🌻|h|1","door|باب|🚪|h|1","window|نافذة|🪟|h|1","wall|جدار|🧱|h|1",
  "floor|أرضية|🪵|h|1","ceiling|سقف داخلي|⬆️|h|2","roof|سطح المنزل|🏚️|h|2","stairs|درج|🪜|h|2","balcony|شرفة|🪴|h|2",
  "garage|مرآب|🚗|h|2","bed|سرير|🛌|h|1","pillow|وسادة|☁️|h|1","blanket|بطانية|🧣|h|2","sofa|أريكة|🛋️|h|1",
  "chair|كرسي|🪑|h|1","table|طاولة|🍽️|h|1","desk|مكتب|🖥️|h|1","shelf|رف|📚|h|2","mirror|مرآة|🪞|h|1",
  "lamp|مصباح|🛋️|h|1","light|ضوء|💡|h|1","fan|مروحة|🌀|h|2","heater|سخّان|🔥|h|2","fridge|ثلاجة|🧊|h|1",
  "oven|فرن|🥘|h|2","microwave|ميكروويف|📻|h|2","sink|حوض غسل|🚰|h|2","shower|دش|🚿|h|1","toilet|مرحاض|🚽|h|1",
  "towel|منشفة|🧻|h|1","soap|صابون|🧼|h|1","broom|مكنسة|🧹|h|2","key|مفتاح|🔑|h|1","lock|قفل|🔒|h|1",

  // k: الطعام والشراب (40)
  "food|طعام|🍱|k|1","meal|وجبة|🍽️|k|1","breakfast|فطور|🥐|k|1","lunch|غداء|🥗|k|1","dinner|عشاء|🍝|k|1",
  "bread|خبز|🍞|k|1","rice|أرز|🍚|k|1","pasta|معكرونة|🍝|k|1","soup|شوربة|🥣|k|1","salad|سلطة|🥗|k|1",
  "meat|لحم|🥩|k|1","chicken|دجاج|🍗|k|1","beef|لحم بقر|🍖|k|2","fish|سمك|🐟|k|1","egg|بيض|🥚|k|1",
  "cheese|جبن|🧀|k|1","butter|زبدة|🧈|k|2","milk|حليب|🥛|k|1","yogurt|لبن زبادي|🍨|k|2","sugar|سكر|🧂|k|1",
  "salt|ملح|🧂|k|1","pepper|فلفل|🌶️|k|2","honey|عسل|🍯|k|1","oil|زيت|🫗|k|2","apple|تفاحة|🍎|k|1",
  "banana|موزة|🍌|k|1","orange|برتقالة|🍊|k|1","lemon|ليمونة|🍋|k|1","grape|عنب|🍇|k|1","strawberry|فراولة|🍓|k|1",
  "tomato|طماطم|🍅|k|1","potato|بطاطس|🥔|k|1","onion|بصل|🧅|k|1","carrot|جزر|🥕|k|1","water|ماء|💧|k|1",
  "tea|شاي|🍵|k|1","coffee|قهوة|☕|k|1","juice|عصير|🧃|k|1","cake|كعكة|🍰|k|1","chocolate|شوكولاتة|🍫|k|1",

  // n: الطبيعة والطقس (40)
  "nature|طبيعة|🌿|n|1","sun|شمس|☀️|n|1","moon|قمر|🌕|n|1","star|نجمة|⭐|n|1","sky|سماء|🌌|n|1",
  "cloud|سحابة|☁️|n|1","rain|مطر|🌧️|n|1","snow|ثلج|❄️|n|1","wind|رياح|💨|n|1","storm|عاصفة|🌪️|n|2",
  "thunder|رعد|⛈️|n|2","lightning|برق|⚡|n|2","rainbow|قوس قزح|🌈|n|1","fog|ضباب|🌫️|n|2","ice|جليد|🧊|n|1",
  "fire|نار|🔥|n|1","smoke|دخان|🚬|n|2","air|هواء|🌬️|n|1","earth|كوكب الأرض|🌍|n|1","world|العالم|🌐|n|1",
  "mountain|جبل|⛰️|n|1","hill|تل|🏞️|n|2","valley|وادي|🏜️|n|2","desert|صحراء|🏜️|n|1","forest|غابة|🌲|n|1",
  "jungle|أدغال|🌴|n|2","tree|شجرة|🌳|n|1","leaf|ورقة شجر|🍃|n|1","flower|زهرة|🌺|n|1","grass|عشب|🌱|n|1",
  "plant|نبات|🪴|n|1","seed|بذرة|🫘|n|2","rock|صخرة|🪨|n|1","sand|رمل|🏖️|n|1","soil|تربة|🪱|n|2",
  "river|نهر|🏞️|n|1","lake|بحيرة|🛶|n|1","sea|بحر|🌊|n|1","ocean|محيط|🐋|n|1","island|جزيرة|🏝️|n|1",

  // a: الحيوانات والحشرات (40)
  "animal|حيوان|🐾|a|1","dog|كلب|🐶|a|1","cat|قطة|🐱|a|1","horse|حصان|🐴|a|1","cow|بقرة|🐮|a|1",
  "sheep|خروف|🐑|a|1","goat|ماعز|🐐|a|1","pig|خنزير|🐷|a|1","rooster|ديك|🐓|a|2","duck|بطة|🦆|a|1",
  "goose|أوزة|🪿|a|2","bird|طائر|🐦|a|1","eagle|نسر|🦅|a|2","owl|بومة|🦉|a|2","parrot|ببغاء|🦜|a|2",
  "penguin|بطريق|🐧|a|1","swan|بجعة|🦢|a|2","lion|أسد|🦁|a|1","tiger|نمر|🐯|a|1","bear|دب|🐻|a|1",
  "wolf|ذئب|🐺|a|2","fox|ثعلب|🦊|a|2","elephant|فيل|🐘|a|1","giraffe|زرافة|🦒|a|1","zebra|حمار وحشي|🦓|a|1",
  "monkey|قرد|🐒|a|1","rabbit|أرنب|🐰|a|1","mouse|فأر|🐭|a|1","camel|جمل|🐪|a|1","deer|غزال|🦌|a|2",
  "dolphin|دلفين|🐬|a|1","whale|حوت|🐋|a|1","shark|قرش|🦈|a|1","turtle|سلحفاة|🐢|a|1","frog|ضفدع|🐸|a|1",
  "snake|ثعبان|🐍|a|1","bee|نحلة|🐝|a|1","butterfly|فراشة|🦋|a|1","ant|نملة|🐜|a|1","spider|عنكبوت|🕷️|a|1",

  // l: الملابس والأغراض (40)
  "clothes|ملابس|🧺|l|1","shirt|قميص|👔|l|1","t-shirt|تيشيرت|👕|l|1","pants|بنطلون|👖|l|1","jeans|جينز|👖|l|1",
  "shorts|شورت|🩳|l|1","dress|فستان|👗|l|1","skirt|تنورة|🩰|l|2","suit|بدلة رسمية|🤵|l|2","jacket|سترة|🧥|l|1",
  "coat|معطف|🥼|l|1","sweater|كنزة صوفية|🧶|l|2","sock|جورب|🧦|l|1","shoe|حذاء|👞|l|1","boot|حذاء طويل|👢|l|2",
  "sandal|صندل|👡|l|2","hat|قبعة|🎩|l|1","cap|طاقية|🧢|l|1","scarf|وشاح|🧣|l|1","glove|قفاز|🧤|l|1",
  "belt|حزام|➖|l|2","tie|ربطة عنق|👔|l|2","pocket|جيب|👖|l|2","button|زر|🔘|l|2","zipper|سحّاب|🤐|l|3",
  "ring|خاتم|💍|l|1","necklace|عقد / قلادة|📿|l|2","bracelet|سوار|⭕|l|3","glasses|نظارات|👓|l|1","sunglasses|نظارات شمسية|🕶️|l|1",
  "bag|حقيبة|👜|l|1","backpack|حقيبة ظهر|🎒|l|1","wallet|محفظة|👛|l|1","umbrella|مظلة|☂️|l|1","hanger|علاقة ملابس|svg:hanger|l|2",
  "perfume|عطر|🧴|l|2","comb|مشط|💈|l|2","brush|فرشاة|🪥|l|2","crown|تاج|👑|l|1","mask|قناع|🎭|l|1",

  // r: السفر والمواصلات (40)
  "car|سيارة|🚗|r|1","bus|حافلة|🚌|r|1","truck|شاحنة|🚚|r|1","van|شاحنة صغيرة|🚐|r|2","taxi|سيارة أجرة|🚕|r|1",
  "train|قطار|🚆|r|1","subway|مترو الأنفاق|🚇|r|2","tram|ترام|🚊|r|2","bicycle|دراجة هوائية|🚲|r|1","motorcycle|دراجة نارية|🏍️|r|2",
  "scooter|سكوتر|🛴|r|2","airplane|طائرة|✈️|r|1","helicopter|مروحية|🚁|r|2","rocket|صاروخ|🚀|r|1","boat|قارب|⛵|r|1",
  "ship|سفينة|🚢|r|1","ferry|عبّارة|⛴️|r|3","canoe|زورق|🛶|r|3","wheel|عجلة|🛞|r|1","tire|إطار سيارة|⚫|r|2",
  "engine|محرك|⚙️|r|2","fuel|وقود|⛽|r|2","road|طريق|🛣️|r|1","street|شارع|🚦|r|1","bridge|جسر|🌉|r|1",
  "tunnel|نفق|🚇|r|2","traffic|حركة مرور|🚥|r|2","ticket|تذكرة|🎫|r|1","passport|جواز سفر|🛂|r|2","luggage|أمتعة|🧳|r|2",
  "suitcase|حقيبة سفر|🧳|r|2","map|خريطة|🗺️|r|1","compass|بوصلة|🧭|r|2","hotel|فندق|🏨|r|1","tent|خيمة|⛺|r|1",
  "beach|شاطئ|🏖️|r|1","airport|مطار|🛫|r|1","station|محطة|🚉|r|1","port|ميناء|⚓|r|2","journey|رحلة|🧳|r|2",

  // c: المدينة والأماكن والمهن (40)
  "city|مدينة|🏙️|c|1","town|بلدة|🏘️|c|1","village|قرية|🛖|c|1","country|دولة / بلد|🏳️|c|1","market|سوق|🏪|c|1",
  "shop|محل|🛍️|c|1","store|متجر|🏬|c|1","bakery|مخبز|🥖|c|2","bank|بنك|🏦|c|1","office|مكتب عمل|🏢|c|1",
  "factory|مصنع|🏭|c|2","school|مدرسة|🏫|c|1","library|مكتبة|📚|c|1","museum|متحف|🏛️|c|2","theater|مسرح|🎭|c|2",
  "cinema|سينما|🎬|c|1","park|حديقة عامة|🌳|c|1","zoo|حديقة حيوان|🦒|c|1","farm|مزرعة|🚜|c|1","church|كنيسة|⛪|c|2",
  "mosque|مسجد|🕌|c|1","castle|قلعة|🏰|c|1","tower|برج|🗼|c|1","palace|قصر|🏯|c|2","restaurant|مطعم|🍴|c|1",
  "cafe|مقهى|☕|c|1","police|شرطة|👮|c|1","firefighter|رجل إطفاء|🧑‍🚒|c|2","teacher|معلم|👩‍🏫|c|1","student|طالب|🧑‍🎓|c|1",
  "engineer|مهندس|👷|c|2","pilot|طيار|🧑‍✈️|c|2","driver|سائق|🚘|c|1","chef|طاهٍ|👨‍🍳|c|1","farmer|مزارع|🧑‍🌾|c|1",
  "painter|رسّام|🧑‍🎨|c|2","singer|مغنٍّ|🧑‍🎤|c|2","judge|قاضٍ|🧑‍⚖️|c|3","lawyer|محامٍ|⚖️|c|3","soldier|جندي|🪖|c|2",

  // w: الدراسة والعمل والتقنية (40)
  "book|كتاب|📖|w|1","notebook|دفتر|📓|w|1","page|صفحة|📄|w|1","paper|ورقة|📃|w|1","pen|قلم حبر|🖊️|w|1",
  "pencil|قلم رصاص|✏️|w|1","ruler|مسطرة|📏|w|1","scissors|مقص|✂️|w|1","eraser|ممحاة|🧼|w|1","glue|صمغ|🧴|w|2",
  "board|سبورة|🧑‍🏫|w|1","lesson|درس|📘|w|1","exam|امتحان|📝|w|1","grade|درجة / علامة|💯|w|2","idea|فكرة|💡|w|1",
  "question|سؤال|❓|w|1","answer|إجابة|✅|w|1","letter|رسالة / حرف|✉️|w|1","word|كلمة|🔤|w|1","number|رقم|🔢|w|1",
  "money|نقود|💵|w|1","coin|عملة معدنية|🪙|w|1","dollar|دولار|💲|w|1","card|بطاقة|💳|w|1","gift|هدية|🎁|w|1",
  "phone|هاتف|📱|w|1","computer|حاسوب|🖥️|w|1","laptop|حاسوب محمول|💻|w|1","tablet|جهاز لوحي|📲|w|1","screen|شاشة|📺|w|1",
  "keyboard|لوحة مفاتيح|⌨️|w|2","camera|كاميرا|📷|w|1","radio|مذياع|📻|w|1","television|تلفاز|📺|w|1","battery|بطارية|🔋|w|1",
  "cable|سلك / كابل|🔌|w|2","email|بريد إلكتروني|📧|w|1","message|رسالة نصية|💬|w|1","internet|إنترنت|🌐|w|1","robot|روبوت|🤖|w|1",

  // v: أفعال يومية 1 (40)
  "eat|يأكل|🍽️|v|1","drink|يشرب|🥤|v|1","sleep|ينام|😴|v|1","wake|يستيقظ|⏰|v|1","walk|يمشي|🚶|v|1",
  "run|يجري|🏃|v|1","jump|يقفز|🤸|v|1","swim|يسبح|🏊|v|1","fly|يطير|🕊️|v|1","climb|يتسلق|🧗|v|2",
  "dance|يرقص|💃|v|1","sing|يغني|🎤|v|1","play|يلعب|🎮|v|1","read|يقرأ|📖|v|1","write|يكتب|✍️|v|1",
  "draw|يرسم|✏️|v|1","paint|يدهن / يلوّن|🎨|v|1","cook|يطبخ|🍳|v|1","bake|يخبز|🧁|v|2","clean|ينظّف|🧹|v|1",
  "wash|يغسل|🧼|v|1","cut|يقطع|✂️|v|1","open|يفتح|📂|v|1","close|يغلق|📁|v|1","push|يدفع|🫸|v|2",
  "pull|يسحب|🫷|v|2","throw|يرمي|⚾|v|2","catch|يمسك|🧤|v|2","kick|يركل|⚽|v|1","hit|يضرب|🥊|v|2",
  "carry|يحمل|📦|v|2","hold|يقبض على|✊|v|2","drop|يسقط|⬇️|v|2","build|يبني|🏗️|v|1","break|يكسر|💔|v|1",
  "fix|يصلح|🔧|v|1","buy|يشتري|🛒|v|1","sell|يبيع|🏷️|v|1","pay|يدفع مالًا|💳|v|1","give|يعطي|🤲|v|1",

  // u: أفعال يومية 2 (40)
  "take|يأخذ|🤏|u|1","bring|يجلب|🎁|u|1","send|يرسل|📤|u|1","speak|يتحدث|🗣️|u|1","talk|يتكلم|💬|u|1",
  "listen|يستمع|🎧|u|1","hear|يسمع|👂|u|1","see|يرى|👁️|u|1","look|ينظر|👀|u|1","find|يجد|🔍|u|1",
  "lose|يفقد / يخسر|😞|u|1","think|يفكّر|🤔|u|1","know|يعرف|🧠|u|1","learn|يتعلّم|📚|u|1","teach|يعلّم|👩‍🏫|u|1",
  "study|يدرس|🧑‍💻|u|1","remember|يتذكّر|💭|u|2","forget|ينسى|🤷|u|2","help|يساعد|🤝|u|1","love|يحب كثيرًا|❤️|u|1",
  "like|يعجبه|👍|u|1","hate|يكره|👎|u|1","laugh|يضحك|😂|u|1","cry|يبكي|😢|u|1","wait|ينتظر|⏳|u|1",
  "stop|يتوقف|🛑|u|1","start|يبدأ|▶️|u|1","finish|ينتهي|🏁|u|1","win|يفوز|🥇|u|1","live|يعيش|🏠|u|1",
  "grow|ينمو|🌱|u|2","travel|يسافر|✈️|u|1","drive|يقود سيارة|🚗|u|1","ride|يركب|🚴|u|1","sit|يجلس|🪑|u|1",
  "stand|يقف|🧍|u|1","turn|يدور / يلتفت|🔄|u|2","move|يتحرك|🚚|u|1","work|يعمل|💼|u|1","rest|يستريح|🛋️|u|1",

  // d: الصفات والأضداد (40)
  "big|كبير|svg:big|d|1","small|صغير|svg:small|d|1","tall|طويل القامة|svg:tall|d|1","short|قصير|svg:short|d|1","long|طويل المسافة|📏|d|1",
  "wide|عريض|svg:wide|d|2","narrow|ضيّق|svg:narrow|d|2","thick|سميك|📕|d|2","thin|رفيع / نحيف|📄|d|2","heavy|ثقيل|🏋️|d|1",
  "fast|سريع|🐆|d|1","slow|بطيء|🐌|d|1","hot|حار|🔥|d|1","cold|بارد|🥶|d|1","warm|دافئ|☀️|d|1",
  "cool|معتدل البرودة|😎|d|1","wet|مبلّل|💦|d|1","dry|جاف|🏜️|d|1","new|جديد|✨|d|1","old|قديم / عجوز|👴|d|1",
  "young|شاب|🧒|d|1","good|جيد|👍|d|1","bad|سيئ|👎|d|1","easy|سهل|👌|d|1","hard|صعب / صلب|🪨|d|1",
  "soft|ناعم|🧸|d|1","loud|مرتفع الصوت|📢|d|1","quiet|هادئ|🤫|d|1","rich|غني|💰|d|1","poor|فقير|🪙|d|2",
  "full|ممتلئ|svg:full|d|1","empty|فارغ|svg:empty|d|1","right|يمين / صحيح|svg:right|d|1","left|يسار|svg:left|d|1","up|أعلى|svg:up|d|1",
  "down|أسفل|svg:down|d|1","near|قريب|📍|d|1","far|بعيد|🔭|d|1","early|مبكّر|🌅|d|1","late|متأخر|🌃|d|1",

  // m: الألوان والأرقام والمشاعر (40)
  "red|أحمر|🔴|m|1","blue|أزرق|🔵|m|1","green|أخضر|🟢|m|1","yellow|أصفر|🟡|m|1","purple|بنفسجي|🟣|m|1",
  "pink|وردي|🩷|m|1","brown|بني|🟤|m|1","black|أسود|⚫|m|1","white|أبيض|⚪|m|1","gray|رمادي|🩶|m|1",
  "gold|ذهبي|🥇|m|2","silver|فضي|🥈|m|2","zero|صفر|0️⃣|m|1","one|واحد|1️⃣|m|1","two|اثنان|2️⃣|m|1",
  "three|ثلاثة|3️⃣|m|1","four|أربعة|4️⃣|m|1","five|خمسة|5️⃣|m|1","six|ستة|6️⃣|m|1","seven|سبعة|7️⃣|m|1",
  "eight|ثمانية|8️⃣|m|1","nine|تسعة|9️⃣|m|1","ten|عشرة|🔟|m|1","hundred|مئة|💯|m|1","thousand|ألف|🔢|m|2",
  "happy|سعيد|😄|m|1","sad|حزين|😢|m|1","angry|غاضب|😠|m|1","afraid|خائف|😨|m|1","surprised|مندهش|😲|m|2",
  "tired|متعب|😫|m|1","hungry|جائع|😋|m|1","thirsty|عطشان|🥤|m|1","excited|متحمس|🤩|m|2","bored|يشعر بالملل|🥱|m|2",
  "proud|فخور|🦚|m|2","calm|مطمئن / هادئ|🧘|m|2","sick|مريض|🤒|m|1","strong|قوي|💪|m|1","funny|مضحك|🤣|m|1"
];

window.WORDS = RAW_WORDS.map((row, idx) => {
  const [en, ar, icon, cat, level] = row.split('|');
  return { id: idx + 1, en, ar, icon, cat, level: Number(level) || 1 };
});
