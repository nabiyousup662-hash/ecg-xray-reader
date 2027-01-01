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
legulc|Leg ulcer, varicose veins|পায়ের শিরা ফোলা বা ঘা|varicose shira leg ulcer`,
DZ:`dengue|Dengue|ডেঙ্গু|4|fever3 headache3 retroorb2 myalgia3 jointpain2 backpain2 rash2 nausea2 petechiae2 bleedgum1 epistaxis1 menorr1 abdpain2 fatigue2 lowbp1 liverbig1 redeye1 melaena1|plt-3 wbc-3 neut-2 alt+2 hb+1 alb-1 ns1+2 dengm+2||NS1 (প্রথম ৫ দিন) বা IgM, প্রতিদিন CBC ও Hct; পেটব্যথা, বমি, রক্তপাত থাকলে ভর্তি।|!|342|dengue
chikv|Chikungunya|চিকুনগুনিয়া|3|fever3 jointpain3 jointswell2 rash2 myalgia3 headache2 backpain2 redeye1 fatigue2 morstiff1|lym-3 plt-1 wbc-1 alt+1||Chikungunya PCR (প্রথম সপ্তাহ) বা IgM; ডেঙ্গু বাদ না দিয়ে NSAID নয়।||353|
typhoid|Typhoid / paratyphoid (enteric) fever|টাইফয়েড|4|fever3 feverlong2 headache3 constip2 diarrhoea2 abdpain2 anorexia2 fatigue2 spleen2 rash1 cough1 myalgia2 confusion1 melaena1 chills1 nausea1|wbc-2 eos-2 plt-1 alt+2 infl+2 hb-1||Blood culture (অ্যান্টিবায়োটিকের আগে); Widal একা নির্ভরযোগ্য নয়; পেটে তীব্র ব্যথা বা রক্তপাত হলে জরুরি।||362|
malaria|Malaria|ম্যালেরিয়া|3|fever3 chills3 sweat2 headache3 nausea2 jaundice1 spleen2 liverbig1 pallor2 cough1 diarrhoea1 confusion1 hilltr3 darkurine1 myalgia2 seizure1|plt-3 hb-2 bil+2 mp+3 alt+1 cr+1 wbc-1 glu-1||আজই blood film ও RDT; নেগেটিভ হলে ১২–২৪ ঘণ্টা পর আবার; অচেতন, জন্ডিস বা কম প্রস্রাব হলে severe malaria।|!|375|mal
kala|Visceral leishmaniasis (kala-azar)|কালাজ্বর|2|feverlong3 chills2 spleen3 liverbig2 wtloss3 pallor3 pigment2 nodes1 cough1 diarrhoea1 oedema1 epistaxis1 fatigue2|hb-3 wbc-3 plt-3 glob+3 alb-3 infl+2||rK39 RDT; দরকার হলে splenic/marrow aspirate-এ LD body।||382|kala
pkdl|Post-kala-azar dermal leishmaniasis|PKDL (কালাজ্বর-পরবর্তী ত্বকের রোগ)|1|rash3 patchnumb1 pigment1|glob+1||আগে কালাজ্বর ছিল কি না জানুন; rK39, skin smear; কুষ্ঠ বাদ দিন।||383|
lepto|Leptospirosis|লেপ্টোস্পাইরোসিস|2|fever3 myalgia3 calfpain3 headache3 redeye3 jaundice2 oliguria2 flood3 nausea2 haemopt1 petechiae1 neckstiff1|wbc+2 neut+3 bil+2 cr+3 plt-2 ck+2 alt+2 infl+3||Leptospira IgM/MAT বা PCR; জন্ডিস ও কিডনির সমস্যা (Weil) থাকলে ভর্তি।|!|359|lepto
scrub|Scrub typhus / rickettsial fever|স্ক্রাব টাইফাস / রিকেটসিয়া জ্বর|2|fever3 headache3 eschar3 rash2 myalgia2 nodes2 cough1 confusion1 nausea1 hilltr2 redeye1|alt+2 plt-2 infl+2 lym+1||শরীরে eschar খুঁজুন; scrub typhus IgM; সন্দেহ হলে doxycycline-এ দেরি নয়।||371|
brucel|Brucellosis|ব্রুসেলোসিস|2|fever3 feverlong2 sweat2 nsweat2 jointpain3 backpain2 animal3 spleen1 testis1 fatigue2 headache1 wtloss1|wbc-1 lym+1 alt+1 hb-1 infl+2||Brucella agglutination/serology, blood culture (ল্যাবকে জানিয়ে)।||357|
melioid|Melioidosis|মেলিওয়ডোসিস|1|fever3 diabhx3 cough2 sputum1 skinulcer2 wtloss2 flood2 abdpain1 jointpain1|glu+3 neut+2 infl+3 alt+1||রক্ত, কফ, পুঁজের culture-এ B. pseudomallei; লিভার-প্লীহায় abscess দেখতে USG/CT।|!|363|
sepsis|Sepsis|সেপসিস|3|fever3 chills2 lowbp3 confusion2 dyspnoea2 oliguria2 fatigue1|neut+3 wbc+3 infl+3 plt-2 cr+2 bil+1 alt+1||এক ঘণ্টার মধ্যে culture, lactate, IV antibiotic ও fluid; উৎস খুঁজুন।|!|236|bact
measles|Measles|হাম|2|fever3 rash3 cough3 runny3 redeye3|wbc-2 lym-2|<40|Koplik spot দেখুন; measles IgM; শিশুকে ভিটামিন A।||335|
rubella|Rubella|রুবেলা|1|fever2 rash3 nodes3 jointpain2|plt-1 lym+1||Rubella IgM; গর্ভবতীর সংস্পর্শ হলে জরুরি পরামর্শ।||335|
parvo|Parvovirus B19 infection|পারভোভাইরাস B19|1|fever2 rash2 jointpain3 jointswell2 pallor1|ret-2 hb-1||Parvovirus IgM; হিমোলাইটিক রোগী হলে হঠাৎ Hb কমতে পারে।||336|
chickenp|Chickenpox|জলবসন্ত|3|fever3 vesicle3 rash3 itch2 fatigue1|wbc-1 alt+1||দেখেই রোগ ধরা যায়; বড়দের শ্বাসকষ্ট হলে X-ray; aciclovir ভাবুন।||337|
shingles|Herpes zoster (shingles)|হারপিস জোস্টার|3|dermatome3 vesicle3 numb1 rash2 fever1 facepain1||>40|৭২ ঘণ্টার মধ্যে antiviral; চোখের কাছে হলে চক্ষু বিশেষজ্ঞ; বারবার হলে HIV পরীক্ষা।||338|
hsv|Herpes simplex infection|হারপিস সিমপ্লেক্স|3|vesicle3 mouthulcer3 genulcer2 fever1 sorethr1 nodes1|||ঘা থেকে HSV PCR।||346|
mumps|Mumps|মাম্পস|2|parotid3 fever3 headache2 testis1 neckstiff1 scrswell1|amy+2 lym+1|<40|দেখেই ধরা যায়; সন্দেহ হলে saliva PCR।||339|
flu|Influenza or other viral respiratory infection|ইনফ্লুয়েঞ্জা / ভাইরাস জ্বর|5|fever3 cough3 myalgia3 headache2 sorethr2 runny3 fatigue3 chills2 smell1 dyspnoea1 anorexia1|lym-1 wbc-1||বেশির ভাগ নিজে সারে; ঝুঁকিপূর্ণ রোগী বা শ্বাসকষ্টে PCR ও X-ray।||340|
covid|COVID-19|কোভিড-১৯|3|fever3 cough3 dyspnoea2 smell2 myalgia2 fatigue3 headache2 sorethr2 diarrhoea1 chestpain1 runny1|lym-3 infl+2 ldh+2 alt+1 fer+2||RT-PCR বা antigen; SpO₂ মাপুন; X-ray।||350|
im|Infectious mononucleosis (EBV)|ইনফেকশাস মনোনিউক্লিওসিস|2|fever3 sorethr3 nodes3 spleen2 fatigue3 rash1 facepuff1 headache2 jaundice1|lym+3 mono+1 alt+3 plt-1|<40|Blood film-এ atypical lymphocyte, Monospot/EBV IgM; খেলাধুলা বন্ধ (spleen)।||340|
cmv|Cytomegalovirus infection|সাইটোমেগালোভাইরাস|1|fever3 fatigue3 liverbig2 nodes1 sorethr1 jaundice1|lym+3 alp+2 alt+2||CMV IgM বা PCR।||341|
hivinf|HIV infection / AIDS|এইচআইভি|2|wtloss3 feverlong2 diarlong2 mouthulcer2 nodes2 recinf3 sexrisk3 nsweat2 dermatome1 rash1 fatigue2 dysphag1|lym-3 wbc-2 plt-2 hb-2 hiv+3 glob+1||HIV পরীক্ষা (কাউন্সেলিংসহ), পজিটিভ হলে CD4, TB স্ক্রিনিং।||405|hiv
pcp|Pneumocystis pneumonia|নিউমোসিস্টিস নিউমোনিয়া|1|dyspnoea3 exdysp3 cough3 fever3 wtloss2 sexrisk2 mouthulcer1|lym-3 ldh+3 hiv+3||SpO₂ হাঁটিয়ে দেখুন, HRCT, induced sputum PCR; HIV পরীক্ষা।|!|402|
jev|Japanese or other viral encephalitis|ভাইরাল এনসেফালাইটিস|2|fever3 confusion3 seizure3 headache3 nausea2 neckstiff1 photophob1 weakside1 behav2|neut+2 na-2 infl+1||জরুরি MRI/CT ও LP; aciclovir দেরি না করে।|!|352|
nipah|Nipah virus encephalitis|নিপাহ ভাইরাস|1|fever3 datejuice3 confusion3 headache3 dyspnoea2 cough2 seizure2 nausea2|plt-1 wbc-1 alt+1 na-1||এখনই রোগী আলাদা রাখুন, IEDCR-এ জানান; PCR।|!|353|
rabies|Rabies|জলাতঙ্ক|1|hydropho3 confusion2 anxiety2 fever2 numb1 dysphag2 seizure1 behav2|||এখনই আলাদা ও শান্ত কক্ষ; সংস্পর্শে আসা সবার টিকা।|!|1221|
tetanus|Tetanus|ধনুষ্টঙ্কার|1|trismus3 spasm3 dysphag2 backpain1 neckstiff2|ck+1||আজই ভর্তি: antitoxin, metronidazole, ক্ষত পরিষ্কার।|!|1224|
botul|Botulism|বটুলিজম|1|diplopia3 dysphag3 slurred3 fatigab2 proxweak2 dryeye1 constip1 nausea1|||শ্বাসের ক্ষমতা মাপুন, antitoxin, জরুরি ভর্তি।|!|1225|
diphth|Diphtheria|ডিপথেরিয়া|1|sorethr3 membrane3 fever2 neckswell1 nodes2 hoarse1 dysphag2 dyspnoea1 stridor2|neut+1|<40|সোয়াবের রিপোর্টের অপেক্ষা না করে antitoxin; রোগী আলাদা রাখুন; ECG।|!|367|
pertus|Pertussis (whooping cough)|হুপিং কাশি|1|woolsput3 coughlong2 cough3 nausea2|lym+3 wbc+3||Nasopharyngeal PCR; macrolide।||137|
strepth|Streptococcal tonsillitis / scarlet fever|টনসিলাইটিস|4|sorethr3 fever3 nodes2 rash1 dysphag2 headache1|neut+3 infl+2|<40|Centor score; throat swab; ৩ সপ্তাহ পরে গিঁটে ব্যথা হলে rheumatic fever ভাবুন।||355|
anthrax|Cutaneous anthrax|অ্যানথ্রাক্স|1|skinulcer3 animal3 oedema1 fever1 eschar2|neut+1||কালো ব্যথাহীন ঘা; সোয়াব culture; ciprofloxacin।||368|
leprosy|Leprosy|কুষ্ঠ|2|patchnumb3 numb3 skinulcer2 rash1 jointpain1 enodosum1 epistaxis1 footulc2|||অনুভূতি পরীক্ষা, মোটা স্নায়ু খুঁজুন, slit-skin smear।||369|
cellulit|Cellulitis / erysipelas|সেলুলাইটিস|4|cellul3 fever2 legswell12 chills1 diabhx1|neut+3 infl+3 wbc+2||দাগ দিয়ে সীমানা চিহ্নিত করুন; ব্যথা অনেক বেশি বা দ্রুত ছড়ালে necrotising fasciitis।||1264|
qfever|Q fever|Q জ্বর|1|fever3 headache3 animal3 cough2 rash1 myalgia2 jaundice1|alt+2 plt-1||Coxiella serology; হার্টের ভালভের রোগ থাকলে echo।||372|
toxo|Toxoplasmosis|টক্সোপ্লাজমোসিস|1|nodes3 fatigue1 fever1 vision1 seizure1|lym+1||Toxoplasma IgM/IgG; গর্ভবতী ও HIV রোগীতে গুরুত্ব বেশি।||380|
cholera|Cholera / severe secretory diarrhoea|কলেরা|3|ricewater3 diarrhoea3 nausea2 cramps2 lowbp2 oliguria2 thirst2|cr+2 k-2 hco3-2 hb+1 na-1||এখনই ORS/IV Ringer, পানিশূন্যতার মাত্রা দেখুন।|!|366|aki
gastroent|Acute infective gastroenteritis / food poisoning|পেটের সংক্রমণ (গ্যাস্ট্রোএন্টেরাইটিস)|5|diarrhoea3 nausea3 abdpain3 fever2 fatigue1|neut+1 k-1 cr+1||ORS; জ্বর, রক্ত বা ৭ দিনের বেশি হলে stool culture।||308|
shigella|Bacillary dysentery (Shigella)|রক্ত আমাশয় (শিগেলা)|3|blooddiar3 fever3 abdpain3 rectbleed1 nausea1 tenesm3|neut+2 infl+2||Stool microscopy ও culture; শিশুতে প্রস্রাব কমলে HUS দেখুন।||366|
amoebic|Amoebic dysentery|অ্যামিবিক আমাশয়|3|blooddiar3 abdpain3 diarrhoea2 rlqpain2 wtloss1 bloat1 tenesm2|infl+1 hb-1||তাজা মলে trophozoite, antigen/PCR; সারার আগে steroid নয়।||386|
ala|Amoebic liver abscess|লিভারে অ্যামিবিক ফোঁড়া|2|fever3 ruqpain3 liverbig3 sweat2 chills2 pleurit1 anorexia2 cough1 wtloss1|neut+3 wbc+3 alp+3 infl+3 alb-1|M|USG; Entamoeba serology; metronidazole।|!|386|
giardia|Giardiasis|জিয়ার্ডিয়াসিস|3|diarlong2 diarrhoea3 steator3 bloat3 nausea2 wtloss1 abdpain2|||মলে cyst/antigen; metronidazole বা tinidazole।||387|
hookw|Hookworm infection|বক্রকৃমি|3|pallor3 fatigue3 epigpain1 pica2 oedema1|hb-3 mcv-3 eos+3 fer-3 alb-1||মলে ডিম; albendazole ও আয়রন।||388|ida
strongy|Strongyloidiasis|স্ট্রংগাইলয়েডিয়াসিস|1|abdpain2 diarrhoea2 itch2 wheal2 wtloss1 steroiduse1 cough1|eos+3||Serology, একাধিক মল পরীক্ষা; steroid শুরুর আগে চিকিৎসা।||388|
ascaris|Ascariasis|গোলকৃমি|3|worms3 abdpain3 nausea1 cough1 wheal1|eos+2||মলে ডিম; albendazole; পেট ফুলে বমি হলে obstruction।||389|
pinworm|Threadworm (Enterobius)|সুতাকৃমি|3|analitch3 worms2 insomnia1||<40|সকালে সেলোটেপ পরীক্ষা; পরিবারের সবার চিকিৎসা।||390|
filaria|Lymphatic filariasis|ফাইলেরিয়া (গোদ)|2|elephl3 fever2 nodes2 cellul1 testis2 oedema2 scrswell2|eos+2||রাতের রক্তে microfilaria বা antigen test।||390|
tpe|Tropical pulmonary eosinophilia|ট্রপিক্যাল পালমোনারি ইওসিনোফিলিয়া|2|nightcough3 wheeze3 cough3 dyspnoea2 fever1 wtloss1 nodes1|eos+3 infl+2 wbc+2||Eosinophil >৩০০০, filarial antibody, IgE; DEC।||580|eos
trichin|Trichinosis|ট্রাইকিনোসিস|0|facepuff3 myalgia3 fever3 diarrhoea2|eos+3 ck+3||Serology, muscle biopsy।||392|
toxocara|Toxocariasis (visceral larva migrans)|টক্সোকারিয়াসিস|1|wheeze2 cough2 liverbig2 fever1|eos+3 glob+1|<40|Toxocara serology।||315|
schisto|Schistosomiasis|শিস্টোসোমিয়াসিস|0|haematuria3 fever2 wheal2 liverbig1 blooddiar1|eos+3||বিদেশে (আফ্রিকা) ভ্রমণ; প্রস্রাব/মলে ডিম, serology।||394|
ncc|Neurocysticercosis|মস্তিষ্কে সিস্টিসারকোসিস|1|seizure3 headache2 vision1|eos+1||CT/MRI brain, serology; আগে steroid, পরে albendazole।||397|
hydatid|Hydatid disease (Echinococcus)|হাইডাটিড সিস্ট|1|ruqpain2 liverbig2 abdmass2 animal2 wheal1 jaundice1|eos+2 alp+2||USG/CT; serology; না ভেবে aspiration নয়।||397|
scabies|Scabies|খোসপাঁচড়া|4|nightitch3 itch3 rash3|eos+1||আঙুলের ফাঁকে burrow দেখুন; পরিবারের সবাইকে permethrin।||1123|
fungmuc|Mucormycosis|মিউকরমাইকোসিস|1|diabhx3 facepuff2 headache2 epistaxis2 eyebulge2 vision2 fever2 steroiduse2|glu+3 neut+1||আজই ENT, MRI ও biopsy; amphotericin।|!|400|
histo|Histoplasmosis|হিস্টোপ্লাজমোসিস|1|feverlong3 wtloss3 mouthulcer2 liverbig2 spleen2 cough2 nodes1|hb-2 wbc-2 plt-2 alp+2||Antigen, marrow/biopsy; adrenal দেখুন।||401|
syphilis|Syphilis|সিফিলিস|2|genulcer3 rash2 nodes2 sexrisk3 mouthulcer1 hairloss1 fever1|alp+1 glob+1||VDRL/RPR ও TPHA; HIV পরীক্ষা; সঙ্গীর চিকিৎসা।||412|
gono|Gonorrhoea or chlamydia|গনোরিয়া / ক্ল্যামাইডিয়া|3|discharge3 dysuria3 sexrisk3 testis2 lowabd2 onejoint1|neut+1||NAAT/Gram stain; সঙ্গীর চিকিৎসা; HIV ও syphilis পরীক্ষা।||415|
candvag|Vaginal candidiasis / vaginosis / trichomoniasis|যোনিপথের সংক্রমণ|4|discharge3 dysuria2 itch1 diabhx1|glu+1|F|High vaginal swab; বারবার হলে ডায়াবেটিস দেখুন।||410|
genherp|Genital herpes|যৌনাঙ্গে হারপিস|2|genulcer3 vesicle3 dysuria2 nodes2 sexrisk3 fever1|||PCR swab; aciclovir; HIV পরীক্ষা।||416|
trop_chagas|Trypanosomiasis (African / Chagas)|ট্রিপানোসোমিয়াসিস|0|fever2 nodes2 confusion1 facepuff1 palpit1|hb-1 glob+1||বিদেশ ভ্রমণের ইতিহাস; blood film, serology।||377|
yellowf|Yellow fever / viral haemorrhagic fever|ভাইরাল হেমোরেজিক জ্বর|0|fever3 headache3 myalgia2 jaundice2 haemat1 petechiae2 bleedgum2 sorethr1|wbc-3 plt-3 alt+3 inr+2||২১ দিনের মধ্যে আক্রান্ত দেশে ভ্রমণ থাকলে আলাদা রাখুন ও IEDCR।|!|344|
zika|Zika virus infection|জিকা|1|rash3 fever2 redeye3 jointpain3 headache1|wbc-1 plt-1||PCR (রক্ত ও প্রস্রাব); গর্ভবতী হলে বিশেষ পরামর্শ।||346|
lyme|Lyme disease / relapsing fever|লাইম রোগ / রিল্যাপসিং জ্বর|0|fever2 rash2 facedroop1 jointpain2 headache2|plt-1 alt+1||ভ্রমণ ও পোকার কামড়; blood film, serology।||358|
actinom|Mycetoma|মাইসিটোমা|1|skinulcer3 cellul1 bonepain1|infl+1||পুঁজের দানা পরীক্ষা, X-ray/MRI।||399|
iris_bart|Cat-scratch disease (Bartonella)|ক্যাট-স্ক্র্যাচ রোগ|1|nodes3 fever2 skinulcer1||<40|Bartonella serology/PCR; TB ও lymphoma বাদ দিন।||373|
hep|Acute viral hepatitis (A, E, B)|একিউট ভাইরাল হেপাটাইটিস|4|jaundice3 anorexia3 nausea3 darkurine3 fatigue3 fever2 ruqpain2 liverbig2 palestool1 itch1 jointpain1|alt+3 bil+3 hev+2 hav+2 hbsag+2 inr+1 alp+1||HAV IgM, HEV IgM, HBsAg, anti-HBc IgM, INR; গর্ভবতী বা INR বেশি হলে ভর্তি।||903|hep,hbv
yaws|Endemic treponematoses (yaws)|ইয়জ|0|skinulcer3 bonepain1||<30|TPHA/VDRL।||356|
ida|Iron deficiency anaemia|আয়রন ঘাটতির রক্তশূন্যতা|5|pallor3 fatigue3 pica3 exdysp2 palpit2 tongue2 menorr2 hairloss1 dizzy2 melaena1 dysphag1 nsaid1 postpart1 headache1 nails2|hb-3 mcv-3 fer-3 plt+1||Ferritin; রক্তক্ষরণের উৎস: মাসিক, পাকস্থলী, কৃমি; ৫০-এর উপরে endoscopy/colonoscopy।||972|ida,idef
mega|Megaloblastic anaemia (B12 / folate deficiency)|B12 / ফোলেট ঘাটতির রক্তশূন্যতা|2|pallor3 fatigue3 tongue3 numb2 unsteady2 memory1 diarrhoea1 wtloss1 jaundice1 anorexia1 pigment1|hb-3 mcv+3 b12-3 ldh+2 bil+1 wbc-1 plt-1||B12, folate, blood film; স্নায়ুর লক্ষণ থাকলে আগে B12 দিন।||974|b12,fol,macro
thal|β-thalassaemia / HbE disease|থ্যালাসেমিয়া|3|pallor3 spleen3 transf3 jaundice2 famhx3 sleepfly2 bonepain1 fatigue2 liverbig2|hb-3 mcv-3 bil+2 ret+2 fer+2|<40|Hb electrophoresis/HPLC; পরিবারের সবার পরীক্ষা; ferritin।||984|btm
thaltrait|Thalassaemia or HbE trait|থ্যালাসেমিয়া/HbE বাহক|3|famhx2 pallor1 fatigue1|mcv-3 hb-1||Hb electrophoresis; বিয়ের আগে সঙ্গীর পরীক্ষা; অকারণে আয়রন নয়।||984|btt,thal
sickle|Sickle-cell disease|সিকেল সেল রোগ|1|bonepain3 pallor3 jaundice2 pleurit2 famhx3 abdpain2 recinf1 skinulcer1 dactyl1 legulc1|hb-3 ret+3 bil+2||Hb electrophoresis; fluid, oxygen, ব্যথা কমানো।||982|hbs
aiha|Haemolytic anaemia (autoimmune, G6PD, spherocytosis)|হিমোলাইটিক রক্তশূন্যতা|2|pallor3 jaundice3 darkurine2 fatigue3 spleen2 drughx2 famhx2 exdysp2|hb-3 ret+3 bil+3 ldh+3||Blood film, Coombs, G6PD (attack-এর পরে), LDH।||978|haem
aplastic|Aplastic anaemia|অ্যাপ্লাস্টিক অ্যানিমিয়া|1|pallor3 fatigue3 pallbruise3 petechiae3 bleedgum2 recinf2 drughx1 fever1 epistaxis2|hb-3 wbc-3 plt-3 ret-3||Bone marrow trephine; ওষুধের ইতিহাস।|!|1004|pan
leuk|Acute leukaemia|একিউট লিউকেমিয়া|2|pallor3 fever3 fatigue3 petechiae3 pallbruise3 bleedgum3 bonepain2 nodes2 spleen2 recinf2 epistaxis2 wtloss2 menorr1 toothgum1|hb-3 plt-3 wbc+2 wbc-1 ldh+2 ua+2||আজই blood film, এরপর bone marrow।|!|985|leuk
cml|Chronic myeloid leukaemia|ক্রনিক মাইলয়েড লিউকেমিয়া|1|spleen3 fatigue3 wtloss2 satiety2 sweat2 abdmass2 bigtoe1|wbc+3 neut+3 plt+2 hb-2 ua+2 ldh+2|>30|Film, BCR-ABL PCR, marrow।||990|cml
cll|Chronic lymphocytic leukaemia|ক্রনিক লিম্ফোসাইটিক লিউকেমিয়া|1|nodes3 fatigue2 recinf2 spleen2 nsweat1 wtloss1|lym+3 wbc+3 hb-1 plt-1|>50|Film, immunophenotyping।||992|cll
lymphoma|Lymphoma|লিম্ফোমা|2|nodes3 feverlong2 nsweat3 wtloss3 itch2 spleen2 fatigue2 abdmass1 cough1|ldh+2 hb-2 infl+2 lym-1 alp+1 eos+1||Lymph node excision biopsy; CT/PET; TB বাদ দিন।||994|
mm|Multiple myeloma|মাল্টিপল মায়েলোমা|2|backpain3 bonepain3 fatigue3 pallor2 fracture2 recinf2 thirst1 constip1 wtloss2 legweak1|hb-3 infl+3 cr+2 ca+2 glob+3 alb-1|>50|Serum protein electrophoresis, free light chain, X-ray/MRI, marrow।|!|1001|mm
mds|Myelodysplastic syndrome|মাইলোডিসপ্লাস্টিক সিনড্রোম|1|fatigue3 pallor3 recinf2 pallbruise2|hb-3 mcv+2 wbc-2 plt-2|>60|B12/folate দেখে bone marrow।||993|
mf|Myelofibrosis|মাইলোফাইব্রোসিস|1|spleen3 fatigue3 satiety2 wtloss2 nsweat2 abdmass1|hb-3 ldh+2 wbc+1 ua+1|>50|Film (teardrop), JAK2, trephine।||1005|
pv|Polycythaemia vera|পলিসাইথেমিয়া ভেরা|1|headache2 itch3 dizzy2 spleen2 clot2 bigtoe1 flushing2 hightbp1|hb+3 plt+2 wbc+2|>40|JAK2, EPO, SpO₂; রক্ত জমাটের ঝুঁকি।||1002|poly
et|Essential thrombocythaemia|এসেনশিয়াল থ্রম্বোসাইথেমিয়া|1|clot2 numb1 headache1 epistaxis1 spleen1|plt+3|>40|CRP/ferritin দেখে JAK2, CALR।||1003|et
itp|Immune thrombocytopenia (ITP)|ITP|2|petechiae3 pallbruise3 epistaxis2 bleedgum2 menorr2|plt-3||Film, HIV/HCV, ANA; ডেঙ্গু বাদ দিন; রক্তপাত হলে জরুরি।||1006|itp
ttp|Thrombotic microangiopathy (TTP / HUS)|TTP / HUS|1|petechiae2 confusion2 pallor3 fever2 oliguria2 blooddiar2 seizure1 jaundice2|plt-3 hb-3 cr+2 ldh+3 bil+2||আজই film-এ schistocyte; plasma exchange; platelet দেবেন না।|!|1013|tma
haemoph|Haemophilia|হিমোফিলিয়া|1|haemarth3 bleedlong3 famhx3 pallbruise2 onejoint1|||APTT, factor VIII/IX; IM injection ও NSAID নয়।||1007|
vwd|von Willebrand disease|ভন উইলেব্র্যান্ড রোগ|1|epistaxis3 menorr3 pallbruise3 bleedlong3 famhx2 bleedgum2|hb-1||vWF antigen/activity, factor VIII, APTT।||1009|
aps|Antiphospholipid syndrome|অ্যান্টিফসফোলিপিড সিনড্রোম|1|clot3 kneckulc3 legswell12 rash1 weakside1 livedo2|plt-2 ana+1|F|Lupus anticoagulant, anticardiolipin, β2GP1 (১২ সপ্তাহ পর আবার)।||1013|
dvt|Deep vein thrombosis|পায়ের গভীর শিরায় রক্ত জমাট (DVT)|3|legswell13 immob3 clot2 cellul1 oedema1 postpart1|||আজই Wells score, D-dimer, Doppler USG।|!|172|
hit|Heparin-induced thrombocytopenia|হেপারিনজনিত প্লেটলেট কমা|0|drughx3 clot3 legswell12|plt-3||Heparin বন্ধ, 4Ts score।|!|970|
neutrop|Drug-induced or other neutropenia / agranulocytosis|নিউট্রোফিল কমা (অ্যাগ্রানুলোসাইটোসিস)|1|fever3 sorethr3 mouthulcer3 drughx3 recinf2|neut-3 wbc-3||জ্বর থাকলে জরুরি: culture ও IV antibiotic; carbimazole বা clozapine বন্ধ।|!|956|neutro
hypersp|Hypersplenism / portal hypertension|প্লীহাজনিত রক্তকণিকা কমা|1|spleen3 fatigue1 pallbruise1 alcohol1|plt-3 wbc-2 hb-2||USG liver-spleen, portal vein; endoscopy।||957|
cirr|Cirrhosis / decompensated chronic liver disease|লিভার সিরোসিস|3|ascites3 jaundice2 oedema2 fatigue3 wtloss2 anorexia2 pallbruise2 spleen3 haemat1 gynaeco1 confusion1 liverbig1 alcohol1 itch1 libido1 satiety1 swellall1|plt-3 alb-3 inr+2 bil+2 glob+2 alt+2 na-2 hbsag+2 hcv+1 hb-2||USG, endoscopy (varices), HBsAg/HCV, ascitic tap; AFP।||898|cirr
chronhep|Chronic hepatitis B or C|দীর্ঘস্থায়ী হেপাটাইটিস B / C|3|fatigue3 ruqpain1 anorexia1 jaundice1 jointpain1 transf1 famhx1|alt+3 hbsag+3 hcv+3 bil+1||HBV DNA/HBeAg বা HCV RNA; FibroScan; HCC screening।||905|hbv,hcv
alf|Acute liver failure|একিউট লিভার ফেইলিওর|1|jaundice3 confusion3 nausea2 pallbruise2 drughx2 anorexia2|inr+3 alt+3 bil+3 glu-2 cr+1||আজই ICU/লিভার সেন্টার; paracetamol-এর ইতিহাস; গ্লুকোজ দেখুন।|!|891|alf
hepenc|Hepatic encephalopathy|হেপাটিক এনসেফালোপ্যাথি|2|confusion3 tremor2 insomnia2 jaundice2 ascites3 constip2 slurred1 behav2|alb-3 inr+2 bil+2 plt-2 na-2 k-1||কারণ খুঁজুন: সংক্রমণ, রক্তক্ষরণ, কোষ্ঠকাঠিন্য; lactulose।|!|897|
sbp|Spontaneous bacterial peritonitis|অ্যাসাইটিসে সংক্রমণ (SBP)|1|ascites3 fever2 abdpain3 confusion2|neut+2 alb-3 infl+2 cr+1 plt-2||আজই ascitic tap: neutrophil >২৫০/mm³।|!|896|
masld|Steatotic (fatty) liver disease|ফ্যাটি লিভার|4|wtgain3 fatigue2 ruqpain2 liverbig2 diabhx2|alt+3 alp+1 tg+2 glu+2 chol+1 fer+1||USG, FIB-4, HBsAg/HCV; ওজন কমানো।||911|fatty
alcliv|Alcohol-related liver disease|মদ্যপানজনিত লিভার রোগ|1|alcohol3 jaundice2 liverbig2 fever1 anorexia2 ascites1 tremor1 numb1|alt+2 alp+3 mcv+2 bil+2 inr+1 alb-1||AST:ALT >২; মদ বন্ধ; Glasgow alcoholic hepatitis score।||914|ald
aih|Autoimmune hepatitis|অটোইমিউন হেপাটাইটিস|1|fatigue3 jaundice2 jointpain3 anorexia2 amenorr2 rash1 fever1|alt+3 glob+3 ana+3 bil+2|F|ANA, ASMA, IgG, liver biopsy।||916|
pbc|Primary biliary cholangitis|প্রাইমারি বিলিয়ারি কোল্যাঞ্জাইটিস|1|itch3 fatigue3 dryeye2 jaundice1 pigment1 ruqpain1 bonepain1 xanth1|alp+3 chol+2 bil+1|F>35|AMA, IgM, USG।||917|chol
psc|Primary sclerosing cholangitis|প্রাইমারি স্ক্লেরোজিং কোল্যাঞ্জাইটিস|1|itch3 jaundice2 fatigue2 blooddiar2 ruqpain2 fever1 wtloss1|alp+3 bil+2||MRCP; colonoscopy।||919|chol
hcc|Hepatocellular carcinoma|লিভার ক্যান্সার (HCC)|2|wtloss3 ruqpain3 abdmass3 liverbig3 anorexia3 ascites2 jaundice1 fever1|alp+2 alt+2 hbsag+2 alb-2 plt-1 ca+1|>35|AFP, triphasic CT/MRI।||920|
livmets|Liver metastases|লিভারে ছড়ানো ক্যান্সার|2|wtloss3 liverbig3 anorexia3 ruqpain2 jaundice1 ascites1 hiccup1|alp+3 ldh+2 hb-2 alb-1|>45|USG/CT, মূল ক্যান্সার খুঁজুন।||923|
pyoabs|Pyogenic liver abscess|লিভারে পুঁজ|2|fever3 chills3 ruqpain3 liverbig2 wtloss2 jaundice1 diabhx2 anorexia2 pleurit1|neut+3 wbc+3 alp+3 infl+3 alb-2||USG/CT, blood culture, drainage।|!|910|
haemochr|Haemochromatosis|হিমোক্রোম্যাটোসিস|1|pigment3 fatigue2 jointpain2 diabhx2 libido2 liverbig2|fer+3 alt+1 glu+2|M>35|Transferrin saturation, HFE, MRI।||926|iron
wilson|Wilson disease|উইলসন রোগ|1|tremor3 jaundice2 slurred2 memory1 lowmood1 chorea2 famhx2 ascites1|alt+2 hb-1 bil+1 alp-1|<40|Ceruloplasmin, ২৪ ঘণ্টার urine copper, KF ring।||926|
gilbert|Gilbert syndrome|গিলবার্ট সিনড্রোম|2|jaundice3 famhx1|bil+3||Direct bilirubin, CBC, LFT স্বাভাবিক হলে ভয়ের কিছু নেই।||927|gilb
buddch|Budd–Chiari syndrome|বাড-কিয়ারি সিনড্রোম|1|ascites3 ruqpain3 liverbig3 clot2 jaundice1|alb-1 alt+2||Doppler USG; রক্ত জমাটের কারণ খুঁজুন।|!|929|
gallst|Biliary colic (gallstones)|পিত্তথলির পাথর|4|ruqpain3 epigpain3 nausea3 bloat1 shoulder1|alp+1||USG; fatty খাবার কমান; surgery পরামর্শ।||933|
cholecys|Acute cholecystitis|পিত্তথলির প্রদাহ|3|ruqpain3 fever3 nausea3 epigpain2 jaundice1|neut+3 wbc+3 infl+3 alp+1 alt+1||USG, Murphy sign; IV antibiotic, surgery।|!|934|
cholang|Choledocholithiasis / acute cholangitis|পিত্তনালির পাথর / সংক্রমণ|2|jaundice3 fever3 chills3 ruqpain3 darkurine3 palestool2 itch2 lowbp1 confusion1|bil+3 alp+3 neut+3 infl+3 alt+2 amy+1||আজই USG/MRCP, culture, antibiotic; ERCP।|!|935|chol
obstjaun|Malignant bile duct obstruction (pancreatic / biliary cancer)|ক্যান্সারে পিত্তনালি বন্ধ|2|jaundice3 wtloss3 itch3 palestool3 darkurine3 anorexia3 epigback2 diabhx1 abdmass1|bil+3 alp+3 glu+1 hb-1 alb-1|>45|USG, pancreatic protocol CT, CA 19-9।|!|873|chol
drugliver|Drug-induced liver injury (incl. TB drugs)|ওষুধজনিত লিভার ক্ষতি|2|drughx3 jaundice3 nausea2 itch2 rash1 anorexia2 fever1|alt+3 bil+2 alp+2 eos+1||সন্দেহের ওষুধ বন্ধ; INR; viral marker।||924|hep
gerd|Gastro-oesophageal reflux disease|গ্যাস্ট্রো-ইসোফেজিয়াল রিফ্লাক্স|5|heartburn3 epigpain2 chestpain1 nightcough1 hoarse1 wtgain1 dysphag1 hiccup1 regurg3|||PPI ৪–৮ সপ্তাহ; গিলতে কষ্ট, ওজন কমা বা রক্তশূন্যতা থাকলে endoscopy।||824|
pud|Peptic ulcer disease|পেপটিক আলসার|4|epigpain3 nausea2 melaena2 haemat1 nsaid3 bloat1 smoker1 satiety1|hb-2 mcv-1 fer-1||H. pylori পরীক্ষা, endoscopy; NSAID বন্ধ।||831|
ugib|Acute upper GI bleeding|পাকস্থলী থেকে রক্তক্ষরণ|3|haemat3 melaena3 dizzy2 syncope2 lowbp2 nsaid2 pallor2 ascites1 alcohol1|hb-3 cr+1 plt-1||আজই ভর্তি, ২টি IV line, cross-match, endoscopy; Blatchford score।|!|815|
fdysp|Functional dyspepsia|ফাংশনাল ডিসপেপসিয়া|4|epigpain3 satiety3 bloat3 nausea2 anxiety1 heartburn1||<55|H. pylori পরীক্ষা; সতর্ক লক্ষণ থাকলে endoscopy।||865|
gastca|Gastric carcinoma|পাকস্থলীর ক্যান্সার|2|wtloss3 anorexia3 epigpain3 satiety3 nausea2 dysphag1 melaena1 haemat1 abdmass1 nodes1 pallor2|hb-3 mcv-2 fer-2 alb-1|>45|দ্রুত endoscopy ও biopsy, CT।|!|835|
oesca|Oesophageal carcinoma|খাদ্যনালির ক্যান্সার|2|dysphag3 wtloss3 hoarse1 chestpain1 smoker2 anorexia2 cough1 regurg1|hb-2 alb-1|>45|দ্রুত endoscopy ও biopsy, CT।|!|828|
achal|Achalasia or oesophageal dysmotility|অ্যাকালেসিয়া|1|dysphag3 chestpain2 wtloss2 nightcough2 heartburn1 regurg3|||Endoscopy, barium swallow, manometry।||829|
coeliac|Coeliac disease|সিলিয়াক রোগ|1|diarlong3 wtloss2 bloat3 fatigue3 steator2 mouthulcer2 sleepfly2 vesicle1 bonepain1|hb-3 fer-3 mcv-1 vitd-2 ca-1 alb-1 alt+1||tTG IgA ও total IgA, duodenal biopsy।||838|
tropsp|Tropical sprue / small bowel bacterial overgrowth|ট্রপিক্যাল স্প্রু / SIBO|1|diarlong3 steator3 wtloss3 bloat3 tongue2 anorexia2 oedema1|hb-2 mcv+2 b12-2 alb-2||Stool, B12/folate, duodenal biopsy, breath test।||839|
ibd_uc|Ulcerative colitis|আলসারেটিভ কোলাইটিস|2|blooddiar3 diarlong3 rectbleed3 abdpain2 wtloss1 jointpain1 enodosum1 mouthulcer1 fever1 eyepain1 tenesm3|hb-2 infl+2 plt+2 alb-1 fer-2||Calprotectin, colonoscopy ও biopsy; সংক্রমণ বাদ দিন।||855|
crohn|Crohn disease|ক্রোনস রোগ|1|abdpain3 diarlong3 wtloss3 rlqpain3 fever1 mouthulcer2 abdmass1 jointpain1 enodosum1|infl+3 hb-2 plt+2 alb-2 b12-1 fer-1||Calprotectin, ileocolonoscopy; আমাদের দেশে intestinal TB আগে বাদ দিন।||855|
abdtb|Abdominal tuberculosis|পেটের যক্ষ্মা|2|abdpain3 feverlong3 wtloss3 ascites2 rlqpain2 diarlong2 nsweat2 abdmass2 anorexia2 tbcontact2 evefever3 constip1|infl+3 hb-2 alb-2 lym-1||USG/CT, ascitic ADA, ileocolonoscopy biopsy ও GeneXpert।||558|
crc|Colorectal cancer|বৃহদন্ত্রের ক্যান্সার|2|bowelchg3 rectbleed3 wtloss2 abdpain2 pallor2 abdmass1 constip2 diarrhoea1 fatigue1 tenesm2|hb-3 mcv-2 fer-3 alp+1|>45|দ্রুত colonoscopy, CEA, CT।|!|846|
ibs|Irritable bowel syndrome|IBS|5|abdpain3 bloat3 constip2 diarrhoea2 diarlong2 anxiety2 tenesm2||<50|ওজন কমা, রক্ত, রাতে ঘুম ভাঙা পায়খানা না থাকলে; CBC, CRP, calprotectin, tTG।||866|
divert|Diverticular disease|ডাইভার্টিকুলার রোগ|1|lowabd3 constip2 rectbleed2 fever2|neut+2 infl+2|>50|তীব্র হলে CT; পরে colonoscopy।||850|
piles|Haemorrhoids or anal fissure|পাইলস / ফিশার|4|rectbleed3 constip3 analitch2|hb-1||Proctoscopy; ৪০-এর উপরে হলে colonoscopy ভাবুন।||852|
pancr|Acute pancreatitis|একিউট প্যানক্রিয়াটাইটিস|2|epigback3 nausea3 epigpain3 fever1 lowbp1 alcohol1 jaundice1|amy+3 wbc+2 infl+2 glu+2 ca-2 alt+1 tg+1||Lipase, USG (পাথর), TG, Ca; fluid, ভর্তি।|!|869|panc
chrpanc|Chronic pancreatitis|দীর্ঘস্থায়ী প্যানক্রিয়াটাইটিস|2|epigback3 steator3 wtloss3 diabhx2 alcohol2 epigpain3|glu+2 alp+1 vitd-1||CT, faecal elastase; enzyme দিন।||871|
panca|Pancreatic carcinoma|অগ্ন্যাশয়ের ক্যান্সার|2|wtloss3 epigback3 jaundice2 anorexia3 diabhx2 epigpain2 itch1|alp+2 bil+2 glu+2 hb-1|>50|Contrast CT, CA 19-9।|!|873|
append|Acute appendicitis|অ্যাপেন্ডিসাইটিস|4|rlqpain3 abdpain2 anorexia3 nausea3 fever2|wbc+3 neut+3 infl+2||আজই surgeon; USG/CT; নারীর pregnancy test।|!|226|
perit|Bowel obstruction or perforation|অন্ত্র বন্ধ বা ছিদ্র|2|abdpain3 nausea3 constip2 ascites2 epigpain2 lowbp2 fever1|neut+2 wbc+2 cr+1 infl+2||আজই erect X-ray, surgeon।|!|226|
ischbow|Mesenteric ischaemia|অন্ত্রে রক্ত চলাচল বন্ধ|1|abdpain3 blooddiar2 irregpul3 nausea2 wtloss1|wbc+3 hco3-2|>55|আজই CT angiography।|!|843|
eosge|Eosinophilic gastroenteritis|ইওসিনোফিলিক গ্যাস্ট্রোএন্টেরাইটিস|1|abdpain2 diarrhoea2 nausea2 wheeze1|eos+3 alb-1||কৃমি বাদ দিয়ে biopsy।||842|
zes|Zollinger–Ellison syndrome|জোলিঞ্জার-এলিসন সিনড্রোম|0|epigpain3 diarrhoea2 haemat1|ca+1||Fasting gastrin।||834|
net|Neuroendocrine tumour / carcinoid syndrome|কার্সিনয়েড সিনড্রোম|0|flushing3 diarrhoea3 wheeze2 abdpain2 murmur1|alp+1||২৪ ঘণ্টার urine 5-HIAA, CT।||732|
whipple|Whipple disease|হুইপল রোগ|0|jointpain3 diarlong2 wtloss3 fever1 nodes1|infl+2 alb-1|M|Duodenal biopsy PAS, PCR।||840|
candoes|Oral or oesophageal candidiasis|মুখ বা খাদ্যনালির ছত্রাক|2|mouthulcer3 dysphag2 diabhx2 steroiduse2 recinf1|glu+1 lym-1||কারণ খুঁজুন: ডায়াবেটিস, HIV, inhaler।||823|
aphth|Recurrent aphthous ulcer|বারবার মুখে ঘা|4|mouthulcer3|||৩ সপ্তাহের বেশি থাকলে biopsy; Hb, B12, folate, ferritin।||822|
functcons|Functional or drug-induced constipation|সাধারণ কোষ্ঠকাঠিন্য|4|constip3 bloat2 drughx1 abdpain1|||TSH, Ca দেখুন; ৫০-এর পর নতুন হলে colonoscopy।||821|
uti|Cystitis (lower urinary tract infection)|প্রস্রাবে সংক্রমণ|5|dysuria3 frequency3 lowabd2 haematuria2 fever1 incont1|neut+1|F|Urine R/E ও culture; পুরুষ হলে prostate দেখুন।||640|
pyelo|Acute pyelonephritis|কিডনিতে সংক্রমণ|3|fever3 chills3 loinpain3 dysuria2 nausea2 frequency2 diabhx1|neut+3 wbc+3 infl+3 cr+1||Urine ও blood culture, USG; বমি বা গর্ভাবস্থায় ভর্তি।||640|bact
stone|Renal or ureteric stone|কিডনির পাথর|4|coliclo3 loinpain3 haematuria3 nausea2 dysuria1|ua+1 ca+1 cr+1||Urine R/E, CT KUB; জ্বর বা কম প্রস্রাব হলে আজই urology।||644|
aki|Acute kidney injury|একিউট কিডনি ইনজুরি|3|oliguria3 nausea2 diarrhoea2 confusion1 drughx2 nsaid2 dyspnoea1 oedema1 lowbp2|cr+3 k+2 hco3-2 phos+1||আগের creatinine, urine R/E, USG (obstruction), K; ওষুধ ঠিক করুন।|!|626|aki
ckd|Chronic kidney disease|দীর্ঘস্থায়ী কিডনি রোগ|3|fatigue3 oedema2 hightbp3 anorexia2 nausea2 itch2 pallor2 polyuria1 diabhx2 cramps1 facepuff1 hiccup1 swellall1|cr+3 hb-2 phos+2 ca-2 pth+2 k+1 hco3-1 acr+2||USG, urine ACR, K, PTH; BP ও sugar নিয়ন্ত্রণ।||629|ckd,renalan,acr
neph|Nephrotic syndrome|নেফ্রোটিক সিনড্রোম|2|facepuff3 oedema3 frothy3 ascites2 fatigue1 recinf1 swellall3|alb-3 chol+3 acr+3 tg+2||২৪ ঘণ্টার urine protein/ACR, urine microscopy, biopsy পরামর্শ।||610|neph
nephritic|Acute glomerulonephritis (nephritic syndrome)|একিউট গ্লোমেরুলোনেফ্রাইটিস|2|haematuria3 darkurine3 facepuff3 hightbp3 oliguria3 oedema2 sorethr1 headache1 swellall1|cr+3 infl+1||Urine microscopy (RBC cast), C3/C4, ANA, ANCA, ASO।|!|613|
iga|IgA nephropathy|IgA নেফ্রোপ্যাথি|2|haematuria3 darkurine2 sorethr2 hightbp2 frothy1|cr+1 acr+1||Urine microscopy, ACR, BP; biopsy পরামর্শ।||615|
adpkd|Polycystic kidney disease|পলিসিস্টিক কিডনি|1|abdmass3 hightbp3 loinpain3 haematuria2 famhx3|cr+2 hb+1||USG; পরিবারের পরীক্ষা।||620|
ras|Renal artery stenosis|কিডনির ধমনি সরু|1|hightbp3 suddysp2 claudic2 drughx1 smoker2|cr+2 k-2|>45|CT/MR angiography; ACE inhibitor-এ creatinine বাড়লে ভাবুন।||622|
ain|Acute interstitial nephritis|ইন্টারস্টিশিয়াল নেফ্রাইটিস|1|drughx3 rash2 fever2 jointpain1 oliguria1|cr+3 eos+2||ওষুধ বন্ধ (PPI, antibiotic, NSAID); biopsy।||618|
rcc|Renal cell carcinoma|কিডনির ক্যান্সার|1|haematuria3 loinpain3 abdmass2 wtloss2 feverlong1|hb-1 hb+1 ca+1 infl+2 alp+1|>45|USG, CT।|!|648|
bladca|Bladder or urothelial cancer|মূত্রথলির ক্যান্সার|2|haematuria3 smoker3 frequency1 dysuria1|hb-1|>45|ব্যথাহীন প্রস্রাবে রক্ত হলে cystoscopy ও CT urogram।|!|649|
bpe|Benign prostatic enlargement|প্রোস্টেট বড়|4|poorflow3 frequency3 polyuria1 dysuria1 incont1 suddret2|cr+1|M>50|DRE, PSA, USG residual volume।||650|
prosca|Prostate cancer|প্রোস্টেট ক্যান্সার|2|poorflow3 bonepain2 backpain2 frequency2 wtloss1 haematuria1 suddret1|alp+2 hb-1|M>55|PSA, DRE, MRI।||651|
prostatitis|Prostatitis / epididymo-orchitis|প্রোস্টেট বা অণ্ডকোষের সংক্রমণ|2|testis3 dysuria3 fever2 lowabd2 discharge1 scrswell2|neut+2 infl+2|M|Urine culture, NAAT; হঠাৎ তীব্র অণ্ডকোষ ব্যথা হলে torsion, আজই surgeon।||642|
testca|Testicular tumour|অণ্ডকোষের টিউমার|1|testis3 gynaeco1 scrswell2|ldh+1|M<50|USG, AFP, β-hCG, LDH।||653|
retrofib|Urinary tract obstruction / retroperitoneal fibrosis|মূত্রনালিতে বাধা|1|oliguria3 loinpain3 poorflow2 hightbp1 lowabd1 suddret1|cr+3 k+2||আজই USG; catheter বা nephrostomy।|!|647|aki
rta|Renal tubular acidosis|রেনাল টিউবুলার অ্যাসিডোসিস|1|proxweak2 bonepain2 loinpain1 cramps1|hco3-3 k-3 alp+1||Urine pH, anion gap।||674|acid
dm|Diabetes mellitus|ডায়াবেটিস|5|polyuria3 thirst3 wtloss2 fatigue2 appetiteup2 vision1 discharge1 recinf2 numb1 itch1 famhx2 skinulcer1 drymouth2 gangr1 footulc1|glu+3 tg+1||HbA1c, FBS; ACR, চোখ ও পা পরীক্ষা।||754|dm,pre
dka|Diabetic ketoacidosis / hyperosmolar state|ডায়াবেটিক কিটোঅ্যাসিডোসিস / HHS|2|thirst3 polyuria3 nausea3 abdpain2 dyspnoea2 confusion3 diabhx2 wtloss2 lowbp2 drymouth2|glu+3 hco3-3 k+2 na-1 cr+2 wbc+1||এখনই ketone, venous gas, K; IV saline ও insulin।|!|767|dka,hhs
hypogly|Hypoglycaemia|রক্তে চিনি কমা|2|sweat3 tremor3 confusion3 palpit2 appetiteup2 seizure1 diabhx3 syncope1|glu-3||এখনই গ্লুকোজ দিন; sulfonylurea হলে ভর্তি রাখুন।|!|768|hypog
graves|Thyrotoxicosis (Graves disease, toxic goitre)|থাইরয়েড বেশি কাজ (হাইপারথাইরয়েড)|3|wtloss3 palpit3 heat3 tremor3 anxiety3 appetiteup3 neckswell3 diarrhoea2 eyebulge2 sweat3 irregpul1 proxweak1 amenorr1 insomnia2 dyspnoea1 wasting1 mania1|tsh-3 ft4+3 alp+1 ca+1 alt+1||TSH, FT4, FT3, TSH receptor antibody; ECG।||694|hyper,subhyper
hypothy|Hypothyroidism|থাইরয়েড কম কাজ (হাইপোথাইরয়েড)|4|fatigue3 wtgain3 cold3 constip3 dryskin3 hairloss2 menorr2 lowmood2 hoarse2 neckswell2 facepuff2 myalgia1 numb1 memory1 infert1 amenorr1|tsh+3 ft4-3 chol+2 hb-1 mcv+1 ck+2 na-1||TSH, FT4, anti-TPO।||697|hypo,subhypo
thyroiditis|Subacute (de Quervain) thyroiditis|সাবএকিউট থাইরয়েডাইটিস|1|neckpainth3 fever2 palpit2 neckswell2 sorethr1 tremor1|infl+3 tsh-3 ft4+2||ESR, TSH, uptake scan; NSAID বা steroid।||698|
thynod|Thyroid nodule, goitre or cancer|থাইরয়েডে গোটা / গলগণ্ড|3|neckswell3 hoarse1 dysphag1 nodes1 stridor1|||TSH, USG (TI-RADS), FNAC।||702|
cushing|Cushing syndrome|কুশিং সিনড্রোম|1|moonface3 wtgain3 striae3 hightbp3 proxweak3 pallbruise2 hirsut2 diabhx2 amenorr2 steroiduse3 lowmood1 fracture1 pigment1|glu+2 k-2 neut+1 eos-1 lym-1||Steroid ইতিহাস; overnight dexamethasone test, urine cortisol।||723|
addison|Adrenal insufficiency (Addison)|অ্যাডিসন রোগ|1|fatigue3 wtloss3 pigment3 posthypo3 nausea2 abdpain2 lowbp2 anorexia3 steroiduse2 dizzy2 diarrhoea1 tbcontact1|na-3 k+3 glu-1 eos+1 ca+1 cr+1||সকালের cortisol, synacthen test; shock হলে আগে hydrocortisone।|!|726|addi
conn|Primary aldosteronism|প্রাইমারি অ্যালডোস্টেরনিজম|1|hightbp3 cramps2 proxweak2 polyuria1 headache1|k-3 na+1 hco3+2||Aldosterone:renin ratio।||729|hypok
phaeo|Phaeochromocytoma|ফিওক্রোমোসাইটোমা|1|paroxbp3 hightbp3 headache2 sweat3 palpit3 anxiety2 wtloss1 famhx1|glu+1||Plasma/urine metanephrine; আগে β-blocker নয়।||730|
hpt|Primary hyperparathyroidism / hypercalcaemia|প্যারাথাইরয়েড বেশি / ক্যালসিয়াম বেশি|1|thirst2 polyuria2 constip2 bonepain2 coliclo2 fatigue2 lowmood2 nausea2 confusion1 fracture1 epigpain1|ca+3 pth+3 phos-2 alp+1||PTH, Ca আবার, vitamin D; PTH কম হলে ক্যান্সার খুঁজুন।||720|hpt,hyca
hypocal|Hypocalcaemia / hypoparathyroidism|ক্যালসিয়াম কম / হাইপোপ্যারাথাইরয়েড|2|spasm3 numb3 cramps3 seizure1 anxiety1 stridor1 twitch1|ca-3 phos+2 mg-1 pth-1||Mg, PTH, vitamin D; tetany হলে IV calcium; ECG QT।|!|719|hypoca
vitdd|Vitamin D deficiency / osteomalacia or rickets|ভিটামিন D কমা / অস্টিওম্যালেসিয়া|4|bonepain3 proxweak3 myalgia2 backpain2 fatigue2 fracture1 sleepfly1|vitd-3 alp+3 ca-2 phos-2 pth+2||25-OH vitamin D, Ca, phosphate, ALP, PTH।||1082|vitd
acromeg|Acromegaly|অ্যাক্রোমেগালি|1|acral3 headache2 sweat2 hightbp2 jointpain2 snore2 diabhx1 numb1 bitemp1|glu+2 phos+1||IGF-1, glucose-GH test, pituitary MRI।||739|
prolact|Hyperprolactinaemia / prolactinoma|প্রোল্যাকটিন বেশি|2|galact3 amenorr3 infert3 libido3 headache1 bitemp1 drughx1|||Prolactin, TSH, pregnancy test, MRI।||738|
hypopit|Hypopituitarism|পিটুইটারি কম কাজ (Sheehan-সহ)|1|fatigue3 amenorr3 libido3 cold2 postpart3 pallor2 lowbp2 wtloss1 headache1 bitemp1 hairloss1|na-3 ft4-3 glu-2 hb-2 tsh-1||Cortisol, FT4, LH/FSH, MRI; আগে steroid, পরে thyroxine।||735|sec
di|AVP deficiency or resistance (diabetes insipidus)|ডায়াবেটিস ইনসিপিডাস|1|polyuria3 thirst3 fatigue1 drymouth1|na+3 ca+1||Urine ও serum osmolality, water deprivation test।||740|hyperna
siadh|Hyponatraemia / SIADH|সোডিয়াম কম (SIADH)|2|confusion3 nausea2 headache2 seizure2 drughx2 fatigue2 smoker1 hiccup1|na-3||Urine Na ও osmolality; ওষুধ, ফুসফুস ও মস্তিষ্কের কারণ; ধীরে ঠিক করুন।|!|664|hypona
hypokal|Hypokalaemia / periodic paralysis|পটাশিয়াম কম|2|legweak3 proxweak3 cramps3 palpit2 constip2 diarrhoea2 drughx1 ascweak1|k-3 mg-1||ECG, Mg; diuretic, বমি, ডায়রিয়া, thyroid (TSH)।|!|669|hypok
pcos|Polycystic ovary syndrome|PCOS|4|amenorr3 hirsut3 wtgain3 infert2 pigment1 hairloss1|glu+1 tg+1|F<45|Testosterone, LH/FSH, prolactin, TSH, pelvic USG, OGTT।||715|
menop|Menopause|মেনোপজ|3|flushing3 sweat2 amenorr3 insomnia2 lowmood1 libido1 palpit1||F>42|৪৫-এর উপরে লক্ষণই যথেষ্ট; অস্বাভাবিক রক্তপাত হলে পরীক্ষা।||712|
hypogon|Male hypogonadism / Klinefelter syndrome|পুরুষ হরমোন কম|1|libido3 infert3 gynaeco2 fatigue2 sleepfly2 lowmood1|hb-1|M|সকালের testosterone, LH, FSH; karyotype।||712|
turner|Turner syndrome or delayed puberty|টার্নার সিনড্রোম / বয়ঃসন্ধি দেরি|1|sleepfly3 amenorr3 infert2 hightbp1||F<30|FSH, LH, karyotype।||716|
insulinoma|Insulinoma / spontaneous hypoglycaemia|ইনসুলিনোমা|0|sweat3 confusion3 wtgain2 appetiteup2 seizure1|glu-3||লক্ষণের সময় glucose, insulin, C-peptide; cortisol।||731|hypog
porph|Acute intermittent porphyria|পরফাইরিয়া|0|abdpain3 constip2 darkurine2 numb1 confusion1 palpit1 drughx2 hightbp1|na-2||Urine porphobilinogen।||687|
hyperlip|Dyslipidaemia (familial or secondary)|চর্বি বেশি|3|famhx2 wtgain1 xanth2|chol+3 tg+2||TSH, sugar, urine protein; হৃদরোগের ঝুঁকি হিসাব।||680|lipid,fh,htg
malnut|Undernutrition / protein-energy malnutrition|অপুষ্টি|2|wtloss3 oedema2 fatigue3 anorexia2 hairloss2 recinf2 pallor2 wasting2 nightblind1 swellall2|alb-3 hb-2 lym-1 phos-1 mg-1||কারণ খুঁজুন; ধীরে খাবার শুরু (refeeding-এ phosphate)।||100|
thiam|Thiamine deficiency (beriberi, Wernicke)|থায়ামিন ঘাটতি|1|confusion3 unsteady3 diplopia3 alcohol3 numb2 oedema2 nausea1 memory2|mcv+1||এখনই IV thiamine, গ্লুকোজের আগে।|!|110|
scurvy|Scurvy / other vitamin deficiency|স্কার্ভি ও অন্য ভিটামিন ঘাটতি|1|bleedgum3 pallbruise3 petechiae2 fatigue2 jointpain2 tongue1 toothgum2|hb-1||খাবারের ইতিহাস; vitamin C দিয়ে দেখুন।||111|
mi|Acute coronary syndrome / myocardial infarction|হার্ট অ্যাটাক|4|chestpain3 sweat3 dyspnoea2 nausea2 syncope1 hightbp2 diabhx2 smoker2 palpit1 exchest1 neckpain1 shoulder1|trop+3 wbc+1 glu+1|>35|এখনই ECG, troponin; aspirin; হৃদরোগ হাসপাতালে।|!|469|mi
angina|Stable angina|এনজাইনা|3|exchest3 exdysp2 hightbp2 diabhx2 smoker2 famhx1|chol+2 glu+1|>40|ECG, echo, lipid, CT coronary angiography।||463|
hf|Heart failure|হার্ট ফেইলিওর|4|orthop3 exdysp3 oedema3 fatigue3 jvp3 liverbig2 ascites1 cough2 hightbp2 palpit1 murmur1 swellall2|bnp+3 na-2 cr+2 alt+1 hb-1|>40|NT-proBNP, echo, ECG, X-ray।||440|hf
af|Atrial fibrillation|অ্যাট্রিয়াল ফিব্রিলেশন|2|irregpul3 palpit3 dyspnoea2 fatigue2 dizzy1 chestpain1|tsh-1|>45|ECG, TSH, echo; CHA₂DS₂-VA score।||450|
svt|Supraventricular tachycardia|SVT|2|palpit3 dizzy2 chestpain1 polyuria1 syncope1 anxiety1|||লক্ষণের সময় ECG; electrolytes, TSH।||452|
avb|Complete heart block / sick sinus syndrome|হার্ট ব্লক|1|syncope3 dizzy3 fatigue2 exdysp1|k+1 tsh+1|>50|আজই ECG; pacemaker।|!|447|
vt|Ventricular tachycardia|ভেন্ট্রিকুলার ট্যাকিকার্ডিয়া|1|palpit3 syncope3 lowbp2 chestpain2 dyspnoea2|k-2 mg-2 trop+2||এখনই ECG ও ভর্তি; K, Mg।|!|454|
dissec|Aortic dissection|মহাধমনি ছিঁড়ে যাওয়া|1|tearing3 chestpain3 hightbp3 backpain2 syncope2 weakside1 legweak1|trop+1|>40|এখনই CT aortogram; anticoagulant নয়; BP কমান।|!|481|
aaa|Abdominal aortic aneurysm|পেটের মহাধমনি ফোলা|1|abdmass3 backpain3 loinpain2 lowbp2 syncope1 smoker2|hb-1|M>60|USG; ব্যথা বা shock থাকলে এখনই surgeon।|!|479|
pad|Peripheral arterial disease|পায়ের ধমনি সরু|2|claudic3 smoker3 diabhx2 skinulcer2 coldleg1 hightbp1 gangr2 footulc2|glu+1 chol+2|>50|ABPI, duplex; ধূমপান বন্ধ, statin, antiplatelet।||476|
ali|Acute limb ischaemia|হঠাৎ পায়ের রক্ত চলাচল বন্ধ|1|coldleg3 numb2 irregpul3 legweak1 gangr1|ck+2||এখনই vascular surgeon, heparin।|!|478|
buerger|Buerger disease|বার্জার রোগ|1|claudic3 smoker3 raynaud2 skinulcer2 gangr3||M<50|ধূমপান সম্পূর্ণ বন্ধ; duplex।||478|
htn|Hypertension (essential or secondary)|উচ্চ রক্তচাপ|5|hightbp3 headache1 dizzy1 epistaxis1 vision1|||Creatinine, K, urine, ECG, glucose, lipid; ৪০-এর নিচে হলে secondary কারণ।||483|
rhf|Acute rheumatic fever|বাতজ্বর|2|migrjoint3 fever3 jointpain3 sorethr3 chorea2 murmur2 rash1 palpit1 enodosum1 kneepain2|infl+3 neut+1|<30|ASO, ESR, CRP, ECG (PR), echo; penicillin।||487|
mitral|Mitral valve disease|মাইট্রাল ভালভের রোগ|3|exdysp3 murmur3 orthop2 palpit3 haemopt2 irregpul2 fatigue2 oedema1|bnp+2||Echo, ECG; গর্ভাবস্থায় ঝুঁকি।||490|
aortic|Aortic valve disease|অ্যাওর্টিক ভালভের রোগ|2|exdysp3 murmur3 exchest3 syncope2 palpit1|bnp+2|>40|Echo, ECG।||494|
ie|Infective endocarditis|হার্টের ভালভে সংক্রমণ|2|feverlong3 murmur3 wtloss2 nsweat2 fatigue2 petechiae2 clubbing1 haematuria2 weakside1 spleen2 jointpain1 pallor2|infl+3 hb-3 neut+2 cr+1 ra+1 glob+1||৩ সেট blood culture (antibiotic-এর আগে), echo।|!|500|
chd|Congenital heart disease|জন্মগত হৃদরোগ|1|murmur3 cyanosis2 sleepfly2 clubbing2 exdysp3 recinf2|hb+2|<40|Echo।||503|
perica|Acute pericarditis|পেরিকার্ডাইটিস|2|posichest3 pleurit3 fever2 dyspnoea1 chestpain3|infl+2 trop+1||ECG, echo; TB ও uraemia দেখুন।||513|
tampon|Cardiac tamponade / pericardial effusion|হার্টের চারপাশে পানি|1|jvp3 lowbp3 dyspnoea3 oedema1 tbcontact1|infl+1 alt+1||এখনই echo ও pericardiocentesis।|!|515|
constrict|Constrictive pericarditis|কনস্ট্রিক্টিভ পেরিকার্ডাইটিস|1|ascites3 jvp3 liverbig3 oedema3 fatigue2 tbcontact2|alp+1 alb-1||Echo, CT (calcification)।||514|
myocard|Myocarditis|মায়োকার্ডাইটিস|1|chestpain2 dyspnoea3 fever2 palpit2 fatigue2 runny1|trop+3 infl+2 bnp+2|<50|ECG, echo, cardiac MRI।|!|509|mi
cardiomyo|Cardiomyopathy (dilated, hypertrophic, peripartum)|কার্ডিওমায়োপ্যাথি|2|exdysp3 orthop2 syncope2 oedema2 famhx2 palpit2 murmur1 postpart2|bnp+3 trop+1||Echo, ECG, cardiac MRI; পরিবার পরীক্ষা।||510|hf
vvs|Vasovagal (reflex) syncope|ভ্যাসোভেগাল অজ্ঞান|4|syncope3 sweat2 nausea2 dizzy2 pallor1||<50|ECG, দাঁড়িয়ে-শুয়ে BP; Hb।||220|
orthohypo|Postural hypotension|দাঁড়ালে রক্তচাপ কমা|3|posthypo3 dizzy3 syncope2 drughx2 diabhx1||>50|দাঁড়িয়ে-শুয়ে BP; ওষুধ, পানিশূন্যতা, Addison।||220|
pneum|Pneumonia|নিউমোনিয়া|4|fever3 cough3 sputum3 pleurit2 dyspnoea3 chills2 confusion1 haemopt1 headache1 anorexia2|neut+3 wbc+3 infl+3 na-1 cr+1 alt+1||X-ray, CURB-65, SpO₂, sputum ও blood culture।|!|551|bact
atyp|Atypical pneumonia (Mycoplasma, Legionella)|অ্যাটিপিক্যাল নিউমোনিয়া|2|cough3 fever3 headache3 myalgia2 rash1 dyspnoea2 confusion1 diarrhoea1|infl+2 na-2 alt+2||X-ray, Mycoplasma/Legionella পরীক্ষা; macrolide।||551|
tb|Pulmonary tuberculosis|ফুসফুসের যক্ষ্মা|4|coughlong3 evefever3 wtloss3 nsweat3 haemopt2 feverlong2 tbcontact3 anorexia2 fatigue2 sputum2 pleurit1 diabhx1 wasting1|infl+3 hb-2 mono+1 lym-1 alb-2 plt+1 na-1||কফে GeneXpert ও AFB, X-ray; HIV ও sugar।||557|esr
eptb|Tuberculous lymphadenitis|গ্রন্থির যক্ষ্মা|3|nodes3 evefever2 wtloss2 nsweat2 tbcontact2 feverlong1|infl+2 hb-1||FNAC/biopsy ও GeneXpert; X-ray।||558|
militb|Miliary or disseminated tuberculosis|মিলিয়ারি যক্ষ্মা|1|feverlong3 wtloss3 nsweat3 liverbig2 spleen1 dyspnoea2 cough2 headache1 tbcontact2|infl+3 hb-2 alp+2 wbc-1 na-1||X-ray/CT, GeneXpert, marrow/liver biopsy, চোখের choroid।|!|558|
asthma|Asthma|হাঁপানি|5|wheeze3 nightcough3 dyspnoea3 cough3 famhx2 runny2|eos+2||Peak flow/spirometry; কথা বলতে না পারলে acute severe।||538|
copd|COPD|সিওপিডি|4|exdysp3 coughlong3 sputum3 smoker3 wheeze3 cough3 cyanosis1 oedema1 recinf1|hb+1|>40|Spirometry, X-ray, SpO₂।||543|
bronchie|Bronchiectasis|ব্রঙ্কিয়েকটেসিস|2|sputum3 coughlong3 haemopt3 recinf3 clubbing2 dyspnoea2 fever1|infl+2 neut+1 hb-1||HRCT, sputum culture।||548|
cf|Cystic fibrosis|সিস্টিক ফাইব্রোসিস|0|sputum3 recinf3 steator3 sleepfly2 infert2|glu+1|<30|Sweat chloride, gene।||549|
abpa|Allergic bronchopulmonary aspergillosis|ABPA|1|wheeze3 cough3 sputum2 fever1 haemopt1|eos+3||Total IgE, Aspergillus IgE, HRCT।||565|
aspergil|Aspergilloma / invasive aspergillosis|অ্যাসপারজিলোসিস|1|haemopt3 cough3 fever2 wtloss1 steroiduse2|neut-1 infl+2||CT, galactomannan, sputum fungal culture।||565|
lungabs|Lung abscess / empyema|ফুসফুসে ফোঁড়া / এম্পায়েমা|2|fever3 sputum3 pleurit3 wtloss2 chills2 clubbing1 haemopt1 alcohol1 feverlong2|neut+3 wbc+3 infl+3 hb-1 plt+2 alb-2||X-ray/CT, pleural tap (pH), drainage।|!|534|
lungca|Lung cancer|ফুসফুসের ক্যান্সার|3|coughlong3 haemopt3 wtloss3 smoker3 hoarse2 clubbing2 chestpain1 dyspnoea2 bonepain1 facepuff1 nodes1|ca+2 na-2 hb-1 alp+1 plt+1|>45|X-ray, CT chest, biopsy।|!|567|
pe|Pulmonary embolism|ফুসফুসে রক্ত জমাট (PE)|2|suddysp3 pleurit3 haemopt2 legswell12 immob3 syncope1 lowbp1 clot2 palpit2 postpart1|trop+2 bnp+1||আজই Wells score, D-dimer/CTPA, SpO₂, ECG।|!|586|
pneumoth|Pneumothorax|ফুসফুসের বাইরে বাতাস (নিউমোথোরাক্স)|2|suddysp3 pleurit3 smoker2|||এখনই X-ray; shock হলে tension।|!|593|
effusion|Pleural effusion (TB, malignancy, heart failure)|ফুসফুসে পানি|3|pleurit3 dyspnoea3 cough2 fever2 tbcontact2 wtloss1 evefever2|infl+2 alb-1||X-ray, USG, pleural fluid protein, ADA, cytology।||533|
ipf|Idiopathic pulmonary fibrosis / ILD|ফুসফুসের ফাইব্রোসিস|1|exdysp3 coughlong3 clubbing3 cyanosis1 jointpain1|infl+1|>50|HRCT, spirometry, ANA, RF।||574|
sarcoid|Sarcoidosis|সারকয়ডোসিস|1|enodosum3 cough2 exdysp2 nodes2 eyepain2 jointpain2 fatigue2 fever1 facedroop1 parotid1|lym-3 ca+2 alt+1 alp+1 glob+1||X-ray (hilar node), biopsy, Ca; TB বাদ দিন।||577|
hp|Hypersensitivity pneumonitis|হাইপারসেনসিটিভিটি নিউমোনাইটিস|1|cough3 dyspnoea3 fever2 chills2 animal2 wtloss1|neut+1||ধান, খড় বা পাখির সংস্পর্শ; HRCT।||584|
ph|Pulmonary hypertension|ফুসফুসের রক্তচাপ বেশি|1|exdysp3 syncope2 chestpain2 oedema2 jvp2 fatigue3|bnp+2 hb+1||Echo, CTPA, connective tissue রোগ দেখুন।||589|
osa|Obstructive sleep apnoea|ঘুমে শ্বাস বন্ধ (OSA)|3|snore3 wtgain3 hightbp2 memory1 headache1 fatigue2 apnoea3|hb+1||Epworth score, sleep study, TSH।||590|
rhinitis|Allergic rhinitis / sinusitis|অ্যালার্জিক সর্দি / সাইনাস|5|runny3 headache2 redeye2 smell2 cough1 facepuff1 facepain2 earpain1|eos+2||Nasal steroid, antihistamine; একপাশে রক্তাক্ত হলে ENT।||590|
bronchitis|Acute bronchitis / common cold|সর্দিকাশি / ব্রঙ্কাইটিস|5|cough3 sputum2 runny3 sorethr2 fever1 wheeze1 hoarse1|||সাধারণত নিজে সারে; ৩ সপ্তাহের বেশি হলে X-ray ও TB পরীক্ষা।||550|
laryngca|Laryngeal disease (laryngitis, tumour)|স্বরযন্ত্রের রোগ|2|hoarse3 smoker2 dysphag2 nodes1 cough2 stridor2|||৩ সপ্তাহের বেশি গলা ভাঙা থাকলে ENT, laryngoscopy।||592|
pneumoco|Occupational lung disease (silicosis, asbestosis)|পেশাগত ফুসফুস রোগ|1|exdysp3 coughlong2 clubbing1||>40|পেশার ইতিহাস, X-ray/HRCT; TB পরীক্ষা।||579|
ards|Acute respiratory distress syndrome|ARDS|1|dyspnoea3 suddysp3 cyanosis3 lowbp2 fever2 confusion1|infl+2 plt-1||ICU; কারণের চিকিৎসা।|!|238|
ra|Rheumatoid arthritis|রিউমাটয়েড আর্থ্রাইটিস|3|jointswell3 morstiff3 jointpain3 fatigue2 dryeye1 wtloss1 numb1 redeye1 fever1 shoulder1 kneepain2 heelpain1|ra+3 ccp+3 infl+3 hb-2 plt+2 alp+1||Anti-CCP, RF, হাত-পায়ের X-ray; দ্রুত DMARD।||1053|ra
oa|Osteoarthritis|অস্টিওআর্থ্রাইটিস (হাড় ক্ষয়)|5|jointpain3 backpain1 wtgain2 neckpain1 shoulder1 kneepain3 hippain2||>45|X-ray; ব্যায়াম, ওজন কমানো; ESR স্বাভাবিক থাকে।||1040|
gout|Gout|গেঁটে বাত|3|bigtoe3 onejoint3 alcohol1 hightbp1 coliclo1 fever1 jointpain2 kneepain1|ua+3 infl+2 neut+1 cr+1 tg+1|M>30|Joint fluid crystal; attack-এ uric acid স্বাভাবিক হতে পারে।||1046|gout
cppd|Calcium pyrophosphate disease (pseudogout)|সিউডোগাউট|1|onejoint3 jointpain2 fever2 kneepain3|infl+2 ca+1 mg-1|>60|Joint fluid, X-ray (chondrocalcinosis)।||1048|
septic|Septic arthritis|গিঁটে পুঁজ|2|onejoint3 fever3 chills2 diabhx1 skinulcer1 kneepain2 hippain1|neut+3 wbc+3 infl+3||আজই joint aspiration ও culture, IV antibiotic।|!|1051|bact
osteomy|Osteomyelitis|হাড়ে সংক্রমণ|2|bonepain3 fever3 nsweat1 diabhx2 skinulcer2 backpain2|infl+3 neut+2 hb-1 plt+1||MRI, blood culture, biopsy।|!|1052|
spinetb|Spinal tuberculosis / discitis|মেরুদণ্ডে যক্ষ্মা|2|backpain3 evefever2 wtloss3 nsweat2 legweak2 tbcontact2 feverlong2|infl+3 hb-1||MRI spine, biopsy ও GeneXpert; পা দুর্বল হলে জরুরি।|!|559|
axspa|Axial spondyloarthritis (ankylosing spondylitis)|অ্যাংকাইলোজিং স্পন্ডিলাইটিস|2|inflback3 morstiff3 eyepain2 backpain3 onejoint1 famhx1 hippain2 heelpain2|infl+2 alp+1|<45|MRI sacroiliac joint, HLA-B27।||1060|
reactive|Reactive arthritis|রিঅ্যাকটিভ আর্থ্রাইটিস|2|onejoint3 redeye2 dysuria2 discharge2 diarrhoea2 jointpain3 backpain1 fever1 mouthulcer1 kneepain2 heelpain2 dactyl1|infl+3 neut+1|<45|Joint fluid, NAAT, HIV।||1062|
psa|Psoriatic arthritis|সোরিয়াটিক আর্থ্রাইটিস|1|scaly3 jointpain3 jointswell2 morstiff2 backpain2 heelpain2 nails3 dactyl3|infl+2||নখ ও ত্বক দেখুন; RF নেগেটিভ; X-ray।||1063|
sle|Systemic lupus erythematosus|লুপাস (SLE)|2|rashbutter3 photosens3 jointpain3 mouthulcer2 hairloss3 fever2 fatigue3 pleurit2 raynaud2 facepuff1 frothy2 seizure1 oedema2 rash2 kneckulc1 livedo1|ana+3 wbc-2 lym-3 plt-2 hb-2 infl+2 acr+2 cr+1|F<55|ANA, anti-dsDNA, C3/C4, urine protein।||1065|sle
ssc|Systemic sclerosis|সিস্টেমিক স্ক্লেরোসিস|1|raynaud3 skintight3 dysphag2 heartburn2 exdysp2 skinulcer2 jointpain2 hightbp1 pigment1 gangr1|ana+3 infl+1|F|ANA, Scl-70, anticentromere; HRCT, echo।||1067|
sjogren|Sjögren syndrome|সজোগ্রেন সিনড্রোম|1|dryeye3 parotid2 jointpain3 fatigue3 raynaud1 numb1 dysphag1 drymouth3|glob+3 ana+2 ra+2 infl+2 wbc-1|F>30|Anti-Ro/La, Schirmer test।||1068|
myositis|Polymyositis / dermatomyositis|মায়োসাইটিস|1|proxweak3 myalgia2 rash2 dysphag2 facepuff1 wtloss1 exdysp1 wasting1|ck+3 alt+3 ldh+2 infl+2 ana+2||CK, myositis antibody, MRI/biopsy; ক্যান্সার খুঁজুন।||1069|rhab
gca|Giant cell arteritis|জায়ান্ট সেল আর্টেরাইটিস|1|temphead3 vision2 girdle3 wtloss2 fever1 fatigue2|infl+3 hb-2 plt+2 alp+2|>50|দেখা কমার ঝুঁকি: আজই steroid, ESR/CRP, temporal USG/biopsy।|!|1072|
pmr|Polymyalgia rheumatica|পলিমায়ালজিয়া রিউমেটিকা|1|girdle3 morstiff3 fatigue2 wtloss1 myalgia2 neckpain2 shoulder3 hippain1|infl+3 hb-1 alp+1|>50|ESR/CRP, CK স্বাভাবিক; কম মাত্রার steroid-এ দ্রুত সাড়া।||1072|
vasc|ANCA vasculitis (GPA, MPA)|ANCA ভাসকুলাইটিস|1|haemopt3 haematuria2 epistaxis3 wtloss2 feverlong2 jointpain2 petechiae2 eyepain1 numb2 deaf1 runny1|infl+3 cr+3 hb-2 plt+2 neut+1||ANCA, urine microscopy, CT; biopsy।|!|1073|
egpa|Eosinophilic granulomatosis with polyangiitis|EGPA|1|wheeze3 numb3 runny2 rash2 wtloss1|eos+3 infl+2||ANCA, nerve conduction, biopsy।||1074|
pan_v|Polyarteritis nodosa / Takayasu / other vasculitis|অন্য ভাসকুলাইটিস|1|feverlong2 wtloss3 hightbp2 numb2 abdpain2 rash1 claudic2 testis1 livedo2 gangr1|infl+3 hb-1 hbsag+1|<50|Angiography, HBsAg; দুই হাতের BP ও pulse।||1073|
igav|IgA vasculitis (Henoch–Schönlein)|IgA ভাসকুলাইটিস (HSP)|1|petechiae3 jointpain3 abdpain3 haematuria2 blooddiar1||<30|Urine R/E বারবার, creatinine।||1075|
behcet|Behçet disease|বেহচেট রোগ|1|mouthulcer3 genulcer3 eyepain2 jointpain2 enodosum2 clot1|infl+1|<50|লক্ষণেই ধরা হয়; চোখ পরীক্ষা।||1075|
still|Adult-onset Still disease|স্টিল রোগ|1|feverlong3 rash3 jointpain3 sorethr2 spleen1 nodes1|fer+3 neut+3 infl+3 alt+2|<45|Ferritin খুব বেশি, RF/ANA নেগেটিভ; সংক্রমণ বাদ দিন।||1075|
fibro|Fibromyalgia|ফাইব্রোমায়ালজিয়া|3|myalgia3 fatigue3 insomnia3 lowmood2 headache1 anxiety2||F|পরীক্ষা স্বাভাবিক থাকে; TSH, CK, vitamin D দেখুন।||1050|
osteop|Osteoporosis|অস্টিওপোরোসিস|3|fracture3 backpain2 steroiduse2 hippain1||>50|DXA; Ca, ALP, TSH, vitamin D।||1076|
paget|Paget disease of bone|পেজেট রোগ|0|bonepain3 deaf2 headache1|alp+3|>55|X-ray, bone scan।||1084|bone
bonemets|Bone metastases|হাড়ে ছড়ানো ক্যান্সার|2|bonepain3 backpain3 wtloss3 fracture2 legweak1|alp+3 ca+2 hb-2 ldh+1|>45|X-ray/bone scan/MRI; breast, prostate, lung খুঁজুন।|!|1085|bone
mechback|Mechanical back pain / disc prolapse|সাধারণ কোমরব্যথা / ডিস্ক|5|backpain3 numb2 legweak1 neckpain2|||প্রস্রাব-পায়খানা আটকালে বা পা দুর্বল হলে আজই MRI।||1029|
viralarth|Viral or post-viral arthritis|ভাইরাসজনিত গিঁটে ব্যথা|2|jointpain3 jointswell2 rash2 fever2|lym-1||Parvovirus, chikungunya, HBV, HCV; ৬ সপ্তাহের বেশি থাকলে anti-CCP।||1026|
marfan|Marfan syndrome / hypermobility|মারফান সিনড্রোম|0|murmur2 jointpain2 tearing1 vision1 famhx3||<40|Echo, চোখ।||481|
migraine|Migraine|মাইগ্রেন|5|throbone3 photophob3 nausea3 headache3 famhx2 vision1||<55|লক্ষণেই ধরা হয়; নতুন ধরনের মাথাব্যথা হলে imaging।||1181|
tth|Tension-type headache|টেনশন মাথাব্যথা|5|headache3 anxiety2 insomnia1|||সতর্ক লক্ষণ না থাকলে পরীক্ষা লাগে না।||1180|
cluster|Cluster headache|ক্লাস্টার মাথাব্যথা|1|throbone3 redeye3 runny2 smoker2||M|Oxygen, sumatriptan।||1182|
trigem|Trigeminal neuralgia|ট্রাইজেমিনাল নিউরালজিয়া|1|headache2 numb1 facepain3||>45|ছোঁয়া বা খাওয়ায় বিদ্যুতের মতো মুখের ব্যথা; carbamazepine।||1182|
iih|Raised intracranial pressure (tumour, IIH)|মস্তিষ্কে চাপ বেশি / টিউমার|2|headache3 nausea3 vision2 diplopia1 seizure2 weakside2 confusion1 memory1 behav1|||চোখের papilloedema দেখুন; MRI/CT।|!|1226|
sah|Subarachnoid haemorrhage|মস্তিষ্কের আবরণে রক্তক্ষরণ (SAH)|1|thunder3 neckstiff3 nausea3 confusion2 photophob2 syncope2 hightbp2|na-1||এখনই CT; নেগেটিভ হলে ১২ ঘণ্টা পরে LP।|!|1196|
stroke|Stroke / TIA|স্ট্রোক|4|weakside3 slurred3 facedroop3 hightbp3 irregpul2 confusion2 vision1 unsteady1 diabhx2 smoker1 incont1|glu+1 chol+1|>45|এখনই CT; সময় লিখুন (thrombolysis ৪.৫ ঘণ্টা); glucose।|!|1184|
cvst|Cerebral venous sinus thrombosis|মস্তিষ্কের শিরায় রক্ত জমাট|1|headache3 seizure3 vision2 weakside2 postpart2 clot2|plt+1 hb+1|F<50|CT/MR venography।|!|1196|
epilep|Epilepsy|মৃগী|3|seizure3 famhx1 confusion1 syncope1 incont2|||Glucose, Ca, Na, EEG, MRI।||1197|
bactmen|Bacterial meningitis|ব্যাকটেরিয়াল মেনিনজাইটিস|2|fever3 neckstiff3 headache3 confusion3 photophob3 nausea2 petechiae1 seizure1 neckpain1|neut+3 wbc+3 infl+3 na-1||এখনই IV ceftriaxone; culture, CT/LP।|!|1217|bact
tbm|Tuberculous meningitis|যক্ষ্মাজনিত মেনিনজাইটিস|2|feverlong3 headache3 confusion3 neckstiff3 wtloss2 nausea2 diplopia2 tbcontact2 seizure1|na-3 infl+2||LP: protein, glucose, GeneXpert; CT; দেরি না করে চিকিৎসা।|!|1219|
viralmen|Viral meningitis|ভাইরাল মেনিনজাইটিস|2|headache3 neckstiff3 fever3 photophob3 nausea2 myalgia1|||LP; সাধারণত নিজে সারে।||1217|
cerabs|Cerebral abscess|মস্তিষ্কে পুঁজ|1|headache3 fever2 seizure3 weakside3 confusion2 nausea2|neut+2 infl+3||CT/MRI contrast; LP নয়; antibiotic ও surgery।|!|1222|
neurosy|Neurosyphilis|নিউরোসিফিলিস|0|memory3 unsteady3 numb2 sexrisk2 vision1|||TPHA, CSF VDRL।||1223|
ms|Multiple sclerosis|মাল্টিপল স্ক্লেরোসিস|1|vision3 numb3 legweak3 unsteady2 diplopia2 fatigue2 vertigo1 frequency1 incont1||F<50|MRI brain ও spine, CSF oligoclonal band; B12।||1206|
gbs|Guillain–Barré syndrome|গিলেন-বারে সিনড্রোম|2|ascweak3 legweak3 numb3 diarrhoea2 facedroop2 dysphag1 backpain1|||আজই ভর্তি: vital capacity মাপুন; NCS, LP; IVIg। আগে K দেখুন।|!|1239|
mg|Myasthenia gravis|মায়াসথেনিয়া গ্রাভিস|1|fatigab3 diplopia3 dysphag2 slurred2 proxweak2 dyspnoea1|||AChR antibody, CT thymus, TSH।||1240|
park|Parkinson disease|পারকিনসন রোগ|2|restrem3 tremor3 unsteady2 constip2 smell1 lowmood1 memory1||>50|লক্ষণেই ধরা হয়; ওষুধের কারণ বাদ দিন; ৪০-এর নিচে Wilson।||1211|
esstrem|Essential tremor|এসেনশিয়াল ট্রেমর|3|tremor3 famhx3|||TSH; কাজ করলে কাঁপা বাড়ে।||1215|
hunt|Huntington disease / other chorea|হান্টিংটন রোগ|0|chorea3 memory3 famhx3 lowmood2 behav2|||Gene test; <২০ হলে rheumatic fever।||1213|
dement|Dementia (Alzheimer, vascular)|ডিমেনশিয়া|3|memory3 confusion2 lowmood1 insomnia1 incont2 halluc1 behav2||>60|B12, TSH, Ca, Na, CT/MRI; depression বাদ দিন।||1295|
neurop|Peripheral neuropathy|হাত-পায়ের স্নায়ু দুর্বলতা|4|numb3 unsteady1 diabhx2 alcohol1 skinulcer1 drughx1 wasting1 footulc2|glu+2 b12-2||Glucose, B12, TSH, creatinine, NCS; কুষ্ঠ দেখুন।||1237|
cts|Carpal tunnel syndrome|কারপাল টানেল সিনড্রোম|3|numb3 wasting1|tsh+1||রাতে বুড়ো, তর্জনী ও মধ্যমা ঝিনঝিন; NCS; TSH।||1238|
bell|Bell palsy|বেলস পালসি|3|facedroop3 smell1|||কপালেও দুর্বলতা; ৭২ ঘণ্টার মধ্যে steroid; চোখ রক্ষা।||1177|
bppv|Benign positional vertigo|BPPV|4|vertigo3 dizzy3 nausea2|||Dix–Hallpike, Epley।||1172|
meniere|Ménière disease / vestibular neuritis|মেনিয়ার রোগ|2|vertigo3 nausea3 tinnitus3 deaf3 dizzy2|||Audiogram; একপাশে কম শুনলে MRI।||1172|
cordcomp|Spinal cord compression / transverse myelitis|স্পাইনাল কর্ডে চাপ|2|legweak3 backpain3 numb3 poorflow2 constip2 unsteady2 oliguria1 incont2 suddret2|infl+1 alp+1||আজই MRI spine।|!|1234|
mnd|Motor neuron disease|মোটর নিউরন রোগ|1|slurred3 dysphag3 cramps2 wtloss2 proxweak1 legweak2 wasting3 twitch3|ck+1|>45|EMG; B12, TSH; অনুভূতি ঠিক থাকে।||1215|
muscdys|Muscular dystrophy / inherited myopathy|মাসকুলার ডিস্ট্রফি|1|proxweak3 famhx3 fatigab1 wasting2|ck+3 alt+2|<40|CK, gene test, echo।||1243|rhab
autoenc|Autoimmune or paraneoplastic encephalitis|অটোইমিউন এনসেফালাইটিস|1|confusion3 seizure3 memory3 anxiety2 chorea1 halluc2 behav3|na-2|<60|NMDAR/LGI1 antibody, CSF, CT।||1209|
eczema|Eczema / dermatitis|একজিমা|5|itch3 rash2 dryskin3 famhx1 scaly1|eos+2||Moisturiser, steroid cream; সংক্রমণ দেখুন।||1125|
psori|Psoriasis|সোরিয়াসিস|3|scaly3 itch1 jointpain1 nails3|ua+1||কনুই, হাঁটু, মাথা, নখ দেখুন।||1130|
urtic|Urticaria / angioedema|আমবাত|4|wheal3 itch3 facepuff2 drughx2|eos+1||শ্বাসকষ্ট বা BP কমলে এখনই adrenaline।||1133|
anaph|Anaphylaxis|অ্যানাফাইল্যাক্সিস|1|wheal3 dyspnoea3 lowbp3 wheeze3 facepuff3 drughx3 nausea1 syncope2 stridor2|eos+1||এখনই IM adrenaline ০.৫ mg।|!|219|
tinea|Fungal skin infection (tinea)|দাদ|5|itch3 scaly3 rash2 hairloss1 diabhx1 nails2|glu+1||Skin scraping KOH; steroid cream একা নয়।||1122|
acne|Acne / rosacea|ব্রণ / রোজেসিয়া|4|rash2 hirsut1 flushing1||<40|মাসিক অনিয়ম থাকলে PCOS দেখুন।||1123|
sjs|Stevens–Johnson syndrome / drug eruption|ওষুধজনিত র‍্যাশ (SJS, DRESS)|2|drughx3 rash3 mouthulcer3 fever3 redeye2 vesicle2 facepuff1|eos+2 alt+2 lym-1||ওষুধ আজই বন্ধ; মুখ-চোখে ঘা হলে ভর্তি।|!|1145|
pemph|Pemphigus / bullous pemphigoid|পেমফিগাস|1|vesicle3 mouthulcer2 itch2|eos+2|>40|Skin biopsy ও immunofluorescence।||1134|
vitil|Vitiligo|শ্বেতী|3||||অনুভূতি স্বাভাবিক; TSH, sugar।||1137|
alopec|Alopecia|চুল পড়া রোগ|3|hairloss3|fer-2 tsh+1||Ferritin, TSH, syphilis test।||1139|
lichen|Lichen planus|লাইকেন প্ল্যানাস|1|itch3 rash2 mouthulcer2 nails1|||HCV পরীক্ষা, biopsy।||1133|
enod|Erythema nodosum|এরিথেমা নোডোসাম|1|enodosum3 fever2 jointpain2|infl+2||TB, streptococcus, sarcoid, IBD খুঁজুন।||1142|
pruritus|Systemic cause of itching (renal, liver, thyroid, blood)|রোগজনিত সারা শরীরে চুলকানি|2|itch3|alp+1 cr+1 tsh+1 fer-1||CBC, LFT, creatinine, TSH, ferritin।||1103|
skinca|Skin cancer (melanoma, SCC, BCC)|ত্বকের ক্যান্সার|1|skinulcer3 pigment1||>45|Biopsy।||1113|
depress|Depression|বিষণ্নতা|4|lowmood3 insomnia3 fatigue3 anorexia2 wtloss1 memory1 libido2 anxiety2|||আত্মহত্যার চিন্তা জিজ্ঞেস করুন; TSH, Hb।||1282|
anxdis|Anxiety / panic disorder|উদ্বেগ / প্যানিক|4|anxiety3 palpit3 insomnia2 tremor2 sweat2 dyspnoea2 chestpain1 numb2 dizzy2|||ECG, TSH, glucose দেখে।||1284|
delirium|Delirium (infection, drugs, electrolytes)|ডেলিরিয়াম|3|confusion3 fever1 drughx2 insomnia2 dysuria1 halluc3 behav2|na-1 infl+1 neut+1|>60|সংক্রমণ, Na, glucose, Ca, ওষুধ, প্রস্রাব আটকানো খুঁজুন।|!|250|
alcwd|Alcohol withdrawal / dependence|মদ ছাড়ার প্রতিক্রিয়া|1|alcohol3 tremor3 sweat3 confusion2 seizure2 anxiety3 insomnia2 halluc3|mg-1 k-1 mcv+1 alp+1||Benzodiazepine ও IV thiamine।|!|1289|
opp|Organophosphate poisoning|কীটনাশকের বিষক্রিয়া (OPC)|1|sweat3 diarrhoea2 nausea3 wheeze2 confusion3 dyspnoea3 seizure1 proxweak1 twitch2|||এখনই atropine, শ্বাসনালি; গা ধোয়া।|!|270|
paracet|Paracetamol poisoning|প্যারাসিটামল বিষক্রিয়া|1|nausea3 ruqpain2 drughx3 jaundice2 confusion1|alt+3 inr+3||Paracetamol level, N-acetylcysteine।|!|262|alf
snake|Snake bite envenoming|সাপের কামড়|1|fatigab3 bleedgum2 oliguria2 flood2 skinulcer1 dysphag2|inr+3 plt-2 ck+2 cr+1||এখনই antivenom সেন্টার; ২০ মিনিট clotting test।|!|285|
preecl|Pre-eclampsia / HELLP|প্রি-এক্লাম্পসিয়া|3|hightbp3 headache3 oedema2 vision2 epigpain2 ruqpain2 frothy2 facepuff2 seizure1 nausea1|plt-2 alt+2 acr+3 ua+2 cr+1 ldh+1|P|আজই ভর্তি: BP, urine protein, LFT, platelet; magnesium sulphate।|!|1306|
aflp|Acute fatty liver of pregnancy / obstetric cholestasis|গর্ভাবস্থার লিভার রোগ|2|itch3 jaundice2 nausea2 ruqpain2 confusion1|alt+3 bil+2 alp+1 inr+1 glu-1|P|Bile acid, INR, glucose; HEV পরীক্ষা।|!|1313|
hyperem|Hyperemesis gravidarum|গর্ভাবস্থায় অতিরিক্ত বমি|3|nausea3 wtloss2 lowbp1 oliguria1|k-2 tsh-1 na-1|P|Ketone, K, TSH, USG; thiamine।||1307|
pid|Pelvic inflammatory disease / ectopic pregnancy|তলপেটের সংক্রমণ / জরায়ুর বাইরে গর্ভ|3|lowabd3 discharge2 fever2 amenorr2 menorr2 syncope1 dysmen1 pmb1|neut+2 infl+2|F<50|Pregnancy test আগে; pelvic USG।|!|415|
immdef|Primary immunodeficiency|জন্মগত রোগপ্রতিরোধ কমা|1|recinf3 diarlong1 sleepfly1 famhx1 sputum1|glob-3 lym-1|<50|IgG, IgA, IgM; HIV, sugar।||71|
amyloid|Amyloidosis|অ্যামাইলয়েডোসিস|0|frothy2 oedema2 numb2 tongue2 pallbruise2 exdysp2 liverbig1|alb-2 alp+2 cr+1 bnp+1|>45|Protein electrophoresis, biopsy Congo red।||76|neph
occultca|Occult malignancy|লুকানো ক্যান্সার|2|wtloss3 anorexia3 fatigue3 pallor1 feverlong1 clot2|infl+2 hb-2 alb-2 alp+1 ca+1 plt+1|>50|CT chest-abdomen, বয়স অনুযায়ী পরীক্ষা।||819|
mgus|Monoclonal gammopathy of uncertain significance|MGUS|1|fatigue1 numb1|glob+2 infl+1|>55|Protein electrophoresis, free light chain; বছরে একবার দেখা।||1000|
radent|Radiation enteropathy|রেডিওথেরাপির পর অন্ত্রের সমস্যা|0|diarrhoea3 rectbleed2 abdpain2 nausea2|hb-1 b12-1||Radiotherapy-র ইতিহাস; colonoscopy।||841|
pseudo|Chronic intestinal pseudo-obstruction|অন্ত্রের ছদ্ম বাধা|0|nausea3 ascites2 abdpain3 constip2 diarrhoea1 wtloss2|k-1||X-ray/CT; thyroid, ওষুধ, connective tissue রোগ দেখুন।||844|
miccol|Microscopic colitis / bile acid diarrhoea|মাইক্রোস্কোপিক কোলাইটিস|1|diarlong3 drughx2 wtloss1|||Colonoscopy স্বাভাবিক দেখালেও biopsy।||858|
gbca|Gallbladder cancer|পিত্তথলির ক্যান্সার|1|ruqpain3 wtloss3 jaundice3 abdmass2 anorexia2|alp+3 bil+2 hb-1|>50|USG, CT, surgery পরামর্শ।|!|937|
avnec|Osteonecrosis (avascular necrosis)|হাড়ের রক্ত চলাচল বন্ধ (AVN)|1|onejoint1 jointpain3 steroiduse3 alcohol2 hippain3||<60|হিপ ব্যথায় MRI।||1086|
hyperkal|Hyperkalaemia|পটাশিয়াম বেশি|1|proxweak2 palpit2 oliguria2 drughx2|k+3 cr+2||এখনই ECG; IV calcium, insulin-glucose; ওষুধ বন্ধ।|!|672|hyperk
hypomgd|Hypomagnesaemia|ম্যাগনেসিয়াম কম|1|spasm2 cramps3 tremor2 diarlong2 alcohol2 palpit2 seizure1 twitch1|mg-3 k-2 ca-2||PPI, diuretic, ডায়রিয়া খুঁজুন; Mg দিন, তারপর K ও Ca।||676|hypomg
hypophosd|Hypophosphataemia|ফসফেট কম|1|proxweak2 bonepain2 wtloss1 alcohol2 confusion1|phos-3||Refeeding, vitamin D, alcohol, DKA চিকিৎসা।||677|hypophos
lactac|Metabolic acidosis (lactic, toxic)|মেটাবলিক অ্যাসিডোসিস|1|dyspnoea3 confusion2 nausea2 lowbp2 alcohol1|hco3-3 k+1||Venous gas, lactate, anion gap; বিষক্রিয়া ভাবুন।|!|674|acid
copois|Carbon monoxide or other poisoning|কার্বন মনোক্সাইড বা অন্য বিষক্রিয়া|0|headache2 confusion3 nausea2 dizzy2 seizure2|hco3-1||উৎস থেকে সরান, oxygen, ECG, carboxyhaemoglobin।|!|269|
arsenic|Chronic arsenic poisoning|আর্সেনিকোসিস|2|pigment3 scaly2 numb3 skinulcer2 fatigue2|hb-1 alt+1||নলকূপের পানি, হাতের তালু-পায়ের তলা দেখুন; urine arsenic।||273|
heatst|Heat stroke / heat exhaustion|হিট স্ট্রোক|2|fever3 confusion3 lowbp2 nausea2 dizzy2 cramps2 headache2|ck+3 cr+2 na+1 alt+2||এখনই ঠান্ডা করুন, IV fluid, Na, CK।|!|300|rhab
rhabd|Rhabdomyolysis|র‍্যাবডোমায়োলাইসিস|1|myalgia3 darkurine3 proxweak2 immob1 drughx2 oliguria2|ck+3 cr+2 k+2 alt+2 ca-1||CK, K, urine; বেশি fluid।|!|686|rhab
dicx|Disseminated intravascular coagulation|DIC|1|petechiae3 pallbruise3 fever2 lowbp2 bleedgum2 postpart2|plt-3 inr+3 hb-2||PT, APTT, fibrinogen, D-dimer; মূল কারণের চিকিৎসা।|!|1014|dic
gdmx|Gestational diabetes|গর্ভকালীন ডায়াবেটিস|3|wtgain1 thirst1 polyuria1 famhx2|glu+3|P|OGTT, খাবার নিয়ন্ত্রণ, sugar মাপা; প্রসবের ৬ সপ্তাহ পর আবার।||1308|gdm
goodp|Anti-GBM (Goodpasture) disease|গুডপাসচার রোগ|0|haemopt3 haematuria3 oliguria3 dyspnoea2 smoker1|cr+3 hb-3||Anti-GBM, ANCA; আজই nephrology।|!|615|
cpulm|Cor pulmonale / type 2 respiratory failure|কর পালমোনালি|1|oedema3 cyanosis3 confusion2 dyspnoea3 smoker2 jvp2|hb+2 hco3+3|>45|Blood gas; oxygen মেপে দিন।|!|529|
somatic|Functional neurological / somatic symptom disorder|ফাংশনাল সমস্যা|2|fatigue2 dizzy2 numb1 chestpain1 weakside1 seizure1 anxiety2||<50|আগে শারীরিক রোগ বাদ দিন।||1276|
rls|Restless legs syndrome|রেস্টলেস লেগ|2|insomnia2 cramps2 numb1|fer-2 cr+1||Ferritin; রাতে পা নাড়াতে ইচ্ছা।||1204|
frozen|Frozen shoulder / rotator cuff disease|ফ্রোজেন শোল্ডার|3|shoulder3 diabhx2 shoulder3|||নড়াচড়া পরীক্ষা, sugar, TSH; physiotherapy।||1030|
dental|Dental or gum infection|দাঁত বা মাড়ির সংক্রমণ|4|toothgum3 facepuff1 trismus1 fever1 toothgum3|neut+1||দাঁতের ডাক্তার; sugar দেখুন।||823|
otitis|Otitis (ear infection)|কানের সংক্রমণ|4|earpain3 fever2 deaf1 vertigo1 earpain3|neut+1||কান পরীক্ষা; সুগার রোগীতে তীব্র হলে জরুরি।||348|
psych|Schizophrenia or other psychosis|সাইকোসিস / সিজোফ্রেনিয়া|2|halluc3 behav3 insomnia2 anxiety1 halluc3 behav3 mania1|||আগে শারীরিক কারণ ও মাদক বাদ দিন; মনোরোগ বিশেষজ্ঞ।||1281|
bipolar|Bipolar disorder|বাইপোলার ডিসঅর্ডার|1|mania3 insomnia2 lowmood2 behav2 mania3|||TSH; মনোরোগ বিশেষজ্ঞ।||1283|
vita|Vitamin A deficiency|ভিটামিন A ঘাটতি|1|nightblind3 dryeye2 dryskin1 nightblind3||<40|চোখ পরীক্ষা; vitamin A দিন।||1247|
gynae|Fibroid, endometriosis or hormonal bleeding|ফাইব্রয়েড / এন্ডোমেট্রিওসিস|4|menorr3 dysmen3 lowabd2 pmb2 abdmass1 infert2 pallor2 dysmen3 pmb3|hb-2 mcv-1 fer-2|F|Pelvic USG, pregnancy test, CBC।|||
cervca|Cervical or endometrial cancer|জরায়ুর ক্যান্সার|2|pmb3 discharge2 wtloss1 lowabd1 pmb3|hb-2 cr+1|F>35|Speculum পরীক্ষা, VIA/Pap, biopsy।|!||
breastca|Breast cancer|স্তন ক্যান্সার|2|breastl3 nodes2 wtloss1 bonepain1 breastl3|alp+1|F>30|Triple assessment: পরীক্ষা, imaging, biopsy।|!|183|
hydro|Hydrocele or hernia|হাইড্রোসিল / হার্নিয়া|3|scrswell3 testis2 scrswell3||M|Transillumination, USG; হঠাৎ ব্যথা হলে জরুরি।|||
venous|Chronic venous insufficiency / varicose veins|পায়ের শিরার রোগ|3|legulc3 oedema2 pigment1 legulc3||>30|Duplex; compression (আগে ABPI)।||1105|`};
if(typeof module!=="undefined") module.exports=KB;
