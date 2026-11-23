import type { AnswerOption, Question } from "./questions";

type DraftQuestion = {
  question: string;
  options: [string, string, string, string];
  correctAnswer: AnswerOption;
  explanation: string;
  passage?: string;
};

function q(
  question: string,
  options: DraftQuestion["options"],
  correctAnswer: AnswerOption,
  explanation: string,
  passage?: string,
): DraftQuestion {
  return { question, options, correctAnswer, explanation, passage };
}

function section(
  subject: string,
  questions: DraftQuestion[],
  subSection?: "Hindi" | "Sanskrit" | "English",
): Omit<Question, "id">[] {
  return questions.map(({ options, ...question }) => ({
    ...question,
    subject,
    subSection,
    options: { A: options[0], B: options[1], C: options[2], D: options[3] },
  }));
}

const hindiPassage =
  "Jab bachche prakriti ko nikat se dekhte hain, ve paudhon aur mausam mein hone wale badlavon ko samajhna seekhte hain. Shikshak unhe prashna poochhne, apne anubhav likhne aur ek-doosre ke vichar sunne ke liye protsahit karta hai. Is tarah seekhna pustak se bahar ke jeevan se judta hai.";
const sanskritPassage =
  "Vrikshah asmakam mitrani santi. Te chhayam phalani ca yacchanti. Vayam vrikshan rakshamah, jalena sinchamah, paryavaranam ca shuddham kurmah.";
const englishPassage =
  "A classroom library gives children a quiet place to choose books that interest them. When they read regularly and talk about stories with classmates, they build vocabulary, confidence and a lasting habit of reading.";

export const thirdMockQuestions: Question[] = [
  ...section("General Knowledge & Current Affairs", [
    q("Which organisation has its headquarters in Geneva and coordinates international public health work?", ["UNESCO", "World Health Organization", "UNICEF", "World Bank"], "B", "The World Health Organization (WHO) is headquartered in Geneva, Switzerland."),
    q("In which year did the Champaran Satyagraha take place?", ["1905", "1917", "1922", "1930"], "B", "Gandhi led the Champaran Satyagraha in Bihar in 1917."),
    q("Which is the largest planet in the Solar System?", ["Saturn", "Earth", "Jupiter", "Neptune"], "C", "Jupiter is the largest planet by both diameter and mass."),
    q("Where is the Sanchi Stupa, a major Buddhist monument, located?", ["Madhya Pradesh", "Bihar", "Odisha", "Gujarat"], "A", "The Great Stupa at Sanchi is in Madhya Pradesh."),
    q("Who was the first President of the Republic of India?", ["Jawaharlal Nehru", "Dr. Rajendra Prasad", "Sardar Vallabhbhai Patel", "Dr. S. Radhakrishnan"], "B", "Dr. Rajendra Prasad became India's first President in 1950."),
    q("Which constitutional body conducts elections to Parliament and State Legislatures in India?", ["Union Public Service Commission", "Election Commission of India", "Finance Commission", "National Human Rights Commission"], "B", "The Election Commission of India conducts elections under Article 324."),
    q("The Taj Mahal is situated on the bank of which river?", ["Ganga", "Gomti", "Yamuna", "Narmada"], "C", "The Taj Mahal stands on the Yamuna River in Agra."),
    q("Which pair correctly names the two Houses of the Parliament of India?", ["Lok Sabha and Rajya Sabha", "Vidhan Sabha and Lok Sabha", "Rajya Sabha and Gram Sabha", "Lok Sabha and Supreme Court"], "A", "India's Parliament consists of the President and two Houses: Lok Sabha and Rajya Sabha."),
    q("The Jallianwala Bagh massacre took place in which year?", ["1905", "1919", "1927", "1942"], "B", "The massacre in Amritsar occurred on 13 April 1919."),
    q("Which Indian freedom fighter is popularly known as the 'Iron Man of India'?", ["Subhas Chandra Bose", "Sardar Vallabhbhai Patel", "Bal Gangadhar Tilak", "Lala Lajpat Rai"], "B", "Sardar Vallabhbhai Patel is widely known as the Iron Man of India."),
    q("International Yoga Day is observed each year on:", ["5 June", "21 June", "11 July", "2 October"], "B", "The United Nations observes International Yoga Day on 21 June."),
    q("Which institution is responsible for issuing most currency notes in India?", ["State Bank of India", "Reserve Bank of India", "NITI Aayog", "Ministry of Commerce"], "B", "The Reserve Bank of India issues banknotes, except the one-rupee note."),
    q("The Preamble describes India as a:", ["Monarchy", "Sovereign, Socialist, Secular, Democratic Republic", "Confederation of kingdoms", "Military state"], "B", "These words in the Preamble describe the nature of the Indian Republic."),
    q("The normal term of the Lok Sabha, unless dissolved earlier, is:", ["Three years", "Four years", "Five years", "Six years"], "C", "The Lok Sabha normally continues for five years from its first sitting."),
    q("Which Article of the Constitution guarantees protection of life and personal liberty?", ["Article 14", "Article 19", "Article 21", "Article 32"], "C", "Article 21 protects life and personal liberty."),
    q("Who composed the song 'Vande Mataram'?", ["Rabindranath Tagore", "Bankim Chandra Chattopadhyay", "Muhammad Iqbal", "Sarojini Naidu"], "B", "Bankim Chandra Chattopadhyay wrote 'Vande Mataram'."),
    q("Which is the smallest continent by land area?", ["Europe", "Australia", "South America", "Antarctica"], "B", "Australia is the smallest continent by land area."),
    q("Which gas is present in the greatest proportion in Earth's atmosphere?", ["Oxygen", "Carbon dioxide", "Nitrogen", "Argon"], "C", "Nitrogen makes up about 78% of dry air."),
    q("The Tropic of Cancer passes through which Indian state?", ["Kerala", "Punjab", "Madhya Pradesh", "Tamil Nadu"], "C", "The Tropic of Cancer crosses Madhya Pradesh, among several other Indian states."),
    q("Which Indian classical dance form is strongly associated with Kerala?", ["Kathak", "Kuchipudi", "Mohiniyattam", "Sattriya"], "C", "Mohiniyattam developed in Kerala."),
    q("The term 'GDP' is used to measure the value of:", ["Only imported goods", "Final goods and services produced within a country", "Government tax revenue only", "A country's population"], "B", "Gross Domestic Product measures the value of final goods and services produced within a country's borders."),
    q("Which freedom movement began after the Congress adopted the resolution at Lahore in 1929?", ["Civil Disobedience Movement", "Quit India Movement", "Non-Cooperation Movement", "Swadeshi Movement"], "A", "The Lahore resolution for complete independence was followed by the Civil Disobedience Movement in 1930."),
    q("Which vitamin is produced in the skin when it is exposed to sunlight?", ["Vitamin A", "Vitamin C", "Vitamin D", "Vitamin K"], "C", "Sunlight enables the skin to synthesise vitamin D."),
    q("What is the capital city of Assam?", ["Guwahati", "Dispur", "Shillong", "Imphal"], "B", "Dispur is the capital of Assam."),
    q("Which day is observed in India as National Science Day?", ["28 February", "14 November", "15 August", "5 September"], "A", "National Science Day is observed on 28 February to mark C. V. Raman's discovery of the Raman Effect.")
  ]),
  ...section("Logical Reasoning", [
    q("Find the next number: 2, 6, 12, 20, 30, ___.", ["36", "40", "42", "44"], "C", "The terms are n(n + 1): 1×2, 2×3, 3×4, 4×5, 5×6; the next is 6×7 = 42."),
    q("If each letter is moved two places forward in the alphabet, how is LAMP coded?", ["NCOR", "NCOQ", "MBNQ", "OCPS"], "A", "Move each letter forward by two: L→N, A→C, M→O, P→R."),
    q("A person walks 4 km north, 3 km east, and then 4 km south. Where are they from the starting point?", ["3 km east", "3 km west", "4 km south", "7 km north"], "A", "The north and south movements cancel, leaving a displacement of 3 km east."),
    q("Choose the item that does not belong: triangle, square, circle, cube.", ["Triangle", "Square", "Circle", "Cube"], "D", "A cube is three-dimensional; the other choices are two-dimensional plane figures."),
    q("If today is Wednesday, what day will it be 10 days from today?", ["Friday", "Saturday", "Sunday", "Monday"], "B", "Ten days is three days beyond one full week; Wednesday plus three days is Saturday.")
  ]),
  ...section("Hindi, Sanskrit & English", [
    q("According to the passage, what do children learn by observing nature closely?", ["To memorise every textbook", "To notice changes in plants and weather", "To avoid asking questions", "To study only indoors"], "B", "The passage says children learn to understand changes in plants and weather.", hindiPassage),
    q("What does the teacher encourage children to do?", ["Copy silently", "Ask questions and share ideas", "Avoid writing experiences", "Work without listening to others"], "B", "The teacher encourages questions, writing experiences, and listening to peers.", hindiPassage),
    q("The passage says that this kind of learning connects books with:", ["Examinations only", "Life outside the textbook", "Computer games", "School rules"], "B", "It connects learning in books with experiences from everyday life.", hindiPassage),
    q("Choose the Hindi synonym (paryayvachi) of 'sahas'.", ["Bhay", "Himmat", "Dukh", "Krodh"], "B", "'Himmat' means courage and is a synonym of 'sahas'."),
    q("Choose the antonym (vilom) of 'ujala'.", ["Prakash", "Kiran", "Andhera", "Suraj"], "C", "'Andhera' (darkness) is the opposite of 'ujala' (light)."),
    q("Which word is a pronoun (sarvanam) in the sentence 'Vah roz pustakalaya jati hai'?", ["Roz", "Pustakalaya", "Vah", "Jati"], "C", "'Vah' (she) stands in place of a person's name and is a pronoun."),
    q("Choose the correct plural form of the Hindi word 'kitaab'.", ["Kitaaben", "Kitaabi", "Kitabiya", "Kitaab ka"], "A", "'Kitaaben' is the standard plural form of 'kitaab'."),
    q("What does the idiom 'haath batana' mean?", ["To refuse help", "To help someone", "To raise a question", "To hide a hand"], "B", "'Haath batana' means to lend a hand or help."),
    q("Which word is correctly spelled?", ["Aashirwad", "Ashirvaad", "Aashirvaad", "Ashirwad"], "C", "'Aashirvaad' is the standard spelling for a blessing."),
    q("In 'Bachche maidan mein khel rahe hain', which word is the verb?", ["Bachche", "Maidan", "Mein", "Khel rahe hain"], "D", "'Khel rahe hain' expresses the action, so it is the verb phrase."),
  ], "Hindi"),
  ...section("Hindi, Sanskrit & English", [
    q("According to the passage, what do the trees give to people?", ["Only timber", "Shade and fruits", "Rain every day", "Books"], "B", "The passage says trees provide shade and fruits.", sanskritPassage),
    q("What do the people do to care for the trees?", ["Cut them down", "Water and protect them", "Cover them with soil", "Move them indoors"], "B", "The passage says 'jalena sinchamah' and 'vrikshan rakshamah': we water and protect trees.", sanskritPassage),
    q("What do the trees help keep clean, according to the passage?", ["The classroom", "The environment", "The river only", "The road"], "B", "The passage says people keep the environment clean.", sanskritPassage),
    q("What is the meaning of the Sanskrit word 'mitram'?", ["Enemy", "Friend", "Teacher", "Student"], "B", "'Mitram' means friend."),
    q("Choose the correct meaning of 'balakah pathati'.", ["The boy reads", "The boy sleeps", "The girl sings", "The boys run"], "A", "'Balakah' means boy and 'pathati' means reads."),
    q("Which is the Sanskrit word for 'water'?", ["Agni", "Jalam", "Vayuh", "Gaganam"], "B", "'Jalam' means water."),
    q("In 'Ramah phalam khadati', which word is the verb?", ["Ramah", "Phalam", "Khadati", "None"], "C", "'Khadati' means eats and is the verb."),
    q("Which pronoun means 'I' in Sanskrit?", ["Aham", "Tvam", "Vayam", "Yuyam"], "A", "'Aham' is the first-person singular pronoun 'I'."),
    q("The Sanskrit word 'nadi' means:", ["Mountain", "River", "House", "Flower"], "B", "'Nadi' means river."),
    q("Which form is the dual (dvivachana) of 'phalam' in the nominative/accusative?", ["Phalani", "Phale", "Phalena", "Phalasya"], "B", "The neuter dual form of 'phalam' is 'phale'."),
  ], "Sanskrit"),
  ...section("Hindi, Sanskrit & English", [
    q("What is the main benefit of talking about stories with classmates, according to the passage?", ["It builds vocabulary and confidence", "It replaces all writing", "It reduces the number of books", "It makes reading unnecessary"], "A", "The passage says reading and discussing stories build vocabulary, confidence, and a reading habit.", englishPassage),
    q("Where can children choose books that interest them?", ["In a classroom library", "At the sports ground", "In the staff room", "At the school gate"], "A", "The first sentence identifies the classroom library as a place to choose books.", englishPassage),
    q("Which habit does the passage say regular reading can build?", ["A habit of avoiding stories", "A lasting habit of reading", "A habit of memorising rules", "A habit of working alone"], "B", "The passage explicitly mentions building a lasting habit of reading.", englishPassage),
    q("Choose the correct article: She bought ___ umbrella.", ["a", "an", "the", "no article"], "B", "'Umbrella' begins with a vowel sound, so it takes 'an'."),
    q("Choose the correct verb: Neither of the answers ___ correct.", ["are", "were", "is", "have"], "C", "'Neither' is singular here and takes the singular verb 'is'."),
    q("Choose the passive form of 'The children planted saplings'.", ["Saplings planted the children.", "Saplings were planted by the children.", "Saplings are planting by children.", "The children were planted by saplings."], "B", "Simple past passive uses 'were + past participle': 'were planted'."),
    q("Choose the correctly punctuated sentence.", ["Where are you going.", "Where are you going?", "Where are you going!", "Where are you going,"], "B", "A direct question ends with a question mark."),
    q("Choose the synonym of 'brief'.", ["Short", "Distant", "Silent", "Heavy"], "A", "'Brief' means short in duration or length."),
    q("Choose the antonym of 'ancient'.", ["Old", "Historic", "Modern", "Former"], "C", "'Modern' is the opposite of 'ancient'."),
    q("Choose the correct preposition: The children arrived ___ school early.", ["at", "on", "by", "from"], "A", "The natural phrase is 'arrived at school'."),
  ], "English"),
  ...section("Science", [
    q("Which part of a plant absorbs most water and minerals from the soil?", ["Flower", "Root hairs", "Fruit", "Seed coat"], "B", "Root hairs provide a large surface area for absorbing water and minerals."),
    q("A material through which electric current can flow easily is called a:", ["Conductor", "Reflector", "Lubricant", "Fuel"], "A", "Conductors allow electric charges to move through them easily."),
    q("Which change of state occurs when water vapour becomes liquid water?", ["Melting", "Freezing", "Condensation", "Sublimation"], "C", "Condensation is the change from gas to liquid."),
    q("Which blood cells help defend the body against infection?", ["Red blood cells", "White blood cells", "Platelets", "Plasma only"], "B", "White blood cells are key components of the body's immune defence."),
    q("What is the main function of a fuse in an electrical circuit?", ["To store charge", "To break the circuit when current is excessive", "To increase current", "To convert current into sound"], "B", "A fuse melts and opens the circuit when current exceeds a safe value."),
    q("Which gas do green plants absorb for photosynthesis?", ["Oxygen", "Nitrogen", "Carbon dioxide", "Hydrogen"], "C", "Plants use carbon dioxide and water to make sugars during photosynthesis."),
    q("Which simple machine is a ramp?", ["Lever", "Inclined plane", "Pulley", "Wheel and axle"], "B", "A ramp is an inclined plane that helps raise or lower objects with less force."),
    q("Which organ pumps blood throughout the human body?", ["Lung", "Kidney", "Heart", "Stomach"], "C", "The heart pumps blood through the circulatory system.")
  ]),
  ...section("Mathematics", [
    q("What is 15% of 240?", ["24", "30", "36", "40"], "C", "10% of 240 is 24 and 5% is 12; together they make 36."),
    q("Simplify the ratio 18:24.", ["2:3", "3:4", "4:5", "6:8"], "B", "Dividing both terms by 6 gives 3:4."),
    q("A book costs Rs. 80. What is the cost of 7 books?", ["Rs. 480", "Rs. 540", "Rs. 560", "Rs. 640"], "C", "7 × 80 = Rs. 560."),
    q("Find the perimeter of a square whose side is 9 cm.", ["18 cm", "27 cm", "36 cm", "81 cm"], "C", "The perimeter of a square is 4 × side, so 4 × 9 = 36 cm."),
    q("What is 3/5 of 50?", ["20", "25", "30", "35"], "C", "50 ÷ 5 = 10, and 10 × 3 = 30."),
    q("Solve: 5x = 45.", ["7", "8", "9", "10"], "C", "Divide both sides by 5 to get x = 9."),
    q("A bus travels 180 km in 4 hours. What is its average speed?", ["35 km/h", "40 km/h", "45 km/h", "50 km/h"], "C", "Average speed = distance ÷ time = 180 ÷ 4 = 45 km/h."),
    q("What is the area of a triangle with base 12 cm and height 5 cm?", ["17 cm²", "30 cm²", "60 cm²", "120 cm²"], "B", "Area = 1/2 × base × height = 1/2 × 12 × 5 = 30 cm²."),
    q("Find the HCF of 24 and 36.", ["6", "8", "12", "18"], "C", "The greatest number dividing both 24 and 36 is 12."),
    q("What is the value of 2.4 + 0.75?", ["2.85", "3.05", "3.15", "3.25"], "C", "Align decimal places: 2.40 + 0.75 = 3.15."),
    q("A price of Rs. 500 is reduced by 10%. What is the new price?", ["Rs. 400", "Rs. 450", "Rs. 475", "Rs. 490"], "B", "10% of Rs. 500 is Rs. 50; the reduced price is Rs. 450."),
    q("What is the mean of 6, 8, 10 and 12?", ["8", "9", "10", "11"], "B", "The sum is 36; dividing by 4 gives a mean of 9."),
    q("How many centimetres are there in 3.2 metres?", ["32 cm", "320 cm", "3,200 cm", "0.32 cm"], "B", "One metre is 100 centimetres, so 3.2 m = 320 cm."),
    q("A rectangle has length 11 cm and width 4 cm. What is its area?", ["15 cm²", "30 cm²", "44 cm²", "60 cm²"], "C", "Area = length × width = 11 × 4 = 44 cm²."),
    q("What is the probability of getting a head when a fair coin is tossed once?", ["0", "1/4", "1/2", "1"], "C", "A fair coin has two equally likely outcomes, so the probability is 1/2."),
    q("What is the next multiple of 7 after 56?", ["60", "61", "63", "64"], "C", "The next integer after 56 that is divisible by 7 is 63.")
  ]),
  ...section("Environment & Social Studies", [
    q("Which instrument is used to show directions on a map?", ["Thermometer", "Compass", "Barometer", "Periscope"], "B", "A compass indicates directions and helps orient a map."),
    q("Which soil is generally considered suitable for growing cotton in India?", ["Black soil", "Laterite soil", "Mountain soil", "Desert sand"], "A", "Black soil retains moisture and is traditionally well suited to cotton cultivation."),
    q("Which public service is primarily responsible for maintaining law and order in a locality?", ["Police", "Post office", "Library", "Museum"], "A", "The police help maintain public order and enforce the law."),
    q("What is the main purpose of a national park?", ["To conserve wildlife and habitats", "To expand factories", "To increase road traffic", "To mine all minerals"], "A", "National parks protect wildlife and natural ecosystems."),
    q("Which of these is a responsible way to save water at home?", ["Leave taps running", "Repair leaking taps", "Wash one item at a time under a running tap", "Discard rainwater"], "B", "Fixing leaks prevents unnecessary water loss."),
    q("Which map feature explains the symbols used on a map?", ["Legend or key", "Scale bar only", "Border", "Compass needle"], "A", "The map legend explains the meaning of its symbols."),
    q("A local self-government body in a village is called a:", ["Municipal corporation", "Gram Panchayat", "High Court", "Lok Sabha"], "B", "The Gram Panchayat is the local self-government body at village level."),
    q("Which action best reduces household solid waste?", ["Burn mixed waste", "Reuse containers and separate recyclable materials", "Put all waste in a river", "Use more single-use packaging"], "B", "Reusing items and separating recyclables reduce waste sent for disposal.")
  ]),
  ...section("Teaching Skills", [
    q("Before planning a lesson, a teacher should first identify:", ["Learning outcomes", "The longest activity", "A punishment", "The final seating chart only"], "A", "Clear learning outcomes guide activities, resources and assessment."),
    q("A teacher asks learners to predict what will happen in an experiment. This mainly encourages:", ["Curiosity and scientific thinking", "Copying without reflection", "Competition only", "Silence"], "A", "Making and checking predictions promotes curiosity and inquiry."),
    q("Which is an example of formative assessment?", ["A brief exit question used to plan the next lesson", "Only the annual final examination", "A certificate at graduation", "A school ranking report"], "A", "Formative assessment gathers evidence during learning so instruction can be adjusted."),
    q("A learner gives an incorrect answer. What is the most constructive response?", ["Ask how they reached it and guide their next step", "Ridicule the learner", "Stop the lesson", "Record the answer as misconduct"], "A", "Exploring the learner's reasoning helps identify misconceptions and support learning."),
    q("Which classroom resource is most suitable for introducing fractions to young learners?", ["Equal-sized paper strips", "A list of unrelated dates", "A long lecture only", "A blank attendance register"], "A", "Paper strips let learners compare equal parts concretely."),
    q("In a mixed-ability class, differentiated instruction means:", ["Using appropriate ways to support different learning needs", "Giving support only to the fastest learners", "Using one task without adjustment in every case", "Removing all learning goals"], "A", "Differentiation adapts support and pathways while maintaining meaningful learning goals."),
    q("Why should a teacher connect a new concept with learners' prior knowledge?", ["It helps them make sense of new ideas", "It prevents questions", "It replaces practice", "It ensures every learner has identical experience"], "A", "Linking new learning to prior knowledge supports understanding and retention."),
    q("Which practice best supports a safe and inclusive classroom discussion?", ["Set respectful turn-taking expectations", "Allow interruptions", "Accept personal insults", "Invite only high scorers"], "A", "Shared norms for respectful turn-taking help all learners participate safely.")
  ]),
  ...section("Child Psychology", [
    q("In Piaget's theory, conservation tasks are typically understood in the:", ["Sensorimotor stage", "Pre-operational stage", "Concrete operational stage", "Prenatal stage"], "C", "Children in the concrete operational stage develop logical reasoning about conservation."),
    q("A child learns a task with adult guidance that they cannot yet do alone. This is most closely related to:", ["Zone of Proximal Development", "Classical conditioning", "Reflex action", "Fixed intelligence"], "A", "The Zone of Proximal Development describes learning possible with guidance."),
    q("A learner practises drawing because it is enjoyable, not for a prize. This is:", ["Intrinsic motivation", "Extrinsic punishment", "Negative transfer", "Imitation only"], "A", "Intrinsic motivation comes from interest or satisfaction in the activity itself."),
    q("Which observation best reflects individual differences among children?", ["Children may learn at different rates and in different ways", "All children have identical interests", "Age determines every ability exactly", "Only marks reveal learning"], "A", "Learners vary in pace, interests, prior experience and support needs."),
    q("A child understands a concept better after using counters and blocks. This illustrates the value of:", ["Concrete learning materials", "Avoiding practice", "Punishment", "Silent copying"], "A", "Concrete materials make abstract ideas easier to explore and understand."),
    q("Which response can help a child who is anxious about making mistakes?", ["Offer supportive feedback and value effort", "Compare the child publicly with peers", "Remove all challenging tasks", "Ignore the concern"], "A", "Supportive feedback can reduce fear and encourage persistence."),
    q("In child development, the term 'individual variation' means:", ["Children can develop at different rates", "Every child follows an identical timetable", "Development is only physical", "Learning cannot change"], "A", "Developmental patterns are common, but timing and expression vary between children."),
    q("A learner who has difficulty reading should first receive:", ["Observation and an appropriate learning assessment", "A permanent label without assessment", "Less opportunity to read", "Public correction"], "A", "Assessment helps identify the specific difficulty and appropriate support.")
  ]),
  ...section("Information Technology", [
    q("Which device is commonly used to enter text into a computer?", ["Keyboard", "Monitor", "Speaker", "Projector"], "A", "A keyboard is an input device used to enter text and commands."),
    q("Which file format is commonly used for a portable document that preserves page layout?", [".mp3", ".pdf", ".jpg", ".exe"], "B", "PDF is designed to preserve document layout across devices."),
    q("A strong password should generally be:", ["The user's name only", "Long and difficult to guess", "Shared with classmates", "The word 'password'"], "B", "Long, unique passwords are harder to guess; they should not be shared."),
    q("What should a user do with an unexpected message asking for a password through a link?", ["Verify the sender and avoid entering credentials through the link", "Reply with the password", "Forward it to everyone", "Disable the screen lock"], "A", "Unexpected credential requests can be phishing; verify independently and do not disclose the password.")
  ]),
  ...section("Life Skills, Management & Attitude", [
    q("A learner is being left out of a group activity. What should the teacher do?", ["Support fair inclusion and respectful participation", "Ignore the learner", "Praise exclusion", "Cancel all group activities"], "A", "Inclusive participation supports dignity, belonging and equal opportunity."),
    q("A colleague offers a different idea during planning. A professional response is to:", ["Listen and consider the idea respectfully", "Dismiss it immediately", "Make a personal remark", "Stop the discussion"], "A", "Respectful listening supports collaboration and better decisions."),
    q("Which action demonstrates responsible time management?", ["Plan tasks and set priorities", "Delay every task", "Ignore deadlines", "Begin many tasks and finish none"], "A", "Planning and prioritising make deadlines easier to manage."),
    q("A parent is upset about a classroom issue. The teacher should first:", ["Listen calmly and clarify the concern", "Argue before hearing the details", "Discuss the child publicly", "Promise an outcome without checking"], "A", "Calm listening helps understand the concern and respond professionally."),
    q("When a learner makes a mistake while speaking, classmates should be encouraged to:", ["Listen respectfully and let the learner continue", "Laugh loudly", "Interrupt repeatedly", "Refuse future participation"], "A", "Respectful listening helps maintain emotional safety and confidence."),
    q("Which choice best demonstrates honesty in school work?", ["Acknowledge and correct an error", "Copy another person's work", "Hide a mistake", "Change a record without permission"], "A", "Honesty means acknowledging errors and correcting them transparently."),
    q("A team has a disagreement. What is a constructive first step?", ["Hear each person's view and identify shared goals", "Assign blame immediately", "Stop communicating", "Let the loudest person decide"], "A", "Listening and identifying common goals create a basis for resolving conflict."),
    q("A teacher wants to encourage learner confidence. Which feedback is most helpful?", ["Specific feedback about effort and the next step", "A fixed label such as 'weak'", "Public comparison with the top learner", "No response at all"], "A", "Specific, constructive feedback affirms effort and gives learners a direction for improvement.")
  ])
].map((question, index) => ({ id: index + 1, ...question }));
