require('dotenv').config();
const axios = require('axios');
const mongoose = require('mongoose');

async function scrapeEnglish() {
  try {
    console.log("Scraping English Places...");
    let allTitles = [];
    let cmcontinue = null;

    // Get English titles from Wikipedia Category
    for (let i = 0; i < 5; i++) {
      let url = "https://en.wikipedia.org/w/api.php?action=query&list=categorymembers&cmtitle=Category:Tourist_attractions_in_Punjab,_Pakistan&cmlimit=500&format=json&origin=*";
      if (cmcontinue) url += "&cmcontinue=" + cmcontinue;
      const res = await axios.get(url, { headers: { 'User-Agent': 'PunjabHeritageProject/1.0' } });
      const members = res.data.query.categorymembers;
      members.forEach(m => allTitles.push(m.title));
      cmcontinue = res.data.continue ? res.data.continue.cmcontinue : null;
      if (!cmcontinue) break;
    }

    console.log("Found Titles: " + allTitles.length);

    // Get English description for each title
    let places = [];
    for (let title of allTitles.slice(0, 100)) {
      try {
        const sumUrl = "https://en.wikipedia.org/api/rest_v1/page/summary/" + encodeURIComponent(title);
        const s = await axios.get(sumUrl, { headers: { 'User-Agent': 'PunjabHeritageProject/1.0' } });
        places.push({
          name: title,
          city: "Punjab",
          description: s.data.extract || "Historic heritage site in Punjab, Pakistan",
          image: s.data.thumbnail ? s.data.thumbnail.source : "",
          link: s.data.content_urls ? s.data.content_urls.html : "",
          source: "Wikipedia English"
        });
      } catch (e) {}
    }

    console.log("Found Places: " + places.length);
    await mongoose.connect(process.env.MONGO_URI);
    const db = mongoose.connection.db;
    await db.collection("places").deleteMany({});
    await db.collection("places").insertMany(places);
    console.log("English Data Saved to Atlas!");
    process.exit(0);
  } catch (err) {
    console.log("Error:", err.message);
    process.exit(1);
  }
}
scrapeEnglish();