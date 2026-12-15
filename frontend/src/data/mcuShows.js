import extra from "./mcuShowsExtra";

// MCU Disney+ shows and specials, shown on the Timeline page alongside movies.
const show = (id, title, release_date, overview, extra = {}) => ({
  _id: `show-${id}`,
  type: "show",
  title,
  release_date,
  overview,
  platform: "Disney+",
  ...extra,
});

const baseShows = [
  show("wandavision", "WandaVision", "2021-01-15", "Wanda Maximoff and Vision live an idyllic suburban life, but things are not what they seem as reality bends through decades of sitcoms.", { poster_path: "https://image.tmdb.org/t/p/w500/glKDfE6btIRcVB5zrjspRIs4r52.jpg", seasons: "1 season", creator: "Jac Schaeffer", vote_average: 7.9 }),
  show("falcon-tws", "The Falcon and the Winter Soldier", "2021-03-19", "Sam Wilson and Bucky Barnes team up to face the Flag Smashers and decide the legacy of Captain America.", { poster_path: "https://image.tmdb.org/t/p/w500/6kbAMLteGO8yyewYau6bJ683sw7.jpg", seasons: "1 season", creator: "Malcolm Spellman", vote_average: 7.2 }),
  show("loki", "Loki", "2021-06-09", "After stealing the Tesseract, Loki is pulled into the Time Variance Authority and uncovers the multiverse.", { poster_path: "https://image.tmdb.org/t/p/w500/kEl2t3OhXc3Zb9FBh1AuYzRTgZp.jpg", seasons: "2 seasons", creator: "Michael Waldron", vote_average: 8.2 }),
  show("what-if", "What If...?", "2021-08-11", "Animated anthology reimagining pivotal MCU moments, guided by the Watcher.", { poster_path: "https://image.tmdb.org/t/p/w500/k9W9SXHjQCUkn9FEsCstrEPkBuM.jpg", seasons: "3 seasons", creator: "A.C. Bradley", vote_average: 7.4 }),
  show("hawkeye", "Hawkeye", "2021-11-24", "Clint Barton teams up with Kate Bishop over Christmas as his past as Ronin catches up with him.", { poster_path: "https://image.tmdb.org/t/p/w500/ct5pNE5dDHryHLDnxyZPYcqO1sz.jpg", seasons: "1 season", creator: "Jonathan Igla", vote_average: 7.5 }),
  show("moon-knight", "Moon Knight", "2022-03-30", "Steven Grant, a mild-mannered gift shop employee, discovers he shares his body with mercenary Marc Spector and the Egyptian god Khonshu.", { poster_path: "https://image.tmdb.org/t/p/w500/x6FsYvt33846IQnDSFxla9j0RX8.jpg", seasons: "1 season", creator: "Jeremy Slater", vote_average: 7.3 }),
  show("ms-marvel", "Ms. Marvel", "2022-06-08", "Teen Kamala Khan gains cosmic powers and steps into the world of Super Heroes.", { poster_path: "https://image.tmdb.org/t/p/w500/3HWWh92kZbD7odwJX7nKmXNZsYo.jpg", seasons: "1 season", creator: "Bisha K. Ali", vote_average: 6.5 }),
  show("she-hulk", "She-Hulk: Attorney at Law", "2022-08-18", "Jennifer Walters navigates life as a single lawyer who is also a green, 6-foot-7 superpowered hulk.", { poster_path: "https://image.tmdb.org/t/p/w500/5xz2orV8f0usyrfGNshcoXHmiaV.jpg", seasons: "1 season", creator: "Jessica Gao", vote_average: 5.7 }),
  show("werewolf", "Werewolf by Night", "2022-10-07", "A secret cabal of monster hunters gathers at a mysterious estate and competes for a powerful relic.", { poster_path: "https://image.tmdb.org/t/p/w500/mvIvNKRIJPPS7WSFarFhOAGIVnU.jpg", seasons: "Special", creator: "Michael Giacchino", vote_average: 7.0 }),
  show("holiday", "The Guardians of the Galaxy Holiday Special", "2022-11-25", "The Guardians set out to find the perfect Christmas gift for Quill.", { poster_path: "https://image.tmdb.org/t/p/w500/8dqXyslZ2hv49Oiob9UjlGSHSTR.jpg", seasons: "Special", creator: "James Gunn", vote_average: 6.9 }),
  show("secret-invasion", "Secret Invasion", "2023-06-21", "Nick Fury and Talos face a faction of rebel Skrulls who have infiltrated Earth.", { poster_path: "https://image.tmdb.org/t/p/w500/3rINdUPSy9AklJg74jWHOyUXuZd.jpg", seasons: "1 season", creator: "Kyle Bradstreet", vote_average: 5.2 }),
  show("echo", "Echo", "2024-01-09", "Maya Lopez confronts her past and reconnects with her Native American roots.", { poster_path: "https://image.tmdb.org/t/p/w500/vFyJH630cF68LohVYjQW49074Sy.jpg", seasons: "1 season", creator: "Marion Dayre", vote_average: 6.2 }),
  show("xmen97", "X-Men '97", "2024-03-20", "The X-Men return in a revival of the 90s animated series as Professor X's dream faces its greatest test.", { poster_path: "https://image.tmdb.org/t/p/w500/2HKBc5UiFw8JrruHq8S1Y7TnlW0.jpg", seasons: "1 season", creator: "Beau DeMayo", vote_average: 8.4 }),
  show("agatha", "Agatha All Along", "2024-09-18", "Agatha Harkness regains her powers and walks the legendary Witches' Road.", { poster_path: "https://image.tmdb.org/t/p/w500/mGsxKwXUjojitRv2E9qMTbxbBRd.jpg", seasons: "1 season", creator: "Jac Schaeffer", vote_average: 7.4 }),
  show("spidey", "Your Friendly Neighborhood Spider-Man", "2025-01-29", "A young Peter Parker is mentored by Norman Osborn in this animated take on Spider-Man.", { poster_path: "https://image.tmdb.org/t/p/w500/kjcsNeqF52YUQ2rUBGLMHwLkxvR.jpg", seasons: "1 season", creator: "Jeff Trammell", vote_average: 7.5 }),
  show("daredevil", "Daredevil: Born Again", "2025-03-04", "Matt Murdock and Wilson Fisk clash again as Fisk runs for mayor of New York City.", { poster_path: "https://image.tmdb.org/t/p/w500/xDUoAsU8lQHOOoRkFiBuarmACDN.jpg", seasons: "2 seasons", creator: "Dario Scardapane", vote_average: 8.0 }),
  show("ironheart", "Ironheart", "2025-06-24", "Riri Williams returns to Chicago and pits her genius against magic.", { poster_path: "https://image.tmdb.org/t/p/w500/dOh6MJpdlQhYpLBhzhNQeYGKTZ5.jpg", seasons: "1 season", creator: "Chinaka Hodge", vote_average: 6.0 }),
  show("eyes-wakanda", "Eyes of Wakanda", "2025-08-01", "Animated series following the Hatut Zeraze, Wakanda's elite spies, through history.", { poster_path: "https://image.tmdb.org/t/p/w500/yuOfb1MgnaGPa4guzV0n1IFYVGN.jpg", seasons: "1 season", creator: "Todd Harris", vote_average: 6.5 }),
  show("zombies", "Marvel Zombies", "2025-09-24", "A band of survivors fights through a zombie outbreak that has overrun the Marvel universe.", { poster_path: "https://image.tmdb.org/t/p/w500/mwKj9ERGFXsWot0nXgQ5yMQf9I7.jpg", seasons: "1 season", creator: "Bryan Andrews", vote_average: 6.8 }),
  show("wonder-man", "Wonder Man", "2026-01-27", "Simon Williams, a struggling actor with ionic powers, auditions for a superhero role in Hollywood.", { poster_path: "https://image.tmdb.org/t/p/w500/2XSHwBHIvIDPpbcH4ntQIItlThG.jpg", seasons: "1 season", creator: "Andrew Guest", vote_average: "TBA" }),
];

const mcuShows = baseShows.map((item) => {
  const key = item._id.replace("show-", "");
  const more = extra[key] || {};
  return {
    ...item,
    ...more,
    director: item.creator,
    vote_average: more.vote_average || item.vote_average,
    runtime: more.runtime || undefined,
    cast: more.cast || [],
    genres: more.genres || [],
  };
});

export default mcuShows;
