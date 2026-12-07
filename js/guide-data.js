const guideAnswers=[
 {keys:['what are the answers based on','what is this based on','based on what','answers based on'],text:'The answers are based on Erwin’s own experience and the information he has shared about himself, his skills, work history and projects. He wrote the prepared responses himself, so they describe his experience rather than making up new claims.'},
 {keys:['hardcoded','prepared answers','how does this chatbot work','how does erwin’s guide work'],text:'Yes. Erwin’s Guide is hardcoded: it matches your question to prepared answers written from information on Erwin’s website and his own experience. It does not generate answers with AI or call an API. If a question is outside those prepared topics, it will say it does not have that answer yet.'},
 {keys:['adding features to the website','add new features','adding features','new features'],text:'Yes. I add new features when they are needed, fit in with the website, and serve its purpose. I aim for each update to support the site and make it more useful.'},
 {keys:['skills and experience','what skills and experience'],text:'Erwin is studying Software Development and has practical front-end skills in HTML, CSS and JavaScript, along with back-end and API work using C# and ASP.NET Core. He has professional experience in document administration, data capture and project coordination.'},
 {keys:['what is erwin learning','what is he learning'],text:'Erwin is studying toward a Diploma in Information Technology – Software Development. He is expanding his skills in C#, APIs, unit testing and databases, while continuing to build and test web and Android projects.'},
 {keys:['willing to learn new tools','learn new tools'],text:'Yes. Erwin is open to learning new tools and technologies when they fit the project. He is honest about what he has already done and what he would need to learn.'},
 {keys:['about me','about erwin','who are you','who is erwin','yourself'],text:'I’m Erwin Mashobane, an IT professional and Software Development student. I bring experience in administration, data capture and project coordination, and keep growing my development skills through practical projects.'},
 {keys:['skill','front end','frontend','html','css','javascript','website','web development'],text:'Erwin works with HTML, CSS and JavaScript to build responsive websites and interfaces. He focuses on accessible layouts, form validation, browser storage and website testing.'},
 {keys:['backend','back end','api','c#','asp.net','firebase','database'],text:'Erwin is developing back-end skills with C#, ASP.NET Core and REST APIs, and has worked with Firebase Authentication, Cloud Firestore and SQL databases.'},
 {keys:['android','mobile','kotlin','jetpack'],text:'Erwin builds and tests Android application interfaces using Kotlin, Android Studio and Jetpack Compose. LifeSync is one of his current Android projects.'},
 {keys:['experience','work','career'],text:'Erwin has experience as a Document Assistant at Universities South Africa, Project Administrator at UNISA, Data Capturer at HESA/USAf and Sales Assistant at Sportsman’s Warehouse. His work has included document processing, data capture, project coordination and customer support.'},
 {keys:['willing to learn','learn','learning','cannot','can you','what can'],text:'Erwin is building skills through hands-on projects and testing. If a request involves something he has not worked with yet, he is open to learning it. Contact him to discuss your needs.'},
 {keys:['project','built','tested','raceday','studytrack'],text:'Erwin’s Studio features projects he has built and tested, including RaceDay, a C# and ASP.NET Core event management API, and StudyTrack, a working academic planner prototype. Open the project cards for details and links.'},
 {keys:['lifesync','life sync'],text:'LifeSync is an Android lifestyle app Erwin is currently developing and testing with Kotlin and Jetpack Compose. Its current chat release uses Firebase Authentication and Cloud Firestore. See the LifeSync project card for its source link.'},
 {keys:['paid apis','paid api','api-powered','api powered','same chatbot','chatbot','chat bot','erwin’s guide','erwins guide'],text:'I designed and built Erwin’s Guide for this portfolio, and I keep implementing and improving its features. This version is hardcoded: its prepared answers are based on the information on my website and my own experience. It does not use an AI or paid API. If you want a similar chatbot connected to a paid API, I can build that integration for your project.'},
 {keys:['who built this website','who created this website','created the website','built the website','portfolio website'],text:'I created and built this portfolio website, and I continue to implement features and improvements. It uses HTML, CSS and JavaScript and is hosted on Firebase Hosting.'},
 {keys:['built with','developed with','technology','tech stack'],text:'The portfolio is built with HTML, CSS and JavaScript, and hosted on Firebase Hosting. Firebase Analytics is also connected.'},
 {keys:['contact','whatsapp','message','email'],text:'You can email Erwin at emasho@gmail.com or start a WhatsApp message using the button below. WhatsApp opens separately, so you can return here and keep chatting while you wait.'}
];
const guidePrompts={
 main:['Who is Erwin?','What skills and experience does Erwin have?','What is Erwin learning?','Is Erwin willing to learn new tools?','How can I contact Erwin?'],
 studio:['What projects has Erwin built and tested?','Tell me about LifeSync','Who created this website?','How does Erwin’s Guide work?','Can Erwin build a chatbot with a paid API?']
};
function answer(question){
 const text=String(question||'').toLowerCase();
 if(/^(hi|hello|hey|good morning|good afternoon)\b/.test(text))return 'Hello! I can answer questions using information on this website. What would you like to know?';
 const match=guideAnswers.map(item=>({item,score:Math.max(0,...item.keys.filter(key=>text.includes(key)).map(key=>key.length))})).sort((a,b)=>b.score-a.score)[0];
 return match&&match.score?match.item.text:'I don’t have a prepared answer for that yet. Erwin is willing to learn, and you can contact him directly to discuss it.';
}
const guideData={answer,suggestions(page){return [...guidePrompts[page==='studio'?'studio':'main']];}};
if(typeof module==='object'&&module.exports)module.exports=guideData;
if(typeof window!=='undefined')window.ErwinsGuideData=guideData;
