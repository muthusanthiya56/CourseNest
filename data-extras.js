/**
 * CourseNest — Scholarships, Budget Presets, 2026 Admissions Calendar,
 * Course Confusion Solver, Reverse Career Pathfinder & Bilingual FAQs
 */

(function () {
  "use strict";

  window.COURSENEST_SCHOLARSHIPS = [
    {
      id: "pudhumai-penn", category: "state", group: "Girls (Govt / Aided School)", portal: "https://www.pums.tn.gov.in",
      en: { name: "Pudhumai Penn Scheme (Moovalur Ramamirtham)", amount: "₹1,000 / month (Direct Bank Transfer)", elig: "Girl students who studied Classes 6–12 in TN Govt or Govt-Aided schools (Tamil medium/Govt aided eligible) pursuing any UG/Diploma.", docs: "EMIS ID, Bank Aadhaar Link, College Bonafide" },
      ta: { name: "புதுமைப் பெண் திட்டம் (மூவலூர் ராமாமிர்தம்)", amount: "மாதம் ₹1,000 (நேரடி வங்கி வரவு)", elig: "தமிழக அரசு / அரசு உதவிபெறும் பள்ளிகளில் 6–12 வகுப்பு பயின்று கல்லூரிப் படிப்பில் சேரும் மாணவிகள்.", docs: "EMIS எண், ஆதார் வங்கி இணைப்பு, கல்லூரிச் சான்று" }
    },
    {
      id: "tamil-pudhalvan", category: "state", group: "Boys (Govt / Aided School)", portal: "https://umis.tn.gov.in",
      en: { name: "Tamil Pudhalvan Scheme", amount: "₹1,000 / month", elig: "Boy students who studied Classes 6–12 in TN Govt or Govt-Aided schools entering UG, Polytechnic, or ITI degrees.", docs: "EMIS ID, Aadhaar-Seeded Bank Account, UMIS Verification" },
      ta: { name: "தமிழ்ப் புதல்வன் திட்டம்", amount: "மாதம் ₹1,000", elig: "தமிழக அரசு / அரசு உதவிபெறும் பள்ளிகளில் 6–12 வகுப்பு பயின்று உயர்கல்வியில் சேரும் மாணவர்கள்.", docs: "EMIS எண், ஆதார் வங்கி கணக்கு, UMIS சரிபார்ப்பு" }
    },
    {
      id: "first-gen-grad", category: "state", group: "First-Gen Graduates (TNEA/Agri/Law)", portal: "https://www.tneaonline.org",
      en: { name: "TN First-Generation Graduate Tuition Waiver", amount: "₹25,000 – ₹55,000 / yr Tuition Waiver", elig: "Students where neither parents nor siblings hold a degree, admitted via TNEA Govt Quota (or TNAU/TANUVAS/Law norms).", docs: "Tahsildar First-Graduate Certificate (e-Sevai)" },
      ta: { name: "தமிழ்நாடு முதல் தலைமுறைப் பட்டதாரி கட்டணச் சலுகை", amount: "ஆண்டு ₹25,000 – ₹55,000 கல்விக் கட்டணத் தள்ளுபடி", elig: "குடும்பத்தில் முதல் பட்டதாரியாக TNEA அரசு ஒதுக்கீட்டில் சேரும் மாணவர்கள்.", docs: "வட்டாட்சியர் முதல் பட்டதாரிச் சான்றிதழ்" }
    },
    {
      id: "bc-mbc-postmatric", category: "state", group: "BC / MBC / DNC", portal: "https://bcmbcmw.tn.gov.in",
      en: { name: "TN BC / MBC / DNC Post-Matric Scholarship", amount: "Full Tuition + Special Fee Reimbursement (Income Cap)", elig: "BC/MBC/DNC students in Govt/Aided or Govt-Quota colleges with family annual income under ₹2,50,000.", docs: "Community Certificate, Income Certificate, Aadhaar" },
      ta: { name: "BC / MBC / DNC கல்வி உதவித்தொகை", amount: "கல்விக் கட்டணம் & சிறப்புக் கட்டண உதவி", elig: "குடும்ப ஆண்டு வருமானம் ₹2.5 லட்சத்திற்குள் உள்ள BC/MBC/DNC மாணவர்கள்.", docs: "சாதிச் சான்றிதழ், வருமானச் சான்றிதழ்" }
    },
    {
      id: "sc-st-postmatric", category: "state", group: "SC / ST / SCC", portal: "https://adw.tn.gov.in",
      en: { name: "TN SC / ST / SCC Post-Matric & Free Education (7.5% & Govt Quota)", amount: "100% Compulsory Tuition + Maintenance Allowance", elig: "SC/ST students with income under ₹2,50,000 (plus 7.5% Govt-School Special Quota full hostel/tuition coverage).", docs: "Community, Income & Allotment Order" },
      ta: { name: "SC / ST / SCC போஸ்ட்-மெட்ரிக் & 7.5% இலவசக் கல்வி", amount: "100% முழுக் கல்விக் கட்டணம் + பராமரிப்புத் தொகை", elig: "ஆண்டு வருமானம் ₹2.5 லட்சத்திற்குள் உள்ள SC/ST மாணவர்கள் & 7.5% அரசுப் பள்ளி ஒதுக்கீடு.", docs: "சாதி, வருமான & ஒதுக்கீட்டு ஆணை" }
    },
    {
      id: "nsp-central-sector", category: "national", group: "Top 20% Class 12 Scorers", portal: "https://scholarships.gov.in",
      en: { name: "NSP Central Sector Scheme of Scholarship (CSSS)", amount: "₹12,000 / yr (UG) • ₹20,000 / yr (PG)", elig: "Above 80th percentile in Class 12 Board Exam, regular degree admission, family income < ₹4.5 LPA.", docs: "NSP OTR Registration, Class 12 Marksheet, Income" },
      ta: { name: "மத்திய அரசின் உயர்கல்வி உதவித்தொகை (NSP CSSS)", amount: "ஆண்டு ₹12,000 (UG) • ₹20,000 (PG)", elig: "12-ஆம் வகுப்பில் 80%-க்கு மேல் மதிப்பெண் பெற்ற குடும்ப வருமானம் ₹4.5L-க்குள் உள்ள மாணவர்கள்.", docs: "NSP OTR பதிவு, +2 மதிப்பெண் பட்டியல்" }
    },
    {
      id: "aicte-pragati", category: "national", group: "Girls in Technical Education", portal: "https://scholarships.gov.in",
      en: { name: "AICTE Pragati Scholarship for Girl Students", amount: "₹50,000 / yr (up to 4 years)", elig: "Girl students admitted to AICTE-approved Degree/Diploma Engineering/Tech courses; family income < ₹8 LPA.", docs: "NSP OTR, Admission Receipt, Income Certificate" },
      ta: { name: "AICTE பிரகதி மாணவிகள் பொறியியல் உதவித்தொகை", amount: "ஆண்டு ₹50,000 (4 ஆண்டுகளுக்கு)", elig: "AICTE அங்கீகரிக்கப்பட்ட பொறியியல்/தொழில்நுட்பப் படிப்பில் சேரும் மாணவிகள் (< ₹8L வருமானம்).", docs: "NSP OTR, சேர்க்கை ரசீது, வருமானச் சான்று" }
    },
    {
      id: "aicte-saksham", category: "national", group: "Differently Abled (Divyang)", portal: "https://scholarships.gov.in",
      en: { name: "AICTE Saksham Scholarship", amount: "₹50,000 / yr", elig: "Students with >= 40% disability admitted to AICTE technical degree/diploma programs; income < ₹8 LPA.", docs: "UDID Disability Certificate, Income, Bonafide" },
      ta: { name: "AICTE சக்ஷம் (மாற்றுத்திறனாளி மாணவர்கள்)", amount: "ஆண்டு ₹50,000", elig: "40% மற்றும் அதற்கு மேல் மாற்றுத்திறன் கொண்ட தொழில்நுட்பக் கல்வி மாணவர்கள்.", docs: "UDID மாற்றுத்திறன் சான்று, வருமானச் சான்று" }
    }
  ];

  window.COURSENEST_BUDGET_PRESETS = [
    { id: "govt-arts", labelEn: "Govt / Aided Arts & Science (₹12k/yr)", labelTa: "அரசு கலை & அறிவியல் (₹12k/ஆண்டு)", tuition: 12000, years: 3 },
    { id: "govt-engg", labelEn: "Govt Quota Engg / Agri / Vet (₹50k/yr)", labelTa: "அரசு ஒதுக்கீடு பொறியியல்/வேளாண் (₹50k/ஆண்டு)", tuition: 50000, years: 4 },
    { id: "govt-med", labelEn: "TN Govt Medical / Dental (₹14k/yr)", labelTa: "அரசு மருத்துவம் / பல் (₹14k/ஆண்டு)", tuition: 14000, years: 5 },
    { id: "private-deemed", labelEn: "Private Autonomous / Deemed Univ (₹1.8L/yr)", labelTa: "தனியார் தன்னாட்சி / நிகர்நிலை (₹1.8L/ஆண்டு)", tuition: 180000, years: 4 }
  ];

  window.COURSENEST_ADMISSIONS = [
    {
      id: "tnea-2027", url: "https://www.tneaonline.org",
      en: {
        exam: "TNEA 2027 (Tamil Nadu Engineering Admissions)", authority: "Directorate of Technical Education (DoTE), Chennai", level: "UG (B.E. / B.Tech / B.Arch)",
        scheduleBadge: "Not Announced Yet",
        appOpen: "Not Announced Yet", lastDate: "Not Announced Yet", examDate: "Not Announced Yet (200-pt PCM Cutoff Counseling)", rankList: "Not Announced Yet", counseling: "Not Announced Yet", allotment: "Not Announced Yet",
        elig: "AICTE & TN G.O.: 10+2 Physics, Chemistry & Mathematics (PCM) pass with min. 45% OC (40% BC/BCM/MBC/DNC/SC/SCA/ST).",
        steps: "Monitor tneaonline.org -> Register when 2027 circular releases -> Certificate Verification -> Rank List -> Choice Filling Rounds."
      },
      ta: {
        exam: "TNEA 2027 (தமிழ்நாடு பொறியியல் மாணவர் சேர்க்கை)", authority: "தொழில்நுட்பக் கல்வி இயக்ககம் (DoTE)", level: "UG (B.E. / B.Tech)",
        scheduleBadge: "அதிகாரப்பூர்வமாக அறிவிக்கப்படவில்லை (Not Announced Yet)",
        appOpen: "அதிகாரப்பூர்வமாக அறிவிக்கப்படவில்லை (Not Announced Yet)", lastDate: "அதிகாரப்பூர்வமாக அறிவிக்கப்படவில்லை (Not Announced Yet)", examDate: "அதிகாரப்பூர்வமாக அறிவிக்கப்படவில்லை (+2 PCM கட்-ஆஃப்)", rankList: "அதிகாரப்பூர்வமாக அறிவிக்கப்படவில்லை (Not Announced Yet)", counseling: "அதிகாரப்பூர்வமாக அறிவிக்கப்படவில்லை (Not Announced Yet)", allotment: "அதிகாரப்பூர்வமாக அறிவிக்கப்படவில்லை (Not Announced Yet)",
        elig: "AICTE & தமிழ்நாடு விதி: 12-ஆம் வகுப்பு PCM (OC 45%, இடஒதுக்கீடு 40%).",
        steps: "2027 அறிவிப்பு வந்தவுடன் tneaonline.org-இல் பதிவு செய்யவும் -> சான்றிதழ் சரிபார்ப்பு -> தரவரிசை -> கலந்தாய்வு."
      }
    },
    {
      id: "tngasa-2027", url: "https://www.tngasa.in",
      en: {
        exam: "TNGASA UG & PG 2027 (TN Govt Arts & Science Admissions)", authority: "Directorate of Collegiate Education (DCE), TN", level: "UG & PG (B.A. / B.Sc. / B.Com / BCA / M.A. / M.Sc.)",
        scheduleBadge: "Not Announced Yet",
        appOpen: "Not Announced Yet", lastDate: "Not Announced Yet", examDate: "Not Announced Yet (+2 / UG Merit Ranking)", rankList: "Not Announced Yet", counseling: "Not Announced Yet", allotment: "Not Announced Yet",
        elig: "10+2 pass (UG) or Bachelor's degree (PG) per State University / TNGASA 2027 prospectus.",
        steps: "Track tngasa.in -> Apply online after 2027 notification -> Select Govt Arts & Science Colleges -> Attend merit counseling."
      },
      ta: {
        exam: "TNGASA UG & PG 2027 (அரசுக் கலை & அறிவியல் சேர்க்கை)", authority: "கல்லூரிக் கல்வி இயக்ககம் (DCE)", level: "UG & PG (B.A. / B.Sc. / B.Com / PG)",
        scheduleBadge: "அதிகாரப்பூர்வமாக அறிவிக்கப்படவில்லை (Not Announced Yet)",
        appOpen: "அதிகாரப்பூர்வமாக அறிவிக்கப்படவில்லை (Not Announced Yet)", lastDate: "அதிகாரப்பூர்வமாக அறிவிக்கப்படவில்லை (Not Announced Yet)", examDate: "அதிகாரப்பூர்வமாக அறிவிக்கப்படவில்லை (மதிப்பெண் தரவரிசை)", rankList: "அதிகாரப்பூர்வமாக அறிவிக்கப்படவில்லை (Not Announced Yet)", counseling: "அதிகாரப்பூர்வமாக அறிவிக்கப்படவில்லை (Not Announced Yet)", allotment: "அதிகாரப்பூர்வமாக அறிவிக்கப்படவில்லை (Not Announced Yet)",
        elig: "12-ஆம் வகுப்புத் தேர்ச்சி (UG) / இளங்கலைப் பட்டம் (PG).",
        steps: "2027 அறிவிப்புக்குப் பின் tngasa.in-இல் விண்ணப்பிக்கவும் -> தரவரிசை அடிப்படையில் கல்லூரித் தேர்வு."
      }
    },
    {
      id: "neet-2027", url: "https://neet.nta.nic.in",
      en: {
        exam: "NEET-UG 2027 & TN Medical Selection Committee", authority: "National Testing Agency (NTA) & DME Tamil Nadu", level: "UG (MBBS / BDS / BSMS / BAMS / BHMS)",
        scheduleBadge: "Not Announced Yet",
        appOpen: "Not Announced Yet", lastDate: "Not Announced Yet", examDate: "Not Announced Yet", rankList: "Not Announced Yet", counseling: "Not Announced Yet", allotment: "Not Announced Yet",
        elig: "NMC/DCI/NCISM Rules: 10+2 PCB + English (min. 50% Gen / 40% BC-MBC-SC-ST in PCB) + Qualified NEET-UG Score.",
        steps: "Write NTA NEET-UG -> Apply separately on tnmedicalselection.net for TN State & 7.5% Govt School Quota seats."
      },
      ta: {
        exam: "NEET-UG 2027 & தமிழ்நாடு மருத்துவத் தேர்வுக்குழு", authority: "NTA & தமிழ்நாடு மருத்துவக் கல்வி இயக்ககம்", level: "UG (MBBS / BDS / BSMS)",
        scheduleBadge: "அதிகாரப்பூர்வமாக அறிவிக்கப்படவில்லை (Not Announced Yet)",
        appOpen: "அதிகாரப்பூர்வமாக அறிவிக்கப்படவில்லை (Not Announced Yet)", lastDate: "அதிகாரப்பூர்வமாக அறிவிக்கப்படவில்லை (Not Announced Yet)", examDate: "அதிகாரப்பூர்வமாக அறிவிக்கப்படவில்லை (Not Announced Yet)", rankList: "அதிகாரப்பூர்வமாக அறிவிக்கப்படவில்லை (Not Announced Yet)", counseling: "அதிகாரப்பூர்வமாக அறிவிக்கப்படவில்லை (Not Announced Yet)", allotment: "அதிகாரப்பூர்வமாக அறிவிக்கப்படவில்லை (Not Announced Yet)",
        elig: "NMC/DCI விதி: 12-ஆம் வகுப்பு PCB (Gen 50% / Reserved 40%) + NEET-UG தகுதி.",
        steps: "2027 NTA NEET-UG அறிவிப்புக்குப் பின் தேர்வு -> tnmedicalselection.net மாநிலக் கலந்தாய்வு."
      }
    },
    {
      id: "tancet-2027", url: "https://tancet.annauniv.edu",
      en: {
        exam: "TANCET / CEETA-PG 2027 (Anna University)", authority: "Anna University, Chennai", level: "PG (MBA / MCA / M.E. / M.Tech / M.Arch)",
        scheduleBadge: "Not Announced Yet",
        appOpen: "Not Announced Yet", lastDate: "Not Announced Yet", examDate: "Not Announced Yet", rankList: "Not Announced Yet", counseling: "Not Announced Yet", allotment: "Not Announced Yet",
        elig: "AICTE/Anna Univ Rules: Recognized Bachelor's Degree with 50% (45% for BC/BCM/MBC/DNC/SC/SCA/ST); 10+2 or UG Maths for MCA.",
        steps: "Check tancet.annauniv.edu for 2027 circular -> Register -> Take OMR test -> Apply for TANCA PG counseling."
      },
      ta: {
        exam: "TANCET / CEETA-PG 2027 (அண்ணா பல்கலைக்கழகம்)", authority: "அண்ணா பல்கலைக்கழகம்", level: "PG (MBA / MCA / M.E.)",
        scheduleBadge: "அதிகாரப்பூர்வமாக அறிவிக்கப்படவில்லை (Not Announced Yet)",
        appOpen: "அதிகாரப்பூர்வமாக அறிவிக்கப்படவில்லை (Not Announced Yet)", lastDate: "அதிகாரப்பூர்வமாக அறிவிக்கப்படவில்லை (Not Announced Yet)", examDate: "அதிகாரப்பூர்வமாக அறிவிக்கப்படவில்லை (Not Announced Yet)", rankList: "அதிகாரப்பூர்வமாக அறிவிக்கப்படவில்லை (Not Announced Yet)", counseling: "அதிகாரப்பூர்வமாக அறிவிக்கப்படவில்லை (Not Announced Yet)", allotment: "அதிகாரப்பூர்வமாக அறிவிக்கப்படவில்லை (Not Announced Yet)",
        elig: "இளங்கலைப் பட்டம் (Gen 50% / இடஒதுக்கீடு 45%; MCA-க்கு கணிதம் அவசியம்).",
        steps: "tancet.annauniv.edu அறிவிப்புக்குப் பின் பதிவு -> TANCET தேர்வு -> TANCA கலந்தாய்வு."
      }
    },
    {
      id: "tnau-2027", url: "https://tnau.ac.in",
      en: {
        exam: "TNAU 2027 (UG & PG Agriculture / Horticulture / Forestry)", authority: "Tamil Nadu Agricultural University, Coimbatore", level: "UG & PG (B.Sc. Agri / B.Tech Food / Forestry)",
        scheduleBadge: "Not Announced Yet",
        appOpen: "Not Announced Yet", lastDate: "Not Announced Yet", examDate: "Not Announced Yet (+2 Science Cutoff / ICAR)", rankList: "Not Announced Yet", counseling: "Not Announced Yet", allotment: "Not Announced Yet",
        elig: "ICAR & TNAU Norms: 10+2 Science (PCB / PCMB / PCM per degree specialization).",
        steps: "Track tnau.ac.in -> Apply online after 2027 notification -> Certificate Verification -> Rank & 7.5% Govt quota allotment."
      },
      ta: {
        exam: "TNAU 2027 (தமிழ்நாடு வேளாண்மைப் பல்கலைக்கழகம்)", authority: "TNAU, கோயம்புத்தூர்", level: "UG & PG (வேளாண் / தோட்டக்கலை / உணவு)",
        scheduleBadge: "அதிகாரப்பூர்வமாக அறிவிக்கப்படவில்லை (Not Announced Yet)",
        appOpen: "அதிகாரப்பூர்வமாக அறிவிக்கப்படவில்லை (Not Announced Yet)", lastDate: "அதிகாரப்பூர்வமாக அறிவிக்கப்படவில்லை (Not Announced Yet)", examDate: "அதிகாரப்பூர்வமாக அறிவிக்கப்படவில்லை (+2 கட்-ஆஃப்)", rankList: "அதிகாரப்பூர்வமாக அறிவிக்கப்படவில்லை (Not Announced Yet)", counseling: "அதிகாரப்பூர்வமாக அறிவிக்கப்படவில்லை (Not Announced Yet)", allotment: "அதிகாரப்பூர்வமாக அறிவிக்கப்படவில்லை (Not Announced Yet)",
        elig: "ICAR & TNAU விதி: 12-ஆம் வகுப்பு அறிவியல் (PCB / PCMB).",
        steps: "tnau.ac.in 2027 அறிவிப்புக்குப் பின் விண்ணப்பம் -> தரவரிசை கலந்தாய்வு."
      }
    },
    {
      id: "tanuvas-2027", url: "https://www.tanuvas.ac.in",
      en: {
        exam: "TANUVAS 2027 (Veterinary & Food/Dairy Tech)", authority: "TN Veterinary and Animal Sciences Univ, Chennai", level: "UG & PG (B.V.Sc. & A.H. / B.Tech Food & Dairy)",
        scheduleBadge: "Not Announced Yet",
        appOpen: "Not Announced Yet", lastDate: "Not Announced Yet", examDate: "Not Announced Yet (+2 PCB/PCMB Merit Cutoff)", rankList: "Not Announced Yet", counseling: "Not Announced Yet", allotment: "Not Announced Yet",
        elig: "VCI Minimum Standards: 10+2 PCB + English (min. 50% Gen / 40% SC-ST in PCB+English for B.V.Sc. & A.H.).",
        steps: "Monitor adm.tanuvas.ac.in -> Register when 2027 prospectus releases -> Merit Rank List -> In-person/Online Counseling."
      },
      ta: {
        exam: "TANUVAS 2027 (கால்நடை மருத்துவப் பல்கலைக்கழகம்)", authority: "TANUVAS, சென்னை", level: "UG & PG (B.V.Sc. & A.H. / உணவுத் தொழில்நுட்பம்)",
        scheduleBadge: "அதிகாரப்பூர்வமாக அறிவிக்கப்படவில்லை (Not Announced Yet)",
        appOpen: "அதிகாரப்பூர்வமாக அறிவிக்கப்படவில்லை (Not Announced Yet)", lastDate: "அதிகாரப்பூர்வமாக அறிவிக்கப்படவில்லை (Not Announced Yet)", examDate: "அதிகாரப்பூர்வமாக அறிவிக்கப்படவில்லை (+2 மதிப்பெண்)", rankList: "அதிகாரப்பூர்வமாக அறிவிக்கப்படவில்லை (Not Announced Yet)", counseling: "அதிகாரப்பூர்வமாக அறிவிக்கப்படவில்லை (Not Announced Yet)", allotment: "அதிகாரப்பூர்வமாக அறிவிக்கப்படவில்லை (Not Announced Yet)",
        elig: "VCI விதி: +2 PCB + ஆங்கிலம் (Gen 50% / SC-ST 40%).",
        steps: "tanuvas.ac.in 2027 அறிவிப்புக்குப் பின் விண்ணப்பம் -> தரவரிசை கலந்தாய்வு."
      }
    },
    {
      id: "tnjfu-2027", url: "https://www.tnjfu.ac.in",
      en: {
        exam: "TNJFU 2027 (Fisheries Sciences & Marine Tech)", authority: "TN Dr. J. Jayalalithaa Fisheries Univ, Nagapattinam", level: "UG & PG (B.F.Sc. / B.Tech Fisheries / M.F.Sc.)",
        scheduleBadge: "Not Announced Yet",
        appOpen: "Not Announced Yet", lastDate: "Not Announced Yet", examDate: "Not Announced Yet (+2 Bio/Maths Merit Cutoff)", rankList: "Not Announced Yet", counseling: "Not Announced Yet", allotment: "Not Announced Yet",
        elig: "ICAR & TNJFU Norms: 10+2 PCB/PCMB for B.F.Sc.; 10+2 PCM/PCMB for B.Tech Fisheries/Biotech.",
        steps: "Check tnjfu.ac.in for 2027 admission circular -> Online registration -> Rank & seat allotment."
      },
      ta: {
        exam: "TNJFU 2027 (தமிழ்நாடு மீன்வளப் பல்கலைக்கழகம்)", authority: "TNJFU, நாகப்பட்டினம்", level: "UG & PG (B.F.Sc. / M.F.Sc.)",
        scheduleBadge: "அதிகாரப்பூர்வமாக அறிவிக்கப்படவில்லை (Not Announced Yet)",
        appOpen: "அதிகாரப்பூர்வமாக அறிவிக்கப்படவில்லை (Not Announced Yet)", lastDate: "அதிகாரப்பூர்வமாக அறிவிக்கப்படவில்லை (Not Announced Yet)", examDate: "அதிகாரப்பூர்வமாக அறிவிக்கப்படவில்லை (+2 மதிப்பெண்)", rankList: "அதிகாரப்பூர்வமாக அறிவிக்கப்படவில்லை (Not Announced Yet)", counseling: "அதிகாரப்பூர்வமாக அறிவிக்கப்படவில்லை (Not Announced Yet)", allotment: "அதிகாரப்பூர்வமாக அறிவிக்கப்படவில்லை (Not Announced Yet)",
        elig: "ICAR & TNJFU விதி: 12-ஆம் வகுப்பு அறிவியல் (PCB / PCMB).",
        steps: "tnjfu.ac.in 2027 அறிவிப்புக்குப் பின் பதிவு -> தரவரிசை ஒதுக்கீடு."
      }
    },
    {
      id: "tndalu-2027", url: "https://tndalu.ac.in",
      en: {
        exam: "TNDALU 2027 (& CLAT Law Admissions)", authority: "TN Dr. Ambedkar Law University & NLU Consortium", level: "UG & PG (5-Yr LL.B / 3-Yr LL.B / LL.M)",
        scheduleBadge: "Not Announced Yet",
        appOpen: "Not Announced Yet", lastDate: "Not Announced Yet", examDate: "Not Announced Yet (+2 Merit for TNDALU / CLAT for TNNLU)", rankList: "Not Announced Yet", counseling: "Not Announced Yet", allotment: "Not Announced Yet",
        elig: "BCI Rules: 10+2 in any stream (45% Gen / 42% BC-MBC / 40% SC-ST for GLCs; 70% SOEL Hons); CLAT mandatory for TNNLU Trichy.",
        steps: "Apply on tndalu.ac.in once 2027 prospectus releases; register at consortiumofnlus.ac.in for CLAT (TNNLU)."
      },
      ta: {
        exam: "TNDALU 2027 (& CLAT சட்டப் படிப்புச் சேர்க்கை)", authority: "TNDALU & NLU கூட்டமைப்பு", level: "UG & PG சட்டம் (LL.B / LL.M)",
        scheduleBadge: "அதிகாரப்பூர்வமாக அறிவிக்கப்படவில்லை (Not Announced Yet)",
        appOpen: "அதிகாரப்பூர்வமாக அறிவிக்கப்படவில்லை (Not Announced Yet)", lastDate: "அதிகாரப்பூர்வமாக அறிவிக்கப்படவில்லை (Not Announced Yet)", examDate: "அதிகாரப்பூர்வமாக அறிவிக்கப்படவில்லை (Not Announced Yet)", rankList: "அதிகாரப்பூர்வமாக அறிவிக்கப்படவில்லை (Not Announced Yet)", counseling: "அதிகாரப்பூர்வமாக அறிவிக்கப்படவில்லை (Not Announced Yet)", allotment: "அதிகாரப்பூர்வமாக அறிவிக்கப்படவில்லை (Not Announced Yet)",
        elig: "BCI விதி: 12-ஆம் வகுப்பில் எந்தப் பிரிவும் (Gen 45% / Reserved 40%).",
        steps: "tndalu.ac.in 2027 அறிவிப்பு வந்தவுடன் விண்ணப்பிக்கவும்; TNNLU-க்கு CLAT எழுதவும்."
      }
    },
    {
      id: "nchm-jee-2027", url: "https://nchmjee.nta.nic.in",
      en: {
        exam: "NCHM JEE 2027 (Hospitality & Hotel Management)", authority: "National Testing Agency (NTA) & NCHMCT", level: "UG (B.Sc. HHA at IHM Chennai & SIHM Trichy)",
        scheduleBadge: "Not Announced Yet",
        appOpen: "Not Announced Yet", lastDate: "Not Announced Yet", examDate: "Not Announced Yet", rankList: "Not Announced Yet", counseling: "Not Announced Yet", allotment: "Not Announced Yet",
        elig: "NCHMCT Norm: 10+2 in ANY stream with English as a subject.",
        steps: "Await 2027 NTA NCHM JEE Notification -> Write CBT test -> Centralized NCHMCT seat counseling."
      },
      ta: {
        exam: "NCHM JEE 2027 (ஹோட்டல் & விருந்தோம்பல் மேலாண்மை)", authority: "NTA & NCHMCT", level: "UG (B.Sc. HHA — IHM சென்னை & SIHM)",
        scheduleBadge: "அதிகாரப்பூர்வமாக அறிவிக்கப்படவில்லை (Not Announced Yet)",
        appOpen: "அதிகாரப்பூர்வமாக அறிவிக்கப்படவில்லை (Not Announced Yet)", lastDate: "அதிகாரப்பூர்வமாக அறிவிக்கப்படவில்லை (Not Announced Yet)", examDate: "அதிகாரப்பூர்வமாக அறிவிக்கப்படவில்லை (Not Announced Yet)", rankList: "அதிகாரப்பூர்வமாக அறிவிக்கப்படவில்லை (Not Announced Yet)", counseling: "அதிகாரப்பூர்வமாக அறிவிக்கப்படவில்லை (Not Announced Yet)", allotment: "அதிகாரப்பூர்வமாக அறிவிக்கப்படவில்லை (Not Announced Yet)",
        elig: "NCHMCT விதி: ஆங்கிலத்துடன் 12-ஆம் வகுப்பில் எந்தப் பிரிவும் தேர்ச்சி.",
        steps: "nchmjee.nta.nic.in 2027 அறிவிப்புக்குப் பின் கணினித் தேர்வு -> மைய கலந்தாய்வு."
      }
    },
    {
      id: "nata-2027", url: "https://www.nata.in",
      en: {
        exam: "NATA 2027 (National Aptitude Test in Architecture)", authority: "Council of Architecture (CoA)", level: "UG (5-Yr B.Arch)",
        scheduleBadge: "Not Announced Yet",
        appOpen: "Not Announced Yet", lastDate: "Not Announced Yet", examDate: "Not Announced Yet", rankList: "Not Announced Yet", counseling: "Not Announced Yet", allotment: "Not Announced Yet",
        elig: "CoA Mandatory Norm: 10+2 PCM (min. 50% aggregate & 50% in PCM) + valid 2027 NATA or JEE Paper-2 score.",
        steps: "Register on nata.in after 2027 CoA brochure release -> Write NATA -> Apply separately for TNEA B.Arch rank list."
      },
      ta: {
        exam: "NATA 2027 (கட்டடக்கலை நுழைவுத் தேர்வு)", authority: "கட்டடக்கலை கவுன்சில் (CoA)", level: "UG (5-ஆண்டு B.Arch)",
        scheduleBadge: "அதிகாரப்பூர்வமாக அறிவிக்கப்படவில்லை (Not Announced Yet)",
        appOpen: "அதிகாரப்பூர்வமாக அறிவிக்கப்படவில்லை (Not Announced Yet)", lastDate: "அதிகாரப்பூர்வமாக அறிவிக்கப்படவில்லை (Not Announced Yet)", examDate: "அதிகாரப்பூர்வமாக அறிவிக்கப்படவில்லை (Not Announced Yet)", rankList: "அதிகாரப்பூர்வமாக அறிவிக்கப்படவில்லை (Not Announced Yet)", counseling: "அதிகாரப்பூர்வமாக அறிவிக்கப்படவில்லை (Not Announced Yet)", allotment: "அதிகாரப்பூர்வமாக அறிவிக்கப்படவில்லை (Not Announced Yet)",
        elig: "CoA கட்டாய விதி: B.Arch-க்கு PCM 50% + NATA / JEE Paper-2.",
        steps: "nata.in 2027 அறிவிப்புக்குப் பின் தேர்வு -> TNEA B.Arch கவுன்சிலிங் பதிவு."
      }
    },
    {
      id: "cuet-2027", url: "https://exams.nta.ac.in",
      en: {
        exam: "CUET UG & PG 2027 (Central University of TN & NLUs)", authority: "National Testing Agency (NTA)", level: "UG & PG (Integrated M.Sc. / Humanities / PG)",
        scheduleBadge: "Not Announced Yet",
        appOpen: "Not Announced Yet", lastDate: "Not Announced Yet", examDate: "Not Announced Yet", rankList: "Not Announced Yet", counseling: "Not Announced Yet", allotment: "Not Announced Yet",
        elig: "10+2 in relevant domain (UG) or Bachelor's degree (PG) per CUTN Thiruvarur / Gandhigram / participating university norms.",
        steps: "Track exams.nta.ac.in -> Apply when 2027 CUET Bulletin releases -> Write domain test -> Apply to CUTN counseling portal."
      },
      ta: {
        exam: "CUET UG & PG 2027 (மத்தியப் பல்கலைக்கழகத் தேர்வு)", authority: "NTA (CUTN திருவாரூர் & மத்தியப் பல்கலை.)", level: "UG & PG படிப்புகள்",
        scheduleBadge: "அதிகாரப்பூர்வமாக அறிவிக்கப்படவில்லை (Not Announced Yet)",
        appOpen: "அதிகாரப்பூர்வமாக அறிவிக்கப்படவில்லை (Not Announced Yet)", lastDate: "அதிகாரப்பூர்வமாக அறிவிக்கப்படவில்லை (Not Announced Yet)", examDate: "அதிகாரப்பூர்வமாக அறிவிக்கப்படவில்லை (Not Announced Yet)", rankList: "அதிகாரப்பூர்வமாக அறிவிக்கப்படவில்லை (Not Announced Yet)", counseling: "அதிகாரப்பூர்வமாக அறிவிக்கப்படவில்லை (Not Announced Yet)", allotment: "அதிகாரப்பூர்வமாக அறிவிக்கப்படவில்லை (Not Announced Yet)",
        elig: "CUTN திருவாரூர் மற்றும் மத்தியப் பல்கலைக்கழக விதிகளின்படி +2 / UG தகுதி.",
        steps: "exams.nta.ac.in 2027 அறிவிப்பு வந்தவுடன் விண்ணப்பிக்கவும் -> CUTN கலந்தாய்வு."
      }
    }
  ];

  window.COURSENEST_CONFUSIONS = [
    {
      id: "bca-vs-bsccs",
      en: {
        title: "BCA vs B.Sc. Computer Science",
        leftName: "BCA (Computer Applications)", rightName: "B.Sc. Computer Science",
        diffCore: "Application software, web/mobile dev & ERP tools. | Theoretical CS foundations, algorithms, OS & math logic.",
        eligDiff: "Open to Commerce/Arts-Comp students too (at many colleges). | Strongly prefers 12th Maths + Computer/Physics.",
        careerFit: "Software Dev, Full-Stack Web, Mobile Apps, MCA. | Systems Software, AI Foundations, M.Sc. CS, Research."
      },
      ta: {
        title: "BCA vs B.Sc. கணினி அறிவியல்",
        leftName: "BCA", rightName: "B.Sc. Computer Science",
        diffCore: "செயலிகள், வலை & மென்பொருள் பயன்பாடுகள். | அல்காரிதம், OS & கணினி அறிவியல் கோட்பாடுகள்.",
        eligDiff: "வணிகவியல்-கணினி மாணவர்களுக்கும் வாய்ப்பு உண்டு. | +2 கணிதம் / கணினி அறிவியல் முன்னுரிமை.",
        careerFit: "ஆப் டெவலப்பர், Web Dev, MCA. | சிஸ்டம்ஸ் பொறியாளர், AI, M.Sc. CS."
      }
    },
    {
      id: "bcom-vs-bba",
      en: {
        title: "B.Com vs BBA",
        leftName: "B.Com (Commerce & Accounting)", rightName: "BBA (Business Administration)",
        diffCore: "Accounting ledgers, GST/Income Tax, auditing, corporate finance. | People management, marketing, HR, startup strategy.",
        eligDiff: "Best for 12th Commerce with Accountancy. | Open cleanly to ANY 12th stream (Science/Arts/Commerce).",
        careerFit: "CA, CMA, Banking, Audit Firms (Big 4), Tax Officer. | MBA Management, Sales/Brand Manager, HR Partner."
      },
      ta: {
        title: "B.Com vs BBA",
        leftName: "B.Com", rightName: "BBA",
        diffCore: "கணக்கியல், GST வரி, தணிக்கை, நிதி. | சந்தைப்படுத்தல், HR, நிர்வாகம் & தொழில்முனைவு.",
        eligDiff: "வணிகவியல் கணக்குப்பதிவியல் மாணவர்களுக்கு சிறந்தது. | எந்த 12-ஆம் வகுப்புப் பிரிவும் சேரலாம்.",
        careerFit: "CA, வங்கிப் பணி, தணிக்கை. | MBA மேலாண்மை, மார்க்கெட்டிங், HR."
      }
    },
    {
      id: "eng-vs-tam",
      en: {
        title: "B.A. English vs B.A. Tamil",
        leftName: "B.A. English Literature", rightName: "B.A. Tamil Literature",
        diffCore: "Global English canon, linguistics, corporate & content writing. | Sangam classics, Thirukkural, stone epigraphy, Kanini Tamil.",
        eligDiff: "Strong English Part-II fluency. | Strong Tamil Part-I foundation.",
        careerFit: "Tech/UX Writer, MNC Communications, Publishing, B.Ed. | Tamil Scholar, Epigraphist, TNPSC Tamil, OTT Scriptwriting."
      },
      ta: {
        title: "B.A. ஆங்கிலம் vs B.A. தமிழ்",
        leftName: "B.A. ஆங்கிலம்", rightName: "B.A. தமிழ்",
        diffCore: "உலக ஆங்கில இலக்கியம், மொழியியல், தொழில்நுட்ப எழுத்து. | சங்க இலக்கியம், கல்வெட்டியல், கணித்தமிழ்.",
        eligDiff: "ஆங்கிலப் புலமை அவசியம். | தமிழ் இலக்கியப் புலமை அவசியம்.",
        careerFit: "Content/Tech Writer, B.Ed. | தமிழ் ஆசிரியர், கல்வெட்டு ஆய்வாளர், TNPSC."
      }
    },
    {
      id: "bscbio-vs-btechbio",
      en: {
        title: "B.Sc. Biotechnology vs B.Tech. Biotechnology",
        leftName: "B.Sc. Biotechnology (3 Yrs)", rightName: "B.Tech. Biotechnology (4 Yrs)",
        diffCore: "Pure wet-lab molecular biology, genetics & diagnostics. | Engineering math, thermodynamics, bioreactor scale-up & bioprocess.",
        eligDiff: "12th PCB (Maths NOT required!). | Requires 12th Maths (PCM or PCMB) for TNEA/JEE.",
        careerFit: "R&D Lab Scientist, Clinical Trials, M.Sc. GAT-B. | Bioprocess Engineer, Vaccine Plant Lead, Pharma Manufacturing."
      },
      ta: {
        title: "B.Sc. பயோடெக் vs B.Tech. பயோடெக்",
        leftName: "B.Sc. பயோடெக் (3 ஆண்டுகள்)", rightName: "B.Tech. பயோடெக் (4 ஆண்டுகள்)",
        diffCore: "DNA மரபியல் மற்றும் உயிரியல் ஆய்வக ஆய்வுகள். | பொறியியல் கணிதம், பயோரியாக்டர் மற்றும் ஆலை உற்பத்தி.",
        eligDiff: "12-ஆம் வகுப்பு PCB (கணிதம் தேவையில்லை). | TNEA/JEE-க்கு கணிதம் (PCM/PCMB) அவசியம்.",
        careerFit: "ஆய்வக விஞ்ஞானி, M.Sc. GAT-B. | பயோபிராசஸ் பொறியாளர், தடுப்பூசி உற்பத்தி."
      }
    },
    {
      id: "bpharm-vs-pharmd",
      en: {
        title: "B.Pharm vs Pharm.D (6-Yr Doctorate)",
        leftName: "B.Pharm (4 Years)", rightName: "Pharm.D (6 Years)",
        diffCore: "Drug manufacturing, chemistry, quality control & Drug Inspector. | Direct ICU clinical ward patient dosing & pharmacotherapy.",
        eligDiff: "12th PCB/PCM; lower fees; fast 4-yr job entry. | 12th PCB/D.Pharm; 6 yrs incl. 1-yr hospital residency.",
        careerFit: "Pharma Factories (Sun/Cipla), TNPSC Drug Inspector, M.Pharm. | Multi-Specialty Hospital Pharmacist, Clinical Trials, US Licensure."
      },
      ta: {
        title: "B.Pharm vs Pharm.D (6-ஆண்டு)",
        leftName: "B.Pharm (4 ஆண்டுகள்)", rightName: "Pharm.D (6 ஆண்டுகள்)",
        diffCore: "மருந்துத் தயாரிப்பு, QC & மருந்து ஆய்வாளர் (Drug Inspector). | மருத்துவமனை ICU வார்டில் நோயாளி மருந்து ஆலோசனை.",
        eligDiff: "4 ஆண்டுகள்; விரைவான வேலைவாய்ப்பு. | 6 ஆண்டுகள் (1 ஆண்டு மருத்துவமனைப் பயிற்சி).",
        careerFit: "மருந்துத் தொழிற்சாலைகள், Drug Inspector. | மருத்துவமனை கிளினிக்கல் மருந்தாளுநர்."
      }
    },
    {
      id: "bscpsych-vs-bapsych",
      en: {
        title: "B.Sc. Psychology vs B.A. Psychology",
        leftName: "B.Sc. Psychology", rightName: "B.A. Psychology",
        diffCore: "Experimental neuro-psychology, SPSS psychometrics & lab testing. | Social, counseling, school & human-behavior humanities.",
        eligDiff: "Available to all streams (Science preferred at select colleges). | Open to all 12th Arts/Commerce/Science streams.",
        careerFit: "Clinical Psychiatry Wards, RCI M.Phil Track, UX Data Labs. | School Counseling, HR Culture, NGO Rehabilitation."
      },
      ta: {
        title: "B.Sc. உளவியல் vs B.A. உளவியல்",
        leftName: "B.Sc. உளவியல்", rightName: "B.A. உளவியல்",
        diffCore: "நரம்பு உளவியல், IQ பரிசோதனை & SPSS புள்ளியியல். | சமூக, பள்ளி ஆலோசனை & மனித நடத்தை ஆய்வுகள்.",
        eligDiff: "அனைத்துப் பிரிவுகளும் (அறிவியலுக்கு முன்னுரிமை). | கலை/வணிகம்/அறிவியல் அனைவரும் சேரலாம்.",
        careerFit: "மருத்துவ உளவியல் (RCI), UX தரவு ஆய்வு. | பள்ளி ஆலோசகர், HR, சமூக நல ஆலோசனை."
      }
    }
  ];

  window.COURSENEST_CAREER_PATHS = [
    {
      id: "ias-officer",
      en: { role: "IAS / TNPSC Group-1 Civil Servant", school: "Any 12th Stream (Arts / Science / Commerce)", degree: "B.A. Public Admin / B.A. Political Sci / B.A. History / Any UG", exam: "UPSC CSE / TNPSC Group-1", skills: "Constitutional Polity, TN Economy, Essay Writing, Ethics", colleges: ["presidency", "loyola", "mcc", "univMadras"] },
      ta: { role: "IAS / TNPSC குரூப்-1 அதிகாரி", school: "எந்த 12-ஆம் வகுப்புப் பிரிவும்", degree: "B.A. பொது நிர்வாகம் / அரசியல் / வரலாறு / ஏதேனும் UG", exam: "UPSC CSE / TNPSC குரூப்-1", skills: "அரசியலமைப்பு, தமிழகப் பொருளாதாரம், கட்டுரை, நன்னெறி", colleges: ["presidency", "loyola", "mcc", "univMadras"] }
    },
    {
      id: "clinical-psych",
      en: { role: "Clinical Psychologist", school: "12th PCB / Any Stream", degree: "B.Sc. Psychology -> M.Sc. Clinical Psych -> RCI M.Phil / Psy.D", exam: "College Merit -> CUET-PG / MSSW -> RCI Clinical Entrance", skills: "DSM-5 Diagnostics, CBT Psychotherapy, Psychometrics", colleges: ["msswChennai", "wccChennai", "psgCas", "presidency"] },
      ta: { role: "மருத்துவ உளவியலாளர்", school: "12-ஆம் வகுப்பு அறிவியல் / எந்தப் பிரிவும்", degree: "B.Sc. உளவியல் -> M.Sc. மருத்துவ உளவியல் -> RCI M.Phil", exam: "CUET-PG / MSSW -> RCI தேர்வு", skills: "DSM-5 நோயறிதல், CBT மனநல சிகிச்சை", colleges: ["msswChennai", "wccChennai", "psgCas", "presidency"] }
    },
    {
      id: "forensic-sci",
      en: { role: "Forensic Lab Scientist (TNFSL / CBI)", school: "12th Science (PCB / PCM)", degree: "B.Sc. Forensic Science / Chemistry -> M.Sc. Forensics / Cyber Forensics", exam: "KEE / UNOM Entrance / NFSU -> TNPSC Scientific Officer", skills: "DNA Serology, Ballistics, Toxicology, Digital Evidence Recovery", colleges: ["karunyaCoimbatore", "univMadras", "srmIhm"] },
      ta: { role: "தடய அறிவியல் விஞ்ஞானி (TNFSL)", school: "12-ஆம் வகுப்பு அறிவியல் (PCB/PCM)", degree: "B.Sc. தடய அறிவியல் -> M.Sc. தடயவியல் / சைபர்", exam: "UNOM / TNPSC அறிவியல் அதிகாரி", skills: "DNA சோதனை, நச்சியல், சைபர் தடயம்", colleges: ["karunyaCoimbatore", "univMadras", "srmIhm"] }
    },
    {
      id: "marine-engg",
      en: { role: "Merchant Navy Chief Marine Engineer", school: "12th PCM (min. 60%) + 6/6 Vision", degree: "B.E. Marine Engineering (4 Yrs) + 6-Mo Sea Time", exam: "IMU-CET + Shipping Company Sponsorship -> MEO CoC", skills: "2-Stroke Marine Diesels, Boilers, Ship Automation, STCW", colleges: ["imuChennai", "ametChennai", "vistas"] },
      ta: { role: "கப்பற்படைத் தலைமைப் பொறியாளர்", school: "12-ஆம் வகுப்பு PCM (60%) + 6/6 கண்பார்வை", degree: "B.E. கடல்சார் பொறியியல் (4 ஆண்டுகள்)", exam: "IMU-CET -> MEO Class IV–I", skills: "கப்பல் டீசல் என்ஜின், பாய்லர், STCW", colleges: ["imuChennai", "ametChennai", "vistas"] }
    },
    {
      id: "data-scientist",
      en: { role: "AI & Data Scientist", school: "12th Maths (PCM / Comp-Maths)", degree: "B.E. CSE / B.Sc. AI & DS / B.Sc. Maths -> MCA / M.Sc. Data Sci", exam: "TNEA / JEE / NIMCET / TANCET / IIT-JAM", skills: "Python, SQL, PyTorch, Statistics, Cloud Deployment", colleges: ["iitMadras", "nitTrichy", "annaCeg", "psgTech", "loyola"] },
      ta: { role: "AI & தரவு விஞ்ஞானி", school: "12-ஆம் வகுப்பு கணிதம்", degree: "B.E. CSE / B.Sc. AI / B.Sc. கணிதம் -> MCA / M.Sc.", exam: "TNEA / JEE / NIMCET / TANCET", skills: "Python, SQL, PyTorch, புள்ளியியல், கிளவுட்", colleges: ["iitMadras", "nitTrichy", "annaCeg", "loyola"] }
    },
    {
      id: "food-tech",
      en: { role: "Food Technologist / FSSAI Safety Officer", school: "12th PCM or PCMB", degree: "B.Tech. Food Technology (4 Yrs)", exam: "JEE Main (NIFTEM Thanjavur) / TNAU Counseling", skills: "HACCP Food Safety, Cold-Chain Preservation, Quality Lab", colleges: ["niftemThanjavur", "tnauCoimbatore", "konguErode"] },
      ta: { role: "உணவுத் தொழில்நுட்ப வல்லுநர் / FSSAI", school: "12-ஆம் வகுப்பு PCM / PCMB", degree: "B.Tech. உணவுத் தொழில்நுட்பம்", exam: "JEE Main (NIFTEM) / TNAU", skills: "HACCP தரம், குளிர்பதனச் சங்கிலி", colleges: ["niftemThanjavur", "tnauCoimbatore", "konguErode"] }
    },
    {
      id: "optometrist",
      en: { role: "Clinical Optometrist", school: "12th Science (PCB / PCM)", degree: "B.Optom. (4 Yrs incl. 1-Yr Eye Hospital Residency)", exam: "Sankara ESO / Aravind Eye Care Aptitude + Interview", skills: "Retinal OCT Imaging, Contact Lens Fitting, Pediatric Vision", colleges: ["sankaraOptometry", "aravindEyeMadurai", "sriher"] },
      ta: { role: "மருத்துவக் கண் அளவியலாளர்", school: "12-ஆம் வகுப்பு அறிவியல்", degree: "B.Optom. (4 ஆண்டுகள்)", exam: "சங்கர ESO / அரவிந்த் தேர்வு", skills: "விழித்திரை OCT சோதனை, கான்டாக்ட் லென்ஸ்", colleges: ["sankaraOptometry", "aravindEyeMadurai", "sriher"] }
    }
  ];

  window.COURSENEST_FAQS = [
    { qEn: "Is NEET mandatory for BPT Physiotherapy, B.Sc Nursing, B.Pharm, or B.Optom in Tamil Nadu?", aEn: "No. NEET-UG is required ONLY for MBBS, BDS, and AYUSH (BSMS Siddha, BAMS, BHMS). Admissions for BPT, B.Sc Nursing, B.Pharm, BOT, BASLP, and B.Optom use Class 12 PCB/PCMB marks via Tamil Nadu Paramedical Counseling or institute tests.", qTa: "BPT, B.Sc நர்சிங், B.Pharm மற்றும் B.Optom ஆகியவற்றுக்கு NEET அவசியமா?", aTa: "இல்லை. MBBS, BDS மற்றும் ஆயுஷ் (BSMS சித்தா) படிப்புகளுக்கு மட்டுமே NEET தேவை. மற்ற துணை மருத்துவப் படிப்புகள் +2 மதிப்பெண் அடிப்படையில் சேர்க்கப்படுகின்றன." },
    { qEn: "How does Tamil Nadu's 7.5% Government School Special Reservation work?", aEn: "Students who studied Classes 6–12 continuously in Tamil Nadu State Government schools receive a dedicated 7.5% horizontal quota across TNEA Engineering, MBBS/BDS, TNAU Agriculture, TANUVAS Veterinary, and TNDALU Law—with 100% tuition & hostel fees funded by the TN Government.", qTa: "தமிழ்நாடு 7.5% அரசுப் பள்ளி சிறப்பு இடஒதுக்கீடு எவ்வாறு செயல்படுகிறது?", aTa: "6 முதல் 12-ஆம் வகுப்பு வரை தமிழக அரசுப் பள்ளிகளில் பயின்ற மாணவர்களுக்கு பொறியியல், மருத்துவம், வேளாண்மை, கால்நடை & சட்டப் படிப்புகளில் 7.5% உள் ஒதுக்கீடு + 100% இலவசக் கல்வி & விடுதி அரசால் வழங்கப்படுகிறது." },
    { qEn: "Can Commerce or Arts students enter IT software roles without doing B.E. CSE?", aEn: "Yes! Many colleges offer BCA (Bachelor of Computer Applications) to Commerce/Arts students with Computer Applications or Business Maths. Completing BCA followed by MCA (via TANCET or NIMCET) provides equal software engineering opportunities.", qTa: "வணிகவியல்/கலை மாணவர்கள் B.E. இன்றி மென்பொருள் துறைக்குச் செல்ல முடியுமா?", aTa: "ஆம்! பல கல்லூரிகளில் BCA படிப்பிற்கு +2 வணிகவியல்-கணினி மாணவர்கள் சேரலாம். அதன்பின் MCA (TANCET/NIMCET) முடித்தால் B.E. CSE-க்கு இணையான IT வேலைவாய்ப்பு கிடைக்கும்." },
    { qEn: "What is a Hidden Course (like Actuarial Science, Forensics, BASLP, Optometry, or Library Science)?", aEn: "Hidden Courses are specialized Tamil Nadu degrees with far less overcrowding than CSE/MBBS yet high employability—such as B.Optom (Sankara Nethralaya), BASLP (NIEPMD), M.Sc. Cyber Forensics (UNOM), B.Sc. Actuarial Science (Bishop Heber), and B.Lib.I.Sc.", qTa: "மறைக்கப்பட்ட சிறப்புப் படிப்புகள் (Hidden Courses) என்றால் என்ன?", aTa: "மிகக் குறைந்த போட்டியுடன் அதிக வேலைவாய்ப்பு தரும் கண் அளவியல் (B.Optom), பேச்சு மருத்துவம் (BASLP), தடய அறிவியல், ஆக்சுவரியல் சயின்ஸ் மற்றும் நூலக அறிவியல் போன்ற துறைகளே இவை." },
    { qEn: "How do I use the Offline Course Dossier PDF button?", aEn: "Open any course on course.html and click 'Download / Print Course Guide PDF'. The portal automatically switches to a clean white-paper print stylesheet—just choose 'Save as PDF' in your browser dialog.", qTa: "பாடப்பிரிவு விவரத்தை PDF ஆகப் பதிவிறக்குவது எப்படி?", aTa: "எந்தவொரு course.html பக்கத்திலும் உள்ள 'PDF அச்சிடு' பொத்தானை அழுத்தி 'Save as PDF' தேர்வு செய்தால் போதும்." }
  ];
})();
