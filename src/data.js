// Every name, portrait, and bio represents a fictional adult in a local demo.
const groups = [
 ['GB','United Kingdom','London','English','Oliver,Amelia,Harry,Isla,Noah,Freya','Bennett,Clarke,Taylor,Reed,Wilson,Hayes'],
 ['CA','Canada','Toronto','English / French','Liam,Chloe,Lucas,Maya,Ethan,Emma','Martin,Chen,Roy,Patel,Wilson,Brooks'],
 ['US','United States','New York','English','James,Olivia,Elijah,Ava,Daniel,Sophia','Rivera,Scott,Lee,Johnson,Reed,Park'],
 ['DE','Germany','Berlin','German / English','Leon,Emilia,Felix,Lina,Jonas,Hannah','Weber,Klein,Fischer,Wolf,Schmidt,Bauer'],
 ['FR','France','Paris','French / English','Louis,Chloe,Gabriel,Camille,Hugo,Ines','Laurent,Petit,Moreau,Dubois,Roux,Simon'],
 ['BR','Brazil','São Paulo','Portuguese / English','Mateus,Isabela,Rafael,Julia,Lucas,Mariana','Costa,Silva,Santos,Almeida,Lima,Rocha'],
 ['JP','Japan','Tokyo','Japanese / English','Ren,Yui,Haru,Aoi,Kaito,Hana','Sato,Tanaka,Ito,Nakamura,Kato,Mori'],
 ['KR','South Korea','Seoul','Korean / English','Minjun,Jisoo,Jiho,Seoyeon,Dohyun,Yuna','Kim,Park,Lee,Choi,Jung,Kang'],
 ['NG','Nigeria','Lagos','English / Yoruba','Ade,Ada,Chidi,Amara,David,Tomi','Okafor,Adeyemi,Okeke,Balogun,Obi,Adebayo'],
 ['KE','Kenya','Nairobi','English / Swahili','Brian,Amina,David,Wanjiku,Sam,Neema','Mwangi,Otieno,Kamau,Njeri,Kimani,Odhiambo'],
 ['ZA','South Africa','Cape Town','English / Zulu','Liam,Ayanda,Thabo,Nandi,Daniel,Zola','Dlamini,Naidoo,Mokoena,Nkosi,Jacobs,Smith'],
 ['IN','India','Mumbai','Hindi / English','Arjun,Priya,Rohan,Ananya,Dev,Diya','Sharma,Patel,Mehta,Kapoor,Shah,Rao'],
 ['AE','United Arab Emirates','Dubai','Arabic / English','Omar,Noor,Ali,Layla,Amir,Mariam','Hassan,Saleh,Karim,Ahmed,Nasser,Al Mansoori'],
 ['TR','Türkiye','Istanbul','Turkish / English','Emir,Elif,Can,Zeynep,Deniz,Aylin','Yilmaz,Kaya,Demir,Celik,Aydin,Arslan'],
 ['IT','Italy','Milan','Italian / English','Luca,Sofia,Matteo,Giulia,Marco,Chiara','Rossi,Ricci,Conti,Marino,Greco,Moretti'],
 ['ES','Spain','Barcelona','Spanish / English','Diego,Lucia,Alejandro,Alba,Leo,Clara','Garcia,Lopez,Martin,Diaz,Ruiz,Vega'],
 ['AU','Australia','Sydney','English','Jack,Mia,Henry,Isabella,Leo,Grace','Brown,Walker,Mitchell,Chen,Young,Hall'],
 ['MX','Mexico','Mexico City','Spanish / English','Santiago,Valentina,Mateo,Camila,Emiliano,Renata','Morales,Rivera,Garcia,Ramirez,Torres,Reyes'],
 ['GH','Ghana','Accra','English / Twi','Kofi,Ama,Kwame,Abena,Kojo,Akua','Mensah,Owusu,Asante,Boateng,Appiah,Osei'],
 ['PH','Philippines','Manila','Filipino / English','Miguel,Angelica,Paolo,Andrea,Joshua,Bea','Reyes,Cruz,Santos,Garcia,Ramos,Lim'],
 ['SE','Sweden','Stockholm','Swedish / English','Oscar,Elsa,Axel,Alma,Erik,Alice','Lindberg,Andersson,Lund,Nord,Berg,Nilsson'],
 ['NL','Netherlands','Amsterdam','Dutch / English','Daan,Emma,Lucas,Noor,Sem,Tess','de Jong,Visser,Bakker,Meijer,Smit,Bos'],
 ['EG','Egypt','Cairo','Arabic / English','Youssef,Mariam,Adam,Salma,Karim,Nour','Hassan,Ali,Mostafa,Farouk,Adel,Nabil'],
 ['NZ','New Zealand','Auckland','English','Finn,Isla,Theo,Aria,Max,Maia','Taylor,Wilson,Ngata,King,Harris,Clark'],
 ['AR','Argentina','Buenos Aires','Spanish / English','Tomas,Martina,Nicolas,Valeria,Lucas,Luciana','Romero,Silva,Fernandez,Alvarez,Diaz,Castro']
];
const flags = code => String.fromCodePoint(...[...code].map(c=>127397+c.charCodeAt(0)));
export const countryOptions=groups.map(g=>({code:g[0],name:g[1],flag:flags(g[0])})).sort((a,b)=>a.name.localeCompare(b.name));
export const interests=['Travel','Music','Photography','Food','Movies','Fitness','Art','Gaming','Books','Languages','Nature','Technology','Fashion','Coffee','Culture','Sports'];
const bios=[
 'Always up for a good conversation and discovering a new perspective.','Here to meet people, learn about different cultures, and share stories.','A curious soul with a soft spot for good coffee and spontaneous adventures.','Love finding hidden gems, good playlists, and friends around the world.','Let’s exchange stories about life, dreams, and everything in between.','Learning something new every day. Tell me something interesting about your world!', 'A little bit of travel, a little bit of creativity, and lots of good vibes.','Looking for friendly conversations and new international friendships.'
];
// The fictional names and generated headshots are arranged independently of nationality.
// Alternating name styles and portrait rows create a varied discovery feed.
const photoPools=[[],[]];
const rowStarts=[0,1,0,0,0,0,1,0,0,0,0,1,0,0,1];
for(let n=0;n<150;n++)photoPools[(rowStarts[Math.floor(n/10)]+n%10)%2].push(n+1);
const photoCounts=[0,0];
export const people=Array.from({length:150},(_,i)=>{
 const group=groups[i%25];const idx=(Math.floor(i/25)+(i%25)%2)%6;const [code,country,city,language,first,last]=group;
 const id=i+1;const pool=idx%2;const avatarIndex=photoPools[pool][(photoCounts[pool]++*17)%75];
 return {id,name:first.split(',')[idx]+' '+last.split(',')[idx],age:20+(i*7%23),code,country,city,flag:flags(code),language,photo:'avatars/'+String(avatarIndex).padStart(3,'0')+'.jpg',bio:bios[i%bios.length],interests:[interests[(i*3)%16],interests[(i*3+5)%16],interests[(i*3+9)%16]],online:true};
});
export const getPerson=id=>people.find(p=>p.id===Number(id));
export const starters=['Hey! How is your day going? 😊','What is life like where you live?','What music are you listening to lately?','What is one place you would love to visit?'];
export function makeReply(person,text,turn,me){
 const q=text.toLowerCase(); const name=me?.name?.split(' ')[0]||'friend';
 if(/\b(where|country|city|live|from)\b/.test(q))return `My profile is based in ${person.city}, ${person.country} ${person.flag}. Where are you chatting from?`;
 if(/\b(hi|hey|hello|howdy|hola|bonjour)\b/.test(q)&&turn<3)return `Hey ${name}! 😊 Nice to meet you. How's your day going?`;
 if(/\b(how are|how's|how is|day)\b/.test(q))return `I'm doing well, thanks! Just enjoying a chat and some ${person.interests[0].toLowerCase()}. How about you?`;
 if(/\b(music|song|artist|playlist)\b/.test(q))return `I love discovering new music from around the world. What song would you recommend to me?`;
 if(/\b(travel|visit|holiday|trip|vacation)\b/.test(q))return `Travel is such a great way to learn about people. I'd love to explore more of the world. What's your dream destination?`;
 if(/\b(food|eat|cook|meal)\b/.test(q))return `Food is one of my favorite ways to discover a culture! What dish from your country should I try?`;
 if(/\b(age|old)\b/.test(q))return `My profile says ${person.age}. What do you like doing in your free time?`;
 if(/\b(photo|picture|selfie|number|whatsapp|phone|email|meet|address|money)\b/.test(q))return `I'm a simulated profile, so I can't share real contact details, arrange meetings or send money. We can keep chatting here though!`;
 if(/\b(bye|goodnight|goodbye)\b/.test(q))return `Take care, ${name}! It was lovely chatting with you. 👋`;
 if(/\b(thanks|thank you)\b/.test(q))return `You're welcome! 😊`;
 if(/\b(like|hobby|hobbies|interest|favorite|favourite)\b/.test(q))return `I'm interested in ${person.interests.join(', ').toLowerCase()}. What about you?`;
 const replies=[`That's interesting! Tell me more about it.`, `I like hearing about different perspectives. What made you interested in that?`, `That's a nice thought. 😊 What do you enjoy doing on weekends?`, `I would love to learn more about your culture. What's something people should know about where you live?`, `Great conversation! Do you have any hobbies you're passionate about?`, `Thanks for sharing that with me, ${name}. What else is on your mind?`, `I can relate to being curious about the world. What's something you've learned recently?`];
 return replies[(turn+person.id)%replies.length];
}
