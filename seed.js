require('dotenv').config();
const mongoose = require('mongoose');
const places = [
  // LAHORE - 12
  { name: "Lahore Fort", city: "Lahore", description: "Mughal-era fortress, UNESCO World Heritage Site." },
  { name: "Badshahi Mosque", city: "Lahore", description: "One of the largest Mughal mosques in the world." },
  { name: "Shalimar Gardens", city: "Lahore", description: "Mughal garden complex, UNESCO World Heritage Site." },
  { name: "Minar-e-Pakistan", city: "Lahore", description: "Tower commemorating Lahore Resolution 1940." },
  { name: "Lahore Museum", city: "Lahore", description: "Largest museum in Pakistan, established 1894." },
  { name: "Wazir Khan Mosque", city: "Lahore", description: "Famous for fresco and tile work, built 1634." },
  { name: "Tomb of Jahangir", city: "Lahore", description: "Mausoleum of Mughal Emperor Jahangir." },
  { name: "Tomb of Noor Jahan", city: "Lahore", description: "Mausoleum of Empress Noor Jahan." },
  { name: "Shahi Hammam", city: "Lahore", description: "Restored Mughal-era bathhouse in Delhi Gate." },
  { name: "Data Darbar", city: "Lahore", description: "Shrine of Hazrat Ali Hajveri, famous Sufi saint." },
  { name: "Anarkali Bazaar", city: "Lahore", description: "One of oldest markets in South Asia." },
  { name: "Samadhi of Ranjit Singh", city: "Lahore", description: "Sikh heritage monument near Lahore Fort." },
  // KASUR
  { name: "Shrine of Baba Bulleh Shah", city: "Kasur", description: "Shrine of famous Punjabi Sufi poet Bulleh Shah." },
  { name: "Kasur Museum", city: "Kasur", description: "Museum of Kasur history." },
  { name: "Changa Manga Forest", city: "Kasur", description: "One of largest man-made forests in world." },
  { name: "Ganda Singh Wala Border", city: "Kasur", description: "Historic border with India." },
  { name: "Phool Nagar Shrine", city: "Kasur", description: "Historic shrine in Phool Nagar." },
  // SHEIKHUPURA
  { name: "Hiran Minar", city: "Sheikhupura", description: "Mughal-era tower built by Emperor Jahangir." },
  { name: "Sheikhupura Fort", city: "Sheikhupura", description: "Mughal fort in Sheikhupura." },
  { name: "Farooqabad Gurdwara", city: "Sheikhupura", description: "Historic Sikh Gurdwara in Farooqabad." },
  // NANKANA SAHIB
  { name: "Nankana Sahib Gurdwara", city: "Nankana Sahib", description: "Birthplace of Guru Nanak, Sikh holy site." },
  { name: "Gurdwara Janam Asthan", city: "Nankana Sahib", description: "Gurdwara at birthplace of Guru Nanak." },
  { name: "Gurdwara Bal Lilah", city: "Nankana Sahib", description: "Historic Gurdwara in Nankana Sahib." },
  // BAHAWALPUR
  { name: "Noor Mahal", city: "Bahawalpur", description: "Italian-style palace built 1872 by Nawab of Bahawalpur." },
  { name: "Derawar Fort", city: "Bahawalpur", description: "Large square fortress in Cholistan Desert." },
  { name: "Abbasi Mosque", city: "Bahawalpur", description: "Beautiful mosque near Derawar Fort." },
  { name: "Lal Suhanra National Park", city: "Bahawalpur", description: "National park with desert, forest and wetland." },
  { name: "Cholistan Desert", city: "Bahawalpur", description: "Desert famous for Jeep Rally and forts." },
  { name: "Gulzar Mahal", city: "Bahawalpur", description: "Historic palace of Bahawalpur State." },
  { name: "Bahawalpur Museum", city: "Bahawalpur", description: "Museum of Cholistan and Bahawalpur history." },
  { name: "Bijnot Fort", city: "Bahawalpur", description: "Ancient fort in Cholistan Desert." },
  { name: "Sadiq Garh Palace", city: "Bahawalpur", description: "Palace of Nawab of Bahawalpur in Dera Nawab Sahib." },
  // BAHAWALNAGAR
  { name: "Fort Abbas - Marot Fort", city: "Bahawalnagar", description: "Historic fort in Cholistan area." },
  { name: "Minchinabad Fort", city: "Bahawalnagar", description: "Historic fort in Minchinabad." },
  { name: "Chishtian Shrine", city: "Bahawalnagar", description: "Sufi shrine in Chishtian." },
  // RAHIM YAR KHAN
  { name: "Patan Minara", city: "Rahim Yar Khan", description: "Ancient tower in Rahim Yar Khan." },
  { name: "Uch Sharif Shrines", city: "Rahim Yar Khan", description: "1000-year-old Sufi shrines of Uch Sharif." },
  { name: "Tomb of Bibi Jawindi", city: "Rahim Yar Khan", description: "UNESCO tentative site in Uch Sharif." },
  { name: "Bhutta Wahan", city: "Rahim Yar Khan", description: "Archaeological site near Rahim Yar Khan." },
  { name: "Sadiqabad Old Mosque", city: "Rahim Yar Khan", description: "Historic mosque in Sadiqabad." },
  // MULTAN
  { name: "Shrine of Bahauddin Zakariya", city: "Multan", description: "Famous Sufi shrine from 13th century." },
  { name: "Shrine of Shah Rukn-e-Alam", city: "Multan", description: "Iconic Sufi mausoleum in Multan." },
  { name: "Multan Fort", city: "Multan", description: "Historic fort, also known as Qasim Fort." },
  { name: "Tomb of Shah Shams Tabrizi", city: "Multan", description: "Famous Sufi shrine in Multan." },
  { name: "Ghanta Ghar Multan", city: "Multan", description: "Historic clock tower of Multan." },
  { name: "Hussain Agahi Bazaar", city: "Multan", description: "Historic bazaar of Multan old city." },
  { name: "Jalalpur Pirwala Shrine", city: "Multan", description: "Sufi shrine in Jalalpur Pirwala." },
  { name: "Tomb of Mai Maharban", city: "Multan", description: "Historic tomb in Multan." },
  { name: "Shamsabad Shrine", city: "Multan", description: "Old Sufi shrine in Multan." },
  // LODHRAN
  { name: "Tomb of Khawaja Awais Khagga", city: "Lodhran", description: "Sufi shrine in Lodhran." },
  { name: "Dunyapur Old Bazaar", city: "Lodhran", description: "Historic bazaar in Dunyapur." },
  // VEHARI
  { name: "Mailsi Siphon", city: "Vehari", description: "Historic irrigation structure in Vehari." },
  { name: "Burewala Old Mosque", city: "Vehari", description: "Historic mosque in Burewala." },
  { name: "Arifwala Shrine", city: "Vehari", description: "Sufi shrine in Arifwala." },
  // KHANEWAL
  { name: "Tulamba Fort", city: "Khanewal", description: "Ancient fort site in Khanewal." },
  { name: "Kabirwala Shrine", city: "Khanewal", description: "Sufi shrine of Kabirwala." },
  { name: "Mian Channu Shrine", city: "Khanewal", description: "Historic shrine in Mian Channu." },
  // FAISALABAD
  { name: "Clock Tower Faisalabad", city: "Faisalabad", description: "Historic clock tower built during British era." },
  { name: "Jinnah Garden Faisalabad", city: "Faisalabad", description: "Central public park of Faisalabad." },
  { name: "Gumti Water Fountain", city: "Faisalabad", description: "Historic fountain in Faisalabad." },
  { name: "Jaranwala Old Church", city: "Faisalabad", description: "Historic church in Jaranwala." },
  // JHANG
  { name: "Tomb of Heer Ranjha", city: "Jhang", description: "Famous tomb of legendary lovers Heer and Ranjha." },
  { name: "Shrine of Sultan Bahu", city: "Jhang", description: "Shrine of famous Punjabi Sufi poet Sultan Bahu." },
  { name: "Trimmu Barrage", city: "Jhang", description: "Historic barrage on Chenab River." },
  { name: "Shorkot Fort", city: "Jhang", description: "Ancient fort in Shorkot." },
  // TOBA TEK SINGH
  { name: "Kamalia Fort", city: "Toba Tek Singh", description: "Historic fort in Kamalia." },
  { name: "Pir Mahal Shrine", city: "Toba Tek Singh", description: "Heritage shrine in Pir Mahal." },
  { name: "Gojra Old Railway Station", city: "Toba Tek Singh", description: "British-era railway station in Gojra." },
  // CHINIOT
  { name: "Omar Hayat Mahal", city: "Chiniot", description: "Magnificent wooden palace in Chiniot." },
  { name: "Shahi Mosque Chiniot", city: "Chiniot", description: "Historic Mughal mosque in Chiniot." },
  { name: "Chiniot Woodwork Bazaar", city: "Chiniot", description: "Famous for Chinioti woodwork heritage." },
  { name: "Lalian Shrine", city: "Chiniot", description: "Sufi shrine in Lalian." },
  // GUJRANWALA
  { name: "Gujranwala Clock Tower", city: "Gujranwala", description: "Historic landmark of Gujranwala." },
  { name: "Sheranwala Bagh", city: "Gujranwala", description: "Historic garden of Gujranwala." },
  { name: "Nishan-e-Manzil Gujranwala", city: "Gujranwala", description: "Historic building in Gujranwala." },
  { name: "Wazirabad Clock Tower", city: "Gujranwala", description: "Historic tower in Wazirabad." },
  { name: "Eminabad Gurdwara", city: "Gujranwala", description: "Historic Sikh Gurdwara in Eminabad." },
  // GUJRAT
  { name: "Gujrat Fort", city: "Gujrat", description: "Historic fort in Gujrat." },
  { name: "Shrine of Shah Daula", city: "Gujrat", description: "Famous Sufi shrine in Gujrat." },
  { name: "Kharian Old Fort", city: "Gujrat", description: "Historic fort in Kharian." },
  { name: "Sarai Alamgir Fort", city: "Gujrat", description: "Mughal-era Sarai in Sarai Alamgir." },
  // SIALKOT
  { name: "Iqbal Manzil", city: "Sialkot", description: "Birthplace of Allama Muhammad Iqbal." },
  { name: "Sialkot Fort", city: "Sialkot", description: "Ancient fort in Sialkot city." },
  { name: "Sialkot Clock Tower", city: "Sialkot", description: "Historic tower in Sialkot." },
  { name: "Pasrur Old Mosque", city: "Sialkot", description: "Historic mosque in Pasrur." },
  { name: "Daska Shrine", city: "Sialkot", description: "Sufi shrine in Daska." },
  // NAROWAL
  { name: "Kartarpur Sahib", city: "Narowal", description: "Gurdwara Darbar Sahib, Sikh holy site." },
  { name: "Shakargarh Fort", city: "Narowal", description: "Historic fort in Shakargarh." },
  { name: "Zafarwal Old Temple", city: "Narowal", description: "Historic temple in Zafarwal." },
  // HAFIZABAD
  { name: "Hafizabad Fort", city: "Hafizabad", description: "Historic fort in Hafizabad." },
  { name: "Pindi Bhattian Shrine", city: "Hafizabad", description: "Sufi shrine in Pindi Bhattian." },
  // MANDI BAHAUDDIN
  { name: "Mandi Bahauddin Gurudwara", city: "Mandi Bahauddin", description: "Historic Sikh heritage site." },
  { name: "Phalia Old City", city: "Mandi Bahauddin", description: "Historic old city of Phalia." },
  { name: "Malakwal Shrine", city: "Mandi Bahauddin", description: "Sufi shrine in Malakwal." },
  // RAWALPINDI
  { name: "Rawalpindi Museum", city: "Rawalpindi", description: "Museum showcasing Gandhara and local history." },
  { name: "Taxila Museum", city: "Rawalpindi", description: "UNESCO site, ancient Gandhara civilization." },
  { name: "Dharmarajika Stupa Taxila", city: "Rawalpindi", description: "Ancient Buddhist stupa in Taxila." },
  { name: "Ayub National Park", city: "Rawalpindi", description: "Large national park near Rawalpindi." },
  { name: "Kahuta Old Fort", city: "Rawalpindi", description: "Historic fort in Kahuta." },
  { name: "Gujar Khan Shrine", city: "Rawalpindi", description: "Sufi shrine in Gujar Khan." },
  // MURREE
  { name: "Murree Mall Road", city: "Murree", description: "British-era Mall Road in Murree." },
  { name: "Patriata Chairlift", city: "Murree", description: "Famous hill station in Murree." },
  { name: "Pindi Point Murree", city: "Murree", description: "Historic viewpoint in Murree." },
  { name: "Kashmir Point", city: "Murree", description: "Historic point in Murree." },
  // ATTOCK
  { name: "Attock Fort", city: "Attock", description: "Historic fort on Indus River, built by Akbar." },
  { name: "Attock Bridge", city: "Attock", description: "Historic British-era bridge on Indus." },
  { name: "Hassan Abdal Gurdwara Panja Sahib", city: "Attock", description: "Famous Sikh holy site in Hassan Abdal." },
  { name: "Fateh Jang Fort", city: "Attock", description: "Historic fort in Fateh Jang." },
  // CHAKWAL
  { name: "Katas Raj Temples", city: "Chakwal", description: "Ancient Hindu temple complex." },
  { name: "Kallar Kahar Lake", city: "Chakwal", description: "Beautiful saltwater lake." },
  { name: "Chakwal Fort", city: "Chakwal", description: "Historic fort in Chakwal." },
  { name: "Choa Saidan Shah Shrine", city: "Chakwal", description: "Historic shrine in Choa Saidan Shah." },
  // TALAGANG
  { name: "Talagang Fort", city: "Talagang", description: "Historic fort in Talagang." },
  { name: "Lawa Shrine", city: "Talagang", description: "Sufi shrine in Lawa." },
  // JHELUM
  { name: "Rohtas Fort", city: "Jhelum", description: "16th century fortress, UNESCO World Heritage Site." },
  { name: "Khewra Salt Mine", city: "Jhelum", description: "Second largest salt mine in the world." },
  { name: "Tilla Jogian", city: "Jhelum", description: "Ancient Hindu and Sufi heritage hill." },
  { name: "Pind Dadan Khan Shrine", city: "Jhelum", description: "Historic shrine in Pind Dadan Khan." },
  { name: "Dina Old Mosque", city: "Jhelum", description: "Historic mosque in Dina." },
  // SARGODHA
  { name: "Kirana Hills", city: "Sargodha", description: "Historic hills near Sargodha." },
  { name: "Bhera Old City", city: "Sargodha", description: "Historic old city of Bhera." },
  { name: "Shrine of Pir Muhammad Karam Shah", city: "Sargodha", description: "Famous Sufi shrine in Bhera." },
  { name: "Shahpur Old Fort", city: "Sargodha", description: "Historic fort in Shahpur." },
  // KHUSHAB
  { name: "Khushab Fort", city: "Khushab", description: "Historic fort in Khushab." },
  { name: "Soon Valley - Uchhali Lake", city: "Khushab", description: "Beautiful valley and lake in Soon Valley." },
  { name: "Naushera Soon Valley", city: "Khushab", description: "Heritage town in Soon Valley." },
  { name: "Quaidabad Shrine", city: "Khushab", description: "Sufi shrine in Quaidabad." },
  // MIANWALI
  { name: "Kalabagh Fort", city: "Mianwali", description: "Historic fort on Indus River." },
  { name: "Mianwali Museum", city: "Mianwali", description: "Local heritage museum." },
  { name: "Piplan Shrine", city: "Mianwali", description: "Sufi shrine in Piplan." },
  { name: "Isakhel Fort", city: "Mianwali", description: "Historic fort in Isakhel." },
  // BHAKKAR
  { name: "Bhakkar Fort", city: "Bhakkar", description: "Historic fort in Bhakkar." },
  { name: "Darya Khan Fort", city: "Bhakkar", description: "Historic fort in Darya Khan." },
  { name: "Mankera Fort", city: "Bhakkar", description: "Historic fort in Mankera." },
  { name: "Kallurkot Shrine", city: "Bhakkar", description: "Sufi shrine in Kallurkot." },
  // SAHIWAL
  { name: "Harappa Museum", city: "Sahiwal", description: "Ancient Indus Valley Civilization site." },
  { name: "Harappa Ruins", city: "Sahiwal", description: "5000-year-old Indus Valley city ruins." },
  { name: "Chichawatni Forest", city: "Sahiwal", description: "Historic forest in Chichawatni." },
  // OKARA
  { name: "Depalpur Fort", city: "Okara", description: "Historic fort in Depalpur." },
  { name: "Okara Heritage Park", city: "Okara", description: "Heritage park in Okara." },
  { name: "Renala Khurd Shrine", city: "Okara", description: "Sufi shrine in Renala Khurd." },
  // PAKPATTAN
  { name: "Shrine of Baba Farid", city: "Pakpattan", description: "Famous Sufi shrine of Baba Fariduddin Ganjshakar." },
  { name: "Pakpattan Old City", city: "Pakpattan", description: "Historic old city around Baba Farid shrine." },
  { name: "Arifwala Gate Pakpattan", city: "Pakpattan", description: "Historic gate in Pakpattan." },
  // DERA GHAZI KHAN
  { name: "Fort Munro", city: "Dera Ghazi Khan", description: "Hill station in Dera Ghazi Khan." },
  { name: "Tomb of Sakhi Sarwar", city: "Dera Ghazi Khan", description: "Famous Sufi shrine of Sakhi Sarwar." },
  { name: "Ghazi Ghat Bridge", city: "Dera Ghazi Khan", description: "Historic bridge on Indus River." },
  { name: "DG Khan Old Fort", city: "Dera Ghazi Khan", description: "Historic fort in Dera Ghazi Khan." },
  // RAJANPUR
  { name: "Rajanpur Fort", city: "Rajanpur", description: "Historic fort in Rajanpur." },
  { name: "Jampur Shrine", city: "Rajanpur", description: "Sufi shrine in Jampur." },
  { name: "Fazilpur Old Mosque", city: "Rajanpur", description: "Historic mosque in Fazilpur." },
  // LAYYAH
  { name: "Layyah Fort", city: "Layyah", description: "Historic fort in Layyah." },
  { name: "Karor Lal Esan Shrine", city: "Layyah", description: "Sufi shrine in Karor Lal Esan." },
  { name: "Choubara Fort", city: "Layyah", description: "Historic fort in Choubara." },
  // MUZAFFARGARH
  { name: "Muzaffargarh Fort", city: "Muzaffargarh", description: "Historic fort in Muzaffargarh." },
  { name: "Alipur Shrine", city: "Muzaffargarh", description: "Sufi shrine in Alipur." },
  { name: "Jatoi Old Mosque", city: "Muzaffargarh", description: "Historic mosque in Jatoi." },
  // TAUNSA
  { name: "Taunsa Barrage", city: "Taunsa", description: "Historic barrage on Indus River." },
  { name: "Taunsa Old Fort", city: "Taunsa", description: "Historic fort in Taunsa." },
  // KOT ADDU
  { name: "Kot Addu Fort", city: "Kot Addu", description: "Historic fort in Kot Addu." },
  { name: "Kot Addu Shrine", city: "Kot Addu", description: "Sufi shrine in Kot Addu." },
 // LAYYAH
{ name: "Layyah Fort", city: "Layyah", description: "Sheher ke center mein purana qila" },
{ name: "Thal Desert", city: "Layyah", description: "Layyah ki mashhoor ret wali jagah" },
{ name: "Thal Canal", city: "Layyah", description: "Sheher ke paas nehar aur picnic spot" },
{ name: "Jinnah Park Layyah", city: "Layyah", description: "Family ke liye park" },
{ name: "Chowk Azam", city: "Layyah", description: "Mashhoor bazaar aur ilaqa" },
{ name: "Jaman Shah", city: "Layyah", description: "Layyah ka mashhoor qasba" },
{ name: "Karor Lal Esan", city: "Layyah", description: "Tehsil, purani tarihi jagah" },
{ name: "Fatehpur Dargah", city: "Layyah", description: "Ziyarat ke liye mashhoor jagah" },
{ name: "Choubara", city: "Layyah", description: "Tehsil, Thal ke qareeb" },
{ name: "Layyah Museum / Old Haveli", city: "Layyah", description: "Purani haveliyan" },
];
async function seed() {
  await mongoose.connect(process.env.MONGO_URI);
  const db = mongoose.connection.db;
  await db.collection("places").deleteMany({});
  await db.collection("places").insertMany(places);
  console.log("English Data Saved: " + places.length + " Places from all Punjab cities!");
  process.exit(0);
}
seed();