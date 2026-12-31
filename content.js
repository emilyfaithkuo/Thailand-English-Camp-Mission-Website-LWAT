/*
  START HERE: Edit camp details and links in SETTINGS, then edit the English
  and Traditional Chinese sections below. Keep both languages up to date.
  Leave unconfirmed fields empty. Relative image paths, e.g.
  "camp-hero.jpg", are supported. Never put private information here.
*/
const SETTINGS = {
  registrationUrl: "", // Paste approved HTTPS Google Form link
  donationUrl: "",     // Paste approved HTTPS church donation page
  contactEmail: "",    // Official mission contact, if approved
  campDates: { en: "July 1–7, 2027", zh: "2027 年 7 月 1–7 日", th: "1–7 กรกฎาคม 2027" },
  campLocation: { en: "", zh: "" },
  photo: {
    hero: "", mission: "", camp: "", archive: ""
  },
  photoAlt: {
    hero: {en:"Camp photograph",zh:"營會照片"},
    mission: {en:"Mission activity photograph",zh:"短宣活動照片"},
    camp: {en:"Camp theme artwork",zh:"營會主題圖片"},
    archive: {en:"Past camp photograph",zh:"歷年營會照片"}
  },
  // Add a completed trip here (with permission to publish its images).
  // Example structure: {year:"2026", title:{en:"Camp title",zh:"營會主題"}, summary:{en:"Approved recap",zh:"核准的回顧"}, image:"2026.jpg", link:"https://..."}
  archives: []
};

const COPY = {
 en: {
  name:"Thailand English Camp Mission", nameSub:"Faith · Education · Friendship",
  nav:{home:"Home",mission:"Our Mission",camp:"2027 Camp",archives:"Our Journey",volunteer:"Join Us",support:"Support"},
  skip:"Skip to content",menu:"Menu",lang:"Language", photo:"Photo placeholder", illustration:"Illustration / theme image placeholder", pending:"To be confirmed", draft:"Website prototype · Details subject to confirmation",
  home:{
   eyebrow:"Northern Thailand · Christian mission",
   title:"Across borders,\nunited in love.",
   intro:"Sharing God's love through English education, meaningful friendships and joyful service in northern Thailand.",
   primary:"Explore the 2027 camp", secondary:"Get involved",
   heroCaption:"Our camp, through the eyes of our team.", heroPhoto:"Add an approved photograph of your camp or local landscape.",
   missionTitle:"More than an English camp.",
   missionBody:"Our vision is to create a welcoming space where children can discover the joy of learning English, explore Bible stories, build friendships and experience Christian love through everyday acts of service.",
   readMission:"Our mission",
   pillars:[["01","Learn together","English lessons made memorable through conversation, songs, games and hands-on activities."],["02","Grow in faith","Bible stories come alive through drama, art and shared reflection."],["03","Serve with love","We hope to nurture lasting relationships with local partners, teachers and children."]],
   campLabel:"Upcoming camp · 2027",campTitle:"Exodus: a journey of faith",campBody:"Follow Moses from the Nile to the Red Sea through six interactive story experiences. Discover how courage, hope and trust in God can shape a journey.",campButton:"Discover the camp",
   archiveTitle:"Every summer has a story.",archiveBody:"A place to preserve camp memories, testimonies and lessons for future teams.",archiveButton:"Explore our journey",
   involveTitle:"Be part of the journey.", involveBody:"Whether you are preparing to serve, supporting the team in prayer, or helping make the camp possible, there is a place for you.",
   join:"Volunteer with us", support:"Pray & support"
  },
  mission:{
   label:"Why we serve",title:"Faith expressed through service.", intro:"English education, Christian faith and cross-cultural friendship come together in a camp shaped by care for children and respect for local communities.",
   photo:"Add an approved photograph of a group activity or team meeting.",
   sections:[["Our purpose","To share God's love through practical service, offering children opportunities to learn, create and build confidence."],["Our approach","We plan interactive English activities, storytelling, songs, crafts and games, in partnership with the people who know their community best."],["Our commitment","We aim to listen before acting, respect local culture, care for children's safety and privacy, and learn from one another."]],
   partnerTitle:"Our partners",partnerBody:"Church names, local schools, community partners and mission history will be added after confirmation and approval.",
   cta:"See the 2027 camp"
  },
  camp:{
   label:"Annual camp · 2027",title:"Exodus: A journey of faith.",intro:"This year's planned theme follows the story of Moses, from his childhood in Egypt to God's deliverance of the Israelites. Children will explore the story through language, movement, storytelling and art.",
   dates:"Dates", location:"Location", theme:"Bible theme", themeValue:"Exodus",
   storyTitle:"Six moments in the story",storyIntro:"Our planned story stations introduce key events in accessible, age-appropriate ways.",
   stories:[["01","Baby Moses","A baby is placed in a basket on the Nile and welcomed into the royal household."],["02","Moses leaves Egypt","Moses makes a grave mistake, leaves Egypt and begins a new chapter."],["03","The burning bush","God calls Moses to return to Egypt and help the Israelites."],["04","Moses and Pharaoh","Moses asks Pharaoh to release the people; the first nine plagues follow."],["05","The Passover","The Israelites prepare for Passover, and Pharaoh finally lets them go."],["06","Across the Red Sea","God opens a way through the sea, and the Israelites are delivered."]],
   activitiesTitle:"How we plan to learn",activities:[["English","Vocabulary and conversations connected to each story."],["Drama","Interactive retellings using props and simple dialogue."],["Art","Hands-on activities that connect to the Bible story."],["Music & games","Songs, movement and teamwork."]],
   note:"The final schedule, age groups, teaching materials and logistics are still being developed.",
   cta:"Volunteer information",photo:"Add approved camp artwork or an Exodus-themed banner."
  },
  archives:{
   label:"Camp archive",title:"Every summer has a story.",intro:"Our annual archive will bring together approved photographs, team reflections, testimonies and highlights so future volunteers can learn from the journeys before them.",
   emptyTitle:"The archive is growing.",emptyBody:"Past-year recaps are not yet available on this prototype. Add confirmed trip years, photos, and team reflections when they're ready.",
   photo:"Add an approved photo from a past camp.",
   includeTitle:"What each year's archive can include",include:["Camp theme and dates","Highlights and activities","Approved photo gallery","Volunteer reflections and lessons"],
   open:"Read the recap", current:"Explore the upcoming 2027 camp"
  },
  volunteer:{
   label:"Volunteer registration",title:"Join the journey.",intro:"Interested in serving at a future English camp? Volunteers help prepare lessons, create activities, support storytelling and encourage children through friendship and service.",
   roleTitle:"Ways to serve",roles:[["Teaching & conversation","Help children practice English through guided and playful activities."],["Arts, music & drama","Prepare creative stations, songs and Bible skits."],["Logistics & team care","Support preparation, materials and the day-to-day needs of the team."]],
   processTitle:"How to get involved",process:["Read the confirmed camp dates, expectations and requirements.","Complete the official interest or application form when it opens.","Wait for the mission coordinator to confirm next steps."],
   formTitle:"Volunteer interest form",formLive:"Open the approved registration form to express interest. Submitting it is not confirmation of acceptance.",
   formPending:"The official application link has not been provided. Registration is not open through this prototype, and no information is being collected.",
   formButton:"Open registration form",formDisabled:"Registration link pending",
   note:"Eligibility, training, travel, costs and deadlines will be confirmed by the mission team.",
   contact:"Email the mission team"
  },
  support:{
   label:"Prayer & giving",title:"Walk alongside our mission.",intro:"Thank you for considering ways to support the English Camp. Your prayers, encouragement and practical help are meaningful to the team.",
   ways:[["Pray","Pray for the children, local partners, team preparation, safe travel and the relationships formed during camp."],["Encourage","Share the mission with your church community and encourage those preparing to serve."],["Give","When confirmed, the official church giving channel will explain how to contribute and what needs the gifts will support."]],
   givingTitle:"Official giving channel",givingLive:"Use the approved church donation page for current giving instructions.",
   givingPending:"Donation instructions and the recipient have not been confirmed. No payments are accepted on this prototype.",
   givingButton:"Visit official donation page",givingDisabled:"Donation link pending",
   needsTitle:"Potential areas of support",needs:["English teaching materials and crafts","Camp activity supplies","Local coordination and logistics"],
   note:"These are illustrative categories, not a confirmed budget or fundraising target. Giving and financial reporting will follow church-approved arrangements."
  },
  footerText:"Sharing God's love through English education, friendship and service.",
  footerPages:"Explore",footerConnect:"Get involved",copyright:"Thailand English Camp · Prototype",
  privacy:"Only approved camp information and photographs should be published."
 },
 zh: {
  name:"泰國英語營短宣", nameSub:"信仰 · 教育 · 友誼",
  nav:{home:"首頁",mission:"我們的使命",camp:"2027 年英語營",archives:"歷年回顧",volunteer:"加入我們",support:"支持我們"},
  skip:"跳至主要內容",menu:"選單",lang:"語言",photo:"照片預留位置",illustration:"插圖／主題圖片預留位置",pending:"待確認",draft:"網站原型 · 詳細資訊待確認",
  home:{
   eyebrow:"泰國北部 · 基督教短宣",
   title:"跨越國界，\n因愛相聚。",
   intro:"透過英語教育、真摯的友誼與喜樂的服事，在泰國北部分享上帝的愛。",
   primary:"探索 2027 年英語營",secondary:"加入我們",
   heroCaption:"透過團隊的視角，記錄營會中的美好時光。",heroPhoto:"請加入經同意公開的營會或當地風景照片。",
   missionTitle:"不只是一場英語營。",
   missionBody:"我們盼望營造充滿關愛的環境，讓孩子們享受學習英語的樂趣、探索聖經故事、建立友誼，並在日常服事中感受基督的愛。",
   readMission:"了解我們的使命",
   pillars:[["01","一起學習","透過對話、歌曲、遊戲與實作活動，讓英語學習更生動。"],["02","信仰成長","透過戲劇、美術與分享反思，讓聖經故事更加鮮活。"],["03","以愛服事","我們盼望與當地夥伴、老師及孩子們建立長久的關係。"]],
   campLabel:"年度英語營 · 2027",campTitle:"出埃及記：信心的旅程",campBody:"跟隨摩西從尼羅河走向紅海，在六個互動故事體驗中，認識勇氣、盼望與對上帝的信靠。",campButton:"探索年度營會",
   archiveTitle:"每個夏天都有一個故事。",archiveBody:"保存營會回憶、見證與學習心得，讓未來的團隊能夠延續這段旅程。",archiveButton:"瀏覽歷年回顧",
   involveTitle:"邀請您與我們同行。",involveBody:"無論您正預備參與服事、為團隊代禱，或協助營會順利進行，都能成為這段旅程的一部分。",
   join:"參與服事",support:"代禱與支持"
  },
  mission:{
   label:"我們服事的原因",title:"以服事活出信仰。",intro:"透過英語教育、基督教信仰與跨文化友誼，我們盼望建立一個關愛孩子、尊重當地社群的營會。",
   photo:"請加入經同意公開的團體活動或同工聚會照片。",
   sections:[["我們的目標","透過實際服事分享上帝的愛，為孩子提供學習、創作及建立自信的機會。"],["我們的方式","與最了解當地社群的夥伴合作，規劃互動英語活動、故事、歌曲、美勞及遊戲。"],["我們的承諾","先聆聽再行動，尊重當地文化，重視兒童安全與隱私，並彼此學習。"]],
   partnerTitle:"合作夥伴",partnerBody:"教會名稱、當地學校、社區夥伴及短宣歷史將於確認並取得同意後補上。",
   cta:"認識 2027 年英語營"
  },
  camp:{
   label:"年度英語營 · 2027",title:"出埃及記：信心的旅程。",intro:"今年規劃的主題是摩西的故事，從他在埃及的童年到上帝拯救以色列人。孩子們將透過語言、肢體活動、故事與美術探索這段旅程。",
   dates:"營會日期",location:"地點",theme:"聖經主題",themeValue:"出埃及記",
   storyTitle:"故事中的六個重要時刻",storyIntro:"我們規劃以適合孩子年齡的互動方式，介紹故事中的重要事件。",
   stories:[["01","嬰孩摩西","嬰孩被放在尼羅河的籃子中，後來由埃及王室收養。"],["02","摩西離開埃及","摩西犯下嚴重的錯誤，離開埃及，開始人生的新篇章。"],["03","燃燒的荊棘","上帝呼召摩西返回埃及，幫助以色列人。"],["04","摩西與法老","摩西請求法老釋放百姓，接著發生前九災。"],["05","逾越節","以色列人預備逾越節，法老終於同意讓他們離開。"],["06","渡過紅海","上帝在海中開出道路，拯救以色列人。"]],
   activitiesTitle:"我們的學習方式",activities:[["英語","與每個故事相關的單字及對話。"],["戲劇","運用道具與簡單對白，互動演繹故事。"],["美術","透過手作活動連結聖經故事。"],["音樂與遊戲","透過歌曲、肢體活動及團隊合作學習。"]],
   note:"最終課程表、年齡分組、教材及各項安排仍在規劃中。",
   cta:"了解志工資訊",photo:"請加入經核准的營會美術作品或出埃及記主題圖片。"
  },
  archives:{
   label:"歷年營會",title:"每個夏天都有一個故事。",intro:"歷年回顧將收錄經同意公開的照片、團隊心得、見證與營會精彩時刻，讓未來的志工能夠延續前人的服事經驗。",
   emptyTitle:"回顧資料陸續整理中。",emptyBody:"目前原型尚未收錄過往營會紀錄。待資料整理妥當後，將新增已確認的年份、照片與團隊心得。",
   photo:"請加入經同意公開的歷年營會照片。",
   includeTitle:"每年可收錄的內容",include:["營會主題與日期","精彩活動與學習成果","經同意公開的照片","志工心得與經驗分享"],
   open:"閱讀營會回顧",current:"探索即將到來的 2027 年英語營"
  },
  volunteer:{
   label:"志工報名",title:"一起踏上服事的旅程。",intro:"有興趣參與未來的英語營嗎？志工協助預備課程、設計活動、支援故事演出，並透過友誼與服事鼓勵孩子。",
   roleTitle:"服事方式",roles:[["教學與英語對話","透過引導與遊戲，幫助孩子練習英語。"],["美術、音樂與戲劇","預備創意活動、歌曲及聖經短劇。"],["行政與團隊支援","協助行前預備、物資及團隊日常需要。"]],
   processTitle:"如何加入",process:["閱讀確認後的營會日期、參與須知及條件。","報名開放後，填寫正式的意願調查或申請表。","等候短宣負責人確認後續安排。"],
   formTitle:"志工意願登記",formLive:"請透過正式報名表表達參與意願。提交表單不代表已錄取。",
   formPending:"尚未提供正式申請表連結。本網站原型未開放報名，也不會收集任何個人資料。",
   formButton:"開啟報名表",formDisabled:"報名連結待確認",
   note:"報名資格、訓練、交通、費用及截止日期將由短宣團隊確認。",
   contact:"聯絡短宣團隊"
  },
  support:{
   label:"代禱與奉獻",title:"與我們同行。",intro:"感謝您願意了解如何支持英語營。您的代禱、鼓勵及實際協助，對團隊而言都十分珍貴。",
   ways:[["代禱","為孩子們、當地夥伴、行前預備、旅途平安及營會中建立的關係禱告。"],["鼓勵","在教會群體中分享短宣資訊，鼓勵預備參與服事的同工。"],["奉獻","確認後，正式的教會奉獻管道將說明如何支持及款項的用途。"]],
   givingTitle:"正式奉獻管道",givingLive:"請透過經核准的教會奉獻頁面了解最新奉獻方式。",
   givingPending:"奉獻方式與受款單位尚待確認。本網站原型不接受任何款項。",
   givingButton:"前往正式奉獻頁面",givingDisabled:"奉獻連結待確認",
   needsTitle:"可能的支持項目",needs:["英語教材和美勞材料","營會活動用品","當地協調及行政支援"],
   note:"以上僅為示例，並非已確認的預算或募款目標。奉獻與財務報告將依教會核准的方式辦理。"
  },
  footerText:"透過英語教育、友誼與服事，分享上帝的愛。",
  footerPages:"探索網站",footerConnect:"參與我們",copyright:"泰國英語營 · 網站原型",
  privacy:"僅應公開經核准的營會資訊及照片。"
 }
};

/* LWAT identity and 2025 Creation camp. Keep photos and clips private until
   LWAT and participants have approved public release. */
SETTINGS.organizationUrl = "https://www.lwat.org.tw/";
SETTINGS.registrationEmbedUrl = ""; // Approved Google Forms EMBED URL, not an edit URL.
SETTINGS.photo.hero = "creation-celebration.webp";
SETTINGS.photo.mission = "creation-art.webp";
SETTINGS.photo.archive = "creation-group.webp";
SETTINGS.photoAlt.hero = {en:"Camp participants holding their Creation-themed craft projects",zh:"孩子與同工展示創世記主題手作品"};
SETTINGS.photoAlt.mission = {en:"An interactive Creation story lesson with a colorful mural",zh:"同工以彩色壁畫帶領創造故事互動課程"};
SETTINGS.photoAlt.archive = {en:"Group photo from the first English camp",zh:"首屆英語營團體合照"};
SETTINGS.gallery = [
 ["creation-art.webp","Learning the Creation story","學習創造故事"],
 ["creation-drama.webp","Bringing Genesis to life","創世記互動演出"],
 ["creation-school.webp","Learning in small groups","小組英語學習"],
 ["creation-cards.webp","Vocabulary and card games","單字與卡牌遊戲"],
 ["creation-stations.webp","Hands-on English stations","英語互動闖關"],
 ["creation-movement.webp","Songs and movement","歌曲與律動"],
 ["creation-games.webp","Teamwork through games","遊戲中的團隊合作"],
 ["creation-balloon.webp","A joyful team activity","歡樂團隊活動"],
 ["creation-community.webp","Time with the local community","與當地社群相聚"],
 ["creation-celebration.webp","Celebrating our creations","展示創作成果"],
 ["creation-group.webp","A group memory","營會團體回憶"]
];
SETTINGS.videos = [
 ["camp-school-songs.mp4","camp-school-songs-poster.webp","Songs and movement at school","校園歌曲與律動"],
 ["camp-team-songs.mp4","camp-team-songs-poster.webp","Team-led song activity","同工帶領歌唱活動"],
 ["camp-movement.mp4","camp-movement-poster.webp","Joyful movement together","歡樂律動"],
 ["camp-classroom.mp4","camp-classroom-poster.webp","Interactive classroom activity","教室互動活動"]
];
SETTINGS.archives = [{
 year:"2025",title:{en:"Creation · In the beginning",zh:"創世記 · 起初"},
 summary:{en:"Our first Thailand English Camp explored God's creation through Bible storytelling, English lessons, crafts, songs and group games. These memories show children and volunteers learning and creating together.",zh:"首屆泰國英語營以創造為主題，透過聖經故事、英語課程、美勞、歌曲與團體遊戲，一起探索上帝的創造。照片與影片記錄了孩子和同工共同學習、創作的時光。"},
 image:"creation-group.webp",link:""
}];
Object.assign(COPY.en,{
 nameSub:"Light of the World Association Taiwan",
 nav:{home:"Home",mission:"Our Mission",camp:"2027 Camp",archives:"Our Journey",volunteer:"Join Us",application:"Apply",support:"Support"},
 organization:"Light of the World Association Taiwan (LWAT)",organizationLink:"Visit LWAT's official website",
 verseLabel:"Matthew 5:14–16",verse:"“You are the light of the world. A town built on a hill cannot be hidden. Neither do people light a lamp and put it under a bowl. Instead they put it on its stand, and it gives light to everyone in the house. In the same way, let your light shine before others, that they may see your good deeds and glorify your Father in heaven.”",
 galleryTitle:"Memories in photographs",videoTitle:"2025 Thailand English Camp",videoIntro:"Watch moments from our first camp: songs, movement and learning together.",videosMore:"More camp moments",archive2025:"2025 · Creation (Genesis)",privateMedia:"Private preview: photographs and clips are awaiting public-release approval.",
 application:{label:"Thailand mission application",title:"Apply to serve.",intro:"Begin with the volunteer interest form, then complete the full mission application using the approved secure process provided by LWAT.",onlineTitle:"Online interest form",onlineIntro:"Try the form below using sample information only. This private prototype does not send or store responses.",name:"Name",email:"Email",school:"School / year (optional)",interest:"Why are you interested in the camp?",send:"Preview submission",demoResult:"Demo complete. Nothing was sent or saved. The official form will be connected after approval.",pdfTitle:"Full mission application",pdfIntro:"Review the three-page 2026 application as a reference. A confirmed 2027 version and secure return instructions are still pending.",pdf:"Download 2026 application (PDF)",view:"View application PDF",sections:["Personal and travel information","Emergency contacts and health information","Consent for treatment and release of liability","Spiritual life, experience and motivation"],sensitive:"For your privacy, do not enter passport, medical, insurance, emergency contact, or signature details into this demonstration or send them by ordinary email. The mission team will provide the approved secure submission method.",official:"Official online form",officialNote:"Complete the official interest form below. Submission does not confirm acceptance.",pending:"2027 registration is not yet confirmed.",volunteerLink:"Volunteer information"}
});
Object.assign(COPY.en.home,{
 eyebrow:"Light of the World Association Taiwan · Northern Thailand",
 title:"You are the light\nof the world.",
 intro:"Let the light of Christ shine through learning, friendship and service in northern Thailand.",
 heroCaption:"2025 · Our first English camp, themed Creation.",
 missionTitle:"Let our light shine.",
 missionBody:"Inspired by LWAT's commitment to holistic care, we bring people together across cultures to learn from one another, share the love of Christ, and put faith into practice.",
 pillars:[["","Learn together","We teach and learn side by side, using English, creative activities and games to encourage curiosity, confidence and understanding."],["","Grow in faith","Through Bible stories, songs and reflection, we explore God's truth and encourage one another to live as followers of Christ."],["","Serve with love","We put faith into action by sharing our time, offering warmth and care, and building respectful relationships with the local community."]],
 archiveTitle:"Where our journey began.",archiveBody:"In 2025, our first English Camp explored Creation through Genesis. Revisit the songs, stories, friendships and joyful learning that made it memorable.",archiveButton:"Explore the 2025 camp",
});
Object.assign(COPY.en.mission,{
 intro:"The Thailand English Camp is rooted in the vision of Light of the World Association Taiwan: to bring people together through teaching, learning, sharing and practical acts of Christian care.",
 sections:[["Learning and teaching","We offer opportunities for children and volunteers to learn from one another through English, creativity and cross-cultural friendship."],["Sharing the light of Christ","We explore biblical truth and encourage faith to be lived through kindness, courage and love."],["Whole-person care","We seek to serve with humility, respect local culture, listen to our partners and care for the dignity and safety of children."]],
 partnerTitle:"Light of the World Association Taiwan",
 partnerBody:"LWAT encourages Christians and those exploring faith to serve, share, teach and learn, putting their beliefs into practice through nonprofit, whole-person care. Learn more about the association's purpose and goals on its official website."
});
Object.assign(COPY.zh,{
 nameSub:"台灣世光協會",
 nav:{home:"首頁",mission:"我們的使命",camp:"2027 年英語營",archives:"歷年回顧",volunteer:"加入我們",application:"報名申請",support:"支持我們"},
 organization:"社團法人台灣世光協會",organizationLink:"造訪世光協會官方網站",
 verseLabel:"馬太福音 5:14–16",verse:"「你們是世上的光。城造在山上是不能隱藏的。人點燈，不是放在斗底下，是放在燈臺上，就照亮一家的人。你們的光也當這樣照在人前，叫他們看見你們的好行為，便將榮耀歸給你們在天上的父。」",
 galleryTitle:"營會照片回顧",videoTitle:"2025 泰國英語營",videoIntro:"重溫首屆營會的歌曲、律動和共同學習的時光。",videosMore:"更多營會影片",archive2025:"2025 · 創世記（創造）",privateMedia:"私人預覽：照片及影片仍待公開使用授權確認。",
 application:{label:"泰國短宣報名",title:"加入服事的行列。",intro:"請先填寫志工意願表，並依照世光協會核准的安全流程完成正式短宣申請。",onlineTitle:"線上意願登記",onlineIntro:"請僅使用測試資料試填下方表單。本私人網站原型不會傳送或儲存資料。",name:"姓名",email:"電子郵件",school:"學校／年級（選填）",interest:"為什麼想參與營會？",send:"預覽送出",demoResult:"測試完成，未傳送或儲存任何資料。正式表單將於核准後連結。",pdfTitle:"完整短宣申請表",pdfIntro:"可先閱讀三頁的 2026 年申請表作為參考；2027 年正式版本與安全繳交流程仍待確認。",pdf:"下載 2026 年申請表（PDF）",view:"檢視申請表 PDF",sections:["個人與交通資訊","緊急聯絡人與健康資料","醫療同意書與免責聲明","信仰生活、經驗及參與動機"],sensitive:"為保護隱私，請勿在測試表單輸入護照、醫療、保險、緊急聯絡人或簽名資訊，也不要以一般電子郵件傳送。短宣團隊將提供經核准的安全繳交方式。",official:"正式線上表單",officialNote:"請填寫下方正式意願表。提交不代表已錄取。",pending:"2027 年報名尚待確認。",volunteerLink:"志工資訊"}
});
Object.assign(COPY.zh.home,{
 eyebrow:"台灣世光協會 · 泰國北部",
 title:"你們是\n世上的光。",
 intro:"透過學習、友誼與服事，讓基督的光在泰國北部照耀。",
 heroCaption:"2025 · 首屆英語營，以創造為主題。",
 missionTitle:"讓我們的光照耀。",
 missionBody:"秉持世光協會全人關懷的理念，我們跨越文化彼此學習，分享基督的愛，並在生活中實踐信仰。",
 pillars:[["","一起學習","透過英語、創意活動與遊戲，在教學相長中鼓勵好奇心、自信與理解。"],["","信仰成長","藉由聖經故事、歌曲與反思認識上帝的真理，彼此鼓勵活出基督門徒的生命。"],["","以愛服事","付出時間、分享溫暖與關懷，尊重當地社群並建立真摯的關係，將信仰付諸行動。"]],
 archiveTitle:"我們旅程的起點。",archiveBody:"2025 年首屆英語營以創世記的創造故事為主題，一起回顧歌曲、故事、友誼與歡樂的學習時光。",archiveButton:"探索 2025 年營會"
});
Object.assign(COPY.zh.mission,{
 intro:"泰國英語營以台灣世光協會的理念為基礎，藉由教導、學習、分享與實際關懷，連結不同文化的人。",
 sections:[["教學相長","透過英語、創意活動與跨文化友誼，讓孩子與志工都有彼此學習的機會。"],["分享基督的光","一起探索聖經真理，並鼓勵在生活中以恩慈、勇氣與愛實踮信仰。"],["全人關懷","以謙卑的態度服事，尊重當地文化、聆聽夥伴的需要，重視孩子的尊嚴與安全。"]],
 partnerTitle:"台灣世光協會",
 partnerBody:"世光協會鼓勵基督徒與慕道朋友透過服事、分享及教學相長，在非營利的全人關懷中活出信仰。歡迎至協會官方網站了解其宗旨與目標。"
});

// V3: editorial direction, original camp and landscape photography.
Object.assign(SETTINGS.photo,{hero:"chiang-rai-hills.webp",camp:"exodus.jpg"});
SETTINGS.photoAlt.hero={en:"Green hills in Chiang Rai, northern Thailand",zh:"泰國清萊翠綠的山丘",th:"ภูเขาสีเขียวในจังหวัดเชียงราย"};
SETTINGS.photoAlt.camp={en:"Illustration of Moses and the Israelites at the Red Sea",zh:"摩西與以色列人渡紅海的插畫",th:"ภาพประกอบโมเสสและชาวอิสราเอลที่ทะเลแดง"};
COPY.en.home.title="A light beyond\nborders.";
COPY.en.home.missionTitle="Let His light shine.";
COPY.en.home.heroCaption="Chiang Rai, Northern Thailand";
COPY.en.verseLabel="John 9:5";COPY.en.verse="“While I am in the world, I am the light of the world.”";
COPY.zh.home.title="跨越國界的光。";COPY.zh.home.missionTitle="讓祂的光照耀。";COPY.zh.home.heroCaption="泰國北部 · 清萊";
COPY.zh.verseLabel="約翰福音 9:5";COPY.zh.verse="「我在世上的時候，是世上的光。」";
COPY.en.mapTitle="From a place to a people.";COPY.zh.mapTitle="從一個地方，到一群人。";
COPY.en.mapText="Our journey brings us to Chiang Rai, where faith, friendship and learning meet.";COPY.zh.mapText="我們的旅程來到清萊，在這裡，信仰、友誼與學習交會。";
COPY.en.mapCaption="Chiang Rai · Thailand";COPY.zh.mapCaption="清萊 · 泰國";
COPY.en.landscapeCaption="The landscapes of northern Thailand";COPY.zh.landscapeCaption="泰國北部的風景";
COPY.en.landscapeTitle="Rooted in a place. Connected by love.";COPY.zh.landscapeTitle="扎根於土地，因愛相連。";
COPY.en.archives.intro="Revisit the photographs, stories and moments of our first English Camp in 2025.";COPY.zh.archives.intro="一起回顧 2025 年首屆英語營的照片、故事與點滴。";
COPY.th={
 name:"พันธกิจค่ายภาษาอังกฤษประเทศไทย",nameSub:"Light of the World Association Taiwan",
 nav:{home:"หน้าแรก",mission:"พันธกิจ",camp:"ค่ายปี 2027",archives:"เรื่องราวของเรา",volunteer:"ร่วมทีม",application:"สมัคร",support:"สนับสนุน"},
 skip:"ข้ามไปยังเนื้อหา",menu:"เมนู",lang:"ภาษา",photo:"รูปภาพ",illustration:"ภาพประกอบ",pending:"รอการยืนยัน",draft:"เว็บไซต์ฉบับทดลอง · รายละเอียดยังไม่ยืนยัน",
 organization:"Light of the World Association Taiwan (LWAT)",organizationLink:"เยี่ยมชมเว็บไซต์ทางการของ LWAT",
 verseLabel:"ยอห์น 9:5",verse:"“ตราบใดที่เรายังอยู่ในโลก เราก็เป็นความสว่างของโลก”",
 mapTitle:"จากสถานที่สู่ผู้คน",mapText:"การเดินทางของเราสู่เชียงราย ที่ซึ่งความเชื่อ มิตรภาพ และการเรียนรู้มาบรรจบกัน",mapCaption:"เชียงราย · ประเทศไทย",landscapeCaption:"ทิวทัศน์ภาคเหนือของประเทศไทย",landscapeTitle:"หยั่งรากในชุมชน เชื่อมโยงกันด้วยความรัก",
 galleryTitle:"ความทรงจำผ่านภาพถ่าย",videoTitle:"ค่ายภาษาอังกฤษประเทศไทย 2025",videoIntro:"ชมช่วงเวลาแห่งการร้องเพลง การเคลื่อนไหว และการเรียนรู้ร่วมกันในค่ายครั้งแรก",videosMore:"วิดีโอเพิ่มเติม",archive2025:"2025 · การทรงสร้าง",privateMedia:"ตัวอย่างส่วนตัว: ภาพถ่ายและวิดีโอยังรออนุญาตให้เผยแพร่",
 home:{eyebrow:"LWAT · ภาคเหนือของประเทศไทย",title:"แสงสว่างเหนือพรมแดน",intro:"ให้แสงสว่างของพระคริสต์ส่องผ่านการเรียนรู้ มิตรภาพ และการรับใช้ในภาคเหนือของประเทศไทย",primary:"สำรวจค่ายปี 2027",secondary:"ร่วมกับเรา",heroCaption:"เชียงราย ภาคเหนือของประเทศไทย",heroPhoto:"ภูเขาในเชียงราย",missionTitle:"ให้แสงสว่างของพระองค์ส่องประกาย",missionBody:"ด้วยแนวคิดการดูแลแบบองค์รวมของ LWAT เราเชื่อมโยงผู้คนต่างวัฒนธรรมเพื่อเรียนรู้จากกัน แบ่งปันความรักของพระคริสต์ และนำความเชื่อไปปฏิบัติ",readMission:"พันธกิจของเรา",
 pillars:[["","เรียนรู้ร่วมกัน","เรียนภาษาอังกฤษผ่านการสนทนา กิจกรรมสร้างสรรค์ และเกม"],["","เติบโตในความเชื่อ","เรียนรู้พระคัมภีร์ผ่านเรื่องราว เพลง และการใคร่ครวญ"],["","รับใช้ด้วยความรัก","แบ่งปันเวลาและความห่วงใย สร้างความสัมพันธ์ที่ให้เกียรติชุมชน"]],
 campLabel:"ค่ายที่จะมาถึง · 2027",campTitle:"อพยพ: การเดินทางแห่งความเชื่อ",campBody:"ติดตามโมเสสจากแม่น้ำไนล์สู่ทะเลแดงผ่านเรื่องราวแบบมีส่วนร่วม 6 ตอน เรียนรู้ความกล้าหาญ ความหวัง และการไว้วางใจพระเจ้า",campButton:"ค้นพบค่าย",
 archiveTitle:"จุดเริ่มต้นของการเดินทาง",archiveBody:"ในปี 2025 ค่ายครั้งแรกของเราเรียนรู้เรื่องการทรงสร้างผ่านพระธรรมปฐมกาล บทเพลง เรื่องราว และมิตรภาพ",archiveButton:"สำรวจค่ายปี 2025",involveTitle:"ร่วมเดินทางกับเรา",involveBody:"ไม่ว่าจะรับใช้ อธิษฐานเผื่อทีม หรือช่วยให้ค่ายเกิดขึ้นได้ คุณก็มีส่วนร่วมในเส้นทางนี้",join:"สมัครเป็นอาสาสมัคร",support:"อธิษฐานและสนับสนุน"},
 mission:{label:"เหตุผลที่เรารับใช้",title:"ความเชื่อผ่านการรับใช้",intro:"ค่ายภาษาอังกฤษมีรากฐานจากพันธกิจของ LWAT ที่เชื่อมโยงผู้คนผ่านการสอน การเรียนรู้ การแบ่งปัน และการดูแลด้วยความรักแบบคริสเตียน",photo:"กิจกรรมค่าย",sections:[["สอนและเรียนรู้","เปิดโอกาสให้เด็กและอาสาสมัครเรียนรู้จากกันผ่านภาษาอังกฤษ ความคิดสร้างสรรค์ และมิตรภาพต่างวัฒนธรรม"],["แบ่งปันแสงสว่างของพระคริสต์","เรียนรู้ความจริงจากพระคัมภีร์ และดำเนินชีวิตด้วยความเมตตา ความกล้า และความรัก"],["ดูแลอย่างองค์รวม","รับใช้ด้วยความถ่อมใจ เคารพวัฒนธรรมท้องถิ่น รับฟังพันธมิตร และคำนึงถึงศักดิ์ศรีและความปลอดภัยของเด็ก"]],partnerTitle:"Light of the World Association Taiwan",partnerBody:"LWAT สนับสนุนผู้เชื่อและผู้สนใจความเชื่อให้รับใช้ แบ่งปัน สอนและเรียนรู้ ผ่านการดูแลแบบองค์รวมโดยไม่แสวงหากำไร",cta:"สำรวจค่ายปี 2027"},
 camp:{label:"ค่ายประจำปี · 2027",title:"อพยพ: การเดินทางแห่งความเชื่อ",intro:"หัวข้อที่วางแผนไว้คือเรื่องของโมเสส ตั้งแต่วัยเด็กในอียิปต์จนถึงการช่วยชาวอิสราเอลโดยพระเจ้า เด็ก ๆ จะเรียนรู้ผ่านภาษา การเคลื่อนไหว เรื่องเล่า และศิลปะ",dates:"วันที่",location:"สถานที่",theme:"หัวข้อพระคัมภีร์",themeValue:"อพยพ",storyTitle:"หกเหตุการณ์สำคัญ",storyIntro:"กิจกรรมเรื่องเล่าที่เหมาะสมกับวัย",stories:[["01","ทารกโมเสส","ทารกถูกวางในตะกร้าบนแม่น้ำไนล์และได้รับการเลี้ยงดูในราชสำนัก"],["02","โมเสสออกจากอียิปต์","โมเสสทำผิดร้ายแรงและออกจากอียิปต์เพื่อเริ่มชีวิตบทใหม่"],["03","พุ่มไม้ที่ลุกไหม้","พระเจ้าทรงเรียกโมเสสให้กลับไปช่วยชาวอิสราเอล"],["04","โมเสสกับฟาโรห์","โมเสสขอให้ฟาโรห์ปล่อยประชาชน ตามมาด้วยภัยพิบัติเก้าประการแรก"],["05","ปัสกา","ชาวอิสราเอลเตรียมปัสกาและฟาโรห์ยอมปล่อยพวกเขา"],["06","ข้ามทะเลแดง","พระเจ้าเปิดทางผ่านทะเลและช่วยชาวอิสราเอล"]],activitiesTitle:"กิจกรรมการเรียนรู้",activities:[["ภาษาอังกฤษ","คำศัพท์และบทสนทนาที่เชื่อมโยงกับเรื่องราว"],["ละคร","เล่าเรื่องด้วยอุปกรณ์และบทสนทนาง่าย ๆ"],["ศิลปะ","งานประดิษฐ์ที่เชื่อมโยงกับเรื่องพระคัมภีร์"],["ดนตรีและเกม","เพลง การเคลื่อนไหว และการทำงานเป็นทีม"]],note:"ตารางเวลา กลุ่มอายุ สื่อการสอน และรายละเอียดต่าง ๆ ยังอยู่ระหว่างการวางแผน",cta:"ข้อมูลอาสาสมัคร",photo:"ภาพประกอบเรื่องอพยพ"},
 archives:{label:"บันทึกค่าย",title:"ทุกฤดูร้อนมีเรื่องราว",intro:"ย้อนชมภาพถ่าย เรื่องราว และช่วงเวลาจากค่ายครั้งแรกในปี 2025",emptyTitle:"กำลังรวบรวมข้อมูล",emptyBody:"จะเพิ่มเติมเมื่อได้รับการยืนยัน",photo:"ภาพค่ายที่ผ่านมา",includeTitle:"สิ่งที่รวบรวมในแต่ละปี",include:["หัวข้อและวันที่ค่าย","กิจกรรมสำคัญ","ภาพถ่ายที่ได้รับอนุญาต","บทเรียนและประสบการณ์อาสาสมัคร"],open:"อ่านเรื่องราว",current:"สำรวจค่ายปี 2027"},
 volunteer:{label:"สมัครอาสาสมัคร",title:"ร่วมเดินทางกับเรา",intro:"อาสาสมัครช่วยเตรียมบทเรียน กิจกรรม เรื่องเล่า และให้กำลังใจเด็ก ๆ ผ่านมิตรภาพและการรับใช้",roleTitle:"วิธีการรับใช้",roles:[["การสอนและสนทนา","ช่วยเด็กฝึกภาษาอังกฤษผ่านกิจกรรม"],["ศิลปะ ดนตรี และละคร","เตรียมกิจกรรม เพลง และละครพระคัมภีร์"],["การประสานงานและดูแลทีม","ช่วยเตรียมวัสดุและดูแลความต้องการของทีม"]],processTitle:"ขั้นตอนการเข้าร่วม",process:["อ่านวันที่และข้อกำหนดเมื่อยืนยันแล้ว","กรอกแบบสมัครทางการเมื่อเปิดรับ","รอผู้ประสานงานแจ้งขั้นตอนถัดไป"],formTitle:"แบบแสดงความสนใจ",formLive:"เปิดแบบสมัครทางการ การส่งแบบฟอร์มไม่ใช่การยืนยันการตอบรับ",formPending:"ยังไม่มีลิงก์สมัครทางการและยังไม่เก็บข้อมูล",formButton:"เปิดแบบสมัคร",formDisabled:"รอลิงก์สมัคร",note:"ทีมงานจะยืนยันคุณสมบัติ การอบรม การเดินทาง ค่าใช้จ่าย และกำหนดส่ง",contact:"ติดต่อทีมงาน"},
 application:{label:"สมัครพันธกิจประเทศไทย",title:"สมัครเพื่อรับใช้",intro:"เริ่มด้วยแบบแสดงความสนใจ แล้วกรอกใบสมัครฉบับเต็มผ่านกระบวนการที่ปลอดภัยและได้รับอนุมัติจาก LWAT",onlineTitle:"แบบแสดงความสนใจออนไลน์",onlineIntro:"ใช้ข้อมูลตัวอย่างเท่านั้น เว็บไซต์ทดลองส่วนตัวนี้ไม่ส่งหรือบันทึกข้อมูล",name:"ชื่อ",email:"อีเมล",school:"โรงเรียน / ชั้นปี (ไม่บังคับ)",interest:"เหตุใดคุณจึงสนใจเข้าค่าย",send:"ทดลองส่ง",demoResult:"ทดลองเสร็จแล้ว ไม่มีการส่งหรือบันทึกข้อมูล จะเชื่อมแบบฟอร์มทางการเมื่อได้รับอนุมัติ",pdfTitle:"ใบสมัครฉบับเต็ม",pdfIntro:"ดูใบสมัครปี 2026 จำนวนสามหน้าเป็นข้อมูลอ้างอิง ฉบับปี 2027 และวิธีส่งที่ปลอดภัยยังรอยืนยัน",pdf:"ดาวน์โหลดใบสมัคร 2026 (PDF)",view:"ดูใบสมัคร PDF",sections:["ข้อมูลส่วนตัวและการเดินทาง","ผู้ติดต่อฉุกเฉินและสุขภาพ","ความยินยอมในการรักษาและการสละสิทธิ์","ชีวิตฝ่ายจิตวิญญาณ ประสบการณ์ และแรงจูงใจ"],sensitive:"อย่าใส่ข้อมูลหนังสือเดินทาง สุขภาพ ประกัน ผู้ติดต่อฉุกเฉิน หรือลายเซ็นในแบบทดลองหรือส่งผ่านอีเมลทั่วไป ทีมงานจะแจ้งวิธีส่งที่ปลอดภัย",official:"แบบสมัครทางการ",officialNote:"กรอกแบบแสดงความสนใจ การส่งไม่ใช่การยืนยันการตอบรับ",pending:"การสมัครปี 2027 ยังไม่ยืนยัน",volunteerLink:"ข้อมูลอาสาสมัคร"},
 support:{label:"อธิษฐานและการถวาย",title:"เดินเคียงข้างพันธกิจ",intro:"ขอบคุณที่สนใจสนับสนุนค่ายภาษาอังกฤษ การอธิษฐาน กำลังใจ และการช่วยเหลือมีความหมายต่อทีม",ways:[["อธิษฐาน","เพื่อเด็ก ๆ พันธมิตร การเตรียมทีม การเดินทางปลอดภัย และความสัมพันธ์"],["ให้กำลังใจ","แบ่งปันพันธกิจในคริสตจักรและให้กำลังใจผู้ที่จะรับใช้"],["ถวาย","เมื่อยืนยันแล้ว ช่องทางการถวายทางการจะชี้แจงวิธีและวัตถุประสงค์"]],givingTitle:"ช่องทางการถวายทางการ",givingLive:"ดูคำแนะนำการถวายที่ได้รับอนุมัติ",givingPending:"ช่องทางและผู้รับยังไม่ได้รับการยืนยัน เว็บไซต์ทดลองนี้ไม่รับเงิน",givingButton:"ไปยังหน้าถวาย",givingDisabled:"รอลิงก์ถวาย",needsTitle:"สิ่งที่อาจต้องการการสนับสนุน",needs:["สื่อการสอนและวัสดุศิลปะ","อุปกรณ์กิจกรรม","การประสานงานและการจัดการในพื้นที่"],note:"รายการตัวอย่าง ไม่ใช่งบประมาณหรือเป้าหมายระดมทุนที่ยืนยันแล้ว"},
 footerText:"แบ่งปันความรักของพระเจ้าผ่านภาษาอังกฤษ มิตรภาพ และการรับใช้",footerPages:"สำรวจ",footerConnect:"ร่วมกับเรา",copyright:"ค่ายภาษาอังกฤษประเทศไทย · เว็บไซต์ฉบับทดลอง",privacy:"เผยแพร่เฉพาะข้อมูลและภาพถ่ายที่ได้รับอนุญาต"
};
SETTINGS.archives[0].title.th="การทรงสร้าง · ในปฐมกาล";
SETTINGS.archives[0].summary.th="ค่ายภาษาอังกฤษครั้งแรกในประเทศไทยเรียนรู้เรื่องการทรงสร้างของพระเจ้าผ่านเรื่องเล่าจากพระคัมภีร์ ภาษาอังกฤษ งานศิลปะ เพลง และเกมกลุ่ม";
SETTINGS.photoAlt.mission.th="การเรียนรู้เรื่องการทรงสร้างร่วมกัน";SETTINGS.photoAlt.archive.th="ภาพหมู่ของค่ายครั้งแรก";
SETTINGS.videos.forEach((v,i)=>v.push(["ร้องเพลงและเคลื่อนไหวที่โรงเรียน","กิจกรรมเพลงนำโดยทีม","เคลื่อนไหวร่วมกันอย่างสนุกสนาน","กิจกรรมในห้องเรียน"][i]));
SETTINGS.gallery.forEach(v=>v.push("ความทรงจำจากค่ายปี 2025"));

SETTINGS.gallery.push(...[["journal-32a6e650-64fe-4466-a6c0-817dc999d7ec-2-1.webp", "2025 English Camp", "2025 年英語營", "ค่ายภาษาอังกฤษ 2025"], ["journal-4bf6a2c4-89b2-4b51-8ede-521a95541398-2-1.webp", "2025 English Camp", "2025 年英語營", "ค่ายภาษาอังกฤษ 2025"], ["journal-fd75eb18-08cc-4cc3-af2f-c5fc365c4702-2-1.webp", "2025 English Camp", "2025 年英語營", "ค่ายภาษาอังกฤษ 2025"], ["journal-img-0978.webp", "2025 English Camp", "2025 年英語營", "ค่ายภาษาอังกฤษ 2025"], ["journal-img-0979.webp", "2025 English Camp", "2025 年英語營", "ค่ายภาษาอังกฤษ 2025"], ["journal-img-0980.webp", "2025 English Camp", "2025 年英語營", "ค่ายภาษาอังกฤษ 2025"], ["journal-img-0981.webp", "2025 English Camp", "2025 年英語營", "ค่ายภาษาอังกฤษ 2025"], ["journal-img-0982.webp", "2025 English Camp", "2025 年英語營", "ค่ายภาษาอังกฤษ 2025"], ["journal-img-0983.webp", "2025 English Camp", "2025 年英語營", "ค่ายภาษาอังกฤษ 2025"], ["journal-img-0984.webp", "2025 English Camp", "2025 年英語營", "ค่ายภาษาอังกฤษ 2025"], ["journal-img-0985.webp", "2025 English Camp", "2025 年英語營", "ค่ายภาษาอังกฤษ 2025"], ["journal-img-0986.webp", "2025 English Camp", "2025 年英語營", "ค่ายภาษาอังกฤษ 2025"], ["journal-img-0987.webp", "2025 English Camp", "2025 年英語營", "ค่ายภาษาอังกฤษ 2025"], ["journal-img-0988.webp", "2025 English Camp", "2025 年英語營", "ค่ายภาษาอังกฤษ 2025"], ["journal-img-3525-2-1.webp", "2025 English Camp", "2025 年英語營", "ค่ายภาษาอังกฤษ 2025"], ["journal-img-3535-2.webp", "2025 English Camp", "2025 年英語營", "ค่ายภาษาอังกฤษ 2025"], ["journal-img-3546-2.webp", "2025 English Camp", "2025 年英語營", "ค่ายภาษาอังกฤษ 2025"], ["journal-img-3549-2.webp", "2025 English Camp", "2025 年英語營", "ค่ายภาษาอังกฤษ 2025"], ["journal-img-3554-2.webp", "2025 English Camp", "2025 年英語營", "ค่ายภาษาอังกฤษ 2025"], ["journal-img-3557-2.webp", "2025 English Camp", "2025 年英語營", "ค่ายภาษาอังกฤษ 2025"], ["journal-img-3558.webp", "2025 English Camp", "2025 年英語營", "ค่ายภาษาอังกฤษ 2025"], ["journal-img-3781-2.webp", "2025 English Camp", "2025 年英語營", "ค่ายภาษาอังกฤษ 2025"], ["journal-img-3784-2.webp", "2025 English Camp", "2025 年英語營", "ค่ายภาษาอังกฤษ 2025"], ["journal-img-3786-2.webp", "2025 English Camp", "2025 年英語營", "ค่ายภาษาอังกฤษ 2025"], ["journal-img-3791-2.webp", "2025 English Camp", "2025 年英語營", "ค่ายภาษาอังกฤษ 2025"], ["journal-img-3808.webp", "2025 English Camp", "2025 年英語營", "ค่ายภาษาอังกฤษ 2025"], ["journal-img-3869.webp", "2025 English Camp", "2025 年英語營", "ค่ายภาษาอังกฤษ 2025"], ["journal-img-3934.webp", "2025 English Camp", "2025 年英語營", "ค่ายภาษาอังกฤษ 2025"], ["journal-img-4187.webp", "2025 English Camp", "2025 年英語營", "ค่ายภาษาอังกฤษ 2025"]]);
SETTINGS.scenery=[["chiang-rai-hills.webp", "Chiang Rai · Northern Thailand", "泰國北部 · 清萊", "เชียงราย · ภาคเหนือของประเทศไทย"], ["journal-img-0972.webp", "Chiang Rai · Northern Thailand", "泰國北部 · 清萊", "เชียงราย · ภาคเหนือของประเทศไทย"], ["journal-img-0974.webp", "Chiang Rai · Northern Thailand", "泰國北部 · 清萊", "เชียงราย · ภาคเหนือของประเทศไทย"], ["journal-img-0975.webp", "Chiang Rai · Northern Thailand", "泰國北部 · 清萊", "เชียงราย · ภาคเหนือของประเทศไทย"], ["journal-img-0976.webp", "Chiang Rai · Northern Thailand", "泰國北部 · 清萊", "เชียงราย · ภาคเหนือของประเทศไทย"], ["journal-img-0977.webp", "Chiang Rai · Northern Thailand", "泰國北部 · 清萊", "เชียงราย · ภาคเหนือของประเทศไทย"]];

// V5: factual Exodus story summaries, locations, six activity types, and archive labels.
SETTINGS.campLocation={en:"Chiang Rai, Thailand",zh:"泰國清萊",th:"เชียงราย ประเทศไทย"};
SETTINGS.contactEmail="lwat20161021@gmail.com";
SETTINGS.contactEmails=["lwat20161021@gmail.com"];
const STORY_REFS=["Exodus 2:1–10","Exodus 2:11–22","Exodus 3:1–15","Exodus 5–10","Exodus 11–12","Exodus 14"];
const V5={
 en:{beauty:"The beauty of northern Thailand",questions:"Questions or clarifications? Contact",album:"2025 Creation Camp",photoCount:"photographs",stations:"Four activity stations",together:"Gathered activities",scripture:"Exodus",
  stories:[["01","Baby Moses","Pharaoh’s daughter finds baby Moses in a basket among the reeds of the Nile and later raises him as her son."],["02","Moses leaves Egypt","Moses leaves Egypt and begins a new chapter."],["03","The burning bush","God speaks to Moses from a burning bush and sends him to lead the Israelites out of Egypt."],["04","Moses and Pharaoh","Moses and Aaron ask Pharaoh to let the Israelites go. Pharaoh refuses, and God sends the first nine plagues."],["05","Passover and the tenth plague","The Israelites mark their doorframes with the blood of a sacrificed lamb. After the tenth plague, Pharaoh tells them to leave Egypt."],["06","Across the Red Sea","God parts the sea, and the Israelites cross on dry ground. God delivers them from the pursuing Egyptian army."]],
  activities:[["English","Practice vocabulary, conversation and listening through the Exodus story."],["Art","Create hands-on crafts inspired by the Bible story."],["Indoor games","Learn through interactive team games and challenges."],["Outdoor games","Build friendships through movement, teamwork and outdoor play."],["Singing & dancing","Sing together and learn joyful movements."],["Drama & storytelling","Bring the Bible story to life with props, dialogue and participation."]],
  photoAlt:["The 2025 volunteer team smiling together","Children taking part in a camp game","Volunteers sharing materials and speaking with people during a community visit"]},
 zh:{beauty:"泰國北部之美",questions:"如有問題，歡迎聯絡",album:"2025 創世記英語營",photoCount:"張照片",stations:"四個分站活動",together:"全體活動",scripture:"出埃及記",
  stories:[["01","嬰孩摩西","法老的女兒在尼羅河岸的蘆葦中發現籃子裡的摩西，後來收養他為兒子。"],["02","摩西離開埃及","摩西離開埃及，展開人生的新篇章。"],["03","燃燒的荊棘","上帝從燃燒的荊棘中向摩西說話，差派他帶領以色列人離開埃及。"],["04","摩西與法老","摩西和亞倫要求法老讓以色列人離開。法老拒絕，上帝降下前九災。"],["05","逾越節與第十災","以色列人將宰殺的羊羔之血塗在門框上。第十災之後，法老命令他們離開埃及。"],["06","渡過紅海","上帝使海水分開，以色列人走過乾地，蒙上帝拯救，脫離追趕的埃及軍隊。"]],
  activities:[["英語","透過出埃及記故事練習單字、對話和聽力。"],["美術","製作與聖經故事相關的手作作品。"],["室內遊戲","透過互動團隊遊戲和挑戰學習。"],["戶外遊戲","藉由戶外活動、運動及團隊合作建立友誼。"],["唱歌與舞蹈","一起唱歌，學習活潑的肢體動作。"],["戲劇與故事","透過道具、對白和互動演繹聖經故事。"]],
  photoAlt:["2025 年志工團隊合照","孩子們參與營會遊戲","志工在社區探訪中分享資料並與居民交談"]},
 th:{beauty:"ความงดงามของภาคเหนือของประเทศไทย",questions:"หากมีคำถามหรือต้องการข้อมูลเพิ่มเติม ติดต่อ",album:"ค่ายภาษาอังกฤษ 2025 · การทรงสร้าง",photoCount:"ภาพถ่าย",stations:"สี่ฐานกิจกรรม",together:"กิจกรรมร่วมกัน",scripture:"อพยพ",
  stories:[["01","ทารกโมเสส","พระธิดาของฟาโรห์พบทารกโมเสสในตะกร้าท่ามกลางต้นกกริมแม่น้ำไนล์ และต่อมาทรงรับเลี้ยงเป็นบุตร"],["02","โมเสสออกจากอียิปต์","โมเสสออกจากอียิปต์และเริ่มต้นชีวิตบทใหม่"],["03","พุ่มไม้ที่ลุกไหม้","พระเจ้าตรัสกับโมเสสจากพุ่มไม้ที่ลุกไหม้ และทรงส่งเขาไปนำชาวอิสราเอลออกจากอียิปต์"],["04","โมเสสกับฟาโรห์","โมเสสและอาโรนขอให้ฟาโรห์ปล่อยชาวอิสราเอล ฟาโรห์ปฏิเสธ และพระเจ้าทรงส่งภัยพิบัติเก้าประการแรก"],["05","ปัสกาและภัยพิบัติครั้งที่สิบ","ชาวอิสราเอลทาเลือดลูกแกะที่กรอบประตู หลังภัยพิบัติครั้งที่สิบ ฟาโรห์สั่งให้พวกเขาออกจากอียิปต์"],["06","ข้ามทะเลแดง","พระเจ้าทรงแยกทะเล ชาวอิสราเอลเดินข้ามบนพื้นแห้ง และพระเจ้าทรงช่วยพวกเขาจากกองทัพอียิปต์ที่ไล่ตาม"]],
  activities:[["ภาษาอังกฤษ","ฝึกคำศัพท์ การสนทนา และการฟังผ่านเรื่องราวอพยพ"],["ศิลปะ","สร้างงานประดิษฐ์ที่ได้รับแรงบันดาลใจจากพระคัมภีร์"],["เกมในร่ม","เรียนรู้ผ่านเกมและกิจกรรมท้าทายเป็นทีม"],["เกมกลางแจ้ง","สร้างมิตรภาพผ่านการเคลื่อนไหว การเล่นและการทำงานเป็นทีม"],["ร้องเพลงและเต้น","ร้องเพลงร่วมกันและเรียนรู้ท่าทางประกอบเพลง"],["ละครและเล่าเรื่อง","นำเรื่องราวพระคัมภีร์มาสู่ชีวิตด้วยอุปกรณ์ บทสนทนา และการมีส่วนร่วม"]],
  photoAlt:["ทีมอาสาสมัครปี 2025 ยิ้มร่วมกัน","เด็ก ๆ ร่วมเล่นเกมในค่าย","อาสาสมัครแบ่งปันสื่อและพูดคุยกับผู้คนระหว่างการเยี่ยมชุมชน"]}
};
for(const lang of ["en","zh","th"]){const t=COPY[lang],v=V5[lang];t.landscapeCaption=v.beauty;t.camp.stories=v.stories;t.camp.activities=v.activities;}

V5.en.homeJourneyAlt="Children and volunteers performing the Creation story with colorful sea and sky props";
V5.zh.homeJourneyAlt="孩子與志工使用色彩繽紛的海洋與天空道具演出創造故事";
V5.th.homeJourneyAlt="เด็กและอาสาสมัครแสดงเรื่องการทรงสร้างด้วยอุปกรณ์ประกอบฉากทะเลและท้องฟ้าสีสันสดใส";

// V7 — language-specific editorial copy and application labels.
SETTINGS.donationUrl="https://www.lwat.org.tw/donate/";
const V7={
en:{
 apply:"Apply now", formTitle:"2027 English Camp application", personal:"About you", emergency:"Emergency contact", name:"Full name",age:"Age",grade:"Grade / year (optional for adults)",email:"Email",phone:"Phone number (with country code)",country:"Country of residence",emName:"Contact name",relationship:"Relationship to you",emEmail:"Contact email (optional)",emPhone:"Contact phone (with country code)",why:"Why would you like to serve with us?",consent:"I consent to the mission organizers using this information to review my application and coordinate the trip, and confirm I have permission to share my emergency contact’s information.",minor:"Applicants under 18 will need parent or guardian consent before participation.",preview:"Private preview — use fictional information only. Nothing entered here is sent or saved.",live:"Your information will be available to authorized mission organizers to review your application. Submission is not confirmation of acceptance.",send:"Submit application",try:"Preview application",done:"Thank you! Your application has been submitted.",demo:"Preview complete. No information was sent or saved.",error:"We couldn’t confirm your submission. Please try again or contact the team.",sending:"Submitting…", team:"Members of the camp team smiling together in a pickup truck", bush:"Illustration of Moses and the burning bush", girls:"Two girls taking part in an English camp activity",school:"Schoolchildren participating together",missionAlt:["A medical mission volunteer examining a patient","Mission volunteers speaking and praying with community members","A child receiving an eye examination","English camp volunteers leading a classroom activity"],
 mission:[["How it all began.","For some time, the Light of the World Association Taiwan (LWAT) has organized medical mission trips to northern Thailand, working alongside local missionaries to serve the community. During these missions, a local missionary expressed a desire to provide more opportunities for children to learn English. This inspired us to organize our first English Camp in 2025, traveling alongside the LWAT medical mission team to Chiang Rai."],["More than an English camp.","We wanted to create a space where children could enjoy learning English while getting to know the love of Christ. Through Bible stories, songs, crafts and games, we were able to spend time with the children, learn from one another and form friendships despite our different languages and backgrounds. Just as much as we hope to give to the community, we recognize how much we have to learn from the people we meet."],["Our story is just beginning.","Having held our first English Camp in 2025, we are still a relatively young ministry. We hope to continue working alongside the medical mission team and local missionaries, gradually growing the camp and welcoming more volunteers who share our desire to serve. We are excited to see where God leads us in the years ahead."]],
 donation:"Visit LWAT’s donation page",donationInfo:"For current giving instructions, please visit LWAT’s official donation page. If you would like to designate your gift for the English Camp, contact the team to confirm the arrangements.",give:"Support the wider ministry through LWAT’s official giving channel."
},
zh:{
 apply:"立即報名",formTitle:"2027 英語營報名申請",personal:"個人資料",emergency:"緊急聯絡人",name:"姓名",age:"年齡",grade:"年級／學年（成人選填）",email:"電子郵件",phone:"電話號碼（含國碼）",country:"居住國家",emName:"聯絡人姓名",relationship:"與您的關係",emEmail:"聯絡人電子郵件（選填）",emPhone:"聯絡人電話（含國碼）",why:"為什麼想與我們一起服事？",consent:"我同意短宣主辦團隊使用此資料審核申請並協調行程，並確認已取得緊急聯絡人同意提供其資料。",minor:"未滿 18 歲者須於參與前取得家長或監護人同意。",preview:"私人預覽：請僅填寫虛構資料。資料不會傳送或儲存。",live:"您的資料將供獲授權的主辦人員審核與協調行程。提交不代表錄取。",send:"提交申請",try:"預覽申請",done:"謝謝！您的申請已送出。",demo:"預覽完成，未傳送或儲存資料。",error:"無法確認提交成功，請重試或聯絡團隊。",sending:"送出中…",team:"營會團隊在車上合影",bush:"摩西與燃燒荊棘的插畫",girls:"兩位女孩參與英語營活動",school:"孩子們一起參與學校活動",missionAlt:["醫療短宣志工為居民檢查","志工與社區居民交談及禱告","孩子接受眼睛檢查","英語營志工帶領課堂活動"],
 mission:[["故事的起點。","多年來，世光協會（LWAT）定期前往泰國北部進行醫療短宣，與當地宣教士一起服事社區。在服事的過程中，一位當地宣教士盼望能為孩子們提供更多學習英語的機會。這個想法促成了我們在 2025 年首次舉辦英語營，與醫療短宣團隊一同前往清萊。"],["不只是一場英語營。","我們希望創造一個讓孩子們享受學習英語、認識基督之愛的空間。透過聖經故事、歌曲、手作與遊戲，我們與孩子們共度時光，彼此學習，跨越語言和文化的差異建立友誼。我們盼望付出的同時，也知道自己能從當地居民身上學到許多。"],["我們的故事才剛開始。","自 2025 年首次舉辦英語營以來，這個事工仍在起步階段。我們盼望繼續與醫療團隊及當地宣教士合作，逐步發展英語營，歡迎更多有共同服事心志的志工加入。期待看見上帝在未來如何帶領我們。"]],
 donation:"前往世光協會捐款頁面",donationInfo:"請前往世光協會官方捐款頁面了解最新捐款方式。如希望指定支持英語營，請先與團隊確認安排。",give:"透過世光協會官方捐款管道支持事工。"
},
th:{
 apply:"สมัครเลย",formTitle:"ใบสมัครค่ายภาษาอังกฤษ 2027",personal:"ข้อมูลส่วนตัว",emergency:"ผู้ติดต่อฉุกเฉิน",name:"ชื่อ-นามสกุล",age:"อายุ",grade:"ระดับชั้น / ชั้นปี (ผู้ใหญ่ไม่บังคับ)",email:"อีเมล",phone:"หมายเลขโทรศัพท์ (พร้อมรหัสประเทศ)",country:"ประเทศที่พำนัก",emName:"ชื่อผู้ติดต่อ",relationship:"ความสัมพันธ์กับคุณ",emEmail:"อีเมลผู้ติดต่อ (ไม่บังคับ)",emPhone:"โทรศัพท์ผู้ติดต่อ (พร้อมรหัสประเทศ)",why:"เหตุใดคุณจึงอยากรับใช้ร่วมกับเรา?",consent:"ฉันยินยอมให้ผู้จัดงานใช้ข้อมูลนี้เพื่อพิจารณาใบสมัครและประสานงานการเดินทาง และยืนยันว่าได้รับอนุญาตให้เปิดเผยข้อมูลผู้ติดต่อฉุกเฉิน",minor:"ผู้สมัครอายุต่ำกว่า 18 ปีต้องได้รับความยินยอมจากผู้ปกครองก่อนเข้าร่วม",preview:"ตัวอย่างส่วนตัว — กรุณาใช้ข้อมูลสมมติเท่านั้น ไม่มีการส่งหรือบันทึกข้อมูล",live:"ข้อมูลจะเปิดให้ผู้จัดงานที่ได้รับอนุญาตใช้พิจารณาใบสมัครและประสานงาน การส่งแบบฟอร์มไม่ได้หมายถึงการตอบรับ",send:"ส่งใบสมัคร",try:"ทดลองส่งใบสมัคร",done:"ขอบคุณ! ส่งใบสมัครแล้ว",demo:"ทดลองเสร็จแล้ว ไม่มีการส่งหรือบันทึกข้อมูล",error:"ไม่สามารถยืนยันการส่งได้ โปรดลองอีกครั้งหรือติดต่อทีมงาน",sending:"กำลังส่ง…",team:"ทีมค่ายยิ้มด้วยกันบนรถกระบะ",bush:"ภาพประกอบโมเสสกับพุ่มไม้ที่ลุกไหม้",girls:"เด็กหญิงสองคนเข้าร่วมกิจกรรมค่าย",school:"นักเรียนร่วมกิจกรรม",missionAlt:["อาสาสมัครตรวจร่างกายผู้ป่วย","อาสาสมัครพูดคุยกับชุมชนและอธิษฐาน","เด็กเข้ารับการตรวจสายตา","ทีมค่ายภาษาอังกฤษนำกิจกรรมในห้องเรียน"],
 mission:[["จุดเริ่มต้นของเรา","สมาคม Light of the World Association Taiwan (LWAT) จัดพันธกิจทางการแพทย์ในภาคเหนือของประเทศไทย โดยร่วมมือกับมิชชันนารีท้องถิ่นเพื่อรับใช้ชุมชน ในระหว่างการรับใช้ มิชชันนารีท้องถิ่นท่านหนึ่งอยากให้เด็ก ๆ มีโอกาสเรียนภาษาอังกฤษมากขึ้น จึงเป็นแรงบันดาลใจให้เราจัดค่ายภาษาอังกฤษครั้งแรกในปี 2025 โดยเดินทางไปเชียงรายพร้อมทีมแพทย์ของ LWAT"],["มากกว่าค่ายภาษาอังกฤษ","เราอยากให้เด็ก ๆ สนุกกับการเรียนภาษาอังกฤษและได้รู้จักความรักของพระคริสต์ ผ่านเรื่องราวในพระคัมภีร์ เพลง งานประดิษฐ์ และเกม เราได้ใช้เวลาร่วมกัน เรียนรู้จากกัน และสร้างมิตรภาพแม้มีภาษาและภูมิหลังต่างกัน เราหวังว่าจะได้แบ่งปันและเรียนรู้จากคนในชุมชนเช่นกัน"],["เรื่องราวของเราเพิ่งเริ่มต้น","หลังจากจัดค่ายครั้งแรกในปี 2025 พันธกิจของเรายังอยู่ในช่วงเริ่มต้น เราหวังว่าจะร่วมงานกับทีมแพทย์และมิชชันนารีท้องถิ่นต่อไป ค่อย ๆ พัฒนาค่าย และต้อนรับอาสาสมัครที่มีใจอยากรับใช้ร่วมกัน เราตื่นเต้นที่จะได้เห็นว่าพระเจ้าจะทรงนำเราไปทางใดในปีต่อ ๆ ไป"]],
 donation:"ไปยังหน้าบริจาคของ LWAT",donationInfo:"ดูวิธีบริจาคล่าสุดจากเว็บไซต์ทางการของ LWAT หากต้องการระบุให้ของถวายสนับสนุนค่ายภาษาอังกฤษ กรุณาติดต่อทีมงานเพื่อยืนยัน",give:"สนับสนุนพันธกิจผ่านช่องทางการถวายอย่างเป็นทางการของ LWAT"
}};
for (const lang of ["en","zh","th"]){
 const s=COPY[lang].support,v=V7[lang];
 s.givingButton=v.donation;s.givingLive=v.donationInfo;s.ways[2][1]=v.give;
}

// V8: one illustration per Exodus moment and practical volunteer Q&A.
const STORY_ART=["v8-baby-moses.webp","v8-moses-egypt.jpeg","v7-burning-bush.webp","v8-pharaoh.webp","v8-passover.webp","v8-red-sea.webp"];
const FAQ={
en:{
 nav:"Q&A",label:"Preparing for the mission",title:"Before we go.",intro:"From travel and accommodation to daily life at camp, here is what to know as you prepare to serve in Chiang Rai.",groups:["Travel & accommodation","Preparing for the mission","Packing & expenses"],
 questions:[
 ["Where will we be staying?","Our local missionaries will help arrange comfortable and convenient accommodation near the places where we will hold English camps. While the accommodation may be simpler than a luxury hotel, we aim to make it comfortable for the team. Mosquitoes and other insects, including occasional cockroaches, are possible. We recommend bringing insect repellent and your usual insect bite remedies."],
 ["When and how should I purchase my plane tickets?","Once LWAT finalizes the trip details and confirms our designated flights, volunteers can purchase tickets independently or through LWAT's group booking. To coordinate transportation and travel arrangements, all volunteers should book the designated flights. Please wait for confirmation from the mission team before purchasing tickets."],
 ["When and how should I exchange money into Thai baht?","Details will be provided once our travel arrangements are finalized."],
 ["What should I do about cellular service in Thailand?","Information regarding SIM cards, eSIMs and mobile internet access will be shared closer to departure."],
 ["Will there be pre-mission training?","Yes! We plan to hold two to three preparation meetings before the mission trip. These meetings will help us get to know one another, prepare camp activities and coordinate our responsibilities. In-person attendance is strongly encouraged for volunteers based in Taiwan. Volunteers from other countries can participate through Zoom."],
 ["What does a typical day on the mission trip look like?","Each day will look a little different depending on the community we visit, but here is our typical schedule."],
 ["How much luggage can I bring?","Because of limited space in the vans transporting our team, we kindly ask each volunteer to limit their luggage to one suitcase no larger than approximately 22 inches. You may also bring a backpack. Please check the baggage requirements of your designated airline as well."],
 ["What should I bring?","Use this packing checklist as you prepare for the trip."],
 ["How much will the mission trip cost?","For volunteers traveling from Taiwan, estimated expenses include round-trip airfare between Taiwan and Bangkok, round-trip domestic airfare between Bangkok and Chiang Rai, and a team fund of approximately NT$10,000 covering transportation, accommodation and meals. Final expenses will be confirmed by LWAT once travel arrangements are finalized."]
 ],
 timeline:[["6:30 AM","Wake up and get ready"],["7:00 AM","Morning Bible study"],["Morning","Travel to camp and prepare for about one hour"],["Morning–early afternoon","Four hours of English Camp activities"],["Afternoon","Lunch and opportunities to explore northern Thailand"],["6:30 PM","Dinner"],["8:00 PM","Evening Bible study"],["9:00–9:30 PM","Return to rooms and rest"]],
 packing:["Passport","Personal medications","Mosquito repellent","Sunscreen","Portable mini fan (recommended)","Enough clothing for one week","Two LWAT uniforms","Personal hygiene products","Personal electronics and chargers","LWAT handbook","LWAT name tag"],
 packed:"items packed",reset:"Reset checklist",local:"Your checklist is saved only in this browser when local storage is available.",ask:"Still have questions?",form:"English Camp Volunteer Application",art:["Baby Moses in a basket on the Nile","Moses intervening in an Egyptian's mistreatment of a Hebrew","Moses before the burning bush","Moses and Aaron before Pharaoh","An Israelite marking the doorframe for Passover","The Israelites crossing the parted Red Sea"]
},
zh:{
 nav:"常見問題",label:"短宣行前準備",title:"出發之前。",intro:"從交通、住宿到營隊日常生活，這裡整理了前往清萊服事前需要了解的資訊。",groups:["交通與住宿","短宣行前準備","行李與費用"],
 questions:[
 ["我們會住在哪裡？","當地宣教士會協助我們在營隊地點附近安排舒適、方便的住宿。住宿可能比豪華飯店簡單，但我們會盡量讓團隊住得舒適。當地可能有蚊子、其他昆蟲，偶爾也可能遇到蟑螂，建議攜帶防蚊液及平常使用的蚊蟲叮咬用品。"],
 ["什麼時候、如何購買機票？","世光協會（LWAT）確認行程及指定班機後，同工可以選擇自行購票，或透過世光協會團體訂票。為方便安排交通及行程，所有同工應搭乘指定班機。請等候團隊確認後再購買機票。"],
 ["什麼時候、如何兌換泰銖？","交通行程確認後會再提供相關資訊。"],
 ["在泰國如何使用手機網路？","出發前會再提供 SIM 卡、eSIM 及行動網路的相關資訊。"],
 ["短宣前會有訓練嗎？","會的！短宣前預計舉行兩到三次預備會議，讓同工彼此認識、準備營隊活動並協調分工。強烈建議台灣同工親自出席；其他國家的同工可以透過 Zoom 參加。"],
 ["短宣的一天大約如何安排？","每天的安排會因探訪的社區而略有不同，以下是大致的時間表。"],
 ["可以攜帶多少行李？","由於接送團隊的交通車空間有限，請每位同工盡量將行李限制在一個約 22 吋以下的行李箱，也可攜帶背包。請同時確認指定航空公司的行李規定。"],
 ["我應該攜帶什麼？","出發前可以使用下方的行李清單逐一確認。"],
 ["參加短宣大約需要多少費用？","台灣同工的預估費用包括台灣與曼谷之間的來回機票、曼谷與清萊之間的來回國內機票，以及約新台幣 10,000 元的團費（包含交通、住宿及餐食）。最終費用將由世光協會於行程確認後公布。"]
 ],timeline:[["上午 6:30","起床及準備"],["上午 7:00","晨間查經"],["上午","前往營隊地點並進行約一小時的準備"],["上午至午後","約四小時的英語營活動"],["下午","午餐及認識泰國北部的機會"],["下午 6:30","晚餐"],["晚上 8:00","晚間查經"],["晚上 9:00–9:30","回房休息"]],
 packing:["護照","個人藥品","防蚊液","防曬用品","手持小風扇（建議）","一週份的換洗衣物","兩件世光協會制服","個人衛生用品","個人電子用品及充電器","世光協會手冊","世光協會名牌"],
 packed:"項已準備",reset:"重設清單",local:"如瀏覽器支援本機儲存，清單僅儲存在此瀏覽器。",ask:"還有其他問題嗎？",form:"英語營志工報名申請",art:["尼羅河籃子裡的嬰孩摩西","摩西介入埃及人欺壓希伯來人的場景","摩西與燃燒的荊棘","摩西和亞倫在法老面前","以色列人為逾越節在門框塗血","以色列人穿越分開的紅海"]
},
th:{
 nav:"คำถามที่พบบ่อย",label:"เตรียมตัวก่อนเดินทาง",title:"ก่อนออกเดินทาง",intro:"ข้อมูลที่ควรรู้เกี่ยวกับการเดินทาง ที่พัก และชีวิตประจำวันในค่าย ก่อนเดินทางไปรับใช้ที่เชียงราย",groups:["การเดินทางและที่พัก","การเตรียมตัวก่อนพันธกิจ","สัมภาระและค่าใช้จ่าย"],
 questions:[
 ["เราจะพักที่ไหน?","มิชชันนารีท้องถิ่นจะช่วยจัดหาที่พักที่สะดวกสบายใกล้สถานที่จัดค่าย ที่พักอาจเรียบง่ายกว่าโรงแรมหรู แต่เราจะพยายามให้ทีมพักได้อย่างสบาย อาจพบยุง แมลงอื่น ๆ และแมลงสาบเป็นครั้งคราว ควรเตรียมยากันแมลงและผลิตภัณฑ์บรรเทาอาการแมลงกัดตามที่ใช้ประจำ"],
 ["ควรซื้อตั๋วเครื่องบินเมื่อไรและอย่างไร?","เมื่อ LWAT ยืนยันรายละเอียดการเดินทางและเที่ยวบินที่กำหนดแล้ว อาสาสมัครสามารถซื้อตั๋วเองหรือจองผ่านกลุ่มของ LWAT เพื่อความสะดวกในการประสานการเดินทาง ทุกคนควรจองเที่ยวบินที่กำหนด กรุณารอการยืนยันก่อนซื้อตั๋ว"],
 ["ควรแลกเงินเป็นเงินบาทเมื่อไรและอย่างไร?","จะแจ้งรายละเอียดเมื่อการเดินทางได้รับการยืนยัน"],
 ["ควรจัดการบริการมือถือในประเทศไทยอย่างไร?","จะแจ้งข้อมูล SIM, eSIM และอินเทอร์เน็ตมือถือก่อนออกเดินทาง"],
 ["มีการอบรมก่อนพันธกิจหรือไม่?","มี! เราวางแผนจัดประชุมเตรียมตัวสองถึงสามครั้ง เพื่อทำความรู้จักกัน เตรียมกิจกรรมและประสานหน้าที่ ขอแนะนำอย่างยิ่งให้อาสาสมัครในไต้หวันเข้าร่วมด้วยตนเอง ส่วนอาสาสมัครจากประเทศอื่นสามารถเข้าร่วมผ่าน Zoom"],
 ["แต่ละวันของทริปเป็นอย่างไร?","กิจกรรมแต่ละวันอาจต่างกันตามชุมชนที่ไปเยี่ยม ตารางนี้เป็นเพียงแนวทางโดยประมาณ"],
 ["นำสัมภาระได้มากเท่าไร?","เนื่องจากพื้นที่ในรถตู้มีจำกัด ขอให้อาสาสมัครนำกระเป๋าเดินทางหนึ่งใบขนาดประมาณไม่เกิน 22 นิ้ว และสามารถนำกระเป๋าเป้ได้ด้วย โปรดตรวจสอบข้อกำหนดสัมภาระของสายการบิน"],
 ["ควรเตรียมอะไรบ้าง?","ใช้รายการตรวจสอบด้านล่างเพื่อเตรียมตัวก่อนเดินทาง"],
 ["ทริปพันธกิจมีค่าใช้จ่ายเท่าไร?","สำหรับอาสาสมัครจากไต้หวัน ค่าใช้จ่ายโดยประมาณรวมตั๋วเครื่องบินไปกลับระหว่างไต้หวันกับกรุงเทพฯ ตั๋วภายในประเทศไปกลับระหว่างกรุงเทพฯ กับเชียงราย และเงินกองกลางประมาณ NT$10,000 สำหรับการเดินทาง ที่พัก และอาหาร LWAT จะยืนยันค่าใช้จ่ายขั้นสุดท้ายเมื่อกำหนดการเดินทางเรียบร้อย"]
 ],timeline:[["06:30","ตื่นนอนและเตรียมตัว"],["07:00","ศึกษาพระคัมภีร์ตอนเช้า"],["ช่วงเช้า","เดินทางไปค่ายและเตรียมสถานที่ประมาณหนึ่งชั่วโมง"],["เช้าถึงบ่ายต้น","กิจกรรมค่ายภาษาอังกฤษสี่ชั่วโมง"],["ช่วงบ่าย","อาหารกลางวันและโอกาสสำรวจภาคเหนือของไทย"],["18:30","อาหารเย็น"],["20:00","ศึกษาพระคัมภีร์ตอนเย็น"],["21:00–21:30","กลับห้องพักและพักผ่อน"]],
 packing:["หนังสือเดินทาง","ยาประจำตัว","ยากันยุง","ครีมกันแดด","พัดลมพกพาขนาดเล็ก (แนะนำ)","เสื้อผ้าสำหรับหนึ่งสัปดาห์","ชุดเครื่องแบบ LWAT สองชุด","ของใช้ส่วนตัวเพื่อสุขอนามัย","อุปกรณ์อิเล็กทรอนิกส์และที่ชาร์จ","คู่มือ LWAT","ป้ายชื่อ LWAT"],
 packed:"รายการที่เตรียมแล้ว",reset:"ล้างรายการ",local:"รายการจะบันทึกเฉพาะในเบราว์เซอร์นี้หากรองรับพื้นที่เก็บข้อมูลในเครื่อง",ask:"ยังมีคำถามอีกหรือไม่?",form:"ใบสมัครอาสาสมัครค่ายภาษาอังกฤษ",art:["ทารกโมเสสในตะกร้าริมแม่น้ำไนล์","โมเสสเข้าไปช่วยชาวฮีบรูที่ถูกชาวอียิปต์ทำร้าย","โมเสสกับพุ่มไม้ที่ลุกไหม้","โมเสสและอาโรนต่อหน้าฟาโรห์","ชาวอิสราเอลทาเลือดที่กรอบประตูสำหรับปัสกา","ชาวอิสราเอลข้ามทะเลแดงที่แยกออก"]
}};
for(const lang of ["en","zh","th"]){
 COPY[lang].nav.faq=FAQ[lang].nav;
 V7[lang].formTitle=FAQ[lang].form;
}

// V9 — practical volunteer preparation, worship, and application updates.
const PREPARATION={
en:{
 laundry:"Please also plan to hand-wash your own LWAT uniforms during the trip.",
 airfare:"Note: Your flight tickets can also serve as documentation for donations. Please check the process with LWAT.",
 training:["We will also learn about local customs and culture, practise some basic Thai, and review the short-term mission guidelines (the Ten Principles of Mission Service).","Each team member will prepare and share a personal testimony. After the mission trip, every participant must write a reflection of at least 250 words (or 250 Chinese characters if written in Chinese)."],
 breakfast:["7:30 AM","Breakfast"],
 debrief:["8:30–9:30 PM","Debrief the day's camp and prepare for tomorrow"],
 rest:["9:30–10:00 PM","Return to rooms and rest"],
 scheduleNote:"Evening times are approximate and may vary depending on when the team finishes preparing for the next day.",
 worship:["What can I expect during morning and evening Bible study?","We spend about 30 minutes together in worship and Bible study. We read a selected passage, discuss its meaning and how it applies to our lives, and share our thoughts and personal experiences."],
 worshipDetails:["Each team member will be assigned a specific Bible passage to lead during one of the sessions. The passages and assignments will be discussed during pre-mission training.","Team members will also take turns leading worship. If you are assigned to lead worship that evening, please come with your worship song prepared."],
 guardian:"Will your parent or guardian participate in the mission trip with you?",guardianYes:"Yes, my parent or guardian will participate with me."
},
zh:{
 laundry:"短宣期間，同工需自行手洗世光協會制服。",
 airfare:"備註：機票亦可作為捐獻證明，相關辦理方式請向世光協會確認。",
 training:["行前訓練也包含文化訓練，了解當地風俗民情、學習簡單的泰語，以及短宣須知（宣教十則）。","每位同工需準備並分享個人見證。短宣結束後，每位參加者皆須撰寫至少 250 字的心得報告。"],
 breakfast:["上午 7:30","早餐"],
 debrief:["晚上 8:30–9:30","營隊檢討及隔日活動準備"],
 rest:["晚上 9:30–10:00","回房休息"],
 scheduleNote:"晚間時間為大致安排，將依當天檢討及隔日準備的進度彈性調整。",
 worship:["晨禱／晚禱是什麼呢？","晨禱與晚禱各約 30 分鐘，包含敬拜讚美及閱讀指定的聖經經文。我們會一起討論經文的意義、如何應用在生活中，並分享各自的想法與生命經歷。"],
 worshipDetails:["每位同工都會被分配一段指定經文，負責帶領一次查經。經文及分工將於行前訓練時進一步說明。","同工也會輪流帶領敬拜。若輪到您負責當晚的敬拜，請事先預備好敬拜歌曲。"],
 guardian:"您的家長或監護人是否會與您一同參加此次短宣？",guardianYes:"是，我的家長或監護人會與我一同參加。"
},
th:{
 laundry:"ระหว่างการเดินทาง ขอให้ทุกคนซักชุดเครื่องแบบ LWAT ของตนเองด้วยมือ",
 airfare:"หมายเหตุ: ตั๋วเครื่องบินสามารถใช้เป็นเอกสารประกอบการบริจาคได้ โปรดสอบถามขั้นตอนกับ LWAT",
 training:["การอบรมยังรวมถึงการเรียนรู้วัฒนธรรมและธรรมเนียมท้องถิ่น ฝึกภาษาไทยเบื้องต้น และทบทวนข้อปฏิบัติสำหรับพันธกิจระยะสั้น (หลักการรับใช้สิบประการ)","สมาชิกทุกคนต้องเตรียมและแบ่งปันคำพยานส่วนตัว หลังจบทริป ทุกคนต้องเขียนรายงานสะท้อนประสบการณ์อย่างน้อย 250 คำ (หรือ 250 ตัวอักษรจีนหากเขียนเป็นภาษาจีน)"],
 breakfast:["07:30","อาหารเช้า"],
 debrief:["20:30–21:30","สรุปกิจกรรมค่ายประจำวันและเตรียมกิจกรรมของวันถัดไป"],
 rest:["21:30–22:00","กลับห้องพักและพักผ่อน"],
 scheduleNote:"เวลาในช่วงค่ำเป็นเวลาโดยประมาณและปรับได้ตามความคืบหน้าของการเตรียมงานสำหรับวันถัดไป",
 worship:["การศึกษาพระคัมภีร์ช่วงเช้าและช่วงเย็นเป็นอย่างไร?","เราใช้เวลาประมาณ 30 นาทีในการนมัสการและศึกษาพระคัมภีร์ร่วมกัน อ่านข้อพระคัมภีร์ที่กำหนด พูดคุยถึงความหมายและการนำไปใช้ในชีวิต รวมทั้งแบ่งปันความคิดและประสบการณ์ส่วนตัว"],
 worshipDetails:["สมาชิกแต่ละคนจะได้รับมอบหมายให้เป็นผู้นำการศึกษาพระคัมภีร์ในตอนที่กำหนด โดยจะพูดคุยเรื่องข้อพระคัมภีร์และการแบ่งหน้าที่ในการอบรมก่อนการเดินทาง","สมาชิกจะผลัดกันนำการนมัสการด้วย หากได้รับมอบหมายให้นำการนมัสการในคืนนั้น กรุณาเตรียมเพลงนมัสการไว้ล่วงหน้า"],
 guardian:"พ่อแม่หรือผู้ปกครองจะร่วมเดินทางไปทำพันธกิจกับคุณหรือไม่?",guardianYes:"ใช่ พ่อแม่หรือผู้ปกครองจะร่วมเดินทางไปกับฉัน"
}};
for(const lang of ["en","zh","th"]){
 const f=FAQ[lang],p=PREPARATION[lang];
 f.details={0:[p.laundry],1:[p.airfare],4:p.training,9:p.worshipDetails};
 f.questions.push(p.worship);
 f.timeline.splice(2,0,p.breakfast);
 f.timeline.splice(-1,1,p.debrief,p.rest);
 f.scheduleNote=p.scheduleNote;
 V7[lang].guardian=p.guardian;V7[lang].guardianYes=p.guardianYes;
}
FAQ.zh.timeline[1][1]="晨禱";
FAQ.zh.timeline.find(t=>t[0]==="晚上 8:00")[1]="晚禱";

// V10 — confirmed station names and pre-mission handbook.
COPY.zh.home.missionTitle="讓祂的光照耀那地";
COPY.zh.support.title="與我們同工";
COPY.en.support.needs.push("Travel expenses for teenage volunteers");
COPY.zh.support.needs.push("青少年同工的旅費");
COPY.th.support.needs.push("ค่าเดินทางสำหรับอาสาสมัครเยาวชน");
const V10={
 en:{
  faqButton:"Frequently Asked Questions",stationTitle:"Five learning stations",past:"Photographs from our 2025 Creation Camp",stations:[
   ["Language Voyage","English","Build confidence in English through vocabulary, conversation and listening."],
   ["Crafts & Creation","Art","Bring the Exodus story to life through colorful, hands-on crafts."],
   ["Challenge Chamber","Indoor Games","Learn through puzzles, teamwork and playful challenges."],
   ["Adventure Awaits","Outdoor Activities","Build friendships through movement, games and shared adventures."],
   ["Wonder Lab","Science Experiments","Explore science through hands-on experiments. A new station for 2027!"],
   ["Sing & Shine","Singing & Dancing","Celebrate together through songs and movement."],
   ["Stories Come Alive","Drama & Storytelling","Explore the Bible through interactive drama and storytelling."]],
  groups:["Preparing for the trip","Life in Thailand","Serving together","Serving with respect"],
  laundry:"The team fee includes two LWAT uniforms. If you do not purchase more, please be prepared to hand-wash your uniforms during the trip.",
  money:["Please exchange Thai baht in Taiwan before departure. Depending on your personal needs, around ฿3,000–5,000 is suggested for spending money; meals, accommodation and transportation are included in the team fee. If time permits, exchange may also be possible during our Bangkok layover.","Separate from spending money, Thai tourist visa-exemption guidance lists proof of funds of ฿20,000 per person or ฿40,000 per family (or equivalent). LWAT will confirm the appropriate entry/volunteer authorization and any lawful financial arrangements for teenage volunteers travelling without a parent. Do not assume tourist entry is appropriate for mission service."],
  cellular:["You can use international roaming with your current mobile provider, buy a Thai SIM (AIS or TRUE are suggested), or purchase a SIM at a local 7-Eleven. Alternatively, request a group SIM purchase through LWAT on your application form.","The proposed 7-day AIS plan costs approximately NT$220, with 1 GB of high-speed data per day (reset daily), then 128 kbps. Price and availability will be confirmed before departure."],
  luggage:"Please bring only one suitcase (checked or carry-on), preferably no larger than 22 inches, or a backpack. Checked baggage should be no more than 23 kg including personal and assigned team items, and must comply with the designated airline's actual allowance. Leave room for shared camp materials.",
  newQuestions:[
   ["Will we be serving the whole week?","Our primary purpose is to serve local children, but we also care deeply about our team’s well-being and hope to experience the beauty and culture of northern Thailand together. We plan one dedicated sightseeing day, tentatively including the Thai side of the Golden Triangle, where Thailand, Myanmar and Laos meet, and an elephant conservation park on July 6. More details will be shared as plans are finalized."],
   ["Will I need vaccinations or preventive medicine?","Thailand is not a yellow fever transmission area, and malaria risk is relatively low in Chiang Rai city. Preventive malaria medication is generally not needed when visiting only low-risk areas; rural and forested border areas may differ. Ask a physician or travel clinic about vaccinations and preventive medication for your health and our finalized itinerary."],
   ["Is the Golden Triangle safe to visit?","Our tentative visit is on the Thai side. Team safety is a priority, and our leaders will coordinate with local missionaries and check current travel advisories before finalizing the itinerary. Plans will change if safety concerns arise."],
   ["Can I bring small gifts for the local children?","We appreciate your generosity! Please consult team leaders and local missionaries before bringing or distributing gifts. Avoid private donations or individual gifts so that giving is fair, thoughtful and respectful of the community."],
   ["What should I know about traveling to Thailand?","We want to approach the local community with genuine respect. Please keep these cultural guidelines in mind."],
   ["What are the short-term mission guidelines?","These ten principles help us serve humbly, learn from our partners and honor the community."]],
  health:["Bring enough face masks, personal medications and any regular prescription medicines. Although doctors travel with the medical mission, each person should bring their own familiar medicines.","If you tend to feel dizzy or nauseated on winding mountain roads, bring suitable motion-sickness medication after checking with a clinician or pharmacist. Pack mosquito repellent and sun protection."],
  culture:["Respect the royal family; avoid insults or criticism, including online. Be mindful of royal holidays such as Father’s Day and Mother’s Day.","Respect Buddhism. Share your faith and testimony respectfully, in appropriate contexts and with permission.","Treat Thai people as equals and appreciate their culture and history; Thailand retained its independence during European colonial expansion in the region.","Do not touch anyone’s head, including children’s heads, even as a gesture of affection.","Do not point with your feet, especially at people, Buddha images, monks or royal portraits.","Taste unfamiliar condiments in small amounts before adding them.","Watch for uneven paths and traffic driving on the left; take care when crossing roads.","Respect personal space and physical boundaries, especially when interacting with children."],
  principles:["Come with a heart to learn, rather than assuming you know how to help.","Respect the leadership of long-term missionaries.","Set aside personal agendas.","Be patient and flexible when plans change.","Follow local safety instructions.","Communicate accurately and thoughtfully with the mission base before departure.","Take responsibility for the costs of your visit.","Give and spend discreetly; do not make private donations.","Respect the doctrine and theology of our ministry partners.","Honor your follow-up commitments."],
  guidelines:"Read the Short-Term Mission Guidelines",beauty:"The Beauty of Northern Thailand",simTitle:"LWAT group SIM card",simLabels:["Estimated price","Network","High-speed data per day","After daily allowance"],simRequest:"Would you like LWAT to arrange a Thai SIM card for you?",simYes:"Yes, please arrange a SIM card for me.",references:"Travel-health and entry guidance",referenceCaption:"Reference images from previous preparations; packages, prices and itineraries may change.",groupNote:"Final plan and pricing to be confirmed.",route:["Taiwan","Bangkok","Chiang Rai"],baggage:["One suitcase or backpack","Checked baggage: up to 23 kg, subject to airline rules"],devotions:["Morning worship","Evening worship"]},
 zh:{
  faqButton:"常見問題",stationTitle:"五個分站活動",past:"2025 創世記英語營活動照片",stations:[
   ["Language Voyage","英語探索","透過單字、對話及聽力活動，培養孩子使用英語的自信。"],
   ["Crafts & Creation","創意美勞","以色彩繽紛的手作作品呈現出埃及記的故事。"],
   ["Challenge Chamber","室內遊戲","透過益智挑戰、團隊合作及互動遊戲學習。"],
   ["Adventure Awaits","戶外活動","在運動、遊戲和共同冒險中建立友誼。"],
   ["Wonder Lab","科學實驗","動手探索科學的奧妙，2027 年全新分站！"],
   ["Sing & Shine","歌唱與舞蹈","透過歌曲及律動一同歡樂。"],
   ["Stories Come Alive","戲劇與故事","運用互動戲劇和故事探索聖經。"]],
  groups:["行前準備","在泰國的生活","一同服事","跨文化服事"],
  laundry:"團費包含兩件團服。若未另外購買團服，請預備於短宣期間自行手洗團服。",
  money:["建議出發前先在台灣兌換泰銖，依個人需求準備約 3,000–5,000 泰銖零用錢。團費已包含食宿與交通費。若轉機時間允許，也可於曼谷機場兌換。","零用錢與入境財力證明不同。泰國觀光免簽入境指引列明每人 20,000 泰銖、每家庭 40,000 泰銖（或等值外幣）的財力證明。世光協會將確認適用的入境及短宣許可規定，並為無家長陪同的青少年同工確認合法的財力證明安排。請勿假設觀光免簽即適用短宣服事。"],
  cellular:["可使用原手機電信漫遊、自行購買泰國網卡（建議 AIS 或 TRUE），或於泰國 7-Eleven 購買。也可於報名表勾選由世光協會（LWAT）統一代購。","預計代購泰國 7 日 AIS 上網卡，約新台幣 220 元，每日 1 GB 高速上網（每天更新），超過降速至 128 Kbps。最終價格與方案於出發前確認。"],
  luggage:"請僅攜帶一個行李箱（托運或登機箱，建議不超過 22 吋），或選擇背包。托運行李含個人物品及分配的團隊物品不超過 23 公斤，並須符合指定航空公司的實際規定。請預留空間放置營隊共用物資。",
  newQuestions:[
   ["整趟短宣期間都會進行服事嗎？","短宣的主要目的是服事當地孩子，但我們也關心同工的身心健康，希望大家能一同體驗泰北的美景和文化。預計安排一天參觀泰國境內的金三角（泰國、緬甸、寮國交界）及大象保育園區，日期暫定為 7 月 6 日；其他行程將於確認後公布。"],
   ["出發前需要接種疫苗或服用預防性藥物嗎？","泰國並非黃熱病疫區，清萊市區的瘧疾感染風險相對較低，若僅前往低風險地區，通常不需服用瘧疾預防性藥物；偏遠森林和邊境地區則可能不同。請依個人健康、疫苗紀錄和最終行程諮詢醫師或旅遊醫學門診。"],
   ["前往金三角旅遊安全嗎？","預計參觀金三角泰國境內的景點。團隊安全是首要考量，我們將與當地宣教士協調並參考最新旅遊警示；若有安全疑慮將調整行程。"],
   ["可以自行準備小禮物送給當地的小朋友嗎？","感謝您的愛心！餽贈前請先與領隊及當地宣教士確認，不私下奉獻或單獨贈送禮物，讓分享公平、妥善，也尊重當地社區。"],
   ["前往泰國前有哪些風俗民情需要注意？","讓我們以謙卑、尊重的心與當地居民互動，請留意以下事項。"],
   ["短宣十誡是什麼？","以下十項原則幫助我們謙卑服事、向宣教夥伴學習，並尊重當地社區。"]],
  health:["請攜帶足夠口罩、自己熟悉的常備藥物與慢性病藥物。雖然醫療短宣隊有醫師同行，但每人的健康狀況不同。","若在山區蜿蜒道路容易暈車、頭暈或噁心，請先向醫師或藥師確認適合的暈車藥，並攜帶防蚊液及防曬用品。"],
  culture:["尊重皇室，不批評或冒犯皇室，包括網路言論；留意與皇室相關的父親節、母親節等節日。","尊重佛教信仰，在適當場合、取得同意後謙卑分享福音與見證。","不輕看泰國人，尊重其文化及歷史；泰國在歐洲殖民擴張時期維持獨立。","不要摸別人的頭，包括小朋友的頭。","不要用腳指向他人、佛像、僧侶或皇室肖像。","調味料先沾一點點試口味。","留意左側通行的交通及不平坦的路面，過馬路時特別小心。","尊重身體界線及個人空間，與孩童保持適當互動。"],
  principles:["以學習的心參與短宣，不自以為能提供所有幫助。","尊重長期宣教士的帶領。","放下個人計畫與成見。","保持耐心與彈性。","遵守當地安全規範。","出發前與宣教基地認真、清楚地溝通。","負責短宣期間應支付的開銷。","謹慎餽贈及花費，不私下奉獻。","尊重宣教夥伴的教義及神學觀點。","遵守短宣結束後的跟進承諾。"],
  guidelines:"閱讀短宣十誡",beauty:"泰北之美",simTitle:"世光協會統一代購網卡",simLabels:["預估售價","當地訊號","每日高速流量","超量後速度"],simRequest:"是否需要由 LWAT 協助代購泰國上網卡？",simYes:"是，請協助代購。",references:"旅遊健康及入境指引",referenceCaption:"過往行前說明的參考照片，方案、價格與行程可能調整。",groupNote:"最終方案及價格待確認。",route:["台灣","曼谷","清萊"],baggage:["一個行李箱或背包","托運最多 23 公斤，依航空公司規定"],devotions:["晨禱","晚禱"]},
 th:{
  faqButton:"คำถามที่พบบ่อย",stationTitle:"ห้าฐานกิจกรรม",past:"ภาพจากค่ายการทรงสร้างปี 2025",stations:[
   ["Language Voyage","ภาษาอังกฤษ","ฝึกคำศัพท์ การสนทนา และการฟัง"],["Crafts & Creation","ศิลปะ","สร้างงานประดิษฐ์จากเรื่องอพยพ"],["Challenge Chamber","เกมในร่ม","เรียนรู้ผ่านเกมและการร่วมมือ"],["Adventure Awaits","กิจกรรมกลางแจ้ง","สร้างมิตรภาพผ่านการเคลื่อนไหวและเกม"],["Wonder Lab","การทดลองวิทยาศาสตร์","ค้นพบวิทยาศาสตร์ผ่านการทดลอง ฐานใหม่ปี 2027"],["Sing & Shine","ร้องเพลงและเต้น","สนุกกับเพลงและการเคลื่อนไหว"],["Stories Come Alive","ละครและเล่าเรื่อง","เรียนรู้พระคัมภีร์ผ่านละครและเรื่องเล่า"]],
  groups:["เตรียมตัวก่อนเดินทาง","ชีวิตในประเทศไทย","รับใช้ร่วมกัน","รับใช้ด้วยความเคารพ"],
  laundry:"ค่าทีมรวมเสื้อ LWAT สองตัว หากไม่ได้ซื้อเพิ่ม กรุณาเตรียมซักเสื้อด้วยมือระหว่างทริป",
  money:["แนะนำให้แลกเงินบาทก่อนเดินทางจากไต้หวัน เตรียมค่าใช้จ่ายส่วนตัวประมาณ 3,000–5,000 บาท ค่าอาหาร ที่พัก และการเดินทางรวมในค่าทีมแล้ว อาจแลกที่สนามบินกรุงเทพฯ หากมีเวลา","หลักฐานทางการเงินสำหรับการยกเว้นวีซ่าท่องเที่ยวแยกจากเงินใช้จ่าย: 20,000 บาทต่อคน หรือ 40,000 บาทต่อครอบครัว LWAT จะตรวจสอบข้อกำหนดการเข้าเมืองและการทำงานอาสาสมัคร รวมถึงการจัดการเงินที่ถูกต้องสำหรับเยาวชนที่ไม่มีผู้ปกครองร่วมเดินทาง"],
  cellular:["ใช้บริการโรมมิ่ง ซื้อ SIM ของ AIS หรือ TRUE หรือซื้อที่ 7-Eleven ในไทย หรือเลือกให้ LWAT จัดซื้อเป็นกลุ่มในใบสมัคร","แผน AIS 7 วันโดยประมาณ NT$220 อินเทอร์เน็ตความเร็วสูง 1 GB ต่อวัน เริ่มใหม่ทุกวัน หลังจากนั้น 128 Kbps รายละเอียดจะยืนยันก่อนเดินทาง"],
  luggage:"ขอให้ใช้กระเป๋าเดินทางหนึ่งใบขนาดประมาณไม่เกิน 22 นิ้ว หรือกระเป๋าเป้ สัมภาระโหลดไม่เกิน 23 กิโลกรัมรวมของส่วนตัวและของทีม โดยตรวจสอบข้อกำหนดสายการบินและเผื่อพื้นที่สำหรับอุปกรณ์ค่าย",
  newQuestions:[
   ["เราจะรับใช้ตลอดทั้งสัปดาห์หรือไม่?","เป้าหมายหลักคือรับใช้เด็ก ๆ แต่เราใส่ใจความเป็นอยู่ของทีมและอยากให้ทุกคนสัมผัสวัฒนธรรมภาคเหนือ วางแผนเที่ยวหนึ่งวัน อาจไปสามเหลี่ยมทองคำฝั่งไทยและอุทยานอนุรักษ์ช้างในวันที่ 6 กรกฎาคม รายละเอียดจะแจ้งภายหลัง"],
   ["ต้องฉีดวัคซีนหรือใช้ยาป้องกันหรือไม่?","ประเทศไทยไม่ใช่พื้นที่แพร่เชื้อไข้เหลือง และเมืองเชียงรายมีความเสี่ยงมาลาเรียค่อนข้างต่ำ โดยทั่วไปไม่ต้องใช้ยาป้องกันหากไปเฉพาะพื้นที่เสี่ยงต่ำ แต่พื้นที่ป่าและชายแดนอาจแตกต่าง โปรดปรึกษาแพทย์ตามสุขภาพและกำหนดการ"],
   ["เที่ยวสามเหลี่ยมทองคำปลอดภัยหรือไม่?","เราวางแผนไปฝั่งไทย โดยจะติดตามคำแนะนำการเดินทางและประสานกับมิชชันนารีท้องถิ่น หากมีความเสี่ยงจะปรับแผน"],
   ["นำของขวัญให้เด็ก ๆ ได้หรือไม่?","ขอบคุณสำหรับความมีน้ำใจ กรุณาปรึกษาผู้นำและมิชชันนารีท้องถิ่นก่อนมอบของขวัญ และไม่บริจาคเป็นการส่วนตัว"],
   ["ควรรู้อะไรเกี่ยวกับวัฒนธรรมไทย?","โปรดปฏิบัติต่อชุมชนด้วยความเคารพและคำนึงถึงข้อปฏิบัติต่อไปนี้"],
   ["หลักการพันธกิจระยะสั้นมีอะไรบ้าง?","หลักสิบประการนี้ช่วยให้เรารับใช้ด้วยความถ่อมใจและเคารพชุมชน"]],
  health:["เตรียมหน้ากากอนามัยให้เพียงพอ ยาประจำตัวและยาตามใบสั่งแพทย์","หากมีอาการเมารถบนถนนภูเขา ให้ปรึกษาแพทย์หรือเภสัชกรและเตรียมยาที่เหมาะสม รวมถึงยากันยุงและครีมกันแดด"],
  culture:["เคารพพระราชวงศ์ ห้ามดูหมิ่นรวมถึงทางออนไลน์ และใส่ใจวันสำคัญของราชวงศ์","เคารพศาสนาพุทธ แบ่งปันความเชื่อในบริบทที่เหมาะสมและได้รับอนุญาต","เคารพคนไทย วัฒนธรรม ประวัติศาสตร์และความเป็นเอกราช","ไม่จับศีรษะผู้อื่นรวมถึงเด็ก","ไม่ใช้เท้าชี้คน พระพุทธรูป พระสงฆ์ หรือพระบรมฉายาลักษณ์","ชิมเครื่องปรุงเพียงเล็กน้อยก่อนเติม","ระวังถนนไม่เรียบและการจราจรที่ขับชิดซ้าย","เคารพพื้นที่ส่วนตัวและขอบเขตทางกายภาพ โดยเฉพาะกับเด็ก"],
  principles:["มาด้วยใจที่พร้อมเรียนรู้","เคารพการนำของมิชชันนารีระยะยาว","วางแผนส่วนตัวไว้ก่อน","อดทนและยืดหยุ่น","ปฏิบัติตามข้อกำหนดความปลอดภัย","สื่อสารอย่างชัดเจนก่อนเดินทาง","รับผิดชอบค่าใช้จ่าย","ให้และใช้จ่ายอย่างระมัดระวัง ไม่บริจาคส่วนตัว","เคารพหลักคำสอนของพันธมิตร","รักษาคำมั่นในการติดตามผล"],
  guidelines:"อ่านหลักการพันธกิจระยะสั้น",beauty:"ความงามของภาคเหนือ",simTitle:"SIM ที่จัดซื้อผ่าน LWAT",simLabels:["ราคาโดยประมาณ","เครือข่าย","ข้อมูลความเร็วสูงต่อวัน","ความเร็วหลังใช้ครบ"],simRequest:"ต้องการให้ LWAT จัดซื้อ SIM ให้หรือไม่?",simYes:"ใช่ กรุณาจัดซื้อให้",references:"คำแนะนำด้านสุขภาพและการเข้าเมือง",referenceCaption:"ภาพอ้างอิงจากการเตรียมตัวครั้งก่อน รายละเอียดอาจเปลี่ยนแปลง",groupNote:"จะยืนยันราคาและแผนก่อนเดินทาง",route:["ไต้หวัน","กรุงเทพฯ","เชียงราย"],baggage:["กระเป๋าเดินทางหนึ่งใบหรือเป้","โหลดไม่เกิน 23 กก. ตามเงื่อนไขสายการบิน"],devotions:["นมัสการเช้า","นมัสการเย็น"]}
};
for(const lang of ["en","zh","th"]){
 const f=FAQ[lang],v=V10[lang];
 f.groups=v.groups;f.details[0]=[v.laundry];f.questions[2][1]=v.money[0];f.details[2]=[v.money[1]];f.questions[3][1]=v.cellular[0];f.details[3]=[v.cellular[1]];f.questions[6][1]=v.luggage;f.questions.push(...v.newQuestions);f.details[11]=v.health;
 f.packing.push(...({en:["Face masks","Motion-sickness medication if needed"],zh:["足夠口罩","暈車藥（有需要者）"],th:["หน้ากากอนามัย","ยาแก้เมารถหากจำเป็น"]}[lang]));
}
FAQ.en.questions[4][1]="Yes! We plan two to three preparation meetings. These help us get to know one another, prepare activities and coordinate responsibilities. In-person attendance is strongly encouraged for Taiwan-based volunteers.";
FAQ.zh.questions[4][1]="會的！短宣前預計舉行兩到三次預備會議，讓同工彼此認識、準備營隊活動並協調分工。強烈建議台灣同工親自出席。";
FAQ.th.questions[4][1]="มี! เราวางแผนประชุมเตรียมตัวสองถึงสามครั้ง ขอแนะนำให้ผู้ร่วมทีมในไต้หวันเข้าร่วมด้วยตนเอง";

// V14: separate uniform and laundry guidance; reorganized currency answer.
const V14={
 en:{
  attire:["What should I wear during the mission trip?","The team fee includes two LWAT uniforms. If you do not purchase additional uniforms, please be prepared to hand-wash them during the mission trip. Uniforms are required on four days of camp activities."],
  clothing:["Our accommodation has no washing machines or dryers, and self-service laundromats are not easily accessible nearby. Please be prepared to hand-wash your own clothes on the day you wear them. Clothes washed in the evening will usually dry by the following morning.","If you are unable to hand-wash your clothes daily, you may purchase additional uniforms before the trip."],
  money:["Some official Thai tourist visa-exemption guidance lists proof of funds equivalent to ฿20,000 per person or ฿40,000 per family. For one person, allow around NT$20,000 or US$650 as a planning buffer; check the actual equivalent at the time of travel.","LWAT will confirm the applicable entry and mission-service requirements and assist teenage team members travelling without a parent with lawful arrangements for proof of funds.","We recommend exchanging Thai baht in Taiwan before departure. Depending on personal needs, prepare approximately ฿3,000–5,000 for spending money.","The team fee includes meals, accommodation and transportation. If transfer time allows, you may also exchange money at Bangkok airport.","Spending money and proof of funds for entry are separate. Confirm the applicable entry category and latest requirements with LWAT before leaving."]
 },
 zh:{
  attire:["短宣期間應該穿什麼衣服？","團費包含兩件團服。若未另外購買團服，請預備於短宣期間自行手洗團服。由於營隊活動中有四天需穿著團服，請同工提前做好準備。"],
  clothing:["當地旅店沒有洗衣機和烘衣機，附近也不容易找到自助洗衣店，因此當天需手洗自己的衣物，隔日一早衣服通常就能晾乾。","若沒辦法每日自行手洗衣物，也可另外加購團服。"],
  money:["部分泰國觀光免簽入境官方指引列明每人 20,000 泰銖、每家庭 40,000 泰銖（或等值外幣）的財力證明。每人可先預估準備約台幣 2 萬元或美金 650 元作為匯率緩衝，實際等值金額依出發時匯率為準。","世光協會將確認適用的入境及短宣許可規定，並為無家長陪同的青少年同工，協助符合規定的財力證明安排，以利通關。","建議出發前先在台灣兌換泰銖，依個人需求準備約 3,000–5,000 泰銖零用錢。","團費已包含食宿與交通費。若轉機時間允許，也可於曼谷機場兌換。","零用錢與入境財力證明不同。出發前請向世光協會確認適用的入境類別及最新規定。"]
 },
 th:{
  attire:["ควรแต่งกายอย่างไรระหว่างการเดินทางพันธกิจ?","ค่าทีมรวมเสื้อทีม LWAT สองตัว หากไม่ได้ซื้อเสื้อทีมเพิ่มเติม โปรดเตรียมซักเสื้อทีมด้วยมือระหว่างการเดินทางพันธกิจ โดยสมาชิกต้องสวมเสื้อทีมในวันจัดกิจกรรมค่ายสี่วัน"],
  clothing:["ที่พักไม่มีเครื่องซักผ้าหรือเครื่องอบผ้า และหาที่ซักผ้าบริการตนเองใกล้ ๆ ได้ยาก กรุณาเตรียมซักเสื้อผ้าของตนเองด้วยมือในวันนั้น โดยทั่วไปเสื้อผ้าที่ซักตอนเย็นจะแห้งในเช้าวันถัดไป","หากไม่สะดวกซักเสื้อผ้าด้วยมือทุกวัน สามารถซื้อเสื้อทีมเพิ่มเติมก่อนเดินทางได้"],
  money:["คำแนะนำทางการบางแห่งสำหรับการยกเว้นวีซ่าท่องเที่ยวระบุหลักฐานทางการเงินเทียบเท่า 20,000 บาทต่อคน หรือ 40,000 บาทต่อครอบครัว สำหรับหนึ่งคนอาจเผื่อไว้ประมาณ 20,000 ดอลลาร์ไต้หวัน หรือ 650 ดอลลาร์สหรัฐ โดยตรวจสอบจำนวนเงินที่เทียบเท่าตามอัตราแลกเปลี่ยนจริงก่อนเดินทาง","LWAT จะตรวจสอบข้อกำหนดการเข้าเมืองและการรับใช้พันธกิจที่เกี่ยวข้อง และช่วยสมาชิกเยาวชนที่ไม่มีผู้ปกครองร่วมเดินทางจัดเตรียมหลักฐานทางการเงินอย่างถูกต้องตามกฎหมาย","แนะนำให้แลกเงินบาทที่ไต้หวันก่อนออกเดินทาง และเตรียมเงินใช้จ่ายส่วนตัวประมาณ 3,000–5,000 บาทตามความต้องการ","ค่าทีมรวมอาหาร ที่พัก และการเดินทาง หากมีเวลาระหว่างต่อเที่ยวบิน สามารถแลกเงินที่สนามบินกรุงเทพฯ ได้","เงินใช้จ่ายส่วนตัวแยกจากหลักฐานทางการเงินสำหรับการเข้าเมือง โปรดยืนยันประเภทการเข้าเมืองและข้อกำหนดล่าสุดกับ LWAT ก่อนออกเดินทาง"]
 }
};
for(const lang of ["en","zh","th"]){
 const f=FAQ[lang],v=V14[lang];
 f.details[0]=[];f.questions[2][1]=v.money[0];f.details[2]=v.money.slice(1);
 f.questions.push(v.attire);f.details[16]=v.clothing;
}
// Remove terminal Chinese full stops from display headings, not body copy or quotations.
for(const group of ["home","mission","camp","archives","volunteer","support","application"]){
 const data=COPY.zh[group];
 if(data)for(const key of Object.keys(data))if(/title$/i.test(key)&&typeof data[key]==="string")data[key]=data[key].replace(/。$/,"");
}
for(const key of ["mapTitle","landscapeTitle"])COPY.zh[key]=COPY.zh[key].replace(/。$/,"");
FAQ.zh.title=FAQ.zh.title.replace(/。$/,"");
for(const chapter of V7.zh.mission)chapter[0]=chapter[0].replace(/。$/,"");

// V17: July 1–7 mission itinerary. Supplied flight times remain proposed.
const ITINERARY={
 en:{
 title:"2027 Thailand English Camp Mission Trip Itinerary",
 intro:"The mission trip will take place in Thailand from July 1–7, 2027. Participants traveling from the United States are encouraged to arrive in Taiwan a few days early for time adjustment and pre-mission orientation.",
 note:"Proposed itinerary. Flights, venues and activities are subject to final confirmation by the mission team.",
 day:"Day", view:"View full itinerary",
 days:[
 ["July 1 · Thursday","Travel to Thailand & Chiang Rai",["Arrival in Bangkok","Domestic flight to Chiang Rai, Northern Thailand","Hotel check-in","Evening rest and orientation"],"TG136","17:00 BKK → 18:20 CEI"],
 ["July 2 · Friday","Preparation",["Visit Overbrook Hospital","English camp preparation and team coordination","Evening team debrief"]],
 ["July 3 · Saturday","English Camp · Akha Village Church #1",["Morning English camp preparation and team coordination","Half-day English camp and community engagement","Language activities, group games and cultural exchange","Evening team debrief and reflection"]],
 ["July 4 · Sunday","English Camp · Akha Village Church #2",["Morning worship service with the local church","Half-day English camp and community engagement","Evening team debrief and reflection"]],
 ["July 5 · Monday","English Camp · Akha Elementary School",["Children’s vision screening and large-group activities","Half-day English camp and community engagement","Evening team debrief and closing preparation"]],
 ["July 6 · Tuesday","Northern Thailand Regional Visit",["Cultural and geographical visit to the Golden Triangle region on the Thai side","Visit to an elephant conservation park","Evening closing reflection and thanksgiving"]],
 ["July 7 · Wednesday","Chiang Rai → Bangkok",["Domestic flight from Chiang Rai to Bangkok","International departure to Taiwan or the United States"],"TG131","10:10 CEI → 11:40 BKK"]
 ],
 preTitle:"Pre-departure preparation in Taipei",
 preSub:"For SPLHS teammates · June 28–30",
 pre:[["June 28 · Monday","Arrival in Taipei"],["June 29 · Tuesday","Taipei city orientation and cultural tour"],["June 30 · Wednesday","Taipei suburban tour"]],
 preEnd:"Team gathering, time-zone adjustment and pre-departure briefing.",
 travelTitle:"Travel plan for U.S. participants",
 travel:["The team will depart from Taipei to Bangkok on July 1, 2027. U.S. participants will depart for the United States from Bangkok on July 7, while Taiwan-based participants return to Taiwan.","For U.S. participants, we recommend searching for a multi-city ticket that arrives in Taipei before the mission and departs from Bangkok after the trip.","Suggested search itinerary, based on a Skyscanner multi-city search on December 30, 2026. Book only after the team confirms the travel arrangements; earlier booking may offer more options."],
 legs:[["June 28","MCI → TPE"],["July 7","BKK → MCI"]],
 airline:"Thai Airways · proposed flight · local time"
 },
 zh:{
 title:"2027 泰國英語營短宣行程",
 intro:"2027 年 7 月 1 日至 7 日在泰國進行短宣。建議從美國出發的同工提前數日抵達台灣，調整時差並參加行前預備。",
 note:"暫定行程，航班、地點及活動安排以短宣隊最終確認為準。",
 day:"第",view:"查看完整行程",
 days:[
 ["7 月 1 日（週四）","前往泰國及清萊",["抵達曼谷","搭乘泰國國內航班前往泰北清萊","入住旅店","晚間休息及行程簡介"],"TG136","17:00 BKK → 18:20 CEI"],
 ["7 月 2 日（週五）","行前預備",["參訪清萊 Overbrook Hospital（奧弗布魯克醫院）","英語營準備及團隊協調","晚間團隊檢討"]],
 ["7 月 3 日（週六）","英語營・阿卡族村落教會 #1",["上午英語營準備及團隊協調","半日英語營及社區交流","語言活動、團體遊戲及文化交流","晚間團隊檢討與反思"]],
 ["7 月 4 日（週日）","英語營・阿卡族村落教會 #2",["上午與當地教會一同敬拜","半日英語營及社區交流","晚間團隊檢討與反思"]],
 ["7 月 5 日（週一）","英語營・阿卡族小學",["兒童視力篩檢及大型團體活動","半日英語營及社區交流","晚間團隊檢討及結營準備"]],
 ["7 月 6 日（週二）","泰北文化參訪",["參訪泰國境內金三角地區，認識當地文化與地理","參訪大象保育園區","晚間結束反思及感恩"]],
 ["7 月 7 日（週三）","清萊 → 曼谷",["搭乘泰國國內航班自清萊前往曼谷","搭乘國際航班返回台灣或美國"],"TG131","10:10 CEI → 11:40 BKK"]
 ],
 preTitle:"台北行前預備",
 preSub:"SPLHS 同工適用 · 6 月 28–30 日",
 pre:[["6 月 28 日（週一）","抵達台北"],["6 月 29 日（週二）","台北市區導覽及文化參訪"],["6 月 30 日（週三）","台北近郊參訪"]],
 preEnd:"團隊相聚、調整時差及行前說明。",
 travelTitle:"美國同工交通規劃",
 travel:["短宣隊預計於 2027 年 7 月 1 日由台北出發前往曼谷。7 月 7 日美國同工自曼谷啟程返回美國，台灣同工則返台。","建議美國同工搜尋多城市機票（Multi-city），短宣前先抵達台北，結束後從曼谷返美。","以下參考路線來自 2026 年 12 月 30 日 Skyscanner 多城市搜尋。請於團隊確認交通安排後訂票；提早訂票通常有較多選擇。"],
 legs:[["6 月 28 日","MCI → TPE"],["7 月 7 日","BKK → MCI"]],
 airline:"泰國航空・預計航班・當地時間"
 },
 th:{
 title:"กำหนดการพันธกิจค่ายภาษาอังกฤษในประเทศไทย ปี 2027",
 intro:"การเดินทางพันธกิจในประเทศไทยจะจัดขึ้นระหว่างวันที่ 1–7 กรกฎาคม 2027 ขอแนะนำให้ผู้ที่เดินทางจากสหรัฐอเมริกามาถึงไต้หวันล่วงหน้าสองสามวันเพื่อปรับเวลาและเตรียมตัวก่อนออกเดินทาง",
 note:"กำหนดการเบื้องต้น เที่ยวบิน สถานที่ และกิจกรรมขึ้นอยู่กับการยืนยันของทีมพันธกิจ",
 day:"วันที่",view:"ดูกำหนดการทั้งหมด",
 days:[
 ["1 กรกฎาคม · พฤหัสบดี","เดินทางสู่ประเทศไทยและเชียงราย",["เดินทางถึงกรุงเทพฯ","ต่อเที่ยวบินภายในประเทศไปเชียงราย ภาคเหนือของประเทศไทย","เข้าที่พัก","พักผ่อนและรับฟังการปฐมนิเทศช่วงเย็น"],"TG136","17:00 BKK → 18:20 CEI"],
 ["2 กรกฎาคม · ศุกร์","เตรียมงาน",["เยี่ยมชมโรงพยาบาลโอเวอร์บรุ๊ค (Overbrook Hospital)","เตรียมค่ายภาษาอังกฤษและประสานงานทีม","ประชุมสรุปงานช่วงเย็น"]],
 ["3 กรกฎาคม · เสาร์","ค่ายภาษาอังกฤษ · คริสตจักรหมู่บ้านอาข่าแห่งที่ 1",["เตรียมค่ายและประสานงานทีมช่วงเช้า","ค่ายภาษาอังกฤษครึ่งวันและพบปะชุมชน","กิจกรรมภาษา เกมกลุ่ม และแลกเปลี่ยนวัฒนธรรม","ประชุมสรุปและใคร่ครวญช่วงเย็น"]],
 ["4 กรกฎาคม · อาทิตย์","ค่ายภาษาอังกฤษ · คริสตจักรหมู่บ้านอาข่าแห่งที่ 2",["นมัสการร่วมกับคริสตจักรท้องถิ่นช่วงเช้า","ค่ายภาษาอังกฤษครึ่งวันและพบปะชุมชน","ประชุมสรุปและใคร่ครวญช่วงเย็น"]],
 ["5 กรกฎาคม · จันทร์","ค่ายภาษาอังกฤษ · โรงเรียนประถมศึกษาชาวอาข่า",["คัดกรองสายตาเด็กและกิจกรรมกลุ่มใหญ่","ค่ายภาษาอังกฤษครึ่งวันและพบปะชุมชน","ประชุมสรุปและเตรียมปิดค่ายช่วงเย็น"]],
 ["6 กรกฎาคม · อังคาร","เยี่ยมชมภูมิภาคภาคเหนือ",["เรียนรู้วัฒนธรรมและภูมิศาสตร์บริเวณสามเหลี่ยมทองคำฝั่งไทย","เยี่ยมชมอุทยานอนุรักษ์ช้าง","ใคร่ครวญและขอบพระคุณร่วมกันช่วงเย็น"]],
 ["7 กรกฎาคม · พุธ","เชียงราย → กรุงเทพฯ",["เที่ยวบินภายในประเทศจากเชียงรายไปกรุงเทพฯ","เดินทางต่อระหว่างประเทศไปไต้หวันหรือสหรัฐอเมริกา"],"TG131","10:10 CEI → 11:40 BKK"]
 ],
 preTitle:"เตรียมตัวก่อนออกเดินทางในไทเป",
 preSub:"สำหรับสมาชิก SPLHS · 28–30 มิถุนายน",
 pre:[["28 มิถุนายน · จันทร์","เดินทางถึงไทเป"],["29 มิถุนายน · อังคาร","ปฐมนิเทศและเที่ยวชมวัฒนธรรมในเมืองไทเป"],["30 มิถุนายน · พุธ","เที่ยวชมชานเมืองไทเป"]],
 preEnd:"รวมทีม ปรับเวลา และรับฟังการชี้แจงก่อนเดินทาง",
 travelTitle:"แผนการเดินทางสำหรับผู้ร่วมทีมจากสหรัฐฯ",
 travel:["ทีมจะออกเดินทางจากไทเปไปกรุงเทพฯ วันที่ 1 กรกฎาคม 2027 วันที่ 7 กรกฎาคม ผู้ร่วมทีมจากสหรัฐฯ จะออกเดินทางกลับจากกรุงเทพฯ ส่วนสมาชิกจากไต้หวันจะเดินทางกลับไต้หวัน","แนะนำให้ผู้ร่วมทีมจากสหรัฐฯ ค้นหาตั๋วหลายเมือง (Multi-city) โดยมาถึงไทเปก่อนเริ่มพันธกิจและออกเดินทางจากกรุงเทพฯ หลังสิ้นสุดการเดินทาง","เส้นทางตัวอย่างจากการค้นหาแบบหลายเมืองใน Skyscanner วันที่ 30 ธันวาคม 2026 โปรดจองเมื่อทีมยืนยันแผนการเดินทางแล้ว การจองล่วงหน้าอาจมีทางเลือกมากกว่า"],
 legs:[["28 มิถุนายน","MCI → TPE"],["7 กรกฎาคม","BKK → MCI"]],
 airline:"การบินไทย · เที่ยวบินเบื้องต้น · เวลาท้องถิ่น"
 }
};

// Gathered activity: Burgers and Blessings.
const BURGERS = {
 en:{
  title:"Burgers and Blessings", intro:"A simple meal, shared with love, to end our time together.",
  more:"Read the story behind this tradition", alt:"Camp participants and volunteers holding burgers and gifts at the end of camp",
  story:[
   "Many children in the communities we serve grow up in families facing financial hardship and challenging living conditions. Local pastors shared with us that many had never had a burger before because their families could not afford one.",
   "When our mission leaders heard this, they suggested buying burgers from a local KFC and sharing them with the children after the camp activities, before they headed home.",
   "And so a new tradition, affectionately named Burgers and Blessings, was born. We look forward to continuing it at our 2027 camp!"
  ]
 },
 zh:{
  title:"Burgers and Blessings｜漢堡與祝福", intro:"用一份充滿愛的簡單餐點，為相聚的時光畫下溫暖的句點。",
  more:"閱讀這個活動背後的故事", alt:"營會結束時，孩子們與同工手拿漢堡及小禮物合影",
  story:[
   "我們所服事的社區中，許多孩子的家庭面臨經濟困難，生活條件也較為艱辛。當地牧者分享，有不少孩子因為家中無法負擔費用，從來沒有吃過漢堡。",
   "短宣隊的領隊得知後，便提議向當地的肯德基購買漢堡，在一天的營隊活動結束後、孩子們回家前，與他們分享這份餐點。",
   "於是，我們親切地將這項新活動命名為「漢堡與祝福」。我們期待在 2027 年的營隊繼續延續這份傳統！"
  ]
 },
 th:{
  title:"Burgers and Blessings | เบอร์เกอร์และพระพร", intro:"ปิดท้ายเวลาที่เราได้อยู่ร่วมกันด้วยอาหารมื้อเรียบง่ายที่แบ่งปันด้วยความรัก",
  more:"อ่านเรื่องราวเบื้องหลังกิจกรรมนี้", alt:"เด็ก ๆ และอาสาสมัครถือเบอร์เกอร์และของขวัญหลังจบกิจกรรมค่าย",
  story:[
   "เด็กหลายคนในชุมชนที่เราไปรับใช้เติบโตในครอบครัวที่ประสบปัญหาทางเศรษฐกิจและมีสภาพความเป็นอยู่ที่ยากลำบาก ศิษยาภิบาลท้องถิ่นเล่าให้เราฟังว่าเด็กหลายคนไม่เคยรับประทานเบอร์เกอร์ เพราะครอบครัวไม่สามารถซื้อให้ได้",
   "เมื่อผู้นำทีมพันธกิจได้ยินเรื่องนี้ จึงเสนอให้ซื้อเบอร์เกอร์จากร้าน KFC ในท้องถิ่นมาแบ่งปันให้เด็ก ๆ หลังจากจบกิจกรรมค่ายในแต่ละวัน ก่อนที่พวกเขาจะกลับบ้าน",
   "กิจกรรมใหม่ที่เราเรียกด้วยความรักว่า Burgers and Blessings หรือเบอร์เกอร์และพระพร จึงถือกำเนิดขึ้น และเราตั้งใจจะสานต่อกิจกรรมนี้ในค่ายปี 2027!"
  ]
 }
};
