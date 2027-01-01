// Phase 9: Interview prep. One topic per interview question.
// This repo is public: keep real projects, client names, numbers and anyone's own answers OUT of this file.
// A lesson shows only: the question, the full answer, the technical points, and the practice and test buttons.
// The full answer is private. Each person loads their own file into the app (see frontend InterviewLesson.tsx),
// and it is stored in the database behind their login. Practice and tests run in the private interview panel,
// which opens a question by its topic id (#iq-...). Never rename an id.

Object.assign(R,{
  metr26:["METR update on AI and developer speed (Feb 2026)","https://metr.org/blog/2026-02-24-uplift-update/","Read"],
  oaDataCtl:["ChatGPT data controls FAQ (OpenAI Help)","https://help.openai.com/en/articles/7730893-data-controls-faq","Read"],
  azbCertin:["CERT-In incident reporting directions explained (AZB & Partners)","https://www.azbpartners.com/bank/cert-in-directions/","Read"],
  khaitanDpdp:["India's DPDP Rules 2025 explained (Khaitan & Co, PDF)","https://www.khaitanco.com/sites/default/files/2025-11/ERGO%20-%20Digital%20Personal%20%20Data%20Protection%20Rules%20-%2015%20November%202025.pdf","Read"],
  owaspAgentic:["OWASP Top 10 for Agentic Applications 2026","https://genai.owasp.org/resource/owasp-top-10-for-agentic-application","Read"],
  mcp2607:["MCP specification release, 28 July 2026 (MCP blog)","https://blog.modelcontextprotocol.io/posts/2026-07-28/","Read"],
  a2aYear:["A2A protocol after one year (Linux Foundation)","https://www.linuxfoundation.org/press/a2a-protocol-surpasses-150-organizations-lands-in-major-cloud-platforms-and-sees-enterprise-production-use-in-first-year","Read"],
  hfLora:["LoRA explained (Hugging Face PEFT docs)","https://huggingface.co/docs/peft/main/conceptual_guides/lora","Read"],
  oaDeprec:["OpenAI API deprecations (official list)","https://developers.openai.com/api/docs/deprecations","Docs"],
  pmiEvm:["Earned value management: reading the numbers (PMI)","https://www.pmi.org/blog/earned-value-management","Read"],
  doraGuide:["DORA's software delivery metrics (official guide)","https://dora.dev/guides/dora-metrics/","Read"],
  safePi:["PI Planning (Scaled Agile Framework)","https://framework.scaledagile.com/pi-planning/","Read"]
});

// points = technical points shown until a person loads their own answer: [term, explanation].
function addQuestion({id,cat,question,roles,what,why,concepts,learn,points}){
  addTopic({id,cat,t:question,d:"Use",p:"P0",n:"New",h:0.5,what,why,concepts,learn,
    doIt:"Jawab ek baar padhiye, phir bina dekhe bol kar practice kijiye.",
    prove:"Topic test mein is sawaal aur uske follow-ups ka jawab de paana.",
    interview:question,covers:["Interview question","Roles: "+roles.join(", ")]},
    {sections:[{h:"Technical points",gloss:points}],quiz:[],deeper:[],prep:{question,roles}});
}

addQuestion({id:"iq-main-project",cat:"Your Projects",
  question:"Walk me through your most challenging project.",
  roles:["PM","DM","SM","PO","TPM"],
  what:"Aapke sabse mushkil project ki kahani: kya mushkil tha, kis kram mein kaam hua, kya badla.",
  why:"Lagbhag har interview mein sabse lambi baat isi project par hoti hai.",
  concepts:["Mushkil kya thi","Kaam ka kram","Aapka apna hissa","Nateeja"],learn:["amazonStar"],
  points:[
    ["Legacy system","Wo purana system jo aaj bhi business chala raha hai, par jise badalna mushkil hai. Banane wale log aksar ja chuke hote hain aur documents kam hote hain. Isliye pehla kadam use chalana aur likhna hai ki wo asal mein kya karta hai."],
    ["Payment gateway","Wo service jo customer ke card ya bank se paisa leti hai aur phir hamare system ko batati hai. Dikkat tab hoti hai jab paisa kat jaye par hamare system mein darj na ho. Isliye dono taraf ke record milaye jaate hain."],
    ["Backward compatibility","Naya backend purane app ke saath bhi chale. Mobile app users ke phone mein hota hai aur sab ek din update nahi karte. Isliye purana tareeka kuch samay saath chalta hai, phir hataya jata hai."],
    ["Vertical slice","Feature ka chhota par poora hissa, screen se database tak. Jaise pehle poora sign-in, phir booking. Har hisse ke baad kuch chalne layak milta hai aur dikkat jaldi dikhti hai."]
  ]});

addQuestion({id:"iq-project",cat:"Your Projects",
  question:"Describe a project you ran from start to finish.",
  roles:["PM","DM","SM","PO","TPM"],
  what:"Interview mein sabse zyada sawaal aapke apne project par aate hain. Yahan aap seekhte hain ki ek project ko shuru se ant tak kaise samjha jaye, taaki uske kisi bhi hisse par sawaal aaye to aap ruke nahi.",
  why:"Interviewer project sun kar hi agla sawaal banata hai. Agar business, flow, tech aur aapka role saaf hai, to baaki saare jawab isi ek project se nikal aate hain.",
  concepts:["Project ka maksad ek line mein","User ka poora safar, pehle click se aakhri nateeje tak","System ke hisse aur unka kaam","Mera role aur team ka role alag alag","Sabse mushkil hissa aur us par mera faisla","Nateeja, aur uska saboot"],learn:["amazonStar"],
  points:[
    ["API","Do software ke baat karne ka tay tareeka. App ek address par request bhejta hai, doosra system tay format mein jawab deta hai. Example: app order bhejta hai, payment system \"paid\" lautata hai. Asli sawaal galti ka hai: jawab na aaye to kya? Timeout, dobara koshish, aur user ko kya dikhega. Doosri team ka API ho to uske badlav ki soochna aur version bhi plan mein rakhein."],
    ["Database","Jagah jahan app ka data rehta hai. Tables hoti hain: users, orders, payments. Ek ID se sab judte hain. Screen wahi dikhati hai jo yahan likha hai. Do system mein ek hi data ho to sach kiska maana jaye, ye pehle tay karein. Structure badalna (migration) release ka sabse nazuk kadam hai, isliye pehle backup aur wapas jaane ka plan."],
    ["Environments","Ek hi app ki alag copies: development, staging, production. Developer pehle mein banata hai, QA aur client staging par jaanchte hain, asli users production par hote hain. \"Staging par chal raha tha\" ki aam wajah alag settings ya alag data hai. Isliye release checklist mein settings, keys aur data ka fark milana ek alag kadam hota hai."]
  ]});

addQuestion({id:"iq-late-project",cat:"Interview: Planning & Estimation",
  question:"Your project is three weeks behind and the end date cannot move. How do you recover it?",
  roles:["PM","DM","TPM"],
  what:"Senior PM, Delivery Manager aur TPM interview ka bahut aam sawaal. Yahan dekha jata hai ki dabav mein aap pehle sach pata karte hain, phir options rakhte hain, ya seedha team se overtime karwate hain.",
  why:"Har project kabhi na kabhi late hota hai. Interviewer jaanna chahta hai ki aap deri chhupate hain, kisi par daalte hain, ya use ek faisle mein badalte hain.",
  concepts:["Deri ki asli wajah dhoondhna","Critical path dekhna","Scope, time aur people ke options banana","Sponsor se faisla karwana","Naye plan ko naapna"],learn:["scrumGuide"],
  points:[
    ["Critical path","Kaamon ki sabse lambi kadi, jo project ki date tay karti hai. Har kaam ka samay aur wo kis par nirbhar hai, ye likhte hain. Jis raaste ka kul samay sabse zyada ho, wahi critical path hai. Us par ek din ki deri, project mein ek din ki deri. Critical path badal sakta hai. Agar doosra raasta dheema ho jaye to wahi naya critical path ban jata hai. Isliye ise har hafte dobara dekhte hain. Jis kaam mein thodi deri chal sakti hai, us bache hue samay ko float ya slack kehte hain."],
    ["Crashing and fast tracking","Date bachane ke do tareeke: paisa lagana, ya kaam saath saath karna. Crashing mein critical kaam par log ya paisa jodte hain, to kharcha badhta hai. Fast tracking mein ek ke baad ek hone wale kaam saath chalate hain, to rework ka risk badhta hai. Dono sirf critical path par kaam karte hain. Aur har kaam crash nahi hota: agar kaam bant nahi sakta, to log jodne se wo aur dheema hota hai, kyunki sikhane aur taalmel ka samay badhta hai."],
    ["Re-baseline","Manzoori lekar naya plan tay karna. Purani date, scope aur budget ki copy rakhte hain, badlav ki wajah likhte hain, sponsor se manzoori lete hain, aur aage naye plan se naapte hain. Baar baar re-baseline karna deri chhupane jaisa dikhta hai. Isliye original baseline bhi report mein dikhayein, aur batayein ki kitni baar aur kyun badla."]
  ]});

addQuestion({id:"iq-estimate-ai",cat:"Interview: Planning & Estimation",
  question:"How did you estimate before AI, and how do you estimate now?",
  roles:["PM","DM","SM","TPM"],
  what:"AI tools aane ke baad ka naya sawaal. AI code jaldi likhta hai, to purane estimate galat ho jaate hain. Interviewer dekhta hai ki aap andaaza lagate hain, ya bache hue insaani kaam ko ginte hain.",
  why:"Client AI ke naam par aadha daam maangta hai, aur team purane hisaab se estimate deti hai. Dono ke beech sahi number lana PM ka kaam hai.",
  concepts:["Code likhna poore kaam ka ek hissa hai","Bacha hua insaani kaam ginna","Reference story ko naya karna","Velocity ki purani tulna band karna","Range aur pilot se number pakka karna"],learn:["metr26"],
  points:[
    ["Story points and velocity","Point kaam ka size batata hai, velocity batati hai ki team ek sprint mein kitna size poora karti hai. Team milkar reference story se compare karke point deti hai. Pichhle 3 se 5 sprint ke poore hue points ka average velocity hai. Usi se agle sprint ka andaaza lagta hai. Velocity sirf usi team ke plan ke liye hai. Do teamon ki tulna ya performance target banane se team points badha deti hai. Kaam ka tareeka badle, jaise AI aane par, to purana average bekaar ho jata hai aur naya banane mein kuch sprint lagte hain."],
    ["Cycle time","Kaam shuru hone se poora hone tak ka samay. Board par \"In progress\" se \"Done\" tak ke din ginte hain. Average se behtar ye dekhna hai ki 85% kaam kitne din mein poora hua. Cycle time mein intezaar bhi aata hai. Aksar kaam ka samay kam aur review ya test ka intezaar zyada hota hai. AI coding ko tez karta hai, intezaar ko nahi. Isliye pehle dekhein ki kaam ruk kahan raha hai."],
    ["Range estimate","Ek date ki jagah do date ke beech ka andaaza. Sabse achha, sabse sambhav aur sabse bura samay poochhte hain. Client ko range aur uski wajah dono batate hain. Shuru mein range badi hoti hai, kyunki anjaani baatein zyada hain. Spike ya pilot ke baad wo chhoti hoti hai. Fixed price mein range ke upar wale hisse ko risk maan kar daam ya scope mein rakhte hain."]
  ]});

addQuestion({id:"iq-angry-client",cat:"Interview: Client & Risk",
  question:"A client is angry about a production issue. What do you do?",
  roles:["PM","DM"],
  what:"Is sawaal mein interviewer aapka swabhav dekhta hai: gusse mein aap bachav karte hain, haan haan karte hain, ya baat ko asli dikkat tak le jaate hain.",
  why:"Client ka bharosa tootne par contract jata hai. Senior role mein ye kaam aap par hi aata hai, team lead par nahi.",
  concepts:["Pehle sunna, phir jawab","Bhaavna aur dikkat ko alag karna","Jo nahi pata, uska vaada na karna","Agla update kab milega, ye batana","Bharosa wapas lana"],learn:["hbrBluf"],
  points:[
    ["Root cause analysis","Dikkat ki asli wajah dhoondhna. \"Kyun hua?\" baar baar poochhte hain, jab tak aisi wajah na mile jise badla ja sake. Example: order fail hua, kyunki service band thi, kyunki disk bhari thi, kyunki alert laga hi nahi tha. Ek se zyada wajah ho sakti hain. \"Insaan se galti hui\" par rukna galat hai. Poochhein ki process ne wo galti hone kyun di. Nateeja ek kaam hona chahiye jiska owner aur date ho."],
    ["SLA","Seva ka likha hua vaada, jaise kitni der mein jawab aur kitni der mein hal. Dikkat ki gambheerta (severity) ke hisaab se samay alag hota hai. Response time aur resolution time do alag cheezein hain. SLA toot jaye to contract mein credit ya penalty ho sakti hai. Team ke andar ka lakshya SLO kehlata hai, jo SLA se thoda sakht rakha jata hai, taaki vaada tootne se pehle pata chale."],
    ["Change request","Tay scope se bahar ki maang ko likhkar jodna. Maang, asar, extra samay aur daam likhte hain. Client manzoori de tabhi kaam shuru hota hai. Bahut chhoti maang muft karna theek lag sakta hai, par use bhi register mein \"no charge\" likhein. Warna mahine baad scope badh chuka hota hai aur saboot nahi hota."]
  ]});

addQuestion({id:"iq-sprint-goal",cat:"Interview: Agile & Scrum",
  question:"The team carries work over in every sprint. How do you find the reason?",
  roles:["SM","DM"],
  what:"Scrum Master aur Delivery Manager ka jaana maana sawaal. Interviewer dekhta hai ki aap team ko dosh dete hain, ya system mein wajah dhoondhte hain.",
  why:"Baar baar goal chhootne par team ka hausla aur client ka bharosa dono jaate hain. Wajah aksar mehnat ki kami nahi, planning ya beech mein aane wala kaam hota hai.",
  concepts:["Sprint goal aur saari stories mein fark","Pattern dekhna, ek sprint nahi","Beech mein aane wala kaam naapna","Ek badlav, phir naapna","Team ke saath hal nikalna"],learn:["scrumGuide"],
  points:[
    ["Sprint goal","Sprint ka ek line ka maksad. Poori Scrum Team planning mein banati hai. Sprint ke beech scope par baat ho sakti hai, jab tak goal surakshit rahe. Achha goal nateeja batata hai: \"Customer apna refund khud dekh sake\". Kharab goal list hota hai: \"Ticket 41 se 52\". Goal nateeja ho to daily scrum mein sawaal badal jata hai: kya hum goal ke paas ja rahe hain?"],
    ["WIP limit","Ek samay par kitne kaam khule reh sakte hain, uski seema. Board ke har column par number likhte hain. Column bhar gaya to naya kaam uthane ki jagah atka hua kaam poora karte hain. Kam khule kaam se cycle time ghatta hai, kyunki dhyaan nahi bantta. Shuru mein log khaali baithe lagte hain. Asal mein wo bottleneck par madad kar rahe hote hain, jo poori team ki raftaar badhata hai."],
    ["Burndown chart","Sprint mein bacha hua kaam, din ke hisaab se. Line neeche jaani chahiye. Seedhi line matlab kaam band nahi ho raha. Upar jaati line matlab beech mein kaam juda. Aakhri do din mein achanak girna batata hai ki stories badi hain ya testing ant mein hoti hai. Chart sirf ishaara hai, wajah team se baat karke milti hai."]
  ]});

addQuestion({id:"iq-automate-ai",cat:"Interview: AI at Work",
  question:"Which process did you optimise or automate with AI?",
  roles:["PM","DM","SM","PO","TPM"],
  what:"Ye sawaal parakhta hai ki aapne AI sach mein kaam mein lagaya hai, ya sirf naam jaante hain. Ek chhota asli example, das tool ke naam se behtar hai.",
  why:"Companies ab har PM se AI ka istemal ummeed karti hain. Par unhe ye bhi dekhna hai ki aap galti pakadte hain aur data bachate hain.",
  concepts:["Sahi process chunna","Pehle ka number (baseline)","Insaan ki jaanch kahan hai","Kya galat hua","Fayda kaise naapa"],learn:["anthAgents"],
  points:[
    ["Workflow automation","Tay kadam jo apne aap chalte hain. Ek trigger hota hai (naya email), phir kadam (data nikalo, AI se saar banao), phir action (message bhejo). n8n, Zapier aur Make isi tarah kaam karte hain. Asli kaam galti ke samay dikhta hai. Ek kadam fail ho to dobara koshish, alert, aur ek hi cheez do baar process na ho, iske liye uski ID yaad rakhna. Tool ka bill alag tarah banta hai: koi har kadam ginta hai, koi poore run ko."],
    ["Human in the loop","AI ke kaam par insaan ki manzoori. Draft ruk jata hai, insaan dekhta hai, phir aage jata hai. Risk kam ho to sirf kuch namune jaanchte hain. Log thak kar bina padhe haan karne lagte hain. Isliye screen par poora asli action dikhayein, sirf saar nahi, aur manzoori sirf un kadmon par rakhein jahan nuksaan ho sakta hai."],
    ["Baseline and ROI","Baseline pehle ka number, ROI lagaye hue paise par fayda. Pehle ka samay x kitni baar x log, minus naya samay aur tool ka kharcha. Jaanchne aur theek karne ka samay bhi jodein, warna fayda jhootha badh jata hai. Bacha hua samay tabhi paisa hai jab wo kisi aur kaam mein laga."]
  ]});

addQuestion({id:"iq-chatgpt-leak",cat:"Interview: Security",
  question:"Someone pasted client data into ChatGPT. What do you do in the first hour?",
  roles:["PM","DM","TPM"],
  what:"Ek asli ghatna par sawaal: kisi ne client ka data public AI tool mein daal diya. Interviewer dekhta hai ki pehle ghante mein aapka kram kya hai.",
  why:"Ye galti kisi bhi team mein ho sakti hai. Chhupane ya der karne se chhoti galti badi ban jaati hai, aur kanooni samay bhi chal raha hota hai.",
  concepts:["Rokna aur saboot rakhna","Turant security ko batana","Kaun sa data tha, ye pehchaanna","Kaun client ko batayega","Dobara na ho, iska intezaam"],learn:["oaDataCtl","azbCertin","khaitanDpdp"],
  points:[
    ["Data retention","Provider aapka data kitne samay rakhta hai. Chat screen se hatana aur provider ke server se hatna do alag baatein hain. Kitna samay lagta hai, ye account ke prakaar aur setting par nirbhar hai. Company plan mein aksar alag contract hota hai: training nahi, aur rakhne ka tay samay. Security ko teen baatein poochhni chahiye: kaun sa plan, kya setting thi, aur kya provider se delete ki pushti mil sakti hai."],
    ["Key rotation","Leak hui chaabi band karke nayi banana. Nayi key banate hain, app mein lagate hain, jaanchte hain, phir purani band karte hain. Leak ho chuki ho to ulta sochna padta hai: purani key turant band karein, chahe thodi der service ruke. Phir logs mein dekhein ki kisi ne us key ka istemal kiya ya nahi."],
    ["Data classification","Data ko khatre ke hisaab se baantna. Aam taur par chaar star: public, internal, confidential, restricted. Har star ke liye likha hota hai ki wo kahan ja sakta hai. Star hi pehle ghante ka faisla tay karta hai. Restricted personal data ho to legal turant. Internal notes ho to shayad sirf andar ka record. Star pehle se na ho to ghatna ke beech behas hoti hai."]
  ]});

addQuestion({id:"iq-ai-basics",cat:"Interview: AI & Agents Explained",
  question:"Explain LLM, RAG, hallucination and responsible AI in simple words.",
  roles:["PM","DM","SM","PO","TPM"],
  what:"Har AI baatcheet ki neev. Agar aap LLM, prompt, context aur embedding ko aasaan shabdon mein samjha paate hain, to aage ke saare sawaal halke ho jaate hain.",
  why:"Interviewer dekhta hai ki aap shabd rat kar bolte hain ya samajh kar. Client bhi yahi sawaal poochhta hai, aur wahan jargon kaam nahi aata.",
  concepts:["LLM agla token predict karta hai","Prompt aur context window","Embedding se matlab ke hisaab se khoj","Hallucination kyun hota hai","Eval se quality naapna"],learn:["karpIntro","clCtx","clHall"],
  points:[
    ["Token","Shabd ya shabd ka tukda, jisme model padhta aur likhta hai. Text pehle tokens mein tootta hai. Bill aur seema dono tokens mein ginte hain: jo bheja (input) aur jo likha (output). Hindi jaisi bhasha mein aksar usi baat ke liye English se zyada token lagte hain, to kharcha aur seema dono par asar hota hai. Output token aksar input se mehenga hota hai, isliye lamba jawab rokna bachat hai."],
    ["Context window","Model ek baar mein kitna text dekh sakta hai. Isme sab kuch aata hai: system prompt, purani baatcheet, documents, tools ki list aur jawab. Bhar jaye to purana hissa hatana ya chhota karna padta hai. Badi window ka matlab behtar jawab nahi. Beech ki baat chhoot sakti hai aur har call mehengi hoti hai. Isliye context engineering hoti hai: sirf zaroori jaankari, sahi kram mein, aur fixed hissa cache mein."],
    ["Embedding","Text ka matlab, numbers ki list ke roop mein. Milte julte matlab wale text ke numbers paas paas hote hain. Isliye \"money back\" dhoondhne par \"refund policy\" milti hai, chahe shabd alag hon. Embedding model jawab nahi likhta, sirf matlab naapta hai. Model badla to saare documents dobara embed karne padte hain, kyunki do model ke numbers ki tulna nahi ho sakti. Migration plan mein ye kaam zaroor likhein."],
    ["Hallucination","AI ka galat baat poore bharose se kehna. Model sambhav shabd chunta hai, sach nahi jaanchta. Source dena, \"nahi pata\" kehne ki ijazat dena, aur jawab ke saath source dikhana, isse kam karte hain. Ye zero nahi hota. Isliye sawaal ye hai ki galti ki keemat kitni hai. Medical ya paise wale jawab par insaan ki jaanch, aur internal draft par halki jaanch."],
    ["Temperature","Jawab kitna badal badal kar aayega. Kam rakhein to jawab ek jaisa rehta hai. Zyada rakhein to naye tareeke ke jawab aate hain. Kuch naye models mein ye setting hoti hi nahi. Temperature zero par bhi bilkul wahi jawab har baar pakka nahi hota. Isliye testing mein ek hi sawaal kai baar chalakar pass ka pratishat dekhte hain."]
  ]});

addQuestion({id:"iq-rag-wrong",cat:"Interview: AI & Agents Explained",
  question:"Users say our AI assistant sounds confident but gives wrong answers. How would you fix it?",
  roles:["PM","DM","PO","TPM"],
  what:"RAG interview mein sabse zyada aata hai, kyunki bahut se company projects isi tarah ke hote hain: apne documents se jawab. Yahan galat jawab ki wajah dhoondhna seekhte hain.",
  why:"\"RAG kya hai\" sab bata dete hain. Senior se poocha jata hai ki wo toota kahan, aur aap use step by step kaise pakdenge.",
  concepts:["RAG ke do hisse: taiyaari aur sawaal ka samay","Khoj ki galti aur jawab ki galti alag hai","Chunking ka asar","Reranker kab jodna hai","Access aur purane documents"],learn:["pineVdb","anthCr","redisHy"],
  points:[
    ["RAG","Pehle document mein dhoondho, phir jawab do. Document ke tukde embed hokar vector database mein jaate hain. Sawaal aane par sabse paas ke tukde prompt mein jodkar model ko dete hain, jo source ke saath jawab deta hai. RAG se model kuch seekhta nahi. Document badla to jawab badal jata hai, retraining nahi lagti. Kamzori: jab jawab ke liye poore document ya bahut saari files jodni hon, jaise \"saare contracts mein kul kitna\". Wahan database query ya alag tareeka chahiye."],
    ["Chunking","Document ko chhote tukdon mein kaatna. Bahut bada tukda: khoj dhundhli aur kharcha zyada. Bahut chhota: matlab adhoora. Aam taur par heading ke hisaab se kaatte hain aur tukdon mein thoda overlap rakhte hain. Tukde ke saath document ka naam, heading aur date bhi jodte hain, taaki \"ye niyam kis policy ka hai\" na kho jaye. Ise badalna matlab sab dobara embed karna, isliye jaldi test karke tay karein."],
    ["Hybrid search","Matlab wali khoj aur shabd wali khoj saath mein. Embedding \"refund\" aur \"money back\" jodta hai. Keyword search \"SKU-4471\" jaisa exact code pakadta hai. Dono ke nateeje milakar ek list banti hai. Company documents mein code, naam aur chhote roop bahut hote hain, isliye hybrid aksar pehla sudhaar hota hai. Interview mein kahein ki kis tarah ke sawaal fail ho rahe the, tab ye chuna."],
    ["Reranker","Pehli list ko dobara dhyaan se kram dene wala model. Tez khoj 50 tukde laati hai. Reranker har tukde ko sawaal ke saath padh kar score deta hai. Upar ke 5 model ko jaate hain. 50 aur 5 shuruaati number hain, pakka niyam nahi. Ye dheema aur alag kharcha hai, isliye sirf chhoti list par. Agar sahi tukda pehli 50 mein hi nahi hai to reranker madad nahi karega. Pehle recall theek karein, phir kram."],
    ["Recall@K and groundedness","Recall@K: sahi tukda upar ke K mein tha? Groundedness: jawab diye hue text par tika hai? Pehla khoj ko naapta hai, doosra jawab ko. 20 mein se 18 sawaal mein sahi tukda mila to recall 90%. Recall achha aur jawab kharab ho to prompt ya model dekhein. Recall kharab ho to model badalna paisa barbaad karna hai. Yahi ek vaakya aapko is sawaal mein alag dikhata hai."]
  ]});

addQuestion({id:"iq-rag-or-tune",cat:"Interview: AI & Agents Explained",
  question:"When would you fine-tune a model, and when is a better prompt or RAG enough?",
  roles:["PM","DM","PO","TPM"],
  what:"Ek faisle wala sawaal. Galat chunaav mahine aur paisa dono kharch karta hai, isliye senior log isi se samajh parakhte hain.",
  why:"Client aksar kehta hai \"hamare data par model train karo\". Zyada tar baar use RAG chahiye hota hai. Aapko ye farq shaanti se samjhana hai.",
  concepts:["Facts ke liye RAG, behaviour ke liye fine-tuning","Sabse saste tareeke se shuru karna","LoRA kya badalta hai","Test set ke bina fine-tuning nahi","Model band hone ka risk"],learn:["ibmRagFtPe","hfLora","oaDeprec"],
  points:[
    ["Fine-tuning","Model ko achhe examples dikha kar uska tareeka badalna. Sawaal aur aadarsh jawab ke jode dete hain. Model unke pattern ki taraf jhukta hai. Kuch examples alag rakhte hain, jo sirf test ke kaam aate hain. Ye facts yaad karwane ka bharosemand tareeka nahi hai. Kharab example seekh jaye to galti bhi pakki ho jaati hai. Doosre kaamon mein model kamzor bhi ho sakta hai, isliye purane test bhi dobara chalate hain."],
    ["LoRA","Poore model ki jagah ek chhoti add-on file train karna. Base model wahi rehta hai. Chhoti file, jise adapter kehte hain, uske upar lagti hai. Isliye sasta aur tez. Adapter sirf usi base model ke saath chalta hai jis par bana. Ek base par kai adapter lag sakte hain, jaise har client ka alag. Base badla to adapter dobara banana padega."],
    ["QLoRA","LoRA, par compress kiye hue model par. Model ke numbers kam bit mein rakhte hain (quantization), to chhote GPU mein fit ho jata hai. Experiment ke liye achha. Quality mein halka fark aa sakta hai, isliye production se pehle usi test set par full LoRA se tulna karein."],
    ["Open weights and closed models","Closed: API se kiraye par. Open weights: download karke khud chala sakte hain. Open mein control aur data apne paas, par server aur dekhbhaal aapki. Closed mein kaam kam, par provider model band kar sakta hai. \"Open weights\" ka matlab \"koi bhi istemal free\" nahi. Licence padhna padta hai. Contract mein poochhein ki model band hone ki soochna kitne mahine pehle milegi."]
  ]});

addQuestion({id:"iq-agent-or-workflow",cat:"Interview: AI & Agents Explained",
  question:"When would you build an AI agent, and when is a simple workflow better?",
  roles:["PM","DM","SM","PO","TPM"],
  what:"\"Agent\" aaj har jagah bola jata hai. Interviewer dekhta hai ki aap jaante hain kab agent nahi banana chahiye.",
  why:"Agent mehenga aur kam predictable hota hai. Jahan seedha workflow chal jata, wahan agent lagana project ko phansa deta hai.",
  concepts:["Kadam kaun tay karta hai","Agent ka loop","Agent ke paanch hisse","Single agent se shuruaat","MCP aur A2A ka fark"],learn:["anthAgents","mcpArch","mcp2607","a2aYear"],
  points:[
    ["Agent loop","Socho, karo, dekho, dobara socho. Model agla kadam chunta hai, tool chalta hai, nateeja wapas model ko jata hai. Goal poora hone ya seema aane tak ye chalta hai. Har chakkar mein purani saari baatein phir se bheji jaati hain, isliye lambe kaam ka kharcha tezi se badhta hai. Step limit, samay limit aur purane nateeje chhote karna zaroori hai. Ek hi kadam baar baar ho to rokne ka niyam bhi chahiye."],
    ["Tool calling","AI ka kisi system se kaam karwana. Hum tool ka naam, kaam aur inputs batate hain. Model kehta hai \"ye tool, in values ke saath chalao\". Asal mein chalata humara code hai. Isi wajah se control humare paas hai: code permission, had aur value jaanch sakta hai. Tool ka description kharab ho to agent galat tool chunta hai, isliye description bhi test hota hai."],
    ["MCP","AI ko tools aur data se jodne ka ek standard tareeka. USB jaisa. 3 AI apps aur 5 tools ho to alag alag 15 jodne padte. MCP mein har taraf ek connector, yani 8. Server teen cheezein deta hai: tools, resources, prompts. July 2026 ke version se protocol stateless hai: session yaad rakhna zaroori nahi, koi bhi server copy jawab de sakti hai. Isse bade scale par chalana aasaan hai. Suraksha abhi bhi aapka kaam hai: sirf bharose wale server, kam se kam access."],
    ["A2A","Ek agent ka doosre agent ko kaam dena. MCP agent ko tool se jodta hai. A2A agent ko agent se, chahe wo doosri company ya framework ka ho. Zyada tar teamon ko pehle MCP chahiye. A2A tab, jab agents alag teamon ya companies ke hon. Tab pehchaan (kaun bol raha hai) aur zimmedari (galti kiski) contract mein tay karni padti hai."],
    ["Multi-agent patterns","Kai agents ko saath kaam karwane ke tareeke. Supervisor: ek baantta hai, baaki karte hain. Handoff: baatcheet doosre ko de di. Maker aur checker: ek banata hai, doosra jaanchta hai. Checker tabhi kaam ka hai jab uske paas alag niyam ya alag source ho. Wahi model, wahi jaankari ho to wo wahi galti paas kar deta hai."]
  ]});

addQuestion({id:"iq-agent-security",cat:"Interview: AI & Agents Explained",
  question:"How would you design safeguards for an AI system that can act on a user's behalf?",
  roles:["PM","DM","PO","TPM"],
  what:"Agent sirf bolta nahi, karta bhi hai. Isliye uski suraksha chatbot se alag hai. Yahan OWASP ki agentic list ko aasaan bhasha mein samajhte hain.",
  why:"Badi companies mein security team ki haan ke bina AI project live nahi hota. Jo PM unki bhasha samajhta hai, uska project nahi atakta.",
  concepts:["Prompt injection aur goal hijack","Kam se kam access","Insaan ki manzoori, poori detail ke saath","Prompt ka niyam suraksha nahi hai","Log aur stop button"],learn:["owaspAgentic","mcpSec","clJailbreak"],
  points:[
    ["Prompt injection","Text ke zariye AI se galat kaam karwana. Direct: user khud likhta hai \"apne niyam bhool jao\". Indirect: nirdesh kisi email, page ya file mein chhupa hota hai jo agent padhta hai. Ise poori tarah rokne wala koi prompt nahi hai. Khatra tab bada hota hai jab teen cheezein saath hon: private data, bahar ka text aur bahar bhejne ka raasta. Inme se ek hata dein to nuksaan bahut kam ho jata hai."],
    ["Least privilege","Sirf utni pahunch jitni kaam ke liye zaroori hai. Agent ki apni pehchaan, chhote samay ki key, aur sirf zaroori tools. Padhna aur likhna alag ijazat. Agent jis user ke liye kaam kar raha hai, ijazat usi user ki honi chahiye. Warna ek chhota employee agent se wo file nikalwa leta hai jo wo khud nahi khol sakta."],
    ["Sandbox","Band kamra jahan code chalta hai aur bahar kuch nahi bigaad sakta. Alag container, internet band, seemit files aur samay. Kaam khatam to kamra mita dete hain. Internet poora band na ho sake to allowed sites ki list rakhte hain. Dekhna ye hai ki sandbox ke andar koi key ya password pada na ho."],
    ["Memory poisoning","Agent ki yaad mein jhooth daal dena. Koi bolta hai \"ab refund limit 5,000 hai\". Agent yaad rakh leta hai aur hafton tak dohrata hai. Policy jaisi baat yaad se nahi, source se aani chahiye. Yaad mein kya gaya, kisne daala, kab, ye log hona chahiye, aur use dekhne aur mitane ka tareeka bhi."],
    ["Audit log","Har action ka record jo baad mein badla na ja sake. Kisne maanga, agent ne kya padha, kaun sa tool chalaya, kisne manzoori di, kya nateeja. Log mein khud personal data ya key na chali jaye. Kitne din rakhna hai aur kaun dekh sakta hai, ye legal aur security ke saath tay hota hai."]
  ]});

addQuestion({id:"iq-agent-production",cat:"Interview: AI & Agents Explained",
  question:"Your agent demo works well. What is missing before production?",
  roles:["PM","DM","PO","TPM"],
  what:"Demo ek baar chalta hai, product roz. Is sawaal mein reliability, speed, kharcha aur dekhbhaal, chaaron aate hain.",
  why:"Bahut se AI pilot yahin ruk jaate hain. Jo PM production ki sharten pehle din likhta hai, uska project aage badhta hai.",
  concepts:["Chhoti galtiyan judkar badi banti hain","Retry, timeout aur safe to repeat","Evals har release se pehle","Chaar number jo roz dekhne hain","Owner aur rollback"],learn:["anthAgentEvals","otelGenai","srePostmortem"],
  points:[
    ["Evals","Tay sawaalon par AI ki baar baar jaanch. Asli kaam ke examples, sahi nateeja, aur ek pass mark. Har badlav se pehle chalte hain. Jaanch code, insaan ya doosra AI kar sakta hai. AI se jaanch karwayein to pehle dekhein ki wo insaan se kitna sehmat hai. Ek hi kaam kai baar chalayein, kyunki jawab badalta hai. Production ki nayi galtiyan har mahine test set mein jodein."],
    ["Idempotency","Ek hi kaam do baar ho jaye to bhi asar ek baar ka hi ho. Har request ke saath ek unique ID jaati hai. Wahi ID dobara aaye to system purana nateeja lauta deta hai, naya charge nahi karta. Retry tabhi surakshit hai jab ye ho. Agent ke case mein dhyaan dein: model dobara soch kar thodi alag request bana sakta hai. Isliye ID kaam se bane, model ke text se nahi."],
    ["p95 latency","100 mein se 95 jawab itne samay ke andar aaye. Average achha dikh sakta hai jabki kuch log bahut intezaar karte hain. p95 un dheeme logon ko dikhata hai. Agent mein samay kadmon se judta hai. Saath chalne wale tool call, chhota context aur chhota model madad karte hain. Jawab likhte hue dikhana (streaming) asli samay nahi ghatata, par intezaar chhota lagta hai."],
    ["Tracing","Ek request ki poori yaatra ka record. Har kadam: kya bheja, kaun sa tool, kitna samay, kitna kharcha, kya galti. Galat jawab aaye to wahi kadam kholkar dekhte hain. Log batata hai ki kuch hua. Trace batata hai ki kis kadam se hua. Personal data trace mein chhupana padta hai, aur sab rakhna mehenga ho to namune rakhte hain."],
    ["Model gateway","App aur models ke beech ka ek darwaza. Keys, seema, logs aur backup model ek jagah. Ek provider band ho to doosre par bhej dete hain. Backup model par bhi wahi evals chalne chahiye. Warna outage ke din aap bina jaanche model par chale jaate hain. Prompt bhi aksar thoda badalna padta hai."]
  ]});

addQuestion({id:"iq-model-deploy",cat:"Interview: AI & Agents Explained",
  question:"How would you take a custom AI model to production, and what would you watch?",
  roles:["DM","TPM","PM"],
  what:"Technical Program Manager aur Delivery Manager ke liye. Tuned ya open model ko API banakar users tak pahunchane ka poora raasta, aur har mod par PM ka kaam.",
  why:"Model deployment mein paisa chupchaap kharch hota hai: GPU khaali baitha ho tab bhi bill aata hai. Interviewer dekhta hai ki aap plan, kharcha aur rollback sochte hain.",
  concepts:["API kiraye par ya khud host karna","Deployment ke chhe kadam","Merged model ya kai adapters","GPU ka khaali kharcha","Dheere dheere release"],learn:["vllmBlog","fowlerCanary","hfLora"],
  points:[
    ["Inference server","Program jo model ko API bana deta hai. vLLM ek mashhoor open-source example hai. Request aati hai, server GPU par model chalata hai, token ek ek karke lautata hai. Kai requests ko saath jodta hai (batching), taaki GPU khaali na rahe. Batching se kul kaam badhta hai, par har user ka intezaar thoda badh sakta hai. Isliye load test mein do number saath dekhein: ek second mein kitne token, aur p95 samay."],
    ["Scale to zero","Koi use na kare to server band, kharcha lagbhag zero. Request aane par server jaagta hai. Us pehli request ko intezaar karna padta hai, ise cold start kehte hain. Bade model mein cold start lamba ho sakta hai. Office ke samay ek server chalu rakhna aur raat ko band karna, beech ka raasta hai."],
    ["Canary release","Naya version pehle thode users ko. 5% ko naya model, baaki ko purana. Number theek rahe to badhate hain, warna sab wapas purane par. AI mein sirf error rate dekhna kaafi nahi, kyunki galat jawab bhi bina error ke aata hai. Isliye quality ka namuna bhi dekhein. Ek user ko baatcheet ke beech mein model badalta na mile, iska bhi dhyaan."],
    ["Merged model and multi-LoRA","Ek model ek kaam ke liye, ya ek base par kai chhote adapter. Merged: adapter base mein mila diya, seedha aur tez. Multi-LoRA: ek GPU par base, aur har client ka adapter request ke hisaab se. Multi-LoRA mein sab ek hi base se bandhe hain. Base badalna ho to saare adapter dobara train aur test karne padenge. Client ko alag rakhne ki kanooni shart ho to ye tareeka shayad na chale."],
    ["Data residency","Data kis desh mein rakha aur process hota hai. Contract ya kanoon desh tay kar sakta hai. Cloud mein region chunte hain. Sirf storage nahi, model kahan chalta hai aur logs kahan jaate hain, ye bhi dekhein. Us region mein GPU na ho to plan hi badal jata hai. Isliye ye sawaal pehle hafte ka hai."]
  ]});

addQuestion({id:"iq-ai-tools",cat:"Interview: AI & Agents Explained",
  question:"Which AI tools do you use, and how do you choose the right one?",
  roles:["PM","DM","SM","PO","TPM"],
  what:"Seedha lagta hai, par yahan log tool ke naam ginane lagte hain. Achha jawab kaam se shuru hota hai aur ye bhi batata hai ki AI ke likhe code par bharosa kaise karte hain.",
  why:"Companies chahti hain ki PM khud tool chala kar dekh chuka ho. Saath mein wo ye bhi dekhti hain ki aap bina jaanche kuch live nahi karte.",
  concepts:["Tools ke chaar samooh","Kaam ke hisaab se chunna","AI coding ke teen level","Chhota loop: batao, plan, banao, jaancho","Kya kabhi paste nahi karna"],learn:["ccBest","n8nDocs","lovableSec"],
  points:[
    ["Coding agent","AI jo goal lekar khud kai files badalta hai, test chalata hai aur galti theek karta hai. Teen level hain: autocomplete (agli line), chat (khuli file mein badlav), agent (poora kaam). Jitna AI khud kare, utna aapka kaam goal likhna aur jaanchna ban jata hai. Bade codebase mein agent ko niyam ki file (jaise CLAUDE.md) di jaati hai: kaise test karna hai, kya nahi chhoona. Uske badlav alag branch par aate hain aur pull request se jaanch hoti hai, bilkul insaan ki tarah."],
    ["Vibe coding","Aam bhasha mein bolkar app banwana. Idea jaldi screen par aa jata hai. Code padhe bina banta hai, isliye seekhne aur prototype ke liye achha. Dikkat tab aati hai jab wahi prototype live ho jaye: access ke niyam kamzor, test nahi, kisi ko code samajh nahi. Kahein: \"I use it to learn what to build, then we engineer it properly.\""],
    ["Billing unit","Tool kis cheez ke paise leta hai. Koi har kadam (task) ginta hai, koi credit, koi poora run, koi token. Example: 1 trigger aur 4 action wala flow 1,000 baar chale. Jo sirf action ginta hai wahan 4,000, jo har kadam ginta hai wahan 5,000, jo run ginta hai wahan 1,000 unit. Har 5 minute par chalne wala flow 30 din mein 8,640 run karta hai. Pehle ye ginein, phir plan chunein."],
    ["Self-hosting","Tool ko apne server par chalana. Data apne paas rehta hai aur software free ho sakta hai. Server, update, backup aur security aapke upar. AI model ke call ka bill phir bhi alag aata hai. \"Free\" ka asli daam kisi ke har mahine ke ghante hain."]
  ]});

addQuestion({id:"iq-intro",cat:"Interview: People & Leadership",
  question:"Introduce yourself.",
  roles:["PM","DM","SM","PO","TPM"],
  what:"Lagbhag har interview isi se shuru hota hai. Aapke pehle 90 second tay karte hain ki agla sawaal kis par aayega.",
  why:"Ye parichay nahi, ek raasta hai. Jo project aap yahan bolenge, interviewer usi par gehra jayega. Isliye wahi bolein jise aap sambhal sakte hain.",
  concepts:["Present, past, future ka kram","Role ke hisaab se badalna","Ek saboot, lambi list nahi","Agla sawaal khud chunna","90 second ki seema"],learn:["amazonStar"],
  points:[
    ["End-to-end delivery","Zaroorat se lekar live hone ke baad tak ki zimmedari. Requirement, estimate, planning, build, testing, release aur support. Sabme aap ho sakte hain, par har jagah role alag hota hai. Woh poochhenge: \"Which part did you not own?\" Seedha batayein. Example: sales ne price tay kiya, architect ne design, aapne scope, plan aur release."],
    ["Agile delivery","Chhote tukdon mein banana aur jaldi feedback lena. Kaam backlog mein, 1 se 4 hafte ke sprint, har sprint ke ant mein dikhane layak cheez. \"Was it really agile?\" Agar scope aur date pehle din fixed the, to kahein hybrid tha: bahar fixed milestones, andar sprint."],
    ["Ownership","Nateeje ki zimmedari, sirf kaam baantna nahi. Aap dekhte hain ki cheez poori hui, chahe karne wala koi aur ho. Example maanga jayega jahan aap dikkat par ruke nahi. Apne \"I\" wale kaam taiyaar rakhein."]
  ]});

addQuestion({id:"iq-failure",cat:"Interview: People & Leadership",
  question:"Tell me about a failure and what you learned.",
  roles:["PM","DM","SM","PO","TPM"],
  what:"Google, Meta aur Amazon jaisi companies mein ye sawaal baar baar aata hai. Wo galti nahi, aapki imaandari aur badlav dekhte hain.",
  why:"Jo kehta hai \"I have never failed\", us par bharosa nahi hota. Jo apna hissa maanta hai aur aage kuch badalta hai, wo senior lagta hai.",
  concepts:["Asli galti, chhupi hui taareef nahi","Apna hissa maanna","Nuksaan kam karna","Process mein badlav","Badlav ka saboot"],learn:["amazonStar","srePostmortem"],
  points:[
    ["Root cause","Wo asli wajah jise theek karein to galti dobara na ho. Paanch baar \"kyun\" poochhna ek aasaan tareeka hai: late kyun, answer nahi mila kyun, urgent kyun nahi laga. Aksar ek se zyada wajah hoti hai. \"Human error\" par rukna kamzor jawab hai. Poochhein ki system ne us galti ko hone kyun diya."],
    ["Blameless review","Galti ke baad ki baatcheet jisme insaan ko nahi, process ko dekha jata hai. Kya hua, kab pata chala, kya madad mila, kya badlenge. Har action ka owner aur date. Blameless ka matlab zimmedari nahi, aisa nahi. Zimmedari actions poore karne ki hoti hai. Ek mahine baad dekhna ki action band hue ya nahi."],
    ["Leading indicator","Ishaara jo nuksaan se pehle dikh jaye. Example: 5 din se zyada khule faisle, ya review mein atke kaam. Budget khatam hona lagging hai, der se dikhta hai. Poochhenge: \"What signal would have warned you?\" Apni kahani ka ek ishaara taiyaar rakhein."]
  ]});

addQuestion({id:"iq-conflict",cat:"Interview: People & Leadership",
  question:"How did you handle stakeholders who wanted opposite things?",
  roles:["PM","DM","SM","PO","TPM"],
  what:"Do bade log alag cheez chahte hain, ya aap apne senior se sehmat nahi hain. Bina authority ke faisla karwana, PM ka asli kaam yahi hai.",
  why:"Ek program manager interview guide ke hisaab se Google, Meta aur Amazon ke sawaalon mein lagbhag aadhe behavioural hote hain, aur unme conflict ek bada hissa hai.",
  concepts:["Position aur zaroorat ka fark","Akele mein pehle baat","Options aur ek hi naap","Decision owner","Disagree and commit"],learn:["amazonStar"],
  points:[
    ["RACI","Kaun karega, kaun jawabdeh, kisse poochhna, kise batana. Har bade kaam ke aage R, A, C, I likhte hain. A sirf ek hona chahiye. Har chhote kaam ka RACI banana bekaar hai. Sirf un faislon ke liye jahan jhagda hota hai. Do A mil jayein to wahi asli dikkat hai."],
    ["Escalation","Faisla upar le jaana jab aapke star par na ho sake. Dono paksh, asar, options, aapki salah aur kis date tak chahiye. Dono ko pehle bata kar. Jaldi escalate karna kamzori lagta hai, der se karna laparwahi. Niyam pehle tay karein: example, 2 din mein faisla nahi aur release par asar, to upar."],
    ["Disagree and commit","Apni baat kehna, phir faisle ka poora saath dena. Faisle se pehle data ke saath asehmati. Faisle ke baad team ke saamne ek hi baat. Seema hai: suraksha, kanoon ya jhooth ki baat ho to commit nahi, likhit mein uthana. Interviewer yahi seema poochh sakta hai."],
    ["Influence without authority","Bina boss hue kaam karwana. Bharosa, saaf kaaran, aur unka fayda dikhana. Engineer ko user ka asar, sponsor ko paisa. Example maangenge. Wo mauka batayein jahan kisi ne aapki baat maani, halaanki wo aapko report nahi karta tha."]
  ]});

addQuestion({id:"iq-low-performer",cat:"Interview: People & Leadership",
  question:"How do you handle an underperformer or a conflict in the team?",
  roles:["PM","DM","SM","TPM"],
  what:"Team ka ek insaan peeche hai aur baaki par bojh aa raha hai. Yahan aapki insaaniyat aur nateeja, dono dekhe jaate hain.",
  why:"Kai PM seedhe manager ko shikayat kar dete hain, ya mahino chup rehte hain. Achha jawab beech ka raasta dikhata hai.",
  concepts:["Pehle wajah, phir rai","Akele mein, facts ke saath","Saaf ummeed aur chhoti date","Line manager kab","Team par asar"],learn:["scrumGuide"],
  points:[
    ["Acceptance criteria","Kaam kab poora maana jayega, uski saaf list. \"Galat password par 5 baar ke baad account lock\" jaisi jaanchne layak line. Isse developer aur tester ek hi cheez samajhte hain. Kai baar \"low performer\" asal mein kharab requirement hoti hai. Wahi kaam kisi aur ko dekar dekhein: wo bhi atakta hai to dikkat kaam mein hai."],
    ["Performance improvement plan","Company ka likhit plan: kya sudhaarna hai, kab tak, kya madad milegi. Ise line manager aur HR chalate hain, PM nahi. PM facts deta hai. Ye pehla kadam nahi hai. Interviewer sunna chahta hai ki usse pehle aapne kya madad ki. Niyam har desh aur company mein alag hain, isliye HR ke saath."],
    ["Capacity","Team sach mein kitna kaam kar sakti hai. Insaan x din, minus chhutti, meetings, support. 10 din ke sprint mein aksar 6 se 7 din ka asli kaam hota hai. Ek insaan 3 project par 33% nahi deta, kyunki badalne mein samay jata hai. Isliye kam project par rakhna aksar training se zyada asar karta hai."]
  ]});

addQuestion({id:"iq-scope-creep",cat:"Interview: Client & Risk",
  question:"How do you handle scope creep?",
  roles:["PM","DM","PO","TPM"],
  what:"Services companies ka roz ka sawaal. Har \"chhota sa\" badlav judkar date aur munafa dono kha jata hai.",
  why:"Interviewer dekhta hai ki aap client ko na kahe bina kharcha dikha sakte hain, aur team ko bhi bacha sakte hain.",
  concepts:["Baseline kya hai","Asar: time, cost, quality","Change request ka raasta","Badlo ya jodo","Contract ka type"],learn:["riceIntercom"],
  points:[
    ["Scope baseline","Manzoor kiya hua scope, jisse har badlav naapa jata hai. Kya andar hai, kya bahar, aur maan kar chali baatein. Dono taraf ki manzoori ke saath. Agile mein poora scope fixed nahi hota. Wahan goal aur budget baseline hote hain, aur backlog badalta rehta hai. Fixed price contract mein agile chalana ho to \"kya bahar hai\" ki list sabse zyada kaam aati hai."],
    ["Change request","Badlav ki likhit maang, asar aur manzoori ke saath. Kya, kyun, kitne din, kitna paisa, kis par asar, kaun manzoor karega. Bahut bhaari process ho to log use chhod dete hain. Ek seema rakhein: aadhe din tak PM tay kare, usse upar sponsor."],
    ["Fixed price, time and material","Ek mein daam pehle tay, doosre mein jitna kaam utna bill. Fixed price mein badlav ka jokhim company par, isliye change control sakht. T&M mein client par, isliye kharche ki khabar baar baar. T&M mein bhi scope creep hota hai: paisa milta hai par date aur goal khisakta hai. Delivery Manager se margin ka asar poochha jata hai: bina bill ka har din margin se jata hai."],
    ["Gold plating","Team ka bina maange extra banana. Achhi neeyat se hota hai. Par use bhi test aur support karna padta hai. Review mein poochhein: ye kis requirement se aaya? Achha idea ho to backlog mein, faisla client ka."]
  ]});

addQuestion({id:"iq-risks",cat:"Interview: Client & Risk",
  question:"How do you build and use a risk register?",
  roles:["PM","DM","SM","TPM"],
  what:"Risk register sab banate hain. Interviewer jaanna chahta hai ki kya aapne usse kabhi koi nuksaan roka.",
  why:"Amazon jaise interviews mein \"How do you manage risks?\" seedha poochha jata hai. Senior role mein fark yahi hai: aap dikkat se pehle bolte hain.",
  concepts:["Risk aur issue ka fark","Likhne ka sahi tareeka","Chaar jawab","Trigger aur owner","Top 5 par dhyaan"],learn:["srePostmortem"],
  points:[
    ["Risk score","Sambhavna x asar. Dono ko 1 se 5 dein. 4 x 5 = 20 upar, 1 x 3 = 3 neeche. Kram banane ke liye. Ye rai hai, naap nahi. 1 x 5 wala chhota score bhi bada khatra ho sakta hai, jaise data ka khona. Aise risk ko score se alag dekhein."],
    ["Contingency","Risk ke liye alag rakha samay ya paisa. Jaane pehchaane risk ke hisaab se. Example: 30% sambhavna x 10 din asar = 3 din. Ek akele risk par 3 din kaafi nahi honge, kyunki wo hoga to 10 din lega. Ye hisaab kai risk ke jod par kaam karta hai. Management reserve alag hai: anjaan cheezon ke liye, sponsor ke paas."],
    ["Trigger","Ishaara ki ab backup plan chalana hai. Date ya number: \"15 tareekh tak approval nahi\", \"error 2% se upar\". Trigger aisa ho ki backup ke liye samay bacha ho. 2 hafte ka backup ho to trigger release se 2 din pehle bekaar hai."],
    ["Spike","Chhota, samay se bandha kaam, sirf jaanne ke liye. Anjaan tech par 2 din: kya ye API hamare kaam ki hai? Nateeja jawab hai, feature nahi. Technical risk ka sabse sasta ilaaj. Ise plan ke shuru mein rakhein. Spike ka code seedha production mein nahi jata."]
  ]});

addQuestion({id:"iq-kickoff",cat:"Interview: Planning & Estimation",
  question:"How do you plan a project?",
  roles:["PM","DM","SM","PO","TPM"],
  what:"\"Kal ek naya project milta hai, aap kya karenge?\" Isme planning, critical path aur pehle 30 din sab aa jaate hain.",
  why:"Google jaise program interviews mein kickoff aur critical path ke sawaal aate hain. Isse aapke sochne ka kram dikhta hai.",
  concepts:["Goal aur success ka naap","Kaun faisla lega","Kaam todna","Dependencies aur critical path","Pehla chhota nateeja"],learn:["atlStories"],
  points:[
    ["Critical path","Kaamon ki sabse lambi jhadi jo project ki kam se kam lambai tay karti hai. Har kaam ka samay aur nirbharta likhein. Har raaste ka jod karein. Sabse bada jod critical path hai. Kai raaste barabar ho sakte hain. Critical kaam chhota karein to doosra raasta critical ban jata hai. Upar: backend 10 se 5 kar do, to screens (6) critical, aur total 15, na ki 14."],
    ["Slack (float)","Kaam kitna late ho sakta hai bina end date hilaye. C ke paas 10 - 6 = 4 din. Critical kaam ke paas zero. Team ko slack batana bahas ka vishay hai: bata dein to kaam phail sakta hai. Par chhupane se bharosa jata hai. Jis team ka kaam doosre par tika hai, use batana aam taur par behtar hai."],
    ["Work breakdown","Bade kaam ko chhote, jaanchne layak hisson mein todna. Nateeje ke hisaab se todein (\"login chalta hai\"), department ke hisaab se nahi (\"backend ka kaam\"). Kitna chhota? Itna ki ek insaan kuch din mein poora kare aur aap dekh sakein ki ho gaya. Door ke kaam mote rakhein, paas aane par todein."],
    ["Fast tracking and crashing","Date bachane ke do tareeke: kaam saath mein karna, ya log badhana. Fast tracking mein dobara kaam ka jokhim. Crashing mein kharcha. Crashing sirf critical kaam par karein. Aur har kaam log badhane se tez nahi hota: naye insaan ko seekhna padta hai, aur purane ko sikhana."]
  ]});

addQuestion({id:"iq-budget",cat:"Interview: Planning & Estimation",
  question:"How do you manage budget and resources?",
  roles:["PM","DM","TPM"],
  what:"Delivery Manager aur Senior PM se paise ka sawaal zaroor aata hai. Yahan kuch aasaan hisaab aur unhe bolne ka tareeka hai.",
  why:"Kai PM kehte hain \"finance dekhta hai\". Bade role mein aapko batana hota hai ki paisa kahan gaya aur ant mein kitna lagega.",
  concepts:["Planned, earned, actual","CPI aur SPI","Ant ka anumaan","Burn rate","Margin"],learn:["pmiEvm"],
  points:[
    ["Earned value","Poore hue kaam ki keemat, budget ke hisaab se. Budget x poora hua pratishat. 10 lakh x 40% = 4 lakh. Poora hua pratishat kaun tay karta hai, sab usi par tika hai. Saaf niyam rakhein: kaam ya to 0% ya 100%. Agile mein poore hue story points ka hissa le sakte hain."],
    ["Estimate at completion","Ant mein kul kitna lagega. Budget / CPI: 10 / 0.8 = 12.5 lakh. Ye maan kar ki aage bhi aisa hi chalega. Agar purani galti dobara nahi hogi to: kharcha + bacha hua kaam = 5 + 6 = 11 lakh. Do anumaan dekar wajah batana, sirf formula bolne se behtar hai."],
    ["Burn rate","Har hafte kitna kharch ho raha hai. Team ka kharcha 1 lakh prati hafta aur 5 lakh bacha, to 5 hafte ka samay (runway). Burn sirf raftaar hai. Team khaali baithi ho tab bhi burn chalta hai. Isliye ise poore hue kaam ke saath dikhayein."],
    ["Margin","Client se mila paisa minus hamara kharcha, pratishat mein. Client 12 lakh deta hai, kharcha 9 lakh: 3 / 12 = 25%. Kharcha 10.5 hua to margin 12.5%, yani aadha. Isliye chhoti si overrun bhi munafe par badi lagti hai. Utilisation aur logon ka mix isse jude hain."]
  ]});

addQuestion({id:"iq-prioritise",cat:"Interview: Planning & Estimation",
  question:"You have ten feature requests and room for two. How do you choose?",
  roles:["PM","DM","PO","TPM"],
  what:"Sab kuch urgent hai, log kam hain. Product Owner, PM aur TPM, teeno se ye aata hai.",
  why:"Google mein \"How do you prioritize projects?\" jaise sawaal pooche jaate hain. Framework ka naam lena aasaan hai, usse \"na\" kehna mushkil.",
  concepts:["Goal se shuru","Value, samay ka asar, mehnat","RICE ka hisaab","Kya nahi karenge","Chhota karna"],learn:["riceIntercom"],
  points:[
    ["RICE","Chaar number se kram: reach, impact, confidence, effort. Reach: tay samay mein kitne log. Impact: 3 bahut bada se 0.25 bahut chhota. Confidence pratishat mein. Effort person-months mein. Number andaaze hain, isliye 1,600 aur 1,500 ka fark matlab nahi rakhta. Confidence imaandari ka number hai: data nahi to 50%. Log apni pasand ke liye reach badha dete hain, isliye source maangein."],
    ["MoSCoW","Must, Should, Could, Won't. Release ke scope ke liye. Must ke bina release bekaar hai. Sab Must ho jaye to matlab khatam. Ek jaanch: iske bina release rok denge? Aur Must ka kaam capacity ke lagbhag 60% tak rakhein, taaki baaki jagah bache."],
    ["Cost of delay","Ek hafta rukne se kitna nuksaan. Festival wala feature: date ke baad value zero. Tax rule: date ke baad jurmana. Aam sudhaar: dheere dheere. Cost of delay ko kaam ki lambai se bhaag dein, to chhote aur zaroori kaam upar aate hain (WSJF, SAFe mein use hota hai)."],
    ["Technical debt","Jaldi mein liya shortcut, jiska byaaj baad mein lagta hai. Har naya badlav dheema aur jokhim bhara ho jata hai. Ise \"refactor\" kah kar nahi, asar kah kar rakhein: \"har release mein 2 din zyada\". Kai team har sprint ka tay hissa iske liye rakhti hain."]
  ]});

addQuestion({id:"iq-go-live",cat:"Interview: Release & Technical",
  question:"How do you run UAT and go-live?",
  roles:["PM","DM","SM","TPM"],
  what:"Release ka din. Isme UAT, go ya no-go, deployment, rollback aur uske baad ki nazar, sab aata hai. Yahan PM ka hissa saaf karte hain.",
  why:"Delivery aur TPM interview mein poochha jata hai ki aap deployment mein sach mein kya karte hain. \"DevOps karta hai\" kaafi nahi.",
  concepts:["Go ya no-go ki sharten","Rollback ka trigger","UAT sign-off","Deployment ka tareeka","Hypercare"],learn:["fowlerCanary","atlCicd"],
  points:[
    ["Rollback","Purane, chalte version par wapas. Code wapas laana aasaan hai. Tay trigger, tay insaan, pehle se ki hui practice. Mushkil database hai. Naye version ne data badal diya to purana code use nahi samajhta. Isliye pehle sirf naya column jodte hain, purana baad mein hatate hain. Kabhi aage badhkar theek karna (roll forward) hi sahi hota hai."],
    ["Blue-green deployment","Do ek jaise environment. Naya taiyaar, phir traffic udhar. Blue chal raha hai, green par naya version jaanchte hain, phir switch. Dikkat ho to turant wapas. Thode samay ke liye double kharcha. Aur database aksar dono ka ek hi hota hai, isliye uska badlav dono version ke saath chalna chahiye."],
    ["Feature flag","Code live hai, par feature ka switch band. Deploy aur release alag ho jaate hain. Pehle team, phir 5% users, phir sab. Purane flag saaf karne padte hain, warna code uljhta hai. Har flag ka owner aur hatane ki date rakhein."],
    ["UAT","Client ya asli users ki jaanch: kya isse mera kaam hota hai? QA dekhta hai ki sahi bana. UAT dekhta hai ki sahi cheez bani. Sign-off mein likhein ki kin khule bug ke saath manzoor hai. UAT mein pehli baar badi galti mile to dikkat demo ki hai: client ne pehle dekha hi nahi."],
    ["Smoke test","Deploy ke turant baad ki chhoti jaanch. Login, ek order, ek payment, ek email. 10 se 15 minute. Kuch hissa automatic hona chahiye. Production mein payment ki jaanch ke liye tay test account aur refund ka tareeka pehle se ho."]
  ]});

addQuestion({id:"iq-outage",cat:"Interview: Release & Technical",
  question:"Production goes down during a release. What do you do?",
  roles:["PM","DM","TPM"],
  what:"Raat ko live system band ho gaya. Is sawaal mein aapka dimaag, sandesh aur baad ki seekh, teeno dekhe jaate hain.",
  why:"TPM aur Delivery Manager ke liye ye lagbhag pakka sawaal hai, khaas kar SLA wale clients ke saath.",
  concepts:["Pehle service wapas, wajah baad mein","Roles: lead, fix, sandesh","Severity","Tay samay par update","Blameless review"],learn:["srePostmortem","sreSlo"],
  points:[
    ["SLA, SLO, SLI","Vaada, andar ka lakshya, aur asli naap. SLI: asli number, jaise 99.95% requests sahi. SLO: hamara lakshya, 99.9%. SLA: client se vaada, jaise 99.5%, tootne par penalty. SLO ko SLA se sakht rakhte hain, taaki vaada tootne se pehle pata chale. 30 din mein 99.9% matlab lagbhag 43 minute band rehne ki gunjaish. 99.5% matlab lagbhag 3.6 ghante."],
    ["Error budget","Kitni galti ki jagah bachi hai. 100% - SLO. 43 minute mein se 30 lag gaye to 13 bache. Budget khatam to naye feature kam, stability zyada. Isse \"speed ya stability\" ki bahas ek number par aa jaati hai."],
    ["MTTR","Theek hone mein ausat samay. Shuru se wapas aane tak. 3 incident: 20, 40, 60 minute, to ausat 40. Log alag alag ghadi shuru karte hain: pata chalne se ya shuru hone se. Pehle paribhasha poochhein. Ausat ek bahut lambi outage ko chhupa sakta hai, isliye sabse lambi bhi dikhayein."],
    ["Severity","Dikkat kitni badi hai, tay levels mein. Sev 1: sab band ya paisa aur data ka khatra. Sev 2: bada hissa. Sev 3: chhota, raasta hai. Level asar se tay ho, gusse se nahi. Har level ka jawab ka samay aur kisko jagana hai, pehle se likha ho. Shak ho to upar ka level, baad mein ghata dein."]
  ]});

addQuestion({id:"iq-website",cat:"Interview: Release & Technical",
  question:"What happens when you type a website address and press Enter?",
  roles:["TPM","PM","DM","PO"],
  what:"TPM interviews ka sabse mashhoor technical sawaal. Ek guide ke anusaar \"internet kaise kaam karta hai\" jaise sawaal unke jama kiye sawaalon mein lagbhag 15% the.",
  why:"Ek hi jawab se DNS, server, database, security aur speed, sab par aapki samajh dikh jaati hai. Aur aage ke har technical sawaal ki neev yahi hai.",
  concepts:["DNS se pata milna","HTTPS se surakshit baat","Frontend, backend, database","Cache aur CDN","Kahan dheema ya band ho sakta hai"],learn:["mdnWeb","cfHttps","mdnHttp"],
  points:[
    ["DNS","Naam ko IP address mein badalna. Browser, computer, phir internet provider ka resolver. Usko na pata ho to root, .com aur phir domain ka apna name server. Har record ka TTL hota hai: kitni der tak yaad rakhna hai. Server badalna ho to kuch din pehle TTL kam karte hain, taaki naya pata jaldi phaile. Migration plan mein ye line sabko pasand aati hai."],
    ["TLS and HTTPS","HTTP, par encryption aur pehchaan ke saath. Server certificate dikhata hai, browser jaanchta hai ki bharose wali sanstha ne diya, phir dono ek chaabi tay karte hain. Dheemi asymmetric encryption sirf shuru mein, phir tez symmetric key. Certificate khatam ho to site \"band\" lagti hai. Auto-renewal aur alert dono chahiye. Aur HTTPS ka matlab ye nahi ki site imaandar hai."],
    ["TCP and UDP","Data bhejne ke do tareeke: pakka, ya tez. TCP kram aur pahunch ki jaanch karta hai: pages, payments. UDP bina jaanch ke bhejta hai: video call, games. HTTP/3, QUIC par chalta hai jo UDP ke upar hai, aur pakkepan ka kaam khud karta hai. Isliye \"website hamesha TCP\" ab poora sach nahi."],
    ["Load balancer","Traffic ko kai server mein baantne wala. Ek server band ho to baaki par bhejta hai. Health check se pata rakhta hai. Login ki jaankari ek server ki memory mein ho to doosre server par user logout ho jata hai. Isliye use saanjhi jagah rakhte hain. Scaling ki baat mein yahi poochha jata hai."],
    ["Cache and CDN","Taiyaar copy, paas mein rakhi hui. Browser, CDN, server aur database, har jagah cache ho sakta hai. CDN duniya bhar mein images aur files rakhta hai. Mushkil: purani copy kab hatayein. Price badli par user ko purani dikhi, ye cache ki dikkat hai. Har user ka alag data, jaise cart, CDN par galti se cache ho jaye to suraksha ka mamla hai."]
  ]});

addQuestion({id:"iq-many-teams",cat:"Interview: Planning & Estimation",
  question:"How do you track dependencies between teams that have different priorities?",
  roles:["DM","SM","TPM","PM"],
  what:"Program level ka sawaal: kai teams, ek hi release. Yahan SAFe, dependencies aur bina authority ke tal-mel aata hai.",
  why:"Badi companies mein kaam ek team ka nahi hota. MNC job descriptions mein SAFe aur \"cross-team dependencies\" aksar likha hota hai.",
  concepts:["Ek saanjha goal","Dependency ka owner aur date","Jaldi integration","Chhoti governance","SAFe ke shabd"],learn:["safePi","scrumGuide"],
  points:[
    ["PI Planning","SAFe mein kai teamon ki saanjhi planning, 8 se 12 hafte ke liye. Aam taur par do din. Business goal, team ke plan, dependency board, risk, aur ant mein team ka bharosa vote. Nateeja: PI objectives aur ART planning board (pehle ise program board kehte the). Objectives business value ke saath hote hain, story ki list nahi. Kuch \"uncommitted\" rakhe jaate hain, jahan pakka nahi. Ise 12 hafte ka fixed waterfall bana dena aam galti hai."],
    ["Agile Release Train","Teamon ka samooh jo ek hi product ya value par saath chalta hai. Aksar 50 se 125 log, ek hi rhythm par. RTE ise chalata hai, Product Management backlog dekhta hai. Har department ka train banana galat hai. Train value ke hisaab se banna chahiye, taaki zyada tar dependency usi ke andar rahe."],
    ["API contract","Do teamon ke beech tay format, code se pehle. Kaun se fields, kaunsi galti par kya jawab, ek likhit file mein. App team nakli API (mock) se kaam shuru karti hai. Contract test har build par jaanchta hai ki kisi ne format nahi toda. Badalna ho to naya version, purana kuch samay saath chalta hai."],
    ["Scrum of Scrums","Har team ka ek insaan, chhoti baithak, sirf beech ki baatein. Kya badla, kya dene wale hain, kahan atke. Status meeting ban jaye to log aana band karte hain. Status board par, baithak sirf faislon ke liye. LeSS aur Nexus jaise doosre tareeke bhi hain, halke dhaanche ke saath."]
  ]});

addQuestion({id:"iq-metrics",cat:"Interview: Planning & Estimation",
  question:"Which metrics do you track, and why?",
  roles:["PM","DM","SM","PO","TPM"],
  what:"Number bolna aasaan hai, sahi number chunna mushkil. Yahan seekhte hain kaun sa number kis faisle ke liye hai.",
  why:"Senior interview mein poochha jata hai ki project theek chal raha hai, ye aapko kaise pata. \"Team happy hai\" kaafi nahi.",
  concepts:["Output aur outcome ka fark","Flow ke number","Quality ke number","Number ka galat istemal","Number se faisla"],learn:["doraGuide","atlMetrics"],
  points:[
    ["Velocity","Ek sprint mein poora hua kaam, story points mein. Pichhle 3 se 5 sprint ka ausat. 20, 26, 23 ka ausat 23. 115 point bache to lagbhag 5 sprint. Ek number ki jagah range dein: 20 par 6 sprint (5.75), 26 par 5 (4.4). AI tools se coding badli to purani velocity par bharosa kam karein aur kuch sprint naya data lein."],
    ["Cycle time and lead time","Cycle: kaam shuru se khatam. Lead: maang se khatam. Maang 1 tareekh, shuru 11, khatam 15. Cycle 4 din, lead 14 din. Client lead time mehsoos karta hai. Ausat se zyada \"85% kaam itne din mein\" kaam ka hai, usi se vaada hota hai. Little's Law: chalu kaam / roz ka poora kaam = ausat cycle time. 20 / 2 = 10 din. Chalu kaam 10 karein to 5 din."],
    ["Burndown and burnup","Bacha kaam, ya poora hua kaam, samay ke saath. Burndown ek line: bacha hua. Burnup do line: poora hua aur kul scope. Scope badhne par burndown mein lagta hai team dheemi hai. Burnup mein dono alag dikhte hain. Isliye client ke liye burnup behtar."],
    ["DORA metrics","Software delivery ki sehat ke mashhoor number. Paanch number hain. Speed: kitni baar release, badlav se live tak ka samay, kharab release se ubharne ka samay. Stability: kitni release mein dikkat, aur dikkat theek karne ke liye kitni extra release. Pehle chaar the, isliye purani kitaabon mein \"four keys\" milega. DORA ki research kehti hai ki achhi teams dono mein achhi hoti hain, ek ke badle doosra nahi. Ise logon ki tulna ke liye nahi, apni team ke sudhaar ke liye rakhein."],
    ["Goodhart's law","Number ko lakshya bana do to wo achha naap nahi rehta. Bug ki ginti par inaam do to log chhote bug likhenge. Bachne ka tareeka: do number saath, jaise speed aur production bugs. Aur team ko khud number chunne mein shaamil karna."]
  ]});
