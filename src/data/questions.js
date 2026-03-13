/**
 * LEXQUEST — QUESTION BANK
 * India Constitutional & Legal Awareness
 *
 * Structure:
 *   citizen     → MCQ format (5 levels × 5 questions)
 *   lawStudent  → Theory format (5 levels × 5 questions)
 *   lawyer      → Advanced Theory format (5 levels × 5 questions)
 *
 * Scoring:
 *   MCQ:    each question = 20 pts → max 100
 *   Theory: each question scored 0–100% similarity → avg × 100 = total score
 */

export const QUESTIONS = {
  /* ============================================================
     CITIZEN — MCQ FORMAT
     5 Levels × 5 Questions
  ============================================================ */
  citizen: [
    {
      level: 1,
      topic: "Fundamental Rights",
      icon: "📜",
      description: "Know your constitutional rights as an Indian citizen.",
      questions: [
        {
          id: "c1q1",
          question: "Which Article of the Indian Constitution abolishes untouchability?",
          options: ["Article 14", "Article 17", "Article 21", "Article 23"],
          answer: 1,
          explanation:
            "Article 17 abolishes untouchability and forbids its practice in any form. The Enforcement of the Protection of Civil Rights Act, 1955 penalises practice of untouchability."
        },
        {
          id: "c1q2",
          question: "Right to Education (RTE) for children aged 6–14 is guaranteed under which Article?",
          options: ["Article 19", "Article 21", "Article 21A", "Article 29"],
          answer: 2,
          explanation:
            "Article 21A was inserted by the 86th Constitutional Amendment (2002) and guarantees free and compulsory education to all children between 6 and 14 years of age."
        },
        {
          id: "c1q3",
          question: "Dr. B.R. Ambedkar called which Fundamental Right the 'Heart and Soul' of the Constitution?",
          options: [
            "Right to Equality",
            "Right to Freedom of Speech",
            "Right to Constitutional Remedies",
            "Right against Exploitation"
          ],
          answer: 2,
          explanation:
            "Dr. Ambedkar described Article 32 (Right to Constitutional Remedies) as the 'heart and soul' of the Constitution because it provides citizens the right to move the Supreme Court directly for enforcement of Fundamental Rights."
        },
        {
          id: "c1q4",
          question: "How many Fundamental Rights are currently guaranteed under the Indian Constitution?",
          options: ["5", "6", "7", "8"],
          answer: 1,
          explanation:
            "There are 6 Fundamental Rights under Part III (Articles 12–35): Right to Equality, Right to Freedom, Right against Exploitation, Right to Freedom of Religion, Cultural & Educational Rights, and Right to Constitutional Remedies. The Right to Property was removed in 1978."
        },
        {
          id: "c1q5",
          question: "Which Article protects citizens against arbitrary arrest and detention?",
          options: ["Article 20", "Article 21", "Article 22", "Article 23"],
          answer: 2,
          explanation:
            "Article 22 provides protection against arbitrary arrest and detention. It guarantees the right to be informed of grounds of arrest, right to consult a lawyer, and production before a magistrate within 24 hours."
        }
      ]
    },
    {
      level: 2,
      topic: "Directive Principles & Duties",
      icon: "⚖️",
      description: "Understand the guiding principles of governance and citizen duties.",
      questions: [
        {
          id: "c2q1",
          question: "Fundamental Duties of Indian citizens are enshrined in which Article?",
          options: ["Article 48A", "Article 51A", "Article 52", "Article 53"],
          answer: 1,
          explanation:
            "Article 51A lists the Fundamental Duties of Indian citizens, added by the 42nd Constitutional Amendment, 1976. The 86th Amendment added an 11th duty regarding education of children."
        },
        {
          id: "c2q2",
          question: "How many Fundamental Duties are listed under Article 51A?",
          options: ["9", "10", "11", "12"],
          answer: 2,
          explanation:
            "There are 11 Fundamental Duties. The original 10 were added in 1976; the 11th — duty of parents to ensure their children receive education — was added in 2002."
        },
        {
          id: "c2q3",
          question: "Directive Principles of State Policy (DPSP) are contained in which Part of the Constitution?",
          options: ["Part III", "Part IV", "Part V", "Part VI"],
          answer: 1,
          explanation:
            "DPSPs are in Part IV of the Constitution (Articles 36–51). They are non-justiciable but fundamental in governance; courts cannot enforce them but they guide law-making."
        },
        {
          id: "c2q4",
          question: "The concept of Uniform Civil Code is mentioned in which DPSP Article?",
          options: ["Article 40", "Article 42", "Article 44", "Article 46"],
          answer: 2,
          explanation:
            "Article 44 directs the State to endeavour to secure for the citizens a Uniform Civil Code throughout India. It remains unimplemented at the national level."
        },
        {
          id: "c2q5",
          question: "Which Article directs the State to secure equal pay for equal work for both men and women?",
          options: ["Article 38", "Article 39(d)", "Article 41", "Article 47"],
          answer: 1,
          explanation:
            "Article 39(d) directs the State to secure equal pay for equal work for both men and women. This has been upheld and reinforced through the Equal Remuneration Act, 1976."
        }
      ]
    },
    {
      level: 3,
      topic: "Police, FIR & Your Rights",
      icon: "🚔",
      description: "Know your rights when dealing with police and the legal process.",
      questions: [
        {
          id: "c3q1",
          question: "A First Information Report (FIR) is registered under which Section of CrPC?",
          options: ["Section 141", "Section 154", "Section 173", "Section 190"],
          answer: 1,
          explanation:
            "An FIR is registered under Section 154 of the Code of Criminal Procedure, 1973. It is the first step in the criminal justice process for cognizable offences."
        },
        {
          id: "c3q2",
          question: "Within how many hours must a person arrested without a warrant be produced before a Magistrate?",
          options: ["12 hours", "24 hours", "48 hours", "72 hours"],
          answer: 1,
          explanation:
            "Article 22(2) of the Constitution and Section 57 of CrPC require that an arrested person must be produced before the nearest Magistrate within 24 hours of arrest."
        },
        {
          id: "c3q3",
          question: "Under which Act can a citizen request public information from government offices?",
          options: [
            "Official Secrets Act",
            "Right to Information Act 2005",
            "Consumer Protection Act",
            "Information Technology Act"
          ],
          answer: 1,
          explanation:
            "The Right to Information Act, 2005 empowers every citizen to request information from public authorities. The authority must respond within 30 days (48 hours for life-threatening info)."
        },
        {
          id: "c3q4",
          question: "Which writ is issued by a court to release a person from unlawful detention?",
          options: ["Mandamus", "Certiorari", "Habeas Corpus", "Quo Warranto"],
          answer: 2,
          explanation:
            "Habeas Corpus (Latin: 'you may have the body') is a writ that orders the production of a detained person before the court to examine the legality of their detention."
        },
        {
          id: "c3q5",
          question: "Legal Aid to the poor is a right guaranteed under which Article?",
          options: ["Article 22", "Article 39A", "Article 41", "Article 47"],
          answer: 1,
          explanation:
            "Article 39A (DPSP) mandates the State to ensure equal justice and free legal aid for all citizens. The Legal Services Authorities Act, 1987 operationalises this right."
        }
      ]
    },
    {
      level: 4,
      topic: "Consumer & Labour Rights",
      icon: "🛒",
      description: "Your rights as a consumer and worker under Indian law.",
      questions: [
        {
          id: "c4q1",
          question: "The Consumer Protection Act 2019 gives consumers the right to file complaints within how many years of purchase?",
          options: ["1 year", "2 years", "3 years", "5 years"],
          answer: 1,
          explanation:
            "Under the Consumer Protection Act 2019, a consumer complaint must be filed within 2 years from the date on which the cause of action arises. The National Consumer Disputes Redressal Commission handles cases above ₹1 crore."
        },
        {
          id: "c4q2",
          question: "The Minimum Wages Act was enacted in which year in India?",
          options: ["1935", "1948", "1952", "1961"],
          answer: 1,
          explanation:
            "The Minimum Wages Act was enacted in 1948 to fix minimum rates of wages in certain employments. State governments are responsible for fixing and revising minimum wages periodically."
        },
        {
          id: "c4q3",
          question: "Under the Maternity Benefit Act 1961, a woman employee is entitled to how many weeks of paid maternity leave?",
          options: ["12 weeks", "18 weeks", "26 weeks", "36 weeks"],
          answer: 2,
          explanation:
            "The Maternity Benefit (Amendment) Act, 2017 extended paid maternity leave from 12 weeks to 26 weeks for women who have fewer than two surviving children."
        },
        {
          id: "c4q4",
          question: "MNREGA guarantees how many days of employment to rural households per year?",
          options: ["50 days", "100 days", "150 days", "200 days"],
          answer: 1,
          explanation:
            "The Mahatma Gandhi National Rural Employment Guarantee Act (MNREGA) 2005 guarantees at least 100 days of wage employment per year to every rural household whose adult members volunteer to do unskilled manual work."
        },
        {
          id: "c4q5",
          question: "Which national helpline number should you call for a medical emergency in India?",
          options: ["100", "101", "108", "112"],
          answer: 2,
          explanation:
            "108 is the national ambulance helpline. 112 is the Integrated Emergency Response Service (like 911 in the USA). 100 is Police; 101 is Fire."
        }
      ]
    },
    {
      level: 5,
      topic: "Constitutional Amendments & Structure",
      icon: "🏛️",
      description: "Key facts about India's constitutional structure and important amendments.",
      questions: [
        {
          id: "c5q1",
          question: "The Indian Constitution came into force on:",
          options: [
            "15th August 1947",
            "26th November 1949",
            "26th January 1950",
            "1st April 1950"
          ],
          answer: 2,
          explanation:
            "The Constitution of India came into force on 26th January 1950 — celebrated as Republic Day. It was adopted by the Constituent Assembly on 26th November 1949."
        },
        {
          id: "c5q2",
          question: "India is described as a 'Sovereign, Socialist, Secular, Democratic Republic' in which part of the Constitution?",
          options: [
            "Part I",
            "Preamble",
            "First Schedule",
            "Article 1"
          ],
          answer: 1,
          explanation:
            "The Preamble of the Constitution declares India to be a Sovereign, Socialist, Secular, Democratic Republic. 'Socialist' and 'Secular' were added by the 42nd Amendment in 1976."
        },
        {
          id: "c5q3",
          question: "Who appoints the Chief Justice of India?",
          options: [
            "Prime Minister",
            "Parliament",
            "President of India",
            "Chief Election Commissioner"
          ],
          answer: 2,
          explanation:
            "The Chief Justice of India is appointed by the President of India under Article 124. By convention, the senior-most judge of the Supreme Court is appointed as CJI."
        },
        {
          id: "c5q4",
          question: "India's Parliament consists of how many houses?",
          options: ["1", "2", "3", "4"],
          answer: 1,
          explanation:
            "India has a bicameral Parliament consisting of two houses: Lok Sabha (House of the People) and Rajya Sabha (Council of States), plus the President of India."
        },
        {
          id: "c5q5",
          question: "Which Amendment to the Constitution lowered the voting age from 21 to 18 years?",
          options: [
            "42nd Amendment",
            "44th Amendment",
            "61st Amendment",
            "73rd Amendment"
          ],
          answer: 2,
          explanation:
            "The 61st Constitutional Amendment Act, 1988 lowered the voting age from 21 to 18 years, greatly expanding the electorate and giving voting rights to crores of young citizens."
        }
      ]
    }
  ],

  /* ============================================================
     LAW STUDENT — THEORY FORMAT
     5 Levels × 5 Questions
  ============================================================ */
  lawStudent: [
    {
      level: 1,
      topic: "Constitutional Law Fundamentals",
      icon: "📚",
      description: "Core constitutional doctrines and landmark cases.",
      questions: [
        {
          id: "ls1q1",
          question:
            "Explain the Doctrine of Basic Structure as established in the Kesavananda Bharati case (1973). What are its key implications for constitutional amendments?",
          answer:
            "The Basic Structure Doctrine, established in Kesavananda Bharati v. State of Kerala (1973) by a 13-judge bench (7:6 majority), holds that while Parliament has wide amending powers under Article 368, it cannot alter the 'basic structure' or 'essential features' of the Constitution. Key basic features include: supremacy of the Constitution, republican and democratic form of government, secular character, separation of powers, federal character, judicial review, unity and integrity of India, and fundamental rights. The doctrine limits Parliament's constituent power and acts as a safeguard against constitutional subversion. It was reaffirmed in Indira Gandhi v. Raj Narain (1975) and Minerva Mills v. Union of India (1980).",
          keywords: [
            "Kesavananda Bharati",
            "basic structure",
            "Article 368",
            "Parliament",
            "amending power",
            "judicial review",
            "fundamental rights",
            "secular",
            "federal",
            "Minerva Mills"
          ]
        },
        {
          id: "ls1q2",
          question:
            "What is the significance of Article 13 in protecting Fundamental Rights? How does it define 'law' and what is the concept of 'eclipse' and 'severability'?",
          answer:
            "Article 13 is the guardian of Fundamental Rights. Article 13(1) declares all pre-constitutional laws inconsistent with Fundamental Rights void to the extent of inconsistency. Article 13(2) prohibits the State from making any law abridging Fundamental Rights — such law is void ab initio. Article 13(3) defines 'law' broadly to include ordinances, orders, bye-laws, rules, regulations, notifications, customs, and usages. Doctrine of Eclipse: a pre-constitutional law inconsistent with FR is not wiped out but merely becomes unenforceable — if the FR is later amended or removed, the law revives (Bhikaji Narain Dhakras case). Doctrine of Severability: only the unconstitutional part is struck down if it can be separated from the rest (R.M.D. Chamarbaugwala case). These doctrines give courts the power of judicial review over legislation.",
          keywords: [
            "Article 13",
            "void",
            "eclipse",
            "severability",
            "judicial review",
            "pre-constitutional",
            "Fundamental Rights",
            "Bhikaji",
            "ordinance",
            "void ab initio"
          ]
        },
        {
          id: "ls1q3",
          question:
            "Distinguish between 'reasonable restrictions' under Article 19 and absolute prohibition. Explain the test of reasonableness with relevant case law.",
          answer:
            "Article 19 guarantees six freedoms (speech, assembly, association, movement, residence, profession) but allows the State to impose 'reasonable restrictions' on grounds specified in clauses (2) to (6) such as sovereignty, security, public order, decency, morality, contempt of court, defamation, and incitement to offence. Tests of reasonableness: (1) restrictions must be imposed by law, not executive action; (2) must be within specified grounds; (3) must be proportionate — not excessive, not arbitrary. The court in Chintaman Rao v. State of M.P. held that restrictions must have a proximate connection to the stated grounds. Romesh Thapar v. State of Madras — restriction on circulation of newspaper invalid as not in interest of public order. Article 19(2) is exhaustive — restrictions cannot be imposed on grounds not mentioned. Unlike Article 19, Articles 20 and 21 cannot be suspended even during Emergency (44th Amendment).",
          keywords: [
            "Article 19",
            "reasonable restriction",
            "proportionality",
            "public order",
            "sovereignty",
            "Chintaman Rao",
            "Romesh Thapar",
            "Article 20",
            "Article 21",
            "Emergency",
            "morality"
          ]
        },
        {
          id: "ls1q4",
          question:
            "Explain the concept of 'State' under Article 12. How have courts expanded its meaning to include private bodies?",
          answer:
            "Article 12 defines 'State' to include the Government and Parliament of India, State governments and legislatures, all local authorities, and 'other authorities' within India or under the control of Government of India. The phrase 'other authorities' has been expansively interpreted. In University of Madras v. Shanta Bai, the court applied the ejusdem generis rule to limit interpretation. In Rajasthan SEB v. Mohan Lal, the SC held that 'other authority' includes all authorities created by the Constitution or statute on which powers are conferred by law. In Pradeep Kumar Biswas v. Indian Chemical Biology (2002), the SC overruled Sabhajit Tewary and laid down an 'instrumentality test' — relevant factors: financial assistance from government, government control over management, nature of functions (public importance), and whether it enjoys monopoly status. Private bodies performing governmental functions can be treated as 'State' under this test.",
          keywords: [
            "Article 12",
            "State",
            "other authorities",
            "instrumentality",
            "Rajasthan SEB",
            "Pradeep Kumar Biswas",
            "government control",
            "ejusdem generis",
            "Sabhajit Tewary",
            "public function"
          ]
        },
        {
          id: "ls1q5",
          question:
            "Explain the doctrine of 'Colourable Legislation' with relevant case law. How does it differ from the doctrine of 'Pith and Substance'?",
          answer:
            "Colourable Legislation: 'What cannot be done directly cannot be done indirectly.' The doctrine applies when a legislature, lacking power to enact a law on a subject, enacts it under the guise of a subject within its competence. Courts look at the true nature (pith and substance) — if it colourably invades another legislature's field, it is struck down. Applied in K.C. Gajapati Narayan Deo v. State of Orissa (1953) — ceiling on agricultural income was held colourable as it encroached on Union's power to tax income. Distinguished from Pith and Substance: Pith and Substance is used to determine which List a law falls under when it incidentally touches another List — if in pith and substance it falls within competence, incidental encroachment is permissible (State of Bombay v. F.N. Balsara). Colourable legislation strikes down laws designed to usurp another legislature's jurisdiction; pith and substance is a tool of construction allowing incidental encroachment. Together they resolve inter-List conflicts in the Seventh Schedule.",
          keywords: [
            "colourable legislation",
            "pith and substance",
            "K.C. Gajapati",
            "Seventh Schedule",
            "legislative competence",
            "F.N. Balsara",
            "incidental encroachment",
            "indirect",
            "List",
            "List I"
          ]
        }
      ]
    },
    {
      level: 2,
      topic: "Criminal Law — IPC & CrPC",
      icon: "⚖️",
      description: "Principles of criminal liability, procedure, and key provisions.",
      questions: [
        {
          id: "ls2q1",
          question:
            "Explain the concept of 'mens rea' and its exceptions under the Indian Penal Code. How does the degree of mens rea determine the grade of an offence?",
          answer:
            "Mens rea (guilty mind) is the mental element required to constitute a crime — the intention, knowledge, or recklessness to commit a wrongful act. Under IPC, most offences require both actus reus (guilty act) and mens rea. Key IPC words expressing mens rea: 'intentionally' (highest degree), 'knowingly,' 'voluntarily,' 'fraudulently,' 'dishonestly,' 'negligently.' The degree of mens rea determines the grade: murder (Section 300) requires intention or knowledge that death will result; culpable homicide not amounting to murder (Section 304) requires lesser intent; causing death by negligence (Section 304A) requires gross negligence. Strict liability exceptions where mens rea is not required: certain regulatory offences, NDPS Act, Food Safety Act, Environmental laws. General Exceptions in Chapter IV (Sections 76–106) — mistake of fact (Section 76, 79), minority, insanity, intoxication (involuntary) — provide defences that negate mens rea.",
          keywords: [
            "mens rea",
            "actus reus",
            "Section 300",
            "Section 304",
            "Section 304A",
            "intention",
            "knowledge",
            "strict liability",
            "Section 76",
            "Chapter IV"
          ]
        },
        {
          id: "ls2q2",
          question:
            "What are the stages of a crime? At what stage does criminal liability attach under IPC? Discuss 'attempt' with relevant case law.",
          answer:
            "Stages of crime: (1) Intention — mere intention not punishable (cogitationis poenam nemo patitur); (2) Preparation — generally not punishable, exceptions: preparation to wage war (S.122), preparation for dacoity (S.399), making/possessing counterfeit currency (S.233–235); (3) Attempt — punishable; (4) Commission — completed offence. Attempt (Section 511 IPC): any person who attempts to commit an offence punishable with imprisonment is liable to half the punishment. Specific attempt provisions: S.307 (attempt to murder), S.308 (attempt to culpable homicide), S.309 (attempt to suicide). Tests to determine attempt vs. preparation: Proximity test — act must be proximate to commission (R v. Ring); Locus poenitentiae — last opportunity to abandon. Key case: Abhayanand Mishra v. State of Bihar — accused sent application for M.A. examination with forged documents; held liable for attempt even though incomplete.",
          keywords: [
            "stages of crime",
            "Section 511",
            "Section 307",
            "attempt",
            "preparation",
            "Abhayanand Mishra",
            "proximity test",
            "locus poenitentiae",
            "Section 122",
            "Section 399"
          ]
        },
        {
          id: "ls2q3",
          question:
            "Distinguish between 'cognizable' and 'non-cognizable' offences under CrPC. Explain the procedure for investigation and trial in both cases.",
          answer:
            "Cognizable offences (First Schedule, CrPC): police can arrest without warrant (Section 41), investigate without magistrate's order (Section 156), file charge sheet (Section 173). Examples: murder, robbery, rape, kidnapping. FIR must be registered under Section 154; if police refuse, complaint can be made to Superintendent of Police (Section 154(3)) or magistrate (Section 156(3)). Non-cognizable offences: police cannot arrest without warrant; investigation requires magistrate's order (Section 155(2)); complaint filed before Magistrate who may issue summons or warrant. Examples: assault, cheating, defamation, public nuisance. Mixed proceedings: if both cognizable and non-cognizable charges arise from the same transaction, it is treated as cognizable (Section 155(4)). Cognizable vs. non-cognizable is determined by the First Schedule and the punishment prescribed.",
          keywords: [
            "cognizable",
            "non-cognizable",
            "Section 154",
            "Section 155",
            "Section 156",
            "First Schedule",
            "arrest without warrant",
            "Section 41",
            "charge sheet",
            "Section 173"
          ]
        },
        {
          id: "ls2q4",
          question:
            "Explain anticipatory bail under Section 438 CrPC. What factors does the court consider, and what conditions can be imposed?",
          answer:
            "Anticipatory bail (Section 438 CrPC) is a pre-arrest direction to the police that if the applicant is arrested for a specified non-bailable offence, they shall be released on bail. Application lies to Sessions Court or High Court. Factors considered: (1) nature and gravity of accusation, (2) applicant's antecedents and criminal record, (3) possibility of fleeing justice, (4) whether accusation is made to humiliate or injure, (5) likelihood of tampering with evidence or witnesses. In Gurbaksh Singh Sibbia v. State of Punjab (1980), the SC held Section 438 must be interpreted liberally — anticipatory bail is not extraordinary; courts cannot impose rigid conditions. Conditions that may be imposed (S.438(2)): appear when required, not leave India without permission, surrender passport, not tamper with evidence, not influence witnesses. Not available for: NDPS offences (Section 37 bars anticipatory bail), POCSO, and certain PMLA cases. If anticipatory bail is granted, the accused need not surrender to police — the bail operates from the moment of arrest.",
          keywords: [
            "Section 438",
            "anticipatory bail",
            "Sessions Court",
            "High Court",
            "Gurbaksh Singh Sibbia",
            "NDPS",
            "conditions",
            "gravity",
            "pre-arrest",
            "PMLA"
          ]
        },
        {
          id: "ls2q5",
          question:
            "What are the rights of an accused during trial under CrPC and the Constitution? Discuss the principle against self-incrimination.",
          answer:
            "Rights of accused during trial: (1) Right to fair trial — Article 21; (2) Right to know charges — Section 211, 212 CrPC (charge must be specific); (3) Right to be tried in presence — Section 273 (evidence recorded in presence); (4) Right to cross-examine prosecution witnesses — Section 301; (5) Right to produce evidence in defence — Section 233; (6) Right to free legal aid — Article 39A, Section 304 CrPC; (7) Right to speedy trial — Article 21 (Hussainara Khatoon v. State of Bihar); (8) Protection against double jeopardy — Article 20(2), Section 300 CrPC (autrefois acquit/convict). Right against self-incrimination (Article 20(3)): no person accused of an offence shall be compelled to be a witness against himself. Applies only to accused in criminal proceedings; documents can be compelled. Selvi v. State of Karnataka (2010): narco analysis, brain mapping, and polygraph tests are unconstitutional if conducted without consent — violate Articles 20(3) and 21.",
          keywords: [
            "Article 20",
            "Article 21",
            "Section 304",
            "self-incrimination",
            "double jeopardy",
            "Hussainara Khatoon",
            "Section 300",
            "Selvi v Karnataka",
            "speedy trial",
            "legal aid"
          ]
        }
      ]
    },
    {
      level: 3,
      topic: "Law of Evidence",
      icon: "🔍",
      description: "Indian Evidence Act — admissibility, burden of proof, and key rules.",
      questions: [
        {
          id: "ls3q1",
          question:
            "Explain the concept of 'res gestae' under Section 6 of the Indian Evidence Act. How does it differ from hearsay?",
          answer:
            "Res gestae (things done) under Section 6 IEA makes facts forming part of the same transaction as the fact in issue relevant even if they constitute hearsay. The principle: spontaneous exclamations or acts contemporaneous with the transaction and so integrally connected as to form part of it are admissible as an exception to hearsay rule. Requirements: (1) there must be a principal fact (fact in issue or relevant fact); (2) the res gestae statement/act must be so connected to the principal fact as to form part of the same transaction — temporal and causal connection required; (3) the statement must be spontaneous, not deliberate or manufactured; (4) no reasonable opportunity to fabricate. Hearsay is excluded because declarant is not under oath and cannot be cross-examined; res gestae is admitted because contemporaneity guarantees trustworthiness. Test of spontaneity: R v. Bedingfield; Rattan v. R (telephone call during emergency was res gestae). Electronic statements can be res gestae if accompanied by adequate certification under Section 65B IEA.",
          keywords: [
            "res gestae",
            "Section 6",
            "hearsay",
            "spontaneous",
            "same transaction",
            "fabrication",
            "Rattan",
            "Section 65B",
            "contemporaneous",
            "fact in issue"
          ]
        },
        {
          id: "ls3q2",
          question:
            "Analyze the admissibility of confessions under the Indian Evidence Act. When are confessions inadmissible and what is the 'discovery rule' under Section 27?",
          answer:
            "Confession is an admission by accused of guilt. Admissibility rules: (1) Section 24 IEA — confession caused by inducement, threat, or promise from person in authority is irrelevant — must be free and voluntary; (2) Section 25 IEA — absolute bar: confession made to police officer is inadmissible regardless of voluntariness; (3) Section 26 IEA — confession made while in police custody is inadmissible unless made in immediate presence of a Magistrate; (4) Section 27 (Discovery Rule/Exception) — only the specific portion of the confession that leads to discovery of a fact is admissible. Requirements for Section 27: (a) accused must be in police custody, (b) information must relate to a fact discovered, (c) only the part that distinctly relates to the discovery is admissible, not the entire statement. Judicial confessions under Section 164 CrPC: magistrate must warn that confession is not obligatory, give time for reflection, be satisfied of voluntariness. Retracted confessions need corroboration. Co-accused confession (Section 30): relevant but cannot be sole basis for conviction.",
          keywords: [
            "Section 24",
            "Section 25",
            "Section 26",
            "Section 27",
            "Section 164 CrPC",
            "discovery rule",
            "police custody",
            "inducement",
            "voluntary",
            "Section 30"
          ]
        },
        {
          id: "ls3q3",
          question:
            "Explain burden of proof and standard of proof in civil and criminal cases under IEA. Discuss reverse burden provisions.",
          answer:
            "Burden of proof (Section 101 IEA): whoever desires the court to give judgment as to any legal right or liability must prove the facts supporting it. General rule: he who asserts must prove. Standard: Civil — preponderance of probabilities (balance of probability); Criminal — beyond reasonable doubt (Woolmington v. DPP principle). Section 102: burden lies on person who would fail if no evidence were given on either side. Section 103: burden of particular fact lies on person who wishes to rely on it. Section 105: burden of proving exception (self-defence, insanity, consent) lies on accused — preponderance standard. Reverse burden provisions: Section 113A IEA — presumption of abetment of suicide by husband (dowry harassment within 7 years); Section 113B — presumption of dowry death if cruelty shown; NDPS Act Section 35 — if accused possessed narcotic, presumed to have knowledge; PMLA Section 24 — accused must prove proceeds of crime are not related to scheduled offence; POCSO Act Section 29 — presumption of guilt. These constitutional validity upheld as reasonable classification under Article 14.",
          keywords: [
            "Section 101",
            "burden of proof",
            "beyond reasonable doubt",
            "preponderance",
            "Section 105",
            "Section 113B",
            "reverse burden",
            "Section 103",
            "NDPS Section 35",
            "PMLA"
          ]
        },
        {
          id: "ls3q4",
          question:
            "Discuss the admissibility of electronic evidence under the Indian Evidence Act. What is the requirement under Section 65B?",
          answer:
            "Electronic evidence in India is governed by Sections 65A and 65B of the Indian Evidence Act, 1872 (inserted by IT Act 2000 amendments). Section 65A: contents of electronic records may be proved in accordance with Section 65B. Section 65B: electronic record is admissible as documentary evidence if: (1) produced by a computer used in ordinary activities, (2) computer was operating properly, (3) information was supplied to the computer in the ordinary course of activities, (4) information in the output accurately reproduces the stored data. Certificate under Section 65B(4): must be given by a responsible official identifying the device, confirming conditions are met, and describing the manner of production. In Arjun Panditrao v. Kailash Kishanrao (2020), the SC held that the certificate is mandatory for electronic evidence from secondary sources — cannot be treated as primary evidence without compliance. However, original electronic devices (like a mobile phone itself) do not require a certificate. Anvar P.V. v. P.K. Basheer (2014) overruled Navjot Sandhu and made certificate compulsory.",
          keywords: [
            "Section 65B",
            "Section 65A",
            "electronic evidence",
            "certificate",
            "Arjun Panditrao",
            "Anvar P.V.",
            "Navjot Sandhu",
            "computer output",
            "documentary evidence",
            "IT Act"
          ]
        },
        {
          id: "ls3q5",
          question:
            "What is the 'last seen theory' in circumstantial evidence cases? Explain the Panchsheel principle from Sharad Birdhichand Sarda.",
          answer:
            "Last seen theory: where an accused was last seen together with the deceased shortly before death, an inference of guilt can be drawn in the absence of a satisfactory explanation. The shorter the interval between 'last seen' and death, the stronger the inference. It cannot be the sole basis for conviction without corroboration. Panchsheel Principle (Sharad Birdhichand Sarda v. State of Maharashtra, 1984): for conviction based solely on circumstantial evidence, five conditions must be satisfied: (1) circumstances must be fully established beyond reasonable doubt; (2) all circumstances must be consistent only with the hypothesis of accused's guilt; (3) circumstances must be conclusive in nature and tendency; (4) they must exclude every possible hypothesis except the one to be proved; (5) the chain of evidence must be so complete that there is no escape from the conclusion that the accused committed the crime. Application: last seen + motive + recovery of weapon + absence of explanation together complete the chain. Accused's duty to explain under Section 106 IEA (facts within accused's special knowledge).",
          keywords: [
            "last seen theory",
            "Sharad Birdhichand Sarda",
            "Panchsheel",
            "circumstantial evidence",
            "beyond reasonable doubt",
            "hypothesis",
            "chain of circumstances",
            "Section 106",
            "motive",
            "recovery"
          ]
        }
      ]
    },
    {
      level: 4,
      topic: "Constitutional Remedies & Writs",
      icon: "🏛️",
      description: "Writs, PIL, and judicial review under the Indian Constitution.",
      questions: [
        {
          id: "ls4q1",
          question:
            "Explain the five types of writs under Articles 32 and 226 of the Indian Constitution with their scope and limitations.",
          answer:
            "Five constitutional writs: (1) Habeas Corpus — 'you may have the body'; issued to produce detained person before court; tests legality of detention; applicable even against private individuals (Kanu Sanyal v. District Magistrate); cannot be issued if alternative remedy exists under preventive detention laws. (2) Mandamus — 'we command'; issued to compel performance of public duty; lies against public authorities, corporations, inferior courts; not against President/Governor performing sovereign functions; requires legal right in petitioner and corresponding legal duty in respondent. (3) Prohibition — preventive; issued by superior court to inferior court/tribunal to stop proceedings beyond jurisdiction; operates before final order. (4) Certiorari — corrective; issued to quash final orders of inferior courts/tribunals/quasi-judicial authorities; grounds: lack of jurisdiction, error of law on face of record, violation of natural justice, fraud; must be done within reasonable time. (5) Quo Warranto — 'by what authority'; challenges claim to hold public office; ensures no usurpation of public office; can be filed by any person. Article 32 (SC): narrower — only for enforcement of FRs. Article 226 (HC): wider — for any purpose, not just FRs; HC can issue writs throughout its territorial jurisdiction. SC writs cannot be refused; HC writs are discretionary.",
          keywords: [
            "habeas corpus",
            "mandamus",
            "prohibition",
            "certiorari",
            "quo warranto",
            "Article 32",
            "Article 226",
            "jurisdiction",
            "public office",
            "Kanu Sanyal"
          ]
        },
        {
          id: "ls4q2",
          question:
            "What is Public Interest Litigation (PIL)? Discuss its evolution, procedural aspects, and misuse.",
          answer:
            "PIL (Public Interest Litigation) allows any public-spirited citizen to file a petition on behalf of those who cannot approach courts due to poverty, disability, or ignorance. Evolved in late 1970s through Justice P.N. Bhagwati and Justice V.R. Krishna Iyer — liberalised locus standi. Landmark cases: Hussainara Khatoon (1979) — undertrials' rights; S.P. Gupta v. Union of India (1981) — judges' appointments transparency; M.C. Mehta cases — environmental protection; Vishaka v. State of Rajasthan (1997) — sexual harassment guidelines; Common Cause cases — electoral reforms; People's Union for Civil Liberties — right to food. Procedural aspects: letter to SC/HC converted to petition; no court fees; pro bono assistance; court appoints amicus curiae; SC issues guidelines under Article 32. Misuse — 'Publicity Interest Litigation': courts impose heavy costs on frivolous PILs; SC in Holicow Pictures v. Prem Chandra Mishra warned against PILs filed for business rivalry, personal grudge. Guidelines: must not interfere with ongoing investigations; court must satisfy itself of public interest; judicial activism must not become judicial overreach.",
          keywords: [
            "PIL",
            "locus standi",
            "P.N. Bhagwati",
            "Hussainara Khatoon",
            "M.C. Mehta",
            "Vishaka",
            "S.P. Gupta",
            "amicus curiae",
            "epistolary jurisdiction",
            "frivolous"
          ]
        },
        {
          id: "ls4q3",
          question:
            "Explain the doctrine of Natural Justice. What are its two main rules and how have Indian courts applied them?",
          answer:
            "Natural Justice consists of fundamental fairness principles binding on all quasi-judicial, administrative, and even legislative bodies exercising civil consequences. Two main rules: (1) Audi Alteram Partem ('hear the other side') — no person shall be condemned unheard. Requirements: (a) prior notice of action proposed; (b) opportunity to present case; (c) opportunity to rebut adverse evidence; (d) decision by unbiased authority. Applied in Maneka Gandhi v. Union of India (1978) — passport impounded without hearing — SC held Article 21 requires just, fair, and reasonable procedure. (2) Nemo Judex in Causa Sua ('no man shall be judge in his own cause') — rule against bias. Types: actual bias (disqualifies automatically), apparent/presumed bias (reasonable suspicion), pecuniary bias (automatic disqualification even for slightest pecuniary interest — Dimes v. Grand Junction Canal), subject-matter bias. A.K. Kraipak v. Union of India (1970) — SC extended natural justice to administrative actions, not just quasi-judicial. Exceptions to natural justice: emergency situations, where statute expressly excludes, national security, impracticality, prior hearing would make action ineffective. Violation of natural justice renders decision void/voidable.",
          keywords: [
            "natural justice",
            "audi alteram partem",
            "nemo judex",
            "bias",
            "Maneka Gandhi",
            "A.K. Kraipak",
            "notice",
            "quasi-judicial",
            "void",
            "pecuniary bias"
          ]
        },
        {
          id: "ls4q4",
          question:
            "Discuss the right to equality under Article 14. Explain the 'reasonable classification' test and 'arbitrariness' doctrine.",
          answer:
            "Article 14 guarantees equality before law and equal protection of laws to all persons (not just citizens) — twin concepts borrowed from British and American constitutional law. The State cannot deny any person equality before law (absence of special privileges) or equal protection of laws (same law applied equally to those similarly situated). Reasonable Classification Test: classification is permissible if (1) intelligible differentia — the basis of classification is clear and understandable; (2) rational nexus — the differentia has a rational connection to the object sought to be achieved. The differentia must relate to the purpose of the law. E.V. Chinnaiah v. State of AP — sub-classification within SC/ST must be for specific object. Arbitrariness Doctrine: E.P. Royappa v. State of Tamil Nadu (1974) — 'equality is antithetic to arbitrariness; they are sworn enemies.' Justice Bhagwati held that Article 14 strikes at arbitrariness in State action — any action that is arbitrary is per se violative of Article 14. Maneka Gandhi extended this further. Vedanta v. Workmen — even executive action must be non-arbitrary. New dimension: proportionality as part of Article 14 scrutiny in fundamental rights cases.",
          keywords: [
            "Article 14",
            "reasonable classification",
            "intelligible differentia",
            "rational nexus",
            "arbitrariness",
            "E.P. Royappa",
            "equality",
            "equal protection",
            "proportionality",
            "E.V. Chinnaiah"
          ]
        },
        {
          id: "ls4q5",
          question:
            "Explain the doctrine of 'Separation of Powers' in the Indian constitutional context. How does it differ from the American model?",
          answer:
            "Separation of Powers divides government functions among Legislature (law-making), Executive (law-enforcement), and Judiciary (law-interpretation) to prevent concentration of power. India: not rigidly followed but Constitution ensures checks and balances — an 'integrated' model. Constitutional evidence of separation: Article 50 (separate judiciary from executive), Article 121/211 (restriction on discussing judges' conduct in Parliament/Legislature), Articles 105/194 (legislative privileges). Evidence against strict separation: President exercises legislative power through ordinances (Article 123), Parliament performs judicial functions (impeachment of judges, President), Delegated Legislation (executive makes rules under parliamentary authority). Ram Jawaya Kapur v. State of Punjab (1955): SC held Indian Constitution has not recognized strict separation of powers — three organs of government are not separated absolutely but are 'differentiated' with each checking the other. USA: based on Montesquieu's strict separation — each organ equal, independent, and unable to exercise the other's power (Articles I, II, III). India vs. USA: India has Parliamentary democracy (Cabinet/PM part of legislature + executive); USA has Presidential system (strict separation). Basic Structure protects judicial independence: Judges' Transfer case — executive cannot dominate judiciary through transfers.",
          keywords: [
            "separation of powers",
            "Legislature",
            "Executive",
            "Judiciary",
            "Article 50",
            "Ram Jawaya Kapur",
            "checks and balances",
            "Article 123",
            "ordinance",
            "Basic Structure"
          ]
        }
      ]
    },
    {
      level: 5,
      topic: "Family, Property & Contract Law",
      icon: "🏠",
      description: "Personal laws, property rights, and contract fundamentals.",
      questions: [
        {
          id: "ls5q1",
          question:
            "Explain the grounds of divorce available to Hindu spouses under the Hindu Marriage Act, 1955. Distinguish between 'fault theory' and 'breakdown theory'.",
          answer:
            "Hindu Marriage Act 1955, Section 13 provides grounds for divorce: (1) Adultery — voluntary sexual intercourse with person other than spouse; (2) Cruelty — mental or physical; (3) Desertion — for not less than 2 years immediately before petition; (4) Conversion to another religion; (5) Unsoundness of mind — continuous or intermittent for 3 years; (6) Virulent/incurable leprosy; (7) Venereal disease in communicable form; (8) Renunciation of world; (9) Not heard alive for 7 years (presumption of death). Section 13B: Divorce by mutual consent — parties must have lived separately for 1 year, mutually agreed; second motion after 6-18 months (can be waived per Amardeep Singh v. Harveen Kaur, 2017). Fault Theory: divorce granted only when one party is at fault — traditional approach; wife has additional grounds under Section 13(2) (bigamy, rape, sodomy). Breakdown Theory: irretrievable breakdown of marriage — even without fault, if marriage has failed, divorce can be granted. Section 13(1A) — non-resumption of cohabitation for 1 year after decree of judicial separation or restitution of conjugal rights is deemed breakdown. SC in Naveen Kohli v. Neelu Kohli recommended statutory recognition of irretrievable breakdown.",
          keywords: [
            "Section 13",
            "Section 13B",
            "desertion",
            "adultery",
            "cruelty",
            "mutual consent",
            "fault theory",
            "breakdown theory",
            "Amardeep Singh",
            "irretrievable breakdown"
          ]
        },
        {
          id: "ls5q2",
          question:
            "What is 'consideration' under the Indian Contract Act? Explain past, present, and future consideration with relevant rules.",
          answer:
            "Consideration (Section 2(d) ICA) is defined as: when, at the desire of the promisor, the promisee or any other person has done or abstained from doing, or does or abstains from doing, or promises to do or abstain from doing, something — such act, abstinence, or promise is called consideration. Three types: (1) Past Consideration — act done before promise; valid in India (unlike English law where past consideration is no consideration); Sindha Shri Ganpatsingji v. Abraham is authority. (2) Present/Executed Consideration — act done simultaneously with promise. (3) Future/Executory Consideration — promise for promise. Rules: (a) must move at the desire of promisor (not third party's desire); (b) may move from promisee or any other person (privity of consideration exception from English law); (c) need not be adequate but must have some value (Section 25 illustration); (d) must be real and not illusory; (e) must not be impossible, illegal, or forbidden by law. Exceptions where contract valid without consideration (Section 25): love and affection (written, registered, near relatives), past voluntary services, time-barred debt.",
          keywords: [
            "Section 2(d)",
            "consideration",
            "past consideration",
            "present consideration",
            "future consideration",
            "Section 25",
            "privity",
            "promisee",
            "promisor",
            "at the desire"
          ]
        },
        {
          id: "ls5q3",
          question:
            "Explain the Transfer of Property Act, 1882 — the essential requirements of a valid 'sale' of immovable property.",
          answer:
            "Transfer of Property Act 1882, Section 54 defines 'sale' as a transfer of ownership in exchange for a price paid, promised, or part-paid and part-promised. Essential requirements: (1) Transfer of ownership — absolute, not partial; (2) Consideration must be in money (price) — exchange of goods for goods is not sale; (3) Parties: seller (transferor) and buyer (transferee) — must be competent (Section 7 TPA, read with Section 11 ICA); (4) Transfer of immovable property worth ₹100 or more: must be by registered instrument (Section 17, Registration Act 1908); property below ₹100 may be transferred by delivery; (5) Attestation by 2 witnesses required. Rights of buyer (Section 55(6)): receive possession, charge on property for price paid if not transferred, title documents. Rights of seller (Section 55(4)): rent and profits until ownership passes, retain title documents of other property. Agreement to sell vs. Sale: Agreement to sell (Section 54 proviso) creates an obligation to sell — no transfer of ownership; sale is actual transfer. Suraj Lamp v. State of Haryana (2011): power of attorney sales are not valid transfers of immovable property.",
          keywords: [
            "Section 54",
            "sale",
            "immovable property",
            "ownership",
            "registered instrument",
            "Section 17",
            "attestation",
            "Section 7",
            "Section 55",
            "Suraj Lamp"
          ]
        },
        {
          id: "ls5q4",
          question:
            "Explain 'void' and 'voidable' contracts under the Indian Contract Act. Give examples of each category.",
          answer:
            "Void Contract (Section 2(j)): a contract which ceases to be enforceable by law becomes void — it has no legal effect from the moment it becomes void. However, collateral transactions may remain valid. Examples: contracts with incompetent parties (minors — Section 11; Mohori Bibee v. Dharmodas Ghose), contracts with unlawful consideration or object (Section 23), agreements in restraint of trade (Section 27), agreements in restraint of legal proceedings (Section 28), wagering agreements (Section 30), agreements of uncertain meaning (Section 29), contracts to do impossible acts (Section 56). Void ab initio: agreements that never had legal effect — minor's contracts, agreements without consideration. Voidable Contract (Section 2(i)): enforceable at the option of one party and not at the option of the other. Grounds: coercion (Section 15), undue influence (Section 16), fraud (Section 17), misrepresentation (Section 18). Voidable until set aside — remains valid until the aggrieved party exercises the right to rescind (within reasonable time). If affirmed, becomes fully binding. Key distinction: void cannot be ratified or affirmed; voidable can be affirmed by the aggrieved party.",
          keywords: [
            "void",
            "voidable",
            "Section 2(j)",
            "Section 2(i)",
            "Section 11",
            "Section 27",
            "Section 30",
            "Mohori Bibee",
            "Section 17",
            "rescind"
          ]
        },
        {
          id: "ls5q5",
          question:
            "Discuss the Hindu Succession Act, 1956 as amended in 2005. Explain the rights of daughters in coparcenary property.",
          answer:
            "Hindu Succession Act (Amendment) Act, 2005 (Section 6 as amended): a daughter of a coparcener shall by birth become a coparcener in her own right — same as a son. Prior to 2005, only sons were coparceners in Mitakshara joint family property. Key changes: (1) daughter is coparcener by birth; (2) daughter has same rights in coparcenary property as son; (3) daughter can be karta (manager) of HUF; (4) daughter has same liabilities in coparcenary property as son; (5) daughter can demand partition. Vineeta Sharma v. Rakesh Sharma (2020): SC (3-judge bench) held that daughter's right under Section 6 (as amended) is by birth and NOT dependent on whether the father coparcener was alive on or after 09.09.2005 (the amendment date) — overruling Prakash v. Phulwati. Rights apply to living daughters even if father died before 2005. Coparcenary property: ancestral property inherited from three generations above; separate property is individual property not subject to coparcenary rights. Section 8: general succession — Class I heirs (widow, sons, daughters, mother) have priority.",
          keywords: [
            "Section 6",
            "2005 amendment",
            "daughter",
            "coparcenary",
            "coparcener",
            "Vineeta Sharma",
            "Mitakshara",
            "karta",
            "partition",
            "Class I heirs"
          ]
        }
      ]
    }
  ],

  /* ============================================================
     LAWYER — ADVANCED THEORY FORMAT
     5 Levels × 5 Questions
  ============================================================ */
  lawyer: [
    {
      level: 1,
      topic: "Advanced Constitutional Law",
      icon: "⚖️",
      description: "Complex constitutional doctrines, emergency provisions, and landmark cases.",
      questions: [
        {
          id: "l1q1",
          question:
            "Critically analyze the evolution of Article 21 from A.K. Gopalan (1950) to Maneka Gandhi (1978) to K.S. Puttaswamy (2017). How has the interpretation of 'procedure established by law' transformed into substantive due process?",
          answer:
            "A.K. Gopalan v. State of Madras (1950): Narrow interpretation — SC held Articles 19, 21, 22 are mutually exclusive, each dealing with separate rights. 'Procedure established by law' means any procedure enacted by legislature — rejected American 'due process of law' standard. Personal liberty in Article 21 narrowly interpreted as only freedom from physical restraint. Maneka Gandhi v. Union of India (1978): Paradigm shift — SC overruled Gopalan's compartmentalization. Justice Bhagwati held Articles 14, 19, and 21 form a 'golden triangle' and must be read together. 'Procedure established by law' must be right, just, fair, and not arbitrary — importing substantive due process. Article 21 expanded to include: right to live with dignity (Francis Coralie), right to livelihood (Olga Tellis v. Bombay Municipal Corporation), right to speedy trial, legal aid, health, education, privacy, against solitary confinement (Sunil Batra). K.S. Puttaswamy v. Union of India (2017): 9-judge bench unanimously recognized privacy as an intrinsic fundamental right under Article 21, flowing from dignity. Overruled M.P. Sharma (1954) and Kharak Singh (1963) on this point. Three dimensions of privacy: informational, decisional, bodily integrity. Used to strike down Section 377 IPC (Navtej Singh Johar, 2018) and Triple Talaq (Shayara Bano, 2017). Article 21 is now the most expansive FR — a constitutional 'sponge' absorbing various rights.",
          keywords: [
            "A.K. Gopalan",
            "Maneka Gandhi",
            "K.S. Puttaswamy",
            "Article 21",
            "due process",
            "procedure established by law",
            "golden triangle",
            "privacy",
            "Olga Tellis",
            "Article 14",
            "Navtej Singh Johar",
            "M.P. Sharma"
          ]
        },
        {
          id: "l1q2",
          question:
            "Examine the scope of 'Presidential Rule' under Article 356. Critically analyze the S.R. Bommai judgment (1994) and its impact on Indian federalism and the Basic Structure doctrine.",
          answer:
            "Article 356 empowers the President to impose 'President's Rule' when constitutional governance fails in a state — acting on Governor's report or otherwise. Pre-Bommai history: Article 356 was misused over 90 times for political purposes; courts in State of Rajasthan v. Union of India (1977) held proclamation was largely non-justiciable. S.R. Bommai v. Union of India (1994) — Landmark 9-judge bench decision: (1) Justiciability: Presidential proclamation under Article 356 is subject to judicial review; courts can examine whether material exists to support the satisfaction of the President; (2) Floor test: the proper forum to test majority is the floor of the Assembly, not Governor's subjective satisfaction; (3) Parliamentary approval: dissolution of Assembly before Parliamentary approval (Article 356(3)) within 2 months is unconstitutional — Assembly can only be suspended, not dissolved, until Parliament approves; if proclamation not approved, Assembly is restored; (4) Federalism: held federalism is part of Basic Structure — Centre cannot arbitrarily impose President's Rule to destabilize states; (5) Governor's role: must act as a constitutional functionary, not political agent of Centre. Impact: significantly reduced misuse of Article 356 — from 90+ impositions pre-Bommai to very few post-Bommai; Uttarakhand case (2016) — HC restored dismissed government. Sarkaria Commission and Punchhi Commission recommendations incorporated.",
          keywords: [
            "Article 356",
            "S.R. Bommai",
            "President's Rule",
            "justiciable",
            "floor test",
            "federalism",
            "Basic Structure",
            "Parliamentary approval",
            "Governor",
            "Sarkaria Commission",
            "Article 356(3)"
          ]
        },
        {
          id: "l1q3",
          question:
            "Analyze the constitutional provisions relating to Emergency under Articles 352, 356, and 360. How do Emergency provisions affect Fundamental Rights and the federal structure?",
          answer:
            "Three types of Emergency: (1) National Emergency (Article 352): proclaimed by President on grounds of war, external aggression, or armed rebellion (44th Amendment changed 'internal disturbance' to 'armed rebellion'). Cabinet's written advice mandatory; approved by both Houses of Parliament by special majority (2/3 present and voting + majority of total membership) within 1 month; thereafter approved every 6 months; can be revoked by simple majority of Lok Sabha through notice of disapproval. Effect: Articles 19 FRs can be suspended (Article 358); life and liberty rights under Article 21 can be suspended only by Presidential Order under Article 359 (44th Amendment — Articles 20 and 21 cannot be suspended). Parliament can legislate on State subjects (Article 250); Centre can give directions to states. (2) State Emergency (Article 356): discussed above — Bommai case restrictions. (3) Financial Emergency (Article 360): proclaimed when financial stability of India threatened; Centre can give directions on financial matters; President can reduce salaries of government officers including judges. Effect on Federalism: Centre temporarily assumes characteristics of unitary state; state legislatures become subordinate; Concurrent List legislation by Parliament prevails. ADM Jabalpur v. Shivakant Shukla (1976) — SC held HC cannot issue habeas corpus during emergency — most criticized judgment, virtually overruled in K.S. Puttaswamy.",
          keywords: [
            "Article 352",
            "Article 356",
            "Article 360",
            "National Emergency",
            "Article 358",
            "Article 359",
            "Article 20",
            "Article 21",
            "44th Amendment",
            "ADM Jabalpur",
            "armed rebellion",
            "special majority"
          ]
        },
        {
          id: "l1q4",
          question:
            "Critically evaluate the Supreme Court's collegium system for judicial appointments. How has the NJAC judgment (2015) shaped the current position?",
          answer:
            "Evolution of judicial appointments: Three Judges cases. First Judges case (S.P. Gupta v. Union of India, 1981): primacy with Executive — President not bound by CJI's recommendation. Second Judges case (SC Advocates on Record v. Union of India, 1993): primacy shifted to judiciary — CJI's recommendation in consultation with 2 senior judges is binding; established collegium. Third Judges case (Presidential Reference, 1998): collegium expanded to CJI + 4 senior-most judges; CJI must consult collegium; consensus required. NJAC case (Supreme Court Advocates-on-Record Association v. Union of India, 2015): The 99th Constitutional Amendment (Articles 124A, 124B, 124C) established National Judicial Appointments Commission — 6 members (CJI + 2 senior SC judges + Law Minister + 2 eminent persons). SC struck down NJAC by 4:1 majority: (1) violates independence of judiciary (Basic Structure — Second Judges case); (2) giving veto to Law Minister and eminent persons undermines primacy; (3) NJAC threatens separation of powers. Current position: collegium system restored but SC acknowledged need for reforms — transparency and accountability. Criticism of collegium: opaque, no written criteria, nepotism allegations. Post-NJAC: SC directed disclosure of collegium resolutions on website; memorandum of procedure being revised.",
          keywords: [
            "collegium",
            "NJAC",
            "S.P. Gupta",
            "Second Judges case",
            "Third Judges case",
            "99th Amendment",
            "Article 124A",
            "independence of judiciary",
            "Basic Structure",
            "CJI",
            "Law Minister"
          ]
        },
        {
          id: "l1q5",
          question:
            "Discuss the constitutional position of minorities under Articles 29 and 30. What constitutes a 'minority' and how is the right to establish educational institutions protected?",
          answer:
            "Articles 29 and 30 protect cultural and educational rights of minorities. Article 29: Any section of citizens (not just minorities) having a distinct language, script, or culture shall have the right to conserve the same; no citizen can be denied admission to State-aided educational institutions on grounds of religion, race, caste, or language. Article 30: All religious and linguistic minorities have the right to establish and administer educational institutions of their choice — cannot be discriminated in grant of aid. Who is a minority: determined with reference to the state — TMA Pai Foundation v. State of Karnataka (2002) held minority must be determined state-wise. Difference between religious and linguistic minorities. Rights under Article 30: (1) right to establish institutions; (2) right to administer — includes appointment of teachers, admission of students, management; (3) right to receive aid without discrimination. Limitations: State can regulate (not stifle) management in interest of educational standards; St. Stephen's College v. University of Delhi — cannot be denied affiliation on ground of minority character. The right under Article 30 is subject to reasonable regulatory control. PA Inamdar v. State of Maharashtra (2005) — minority unaided institutions can have full autonomy in admissions (no OBC reservations in professional minority institutions). Pramati Educational and Cultural Trust (2014) — Right to Education Act not applicable to minority institutions.",
          keywords: [
            "Article 29",
            "Article 30",
            "minority",
            "TMA Pai",
            "linguistic minority",
            "religious minority",
            "administer",
            "PA Inamdar",
            "St. Stephen's",
            "Pramati",
            "Right to Education"
          ]
        }
      ]
    },
    {
      level: 2,
      topic: "Corporate & Commercial Law",
      icon: "🏢",
      description: "Company law, insolvency, securities regulation, and commercial contracts.",
      questions: [
        {
          id: "l2q1",
          question:
            "Analyze the concept of 'lifting the corporate veil' under Indian company law. Discuss statutory and judicial bases with relevant case law under the Companies Act 2013.",
          answer:
            "Salomon v. Salomon (1897): established separate legal personality — company is distinct from its shareholders; shareholders not liable for company's debts. Corporate veil protects shareholders. Lifting/piercing the veil: courts disregard separate personality and hold shareholders/directors personally liable. Statutory lifting under Companies Act 2013: Section 7(7) — fraudulent incorporation; Section 34 — misstatement in prospectus (joint and several liability of directors); Section 447 — punishment for fraud (wide definition — actus reus + mens rea + deception); Section 339 — fraudulent conduct during winding up (misfeasance proceedings); Section 248/249 — striking off; Section 2(87) — subsidiary definition; Section 188 — related party transactions. Judicial grounds for lifting: (1) Fraud/sham — Jones v. Lipman; (2) Agency — where company acts as agent of shareholders; (3) Enemy character — Daimler Co. v. Continental Tyre (wartime); (4) Economic unit/Single enterprise — DHN Food Distributors (group of companies as single entity — limited application in India); (5) Evasion of statutory obligation — Workmen of Associated Rubber Industry. Indian SC conservative: Life Insurance Corporation v. Escorts Ltd. — courts reluctant to lift veil in ordinary cases; exceptions must be strictly proven. NCLT under Section 242 (oppression and mismanagement) can pierce veil to give relief.",
          keywords: [
            "corporate veil",
            "Salomon v. Salomon",
            "Section 447",
            "Section 339",
            "fraud",
            "agency",
            "DHN Food",
            "NCLT",
            "Companies Act 2013",
            "Section 242",
            "Escorts"
          ]
        },
        {
          id: "l2q2",
          question:
            "Discuss the Corporate Insolvency Resolution Process (CIRP) under the Insolvency and Bankruptcy Code, 2016. Analyze key judicial developments that have shaped the CIRP framework.",
          answer:
            "IBC 2016 objectives: time-bound resolution, maximization of value of assets, promotion of entrepreneurship, availability of credit, balance of interests. Adjudicating Authority: NCLT (companies/LLPs), NCLAT (appellate). CIRP trigger thresholds: minimum default of ₹1 crore — Financial Creditor (Section 7: debt + default; CoC has 14 days to constitute); Operational Creditor (Section 9: demand notice + 10-day waiting; excludes in-dispute debts); Corporate Debtor itself (Section 10). Moratorium (Section 14): automatic stay on all legal proceedings, recovery actions, transfer of assets during CIRP. IRP → RP: Interim Resolution Professional manages affairs during CIRP; CoC (financial creditors with 51% for routine, 66% for major decisions) approves Resolution Plan. 330-day outer timeline (2019 amendment). Key cases: Swiss Ribbons v. Union of India (2019) — IBC constitutional, distinction between FCs and OCs upheld; Essar Steel (2019) — operational creditors cannot be paid less than liquidation value if FCs are paid more; CoC's commercial wisdom generally upheld; ArcelorMittal v. Satish Kumar Gupta (2019) — Section 29A (eligibility) strictly interpreted, promoters who caused NPA cannot bid; Vidarbha Industries Power v. ACRE (2022) — SC held NCLT has discretion to admit Section 7 application, not mandatory; Section 32A — resolution applicant gets immunity from pre-CIRP offences (upheld in Manish Kumar v. Union of India, 2021).",
          keywords: [
            "IBC 2016",
            "CIRP",
            "NCLT",
            "Section 7",
            "Section 9",
            "moratorium",
            "Section 14",
            "Committee of Creditors",
            "Essar Steel",
            "Swiss Ribbons",
            "ArcelorMittal",
            "Section 29A",
            "Section 32A",
            "330 days"
          ]
        },
        {
          id: "l2q3",
          question:
            "Critically analyze the law of insider trading under SEBI (Prohibition of Insider Trading) Regulations, 2015. Discuss recent enforcement actions and judicial developments.",
          answer:
            "SEBI (PIT) Regulations 2015 (as amended 2018, 2019, 2022): prohibit trading on UPSI (Unpublished Price Sensitive Information) — information that is not generally available and which, if published, is likely to materially affect the price of securities. 'Insider': connected person OR person in possession of UPSI. 'Connected person': officer of company, deemed connected persons (auditors, bankers, lawyers), immediate relatives. Two-pronged prohibition: (1) Communication of UPSI to any person; (2) Trading while in possession of UPSI. Trading window restrictions: companies must maintain structured digital database of persons who share UPSI. Legitimate purpose: UPSI can be shared for legitimate purposes (due diligence in M&A with NDA); trading plan — pre-approved plan filed with stock exchange at least 6 months in advance. Penalties: disgorgement of profits + up to 3x profits or ₹25 crores (whichever higher) + imprisonment up to 10 years + SEBI can debar from market. Key cases: SEBI v. Rakesh Agarwal (2006) — SAT held information shared with acquirer for legitimate M&A purpose not insider trading; SEBI v. Kishore R. Ajmera (2016) — SC held SEBI need not prove insider was in possession of UPSI with certainty; preponderance of probability standard; SEBI v. Abhijit Rajan (2022) — circumstantial evidence of phone calls sufficient. Algorithmic trading and surveillance enhanced post NSE co-location scam.",
          keywords: [
            "UPSI",
            "SEBI 2015",
            "connected person",
            "trading window",
            "disgorgement",
            "Rakesh Agarwal",
            "Kishore Ajmera",
            "structured digital database",
            "trading plan",
            "NDTV case",
            "preponderance"
          ]
        },
        {
          id: "l2q4",
          question:
            "Analyze the law of arbitrability under the Arbitration and Conciliation Act, 1996. Discuss the Vidya Drolia case and the current position on what disputes can be referred to arbitration.",
          answer:
            "Arbitrability — whether a dispute is capable of settlement by arbitration. Theoretical basis: some disputes are inarbitrable by nature (rights in rem — binding on the world) while others are arbitrable (rights in personam — between parties). Section 34(2)(b) and Section 48(2) ICA 1996: award can be set aside if subject matter is incapable of settlement by arbitration under Indian law. Booz Allen and Hamilton v. SBI Home Finance (2011): distinguished in rem and in personam rights — rights in rem (patents, copyrights, trademarks, insolvency, matrimonial disputes, probate) are generally non-arbitrable. Vidya Drolia v. Durga Trading Corporation (2020 — 3-judge bench): laid down the four-fold test of non-arbitrability: (1) rights and duties of the State or sovereign; (2) inalienable sovereign functions of the State; (3) actions in rem; (4) disputes expressly excluded by statute. Also held: landlord-tenant disputes under Transfer of Property Act ARE arbitrable (overruling Himangni Enterprises, Natraj Studios); disputes under Rent Control Acts NOT arbitrable if statute confers exclusive jurisdiction on statutory authority. Section 11 — prima facie review: court at stage of appointment considers only existence of arbitration agreement (not detailed merits) — Duro Felguera. Olympus Superstructures — court cannot interfere with fraud allegations if they relate to internal disputes. Section 8 — mandatory referral to arbitration if valid agreement.",
          keywords: [
            "arbitrability",
            "Vidya Drolia",
            "Booz Allen",
            "in rem",
            "in personam",
            "Section 8",
            "Section 34",
            "Section 11",
            "landlord tenant",
            "four-fold test",
            "Himangni"
          ]
        },
        {
          id: "l2q5",
          question:
            "Discuss the concept of 'force majeure' and 'frustration of contract' under the Indian Contract Act. How have Indian courts applied these doctrines in post-COVID disputes?",
          answer:
            "Force Majeure: contractual clause excusing performance on occurrence of supervening extraordinary events beyond parties' control. Indian Contract Act — two relevant provisions: Section 32 (contingent contracts — conditional obligations) and Section 56 (frustration — agreement to do impossible act is void; contract frustrated by subsequent impossibility). Section 56 applies even without force majeure clause. Satyabrata Ghose v. Mugneeram Bangur (1954): SC held 'impossible' in Section 56 does not mean literally impossible — includes commercially impracticable from standpoint of reasonable man, or fundamentally different from what was contracted for. Broader than English doctrine (Taylor v. Caldwell). Energy Watchdog v. CERC (2017): SC held Section 56 applies to executory contracts; sharp rise in coal prices not force majeure as it was a foreseeable commercial risk. COVID-19 jurisprudence: Standard Retail Pvt. Ltd. v. G.S. Global Corp (Bombay HC, 2020) — COVID-19 lockdown not force majeure for obligation to pay money — money obligations not frustrated (English rule: money cannot be frustrated — Paradine v. Jane). DLF Home Developers v. Capital Greens Flat Buyers Association (2021) — SC upheld builder's force majeure claim for construction delays during COVID. Important distinction: hardship ≠ frustration — mere economic hardship or increase in cost does not frustrate; purpose must be fundamentally defeated. MAC (Material Adverse Change) clauses in M&A — pandemic as MAC event remains fact-specific inquiry.",
          keywords: [
            "Section 56",
            "Section 32",
            "force majeure",
            "frustration",
            "Satyabrata Ghose",
            "Energy Watchdog",
            "Standard Retail",
            "COVID-19",
            "money obligation",
            "MAC clause",
            "Taylor v. Caldwell",
            "Section 65"
          ]
        }
      ]
    },
    {
      level: 3,
      topic: "Criminal Procedure & Evidence (Advanced)",
      icon: "🔍",
      description: "Advanced criminal law, bail jurisprudence, and evidence rules.",
      questions: [
        {
          id: "l3q1",
          question:
            "Critically analyze bail jurisprudence in India post-Satender Kumar Antil (2022). How has the Supreme Court sought to address the problem of undertrial prisoners?",
          answer:
            "Bail jurisprudence context: India has approximately 76% undertrial prisoners in jails — a constitutional crisis. Satender Kumar Antil v. CBI (2022): SC issued comprehensive guidelines to reduce overcrowding. Classification: Category A (offences punishable up to 7 years) — bail may be given after 2 months if charge sheet not filed; Category B (7 years to life/death) — bail after 3 months; Category C (special acts — NDPS, PMLA, UAPA, POCSO) — bail as per special act provisions. Key directions: (1) Police/investigating agencies should not make unnecessary arrests; (2) Bail applications must be decided within 2 weeks (regular) or 1 week (anticipatory); (3) Section 436A CrPC — undertrial who has served half maximum sentence entitled to bail (mandatory); (4) Bail conditions must not be excessive — must be able to be complied with; (5) Courts must satisfy themselves before denying bail — 'bail is the rule, jail is the exception.' In Hussainara Khatoon, SC held right to speedy trial part of Article 21 — undertrial detention beyond reasonable period violates FR. UAPA bail: Section 43D(5) — prima facie case test; Zahoor Ahmad Shah Watali — once Special Court satisfied, high threshold. P. Chidambaram v. CBI — economic offences have serious ramifications on bail consideration.",
          keywords: [
            "Satender Kumar Antil",
            "bail",
            "undertrial",
            "Section 436A",
            "Article 21",
            "Hussainara Khatoon",
            "UAPA",
            "NDPS",
            "PMLA",
            "bail is the rule",
            "Section 43D"
          ]
        },
        {
          id: "l3q2",
          question:
            "Discuss the Prevention of Money Laundering Act (PMLA) — its key provisions, the offense of money laundering, and judicial interpretations on arrest, bail, and the burden of proof.",
          answer:
            "Prevention of Money Laundering Act, 2002 (as amended 2019): criminalizes 'money laundering' — process or activity connected with proceeds of crime including concealment, possession, acquisition, use, projection as untainted property. 'Proceeds of crime' (Section 2(u)): property derived or obtained as a result of criminal activity related to a scheduled offence. Key features: (1) Attachment and confiscation of property — Section 5 (provisional attachment), Section 8 (adjudicating authority); (2) Enforcement Directorate (ED) is the investigating authority; (3) Special Court (PMLA Court) for trial; (4) PMLA offence is a 'standalone' offence — even if predicate offence ends, PMLA proceeds. Section 24 (reverse burden): accused must prove property is not proceeds of crime — preponderance standard; held constitutional in Vijay Madanlal Choudhary v. Union of India (2022 — SC upheld PMLA provisions). Bail (Section 45): twin conditions for bail — court must be satisfied that (a) there are reasonable grounds to believe accused is not guilty; (b) accused is not likely to commit any offence while on bail — very high threshold; applies to all offences under PMLA. ED arrest without FIR — SC in Vijay Madanlal upheld — PMLA is sui generis. Criticism: Section 50 — ED has power to summon and statements are admissible — different from CrPC (statements to police under Section 161 not admissible). Triple test for bail in PMLA: flight risk, tamper with evidence, repeat offence.",
          keywords: [
            "PMLA",
            "money laundering",
            "proceeds of crime",
            "Section 45",
            "Section 24",
            "Vijay Madanlal",
            "Enforcement Directorate",
            "Section 5",
            "reverse burden",
            "Section 50",
            "twin conditions"
          ]
        },
        {
          id: "l3q3",
          question:
            "Analyze the law relating to 'dying declaration' under Section 32(1) of the Indian Evidence Act. When can a conviction rest solely on a dying declaration?",
          answer:
            "Dying declaration (Section 32(1) IEA): statement made by a person as to the cause of his death, or as to any circumstances of the transaction resulting in his death, is relevant regardless of whether the person expected to die at the time of making the statement. Exception to hearsay rule based on 'nemo moriturus praesumitur mentiri' (no one at the point of death is presumed to lie). Requirements for validity: (1) declarant must have died — otherwise statement falls under Section 17 (admission) or Section 157 (prior statement); (2) statement must relate to cause of death or circumstances of transaction resulting in death; (3) the cause of declarant's death must be in question; (4) declarant must be competent to testify at the time of making statement. Fitness: medical certificate of fitness preferred but not mandatory (Paras Yadav v. State of Bihar). Evidentiary value: dying declaration of a single witness can form sole basis for conviction if it is voluntary, truthful, consistent, and not the result of tutoring (Paniben v. State of Gujarat; Laxman v. State of Maharashtra — 2002). Multiple dying declarations: if consistent, reliable; if contradictory, court must find which one to rely on. Drawbacks: cannot be cross-examined; possibility of tutoring. Thumb impression vs. signature — both valid if person conscious. Dying declaration recorded by police officer admissible (Munnu Raja v. State of MP) but preferred to be before Executive Magistrate or doctor present.",
          keywords: [
            "Section 32(1)",
            "dying declaration",
            "Section 17",
            "sole basis",
            "fitness",
            "Laxman v. State of Maharashtra",
            "Paniben",
            "tutoring",
            "nemo moriturus",
            "Magistrate",
            "hearsay"
          ]
        },
        {
          id: "l3q4",
          question:
            "Discuss Section 498A IPC (cruelty by husband/relatives) and the Dowry Prohibition Act, 1961. Analyze the misuse controversy and the Supreme Court's guidelines.",
          answer:
            "Section 498A IPC: husband or relatives of husband subjecting a woman to cruelty — punishable with up to 3 years + fine. 'Cruelty' defined: (a) wilful conduct likely to cause grave injury or danger to life, limb, or health (physical or mental); (b) harassment with view to coercing her or relatives to meet unlawful demands for property or dowry. Non-compoundable, cognizable, non-bailable offence. Dowry Prohibition Act 1961: Section 2 defines dowry as property given as consideration for marriage; Section 3 makes giving/taking dowry punishable (5 years + ₹15,000 or value of dowry); Section 4 penalises demanding dowry; Section 6 — dowry to be for benefit of wife. Section 304B IPC — Dowry Death: death within 7 years of marriage under suspicious circumstances after dowry harassment — minimum 7 years to life imprisonment. Misuse controversy: Arnesh Kumar v. State of Bihar (2014): SC issued directions — police cannot arrest in Section 498A cases automatically; must satisfy conditions in Section 41; Magistrate must apply mind before authorising detention. Social Action Forum v. Union of India (2018): SC modified Arnesh Kumar — Family Welfare Committees proposed — but SC later clarified FWC not mandatory; Section 498A remains important tool. Current position: police must follow Section 41 checklist; but FWC not mandatory pre-arrest step. Challenge: balance between protecting women and preventing misuse.",
          keywords: [
            "Section 498A",
            "cruelty",
            "Section 304B",
            "dowry death",
            "Dowry Prohibition Act",
            "Arnesh Kumar",
            "Section 41",
            "Social Action Forum",
            "non-bailable",
            "7 years",
            "Family Welfare Committee"
          ]
        },
        {
          id: "l3q5",
          question:
            "Analyze the Unlawful Activities (Prevention) Act (UAPA) 1967 — its key provisions, standard for bail, and judicial scrutiny of its application by constitutional courts.",
          answer:
            "UAPA 1967 (as amended 2019): India's primary anti-terrorism and counter-insurgency legislation. Designates 'unlawful organisations' (Section 3) and 'terrorist organisations' (Section 35, Schedule). 2019 Amendment: for the first time empowers government to designate individuals as 'terrorists' (Section 35) without judicial oversight. Key provisions: Section 15 — terrorist act (wide definition); Section 16 — punishment (death/life for killing); Section 17 — raising funds for terrorist act; Section 18 — conspiracy; Section 10 — membership of unlawful association (5 years). Investigation: NIA (National Investigation Agency) Act 2008 — NIA has nationwide jurisdiction. Section 43D(5): stringent bail standard — court shall not grant bail if it is of prima facie opinion that the accusation is true; 'chargesheet or document' produced by prosecution sufficient. Zahoor Ahmad Shah Watali v. State (2019): SC held court at bail stage shall not embark on detailed examination of evidence — if prosecution's case primafacie exists (however tenuous), bail must be denied. Criticism: courts acting as rubber stamps; accused languish in custody for years. Union of India v. K.A. Najeeb (2021): SC held despite Section 43D(5), Article 21 (speedy trial) can override stringent conditions — bail can be granted if trial unlikely to conclude soon. Bhima Regima case: designation of individuals as terrorists challenged in SC as lacking judicial oversight — Article 19 and 21 concerns.",
          keywords: [
            "UAPA",
            "Section 43D(5)",
            "Section 15",
            "Zahoor Shah Watali",
            "NIA",
            "prima facie",
            "Section 35",
            "individual terrorist",
            "K.A. Najeeb",
            "Article 21",
            "bail"
          ]
        }
      ]
    },
    {
      level: 4,
      topic: "International Law & Human Rights",
      icon: "🌐",
      description: "International legal principles, human rights law, and India's treaty obligations.",
      questions: [
        {
          id: "l4q1",
          question:
            "Explain the sources of international law under Article 38(1) of the ICJ Statute. How does customary international law become binding on states, including non-consenting states?",
          answer:
            "Article 38(1) of the ICJ Statute lists four sources of international law: (1) International Conventions (Treaties): express rules consented to by states — binding on parties; multilateral (universal — UN Charter) and bilateral; Vienna Convention on Law of Treaties 1969 governs treaty obligations; pacta sunt servanda — treaties must be observed in good faith. (2) International Custom: evidence of general practice accepted as law — two elements: (a) State practice — widespread, consistent, general practice over time; (b) Opinio juris — belief that the practice is legally obligatory (not just courteous). Custom is binding on all states including non-parties EXCEPT 'persistent objectors' — states that consistently objected during formation are not bound (Angola case). (3) General Principles of Law recognized by civilized nations: principles common to major legal systems — good faith, res judicata, estoppel, equity; subsidiary source. (4) Judicial decisions and writings of highly qualified publicists: 'subsidiary means for determination' — ICJ, PCIJ, arbitral awards are persuasive not binding (stare decisis not applicable in international law — Article 59 ICJ Statute). Jus cogens (peremptory norms): highest hierarchy — non-derogable norms from which no derogation permitted (prohibition on genocide, slavery, torture); override treaty obligations; Vienna Convention Article 53. Erga omnes obligations: owed to international community as whole — any state can invoke.",
          keywords: [
            "Article 38",
            "ICJ Statute",
            "custom",
            "opinio juris",
            "state practice",
            "treaty",
            "jus cogens",
            "erga omnes",
            "persistent objector",
            "Vienna Convention",
            "pacta sunt servanda"
          ]
        },
        {
          id: "l4q2",
          question:
            "Analyze India's obligations under international human rights law. How do international treaties influence domestic law and judicial interpretation in India?",
          answer:
            "India is party to major international human rights instruments: ICCPR (1976), ICESCR (1976), CEDAW (1993), CAT (ratified with reservations), CRC (1992), CERD (1968). Monist vs. Dualist systems: India follows dualism — international law does not automatically become domestic law; requires Parliamentary legislation (Article 253). However, SC has evolved a hybrid approach. Judicial incorporation of international law: (1) Article 51(c): State shall endeavour to foster respect for international law — DPSP enabling interpretive aid; (2) Article 253: Parliament may legislate to implement international treaties; (3) Nilabati Behera v. State of Orissa — SC recognized international human rights norms to award compensation; (4) PUCL v. Union of India — UN Declaration on Human Rights used interpretively; (5) Vishaka v. State of Rajasthan (1997) — landmark: SC directly applied CEDAW provisions to lay down sexual harassment guidelines in absence of legislation — international treaty provisions directly enforceable when no domestic law exists; (6) National Legal Services Authority v. Union of India (2014) — SC applied Yogyakarta Principles to recognize transgender rights. India's reservations: Article 9 ICCPR (arbitrary arrest) — India reserved right to derogate; Article 1 (self-determination) not accepted. Human rights treaty bodies: UNHRC, CESCR, CEDAW Committee, CAT — periodic reviews; India must submit reports. Universal Periodic Review (UPR) — India reviewed every 4.5 years.",
          keywords: [
            "ICCPR",
            "ICESCR",
            "CEDAW",
            "Article 51(c)",
            "Article 253",
            "Vishaka",
            "dualism",
            "Nilabati Behera",
            "Yogyakarta",
            "NALSA",
            "UPR"
          ]
        },
        {
          id: "l4q3",
          question:
            "Discuss the principle of 'non-refoulement' under refugee law. Is India bound by this principle despite not being a party to the 1951 Refugee Convention?",
          answer:
            "Non-refoulement: the principle that no state shall return (refouler) a refugee or asylum seeker to a territory where their life or freedom would be threatened on account of race, religion, nationality, political opinion, or membership of particular social group. Primary source: Article 33, 1951 Refugee Convention (Geneva Convention Relating to Status of Refugees) and 1967 Protocol. India is NOT a party to the 1951 Convention or its 1967 Protocol. India also has no domestic refugee law — no specific legislation protecting refugees. India's position: handled on ad hoc basis; Home Ministry issues Long-Term Visas to some refugee groups; UNHCR operates in India with Government's permission. Is India bound despite non-ratification? Arguments that non-refoulement is customary international law: widespread state practice, opinio juris — even non-parties respect it; ExCom conclusions; General Assembly resolutions. Opposing view: India consistently objects to non-refoulement as customary norm — persistent objector doctrine. Indian courts: Mohammad Salimullah v. Union of India (2021) — SC declined to interfere with deportation of Rohingya Muslims; held non-refoulement is not enforceable in India through Article 21 against Rohingya who are illegal migrants. National Human Rights Commission has limited jurisdiction over refugee cases. Contrast: Article 3 UNCAT (Convention against Torture) — India is party — absolute prohibition on refoulement to torture risk.",
          keywords: [
            "non-refoulement",
            "1951 Convention",
            "refugee",
            "UNHCR",
            "persistent objector",
            "customary international law",
            "Mohammad Salimullah",
            "Rohingya",
            "Article 33",
            "UNCAT",
            "Article 21"
          ]
        },
        {
          id: "l4q4",
          question:
            "Analyze the jurisdiction and functioning of the International Criminal Court (ICC). Discuss the principle of complementarity and India's position on the Rome Statute.",
          answer:
            "International Criminal Court established by Rome Statute (1998, entered into force 2002): permanent international court with jurisdiction over the most serious crimes of international concern. Subject matter jurisdiction: (1) Genocide (Article 6 Rome Statute) — acts committed with intent to destroy national, ethnic, racial, or religious group in whole or part; (2) Crimes against humanity (Article 7) — widespread or systematic attack against civilian population; (3) War crimes (Article 8) — grave breaches of Geneva Conventions; (4) Crime of aggression (Article 8bis — added 2010, in force 2018) — planning/executing acts of aggression by state leader. Personal jurisdiction: individuals only (not states). Temporal: crimes after 1 July 2002. Territorial/personal jurisdiction: crimes on territory of member states or by nationals of member states; UNSC referral extends to non-members; accepted declaration by Article 12(3). Principle of Complementarity (Article 17): ICC jurisdiction is complementary to national courts — ICC intervenes only when national courts are 'unable or unwilling' to genuinely prosecute. Admissibility: case inadmissible if being investigated/prosecuted nationally unless state is shielding perpetrator. India's position: India is NOT a party to Rome Statute — objections: (1) ICC jurisdiction over 'crime of aggression' perceived as limiting UNSC prerogatives; (2) P5 veto in UNSC referrals gives great powers immunity; (3) concerns about jurisdiction over nationals. Other non-parties: USA, China, Russia, Israel, Pakistan.",
          keywords: [
            "ICC",
            "Rome Statute",
            "complementarity",
            "Article 17",
            "genocide",
            "crimes against humanity",
            "war crimes",
            "crime of aggression",
            "UNSC referral",
            "Article 12(3)",
            "India"
          ]
        },
        {
          id: "l4q5",
          question:
            "Discuss the World Trade Organization (WTO) dispute settlement mechanism. Analyze India's experience as a respondent and complainant in key WTO disputes.",
          answer:
            "WTO Dispute Settlement Understanding (DSU): the 'jewel in the crown' of the WTO — binding, rules-based, two-tier mechanism. Process: (1) Consultations (Article 4 DSU): 60 days; (2) Panel proceedings (Articles 6–16): panel of 3 experts; legal and factual examination; report within 6 months; (3) Appellate Body (AB): 7 members (currently paralysed — 0 members since 2020 due to US blocking new appointments); appeal on legal issues within 60-90 days; (4) Implementation and retaliation: DSB authorizes suspension of concessions (countermeasures) if ruling not implemented within reasonable period (15 months). Multi-Party Interim Appeal Arrangement (MPIA): substitute for AB for willing parties — India joined. India as Respondent: EC — Bed Linen (anti-dumping); US-India Solar Cells (local content requirement in Jawaharlal Nehru National Solar Mission held WTO incompatible — Article III GATT national treatment); India-Agricultural Subsidies cases (MSP for food grains — peace clause protection). India as Complainant: India-US Poultry case; US — Foreign Sales Corporations (India joined other complainants); India v. EU on IT Products tariffs. India's key positions: food security exemption (Article 6.3 Agreement on Agriculture), special and differential treatment for developing countries, TRIPS flexibilities for public health (Doha Declaration). India's use of safeguard measures challenged by trade partners.",
          keywords: [
            "WTO",
            "DSU",
            "Appellate Body",
            "MPIA",
            "panel",
            "Article III GATT",
            "solar cells",
            "TRIPS",
            "Doha Declaration",
            "peace clause",
            "DSB"
          ]
        }
      ]
    },
    {
      level: 5,
      topic: "Judicial Ethics & Professional Conduct",
      icon: "🎓",
      description: "Bar Council rules, legal ethics, judicial conduct, and professional responsibility.",
      questions: [
        {
          id: "l5q1",
          question:
            "Discuss the duties and rights of an advocate under the Advocates Act, 1961 and Bar Council of India Rules. What constitutes professional misconduct?",
          answer:
            "Advocates Act 1961: the primary legislation governing legal profession in India. Bar Council of India (BCI): statutory body under Section 4; makes rules for professional conduct and etiquette (Part VI, BCI Rules). Duties of an advocate: (1) to the court — not to suppress material facts, not to engage in sharp practice, maintain dignified conduct; (2) to the client — undivided loyalty, not to appear for opposing party, confidentiality, diligence, disclose conflict of interest; (3) to opponent — not to communicate directly with opponent who has counsel, not to use improper means; (4) to the profession — not to advertise, not to tout, not to accept fees without rendering services. Professional Misconduct (Section 35 Advocates Act): any conduct unbecoming of an advocate — broad definition. Examples: touting (procuring briefs through agents), contempt of court, misappropriation of client funds, appearing for both parties, filing false affidavits, threatening witnesses. Punishment: censure, suspension, removal from roll. Disciplinary proceedings: State Bar Council → BCI Disciplinary Committee → SC (appeal under Section 38). Advocates cannot be summarily punished for contempt during court proceedings under Section 34. Right of advocate: right of audience before all courts, right to be heard before being punished, right to reasonable fee, lien over client's papers for fee. In-house advocates: Satish Kumar Sharma v. Bar Council of HP — in-house counsel not 'practising advocates' for purpose of BCI Rules.",
          keywords: [
            "Advocates Act 1961",
            "Bar Council of India",
            "professional misconduct",
            "Section 35",
            "duties to court",
            "client confidentiality",
            "touting",
            "Section 38",
            "contempt",
            "conflict of interest",
            "in-house counsel"
          ]
        },
        {
          id: "l5q2",
          question:
            "Analyze the Contempt of Courts Act, 1971. Distinguish between civil and criminal contempt. Discuss the defences available and the recent controversy around Article 129.",
          answer:
            "Contempt of Courts Act 1971 (read with Articles 129 and 215 of Constitution): Civil Contempt (Section 2(b)): wilful disobedience of judgment, decree, order, or wilful breach of undertaking given to court. Criminal Contempt (Section 2(c)): publication or act that scandalizes or tends to scandalize the court, or prejudices or interferes with judicial proceedings, or obstructs administration of justice. Mens rea: civil contempt requires 'wilful' disobedience — must be deliberate (not accidental); criminal contempt traditionally didn't require mens rea but recent cases suggest intent relevant for punishment. Defences (Section 13): innocent publication (no reason to believe proceedings sub judice); fair and accurate report of judicial proceedings; fair comment on the merits of a final decision — bona fide criticism of judgment is allowed; truth as defence (2006 amendment) if in public interest. Procedure: SC has inherent power under Article 129; HC under Article 215; Contempt of Courts Act for HCs; suo motu or on application. Punishment: simple imprisonment up to 6 months or fine up to ₹2,000 or both; can be waived upon apology. Controversy: Prashant Bhushan contempt case (2020) — SC convicted Bhushan for tweets criticizing CJI and SC — raised concerns about chilling effect on free speech; R.K. Anand v. Registrar — advocate's conduct in public domain. Balance: SC's contempt jurisdiction must be exercised sparingly — not to silence legitimate criticism.",
          keywords: [
            "civil contempt",
            "criminal contempt",
            "Section 2(b)",
            "Section 2(c)",
            "Section 13",
            "Article 129",
            "Article 215",
            "Prashant Bhushan",
            "truth as defence",
            "scandalizes",
            "wilful"
          ]
        },
        {
          id: "l5q3",
          question:
            "Discuss the concept of 'judicial accountability' in India. How are judges of the Supreme Court and High Courts removed, and what mechanisms exist to address judicial corruption?",
          answer:
            "Judicial accountability vs. judicial independence: fundamental tension — judiciary must be independent to decide fearlessly, yet accountable to public. Removal of SC/HC judges: Articles 124(4), 217(1)(b) — only by way of impeachment — address by each House of Parliament in same session by special majority (majority of total membership + 2/3 majority of members present and voting) on grounds of proved misbehaviour or incapacity. Only one impeachment attempt succeeded partially — Justice V. Ramaswami (1993) — failed to get requisite majority in Lok Sabha. Judges Inquiry Act 1968: National Judges Inquiry Committee investigates charges before Parliamentary address. In-house procedure: 1999 Resolution — Chief Justice of India can investigate complaints against judges; but no statutory basis, no punishment powers — merely transfers. Problems: absence of code of conduct with enforcement mechanism; no independent body to receive/investigate complaints. Proposals: (1) National Judicial Oversight Committee (NJOC) — not enacted; (2) Judicial Standards and Accountability Bill 2010 — lapsed; (3) Full Court declarations of assets — introduced voluntarily by SC but not all judges comply publicly. Whistleblowers' Protection Act — does not cover court officials fully. RTI Act — SC held in CPIO v. Subhash Chandra Agarwal (2019) — CJI's office is a public authority under RTI; information about judges' assets may be disclosed if public interest outweighs privacy.",
          keywords: [
            "Article 124(4)",
            "impeachment",
            "Justice Ramaswami",
            "Judges Inquiry Act",
            "in-house procedure",
            "NJOC",
            "RTI",
            "Subhash Chandra Agarwal",
            "judicial independence",
            "special majority",
            "misbehaviour"
          ]
        },
        {
          id: "l5q4",
          question:
            "Analyze the Alternative Dispute Resolution (ADR) framework in India — Lok Adalats, Mediation, and Arbitration. What is the impact of the Mediation Act, 2023?",
          answer:
            "ADR in India — multiple mechanisms: (1) Lok Adalats (Chapter VI, Legal Services Authorities Act 1987): settlements between parties — award has decree status and is final and binding, no appeal, no court fee. Permanent Lok Adalats (Section 22B) for public utility services — can decide on merits if no settlement, but only for utilities (railways, postal, insurance, hospitals). National Lok Adalat: organised periodically — lakhs of cases settled. (2) Mediation/Conciliation: until 2023, governed by Part III of Arbitration Act (Sections 61–81 — conciliation) and inherent court powers under Order XXXII-A CPC; 2005 CPC Amendment — Section 89 mandated reference to ADR. Mediation Act 2023: first standalone mediation legislation. Key features: (a) defines 'mediation' and 'mediator'; (b) provides for pre-litigation mediation (mandatory in commercial disputes above threshold); (c) mediated settlement agreement has enforceability of arbitral award or decree; (d) challenge to settlement agreement within 90 days on limited grounds (fraud, corruption, impersonation); (e) Mediation Council of India established for registration and regulation of mediators; (f) online mediation recognized. (3) Arbitration: covered by Arbitration and Conciliation Act 1996 (discussed separately). Institutional arbitration: MCIA, DIAC, Mumbai Centre for International Arbitration. Section 89 CPC — court may refer parties to ADR after framing issues. Impact: Mediation Act 2023 is transformative — expected to reduce court pendency; mandatory pre-litigation mediation in commercial disputes is a paradigm shift.",
          keywords: [
            "Lok Adalat",
            "Legal Services Authorities Act",
            "Mediation Act 2023",
            "Section 89 CPC",
            "Mediation Council",
            "pre-litigation mediation",
            "settlement agreement",
            "conciliation",
            "Permanent Lok Adalat",
            "Section 22B",
            "ADR"
          ]
        },
        {
          id: "l5q5",
          question:
            "Critically evaluate the impact of technology on the Indian legal system — e-courts, virtual hearings, AI in judiciary, and the Bharatiya Nyaya Sanhita 2023.",
          answer:
            "Technology transformation of Indian judiciary: Phase III of e-Courts project (2023–2026): comprehensive digitisation — National Judicial Data Grid (NJDG) provides real-time data on case pendency; eCourt Services app; Suvaas (virtual court services); Faster and Seamless Transfer of e-Records (FASTER) for bail orders. Virtual hearings (video conferencing): SC adopted VC hearings during COVID-19 under Article 142 — Suo Motu Writ Petition (C) No. 5/2020; Rules for VC hearings framed under Section 53(5) of Advocates Act; accessibility vs. digital divide concerns. AI applications: SCI-AI for case management; SUPACE (Supreme Court Portal for Assistance in Courts Efficiency) — assists judges with legal research; concerns about algorithmic bias in bail decisions. National Mission for Justice Delivery and Legal Reforms: 14 areas including commercial courts, fast track courts, Gram Nyayalayas (rural courts under Gram Nyayalayas Act 2008). Bharatiya Nyaya Sanhita (BNS) 2023, Bharatiya Nagarik Suraksha Sanhita (BNSS) 2023, Bharatiya Sakshya Adhiniyam (BSA) 2023 — replaced IPC, CrPC, IEA respectively (in force 1 July 2024). Key changes: Section 103 BNS (organised crime introduced); Section 113 BNS (terrorism); community service as punishment; BNSS timelines for trials; trial in absentia; electronic FIR; BSA — electronic evidence primary. Criticism of new codes: hasty passage, insufficient consultation, no fundamental changes in substance.",
          keywords: [
            "e-courts",
            "NJDG",
            "BNS",
            "BNSS",
            "BSA",
            "virtual hearings",
            "SUPACE",
            "Gram Nyayalayas",
            "Bharatiya Nyaya Sanhita",
            "IPC replaced",
            "Section 103 BNS"
          ]
        }
      ]
    }
  ]
};

export const USER_TYPE_CONFIG = {
  citizen: {
    label: "Citizen",
    sublabel: "General Awareness",
    icon: "👤",
    color: "#4a9eff",
    description: "Multiple choice questions on your fundamental rights, duties, and Indian law.",
    gameType: "mcq"
  },
  lawStudent: {
    label: "Law Student",
    sublabel: "Academic Level",
    icon: "📚",
    color: "#c9a227",
    description: "Theory-based questions testing your understanding of legal principles and case law.",
    gameType: "theory"
  },
  lawyer: {
    label: "Lawyer",
    sublabel: "Professional Level",
    icon: "⚖️",
    color: "#ff6b6b",
    description: "Advanced analytical questions on complex legal issues and recent judicial developments.",
    gameType: "theory"
  }
};

export default QUESTIONS;
