import { useState, useEffect, useRef } from "react";

// ═══════════════════════════════════════════════════════
//  COMPLETE EXAM REGISTRY  — TNPSC + JUDICIAL/COURT
// ═══════════════════════════════════════════════════════
const EXAM_REGISTRY = {
  "Group 2A": {
    icon:"📋", color:"#7c3aed", category:"tnpsc",
    desc:"Non-Interview · Degree Level · Oct 2026",
    date:"2026-10-25", stage:"Single Written",
    total:200, marks:300,
    sections:[
      { id:"tamil", name:"General Tamil",     icon:"🔤", qs:100, marks:150, std:"SSLC"   },
      { id:"gs",    name:"General Studies",   icon:"📚", qs:75,  marks:112, std:"Degree" },
      { id:"apt",   name:"Aptitude & Mental", icon:"🧮", qs:25,  marks:37,  std:"SSLC"   }
    ]
  },
  "Group 4": {
    icon:"📄", color:"#0ea5e9", category:"tnpsc",
    desc:"No Interview · Degree Level · Dec 2026",
    date:"2026-12-20", stage:"Single Written",
    total:200, marks:300,
    sections:[
      { id:"tamil", name:"General Tamil",     icon:"🔤", qs:100, marks:150, std:"SSLC"   },
      { id:"gs",    name:"General Studies",   icon:"📚", qs:75,  marks:112, std:"Degree" },
      { id:"apt",   name:"Aptitude & Mental", icon:"🧮", qs:25,  marks:37,  std:"SSLC"   }
    ]
  },
  "Civil Judge": {
    icon:"⚖️", color:"#f59e0b", category:"judicial",
    desc:"TN Judicial Service · Law Degree Required · Madras HC",
    date:"2026-12-31", stage:"Prelims → Mains → Viva",
    total:200, marks:300,
    sections:[
      { id:"law_prelim", name:"Law Prelims (MCQ)",      icon:"📜", qs:200, marks:300, std:"LLB"    },
      { id:"cpc_crpc",   name:"CPC + CrPC + Evidence",  icon:"⚖️", qs:50,  marks:100, std:"Degree" },
      { id:"civil_judg", name:"Civil Judgment Writing",  icon:"✍️", qs:10,  marks:60,  std:"LLB"    },
      { id:"crim_judg",  name:"Criminal Judgment Writing",icon:"🔨",qs:10,  marks:60,  std:"LLB"    }
    ]
  },
  "District Court (Typist)": {
    icon:"⌨️", color:"#10b981", category:"judicial",
    desc:"Madras HC · Typing 40wpm + Written Test",
    date:"2026-10-01", stage:"Written + Typing Test",
    total:100, marks:150,
    sections:[
      { id:"gs",       name:"General Studies",  icon:"📚", qs:50, marks:75, std:"Degree" },
      { id:"tamil",    name:"General Tamil",    icon:"🔤", qs:30, marks:45, std:"SSLC"   },
      { id:"court_proc",name:"Court Procedures",icon:"🏛️", qs:20, marks:30, std:"Basic"  }
    ]
  },
  "District Court (Steno)": {
    icon:"🎙️", color:"#ec4899", category:"judicial",
    desc:"Madras HC · Shorthand 80wpm + Written Test",
    date:"2026-10-01", stage:"Written + Shorthand Test",
    total:100, marks:150,
    sections:[
      { id:"gs",       name:"General Studies",  icon:"📚", qs:50, marks:75, std:"Degree" },
      { id:"tamil",    name:"General Tamil",    icon:"🔤", qs:30, marks:45, std:"SSLC"   },
      { id:"court_proc",name:"Court Procedures",icon:"🏛️", qs:20, marks:30, std:"Basic"  }
    ]
  },
  "District Court (Junior Assistant)": {
    icon:"🗂️", color:"#6366f1", category:"judicial",
    desc:"Madras HC · Degree + Computer Knowledge",
    date:"2026-10-01", stage:"Written + Computer Test",
    total:100, marks:150,
    sections:[
      { id:"gs",       name:"General Studies",  icon:"📚", qs:50, marks:75, std:"Degree" },
      { id:"tamil",    name:"General Tamil",    icon:"🔤", qs:30, marks:45, std:"SSLC"   },
      { id:"court_proc",name:"Court Procedures",icon:"🏛️", qs:20, marks:30, std:"Basic"  }
    ]
  }
};

// ═══════════════════════════════════════════════════════
//  QUESTION BANKS
// ═══════════════════════════════════════════════════════
const QBank = {
  gs: [
    { q:"Which article abolishes untouchability?", opts:["Art 14","Art 17","Art 19","Art 21"], ans:1, topic:"Constitution", diff:"medium", year:2022, freq:6 },
    { q:"The Kaveri river originates from:", opts:["Kerala","Karnataka","Tamil Nadu","Andhra Pradesh"], ans:1, topic:"Geography", diff:"easy", year:2023, freq:7 },
    { q:"Who is known as 'Iron Man of India'?", opts:["Nehru","Gandhi","Patel","Bose"], ans:2, topic:"History", diff:"easy", year:2023, freq:7 },
    { q:"Quit India Movement was launched in:", opts:["1940","1942","1944","1946"], ans:1, topic:"History", diff:"easy", year:2022, freq:8 },
    { q:"RBI was established in:", opts:["1934","1935","1947","1950"], ans:1, topic:"Economy", diff:"medium", year:2022, freq:5 },
    { q:"73rd Amendment relates to:", opts:["Fundamental Rights","Panchayati Raj","Emergency","Language"], ans:1, topic:"Polity", diff:"medium", year:2021, freq:6 },
    { q:"ISRO headquarters is in:", opts:["Mumbai","Bangalore","Chennai","Delhi"], ans:1, topic:"Science", diff:"easy", year:2023, freq:6 },
    { q:"Which amendment added 'Secular' to Preamble?", opts:["42nd","44th","73rd","86th"], ans:0, topic:"Constitution", diff:"hard", year:2021, freq:3 },
    { q:"Brihadeeswarar Temple was built by:", opts:["Rajendra I","Rajaraja I","Karikala","Kulottunga"], ans:1, topic:"History", diff:"medium", year:2022, freq:5 },
    { q:"Right to Education article:", opts:["Art 21","Art 21A","Art 22","Art 23"], ans:1, topic:"Constitution", diff:"medium", year:2022, freq:5 },
    { q:"Which organ secretes insulin?", opts:["Liver","Kidney","Pancreas","Stomach"], ans:2, topic:"Science", diff:"easy", year:2023, freq:6 },
    { q:"Lok Sabha is dissolved by:", opts:["PM","Speaker","President","Vice President"], ans:2, topic:"Polity", diff:"medium", year:2022, freq:5 },
    { q:"Largest district in TN by area:", opts:["Chennai","Coimbatore","Dindigul","Villupuram"], ans:2, topic:"Geography", diff:"medium", year:2022, freq:4 },
    { q:"Black soil is best for which crop?", opts:["Rice","Cotton","Wheat","Jute"], ans:1, topic:"Geography", diff:"easy", year:2023, freq:6 },
    { q:"First Five Year Plan period:", opts:["1951-56","1956-61","1947-52","1950-55"], ans:0, topic:"Economy", diff:"medium", year:2021, freq:4 }
  ],
  tamil: [
    { q:"'குறுந்தொகை' எந்த வகையைச் சேர்ந்தது?", opts:["அகம்","புறம்","நீதி","பக்தி"], ans:0, topic:"Sangam Lit", diff:"easy", year:2023, freq:7 },
    { q:"திருக்குறளில் உள்ள குறள்களின் எண்ணிக்கை:", opts:["1000","1330","1080","1200"], ans:1, topic:"Thirukkural", diff:"easy", year:2023, freq:9 },
    { q:"'சிலப்பதிகாரம்' இயற்றியவர்:", opts:["திருவள்ளுவர்","இளங்கோ அடிகள்","கம்பர்","நக்கீரர்"], ans:1, topic:"Epics", diff:"easy", year:2022, freq:6 },
    { q:"உயிர் எழுத்துக்கள் எத்தனை?", opts:["12","18","16","247"], ans:0, topic:"Grammar", diff:"easy", year:2023, freq:8 },
    { q:"மெய் எழுத்துக்கள் எத்தனை?", opts:["12","18","16","247"], ans:1, topic:"Grammar", diff:"easy", year:2022, freq:7 },
    { q:"'தொல்காப்பியம்' இயற்றியவர்:", opts:["திருவள்ளுவர்","தொல்காப்பியர்","நக்கீரர்","உருத்திரசன்மர்"], ans:1, topic:"Grammar", diff:"easy", year:2022, freq:8 },
    { q:"திருக்குறளில் 'பொருட்பால்' அதிகாரங்கள்:", opts:["38","70","25","133"], ans:1, topic:"Thirukkural", diff:"medium", year:2021, freq:4 },
    { q:"'மணிமேகலை' இயற்றியவர்:", opts:["இளங்கோ","சீத்தலைச் சாத்தனார்","கம்பர்","திருவள்ளுவர்"], ans:1, topic:"Epics", diff:"medium", year:2022, freq:5 },
    { q:"'ஐந்திணை' என்பது எதை குறிக்கும்?", opts:["ஐந்து வகை நிலங்கள்","ஐந்து வகை மரங்கள்","ஐந்து வகை பூக்கள்","ஐந்து வகை பறவைகள்"], ans:0, topic:"Sangam Lit", diff:"medium", year:2022, freq:5 },
    { q:"'கம்பராமாயணம்' இயற்றியவர்:", opts:["திருவள்ளுவர்","கம்பர்","இளங்கோ","சேக்கிழார்"], ans:1, topic:"Epics", diff:"easy", year:2023, freq:6 },
    { q:"எட்டுத்தொகை நூல்களில் சேராதது:", opts:["குறுந்தொகை","புறநானூறு","திருக்குறள்","அகநானூறு"], ans:2, topic:"Sangam Lit", diff:"medium", year:2021, freq:5 },
    { q:"'நன்னூல்' எந்த இலக்கண வகை?", opts:["எழுத்து","சொல்","பொருள்","யாப்பு"], ans:1, topic:"Grammar", diff:"hard", year:2021, freq:4 }
  ],
  apt: [
    { q:"If 5x + 3 = 28, then x = ?", opts:["4","5","6","7"], ans:1, topic:"Algebra", diff:"easy", year:2023, freq:6 },
    { q:"15% of 200 = ?", opts:["25","30","35","40"], ans:1, topic:"Percentage", diff:"easy", year:2022, freq:7 },
    { q:"Find odd one: 2, 4, 6, 9, 10", opts:["2","4","9","10"], ans:2, topic:"Series", diff:"easy", year:2023, freq:6 },
    { q:"Train travels 360 km in 4 hours. Speed:", opts:["80","90","70","100"], ans:1, topic:"Speed", diff:"easy", year:2022, freq:5 },
    { q:"Next in series: 1, 4, 9, 16, __", opts:["20","25","24","36"], ans:1, topic:"Series", diff:"easy", year:2022, freq:7 },
    { q:"Average of 10,20,30,40,50:", opts:["25","30","35","40"], ans:1, topic:"Average", diff:"easy", year:2023, freq:6 },
    { q:"Simple interest on ₹1000 @ 10% for 2 years:", opts:["₹150","₹200","₹250","₹100"], ans:1, topic:"Interest", diff:"easy", year:2023, freq:5 },
    { q:"Monday + 100 days = ?", opts:["Monday","Tuesday","Wednesday","Thursday"], ans:2, topic:"Calendar", diff:"medium", year:2021, freq:4 },
    { q:"A is B's brother. B is C's sister. C is A's?", opts:["Brother","Sister","Sibling","Cannot determine"], ans:3, topic:"Relations", diff:"medium", year:2022, freq:5 },
    { q:"₹500 at 8% simple interest for 3 years:", opts:["₹100","₹120","₹140","₹160"], ans:1, topic:"Interest", diff:"medium", year:2022, freq:4 }
  ],
  law_prelim: [
    { q:"CPC stands for:", opts:["Code of Civil Procedure","Code of Criminal Procedure","Civil Court Practice","None"], ans:0, topic:"CPC", diff:"easy", year:2023, freq:8 },
    { q:"CrPC stands for:", opts:["Code of Civil Procedure","Code of Criminal Procedure","Criminal Court Practice","None"], ans:1, topic:"CrPC", diff:"easy", year:2023, freq:8 },
    { q:"Indian Evidence Act was enacted in:", opts:["1872","1882","1860","1908"], ans:0, topic:"Evidence", diff:"medium", year:2022, freq:7 },
    { q:"Under CPC, the limitation for filing a civil suit is generally:", opts:["1 year","3 years","10 years","No limit"], ans:1, topic:"CPC", diff:"medium", year:2022, freq:6 },
    { q:"FIR stands for:", opts:["Final Inquiry Report","First Information Report","Formal Investigation Register","None"], ans:1, topic:"CrPC", diff:"easy", year:2023, freq:9 },
    { q:"Section 302 IPC deals with:", opts:["Theft","Murder","Cheating","Robbery"], ans:1, topic:"IPC", diff:"easy", year:2023, freq:8 },
    { q:"Habeas Corpus writ is issued for:", opts:["Protecting property","Illegal detention","Tax disputes","Contract breach"], ans:1, topic:"Constitution", diff:"medium", year:2022, freq:7 },
    { q:"Which Article gives power to SC to issue writs?", opts:["Art 19","Art 21","Art 32","Art 226"], ans:2, topic:"Constitution", diff:"medium", year:2021, freq:6 },
    { q:"Res Judicata principle is in CPC Section:", opts:["Section 11","Section 9","Section 51","Section 96"], ans:0, topic:"CPC", diff:"hard", year:2021, freq:4 },
    { q:"Section 138 of Negotiable Instruments Act deals with:", opts:["Cheque bounce","Promissory note","Bill of exchange","Mortgage"], ans:0, topic:"NI Act", diff:"medium", year:2022, freq:5 },
    { q:"Under Indian Evidence Act, confession to police is:", opts:["Admissible","Not admissible","Admissible with conditions","Depends on case"], ans:1, topic:"Evidence", diff:"medium", year:2022, freq:6 },
    { q:"Bail is a matter of right in:", opts:["Non-bailable offences","Bailable offences","All offences","None"], ans:1, topic:"CrPC", diff:"easy", year:2023, freq:7 },
    { q:"The principle of 'audi alteram partem' means:", opts:["No bias","Hear both sides","Written orders","Public hearing"], ans:1, topic:"Natural Justice", diff:"medium", year:2021, freq:5 },
    { q:"A decree is defined in CPC under:", opts:["Section 2(2)","Section 2(9)","Section 2(14)","Section 2(11)"], ans:0, topic:"CPC", diff:"hard", year:2020, freq:3 },
    { q:"Charge sheet is filed under which section of CrPC?", opts:["Section 154","Section 161","Section 173","Section 190"], ans:2, topic:"CrPC", diff:"hard", year:2021, freq:4 }
  ],
  court_proc: [
    { q:"A summons in a civil case is issued under CPC Section:", opts:["Section 27","Section 11","Section 51","Section 96"], ans:0, topic:"Court Procedure", diff:"medium", year:2022, freq:5 },
    { q:"Which writ is used to stop lower court proceedings?", opts:["Certiorari","Prohibition","Mandamus","Quo Warranto"], ans:1, topic:"Writs", diff:"medium", year:2022, freq:5 },
    { q:"Court fee for filing a plaint is governed by:", opts:["CPC","Court Fees Act 1870","Evidence Act","IPC"], ans:1, topic:"Court Filing", diff:"medium", year:2021, freq:4 },
    { q:"A vakalatnama is:", opts:["Court order","Power of attorney for advocate","Bail document","Summons"], ans:1, topic:"Court Procedure", diff:"easy", year:2023, freq:6 },
    { q:"Certified copy of court order is obtained from:", opts:["Police Station","Court Registry","Collector Office","Tehsildar"], ans:1, topic:"Court Records", diff:"easy", year:2023, freq:5 },
    { q:"Typist in court prepares:", opts:["Judgments only","Correspondence & records","Only charge sheets","Appeal documents only"], ans:1, topic:"Court Staff Role", diff:"easy", year:2022, freq:6 },
    { q:"Execution of a decree is governed by CPC:", opts:["Order 21","Order 11","Order 7","Order 37"], ans:0, topic:"CPC Execution", diff:"hard", year:2021, freq:3 },
    { q:"A process server's duty is:", opts:["Passing judgments","Serving summons/notices","Maintaining accounts","Filing appeals"], ans:1, topic:"Court Staff Role", diff:"easy", year:2023, freq:7 }
  ],
  cpc_crpc: [
    { q:"Plaint is filed in a civil court under CPC:", opts:["Order 7","Order 5","Order 11","Order 21"], ans:0, topic:"CPC", diff:"medium", year:2022, freq:5 },
    { q:"Bail in non-bailable offence is granted by:", opts:["Police","Magistrate/Court","Sessions Court only","High Court only"], ans:1, topic:"CrPC", diff:"medium", year:2021, freq:5 },
    { q:"Section 164 CrPC deals with:", opts:["Arrest","Recording of confessions by Magistrate","Bail","Charge framing"], ans:1, topic:"CrPC", diff:"hard", year:2021, freq:4 },
    { q:"Interlocutory order in CPC means:", opts:["Final judgment","Temporary/interim order","Appeal order","Execution order"], ans:1, topic:"CPC", diff:"medium", year:2022, freq:4 },
    { q:"Under Section 482 CrPC, inherent powers vest in:", opts:["Magistrate","Sessions Court","High Court","Supreme Court"], ans:2, topic:"CrPC", diff:"hard", year:2020, freq:3 }
  ],
  civil_judg: [
    { q:"In a judgment, 'ratio decidendi' means:", opts:["Obiter dicta","Legal reason for decision","Facts of case","Relief granted"], ans:1, topic:"Judgment Writing", diff:"hard", year:2021, freq:3 },
    { q:"Issues in a civil case are framed under CPC:", opts:["Order 14","Order 7","Order 21","Order 11"], ans:0, topic:"Civil Procedure", diff:"hard", year:2020, freq:2 },
    { q:"A preliminary decree is passed in cases of:", opts:["Partition suit","Criminal case","Appeal only","Execution only"], ans:0, topic:"Civil Decree", diff:"hard", year:2021, freq:3 }
  ],
  crim_judg: [
    { q:"Conviction and sentence is recorded in:", opts:["Judgment","Charge sheet","FIR","Remand order"], ans:0, topic:"Criminal Judgment", diff:"medium", year:2022, freq:4 },
    { q:"Acquittal order in a criminal case means:", opts:["Punishment given","Accused set free","Case transferred","Bail cancelled"], ans:1, topic:"Criminal Procedure", diff:"easy", year:2023, freq:5 },
    { q:"Section 313 CrPC gives accused right to:", opts:["Bail","Be heard before judgment","Appeal","Legal aid"], ans:1, topic:"CrPC Rights", diff:"hard", year:2021, freq:3 }
  ]
};

// ═══════════════════════════════════════════════════════
//  STUDY TOPICS
// ═══════════════════════════════════════════════════════
const TOPICS = {
  tnpsc: [
    { t:"Indian Constitution", ch:"Polity",          w:12.1, f:62, p:"high"  },
    { t:"Tamil Nadu Curr. Affairs", ch:"Current Affairs",w:10.8,f:55, p:"high"  },
    { t:"Tamil Nadu Geography",  ch:"Geography",       w:10.5, f:53, p:"high"  },
    { t:"Thirukkural",           ch:"Tamil Lit",        w:11.3, f:58, p:"high"  },
    { t:"Modern India",          ch:"History",          w:11.4, f:58, p:"high"  },
    { t:"Govt Schemes",          ch:"Economy",          w:11.2, f:57, p:"high"  },
    { t:"Sangam Literature",     ch:"Tamil Lit",        w:9.8,  f:50, p:"high"  },
    { t:"Ancient Tamil Nadu",    ch:"History",          w:9.2,  f:47, p:"medium"},
    { t:"Parliament",            ch:"Polity",           w:9.4,  f:48, p:"medium"},
    { t:"TN Economy",            ch:"Economy",          w:9.1,  f:46, p:"medium"},
    { t:"Tamil Grammar",         ch:"Tamil Grammar",    w:8.4,  f:43, p:"medium"},
    { t:"Biology & Health",      ch:"Science",          w:8.2,  f:42, p:"medium"},
    { t:"Banking & Finance",     ch:"Economy",          w:6.3,  f:32, p:"low"   },
    { t:"Physics Basics",        ch:"Science",          w:5.8,  f:30, p:"low"   }
  ],
  judicial: [
    { t:"Code of Civil Procedure (CPC)", ch:"Procedural Law",  w:18.5, f:90, p:"high"  },
    { t:"Code of Criminal Procedure (CrPC)", ch:"Procedural Law", w:17.2, f:84, p:"high"},
    { t:"Indian Evidence Act 1872",      ch:"Evidence Law",    w:15.8, f:77, p:"high"  },
    { t:"Indian Penal Code (IPC)",       ch:"Substantive Law", w:14.3, f:70, p:"high"  },
    { t:"Constitution – Writs & Art 32/226", ch:"Constitutional Law", w:13.1, f:64, p:"high" },
    { t:"Contract Act 1872",             ch:"Civil Law",       w:10.5, f:51, p:"medium"},
    { t:"Transfer of Property Act",      ch:"Civil Law",       w:8.9,  f:43, p:"medium"},
    { t:"Judgment Writing (Civil)",      ch:"Skills",          w:8.2,  f:40, p:"medium"},
    { t:"Judgment Writing (Criminal)",   ch:"Skills",          w:7.8,  f:38, p:"medium"},
    { t:"Court Procedures & Filing",     ch:"Court Practice",  w:7.4,  f:36, p:"medium"},
    { t:"Limitation Act",                ch:"Civil Law",       w:5.6,  f:27, p:"low"   },
    { t:"Negotiable Instruments Act",    ch:"Commercial Law",  w:5.2,  f:25, p:"low"   }
  ]
};

const FLASHCARDS = [
  { cat:"tnpsc", front:"திருக்குறள் – 3 Sections",        back:"அறம் (Virtue) → 38 அதிகாரம்\nபொருள் (Wealth) → 70 அதிகாரம்\nஇன்பம் (Love) → 25 அதிகாரம்\nTotal: 133 chapters · 1330 kurals" },
  { cat:"tnpsc", front:"Fundamental Rights – Key Articles", back:"14→Equality  15→No Discrimination\n17→Abolish Untouchability\n19→Six Freedoms  21→Life & Liberty\n21A→Free Education (86th Amend)\n32→Constitutional Remedies (Heart of Const.)" },
  { cat:"tnpsc", front:"Tamil Nadu Rivers (N→S)",           back:"Palar → Cheyyar → Ponnaiyar\n→ Kaveri (765 km, longest in TN)\n→ Vellar → Vaigai\n→ Tamirabarani\nTrick: PCP → K → VVT" },
  { cat:"tnpsc", front:"73rd Amendment – Panchayati Raj",  back:"Year: 1992 | In force: 1993\n3-Tier: Gram Panchayat → Block → Zila\nWomen: 1/3 seats reserved\n11th Schedule: 29 subjects\nTerm: 5 years" },
  { cat:"tnpsc", front:"ஐந்திணை – Five Landscapes",        back:"குறிஞ்சி (Hills) → காதல் (Love)\nமுல்லை (Forest) → இரங்கல்\nமருதம் (Plains/Fields) → ஊடல்\nநெய்தல் (Coast) → இரங்கல்\nபாலை (Desert) → பிரிவு (Separation)" },
  { cat:"judicial", front:"Writs – 5 Types (Art 32/226)",  back:"H – Habeas Corpus (Illegal detention)\nM – Mandamus (Compel public duty)\nP – Prohibition (Stop lower court)\nC – Certiorari (Quash lower court order)\nQ – Quo Warranto (Authority to hold office)\nTrick: HM PCQ → 'He Might Prevent Court Quickly'" },
  { cat:"judicial", front:"CPC Key Orders",                 back:"Order 1 → Parties to suit\nOrder 7 → Plaint\nOrder 8 → Written Statement\nOrder 14 → Framing of Issues\nOrder 21 → Execution of Decree\nOrder 39 → Temporary Injunction\nTrick: '7 files Plaint, 8 Replies, 14 Issues, 21 Executes'" },
  { cat:"judicial", front:"CrPC Critical Sections",         back:"154 → FIR registration\n161 → Statement of witness\n164 → Confession before Magistrate\n173 → Final Report / Charge Sheet\n313 → Accused examination\n482 → High Court inherent powers\nTrick: 'FIR 154, Confession 164, Chargesheet 173'" },
  { cat:"judicial", front:"Indian Evidence Act – Key Rules", back:"Sec 3 → Definitions (Fact, Relevant fact)\nSec 24 → Confession caused by threat EXCLUDED\nSec 25 → Confession to police NOT admissible\nSec 45 → Expert opinion (Opinion evidence)\nSec 65B → Electronic evidence certificate\nTrick: '25 = Police confession inadmissible always!'" },
  { cat:"judicial", front:"IPC – Key Sections",             back:"Sec 302 → Murder (Life/Death)\nSec 304 → Culpable homicide\nSec 307 → Attempt to murder\nSec 376 → Rape\nSec 420 → Cheating\nSec 498A → Cruelty to wife\nSec 500 → Defamation\nTrick: '302 Murder · 420 Cheat · 498A Wife Protection'" }
];

// ─── API ───
async function callAI(system, user, onChunk) {
  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method:"POST", headers:{"Content-Type":"application/json"},
    body: JSON.stringify({ model:"claude-sonnet-4-20250514", max_tokens:1000, stream:true, system, messages:[{role:"user",content:user}] })
  });
  if (!res.ok) throw new Error("API error");
  const reader = res.body.getReader(); const dec = new TextDecoder(); let buf="";
  while(true) {
    const {done,value} = await reader.read(); if(done) break;
    buf += dec.decode(value,{stream:true});
    const lines = buf.split("\n"); buf = lines.pop();
    for(const line of lines) {
      if(line.startsWith("data: ")) try { const p=JSON.parse(line.slice(6)); if(p.delta?.text) onChunk(p.delta.text); } catch{}
    }
  }
}

// ─── HELPERS ───
function MDText({text}) {
  if(!text) return null;
  return <div style={{lineHeight:1.75,fontSize:13}}>{text.split("\n").map((l,i)=>{
    if(l.startsWith("# ")) return <h2 key={i} style={{color:"#ffd700",margin:"14px 0 6px",fontSize:16}}>{l.slice(2)}</h2>;
    if(l.startsWith("## ")) return <h3 key={i} style={{color:"#f5a623",margin:"10px 0 4px",fontSize:14}}>{l.slice(3)}</h3>;
    if(l.startsWith("- ")||l.startsWith("• ")) return <div key={i} style={{display:"flex",gap:8,margin:"3px 0"}}><span style={{color:"#7c3aed",flexShrink:0}}>▸</span><span>{l.slice(2)}</span></div>;
    if(/^\d+\./.test(l)) return <div key={i} style={{display:"flex",gap:8,margin:"3px 0"}}><span style={{color:"#60a5fa",flexShrink:0,fontWeight:700}}>{l.match(/^\d+/)[0]}.</span><span>{l.replace(/^\d+\.\s*/,"")}</span></div>;
    if(l==="") return <div key={i} style={{height:6}}/>;
    return <p key={i} style={{margin:"3px 0"}}>{l}</p>;
  })}</div>;
}
function Bar({v,max,color}) {
  return <div style={{background:"#0d0d2a",borderRadius:4,height:7,flex:1,overflow:"hidden"}}><div style={{width:`${Math.round(v/max*100)}%`,height:"100%",background:color,borderRadius:4,transition:"width 0.8s ease"}}/></div>;
}

// ─── PRINT UTILS ───
function printHTML(title, body) {
  const w = window.open("","_blank");
  w.document.write(`<!DOCTYPE html><html><head><meta charset="UTF-8"/><title>${title}</title>
  <style>body{font-family:'Segoe UI',Arial,sans-serif;padding:30px;color:#000;max-width:800px;margin:0 auto}
  h1{color:#4a0080;border-bottom:3px solid #4a0080;padding-bottom:8px}h2{color:#1a3a7a;margin-top:18px;border-left:4px solid #1a3a7a;padding-left:8px}
  h3{color:#1a5a2a}.q{background:#f5f5ff;border:1px solid #ddd;border-radius:8px;padding:12px;margin:10px 0;page-break-inside:avoid}
  .correct{color:#006600;font-weight:bold}.badge{background:#e8e0ff;color:#4a0080;padding:2px 8px;border-radius:10px;font-size:12px}
  table{width:100%;border-collapse:collapse;margin:12px 0}th{background:#4a0080;color:#fff;padding:8px;text-align:left}
  td{border:1px solid #ddd;padding:8px}tr:nth-child(even){background:#f9f9f9}
  .law{background:#fff8e1;border-left:4px solid #f59e0b;padding:10px;margin:8px 0;border-radius:4px}
  .noprint{text-align:center;margin-bottom:20px}@media print{.noprint{display:none}}
  .footer{text-align:center;color:#666;font-size:11px;margin-top:30px;border-top:1px solid #ddd;padding-top:10px}
  </style></head><body>
  <div class="noprint"><button onclick="window.print()" style="background:#4a0080;color:#fff;padding:12px 30px;border:none;border-radius:8px;font-size:16px;cursor:pointer">🖨️ Print / Save PDF</button>
  <button onclick="window.close()" style="background:#666;color:#fff;padding:12px 20px;border:none;border-radius:8px;font-size:16px;cursor:pointer;margin-left:10px">✕ Close</button></div>
  ${body}<div class="footer">TNPSC Guru AI · tnpscguru.vercel.app · வெற்றி நிச்சயம்! ⚖️🎯</div></body></html>`);
  w.document.close();
}

function printNotes(topic, content) {
  printHTML(`Notes - ${topic.t}`, `<h1>📚 Study Notes – ${topic.t}</h1>
  <p><strong>Chapter:</strong> ${topic.ch} | <strong>Weight:</strong> ${topic.w}% | <strong>Previous Qs:</strong> ${topic.f}</p><hr/>
  ${content.split("\n").map(l=>{
    if(l.startsWith("# ")) return `<h2>${l.slice(2)}</h2>`;
    if(l.startsWith("## ")) return `<h3>${l.slice(3)}</h3>`;
    if(l.startsWith("- ")||l.startsWith("• ")) return `<p>▸ ${l.slice(2)}</p>`;
    return l===""?"<br/>":`<p>${l}</p>`;
  }).join("")}`);
}

function printTest(examName, section, qs, ans, submitted) {
  const score = submitted ? qs.filter((q,i)=>ans[i]===q.ans).length : null;
  printHTML(`${examName} – ${section} Test`, `<h1>${examName} – ${section} Mock Test</h1>
  <p><strong>Questions:</strong> ${qs.length} | <strong>Date:</strong> ${new Date().toLocaleDateString()}
  ${score!==null?` | <strong>Score: ${score}/${qs.length} (${Math.round(score/qs.length*100)}%)</strong>`:""}</p><hr/>
  ${qs.map((q,i)=>`<div class="q"><p><strong>Q${i+1}.</strong> ${q.q} <span class="badge">${q.diff}</span></p>
  <div style="margin:8px 0 0 12px">${q.opts.map((o,j)=>`<p class="${submitted&&j===q.ans?"correct":""}">${["A","B","C","D"][j]}. ${o}${submitted&&j===q.ans?" ✓":""}${submitted&&ans[i]===j&&j!==q.ans?" ✗ (your answer)":""}</p>`).join("")}</div>
  ${submitted?`<p style="color:#006600;font-size:12px">Correct Answer: <strong>${q.opts[q.ans]}</strong>${q.year?` | Year: ${q.year}`:""}</p>`:""}</div>`).join("")}`);
}

function printWeightage(category) {
  const items = TOPICS[category] || [];
  const high = items.filter(t=>t.p==="high"), med=items.filter(t=>t.p==="medium"), low=items.filter(t=>t.p==="low");
  const tbl = (rows,label,color) => rows.length===0?"":
    `<h2 style="color:${color}">${label}</h2><table><tr><th>Topic</th><th>Chapter</th><th>Weight %</th><th>Prev Qs</th></tr>
    ${rows.map(r=>`<tr><td>${r.t}</td><td>${r.ch}</td><td>${r.w}%</td><td>${r.f}</td></tr>`).join("")}</table>`;
  printHTML(`${category.toUpperCase()} Topic Weightage`,
    `<h1>📊 ${category.toUpperCase()} Weightage Analysis</h1><p>Based on last 10 years PYQs</p>
    ${tbl(high,"🔴 HIGH PRIORITY (Top 20%)","#cc0000")}${tbl(med,"🟡 MEDIUM PRIORITY","#cc8800")}${tbl(low,"⚫ LOW PRIORITY","#444")}`);
}

function printFlashcards(cat) {
  const cards = FLASHCARDS.filter(c=>cat==="all"||c.cat===cat);
  printHTML("Flashcards – TNPSC Guru", `<h1>🃏 Flashcards – ${cat.toUpperCase()}</h1>
  ${cards.map((c,i)=>`<div class="q"><p><strong>Card ${i+1} ❓</strong></p>
  <p style="font-size:15px;font-weight:bold;color:#4a0080">${c.front}</p><hr style="border:1px dashed #aaa"/>
  <p><strong>💡 Answer:</strong></p><p style="white-space:pre-line">${c.back}</p></div>`).join("")}`);
}

// ═══════════════════════════════════════════════════════
//  MAIN APP
// ═══════════════════════════════════════════════════════
export default function App() {
  const [screen, setScreen] = useState("dashboard");
  const [activeExams, setActiveExams] = useState(new Set(["Group 2A","Group 4"]));
  const [xp, setXp] = useState(0);
  const [done, setDone] = useState(new Set());
  const [hours, setHours] = useState(3);
  const [tests, setTests] = useState([]);
  const [catFilter, setCatFilter] = useState("all"); // "all"|"tnpsc"|"judicial"
  const [fcCat, setFcCat] = useState("all");

  // Study
  const [selTopic, setSelTopic] = useState(null);
  const [noteText, setNoteText] = useState("");
  const [noteLoad, setNoteLoad] = useState(false);

  // Test
  const [testExam, setTestExam] = useState("Group 4");
  const [testSec, setTestSec] = useState(null);
  const [testQs, setTestQs] = useState([]);
  const [testAns, setTestAns] = useState({});
  const [testDone, setTestDone] = useState(false);

  // Flashcard
  const [ci, setCi] = useState(0);
  const [flip, setFlip] = useState(false);

  // Planner
  const [plan, setPlan] = useState("");
  const [planLoad, setPlanLoad] = useState(false);

  // Tutor
  const [chat, setChat] = useState([{r:"a",t:"வணக்கம்! ⚖️🎓 I'm your TNPSC + Judicial Prep AI Tutor.\n\nI can help you with:\n• TNPSC Group 2A & Group 4\n• Civil Judge preparation\n• District Court posts (Typist, Steno, Junior Assistant)\n• Legal topics: CPC, CrPC, Evidence Act, IPC\n\nAsk me anything!"}]);
  const [msg, setMsg] = useState("");
  const [chatLoad, setChatLoad] = useState(false);
  const endRef = useRef(null);
  useEffect(()=>{endRef.current?.scrollIntoView({behavior:"smooth"});},[chat]);

  const accuracy = tests.length ? Math.round(tests.reduce((a,t)=>a+t.correct/t.total*100,0)/tests.length) : 0;

  const S = {
    app:{minHeight:"100vh",background:"#080818",color:"#ddd8f0",fontFamily:"'Segoe UI',system-ui,sans-serif",fontSize:14},
    hdr:{background:"linear-gradient(135deg,#180430 0%,#0a1840 100%)",padding:"12px 14px",display:"flex",justifyContent:"space-between",alignItems:"center",borderBottom:"1px solid #2a1f5a",position:"sticky",top:0,zIndex:100},
    nav:{display:"flex",gap:2,padding:"8px 10px",overflowX:"auto",borderBottom:"1px solid #151530",background:"#0d0d24"},
    nb:a=>({padding:"6px 10px",borderRadius:20,border:"none",cursor:"pointer",fontSize:12,fontWeight:700,whiteSpace:"nowrap",background:a?"#7c3aed":"transparent",color:a?"#fff":"#6660a0"}),
    card:{background:"#10102a",border:"1px solid #1c1c3e",borderRadius:12,padding:14,marginBottom:12},
    btn:(c="#7c3aed")=>({padding:"10px 18px",background:c,color:"#fff",border:"none",borderRadius:8,cursor:"pointer",fontWeight:700,fontSize:13}),
    sm:(c="#7c3aed")=>({padding:"6px 12px",background:c,color:"#fff",border:"none",borderRadius:6,cursor:"pointer",fontWeight:600,fontSize:12}),
    bx:c=>({border:`1px solid ${c}33`,borderRadius:12,padding:14,background:c+"11",textAlign:"center"}),
    pg:{padding:"0 12px 80px",maxWidth:480,margin:"0 auto"},
    inp:{width:"100%",background:"#1a1a38",border:"1px solid #2a2a50",borderRadius:8,padding:"10px 12px",color:"#ddd8f0",fontSize:14,outline:"none",boxSizing:"border-box"},
    pClr:{high:"#ef4444",medium:"#f59e0b",low:"#6b7280"}
  };

  const EXAM_COLORS = {"Group 2A":"#7c3aed","Group 4":"#0ea5e9","Civil Judge":"#f59e0b","District Court (Typist)":"#10b981","District Court (Steno)":"#ec4899","District Court (Junior Assistant)":"#6366f1"};

  // ── STUDY ──
  async function study(t) {
    setSelTopic(t); setNoteText(""); setNoteLoad(true); setScreen("study");
    const isLaw = t.ch && (t.ch.includes("Law")||t.ch.includes("Procedure")||t.ch.includes("Court")||t.ch.includes("Skills"));
    try {
      await callAI(
        isLaw
          ? `You are an expert Tamil Nadu Judicial Service exam coach. Generate focused study notes for law topics.
Format:
# [Topic]
## Simple Explanation (2-3 sentences, plain language)
## Key Provisions / Sections (bullet list, max 8)
## Important Cases (if any, 2-3 lines)
## Exam Trick / Memory Aid
Keep under 400 words. Be precise and exam-focused.`
          : `You are a TNPSC exam expert teacher. Generate focused study notes for Group 2A/4 exams.
Format:
# [Topic]
## Simple Explanation (2-3 sentences, school-level)
## Key Facts for Exam (bullet list, max 8)
## Memory Trick
## Important Numbers/Dates
Keep under 380 words. Include Tamil terms where relevant.`,
        `Explain "${t.t}" (Chapter: ${t.ch}) for exam preparation. Weight: ${t.w}%, Previous questions: ${t.f}`,
        c => setNoteText(p=>p+c)
      );
    } catch { setNoteText("⚠️ Could not load. Check internet."); }
    setNoteLoad(false);
  }

  // ── TEST ──
  function startTest(examName, secId) {
    setTestExam(examName); setTestSec(secId);
    const pool = secId==="all"
      ? Object.values(QBank).flat()
      : (QBank[secId] || []);
    const n = secId==="all" ? 25 : secId.includes("judg")||secId.includes("cpc_crpc") ? 5 : 12;
    setTestQs([...pool].sort(()=>Math.random()-0.5).slice(0,Math.min(n,pool.length)));
    setTestAns({}); setTestDone(false); setScreen("test");
  }

  function submitTest() {
    const correct = testQs.filter((q,i)=>testAns[i]===q.ans).length;
    setTests(p=>[...p,{date:new Date().toLocaleDateString(),total:testQs.length,correct,section:testSec,exam:testExam}]);
    setXp(p=>p+correct*10); setTestDone(true);
  }

  // ── TUTOR ──
  async function sendMsg() {
    if(!msg.trim()||chatLoad) return;
    const u=msg.trim(); setMsg("");
    setChat(p=>[...p,{r:"u",t:u}]); setChatLoad(true); let res="";
    const examsStr = [...activeExams].join(", ");
    try {
      await callAI(
        `You are an expert exam tutor for Tamil Nadu PSC and Tamil Nadu Judicial Service exams.
Student is preparing for: ${examsStr}.
Topics covered: TNPSC (Group 2A, Group 4) AND Judicial/Court posts (Civil Judge, District Court Typist/Steno/Junior Assistant).
For law questions: be precise about CPC, CrPC, Evidence Act, IPC sections.
For TNPSC: cover History, Geography, Polity, Economy, Tamil Language.
Give exam-focused, concise answers (under 200 words). Include section numbers for law questions.
Use Tamil for Tamil language questions. Motivate occasionally in Tamil.`,
        u,
        c=>{res+=c;setChat(p=>{const h=[...p];const last=h[h.length-1];if(last?.r==="a"&&last?.s)h[h.length-1]={r:"a",t:res,s:true};else h.push({r:"a",t:res,s:true});return h;});}
      );
    } catch {res="⚠️ Connection error. Try again.";}
    setChat(p=>{const h=[...p];h[h.length-1]={r:"a",t:res};return h;}); setChatLoad(false);
  }

  // ── PLANNER ──
  async function makePlan() {
    setPlanLoad(true); setPlan("");
    const examsStr = [...activeExams].join(" + ");
    try {
      await callAI(
        `You are an expert exam strategy coach for Tamil Nadu government exams. Create practical, realistic 7-day study plans.
Use Day 1, Day 2 format with morning/evening slots and specific topics.`,
        `Create a 7-day study plan for a student targeting: ${examsStr}.
Available time: ${hours} hours/day.
${[...activeExams].some(e=>EXAM_REGISTRY[e]?.category==="judicial") ? "Include: CPC, CrPC, Evidence Act, IPC for judicial exams." : ""}
${[...activeExams].some(e=>EXAM_REGISTRY[e]?.category==="tnpsc") ? "Include: Tamil, GS, Aptitude for TNPSC exams." : ""}
Include mock test day and revision slots. Keep it achievable.`,
        c=>setPlan(p=>p+c)
      );
    } catch {setPlan("⚠️ Could not generate. Try again.");}
    setPlanLoad(false);
  }

  // ──────────────────────────────────────────
  // SCREENS
  // ──────────────────────────────────────────

  const NAV = [
    {id:"dashboard",l:"🏠 Home"},{id:"exams",l:"🎯 Exams"},{id:"weightage",l:"📊 Topics"},
    {id:"topics",l:"📖 Study"},{id:"test-home",l:"✏️ Test"},{id:"flashcards",l:"🃏 Cards"},
    {id:"planner",l:"📅 Plan"},{id:"tutor",l:"🤖 Tutor"}
  ];

  // ── DASHBOARD ──
  const Dashboard = ()=>(
    <div style={S.pg}>
      <div style={{...S.card,background:"linear-gradient(135deg,#180430,#0a1840)",border:"1px solid #3a1f7a",marginTop:12}}>
        <div style={{display:"flex",justifyContent:"space-between"}}>
          <div>
            <div style={{fontSize:20,fontWeight:800,color:"#ffd700"}}>வணக்கம்! 🎯⚖️</div>
            <div style={{color:"#9990c0",fontSize:12,marginTop:3}}>Preparing: {[...activeExams].join(" + ")}</div>
          </div>
          <div style={{textAlign:"right"}}>
            <div style={{fontSize:22,fontWeight:800,color:"#ffd700"}}>⭐{xp}</div>
            <div style={{fontSize:10,color:"#6660a0"}}>XP</div>
          </div>
        </div>
        <button onClick={()=>setScreen("exams")} style={{...S.btn("#2a1a5a"),width:"100%",marginTop:12,fontSize:12}}>
          ⚙️ Change Target Exams
        </button>
      </div>

      {/* Countdown */}
      <div style={S.card}>
        <div style={{fontWeight:700,color:"#60a5fa",marginBottom:10}}>⏰ Exam Countdown</div>
        {Object.entries(EXAM_REGISTRY).filter(([k])=>[...activeExams].includes(k)).map(([name,e])=>{
          const days=Math.ceil((new Date(e.date)-new Date())/86400000);
          return(
            <div key={name} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"8px 0",borderBottom:"1px solid #1c1c3e"}}>
              <div>
                <div style={{fontWeight:700,fontSize:13}}>{e.icon} {name}</div>
                <div style={{fontSize:11,color:"#6660a0"}}>{e.stage}</div>
              </div>
              <div style={{textAlign:"right"}}>
                <div style={{fontSize:20,fontWeight:800,color:e.color}}>{days}</div>
                <div style={{fontSize:10,color:"#6660a0"}}>days left</div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Stats */}
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:12}}>
        {[
          {label:"Accuracy",val:`${accuracy}%`,color:"#4ade80"},
          {label:"Tests Done",val:tests.length,color:"#60a5fa"},
          {label:"Topics Done",val:done.size,color:"#f59e0b"},
          {label:"XP Earned",val:xp,color:"#a78bfa"}
        ].map(s=>(
          <div key={s.label} style={S.bx(s.color)}>
            <div style={{fontSize:24,fontWeight:800,color:s.color}}>{s.val}</div>
            <div style={{fontSize:11,color:s.color+"cc"}}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div style={S.card}>
        <div style={{fontWeight:700,color:"#ffd700",marginBottom:10}}>⚡ Quick Actions</div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}>
          {[
            {icon:"✏️",label:"Take a Test",action:()=>setScreen("test-home"),color:"#1e3a5f"},
            {icon:"🖨️",label:"Print Notes",action:()=>setScreen("weightage"),color:"#1a3a1a"},
            {icon:"🃏",label:"Flashcards",action:()=>setScreen("flashcards"),color:"#2a1f4a"},
            {icon:"🤖",label:"Ask AI Tutor",action:()=>setScreen("tutor"),color:"#1a2a3a"},
          ].map((a,i)=>(
            <button key={i} onClick={a.action} style={{...S.btn(a.color),textAlign:"left",padding:12}}>
              <div style={{fontSize:20}}>{a.icon}</div>
              <div style={{fontSize:12,marginTop:4}}>{a.label}</div>
            </button>
          ))}
        </div>
      </div>

      {tests.length>0&&(
        <div style={S.card}>
          <div style={{fontWeight:700,color:"#a78bfa",marginBottom:8}}>📈 Recent Tests</div>
          {tests.slice(-4).reverse().map((t,i)=>{
            const pct=Math.round(t.correct/t.total*100);
            return(
              <div key={i} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"7px 0",borderBottom:i<3?"1px solid #1c1c3e":"none"}}>
                <div>
                  <div style={{fontSize:12,fontWeight:600}}>{t.exam} · {t.section}</div>
                  <div style={{fontSize:11,color:"#6660a0"}}>{t.date}</div>
                </div>
                <span style={{fontWeight:800,color:pct>=70?"#4ade80":pct>=50?"#f59e0b":"#ef4444"}}>{t.correct}/{t.total} ({pct}%)</span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );

  // ── EXAM SELECTOR ──
  const ExamSelector = ()=>(
    <div style={S.pg}>
      <div style={{fontWeight:800,fontSize:16,color:"#ffd700",margin:"12px 0 4px"}}>🎯 Choose Your Target Exams</div>
      <div style={{fontSize:12,color:"#6660a0",marginBottom:14}}>Select one or more exams. App will customize content for you.</div>

      {[{label:"📋 TNPSC Exams",key:"tnpsc"},{label:"⚖️ Judicial / Court Exams",key:"judicial"}].map(cat=>(
        <div key={cat.key} style={S.card}>
          <div style={{fontWeight:700,color: cat.key==="judicial"?"#f59e0b":"#7c3aed",marginBottom:12,fontSize:15}}>{cat.label}</div>
          {Object.entries(EXAM_REGISTRY).filter(([,v])=>v.category===cat.key).map(([name,e])=>{
            const sel = activeExams.has(name);
            return(
              <div key={name} onClick={()=>{setActiveExams(p=>{const n=new Set(p);sel?n.delete(name):n.add(name);return n;})}}
                style={{display:"flex",alignItems:"flex-start",gap:12,padding:"12px",marginBottom:8,borderRadius:10,cursor:"pointer",
                  background:sel?"#12122e":"#0a0a20",border:`2px solid ${sel?e.color+"66":"#1c1c3e"}`,transition:"all 0.2s"}}>
                <div style={{fontSize:24,flexShrink:0}}>{e.icon}</div>
                <div style={{flex:1}}>
                  <div style={{fontWeight:700,fontSize:14,color:sel?e.color:"#ddd8f0"}}>{name}</div>
                  <div style={{fontSize:11,color:"#6660a0",marginTop:2}}>{e.desc}</div>
                  <div style={{fontSize:11,color:"#4a4870",marginTop:1}}>📅 {e.date} · {e.stage}</div>
                </div>
                <div style={{width:22,height:22,borderRadius:"50%",background:sel?e.color:"#1c1c3e",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,fontSize:12}}>{sel?"✓":""}</div>
              </div>
            );
          })}
        </div>
      ))}

      {/* Eligibility note */}
      <div style={{...S.card,background:"#0a1a2a",border:"1px solid #1e3a5f"}}>
        <div style={{fontWeight:700,color:"#60a5fa",marginBottom:8}}>📌 Eligibility Quick Check</div>
        {[
          {exam:"Group 2A / Group 4",req:"Any Degree"},
          {exam:"Civil Judge",req:"LLB Degree + 3 yrs practice OR Fresh Law Graduate"},
          {exam:"District Court Typist",req:"Degree + 40 wpm typing"},
          {exam:"District Court Steno",req:"Degree + 80 wpm shorthand + 45 wpm typing"},
          {exam:"Junior Assistant",req:"Degree + Computer Knowledge"},
        ].map((e,i)=>(
          <div key={i} style={{display:"flex",gap:10,marginBottom:6,fontSize:12}}>
            <span style={{color:"#f59e0b",flexShrink:0}}>▸</span>
            <span><strong style={{color:"#ddd8f0"}}>{e.exam}:</strong> <span style={{color:"#9990c0"}}>{e.req}</span></span>
          </div>
        ))}
      </div>
    </div>
  );

  // ── WEIGHTAGE ──
  const Weightage = ()=>{
    const [wCat,setWCat] = useState("tnpsc");
    const items = TOPICS[wCat]||[];
    return(
      <div style={S.pg}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",margin:"12px 0 10px"}}>
          <div style={{fontWeight:800,fontSize:16,color:"#ffd700"}}>📊 Topic Weightage</div>
          <button onClick={()=>printWeightage(wCat)} style={S.sm("#1a3a1a")}>🖨️ Print PDF</button>
        </div>
        <div style={{display:"flex",gap:8,marginBottom:12}}>
          {[{k:"tnpsc",l:"📋 TNPSC"},{k:"judicial",l:"⚖️ Judicial"}].map(c=>(
            <button key={c.k} onClick={()=>setWCat(c.k)} style={{...S.sm(c.k===wCat?"#7c3aed":"#1a1a38"),flex:1}}>{c.l}</button>
          ))}
        </div>
        {["high","medium","low"].map(p=>{
          const rows=items.filter(t=>t.p===p);
          const c=S.pClr[p];
          const label={high:"🔥 HIGH PRIORITY",medium:"⚡ MEDIUM",low:"📝 LOW"};
          return rows.length>0&&(
            <div key={p} style={{...S.card,borderColor:c+"44"}}>
              <div style={{fontWeight:700,color:c,marginBottom:10}}>{label[p]}</div>
              {rows.map((t,i)=>(
                <div key={i} style={{marginBottom:10}}>
                  <div style={{display:"flex",justifyContent:"space-between",marginBottom:3}}>
                    <div>
                      <span style={{fontSize:13,fontWeight:600}}>{t.t}</span>
                      <span style={{fontSize:11,color:"#6660a0",marginLeft:6}}>{t.ch}</span>
                    </div>
                    <div style={{display:"flex",gap:6,alignItems:"center",flexShrink:0}}>
                      <span style={{fontSize:11,background:c+"22",color:c,padding:"1px 7px",borderRadius:10}}>{t.f}Qs</span>
                      <span style={{fontSize:12,fontWeight:800,color:c}}>{t.w}%</span>
                    </div>
                  </div>
                  <div style={{display:"flex",gap:8,alignItems:"center"}}>
                    <Bar v={t.w} max={wCat==="judicial"?20:15} color={c}/>
                    <button onClick={()=>study(t)} style={S.sm(c+"33")}>Study</button>
                  </div>
                </div>
              ))}
            </div>
          );
        })}
      </div>
    );
  };

  // ── TOPICS ──
  const Topics = ()=>(
    <div style={S.pg}>
      <div style={{fontWeight:800,fontSize:16,color:"#ffd700",margin:"12px 0 8px"}}>📖 Study Modules</div>
      <div style={{display:"flex",gap:6,marginBottom:12}}>
        {[{k:"all",l:"All"},{k:"tnpsc",l:"📋 TNPSC"},{k:"judicial",l:"⚖️ Judicial"}].map(c=>(
          <button key={c.k} onClick={()=>setCatFilter(c.k)} style={{...S.sm(c.k===catFilter?"#7c3aed":"#1a1a38"),flex:1}}>{c.l}</button>
        ))}
      </div>
      {Object.entries(TOPICS).filter(([k])=>catFilter==="all"||k===catFilter).map(([cat,items])=>(
        <div key={cat} style={S.card}>
          <div style={{fontWeight:700,color:cat==="judicial"?"#f59e0b":"#7c3aed",marginBottom:10,fontSize:15}}>
            {cat==="judicial"?"⚖️ Judicial / Law Topics":"📋 TNPSC Topics"}
          </div>
          {items.map((t,i)=>{
            const isDone=done.has(t.t);
            const c=S.pClr[t.p];
            return(
              <div key={i} style={{display:"flex",alignItems:"center",gap:8,marginBottom:7,padding:"9px 10px",background:"#0a0a20",borderRadius:8,border:isDone?"1px solid #4ade8033":"1px solid #1c1c3e"}}>
                <div style={{flex:1,minWidth:0}}>
                  <div style={{fontSize:13,fontWeight:600,display:"flex",alignItems:"center",gap:5,flexWrap:"wrap"}}>
                    {isDone&&<span style={{color:"#4ade80"}}>✓</span>}
                    <span style={{overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{t.t}</span>
                    <span style={{fontSize:10,background:c+"22",color:c,padding:"1px 6px",borderRadius:10,flexShrink:0}}>{t.p}</span>
                  </div>
                  <div style={{fontSize:11,color:"#5550a0",marginTop:2}}>{t.f} prev Qs · {t.w}% weight</div>
                </div>
                <div style={{display:"flex",gap:5,flexShrink:0}}>
                  <button onClick={()=>study(t)} style={S.sm("#7c3aed")}>Study</button>
                  <button onClick={()=>{setDone(p=>{const n=new Set(p);isDone?n.delete(t.t):n.add(t.t);return n;});if(!isDone)setXp(p=>p+15);}} style={S.sm(isDone?"#0a2a0a":"#1a3a1a")}>{isDone?"✓":"Done"}</button>
                </div>
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );

  // ── STUDY CONTENT ──
  const StudyView = ()=>(
    <div style={S.pg}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginTop:12,marginBottom:8}}>
        <button onClick={()=>setScreen("topics")} style={S.sm("#1a1a38")}>← Back</button>
        {selTopic&&noteText&&<button onClick={()=>printNotes(selTopic,noteText)} style={S.sm("#1a3a1a")}>🖨️ Print Notes</button>}
      </div>
      {selTopic&&(
        <>
          <div style={S.card}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:12}}>
              <div>
                <div style={{fontWeight:800,fontSize:16,color:"#ffd700"}}>{selTopic.t}</div>
                <div style={{fontSize:12,color:"#6660a0",marginTop:3}}>{selTopic.ch} · {selTopic.f} PYQs · {selTopic.w}% weight</div>
              </div>
              <span style={{fontSize:11,background:S.pClr[selTopic.p]+"22",color:S.pClr[selTopic.p],padding:"2px 8px",borderRadius:10,fontWeight:700,flexShrink:0}}>{selTopic.p?.toUpperCase()}</span>
            </div>
            {noteLoad&&!noteText&&<div style={{textAlign:"center",padding:20,color:"#8880c0"}}>⚡ AI generating notes...</div>}
            <div style={{color:"#ccc8e8"}}><MDText text={noteText}/></div>
          </div>
          {/* Related PYQs */}
          {Object.values(QBank).flat().filter(q=>q.topic===selTopic.t||q.topic?.toLowerCase().includes(selTopic.ch?.toLowerCase()?.split(" ")[0])).slice(0,4).map((q,i)=>(
            <div key={i} style={{...S.card,background:"#0a0a20"}}>
              <div style={{fontSize:11,color:"#f59e0b",fontWeight:700,marginBottom:4}}>📋 PYQ {q.year}</div>
              <div style={{fontSize:13,fontWeight:600,marginBottom:6}}>{q.q}</div>
              {q.opts.map((o,j)=><div key={j} style={{fontSize:12,color:j===q.ans?"#4ade80":"#5550a0",padding:"2px 0"}}>{j===q.ans?"✓":"○"} {o}</div>)}
            </div>
          ))}
        </>
      )}
    </div>
  );

  // ── TEST HOME ──
  const TestHome = ()=>(
    <div style={S.pg}>
      <div style={{fontWeight:800,fontSize:16,color:"#ffd700",margin:"12px 0 8px"}}>✏️ Mock Test Engine</div>
      {Object.entries(EXAM_REGISTRY).filter(([k])=>[...activeExams].includes(k)).map(([name,e])=>(
        <div key={name} style={{...S.card,borderColor:e.color+"44"}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}>
            <div style={{fontWeight:800,color:e.color,fontSize:14}}>{e.icon} {name}</div>
            <span style={{fontSize:11,color:"#6660a0"}}>{e.total}Qs · {e.marks}M</span>
          </div>
          {/* Full mock */}
          <button onClick={()=>startTest(name,"all")} style={{...S.btn(e.color),width:"100%",marginBottom:8,padding:12,textAlign:"left",fontSize:13}}>
            🎯 Full Mock Test
          </button>
          {/* Section-wise */}
          <div style={{fontSize:12,color:"#8880c0",marginBottom:6}}>Section-wise:</div>
          {e.sections.map(sec=>(
            <div key={sec.id} style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"9px 12px",background:"#0a0a20",borderRadius:8,marginBottom:6}}>
              <div>
                <div style={{fontWeight:600,fontSize:13}}>{sec.icon} {sec.name}</div>
                <div style={{fontSize:11,color:"#5550a0"}}>{sec.qs}Qs · {sec.std}</div>
              </div>
              <div style={{display:"flex",gap:5}}>
                <button onClick={()=>startTest(name,sec.id)} style={S.sm(e.color)}>Start</button>
                <button onClick={()=>{startTest(name,sec.id);}} style={S.sm("#1a3a1a")} title="Print blank test">🖨️</button>
              </div>
            </div>
          ))}
        </div>
      ))}
    </div>
  );

  // ── TEST ──
  const TestView = ()=>{
    const examColor = EXAM_COLORS[testExam]||"#7c3aed";
    if(testDone){
      const score=testQs.filter((q,i)=>testAns[i]===q.ans).length;
      const pct=Math.round(score/testQs.length*100);
      const wrong=testQs.filter((q,i)=>testAns[i]!==q.ans);
      return(
        <div style={S.pg}>
          <div style={{...S.card,textAlign:"center",padding:24,marginTop:12}}>
            <div style={{fontSize:44}}>{pct>=70?"🎉":pct>=50?"👍":"💪"}</div>
            <div style={{fontSize:32,fontWeight:800,color:pct>=70?"#4ade80":pct>=50?"#f59e0b":"#ef4444",marginTop:8}}>{score}/{testQs.length}</div>
            <div style={{fontSize:16,fontWeight:700}}>{pct}%</div>
            <div style={{color:"#9990c0",marginTop:6,fontSize:13}}>
              {pct>=70?"Excellent! You're on track! 🔥":pct>=50?"Good – review wrong answers":"Keep going! நம்பிக்கையை விடாதே!"}
            </div>
          </div>
          <div style={{display:"flex",gap:8,marginBottom:12}}>
            <button onClick={()=>printTest(testExam,testSec,testQs,testAns,true)} style={{...S.btn("#1a3a1a"),flex:1}}>🖨️ Print Results</button>
            <button onClick={()=>startTest(testExam,testSec)} style={{...S.btn(examColor),flex:1}}>🔄 Retry</button>
          </div>
          {wrong.length>0&&(
            <div style={S.card}>
              <div style={{fontWeight:700,color:"#ef4444",marginBottom:10}}>❌ Review Wrong Answers</div>
              {wrong.slice(0,6).map((q,i)=>(
                <div key={i} style={{marginBottom:10,padding:10,background:"#1a0808",borderRadius:8,border:"1px solid #ef444422"}}>
                  <div style={{fontSize:13,fontWeight:600,marginBottom:4}}>{q.q}</div>
                  <div style={{fontSize:12,color:"#4ade80"}}>✓ {q.opts[q.ans]}</div>
                  {q.topic&&<div style={{fontSize:11,color:"#5550a0",marginTop:3}}>Topic: {q.topic}{q.year?` · ${q.year}`:""}</div>}
                </div>
              ))}
            </div>
          )}
          <button onClick={()=>setScreen("test-home")} style={{...S.btn("#1a1a38"),width:"100%",padding:13}}>← All Tests</button>
        </div>
      );
    }
    if(testQs.length===0) return null;
    const prog=Object.keys(testAns).length;
    return(
      <div style={S.pg}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",margin:"12px 0 6px"}}>
          <div>
            <div style={{fontWeight:800,fontSize:14,color:"#ffd700"}}>{testExam} · {testSec}</div>
            <div style={{fontSize:11,color:"#6660a0"}}>{prog}/{testQs.length} answered</div>
          </div>
          <button onClick={()=>printTest(testExam,testSec,testQs,{},false)} style={S.sm("#1a3a1a")}>🖨️ Print Blank</button>
        </div>
        <div style={{height:5,background:"#1a1a38",borderRadius:3,marginBottom:12}}>
          <div style={{width:`${(prog/testQs.length)*100}%`,height:"100%",background:examColor,borderRadius:3,transition:"width 0.3s"}}/>
        </div>
        {testQs.map((q,qi)=>(
          <div key={qi} style={{...S.card,border:testAns[qi]!==undefined?`1px solid ${examColor}44`:"1px solid #1c1c3e"}}>
            <div style={{fontSize:13,fontWeight:700,marginBottom:6,lineHeight:1.55}}>
              <span style={{color:examColor,marginRight:6}}>Q{qi+1}.</span>{q.q}
            </div>
            {q.topic&&<div style={{fontSize:11,color:"#4a4870",marginBottom:7}}>{q.topic}{q.diff?` · ${q.diff}`:""}{q.year?` · ${q.year}`:""}</div>}
            {q.opts.map((opt,oi)=>(
              <button key={oi} onClick={()=>setTestAns(p=>({...p,[qi]:oi}))}
                style={{display:"block",width:"100%",textAlign:"left",padding:"10px 14px",marginBottom:5,borderRadius:8,border:"none",cursor:"pointer",fontSize:13,
                  background:testAns[qi]===oi?examColor:"#0a0a20",color:testAns[qi]===oi?"#fff":"#a0a0c0",
                  outline:testAns[qi]===oi?`2px solid ${examColor}`:"none"}}>
                <span style={{fontWeight:700,marginRight:8,color:testAns[qi]===oi?"#ffd700":"#4a4870"}}>{["A","B","C","D"][oi]}.</span>{opt}
              </button>
            ))}
          </div>
        ))}
        <button onClick={submitTest} disabled={prog<testQs.length}
          style={{...S.btn(prog<testQs.length?"#2a1a4a":examColor),width:"100%",padding:14,opacity:prog<testQs.length?0.5:1}}>
          Submit ({prog}/{testQs.length} answered)
        </button>
      </div>
    );
  };

  // ── FLASHCARDS ──
  const Flashcards = ()=>{
    const cards = FLASHCARDS.filter(c=>fcCat==="all"||c.cat===fcCat);
    const card = cards[ci%cards.length]||cards[0];
    return(
      <div style={S.pg}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",margin:"12px 0 6px"}}>
          <div style={{fontWeight:800,fontSize:16,color:"#ffd700"}}>🃏 Flashcards</div>
          <button onClick={()=>printFlashcards(fcCat)} style={S.sm("#1a3a1a")}>🖨️ Print All PDF</button>
        </div>
        <div style={{display:"flex",gap:6,marginBottom:10}}>
          {[{k:"all",l:"All"},{k:"tnpsc",l:"📋 TNPSC"},{k:"judicial",l:"⚖️ Law"}].map(c=>(
            <button key={c.k} onClick={()=>{setFcCat(c.k);setCi(0);setFlip(false);}} style={{...S.sm(c.k===fcCat?"#7c3aed":"#1a1a38"),flex:1}}>{c.l}</button>
          ))}
        </div>
        <div style={{fontSize:12,color:"#6660a0",marginBottom:10}}>{(ci%cards.length)+1} / {cards.length}</div>
        <div onClick={()=>setFlip(!flip)}
          style={{...S.card,minHeight:210,cursor:"pointer",display:"flex",flexDirection:"column",justifyContent:"center",alignItems:"center",textAlign:"center",
            background:flip?"#150a35":"#0a1535",border:`2px solid ${flip?"#7c3aed":"#0ea5e9"}`,padding:24,transition:"all 0.3s"}}>
          {!flip
            ?<><div style={{fontSize:28,marginBottom:10}}>🤔</div><div style={{fontSize:15,fontWeight:700,color:"#60a5fa"}}>{card?.front}</div><div style={{fontSize:12,color:"#4a4870",marginTop:10}}>Tap to reveal</div></>
            :<><div style={{fontSize:28,marginBottom:10}}>💡</div><div style={{fontSize:13,color:"#ddd8f0",whiteSpace:"pre-line",lineHeight:1.9}}>{card?.back}</div></>
          }
        </div>
        <div style={{display:"flex",gap:8,marginTop:10}}>
          <button onClick={()=>{setCi(i=>(i-1+cards.length)%cards.length);setFlip(false);}} style={{...S.btn("#1a1a38"),flex:1}}>← Prev</button>
          <button onClick={()=>setFlip(false)} style={S.sm("#1a1a38")}>🔄</button>
          <button onClick={()=>{setCi(i=>(i+1)%cards.length);setFlip(false);}} style={{...S.btn("#7c3aed"),flex:1}}>Next →</button>
        </div>
      </div>
    );
  };

  // ── PLANNER ──
  const Planner = ()=>(
    <div style={S.pg}>
      <div style={{fontWeight:800,fontSize:16,color:"#ffd700",margin:"12px 0 8px"}}>📅 Study Planner</div>
      <div style={S.card}>
        <div style={{fontWeight:700,color:"#60a5fa",marginBottom:12}}>⚙️ Settings</div>
        <div style={{fontSize:12,color:"#9990c0",marginBottom:6}}>Hours/day available</div>
        <div style={{display:"flex",gap:6,marginBottom:14}}>
          {[1,2,3,4,5,6].map(h=><button key={h} onClick={()=>setHours(h)} style={{...S.sm(h===hours?"#7c3aed":"#1a1a38"),flex:1}}>{h}h</button>)}
        </div>
        <div style={{fontSize:12,color:"#9990c0",marginBottom:6}}>Target exams: <span style={{color:"#ffd700"}}>{[...activeExams].join(", ")}</span></div>
        <button onClick={makePlan} style={{...S.btn("#7c3aed"),width:"100%",padding:13}}>{planLoad?"⚡ Generating...":"🚀 Generate 7-Day Plan"}</button>
      </div>

      {(plan||planLoad)&&(
        <div style={S.card}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}>
            <div style={{fontWeight:700,color:"#4ade80"}}>📋 Your Plan</div>
            {plan&&<button onClick={()=>{const w=window.open("","_blank");w.document.write(`<html><head><style>body{font-family:Arial;padding:30px;max-width:700px;margin:0 auto}h2{color:#4a0080}h3{color:#1a5a2a}p{line-height:1.8}</style></head><body><h2>Study Plan – ${[...activeExams].join(", ")}</h2><p>${plan.replace(/\n/g,"<br/>")}</p></body></html>`);w.document.close();w.print();}} style={S.sm("#1a3a1a")}>🖨️ Print</button>}
          </div>
          {planLoad&&!plan&&<div style={{textAlign:"center",padding:20,color:"#8880c0"}}>AI creating your plan...</div>}
          <div style={{color:"#ccc8e8"}}><MDText text={plan}/></div>
        </div>
      )}

      <div style={S.card}>
        <div style={{fontWeight:700,color:"#f59e0b",marginBottom:10}}>⚖️ Judicial Exam Strategy</div>
        {[
          "CPC + CrPC + Evidence Act = 50% of Civil Judge Prelims",
          "For District Court staff posts — GS + Tamil sections are same as TNPSC",
          "Practice judgment writing daily for Civil Judge Mains",
          "Section numbers are critical — memorise key sections of CPC, CrPC, IPC",
          "Typing/Shorthand: Practice 30 min daily if targeting Typist/Steno posts"
        ].map((t,i)=>(
          <div key={i} style={{display:"flex",gap:8,marginBottom:7}}>
            <span style={{color:"#f59e0b",flexShrink:0}}>▸</span>
            <span style={{fontSize:13}}>{t}</span>
          </div>
        ))}
      </div>

      <div style={S.card}>
        <div style={{fontWeight:700,color:"#a78bfa",marginBottom:10}}>📋 TNPSC + Court Overlap</div>
        <div style={{fontSize:13,color:"#9990c0",marginBottom:8}}>These topics are common to both TNPSC and District Court exams — prepare once, use everywhere:</div>
        {["General Tamil (Grammar + Literature)","General Studies (History, Geography, Polity, Economy)","Aptitude & Mental Ability","Current Affairs"].map((t,i)=>(
          <div key={i} style={{display:"flex",gap:8,marginBottom:6}}>
            <span style={{color:"#4ade80",flexShrink:0}}>✓</span>
            <span style={{fontSize:13,fontWeight:600}}>{t}</span>
          </div>
        ))}
      </div>
    </div>
  );

  // ── TUTOR ──
  const Tutor = ()=>(
    <div style={{display:"flex",flexDirection:"column",height:"calc(100vh - 96px)"}}>
      <div style={{padding:"8px 14px",background:"#0d0d24",borderBottom:"1px solid #1c1c3e"}}>
        <div style={{fontWeight:800,fontSize:15,color:"#ffd700"}}>🤖 AI Tutor ⚖️📚</div>
        <div style={{fontSize:11,color:"#6660a0"}}>TNPSC + Civil Judge + District Court Prep</div>
      </div>
      <div style={{flex:1,overflowY:"auto",padding:"10px 12px"}}>
        <div style={{...S.card,background:"#0a1535",marginBottom:8}}>
          <div style={{fontSize:12,color:"#60a5fa",fontWeight:700,marginBottom:6}}>💡 Try asking:</div>
          {[
            "Explain Habeas Corpus writ with example",
            "Difference between CPC and CrPC",
            "Section 302 IPC – explain simply",
            "What are key topics for Civil Judge prelims?",
            "Typing test tips for District Court Typist post",
            "Most important TNPSC Group 2A topics"
          ].map((s,i)=>(
            <button key={i} onClick={()=>setMsg(s)}
              style={{display:"block",width:"100%",textAlign:"left",padding:"7px 10px",marginBottom:4,background:"#0d0d24",border:"1px solid #1c1c3e",borderRadius:6,color:"#9990c0",fontSize:12,cursor:"pointer"}}>{s}</button>
          ))}
        </div>
        {chat.map((m,i)=>(
          <div key={i} style={{display:"flex",justifyContent:m.r==="u"?"flex-end":"flex-start",marginBottom:10}}>
            <div style={{maxWidth:"86%",padding:"10px 14px",fontSize:13,lineHeight:1.65,
              borderRadius:m.r==="u"?"16px 16px 4px 16px":"16px 16px 16px 4px",
              background:m.r==="u"?"#7c3aed":"#10102a",border:m.r==="a"?"1px solid #1c1c3e":"none",color:"#ddd8f0"}}>
              {m.r==="a"?<MDText text={m.t}/>:m.t}
            </div>
          </div>
        ))}
        {chatLoad&&<div style={{display:"flex",gap:5,padding:10}}>{[0,1,2].map(i=><div key={i} style={{width:8,height:8,borderRadius:"50%",background:"#7c3aed",animation:`bounce 1s ease ${i*0.2}s infinite`}}/>)}</div>}
        <div ref={endRef}/>
      </div>
      <div style={{padding:"10px 12px",borderTop:"1px solid #1c1c3e",background:"#080818"}}>
        <div style={{display:"flex",gap:8}}>
          <input value={msg} onChange={e=>setMsg(e.target.value)} onKeyDown={e=>e.key==="Enter"&&!e.shiftKey&&sendMsg()}
            placeholder="Ask any TNPSC or Law doubt..."
            style={{...S.inp,flex:1}}/>
          <button onClick={sendMsg} disabled={chatLoad||!msg.trim()} style={{...S.btn("#7c3aed"),padding:"10px 16px",opacity:chatLoad||!msg.trim()?0.5:1}}>→</button>
        </div>
      </div>
    </div>
  );

  const SCREENS = {
    dashboard:<Dashboard/>, exams:<ExamSelector/>, weightage:<Weightage/>,
    topics:<Topics/>, study:<StudyView/>, "test-home":<TestHome/>,
    test:<TestView/>, flashcards:<Flashcards/>, planner:<Planner/>, tutor:<Tutor/>
  };

  return(
    <div style={S.app}>
      <style>{`@keyframes bounce{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}*{box-sizing:border-box;margin:0;padding:0}::-webkit-scrollbar{width:4px;height:4px}::-webkit-scrollbar-track{background:#080818}::-webkit-scrollbar-thumb{background:#2a1f5a;border-radius:2px}button,input{font-family:inherit}button:active{opacity:0.8}`}</style>
      <div style={S.hdr}>
        <div>
          <div style={{fontSize:17,fontWeight:800,color:"#ffd700",letterSpacing:-0.5}}>📚 TNPSC Guru ⚖️</div>
          <div style={{fontSize:10,color:"#5550a0"}}>TNPSC + Judicial · AI-Powered</div>
        </div>
        <div style={{textAlign:"right"}}>
          <div style={{fontSize:13,fontWeight:800,color:"#ffd700"}}>⭐{xp} XP</div>
          <div style={{fontSize:10,color:"#6660a0"}}>{[...activeExams].length} exam{[...activeExams].length>1?"s":""} selected</div>
        </div>
      </div>
      <div style={S.nav}>
        {NAV.map(n=>(
          <button key={n.id} onClick={()=>setScreen(n.id)}
            style={S.nb(screen===n.id||(screen==="study"&&n.id==="topics")||(screen==="test"&&n.id==="test-home"))}>
            {n.l}
          </button>
        ))}
      </div>
      {SCREENS[screen]||<Dashboard/>}
    </div>
  );
}
