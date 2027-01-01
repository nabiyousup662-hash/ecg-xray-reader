// Symptoms and diseases for clinic.js, in our own words. Checked against Davidson 25th ed. (page = printed page to read more).
// symptom: id|English|Bangla|search words|parent
// disease: id|English|Bangla|how common 0-5|symptoms with weight 1-3|blood tests with direction and weight|limits|next step|urgent|page|linked blood rules
const KB={SY:`fever|Fever|জ্বর|jor jar jwor joor temperature pyrexia
feverlong|Fever for more than 2 weeks|২ সপ্তাহের বেশি জ্বর|dirghodin jor long prolonged pyrexia unknown origin puo|fever
chills|Chills and rigors|কাঁপুনি দিয়ে জ্বর|kapuni sheet shivering rigor|fever
evefever|Evening rise of temperature|বিকালে বা রাতে হালকা জ্বর|bikale rate halka low grade|fever
nsweat|Night sweats|রাতে ঘাম|rate gham
sweat|Excess sweating|অতিরিক্ত ঘাম|beshi gham hyperhidrosis
fatigue|Tiredness, weakness|দুর্বলতা, ক্লান্তি|durbol klanto weakness malaise lethargy tired
wtloss|Weight loss|ওজন কমা|ojon koma weight loss
wtgain|Weight gain|ওজন বাড়া|ojon bara obesity
anorexia|Loss of appetite|অরুচি, ক্ষুধামন্দা|oruchi khudha mondo appetite anorexia
appetiteup|Increased appetite|ক্ষুধা বেশি|khudha beshi polyphagia hunger
heat|Heat intolerance|গরম সহ্য না হওয়া|gorom heat intolerance
cold|Cold intolerance|ঠান্ডা সহ্য না হওয়া|thanda shohjo cold intolerance
thirst|Excess thirst|অতিরিক্ত পিপাসা|pipasha piyas polydipsia thirst
polyuria|Passing a lot of urine|ঘন ঘন ও বেশি প্রস্রাব|beshi proshrab ghono polyuria nocturia
pallor|Pallor|ফ্যাকাশে|fekashe rokto shunno pale anaemia
jaundice|Jaundice|জন্ডিস, চোখ হলুদ|jondis holud yellow icterus
itch|Itching of the whole body|সারা শরীরে চুলকানি|chulkani pruritus itching
darkurine|Dark urine|গাঢ় রঙের প্রস্রাব|gaaro proshrab kalo tea cola dark urine
palestool|Pale stool|সাদাটে পায়খানা|shada paykhana pale clay stool
oedema|Swelling of legs|পা ফোলা|pa fola swelling leg oedema edema
facepuff|Puffy face or eyelids|মুখ বা চোখের পাতা ফোলা|mukh chokh fola puffy periorbital oedema
legswell1|Swelling of one leg, painful|এক পা ফোলা ও ব্যথা|ek pa fola one leg calf dvt
ascites|Swollen abdomen, fluid|পেটে পানি, পেট ফোলা|pete pani pet fola ascites abdominal distension
bloat|Bloating, gas|পেট ফাঁপা, গ্যাস|pet fapa gas bloating flatulence
nodes|Swollen lymph nodes|গ্রন্থি ফোলা (গলা, বগল, কুঁচকি)|gronthi fola lymph node lymphadenopathy gland bogol
spleen|Enlarged spleen|প্লীহা বড়|pliha boro spleen splenomegaly
liverbig|Enlarged liver|লিভার বড়|liver boro hepatomegaly
pallbruise|Easy bruising|সহজে কালশিটে পড়া|kalshite bruising bruise
bleedgum|Bleeding gums|মাড়ি থেকে রক্ত|mari rokto gum bleeding
epistaxis|Nose bleed|নাক দিয়ে রক্ত|nak rokto epistaxis nose bleed
petechiae|Red or purple spots on skin (petechiae, purpura)|ত্বকে লাল-বেগুনি ছোপ (পেটেকি)|lal dag petechiae purpura spots
menorr|Heavy periods|মাসিকে বেশি রক্ত|mashik beshi rokto menorrhagia heavy period
bleedlong|Prolonged bleeding after injury|কাটলে রক্ত বন্ধ হয় না|rokto bondho hoy na bleeding disorder
haemarth|Bleeding into joints|গিঁটে রক্ত জমা|gite rokto haemarthrosis
pica|Craving for soil, ice|মাটি বা বরফ খেতে ইচ্ছা|mati borof pica
tongue|Sore tongue|জিহ্বায় ঘা বা ব্যথা|jibha gha glossitis tongue
mouthulcer|Mouth ulcers|মুখে ঘা|mukhe gha oral ulcer aphthous
rash|Skin rash|ত্বকে র‍্যাশ, লাল দানা|rash fushkuri lal dana exanthem
rashbutter|Butterfly rash on cheeks|গালে প্রজাপতির মতো র‍্যাশ|gale rash butterfly malar lupus|rash
photosens|Rash in sunlight|রোদে ত্বকে সমস্যা|rode rash photosensitivity
vesicle|Blisters (vesicles)|ফোস্কা, পানিভরা দানা|foshka pani dana vesicle blister|rash
dermatome|Painful blisters on one side|একপাশে ব্যথাযুক্ত ফোস্কা|ek pashe foshka shingles zoster|vesicle
scaly|Scaly skin patches|খসখসে আঁশযুক্ত দাগ|khoshkhoshe ansh scaly plaque psoriasis
nightitch|Itching worse at night, family affected|রাতে বেশি চুলকানি, পরিবারেও|rate chulkani scabies night itch khosh pachra
wheal|Hives|চাকা চাকা হয়ে ফোলা (আমবাত)|chaka ambat urticaria hives
patchnumb|Pale numb skin patch|অনুভূতিহীন সাদাটে দাগ|oshar dag numb patch leprosy kushtho
eschar|Black scab at bite site|কামড়ের জায়গায় কালো দাগ|kalo ghha eschar bite
skinulcer|Skin ulcer, non-healing|ত্বকে ঘা, শুকায় না|gha shukay na skin ulcer
cellul|Red, hot, swollen skin|ত্বক লাল, গরম ও ফোলা|lal gorom fola cellulitis
pigment|Darkening of skin|গায়ের রং কালো হওয়া|kalo pigmentation dark skin
striae|Purple stretch marks|বেগুনি ফাটা দাগ|fata dag striae
hairloss|Hair loss|চুল পড়া|chul pora hair loss alopecia
hirsut|Excess facial hair in women|মেয়েদের মুখে লোম|mukhe lom hirsutism
dryskin|Dry skin|শুষ্ক ত্বক|shushko tok dry skin
headache|Headache|মাথাব্যথা|matha betha headache
thunder|Sudden worst headache|হঠাৎ প্রচণ্ড মাথাব্যথা|hothat prochondo matha thunderclap|headache
throbone|One-sided throbbing headache|মাথার একপাশে দপদপ ব্যথা|adhkopali migraine unilateral throbbing|headache
temphead|New headache over 50, scalp tender|৫০-এর পর নতুন মাথাব্যথা, মাথার ত্বকে ব্যথা|temporal headache scalp jaw|headache
neckstiff|Neck stiffness|ঘাড় শক্ত|ghar shokto neck stiffness meningism
photophob|Light hurts eyes|আলোতে চোখে কষ্ট|alo photophobia
retroorb|Pain behind eyes|চোখের পেছনে ব্যথা|chokher pechone betha retro orbital
confusion|Confusion, drowsiness|অসংলগ্ন, ঝিমানো, অচেতন|oshonglogno jhimano ochetan confusion delirium coma drowsy unconscious
seizure|Seizure|খিঁচুনি|khichuni seizure fit convulsion epilepsy mrigi
weakside|Weakness of one side|শরীরের একপাশ অবশ|ek pash obosh paralysis stroke hemiplegia
slurred|Slurred speech|কথা জড়ানো|kotha jorano speech dysarthria aphasia
facedroop|Facial droop|মুখ বেঁকে যাওয়া|mukh beke facial palsy droop
legweak|Weakness of both legs|দুই পায়ে দুর্বলতা|dui pa durbol paraparesis leg weakness
ascweak|Weakness rising from legs upward|পা থেকে উপরে ওঠা দুর্বলতা|pa theke upore durbol ascending gbs|legweak
proxweak|Difficulty rising from chair, climbing stairs|বসা থেকে উঠতে বা সিঁড়িতে কষ্ট|shiri uthte koshto proximal muscle weakness
fatigab|Weakness worse with use, drooping eyelids|কাজে বাড়ে এমন দুর্বলতা, চোখের পাতা পড়া|chokher pata pora ptosis fatigable myasthenia
numb|Numbness, tingling in hands and feet|হাত-পা ঝিনঝিন, অবশ|jhinjhin obosh numbness tingling paraesthesia neuropathy
tremor|Tremor|হাত কাঁপা|hat kapa tremor
restrem|Tremor at rest, slowness|বিশ্রামে হাত কাঁপা, ধীরগতি|dhir goti parkinson bradykinesia rigidity|tremor
chorea|Uncontrolled jerky movements|অনিয়ন্ত্রিত নড়াচড়া|oniyontrito norachora chorea
unsteady|Unsteady walking|হাঁটতে টলে যাওয়া|tole jawa ataxia unsteady gait
memory|Loss of memory|স্মৃতি কমা|sriti bhule jawa memory dementia
lowmood|Low mood|মন খারাপ, আগ্রহ নেই|mon kharap depression low mood bishonnota
anxiety|Anxiety, nervousness|অস্থিরতা, দুশ্চিন্তা|osthirota dushchinta anxiety nervous
insomnia|Poor sleep|ঘুম কম|ghum kom insomnia sleep
dizzy|Dizziness|মাথা ঘোরা|matha ghora dizziness lightheaded
vertigo|Spinning sensation|চারপাশ ঘোরার অনুভূতি|charpash ghora vertigo spinning|dizzy
posthypo|Dizzy on standing|দাঁড়ালে মাথা ঘোরে|darale matha ghora postural hypotension|dizzy
syncope|Fainting|অজ্ঞান হয়ে যাওয়া|oggan syncope faint blackout
vision|Blurred or lost vision|চোখে ঝাপসা বা কম দেখা|jhapsha kom dekha vision blurred loss
redeye|Red eye|চোখ লাল|chokh lal red eye conjunctivitis
eyepain|Painful red eye|চোখ লাল ও ব্যথা|chokhe betha uveitis eye pain|redeye
dryeye|Dry eyes and mouth|চোখ ও মুখ শুকনো|chokh mukh shukna dry eye mouth sicca
eyebulge|Bulging eyes|চোখ বড় বা বেরিয়ে আসা|chokh boro proptosis exophthalmos
diplopia|Double vision|এক জিনিস দুইটা দেখা|duita dekha double vision diplopia
bitemp|Loss of side vision|দুই পাশে কম দেখা|visual field bitemporal hemianopia
deaf|Hearing loss|কানে কম শোনা|kane kom shona deaf hearing
tinnitus|Ringing in ears|কানে ভোঁ ভোঁ শব্দ|kane shobdo tinnitus
sorethr|Sore throat|গলাব্যথা|gola betha sore throat pharyngitis tonsil
membrane|Grey membrane in throat|গলায় ধূসর পর্দা|golay porda diphtheria membrane
runny|Runny nose, sneezing|সর্দি, হাঁচি|shordi hachi coryza runny nose sneezing
smell|Loss of smell or taste|গন্ধ বা স্বাদ না পাওয়া|gondho shad anosmia smell taste
hoarse|Hoarse voice|গলা ভাঙা|gola bhanga hoarse voice
parotid|Swelling in front of ear|কানের সামনে ফোলা|kaner shamne fola mumps parotid
neckswell|Swelling in front of neck|গলার সামনে ফোলা (গলগণ্ড)|golgondo goitre thyroid swelling
neckpainth|Painful tender thyroid|গলার সামনে ব্যথা, চাপলে বাড়ে|golar shamne betha thyroiditis
trismus|Cannot open mouth, lockjaw|মুখ খুলতে না পারা|mukh khulte lockjaw trismus tetanus
spasm|Muscle spasm, tetany|হাত-পা বাঁকা হয়ে খিঁচ ধরা|hat pa baka tetany spasm carpopedal
cramps|Muscle cramps|মাংসপেশিতে টান|tan dhora cramp
cough|Cough|কাশি|kashi cough
coughlong|Cough for more than 2–3 weeks|২–৩ সপ্তাহের বেশি কাশি|dirghodin kashi chronic cough|cough
sputum|Sputum, yellow or green|কফ, হলুদ বা সবুজ|kof holud shobuj sputum phlegm|cough
haemopt|Coughing blood|কাশির সাথে রক্ত|kashite rokto haemoptysis
dyspnoea|Breathlessness|শ্বাসকষ্ট|shashkoshto shas kosto shaskosto breathless dyspnoea sob
exdysp|Breathless on exertion|পরিশ্রমে শ্বাসকষ্ট|porisrome shashkoshto exertional dyspnoea|dyspnoea
orthop|Breathless on lying flat or at night|শুলে বা রাতে শ্বাসকষ্ট|shule shashkoshto orthopnoea pnd|dyspnoea
suddysp|Sudden breathlessness|হঠাৎ শ্বাসকষ্ট|hothat shashkoshto sudden|dyspnoea
wheeze|Wheeze|বুকে সাঁই সাঁই শব্দ|shai shai wheeze asthma hapani
nightcough|Cough or wheeze at night|রাতে কাশি বা সাঁই সাঁই|rate kashi nocturnal cough|cough
snore|Loud snoring, daytime sleepiness|জোরে নাক ডাকা, দিনে ঘুম|nak daka snoring sleep apnoea
pleurit|Chest pain on breathing in|শ্বাস নিলে বুকে ব্যথা|shash nile buke betha pleuritic
chestpain|Central chest pain, pressure|বুকের মাঝে চাপ বা ব্যথা|buke betha chap chest pain
exchest|Chest pain on exertion, eases with rest|পরিশ্রমে বুকে ব্যথা, বিশ্রামে কমে|porisrome buke betha angina|chestpain
tearing|Tearing chest or back pain|বুক বা পিঠ ছিঁড়ে যাওয়ার মতো ব্যথা|chire jawa betha dissection tearing|chestpain
posichest|Chest pain, better sitting forward|সামনে ঝুঁকলে বুকের ব্যথা কমে|jhukle kome pericarditis|chestpain
palpit|Palpitations|বুক ধড়ফড়|buk dhorfor palpitation
irregpul|Irregular pulse|নাড়ি অনিয়মিত|nari oniyomito irregular pulse af
murmur|Heart murmur|হার্টে মারমার|murmur heart sound
jvp|Raised neck veins|গলার শিরা ফোলা|golar shira jvp neck vein
hightbp|High blood pressure|উচ্চ রক্তচাপ|uccho roktochap high bp hypertension pressure
lowbp|Low blood pressure, shock|রক্তচাপ খুব কম, হাত-পা ঠান্ডা|low pressure shock hypotension
claudic|Leg pain on walking, eases with rest|হাঁটলে পায়ে ব্যথা, থামলে কমে|hatle paye betha claudication
coldleg|Sudden cold painful pale leg|হঠাৎ পা ঠান্ডা, সাদা ও ব্যথা|hothat pa thanda acute limb ischaemia
nausea|Nausea, vomiting|বমি, বমি ভাব|bomi vomiting nausea
haemat|Vomiting blood|রক্তবমি|rokto bomi haematemesis
melaena|Black tarry stool|কালো আলকাতরার মতো পায়খানা|kalo paykhana melaena black stool
epigpain|Upper central abdominal pain, burning|পেটের উপরে মাঝে ব্যথা বা জ্বালা|peter upore betha jala gastric epigastric dyspepsia
epigback|Severe upper abdominal pain to the back|উপরের পেটে প্রচণ্ড ব্যথা, পিঠে যায়|prochondo pet betha pithe pancreatitis|epigpain
ruqpain|Right upper abdominal pain|ডান পাশে উপরের পেটে ব্যথা|dan pashe pet betha ruq gallbladder liver
rlqpain|Right lower abdominal pain|ডান পাশে নিচের পেটে ব্যথা|dan niche pet betha appendix rlq
lowabd|Lower abdominal pain|তলপেটে ব্যথা|tolpet betha lower abdominal pelvic pain
abdpain|Abdominal pain, colicky|পেটে মোচড় বা ব্যথা|pet betha mochor colic abdominal pain
heartburn|Heartburn, acid in throat|বুক জ্বালা, টক ঢেকুর|buk jala tok dhekur heartburn reflux gerd
dysphag|Difficulty swallowing|গিলতে কষ্ট|gilte koshto dysphagia swallowing
satiety|Feels full early|অল্প খেলেই পেট ভরা|olpo khele pet bhora early satiety
diarrhoea|Diarrhoea|ডায়রিয়া, পাতলা পায়খানা|patla paykhana dayria dairia diarrhoea loose motion
diarlong|Diarrhoea for over 4 weeks|৪ সপ্তাহের বেশি ডায়রিয়া|dirghodin diarrhoea chronic|diarrhoea
ricewater|Profuse watery stool|চাল ধোয়া পানির মতো পায়খানা|chal dhoya pani cholera rice water|diarrhoea
blooddiar|Bloody diarrhoea, mucus|রক্ত ও আমযুক্ত পায়খানা|rokto am amasha dysentery bloody diarrhoea|diarrhoea
steator|Greasy, floating stool|তেলতেলে ভাসা পায়খানা|teltele steatorrhoea fatty stool|diarrhoea
rectbleed|Fresh blood with stool|পায়খানার সাথে তাজা রক্ত|taja rokto paykhana rectal bleeding piles
constip|Constipation|কোষ্ঠকাঠিন্য|koshtho kathinno constipation
bowelchg|Recent change in bowel habit|মলত্যাগের অভ্যাস বদল|ovvash bodol bowel habit change
abdmass|Lump in abdomen|পেটে চাকা|pete chaka abdominal mass lump
worms|Worms seen in stool|পায়খানায় কৃমি|krimi worm
analitch|Itching around anus|পায়ুপথে চুলকানি|payu chulkani anal itch pinworm
dysuria|Burning urination|প্রস্রাবে জ্বালা|proshrabe jala dysuria burning urine
frequency|Urinary frequency, urgency|বারবার প্রস্রাবের বেগ|barbar proshrab frequency urgency
loinpain|Loin pain|কোমরের পাশে ব্যথা|komor pashe betha loin flank pain
coliclo|Severe loin-to-groin pain|কোমর থেকে কুঁচকিতে তীব্র ব্যথা|kuchki betha renal colic stone pathor|loinpain
haematuria|Blood in urine|প্রস্রাবে রক্ত|proshrabe rokto haematuria blood urine
frothy|Frothy urine|ফেনাযুক্ত প্রস্রাব|fena proshrab frothy foamy proteinuria
oliguria|Little urine|প্রস্রাব কম|proshrab kom oliguria anuria
poorflow|Slow urine stream, straining|প্রস্রাবের ধারা দুর্বল|dhara durbol prostate poor flow hesitancy
genulcer|Genital ulcer|যৌনাঙ্গে ঘা|jounango gha genital ulcer
discharge|Genital discharge|যৌনাঙ্গে স্রাব|srab discharge leucorrhoea urethral
testis|Testicular pain or lump|অণ্ডকোষে ব্যথা বা চাকা|ondokosh testis lump orchitis scrotal
amenorr|Periods stopped or irregular|মাসিক বন্ধ বা অনিয়মিত|mashik bondho oniyomito amenorrhoea irregular period
galact|Milk from breast, not nursing|স্তন থেকে দুধ (সন্তান না থাকলেও)|ston dudh galactorrhoea prolactin
libido|Low libido, impotence|যৌন আগ্রহ কমা, অক্ষমতা|jouno durbolota libido erectile impotence
gynaeco|Breast enlargement in men|ছেলেদের স্তন বড়|cheleder ston gynaecomastia
infert|Infertility|সন্তান না হওয়া|shontan na howa infertility
acral|Enlarging hands, feet, face|হাত-পা ও মুখ বড় হওয়া|hat pa boro acromegaly ring shoe
moonface|Round face, central fat|মুখ গোল, পেটে চর্বি|mukh gol moon face cushing
paroxbp|Attacks of headache, sweating, palpitation|হঠাৎ মাথাব্যথা, ঘাম ও ধড়ফড়|phaeochromocytoma attack paroxysmal
flushing|Flushing of the face|মুখ হঠাৎ লাল ও গরম|mukh lal flushing carcinoid
jointpain|Joint pain|গিঁটে ব্যথা|gite betha joint pain arthralgia
jointswell|Swollen small joints, both sides|দুই পাশের ছোট গিঁট ফোলা|choto git fola rheumatoid symmetrical|jointpain
onejoint|One hot, swollen joint|একটি গিঁট লাল, গরম, ফোলা|ekti git fola monoarthritis septic|jointpain
bigtoe|Sudden pain in big toe|বুড়ো আঙুলে হঠাৎ তীব্র ব্যথা|buro angul gout big toe|onejoint
migrjoint|Joint pain moving from joint to joint|এক গিঁট থেকে আরেক গিঁটে ব্যথা|migratory joint rheumatic fever bat jor|jointpain
morstiff|Morning stiffness over 30 minutes|সকালে ৩০ মিনিটের বেশি জড়তা|shokale jorota morning stiffness
backpain|Back pain|কোমর বা পিঠে ব্যথা|komor pith betha back pain
inflback|Back stiffness, better with exercise|কোমরে জড়তা, নড়াচড়ায় কমে|komor jorota ankylosing spondylitis inflammatory|backpain
bonepain|Bone pain|হাড়ে ব্যথা|har betha bone pain
fracture|Fracture after minor injury|সামান্য আঘাতে হাড় ভাঙা|har bhanga fracture osteoporosis
myalgia|Muscle pain, body ache|শরীর বা মাংসপেশিতে ব্যথা|shorir betha gaye betha myalgia body ache
calfpain|Severe calf muscle pain|পায়ের গোছায় তীব্র ব্যথা|paer gocha calf pain leptospirosis|myalgia
girdle|Shoulder and hip girdle stiffness|কাঁধ ও নিতম্বে ব্যথা-জড়তা|kadh nitombo polymyalgia
raynaud|Fingers turn white or blue in cold|ঠান্ডায় আঙুল সাদা বা নীল|angul shada nil raynaud
skintight|Tight skin of fingers|আঙুলের ত্বক শক্ত|angul shokto scleroderma sclerodactyly
clubbing|Finger clubbing|আঙুলের মাথা মোটা (ক্লাবিং)|clubbing angul mota
cyanosis|Blue lips|ঠোঁট নীল|thot nil cyanosis
enodosum|Painful red lumps on shins|পায়ের সামনে ব্যথাযুক্ত লাল চাকা|lal chaka erythema nodosum
kneckulc|Repeated miscarriage|বারবার গর্ভপাত|gorbhopat miscarriage abortion
clot|Previous blood clot|আগে রক্ত জমাট বাঁধা (DVT/PE)|rokto jomat thrombosis clot dvt
recinf|Repeated infections|বারবার সংক্রমণ|barbar infection recurrent shongkromon
alcohol|Alcohol use|মদ্যপান|mod alcohol
smoker|Smoker|ধূমপায়ী|dhumpan cigarette smoker biri
diabhx|Known diabetes|আগে থেকে ডায়াবেটিস|diabetes ache known sugar
drughx|New drug recently started|সম্প্রতি নতুন ওষুধ|notun oshudh new drug
nsaid|Painkiller (NSAID) use|ব্যথার ওষুধ খান|bethar oshudh painkiller nsaid
transf|Repeated blood transfusion|বারবার রক্ত নেওয়া|rokto newa transfusion
famhx|Family member with same illness|পরিবারে একই রোগ|poribar family history bongshogoto
tbcontact|Contact with TB patient|যক্ষ্মা রোগীর সংস্পর্শ|jokkha contact tb
flood|Contact with flood or field water|বন্যা বা ধানক্ষেতের পানির সংস্পর্শ|bonna dhan khet pani flood water
sexrisk|Unprotected sex|অরক্ষিত যৌনমিলন|orokkhito jouno unprotected sex
animal|Contact with livestock, raw milk|গরু-ছাগল বা কাঁচা দুধের সংস্পর্শ|goru chagol kacha dudh livestock brucella
datejuice|Raw date-palm juice|কাঁচা খেজুরের রস খেয়েছেন|khejur rosh nipah date palm
hilltr|Travel to hill or forest area|পাহাড়ি বা বনাঞ্চলে গিয়েছেন|pahar bon bandarban malaria travel
postpart|Recent childbirth, heavy bleeding|সম্প্রতি প্রসব, বেশি রক্তক্ষরণ|prosob delivery postpartum
immob|Recent surgery or long bed rest|সম্প্রতি অপারেশন বা দীর্ঘ শুয়ে থাকা|operation bed rest surgery immobile
steroiduse|Long steroid use|দীর্ঘদিন স্টেরয়েড|steroid prednisolone
hydropho|Fear of water, after dog bite|পানি দেখে ভয়, কুকুর কামড়েছে|kukur kamor jolatonko rabies hydrophobia
woolsput|Paroxysmal cough with whoop|একটানা কাশির পর হুপ শব্দ|hooping cough pertussis whoop|cough
elephl|Long-standing leg or scrotal swelling|দীর্ঘদিন পা বা অণ্ডকোষ ফোলা (গোদ)|god rog filaria elephantiasis lymphoedema
sleepfly|Poor growth or delayed puberty|বাড়ন্ত কম বা বয়ঃসন্ধি দেরি|baronto kom short stature delayed puberty growth
neckpain|Neck pain|ঘাড় ব্যথা|ghar betha neck pain spondylosis
shoulder|Shoulder pain, stiffness|কাঁধে ব্যথা বা জড়তা|kadh betha shoulder frozen
kneepain|Knee pain|হাঁটু ব্যথা|hatu betha knee|jointpain
hippain|Hip pain|কুঁচকি বা নিতম্বের গিঁটে ব্যথা|hip betha kuchki|jointpain
heelpain|Heel pain|গোড়ালি ব্যথা|gorali betha heel plantar enthesitis
nails|Nail changes (spoon, pitted, thick)|নখের পরিবর্তন|nokh nail koilonychia pitting
drymouth|Dry mouth|মুখ শুকিয়ে যাওয়া|mukh shukay dry mouth xerostomia
toothgum|Toothache, swollen gums|দাঁত বা মাড়িতে ব্যথা ও ফোলা|dat mari betha tooth gum dental
facepain|Facial pain, electric shock-like|মুখে বিদ্যুতের মতো ব্যথা|mukhe betha facial pain shock
stridor|Noisy breathing in (stridor)|শ্বাস নিতে শব্দ, গলা আটকানো|stridor gola atkano noisy
earpain|Ear pain or discharge|কানে ব্যথা বা পুঁজ|kane betha puj ear pain otitis
hiccup|Hiccups|হেঁচকি|hechki hiccup
regurg|Food comes back up|খাবার উঠে আসা|khabar uthe asha regurgitation
tenesm|Feeling of incomplete emptying|পায়খানা অসম্পূর্ণ মনে হওয়া|oshompurno paykhana tenesmus
incont|Leaking urine or stool|প্রস্রাব বা পায়খানা ধরে রাখতে না পারা|dhore rakhte incontinence leak
suddret|Cannot pass urine|প্রস্রাব আটকে যাওয়া|proshrab atke retention
wasting|Muscle wasting|মাংসপেশি শুকিয়ে যাওয়া|mangsho shukay wasting atrophy
twitch|Muscle twitching|মাংসপেশি লাফানো|lafano fasciculation twitch
halluc|Hallucinations|অবাস্তব দেখা বা শোনা|hallucination obastob psychosis
behav|Change in behaviour|আচরণ বদলে যাওয়া|achoron behaviour personality psychosis
mania|Overactive, little need for sleep|অতিরিক্ত উচ্ছ্বাস, ঘুম লাগে না|mania ucchash overactive bipolar
nightblind|Night blindness|রাতকানা|ratkana night blindness vitamin a
dysmen|Painful periods|মাসিকে ব্যথা|mashike betha dysmenorrhoea period pain
pmb|Bleeding between periods, after sex or menopause|মাসিকের বাইরে বা মেনোপজের পর রক্ত|postmenopausal postcoital bleeding irregular
breastl|Breast lump|স্তনে চাকা|stone chaka breast lump cancer
scrswell|Scrotal swelling|অণ্ডকোষ ফোলা|ondokosh fola scrotal hydrocele
apnoea|Breathing stops during sleep|ঘুমে শ্বাস বন্ধ হওয়া|ghume shash bondho apnoea|snore
swellall|Swelling of whole body|সারা শরীর ফোলা|shara shorir fola anasarca generalised oedema|oedema
xanth|Yellow fatty lumps on eyelids or tendons|চোখের পাতা বা রগে হলুদ চর্বি|xanthelasma xanthoma holud chorbi
dactyl|Whole finger or toe swollen|আস্ত আঙুল ফোলা|angul fola dactylitis sausage
livedo|Net-like purple skin|ত্বকে জালের মতো বেগুনি দাগ|livedo jaler moto
gangr|Black dead finger or toe|আঙুল কালো হয়ে পচা|gangrene pocha kalo angul
footulc|Foot ulcer|পায়ে ঘা|paye gha foot ulcer diabetic|skinulcer
legulc|Leg ulcer, varicose veins|পায়ের শিরা ফোলা বা ঘা|varicose shira leg ulcer
poison|Swallowed poison, tablets or chemical|বিষ বা বেশি ওষুধ খেয়েছে|bish kheyeche oshudh poison overdose suicide
saliva|Drooling, excess saliva|মুখ দিয়ে লালা ঝরা|lala drooling salivation
smallpup|Pinpoint pupils|চোখের মণি খুব ছোট|pinpoint pupil moni choto
bigpup|Dilated pupils|চোখের মণি বড়|dilated pupil moni boro mydriasis
mouthburn|Burnt, painful mouth after swallowing something|কিছু খেয়ে মুখ-গলা পুড়ে যাওয়া|acid corrosive harpic mukh pora
sting|Sting by scorpion, bee or sea animal|বিচ্ছু, মৌমাছি বা সামুদ্রিক প্রাণীর হুল|bicchu moumachi bolta hul sting jellyfish
puffer|Ate puffer fish or other sea fish|পটকা বা সামুদ্রিক মাছ খেয়েছে|potka mach puffer fish tuna
mushr|Ate wild mushroom|বুনো মাশরুম খেয়েছে|mushroom banger chata
samemeal|Others ill after the same meal|একই খাবার খেয়ে অন্যরাও অসুস্থ|food poisoning dawat khabar
coldexp|Long exposure to cold|অনেকক্ষণ ঠান্ডায় ছিল|thanda shit cold exposure
altitude|Recently climbed a high mountain|উঁচু পাহাড়ে উঠেছে|altitude pahar mountain everest
diving|Scuba or deep diving|গভীর পানিতে ডুব (ডাইভিং)|diving dubury scuba
drown|Pulled out of water|পানিতে ডুবে গিয়েছিল|dube jawa drowning pani
deepwound|Severe pain or black, blistered skin spreading from a wound|ক্ষত থেকে দ্রুত ছড়ানো তীব্র ব্যথা, কালো বা ফোসকা|necrotising gangrene khoto kalo crepitus|cellul
handfoot|Blisters on palms, soles and in mouth|হাতের তালু, পায়ের তলা ও মুখে ফোসকা|hand foot mouth fosha haat pa mukh
antibio|Antibiotic taken recently|সম্প্রতি অ্যান্টিবায়োটিক খেয়েছে|antibiotic
hospital|In hospital for more than 2 days|২ দিনের বেশি হাসপাতালে ভর্তি|hospital vorti icu
immsup|Weak immunity (HIV, chemo, transplant, steroid)|রোগ প্রতিরোধ কম (HIV, কেমো, প্রতিস্থাপন)|hiv chemo transplant immunosuppressed protirodh kom
rawfood|Raw or undercooked fish, meat or snail|কাঁচা বা আধাসেদ্ধ মাছ-মাংস-শামুক|kacha mach mangsho shamuk raw
creep|Itchy line creeping on the skin|চামড়ায় আঁকাবাঁকা চুলকানির দাগ সরে যায়|larva migrans line creeping
movswell|Swelling that moves or comes and goes|ফোলা সরে যায়, আসে-যায়|migratory swelling fola sore jay
nodule|Painless lumps on the skin|চামড়ায় ব্যথাহীন গুটি|guti nodule lump chamra
wart|Warty growth|আঁচিল|achil wart
umbil|Small pearly bumps with a central dimple|মাঝে গর্তওয়ালা ছোট দানা|molluscum dana
lice|Lice or nits|উকুন|ukun lice nits
boil|Boils or pus-filled spots|ফোঁড়া, পুঁজভরা দানা|fora boil puj pustule
crust|Honey-coloured crusts on sores|ঘায়ে হলুদ চটা|impetigo chota holud
targetr|Target-like round spots|নিশানার মতো গোল দাগ|target rash gol dag|rash
hypopat|White or pale patches on the skin|চামড়ায় সাদা দাগ|sada dag white patch sheti chuli
ring|Ring-shaped patch on the skin|চামড়ায় গোল চাকার মতো দাগ|ring gol chaka dag
darkfold|Dark velvety skin at neck or armpit|ঘাড়-বগলের চামড়া কালো ও মখমলের মতো|acanthosis ghar kalo|pigment
mole|Mole that is changing or bleeding|তিল বড় হচ্ছে, রং বদলাচ্ছে বা রক্ত পড়ছে|til mole melanoma
bedsore|Sore over pressure area in a bedridden patient|শুয়ে থেকে পিঠে-কোমরে ঘা|bedsore pressure sore
peel|Skin peeling off|চামড়া উঠে যাওয়া|chamra utha peeling
redall|Whole skin red|সারা শরীরের চামড়া লাল|erythroderma lal|rash
redtongue|Bright red tongue, cracked lips|টকটকে লাল জিভ, ফাটা ঠোঁট|strawberry tongue lal jiv
syncex|Fainting during exertion|পরিশ্রমে অজ্ঞান হওয়া|exertional syncope porisrom oggan|syncope
famsud|Sudden death of a young relative|পরিবারে অল্প বয়সে হঠাৎ মৃত্যু|family sudden death hothat mrittu
stressev|Severe emotional shock just before|ঠিক আগে বড় মানসিক আঘাত|emotional shock shok stress
recmi|Heart attack in recent days or weeks|সম্প্রতি হার্ট অ্যাটাক হয়েছে|recent heart attack mi
armuse|Dizziness or arm pain on using the arm|হাত চালালে মাথা ঘোরা বা হাত ব্যথা|arm claudication haat
dust|Work with dust, cotton, stone or asbestos|ধুলা, তুলা, পাথর বা জাহাজভাঙা কাজ|dhula tula pathor garments ship breaking asbestos
workb|Breathing worse on working days|কাজের দিনে শ্বাসকষ্ট বাড়ে|occupational kaj
choke|Coughing or choking while eating|খাওয়ার সময় বিষম-কাশি|choke bishom aspiration
coughleak|Urine leaks on coughing|কাশি-হাঁচিতে প্রস্রাব পড়ে|stress incontinence kashi prosrab|incont
urgeleak|Urine leaks before reaching toilet|টয়লেটে যাওয়ার আগেই প্রস্রাব পড়ে|urge incontinence|incont
elbow|Elbow pain|কনুই ব্যথা|konui elbow
wrist|Wrist or thumb pain|কব্জি বা বুড়ো আঙুলে ব্যথা|kobji wrist thumb
fingbend|Finger stuck bent or locking|আঙুল বাঁকা হয়ে আটকে যায়|trigger finger angul atke
shinex|Shin pain on exercise|দৌড়ালে পায়ের সামনে ব্যথা|shin pain
ankle|Ankle pain|গোড়ালির গাঁট ব্যথা|ankle gorali
curve|Curved back or spine|মেরুদণ্ড বাঁকা|kujo scoliosis kyphosis merudondo baka
bonelump|Lump or swelling on a bone|হাড়ের উপর চাকা বা ফোলা|har fola bone tumour
earred|Red, painful, swollen ear|কান লাল, ফোলা ও ব্যথা|ear pinna kan lal
floaters|Flashes of light or floating spots|চোখে আলোর ঝলক বা ভাসমান দাগ|floaters flashes jholok
watery|Watery or sticky eye|চোখে পানি বা পিচুটি|pichuti chokh otha conjunctivitis
halo|Haloes round lights with eye pain|আলোর চারপাশে রংধনু, চোখে ব্যথা|glaucoma halo rongdhonu|eyepain
whitepup|White pupil in a child|শিশুর চোখের মণি সাদা|leucocoria retinoblastoma moni sada
gradvis|Slow loss of vision|ধীরে ধীরে দৃষ্টি কমা|dristi koma chani cataract|vision
suddvis|Sudden loss of vision|হঠাৎ দৃষ্টি চলে যাওয়া|hothat ondho sudden blind|vision
eyeswell|Swollen eyelid or area round the eye|চোখের পাতা বা চারপাশ ফোলা|chokher pata fola orbital
jerk|Sudden brief jerks of the body|শরীর হঠাৎ ঝাঁকুনি দেওয়া|myoclonus jhakuni
tics|Repeated blinking, twitching or sounds|বারবার চোখ টেপা, মুখভঙ্গি বা শব্দ|tics tourette
dyston|Neck or limb twists and stays bent|ঘাড় বা হাত-পা বেঁকে থাকে|dystonia ghar baka
facetwit|Twitching of one side of the face|মুখের এক পাশ লাফানো|hemifacial spasm mukh lafano
falls|Repeated falls|বারবার পড়ে যাওয়া|falls pore jawa
footdrop|Cannot lift the foot|পায়ের পাতা তুলতে পারে না|foot drop
armweak|Weakness of one arm or hand|এক হাত দুর্বল|arm weak haat durbol
headinj|Head injury|মাথায় আঘাত|head injury mathay aghat accident
sleepatt|Irresistible sleep in daytime|দিনে হঠাৎ ঘুমিয়ে পড়া|narcolepsy ghum
dreamact|Shouts or hits out during dreams|ঘুমে স্বপ্ন দেখে চিৎকার বা হাত-পা ছোঁড়া|rem sleep shopno
neckarm|Neck pain going down the arm|ঘাড় থেকে হাতে নামা ব্যথা|cervical radiculopathy ghar haat|neckpain
sciatica|Back pain going down the leg|কোমর থেকে পায়ে নামা ব্যথা|sciatica komor pa|backpain
bendease|Leg pain on walking, eases on bending forward|হাঁটলে পা ব্যথা, সামনে ঝুঁকলে কমে|spinal stenosis
obsess|Repeated unwanted thoughts, washing or checking|একই চিন্তা, বারবার ধোয়া বা দেখা|ocd suchibai bar bar dhowa
trauma|Flashbacks or nightmares after a bad event|দুর্ঘটনার স্মৃতি বা দুঃস্বপ্ন ফিরে আসা|ptsd flashback
phobia|Strong fear of a place or thing|কোনো জায়গা বা জিনিসে তীব্র ভয়|phobia voy
fatfear|Fear of getting fat, avoids food|মোটা হওয়ার ভয়ে কম খাওয়া|anorexia nervosa mota voy
binge|Binge eating then vomiting|বেশি খেয়ে ইচ্ছা করে বমি|bulimia binge
social|Child avoids eye contact, late speech|শিশু চোখে তাকায় না, কথা দেরিতে|autism kotha deri
hyperact|Restless child, cannot pay attention|শিশু অস্থির, মনোযোগ নেই|adhd osthir monojog
bodyworry|Keeps fearing a serious illness despite normal tests|পরীক্ষা ভালো, তবু বড় রোগের ভয়|hypochondria health anxiety rog voy
drugabuse|Uses yaba, heroin, cannabis or sleeping pills|ইয়াবা, হেরোইন, গাঁজা বা ঘুমের ওষুধের নেশা|yaba heroin ganja nesha drug addiction
milk|Gas or loose stool after milk|দুধ খেলে গ্যাস বা পাতলা পায়খানা|dudh lactose
mealpain|Abdominal pain after every meal|খাওয়ার পর পেটে ব্যথা|postprandial pain khawar por|abdpain
analpain|Pain or pus at the anus|পায়খানার রাস্তায় ব্যথা বা পুঁজ|anal pain fistula fissure vogondor
cyclvom|Repeated attacks of vomiting, well in between|কিছুদিন পরপর বমির আক্রমণ, মাঝে সুস্থ|cyclical vomiting bomi|nausea
birth|Present since birth or early childhood|জন্ম বা ছোটবেলা থেকে|jonmo thekei congenital chotobela
transpl|Bone marrow or organ transplant|অস্থিমজ্জা বা অঙ্গ প্রতিস্থাপন হয়েছে|transplant bmt kidney
duringtx|Fever, back pain or shivering during transfusion|রক্ত দেওয়ার সময় জ্বর, কাঁপুনি বা কোমর ব্যথা|transfusion reaction rokto dewa
attackfev|Repeated attacks of fever, well in between|বারবার জ্বরের আক্রমণ, মাঝে সুস্থ|periodic fever bar bar jor
lipswell|Repeated lip, face or throat swelling without itch|বারবার ঠোঁট-মুখ ফোলা, চুলকানি নেই|angioedema thot fola
tick|Tick bite|এঁটেল পোকার কামড়|tick atel poka kamor
chemo|Receiving cancer treatment|ক্যান্সারের চিকিৎসা চলছে|chemotherapy radiotherapy cancer
knowca|Known cancer|আগে থেকে ক্যান্সার আছে|known cancer metastasis
eyechem|Chemical splashed in eye|চোখে রাসায়নিক বা চুন পড়েছে|chun chemical eye
sunscale|Rough scaly spot on sun-exposed skin|রোদে থাকা চামড়ায় খসখসে দাগ|actinic keratosis
softlump|Soft movable lump under the skin|চামড়ার নিচে নরম নড়াচড়া করা চাকা|lipoma norom chaka
sleepwalk|Walking or screaming in sleep|ঘুমের মধ্যে হাঁটা বা চিৎকার|sleepwalking ghum hata
selfharm|Self-harm or suicidal thoughts|নিজের ক্ষতি বা আত্মহত্যার চিন্তা|suicide attohotta self harm
plant|Ate a plant, seed or fruit (datura, castor)|ধুতুরা, ভেরেণ্ডা বা বুনো ফল-বীজ খেয়েছে|dhutura datura castor verenda gach fol plant
battery|Works with batteries, lead or metal|ব্যাটারি, সিসা বা ধাতুর কাজ|battery shisha lead metal
kneefront|Swelling in front of the knee|হাঁটুর সামনে ফোলা|hatu fola housemaid knee|kneepain
kneeback|Swelling behind the knee|হাঁটুর পেছনে ফোলা|baker cyst hatur pechone|kneepain
twist|Joint injured by a twist or fall|মোচড় বা আঘাতে গিঁটে চোট|ligament injury mochkano aghat sprain
ptosisx|One eyelid droops|এক চোখের পাতা ঝুলে থাকে|ptosis chokher pata jhola horner
onepupil|Pupils of unequal size|দুই চোখের মণি অসমান|anisocoria horner moni osoman
odface|Unusual face with slow development|চেহারায় ভিন্নতা ও বিকাশে দেরি|dysmorphic syndrome chehara
delay|Child slow to sit, walk, talk or learn|শিশুর বসা, হাঁটা, কথা বা শেখায় দেরি|developmental delay bikash deri
bedwet|Bedwetting|বিছানায় প্রস্রাব|enuresis bichanay prosrab
bloodeye|Blood patch on white of the eye, painless|চোখের সাদায় রক্তের দাগ, ব্যথা নেই|subconjunctival haemorrhage chokhe rokto
farvis|Cannot see far or near, better with glasses|দূরে বা কাছে ঝাপসা, চশমায় ভালো|refractive error choshma myopia|vision
transvis|Vision goes for a few minutes, then returns|কয়েক মিনিট দৃষ্টি গিয়ে ফিরে আসে|amaurosis fugax|vision
distort|Straight lines look bent|সোজা রেখা বাঁকা দেখায়|metamorphopsia macula|vision
eyeitch|Itchy eyes|চোখ চুলকানো|allergic conjunctivitis chokh chulkani
globus|Feels a lump in the throat|গলায় কিছু আটকে আছে মনে হয়|globus golay doka
nosebl|One-sided blocked nose|এক পাশের নাক বন্ধ|nasal polyp cancer nak bondho
barkc|Barking cough in a child|শিশুর ঘেউ ঘেউ কাশি|croup kashi|cough
ribtend|Tender ribs, worse on pressing|চাপ দিলে বুকের হাড়ে ব্যথা|costochondritis tietze buk
retch|Blood after repeated vomiting|বারবার বমির পর রক্ত|mallory weiss bomi rokto|haemat
asplen|Spleen removed|প্লীহা কেটে ফেলা|splenectomy asplenia pliha
bitean|Bitten by dog, cat or person|কুকুর, বিড়াল বা মানুষের কামড়|kukur biral kamor bite
pregrash|Itchy rash in pregnancy|গর্ভাবস্থায় চুলকানি দানা|pregnancy rash itch gorvo
bleedpreg|Bleeding in pregnancy|গর্ভাবস্থায় রক্তপাত|abruption pregnancy bleeding gorvo
vulva|Itch or soreness of genitals|যৌনাঙ্গে চুলকানি বা জ্বালা|vulva penis balanitis chulkani
vlump|Painful lump beside the vagina|যোনিপথের পাশে ব্যথার গোটা|bartholin cyst
muteness|Mute or holds one posture|কথা বলে না, একভাবে স্থির থাকে|catatonia mutism
gamble|Cannot stop gambling|জুয়া ছাড়তে পারে না|gambling jua
defiant|Child defiant, aggressive|শিশু অবাধ্য, মারমুখী|oppositional conduct obaddho
burnx|Burn or scald|আগুন বা গরমে পোড়া|burn pora agun
milkyur|Milky urine|দুধের মতো প্রস্রাব|chyluria prosrab dudh
facehum|Weak face and shoulders, winged shoulder blade|মুখ ও কাঁধ দুর্বল|facioscapulohumeral
coldmyo|Muscles slow to relax|মাংসপেশি ধরে থাকে, ছাড়ে না|myotonia mutho khulte deri
exmyo|Muscle cramps and dark urine after exercise|ব্যায়ামের পর পেশিতে ব্যথা ও গাঢ় প্রস্রাব|mcardle exercise
anaesth|High fever during anaesthesia|অজ্ঞান করার সময় প্রচণ্ড জ্বর|malignant hyperthermia operation
antipsy|Takes antipsychotic or vomiting medicine|মানসিক রোগের বা বমির ওষুধ খায়|antipsychotic haloperidol metoclopramide
icu|Long ICU stay, now weak|ICU-তে থাকার পর দুর্বল|icu critical illness
refeed|Started feeding after long starvation|অনেকদিন না খেয়ে থাকার পর খাওয়া শুরু|refeeding
afterstom|Previous stomach operation|আগে পাকস্থলীর অপারেশন|gastrectomy bariatric dumping
palmthick|Thick skin on palms and soles|হাত-পায়ের তালু পুরু|palmoplantar keratoderma
needle|Needlestick injury|সুচ ফুটেছে|needle stick such futeche
eyetrau|Eye hit or pierced|চোখে আঘাত লেগেছে|eye injury chokhe aghat
hungerpain|Upper abdominal pain when hungry or at night, eases with food|খালি পেটে বা রাতে পেটের উপরে ব্যথা, খেলে কমে|khali pet betha khele kome hunger pain ulcer|epigpain
shiftpain|Pain began near the navel, moved to right lower side|নাভির পাশে শুরু, পরে ডান তলপেটে ব্যথা|nabhi dan tolpet betha appendix shifting|rlqpain
rigid|Very severe abdominal pain, abdomen rigid|পেটে প্রচণ্ড ব্যথা, পেট শক্ত|pet shokto prochondo betha guarding rigidity peritonitis|abdpain
nostool|No stool or wind passed, abdomen distended|পায়খানা ও বায়ু দুটোই বন্ধ, পেট ফোলা|paykhana bayu bondho gas bondho pet fola obstruction|abdpain
stoolease|Abdominal pain eases after passing stool|পায়খানা করলে পেটের ব্যথা কমে|paykhana korle betha kome ibs|abdpain
wallpain|Abdominal pain at one spot, worse on moving|পেটের এক জায়গায় ব্যথা, নড়লে বাড়ে|norle bare pet betha ek jaygay abdominal wall carnett|abdpain
suddlow|Sudden severe pain on one side of lower abdomen|তলপেটের এক পাশে হঠাৎ তীব্র ব্যথা|hothat tolpet ek pashe tibro betha ovary torsion cyst|lowabd
radarm|Chest pain spreading to arm, jaw or neck|বুকের ব্যথা হাত, চোয়াল বা গলায় যায়|buk betha bam hat choyal gola heart attack|chestpain
movpain|Chest pain on turning or moving the body|নড়াচড়া বা পাশ ফিরলে বুকে ব্যথা|norachora pash firle buke betha muscle musculoskeletal|
postnas|Mucus dripping behind the nose, clearing the throat|নাকের পেছন দিয়ে গলায় সর্দি নামে, গলা খাঁকারি|golay sordi name gola khakari post nasal drip|
acei|Takes BP medicine ending in -pril (ramipril, enalapril)|প্রেসারের "-pril" ওষুধ খান (ramipril, enalapril)|pressure oshudh ramipril enalapril lisinopril ace inhibitor|
pinkfroth|Pink frothy sputum|গোলাপি ফেনাযুক্ত কফ|golapi fena kof pulmonary oedema|cough
bandhead|Tight band-like headache, both sides|মাথার দুই পাশে চেপে ধরা ব্যথা|matha chepe dhora bethar tension tight band|headache
morninghead|Headache worse in the morning, on coughing or lying down|সকালে, কাশলে বা শুলে মাথাব্যথা বাড়ে|shokale matha betha bare kashle raised pressure|headache
aura|Zigzag lights before the headache|মাথাব্যথার আগে চোখে আলোর ঝিলিক|chokhe alo jhilik migraine aura|headache
posvert|Brief spinning on turning the head or in bed|মাথা ঘোরালে বা পাশ ফিরলে কয়েক সেকেন্ড ঘোরে|matha ghorale pash firle ghore positional vertigo bppv|vertigo
suddpalp|Attacks of very fast heartbeat, start and stop suddenly|হঠাৎ শুরু হঠাৎ থামা দ্রুত বুক ধড়ফড়|hothat buk dhorfor shuru theme jay svt|palpit
missbeat|Heart seems to skip a beat|মাঝে মাঝে হৃৎস্পন্দন বাদ পড়ে|heart beat bad pore skip missed beat|palpit
useworse|Joint pain worse on use, better with rest|কাজ করলে গিঁটের ব্যথা বাড়ে, বিশ্রামে কমে|kaj korle git betha bare bishrame kome osteoarthritis|jointpain
backload|Back pain after lifting, eases with rest|ভারী কিছু তোলার পর কোমর ব্যথা, বিশ্রামে কমে|bhari tola komor betha bishram mechanical lifting|backpain
ccb|Takes amlodipine or similar BP medicine|প্রেসারের amlodipine জাতীয় ওষুধ খান|amlodipine nifedipine cilnidipine pressure oshudh|
nocturia|Wakes at night to pass urine|রাতে বারবার প্রস্রাবের জন্য ওঠেন|rate prosrab nocturia|frequency
eveswell|Both legs swell by evening, less by morning|বিকেলে দুই পা ফোলে, সকালে কমে|bikele pa fole shokale kome|oedema
testsudd|Sudden severe pain in one testis|হঠাৎ এক অণ্ডকোষে তীব্র ব্যথা|hothat ondokosh betha torsion|testis
handnight|Hand numb or painful at night, eased by shaking|রাতে হাত ঝিনঝিন করে, ঝাঁকালে কমে|rate hat jhinjhin jhakale kome carpal tunnel|numb
painstool|Sharp pain while passing hard stool|শক্ত পায়খানার সময় তীব্র ব্যথা|paykhana shomoy betha fissure|analpain
restleg|Urge to move the legs at night|রাতে শুলে পা নাড়াতে অস্থির ইচ্ছা|restless legs osthir pa nara jhimjhim
snakeb|Snake bite|সাপে কাটা, সাপের কামড়|sap kata shap kamor saper kamor snakebite bite cobra viper`,
DZ:`dengue|Dengue|ডেঙ্গু|4|fever3 headache3 retroorb2 myalgia3 jointpain2 backpain2 rash2 nausea2 petechiae2 bleedgum1 epistaxis1 menorr1 abdpain2 fatigue2 lowbp1 liverbig1 redeye1 melaena1|plt-3 wbc-3 neut-2 alt+2 hb+1 alb-1 ns1+2 dengm+2||NS1 (প্রথম ৫ দিন) বা IgM, প্রতিদিন CBC ও Hct; Abdominal pain (পেটব্যথা), Vomiting (বমি), Bleeding (রক্তপাত) থাকলে ভর্তি।|!|342|dengue
chikv|Chikungunya|চিকুনগুনিয়া|3|fever3 jointpain3 jointswell2 rash2 myalgia3 headache2 backpain2 redeye1 fatigue2 morstiff1|lym-3 plt-1 wbc-1 alt+1||Chikungunya PCR (প্রথম সপ্তাহ) বা IgM; Dengue (ডেঙ্গু) বাদ না দিয়ে NSAID নয়।||353|
typhoid|Typhoid / paratyphoid (enteric) fever|টাইফয়েড|4|fever3 feverlong2 headache3 constip2 diarrhoea2 abdpain2 anorexia2 fatigue2 spleen2 rash1 cough1 myalgia2 confusion1 melaena1 chills1 nausea1|wbc-2 eos-2 plt-1 alt+2 infl+2 hb-1||Blood culture (অ্যান্টিবায়োটিকের আগে); Widal একা নির্ভরযোগ্য নয়; Severe abdominal pain (পেটে তীব্র ব্যথা) বা Bleeding (রক্তপাত) হলে জরুরি।||362|
malaria|Malaria|ম্যালেরিয়া|2|fever3 chills3 sweat2 headache3 nausea2 jaundice1 spleen2 liverbig1 pallor2 cough1 diarrhoea1 confusion1 hilltr3 darkurine1 myalgia2 seizure1 attackfev1|plt-3 hb-2 bil+2 mp+3 alt+1 cr+1 wbc-1 glu-1||আজই blood film ও RDT; নেগেটিভ হলে ১২–২৪ ঘণ্টা পর আবার; Unconscious (অচেতন), Jaundice (জন্ডিস) বা Oliguria (কম প্রস্রাব) হলে severe malaria।|!|375|mal
kala|Visceral leishmaniasis (kala-azar)|কালাজ্বর|2|feverlong3 chills2 spleen3 liverbig2 wtloss3 pallor3 pigment2 nodes1 cough1 diarrhoea1 oedema1 epistaxis1 fatigue2 ascites1|hb-3 wbc-3 plt-3 glob+3 alb-3 infl+2||rK39 RDT; দরকার হলে splenic/marrow aspirate-এ LD body।||382|kala
pkdl|Post-kala-azar dermal leishmaniasis|PKDL (কালাজ্বর-পরবর্তী ত্বকের রোগ)|1|rash3 patchnumb1 pigment1 hypopat3|glob+1||আগে Kala-azar (কালাজ্বর) ছিল কি না জানুন; rK39, skin smear; Leprosy (কুষ্ঠ) বাদ দিন।||383|
lepto|Leptospirosis|লেপ্টোস্পাইরোসিস|2|fever3 myalgia3 calfpain3 headache3 redeye3 jaundice2 oliguria2 flood3 nausea2 haemopt1 petechiae1 neckstiff1|wbc+2 neut+3 bil+2 cr+3 plt-2 ck+2 alt+2 infl+3||Leptospira IgM/MAT বা PCR; Jaundice (জন্ডিস) ও কিডনির সমস্যা (Weil) থাকলে ভর্তি।|!|359|lepto
scrub|Scrub typhus / rickettsial fever|স্ক্রাব টাইফাস / রিকেটসিয়া জ্বর|1|fever3 headache3 eschar3 rash2 myalgia2 nodes2 cough1 confusion1 nausea1 hilltr2 redeye1 tick2|alt+2 plt-2 infl+2 lym+1||শরীরে eschar খুঁজুন; scrub typhus IgM; সন্দেহ হলে doxycycline-এ দেরি নয়।||371|
brucel|Brucellosis|ব্রুসেলোসিস|1|fever3 feverlong2 sweat2 nsweat2 jointpain3 backpain2 animal3 spleen1 testis1 fatigue2 headache1 wtloss1|wbc-1 lym+1 alt+1 hb-1 infl+2||Brucella agglutination/serology, blood culture (ল্যাবকে জানিয়ে)।||357|
melioid|Melioidosis|মেলিওয়ডোসিস|1|fever3 diabhx3 cough2 sputum1 skinulcer1 wtloss2 flood2 abdpain1 jointpain1 boil2 diarrhoea1 spleen1 liverbig1|glu+3 neut+2 infl+3 alt+1||রক্ত, কফ, Pus (পুঁজ)-এর culture-এ B. pseudomallei; লিভার-প্লীহায় abscess দেখতে USG/CT।|!|363|
sepsis|Sepsis|সেপসিস|3|fever3 chills2 lowbp3 confusion2 dyspnoea2 oliguria2 fatigue1 hospital1 chemo1|neut+3 wbc+3 infl+3 plt-2 cr+2 bil+1 alt+1||এক ঘণ্টার মধ্যে culture, lactate, IV antibiotic ও fluid; উৎস খুঁজুন।|!|236|bact
measles|Measles|হাম|2|fever3 rash3 cough3 runny3 redeye3 diarrhoea1 nodes1|wbc-2 lym-2|<40|Koplik spot দেখুন; measles IgM; শিশুকে ভিটামিন A।||335|
rubella|Rubella|রুবেলা|1|fever2 rash3 nodes3 jointpain2|plt-1 lym+1|<40|Rubella IgM; গর্ভবতীর সংস্পর্শ হলে জরুরি পরামর্শ।||335|
parvo|Parvovirus B19 infection|পারভোভাইরাস B19|1|fever2 rash2 jointpain3 jointswell2 pallor1|ret-2 hb-1|<50|Parvovirus IgM; হিমোলাইটিক রোগী হলে হঠাৎ Hb কমতে পারে।||336|
chickenp|Chickenpox|জলবসন্ত|3|fever3 vesicle3 rash3 itch2 fatigue1|wbc-1 alt+1|<50|দেখেই রোগ ধরা যায়; বড়দের Breathlessness (শ্বাসকষ্ট) হলে X-ray; aciclovir ভাবুন।||337|
shingles|Herpes zoster (shingles)|হারপিস জোস্টার|3|dermatome3 vesicle3 numb1 rash2 fever1 facepain1 immsup1||>30|৭২ ঘণ্টার মধ্যে antiviral; চোখের কাছে হলে চক্ষু বিশেষজ্ঞ; বারবার হলে HIV পরীক্ষা।||338|
hsv|Herpes simplex infection|হারপিস সিমপ্লেক্স|3|vesicle3 mouthulcer3 genulcer2 fever1 sorethr1 nodes1|||Ulcer (ঘা) থেকে HSV PCR।||346|
mumps|Mumps|মাম্পস|2|parotid3 fever3 headache2 testis1 neckstiff1 scrswell1|amy+2 lym+1|<40|দেখেই ধরা যায়; সন্দেহ হলে saliva PCR।||339|
flu|Influenza or other viral respiratory infection|ইনফ্লুয়েঞ্জা / ভাইরাস জ্বর|5|fever3 cough3 myalgia3 headache2 sorethr2 runny3 fatigue3 chills2 smell1 dyspnoea1 anorexia1|lym-1 wbc-1||বেশির ভাগ নিজে সারে; ঝুঁকিপূর্ণ রোগী বা Breathlessness (শ্বাসকষ্ট)-এ PCR ও X-ray।||340|
covid|COVID-19|কোভিড-১৯|3|fever3 cough3 dyspnoea2 smell2 myalgia2 fatigue3 headache2 sorethr2 diarrhoea1 chestpain1 runny1 nausea1 confusion1|lym-3 infl+2 ldh+2 alt+1 fer+2||RT-PCR বা antigen; SpO₂ মাপুন; X-ray।||350|
im|Infectious mononucleosis (EBV)|ইনফেকশাস মনোনিউক্লিওসিস|2|fever3 sorethr3 nodes3 spleen2 fatigue3 rash1 facepuff1 headache2 jaundice1 petechiae1|lym+3 mono+1 alt+3 plt-1|<40|Blood film-এ atypical lymphocyte, Monospot/EBV IgM; খেলাধুলা বন্ধ (spleen)।||340|
cmv|Cytomegalovirus infection|সাইটোমেগালোভাইরাস|1|fever3 fatigue3 liverbig2 nodes1 sorethr1 jaundice1 immsup2 transpl2|lym+3 alp+2 alt+2||CMV IgM বা PCR।||341|
hivinf|HIV infection / AIDS|এইচআইভি|1|wtloss3 feverlong2 diarlong2 mouthulcer2 nodes2 recinf3 sexrisk3 nsweat2 dermatome1 rash1 fatigue2 dysphag1|lym-3 wbc-2 plt-2 hb-2 hiv+3 glob+1||HIV পরীক্ষা (কাউন্সেলিংসহ), পজিটিভ হলে CD4, TB স্ক্রিনিং।||405|hiv
pcp|Pneumocystis pneumonia|নিউমোসিস্টিস নিউমোনিয়া|1|dyspnoea3 exdysp3 cough3 fever3 wtloss2 sexrisk2 mouthulcer1 immsup3|lym-3 ldh+3 hiv+3||SpO₂ হাঁটিয়ে দেখুন, HRCT, induced sputum PCR; HIV পরীক্ষা।|!|402|
jev|Japanese or other viral encephalitis|ভাইরাল এনসেফালাইটিস|2|fever3 confusion3 seizure3 headache3 nausea2 neckstiff1 photophob1 weakside1 behav2|neut+2 na-2 infl+1||জরুরি MRI/CT ও LP; aciclovir দেরি না করে।|!|352|
nipah|Nipah virus encephalitis|নিপাহ ভাইরাস|1|fever3 datejuice3 confusion3 headache3 dyspnoea2 cough2 seizure2 nausea2|plt-1 wbc-1 alt+1 na-1||এখনই রোগী আলাদা রাখুন, IEDCR-এ জানান; PCR।|!|353|
rabies|Rabies|জলাতঙ্ক|1|hydropho3 confusion2 anxiety2 fever2 numb1 dysphag2 seizure1 behav2 saliva2 bitean3|||এখনই আলাদা ও শান্ত কক্ষ; সংস্পর্শে আসা সবার টিকা।|!|1221|
tetanus|Tetanus|ধনুষ্টঙ্কার|1|trismus3 spasm3 dysphag2 backpain1 neckstiff2 rigid1 bitean1|ck+1||আজই ভর্তি: antitoxin, metronidazole, ক্ষত পরিষ্কার।|!|1224|
botul|Botulism|বটুলিজম|1|diplopia3 dysphag3 slurred3 fatigab2 ptosisx2 proxweak2 dryeye1 constip1 nausea1 bigpup2 samemeal2|||শ্বাসের ক্ষমতা মাপুন, antitoxin, জরুরি ভর্তি।|!|1225|
diphth|Diphtheria|ডিপথেরিয়া|1|sorethr3 membrane3 fever2 neckswell1 nodes2 hoarse1 dysphag2 dyspnoea1 stridor2 barkc1|neut+1|<40|সোয়াবের রিপোর্টের অপেক্ষা না করে antitoxin; রোগী আলাদা রাখুন; ECG।|!|367|
pertus|Pertussis (whooping cough)|হুপিং কাশি|1|woolsput3 coughlong2 cough3 nausea2 bloodeye1|lym+3 wbc+3||Nasopharyngeal PCR; macrolide।||137|
strepth|Streptococcal tonsillitis / scarlet fever|টনসিলাইটিস|4|sorethr3 fever3 nodes2 rash1 dysphag2 headache1 redtongue3|neut+3 infl+2|<40|Centor score; throat swab; ৩ সপ্তাহ পরে Joint pain (গিঁটে ব্যথা) হলে rheumatic fever ভাবুন।||355|
anthrax|Cutaneous anthrax|অ্যানথ্রাক্স|1|skinulcer3 animal3 oedema1 fever1 eschar2|neut+1||কালো ব্যথাহীন Ulcer (ঘা); সোয়াব culture; ciprofloxacin।||368|
leprosy|Leprosy|কুষ্ঠ|2|patchnumb3 numb3 skinulcer2 rash1 jointpain1 enodosum1 epistaxis1 footulc2 hypopat2 footdrop2 nodule2|||অনুভূতি পরীক্ষা, মোটা স্নায়ু খুঁজুন, slit-skin smear।||369|
cellulit|Cellulitis / erysipelas|সেলুলাইটিস|4|cellul3 fever2 legswell12 chills1 diabhx1 deepwound1|neut+3 infl+3 wbc+2||দাগ দিয়ে সীমানা চিহ্নিত করুন; Pain (ব্যথা) অনেক বেশি বা দ্রুত ছড়ালে necrotising fasciitis।||1264|
qfever|Q fever|Q জ্বর|1|fever3 headache3 animal3 cough2 rash1 myalgia2 jaundice1 chills2|alt+2 plt-1||Coxiella serology; হার্টের ভালভের রোগ থাকলে echo।||372|
toxo|Toxoplasmosis|টক্সোপ্লাজমোসিস|1|nodes3 fatigue1 fever1 vision1 seizure1 myalgia1 immsup2 headache1 sorethr1|lym+1||Toxoplasma IgM/IgG; গর্ভবতী ও HIV রোগীতে গুরুত্ব বেশি।||380|
cholera|Cholera / severe secretory diarrhoea|কলেরা|3|ricewater3 diarrhoea3 nausea2 cramps2 lowbp2 oliguria2 thirst2 samemeal1|cr+2 k-2 hco3-2 hb+1 na-1||এখনই ORS/IV Ringer, Dehydration (পানিশূন্যতা)-র মাত্রা দেখুন।|!|366|aki
gastroent|Acute infective gastroenteritis / food poisoning|পেটের সংক্রমণ (গ্যাস্ট্রোএন্টেরাইটিস)|5|diarrhoea3 nausea3 abdpain3 fever2 fatigue1 epigpain1 samemeal3|neut+1 k-1 cr+1||ORS; Fever (জ্বর), রক্ত বা ৭ দিনের বেশি হলে stool culture।||308|
shigella|Bacillary dysentery (Shigella)|রক্ত আমাশয় (শিগেলা)|3|blooddiar3 fever3 abdpain3 rectbleed1 nausea1 tenesm3|neut+2 infl+2||Stool microscopy ও culture; শিশুতে Oliguria (প্রস্রাব কমা) হলে HUS দেখুন।||366|
amoebic|Amoebic dysentery|অ্যামিবিক আমাশয়|3|blooddiar3 abdpain3 diarrhoea2 rlqpain2 wtloss1 bloat1 tenesm2 constip1|infl+1 hb-1||তাজা মলে trophozoite, antigen/PCR; সারার আগে steroid নয়।||386|
ala|Amoebic liver abscess|লিভারে অ্যামিবিক ফোঁড়া|2|fever3 ruqpain3 liverbig3 sweat2 chills2 pleurit1 anorexia2 cough1 wtloss1|neut+3 wbc+3 alp+3 infl+3 alb-1|m>12|USG; Entamoeba serology; metronidazole।|!|386|
giardia|Giardiasis|জিয়ার্ডিয়াসিস|3|diarlong2 diarrhoea3 steator3 bloat3 nausea2 wtloss1 abdpain2 anorexia1 fatigue1|||মলে cyst/antigen; metronidazole বা tinidazole।||387|
hookw|Hookworm infection|বক্রকৃমি|3|pallor3 fatigue3 epigpain1 pica2 oedema1 itch1 diarrhoea1 nausea1 cough1|hb-3 mcv-3 eos+3 fer-3 alb-1||মলে ডিম; albendazole ও আয়রন।||388|ida
strongy|Strongyloidiasis|স্ট্রংগাইলয়েডিয়াসিস|1|abdpain2 diarrhoea2 itch2 wheal2 wtloss1 steroiduse1 cough1 steator1 wheeze1 creep1 nausea1|eos+3||Serology, একাধিক মল পরীক্ষা; steroid শুরুর আগে চিকিৎসা।||388|
ascaris|Ascariasis|গোলকৃমি|3|worms3 abdpain3 nausea1 cough1 wheal1|eos+2||মলে ডিম; albendazole; পেট ফুলে Vomiting (বমি) হলে obstruction।||389|
pinworm|Threadworm (Enterobius)|সুতাকৃমি|3|analitch3 worms2 insomnia1||<40|সকালে সেলোটেপ পরীক্ষা; পরিবারের সবার চিকিৎসা।||390|
filaria|Lymphatic filariasis|ফাইলেরিয়া (গোদ)|2|elephl3 fever2 nodes2 cellul1 testis2 oedema2 milkyur1 scrswell2|eos+2|>8|রাতের রক্তে microfilaria বা antigen test।||390|
tpe|Tropical pulmonary eosinophilia|ট্রপিক্যাল পালমোনারি ইওসিনোফিলিয়া|2|nightcough3 wheeze3 cough3 dyspnoea2 fever1 wtloss1 nodes1|eos+3 infl+2 wbc+2|>8|Eosinophil >৩০০০, filarial antibody, IgE; DEC।||580|eos
trichin|Trichinosis|ট্রাইকিনোসিস|0|facepuff3 myalgia3 fever3 diarrhoea2 eyeswell2 rawfood3 nausea1 cough1 dyspnoea1|eos+3 ck+3||Serology, muscle biopsy।||392|
toxocara|Toxocariasis (visceral larva migrans)|টক্সোকারিয়াসিস|1|wheeze2 cough2 liverbig2 fever1|eos+3 glob+1|<40|Toxocara serology।||315|
schisto|Schistosomiasis|শিস্টোসোমিয়াসিস|0|haematuria3 fever2 wheal2 liverbig1 blooddiar1 itch1 cough1 headache1 myalgia1 sweat1 spleen1 abdpain1|eos+3|>4|বিদেশে (আফ্রিকা) ভ্রমণ; প্রস্রাব/মলে ডিম, serology।||394|
ncc|Neurocysticercosis|মস্তিষ্কে সিস্টিসারকোসিস|1|seizure3 headache2 vision1|eos+1|>3|CT/MRI brain, serology; আগে steroid, পরে albendazole।||397|
hydatid|Hydatid disease (Echinococcus)|হাইডাটিড সিস্ট|1|ruqpain2 liverbig2 abdmass2 animal2 wheal1 jaundice1|eos+2 alp+2|>4|USG/CT; serology; না ভেবে aspiration নয়।||397|
scabies|Scabies|খোসপাঁচড়া|4|nightitch3 itch3 rash3|eos+1||আঙুলের ফাঁকে burrow দেখুন; পরিবারের সবাইকে permethrin।||1123|
fungmuc|Mucormycosis|মিউকরমাইকোসিস|1|diabhx3 facepuff2 headache2 epistaxis2 eyebulge2 vision2 fever2 steroiduse2 immsup2|glu+3||আজই ENT, MRI ও biopsy; amphotericin।|!|400|
histo|Histoplasmosis|হিস্টোপ্লাজমোসিস|1|feverlong3 wtloss3 mouthulcer2 liverbig2 spleen2 cough2 nodes1 rash1 immsup2|hb-2 wbc-2 plt-2 alp+2||Antigen, marrow/biopsy; adrenal দেখুন।||401|
syphilis|Syphilis|সিফিলিস|2|genulcer3 rash2 nodes2 sexrisk3 mouthulcer1 hairloss1 fever1 headache1|alp+1 glob+1|>13|VDRL/RPR ও TPHA; HIV পরীক্ষা; সঙ্গীর চিকিৎসা।||412|
gono|Gonorrhoea or chlamydia|গনোরিয়া / ক্ল্যামাইডিয়া|3|discharge3 dysuria3 sexrisk3 testis2 lowabd2 onejoint1 pmb1 analpain1|neut+1|>13<65|NAAT/Gram stain; সঙ্গীর চিকিৎসা; HIV ও syphilis পরীক্ষা।||415|
candvag|Vaginal candidiasis / vaginosis / trichomoniasis|যোনিপথের সংক্রমণ|4|discharge3 dysuria2 itch1 diabhx1 vulva3 antibio1|glu+1|F>11|High vaginal swab; বারবার হলে Diabetes (ডায়াবেটিস) দেখুন।||410|
genherp|Genital herpes|যৌনাঙ্গে হারপিস|2|genulcer3 vesicle3 dysuria2 nodes2 sexrisk3 fever1 suddret1 headache1||>13|PCR swab; aciclovir; HIV পরীক্ষা।||416|
trop_chagas|Trypanosomiasis (African / Chagas)|ট্রিপানোসোমিয়াসিস|0|fever2 nodes2 confusion1 facepuff1 palpit1 eyeswell2 rash1 spleen1 liverbig1|hb-1 glob+1||বিদেশ ভ্রমণের ইতিহাস; blood film, serology।||377|
yellowf|Yellow fever / viral haemorrhagic fever|ভাইরাল হেমোরেজিক জ্বর|0|fever3 headache3 myalgia2 jaundice2 haemat1 petechiae2 bleedgum2 sorethr1 nausea2 backpain1 abdpain1 oliguria1 redeye1|wbc-3 plt-3 alt+3 inr+2 cr+1 bil+2||২১ দিনের মধ্যে আক্রান্ত দেশে ভ্রমণ থাকলে আলাদা রাখুন ও IEDCR।|!|344|
zika|Zika virus infection|জিকা|1|rash3 fever2 redeye3 jointpain3 headache1|wbc-1 plt-1||PCR (রক্ত ও প্রস্রাব); গর্ভবতী হলে বিশেষ পরামর্শ।||346|
lyme|Lyme disease / relapsing fever|লাইম রোগ / রিল্যাপসিং জ্বর|0|fever2 rash2 facedroop1 jointpain2 headache2 ring2 tick3 nodes1|plt-1 alt+1||ভ্রমণ ও পোকার কামড়; blood film, serology।||358|
actinom|Mycetoma|মাইসিটোমা|1|skinulcer3 cellul1 bonepain1 nodule1|infl+1|>10|Pus (পুঁজ)-এর দানা পরীক্ষা, X-ray/MRI।||399|
iris_bart|Cat-scratch disease (Bartonella)|ক্যাট-স্ক্র্যাচ রোগ|1|nodes3 fever2 skinulcer1||<40|Bartonella serology/PCR; TB ও lymphoma বাদ দিন।||373|
hep|Acute viral hepatitis (A, E, B)|একিউট ভাইরাল হেপাটাইটিস|4|jaundice3 anorexia3 nausea3 darkurine3 fatigue3 fever2 ruqpain2 liverbig2 palestool1 itch1 jointpain1 rawfood1 drugabuse1 headache1 myalgia1 diarrhoea1 spleen1|alt+3 bil+3 hev+2 hav+2 hbsag+2 inr+1 alp+1||HAV IgM, HEV IgM, HBsAg, anti-HBc IgM, INR; গর্ভবতী বা INR বেশি হলে ভর্তি।||903|hep,hbv
yaws|Endemic treponematoses (yaws)|ইয়জ|0|skinulcer3 bonepain1||<30|TPHA/VDRL।||356|
ida|Iron deficiency anaemia|আয়রন ঘাটতির রক্তশূন্যতা|5|pallor3 fatigue3 pica2 exdysp2 palpit2 tongue2 menorr2 hairloss1 dizzy2 melaena1 dysphag1 nsaid1 postpart1 headache1 nails2|hb-3 mcv-3 fer-3 plt+1||Ferritin; Bleeding (রক্তক্ষরণ)-এর উৎস: মাসিক, পাকস্থলী, Worm infection (কৃমি); ৫০-এর উপরে endoscopy/colonoscopy।||972|ida,idef
mega|Megaloblastic anaemia (B12 / folate deficiency)|B12 / ফোলেট ঘাটতির রক্তশূন্যতা|2|pallor3 fatigue3 tongue3 numb3 unsteady2 memory1 diarrhoea1 wtloss1 jaundice1 anorexia1 pigment1 exdysp2 redtongue1 lowmood1|hb-3 mcv+3 b12-3 ldh+2 bil+1 wbc-1 plt-1||B12, folate, blood film; স্নায়ুর লক্ষণ থাকলে আগে B12 দিন।||974|b12,fol,macro
thal|β-thalassaemia / HbE disease|থ্যালাসেমিয়া|3|pallor3 spleen3 transf3 jaundice2 famhx3 sleepfly2 bonepain1 fatigue2 liverbig2 birth1|hb-3 mcv-3 bil+2 ret+2 fer+2|<40|Hb electrophoresis/HPLC; পরিবারের সবার পরীক্ষা; ferritin।||984|btm
thaltrait|Thalassaemia or HbE trait|থ্যালাসেমিয়া/HbE বাহক|3|famhx2 pallor1 fatigue1|mcv-3 hb-1||Hb electrophoresis; বিয়ের আগে সঙ্গীর পরীক্ষা; অকারণে আয়রন নয়।||984|btt,thal
sickle|Sickle-cell disease|সিকেল সেল রোগ|1|bonepain3 pallor3 jaundice2 pleurit2 famhx3 abdpain2 recinf1 skinulcer1 dactyl1 legulc1 fever1|hb-3 ret+3 bil+2|<50|Hb electrophoresis; fluid, oxygen, Pain (ব্যথা) কমানো।||982|hbs
aiha|Haemolytic anaemia (autoimmune, G6PD, spherocytosis)|হিমোলাইটিক রক্তশূন্যতা|2|pallor3 jaundice3 darkurine2 fatigue3 spleen2 drughx2 famhx2 exdysp2|hb-3 ret+3 bil+3 ldh+3||Blood film, Coombs, G6PD (attack-এর পরে), LDH।||978|haem
aplastic|Aplastic anaemia|অ্যাপ্লাস্টিক অ্যানিমিয়া|1|pallor3 fatigue3 pallbruise3 petechiae3 bleedgum2 recinf2 drughx1 fever1 epistaxis2|hb-3 wbc-3 plt-3 ret-3||Bone marrow trephine; ওষুধের ইতিহাস।|!|1004|pan
leuk|Acute leukaemia|একিউট লিউকেমিয়া|2|pallor3 fever3 fatigue3 petechiae3 pallbruise3 bleedgum3 bonepain2 nodes2 spleen2 recinf2 epistaxis2 wtloss1 menorr1 toothgum1|hb-3 plt-3 wbc+2 wbc-1 ldh+2 ua+2||আজই blood film, এরপর bone marrow।|!|985|leuk
cml|Chronic myeloid leukaemia|ক্রনিক মাইলয়েড লিউকেমিয়া|1|spleen3 fatigue3 wtloss2 satiety2 sweat2 abdmass2 bigtoe1 liverbig2 headache1 vision1|wbc+3 neut+3 plt+2 hb-2 ua+2 ldh+2|>25|Film, BCR-ABL PCR, marrow।||990|cml
cll|Chronic lymphocytic leukaemia|ক্রনিক লিম্ফোসাইটিক লিউকেমিয়া|1|nodes3 fatigue2 recinf2 spleen2 nsweat1 wtloss1|lym+3 wbc+3 hb-1 plt-1|>50|Film, immunophenotyping।||992|cll
lymphoma|Lymphoma|লিম্ফোমা|2|nodes3 feverlong2 nsweat3 wtloss3 itch2 spleen2 fatigue2 abdmass1 cough1|ldh+2 hb-2 infl+2 lym-1 alp+1 eos+1||Lymph node excision biopsy; CT/PET; TB বাদ দিন।||994|
mm|Multiple myeloma|মাল্টিপল মায়েলোমা|2|backpain3 bonepain3 fatigue3 pallor2 fracture2 recinf2 thirst1 constip1 wtloss2 legweak1|hb-3 infl+3 cr+2 ca+2 glob+3 alb-1|>50|Serum protein electrophoresis, free light chain, X-ray/MRI, marrow।|!|1001|mm
mds|Myelodysplastic syndrome|মাইলোডিসপ্লাস্টিক সিনড্রোম|1|fatigue3 pallor3 recinf2 pallbruise2|hb-3 mcv+2 wbc-2 plt-2|>60|B12/folate দেখে bone marrow।||993|
mf|Myelofibrosis|মাইলোফাইব্রোসিস|1|spleen3 fatigue3 satiety2 wtloss2 nsweat2 abdmass1|hb-3 ldh+2 wbc+1 wbc-1 ua+1|>50|Film (teardrop), JAK2, trephine।||1005|
pv|Polycythaemia vera|পলিসাইথেমিয়া ভেরা|1|headache2 itch3 dizzy2 spleen2 clot2 bigtoe1 flushing2 hightbp1|hb+3 plt+2 wbc+2|>40|JAK2, EPO, SpO₂; রক্ত জমাটের ঝুঁকি।||1002|poly
et|Essential thrombocythaemia|এসেনশিয়াল থ্রম্বোসাইথেমিয়া|1|clot2 numb1 headache1 epistaxis1 spleen1|plt+3|>40|CRP/ferritin দেখে JAK2, CALR।||1003|et
itp|Immune thrombocytopenia (ITP)|প্লাটিলেট কমার রোগ|2|petechiae3 pallbruise3 epistaxis2 bleedgum2 menorr2|plt-3||Film, HIV/HCV, ANA; Dengue (ডেঙ্গু) বাদ দিন; Bleeding (রক্তপাত) হলে জরুরি।||1006|itp
ttp|Thrombotic microangiopathy (TTP / HUS)|ছোট রক্তনালীতে জমাট বেঁধে রক্তকণিকা ভাঙা|1|petechiae2 confusion2 pallor3 fever2 oliguria2 blooddiar2 seizure1 jaundice2|plt-3 hb-3 cr+2 ldh+3 bil+2||আজই film-এ schistocyte; plasma exchange; platelet দেবেন না।|!|1013|tma
haemoph|Haemophilia|হিমোফিলিয়া|1|haemarth3 bleedlong3 famhx3 pallbruise2 onejoint1||m<50|APTT, factor VIII/IX; IM injection ও NSAID নয়।||1007|
vwd|von Willebrand disease|ভন উইলেব্র্যান্ড রোগ|1|epistaxis3 menorr3 pallbruise3 bleedlong3 famhx2 bleedgum2|hb-1||vWF antigen/activity, factor VIII, APTT।||1009|
aps|Antiphospholipid syndrome|অ্যান্টিফসফোলিপিড সিনড্রোম|1|clot3 kneckulc3 legswell12 rash1 weakside1 livedo2 livedo2|plt-2 ana+1|f>15<60|Lupus anticoagulant, anticardiolipin, β2GP1 (১২ সপ্তাহ পর আবার)।||1013|
dvt|Deep vein thrombosis|পায়ের গভীর শিরায় রক্ত জমাট (DVT)|3|legswell13 immob3 clot2 cellul1 oedema1 postpart1||>15|আজই Wells score, D-dimer, Doppler USG।|!|172|
hit|Heparin-induced thrombocytopenia|হেপারিনজনিত প্লেটলেট কমা|0|drughx3 clot3 legswell12|plt-3|>15|Heparin বন্ধ, 4Ts score।|!|970|
neutrop|Drug-induced or other neutropenia / agranulocytosis|নিউট্রোফিল কমা (অ্যাগ্রানুলোসাইটোসিস)|1|fever3 sorethr3 mouthulcer3 drughx3 recinf2 chemo3|neut-3 wbc-3||Fever (জ্বর) থাকলে জরুরি: culture ও IV antibiotic; carbimazole বা clozapine বন্ধ।|!|956|neutro
hypersp|Hypersplenism / portal hypertension|প্লীহাজনিত রক্তকণিকা কমা|1|spleen3 fatigue1 pallbruise1 alcohol1|plt-3 wbc-2 hb-2|>8|USG liver-spleen, portal vein; endoscopy।||957|
cirr|Cirrhosis / decompensated chronic liver disease|লিভার সিরোসিস|3|ascites3 jaundice2 oedema2 fatigue3 wtloss2 anorexia2 pallbruise2 spleen3 haemat1 gynaeco1 confusion1 liverbig1 alcohol1 itch1 libido1 satiety1 hairloss1 amenorr1 swellall1 nausea1|plt-3 alb-3 inr+2 bil+2 glob+2 alt+2 na-2 hbsag+2 hcv+1 hb-2|>20|USG, endoscopy (varices), HBsAg/HCV, ascitic tap; AFP।||898|cirr
chronhep|Chronic hepatitis B or C|দীর্ঘস্থায়ী হেপাটাইটিস B / C|3|fatigue3 ruqpain1 anorexia1 jaundice1 jointpain1 transf1 famhx1|alt+3 hbsag+3 hcv+3 bil+1|>10|HBV DNA/HBeAg বা HCV RNA; FibroScan; HCC screening।||905|hbv,hcv
alf|Acute liver failure|একিউট লিভার ফেইলিওর|1|jaundice3 confusion3 nausea2 pallbruise2 drughx2 anorexia2|inr+3 alt+3 bil+3 glu-2 cr+1||আজই ICU/লিভার সেন্টার; paracetamol-এর ইতিহাস; গ্লুকোজ দেখুন।|!|891|alf
hepenc|Hepatic encephalopathy|হেপাটিক এনসেফালোপ্যাথি|2|confusion3 tremor2 insomnia2 jaundice2 ascites1 constip2 slurred1 behav2|alb-3 inr+2 bil+2 plt-2 na-2 k-1||কারণ খুঁজুন: Infection (সংক্রমণ), Bleeding (রক্তক্ষরণ), Constipation (কোষ্ঠকাঠিন্য); lactulose।|!|897|
sbp|Spontaneous bacterial peritonitis|অ্যাসাইটিসে সংক্রমণ (SBP)|1|ascites3 fever2 abdpain3 confusion2|neut+2 alb-3 infl+2 cr+1 plt-2|>15|আজই ascitic tap: neutrophil >২৫০/mm³।|!|896|
masld|Steatotic (fatty) liver disease|ফ্যাটি লিভার|4|wtgain3 fatigue2 ruqpain2 liverbig2 diabhx2|alt+3 alp+1 tg+2 glu+2 chol+1 fer+1|>18|USG, FIB-4, HBsAg/HCV; ওজন কমানো।||911|fatty
alcliv|Alcohol-related liver disease|মদ্যপানজনিত লিভার রোগ|1|alcohol3 jaundice2 liverbig2 fever1 anorexia2 ascites1 tremor1 numb1|alt+2 alp+3 mcv+2 bil+2 inr+1 alb-1|>18|AST:ALT >২; মদ বন্ধ; Glasgow alcoholic hepatitis score।||914|ald
aih|Autoimmune hepatitis|অটোইমিউন হেপাটাইটিস|1|fatigue3 jaundice2 jointpain3 anorexia2 amenorr2 rash1 fever1 spleen1 liverbig1|alt+3 glob+3 ana+3 bil+2|f|ANA, ASMA, IgG, liver biopsy।||916|
pbc|Primary biliary cholangitis|প্রাইমারি বিলিয়ারি কোল্যাঞ্জাইটিস|1|itch3 fatigue3 dryeye2 jaundice1 pigment1 ruqpain1 bonepain1 xanth1|alp+3 chol+2 bil+1|f>35|AMA, IgM, USG।||917|chol
psc|Primary sclerosing cholangitis|প্রাইমারি স্ক্লেরোজিং কোল্যাঞ্জাইটিস|1|itch3 jaundice2 fatigue2 blooddiar2 ruqpain2 wtloss1|alp+3 bil+2|m>15|MRCP; colonoscopy।||919|chol
hcc|Hepatocellular carcinoma|লিভার ক্যান্সার (HCC)|2|wtloss3 ruqpain3 abdmass3 liverbig3 anorexia3 ascites2 jaundice1 fever1|alp+2 alt+2 hbsag+2 alb-2 plt-1 ca+1|>35|AFP, triphasic CT/MRI।||920|
livmets|Liver metastases|লিভারে ছড়ানো ক্যান্সার|2|wtloss3 liverbig3 anorexia1 ruqpain3 jaundice2 ascites1 knowca3|alp+3 ldh+2 hb-2 alb-1|>45|USG/CT, মূল Cancer (ক্যান্সার) খুঁজুন।||923|
pyoabs|Pyogenic liver abscess|লিভারে পুঁজ|2|fever3 chills3 ruqpain3 liverbig2 wtloss2 jaundice1 diabhx2 anorexia2 pleurit1|neut+3 wbc+3 alp+3 infl+3 alb-2||USG/CT, blood culture, drainage।|!|910|
haemochr|Haemochromatosis|হিমোক্রোম্যাটোসিস|1|pigment3 fatigue2 jointpain2 diabhx2 libido2 liverbig2 exdysp1|fer+3 alt+1 glu+2|m>35|Transferrin saturation, HFE, MRI।||926|iron
wilson|Wilson disease|উইলসন রোগ|1|tremor3 jaundice2 slurred2 memory1 lowmood1 chorea2 famhx2 ascites1 restrem1 dyston2 spleen1|alt+2 hb-1 bil+1 alp-1|>4<40|Ceruloplasmin, ২৪ ঘণ্টার urine copper, KF ring।||926|
gilbert|Gilbert syndrome|গিলবার্ট সিনড্রোম|2|jaundice3 famhx1|bil+3|>12|Direct bilirubin, CBC, LFT স্বাভাবিক হলে ভয়ের কিছু নেই।||927|gilb
buddch|Budd–Chiari syndrome|বাড-কিয়ারি সিনড্রোম|1|ascites3 ruqpain3 liverbig3 clot2 jaundice1|alb-1 alt+2|>10|Doppler USG; রক্ত জমাটের কারণ খুঁজুন।|!|929|
gallst|Biliary colic (gallstones)|পিত্তথলির পাথর|4|ruqpain3 epigpain3 nausea3 bloat1 shoulder1 mealpain1|alp+1|>15|USG; fatty খাবার কমান; surgery পরামর্শ।||933|
cholecys|Acute cholecystitis|পিত্তথলির প্রদাহ|3|ruqpain3 fever3 nausea3 epigpain2 jaundice1 rigid1|neut+3 wbc+3 infl+3 alp+1 alt+1|>15|USG, Murphy sign; IV antibiotic, surgery।|!|934|
cholang|Choledocholithiasis / acute cholangitis|পিত্তনালির পাথর / সংক্রমণ|2|jaundice3 fever3 chills3 ruqpain3 darkurine3 palestool2 itch2 lowbp1 confusion1|bil+3 alp+3 neut+3 infl+3 alt+2 amy+1|>15|আজই USG/MRCP, culture, antibiotic; ERCP।|!|935|chol
obstjaun|Malignant bile duct obstruction (pancreatic / biliary cancer)|ক্যান্সারে পিত্তনালি বন্ধ|2|jaundice3 wtloss3 itch3 palestool3 darkurine3 anorexia3 epigback2 diabhx1 abdmass1|bil+3 alp+3 glu+1 hb-1 alb-1|>45|USG, pancreatic protocol CT, CA 19-9।|!|873|chol
drugliver|Drug-induced liver injury (incl. TB drugs)|ওষুধজনিত লিভার ক্ষতি|2|drughx3 jaundice3 nausea2 itch2 rash1 anorexia2 fever1|alt+3 bil+2 alp+2 eos+1||সন্দেহের ওষুধ বন্ধ; INR; viral marker।||924|hep
gerd|Gastro-oesophageal reflux disease|গ্যাস্ট্রো-ইসোফেজিয়াল রিফ্লাক্স|5|heartburn3 epigpain2 chestpain1 nightcough1 hoarse1 wtgain1 dysphag1 postnas1 hiccup1 regurg3 globus2||>8|PPI ৪–৮ সপ্তাহ; Dysphagia (গিলতে কষ্ট), Weight loss (ওজন কমা) বা Anaemia (রক্তশূন্যতা) থাকলে endoscopy।||824|
pud|Peptic ulcer disease|পেপটিক আলসার|4|epigpain3 nausea2 melaena2 haemat1 nsaid3 bloat1 smoker1 satiety1 hungerpain3 anorexia1 mealpain2|hb-2 mcv-1 fer-1|>12|H. pylori পরীক্ষা, endoscopy; NSAID বন্ধ।||831|
ugib|Acute upper GI bleeding|পাকস্থলী থেকে রক্তক্ষরণ|3|haemat3 melaena3 dizzy2 syncope2 lowbp2 nsaid2 pallor2 alcohol1|hb-3 cr+1 plt-1||আজই ভর্তি, ২টি IV line, cross-match, endoscopy; Blatchford score।|!|815|
fdysp|Functional dyspepsia|ফাংশনাল ডিসপেপসিয়া|4|epigpain3 satiety3 bloat3 nausea2 anxiety1 heartburn1 anorexia2||>12<55|H. pylori পরীক্ষা; সতর্ক লক্ষণ থাকলে endoscopy।||865|
gastca|Gastric carcinoma|পাকস্থলীর ক্যান্সার|2|wtloss3 anorexia2 epigpain2 satiety2 nausea2 dysphag1 melaena1 haemat1 abdmass1 nodes1 pallor2|hb-3 mcv-2 fer-2 alb-1|>45|দ্রুত endoscopy ও biopsy, CT।|!|835|
oesca|Oesophageal carcinoma|খাদ্যনালির ক্যান্সার|2|dysphag3 wtloss3 hoarse1 chestpain1 smoker2 anorexia2 cough1 regurg1|hb-2 alb-1|>45|দ্রুত endoscopy ও biopsy, CT।|!|828|
achal|Achalasia or oesophageal dysmotility|অ্যাকালেসিয়া|1|dysphag3 chestpain2 wtloss2 nightcough2 heartburn1 regurg3||>15|Endoscopy, barium swallow, manometry।||829|
coeliac|Coeliac disease|সিলিয়াক রোগ|1|diarlong3 wtloss2 bloat3 fatigue3 steator2 mouthulcer2 sleepfly2 vesicle1 bonepain1|hb-3 fer-3 mcv-1 vitd-2 ca-1 alb-1 alt+1||tTG IgA ও total IgA, duodenal biopsy।||838|
tropsp|Tropical sprue / small bowel bacterial overgrowth|ট্রপিক্যাল স্প্রু / SIBO|1|diarlong3 steator3 wtloss3 bloat3 tongue2 anorexia2 oedema1 fever1 mouthulcer1|hb-2 mcv+2 b12-2 alb-2|>15|Stool, B12/folate, duodenal biopsy, breath test।||839|
ibd_uc|Ulcerative colitis|আলসারেটিভ কোলাইটিস|2|blooddiar3 diarlong3 rectbleed3 abdpain2 wtloss1 jointpain1 enodosum1 mouthulcer1 fever1 eyepain1 tenesm3|hb-2 infl+2 plt+2 alb-1 fer-2|>8|Calprotectin, colonoscopy ও biopsy; Infection (সংক্রমণ) বাদ দিন।||855|
crohn|Crohn disease|ক্রোনস রোগ|1|abdpain3 diarlong3 wtloss3 rlqpain3 fever1 mouthulcer2 abdmass1 jointpain1 enodosum1 analpain2|infl+3 hb-2 plt+2 alb-2 b12-1 fer-1|>8|Calprotectin, ileocolonoscopy; আমাদের দেশে intestinal TB আগে বাদ দিন।||855|
abdtb|Abdominal tuberculosis|পেটের যক্ষ্মা|2|abdpain3 feverlong3 wtloss3 ascites2 rlqpain2 diarlong2 nsweat2 abdmass2 anorexia2 tbcontact2 evefever3 constip1|infl+3 hb-2 alb-2 lym-1||USG/CT, ascitic ADA, ileocolonoscopy biopsy ও GeneXpert।||558|
crc|Colorectal cancer|বৃহদন্ত্রের ক্যান্সার|2|bowelchg3 rectbleed2 wtloss2 abdpain2 pallor2 abdmass1 constip2 diarrhoea1 fatigue1 lowabd2 tenesm2|hb-2 mcv-1 fer-2 alp+1|>45|দ্রুত colonoscopy, CEA, CT।|!|846|
ibs|Irritable bowel syndrome|অন্ত্রের অতিসংবেদনশীলতা (IBS)|5|abdpain3 bloat3 constip2 diarrhoea2 diarlong2 anxiety2 stoolease3 tenesm2 milk1||>12<50|Weight loss (ওজন কমা), রক্ত, রাতে ঘুম ভাঙা পায়খানা না থাকলে; CBC, CRP, calprotectin, tTG।||866|
divert|Diverticular disease|ডাইভার্টিকুলার রোগ|1|lowabd3 constip2 rectbleed2 fever2 suddlow2|neut+2 infl+2|>50|তীব্র হলে CT; পরে colonoscopy।||850|
piles|Haemorrhoids or anal fissure|পাইলস / ফিশার|4|rectbleed3 constip3 analitch2 painstool2 analpain2|hb-1|>15|Proctoscopy; ৪০-এর উপরে হলে colonoscopy ভাবুন।||852|
pancr|Acute pancreatitis|একিউট প্যানক্রিয়াটাইটিস|2|epigback3 nausea3 epigpain3 fever1 lowbp1 alcohol1 jaundice1 rigid1 mealpain1|amy+3 wbc+2 infl+2 glu+2 ca-2 alt+1 tg+1|>8|Lipase, USG (Stone (পাথর)), TG, Ca; fluid, ভর্তি।|!|869|panc
chrpanc|Chronic pancreatitis|দীর্ঘস্থায়ী প্যানক্রিয়াটাইটিস|2|epigback3 steator3 wtloss3 diabhx2 alcohol2 epigpain3|glu+2 alp+1 vitd-1|>10|CT, faecal elastase; enzyme দিন।||871|
panca|Pancreatic carcinoma|অগ্ন্যাশয়ের ক্যান্সার|2|wtloss3 epigback3 jaundice2 anorexia3 diabhx2 epigpain2 itch1|alp+2 bil+2 glu+2 hb-1|>50|Contrast CT, CA 19-9।|!|873|
append|Acute appendicitis|অ্যাপেন্ডিসাইটিস|4|rlqpain3 abdpain2 anorexia3 nausea3 fever2 shiftpain3 rigid1|wbc+3 neut+3 infl+2||আজই surgeon; USG/CT; নারীর pregnancy test।|!|226|
perit|Intestinal obstruction|অন্ত্র বন্ধ (obstruction)|2|abdpain3 nausea3 nostool3 constip2 bloat3 lowbp1 rigid1|neut+2 wbc+2 cr+1 infl+2||আজই erect X-ray ও electrolyte; মুখে খাবার বন্ধ, surgeon।|!|226|
ischbow|Mesenteric ischaemia|অন্ত্রে রক্ত চলাচল বন্ধ|1|abdpain3 blooddiar2 irregpul3 nausea2 wtloss1 rigid1|wbc+3 hco3-2|>55|আজই CT angiography।|!|843|
eosge|Eosinophilic gastroenteritis|ইওসিনোফিলিক গ্যাস্ট্রোএন্টেরাইটিস|1|abdpain2 diarrhoea2 nausea2 wheeze1 wtloss2 steator1 ascites1|eos+3 alb-1||Worm infection (কৃমি) বাদ দিয়ে biopsy।||842|
zes|Zollinger–Ellison syndrome|জোলিঞ্জার-এলিসন সিনড্রোম|0|epigpain3 diarrhoea2 haemat1 melaena1 rigid1|ca+1|>18|Fasting gastrin।||834|
net|Neuroendocrine tumour / carcinoid syndrome|কার্সিনয়েড সিনড্রোম|0|flushing3 diarrhoea3 wheeze2 abdpain2 murmur1|alp+1|>25|২৪ ঘণ্টার urine 5-HIAA, CT।||732|
whipple|Whipple disease|হুইপল রোগ|0|jointpain3 diarlong3 wtloss3 fever1 nodes1 memory1 seizure1 backpain1 steator2|infl+2 alb-1|m>30|Duodenal biopsy PAS, PCR।||840|
candoes|Oral or oesophageal candidiasis|মুখ বা খাদ্যনালির ছত্রাক|2|mouthulcer3 dysphag2 diabhx2 steroiduse2 recinf1 antibio1 immsup2|glu+1 lym-1||কারণ খুঁজুন: Diabetes (ডায়াবেটিস), HIV, inhaler।||823|
aphth|Recurrent aphthous ulcer|বারবার মুখে ঘা|4|mouthulcer3||>5|৩ সপ্তাহের বেশি থাকলে biopsy; Hb, B12, folate, ferritin।||822|
functcons|Functional or drug-induced constipation|সাধারণ কোষ্ঠকাঠিন্য|4|constip3 bloat2 drughx1 abdpain1 painstool1|||TSH, Ca দেখুন; ৫০-এর পর নতুন হলে colonoscopy।||821|
uti|Cystitis (lower urinary tract infection)|প্রস্রাবে সংক্রমণ|5|dysuria3 frequency3 lowabd2 haematuria2 fever1 incont1 urgeleak1|neut+1|f|Urine R/E ও culture; পুরুষ হলে prostate দেখুন।||640|
pyelo|Acute pyelonephritis|কিডনিতে সংক্রমণ|3|fever3 chills3 loinpain3 dysuria2 nausea2 frequency2 diabhx1|neut+3 wbc+3 infl+3 cr+1||Urine ও blood culture, USG; Vomiting (বমি) বা গর্ভাবস্থায় ভর্তি।||640|bact
stone|Renal or ureteric stone|কিডনির পাথর|4|coliclo3 loinpain3 haematuria3 nausea2 dysuria1 suddlow2|ua+1 ca+1 cr+1|>12|Urine R/E, CT KUB; Fever (জ্বর) বা Oliguria (কম প্রস্রাব) হলে আজই urology।||644|
aki|Acute kidney injury|একিউট কিডনি ইনজুরি|3|oliguria3 nausea2 diarrhoea2 confusion1 drughx2 nsaid2 dyspnoea1 oedema1 lowbp2|cr+3 k+2 hco3-2 phos+1||আগের creatinine, urine R/E, USG (obstruction), K; ওষুধ ঠিক করুন।|!|626|aki
ckd|Chronic kidney disease|দীর্ঘস্থায়ী কিডনি রোগ|3|fatigue3 oedema2 hightbp3 anorexia2 nausea2 itch2 pallor2 polyuria1 diabhx2 cramps1 facepuff1 nocturia2 wtloss1 hiccup1 swellall1 dyspnoea1|cr+3 hb-2 phos+2 ca-2 pth+2 k+1 hco3-1 acr+2|>12|USG, urine ACR, K, PTH; BP ও sugar নিয়ন্ত্রণ।||629|ckd,renalan,acr
neph|Nephrotic syndrome|নেফ্রোটিক সিনড্রোম|2|facepuff3 oedema3 frothy3 ascites2 fatigue1 recinf1 swellall3|alb-3 chol+3 acr+3 tg+2||২৪ ঘণ্টার urine protein/ACR, urine microscopy, biopsy পরামর্শ।||610|neph
nephritic|Acute glomerulonephritis (nephritic syndrome)|একিউট গ্লোমেরুলোনেফ্রাইটিস|2|haematuria3 darkurine3 facepuff3 hightbp3 oliguria3 oedema2 sorethr1 headache1 swellall1|cr+3 infl+1||Urine microscopy (RBC cast), C3/C4, ANA, ANCA, ASO।|!|613|
iga|IgA nephropathy|IgA নেফ্রোপ্যাথি|2|haematuria3 darkurine2 sorethr2 hightbp2 frothy1|cr+1 acr+1|>8<50|Urine microscopy, ACR, BP; biopsy পরামর্শ।||615|
adpkd|Polycystic kidney disease|পলিসিস্টিক কিডনি|1|abdmass3 hightbp3 loinpain3 haematuria2 famhx3|cr+2 hb+1|>15|USG; পরিবারের পরীক্ষা।||620|
ras|Renal artery stenosis|কিডনির ধমনি সরু|1|hightbp3 suddysp2 claudic2 drughx1 smoker2|cr+2 k-2|>45|CT/MR angiography; ACE inhibitor-এ creatinine বাড়লে ভাবুন।||622|
ain|Acute interstitial nephritis|ইন্টারস্টিশিয়াল নেফ্রাইটিস|1|drughx3 rash2 fever2 jointpain1 oliguria1|cr+3 eos+2||ওষুধ বন্ধ (PPI, antibiotic, NSAID); biopsy।||618|
rcc|Renal cell carcinoma|কিডনির ক্যান্সার|1|haematuria3 loinpain2 abdmass1 wtloss2 feverlong1|hb-1 hb+1 ca+1 infl+2 alp+1|>45|USG, CT।|!|648|
bladca|Bladder or urothelial cancer|মূত্রথলির ক্যান্সার|3|haematuria3 frequency1 dysuria1 smoker2|hb-1|>45|ব্যথাহীন Haematuria (প্রস্রাবে রক্ত) হলে cystoscopy ও CT urogram।|!|649|
bpe|Benign prostatic enlargement|প্রোস্টেট বড়|4|poorflow3 frequency3 polyuria1 dysuria1 nocturia3 incont1 suddret2 urgeleak2|cr+1|M>50|DRE, PSA, USG residual volume।||650|
prosca|Prostate cancer|প্রোস্টেট ক্যান্সার|2|poorflow3 bonepain2 backpain2 frequency2 wtloss1 haematuria1 nocturia2 suddret1|alp+2 hb-1|M>55|PSA, DRE, MRI।||651|
prostatitis|Prostatitis / epididymo-orchitis|প্রোস্টেট বা অণ্ডকোষের সংক্রমণ|2|testis3 dysuria3 fever2 lowabd2 discharge1 testsudd1 scrswell2|neut+2 infl+2|M>14|Urine culture, NAAT; হঠাৎ তীব্র Testicular pain (অণ্ডকোষ ব্যথা) হলে torsion, আজই surgeon।||642|
testca|Testicular tumour|অণ্ডকোষের টিউমার|1|testis3 gynaeco1 scrswell2|ldh+1|M>14<50|USG, AFP, β-hCG, LDH।||653|
retrofib|Urinary tract obstruction / retroperitoneal fibrosis|মূত্রনালিতে বাধা|1|oliguria3 loinpain3 poorflow2 hightbp1 lowabd1 suddret1|cr+3 k+2||আজই USG; catheter বা nephrostomy।|!|647|aki
rta|Renal tubular acidosis|রেনাল টিউবুলার অ্যাসিডোসিস|1|proxweak2 bonepain2 loinpain1 cramps1|hco3-3 k-3 alp+1||Urine pH, anion gap।||674|acid
dm|Diabetes mellitus|ডায়াবেটিস|5|polyuria3 thirst3 wtloss2 fatigue2 appetiteup2 vision1 recinf2 numb1 itch1 famhx2 skinulcer1 nocturia2 drymouth2 gangr1 footulc1 gradvis1 bedwet1|glu+3 tg+1||HbA1c, FBS; ACR, চোখ ও পা পরীক্ষা।||754|dm,pre
dka|Diabetic ketoacidosis / hyperosmolar state|ডায়াবেটিক কিটোঅ্যাসিডোসিস / HHS|2|thirst3 polyuria3 nausea3 abdpain2 dyspnoea2 confusion3 diabhx2 wtloss2 lowbp2 cramps1 vision1 drymouth2|glu+3 hco3-3 k+2 na-1 cr+2 wbc+1||এখনই ketone, venous gas, K; IV saline ও insulin।|!|767|dka,hhs
hypogly|Hypoglycaemia|রক্তে চিনি কমা|2|sweat3 tremor3 confusion3 palpit2 appetiteup2 seizure1 diabhx3 syncope1|glu-3||এখনই গ্লুকোজ দিন; sulfonylurea হলে ভর্তি রাখুন।|!|768|hypog
graves|Thyrotoxicosis (Graves disease, toxic goitre)|থাইরয়েড বেশি কাজ (হাইপারথাইরয়েড)|3|wtloss3 palpit3 heat3 tremor3 anxiety3 appetiteup3 neckswell3 diarrhoea2 eyebulge2 sweat3 irregpul1 proxweak1 amenorr1 insomnia2 dyspnoea1 itch1 wasting1 mania1 eyeswell1 diplopia1|tsh-3 ft4+3 alp+1 ca+1 alt+1||TSH, FT4, FT3, TSH receptor antibody; ECG।||694|hyper,subhyper
hypothy|Hypothyroidism|থাইরয়েড কম কাজ (হাইপোথাইরয়েড)|4|fatigue3 wtgain3 cold3 constip3 dryskin3 hairloss2 menorr2 lowmood2 hoarse2 neckswell2 facepuff2 myalgia1 numb1 memory1 infert1 amenorr1 deaf1 galact1 delay1|tsh+3 ft4-3 chol+2 hb-1 mcv+1 ck+2 na-1||TSH, FT4, anti-TPO।||697|hypo,subhypo
thyroiditis|Subacute (de Quervain) thyroiditis|সাবএকিউট থাইরয়েডাইটিস|1|neckpainth3 fever2 palpit2 neckswell2 sorethr1 tremor1|infl+3 tsh-3 ft4+2||ESR, TSH, uptake scan; NSAID বা steroid।||698|
thynod|Thyroid nodule, goitre or cancer|থাইরয়েডে গোটা / গলগণ্ড|3|neckswell3 hoarse1 dysphag1 nodes1 stridor1|||TSH, USG (TI-RADS), FNAC।||702|
cushing|Cushing syndrome|কুশিং সিনড্রোম|1|moonface3 wtgain3 striae3 hightbp3 proxweak3 pallbruise2 hirsut2 diabhx2 amenorr2 steroiduse3 lowmood1 fracture1 pigment1 backpain2 behav1|glu+2 k-2 neut+1 eos-1 lym-1|>8|Steroid ইতিহাস; overnight dexamethasone test, urine cortisol।||723|
addison|Adrenal insufficiency (Addison)|অ্যাডিসন রোগ|1|fatigue3 wtloss3 pigment3 posthypo3 nausea2 abdpain2 lowbp2 anorexia3 steroiduse2 dizzy2 diarrhoea1 tbcontact1|na-3 k+3 glu-1 eos+1 ca+1 cr+1||সকালের cortisol, synacthen test; shock হলে আগে hydrocortisone।|!|726|addi
conn|Primary aldosteronism|প্রাইমারি অ্যালডোস্টেরনিজম|1|hightbp3 cramps2 proxweak2 polyuria1 headache1 oedema1 spasm1|k-3 na+1 hco3+2|>18|Aldosterone:renin ratio।||729|hypok
phaeo|Phaeochromocytoma|ফিওক্রোমোসাইটোমা|1|paroxbp3 hightbp3 headache2 sweat3 palpit3 anxiety2 wtloss1 famhx1 pallor1 flushing1 abdpain1 nausea1 constip1 posthypo2|glu+1|>8|Plasma/urine metanephrine; আগে β-blocker নয়।||730|
hpt|Primary hyperparathyroidism / hypercalcaemia|প্যারাথাইরয়েড বেশি / ক্যালসিয়াম বেশি|1|thirst2 polyuria2 constip2 bonepain2 coliclo2 fatigue2 lowmood2 nausea2 confusion1 fracture1 epigpain1|ca+3 pth+3 phos-2 alp+1|>20|PTH, Ca আবার, vitamin D; PTH কম হলে Cancer (ক্যান্সার) খুঁজুন।||720|hpt,hyca
hypocal|Hypocalcaemia / hypoparathyroidism|ক্যালসিয়াম কম / হাইপোপ্যারাথাইরয়েড|2|spasm3 numb3 cramps2 seizure1 anxiety1 stridor1 twitch1|ca-3 phos+2 mg-1 pth-1||Mg, PTH, vitamin D; tetany হলে IV calcium; ECG QT।|!|719|hypoca
vitdd|Vitamin D deficiency / osteomalacia or rickets|ভিটামিন D কমা / অস্টিওম্যালেসিয়া|4|bonepain3 proxweak3 myalgia2 backpain2 fatigue2 fracture1 sleepfly1|vitd-3 alp+3 ca-2 phos-2 pth+2||25-OH vitamin D, Ca, phosphate, ALP, PTH।||1082|vitd
acromeg|Acromegaly|অ্যাক্রোমেগালি|1|acral3 headache2 sweat2 hightbp2 jointpain2 snore2 diabhx1 numb1 bitemp1 proxweak1|glu+2 phos+1|>15|IGF-1, glucose-GH test, pituitary MRI।||739|
prolact|Hyperprolactinaemia / prolactinoma|প্রোল্যাকটিন বেশি|2|galact3 amenorr3 infert3 libido3 headache1 bitemp1 drughx1 fatigue1||>12|Prolactin, TSH, pregnancy test, MRI।||738|
hypopit|Hypopituitarism|পিটুইটারি কম কাজ (Sheehan-সহ)|1|fatigue3 amenorr3 libido3 cold2 postpart3 pallor2 lowbp2 wtloss1 headache1 bitemp1 hairloss1 posthypo2|na-3 ft4-3 glu-2 hb-2 tsh-1||Cortisol, FT4, LH/FSH, MRI; আগে steroid, পরে thyroxine।||735|sec
di|AVP deficiency or resistance (diabetes insipidus)|ডায়াবেটিস ইনসিপিডাস|1|polyuria3 thirst3 fatigue1 drymouth1|na+3 ca+1||Urine ও serum osmolality, water deprivation test।||740|hyperna
siadh|Hyponatraemia / SIADH|সোডিয়াম কম (SIADH)|2|confusion3 nausea2 headache2 seizure2 drughx2 fatigue2 smoker1 hiccup1|na-3||Urine Na ও osmolality; ওষুধ, ফুসফুস ও মস্তিষ্কের কারণ; ধীরে ঠিক করুন।|!|664|hypona
hypokal|Hypokalaemia / periodic paralysis|পটাশিয়াম কম|2|legweak3 proxweak3 cramps1 fatigue2 palpit2 constip2 diarrhoea2 drughx1 ascweak1|k-3 mg-1||ECG, Mg; diuretic, Vomiting (বমি), Diarrhoea (ডায়রিয়া), thyroid (TSH)।|!|669|hypok
pcos|Polycystic ovary syndrome|ওভারিতে বহু সিস্টের রোগ (PCOS)|4|amenorr3 hirsut3 wtgain3 infert2 pigment1 hairloss1 darkfold2|glu+1 tg+1|F>11<45|Testosterone, LH/FSH, prolactin, TSH, pelvic USG, OGTT।||715|
menop|Menopause|মেনোপজ|4|flushing3 sweat2 amenorr3 insomnia2 lowmood1 libido1 palpit1 nsweat2 anxiety2 frequency1||F>42|৪৫-এর উপরে লক্ষণই যথেষ্ট; অস্বাভাবিক Bleeding (রক্তপাত) হলে পরীক্ষা।||712|
hypogon|Male hypogonadism / Klinefelter syndrome|পুরুষ হরমোন কম|1|libido3 infert3 gynaeco2 fatigue2 sleepfly2 lowmood1|hb-1|M>12|সকালের testosterone, LH, FSH; karyotype।||712|
turner|Turner syndrome or delayed puberty|টার্নার সিনড্রোম / বয়ঃসন্ধি দেরি|1|sleepfly3 amenorr3 infert2 hightbp1 birth1||F<30|FSH, LH, karyotype।||716|
insulinoma|Insulinoma / spontaneous hypoglycaemia|ইনসুলিনোমা|0|sweat3 confusion3 wtgain2 appetiteup2 seizure1 behav2 syncope1|glu-3|>18|লক্ষণের সময় glucose, insulin, C-peptide; cortisol।||731|hypog
porph|Acute intermittent porphyria|পরফাইরিয়া|0|abdpain3 constip2 darkurine2 numb1 confusion1 palpit1 drughx2 hightbp1 behav1 anxiety1 proxweak1 seizure1|na-2|>13<60|Urine porphobilinogen।||687|
hyperlip|Dyslipidaemia (familial or secondary)|চর্বি বেশি|3|famhx2 wtgain1 xanth2|chol+3 tg+2|>18|TSH, sugar, urine protein; Heart disease (হৃদরোগ)-এর ঝুঁকি হিসাব।||680|lipid,fh,htg
malnut|Undernutrition / protein-energy malnutrition|অপুষ্টি|2|wtloss3 oedema2 fatigue3 anorexia2 hairloss2 recinf2 pallor2 thirst2 cold2 dryskin2 diarrhoea1 amenorr1 nocturia1 lowbp1 bedsore1 wasting2 nightblind1 swellall2|alb-3 hb-2 lym-1 phos-1 mg-1||কারণ খুঁজুন; ধীরে খাবার শুরু (refeeding-এ phosphate)।||100|
thiam|Thiamine deficiency (beriberi, Wernicke)|থায়ামিন ঘাটতি|1|confusion3 unsteady3 diplopia3 alcohol3 numb2 oedema2 nausea1 memory2|mcv+1||এখনই IV thiamine, গ্লুকোজের আগে।|!|110|
scurvy|Scurvy / other vitamin deficiency|স্কার্ভি ও অন্য ভিটামিন ঘাটতি|1|bleedgum3 pallbruise3 petechiae2 fatigue2 jointpain2 tongue1 toothgum2 redtongue1|hb-1||খাবারের ইতিহাস; vitamin C দিয়ে দেখুন।||111|
mi|Acute coronary syndrome / myocardial infarction|হার্ট অ্যাটাক|4|chestpain3 dyspnoea2 nausea2 syncope1 hightbp2 diabhx2 smoker2 palpit1 exchest1 radarm3 sweat2 lowbp1|trop+3 wbc+1 glu+1|>35|এখনই ECG, troponin; aspirin; Cardiology (হৃদরোগ) হাসপাতালে।|!|469|mi
angina|Stable angina|এনজাইনা|3|exchest3 exdysp2 hightbp2 diabhx2 smoker2 famhx1 radarm2|chol+2 glu+1|>40|ECG, echo, lipid, CT coronary angiography।||463|
hf|Heart failure|হার্ট ফেইলিওর|4|orthop3 exdysp3 oedema3 fatigue3 jvp3 liverbig2 ascites1 cough2 hightbp2 palpit1 murmur1 pinkfroth2 nocturia1 wtloss1 swellall2 recmi2|bnp+3 na-2 cr+2 alt+1 hb-1|>40|NT-proBNP, echo, ECG, X-ray।||440|hf
af|Atrial fibrillation|অ্যাট্রিয়াল ফিব্রিলেশন|3|irregpul3 palpit3 dyspnoea2 fatigue2 dizzy1 chestpain1 syncope1|tsh-1|>45|ECG, TSH, echo; CHA₂DS₂-VA score।||450|
svt|Supraventricular tachycardia|হার্টের উপরের অংশ থেকে দ্রুত গতি (SVT)|2|palpit3 dizzy2 chestpain1 polyuria1 syncope1 anxiety1 suddpalp3||>3|লক্ষণের সময় ECG; electrolytes, TSH।||452|
avb|Complete heart block / sick sinus syndrome|হার্ট ব্লক|1|syncope3 dizzy3 fatigue2 exdysp1|k+1 tsh+1|>50|আজই ECG; pacemaker।|!|447|
vt|Ventricular tachycardia|ভেন্ট্রিকুলার ট্যাকিকার্ডিয়া|1|palpit3 syncope3 lowbp2 chestpain2 dyspnoea2 recmi1|k-2 mg-2 trop+2||এখনই ECG ও ভর্তি; K, Mg।|!|454|
dissec|Aortic dissection|মহাধমনি ছিঁড়ে যাওয়া|1|tearing3 chestpain3 hightbp3 backpain2 syncope2 weakside1 legweak1|trop+1|>40|এখনই CT aortogram; anticoagulant নয়; BP কমান।|!|481|
aaa|Abdominal aortic aneurysm|পেটের মহাধমনি ফোলা|1|abdmass3 backpain3 loinpain2 lowbp2 syncope1 smoker2|hb-1|m>55|USG; Pain (ব্যথা) বা shock থাকলে এখনই surgeon।|!|479|
pad|Peripheral arterial disease|পায়ের ধমনি সরু|2|claudic3 smoker3 diabhx2 skinulcer2 coldleg1 hightbp1 gangr2 footulc2|glu+1 chol+2|>50|ABPI, duplex; ধূমপান বন্ধ, statin, antiplatelet।||476|
ali|Acute limb ischaemia|হঠাৎ পায়ের রক্ত চলাচল বন্ধ|1|coldleg3 numb2 irregpul3 legweak1 gangr1|ck+2|>40|এখনই vascular surgeon, heparin।|!|478|
buerger|Buerger disease|বার্জার রোগ|1|claudic3 smoker3 raynaud2 skinulcer2 bendease1 clot1 gangr3||m>18<50|ধূমপান সম্পূর্ণ বন্ধ; duplex।||478|
htn|Hypertension (essential or secondary)|উচ্চ রক্তচাপ|5|hightbp3 headache1 dizzy1 epistaxis1 vision1||>18|Creatinine, K, urine, ECG, glucose, lipid; ৪০-এর নিচে হলে secondary কারণ।||483|
rhf|Acute rheumatic fever|বাতজ্বর|3|migrjoint3 fever3 jointpain3 sorethr3 chorea2 murmur2 rash1 palpit1 nodule1 jointpain3 fatigue2 kneepain2 anorexia1|infl+3 neut+1|>3<30|ASO, ESR, CRP, ECG (PR), echo; penicillin।||487|
mitral|Mitral valve disease|মাইট্রাল ভালভের রোগ|3|exdysp3 murmur3 orthop2 palpit3 haemopt2 irregpul2 fatigue2 oedema1 cough1|bnp+2|>8<60|Echo, ECG; গর্ভাবস্থায় ঝুঁকি।||490|
aortic|Aortic valve disease|অ্যাওর্টিক ভালভের রোগ|2|exdysp3 murmur3 exchest3 syncope2 palpit1 syncex3|bnp+2|>40|Echo, ECG।||494|
ie|Infective endocarditis|হার্টের ভালভে সংক্রমণ|2|feverlong3 murmur3 wtloss2 nsweat2 fatigue2 petechiae2 clubbing1 haematuria2 weakside1 spleen2 jointpain1 pallor2 drugabuse2|infl+3 hb-3 neut+2 cr+1 ra+1 glob+1||৩ সেট blood culture (antibiotic-এর আগে), echo।|!|500|
chd|Congenital heart disease|জন্মগত হৃদরোগ|1|murmur3 cyanosis2 sleepfly2 clubbing2 exdysp3 recinf2 birth3|hb+2|<40|Echo।||503|
perica|Acute pericarditis|পেরিকার্ডাইটিস|2|posichest3 pleurit3 fever2 dyspnoea1 chestpain3 knowca1|infl+2 trop+1||ECG, echo; TB ও uraemia দেখুন।||513|
tampon|Cardiac tamponade / pericardial effusion|হার্টের চারপাশে পানি|1|jvp3 lowbp3 dyspnoea3 oedema1 tbcontact1|infl+1 alt+1||এখনই echo ও pericardiocentesis।|!|515|
constrict|Constrictive pericarditis|কনস্ট্রিক্টিভ পেরিকার্ডাইটিস|1|ascites3 jvp3 liverbig3 oedema3 fatigue2 tbcontact2|alp+1 alb-1|>8|Echo, CT (calcification)।||514|
myocard|Myocarditis|মায়োকার্ডাইটিস|1|chestpain2 dyspnoea3 fever2 palpit2 fatigue2 runny1|trop+3 infl+2 bnp+2|<50|ECG, echo, cardiac MRI।|!|509|mi,myoc
cardiomyo|Cardiomyopathy (dilated, hypertrophic, peripartum)|কার্ডিওমায়োপ্যাথি|2|exdysp3 orthop2 syncope2 oedema2 famhx2 palpit2 murmur1 postpart2 chestpain1 clot1 syncex2 famsud1|bnp+3 trop+1||Echo, ECG, cardiac MRI; পরিবার পরীক্ষা।||510|hf
vvs|Vasovagal (reflex) syncope|ভ্যাসোভেগাল অজ্ঞান|4|syncope3 sweat2 nausea2 dizzy2 pallor1 stressev1||>8<50|ECG, দাঁড়িয়ে-শুয়ে BP; Hb।||220|
orthohypo|Postural hypotension|দাঁড়ালে রক্তচাপ কমা|3|posthypo3 dizzy3 syncope2 drughx2 diabhx1 falls2||>50|দাঁড়িয়ে-শুয়ে BP; ওষুধ, Dehydration (পানিশূন্যতা), Addison।||220|
pneum|Pneumonia|নিউমোনিয়া|4|fever3 cough3 sputum3 pleurit2 dyspnoea3 chills2 confusion1 haemopt1 headache1 anorexia2|neut+3 wbc+3 infl+3 na-1 cr+1 alt+1||X-ray, CURB-65, SpO₂, sputum ও blood culture।|!|551|bact
atyp|Atypical pneumonia (Mycoplasma, Legionella)|অ্যাটিপিক্যাল নিউমোনিয়া|2|cough3 fever3 headache3 myalgia2 rash1 dyspnoea2 confusion1 diarrhoea1|infl+2 na-2 alt+2||X-ray, Mycoplasma/Legionella পরীক্ষা; macrolide।||551|
tb|Pulmonary tuberculosis|ফুসফুসের যক্ষ্মা|4|coughlong3 evefever3 wtloss3 nsweat3 haemopt2 feverlong2 tbcontact3 anorexia2 fatigue2 sputum2 pleurit1 diabhx1 wasting1 immsup1|infl+3 hb-2 mono+1 lym-1 alb-2 plt+1 na-1||কফে GeneXpert ও AFB, X-ray; HIV ও sugar।||557|esr
eptb|Tuberculous lymphadenitis|গ্রন্থির যক্ষ্মা|3|nodes3 evefever2 wtloss2 nsweat2 tbcontact2 feverlong1|infl+2 hb-1||FNAC/biopsy ও GeneXpert; X-ray।||558|
militb|Miliary or disseminated tuberculosis|মিলিয়ারি যক্ষ্মা|1|feverlong3 wtloss3 nsweat3 liverbig2 spleen1 dyspnoea2 cough2 headache1 tbcontact2|infl+3 hb-2 alp+2 wbc-1 na-1||X-ray/CT, GeneXpert, marrow/liver biopsy, চোখের choroid।|!|558|
asthma|Asthma|হাঁপানি|5|wheeze3 nightcough3 dyspnoea3 cough3 famhx2 runny2|eos+2||Peak flow/spirometry; কথা বলতে না পারলে acute severe।||538|
copd|COPD|সিওপিডি|4|exdysp3 coughlong3 sputum3 smoker3 wheeze3 cough3 cyanosis1 oedema1 recinf1 dust1 morninghead1 haemopt1|hb+1|>40|Spirometry, X-ray, SpO₂।||543|
bronchie|Bronchiectasis|ব্রঙ্কিয়েকটেসিস|2|sputum3 coughlong3 haemopt3 recinf3 clubbing2 dyspnoea2 fever1 pleurit1 fatigue1|infl+2 neut+1 hb-1||HRCT, sputum culture।||548|
cf|Cystic fibrosis|সিস্টিক ফাইব্রোসিস|0|sputum3 recinf3 steator3 sleepfly2 infert2 cough2 diabhx1|glu+1|<30|Sweat chloride, gene।||549|
abpa|Allergic bronchopulmonary aspergillosis|ছত্রাকের অ্যালার্জিতে ফুসফুসের রোগ (ABPA)|1|wheeze3 cough3 sputum2 fever1 haemopt1 dyspnoea2|eos+3|>8|Total IgE, Aspergillus IgE, HRCT।||565|
aspergil|Aspergilloma / invasive aspergillosis|অ্যাসপারজিলোসিস|1|haemopt3 cough3 fever2 wtloss1 steroiduse2 dyspnoea2 pleurit1 immsup2|neut-1 infl+2|>10|CT, galactomannan, sputum fungal culture।||565|
lungabs|Lung abscess / empyema|ফুসফুসে ফোঁড়া / এম্পায়েমা|2|fever3 sputum3 pleurit3 wtloss2 chills2 clubbing1 haemopt1 alcohol1 feverlong2|neut+3 wbc+3 infl+3 hb-1 plt+2 alb-2|>3|X-ray/CT, pleural tap (pH), drainage।|!|534|
lungca|Lung cancer|ফুসফুসের ক্যান্সার|3|coughlong3 haemopt3 wtloss3 smoker3 hoarse2 clubbing2 chestpain1 dyspnoea2 bonepain1 facepuff1 nodes1 wheeze1|ca+2 na-2 hb-1 alp+1 plt+1|>45|X-ray, CT chest, biopsy।|!|567|
pe|Pulmonary embolism|ফুসফুসে রক্ত জমাট (PE)|2|suddysp3 pleurit2 haemopt2 legswell12 immob3 syncope1 lowbp1 clot2 palpit2 postpart1 chestpain1 cyanosis1 hospital1 knowca1|trop+2 bnp+1|>15|আজই Wells score, D-dimer/CTPA, SpO₂, ECG।|!|586|
pneumoth|Pneumothorax|ফুসফুসের বাইরে বাতাস (নিউমোথোরাক্স)|2|suddysp3 pleurit3 smoker2 lowbp1 cyanosis1||>12|এখনই X-ray; shock হলে tension।|!|593|
effusion|Pleural effusion (TB, malignancy, heart failure)|ফুসফুসে পানি|3|pleurit3 dyspnoea3 cough2 fever2 tbcontact2 wtloss1 evefever2 knowca2|infl+2 alb-1||X-ray, USG, pleural fluid protein, ADA, cytology।||533|
ipf|Idiopathic pulmonary fibrosis / ILD|ফুসফুসের ফাইব্রোসিস|1|exdysp3 coughlong3 clubbing3 cyanosis1|infl+1|>50|HRCT, spirometry, ANA, RF।||574|
sarcoid|Sarcoidosis|সারকয়ডোসিস|1|enodosum3 cough2 exdysp2 nodes2 eyepain2 jointpain2 fatigue2 fever1 facedroop1 parotid1 nodule1|lym-3 ca+2 alt+1 alp+1 glob+1|>18<65|X-ray (hilar node), biopsy, Ca; TB বাদ দিন।||577|
hp|Hypersensitivity pneumonitis|হাইপারসেনসিটিভিটি নিউমোনাইটিস|1|cough3 dyspnoea3 fever2 chills2 animal2 wtloss1 wheeze1 headache1 myalgia1 dust2|neut+1|>15|ধান, খড় বা পাখির সংস্পর্শ; HRCT।||584|
ph|Pulmonary hypertension|ফুসফুসের রক্তচাপ বেশি|1|exdysp3 syncope2 chestpain2 oedema2 jvp2 fatigue3 dizzy2 ascites1 syncex2 palpit1|bnp+2 hb+1||Echo, CTPA, connective tissue রোগ দেখুন।||589|
osa|Obstructive sleep apnoea|ঘুমে শ্বাস বন্ধ (OSA)|3|snore3 wtgain3 hightbp2 memory1 headache1 fatigue2 nocturia1 apnoea3 lowmood1 morninghead1|hb+1|>4|Epworth score, sleep study, TSH।||590|
rhinitis|Allergic rhinitis / sinusitis|অ্যালার্জিক সর্দি / সাইনাস|5|runny3 headache2 redeye2 smell2 cough1 facepuff1 postnas3 nosebl2 facepain2 earpain1 watery2 eyeitch2|eos+2||Nasal steroid, antihistamine; একপাশে রক্তাক্ত হলে ENT।||590|
bronchitis|Acute bronchitis / common cold|সর্দিকাশি / ব্রঙ্কাইটিস|5|cough3 sputum2 runny3 sorethr2 fever1 wheeze1 hoarse1|||সাধারণত নিজে সারে; ৩ সপ্তাহের বেশি হলে X-ray ও TB পরীক্ষা।||550|
laryngca|Laryngeal disease (laryngitis, tumour)|স্বরযন্ত্রের রোগ|2|hoarse3 smoker2 dysphag2 nodes1 cough2 stridor2|||৩ সপ্তাহের বেশি গলা ভাঙা থাকলে ENT, laryngoscopy।||592|
pneumoco|Occupational lung disease (silicosis, asbestosis)|পেশাগত ফুসফুস রোগ|1|exdysp3 coughlong2 clubbing1 dust3||>40|পেশার ইতিহাস, X-ray/HRCT; TB পরীক্ষা।||579|
ards|Acute respiratory distress syndrome|ফুসফুসের তীব্র প্রদাহে শ্বাস বিকল (ARDS)|1|dyspnoea3 suddysp3 cyanosis3 lowbp2 fever2 confusion1|infl+2 plt-1||ICU; কারণের চিকিৎসা।|!|238|
ra|Rheumatoid arthritis|রিউমাটয়েড আর্থ্রাইটিস|3|jointswell3 morstiff3 jointpain3 fatigue2 dryeye1 wtloss1 numb1 redeye1 fever1 nodule1 shoulder1 kneepain2 heelpain1 wrist1|ra+3 ccp+3 infl+3 hb-2 plt+2 alp+1|>16|Anti-CCP, RF, হাত-পায়ের X-ray; দ্রুত DMARD।||1053|ra
oa|Osteoarthritis|অস্টিওআর্থ্রাইটিস (হাড় ক্ষয়)|5|jointpain3 backpain1 wtgain2 useworse3 kneepain3 neckpain1 shoulder1 kneepain3 hippain2 twist1||>45|X-ray; ব্যায়াম, ওজন কমানো; ESR স্বাভাবিক থাকে।||1040|
gout|Gout|গেঁটে বাত|3|bigtoe3 onejoint3 alcohol1 hightbp1 fever1 jointpain2 wrist1 elbow1 kneepain1 ankle2|ua+3 infl+2 neut+1 cr+1 tg+1|m>30|Joint fluid crystal; attack-এ uric acid স্বাভাবিক হতে পারে।||1046|gout
cppd|Calcium pyrophosphate disease (pseudogout)|সিউডোগাউট|1|onejoint3 jointpain2 fever2 wrist2 shoulder1 ankle1 confusion1 kneepain3|infl+2 ca+1 mg-1|>60|Joint fluid, X-ray (chondrocalcinosis)।||1048|
septic|Septic arthritis|গিঁটে পুঁজ|2|onejoint3 fever3 chills1 diabhx1 skinulcer1 kneepain2 hippain1 twist1|neut+3 wbc+3 infl+3||আজই joint aspiration ও culture, IV antibiotic।|!|1051|bact
osteomy|Osteomyelitis|হাড়ে সংক্রমণ|2|bonepain3 fever3 nsweat1 diabhx2 skinulcer2 backpain2|infl+3 neut+2 hb-1 plt+1||MRI, blood culture, biopsy।|!|1052|
spinetb|Spinal tuberculosis / discitis|মেরুদণ্ডে যক্ষ্মা|2|backpain3 evefever2 wtloss3 nsweat2 legweak2 tbcontact2 feverlong2 inflback1 curve3|infl+3 hb-1||MRI spine, biopsy ও GeneXpert; Leg weakness (পা দুর্বল) হলে জরুরি।|!|559|
axspa|Axial spondyloarthritis (ankylosing spondylitis)|অ্যাংকাইলোজিং স্পন্ডিলাইটিস|2|inflback3 morstiff3 eyepain2 backpain3 onejoint1 famhx1 fatigue2 hippain2 heelpain2|infl+2 alp+1|>12<45|MRI sacroiliac joint, HLA-B27।||1060|
reactive|Reactive arthritis|রিঅ্যাকটিভ আর্থ্রাইটিস|2|onejoint3 redeye2 dysuria2 discharge2 diarrhoea2 jointpain3 backpain1 fever1 mouthulcer1 wtloss1 kneepain2 heelpain2 dactyl1 ankle1|infl+3 neut+1|>12<45|Joint fluid, NAAT, HIV।||1062|
psa|Psoriatic arthritis|সোরিয়াটিক আর্থ্রাইটিস|1|scaly3 jointpain3 jointswell2 morstiff2 backpain2 heelpain2 nails3 dactyl3|infl+2|>15|নখ ও ত্বক দেখুন; RF নেগেটিভ; X-ray।||1063|
sle|Systemic lupus erythematosus|লুপাস (SLE)|2|rashbutter3 photosens3 jointpain3 mouthulcer2 hairloss3 fever2 wtloss2 fatigue3 pleurit2 raynaud2 facepuff1 frothy2 seizure1 oedema2 rash3 kneckulc1 posichest1 livedo1|ana+3 wbc-2 lym-3 plt-2 hb-2 infl+2 acr+2 cr+1|f>8<55|ANA, anti-dsDNA, C3/C4, urine protein।||1065|sle
ssc|Systemic sclerosis|সিস্টেমিক স্ক্লেরোসিস|2|raynaud3 skintight3 dysphag2 heartburn2 exdysp2 skinulcer2 jointpain2 hightbp1 pigment1 proxweak1 gangr1|ana+3 infl+1|f>15|ANA, Scl-70, anticentromere; HRCT, echo।||1067|
sjogren|Sjögren syndrome|সজোগ্রেন সিনড্রোম|1|dryeye3 parotid2 jointpain3 fatigue3 raynaud1 numb1 dysphag1 rash1 fever1 drymouth3 nodes1|glob+3 ana+2 ra+2 infl+2 wbc-1|f>30|Anti-Ro/La, Schirmer test।||1068|
myositis|Polymyositis / dermatomyositis|মায়োসাইটিস|1|proxweak3 myalgia2 rash2 dysphag2 facepuff1 wtloss1 exdysp1 fever1 fatigue2 wasting1|ck+3 alt+3 ldh+2 infl+2 ana+2||CK, myositis antibody, MRI/biopsy; Cancer (ক্যান্সার) খুঁজুন।||1069|rhab
gca|Giant cell arteritis|জায়ান্ট সেল আর্টেরাইটিস|1|temphead3 vision2 girdle3 wtloss2 fever1 fatigue2 suddvis3|infl+3 hb-2 plt+2 alp+2|>50|দেখা কমার ঝুঁকি: আজই steroid, ESR/CRP, temporal USG/biopsy।|!|1072|
pmr|Polymyalgia rheumatica|পলিমায়ালজিয়া রিউমেটিকা|1|girdle3 morstiff3 fatigue2 wtloss1 myalgia2 neckpain2 shoulder3 hippain1|infl+3 hb-1 alp+1|>50|ESR/CRP, CK স্বাভাবিক; কম মাত্রার steroid-এ দ্রুত সাড়া।||1072|
vasc|ANCA vasculitis (GPA, MPA)|ANCA ভাসকুলাইটিস|1|haemopt3 haematuria2 epistaxis3 wtloss2 feverlong2 jointpain2 petechiae2 eyepain1 numb2 deaf1 runny1|infl+3 cr+3 hb-2 plt+2 neut+1|>15|ANCA, urine microscopy, CT; biopsy।|!|1073|
egpa|Eosinophilic granulomatosis with polyangiitis|হাঁপানিসহ রক্তনালীর প্রদাহ (EGPA)|1|wheeze3 numb3 runny2 rash2 wtloss1|eos+3 infl+2|>15|ANCA, nerve conduction, biopsy।||1074|
pan_v|Polyarteritis nodosa / Takayasu / other vasculitis|অন্য ভাসকুলাইটিস|1|feverlong2 wtloss3 hightbp2 numb2 abdpain2 rash1 claudic2 testis1 fever2 myalgia2 jointpain2 petechiae2 skinulcer1 livedo2 gangr1|infl+3 hb-1 hbsag+1|<50|Angiography, HBsAg; দুই হাতের BP ও pulse।||1073|
igav|IgA vasculitis (Henoch–Schönlein)|IgA ভাসকুলাইটিস (HSP)|1|petechiae3 jointpain3 abdpain3 haematuria2 blooddiar1 melaena1 rectbleed1||<30|Urine R/E বারবার, creatinine।||1075|
behcet|Behçet disease|বেহচেট রোগ|1|mouthulcer3 genulcer3 eyepain2 jointpain2 enodosum2 clot1 boil1 vision1|infl+1|>12<50|লক্ষণেই ধরা হয়; চোখ পরীক্ষা।||1075|
still|Adult-onset Still disease|স্টিল রোগ|0|feverlong3 rash3 jointpain3 sorethr2 spleen1 nodes1 attackfev2|fer+3 neut+3 infl+3 alt+2|<45|Ferritin খুব বেশি, RF/ANA নেগেটিভ; Infection (সংক্রমণ) বাদ দিন।||1075|
fibro|Fibromyalgia|ফাইব্রোমায়ালজিয়া|3|myalgia3 fatigue3 insomnia3 lowmood2 headache2 anxiety2 girdle2 abdpain1 bloat1 restleg1 dysmen1 frequency1 morstiff1||f>15|পরীক্ষা স্বাভাবিক থাকে; TSH, CK, vitamin D দেখুন।||1050|
osteop|Osteoporosis|অস্টিওপোরোসিস|3|fracture3 backpain2 steroiduse2 hippain1 curve2||>50|DXA; Ca, ALP, TSH, vitamin D।||1076|
paget|Paget disease of bone|পেজেট রোগ|0|bonepain3 deaf2 headache1 fracture1 curve1 numb1|alp+3|>55|X-ray, bone scan।||1084|bone
bonemets|Bone metastases|হাড়ে ছড়ানো ক্যান্সার|2|bonepain3 backpain3 wtloss3 fracture2 legweak1 bonelump1 knowca3|alp+3 ca+2 hb-2 ldh+1|>45|X-ray/bone scan/MRI; breast, prostate, lung খুঁজুন।|!|1085|bone
mechback|Mechanical back pain / disc prolapse|সাধারণ কোমরব্যথা / ডিস্ক|5|backpain3 numb2 legweak1 backload3 bendease1 neckpain1 sciatica3||>14|প্রস্রাব-পায়খানা আটকালে বা Leg weakness (পা দুর্বল) হলে আজই MRI।||1029|
viralarth|Viral or post-viral arthritis|ভাইরাসজনিত গিঁটে ব্যথা|2|jointpain3 jointswell2 rash2 fever2|lym-1||Parvovirus, chikungunya, HBV, HCV; ৬ সপ্তাহের বেশি থাকলে anti-CCP।||1026|
marfan|Marfan syndrome / hypermobility|মারফান সিনড্রোম|0|murmur2 jointpain2 tearing1 vision1 famhx3 suddvis1 suddysp1 curve2||<40|Echo, চোখ।||481|
migraine|Migraine|মাইগ্রেন|5|throbone3 photophob3 nausea3 headache3 famhx2 vision1 aura3 transvis2 cyclvom1 cyclvom1||>6<55|লক্ষণেই ধরা হয়; নতুন ধরনের Headache (মাথাব্যথা) হলে imaging।||1181|
tth|Tension-type headache|টেনশন মাথাব্যথা|5|headache3 anxiety2 insomnia1 bandhead3||>8|সতর্ক লক্ষণ না থাকলে পরীক্ষা লাগে না।||1180|
cluster|Cluster headache|ক্লাস্টার মাথাব্যথা|1|throbone3 redeye3 runny2 smoker2 watery2 nosebl1 eyepain2 ptosisx1||m>15|Oxygen, sumatriptan।||1182|
trigem|Trigeminal neuralgia|ট্রাইজেমিনাল নিউরালজিয়া|1|headache2 numb1 facepain3||>40|ছোঁয়া বা খাওয়ায় বিদ্যুতের মতো মুখের Pain (ব্যথা); carbamazepine।||1182|
iih|Raised intracranial pressure (tumour, IIH)|মস্তিষ্কে চাপ বেশি / টিউমার|2|headache3 nausea3 vision2 diplopia1 seizure2 weakside2 confusion1 memory1 morninghead3 behav1|||চোখের papilloedema দেখুন; MRI/CT।|!|1226|
sah|Subarachnoid haemorrhage|মস্তিষ্কের আবরণে রক্তক্ষরণ (SAH)|2|thunder3 neckstiff3 nausea3 confusion2 photophob2 syncope2 hightbp2 weakside1 onepupil1|na-1|>18|এখনই CT; নেগেটিভ হলে ১২ ঘণ্টা পরে LP।|!|1196|
stroke|Stroke / TIA|স্ট্রোক|4|weakside3 slurred3 facedroop3 hightbp3 irregpul2 confusion2 vision1 unsteady1 diabhx2 smoker1 incont1 choke1 armweak2 suddvis1 ptosisx1 onepupil1|glu+1 chol+1|>45|এখনই CT; সময় লিখুন (thrombolysis ৪.৫ ঘণ্টা); glucose।|!|1184|
cvst|Cerebral venous sinus thrombosis|মস্তিষ্কের শিরায় রক্ত জমাট|1|headache3 seizure3 vision2 weakside2 postpart2 clot2|plt+1 hb+1 hb-1|f>14<50|CT/MR venography।|!|1196|
epilep|Epilepsy|মৃগী|3|seizure3 famhx1 confusion1 syncope1 incont2 jerk2 headinj1|||Glucose, Ca, Na, EEG, MRI।||1197|
bactmen|Bacterial meningitis|ব্যাকটেরিয়াল মেনিনজাইটিস|2|fever3 neckstiff3 headache3 confusion3 photophob3 nausea2 petechiae1 seizure1 neckpain1|neut+3 wbc+3 infl+3 na-1||এখনই IV ceftriaxone; culture, CT/LP।|!|1217|bact
tbm|Tuberculous meningitis|যক্ষ্মাজনিত মেনিনজাইটিস|2|feverlong3 headache3 confusion3 neckstiff3 wtloss2 nausea2 diplopia2 tbcontact2 seizure1|na-3 infl+2||LP: protein, glucose, GeneXpert; CT; দেরি না করে চিকিৎসা।|!|1219|
viralmen|Viral meningitis|ভাইরাল মেনিনজাইটিস|2|headache3 neckstiff3 fever3 photophob3 nausea2 myalgia1|||LP; সাধারণত নিজে সারে।||1217|
cerabs|Cerebral abscess|মস্তিষ্কে পুঁজ|1|headache3 fever2 seizure3 weakside3 confusion2 nausea2 neckstiff1|neut+2 infl+3||CT/MRI contrast; LP নয়; antibiotic ও surgery।|!|1222|
neurosy|Neurosyphilis|নিউরোসিফিলিস|0|memory3 unsteady3 numb2 sexrisk2 vision1||>18|TPHA, CSF VDRL।||1223|
ms|Multiple sclerosis|মাল্টিপল স্ক্লেরোসিস|1|vision3 numb3 legweak3 unsteady2 diplopia2 fatigue2 vertigo1 frequency1 transvis1 incont1 suddvis2||f>14<50|MRI brain ও spine, CSF oligoclonal band; B12।||1206|
gbs|Guillain–Barré syndrome|গিলেন-বারে সিনড্রোম|2|ascweak3 legweak3 numb3 diarrhoea2 facedroop2 dysphag1 backpain1|||আজই ভর্তি: vital capacity মাপুন; NCS, LP; IVIg। আগে K দেখুন।|!|1239|
mg|Myasthenia gravis|মায়াসথেনিয়া গ্রাভিস|1|fatigab3 ptosisx2 diplopia3 dysphag2 slurred2 proxweak2 dyspnoea1 ptosisx3||>8|AChR antibody, CT thymus, TSH।||1240|
park|Parkinson disease|পারকিনসন রোগ|2|restrem3 tremor3 unsteady2 constip2 smell1 lowmood1 memory1 slurred2 falls2 dreamact1||>50|লক্ষণেই ধরা হয়; ওষুধের কারণ বাদ দিন; ৪০-এর নিচে Wilson।||1211|
esstrem|Essential tremor|এসেনশিয়াল ট্রেমর|3|tremor3 famhx3||>15|TSH; কাজ করলে কাঁপা বাড়ে।||1215|
hunt|Huntington disease / other chorea|হান্টিংটন রোগ|0|chorea3 memory3 famhx3 lowmood2 behav2||>20|Gene test; <২০ হলে rheumatic fever।||1213|
dement|Dementia (Alzheimer, vascular)|ডিমেনশিয়া|3|memory3 confusion2 lowmood1 insomnia1 incont2 halluc1 behav2||>60|B12, TSH, Ca, Na, CT/MRI; depression বাদ দিন।||1295|
neurop|Peripheral neuropathy|হাত-পায়ের স্নায়ু দুর্বলতা|4|numb3 unsteady1 diabhx2 alcohol1 skinulcer1 drughx1 wasting1 footulc2 footdrop2 battery1|glu+2 b12-2|>18|Glucose, B12, TSH, creatinine, NCS; Leprosy (কুষ্ঠ) দেখুন।||1237|
cts|Carpal tunnel syndrome|কারপাল টানেল সিনড্রোম|3|numb3 handnight3 wasting1 wrist2|tsh+1|>20|রাতে বুড়ো, তর্জনী ও মধ্যমা Tingling (ঝিনঝিন); NCS; TSH।||1238|
bell|Bell palsy|বেলস পালসি|3|facedroop3 smell1 watery2|||কপালেও Weakness (দুর্বলতা); ৭২ ঘণ্টার মধ্যে steroid; চোখ রক্ষা।||1177|
bppv|Benign positional vertigo|মাথা নাড়ালে মাথা ঘোরা (BPPV)|4|vertigo3 dizzy3 nausea2 posvert3||>18|Dix–Hallpike, Epley।||1172|
meniere|Ménière disease / vestibular neuritis|মেনিয়ার রোগ|2|vertigo3 nausea3 tinnitus3 deaf3 dizzy2||>18|Audiogram; একপাশে কম শুনলে MRI।||1172|
cordcomp|Spinal cord compression / transverse myelitis|স্পাইনাল কর্ডে চাপ|2|legweak3 backpain3 numb3 poorflow2 constip2 unsteady2 oliguria1 incont2 suddret2|infl+1 alp+1||আজই MRI spine।|!|1234|
mnd|Motor neuron disease|মোটর নিউরন রোগ|1|slurred3 dysphag3 cramps2 wtloss2 proxweak1 legweak2 behav1 wasting3 twitch3 choke2 armweak3|ck+1|>45|EMG; B12, TSH; অনুভূতি ঠিক থাকে।||1215|
muscdys|Muscular dystrophy / inherited myopathy|মাসকুলার ডিস্ট্রফি|1|proxweak3 famhx3 fatigab1 wasting2 birth2 delay1|ck+3 alt+2|<40|CK, gene test, echo।||1243|rhab
autoenc|Autoimmune or paraneoplastic encephalitis|অটোইমিউন এনসেফালাইটিস|1|confusion3 seizure3 memory3 anxiety2 chorea1 dyston1 halluc2 behav3 jerk1|na-2|<60|NMDAR/LGI1 antibody, CSF, CT।||1209|
eczema|Eczema / dermatitis|একজিমা|5|itch3 rash2 dryskin3 famhx1 scaly1|eos+2||Moisturiser, steroid cream; Infection (সংক্রমণ) দেখুন।||1125|
psori|Psoriasis|সোরিয়াসিস|3|scaly3 itch1 jointpain1 nails3|ua+1||কনুই, হাঁটু, মাথা, নখ দেখুন।||1130|
urtic|Urticaria / angioedema|আমবাত|4|wheal3 itch3 facepuff2 drughx2 abdpain1 wheeze1 lipswell2|eos+1||Breathlessness (শ্বাসকষ্ট) বা BP কমলে এখনই adrenaline।||1133|
anaph|Anaphylaxis|অ্যানাফাইল্যাক্সিস|1|wheal3 dyspnoea3 lowbp3 wheeze3 facepuff3 drughx3 nausea1 syncope2 stridor2|eos+1||এখনই IM adrenaline ০.৫ mg।|!|219|
tinea|Fungal skin infection (tinea)|দাদ|5|itch3 scaly3 rash2 hairloss1 diabhx1 vesicle1 peel1 nails2 ring3|glu+1||Skin scraping KOH; steroid cream একা নয়।||1122|
acne|Acne / rosacea|ব্রণ / রোজেসিয়া|4|rash2 hirsut1 flushing1 boil1||>10<40|Irregular periods (মাসিক অনিয়ম) থাকলে PCOS দেখুন।||1123|
sjs|Stevens–Johnson syndrome / drug eruption|ওষুধজনিত র‍্যাশ (SJS, DRESS)|2|drughx3 rash3 mouthulcer3 fever3 redeye2 vesicle2 facepuff1 targetr2 peel2 redall2|eos+2 alt+2 lym-1||ওষুধ আজই বন্ধ; মুখ-চোখে Ulcer (ঘা) হলে ভর্তি।|!|1145|
pemph|Pemphigus / bullous pemphigoid|পেমফিগাস|1|vesicle3 mouthulcer2 itch2 wheal1 rash2|eos+2|>40|Skin biopsy ও immunofluorescence।||1134|
vitil|Vitiligo|শ্বেতী|3|famhx1 hypopat3|||অনুভূতি স্বাভাবিক; TSH, sugar।||1137|
alopec|Alopecia|চুল পড়া রোগ|3|hairloss3 nails1 famhx1|fer-2 tsh+1|>8|Ferritin, TSH, syphilis test।||1139|
lichen|Lichen planus|লাইকেন প্ল্যানাস|1|itch3 rash2 mouthulcer2 nails1||>15|HCV পরীক্ষা, biopsy।||1133|
enod|Erythema nodosum|এরিথেমা নোডোসাম|1|enodosum3 fever2 jointpain2|infl+2|>8|TB, streptococcus, sarcoid, IBD খুঁজুন।||1142|
pruritus|Systemic cause of itching (renal, liver, thyroid, blood)|রোগজনিত সারা শরীরে চুলকানি|2|itch3|alp+1 cr+1 tsh+1 fer-1||CBC, LFT, creatinine, TSH, ferritin।||1103|
skinca|Skin cancer (melanoma, SCC, BCC)|ত্বকের ক্যান্সার|1|skinulcer3 pigment1 nodule2 wart1 mole3||>45|Biopsy।||1113|
depress|Depression|বিষণ্নতা|4|lowmood3 insomnia3 fatigue3 anorexia2 wtloss1 memory1 libido2 anxiety2 stressev2 selfharm2||>10|আত্মহত্যার চিন্তা জিজ্ঞেস করুন; TSH, Hb।||1282|
anxdis|Anxiety / panic disorder|উদ্বেগ / প্যানিক|4|anxiety3 palpit3 insomnia2 tremor2 sweat2 dyspnoea2 chestpain1 numb2 dizzy2 bodyworry1 stressev1||>10|ECG, TSH, glucose দেখে।||1284|
delirium|Delirium (infection, drugs, electrolytes)|ডেলিরিয়াম|3|confusion3 fever1 drughx2 insomnia2 dysuria1 halluc3 behav2 falls1 headinj1|na-1 infl+1 neut+1|>60|Infection (সংক্রমণ), Na, glucose, Ca, ওষুধ, Urinary retention (প্রস্রাব আটকানো) খুঁজুন।|!|250|
alcwd|Alcohol withdrawal / dependence|মদ ছাড়ার প্রতিক্রিয়া|1|alcohol3 tremor3 sweat3 confusion2 seizure2 anxiety3 insomnia2 nausea1 palpit1 halluc3|mg-1 k-1 mcv+1|>15|Benzodiazepine ও IV thiamine।|!|1289|
opp|Organophosphate poisoning|কীটনাশকের বিষক্রিয়া (OPC)|1|sweat3 diarrhoea2 nausea3 wheeze2 confusion3 dyspnoea3 seizure1 proxweak1 twitch2 poison3 saliva3 smallpup3|||এখনই atropine, শ্বাসনালি; গা ধোয়া।|!|270|
paracet|Paracetamol poisoning|প্যারাসিটামল বিষক্রিয়া|1|nausea3 ruqpain2 drughx3 jaundice2 confusion1 poison3|alt+3 inr+3||Paracetamol level, N-acetylcysteine।|!|262|alf
snake|Snake bite envenoming|সাপের কামড়|1|fatigab2 bleedgum2 oliguria2 flood2 skinulcer1 dysphag2 snakeb3 ptosisx2 legswell12 cellul1 pallbruise1 darkurine1 nausea1 abdpain1 dyspnoea1 slurred1|inr+3 plt-2 ck+2 cr+1||এখনই antivenom সেন্টার; ২০ মিনিট clotting test।|!|285|
preecl|Pre-eclampsia / HELLP|প্রি-এক্লাম্পসিয়া|3|hightbp3 headache3 oedema2 vision2 epigpain2 ruqpain2 frothy2 facepuff2 seizure1 nausea1|plt-2 alt+2 acr+3 ua+2 cr+1 ldh+1|P|আজই ভর্তি: BP, urine protein, LFT, platelet; magnesium sulphate।|!|1306|hellp
aflp|Acute fatty liver of pregnancy / obstetric cholestasis|গর্ভাবস্থার লিভার রোগ|2|itch3 jaundice2 nausea2 ruqpain2 confusion1 abdpain2 polyuria1|alt+3 bil+2 alp+1 inr+1 glu-1 cr+2 ua+2 wbc+1|P|Bile acid, INR, glucose; HEV পরীক্ষা।|!|1313|hellp
hyperem|Hyperemesis gravidarum|গর্ভাবস্থায় অতিরিক্ত বমি|3|nausea3 wtloss2 lowbp1 oliguria1|k-2 tsh-1 na-1|P|Ketone, K, TSH, USG; thiamine।||1307|
pid|Pelvic inflammatory disease|তলপেটের সংক্রমণ (PID)|3|lowabd3 discharge3 fever2 menorr1 sexrisk2 suddlow1 dysmen1 pmb1|neut+2 infl+2|F>13<50|Pregnancy test আগে; swab, pelvic USG।|!|415|
immdef|Primary immunodeficiency|জন্মগত রোগপ্রতিরোধ কমা|1|recinf3 diarlong1 sleepfly1 famhx1 sputum1|glob-3 lym-1|<50|IgG, IgA, IgM; HIV, sugar।||71|
amyloid|Amyloidosis|অ্যামাইলয়েডোসিস|0|frothy2 oedema2 numb2 tongue1 pallbruise2 exdysp2 liverbig1 petechiae1 handnight1|alb-2 alp+2 cr+1 bnp+1|>45|Protein electrophoresis, biopsy Congo red।||76|neph
occultca|Occult malignancy|লুকানো ক্যান্সার|2|wtloss3 anorexia3 fatigue3 pallor1 feverlong1 clot2|infl+2 hb-2 alb-2 alp+1 ca+1 plt+1|>50|CT chest-abdomen, বয়স অনুযায়ী পরীক্ষা।||819|
mgus|Monoclonal gammopathy of uncertain significance|রক্তে অস্বাভাবিক প্রোটিন, ক্যান্সার নয় (MGUS)|1|fatigue1 numb1|glob+2 infl+1|>55|Protein electrophoresis, free light chain; বছরে একবার দেখা।||1000|
radent|Radiation enteropathy|রেডিওথেরাপির পর অন্ত্রের সমস্যা|0|diarrhoea3 rectbleed2 abdpain2 nausea2 wtloss1 tenesm1|hb-1 b12-1|>25|Radiotherapy-র ইতিহাস; colonoscopy।||841|
pseudo|Chronic intestinal pseudo-obstruction|অন্ত্রের ছদ্ম বাধা|0|nausea3 ascites2 abdpain3 constip2 diarrhoea1 wtloss2 bloat3 mealpain2 dysphag1|k-1||X-ray/CT; thyroid, ওষুধ, connective tissue রোগ দেখুন।||844|
miccol|Microscopic colitis / bile acid diarrhoea|মাইক্রোস্কোপিক কোলাইটিস|1|diarlong3 drughx2 wtloss1||>35|Colonoscopy স্বাভাবিক দেখালেও biopsy।||858|
gbca|Gallbladder cancer|পিত্তথলির ক্যান্সার|1|ruqpain3 wtloss3 jaundice3 abdmass2 anorexia2|alp+3 bil+2 hb-1|>50|USG, CT, surgery পরামর্শ।|!|937|
avnec|Osteonecrosis (avascular necrosis)|হাড়ের রক্ত চলাচল বন্ধ (AVN)|1|onejoint1 jointpain3 steroiduse3 alcohol2 hippain3||>18<60|Hip pain (হিপ ব্যথা)-য় MRI।||1086|
hyperkal|Hyperkalaemia|পটাশিয়াম বেশি|1|proxweak2 palpit2 oliguria2 drughx2 acei2|k+3 cr+2||এখনই ECG; IV calcium, insulin-glucose; ওষুধ বন্ধ।|!|672|hyperk
hypomgd|Hypomagnesaemia|ম্যাগনেসিয়াম কম|1|spasm3 cramps2 tremor2 diarlong2 alcohol2 palpit2 seizure1 twitch1|mg-3 k-2 ca-2||PPI, diuretic, Diarrhoea (ডায়রিয়া) খুঁজুন; Mg দিন, তারপর K ও Ca।||676|hypomg
hypophosd|Hypophosphataemia|ফসফেট কম|1|proxweak2 bonepain2 wtloss1 alcohol2 confusion1 dyspnoea1 seizure1|phos-3||Refeeding, vitamin D, alcohol, DKA চিকিৎসা।||677|hypophos
lactac|Metabolic acidosis (lactic, toxic)|মেটাবলিক অ্যাসিডোসিস|1|dyspnoea3 confusion2 nausea2 lowbp2 alcohol1|hco3-3 k+1||Venous gas, lactate, anion gap; Toxicity (বিষক্রিয়া) ভাবুন।|!|674|acid
copois|Carbon monoxide or other poisoning|কার্বন মনোক্সাইড বা অন্য বিষক্রিয়া|0|headache3 confusion3 nausea2 dizzy2 seizure2 unsteady1 fatigue1 dyspnoea1 poison2|hco3-1||উৎস থেকে সরান, oxygen, ECG, carboxyhaemoglobin।|!|269|
arsenic|Chronic arsenic poisoning|আর্সেনিকোসিস|2|pigment3 scaly2 numb3 skinulcer2 fatigue2 palmthick3 nausea2 diarrhoea2 wtloss1 hairloss1 anorexia1 unsteady1 wasting1 gangr1 liverbig1 spleen1|hb-1 alt+1|>8|নলকূপের পানি, হাতের তালু-পায়ের তলা দেখুন; urine arsenic।||273|
heatst|Heat stroke / heat exhaustion|হিট স্ট্রোক|2|fever3 confusion3 lowbp2 nausea2 dizzy2 cramps2 headache2 tremor1|ck+3 cr+2 na+1 alt+2||এখনই ঠান্ডা করুন, IV fluid, Na, CK।|!|300|rhab
rhabd|Rhabdomyolysis|র‍্যাবডোমায়োলাইসিস|1|myalgia3 darkurine3 proxweak2 immob1 drughx2 oliguria2 exmyo2|ck+3 cr+2 k+2 alt+2 ca-1||CK, K, urine; বেশি fluid।|!|686|rhab
dicx|Disseminated intravascular coagulation|রক্ত জমাট বাঁধার গুরুতর সমস্যা (DIC)|1|petechiae3 pallbruise3 fever2 lowbp2 bleedgum2 postpart2|plt-3 inr+3 hb-2||PT, APTT, fibrinogen, D-dimer; মূল কারণের চিকিৎসা।|!|1014|dic
gdmx|Gestational diabetes|গর্ভকালীন ডায়াবেটিস|3|wtgain1 thirst1 polyuria1 famhx2|glu+3|P|OGTT, খাবার নিয়ন্ত্রণ, sugar মাপা; প্রসবের ৬ সপ্তাহ পর আবার।||1308|gdm
goodp|Anti-GBM (Goodpasture) disease|গুডপাসচার রোগ|0|haemopt3 haematuria3 oliguria3 dyspnoea2 smoker1|cr+3 hb-3|>12|Anti-GBM, ANCA; আজই nephrology।|!|615|
cpulm|Cor pulmonale / type 2 respiratory failure|কর পালমোনালি|1|oedema3 cyanosis3 confusion2 dyspnoea3 smoker2 jvp2|hb+2 hco3+3|>45|Blood gas; oxygen মেপে দিন।|!|529|
somatic|Functional neurological / somatic symptom disorder|ফাংশনাল সমস্যা|2|fatigue2 dizzy2 numb1 chestpain1 weakside1 seizure1 anxiety2 bodyworry2||>8<50|আগে শারীরিক রোগ বাদ দিন।||1276|
rls|Restless legs syndrome|রেস্টলেস লেগ|2|insomnia2 cramps1 restleg3 numb1|fer-2 cr+1|>18|Ferritin; রাতে পা নাড়াতে ইচ্ছা।||1204|
frozen|Frozen shoulder / rotator cuff disease|ফ্রোজেন শোল্ডার|3|shoulder3 diabhx2 neckpain1 shoulder3||>35|নড়াচড়া পরীক্ষা, sugar, TSH; physiotherapy।||1030|
dental|Dental or gum infection|দাঁত বা মাড়ির সংক্রমণ|4|toothgum3 facepuff1 trismus1 fever1 toothgum3|neut+1|>3|দাঁতের ডাক্তার; sugar দেখুন।||823|
otitis|Otitis (ear infection)|কানের সংক্রমণ|4|earpain3 fever2 deaf1 vertigo1 earpain3|neut+1||কান পরীক্ষা; সুগার রোগীতে তীব্র হলে জরুরি।||348|
psych|Schizophrenia or other psychosis|সাইকোসিস / সিজোফ্রেনিয়া|2|halluc3 behav3 insomnia2 anxiety1 halluc3 behav3 mania1 drugabuse1 selfharm1||>13|আগে শারীরিক কারণ ও মাদক বাদ দিন; মনোরোগ বিশেষজ্ঞ।||1281|
bipolar|Bipolar disorder|বাইপোলার ডিসঅর্ডার|1|mania3 insomnia2 lowmood2 behav2 mania3 selfharm1||>13|TSH; মনোরোগ বিশেষজ্ঞ।||1283|
vita|Vitamin A deficiency|ভিটামিন A ঘাটতি|1|nightblind3 dryeye2 dryskin1 nightblind3||<40|চোখ পরীক্ষা; vitamin A দিন।||1247|
gynae|Fibroid, endometriosis or hormonal bleeding|ফাইব্রয়েড / এন্ডোমেট্রিওসিস|4|menorr3 dysmen3 lowabd2 pmb2 abdmass1 infert2 pallor2 backpain2 dysmen3 pmb3|hb-2 mcv-1 fer-2|F>11<50|Pelvic USG, pregnancy test, CBC।|||
cervca|Cervical or endometrial cancer|জরায়ুর ক্যান্সার|3|pmb3 discharge2 wtloss1 lowabd1 backpain1 pmb3|hb-2 cr+1|F>35|Speculum পরীক্ষা, VIA/Pap, biopsy।|!||
breastca|Breast cancer|স্তন ক্যান্সার|2|breastl3 nodes2 wtloss1 bonepain1 breastl3|alp+1|f>25|Triple assessment: পরীক্ষা, imaging, biopsy।|!|183|
hydro|Hydrocele or hernia|হাইড্রোসিল / হার্নিয়া|3|scrswell3 testis2 scrswell3||M|Transillumination, USG; হঠাৎ Pain (ব্যথা) হলে জরুরি।|||
venous|Chronic venous insufficiency / varicose veins|পায়ের শিরার রোগ|3|legulc3 oedema2 pigment1 eveswell3 legulc3||>30|Duplex; compression (আগে ABPI)।||1105|
salicy|Salicylate (aspirin) poisoning|অ্যাসপিরিনের বিষক্রিয়া|1|poison3 tinnitus3 nausea2 sweat2 dyspnoea2 confusion1 deaf1|hco3-2 k-1 inr+1||Salicylate মাত্রা, ABG, K, glucose।|!|263|
nsaidp|NSAID poisoning|ব্যথানাশক ওষুধের বিষক্রিয়া|1|poison3 nsaid2 epigpain2 nausea2 seizure1|cr+1||কিডনি পরীক্ষা, ECG, পর্যবেক্ষণ।||264|
tcap|Tricyclic antidepressant poisoning|ট্রাইসাইক্লিক ওষুধের বিষক্রিয়া|1|poison3 bigpup3 drymouth2 confusion2 seizure2 palpit2 lowbp1 suddret1|hco3-1||জরুরি ECG (QRS), ABG।|!|264|
lithp|Lithium toxicity|লিথিয়ামের বিষক্রিয়া|0|drughx2 tremor3 diarrhoea2 nausea2 unsteady2 confusion2 seizure1 polyuria1|cr+2 na+1|>12|লিথিয়াম মাত্রা, কিডনি, Na।|!|265|
ccbp|Beta-blocker or calcium channel blocker poisoning|প্রেশারের ওষুধের বিষক্রিয়া|1|poison3 lowbp3 dizzy2 syncope2 confusion1|glu+1||ECG, glucose, ICU।|!|265|
digox|Digoxin or oleander poisoning|ডিগক্সিন বা করবী ফলের বিষক্রিয়া|1|poison2 drughx1 nausea3 palpit2 dizzy2 vision1 confusion1 diarrhoea1 headache1 plant2|k+2 cr+1||ECG, K, digoxin মাত্রা।|!|265|
ironp|Iron poisoning|আয়রন বড়ির বিষক্রিয়া|1|poison3 nausea2 melaena2 diarrhoea2 abdpain2 confusion1 haemat1 seizure1 lowbp1|wbc+1 glu+2 hco3-2 alt+1||৪ ঘণ্টায় serum iron, পেটের এক্স-রে।|!|266|
benzop|Benzodiazepine (sleeping pill) poisoning|ঘুমের ওষুধের বিষক্রিয়া|2|poison3 confusion3 slurred2 unsteady2|||শ্বাস ও জ্ঞানের মাত্রা পর্যবেক্ষণ।|!|267|
opioidp|Opioid poisoning|হেরোইন / আফিমজাতীয় ওষুধের বিষক্রিয়া|1|drugabuse3 smallpup3 confusion3 cyanosis2 poison1|ck+1||শ্বাসের হার; naloxone, SpO₂।|!|267|
stimul|Cocaine or amphetamine (yaba) toxicity|ইয়াবা / কোকেনের বিষক্রিয়া|2|drugabuse3 anxiety2 palpit2 bigpup2 chestpain2 hightbp2 halluc2 sweat2 seizure1 insomnia1|ck+2 na-1 cr+1|>12|ECG, CK, তাপমাত্রা, Na।|!|268|
cannab|Cannabis effects or hyperemesis|গাঁজাজনিত সমস্যা|1|drugabuse3 cyclvom3 palpit1 halluc2 anxiety1 behav1||>12|ইতিহাস; ব্যবহার বন্ধ।||268|
volat|Volatile substance (solvent, glue) abuse|আঠা / সলভেন্টের নেশা|0|drugabuse3 dizzy2 headache2 slurred2 palpit1 halluc1 confusion1 seizure1|k-1|>8|ECG, K, SpO₂।|!|269|
opidn|Organophosphate-induced delayed polyneuropathy|কীটনাশকের ২-৩ সপ্তাহ পর স্নায়ু দুর্বলতা|0|poison2 legweak3 numb3 cramps2 footdrop2 armweak1||>12|NCS, ফিজিওথেরাপি।||271|
imsyn|Intermediate syndrome after organophosphate|কীটনাশকের ১-৪ দিন পর ঘাড়-শ্বাসের দুর্বলতা|1|poison3 proxweak3 dyspnoea2 diplopia1 dysphag2 armweak1||>12|শ্বাসক্ষমতা মাপা, ICU।|!|271|
paraq|Paraquat poisoning|প্যারাকোয়াট (আগাছানাশক) বিষক্রিয়া|1|poison3 mouthburn3 mouthulcer2 dyspnoea2 oliguria2 nausea2|cr+2 alt+1||প্রস্রাবে paraquat; অতিরিক্ত অক্সিজেন এড়ানো।|!|271|
methan|Methanol or ethylene glycol poisoning|মিথানল (ভেজাল মদ) বিষক্রিয়া|1|alcohol2 poison2 vision3 suddvis2 nausea2 headache2 confusion2 dyspnoea1 unsteady1 slurred1 photophob1 seizure1|hco3-3 cr+2 ca-1||ABG, anion ও osmolar gap।|!|272|
corros|Corrosive ingestion|এসিড / ক্ষার (হারপিক) পান|2|mouthburn3 poison3 saliva2 dysphag2 chestpain1 epigpain2 haemat1 stridor1|wbc+1||খাড়া বুকের এক্স-রে, endoscopy; Vomiting (বমি) করানো নিষেধ।|!|272|
alphos|Aluminium or zinc phosphide poisoning|ইঁদুর মারা / গ্যাস ট্যাবলেটের বিষক্রিয়া|1|poison3 nausea3 abdpain2 lowbp2 dyspnoea2 palpit1 confusion1 cough1 seizure1|hco3-3 glu-1 alt+1 cr+1 wbc-1|>10|ABG, ECG, glucose, ICU।|!|273|
copper|Copper sulphate poisoning|তুঁতের বিষক্রিয়া|0|poison3 nausea3 haemat1 jaundice2 darkurine2 oliguria2 diarrhoea1 abdpain1 seizure1|bil+2 ldh+2 hb-1 cr+2||Hb, haemolysis, কিডনি।|!|273|
fluor|Fluorosis|ফ্লোরোসিস|0|backpain2 inflback1 toothgum1 curve2 bonepain2 exdysp1 nausea1 abdpain1|||পানির ফ্লোরাইড, হাড়ের এক্স-রে।||273|
fishpo|Seafood (scombroid, ciguatera, shellfish) poisoning|সামুদ্রিক মাছের বিষক্রিয়া|1|puffer3 flushing3 headache1 wheal2 nausea2 diarrhoea2 numb2 palpit1 itch2 abdpain2 wheeze1 lowbp1 sweat1|||খাবারের ইতিহাস; উপসর্গ অনুযায়ী।||274|
tetrod|Tetrodotoxin (puffer fish) poisoning|পটকা মাছের বিষক্রিয়া|1|puffer3 numb3 legweak2 ascweak2 saliva1 slurred1 dyspnoea2 nausea1 sweat1 headache1 unsteady1|k-1||শ্বাস পর্যবেক্ষণ, ICU।|!|275|
mushp|Mushroom poisoning|মাশরুমের বিষক্রিয়া|0|mushr3 nausea2 diarrhoea2 jaundice2 confusion1 halluc1|alt+2 inr+2 cr+1||LFT, INR, কিডনি বারবার।|!|275|
scorp|Scorpion sting|বিচ্ছুর কামড়|1|sting3 sweat2 saliva2 palpit2 dyspnoea1 hightbp1|glu+1 trop+1||ECG, রক্তচাপ; prazosin/antivenom।|!|287|
beest|Bee, wasp or ant sting|মৌমাছি / বোলতার হুল|2|sting3 wheal2 dyspnoea1 facepuff2 lowbp1|ck+1 cr+1||Anaphylaxis আছে কি না।|!|288|
marine|Marine animal sting (jellyfish, stingray, sea snake)|সামুদ্রিক প্রাণীর আঘাত|0|sting3 myalgia2 cellul1 nausea1 darkurine1|ck+2||গরম পানি, CK; গভীর ক্ষত দেখা।||288|
hypoth|Hypothermia|শরীর অতিরিক্ত ঠান্ডা (হাইপোথার্মিয়া)|1|coldexp3 confusion3 cold2 slurred1 lowbp1 unsteady1|glu+1 amy+1||Core তাপমাত্রা, ECG, TSH, glucose।|!|291|
frostb|Frostbite or non-freezing cold injury|ঠান্ডায় আঙুল জমে ক্ষত|0|coldexp3 gangr2 numb2 raynaud1 vesicle1|||ধীরে গরম করা, vascular মত।||291|
altsick|Acute mountain sickness or high altitude cerebral oedema|উচ্চতাজনিত অসুস্থতা (AMS / HACE)|1|altitude3 headache3 nausea2 insomnia1 dizzy1 unsteady2 confusion2 fatigue2 anorexia2|||নিচে নামা, অক্সিজেন।|!|295|
hape|High altitude pulmonary oedema|উচ্চতাজনিত ফুসফুসে পানি|0|altitude3 exdysp2 cough2 sputum1 cyanosis2 dyspnoea2 haemopt1 orthop1 fever1 fatigue2||>8|নিচে নামা, অক্সিজেন, এক্স-রে।|!|295|
drownx|Drowning|পানিতে ডোবা|2|drown3 dyspnoea2 cough2 confusion1 cyanosis2|hco3-1||SpO₂, ABG, বুকের এক্স-রে।|!|296|
decomp|Decompression illness|ডাইভিং-পরবর্তী রোগ|0|diving3 jointpain2 numb2 headache1 legweak2 dizzy1||>14|১০০% অক্সিজেন, recompression।|!|296|
necfas|Necrotising fasciitis|নেক্রোটাইজিং ফ্যাসাইটিস|1|deepwound3 cellul3 fever2 lowbp2 diabhx1 confusion1|wbc+2 infl+3 na-1 cr+1 ck+1||জরুরি সার্জারি, blood culture।|!|307|
gasgan|Gas gangrene|গ্যাস গ্যাংগ্রিন|0|deepwound3 fever1 lowbp2 immob1 palpit1|ck+2 wbc+2||এক্স-রেতে গ্যাস, জরুরি সার্জারি।|!|308|
phiv|Primary HIV infection|নতুন HIV সংক্রমণ|1|fever2 rash2 sorethr2 nodes2 sexrisk3 mouthulcer1 myalgia1 drugabuse1|hiv+3 lym-1 plt-1 alt+1||HIV Ag/Ab, প্রয়োজনে RNA।||323|
kaposi|Kaposi sarcoma|ক্যাপোসি সারকোমা|0|immsup3 nodule3 pigment2 oedema1 haemopt1 skinulcer1|hiv+3|>15|Biopsy, HIV পরীক্ষা।||326|
bacang|Bacillary angiomatosis|ব্যাসিলারি অ্যাঞ্জিওমাটোসিস|0|immsup3 nodule3 fever2 skinulcer1 nodes1 liverbig1 spleen1|hiv+3 alp+1|>12|Biopsy; Bartonella।||326|
ppe|Papular pruritic eruption of HIV|HIV-এর চুলকানি দানা|0|immsup3 rash2 itch3|hiv+3 eos+2|>10|HIV, CD4।||326|
iris|Immune reconstitution inflammatory syndrome|HIV চিকিৎসার পর হঠাৎ অবনতি (IRIS)|0|immsup3 drughx3 fever2 nodes2 dyspnoea1 headache1|hiv+3 infl+2|>10|লুকানো TB/cryptococcus খোঁজা।|!|334|
mac|Disseminated Mycobacterium avium complex|MAC সংক্রমণ|0|immsup3 feverlong3 wtloss2 nsweat2 diarlong2 spleen1 nodes1|hiv+3 hb-2 alp+2|>10|AFB blood culture, CD4।||332|
cryptom|Cryptococcal meningitis / cryptococcosis|ক্রিপ্টোকক্কাল মেনিনজাইটিস|0|immsup3 headache3 fever2 confusion2 neckstiff1 vision1 nausea1 nodule1|hiv+3 lym-1|>10|CrAg, LP (চাপসহ)।|!|400|
exsub|Exanthem subitum (roseola, HHV-6/7)|রোজিওলা|2|fever3 rash3 seizure1||<5|সাধারণত নিজে সারে।||337|
enterex|Enteroviral exanthem|এন্টারোভাইরাসের দানা|1|fever2 rash3 sorethr1 headache1 diarrhoea1|wbc-1|<30|সাধারণত নিজে সারে।||339|
hfmd|Hand, foot and mouth disease|হ্যান্ড-ফুট-মাউথ রোগ|3|handfoot3 vesicle2 mouthulcer2 fever1 anorexia1||<30|দেখে নির্ণয়; পানি খাওয়ানো।||347|
herpang|Herpangina|হার্পাঞ্জাইনা|1|sorethr3 mouthulcer2 fever3 headache1 dysphag1 saliva1||<20|গলার ভেতর দেখা।||347|
mpox|Mpox|এমপক্স|0|vesicle3 fever2 nodes3 genulcer2 boil2 headache1 sexrisk1 sorethr1 mouthulcer1|||Lesion PCR, আলাদা রাখা।|!|347|
cowpox|Cowpox / orf|গরু-ছাগলের পক্স|0|vesicle2 animal3 nodes1 eschar1 fever2|||দেখে বা PCR।||348|
noro|Norovirus or rotavirus gastroenteritis|নোরো / রোটাভাইরাস ডায়রিয়া|3|nausea3 diarrhoea3 samemeal2 abdpain1 fever1 ricewater1|k-1 cr+1||Dehydration (পানিশূন্যতা) মাপা, ORS।||348|
rsv|Respiratory syncytial virus infection|RSV সংক্রমণ|1|cough2 wheeze3 runny2 fever1 dyspnoea2 earpain1||<5|SpO₂, RSV PCR।||348|
lcovid|Long COVID|দীর্ঘ কোভিড|1|fatigue3 exdysp2 memory2 smell2 insomnia2 palpit2 myalgia1 cough1 dizzy2 headache2 lowmood1 jointpain1||>10|অন্য কারণ বাদ দেওয়া, SpO₂, ECG।||351|
tbe|Tick-borne encephalitis|টিক-বাহিত এনসেফালাইটিস|0|tick3 fever2 headache2 confusion2 neckstiff1 myalgia1|||IgM, CSF।|!|352|
pml|Progressive multifocal leucoencephalopathy (JC virus)|PML (জেসি ভাইরাস)|0|immsup3 weakside2 vision2 memory2 unsteady2 slurred1|hiv+2 lym-1|>15|MRI, CSF JC PCR।||1222|
htlv|HTLV-1 infection (leukaemia / myelopathy)|HTLV-1 ভাইরাসের সংক্রমণ|0|legweak3 incont2 nodes2 rash1 numb1 libido1|lym+2 ca+2|>25|HTLV-1 serology, film।||353|
tss|Toxic shock syndrome (staphylococcal / streptococcal)|টক্সিক শক সিনড্রোম|1|fever3 redall3 lowbp3 peel2 diarrhoea1 confusion1 myalgia1 sorethr1 headache1 nausea1|plt-2 cr+2 ck+1 alt+1 neut+2 ca-1||জরুরি culture, উৎস দূর, clindamycin।|!|354|
scarlet|Streptococcal scarlet fever|স্কারলেট ফিভার|1|sorethr3 fever2 redall2 rash2 redtongue3 peel1|neut+2 infl+1|<20|Throat swab, ASO।||355|
tropulc|Tropical ulcer|ট্রপিক্যাল আলসার|1|skinulcer3 footulc1 eschar1|||Swab; পরিষ্কার ও antibiotic।||356|
buruli|Buruli ulcer|বুরুলি আলসার|0|skinulcer3 nodule2|||PCR / ZN stain।||356|
relaps|Louse- or tick-borne relapsing fever|রিল্যাপসিং ফিভার|0|attackfev3 fever3 lice2 jaundice1 petechiae1 spleen2 headache2 myalgia2 redeye2 liverbig1 epistaxis1|plt-2 alt+2||Fever (জ্বর)-এর সময় blood film।|!|359|
plague|Plague|প্লেগ|0|nodes3 fever3 chills2 haemopt1 lowbp1 confusion1 headache2|wbc+2||Aspirate/culture; জরুরি antibiotic।|!|360|
lister|Listeriosis|লিস্টেরিওসিস|0|fever2 immsup2 headache2 neckstiff2 myalgia1 unsteady1|mono+1 wbc+1||Blood ও CSF culture।|!|361|
tular|Tularaemia|টুলারেমিয়া|0|skinulcer2 nodes3 fever2 tick2 animal2|||Serology।||362|
nocard|Nocardiosis or actinomycosis|নোকার্ডিয়া / অ্যাকটিনোমাইকোসিস|0|immsup2 coughlong2 fever1 nodule2 headache1 wtloss1 sputum1 skinulcer1 seizure1|wbc+1|>15|দীর্ঘ culture, biopsy।||363|
fpois|Toxin food poisoning (Staph. aureus, B. cereus, C. perfringens)|খাবারের টক্সিনজনিত ফুড পয়জনিং|3|samemeal3 nausea3 abdpain2 diarrhoea2|neut+1 k-1||কয়েক ঘণ্টায় শুরু; ORS।||363|
campy|Campylobacter or Salmonella enterocolitis|ক্যাম্পাইলোব্যাক্টর / সালমোনেলা ডায়রিয়া|2|diarrhoea3 blooddiar2 fever2 abdpain2 samemeal1|infl+2 wbc+1||Stool culture।||363|
ehec|Enterohaemorrhagic E. coli infection|EHEC (রক্ত ডায়রিয়া, HUS ঝুঁকি)|1|blooddiar3 abdpain3 rawfood1 oliguria2 pallor1|plt-2 hb-1 cr+2 ldh+1||CBC, film, কিডনি; antibiotic এড়ানো।|!|364|
cdiff|Clostridioides difficile infection|সি. ডিফিসিল ডায়রিয়া|1|antibio3 diarrhoea3 hospital2 abdpain2 fever1 blooddiar1|wbc+3 alb-1 cr+1||Stool toxin; antibiotic বন্ধ।|!|365|
yersin|Yersiniosis|ইয়ারসিনিয়া সংক্রমণ|0|rlqpain3 diarrhoea2 fever2 enodosum1 jointpain1|infl+2||Stool culture।||366|
inhanth|Inhalational anthrax|ফুসফুসের অ্যানথ্রাক্স|0|animal3 fever2 dyspnoea3 cough1 lowbp1 headache1|wbc+1||এক্স-রে (mediastinum চওড়া), culture।|!|368|
leprrx|Leprosy reaction|কুষ্ঠের রিঅ্যাকশন|1|patchnumb3 nodule2 enodosum2 fever1 numb2 cellul1 redeye1 jointpain1|wbc+1|>10|স্নায়ুর কাজ দেখা, দ্রুত steroid।|!|369|
endtyph|Endemic (murine) typhus|ইঁদুর-মাছির টাইফাস|1|fever3 headache3 rash2 myalgia2|plt-1 alt+2 na-1 wbc-1||Serology; doxycycline।||372|
trach|Trachoma|ট্রাকোমা|0|watery3 redeye2 gradvis2 eyepain1|||পাতা উল্টে দেখা।||373|
babes|Babesiosis|ব্যাবেসিওসিস|0|tick3 fever3 darkurine1 fatigue2 jaundice1|hb-2 plt-2 ldh+2 bil+1||Blood film।||378|
contox|Congenital toxoplasmosis|জন্মগত টক্সোপ্লাজমোসিস|0|birth3 vision2 seizure2 jaundice1||<15|Serology, চোখ, মাথার ইমেজিং।||380|
cutlei|Cutaneous or mucosal leishmaniasis|চামড়ার লেশম্যানিয়াসিস|0|skinulcer3 nodule2 epistaxis1|||Smear/biopsy।||384|
crypsp|Cryptosporidiosis, cyclosporiasis or cystoisosporiasis|ক্রিপ্টোস্পোরিডিয়াম / সাইক্লোস্পোরা|1|diarrhoea2 diarlong3 immsup3 abdpain2 wtloss1 ricewater2|hiv+2 k-1||Stool modified ZN, HIV।||387|
trichu|Whipworm (Trichuris trichiura) infection|হুইপওয়ার্ম কৃমি|2|worms2 blooddiar1 diarlong2 pallor1 tenesm1 sleepfly1|hb-1 eos+1|<20|Stool R/E।||389|
loias|Loiasis or dirofilariasis|লোয়াসিস|0|movswell3 redeye1 itch1 wheal1|eos+3||দিনে blood film।||391|
oncho|Onchocerciasis (river blindness)|রিভার ব্লাইন্ডনেস|0|itch3 nodule2 gradvis2 hypopat1 pigment1 wheal1 rash2|eos+2||Skin snip।||391|
guinea|Dracunculiasis (Guinea worm)|গিনি ওয়ার্ম|0|worms1 skinulcer2 vesicle2 cellul1|eos+1||দেখে।||392|
anisak|Anisakiasis|অ্যানিসাকিয়াসিস|0|rawfood3 epigpain3 nausea2 diarrhoea1 abdpain2|eos+1|>12|Endoscopy।||392|
clm|Cutaneous larva migrans|ক্রিপিং ইরাপশন|1|creep3 itch2|eos+1||দেখে; ivermectin/albendazole।||393|
angios|Eosinophilic meningitis (Angiostrongylus)|ইওসিনোফিলিক মেনিনজাইটিস|0|rawfood3 headache3 neckstiff2 numb1 nausea1|eos+3||CSF eosinophil।|!|393|
gnath|Gnathostomiasis|ন্যাথোস্টোমিয়াসিস|0|rawfood3 movswell3 creep1 itch2 cough1 vision1|eos+3||Serology।||393|
lfluke|Liver fluke infection (Fasciola, Clonorchis)|লিভার ফ্লুক|0|rawfood2 ruqpain3 fever2 liverbig2 jaundice1|eos+3 alp+2||Stool ova, serology, USG।||395|
tapew|Tapeworm infection (Taenia)|ফিতা কৃমি|1|worms3 rawfood2 abdpain1|eos+1||Stool ova/segment।||396|
tungi|Tungiasis or myiasis|চামড়ায় পোকা (টাঙ্গা, মায়াসিস)|0|nodule2 itch1 footulc1 boil2|||দেখে, পোকা বের করা।||398|
chromo|Chromoblastomycosis or phaeohyphomycosis|ক্রোমোব্লাস্টোমাইকোসিস|0|wart3 nodule2 footulc1||>15|Biopsy / KOH।||399|
sporo|Sporotrichosis|স্পোরোট্রাইকোসিস|0|nodule3 skinulcer3 nodes1|||Culture।||399|
syscand|Systemic candidiasis or fusariosis|রক্তে ক্যান্ডিডা সংক্রমণ|0|immsup2 hospital3 feverlong2 antibio2 chemo2 ruqpain1|neut-2 alp+1||Blood culture, চোখ পরীক্ষা।|!|399|
talaro|Talaromycosis|ট্যালারোমাইকোসিস|0|immsup3 feverlong2 umbil2 wtloss2 nodes2 spleen1|hiv+3 hb-1||Culture / biopsy।|!|401|
coccid|Coccidioidomycosis, blastomycosis or paracoccidioidomycosis|বিদেশি ফুসফুসের ছত্রাক (কক্সিডিওইডস প্রভৃতি)|0|coughlong2 fever2 jointpain1 enodosum1 nodule1 wtloss1 dyspnoea1|eos+1||ভ্রমণের ইতিহাস, serology।||402|
ngu|Non-gonococcal urethritis (Mycoplasma genitalium)|নন-গনোকক্কাল ইউরেথ্রাইটিস|2|discharge3 dysuria2 sexrisk3||M>13<65|NAAT।||416|
chanc|Chancroid or lymphogranuloma venereum|শ্যাংক্রয়েড / LGV|0|genulcer3 nodes3 sexrisk3 analpain1||>13|PCR; syphilis ও HIV পরীক্ষা।||417|
gwart|Anogenital warts (human papillomavirus)|যৌনাঙ্গের আঁচিল|2|wart3 sexrisk3||>13|দেখে; অন্য STI পরীক্ষা।||418|
mollus|Molluscum contagiosum|মোলাস্কাম|2|umbil3|hiv+1||দেখে।||419|
proct|Infective proctitis|মলাশয়ের যৌন সংক্রমণ|0|analpain3 sexrisk3 tenesm3 discharge1 rectbleed1 diarrhoea1||>13|Proctoscopy, NAAT।||411|
consyph|Congenital syphilis|জন্মগত সিফিলিস|0|birth3 rash2 runny2 deaf1 spleen1|alt+1 plt-1|<15|মা-শিশুর serology।|!|414|
hiout|High-output heart failure|হাই-আউটপুট হার্ট ফেইলিউর|0|exdysp3 oedema2 palpit2 pallor1|hb-2 tsh-1 bnp+2|>10|Hb, TSH, thiamine, echo।||440|
ectop|Ectopic (extra) beats|অতিরিক্ত হৃদস্পন্দন (ectopic)|3|palpit3 irregpul2 missbeat3|k-1 mg-1|>12|ECG, Holter।||453|
flutter|Atrial flutter|অ্যাট্রিয়াল ফ্লাটার|1|palpit3 exdysp2 dizzy1 syncope1|tsh-1|>35|ECG।||449|
longqt|Long QT syndrome or torsades de pointes|লং QT / টরসাডেস|1|syncope3 syncex1 famsud3 drughx2 palpit1 seizure1|k-2 mg-2 ca-2|<60|ECG (QTc), K, Mg, Ca।|!|454|
cspasm|Coronary artery spasm or microvascular angina|করোনারি স্পাজম / মাইক্রোভাসকুলার এনজাইনা|1|chestpain3 smoker1 exchest1 drugabuse1|trop+1|>25|Pain (ব্যথা)-র সময় ECG, CT angiogram।||463|
dressl|Dressler syndrome|ড্রেসলার সিনড্রোম|0|recmi3 posichest3 pleurit2 fever2|infl+2|>35|ECG, echo।||471|
mimech|Mechanical complication of myocardial infarction (septal or papillary rupture)|হার্ট অ্যাটাকের পর ভেতরে ফেটে যাওয়া|0|recmi3 murmur3 lowbp3 suddysp3|bnp+1|>40|জরুরি echo।|!|471|
athero|Atheroembolism or cholesterol emboli|কোলেস্টেরল এম্বোলাই|0|gangr3 livedo3 raynaud1 smoker1 oliguria1 haematuria1|cr+2 eos+2|>50|কিডনি, eosinophil, angiography ইতিহাস।||624|
subcl|Subclavian steal|সাবক্ল্যাভিয়ান স্টিল|0|armuse3 dizzy2 syncope1 vision1||>45|দুই হাতের BP, duplex।||478|
raynp|Primary Raynaud syndrome|প্রাইমারি রেনো|2|raynaud3 coldexp1||f>10<35|ANA, nailfold; স্বাভাবিক হলে আশ্বাস।||479|
aortit|Aortitis or cardiovascular syphilis|অ্যাওর্টাইটিস|0|chestpain2 murmur2 feverlong1 claudic1|infl+2|>40|CT/MR angiogram, syphilis serology।||481|
coarct|Coarctation of the aorta|কোয়ার্কটেশন|0|hightbp3 headache1 claudic1 murmur2 epistaxis1||<40|হাত-পায়ের BP, echo, MRI।||481|
malhtn|Accelerated (malignant) hypertension|ম্যালিগন্যান্ট হাইপারটেনশন|1|hightbp3 headache2 vision3 confusion2 seizure1 dyspnoea1|cr+2 ldh+1 k-1|>18|Fundus, প্রস্রাব, কিডনি; আজই চিকিৎসা।|!|486|
mvp|Mitral valve prolapse|মাইট্রাল ভালভ প্রোল্যাপ্স|1|palpit2 murmur3 chestpain1||<50|Echo।||491|
tricus|Tricuspid or pulmonary valve disease|ট্রাইকাসপিড / পালমোনারি ভালভের রোগ|0|jvp3 ascites2 oedema2 murmur3 liverbig2 drugabuse1||>10|Echo।||497|
eisen|Eisenmenger syndrome|আইসেনমেঙ্গার|0|cyanosis3 clubbing3 exdysp2 birth2 syncex1|hb+3|<50|Echo, SpO₂।||504|
asd|Atrial or ventricular septal defect, persistent ductus arteriosus|হার্টে ছিদ্র (ASD / VSD / PDA)|1|birth3 murmur3 exdysp2 recinf2 sleepfly2 palpit1||<40|Echo।||506|
fallot|Tetralogy of Fallot|টেট্রালজি অব ফ্যালট|0|birth3 cyanosis3 clubbing2 murmur2 sleepfly1 syncope1|hb+2|<20|Echo।||508|
arvc|Arrhythmogenic ventricular cardiomyopathy|অ্যারিদমোজেনিক কার্ডিওমায়োপ্যাথি|0|syncex3 famsud3 palpit2||<50|ECG, echo, MRI।|!|511|
hocm|Hypertrophic cardiomyopathy|হাইপারট্রফিক কার্ডিওমায়োপ্যাথি|1|syncex3 famsud3 exchest2 murmur2 exdysp2 palpit1||<60|ECG, echo; খেলা বন্ধ।|!|511|
restcm|Restrictive cardiomyopathy|রেস্ট্রিক্টিভ কার্ডিওমায়োপ্যাথি|0|jvp3 oedema2 ascites2 exdysp2 palpit1|bnp+2 alb-1|>10|Echo, amyloid খোঁজা।||511|
takots|Takotsubo cardiomyopathy|টাকোৎসুবো (মানসিক আঘাতে হার্ট)|0|stressev3 chestpain3 dyspnoea2|trop+2|f>45|ECG, echo, angiogram।|!|512|
myxoma|Atrial myxoma|হার্টের টিউমার (myxoma)|0|fever1 exdysp2 wtloss1 murmur2 syncope2 weakside1 clubbing1 palpit1 fatigue1|infl+2 hb-1|>20|Echo।||513|
hap|Hospital-acquired pneumonia|হাসপাতালে হওয়া নিউমোনিয়া|1|hospital3 fever3 cough2 sputum2 dyspnoea2 immob1|wbc+2 infl+2||এক্স-রে, sputum ও blood culture।|!|554|
asppn|Aspiration pneumonia|খাবার শ্বাসনালীতে গিয়ে নিউমোনিয়া|1|choke3 fever3 sputum2 cough2 weakside1 alcohol1 confusion1|wbc+2 infl+2||এক্স-রে, swallow পরীক্ষা।|!|555|
ntm|Non-tuberculous mycobacterial infection|নন-টিউবারকুলাস মাইকোব্যাক্টেরিয়া|1|coughlong3 haemopt1 wtloss2 sputum2 fatigue1|infl+1|>40|Culture ২ বার (GeneXpert negative AFB)।||564|
medtum|Mediastinal tumour (thymoma, teratoma, goitre)|মিডিয়াস্টিনামের টিউমার|0|chestpain1 cough2 stridor2 dysphag2 hoarse2 facepuff1 jvp1 dyspnoea2||>10|CT chest।||572|
nsip|Non-specific interstitial pneumonia|NSIP (ফুসফুসের প্রদাহ-দাগ)|0|exdysp3 cough2 raynaud1 jointpain1||f>30|HRCT, autoantibody।||576|
aeosp|Eosinophilic pneumonia|ইওসিনোফিলিক নিউমোনিয়া|0|fever2 dyspnoea3 cough2 wtloss1 nsweat1 fatigue1|eos+3 infl+2|>15|এক্স-রে, BAL।||579|
druglung|Drug- or radiation-induced lung disease|ওষুধ / রেডিয়েশনে ফুসফুসের ক্ষতি|0|drughx3 chemo3 exdysp3 cough2 fever1|eos+1|>25|ওষুধের তালিকা, HRCT।||580|
occast|Occupational asthma or byssinosis|পেশাজনিত হাঁপানি / বিসিনোসিস|2|workb3 dust3 wheeze3 cough2 dyspnoea1|eos+1|>16|কাজের দিনে ও ছুটিতে peak flow।||581|
humid|Inhalation (humidifier, metal fume) fever|হিউমিডিফায়ার / ধাতুর ধোঁয়ার জ্বর|0|dust2 fever2 dyspnoea1 workb2 cough1|wbc+1|>16|সংস্পর্শের ইতিহাস।||585|
asbest|Asbestosis, silicosis or berylliosis|অ্যাসবেস্টোসিস / সিলিকোসিস|1|dust3 exdysp3 cough2 clubbing1||>35|এক্স-রে/HRCT; TB খোঁজা।||582|
mesoth|Mesothelioma|মেসোথেলিওমা|0|dust3 chestpain2 pleurit1 exdysp2 wtloss2||>50|এক্স-রে, CT, pleural biopsy।||585|
csa|Central sleep apnoea or obesity hypoventilation|সেন্ট্রাল স্লিপ অ্যাপনিয়া|0|apnoea3 snore2 fatigue1 headache1 orthop1 lowmood1|hco3+2 hb+1|>40|Sleep study, ABG।||591|
lpalsy|Laryngeal (vocal cord) paralysis|ভোকাল কর্ডের পক্ষাঘাত|1|hoarse3 choke2 cough1 stridor1||>15|Laryngoscopy, CT neck-chest।||592|
lobst|Laryngeal or tracheal obstruction|শ্বাসনালী বন্ধ|1|stridor3 suddysp3 choke2 cyanosis2 hoarse1|||Heimlich / জরুরি airway।|!|592|
tof|Tracheo-oesophageal fistula|শ্বাসনালী-খাদ্যনালী ফিস্টুলা|0|choke3 recinf2 cough2 dysphag1 knowca2|||Contrast swallow, bronchoscopy।||593|
diaph|Diaphragm paralysis or hernia|ডায়াফ্রামের রোগ|0|orthop2 exdysp2|||এক্স-রে, fluoroscopy/USG sniff test।||594|
kypho|Thoracic kyphoscoliosis|মেরুদণ্ড বাঁকায় শ্বাসকষ্ট|1|curve3 exdysp3 backpain1|hco3+1 hb+1||Spirometry, ABG।||595|
svco|Superior vena cava obstruction|SVC বন্ধ|0|facepuff3 jvp3 dyspnoea2 knowca2 headache1 stridor1 cyanosis1||>20|CT chest, জরুরি।|!|170|
mcd|Minimal change nephropathy|মিনিমাল চেঞ্জ রোগ|1|facepuff3 swellall3 frothy3|alb-3 chol+2||২৪ ঘণ্টার প্রোটিন / uPCR; বড়দের biopsy।||613|
fsgs|Focal segmental glomerulosclerosis or membranous nephropathy|FSGS / মেমব্রেনাস নেফ্রোপ্যাথি|1|frothy3 oedema3 facepuff2 hightbp2 swellall1 clot1|alb-3 chol+2 cr+1|>15|uPCR, PLA2R, HBsAg, biopsy।||613|
alport|Alport syndrome or thin membrane disease|আলপোর্ট সিনড্রোম|0|haematuria3 deaf3 famhx3 frothy1|cr+1|<40|কান ও চোখ পরীক্ষা, gene/biopsy।||616|
mcgn|Infection-related or mesangiocapillary glomerulonephritis|সংক্রমণ-পরবর্তী গ্লোমেরুলোনেফ্রাইটিস|1|haematuria3 facepuff3 oliguria2 hightbp2 sorethr2 boil1 darkurine2|cr+2 alb-1||C3/C4, ASO, প্রস্রাব microscopy।||617|
cin|Chronic interstitial nephritis|দীর্ঘমেয়াদি ইন্টারস্টিশিয়াল নেফ্রাইটিস|1|nsaid3 polyuria2 fatigue2 drughx1 nocturia2 lowbp1|cr+3 hb-2 hco3-1 k+1|>15|প্রস্রাব, USG, ওষুধের তালিকা।||619|
papnec|Renal papillary necrosis|রেনাল প্যাপিলারি নেক্রোসিস|0|haematuria3 coliclo3 nsaid2 diabhx2 loinpain2|cr+2|>30|CT urogram।||620|
cystin|Cystinuria or other tubular defect (Bartter, Gitelman)|টিউবিউলের জন্মগত ত্রুটি|0|coliclo1 famhx2 cramps2 birth1 polyuria1 fatigue1|k-2 mg-2 hco3+2|<35|প্রস্রাবের K, Cl; stone বিশ্লেষণ।||620|
reninf|Acute renal infarction|কিডনির রক্তনালী বন্ধ|0|loinpain3 haematuria2 irregpul2 nausea1 hightbp2|ldh+3 cr+1 wbc+1|>30|CT angiogram।|!|622|
hrs|Hepatorenal syndrome|হেপাটোরেনাল সিনড্রোম|1|ascites3 oliguria3 jaundice2 alcohol1|cr+3 na-2 bil+2 alb-2|>20|Ascitic tap, প্রস্রাবের Na, USG।|!|896|
asbact|Asymptomatic bacteriuria|উপসর্গহীন প্রস্রাবে জীবাণু|1|||f>15|গর্ভাবস্থায় ও শিশুদের চিকিৎসা।||642|
mspong|Medullary sponge kidney|মেডুলারি স্পঞ্জ কিডনি|0|coliclo3 haematuria2 dysuria1||>20|CT urogram।||645|
pujo|Pelvi-ureteric junction obstruction|PUJ বন্ধ|1|loinpain3 nausea1 alcohol1 abdmass1||<40|USG, MAG3 renogram।||647|
reflux|Vesico-ureteric reflux nephropathy|রিফ্লাক্স নেফ্রোপ্যাথি|1|recinf2 dysuria2 loinpain2 hightbp2 birth1 frequency2|cr+2|<35|USG, DMSA।||647|
sinc|Stress incontinence|কাশিতে প্রস্রাব ঝরা|2|coughleak3||f>30|Pelvic floor ব্যায়াম, প্রস্রাব পরীক্ষা।||649|
urgei|Urge incontinence (overactive bladder)|ওভারঅ্যাকটিভ ব্লাডার|2|urgeleak3 frequency3||>40|প্রস্রাব পরীক্ষা, glucose, voiding diary।||649|
overfl|Overflow incontinence|প্রস্রাব জমে উপচে পড়া|1|incont3 poorflow3 suddret2|cr+2|>50|Post-void residual USG।||650|
hyperna|Hypernatraemia|সোডিয়াম বেশি|2|thirst3 confusion3 polyuria1 seizure1|na+3||পানির হিসাব, প্রস্রাব osmolality।|!|668|
metalk|Metabolic alkalosis|মেটাবলিক অ্যালকালোসিস|1|nausea2 spasm2 cramps2 numb1 confusion1|hco3+3 k-3||ABG, প্রস্রাবের Cl।||675|
respalk|Hyperventilation / respiratory alkalosis|দ্রুত শ্বাসে অ্যালকালোসিস|2|numb2 spasm3 anxiety3 dyspnoea2 dizzy2|hco3-1||SpO₂; PE, sepsis, aspirin বাদ।||675|
hypermg|Hypermagnesaemia|ম্যাগনেসিয়াম বেশি|0|fatigue2 lowbp2 confusion2 dyspnoea1|mg+3 cr+2||ECG, ম্যাগনেসিয়ামযুক্ত ওষুধ বন্ধ।|!|676|
hyperpho|Hyperphosphataemia|ফসফেট বেশি|1|itch2 spasm1|phos+3 cr+2 ca-1||কিডনি, PTH।||677|
pku|Inherited amino acid or urea cycle disorder (phenylketonuria, homocystinuria)|জন্মগত অ্যামিনো অ্যাসিড / ইউরিয়া সাইকেল রোগ|0|birth3 seizure2 behav2 confusion2 nausea1 clot1 delay2||<30|Ammonia, plasma amino acid।||685|
galac|Galactosaemia|গ্যালাক্টোসেমিয়া|0|birth3 jaundice3 nausea2 diarrhoea2 liverbig1|bil+2 alt+2 glu-1|<1|দুধ বন্ধ, প্রস্রাবে reducing sugar।|!|685|
gsd|Glycogen or lysosomal storage disease (Gaucher, Fabry, Pompe)|গ্লাইকোজেন / লাইসোসোমাল জমার রোগ|0|birth2 liverbig3 spleen3 famhx2 bonepain2 cramps1 sleepfly1 exmyo1|glu-2 plt-2 hb-1 ck+1|<30|Enzyme assay, gene।||686|
pct|Cutaneous porphyria (porphyria cutanea tarda)|চামড়ার পরফাইরিয়া|0|photosens3 vesicle3 pigment2 hirsut1 alcohol2|fer+2 alt+1 hcv+1|>25|প্রস্রাব ও plasma porphyrin।||1137|
thystorm|Thyrotoxic crisis (thyroid storm)|থাইরয়েড স্টর্ম|0|fever3 palpit3 confusion3 heat2 diarrhoea2 eyebulge1 irregpul2 neckswell1|ft4+3 tsh-3||আজই হাসপাতালে; Infection (সংক্রমণ) খোঁজা।|!|696|
myxcoma|Myxoedema coma|মিক্সিডিমা কোমা|0|confusion3 cold3 facepuff2 seizure1 coldexp1 lowbp1|tsh+3 ft4-3 na-2 glu-1|>50|TSH, FT4, cortisol, তাপমাত্রা; ICU।|!|700|
subthy|Subclinical thyroid disease|উপসর্গহীন থাইরয়েড সমস্যা|1|fatigue1 palpit1|tsh+2|>18|৩ মাস পর TSH, FT4, anti-TPO।||701|
sickeu|Non-thyroidal illness (sick euthyroid)|অসুখের কারণে থাইরয়েড রিপোর্ট বদল|1|hospital3 fever1|tsh-2 infl+2|>15|সুস্থ হলে আবার TSH।||701|
hashi|Hashimoto thyroiditis|হাশিমোটো থাইরয়েডাইটিস|2|neckswell3 fatigue2 wtgain2 cold2 constip1 dryskin1 menorr1|tsh+3 ft4-2 chol+1|f>12|Anti-TPO, TSH, FT4।||705|
ppthy|Post-partum thyroiditis|প্রসবের পর থাইরয়েডাইটিস|1|postpart3 palpit2 fatigue2 heat1 lowmood1|tsh-1 ft4+1|F>14<50|TSH, FT4, ৬ সপ্তাহ পর আবার।||705|
iodef|Iodine deficiency goitre|আয়োডিনের অভাবে গলগণ্ড|1|neckswell3|tsh+1||TSH, USG; আয়োডিনযুক্ত লবণ।||705|
toxad|Toxic adenoma or toxic multinodular goitre|বিষাক্ত থাইরয়েড গুটি|1|neckswell3 wtloss2 palpit3 heat2 irregpul2 tremor1 dysphag1 stridor1|tsh-3 ft4+2|>40|Thyroid scan, USG।||707|
thyca|Thyroid carcinoma (papillary, medullary, anaplastic)|থাইরয়েড ক্যান্সার|1|neckswell3 nodes2 hoarse2 stridor1 dysphag1 famhx1||>15|USG, FNAC; medullary হলে calcitonin।||708|
riedel|Riedel thyroiditis|রিডেল থাইরয়েডাইটিস|0|neckswell3 dysphag2 stridor2 hoarse1|tsh+1|>30|Biopsy।||708|
thres|Thyroid hormone resistance|থাইরয়েড হরমোন রেজিস্ট্যান্স|0|neckswell2 palpit1 famhx2|ft4+3 tsh+1||TSH-FT4 আবার, gene, pituitary MRI।||709|
gynaec|Gynaecomastia|গাইনেকোমাস্টিয়া|2|gynaeco3 drughx1 alcohol1 breastl3||M>10|ওষুধ, LFT, testosterone, অণ্ডকোষ।||714|
fhh|Familial hypocalciuric hypercalcaemia|বংশগত ক্যালসিয়াম বেশি (FHH)|0|famhx3|ca+2 pth+1 mg+1||২৪ ঘণ্টার প্রস্রাবে ক্যালসিয়াম।||720|
pshypo|Pseudohypoparathyroidism|সিউডো-হাইপোপ্যারাথাইরয়েডিজম|0|spasm3 sleepfly2 birth2 moonface1 seizure1|ca-3 phos+3 pth+3|<40|PTH, বৃদ্ধি দেখা, gene।||720|
ectacth|Ectopic ACTH syndrome|ক্যান্সারজনিত কুশিং|0|pigment3 proxweak3 wtloss2 hightbp2 smoker1|k-3 glu+2 hco3+2|>35|Cortisol, ACTH, CT chest।||725|
adrinc|Adrenal incidentaloma|অ্যাড্রিনালে হঠাৎ ধরা চাকা|0|hightbp1|k-1|>30|Dexamethasone test, metanephrine, CT।||728|
cah|Congenital adrenal hyperplasia|জন্মগত অ্যাড্রিনাল হাইপারপ্লাসিয়া|0|hirsut3 amenorr2 birth2 infert1 lowbp1|na-1 k+1|<35|17-OH progesterone।||730|
cranio|Craniopharyngioma|ক্র্যানিওফ্যারিঞ্জিওমা|0|bitemp3 headache2 sleepfly2 polyuria2 wtgain1 vision2|ft4-2||MRI pituitary, হরমোন।||740|
men|Multiple endocrine neoplasia|একাধিক গ্রন্থির টিউমার (MEN)|0|famhx3 coliclo1 paroxbp2 galact1 neckswell1|ca+3 pth+2 glu-1|<50|Ca, PTH, calcitonin, metanephrine, gene।||742|
aps12|Autoimmune polyendocrine syndrome|একাধিক গ্রন্থির অটোইমিউন রোগ|0|pigment2 hypopat2 fatigue2 wtloss1 famhx2|na-2 k+1 glu+1 tsh+2 ca-1|<60|Cortisol, TSH, glucose, autoantibody।||742|
t3cdm|Pancreatic (fibrocalculous) diabetes|অগ্ন্যাশয়জনিত ডায়াবেটিস|1|thirst2 polyuria2 wtloss2 epigback2 steator3 alcohol1|glu+3|<45|পেটের এক্স-রে/CT (Stone (পাথর)), faecal elastase।||762|
mody|Monogenic diabetes (MODY)|বংশগত তরুণ বয়সের ডায়াবেটিস (MODY)|0|famhx3 thirst1 polyuria1|glu+2|<30|C-peptide, GAD antibody, gene।||762|
dretin|Diabetic eye disease (retinopathy, maculopathy)|ডায়াবেটিসে চোখের রোগ|3|diabhx3 gradvis3 floaters2 suddvis1 distort2|glu+2 cr+1|>25|মণি বড় করে রেটিনা পরীক্ষা।||792|
dkd|Diabetic kidney disease|ডায়াবেটিসে কিডনির রোগ|3|diabhx3 frothy3 oedema2 hightbp2 facepuff1|glu+2 cr+2 alb-1 k+1|>25|প্রস্রাব ACR, eGFR, রেটিনা।||792|
damyo|Diabetic amyotrophy or cranial mononeuropathy|ডায়াবেটিসে উরুর স্নায়ুর রোগ|0|diabhx3 proxweak2 wasting3 wtloss1 diplopia1 hippain1 numb1 facedroop1|glu+2|>40|NCS, LS spine MRI।||795|
dauto|Diabetic autonomic neuropathy or gastroparesis|ডায়াবেটিসে স্বয়ংক্রিয় স্নায়ুর রোগ|1|diabhx3 posthypo3 satiety2 nausea1 libido2 diarlong1 incont1 abdpain1|glu+2|>25|দাঁড়িয়ে-শুয়ে BP, ECG R-R, gastric emptying।||795|
dfoot|Diabetic foot ulcer or infection|ডায়াবেটিক ফুট|3|diabhx3 footulc3 numb2 cellul2 gangr2 fever1|glu+2 infl+2 wbc+1|>30|পালস, monofilament, এক্স-রে (osteomyelitis)।|!|796|
charcot|Charcot neuroarthropathy|শার্কো পা|0|diabhx3 ankle2 onejoint2 numb2 cellul1|glu+2|>30|এক্স-রে/MRI, পায়ে ভর বন্ধ।||797|
oralca|Oral cancer|মুখের ক্যান্সার|2|mouthulcer3 smoker2 nodes2 dysphag1 trismus2 wtloss1||>35|৩ সপ্তাহের বেশি Ulcer (ঘা) হলে biopsy।|!|823|
parotb|Parotitis or salivary stone|লালাগ্রন্থির সংক্রমণ / পাথর|1|parotid3 fever2 drymouth2|amy+2 wbc+1|>5|USG, Pus (পুঁজ) culture।||823|
hiatus|Hiatus hernia|হায়াটাস হার্নিয়া|2|heartburn3 regurg2 chestpain1 epigpain1||>35|Endoscopy / barium।||824|
barrett|Barrett oesophagus|ব্যারেট ইসোফেগাস|1|heartburn3 smoker1||m>45|Endoscopy ও biopsy।||825|
strict|Benign oesophageal stricture|খাদ্যনালী সরু (peptic stricture)|1|dysphag3 heartburn2 regurg1|hb-1|>45|Endoscopy ও biopsy।||826|
gvolv|Gastric volvulus|পাকস্থলী মোচড়|0|chestpain3 nausea3 dysphag3 epigpain2 regurg1||>40|CT, জরুরি সার্জারি।|!|826|
eoe|Eosinophilic oesophagitis|ইওসিনোফিলিক ইসোফ্যাজাইটিস|0|dysphag3 regurg2 chestpain1|eos+2|<50|Endoscopy ও biopsy।||827|
oesperf|Oesophageal perforation|খাদ্যনালী ছিদ্র|0|chestpain3 nausea3 fever1 lowbp1 dyspnoea2 tearing1|wbc+1 infl+1|>20|CT (contrast), বুকের এক্স-রে।|!|829|
pouch|Pharyngeal pouch|গলার থলি|0|regurg3 dysphag3 choke2||m>60|Barium swallow (আগে endoscopy নয়)।||829|
acgast|Acute erosive gastritis|তীব্র গ্যাস্ট্রাইটিস|3|epigpain3 nausea2 nsaid3 alcohol1 haemat1 melaena1 anorexia1||>12|ওষুধ বন্ধ, PPI; Bleeding (রক্তপাত) হলে endoscopy।||830|
atrgast|Autoimmune (atrophic) gastritis or Ménétrier disease|অ্যাট্রফিক গ্যাস্ট্রাইটিস|0|fatigue2 satiety1 tongue2 numb1 swellall1|b12-3 mcv+2 hb-2 alb-1|>40|B12, parietal cell antibody, endoscopy।||830|
goo|Gastric outlet obstruction|পাকস্থলীর মুখ বন্ধ|1|nausea3 satiety3 bloat2 wtloss2 epigpain1|k-3 hco3+3 cr+1||NG tube, K, endoscopy।|!|834|
gaslym|Gastric lymphoma|পাকস্থলীর লিম্ফোমা|0|epigpain2 wtloss3 satiety2 nausea1|hb-1 ldh+1|>40|Endoscopy ও biopsy, H. pylori।||836|
dh|Dermatitis herpetiformis|ডার্মাটাইটিস হারপেটিফর্মিস|0|vesicle3 itch3 diarlong1 bloat1|hb-1|<60|Skin IF, anti-tTG।||839|
shortb|Short bowel syndrome or intestinal failure|শর্ট বাওয়েল|0|diarlong3 wtloss3 immob1 thirst1|mg-2 k-2 b12-2 alb-1 na-1||অপারেশনের ইতিহাস, পুষ্টি।||841|
ple|Protein-losing enteropathy or lymphangiectasia|অন্ত্র দিয়ে প্রোটিন ক্ষয়|0|oedema3 swellall2 diarlong2 ascites2 steator1|alb-3 glob-2 lym-2||Stool α1-antitrypsin, endoscopy; প্রস্রাবে প্রোটিন নেই।||842|
abeta|Abetalipoproteinaemia|অ্যাবিটালাইপোপ্রোটিনিমিয়া|0|steator3 unsteady2 gradvis1 birth2|chol-3 tg-2|<25|Lipid, film (acanthocyte)।||842|
meckel|Meckel diverticulum|মেকেল ডাইভার্টিকুলাম|0|melaena3 rectbleed2 rlqpain2|hb-2|<30|Meckel scan।||842|
lactose|Lactose intolerance|দুধ হজম না হওয়া|3|milk3 bloat3 diarrhoea2 abdpain2|||দুধ বন্ধ করে দেখা, breath test।||843|
sbtum|Small intestinal tumour (carcinoma, lymphoma, IPSID)|ক্ষুদ্রান্ত্রের টিউমার|0|abdpain2 wtloss3 diarlong2 melaena1 clubbing1 abdmass1|hb-2 alb-2|>35|CT enterography, capsule।||843|
polyps|Colorectal polyps or polyposis (FAP, Peutz–Jeghers, Cowden, Cronkhite–Canada)|কোলনের পলিপ|1|rectbleed3 famhx3 blooddiar1 bowelchg1|hb-1|>20|Colonoscopy।||844|
impact|Faecal impaction|শক্ত মল আটকে থাকা|2|constip3 incont2 diarrhoea1 abdpain1 tenesm2 suddret1||>60|PR পরীক্ষা।||851|
laxmis|Laxative misuse|জোলাপের অপব্যবহার|0|diarlong3 wtloss1 fatfear2 fatigue1|k-3 mg-1|>14|Stool/প্রস্রাবে laxative screen।||852|
hirsch|Hirschsprung disease or megacolon|হার্শস্প্রাং / মেগাকোলন|0|constip3 birth3 bloat3 nausea2||<25|Rectal biopsy, barium enema।||852|
ogilv|Acute colonic pseudo-obstruction (Ogilvie)|হঠাৎ কোলন ফুলে যাওয়া|0|bloat3 constip3 hospital3 immob2|k-2 mg-1|>50|পেটের এক্স-রে/CT, K, Mg।|!|852|
srus|Solitary rectal ulcer syndrome|সলিটারি রেক্টাল আলসার|0|rectbleed3 tenesm3 constip2 analpain1||>12<50|Sigmoidoscopy ও biopsy।||853|
fissure|Anal fissure|এনাল ফিশার|3|analpain3 rectbleed2 constip3 painstool3 analitch1|||দেখে; নরম মল, GTN।||853|
fistula|Anorectal abscess or fistula|মলদ্বারের ফোঁড়া / ভগন্দর|2|analpain3 fever1 boil1 incont1|wbc+1||Surgical পরীক্ষা; বারবার হলে Crohn/TB।||853|
fincont|Faecal incontinence|মল ধরে রাখতে না পারা|1|incont3 diarrhoea1||>50|PR, endoanal USG।||853|
cvs|Cyclical or functional vomiting|সাইক্লিক্যাল ভমিটিং|2|cyclvom3 abdpain1 anxiety1 throbone1 pallor1 sweat1|k-1||Endoscopy; গাঁজা ব্যবহারের ইতিহাস।||865|
iscol|Ischaemic colitis|ইস্কেমিক কোলাইটিস|1|blooddiar2 rectbleed3 lowabd3 abdpain2 irregpul1|wbc+2|>55|CT, sigmoidoscopy।|!|868|
chrmes|Chronic mesenteric ischaemia|দীর্ঘমেয়াদি অন্ত্রে রক্ত কম|0|mealpain3 wtloss3 claudic1 smoker1 diarrhoea1||>50|CT angiogram।||868|
aip|Autoimmune pancreatitis or IgG4-related disease|অটোইমিউন প্যানক্রিয়াটাইটিস / IgG4|0|jaundice3 wtloss2 parotid2 facepuff1 epigpain1|bil+2 alp+3 glob+2 eos+1 glu+1|m>45|IgG4, CT/MRCP, biopsy।||872|
endomb|Endometriosis|এন্ডোমেট্রিওসিস|2|dysmen3 lowabd2 infert2 rectbleed1 backpain2 diarrhoea1 constip1||F>12<50|USG/MRI, laparoscopy।||875|
varic|Variceal bleeding|খাদ্যনালীর শিরা ফেটে রক্তবমি|2|haemat3 melaena3 ascites2 spleen2 jaundice1 lowbp2 alcohol1|hb-3 plt-3 inr+2 alb-2|>12|জরুরি endoscopy, terlipressin, রক্ত।|!|897|
hevh|Hepatitis E or hepatitis D infection|হেপাটাইটিস ই / ডি|2|jaundice3 nausea2 anorexia2 darkurine3 fever1 fatigue2 ruqpain1|alt+3 bil+3 hev+3 inr+1 hbsag+1||Anti-HEV IgM, INR; গর্ভাবস্থায় বিপজ্জনক।||909|
alchep|Alcoholic hepatitis|অ্যালকোহলজনিত হেপাটাইটিস|1|alcohol3 jaundice3 liverbig2 fever1 ascites1 anorexia1|bil+3 alt+1 inr+2 wbc+2 mcv+2 alb-1|>20|Maddrey স্কোর, Infection (সংক্রমণ) খোঁজা।|!|914|
livben|Benign liver tumour (haemangioma, adenoma, focal nodular hyperplasia)|লিভারের নিরীহ টিউমার|1|ruqpain1 abdmass1||f>20|USG, MRI; AFP।||923|
fibrol|Fibrolamellar carcinoma|ফাইব্রোল্যামেলার ক্যান্সার|0|ruqpain2 abdmass3 wtloss2|alp+1|<40|CT/MRI, biopsy (AFP স্বাভাবিক)।||923|
a1at|Alpha-1-antitrypsin deficiency|আলফা-১ অ্যান্টিট্রিপসিনের অভাব|0|exdysp3 famhx2 jaundice1 wheeze1|alt+2 alp+1|<50|α1-AT মাত্রা।||927|
shockl|Ischaemic hepatitis (shock liver)|রক্তচাপ কমে লিভারের ক্ষতি|1|lowbp3 confusion1 hospital1 jaundice1|alt+3 ldh+3 inr+2 cr+2|>20|হার্ট ও রক্তচাপের কারণ।|!|928|
pvt|Portal vein thrombosis|পোর্টাল শিরায় রক্ত জমাট|1|abdpain2 spleen3 haemat2 ascites1 clot1|plt-2||Doppler USG, CT।||928|
hepulm|Hepatopulmonary syndrome|হেপাটোপালমোনারি সিনড্রোম|0|cyanosis3 clubbing3 exdysp3 ascites2 jaundice1|alb-2 plt-2|>20|শুয়ে-বসে SpO₂, bubble echo।||928|
sos|Sinusoidal obstruction syndrome|সাইনুসয়েডাল অবস্ট্রাকশন|0|chemo3 transpl3 ruqpain2 ascites3 liverbig2 wtgain1 jaundice2|bil+3 alt+2||Doppler USG।|!|929|
nrh|Non-cirrhotic portal hypertension (nodular regenerative hyperplasia, congenital hepatic fibrosis)|সিরোসিস ছাড়া পোর্টাল হাইপারটেনশন|0|spleen3 haemat3 drughx1|plt-3 wbc-2 hb-1|<50|Doppler, elastography, biopsy।||929|
bric|Benign recurrent or progressive familial cholestasis|বংশগত বারবার জন্ডিস|0|itch3 jaundice3 famhx2 palestool2 birth1 nausea1 wtloss1|bil+3 alp+3|<30|MRCP স্বাভাবিক, gene।||932|
chcyst|Choledochal cyst or Caroli disease|পিত্তনালীর জন্মগত সিস্ট|0|ruqpain2 jaundice2 fever2 abdmass2 birth1 itch1|bil+2 alp+3|<30|USG, MRCP।||932|
chchole|Chronic cholecystitis|দীর্ঘমেয়াদি পিত্তথলির প্রদাহ|2|ruqpain3 epigpain2 nausea1 bloat1||>18|USG।||935|
rpc|Recurrent pyogenic cholangitis|বারবার পিত্তনালীর সংক্রমণ|0|ruqpain3 fever3 jaundice3 attackfev2 chills2|alp+3 bil+2 wbc+2|>20|USG, MRCP।|!|936|
cholca|Cholangiocarcinoma or ampullary carcinoma|পিত্তনালীর / অ্যাম্পুলার ক্যান্সার|1|jaundice3 itch2 palestool2 darkurine2 wtloss2 ruqpain2|bil+3 alp+3 hb-1|>45|CT/MRCP, ERCP brush, CA19-9।|!|936|
postcc|Post-cholecystectomy syndrome or sphincter of Oddi disorder|পিত্তথলি কাটার পর ব্যথা|1|ruqpain2 epigpain2 mealpain1 bloat1 immob1 diarrhoea1|alp+1 alt+1|>20|LFT, MRCP।||937|
htr|Transfusion reaction|রক্ত দেওয়ার প্রতিক্রিয়া|1|duringtx3 fever2 chills2 loinpain2 darkurine2 wheal1 lowbp1 dyspnoea1|bil+1 ldh+1 hb-1||রক্ত বন্ধ, গ্রুপ আবার মেলানো, DAT।|!|960|
gvhd|Graft-versus-host disease|প্রতিস্থাপনের পর দাতার কোষের আক্রমণ (GVHD)|0|transpl3 rash3 diarrhoea3 jaundice2|bil+2 alp+2||Skin/অন্ত্র biopsy।|!|966|
hsph|Hereditary spherocytosis or elliptocytosis|স্ফেরোসাইটোসিস|1|jaundice3 spleen3 pallor2 famhx3 ruqpain1|hb-2 ret+3 bil+2 ldh+2|<40|Film, DAT negative, EMA।||978|
g6pd|G6PD or pyruvate kinase deficiency|G6PD স্বল্পতা|1|drughx3 darkurine3 jaundice3 pallor2 backpain1|hb-2 ret+2 bil+2 ldh+3|m|Film, G6PD (পরে আবার)।||979|
cold_ag|Cold agglutinin disease|কোল্ড অ্যাগ্লুটিনিন|0|raynaud3 pallor2 cyanosis2 darkurine1 coldexp1|hb-2 mcv+2 ret+2 ldh+2|>45|DAT (C3), গরম করা sample।||980|
pnh|Paroxysmal nocturnal haemoglobinuria|রাতে রক্তকণিকা ভাঙার রোগ (PNH)|0|darkurine3 clot3 pallor2 abdpain1|hb-2 ldh+3 plt-2 wbc-1 ret+2|<60|Flow cytometry (CD55/59)।||981|
alphat|Alpha-thalassaemia|আলফা থ্যালাসেমিয়া|1|pallor2 famhx2 spleen1|mcv-3 hb-1||HPLC স্বাভাবিক হতে পারে; gene।||984|
apml|Acute promyelocytic leukaemia|APML (রক্তপাতসহ লিউকেমিয়া)|0|pallbruise3 bleedgum3 petechiae3 epistaxis2 fever1 menorr1|plt-3 inr+3 hb-2 wbc-2||আজই film, fibrinogen, হেমাটোলজি।|!|988|
hairy|Hairy cell or prolymphocytic leukaemia|হেয়ারি সেল লিউকেমিয়া|0|spleen3 recinf3 fatigue2|hb-2 wbc-2 plt-2 mono-2|m>40|Film, flow cytometry।||993|
waldn|Waldenström macroglobulinaemia|ওয়াল্ডেনস্ট্রম|0|epistaxis3 headache2 vision2 pallor2 nodes1 spleen1 confusion1 pallbruise2|glob+3 hb-2 infl+2|>55|Electrophoresis (IgM), viscosity।||1000|
plasmc|Solitary plasmacytoma|প্লাজমাসাইটোমা|0|bonepain3 bonelump2 backpain1 dysphag1|glob+1|>45|Biopsy, electrophoresis।||1003|
lch|Histiocytosis (Langerhans cell, haemophagocytic)|হিস্টিওসাইটোসিস|0|feverlong2 rash2 bonepain2 spleen2 liverbig1 polyuria1|fer+3 plt-2 hb-2 tg+2||Ferritin, TG, fibrinogen, biopsy।|!|1003|
hht|Hereditary haemorrhagic telangiectasia|HHT (বংশগত রক্তনালীর রোগ)|0|epistaxis3 famhx3 melaena1 pallor2 haemopt1|hb-3 mcv-2||ঠোঁট-জিভে লাল দাগ দেখা; ফুসফুস/মস্তিষ্কের AVM।||1005|
plfn|Platelet function disorder|প্লাটিলেটের কাজের ত্রুটি|0|bleedgum2 pallbruise3 menorr2 epistaxis2 birth1 nsaid1|||Platelet function test (সংখ্যা স্বাভাবিক)।||1006|
factor|Rare factor deficiency (VII, X, XIII) or acquired haemophilia|বিরল ফ্যাক্টরের অভাব|0|bleedlong3 pallbruise3 birth1 haemarth1|inr+2||PT, APTT, mixing, factor।||1010|
acqbl|Acquired coagulopathy (liver disease, warfarin, vitamin K deficiency)|অর্জিত রক্তক্ষরণ প্রবণতা|2|pallbruise3 bleedgum2 drughx2 jaundice1 haematuria1 epistaxis1|inr+3 alb-1||PT/INR, LFT; vitamin K।|!|1010|
thphil|Inherited thrombophilia (factor V Leiden, protein C, S, antithrombin)|বংশগত রক্ত জমাট প্রবণতা|1|clot3 famhx3 legswell12||<45|Thrombophilia screen (তীব্র অবস্থায় নয়)।||1012|
telbow|Tennis or golfer’s elbow (epicondylitis)|টেনিস এলবো|3|elbow3||>25|দেখে; বিশ্রাম, ব্যায়াম।||1031|
dequer|Tenosynovitis (de Quervain, trigger finger)|টেনোসাইনোভাইটিস / ট্রিগার ফিঙ্গার|3|wrist3 fingbend3|glu+1|>25|দেখে; splint, injection।||1031|
trochb|Trochanteric pain or bursitis|ট্রোক্যান্টেরিক ব্যথা|2|hippain3||>35|এক্স-রে স্বাভাবিক হতে পারে।||1031|
plantf|Plantar fasciitis or Achilles tendinitis|প্লান্টার ফ্যাসাইটিস|3|heelpain3 ankle1||>25|দেখে; দুই পাশে হলে axSpA খোঁজা।||1032|
calcp|Calcific periarthritis or Milwaukee shoulder|কাঁধে ক্যালসিয়াম জমা|1|shoulder3|infl+1|>40|কাঁধের এক্স-রে।||1049|
entero|Enteropathic (bowel-related) arthritis|অন্ত্রের রোগের সাথে বাত|0|diarlong3 blooddiar2 onejoint2 jointpain2 inflback2|infl+2 hb-1|<50|Calprotectin, colonoscopy।||1064|
jia|Juvenile idiopathic arthritis|শিশুদের বাত (JIA)|2|jointpain3 jointswell2 kneepain2 morstiff2 fever1 rash1 redeye1 onejoint1 spleen1 liverbig1 eyepain1|infl+2 hb-1 plt+1|<16|ANA, চোখ পরীক্ষা (uveitis)।||1058|
ibm|Inclusion body myositis|ইনক্লুশন বডি মায়োসাইটিস|0|proxweak3 wasting3 falls2 dysphag2 armweak1|ck+2|>50|EMG, muscle biopsy।||1070|
mctd|Mixed or undifferentiated connective tissue disease|মিশ্র কানেক্টিভ টিস্যু রোগ|0|raynaud3 jointpain2 jointswell2 dactyl2 proxweak2 exdysp1 myalgia2|ana+3 infl+1 ck+1 wbc-1|f>12<60|ANA, anti-U1RNP, echo।||1070|
kawas|Kawasaki disease|কাওয়াসাকি রোগ|1|fever3 redtongue3 redeye2 rash2 nodes2 peel2|plt+3 infl+3 wbc+2 alt+1|<8|Echo; ১০ দিনের মধ্যে IVIG।|!|1072|
takay|Takayasu arteritis|টাকায়াসু আর্টারাইটিস|1|claudic2 armuse3 fever1 wtloss2 jointpain2 hightbp2 dizzy1|infl+3 hb-1|F<45|দুই হাতের BP, CT/MR angiogram।||1072|
cryog|Cryoglobulinaemic vasculitis|ক্রায়োগ্লোবুলিনেমিয়া|0|petechiae3 jointpain2 raynaud2 numb2 legulc1|hcv+3 infl+2 ra+2 cr+1|>30|Cryoglobulin, C4, HCV।||1074|
relpoly|Relapsing polychondritis|রিল্যাপসিং পলিকন্ড্রাইটিস|0|earred3 jointpain2 hoarse2 redeye2 stridor1 fever1 cough1 wheeze1 deaf1|infl+2|>30|CT airway, biopsy।||1074|
vexas|VEXAS syndrome|VEXAS সিনড্রোম|0|feverlong2 earred2 rash2 dyspnoea1 clot1|mcv+3 hb-3 infl+3 plt-1|M>50|UBA1 gene, marrow।||1075|
xlh|Hypophosphataemic rickets or tumour-induced osteomalacia|ফসফেট কমে হাড় নরম|0|bonepain3 proxweak2 fracture2 famhx1 curve1 sleepfly1 jointpain1 toothgum1|phos-3 alp+3||প্রস্রাবের ফসফেট, FGF23।||1083|
hypalp|Hypophosphatasia|হাইপোফসফাটেসিয়া|0|fracture3 toothgum2 bonepain2 birth1|alp-3|<50|ALP আবার, gene।||1084|
crps|Complex regional pain syndrome|আঘাতের পর হাত-পায়ে দীর্ঘ তীব্র ব্যথা (CRPS)|1|fracture1 immob2 wrist2 numb1 ankle1 cellul1 sweat1||>20|দেখে; দ্রুত ফিজিওথেরাপি।||1085|
scheu|Scheuermann disease or scoliosis|স্কোলিওসিস / শয়ারম্যান|1|curve3 backpain2||>8<25|মেরুদণ্ডের এক্স-রে।||1086|
fibdys|Fibrous dysplasia|ফাইব্রাস ডিসপ্লাসিয়া|0|bonepain2 fracture2 bonelump2 pigment1|alp+1|<40|এক্স-রে।||1086|
oi|Osteogenesis imperfecta|হাড় ভঙ্গুর রোগ (OI)|0|fracture3 birth3 famhx3 deaf2||<40|এক্স-রে, gene।||1086|
osteopet|Osteopetrosis, achondroplasia or other bone dysplasia|জন্মগত হাড়ের গঠনগত রোগ|0|birth3 sleepfly2 fracture1 bonepain1 deaf1 recinf1 pallor1|hb-1|<40|এক্স-রে।||1086|
osteosar|Primary bone cancer (osteosarcoma, Ewing sarcoma, chondrosarcoma)|হাড়ের ক্যান্সার|1|bonelump3 bonepain3 kneepain2 fracture1 wtloss1|alp+2 ldh+2 infl+1|>5<45|এক্স-রে, MRI, বিশেষ কেন্দ্রে biopsy।|!|1087|
compart|Compartment syndrome|কম্পার্টমেন্ট সিনড্রোম|1|calfpain3 shinex3 fracture1 numb1|ck+1||হঠাৎ হলে জরুরি fasciotomy।|!|1089|
ulnar|Ulnar nerve entrapment|আলনার নার্ভে চাপ|1|numb2 elbow2 armweak2 wasting1||>15|NCS।||1089|
dish|Diffuse idiopathic skeletal hyperostosis|মেরুদণ্ডের লিগামেন্টে হাড় জমা (DISH)|1|backpain3 neckpain1 diabhx1 inflback1||>50|মেরুদণ্ডের এক্স-রে।||1089|
dupuy|Dupuytren contracture|ডুপুইট্রেন|1|fingbend3 alcohol1 diabhx1||>45|দেখে।||1089|
pvns|Pigmented villonodular synovitis|জোড়ার পর্দার টিউমার (PVNS)|0|kneepain3 onejoint3||<50|MRI, synovial biopsy।||1090|
spondl|Spondylolysis or spondylolisthesis|কশেরুকা সরে যাওয়া|2|backpain3 sciatica2 legweak1||>8|Oblique এক্স-রে, MRI।||1090|
cno|Chronic non-bacterial osteomyelitis (SAPHO)|জীবাণু ছাড়া হাড়ের প্রদাহ (CNO)|0|bonepain3 boil2 backpain1|infl+2|<45|MRI, biopsy।||1090|
bcc|Basal cell carcinoma|ত্বকের ধীরে বাড়া ক্যান্সার (BCC)|1|skinulcer3 mole2||>45|Biopsy।||1112|
scc|Squamous cell carcinoma of skin|ত্বকের আঁশকোষের ক্যান্সার (SCC)|1|skinulcer3 sunscale2 wart1 transpl1 nodes1||>45|Biopsy।|!|1113|
actk|Actinic keratosis or Bowen disease|অ্যাক্টিনিক কেরাটোসিস|1|sunscale3 scaly2||>45|দেখে, সন্দেহে biopsy।||1114|
ctcl|Cutaneous T-cell lymphoma|চামড়ার লিম্ফোমা|0|scaly3 itch2 nodule2 redall1 nodes1|eos+1 ldh+1|>45|বারবার biopsy।||1114|
melan|Melanoma|মেলানোমা|1|mole3 nodes1 nails1||>25|পুরোটা কেটে biopsy।|!|1115|
sebk|Benign skin lump (seborrhoeic keratosis, keratoacanthoma, dermatofibroma, naevus)|চামড়ার নিরীহ গোটা|2|mole1 nodule2 wart2||>12|দেখে; বদলালে biopsy।||1117|
lipom|Lipoma|লাইপোমা|3|softlump3||>20|দেখে; বড় বা শক্ত হলে USG।||1118|
impet|Impetigo or ecthyma|ইমপেটিগো|3|crust3 skinulcer1 vesicle2||<50|দেখে, swab।||1118|
ssss|Staphylococcal scalded skin syndrome|স্ট্যাফ স্ক্যাল্ডেড স্কিন|0|peel3 redall3 fever2 vesicle2||<6|Swab, IV antibiotic।|!|1118|
furun|Folliculitis, boil or carbuncle|ফোঁড়া / কার্বাঙ্কল|3|boil3 fever1 diabhx1 immsup1|glu+1 wbc+1||Glucose, Pus (পুঁজ) culture।||1119|
erythr|Erythrasma or pitted keratolysis|এরিথ্রাজমা|1|scaly2 pigment2||>12|Wood’s light।||1120|
vwart|Viral warts|আঁচিল|3|wart3|||দেখে।||1120|
onych|Onychomycosis|নখের ছত্রাক|3|nails3||>18|নখের KOH/culture।||1122|
pvers|Pityriasis versicolor|ছুলি|3|hypopat3 scaly2||>10<55|Wood’s light / KOH।||1122|
pedic|Lice infestation (head, body, pubic)|উকুন|3|lice3 itch2|||দেখে।||1123|
rosac|Rosacea|রোজেসিয়া|1|flushing3 rashbutter2 boil1 redeye1||>30|দেখে।||1125|
sebder|Seborrhoeic eczema|সেবোরিক ডার্মাটাইটিস (খুশকি)|3|scaly3 rashbutter1 itch1|hiv+1||দেখে; তীব্র হলে HIV।||1128|
contd|Contact eczema|কন্ট্যাক্ট ডার্মাটাইটিস|3|rash2 scaly2 vesicle1 itch2 workb1|||Patch test।||1128|
gravec|Gravitational (varicose) eczema|পায়ের শিরাজনিত একজিমা|2|legulc3 scaly2 pigment2 oedema2||>45|ABPI দেখে compression।||1128|
lsimp|Lichen simplex|লাইকেন সিমপ্লেক্স|2|itch2 scaly2 pigment1 anxiety1||>15|দেখে।||1129|
pomph|Pompholyx|পম্ফোলিক্স|2|vesicle3 itch2 handfoot2||>12|দেখে; পায়ে Fungal infection (ছত্রাক) খোঁজা।||1129|
erythd|Erythroderma (acute skin failure)|এরিথ্রোডার্মা|1|redall3 scaly3 peel2 chills2 oedema1 itch2|alb-1 eos+1|>12|হাসপাতালে; তাপ, পানি, biopsy।|!|1107|
pustps|Pustular psoriasis|পাস্টুলার সোরিয়াসিস|0|boil3 redall2 fever2 scaly2|wbc+2 ca-1|>15|চর্ম বিভাগে জরুরি।|!|1130|
prosea|Pityriasis rosea|পিটিরিয়াসিস রোজিয়া|2|scaly3 ring2 rash2 itch1||>8<45|দেখে; syphilis বাদ।||1132|
eba|Autoimmune blistering disease (linear IgA, epidermolysis bullosa acquisita)|বিরল ফোসকার রোগ|0|vesicle3 itch2 mouthulcer1||>20|Skin biopsy ও IF।||1137|
albin|Albinism|অ্যালবিনিজম|0|hypopat3 birth3 vision2 photosens2 photophob1|||দেখে; রোদ এড়ানো, চোখ।||1138|
hypertr|Hypertrichosis|হাইপারট্রাইকোসিস|0|hirsut3 drughx2|||ওষুধের তালিকা।||1140|
pyodg|Pyoderma gangrenosum|পায়োডার্মা গ্যাংগ্রেনোসাম|0|skinulcer3 legulc1 blooddiar2 jointpain1 boil1|infl+2|>12|Biopsy; IBD, RA, রক্ত; কাটাছেঁড়া এড়ানো।||1141|
psore|Pressure sore|বেডসোর|3|bedsore3 immob2|alb-2 hb-1||গ্রেড, পুষ্টি, চাপ কমানো।||1142|
morph|Morphoea (localised scleroderma)|মরফিয়া|0|skintight2 pigment2 hypopat1|||Biopsy।||1142|
ganna|Granuloma annulare|গ্রানুলোমা অ্যানুলারে|1|ring3 nodule1|glu+1||দেখে; Fungal infection (ছত্রাক) বাদ।||1143|
necrob|Necrobiosis lipoidica|নেক্রোবায়োসিস|0|diabhx3 pigment2 skinulcer1|glu+2|>15|Glucose, biopsy।||1143|
nf1|Neurofibromatosis|নিউরোফাইব্রোমাটোসিস|1|nodule3 pigment3 famhx3 deaf1 curve1 hightbp1|||চোখ, BP, MRI প্রয়োজনে।||1144|
tscl|Tuberous sclerosis|টিউবেরাস স্ক্লেরোসিস|0|seizure3 hypopat2 rashbutter2 famhx2 behav1 delay2||<40|মাথার MRI, কিডনি USG।||1144|
emult|Erythema multiforme|এরিথিমা মাল্টিফর্মি|1|targetr3 mouthulcer2 drughx1||<50|HSV, Mycoplasma, ওষুধ।||1144|
acanth|Acanthosis nigricans|ঘাড়ের কালো মখমল দাগ|2|darkfold3 wtgain2|glu+2|>8|Glucose, HbA1c; দ্রুত হলে Cancer (ক্যান্সার) খোঁজা।||1145|
tga|Transient global amnesia|হঠাৎ সাময়িক স্মৃতিভ্রংশ|0|memory3 confusion1||>45|সাক্ষীর বর্ণনা; বারবার হলে EEG।||1169|
dystx|Dystonia or tic disorder|ডিস্টোনিয়া / টিক|1|dyston3 tics3 drughx1|||ওষুধের ইতিহাস; তরুণ হলে Wilson বাদ।||1173|
myocl|Myoclonus|মায়োক্লোনাস|0|jerk3 confusion1|cr+1||কিডনি, লিভার, EEG।||1173|
moh|Medication overuse headache|বেশি ব্যথানাশকে মাথাব্যথা|3|headache3 nsaid3||>15|ব্যথানাশক ধীরে বন্ধ।||1181|
statep|Status epilepticus|লাগাতার খিঁচুনি|1|seizure3 confusion3 sweat1 fever1 cyanosis1|hco3-1 ck+2 glu-1 na-1 ca-1||জরুরি: glucose, airway, lorazepam।|!|1168|
febsz|Febrile seizure|জ্বরের খিঁচুনি|2|fever3 seizure3||<6|Meningitis (মেনিনজাইটিস) বাদ দেওয়া।||1199|
pnes|Dissociative (non-epileptic) seizures|ডিসোসিয়েটিভ খিঁচুনি|1|seizure3 anxiety2 stressev2 trauma1 incont1||<60|Video-EEG।||1203|
vestn|Acute vestibular failure|ভেস্টিবুলার নিউরাইটিস|2|vertigo3 nausea3 unsteady2||>15|HINTS পরীক্ষা (stroke বাদ)।||1203|
narco|Narcolepsy|নারকোলেপ্সি|0|sleepatt3 snore1 halluc1 dreamact1||>8<50|Sleep study, MSLT।||1204|
rbd|REM sleep behaviour disorder|স্বপ্নে হাত-পা ছোঁড়া|1|dreamact3 insomnia1 restrem1||>50|Sleep study; Parkinson লক্ষণ দেখা।||1204|
adem|Acute disseminated encephalomyelitis|সংক্রমণের পর মস্তিষ্কে প্রদাহ (ADEM)|0|fever2 headache2 confusion3 seizure2 weakside2 legweak1 vision1 nausea2 nausea1 neckstiff1||<30|MRI brain, CSF।|!|1208|
nmo|Neuromyelitis optica spectrum disorder|নিউরোমায়েলাইটিস অপটিকা|0|suddvis3 eyepain2 legweak3 numb2 incont2 hiccup2||f>10|MRI spine/brain, AQP4 antibody।|!|1209|
tmyel|Transverse myelitis|ট্রান্সভার্স মায়েলাইটিস|1|legweak3 numb3 incont2 suddret2 backpain3 neckpain1||<60|জরুরি MRI spine, CSF।|!|1209|
msa|Multiple system atrophy|মস্তিষ্কের একাধিক অংশের ক্ষয় (MSA)|0|posthypo3 restrem3 unsteady2 incont2 libido1 falls2 slurred1||>45|দাঁড়িয়ে BP, MRI।||1213|
psp|Progressive supranuclear palsy or corticobasal degeneration|পারকিনসনের মতো মস্তিষ্কের ক্ষয় (PSP)|0|falls3 restrem2 memory2 dysphag2 slurred1 diplopia1||>55|চোখ উপর-নিচ নাড়ানো, MRI।||1213|
ataxia|Hereditary or acquired ataxia|অ্যাটাক্সিয়া|1|unsteady3 slurred3 famhx2 alcohol2 falls1|b12-1 tsh+1||MRI, B12, TSH, gene।||1213|
hemfs|Hemifacial spasm|হেমিফেসিয়াল স্পাজম|1|facetwit3||>40|MRI posterior fossa।||1214|
sma|Spinal muscular atrophy|বংশগত স্নায়ুক্ষয়ে পেশি দুর্বলতা (SMA)|0|proxweak3 wasting3 birth2 twitch2 famhx1|ck+1|<30|SMN1 gene।||1215|
subemp|Subdural empyema|সাবডুরাল এমপায়েমা|0|facepain2 headache3 fever3 seizure2 confusion2 earpain2 weakside2|wbc+2 infl+2||Contrast CT/MRI; LP নয়।|!|1219|
speab|Spinal epidural abscess|মেরুদণ্ডে পুঁজ|0|backpain3 fever3 legweak3 suddret2 numb1 incont1 diabhx1|infl+3 wbc+2||জরুরি MRI spine, blood culture।|!|1220|
polio|Poliomyelitis|পোলিও|0|fever2 legweak2 armweak2 wasting2 headache1 neckstiff1 myalgia1||<40|Stool virus, CSF, NCS; AFP জানানো।|!|1221|
sspe|Subacute sclerosing panencephalitis|SSPE (হামের দেরি জটিলতা)|0|jerk3 behav3 memory2 seizure1||<25|EEG, CSF measles antibody।||1222|
cjd|Creutzfeldt–Jakob disease|প্রিয়নজনিত দ্রুত স্মৃতিভ্রংশ (CJD)|0|memory3 jerk3 unsteady2 behav1 vision1||>45|MRI (DWI), EEG, RT-QuIC।||1226|
brtum|Brain tumour|মস্তিষ্কের টিউমার|1|headache3 nausea2 seizure3 weakside2 vision2 behav1 knowca2 morninghead3|||Contrast MRI।|!|1227|
acneu|Acoustic neuroma|অ্যাকুস্টিক নিউরোমা|0|deaf3 tinnitus3 unsteady2 facedroop1 vertigo1 headache1||>30|Audiometry, MRI।||1229|
vhl|Von Hippel–Lindau disease|বংশগত একাধিক অঙ্গের টিউমার (VHL)|0|famhx3 unsteady2 headache2 vision2 paroxbp1|hb+2|<50|MRI, চোখ, পেটের USG।||1230|
hydroc|Hydrocephalus|হাইড্রোসেফালাস|0|headache3 nausea2 vision2 confusion2 unsteady1|||CT/MRI।|!|1230|
nph|Normal pressure hydrocephalus|মস্তিষ্কে পানি জমা, চাপ স্বাভাবিক (NPH)|1|unsteady3 incont3 memory3 falls1||>60|CT/MRI, LP tap test।||1230|
iihx|Idiopathic intracranial hypertension|মাথার ভেতরে চাপ বেশি, কারণ অজানা (IIH)|1|headache3 vision3 wtgain2 tinnitus2 diplopia1 transvis2||f>12<50|Fundus, MRV, LP চাপ।||1231|
headx|Traumatic brain injury or subdural haematoma|মাথার আঘাত / সাবডুরাল রক্ত|3|headinj3 headache2 confusion3 nausea2 weakside1 seizure1 falls1|||CT head।|!|1231|
cerrad|Cervical radiculopathy|ঘাড়ের নার্ভে চাপ|3|neckarm3 numb2 armweak1 shoulder1 neckpain2 wasting1||>25|MRI cervical।||1232|
cermy|Cervical myelopathy|ঘাড়ের স্পাইনাল কর্ডে চাপ|1|unsteady2 legweak2 armweak2 neckpain1 numb3 incont1||>45|MRI cervical।|!|1233|
disch|Lumbar disc herniation|কোমরের ডিস্ক সরা|3|sciatica3 numb2 footdrop2 backload2 backpain2||>18|MRI; Urinary retention (প্রস্রাব আটকানো) হলে জরুরি।||1233|
cauda|Cauda equina syndrome|কডা ইকুইনা|0|sciatica2 suddret3 incont2 legweak2 numb2||>18|আজই MRI ও সার্জারি।|!|1233|
lstenos|Lumbar canal stenosis|কোমরের স্নায়ুপথ সরু|2|bendease3 sciatica1 numb1 legweak1 backpain1||>50|MRI।||1233|
syrin|Intrinsic spinal cord disease (syringomyelia, B12, tumour)|স্পাইনাল কর্ডের ভেতরের রোগ|0|armweak2 wasting2 numb3 legweak2 incont1|b12-2|>10|MRI, B12।||1235|
mmult|Multifocal (vasculitic) neuropathy|একাধিক স্নায়ুর আলাদা রোগ|0|footdrop3 armweak2 numb3 petechiae1 wtloss1|infl+2|>25|ANCA, NCS, nerve biopsy।||1236|
cmt|Hereditary neuropathy (Charcot–Marie–Tooth)|বংশগত নিউরোপ্যাথি|0|famhx3 footdrop3 wasting3 numb1||<40|NCS, gene।||1238|
cidp|Chronic inflammatory demyelinating polyneuropathy|স্নায়ুর আবরণের দীর্ঘমেয়াদি প্রদাহ (CIDP)|0|proxweak3 numb3 legweak2 armweak1||>15|NCS, CSF protein।||1238|
brachp|Brachial plexopathy|ব্রেকিয়াল প্লেক্সাসের রোগ|0|shoulder3 armweak3 wasting2 numb1|||EMG/NCS, MRI।||1238|
lems|Lambert–Eaton myasthenic syndrome|ল্যাম্বার্ট-ইটন|0|proxweak3 drymouth3 libido1 smoker2 wtloss1||>45|EMG, VGCC antibody, CT chest।||1240|
mitoch|Metabolic or mitochondrial myopathy|মাইটোকন্ড্রিয়া / মেটাবলিক মায়োপ্যাথি|0|cramps3 proxweak2 deaf2 fatigue1 darkurine1 famhx1 seizure1 ptosisx1 unsteady1|ck+2 glu+1|<45|Lactate, EMG, biopsy, gene।||1241|
chann|Muscle channelopathy or myotonia|মাসলের চ্যানেলের রোগ|0|legweak2 cramps2 fingbend1 famhx3 coldexp1 coldmyo2|k-2|<45|আক্রমণের সময় K, EMG।||1242|
acqmyo|Acquired (drug, endocrine, alcohol) myopathy|অর্জিত মায়োপ্যাথি|2|proxweak3 steroiduse2 drughx2 alcohol1 myalgia2|ck+2 k-1 tsh+1 vitd-1|>15|CK, TSH, K, ওষুধের তালিকা।||1242|
conjx|Conjunctivitis|চোখ ওঠা|4|watery3 redeye3 eyeitch1|||দেখে; Pain (ব্যথা) বা Vision loss (দৃষ্টি কমা) হলে চক্ষু বিশেষজ্ঞ।||1253|
kerat|Microbial keratitis|কর্নিয়ায় ঘা|2|eyepain3 watery2 vision2 photophob3 redeye2|||জরুরি চক্ষু: slit lamp, scraping।|!|1253|
eyech|Chemical eye injury|চোখে রাসায়নিক আঘাত|1|eyechem3 eyepain3 watery2 vision1 redeye2|||আগে প্রচুর পানি দিয়ে ধোয়া।|!|1255|
sclerit|Scleritis or episcleritis|স্ক্লেরাইটিস|1|eyepain3 redeye3 jointpain1 photophob1 vision1|infl+1|>15|চক্ষু বিশেষজ্ঞ, RA/ANCA।||1255|
catar|Cataract|ছানি|4|gradvis3 diabhx1||>45|Slit lamp।||1255|
amd|Age-related macular degeneration|বয়সজনিত ম্যাকুলার রোগ|1|gradvis3 smoker1 distort2||>55|Fundus, OCT।||1256|
rvo|Retinal vein or artery occlusion|রেটিনার রক্তনালী বন্ধ|1|suddvis3 hightbp2 irregpul1 diabhx1|hb+1|>45|আজই চক্ষু; ESR, carotid, ECG।|!|1257|
rdet|Retinal detachment|রেটিনা ছিঁড়ে সরে যাওয়া|1|floaters3 suddvis2||>15|আজই চক্ষু বিশেষজ্ঞ।|!|1258|
uveit|Anterior or posterior uveitis|ইউভাইটিস|1|eyepain3 photophob3 vision2 redeye2 inflback1 floaters1|||Slit lamp; HLA-B27, TB, syphilis।|!|1258|
arn|Acute retinal necrosis or endophthalmitis|চোখের ভেতরে সংক্রমণ|0|eyepain3 suddvis3 floaters2 redeye2 immsup1 immob1|||জরুরি চক্ষু: vitreous sample।|!|1259|
naion|Ischaemic optic neuropathy|অপটিক নার্ভে রক্ত কম|0|suddvis3 hightbp1 diabhx1 snore1||>50|ESR, CRP (GCA বাদ)।|!|1261|
optneu|Optic neuritis|অপটিক নিউরাইটিস|1|suddvis3 vision3 eyepain2||<50|MRI brain, চক্ষু।|!|1262|
poag|Primary open angle glaucoma|গ্লুকোমা (ধীর)|2|gradvis3 bitemp1 famhx1||>40|চোখের চাপ, disc, visual field।||1263|
aacg|Acute angle-closure glaucoma|হঠাৎ গ্লুকোমা|1|halo3 eyepain3 headache2 nausea2 suddvis2 redeye2||>40|এখনই চোখের চাপ মাপা।|!|1263|
orbcel|Orbital cellulitis|চোখের চারপাশে সংক্রমণ|1|eyeswell3 fever3 eyebulge2 eyepain2 diplopia2 vision1|wbc+2 infl+2||জরুরি CT orbit, IV antibiotic।|!|1264|
chmel|Eye tumour (choroidal melanoma, eyelid cancer, metastasis)|চোখের টিউমার|0|floaters1 gradvis2 eyeswell1 knowca1||>45|চক্ষু বিশেষজ্ঞ, USG।||1265|
retinob|Retinoblastoma|রেটিনোব্লাস্টোমা|0|whitepup3 redeye1 famhx2||<7|জরুরি চক্ষু।|!|1266|
autism|Autism|অটিজম|1|social3 behav2||<18|শিশু বিকাশ মূল্যায়ন, শ্রবণ পরীক্ষা।||1280|
adhd|Attention deficit/hyperactivity disorder|অমনোযোগ ও অতিচঞ্চলতা (ADHD)|1|hyperact3 behav2||<25|শিশু মনোরোগ মূল্যায়ন।||1280|
phobx|Phobic anxiety disorder|ফোবিয়া|1|phobia3 anxiety2 palpit1||>5|ইতিহাস; CBT।||1284|
ocd|Obsessive–compulsive disorder|শুচিবাই (OCD)|1|obsess3 anxiety2||>6|ইতিহাস; CBT/SSRI।||1284|
ptsd|Post-traumatic stress disorder or acute stress reaction|ভয়াবহ ঘটনার পর মানসিক চাপের রোগ (PTSD)|2|trauma3 stressev2 insomnia2 anxiety2 lowmood1||>6|ইতিহাস; আত্মহত্যার ঝুঁকি জানা।||1285|
adjust|Adjustment disorder|মানিয়ে নিতে না পারা|2|stressev3 lowmood2 anxiety2 insomnia1||>8|ইতিহাস, কাউন্সেলিং।||1285|
anornv|Anorexia nervosa|অ্যানোরেক্সিয়া নার্ভোসা|0|fatfear3 wtloss3 amenorr3 cold1|k-2 wbc-1 phos-1 glu-1|>9<40|BMI, ECG, K, phosphate।||1285|
buli|Bulimia nervosa|বুলিমিয়া|1|binge3 fatfear3 parotid1 toothgum1|k-3 hco3+2|>12<40|K, ECG।||1286|
cfs|Chronic fatigue syndrome|ক্রনিক ফ্যাটিগ|1|fatigue3 insomnia2 memory1 myalgia2 dizzy1||>12<60|রক্ত পরীক্ষা স্বাভাবিক হতে হবে।||1287|
healthax|Health anxiety or body dysmorphic disorder|রোগভীতি|1|bodyworry3 anxiety2 insomnia1||>14|ইতিহাস; বারবার পরীক্ষা এড়ানো।||1287|
submis|Substance misuse disorder|মাদকাসক্তি|2|drugabuse3 behav3 insomnia2 wtloss1 lowmood1||>12|প্রস্রাবে drug screen, HIV, HBV, HCV।||1291|
ftd|Lewy body or frontotemporal dementia|লিউই বডি / ফ্রন্টোটেম্পোরাল ডিমেনশিয়া|1|memory3 halluc3 restrem2 behav2 falls1 dreamact1||>50|ওষুধে সতর্কতা, MRI।||1296|
ppdep|Post-partum depression or psychosis|প্রসবের পর বিষণ্ণতা|1|postpart3 lowmood3 insomnia1 halluc1 behav1||F>14<50|আত্মহত্যা/শিশুর ঝুঁকি জানা।|!|1296|
sheeh|Sheehan syndrome|শিহান সিনড্রোম|1|postpart3 amenorr3 fatigue2 cold2 libido1 lowbp1|na-2 ft4-2 glu-1|F>14<60|Cortisol, FT4, TSH, prolactin, MRI।||1309|
ppcm|Peripartum cardiomyopathy|প্রসবকালীন কার্ডিওমায়োপ্যাথি|1|postpart3 exdysp3 orthop3 oedema2 palpit1|bnp+3|F>14<50|Echo।|!|1311|
pgest|Gestational hypertension|গর্ভকালীন উচ্চ রক্তচাপ|1|hightbp3||P|প্রস্রাবে প্রোটিন, CBC, LFT, creatinine।||1306|
cpalsy|Cerebral palsy|সেরিব্রাল পালসি|1|birth3 legweak2 unsteady1 spasm1 seizure1 delay3||<25|MRI, শিশু বিকাশ কেন্দ্র।||1329|
phagd|Phagocyte or complement deficiency|নিউট্রোফিল / কমপ্লিমেন্টের জন্মগত ত্রুটি|0|recinf3 boil2 birth2 nodes1||<30|Neutrophil function, CH50।||70|
fmf|Periodic fever syndrome (familial Mediterranean fever)|পিরিয়ডিক ফিভার (FMF)|0|attackfev3 abdpain2 pleurit2 onejoint1 famhx2|infl+3|<40|আক্রমণের সময় CRP, gene।||74|
hae|Hereditary or acquired angioedema|বংশগত অ্যাঞ্জিওইডিমা|0|lipswell3 facepuff2 abdpain2 stridor1 famhx2 drughx1|||C4, C1 inhibitor।|!|81|
obes|Obesity and metabolic syndrome|স্থূলতা / মেটাবলিক সিনড্রোম|3|wtgain3 snore1 kneepain1 hightbp1|glu+2 tg+2 chol+1 alt+1|>5|BMI, কোমর, glucose, lipid, TSH।||95|
pellag|Pellagra or other B-vitamin deficiency (niacin, riboflavin, pyridoxine)|ভিটামিন বি-র অভাব (পেলাগ্রা)|1|photosens2 diarrhoea2 memory2 tongue3 numb1 alcohol1 redtongue1 anorexia1 nausea1 confusion1 dysphag1 vesicle1|hb-1|>4|খাবারের ইতিহাস; vitamin দিয়ে দেখা।||110|
vite|Vitamin E deficiency|ভিটামিন ই-র অভাব|0|steator2 unsteady2 numb2|hb-1||Vitamin E মাত্রা, fat malabsorption।||109|
mscc|Malignant spinal cord compression|ক্যান্সারে স্পাইনাল কর্ডে চাপ|1|knowca3 backpain3 legweak3 incont2 numb1|alp+1 ca+1|>30|২৪ ঘণ্টায় পুরো মেরুদণ্ডের MRI, dexamethasone।|!|169|
hcalm|Hypercalcaemia of malignancy|ক্যান্সারে ক্যালসিয়াম বেশি|1|knowca3 confusion2 constip2 thirst2 polyuria2 nausea1|ca+3 pth-2 alb-1|>30|PTH, PTHrP; স্যালাইন।|!|171|
febneu|Neutropenic fever|নিউট্রোপেনিক ফিভার|1|chemo3 fever3 chills2 mouthulcer1|neut-3 wbc-3 plt-1||১ ঘণ্টার মধ্যে culture ও IV antibiotic।|!|317|
brmet|Brain metastases|মস্তিষ্কে ছড়ানো ক্যান্সার|1|knowca3 headache2 seizure1 weakside2 nausea2 confusion2||>30|Contrast MRI।|!|173|
pneumci|Pneumatosis cystoides intestinalis|অন্ত্রের দেয়ালে গ্যাস|0|bloat1 diarlong1 rectbleed1 abdpain1||>20|CT।||875|
hypovol|Hypovolaemia (dehydration)|পানিশূন্যতা|3|posthypo3 thirst3 diarrhoea2 nausea2 oliguria2 lowbp2 confusion1|cr+2 hb+1 na+1||দাঁড়িয়ে-শুয়ে BP, urea/creatinine, Na, K।|!|662|
hypervol|Hypervolaemia (fluid overload)|শরীরে অতিরিক্ত পানি|1|oedema3 orthop2 jvp2 wtgain2 hightbp2 oliguria1 ascites1 dyspnoea1|na-1 cr+1||কারণ খোঁজা: হার্ট, কিডনি, লিভার।||662|
ltbi|Latent tuberculosis infection|সুপ্ত যক্ষ্মা|1|tbcontact3|||বুকের এক্স-রে, TST/IGRA; সক্রিয় TB বাদ।||562|
neurosch|Neuroschistosomiasis|স্নায়ুর সিস্টোসোমিয়াসিস|0|legweak2 seizure2 flood2 backpain1 incont1|eos+2||MRI, serology।||1224|
parasom|Non-REM parasomnia (sleepwalking, night terrors)|ঘুমের মধ্যে হাঁটা / চিৎকার|1|sleepwalk3||<40|ইতিহাস; নিরাপত্তা।||1204|
ed|Erectile failure|লিঙ্গ উত্থানে সমস্যা|3|libido3 diabhx1 smoker1 drughx1|glu+2 tg+1|M>18|Glucose, testosterone, lipid, prolactin।||1180|
persdis|Personality disorder|ব্যক্তিত্বের সমস্যা|1|behav3 lowmood1 drugabuse1 selfharm2||>16|মনোরোগ মূল্যায়ন।||1292|
factit|Factitious disorder or malingering|বানানো উপসর্গ (ফ্যাক্টিশাস)|0|bodyworry1 hospital1 selfharm1||>16|পুরনো রেকর্ড মেলানো।||1292|
selfh|Self-harm or suicidal risk|আত্মহত্যার ঝুঁকি|2|selfharm3 lowmood3 poison1 alcohol1||>10|ঝুঁকি মূল্যায়ন; একা রাখা যাবে না।|!|1276|
rhdis|Rhesus disease in pregnancy|রিসাস (Rh) সমস্যা|0|kneckulc2||P|রক্তের গ্রুপ, anti-D antibody।||1314|
downs|Chromosome disorder (Down, Edwards, Patau, triple X syndrome)|ক্রোমোজোমের রোগ (ডাউন সিনড্রোম প্রভৃতি)|1|odface3 delay3 birth3 murmur2|tsh+1|<40|Karyotype, echo, TSH।||44|
microdel|Chromosome deletion or imprinting disorder (DiGeorge, Prader–Willi, Angelman, Williams)|জিনগত বিকাশের রোগ (DiGeorge, Prader–Willi প্রভৃতি)|0|odface3 delay3 birth2 recinf1 appetiteup1 seizure1|ca-2 lym-1|<30|Microarray, Ca, echo।||44|
fragx|Fragile X syndrome|ফ্র্যাজাইল এক্স|0|delay3 social2 odface1 famhx2||m|FMR1 gene।||43|
friedr|Inherited ataxia (Friedreich, spinocerebellar, ataxia telangiectasia)|বংশগত অ্যাটাক্সিয়া (Friedreich প্রভৃতি)|0|unsteady3 famhx3 slurred2 curve1 numb1 palpit1|glu+1|<50|Gene, NCS, echo।||1214|
drpla|Myotonic dystrophy|মায়োটোনিক ডিস্ট্রফি|0|coldmyo3 wasting2 famhx3 ptosisx1 fatigab1 hairloss1 gradvis1|ck+1 glu+1|>15|EMG, DMPK gene, ECG।||1241|
kennedy|Kennedy disease (spinobulbar muscular atrophy)|কেনেডি রোগ|0|wasting3 twitch2 dysphag2 gynaeco2 slurred1|ck+3|M>30|AR gene, EMG।||1179|
melas|Mitochondrial syndrome (MELAS, MERRF, Leigh, Kearns–Sayre, Leber)|মাইটোকন্ড্রিয়ার রোগ (MELAS প্রভৃতি)|0|seizure2 deaf2 weakside1 diplopia1 jerk1 famhx2 ptosisx2|glu+1 ck+1 hco3-1|<50|Lactate, MRI, gene, biopsy।||48|
hcasyn|Hereditary cancer syndrome (BRCA, Lynch, Li–Fraumeni, Gorlin)|বংশগত ক্যান্সার প্রবণতা (BRCA, Lynch)|1|famhx3 breastl1 rectbleed1 knowca2||>18|পরিবারের ইতিহাস, genetic counselling।||165|
scid|Severe combined immunodeficiency or DiGeorge syndrome|শিশুর মারাত্মক রোগ প্রতিরোধহীনতা (SCID)|0|recinf3 birth3 diarlong2 sleepfly2|lym-3|<3|Lymphocyte subset, live vaccine নয়।|!|71|
cvid|Common variable immunodeficiency, agammaglobulinaemia or IgA deficiency|অ্যান্টিবডির অভাব (CVID, IgA)|1|recinf3 coughlong2 diarlong2 sputum1|glob-3|<60|IgG, IgA, IgM।||71|
cgd|Chronic granulomatous disease or leucocyte adhesion deficiency|ক্রনিক গ্র্যানুলোমেটাস ডিজিজ|0|recinf3 boil3 nodes2 birth2||<30|Neutrophil burst test।||71|
secimm|Secondary immune deficiency (drugs, cancer, malnutrition, asplenia)|অর্জিত রোগ প্রতিরোধ হ্রাস|1|recinf3 immsup3 asplen2 steroiduse2|lym-2 glob-1 neut-1||HIV, glucose, Ig, ওষুধের তালিকা।||75|
opsi|Overwhelming infection after splenectomy|প্লীহাহীন রোগীর তীব্র সংক্রমণ|2|asplen3 fever3 lowbp2 chills2 confusion1 petechiae1|infl+2||এখনই antibiotic, blood culture।|!|307|
capno|Infected animal or human bite|কামড়ের ক্ষতে সংক্রমণ|1|bitean3 cellul3 fever1|wbc+1||পরিষ্কার, antibiotic, tetanus ও rabies টিকা।||307|
acean|Drug-induced (ACE inhibitor, NSAID) angioedema|ওষুধে মুখ-জিভ ফোলা|1|drughx3 facepuff3 lipswell2 stridor1 acei2|||ACE inhibitor বন্ধ; শ্বাসনালী দেখা।|!|82|
mastoc|Systemic mastocytosis|মাস্টোসাইটোসিস|0|flushing3 wheal3 itch2 diarrhoea1 syncope1 abdpain1 palpit1|eos+1||Serum tryptase, marrow।||219|
rejec|Transplant rejection or graft dysfunction|প্রতিস্থাপিত অঙ্গ প্রত্যাখ্যান|0|transpl3 oliguria2 fever1 jaundice1|cr+3 alt+1||ওষুধের মাত্রা, biopsy।|!|83|
ptld|Post-transplant lymphoproliferative disease or Castleman disease|প্রতিস্থাপনের পর লিম্ফোমা / ক্যাসলম্যান|0|transpl2 immsup2 nodes3 feverlong2 wtloss1|ldh+2 infl+2||Node biopsy, EBV/HHV-8।||318|
refeedx|Refeeding syndrome|রিফিডিং সিনড্রোম|0|refeed3 oedema1 confusion1 dyspnoea1 fatigue2|phos-3 k-2 mg-2||Phosphate, K, Mg প্রতিদিন; thiamine।|!|104|
dumping|Dumping syndrome or other problem after gastric surgery|ডাম্পিং সিনড্রোম|0|afterstom3 sweat2 palpit2 dizzy1 diarrhoea2 bloat1|glu-1 b12-1 hb-1|>18|খাওয়ার পর glucose, অল্প অল্প খাওয়া।||99|
lead|Lead or other heavy metal poisoning|সিসা / ভারী ধাতুর বিষক্রিয়া|0|battery3 abdpain2 constip2 numb1 armweak2 behav1 headache2 confusion1 hightbp1 pallor2|hb-2 mcv-1 cr+1||রক্তে সিসা, film (basophilic stippling)।||274|
datura|Anticholinergic poisoning (datura, antihistamine)|ধুতুরা / অ্যান্টিকোলিনার্জিক বিষক্রিয়া|2|plant3 bigpup3 halluc3 confusion2 drymouth2 flushing2 palpit1 suddret1 fever1|||ECG, glucose; physostigmine বিশেষজ্ঞ মতে।|!|276|
plantp|Poisonous plant (castor, jequirity, aconite, colchicine)|বিষাক্ত গাছ বা বীজ (ভেরেণ্ডা, কুঁচ, কাঠবিষ)|0|plant3 nausea3 diarrhoea2 palpit2 numb1 lowbp1 confusion1 seizure1|cr+1 alt+1||ECG, electrolyte, কিডনি, পর্যবেক্ষণ।|!|276|
methb|Methaemoglobinaemia|মেথহিমোগ্লোবিনেমিয়া|0|cyanosis3 drughx2 poison1 headache1 dyspnoea2 fatigue1 chestpain1 confusion1|||Co-oximetry; methylene blue।|!|261|
cyan|Cyanide poisoning|সায়ানাইড বিষক্রিয়া|0|poison3 burnx1 confusion3 seizure2 dyspnoea2 lowbp1|hco3-3||Lactate, hydroxocobalamin।|!|261|
inhp|Poisoning by isoniazid, theophylline, antimalarial or anticonvulsant|INH / থিওফাইলিন / ম্যালেরিয়া বা খিঁচুনির ওষুধের বিষক্রিয়া|0|poison3 drughx2 seizure3 nausea2 confusion2 palpit1|k-1 hco3-2||ECG, মাত্রা, INH হলে pyridoxine।|!|262|
mfpois|Metformin or sulphonylurea poisoning|ডায়াবেটিসের ওষুধের বিষক্রিয়া|1|poison3 diabhx2 sweat2 confusion2 nausea1 abdpain1 diarrhoea1 lowbp1|glu-3 hco3-2||Glucose বারবার, lactate।|!|261|
chemw|Chemical warfare or irritant gas exposure|ক্ষতিকর গ্যাসের সংস্পর্শ|0|eyechem2 cough2 dyspnoea2 vesicle2 watery2 smallpup1|||দূষণমুক্ত করা, SpO₂, এক্স-রে।|!|275|
nms|Neuroleptic malignant syndrome or serotonin syndrome|মানসিক রোগের ওষুধে তীব্র জ্বর-শক্ত হওয়া (NMS)|0|antipsy3 fever3 spasm2 confusion3 sweat2 tremor2|ck+3 wbc+2 k+1|>12|ওষুধ বন্ধ, CK, ঠান্ডা করা, ICU।|!|1279|
mhyper|Malignant hyperthermia|ম্যালিগন্যান্ট হাইপারথার্মিয়া|0|anaesth3 fever2 spasm2|ck+3 k+2 hco3-2||Dantrolene, ICU।|!|1242|
drugpark|Drug-induced parkinsonism or tardive dyskinesia|ওষুধে পারকিনসন / মুখ নাড়ানো|1|antipsy3 restrem3 chorea2 dyston2|||ওষুধ কমানো বা বদলানো।||1210|
katay|Katayama fever or Löffler syndrome|কৃমির লার্ভায় জ্বর-কাশি (Löffler, Katayama)|1|cough2 fever2 wheeze2 wheal2 flood2 itch1 headache1 myalgia1 abdpain1 liverbig1|eos+3||এক্স-রে, stool বারবার, eosinophil।||316|
parag|Paragonimiasis (lung fluke)|ফুসফুসের ফ্লুক|0|rawfood3 haemopt3 coughlong2 chestpain1|eos+2||Sputum ova; TB বাদ।||316|
mansn|Other filarial infection (Mansonella)|অন্য ফাইলেরিয়া|0|itch2 movswell1 jointpain1|eos+2||Blood film।||316|
chylur|Chyluria or chylous effusion|দুধের মতো প্রস্রাব (কাইলুরিয়া)|1|milkyur3 wtloss1 elephl1|alb-1 lym-1|>12|প্রস্রাবে chyle, filaria test।||390|
psittac|Psittacosis|পাখি থেকে নিউমোনিয়া|0|fever2 headache2 cough2 animal2 dyspnoea1|alt+1 infl+1||Serology/PCR।||373|
trenchf|Trench fever or Carrion disease|ট্রেঞ্চ ফিভার|0|attackfev2 fever2 lice2 bonepain2|||Bartonella serology।||373|
avianf|Avian influenza, SARS or MERS|বার্ড ফ্লু / SARS / MERS|0|fever3 cough2 suddysp2 dyspnoea3 animal2 myalgia1|lym-2 plt-1 alt+1 ldh+1||আলাদা রাখা, PCR, IEDCR-কে জানানো।|!|140|
naegl|Amoebic meningoencephalitis (Naegleria)|নিগ্লেরিয়া (মস্তিষ্কখেকো অ্যামিবা)|0|flood3 headache3 fever3 neckstiff3 confusion2 smell1|neut+1||CSF wet film, জরুরি।|!|313|
neoinf|Neonatal infection (sepsis, conjunctivitis, TORCH)|নবজাতকের সংক্রমণ|1|fever2 birth2 watery2 jaundice2 anorexia2 seizure1|infl+2 plt-1|<1|Culture, CRP, মায়ের ইতিহাস।|!|318|
hbvneedle|Needlestick injury or exposure|সুচ ফোটা|1|needle3|hbsag+1|>14|উৎসের HBV, HCV, HIV; ৭২ ঘণ্টায় PEP।|!|905|
wolbach|Infected burn or surgical wound|পোড়া বা অপারেশনের ক্ষতে সংক্রমণ|1|burnx2 deepwound1 fever2 hospital1 cellul2|wbc+1 infl+1||Swab, দেখা।||354|
burnxx|Burn injury|পোড়া রোগী|2|burnx3 oliguria1 lowbp1|hb+1 k+1 alb-1||পোড়ার শতাংশ, স্যালাইন, শ্বাসনালী।|!|217|
donov|Granuloma inguinale (donovanosis)|ডোনোভ্যানোসিস|0|genulcer3 sexrisk2||>13|Smear।||417|
barth|Bartholin gland abscess|বার্থোলিন ফোঁড়া|1|vlump3 sexrisk1 fever1||F>12<60|দেখে, NAAT, Pus (পুঁজ) বের করা।||415|
balan|Balanitis, vulvitis or vulvodynia|যৌনাঙ্গের চামড়ার প্রদাহ|2|vulva3 diabhx1|glu+1||Glucose, swab।||409|
wpw|Wolff–Parkinson–White syndrome|WPW সিনড্রোম|1|palpit3 syncope2 dizzy1||<50|ECG (short PR, delta wave)।|!|435|
brugada|Brugada syndrome or catecholaminergic ventricular tachycardia|ব্রুগাডা সিনড্রোম|0|famsud3 syncope3 palpit1||<60|ECG, Cardiology (হৃদরোগ) বিশেষজ্ঞ।|!|435|
bbb|Bundle branch block|বান্ডল ব্রাঞ্চ ব্লক|1|syncope1 exdysp1||>40|ECG, echo।||448|
ebst|Ebstein anomaly or other cyanotic heart disease (transposition, pulmonary atresia)|এবস্টেইন / অন্য নীল হার্টের রোগ|0|birth3 cyanosis3 palpit2 jvp1 murmur2|hb+2|<30|Echo।||508|
mallory|Mallory–Weiss syndrome|বারবার বমিতে খাদ্যনালী ছিঁড়ে রক্ত|2|retch3 nausea3 alcohol1 haemat2||>14|Endoscopy; সাধারণত নিজে থামে।||215|
costoch|Costochondritis (Tietze syndrome) or chest wall pain|বুকের হাড়-মাংসের ব্যথা|3|ribtend3 chestpain2 pleurit1 movpain3||>8|চাপ দিলে Pain (ব্যথা); হার্ট বাদ দেওয়া।||215|
phaeom|Haemosiderosis or alveolar haemorrhage|ফুসফুসের ভেতরে রক্তক্ষরণ|0|haemopt3 dyspnoea3 pallor2|hb-3 mcv-1||এক্স-রে, ANCA, anti-GBM।|!|581|
papro|Alveolar proteinosis, microlithiasis or lymphangioleiomyomatosis|বিরল ফুসফুসের রোগ (PAP, LAM)|0|exdysp3 cough2 fever1 haemopt1||<60|HRCT, BAL।||581|
bronob|Obliterative bronchiolitis|ব্রঙ্কিওলাইটিস অবলিটারান্স|0|exdysp3 cough2 transpl2 wheeze1|||Spirometry, HRCT।||537|
pcdysk|Primary ciliary dyskinesia|প্রাইমারি সিলিয়ারি ডিসকাইনেসিয়া|0|birth2 coughlong3 sputum2 infert2 earpain1 runny2 haemopt1||<40|Nasal NO, ciliary biopsy।||548|
hamart|Benign lung tumour (hamartoma, carcinoid)|ফুসফুসের নিরীহ টিউমার|0|haemopt1 cough1 wheeze1||>35|CT, biopsy।||572|
croup|Croup|ক্রুপ|2|barkc3 stridor3 hoarse2 fever1||<6|SpO₂; গলা খোঁচানো নিষেধ; dexamethasone।|!|527|
psychhv|Psychogenic hyperventilation|মানসিক কারণে দ্রুত শ্বাস|2|dyspnoea2 anxiety3 numb2 dizzy2 chestpain1|hco3-1|>10<60|SpO₂, ECG; PE বাদ।||529|
meigs|Meigs syndrome or ovarian tumour|ওভারির টিউমার / Meigs|1|ascites2 abdmass3 bloat2 dyspnoea1 lowabd1 wtloss1 satiety1||F>30|USG, CA-125।||533|
npc|Nasopharyngeal or sinus cancer|নাকের পেছনের / সাইনাসের ক্যান্সার|1|nosebl3 epistaxis2 nodes3 deaf2 diplopia1 facepain1 hoarse1||>25|Nasal endoscopy, biopsy।|!|184|
hnca|Throat cancer (oropharynx, hypopharynx)|গলার ক্যান্সার|1|dysphag3 sorethr2 nodes3 earpain2 hoarse2 smoker2 wtloss1||>40|ENT দেখা, biopsy।|!|184|
pancoast|Pancoast tumour or Horner syndrome|প্যানকোস্ট টিউমার / হর্নার|0|ptosisx3 onepupil3 shoulder2 armweak1 smoker1||>40|বুকের এক্স-রে/CT, carotid।|!|1178|
caplan|Rheumatoid lung, Caplan or Felty syndrome|রিউমাটয়েডের জটিলতা (Felty, Caplan)|0|jointswell3 spleen2 recinf2 exdysp1 legulc1 nodule1 nodes1 wtloss1 pigment1 dryeye1|neut-3 ra+3 ccp+2 wbc-2|>30|CBC, এক্স-রে, film।||1056|
fanc|Fanconi syndrome|ফ্যানকোনি সিনড্রোম (কিডনি)|0|bonepain2 polyuria2 fatigue2 proxweak1|phos-3 hco3-2 k-2 ua-2||প্রস্রাবে glucose (রক্তে স্বাভাবিক), amino acid।||624|
hertub|Inherited tubulo-interstitial kidney disease (nephronophthisis)|বংশগত টিউবিউলের কিডনি রোগ|0|famhx3 polyuria2 fatigue1 bigtoe1|cr+3 ua+2 hb-1|<45|USG, gene।||619|
cystkid|Renal dysplasia, oncocytoma or benign kidney tumour|কিডনির গঠনগত ত্রুটি / নিরীহ টিউমার|0|birth1 loinpain1 abdmass1|cr+1||USG, CT।||1331|
tumlys|Tumour lysis syndrome|টিউমার লাইসিস|0|chemo3 oliguria2 nausea1 cramps1|ua+3 phos+3 k+3 ca-2 cr+2 ldh+2||Urate, K, phosphate, Ca; জরুরি।|!|627|
liddle|Liddle, Gordon or other inherited salt disorder|বংশগত লবণের রোগ (Liddle, Gordon)|0|hightbp3 famhx3|k-2 hco3+1|<40|Renin, aldosterone।||483|
hypoald|Isolated aldosterone deficiency (type 4 renal tubular acidosis)|অ্যালডোস্টেরনের অভাব (type 4 RTA)|1|diabhx2 fatigue1|k+3 hco3-2 cr+1|>40|ওষুধের তালিকা, renin, aldosterone।||674|
hyptg|Severe hypertriglyceridaemia or lipoprotein disorder|ট্রাইগ্লিসারাইড অতিরিক্ত (বংশগত)|1|xanth2 epigpain1 famhx1 abdpain1 liverbig1|tg+3 chol+1|>18|উপবাসে lipid, glucose, TSH; pancreatitis ঝুঁকি।||680|
sitost|Familial hypercholesterolaemia|বংশগত কোলেস্টেরল|1|xanth3 famhx3 exchest1|chol+3||Lipid, পরিবারের পরীক্ষা।||680|
strumo|Molar pregnancy or choriocarcinoma|মোলার গর্ভ / কোরিওকার্সিনোমা|0|bleedpreg3 nausea3 amenorr2 pmb1 palpit1|tsh-2 ft4+1|F>13<55|β-hCG, USG।|!|696|
facttx|Excess thyroid or biotin intake|থাইরয়েডের ওষুধ বেশি খাওয়া|1|drughx3 palpit2 wtloss2 heat1 tremor1|tsh-3 ft4+2|>18|ওষুধের ইতিহাস, thyroglobulin।||696|
kallm|Kallmann syndrome|কলম্যান সিনড্রোম|0|smell3 sleepfly3 libido1 infert1 gynaeco1||m<35|LH, FSH, testosterone/oestradiol।||710|
androi|Androgen resistance or disorder of sex development|লিঙ্গ বিকাশের রোগ|0|amenorr3 birth2 infert2 sleepfly1||<35|Karyotype, testosterone, USG।||710|
asherm|Asherman syndrome or uterine cause of absent periods|জরায়ুর কারণে মাসিক বন্ধ|0|amenorr3 infert2 postpart1||F>15<45|USG, hysteroscopy।||711|
povf|Premature ovarian insufficiency|অল্প বয়সে মেনোপজ|1|amenorr3 flushing3 infert2 nsweat1||F>13<40|FSH দুবার, oestradiol।||711|
virtum|Androgen-secreting ovarian or adrenal tumour|পুরুষ হরমোনের টিউমার|0|hirsut3 amenorr2 hoarse2 hairloss1|hb+1|F>20|Testosterone, DHEAS, CT।||715|
ovhyper|Ovarian hyperstimulation syndrome|ওভারিয়ান হাইপারস্টিমুলেশন|0|drughx2 infert2 ascites3 lowabd2 dyspnoea1 lowbp1|hb+2 alb-1|F>16<45|USG, CBC, কিডনি।|!|1315|
mccune|McCune–Albright syndrome|ম্যাককিউন-অলব্রাইট|0|pigment2 fracture2 birth2 bonepain1|alp+1 tsh-1|<25|এক্স-রে, হরমোন।||723|
glucag|Glucagonoma, VIPoma or somatostatinoma|বিরল অগ্ন্যাশয়ের হরমোন টিউমার|0|ricewater3 diarlong3 rash1 wtloss2|k-3 hco3-1 glu+2|>35|Gut hormone, CT।||731|
pitapo|Pituitary apoplexy|পিটুইটারিতে রক্তক্ষরণ|0|thunder3 diplopia2 suddvis2 nausea2 bitemp2 lowbp1|na-1 ft4-1|>20|জরুরি MRI, hydrocortisone।|!|735|
germin|Hypothalamic or pineal tumour (germinoma, chordoma)|হাইপোথ্যালামাসের টিউমার|0|polyuria2 headache2 sleepfly2 diplopia2||<30|MRI, AFP, β-hCG।||735|
lipod|Lipodystrophy or severe insulin resistance|লাইপোডিস্ট্রফি|0|darkfold3 wasting2 hirsut1|glu+3 tg+3|<50|Insulin, leptin, gene।||756|
angiod|Angiodysplasia|অন্ত্রের অস্বাভাবিক রক্তনালী|1|rectbleed2 melaena2 pallor3|hb-3 mcv-2|>60|Colonoscopy, capsule।||818|
salvt|Salivary gland tumour (pleomorphic adenoma)|লালাগ্রন্থির টিউমার|1|parotid3 facedroop1||>25|USG, FNAC।||824|
oesweb|Oesophageal web or ring (Plummer–Vinson)|খাদ্যনালীর পর্দা (Plummer–Vinson)|0|dysphag3 pallor2 tongue2|hb-2 mcv-2|>20|CBC, ferritin, barium।||828|
tylos|Tylosis (thick palms with oesophageal cancer risk)|টাইলোসিস|0|palmthick3 famhx3 dysphag1|||Endoscopy।||828|
jejdiv|Jejunal diverticulosis or ulcerative jejunitis|জেজুনামের ডাইভার্টিকুলা|0|diarlong2 steator2 wtloss1 abdpain2|b12-2 alb-1|>50|Breath test, enterography।||840|
ipmn|Pancreatic cyst or pseudocyst (IPMN)|অগ্ন্যাশয়ের সিস্ট|1|epigback2 abdmass2 satiety1 nausea1|amy+2|>25|CT/MRI, EUS।||871|
colvag|Bowel fistula to bladder or vagina|অন্ত্রের ফিস্টুলা|0|dysuria1 discharge2 recinf1 immob1 knowca1 incont2||>35|CT, contrast।||841|
pps_|Adult pyloric stenosis or duodenal obstruction|ডিওডেনাম / পাইলোরাস সরু|0|nausea3 satiety3 wtloss1 bloat2|k-2 hco3+2|>15|Endoscopy, CT।||834|
desm|Desmoid tumour (Gardner syndrome)|ডেসময়েড টিউমার|0|abdmass3 famhx2 softlump1||<50|CT/MRI, colonoscopy।||850|
livcys|Simple liver cysts or polycystic liver|লিভারের সিস্ট|1|ruqpain1 liverbig1 abdmass1||>30|USG।||923|
liverinf|Infiltration of liver by lymphoma or amyloid|লিভারে অনুপ্রবেশ (লিম্ফোমা, অ্যামাইলয়েড)|0|liverbig3 wtloss2 jaundice1 nsweat1|alp+3 ldh+2|>30|USG, biopsy।||889|
secchol|Secondary sclerosing or ischaemic cholangiopathy|পিত্তনালীর গৌণ ক্ষতি|0|jaundice2 itch2 hospital1 fever1|alp+3 bil+2|>25|MRCP।||919|
gaisb|Relative or secondary polycythaemia|আপেক্ষিক / গৌণ পলিসাইথেমিয়া|2|smoker2 headache1 snore1 cyanosis1|hb+3|>18|SpO₂, পানি, EPO, JAK2।||955|
kostm|Congenital or cyclical neutropenia|জন্মগত / চক্রাকার নিউট্রোপেনিয়া|0|recinf3 mouthulcer3 birth2 attackfev1|neut-3 wbc-2|<30|সপ্তাহে ২ বার CBC, marrow।||956|
fancan|Fanconi anaemia|ফ্যানকোনি অ্যানিমিয়া|0|birth2 sleepfly2 pallor2 pigment1 petechiae1|hb-2 plt-3 wbc-2 mcv+2|<20|Chromosome breakage test।||165|
siderob|Sideroblastic anaemia|সাইডারোব্লাস্টিক অ্যানিমিয়া|0|pallor3 fatigue2 alcohol1 battery1|hb-2 mcv-1 fer+2|>10|Film, marrow iron stain।||951|
senpur|Senile or steroid purpura|বয়স / স্টেরয়েডে চামড়ায় কালশিটে|2|pallbruise3 petechiae2 steroiduse2||>60|প্লাটিলেট ও INR স্বাভাবিক।||957|
apurp|Hypergammaglobulinaemic or other vascular purpura|রক্তনালীর পারপুরা|0|petechiae3|glob+2|>20|CBC, electrophoresis।||957|
fibrog|Fibrinogen disorder or combined factor deficiency|ফাইব্রিনোজেনের রোগ|0|bleedlong3 birth2 pallbruise1 kneckulc1|inr+2||Fibrinogen, thrombin time।||1007|
aih_vwd|Bernard–Soulier or Glanzmann disease|জন্মগত প্লাটিলেটের রোগ|0|epistaxis3 bleedgum3 birth2 menorr2 famhx1|plt-1|<40|Film, platelet aggregation।||1006|
poncet|Poncet disease (TB-related arthritis)|TB-জনিত বাত (Poncet)|0|jointpain3 jointswell2 feverlong2 tbcontact2 nodes1|infl+2|>8|TB খোঁজা; joint fluid-এ TB নেই।||1026|
mening|Meniscal or ligament injury of the knee|হাঁটুর মেনিস্কাস / লিগামেন্ট ছেঁড়া|3|twist3 kneepain3||>12|পরীক্ষা, এক্স-রে, MRI।||1022|
sprain|Joint sprain or soft tissue injury|মচকানো|4|twist3 ankle2 wrist1 myalgia1 elbow1 heelpain1|||Ottawa নিয়মে এক্স-রে।||1029|
kneebur|Knee bursitis (pre-patellar, anserine)|হাঁটুর বার্সাইটিস|2|kneefront3||>20|দেখে; লাল-গরম হলে Pus (পুঁজ) পরীক্ষা।||1032|
baker|Popliteal (Baker) cyst|বেকার সিস্ট|2|kneeback3 calfpain1||>30|USG (DVT বাদ)।||1032|
osgood|Osgood–Schlatter disease or patellar tendon pain|অসগুড-শ্ল্যাটার|1|kneepain3 kneefront2||>8<20|দেখে; বিশ্রাম।||1032|
olecr|Olecranon bursitis|কনুইয়ের বার্সাইটিস|1|elbow3 softlump1||>20|গরম হলে Pus (পুঁজ) পরীক্ষা, urate।||1031|
bicip|Biceps tendinitis or rotator cuff tear|কাঁধের টেন্ডন ছেঁড়া|2|shoulder3 armweak1 twist1||>35|USG/MRI।||1031|
adduct|Adductor tendinitis, ischiogluteal bursitis or pubic symphysitis|কুঁচকি / নিতম্বের টেন্ডনের ব্যথা|1|hippain3 twist1||>14|দেখে; দুই পাশে হলে axSpA।||1032|
fxneck|Fragility or pathological fracture (hip, vertebra)|ভঙ্গুর হাড় ভাঙা (হিপ, কশেরুকা)|3|fracture3 hippain2 backpain2 falls3|vitd-1|>50|এখনই এক্স-রে।|!|1027|
alkap|Alkaptonuria (ochronosis) or inherited early osteoarthritis|অ্যালকাপ্টোনুরিয়া|0|darkurine2 backpain2 kneepain2 famhx2 birth1||<50|প্রস্রাবের homogentisic acid।||1043|
osteoido|Benign bone tumour (osteoid osteoma, osteochondroma, giant cell tumour)|হাড়ের নিরীহ টিউমার|1|bonelump3 bonepain2||<40|এক্স-রে, CT।||1087|
fop|Myositis ossificans or fibrodysplasia ossificans|মাংসপেশিতে হাড় জমা|0|softlump1 bonelump2 twist2 birth1||<40|এক্স-রে; biopsy নয়।||1087|
whipl|Whiplash injury or torticollis|ঘাড়ে ঝাঁকুনি / ঘাড় বাঁকা|2|neckpain3 twist2 dyston1 headache1||>8|এক্স-রে প্রয়োজনে।||1031|
fixdr|Fixed drug eruption|একই জায়গায় ওষুধের দাগ|2|drughx3 pigment2 ring2 rash1||>3|কোন ওষুধ তা খোঁজা।||1101|
dress|DRESS or severe drug rash|DRESS (ওষুধে জ্বর-র‍্যাশ)|1|drughx3 rash3 fever3 facepuff2 nodes2 itch1|eos+3 alt+2 lym+1||ওষুধ বন্ধ, LFT, কিডনি।|!|1146|
pmle|Polymorphic light eruption or phototoxic reaction|রোদে অ্যালার্জি|2|photosens3 rash2 drughx1 itch1|||ওষুধের তালিকা, ANA।||1104|
xerop|Xeroderma pigmentosum or hydroa vacciniforme|জন্মগত রোদ অসহনশীলতা|0|photosens3 birth3 mole2 pigment2||<20|রোদ এড়ানো, চর্ম বিশেষজ্ঞ।||1104|
pupp|Pregnancy rash (polymorphic eruption, pemphigoid gestationis)|গর্ভাবস্থার চুলকানি দানা|1|pregrash3 vesicle1 itch2||P|LFT, bile acid (cholestasis বাদ)।||1103|
xeros|Dry skin itch or asteatotic eczema|শুষ্ক চামড়ার চুলকানি|3|itch3 dryskin3||>50|TSH, CBC; ময়েশ্চারাইজার।||1102|
ebcong|Inherited epidermolysis bullosa|জন্মগত ফোসকার রোগ|0|birth3 vesicle3||<20|Skin biopsy।||1135|
lupusa|Discoid lupus, folliculitis decalvans or scarring hair loss|দাগসহ চুল পড়া|0|hairloss3 scaly2 photosens1|ana+1|>12|Scalp biopsy।||1139|
telog|Telogen effluvium|অসুখ বা প্রসবের পর চুল পড়া|3|hairloss3 postpart2 feverlong1 wtloss1|fer-1|>12|Ferritin, TSH; নিজে সারে।||1139|
thphleb|Superficial thrombophlebitis|উপরের শিরায় প্রদাহ|1|cellul2 legulc2 legswell12||>15|Duplex।||1141|
cst|Cavernous sinus thrombosis|ক্যাভারনাস সাইনাস থ্রম্বোসিস|0|eyeswell3 eyebulge2 diplopia3 headache2 fever2 facepain1 ptosisx2|wbc+1||জরুরি MRI/CT venogram।|!|1197|
ccf|Carotid–cavernous fistula|ক্যারোটিড-ক্যাভারনাস ফিস্টুলা|0|eyebulge3 redeye2 headinj2 diplopia2 tinnitus2||>15|CT/MR angiogram।|!|1176|
avm|Arteriovenous malformation or cavernoma|মস্তিষ্কের রক্তনালীর গঠনগত ত্রুটি|0|seizure3 headache2 weakside1 thunder1||<50|MRI, angiogram।||1185|
cadas|CADASIL or other rare stroke cause (patent foramen ovale)|অল্প বয়সে স্ট্রোকের বিরল কারণ|0|weakside3 famhx2 throbone2||>20<60|MRI, bubble echo, thrombophilia।||1190|
tiax|Amaurosis fugax or transient ischaemic attack|সাময়িক দৃষ্টি যাওয়া / TIA|2|transvis3 weakside1 hightbp1 irregpul1||>45|২৪ ঘণ্টায় carotid Doppler, ECG, ESR।|!|1252|
adie|Holmes–Adie pupil or third nerve palsy|মণি অসমান (Adie / তৃতীয় স্নায়ু)|0|onepupil3 bigpup2 ptosisx2 diplopia2||>15|Pain (ব্যথা)-সহ হলে জরুরি CT angiogram (aneurysm)।|!|1179|
bulbar|Bulbar or pseudobulbar palsy|গিলতে ও কথা বলতে স্নায়ুর দুর্বলতা|0|slurred3 dysphag3 choke2 wasting1||>40|MRI, EMG, AChR antibody।|!|1179|
neurblad|Neurogenic bladder|স্নায়ুজনিত মূত্রথলির সমস্যা|1|incont3 urgeleak2 suddret2 legweak1 numb1|cr+1||Post-void USG, MRI spine।||1180|
leuko|Leucodystrophy (adrenoleucodystrophy) or spastic paraplegia|লিউকোডিস্ট্রফি / বংশগত পা শক্ত হওয়া|0|legweak3 famhx3 spasm2 behav1 pigment1||<45|MRI, VLCFA, cortisol, gene।||1236|
chiari|Chiari malformation or colloid cyst|কিয়ারি / কলয়েড সিস্ট|0|headache3 unsteady2 neckpain2 numb1 syncope1||<50|MRI।||1231|
extradu|Extradural haematoma|এক্সট্রাডুরাল রক্তক্ষরণ|1|headinj3 confusion3 headache2 onepupil2 nausea2||<60|এখনই CT, neurosurgery।|!|234|
anoxic|Locked-in syndrome or hypoxic brain injury|অক্সিজেনের অভাবে মস্তিষ্কের ক্ষতি|0|confusion2 muteness2 jerk2 drown1 hospital1|||MRI, EEG।|!|253|
critill|Critical illness neuropathy or myopathy|ICU-পরবর্তী দুর্বলতা|1|icu3 proxweak2 legweak2 wasting2|ck+1|>15|NCS, K, phosphate।||1237|
fshd|Facioscapulohumeral, oculopharyngeal or limb girdle dystrophy|মুখ-কাঁধ বা চোখ-গলার ডিস্ট্রফি|0|facehum3 famhx3 ptosisx2 proxweak2 dysphag1 shoulder1 deaf1|ck+2||Gene, EMG।||1241|
mcard|McArdle or carnitine palmitoyltransferase disease|ব্যায়ামে পেশি ভাঙার জন্মগত রোগ|0|exmyo3 cramps3 darkurine2|ck+3|<50|Forearm test, gene।||1241|
pnppar|Nerve palsy at the wrist, shoulder or knee (radial, peroneal)|রেডিয়াল / পেরোনিয়াল নার্ভের চাপ|2|armweak2 footdrop3 numb2 twist1|||NCS।||1237|
subconj|Subconjunctival haemorrhage|চোখের সাদায় রক্ত জমা|3|bloodeye3 hightbp1|||BP, রক্ত পাতলার ওষুধ; নিজে সারে।||1251|
refrac|Refractive error|চোখের পাওয়ারের সমস্যা|4|farvis3 headache1|||Pinhole, চশমা।||1253|
kerato|Keratoconus or corneal disease|কেরাটোকোনাস|0|gradvis3 eyeitch2||<35|Corneal topography।||1253|
allcon|Allergic conjunctivitis|চোখের অ্যালার্জি|4|eyeitch3 watery2 redeye2 runny1|eos+1|<50|দেখে; এলার্জেন এড়ানো।||1253|
vitha|Vitreous haemorrhage|চোখের ভেতরে রক্ত|1|floaters3 suddvis3 diabhx2||>18|আজই চক্ষু, B-scan।|!|1252|
wetamd|Wet macular degeneration|ভেজা ম্যাকুলার ডিজেনারেশন|1|distort3 suddvis1||>50|দ্রুত OCT, anti-VEGF।|!|1252|
retpig|Retinitis pigmentosa|রেটিনাইটিস পিগমেন্টোসা|0|nightblind3 gradvis2 bitemp2 famhx2|||Fundus, ERG (vitamin A-ও দেখুন)।||1252|
eyetr|Eye trauma|চোখে আঘাত|2|eyepain3 eyetrau3 vision1 bloodeye1|||চোখে চাপ না দিয়ে জরুরি চক্ষু।|!|1263|
optgl|Optic nerve tumour (glioma, meningioma)|অপটিক নার্ভের টিউমার|0|gradvis3 eyebulge2 headache1|||MRI orbit।||1260|
enures|Enuresis|বিছানায় প্রস্রাবের অভ্যাস|3|bedwet3|glu+1|>4<18|প্রস্রাব, glucose, Constipation (কোষ্ঠকাঠিন্য)।||1270|
intell|Intellectual or specific learning disorder|বুদ্ধি বা শেখার সমস্যা|1|delay3 behav1|tsh+1|<25|বিকাশ মূল্যায়ন, শ্রবণ, TSH।||1270|
odd|Oppositional defiant or conduct disorder|অবাধ্য আচরণের রোগ|1|defiant3 behav2||<18|শিশু মনোরোগ মূল্যায়ন।||1270|
impuls|Gambling or impulse control disorder|জুয়া বা নিয়ন্ত্রণহীন অভ্যাস|1|gamble3 behav1||>14|মনোরোগ মূল্যায়ন; dopamine ওষুধ কি না।||1270|
cataton|Catatonia|ক্যাটাটোনিয়া|0|muteness3 behav2 halluc1|ck+1|>12|শারীরিক কারণ বাদ, lorazepam।|!|1173|
deluds|Delusional disorder|ভ্রান্ত বিশ্বাসের রোগ|1|behav2 bodyworry2 halluc1||>25|মনোরোগ মূল্যায়ন।||1281|
globx|Globus syndrome|গলায় দলা লাগা অনুভূতি|3|globus3 anxiety2||>16|Dysphagia (গিলতে কষ্ট) বা Weight loss (ওজন কমা) হলে endoscopy।||1276|
pmsx|Premenstrual syndrome or chronic pelvic pain|মাসিকের আগের সমস্যা / তলপেটে দীর্ঘ ব্যথা|2|lowabd2 lowmood1 dysmen2||F>12<50|ডায়েরি, USG।||1276|
chrpain|Chronic pain syndrome|দীর্ঘমেয়াদি ব্যথা|1|backpain1 myalgia2 insomnia2 lowmood2||>18|লাল পতাকা বাদ, Pain (ব্যথা) ক্লিনিক।||1276|
abrupt|Placental abruption or other bleeding in pregnancy|গর্ভফুল ছুটে যাওয়া|1|bleedpreg3 abdpain2 lowabd2 lowbp1|hb-2 plt-1 inr+1|P|জরুরি প্রসূতি, USG, রক্ত।|!|1312|
afe|Collapse in pregnancy (amniotic fluid embolism)|গর্ভাবস্থায় হঠাৎ অজ্ঞান (AFE)|0|suddysp3 lowbp3 syncope2 seizure1|inr+2 plt-2|P|জরুরি resuscitation।|!|1304|
pregth|Gestational thrombocytopenia or anaemia of pregnancy|গর্ভকালীন রক্তস্বল্পতা / প্লাটিলেট কম|3|fatigue2 pallor2|hb-2 plt-1|P|CBC, ferritin; film।||1314|
nsf|Nephrogenic systemic fibrosis|MRI contrast-জনিত চামড়া শক্ত হওয়া|0|skintight3 oliguria1|cr+3||Contrast ইতিহাস, biopsy।||606|
cachex|Cancer cachexia or mucositis|ক্যান্সারে শুকিয়ে যাওয়া / মুখে ঘা|1|knowca3 wtloss3 anorexia2 mouthulcer1 chemo2|alb-2 hb-1|>30|পুষ্টি, কারণ খোঁজা।||198|
neurobl|Childhood abdominal tumour (Wilms, neuroblastoma, hepatoblastoma)|শিশুর পেটের টিউমার (Wilms প্রভৃতি)|0|abdmass3 wtloss1 haematuria1 hightbp1 pallor1|ldh+1|<8|USG, শিশু Cancer (ক্যান্সার) কেন্দ্র।|!|165|
burkit|Burkitt lymphoma|বারকিট লিম্ফোমা|0|nodes3 abdmass2 parotid1 toothgum1|ldh+3 ua+2|<30|জরুরি biopsy।|!|340|
ectpreg|Ectopic pregnancy|জরায়ুর বাইরে গর্ভ|2|lowabd3 amenorr3 pmb2 syncope2 suddlow2 shoulder1 lowbp2 rigid1 bleedpreg3|hb-1|F>13<48|আজই pregnancy test ও pelvic USG; positive হলে স্ত্রীরোগ বিভাগে পাঠান।|!||
ovcyst|Ovarian cyst: torsion or rupture|ওভারির সিস্ট পেঁচানো বা ফাটা|2|suddlow3 lowabd3 nausea2|wbc+1|F>9<50|আজই pelvic USG ও pregnancy test।|!|226|
perfor|Perforation of stomach or bowel, peritonitis|পাকস্থলী বা অন্ত্র ছিদ্র (perforation)|2|rigid3 abdpain3 nausea2 nsaid2 lowbp2 epigpain2 fever1|wbc+2 neut+2 infl+2 amy+1||আজই erect chest X-ray; মুখে কিছু নয়, surgeon।|!|226|
cawp|Abdominal wall pain|পেটের মাংসপেশি বা স্নায়ুর ব্যথা|2|wallpain3 abdpain2||>12|মাথা তুলে পেট শক্ত করালে Pain (ব্যথা) বাড়ে কি না দেখুন; সাধারণত পরীক্ষা লাগে না।||822|
viralfev|Viral fever (non-specific)|ভাইরাল জ্বর|5|fever3 myalgia2 headache2 fatigue2 anorexia1 runny1 sorethr1 cough1|wbc-1 lym+1||৩ দিনের বেশি থাকলে বা শরীর খারাপ হলে CBC ও dengue পরীক্ষা।|||
acecough|Dry cough from ACE inhibitor|প্রেসারের ওষুধের (-pril) কারণে কাশি|2|acei3 cough3 coughlong3||>30|ওষুধটি বদলানোর কথা ভাবুন; Cough (কাশি) যেতে ৬ মাস পর্যন্ত লাগতে পারে।||527|
upcough|Upper airway cough (post-nasal drip, sinusitis)|নাক-সাইনাসের কারণে কাশি|4|postnas3 cough3 coughlong2 runny2 nightcough1 sorethr1 headache1||>3|নাক ও সাইনাস দেখুন; X-ray ভালো থাকলে নাকের চিকিৎসা দিয়ে দেখুন।||528|
pregn|Pregnancy|গর্ভধারণ|5|amenorr3 nausea3 fatigue2 frequency1 backpain1 bloat1|hb-1|F>11<50|আগে urine pregnancy test; positive হলে USG ও গর্ভকালীন পরীক্ষা।|||
testtor|Testicular torsion|অণ্ডকোষ পেঁচিয়ে যাওয়া (torsion)|2|testsudd3 testis3 nausea2 scrswell2 lowabd1 suddlow1||M<35|৬ ঘণ্টার মধ্যে অপারেশন লাগে; Doppler-এর জন্য দেরি নয়, এখনই surgeon।|!||
cspond|Cervical spondylosis or muscular neck pain|ঘাড়ের হাড় বা মাংসপেশির ব্যথা|4|neckpain3 neckarm2 shoulder1 headache1 numb1||>20|Limb weakness (হাত-পা দুর্বল) হলে বা Pain (ব্যথা) হাতে নামলে X-ray ও MRI; নাহলে সাধারণত নিজে সারে।||1030|
ccboed|Leg swelling from amlodipine-type medicine|প্রেসারের ওষুধে (amlodipine) পা ফোলা|2|ccb3 oedema3 eveswell2||>30|প্রস্রাব ও কিডনি ভালো থাকলে ওষুধের মাত্রা বা ধরন বদলানোর কথা ভাবুন।||608|
reacnode|Reactive lymph node (nearby infection)|কাছের সংক্রমণে গ্রন্থি ফোলা|4|nodes3 sorethr2 fever1 toothgum1 boil1||<45|গলা, দাঁত, মাথার ত্বক দেখুন; ৪ সপ্তাহে না কমলে বা ২ সেমির বেশি হলে FNAC।|||
insom|Insomnia|ঘুম না হওয়া (insomnia)|3|insomnia3 fatigue2 anxiety1||>12|মন খারাপ, চা-কফি, রাতে মোবাইল ও ওষুধের কথা জিজ্ঞেস করুন।||1159|
pdysm|Primary dysmenorrhoea (period pain without disease)|সাধারণ মাসিকের ব্যথা|4|dysmen3 lowabd3 backpain2 nausea2 headache1 fatigue1 diarrhoea1||F>10<40|সাধারণত ভয়ের নয়; ২৫-এর পর নতুন শুরু হলে, বাড়তে থাকলে বা রক্ত বেশি গেলে pelvic USG।|||
atrovag|Atrophic vaginitis (after menopause)|মেনোপজের পর যোনিপথ শুকানো|3|pmb3 vulva3 dysuria2 frequency1 discharge1||F>50|Cancer (ক্যান্সার) বাদ দিয়ে তবেই এটা ধরুন।|||
miscar|Miscarriage (threatened or complete)|গর্ভপাত বা গর্ভপাতের আশঙ্কা|4|bleedpreg3 lowabd3 abdpain2 backpain1|hb-1|P|আজই USG; জরায়ুর বাইরে গর্ভ বাদ দিন; বেশি রক্ত গেলে এখনই হাসপাতালে।|!||
perthes|Perthes disease or slipped upper femoral epiphysis|শিশুর কুঁচকির হাড়ের রোগ (Perthes / SUFE)|2|hippain3 kneepain2||>3<17|দুই কুঁচকির X-ray (AP + frog-leg); হাঁটতে না দিয়ে দ্রুত অর্থোপেডিকসে।|!||
intuss|Intussusception|অন্ত্রে অন্ত্র ঢুকে যাওয়া (intussusception)|2|blooddiar3 abdpain3 nausea2 abdmass2 rectbleed2||<4|আজই পেটের USG; সার্জারিতে পাঠান।|!||
ihps|Infantile hypertrophic pyloric stenosis|নবজাতকের পাইলোরাস সরু (IHPS)|2|nausea3 wtloss2 constip1|k-1 hco3+1|<1|পেটের USG, electrolytes; পানি ও লবণ ঠিক করে সার্জারি।|!||
neojaun|Neonatal jaundice|নবজাতকের জন্ডিস|5|jaundice3|bil+3|<1|Total ও direct bilirubin, রক্তের গ্রুপ, Coombs; direct বেশি বা মল সাদা হলে biliary atresia ভাবুন।|!||neoj`};
if(typeof module!=="undefined") module.exports=KB;
