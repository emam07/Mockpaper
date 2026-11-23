export type AnswerOption = "A" | "B" | "C" | "D";

export type Subject = string;

export interface Question {
  id: number;
  subject: Subject;
  subSection?: "Hindi" | "Sanskrit" | "English";
  passage?: string;
  question: string;
  options: Record<AnswerOption, string>;
  correctAnswer: AnswerOption;
  explanation: string;
}

export const SUBJECTS: { name: Subject; count: number; start: number; end: number }[] = [
  { name: "General Knowledge & Current Affairs", count: 25, start: 1, end: 25 },
  { name: "Logical Reasoning", count: 5, start: 26, end: 30 },
  { name: "Hindi, Sanskrit & English", count: 30, start: 31, end: 60 },
  { name: "Science", count: 8, start: 61, end: 68 },
  { name: "Mathematics", count: 16, start: 69, end: 84 },
  { name: "Environment & Social Studies", count: 8, start: 85, end: 92 },
  { name: "Teaching Skills", count: 8, start: 93, end: 100 },
  { name: "Child Psychology", count: 8, start: 101, end: 108 },
  { name: "Information Technology", count: 4, start: 109, end: 112 },
  { name: "Life Skills, Management & Attitude", count: 8, start: 113, end: 120 },
];

// Source: UPSuperTET2026FullLengthMockTest.pdf provided in the workspace.
// To use another paper, replace these entries while keeping IDs 1?120, the
// subject totals in SUBJECTS, four options, the answer key, and explanations.
// Add the same passage text to each question that refers to that passage.
export const questions: Question[] = [
  {
    "id": 1,
    "question": "Who among the following was the first woman Chief Minister of an Indian state, serving in Uttar Pradesh from 1963 to 1967?",
    "options": {
      "A": "Sarojini Naidu",
      "B": "Sucheta Kripalani",
      "C": "Vijaya Lakshmi Pandit",
      "D": "Rajkumari Amrit Kaur"
    },
    "subject": "General Knowledge & Current Affairs",
    "correctAnswer": "B",
    "explanation": "Sucheta Kripalani became the first woman Chief Minister of an Indian state when she took office in Uttar Pradesh in October 1963. Sarojini Naidu was the first woman Governor of Uttar Pradesh."
  },
  {
    "id": 2,
    "question": "In which year was the historic Lucknow Pact signed between the Indian National Congress and the All-India Muslim League?",
    "options": {
      "A": "1907",
      "B": "1911",
      "C": "1916",
      "D": "1919"
    },
    "subject": "General Knowledge & Current Affairs",
    "correctAnswer": "C",
    "explanation": "The Lucknow Pact was signed in December 1916 during the joint session of the Indian National Congress (presided over by Ambica Charan Mazumdar) and the Muslim League in Lucknow."
  },
  {
    "id": 3,
    "question": "Which social reformer founded the 'Satyashodhak Samaj' (Truth-Seekers' Society) in Pune in 1873 to challenge caste-based discrimination?",
    "options": {
      "A": "Swami Dayananda Saraswati",
      "B": "Jyotirao Phule",
      "C": "Gopal Hari Deshmukh",
      "D": "Mahadev Govind Ranade"
    },
    "subject": "General Knowledge & Current Affairs",
    "correctAnswer": "B",
    "explanation": "Jyotirao Phule founded the Satyashodhak Samaj on 24 September 1873 in Pune to promote education and social equality among marginalised communities."
  },
  {
    "id": 4,
    "question": "Which Article of the Constitution of India provides for free and compulsory education for all children aged 6 to 14 years as a Fundamental Right?",
    "options": {
      "A": "Article 19(1)(a)",
      "B": "Article 21",
      "C": "Article 21A",
      "D": "Article 45"
    },
    "subject": "General Knowledge & Current Affairs",
    "correctAnswer": "C",
    "explanation": "Inserted by the 86th Constitutional Amendment Act, 2002, Article 21A makes free and compulsory education for children aged 6 to 14 years a Fundamental Right."
  },
  {
    "id": 5,
    "question": "Under the 73rd Constitutional Amendment Act, 1992, what minimum proportion of total seats in Panchayati Raj Institutions is reserved for women?",
    "options": {
      "A": "One-fourth (25%)",
      "B": "One-third (33.3%)",
      "C": "One-half (50%)",
      "D": "Two-fifths (40%)"
    },
    "subject": "General Knowledge & Current Affairs",
    "correctAnswer": "B",
    "explanation": "Article 243D (added by the 73rd Amendment) mandates that not less than one-third of the total number of seats to be filled by direct election in every Panchayat shall be reserved for women."
  },
  {
    "id": 6,
    "question": "Which Constitutional Amendment lowered the voting age for Lok Sabha and State Legislative Assembly elections from 21 years to 18 years?",
    "options": {
      "A": "42nd Amendment Act",
      "B": "44th Amendment Act",
      "C": "61st Amendment Act",
      "D": "73rd Amendment Act"
    },
    "subject": "General Knowledge & Current Affairs",
    "correctAnswer": "C",
    "explanation": "The 61st Constitutional Amendment Act, 1988 (effective March 1989) amended Article 326 to reduce the minimum voting age from 21 to 18 years."
  },
  {
    "id": 7,
    "question": "Which river is known as the 'Sorrow of Bihar' due to its frequent course changes and devastating floods?",
    "options": {
      "A": "Gandak",
      "B": "Kosi",
      "C": "Son",
      "D": "Ghaghara"
    },
    "subject": "General Knowledge & Current Affairs",
    "correctAnswer": "B",
    "explanation": "The Kosi River carries heavy silt from the Himalayas and frequently shifts its channel across the plains of northern Bihar, earning it the name 'Sorrow of Bihar'."
  },
  {
    "id": 8,
    "question": "Which mountain pass connects Srinagar in Kashmir Valley with Leh in Ladakh?",
    "options": {
      "A": "Rohtang Pass",
      "B": "Zoji La",
      "C": "Nathu La",
      "D": "Shipki La"
    },
    "subject": "General Knowledge & Current Affairs",
    "correctAnswer": "B",
    "explanation": "Zoji La is a high mountain pass in the Himalayas (on NH-1) connecting Srinagar and Leh. Rohtang and Shipki La are in Himachal Pradesh, and Nathu La is in Sikkim."
  },
  {
    "id": 9,
    "question": "In India's monetary policy framework, which body is statutorily responsible for setting the benchmark policy repo rate to maintain price stability?",
    "options": {
      "A": "NITI Aayog",
      "B": "Finance Commission",
      "C": "Monetary Policy Committee (MPC)",
      "D": "Securities and Exchange Board of India (SEBI)"
    },
    "subject": "General Knowledge & Current Affairs",
    "correctAnswer": "C",
    "explanation": "Constituted under the RBI Act, 1934 (amended in 2016), the six-member Monetary Policy Committee (MPC) chaired by the RBI Governor determines the policy repo rate. Questions 1–120"
  },
  {
    "id": 10,
    "question": "Which index is published annually by the United Nations Development Programme (UNDP) to measure life expectancy, education, and per capita income?",
    "options": {
      "A": "Global Hunger Index",
      "B": "Human Development Index (HDI)",
      "C": "Global Innovation Index",
      "D": "Ease of Doing Business Index"
    },
    "subject": "General Knowledge & Current Affairs",
    "correctAnswer": "B",
    "explanation": "The Human Development Index (HDI), published by the UNDP in its Human Development Report, assesses three dimensions: a long and healthy life, access to knowledge, and a decent standard of living."
  },
  {
    "id": 11,
    "question": "Where is the headquarters of the United Nations Educational, Scientific and Cultural Organization (UNESCO) located?",
    "options": {
      "A": "Geneva, Switzerland",
      "B": "Vienna, Austria",
      "C": "Paris, France",
      "D": "Rome, Italy"
    },
    "subject": "General Knowledge & Current Affairs",
    "correctAnswer": "C",
    "explanation": "UNESCO is headquartered at Place de Fontenoy in Paris, France. Geneva hosts WHO and ILO; Rome hosts FAO; Vienna hosts IAEA."
  },
  {
    "id": 12,
    "question": "Which Indian state is the sole state symbol of the Swamp Deer (Barasingha) and features a pair of Matsya (fish) and a bow-and-arrow on its official state emblem?",
    "options": {
      "A": "Madhya Pradesh",
      "B": "Uttar Pradesh",
      "C": "Uttarakhand",
      "D": "Rajasthan"
    },
    "subject": "General Knowledge & Current Affairs",
    "correctAnswer": "B",
    "explanation": "Uttar Pradesh has the Swamp Deer (Barasingha) as its state animal, and its state emblem depicts the confluence of the Ganga and Yamuna, a pair of Matsya (Awadh), and a bow and arrow (Ayodhya)."
  },
  {
    "id": 13,
    "question": "In which district of Uttar Pradesh is Dudhwa National Park, a prominent habitat for the Swamp Deer and Bengal Tiger, situated?",
    "options": {
      "A": "Pilibhit",
      "B": "Lakhimpur Kheri",
      "C": "Bahraich",
      "D": "Mirzapur"
    },
    "subject": "General Knowledge & Current Affairs",
    "correctAnswer": "B",
    "explanation": "Dudhwa National Park is located in the Terai belt of Lakhimpur Kheri district in Uttar Pradesh, bordering Nepal."
  },
  {
    "id": 14,
    "question": "Which Uttar Pradesh institution serves as the apex state-level body for school curriculum, textbook development, and teacher training research?",
    "options": {
      "A": "UP Higher Education Services Commission",
      "B": "SCERT, Uttar Pradesh (Lucknow)",
      "C": "Dr. A.P.J. Abdul Kalam Technical University",
      "D": "UP Skill Development Mission"
    },
    "subject": "General Knowledge & Current Affairs",
    "correctAnswer": "B",
    "explanation": "The State Council of Educational Research and Training (SCERT), Uttar Pradesh, headquartered in Lucknow, is the nodal academic body for school curriculum, DIETs, and teacher education."
  },
  {
    "id": 15,
    "question": "Which Uttar Pradesh government scheme provides free competitive examination coaching (UPSC, UPPSC, JEE, NEET) to meritorious youth across the state?",
    "options": {
      "A": "Kanya Sumangala Yojana",
      "B": "Mukhyamantri Abhyudaya Yojana",
      "C": "One District One Product (ODOP)",
      "D": "Vishwakarma Shram Samman Yojana"
    },
    "subject": "General Knowledge & Current Affairs",
    "correctAnswer": "B",
    "explanation": "Mukhyamantri Abhyudaya Yojana is a flagship Uttar Pradesh government initiative offering free coaching and mentorship for civil services and other competitive examinations."
  },
  {
    "id": 16,
    "question": "Who among the following classical Hindustani violinists was conferred the Padma Vibhushan in 2026 in the field of Art?",
    "options": {
      "A": "N. Rajam",
      "B": "Amjad Ali Khan",
      "C": "Zakir Hussain",
      "D": "Hariprasad Chaurasia"
    },
    "subject": "General Knowledge & Current Affairs",
    "correctAnswer": "A",
    "explanation": "In January 2026, five Padma Vibhushan awards were announced, including renowned Hindustani violinist N. Rajam (Art), alongside Dharmendra Singh Deol (posthumous), K. T. Thomas, P. Narayanan, and V. S. Achuthanandan (posthumous)."
  },
  {
    "id": 17,
    "question": "The 2026 Nobel Prize in Physiology or Medicine was awarded to Karl Deisseroth, Peter Hegemann, and Georg Nagel for their pioneering discoveries leading to which technique?",
    "options": {
      "A": "CRISPR-Cas9 gene editing",
      "B": "mRNA vaccine delivery",
      "C": "Optogenetics",
      "D": "Induced pluripotent stem cells"
    },
    "subject": "General Knowledge & Current Affairs",
    "correctAnswer": "C",
    "explanation": "Karl Deisseroth, Peter Hegemann, and Georg Nagel won the 2026 Nobel Prize in Physiology or Medicine for discoveries leading to optogenetics, which uses light to control specific nerve cells."
  },
  {
    "id": 18,
    "question": "Which Canadian poet and essayist was awarded the 2026 Nobel Prize in Literature?",
    "options": {
      "A": "Margaret Atwood",
      "B": "Anne Carson",
      "C": "Alice Munro",
      "D": "Louise Gluck"
    },
    "subject": "General Knowledge & Current Affairs",
    "correctAnswer": "B",
    "explanation": "Canadian poet, essayist, and classicist Anne Carson was awarded the 2026 Nobel Prize in Literature."
  },
  {
    "id": 19,
    "question": "Which country defeated New Zealand in the final of the 2026 ICC Men's T20 World Cup (co- hosted by India and Sri Lanka) to win a record third title?",
    "options": {
      "A": "Australia",
      "B": "England",
      "C": "India",
      "D": "South Africa"
    },
    "subject": "General Knowledge & Current Affairs",
    "correctAnswer": "C",
    "explanation": "India defeated New Zealand by 96 runs in the 2026 ICC Men's T20 World Cup final in Ahmedabad, becoming the first team to win three Men's T20 World Cup titles and the first host nation to win the trophy."
  },
  {
    "id": 20,
    "question": "In the 2026 World Chess Championship held in Geneva, reigning champion Gukesh Dommaraju faced which challenger who won the 2026 Candidates Tournament?",
    "options": {
      "A": "Ian Nepomniachtchi",
      "B": "Javokhir Sindarov",
      "C": "Alireza Firouzja",
      "D": "Fabiano Caruana"
    },
    "subject": "General Knowledge & Current Affairs",
    "correctAnswer": "B",
    "explanation": "Uzbek Grandmaster Javokhir Sindarov won the 2026 Candidates Tournament to earn the World Chess Championship 2026 match against India's reigning World Champion Gukesh Dommaraju in Geneva."
  },
  {
    "id": 21,
    "question": "Which joint Earth-observation satellite mission of ISRO and NASA was launched aboard GSLV- F16 from Sriharikota on 30 July 2025?",
    "options": {
      "A": "Aditya-L1",
      "B": "NISAR",
      "C": "XPoSat",
      "D": "Cartosat-3"
    },
    "subject": "General Knowledge & Current Affairs",
    "correctAnswer": "B",
    "explanation": "The NASA-ISRO Synthetic Aperture Radar (NISAR) satellite was launched on 30 July 2025 aboard ISRO's GSLV-F16 rocket from Satish Dhawan Space Centre, Sriharikota."
  },
  {
    "id": 22,
    "question": "Who wrote the classic Sanskrit play 'Abhijnanashakuntalam' and the epic poem 'Meghaduta'?",
    "options": {
      "A": "Bhasa",
      "B": "Kalidasa",
      "C": "Bhavabhuti",
      "D": "Banabhatta"
    },
    "subject": "General Knowledge & Current Affairs",
    "correctAnswer": "B",
    "explanation": "Mahakavi Kalidasa, one of the greatest Sanskrit poets and dramatists, authored Abhijnanashakuntalam, Meghaduta, Raghuvamsha, and Kumarasambhava."
  },
  {
    "id": 23,
    "question": "Which classical dance form of India originated in Uttar Pradesh and is historically associated with storytelling traditions ('Kathakars') in temples and royal courts?",
    "options": {
      "A": "Bharatanatyam",
      "B": "Kuchipudi",
      "C": "Kathak",
      "D": "Odissi"
    },
    "subject": "General Knowledge & Current Affairs",
    "correctAnswer": "C",
    "explanation": "Kathak originated in northern India (especially Uttar Pradesh, with major gharanas in Lucknow and Varanasi) from the tradition of travelling storytellers known as Kathakars."
  },
  {
    "id": 24,
    "question": "Under the Government of India's Rashtriya Vigyan Puraskar framework, which award category is specifically meant to recognise collaborative excellence by a group of scientists?",
    "options": {
      "A": "Vigyan Ratna",
      "B": "Vigyan Shri",
      "C": "Vigyan Yuva-SSB",
      "D": "Vigyan Team"
    },
    "subject": "General Knowledge & Current Affairs",
    "correctAnswer": "D",
    "explanation": "Rashtriya Vigyan Puraskar comprises four categories: Vigyan Ratna (lifetime achievement), Vigyan Shri (distinguished contributions), Vigyan Yuva-SSB (young scientists), and Vigyan Team (collaborative team excellence)."
  },
  {
    "id": 25,
    "question": "Who is the author of the autobiography 'Wings of Fire', which chronicles his early life and work in India's space and missile programmes?",
    "options": {
      "A": "Vikram Sarabhai",
      "B": "A. P. J. Abdul Kalam",
      "C": "Satish Dhawan",
      "D": "C. V. Raman"
    },
    "subject": "General Knowledge & Current Affairs",
    "correctAnswer": "B",
    "explanation": "Dr. A. P. J. Abdul Kalam (with Arun Tiwari) authored 'Wings of Fire', detailing his journey from Rameswaram to leading India's SLV-III and Integrated Guided Missile Development Programme."
  },
  {
    "id": 26,
    "question": "Find the missing number in the series: 3, 10, 29, 66, 127, ?",
    "options": {
      "A": "198",
      "B": "216",
      "C": "218",
      "D": "225"
    },
    "subject": "Logical Reasoning",
    "correctAnswer": "C",
    "explanation": "Each term follows the pattern n^3 + 2 for n = 1, 2, 3, 4, 5, 6: 1^3+2=3, 2^3+2=10, 3^3+2=29, 4^3+2=66, 5^3+2=127. Therefore, the next term is 6^3 + 2 = 216 + 2 = 218."
  },
  {
    "id": 27,
    "question": "In a certain code language, 'TEACHER' is written as 'VGCEJGT'. How will 'SCHOOL' be written in that same code?",
    "options": {
      "A": "UEJQQN",
      "B": "UDJQQN",
      "C": "UEJPPN",
      "D": "TFJQQM"
    },
    "subject": "Logical Reasoning",
    "correctAnswer": "A",
    "explanation": "Each letter is shifted forward by +2 positions in the English alphabet: T(+2)=V, E(+2)=G, A(+2)=C, C(+2)=E, H(+2)=J, E(+2)=G, R(+2)=T. Applying +2 to SCHOOL: S->U, C->E, H- >J, O->Q, O->Q, L->N -> 'UEJQQN'."
  },
  {
    "id": 28,
    "question": "Rohan walks 12 m towards the North, then turns right and walks 9 m, then turns right again and walks 12 m, and finally turns left and walks 6 m. How far and in which direction is he from his starting point?",
    "options": {
      "A": "15 m East",
      "B": "15 m West",
      "C": "18 m East",
      "D": "21 m North"
    },
    "subject": "Logical Reasoning",
    "correctAnswer": "A",
    "explanation": "12 m North and 12 m South cancel each other vertically. Horizontally, he walks 9 m East (right turn from North) and then 6 m East (left turn from South). Total displacement = 9 + 6 = 15 m towards East."
  },
  {
    "id": 29,
    "question": "Statements: (I) All books are notebooks. (II) Some notebooks are pens. Conclusions: (1) Some books are pens. (2) Some notebooks are books. Which of the following follows logically?",
    "options": {
      "A": "Only Conclusion (1) follows",
      "B": "Only Conclusion (2) follows",
      "C": "Both (1) and (2) follow",
      "D": "Neither (1) nor (2) follows"
    },
    "subject": "Logical Reasoning",
    "correctAnswer": "B",
    "explanation": "From 'All books are notebooks', the converse 'Some notebooks are books' (Conclusion 2) necessarily follows. However, 'Some notebooks are pens' does not guarantee any overlap between books and pens, so Conclusion (1) does not necessarily follow."
  },
  {
    "id": 30,
    "question": "If 15 August 2026 is a Saturday, what day of the week will 15 August 2027 be?",
    "options": {
      "A": "Friday",
      "B": "Saturday",
      "C": "Sunday",
      "D": "Monday"
    },
    "subject": "Logical Reasoning",
    "correctAnswer": "C",
    "explanation": "The period from 15 August 2026 to 15 August 2027 spans 365 days (2027 is not a leap year). 365 mod 7 = 1 odd day. Saturday + 1 day = Sunday."
  },
  {
    "id": 31,
    "question": "According to the passage, what is considered the foundation ('neev') of any nation?",
    "options": {
      "A": "Higher education",
      "B": "Primary education ('Prathamik shiksha')",
      "C": "Technical training",
      "D": "Bookish memorisation"
    },
    "passage": "Shiksha keval pustakiya gyan tak seemit nahi hai, balki yeh manushya ke sarvangeen vikas ka madhyam hai. Prathamik shiksha kisi bhi rashtra ki neev hoti hai. Jab bachche khel-khel mein seekhte hain, tab unki rachnatmak shakti aur jigyasa swabhavik roop se badhti hai. Ek adarsh shikshak vah hai jo vidyarthiyon ko keval ratne ki bajay samajhne aur prashna poochhne ke liye prerit kare.",
    "subject": "Hindi, Sanskrit & English",
    "subSection": "Hindi",
    "correctAnswer": "B",
    "explanation": "The passage explicitly states: 'Prathamik shiksha kisi bhi rashtra ki neev hoti hai' (Primary education is the foundation of any nation)."
  },
  {
    "id": 32,
    "question": "In the passage, what increases naturally when children learn through play ('khel-khel mein')?",
    "options": {
      "A": "Rote memorisation and discipline",
      "B": "Creative power ('rachnatmak shakti') and curiosity ('jigyasa')",
      "C": "Competition and exam scores",
      "D": "Silence in the classroom"
    },
    "passage": "Shiksha keval pustakiya gyan tak seemit nahi hai, balki yeh manushya ke sarvangeen vikas ka madhyam hai. Prathamik shiksha kisi bhi rashtra ki neev hoti hai. Jab bachche khel-khel mein seekhte hain, tab unki rachnatmak shakti aur jigyasa swabhavik roop se badhti hai. Ek adarsh shikshak vah hai jo vidyarthiyon ko keval ratne ki bajay samajhne aur prashna poochhne ke liye prerit kare.",
    "subject": "Hindi, Sanskrit & English",
    "subSection": "Hindi",
    "correctAnswer": "B",
    "explanation": "The passage states: 'unki rachnatmak shakti aur jigyasa swabhavik roop se badhti hai' (their creative power and curiosity grow naturally)."
  },
  {
    "id": 33,
    "question": "In the Hindi word 'sarvangeen' (used in the passage), what is the correct Sandhi-vicched?",
    "options": {
      "A": "sarva + angeen",
      "B": "sarva + ang + een",
      "C": "sarv + angeen",
      "D": "sarva + geen"
    },
    "passage": "Shiksha keval pustakiya gyan tak seemit nahi hai, balki yeh manushya ke sarvangeen vikas ka madhyam hai. Prathamik shiksha kisi bhi rashtra ki neev hoti hai. Jab bachche khel-khel mein seekhte hain, tab unki rachnatmak shakti aur jigyasa swabhavik roop se badhti hai. Ek adarsh shikshak vah hai jo vidyarthiyon ko keval ratne ki bajay samajhne aur prashna poochhne ke liye prerit kare.",
    "subject": "Hindi, Sanskrit & English",
    "subSection": "Hindi",
    "correctAnswer": "A",
    "explanation": "'sarva + angeen' combines 'a' + 'a' → 'aa' by Dirgha Swar Sandhi to form 'sarvangeen' (all-round). ('ang + een' is the root + pratyaya breakdown of 'angeen'.)"
  },
  {
    "id": 34,
    "question": "Identify the type of Samas in the Hindi compound word 'Nilkamal' (blue lotus):",
    "options": {
      "A": "Dvandva Samas",
      "B": "Tatpurush Samas",
      "C": "Karmadharaya Samas",
      "D": "Avyayibhava Samas"
    },
    "subject": "Hindi, Sanskrit & English",
    "subSection": "Hindi",
    "correctAnswer": "C",
    "explanation": "In 'Nilkamal' (nila hai jo kamal), the first word 'nila' (blue) is an adjective qualifying the noun 'kamal' (lotus), which is the hallmark of Karmadharaya Samas."
  },
  {
    "id": 35,
    "question": "What is the correct Sandhi-vicched of the Hindi word 'Pavan' (wind)?",
    "options": {
      "A": "pa + van",
      "B": "po + an",
      "C": "pau + an",
      "D": "pu + an"
    },
    "subject": "Hindi, Sanskrit & English",
    "subSection": "Hindi",
    "correctAnswer": "B",
    "explanation": "By Ayadi Swar Sandhi, 'o' + 'a' transforms into 'av' + 'a'. Hence, 'po + an = pavan'. ('pau + an' yields 'pavan' with long 'aa', i.e., 'paavan'.)"
  },
  {
    "id": 36,
    "question": "Which of the following is a correct synonym (paryayvachi) of the Hindi word 'Surya' (Sun)?",
    "options": {
      "A": "Shashi",
      "B": "Dinkar",
      "C": "Rakesh",
      "D": "Sudhakar"
    },
    "subject": "Hindi, Sanskrit & English",
    "subSection": "Hindi",
    "correctAnswer": "B",
    "explanation": "'Dinkar' (maker of the day) is a synonym of 'Surya'. 'Shashi', 'Rakesh', and 'Sudhakar' are all synonyms of 'Chandra' (Moon)."
  },
  {
    "id": 37,
    "question": "Choose the correct antonym (vilom shabd) of the Hindi word 'Anurag' (affection/attachment):",
    "options": {
      "A": "Prem",
      "B": "Virag",
      "C": "Raga",
      "D": "Sneh"
    },
    "subject": "Hindi, Sanskrit & English",
    "subSection": "Hindi",
    "correctAnswer": "B",
    "explanation": "The standard antonym of 'Anurag' is 'Virag' (detachment/aversion)."
  },
  {
    "id": 38,
    "question": "What is the meaning of the Hindi idiom (muhavara) 'Aankhon ka tara hona'?",
    "options": {
      "A": "To be very angry",
      "B": "To be extremely dear or beloved",
      "C": "To lose one's eyesight",
      "D": "To deceive someone"
    },
    "subject": "Hindi, Sanskrit & English",
    "subSection": "Hindi",
    "correctAnswer": "B",
    "explanation": "'Aankhon ka tara hona' literally means 'to be the star of someone's eyes', idiomatically meaning 'to be extremely dear or beloved'."
  },
  {
    "id": 39,
    "question": "Which of the following Hindi sentences (in Roman script) is grammatically correct?",
    "options": {
      "A": "Mere ko ghar jana hai.",
      "B": "Veh log bazaar gaya hai.",
      "C": "Mainne pustak padh li hai.",
      "D": "Usne anekon kitabein kharidi."
    },
    "subject": "Hindi, Sanskrit & English",
    "subSection": "Hindi",
    "correctAnswer": "C",
    "explanation": "'Mainne pustak padh li hai' is grammatically accurate. 'Mere ko' is colloquial for 'Mujhe'; 'Veh log' requires plural 'gaye hain'; 'anekon' is incorrect because 'anek' is already plural."
  },
  {
    "id": 40,
    "question": "In Hindi grammar, what is the 'Tadbhava' form of the Sanskrit ('Tatsama') word 'Dugdha'?",
    "options": {
      "A": "Dahi",
      "B": "Doodh",
      "C": "Ghee",
      "D": "Makhan"
    },
    "subject": "Hindi, Sanskrit & English",
    "subSection": "Hindi",
    "correctAnswer": "B",
    "explanation": "'Dugdha' (Sanskrit Tatsama) evolved into 'Doodh' (Hindi Tadbhava), meaning milk."
  },
  {
    "id": 41,
    "question": "According to the Sanskrit passage, what does 'Vidya' (knowledge) bestow first?",
    "options": {
      "A": "Dhanam (wealth)",
      "B": "Vinayam (humility)",
      "C": "Sukham (happiness)",
      "D": "Dharmam (righteousness)"
    },
    "passage": "Vidya dadati vinayam, vinayad yati patratam. Patratvat dhanam apnoti, dhanad dharmam tatah sukham. Prachin Bharate gurukuleshu shishyah gurunam sannidhye adhyayanam kurvanti sma. Tatra kevalam shastrajnanam na, api tu charitra-nirmanam api mukhyam uddeshyam asit. Parishramena eva manavah jivane safalyam labhate.",
    "subject": "Hindi, Sanskrit & English",
    "subSection": "Sanskrit",
    "correctAnswer": "B",
    "explanation": "The passage begins with 'Vidya dadati vinayam', meaning knowledge bestows humility."
  },
  {
    "id": 42,
    "question": "In ancient India, besides scriptural knowledge ('shastrajnanam'), what was a primary objective of gurukulas?",
    "options": {
      "A": "Accumulating wealth",
      "B": "Character building ('charitra-nirmanam')",
      "C": "Foreign travel",
      "D": "Trade and commerce"
    },
    "passage": "Vidya dadati vinayam, vinayad yati patratam. Patratvat dhanam apnoti, dhanad dharmam tatah sukham. Prachin Bharate gurukuleshu shishyah gurunam sannidhye adhyayanam kurvanti sma. Tatra kevalam shastrajnanam na, api tu charitra-nirmanam api mukhyam uddeshyam asit. Parishramena eva manavah jivane safalyam labhate.",
    "subject": "Hindi, Sanskrit & English",
    "subSection": "Sanskrit",
    "correctAnswer": "B",
    "explanation": "The passage states: 'kevalam shastrajnanam na, api tu charitra-nirmanam api mukhyam uddeshyam asit' (not only scriptural knowledge, but character building too was a primary objective)."
  },
  {
    "id": 43,
    "question": "In the word 'Parishramena' (used in the passage), which Vibhakti (case) of 'Parishrama' is used?",
    "options": {
      "A": "Prathama Vibhakti",
      "B": "Dvitiya Vibhakti",
      "C": "Tritiya Vibhakti",
      "D": "Panchami Vibhakti"
    },
    "passage": "Vidya dadati vinayam, vinayad yati patratam. Patratvat dhanam apnoti, dhanad dharmam tatah sukham. Prachin Bharate gurukuleshu shishyah gurunam sannidhye adhyayanam kurvanti sma. Tatra kevalam shastrajnanam na, api tu charitra-nirmanam api mukhyam uddeshyam asit. Parishramena eva manavah jivane safalyam labhate.",
    "subject": "Hindi, Sanskrit & English",
    "subSection": "Sanskrit",
    "correctAnswer": "C",
    "explanation": "'Parishramena' (by/through hard work) is the Tritiya Vibhakti (instrumental case, singular) of the masculine a- ending noun 'Parishrama', similar to 'Ramena'."
  },
  {
    "id": 44,
    "question": "What is the correct Sandhi-vicched of the Sanskrit word 'Vidyarti' (student)?",
    "options": {
      "A": "Vidya + arthi",
      "B": "Vidya + rthi",
      "C": "Vidy + arthi",
      "D": "Vidya + aarthi"
    },
    "subject": "Hindi, Sanskrit & English",
    "subSection": "Sanskrit",
    "correctAnswer": "A",
    "explanation": "'Vidya + arthi' combines 'aa' + 'a' → 'aa' by Dirgha Sandhi ('Akah savarne dirghah') to give 'Vidyarthi'."
  },
  {
    "id": 45,
    "question": "Which Samas is present in the Sanskrit compound 'Pancha-vati' (group of five banyan trees)?",
    "options": {
      "A": "Dvigu Samas",
      "B": "Dvandva Samas",
      "C": "Bahuvrihi Samas",
      "D": "Avyayibhava Samas"
    },
    "subject": "Hindi, Sanskrit & English",
    "subSection": "Sanskrit",
    "correctAnswer": "A",
    "explanation": "'Pancha-vati' has a numeral ('pancha' = five) as its first member denoting a collective group ('samahara'), which defines Dvigu Samas ('Sankhyapurvo dviguh')."
  },
  {
    "id": 46,
    "question": "In Sanskrit grammar, which Vibhakti is governed by the indeclinable 'Namah' (salutation), as in 'Gurave namah'?",
    "options": {
      "A": "Dvitiya Vibhakti",
      "B": "Tritiya Vibhakti",
      "C": "Chaturthi Vibhakti",
      "D": "Shashthi Vibhakti"
    },
    "subject": "Hindi, Sanskrit & English",
    "subSection": "Sanskrit",
    "correctAnswer": "C",
    "explanation": "According to the sutra 'Namah-svasti-svaha-svadhalam- vashad-yogachcha', the word 'namah' takes Chaturthi Vibhakti (dative case), e.g., 'Gurave namah'."
  },
  {
    "id": 47,
    "question": "What is the 'Lrit Lakar' (future tense), Prathama Purusha, Ekavachana (3rd person singular) form of the Sanskrit verb root 'Path' (to read)?",
    "options": {
      "A": "Pathati",
      "B": "Apathat",
      "C": "Pathishyati",
      "D": "Pathet"
    },
    "subject": "Hindi, Sanskrit & English",
    "subSection": "Sanskrit",
    "correctAnswer": "C",
    "explanation": "'Pathati' is Lat Lakar (present), 'Apathat' is Lang Lakar (past), 'Pathishyati' is Lrit Lakar (future), and 'Pathet' is Vidhiling Lakar (optative)."
  },
  {
    "id": 48,
    "question": "Which form of the Sanskrit noun 'Nadi' (river) represents Saptami Vibhakti, Ekavachana (locative singular)?",
    "options": {
      "A": "Nadya",
      "B": "Nadyai",
      "C": "Nadyam",
      "D": "Nadyah"
    },
    "subject": "Hindi, Sanskrit & English",
    "subSection": "Sanskrit",
    "correctAnswer": "C",
    "explanation": "For the feminine i-ending noun 'Nadi': Tritiya singular is 'Nadya', Chaturthi singular is 'Nadyai', Panchami/Shashthi singular is 'Nadyah', and Saptami singular is 'Nadyam'."
  },
  {
    "id": 49,
    "question": "Which of the following Sanskrit words is a synonym of 'Jalam' (water)?",
    "options": {
      "A": "Analah",
      "B": "Salilam",
      "C": "Pavanah",
      "D": "Gaganam"
    },
    "subject": "Hindi, Sanskrit & English",
    "subSection": "Sanskrit",
    "correctAnswer": "B",
    "explanation": "'Salilam' means water. 'Analah' means fire, 'Pavanah' means wind, and 'Gaganam' means sky."
  },
  {
    "id": 50,
    "question": "Choose the grammatically correct Sanskrit translation of 'The two boys read a book':",
    "options": {
      "A": "Balakah pustakam pathati.",
      "B": "Balakau pustakam pathatah.",
      "C": "Balakah pustakam pathanti.",
      "D": "Balakau pustakam pathanti."
    },
    "subject": "Hindi, Sanskrit & English",
    "subSection": "Sanskrit",
    "correctAnswer": "B",
    "explanation": "'The two boys' requires Prathama Vibhakti Dvivachana ('Balakau'), which agrees with Prathama Purusha Dvivachana verb ('pathatah')."
  },
  {
    "id": 51,
    "question": "According to the passage, what happens when children in early primary grades struggle to decode simple texts or grasp basic number sense?",
    "options": {
      "A": "They catch up automatically in secondary school",
      "B": "They fall behind across subsequent subjects, creating a cumulative learning gap",
      "C": "They excel in rote memorisation",
      "D": "They no longer need formative feedback"
    },
    "passage": "Foundational literacy and numeracy form the bedrock of all future learning. When children in the early primary grades struggle to decode simple texts or grasp basic number sense, they often fall behind across every subsequent subject, creating a cumulative learning gap. Effective early-grade classrooms therefore pair structured phonics and hands-on manipulatives with warm, low-anxiety formative feedback. Rather than relying on rote memorisation, teachers who encourage peer discussion and curiosity help young learners build lasting confidence.",
    "subject": "Hindi, Sanskrit & English",
    "subSection": "English",
    "correctAnswer": "B",
    "explanation": "The passage states that when early-grade learners struggle with decoding or number sense, 'they often fall behind across every subsequent subject, creating a cumulative learning gap'."
  },
  {
    "id": 52,
    "question": "What does the word 'bedrock' mean as used in the first sentence of the passage?",
    "options": {
      "A": "An obstacle",
      "B": "A fundamental foundation",
      "C": "A temporary phase",
      "D": "A decorative layer"
    },
    "passage": "Foundational literacy and numeracy form the bedrock of all future learning. When children in the early primary grades struggle to decode simple texts or grasp basic number sense, they often fall behind across every subsequent subject, creating a cumulative learning gap. Effective early-grade classrooms therefore pair structured phonics and hands-on manipulatives with warm, low-anxiety formative feedback. Rather than relying on rote memorisation, teachers who encourage peer discussion and curiosity help young learners build lasting confidence.",
    "subject": "Hindi, Sanskrit & English",
    "subSection": "English",
    "correctAnswer": "B",
    "explanation": "In context, 'form the bedrock of all future learning' means they serve as the fundamental foundation."
  },
  {
    "id": 53,
    "question": "Which instructional combination is recommended by the passage for effective early-grade classrooms?",
    "options": {
      "A": "Rote memorisation and high-stakes testing",
      "B": "Structured phonics, hands-on manipulatives, and low-anxiety formative feedback",
      "C": "Silent individual reading without peer discussion",
      "D": "Advanced textbooks without manipulatives"
    },
    "passage": "Foundational literacy and numeracy form the bedrock of all future learning. When children in the early primary grades struggle to decode simple texts or grasp basic number sense, they often fall behind across every subsequent subject, creating a cumulative learning gap. Effective early-grade classrooms therefore pair structured phonics and hands-on manipulatives with warm, low-anxiety formative feedback. Rather than relying on rote memorisation, teachers who encourage peer discussion and curiosity help young learners build lasting confidence.",
    "subject": "Hindi, Sanskrit & English",
    "subSection": "English",
    "correctAnswer": "B",
    "explanation": "The passage explicitly states that effective early-grade classrooms 'pair structured phonics and hands-on manipulatives with warm, low-anxiety formative feedback'."
  },
  {
    "id": 54,
    "question": "Identify the part of speech of the underlined word in the sentence: 'She spoke *eloquently* at the school assembly.'",
    "options": {
      "A": "Adjective",
      "B": "Adverb",
      "C": "Conjunction",
      "D": "Preposition"
    },
    "subject": "Hindi, Sanskrit & English",
    "subSection": "English",
    "correctAnswer": "B",
    "explanation": "'Eloquently' modifies the verb 'spoke' by describing how she spoke, making it an adverb of manner."
  },
  {
    "id": 55,
    "question": "Fill in the blanks with the correct article and preposition: 'He is _____ honest teacher who is dedicated _____ his students.'",
    "options": {
      "A": "a, for",
      "B": "an, to",
      "C": "the, at",
      "D": "an, with"
    },
    "subject": "Hindi, Sanskrit & English",
    "subSection": "English",
    "correctAnswer": "B",
    "explanation": "'Honest' begins with a silent 'h' (vowel sound), so it takes the indefinite article 'an'. The adjective 'dedicated' is followed by the preposition 'to'."
  },
  {
    "id": 56,
    "question": "Choose the correct passive voice form of the sentence: 'The principal distributed the prizes yesterday.'",
    "options": {
      "A": "The prizes are distributed by the principal yesterday.",
      "B": "The prizes were distributed by the principal yesterday.",
      "C": "The prizes had been distributed by the principal yesterday.",
      "D": "The prizes were being distributed by the principal yesterday."
    },
    "subject": "Hindi, Sanskrit & English",
    "subSection": "English",
    "correctAnswer": "B",
    "explanation": "The active sentence is in the simple past tense ('distributed'). Its passive form uses 'were + past participle (distributed)' to agree with the plural subject 'The prizes'."
  },
  {
    "id": 57,
    "question": "Convert into indirect speech: He said to me, \"Have you completed your homework?\"",
    "options": {
      "A": "He asked me if I had completed my homework.",
      "B": "He asked me that had I completed my homework.",
      "C": "He told me whether I have completed my homework.",
      "D": "He asked me if I have completed your homework."
    },
    "subject": "Hindi, Sanskrit & English",
    "subSection": "English",
    "correctAnswer": "A",
    "explanation": "For a yes/no interrogative in present perfect ('Have you completed'), reporting in the past shifts to past perfect ('had completed'), 'said to' becomes 'asked', 'if/whether' introduces the clause, and 'your' changes to 'my'."
  },
  {
    "id": 58,
    "question": "Choose the grammatically correct sentence following subject-verb agreement:",
    "options": {
      "A": "Neither the teacher nor the students was present.",
      "B": "Neither the teacher nor the students were present.",
      "C": "Each of the students were given a workbook.",
      "D": "The quality of these apples are very good."
    },
    "subject": "Hindi, Sanskrit & English",
    "subSection": "English",
    "correctAnswer": "B",
    "explanation": "With 'neither...nor', the verb agrees with the nearer subject ('the students', plural), so 'were' is correct. 'Each' takes a singular verb ('was'), and 'The quality' takes a singular verb ('is')."
  },
  {
    "id": 59,
    "question": "Select the most appropriate antonym of the word 'Benevolent':",
    "options": {
      "A": "Kind",
      "B": "Generous",
      "C": "Malevolent",
      "D": "Compassionate"
    },
    "subject": "Hindi, Sanskrit & English",
    "subSection": "English",
    "correctAnswer": "C",
    "explanation": "'Benevolent' means well-meaning and kindly, whereas 'Malevolent' means wishing harm or evil to others."
  },
  {
    "id": 60,
    "question": "Identify the segment containing a grammatical error: 'Hardly had the bell rung (A) / than the students (B) / rushed out (C) / of the classroom. (D)'",
    "options": {
      "A": "Hardly had the bell rung",
      "B": "than the students",
      "C": "rushed out",
      "D": "of the classroom"
    },
    "subject": "Hindi, Sanskrit & English",
    "subSection": "English",
    "correctAnswer": "B",
    "explanation": "The correlative conjunction 'Hardly' (or 'Scarcely') is always paired with 'when' (or 'before'), never 'than' ('than' is used with 'No sooner'). Thus, 'than the students' should be 'when the students'."
  },
  {
    "id": 61,
    "question": "A car starts from rest and accelerates uniformly at 2 m/s^2 for 5 seconds. What distance does it cover during this time?",
    "options": {
      "A": "10 m",
      "B": "20 m",
      "C": "25 m",
      "D": "50 m"
    },
    "subject": "Science",
    "correctAnswer": "C",
    "explanation": "Using the second equation of motion s = ut + (1/2)at^2 with initial velocity u = 0, a = 2 m/s^2, and t = 5 s: s = 0 + 0.5 * 2 * (5^2) = 25 m."
  },
  {
    "id": 62,
    "question": "Which phenomenon of light is primarily responsible for the apparent bending of a pencil partially immersed in a glass of water?",
    "options": {
      "A": "Reflection",
      "B": "Refraction",
      "C": "Dispersion",
      "D": "Total internal reflection"
    },
    "subject": "Science",
    "correctAnswer": "B",
    "explanation": "Light rays travelling from water (optically denser medium) to air (optically rarer medium) bend away from the normal, causing the submerged part of the pencil to appear bent— this is refraction."
  },
  {
    "id": 63,
    "question": "A sound wave has a frequency of 500 Hz and travels in air at a speed of 340 m/s. What is its wavelength?",
    "options": {
      "A": "0.34 m",
      "B": "0.68 m",
      "C": "1.47 m",
      "D": "1.70 m"
    },
    "subject": "Science",
    "correctAnswer": "B",
    "explanation": "Using the wave equation v = f * lambda, wavelength lambda = v / f = 340 / 500 = 0.68 m."
  },
  {
    "id": 64,
    "question": "Deficiency of which vitamin in the human diet causes scurvy, characterised by bleeding gums and delayed wound healing?",
    "options": {
      "A": "Vitamin A",
      "B": "Vitamin B1",
      "C": "Vitamin C",
      "D": "Vitamin D"
    },
    "subject": "Science",
    "correctAnswer": "C",
    "explanation": "Scurvy is caused by a deficiency of Vitamin C (ascorbic acid), which is essential for collagen synthesis and tissue repair."
  },
  {
    "id": 65,
    "question": "Which cell organelle is known as the 'powerhouse of the cell' because it generates most of the cell's supply of ATP?",
    "options": {
      "A": "Ribosome",
      "B": "Golgi apparatus",
      "C": "Mitochondrion",
      "D": "Lysosome"
    },
    "subject": "Science",
    "correctAnswer": "C",
    "explanation": "Mitochondria carry out aerobic cellular respiration to produce adenosine triphosphate (ATP), the energy currency of the cell."
  },
  {
    "id": 66,
    "question": "An electric bulb of 100 W is used for 5 hours daily. How many units (kWh) of electrical energy will it consume in 30 days?",
    "options": {
      "A": "10 units",
      "B": "15 units",
      "C": "20 units",
      "D": "30 units"
    },
    "subject": "Science",
    "correctAnswer": "B",
    "explanation": "Power = 100 W = 0.1 kW. Total hours = 5 hours/day * 30 days = 150 hours. Energy = Power * Time = 0.1 kW * 150 h = 15 kWh (15 units)."
  },
  {
    "id": 67,
    "question": "Which process converts a solid directly into its gaseous state without passing through the liquid state, as seen in camphor and naphthalene?",
    "options": {
      "A": "Evaporation",
      "B": "Condensation",
      "C": "Sublimation",
      "D": "Distillation"
    },
    "subject": "Science",
    "correctAnswer": "C",
    "explanation": "Sublimation is the direct phase transition from solid to gas upon heating without becoming a liquid."
  },
  {
    "id": 68,
    "question": "Why does a sharp knife cut vegetables much more easily than a blunt knife when the same force is applied?",
    "options": {
      "A": "A sharp knife has greater mass",
      "B": "A sharp knife has a smaller contact area, producing higher pressure",
      "C": "A sharp knife reduces gravitational force",
      "D": "A sharp knife increases surface tension"
    },
    "subject": "Science",
    "correctAnswer": "B",
    "explanation": "Pressure = Force / Area. For the same applied force, a smaller contact area at the sharp edge produces much greater pressure, making cutting easier."
  },
  {
    "id": 69,
    "question": "What is the difference between the place value and face value of the digit 7 in the number 5,74,832?",
    "options": {
      "A": "69,993",
      "B": "70,000",
      "C": "69,930",
      "D": "70,007"
    },
    "subject": "Mathematics",
    "correctAnswer": "A",
    "explanation": "In 5,74,832, the digit 7 is in the ten-thousands place, so its place value is 70,000 and its face value is 7. Difference = 70,000 - 7 = 69,993."
  },
  {
    "id": 70,
    "question": "If the 6-digit number 458x24 is completely divisible by 9, what is the value of the single digit x?",
    "options": {
      "A": "2",
      "B": "4",
      "C": "5",
      "D": "7"
    },
    "subject": "Mathematics",
    "correctAnswer": "B",
    "explanation": "A number is divisible by 9 if the sum of its digits is divisible by 9. Sum = 4 + 5 + 8 + x + 2 + 4 = 23 + x. The next multiple of 9 after 23 is 27, so 23 + x = 27 => x = 4."
  },
  {
    "id": 71,
    "question": "Simplify: (3/4 + 2/5) / (1 - 1/10)",
    "options": {
      "A": "23/18",
      "B": "19/18",
      "C": "23/20",
      "D": "11/9"
    },
    "subject": "Mathematics",
    "correctAnswer": "A",
    "explanation": "Numerator: 3/4 + 2/5 = (15 + 8)/20 = 23/20. Denominator: 1 - 1/10 = 9/10 = 18/20. Ratio = (23/20) / (18/20) = 23/18."
  },
  {
    "id": 72,
    "question": "The price of a textbook is first increased by 20% and then decreased by 20%. What is the net percentage change in its price?",
    "options": {
      "A": "0% (no change)",
      "B": "4% increase",
      "C": "4% decrease",
      "D": "2% decrease"
    },
    "subject": "Mathematics",
    "correctAnswer": "C",
    "explanation": "Let initial price = 100. After 20% increase: 120. After 20% decrease on 120: 120 * 0.80 = 96. Net change = 96 - 100 = -4, i.e., a 4% decrease."
  },
  {
    "id": 73,
    "question": "A shopkeeper buys a geometry box for Rs. 150 and sells it for Rs. 180. What is his profit percentage?",
    "options": {
      "A": "15%",
      "B": "16.67%",
      "C": "20%",
      "D": "25%"
    },
    "subject": "Mathematics",
    "correctAnswer": "C",
    "explanation": "Cost Price (CP) = Rs. 150, Selling Price (SP) = Rs. 180. Profit = 180 - 150 = Rs. 30. Profit % = (30 / 150) * 100 = 20%."
  },
  {
    "id": 74,
    "question": "At what rate of simple interest per annum will Rs. 2,500 amount to Rs. 3,100 in 3 years?",
    "options": {
      "A": "6%",
      "B": "7%",
      "C": "8%",
      "D": "9%"
    },
    "subject": "Mathematics",
    "correctAnswer": "C",
    "explanation": "Simple Interest (SI) = 3,100 - 2,500 = Rs. 600. Using SI = (P * R * T) / 100: 600 = (2500 * R * 3) / 100 = 75R => R = 600 / 75 = 8% per annum."
  },
  {
    "id": 75,
    "question": "Two numbers are in the ratio 3 : 5. If 9 is subtracted from each, the new numbers are in the ratio 12 : 23. Find the smaller number.",
    "options": {
      "A": "27",
      "B": "33",
      "C": "45",
      "D": "55"
    },
    "subject": "Mathematics",
    "correctAnswer": "B",
    "explanation": "Let the numbers be 3k and 5k. Then (3k - 9)/(5k - 9) = 12/23 => 23(3k - 9) = 12(5k - 9) => 69k - 207 = 60k - 108 => 9k = 99 => k = 11. Smaller number = 3 * 11 = 33."
  },
  {
    "id": 76,
    "question": "The average weight of 15 students in a class is 40 kg. When the teacher's weight is included, the average increases by 2 kg. What is the teacher's weight?",
    "options": {
      "A": "62 kg",
      "B": "68 kg",
      "C": "72 kg",
      "D": "74 kg"
    },
    "subject": "Mathematics",
    "correctAnswer": "C",
    "explanation": "Total weight of 15 students = 15 * 40 = 600 kg. New average for 16 persons = 40 + 2 = 42 kg. Total weight of 16 persons = 16 * 42 = 672 kg. Teacher's weight = 672 - 600 = 72 kg."
  },
  {
    "id": 77,
    "question": "If x + (1/x) = 5, what is the value of x^2 + (1/x^2)?",
    "options": {
      "A": "21",
      "B": "23",
      "C": "25",
      "D": "27"
    },
    "subject": "Mathematics",
    "correctAnswer": "B",
    "explanation": "Squaring both sides of x + 1/x = 5: x^2 + 2(x)(1/x) + 1/x^2 = 25 => x^2 + 2 + 1/x^2 = 25 => x^2 + 1/x^2 = 25 - 2 = 23."
  },
  {
    "id": 78,
    "question": "If 12 notebooks cost Rs. 336, how much will 19 such notebooks cost?",
    "options": {
      "A": "Rs. 512",
      "B": "Rs. 524",
      "C": "Rs. 532",
      "D": "Rs. 548"
    },
    "subject": "Mathematics",
    "correctAnswer": "C",
    "explanation": "Cost of 1 notebook = 336 / 12 = Rs. 28. Cost of 19 notebooks = 19 * 28 = Rs. 532."
  },
  {
    "id": 79,
    "question": "The perimeter of a rectangular playground is 140 m. If its length is 45 m, what is its area?",
    "options": {
      "A": "1,125 sq. m",
      "B": "1,250 sq. m",
      "C": "1,350 sq. m",
      "D": "2,250 sq. m"
    },
    "subject": "Mathematics",
    "correctAnswer": "A",
    "explanation": "Perimeter = 2(L + B) = 140 => L + B = 70. Since L = 45 m, breadth B = 70 - 45 = 25 m. Area = L * B = 45 * 25 = 1,125 sq. m."
  },
  {
    "id": 80,
    "question": "A cuboidal water tank is 4 m long, 3 m wide, and 2 m deep. How many litres of water can it hold? (1 m^3 = 1,000 litres)",
    "options": {
      "A": "12,000 litres",
      "B": "18,000 litres",
      "C": "24,000 litres",
      "D": "28,000 litres"
    },
    "subject": "Mathematics",
    "correctAnswer": "C",
    "explanation": "Volume of cuboid = 4 * 3 * 2 = 24 m^3. Since 1 m^3 = 1,000 litres, capacity = 24 * 1,000 = 24,000 litres."
  },
  {
    "id": 81,
    "question": "In a triangle ABC, angle A = 50 deg and angle B = 65 deg. What is the measure of the exterior angle formed by extending side BC beyond C?",
    "options": {
      "A": "65 deg",
      "B": "115 deg",
      "C": "125 deg",
      "D": "130 deg"
    },
    "subject": "Mathematics",
    "correctAnswer": "B",
    "explanation": "By the exterior angle theorem, an exterior angle of a triangle equals the sum of the two opposite interior angles: 50 deg + 65 deg = 115 deg."
  },
  {
    "id": 82,
    "question": "Find the median of the following data set: 14, 9, 22, 17, 11, 25, 19, 14.",
    "options": {
      "A": "14",
      "B": "15.5",
      "C": "16",
      "D": "17"
    },
    "subject": "Mathematics",
    "correctAnswer": "B",
    "explanation": "Arrange in ascending order: 9, 11, 14, 14, 17, 19, 22, 25 (n = 8, even). Median = average of 4th and 5th terms = (14 + 17) / 2 = 31 / 2 = 15.5."
  },
  {
    "id": 83,
    "question": "The HCF and LCM of two numbers are 12 and 240 respectively. If one of the numbers is 48, what is the other number?",
    "options": {
      "A": "40",
      "B": "50",
      "C": "60",
      "D": "72"
    },
    "subject": "Mathematics",
    "correctAnswer": "C",
    "explanation": "Product of two numbers = HCF * LCM => 48 * x = 12 * 240 ⇒ x = (12 * 240) / 48 = 240 / 4 = 60."
  },
  {
    "id": 84,
    "question": "What is the value of 0.04 * 0.25 + 0.19?",
    "options": {
      "A": "0.20",
      "B": "0.29",
      "C": "0.30",
      "D": "1.19"
    },
    "subject": "Mathematics",
    "correctAnswer": "A",
    "explanation": "0.04 * 0.25 = 0.0100 = 0.01. Adding 0.19 gives 0.01 + 0.19 = 0.20."
  },
  {
    "id": 85,
    "question": "Which layer of the Earth lies between the crust and the outer core and is the thickest internal layer by volume?",
    "options": {
      "A": "Lithosphere",
      "B": "Mantle",
      "C": "Inner core",
      "D": "Stratosphere"
    },
    "subject": "Environment & Social Studies",
    "correctAnswer": "B",
    "explanation": "The mantle lies beneath the Earth's crust and above the outer core, accounting for about 84% of the Earth's volume."
  },
  {
    "id": 86,
    "question": "What is the approximate time difference between two places located 15 degrees of longitude apart?",
    "options": {
      "A": "15 minutes",
      "B": "30 minutes",
      "C": "1 hour",
      "D": "2 hours"
    },
    "subject": "Environment & Social Studies",
    "correctAnswer": "C",
    "explanation": "The Earth rotates 360 degrees in 24 hours, i.e., 15 degrees per hour (1 degree every 4 minutes). Thus, 15 degrees of longitude equals 1 hour."
  },
  {
    "id": 87,
    "question": "Which planet in our Solar System is known as 'Earth's twin' due to its similar size and mass?",
    "options": {
      "A": "Mars",
      "B": "Venus",
      "C": "Mercury",
      "D": "Neptune"
    },
    "subject": "Environment & Social Studies",
    "correctAnswer": "B",
    "explanation": "Venus is often called Earth's twin because its diameter and mass are very close to those of Earth."
  },
  {
    "id": 88,
    "question": "Which movement was launched by Mahatma Gandhi in August 1942 with the call 'Do or Die'?",
    "options": {
      "A": "Non-Cooperation Movement",
      "B": "Civil Disobedience Movement",
      "C": "Quit India Movement",
      "D": "Khilafat Movement"
    },
    "subject": "Environment & Social Studies",
    "correctAnswer": "C",
    "explanation": "On 8 August 1942, the All-India Congress Committee passed the Quit India Resolution in Bombay, where Mahatma Gandhi gave the call 'Do or Die'."
  },
  {
    "id": 89,
    "question": "Which Fundamental Duty was added to Article 51A of the Indian Constitution by the 86th Amendment Act, 2002?",
    "options": {
      "A": "To protect and improve the natural environment",
      "B": "To provide opportunities for education to one's child aged 6 to 14 years",
      "C": "To develop scientific temper and humanism",
      "D": "To safeguard public property"
    },
    "subject": "Environment & Social Studies",
    "correctAnswer": "B",
    "explanation": "The 86th Amendment Act (2002) added Article 51A(k), making it a Fundamental Duty of every parent or guardian to provide opportunities for education to their child between the ages of 6 and 14."
  },
  {
    "id": 90,
    "question": "In India's Disaster Management framework, who serves as the ex-officio Chairperson of the National Disaster Management Authority (NDMA)?",
    "options": {
      "A": "President of India",
      "B": "Union Home Minister",
      "C": "Prime Minister of India",
      "D": "Union Environment Minister"
    },
    "subject": "Environment & Social Studies",
    "correctAnswer": "C",
    "explanation": "Under the Disaster Management Act, 2005, the Prime Minister of India is the ex-officio Chairperson of the NDMA."
  },
  {
    "id": 91,
    "question": "On Indian roads, what does a circular traffic sign with a red border and a diagonal red line over a horn symbol indicate?",
    "options": {
      "A": "Hospital ahead",
      "B": "Horn prohibited (No Honking)",
      "C": "School zone ahead",
      "D": "Sound horn compulsory"
    },
    "subject": "Environment & Social Studies",
    "correctAnswer": "B",
    "explanation": "A circular mandatory/prohibitory sign with a red border and diagonal slash over a horn indicates 'Horn Prohibited' (No Honking zone)."
  },
  {
    "id": 92,
    "question": "Which international agreement adopted in 1987 aims to phase out substances that deplete the stratospheric ozone layer, such as CFCs?",
    "options": {
      "A": "Kyoto Protocol",
      "B": "Montreal Protocol",
      "C": "Paris Agreement",
      "D": "Basel Convention"
    },
    "subject": "Environment & Social Studies",
    "correctAnswer": "B",
    "explanation": "The Montreal Protocol on Substances that Deplete the Ozone Layer (1987) successfully phased out chlorofluorocarbons (CFCs) and other ozone-depleting chemicals."
  },
  {
    "id": 93,
    "question": "A Class 3 teacher brings real coins, pebbles, and base-ten blocks to introduce two-digit subtraction with borrowing before writing symbols on the blackboard. Which teaching maxim is she applying?",
    "options": {
      "A": "From abstract to concrete",
      "B": "From concrete to abstract",
      "C": "From deduction to induction",
      "D": "From complex to simple"
    },
    "subject": "Teaching Skills",
    "correctAnswer": "B",
    "explanation": "Using tangible manipulatives (coins, pebbles, blocks) before introducing abstract numerical notation exemplifies the pedagogical maxim 'from concrete to abstract'."
  },
  {
    "id": 94,
    "question": "Which of the following best describes the primary purpose of Continuous and Comprehensive Evaluation (CCE) in primary classes?",
    "options": {
      "A": "Ranking students strictly by annual examination marks",
      "B": "Assessing both scholastic and co-scholastic growth regularly to guide teaching",
      "C": "Eliminating all classroom activities in favour of weekly tests",
      "D": "Comparing one school's average score against another"
    },
    "subject": "Teaching Skills",
    "correctAnswer": "B",
    "explanation": "CCE aims to evaluate both scholastic and co-scholastic aspects of a child's development continuously, using diagnostic feedback to improve learning rather than merely ranking students."
  },
  {
    "id": 95,
    "question": "In the context of early reading skills (Foundational Literacy), what does 'phonemic awareness' refer to?",
    "options": {
      "A": "Memorising whole paragraphs by sight",
      "B": "The ability to hear, identify, and manipulate individual sounds in spoken words",
      "C": "Copying letters neatly into a four-line notebook",
      "D": "Reading silently without moving the lips"
    },
    "subject": "Teaching Skills",
    "correctAnswer": "B",
    "explanation": "Phonemic awareness is an auditory skill involving recognising and manipulating individual phonemes (sounds) in spoken words, forming a critical foundation for phonics and decoding."
  },
  {
    "id": 96,
    "question": "During a lesson on fractions, a teacher notices that half the class believes 1/4 is greater than 1/3 because 4 is greater than 3. What is the most effective immediate instructional step?",
    "options": {
      "A": "Scold the students for not memorising the rule",
      "B": "Move on to the next chapter to finish the syllabus on time",
      "C": "Use equal-sized paper strips folded into 3 and 4 parts so students visually compare 1/3 and 1/4",
      "D": "Assign 50 textbook problems on fractions as homework"
    },
    "subject": "Teaching Skills",
    "correctAnswer": "C",
    "explanation": "This reflects 'whole-number bias'. Visual fraction models (equal paper strips folded into 3 and 4 parts) directly address the conceptual misconception by showing that more parts mean smaller pieces."
  },
  {
    "id": 97,
    "question": "In an inclusive primary classroom, a teacher pairs a student with mild visual impairment with a peer buddy, provides large-print worksheets, and uses tactile number cards. This approach reflects:",
    "options": {
      "A": "Segregated special education",
      "B": "Universal Design for Learning (UDL) and reasonable accommodation",
      "C": "Lowering academic standards for the whole class",
      "D": "Rote drill and practice"
    },
    "subject": "Teaching Skills",
    "correctAnswer": "B",
    "explanation": "Providing multiple means of representation (large print, tactile cards) and collaborative support within the regular classroom exemplifies inclusive education and UDL."
  },
  {
    "id": 98,
    "question": "Which type of assessment is conducted *during* the instructional process to identify learning gaps and modify teaching strategies immediately?",
    "options": {
      "A": "Summative assessment",
      "B": "Formative assessment",
      "C": "Placement assessment",
      "D": "Standardised norm-referenced testing"
    },
    "subject": "Teaching Skills",
    "correctAnswer": "B",
    "explanation": "Formative assessment ('assessment for learning') takes place continuously during instruction to diagnose gaps and adapt teaching in real time."
  },
  {
    "id": 99,
    "question": "Under the Right of Children to Free and Compulsory Education (RTE) Act, 2009, what is the prescribed pupil-teacher ratio (PTR) at the primary level (Classes 1–5) for schools with up to 60 children?",
    "options": {
      "A": "20 : 1",
      "B": "25 : 1",
      "C": "30 : 1",
      "D": "40 : 1"
    },
    "subject": "Teaching Skills",
    "correctAnswer": "C",
    "explanation": "The Schedule to the RTE Act, 2009 specifies a norm of 30:1 Pupil-Teacher Ratio at the primary level (2 teachers for up to 60 admitted children)."
  },
  {
    "id": 100,
    "question": "What is the primary role of a 'Teaching-Learning Material (TLM) Corner' in a primary classroom?",
    "options": {
      "A": "To display expensive decorative charts only during school inspections",
      "B": "To give children regular hands-on access to low-cost, locally relevant learning aids",
      "C": "To replace the teacher completely during school hours",
      "D": "To store old examination answer sheets"
    },
    "subject": "Teaching Skills",
    "correctAnswer": "B",
    "explanation": "A TLM corner encourages active, exploratory, and multisensory learning by making low-cost, locally sourced manipulatives, story cards, and models accessible to students."
  },
  {
    "id": 101,
    "question": "According to Jean Piaget's theory of cognitive development, most primary school children aged 7 to 11 years are in which stage, characterised by logical thinking about concrete objects and conservation?",
    "options": {
      "A": "Sensorimotor stage",
      "B": "Pre-operational stage",
      "C": "Concrete operational stage",
      "D": "Formal operational stage"
    },
    "subject": "Child Psychology",
    "correctAnswer": "C",
    "explanation": "Piaget's Concrete Operational stage (approx. 7–11 years) marks the emergence of logical operations on concrete objects, reversibility, classification, and conservation."
  },
  {
    "id": 102,
    "question": "A Class 4 student cannot yet solve a multi-step word problem independently, but succeeds when the teacher breaks the problem into guiding questions. According to Lev Vygotsky, this gap represents the:",
    "options": {
      "A": "Law of Effect",
      "B": "Zone of Proximal Development (ZPD)",
      "C": "Classical Conditioning",
      "D": "Trial and Error Learning"
    },
    "subject": "Child Psychology",
    "correctAnswer": "B",
    "explanation": "Vygotsky's Zone of Proximal Development (ZPD) is the distance between what a learner can do independently and what they can achieve with guidance (scaffolding) from a more knowledgeable other."
  },
  {
    "id": 103,
    "question": "A child reads storybooks every evening simply because she enjoys imagining the characters and plots, without any promise of marks or prizes. This is an example of:",
    "options": {
      "A": "Extrinsic motivation",
      "B": "Intrinsic motivation",
      "C": "Negative reinforcement",
      "D": "Punishment avoidance"
    },
    "subject": "Child Psychology",
    "correctAnswer": "B",
    "explanation": "Intrinsic motivation arises from internal interest, curiosity, and enjoyment of the activity itself rather than external rewards."
  },
  {
    "id": 104,
    "question": "A bright Class 3 student participates actively in oral discussions, yet consistently reverses letters like 'b' and 'd' and struggles with spelling and reading fluency. Which specific learning difficulty should the teacher suspect?",
    "options": {
      "A": "Dyscalculia",
      "B": "Dyslexia",
      "C": "Dyspraxia",
      "D": "Autism Spectrum Disorder"
    },
    "subject": "Child Psychology",
    "correctAnswer": "B",
    "explanation": "Dyslexia is a specific learning disability affecting reading accuracy, fluency, phonological decoding, and spelling despite normal intelligence and oral comprehension."
  },
  {
    "id": 105,
    "question": "In Howard Gardner's Theory of Multiple Intelligences, a student who excels at reading maps, visualising shapes, and creating diagrams demonstrates high:",
    "options": {
      "A": "Linguistic intelligence",
      "B": "Spatial intelligence",
      "C": "Interpersonal intelligence",
      "D": "Bodily-kinaesthetic intelligence"
    },
    "subject": "Child Psychology",
    "correctAnswer": "B",
    "explanation": "Spatial (visual-spatial) intelligence involves the capacity to perceive the visual-spatial world accurately and manipulate mental images, maps, and diagrams."
  },
  {
    "id": 106,
    "question": "Which principle of child development states that development proceeds from the centre of the body outward toward the extremities?",
    "options": {
      "A": "Cephalocaudal principle",
      "B": "Proximodistal principle",
      "C": "Principle of continuity",
      "D": "Principle of regression"
    },
    "subject": "Child Psychology",
    "correctAnswer": "B",
    "explanation": "The proximodistal principle describes growth and motor control developing from the central axis of the body outward (e.g., trunk and shoulders before fingers)."
  },
  {
    "id": 107,
    "question": "According to Lawrence Kohlberg's stages of moral development, a primary child who obeys classroom rules mainly to avoid being scolded by the teacher is reasoning at which level?",
    "options": {
      "A": "Pre-conventional level (Punishment and Obedience orientation)",
      "B": "Conventional level (Social Order orientation)",
      "C": "Post-conventional level (Social Contract orientation)",
      "D": "Autonomous morality level"
    },
    "subject": "Child Psychology",
    "correctAnswer": "A",
    "explanation": "Stage 1 of Kohlberg's Pre-conventional level is Punishment and Obedience orientation, where right and wrong are judged by whether an action avoids punishment."
  },
  {
    "id": 108,
    "question": "In a constructivist classroom, how are students' 'errors' in solving problems best viewed by the teacher?",
    "options": {
      "A": "As signs of low intelligence that must be penalised",
      "B": "As windows into students' thinking processes that guide remedial instruction",
      "C": "As behaviours to be ignored completely",
      "D": "As evidence that the student should be detained in the same grade"
    },
    "subject": "Child Psychology",
    "correctAnswer": "B",
    "explanation": "Constructivism views errors as natural and informative indicators of how a learner is currently constructing concepts, helping teachers tailor scaffolding."
  },
  {
    "id": 109,
    "question": "Which type of computer memory is volatile, meaning its contents are lost when the computer is switched off?",
    "options": {
      "A": "ROM (Read-Only Memory)",
      "B": "RAM (Random Access Memory)",
      "C": "Hard Disk Drive (HDD)",
      "D": "Solid State Drive (SSD)"
    },
    "subject": "Information Technology",
    "correctAnswer": "B",
    "explanation": "RAM is volatile primary memory used for active data and running programmes; its contents are cleared when power is turned off."
  },
  {
    "id": 110,
    "question": "In Microsoft Excel (or spreadsheet software), which symbol must every formula begin with?",
    "options": {
      "A": "#",
      "B": "@",
      "C": "=",
      "D": "&"
    },
    "subject": "Information Technology",
    "correctAnswer": "C",
    "explanation": "Every formula or function in Excel/Calc must begin with an equals sign (=), e.g., =SUM(A1:A10)."
  },
  {
    "id": 111,
    "question": "Which digital platform launched by the Ministry of Education / NCERT provides QR-coded e- textbooks, lesson plans, and teacher training courses across India?",
    "options": {
      "A": "BHIM",
      "B": "DIKSHA",
      "C": "DigiLocker",
      "D": "UMANG"
    },
    "subject": "Information Technology",
    "correctAnswer": "B",
    "explanation": "DIKSHA (Digital Infrastructure for Knowledge Sharing) is India's national digital platform for school education, offering QR-coded textbooks, e-content, and teacher professional development."
  },
  {
    "id": 112,
    "question": "A teacher receives an urgent email claiming her school portal password will expire in 2 hours unless she clicks a link and enters her login credentials. Which cyber threat does this represent?",
    "options": {
      "A": "Ransomware",
      "B": "Phishing",
      "C": "Denial of Service (DoS)",
      "D": "Spyware"
    },
    "subject": "Information Technology",
    "correctAnswer": "B",
    "explanation": "Phishing uses deceptive emails or messages masquerading as trusted institutions to trick users into revealing sensitive credentials or personal data."
  },
  {
    "id": 113,
    "question": "During a morning assembly, a student makes a mistake while reading a poem and several classmates begin laughing. As a teacher, what is the most appropriate immediate response?",
    "options": {
      "A": "Ask the student to sit down immediately to avoid embarrassment",
      "B": "Calmly stop the laughter, appreciate the student's effort to speak in public, and encourage respectful listening",
      "C": "Punish the entire class with extra homework after assembly",
      "D": "Ignore the incident and allow the laughter to continue"
    },
    "subject": "Life Skills, Management & Attitude",
    "correctAnswer": "B",
    "explanation": "A supportive teacher protects the learner's emotional safety, models empathy and respect, and reinforces a positive, non-threatening school culture."
  },
  {
    "id": 114,
    "question": "Which constitutional value is most directly promoted when a teacher ensures equal participation of boys and girls from all social backgrounds in classroom leadership roles?",
    "options": {
      "A": "Authoritarianism",
      "B": "Equality and Social Justice",
      "C": "Competitiveness",
      "D": "Secular isolation"
    },
    "subject": "Life Skills, Management & Attitude",
    "correctAnswer": "B",
    "explanation": "Ensuring fair, non-discriminatory participation across gender and social backgrounds upholds the constitutional values of Equality (Article 14–15) and Social Justice."
  },
  {
    "id": 115,
    "question": "Two students frequently argue over sharing a bench in Class 5. Which conflict-management strategy best develops their life skills?",
    "options": {
      "A": "Separating them permanently without discussion",
      "B": "Listening to both sides calmly and guiding them to agree on a fair rotation or shared rules",
      "C": "Suspending both students for a week",
      "D": "Taking the side of the student who scores higher marks"
    },
    "subject": "Life Skills, Management & Attitude",
    "correctAnswer": "B",
    "explanation": "Collaborative problem-solving teaches active listening, empathy, negotiation, and self-regulation rather than relying on punitive control."
  },
  {
    "id": 116,
    "question": "A parent complains angrily that his child received fewer marks than expected in a unit test. Which response demonstrates high emotional intelligence and professionalism?",
    "options": {
      "A": "Argue back and blame the child for being careless",
      "B": "Listen patiently without interrupting, show the evaluated answer script calmly, and discuss specific areas for improvement",
      "C": "Promise to increase the marks immediately to end the conversation",
      "D": "Refuse to meet the parent without the headteacher's written order"
    },
    "subject": "Life Skills, Management & Attitude",
    "correctAnswer": "B",
    "explanation": "Emotional intelligence involves self-regulation, empathy, and constructive communication—de-escalating tension with transparency and a shared focus on the child's learning."
  },
  {
    "id": 117,
    "question": "What does 'teacher as a facilitator' primarily imply in modern primary education?",
    "options": {
      "A": "Delivering uninterrupted one-way lectures for the entire period",
      "B": "Designing engaging activities and guiding students to construct their own understanding",
      "C": "Leaving students completely unsupervised to learn on their own",
      "D": "Dictating notes from a guide book"
    },
    "subject": "Life Skills, Management & Attitude",
    "correctAnswer": "B",
    "explanation": "As a facilitator, the teacher creates structured, supportive learning environments where students actively explore, question, and build knowledge."
  },
  {
    "id": 118,
    "question": "A colleague asks you to sign the attendance register on her behalf because she is running 30 minutes late. What aligns best with professional ethics?",
    "options": {
      "A": "Sign for her as a gesture of friendship",
      "B": "Politely decline, explaining that falsifying official attendance records violates professional integrity",
      "C": "Sign for her and ask for a favour in return",
      "D": "Report her publicly in front of the students"
    },
    "subject": "Life Skills, Management & Attitude",
    "correctAnswer": "B",
    "explanation": "Professional ethics require honesty, accountability, and adherence to institutional integrity; politely declining avoids complicity while remaining respectful."
  },
  {
    "id": 119,
    "question": "When a primary school faces irregular attendance among children from migrant families, which leadership action by a teacher is most constructive?",
    "options": {
      "A": "Strike their names off the register after three days of absence",
      "B": "Conduct empathetic home visits or parent dialogues with the SMC to understand barriers and offer flexible catch-up support",
      "C": "Publicly reprimand the children whenever they return",
      "D": "Ignore their absence since they do not attend regularly"
    },
    "subject": "Life Skills, Management & Attitude",
    "correctAnswer": "B",
    "explanation": "Effective teacher leadership combines community engagement (with parents and the School Management Committee) and academic bridge support to ensure equitable retention."
  },
  {
    "id": 120,
    "question": "Which quality best characterises positive classroom discipline in a primary school?",
    "options": {
      "A": "Fear of corporal punishment",
      "B": "Clear, mutually understood routines, warmth, and consistent positive reinforcement",
      "C": "Complete silence throughout the school day",
      "D": "Frequent expulsion from the classroom"
    },
    "subject": "Life Skills, Management & Attitude",
    "correctAnswer": "B",
    "explanation": "Positive discipline relies on clear expectations, predictable routines, mutual respect, and encouraging desirable behaviours rather than fear or corporal punishment (which is prohibited under the RTE Act, 2009)."
  }
];
