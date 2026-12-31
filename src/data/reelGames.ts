export type ReelCategory =
  | "TFI Movie Quiz"
  | "Telugu Music"
  | "Physical / Dance"
  | "Sports / Draft"
  | "Nostalgia"
  | "Batch Template"
  | "Editing Ref";

export type ReelLanguage =
  | "Telugu"
  | "Tamil"
  | "Hindi"
  | "English"
  | "Visual";

export interface QAItem {
  id: string;
  question: string;
  answer: string;
  clue?: string;
  mediaUrl?: string;
  mediaLabel?: string;
  cost?: number;
  group?: string;
}

export interface ReelGame {
  id: string;
  order: number;
  code: string;
  url: string;
  previewImage?: string;
  language: ReelLanguage;
  creator: string;
  durationSec: number;
  likes: number;
  comments: number;
  title: string;
  teluguTag: string;
  category: ReelCategory;
  isGame: boolean;
  players: string;
  difficulty: "Easy" | "Medium" | "Hard";
  bestFor: string;
  summary: string;
  howToPlay: string[];
  scoringRule: string;
  propsNeeded: string[];
  editingTips: string[];
  twistIdea: string;
  qaBank: QAItem[];
}

export interface BatchScene {
  id: string;
  timeRange: string;
  title: string;
  visualAction: string;
  audioCue: string;
  props: string;
  inspirationRef: string;
}

export const INITIAL_REEL_GAMES: ReelGame[] = [
  {
    id: "01_DhDCz3fSUjT",
    order: 1,
    code: "DhDCz3fSUjT",
    url: "https://www.instagram.com/p/DhDCz3fSUjT/",
    previewImage: "/reels/DhDCz3fSUjT.jpg",
    language: "Tamil",
    creator: "Karuppu Challenges",
    durationSec: 118,
    likes: 91640,
    comments: 738,
    title: "Dance Hook-Step Relay + Twist",
    teluguTag: "డాన్స్ స్టెప్ రిలే ఛాలెంజ్",
    category: "Physical / Dance",
    isGame: true,
    players: "4–8 Friends",
    difficulty: "Easy",
    bestFor: "Terrace / Batch evening hangout",
    summary:
      "Line up the squad! Player 1 watches a song clip and performs the hook step for Player 2. Each person passes the step down the line—ending with a hilarious reveal and bloopers!",
    howToPlay: [
      "Stand everyone in a single line on a terrace or open hall facing away from the previous dancer.",
      "Play a famous Telugu hook-step song ONLY for Player 1 for 5–7 seconds.",
      "Player 1 taps Player 2 and performs their version once (no speaking!).",
      "Pass it down to the last person; compare the final step with the original song side-by-side.",
      "Save 5–8 seconds of bloopers/laughs for the very end—triggers rewatches!",
    ],
    scoringRule: "Best match wins; worst misinterpretation does a funny punishment hook step.",
    propsNeeded: [
      "Bluetooth speaker",
      "Phone with Telugu hook-step playlist",
      "Earphones (optional for secret song)",
      "Tripod / wide-angle camera stand",
      "Open terrace or living room floor",
    ],
    editingTips: [
      "Keep the twist/reveal clip in the corner (picture-in-picture) for the final dancer.",
      "Cut dead silence between taps so pacing stays snappy.",
      "Add 'Wait for the twist & bloopers 😂' hook text for the first 2.5 seconds.",
    ],
    twistIdea:
      "Do a sudden switch from a super mass step (Naatu Naatu) to a slow classical/comedy step on the middle person.",
    qaBank: [
      { id: "r1-q1", question: "Round 1 — High Energy Mass Hook Step", answer: "Naatu Naatu (RRR)", clue: "Shoulder lock & criss-cross footwork" },
      { id: "r1-q2", question: "Round 2 — Stylish Walk & Step", answer: "Butta Bomma (Ala Vaikunthapurramuloo)", clue: "Slide + hand wave sway" },
      { id: "r1-q3", question: "Round 3 — Swag Signature Step", answer: "Srivalli (Pushpa)", clue: "Slipper drop & shoulder droop" },
      { id: "r1-q4", question: "Round 4 — Retro Mass Beat", answer: "Oo Antava (Pushpa) / Saami Saami", clue: "Hip bounce + hand gesture" },
      { id: "r1-q5", question: "Round 5 — Comedy Twist Step", answer: "Paisa Vasool / Kurchi Madathapetti (Guntur Kaaram)", clue: "Chair-fold energetic twist" },
    ],
  },
  {
    id: "02_DhIc82vh78G",
    order: 2,
    code: "DhIc82vh78G",
    url: "https://www.instagram.com/p/DhIc82vh78G/",
    previewImage: "/reels/DhIc82vh78G.jpg",
    language: "Telugu",
    creator: "bhaskarandfamily",
    durationSec: 172,
    likes: 33152,
    comments: 762,
    title: "Guess the Brand from Old TV Ads",
    teluguTag: "పాత యాడ్స్ బజర్ గేమ్",
    category: "Nostalgia",
    isGame: true,
    players: "2 Players (or 2 Teams)",
    difficulty: "Medium",
    bestFor: "Couples, siblings, or 90s/2000s batch kids",
    summary:
      "A single frame from an iconic old Indian/Telugu TV commercial pops up with the logo hidden. Players race to hit the desk bell and name the brand first!",
    howToPlay: [
      "Sit 2 players side by side behind a table with a service bell in the center.",
      "Flash one screenshot from a nostalgic TV ad (hide the brand name/logo).",
      "First player to hit the bell answers immediately.",
      "Show the green flash + '+1' score graphic on correct answers.",
      "First player to 7 points wins!",
    ],
    scoringRule: "+1 for correct brand name. First to 7 wins. Wrong answer passes the steal to the opponent.",
    propsNeeded: [
      "Desk service bell (buzzer)",
      "Table & 2 chairs",
      "8–10 masked old TV ad screenshots (PNGs)",
      "Phone + tripod",
      "Scoreboard overlay template (0/7)",
    ],
    editingTips: [
      "Use a bright green flash frame + ding SFX for every correct answer.",
      "Pin a comment asking 'How many did you guess? Score below!' for high engagement.",
    ],
    twistIdea:
      "Replace ads with classic Telugu TV serial title cards or iconic Telugu movie ad placements/brands.",
    qaBank: [
      { id: "r2-q1", question: "Pink splash poured into a glass — nostalgic summer drink", answer: "Rooh Afza / Rasna", clue: "'I Love You Rasna!' iconic 90s kids ad", group: "Drinks", mediaLabel: "Watch Ad", mediaUrl: "https://www.youtube.com/results?search_query=old+rasna+ad+i+love+you+rasna+india" },
      { id: "r2-q2", question: "Three women comparing saree brightness in a street", answer: "Rin (Chamak)", clue: "'Bhala uski kameez meri kameez se safed kaise!'", group: "Home Care", mediaLabel: "Watch Ad", mediaUrl: "https://www.youtube.com/results?search_query=old+tide+rin+safed+kameez+ad+india" },
      { id: "r2-q3", question: "Man daydreams about a bulb turning on in his head", answer: "Mentos", clue: "'Dimag ki batti jala de!'", group: "Candy", mediaLabel: "Watch Ad", mediaUrl: "https://www.youtube.com/results?search_query=mentos+dimag+ki+batti+jala+de+old+ad" },
      { id: "r2-q4", question: "Cute white egg-headed characters playing cricket", answer: "Vodafone Zoozoo", clue: "Legendary IPL commercial break icons", group: "Telecom", mediaLabel: "Watch Ad", mediaUrl: "https://www.youtube.com/results?search_query=vodafone+zoozoo+classic+ipl+ads" },
      { id: "r2-q5", question: "Girl dances onto a cricket field with chocolate", answer: "Cadbury Dairy Milk", clue: "'Kuch Meetha Ho Jaye' classic stadium run", group: "Chocolate", mediaLabel: "Watch Ad", mediaUrl: "https://www.youtube.com/results?search_query=cadbury+dairy+milk+cricket+stadium+girl+dance+old+ad" },
      { id: "r2-q6", question: "Two friends asking 'Suresh & Ramesh' at a bus stop", answer: "Cadbury 5 Star", clue: "Hilarious forgetful duo classic ad", group: "Chocolate", mediaLabel: "Watch Ad", mediaUrl: "https://www.youtube.com/results?search_query=cadbury+5+star+ramesh+suresh+old+ad" },
      { id: "r2-q7", question: "Sparkling white smile in a palace lighting up chandeliers", answer: "Happydent White", clue: "One of the greatest Indian ads ever made", group: "Gum", mediaLabel: "Watch Ad", mediaUrl: "https://www.youtube.com/results?search_query=happydent+white+palace+classic+indian+ad" },
      { id: "r2-q8", question: "Nostalgic family gold & silk saree Telugu festive TVC", answer: "Lalithaa Jewellery / CMR / KLM", clue: "Played on repeat during every Sankranthi & Diwali", group: "Telugu Classic", mediaLabel: "Watch Ad", mediaUrl: "https://www.youtube.com/results?search_query=old+telugu+jewellery+tv+commercial+lalithaa+cmr" },
      { id: "r2-q9", question: "Little kid drinking mango juice & smiling 'Aam Sutram'", answer: "Slice / Maaza / Frooti", clue: "'Mango Frooti Fresh & Juicy!'", group: "Drinks", mediaLabel: "Watch Ad", mediaUrl: "https://www.youtube.com/results?search_query=old+frooti+mango+ad+india" },
      { id: "r2-q10", question: "Boy washing uniform dirt after playing in mud", answer: "Surf Excel", clue: "'Daag Achhe Hain!'", group: "Home Care", mediaLabel: "Watch Ad", mediaUrl: "https://www.youtube.com/results?search_query=surf+excel+daag+achhe+hain+classic+ad" },
    ],
  },
  {
    id: "03_DfhSDwwBCBf",
    order: 3,
    code: "DfhSDwwBCBf",
    url: "https://www.instagram.com/p/DfhSDwwBCBf/",
    previewImage: "/reels/DfhSDwwBCBf.jpg",
    language: "English",
    creator: "Funtastic",
    durationSec: 133,
    likes: 41454,
    comments: 91,
    title: "Secret Movie 20 Questions",
    teluguTag: "సీక్రెట్ తెలుగు సినిమా గెస్",
    category: "TFI Movie Quiz",
    isGame: true,
    players: "2 Players (Duo Duel)",
    difficulty: "Medium",
    bestFor: "Zero-prop quick indoor shoot",
    summary:
      "Each player secretly picks a famous Telugu movie. Taking turns, ask sharp Yes/No or clue questions to guess the opponent's movie before you run out of questions!",
    howToPlay: [
      "Both players secretly write a famous Telugu movie name in their phone Notes (show only to camera!).",
      "Allow 10 questions (or 15) each to guess the other person's movie.",
      "Only Yes/No answers allowed (e.g., 'Is it released after 2015?', 'Does the hero have a beard?').",
      "Whoever guesses with fewer questions remaining wins!",
    ],
    scoringRule: "First to guess the exact movie wins. Tie-breaker: 5-question sudden death.",
    propsNeeded: [
      "Zero physical props!",
      "2 phones (Notes app to lock secret movie)",
      "Table & microphone",
      "B&W / meme reaction sound effects for editing",
    ],
    editingTips: [
      "Flash the secret movie name on screen briefly at the start so viewers play along!",
      "Add math-formula overlay + B&W zoom when someone is overthinking a clue.",
    ],
    twistIdea:
      "Play 'Famous Telugu Heroines / Villains Only' edition or force one lie inside the 10 questions!",
    qaBank: [
      { id: "r3-q1", question: "Secret Movie Pick #1 (Mass Action)", answer: "Baahubali 2: The Conclusion", clue: "Period drama, dual role, 'Why did Kattappa kill...?'" },
      { id: "r3-q2", question: "Secret Movie Pick #2 (Classic Comedy)", answer: "Athadu", clue: "Mahesh Babu, assassin hides in a village family" },
      { id: "r3-q3", question: "Secret Movie Pick #3 (Blockbuster Drama)", answer: "Arjun Reddy", clue: "Medical college, anger issues, iconic dog scene" },
      { id: "r3-q4", question: "Secret Movie Pick #4 (Sci-Fi Epic)", answer: "Kalki 2898 AD", clue: "Future dystopia, Mahabharata connection, Prabhas" },
      { id: "r3-q5", question: "Secret Movie Pick #5 (Feel-Good Hit)", answer: "Bommarillu", clue: "Overprotective dad, Siddharth & Genelia" },
      { id: "r3-q6", question: "Secret Movie Pick #6 (Rural Classic)", answer: "Rangasthalam", clue: "Chitti Babu, hearing impairment, 1980s village" },
    ],
  },
  {
    id: "04_Da5aITCiY2G",
    order: 4,
    code: "Da5aITCiY2G",
    url: "https://www.instagram.com/p/Da5aITCiY2G/",
    previewImage: "/reels/Da5aITCiY2G.jpg",
    language: "Visual",
    creator: "Flash&Titan",
    durationSec: 42,
    likes: 27476,
    comments: 37,
    title: "Black / Gold / White Balloon Jump",
    teluguTag: "కలర్ బెలూన్ జంప్ గేమ్",
    category: "Physical / Dance",
    isGame: true,
    players: "3–6 Friends",
    difficulty: "Easy",
    bestFor: "High-energy short viral reel (30–45s)",
    summary:
      "Three colored balloons sit at the end of taped floor lanes. The caller yells 'BLACK!', 'GOLD!', or 'WHITE!' rapidly—players must leap into that lane instantly. Last/wrong jumper is out!",
    howToPlay: [
      "Tape 3 parallel lanes on the living room floor (or draw with chalk outdoors).",
      "Place 3 different colored balloons at the front (e.g., Black, Gold, White).",
      "Line up players behind the starting mark.",
      "Caller shouts colors rapidly, increasing speed and repeating colors to trick players.",
      "Any wrong jump or collision gets eliminated—record the wildest fail jump!",
    ],
    scoringRule: "Last person standing without a wrong jump wins.",
    propsNeeded: [
      "3 balloons (Black, Gold, White — or any 3 bright colors)",
      "Red masking tape / insulation tape for floor lanes",
      "Smooth non-slip indoor floor or flat courtyard",
      "Tripod placed wide directly in front of the lanes",
    ],
    editingTips: [
      "Insert a funny meme freeze-frame (like the Spider-Man leap or Brahmanandam reaction) on the craziest jump!",
      "Pop bold uppercase color words ('BLACK', 'GOLD', 'WHITE') right when called.",
    ],
    twistIdea:
      "Use Telugu movie names instead of colors! (e.g., Left = Pushpa, Center = Baahubali, Right = RRR) or Reverse Rule (jump anywhere EXCEPT the called color).",
    qaBank: [
      { id: "r4-q1", question: "Speed Call Sequence 1 (Warmup)", answer: "WHITE → BLACK → GOLD → GOLD → WHITE", clue: "Steady 2-second pace" },
      { id: "r4-q2", question: "Speed Call Sequence 2 (Trick Double)", answer: "BLACK → BLACK → WHITE → GOLD → BLACK", clue: "Say BLACK twice fast to cause collisions" },
      { id: "r4-q3", question: "Speed Call Sequence 3 (Telugu Hero Mode)", answer: "PRABHAS (Left) → NTR (Mid) → AA (Right)", clue: "Call famous dialogues instead of names!" },
      { id: "r4-q4", question: "Round 4 (Reverse Brain Twist)", answer: "Jump to any lane EXCEPT the color called", clue: "Guaranteed chaos & laughs" },
    ],
  },
  {
    id: "05_DhNTbRlphxs",
    order: 5,
    code: "DhNTbRlphxs",
    url: "https://www.instagram.com/p/DhNTbRlphxs/",
    previewImage: "/reels/DhNTbRlphxs.jpg",
    language: "English",
    creator: "Akshay (cric_ceo)",
    durationSec: 166,
    likes: 150121,
    comments: 1247,
    title: "All-Time Playing XI Snake Draft",
    teluguTag: "క్రికెట్ / TFI డ్రాఫ్ట్ గేమ్",
    category: "Sports / Draft",
    isGame: true,
    players: "2 Players",
    difficulty: "Medium",
    bestFor: "Debate & massive comment-section engagement",
    summary:
      "Two friends take turns drafting players from a shared pool of 22 portraits to build the ultimate All-Time T20 India XI (or adapt it to a TFI Dream Movie Cast Draft!).",
    howToPlay: [
      "Prepare a pool of 22–24 player (or TFI actor) cutouts.",
      "Toss a coin for Pick #1. Draft alternately (Snake style: A-B-B-A).",
      "Once a player is picked, the other player CANNOT take them.",
      "Fill all 11 slots (or 5 movie roles: Hero, Heroine, Villain, Comedian, Director).",
      "Ask viewers in the caption: 'Team A or Team B? Comment below!'",
    ],
    scoringRule: "No winner inside the room—comments vote for the stronger XI!",
    propsNeeded: [
      "Table microphone",
      "Pool of 22 PNG portrait cutouts (CapCut/Canva)",
      "2-column draft grid graphic template",
      "Phone/tablet for tracking picked players",
    ],
    editingTips: [
      "Animate each portrait flying from the pool into the player's squad box.",
      "Keep subtitles big & bold at the bottom center.",
    ],
    twistIdea:
      "Run a **TFI Dream Blockbuster Draft**: pick Hero, Heroine, Villain, Comedian, Music Director, Director — who builds the ₹1000 Cr movie?",
    qaBank: [
      { id: "r5-q1", question: "Rohit Sharma", answer: "Opener · All-Time Captain", clue: "Explosive powerplay & 2× ICC trophies", group: "Openers" },
      { id: "r5-q2", question: "Virat Kohli", answer: "Opener / #3 · Chase Master", clue: "King of T20 World Cups", group: "Openers" },
      { id: "r5-q3", question: "Abhishek Sharma", answer: "Opener · Latest 2025/26 Fire", clue: "Ultra-aggressive left-hand powerplay hitter", group: "Openers" },
      { id: "r5-q4", question: "Yashasvi Jaiswal", answer: "Opener · Young Gun", clue: "Fearless left-hand stroke maker", group: "Openers" },
      { id: "r5-q5", question: "Gautam Gambhir", answer: "Opener · 2007 Final Hero", clue: "Clutch big-match opener", group: "Openers" },
      { id: "r5-q6", question: "Suryakumar Yadav (SKY)", answer: "Middle Order · Mr. 360", clue: "Latest T20I Captain & scoop specialist", group: "Middle Order" },
      { id: "r5-q7", question: "Tilak Varma", answer: "Middle Order · Latest Star", clue: "Rising Telugu/Mumbai southpaw sensation", group: "Middle Order" },
      { id: "r5-q8", question: "KL Rahul", answer: "WK / Top Order", clue: "Classy stroke play across formats", group: "Middle Order" },
      { id: "r5-q9", question: "Suresh Raina", answer: "Middle Order · Mr. IPL", clue: "First Indian T20I centurion", group: "Middle Order" },
      { id: "r5-q10", question: "MS Dhoni (WK/C)", answer: "Wicketkeeper / Finisher", clue: "Calmest closer & 2007 WT20 winner", group: "WK / Finishers" },
      { id: "r5-q11", question: "Rishabh Pant (WK)", answer: "Wicketkeeper / X-Factor", clue: "Unorthodox left-hand match-winner", group: "WK / Finishers" },
      { id: "r5-q12", question: "Sanju Samson (WK)", answer: "Wicketkeeper / Opener", clue: "Clean six-hitter in latest T20I squad", group: "WK / Finishers" },
      { id: "r5-q13", question: "Hardik Pandya", answer: "All-Rounder · Clutch Pace", clue: "Finisher + crucial death-over wickets", group: "All-Rounders" },
      { id: "r5-q14", question: "Yuvraj Singh", answer: "All-Rounder · 6 Sixes Icon", clue: "2007 World T20 superstar", group: "All-Rounders" },
      { id: "r5-q15", question: "Ravindra Jadeja", answer: "All-Rounder · Gun Fielder", clue: "Quick overs + electric fielding", group: "All-Rounders" },
      { id: "r5-q16", question: "Axar Patel", answer: "All-Rounder · Latest Clutch", clue: "Big wickets + promoted batting hero", group: "All-Rounders" },
      { id: "r5-q17", question: "Jasprit Bumrah", answer: "Pace Bowler · #1 Overall Pick", clue: "Unplayable yorkers in every phase", group: "Bowlers" },
      { id: "r5-q18", question: "Arshdeep Singh", answer: "Pace Bowler · Latest Powerplay", clue: "Swing upfront & clutch death bowling", group: "Bowlers" },
      { id: "r5-q19", question: "Bhuvneshwar Kumar", answer: "Pace Bowler · Swing King", clue: "Early breakthroughs specialist", group: "Bowlers" },
      { id: "r5-q20", question: "Varun Chakravarthy", answer: "Spin Bowler · Mystery Form", clue: "Latest T20I wicket-taker", group: "Bowlers" },
      { id: "r5-q21", question: "Kuldeep Yadav", answer: "Spin Bowler · Wrist Spin", clue: "Middle-over strike weapon", group: "Bowlers" },
      { id: "r5-q22", question: "Yuzvendra Chahal", answer: "Spin Bowler · T20 Veteran", clue: "Brave flighted leg-spin traps", group: "Bowlers" },
      { id: "r5-q23", question: "Zaheer Khan", answer: "Pace Bowler · Legend", clue: "Left-arm seam & cutter master", group: "Bowlers" },
      { id: "r5-q24", question: "R Ashwin", answer: "Spin Bowler · Tactical Brain", clue: "Carrom ball & powerplay control", group: "Bowlers" },
    ],
  },
  {
    id: "06_Dfoto6mNdS9",
    order: 6,
    code: "Dfoto6mNdS9",
    url: "https://www.instagram.com/p/Dfoto6mNdS9/",
    previewImage: "/reels/Dfoto6mNdS9.jpg",
    language: "Telugu",
    creator: "Rithvik (slam.book.in)",
    durationSec: 150,
    likes: 9367,
    comments: 91,
    title: "Blurred Poster Movie Guess (Duo)",
    teluguTag: "బ్లర్ పోస్టర్ సినిమా గెస్",
    category: "TFI Movie Quiz",
    isGame: true,
    players: "2–4 Friends",
    difficulty: "Medium",
    bestFor: "Chill couch shoot with TFI fans",
    summary:
      "Two heavily blurred Telugu movie posters hover above your heads. By watching the colors, silhouettes, and trading hints, guess both movies before they fully unblur!",
    howToPlay: [
      "Sit 2 friends on a sofa with blank wall space above their heads (for poster overlays).",
      "In editing, place 2 Telugu movie posters with heavy Gaussian blur.",
      "Players discuss hero hints, comedy tracks, or director clues (or host reveals 1 clue every 10s).",
      "Unblur the poster dramatically as soon as they guess it right (e.g., Maryada Ramanna, Manmadhudu).",
    ],
    scoringRule: "Co-op challenge: guess both movies within 2 minutes, or compete 1v1.",
    propsNeeded: [
      "Sofa + clean wall background behind heads",
      "Phone + tripod",
      "4–6 famous Telugu movie posters (for blurred overlay in CapCut)",
    ],
    editingTips: [
      "Start with 100% blur → drop to 50% blur at 15s → reveal crisp poster on correct guess.",
      "Use recognizable color palettes (yellow/red/blue posters work best!).",
    ],
    twistIdea:
      "Show only the heroine's outfit or a cropped side-character (like Brahmanandam's face) instead of the hero!",
    qaBank: [
      { id: "r6-q1", question: "Blurred Poster #1 (Bicycle & Rayalaseema house)", answer: "Maryada Ramanna", clue: "Sunil + SS Rajamouli + Saloni" },
      { id: "r6-q2", question: "Blurred Poster #2 (Romantic comedy, Paris/corporate vibe)", answer: "Manmadhudu", clue: "Nagarjuna, Sonali Bendre, 'Naaku pelli kaadu!'" },
      { id: "r6-q3", question: "Blurred Poster #3 (Golden sword / waterfall silhouette)", answer: "Baahubali: The Beginning", clue: "Iconic Shiva lifting the Lingam" },
      { id: "r6-q4", question: "Blurred Poster #4 (Two friends on yellow vintage scooter)", answer: "RRR", clue: "Bheem & Raju dosti frame" },
      { id: "r6-q5", question: "Blurred Poster #5 (Red forest shirt / bearded swag)", answer: "Pushpa: The Rise", clue: "Allu Arjun, 'Thaggede Le'" },
      { id: "r6-q6", question: "Blurred Poster #6 (Bright college gate / 3 quirky friends)", answer: "Jathi Ratnalu", clue: "Jogipet Srikanth & squad" },
    ],
  },
  {
    id: "07_Dgz1fhuRCHX",
    order: 7,
    code: "Dgz1fhuRCHX",
    url: "https://www.instagram.com/p/Dgz1fhuRCHX/",
    previewImage: "/reels/Dgz1fhuRCHX.jpg",
    language: "Hindi",
    creator: "Three Brothers",
    durationSec: 122,
    likes: 312374,
    comments: 450,
    title: "Heads-Up Snack Table Guess Challenge",
    teluguTag: "స్నాక్స్ టేబుల్ గెస్ ఛాలెంజ్",
    category: "Sports / Draft",
    isGame: true,
    players: "3–5 Friends",
    difficulty: "Easy",
    bestFor: "Mega viral party reel (highest likes in this batch: 312K!)",
    summary:
      "A phone on a tripod shows a hidden celebrity/cricketer name facing AWAY from the guesser. Friends act/clue behind it—right guess wins a bite from the loaded snack table!",
    howToPlay: [
      "Set up a table full of snacks, burgers, puffs, juices, and soft drinks.",
      "Place a phone on a small tripod displaying a big bold name (facing the clue-givers, NOT the guesser).",
      "Clue-givers have 15 seconds to mimic or give hints (NO saying the name!).",
      "If the guesser nails it, they immediately grab a snack/drink from the table.",
      "Fail or timeout = funny light slap/push/punishment moment for the reel!",
    ],
    scoringRule: "Every right answer = 1 bite/sip from the feast table. Most points gets the biggest item!",
    propsNeeded: [
      "Phone + mini tripod stand (or sticky notes)",
      "Snack spread (samosas, burgers, pani puri, cool drinks, bowls)",
      "Table large enough for 3 friends to stand behind",
      "Big-font name cards (whiteboard app or PPT slides)",
    ],
    editingTips: [
      "Keep the foreground snack table in frame—it stops viewers from scrolling immediately!",
      "Include rapid chaotic moments where friends act dramatically (like Virat's celebration).",
    ],
    twistIdea:
      "Do a **Telugu Cinema Characters Edition** (Relangi Mavayya, Kill Bill Pandey, Appalanaidu, Kattappa, Chitti Babu)!",
    qaBank: [
      { id: "r7-q1", question: "Cricket Name #1", answer: "Ravindra Jadeja (Jaddu)", clue: "Sword-swing bat celebration" },
      { id: "r7-q2", question: "Cricket Name #2", answer: "Mohammed Siraj", clue: "Siuuu celebration + Hyderabadi DSP" },
      { id: "r7-q3", question: "Cricket Name #3", answer: "Virat Kohli", clue: "Aggressive fist pump + King" },
      { id: "r7-q4", question: "Cricket Name #4", answer: "Rajat Patidar / Hardik Pandya", clue: "RCB captain / stylish swagger" },
      { id: "r7-q5", question: "TFI Bonus #1", answer: "Kill Bill Pandey (Race Gurram)", clue: "'Frustration frustration!'" },
      { id: "r7-q6", question: "TFI Bonus #2", answer: "Kattappa (Baahubali)", clue: "Bald warrior with loyal bow" },
      { id: "r7-q7", question: "TFI Bonus #3", answer: "Pushpa Raj (Pushpa)", clue: "Chin-swipe 'Thaggede Le'" },
    ],
  },
  {
    id: "08_DeT_Y1WvH-P",
    order: 8,
    code: "DeT_Y1WvH-P",
    url: "https://www.instagram.com/p/DeT_Y1WvH-P/",
    previewImage: "/reels/DeT_Y1WvH-P.jpg",
    language: "Telugu",
    creator: "PRAKASH",
    durationSec: 112,
    likes: 87783,
    comments: 3587,
    title: "Budget Auction — Most Hyped TFI Movies",
    teluguTag: "బడ్జెట్ వేలం — TFI హైప్ గేమ్",
    category: "TFI Movie Quiz",
    isGame: true,
    players: "2 Players",
    difficulty: "Easy",
    bestFor: "Huge comment wars (3,587 comments on the original!)",
    summary:
      "Both players start with `BUDGET: 40`. Upcoming hyped Telugu movies appear with a point cost—spend wisely to build your ultimate Top 4 hyped watchlist without running out of budget!",
    howToPlay: [
      "Give each player an equal budget of 40 points (track on paper or on-screen).",
      "Reveal hyped upcoming Telugu movie posters one by one, each with a hidden or announced price (e.g., 10–15 pts).",
      "Players choose to BUY or PASS (max 4 movies per side).",
      "Show the final two lists side-by-side and ask viewers: 'Which side is your favourite?'",
    ],
    scoringRule: "Comments decide the winning side! Saves + fan wars push reach massively.",
    propsNeeded: [
      "Small mic between 2 friends",
      "Cafe/desk table (even better with coffee/snacks for natural vibe)",
      "Upcoming TFI movie posters (PNGs)",
      "Live budget counter overlay text",
    ],
    editingTips: [
      "Put both player lists at the TOP of the screen permanently (green vs red column).",
      "Always leave the biggest hyped movie for the final 20 seconds so people watch till the end.",
    ],
    twistIdea:
      "Do a **Classic Telugu Movies Edition**: '₹40 Budget to watch ONLY 4 movies for the rest of your life!'",
    qaBank: [
      { id: "r8-q1", question: "Spirit", answer: "Prabhas × Sandeep Reddy Vanga", clue: "Cop action drama · Ultra-high hype", cost: 14, group: "Tier 1 Mega" },
      { id: "r8-q2", question: "SSMB29 / Varanasi", answer: "Mahesh Babu × SS Rajamouli", clue: "Globetrotting adventure epic", cost: 15, group: "Tier 1 Mega" },
      { id: "r8-q3", question: "Dragon", answer: "Jr. NTR × Prashanth Neel", clue: "Dark mass action spectacle", cost: 12, group: "Tier 1 Mega" },
      { id: "r8-q4", question: "Kalki 2898 AD: Part 2", answer: "Prabhas × Nag Ashwin", clue: "Mahabharata sci-fi sequel", cost: 13, group: "Tier 1 Mega" },
      { id: "r8-q5", question: "Salaar 2: Shouryaanga Parvam", answer: "Prabhas × Prashanth Neel", clue: "Khansaar war finale", cost: 12, group: "Tier 1 Mega" },
      { id: "r8-q6", question: "Pushpa 3: The Rampage", answer: "Allu Arjun × Sukumar", clue: "Pan-India sequel storm", cost: 13, group: "Tier 1 Mega" },
      { id: "r8-q7", question: "AA22 × Atlee", answer: "Allu Arjun × Atlee", clue: "Mass sci-fi entertainer", cost: 11, group: "Tier 2 Hyped" },
      { id: "r8-q8", question: "Fauzi", answer: "Prabhas × Hanu Raghavapudi", clue: "Period war-romance drama", cost: 9, group: "Tier 2 Hyped" },
      { id: "r8-q9", question: "Peddi (RC16)", answer: "Ram Charan × Buchi Babu Sana", clue: "Rural sports action drama", cost: 10, group: "Tier 2 Hyped" },
      { id: "r8-q10", question: "The Paradise", answer: "Nani × Srikanth Odela", clue: "Raw Dasara combo reunion", cost: 9, group: "Tier 2 Hyped" },
      { id: "r8-q11", question: "Devara: Part 2", answer: "Jr. NTR × Koratala Siva", clue: "Coastal action sequel", cost: 8, group: "Tier 2 Hyped" },
      { id: "r8-q12", question: "OG 2 / OG Universe", answer: "Pawan Kalyan × Sujeeth", clue: "Stylish gangster cult hype", cost: 12, group: "Tier 2 Hyped" },
      { id: "r8-q13", question: "The Raja Saab", answer: "Prabhas × Maruthi", clue: "Horror-comedy commercial ride", cost: 7, group: "Value Picks" },
      { id: "r8-q14", question: "Ustaad Bhagat Singh", answer: "Pawan Kalyan × Harish Shankar", clue: "Mass entertainer combo", cost: 8, group: "Value Picks" },
      { id: "r8-q15", question: "Vishwambhara", answer: "Chiranjeevi × Vassishta", clue: "Socio-fantasy spectacle", cost: 8, group: "Value Picks" },
      { id: "r8-q16", question: "Akhanda 2: Thaandavam", answer: "Balakrishna × Boyapati Srinu", clue: "Full-throttle mass sequel", cost: 9, group: "Value Picks" },
      { id: "r8-q17", question: "G2 (Goodachari 2)", answer: "Adivi Sesh × Vinay Kumar", clue: "High-stakes spy thriller sequel", cost: 7, group: "Value Picks" },
      { id: "r8-q18", question: "Dacoit", answer: "Adivi Sesh × Shaneil Deo", clue: "Intense romantic action drama", cost: 6, group: "Value Picks" },
    ],
  },
  {
    id: "09_DhNq8UThmgK",
    order: 9,
    code: "DhNq8UThmgK",
    url: "https://www.instagram.com/p/DhNq8UThmgK/",
    previewImage: "/reels/DhNq8UThmgK.jpg",
    language: "Telugu",
    creator: "bhaskarandfamily",
    durationSec: 167,
    likes: 29995,
    comments: 166,
    title: "Guess the Telugu Song by Missing Lyrics",
    teluguTag: "పాట లిరిక్స్ బజర్ గేమ్",
    category: "Telugu Music",
    isGame: true,
    players: "2 Players (or Teams)",
    difficulty: "Medium",
    bestFor: "Instant Telugu nostalgia & sing-along comments",
    summary:
      "Pallavi lyrics of a famous Telugu song appear on screen with key words replaced by blanks (`___`). Race to hit the desk bell, sing the missing line, and name the movie!",
    howToPlay: [
      "Place a desk bell right between the two players.",
      "Flash incomplete Telugu lyrics card at the top of the screen.",
      "First player to ring the bell must sing the exact lyric OR name the song/movie.",
      "Reveal the full lyrics + movie poster on correct guess. First to 5 points wins!",
    ],
    scoringRule: "+1 per right answer. No negative marks for wrong guesses. First to 5 wins.",
    propsNeeded: [
      "Desk service bell (buzzer)",
      "Table & 2 chairs",
      "6–8 Telugu lyric cards with blanked words",
      "Album/movie poster thumbnails for reveal",
    ],
    editingTips: [
      "Play 2–3 seconds of the actual song right after they guess it correctly!",
      "Keep Telugu script font clean and large (Noto Sans Telugu Bold) so mobile viewers can play along.",
    ],
    twistIdea:
      "Show ONLY 3 words from the Charanam (not Pallavi) for a Hardcore Telugu Music round!",
    qaBank: [
      { id: "r9-q1", question: "____ నిలిచింది ____ / జలతారు ____ / ____ తడిపింది ____", answer: "Nuvvostanante Nenoddantana — Niluvaddham Ninu", clue: "Siddharth & Trisha rain vibe" },
      { id: "r9-q2", question: "____ నేనేనా.. / ఇలా ___ జతలో ___ / ఇదంతా ___ / ఎన్నో ___ చుస్తున్నా..", answer: "Nijanga Nenena (Kotha Bangaru Lokam)", clue: "Varun Sandesh & Shweta Basu Prasad" },
      { id: "r9-q3", question: "చిరు చిరు చిరునవ్వై కురిసావే / మరుక్షణమున మరుగైపోయావే", answer: "Chiru Chiru (Awaara)", clue: "Karthi & Tamannaah classic" },
      { id: "r9-q4", question: "బొమ్మని గీస్తే నీలా ఉంది / దగ్గరికొచ్చి ఓ ____ మంది", answer: "Bommanu Geesthe (Bommarillu)", clue: "Siddharth & Genelia" },
      { id: "r9-q5", question: "ఇటు ___ అని ___ / ఎవ్వరినో..___ / అటు ___ అని ___ / ఎక్కడికో..ఏమో", answer: "Itu Raa / Uppenantha / Inkem Inkem (Geetha Govindam)", clue: "Swap with any trendy melody!" },
      { id: "r9-q6", question: "____ కలిసే జత / ____ రెండు ____ కలిసి", answer: "Samajavaragamana (Ala Vaikunthapurramuloo)", clue: "Allu Arjun & Pooja Hegde" },
    ],
  },
  {
    id: "10_DfjiMajt_oI",
    order: 10,
    code: "DfjiMajt_oI",
    url: "https://www.instagram.com/p/DfjiMajt_oI/",
    previewImage: "/reels/DfjiMajt_oI.jpg",
    language: "Telugu",
    creator: "Rithvik (slam.book.in)",
    durationSec: 132,
    likes: 32789,
    comments: 180,
    title: "Replace the Hero Character (TFI Recast)",
    teluguTag: "హీరోను మార్చేయండి గేమ్",
    category: "TFI Movie Quiz",
    isGame: true,
    players: "3 Friends",
    difficulty: "Easy",
    bestFor: "Hilarious debates & zero props!",
    summary:
      "Iconic Telugu movie posters pop up one by one (*Dhruva*, *Chatrapathi*, *Temper*, *Pokiri*, *Pushpa*). Each friend must replace the original hero with a DIFFERENT TFI actor and defend their choice!",
    howToPlay: [
      "Sit 3 friends together on a sofa with the camera locked at eye level.",
      "Flash a classic blockbuster Telugu movie poster on screen.",
      "Each friend gets 5–10 seconds to name ONE replacement hero (no repeating the original!).",
      "Display everyone's recast choices in columns at the top of the screen.",
    ],
    scoringRule: "No points needed—viewers vote on whose recasting is best (or most cursed!).",
    propsNeeded: [
      "Zero physical props!",
      "Sofa + clean background",
      "5–6 iconic Telugu movie posters (PNGs)",
      "3-column text overlay template",
    ],
    editingTips: [
      "Keep each movie's poster visible at the bottom center while friends debate.",
      "Highlight the funniest/wildest recast pick with a dramatic zoom & vine-boom SFX.",
    ],
    twistIdea:
      "Replace the **Iconic Villain** (e.g., Bhallaladeva, Pasha Bhai, Bhanwar Singh Shekhawat, Sonu Sood in Arundhati) instead of the hero!",
    qaBank: [
      { id: "r10-q1", question: "Replace Ram Charan in DHRUVA (2016)", answer: "Suggestions: Adivi Sesh / Mahesh Babu / Nani", clue: "Sharp, classy IPS officer role" },
      { id: "r10-q2", question: "Replace Prabhas in CHATRAPATHI (2005)", answer: "Suggestions: Rana / NTR / Gopichand", clue: "Raw mass intensity & physique" },
      { id: "r10-q3", question: "Replace Jr. NTR in TEMPER (2015)", answer: "Suggestions: Ravi Teja / Allu Arjun / Vijay Deverakonda", clue: "Cocky corrupt cop transformation" },
      { id: "r10-q4", question: "Replace Mahesh Babu in POKIRI (2006)", answer: "Suggestions: Ram Pothineni / Pawan Kalyan / Adivi Sesh", clue: "Cool swagger + plot twist" },
      { id: "r10-q5", question: "Replace Allu Arjun in PUSHPA (2021)", answer: "Suggestions: Ram Charan / Vishwak Sen / NTR", clue: "Rugged rural attitude & dialogue delivery" },
      { id: "r10-q6", question: "Bonus: Replace Mahesh Babu in ATHADU (2005)", answer: "Suggestions: Nani / Sharwanand / Prabhas", clue: "Subtle expression & calm swag" },
    ],
  },
  {
    id: "11_DhC-h52Re4C",
    order: 11,
    code: "DhC-h52Re4C",
    url: "https://www.instagram.com/p/DhC-h52Re4C/",
    previewImage: "/reels/DhC-h52Re4C.jpg",
    language: "Telugu",
    creator: "Sodhi Squad",
    durationSec: 70,
    likes: 19583,
    comments: 240,
    title: "Guess Telugu Movie by Its Title Font!",
    teluguTag: "టైటిల్ ఫాంట్ తో సినిమా గెస్",
    category: "TFI Movie Quiz",
    isGame: true,
    players: "2 Players (Split-screen)",
    difficulty: "Hard",
    bestFor: "Super clean TFI designer/editor flex reel!",
    summary:
      "The original title text of a famous Telugu movie is replaced with generic words `'MOVIE'` or `'MOVIE NAME'`—leaving ONLY its iconic font, color, and background texture. First to 5 wins!",
    howToPlay: [
      "Frame two players in a vertical split-screen (top vs bottom) holding a mic.",
      "Flash edited title cards where the real movie name is replaced with 'MOVIE' in the exact same font/style.",
      "First player to shout the exact Telugu movie name wins the round.",
      "Reveal the real movie logo (e.g., *Jathiratnalu*) right after the guess!",
    ],
    scoringRule: "+1 per correct movie font. First to 5 wins.",
    propsNeeded: [
      "1 handheld mic (or 2 collar mics)",
      "6–8 edited 'MOVIE NAME' title-font PNG cards (Canva / Photoshop / Figma)",
      "Split-screen framing in CapCut",
    ],
    editingTips: [
      "Start with 1–2 easy iconic fonts (like *Jathiratnalu* or *Pushpa*) so viewers get hooked instantly.",
      "Save 1 super tricky font for the end so people comment their guesses.",
    ],
    twistIdea:
      "Do a **Movie Poster Emoji / Color-Palette Minimalist** bonus round!",
    qaBank: [
      { id: "r11-q1", question: "Retro orange/yellow cracked block letters on tan background", answer: "Jathi Ratnalu", clue: "2021 Naveen Polishetty comedy blockbuster" },
      { id: "r11-q2", question: "Sharp metallic white-blue futuristic slanted letters", answer: "Saaho / Kalki 2898 AD", clue: "High-budget Prabhas sci-fi / action look" },
      { id: "r11-q3", question: "Bold crimson distressed brush font on pitch black", answer: "Salaar / Arjun Reddy", clue: "Intense angry mass aesthetic" },
      { id: "r11-q4", question: "Rustic golden serif embossed royal crown texture", answer: "Baahubali", clue: "Iconic historical epic typography" },
      { id: "r11-q5", question: "Fiery distressed red-orange brush with blood splash", answer: "Pushpa: The Rise", clue: "Red sandalwood gangster vibe" },
      { id: "r11-q6", question: "Playful cursive script on deep teal starry background", answer: "Sita Ramam / Mahanati", clue: "Classic vintage love story look" },
    ],
  },
  {
    id: "12_Df3cEp1JHWI",
    order: 12,
    code: "Df3cEp1JHWI",
    url: "https://www.instagram.com/p/Df3cEp1JHWI/",
    previewImage: "/reels/Df3cEp1JHWI.jpg",
    language: "Telugu",
    creator: "Tejasree",
    durationSec: 46,
    likes: 5538,
    comments: 17,
    title: "Silent Dumb Charades in Front of TV",
    teluguTag: "టీవీ ముందు సైలెంట్ యాక్టింగ్",
    category: "TFI Movie Quiz",
    isGame: true,
    players: "2–4 Friends",
    difficulty: "Easy",
    bestFor: "Quick funny living-room shoot (under 1 min)",
    summary:
      "One player sits facing the camera with their back to the TV. A famous Telugu movie plays on the TV behind them. The partner silently acts out the movie scene until they guess it!",
    howToPlay: [
      "Place a stool/chair directly in front of a Smart TV facing AWAY from the screen.",
      "The guesser sits down; the actor stands beside the TV.",
      "Play a muted Telugu movie trailer/song scene on the TV (e.g., *Yogi*, *Magadheera*, *Arya*).",
      "Actor silently mimics the scene/dance/hero—no lipsing dialogue! Guesser calls the movie name.",
    ],
    scoringRule: "30 seconds per movie. Count how many correct movies in 3 minutes!",
    propsNeeded: [
      "Smart TV with YouTube/OTT",
      "1 stool/chair facing away from TV",
      "Phone + tripod placed wide enough to show both actor and TV",
    ],
    editingTips: [
      "Keep the TV visible in the background so viewers laugh at how bad/accurate the acting is!",
      "Speed up slow guessing moments slightly (1.2x) to keep it under 50 seconds.",
    ],
    twistIdea:
      "Use **ONLY Telugu Comedy Scenes** (Brahmanandam / Sunil / MS Narayana) where everyone breaks into laughter!",
    qaBank: [
      { id: "r12-q1", question: "TV Clip #1 — Prabhas mass village/mother sentiment", answer: "Yogi", clue: "Iconic black scarf & emotional drama" },
      { id: "r12-q2", question: "TV Clip #2 — 100 warriors bridge sword fight", answer: "Magadheera", clue: "Ram Charan, 'Okkokadini kaadu Sher Khan'" },
      { id: "r12-q3", question: "TV Clip #3 — 'Feel My Love' college corridor", answer: "Arya", clue: "Allu Arjun holding diary/love letter" },
      { id: "r12-q4", question: "TV Clip #4 — Adhurs twin comedy / Chari expressions", answer: "Adhurs", clue: "Jr. NTR & Brahmanandam legendary comedy" },
      { id: "r12-q5", question: "TV Clip #5 — Mirchi rain umbrella cut-out scene", answer: "Mirchi", clue: "Prabhas black jacket + white shirt" },
    ],
  },
  {
    id: "13_DdiS09LO_z0",
    order: 13,
    code: "DdiS09LO_z0",
    url: "https://www.instagram.com/p/DdiS09LO_z0/",
    previewImage: "/reels/DdiS09LO_z0.jpg",
    language: "Telugu",
    creator: "varsha.dances",
    durationSec: 15,
    likes: 72613,
    comments: 121,
    title: "POV: 10PM Sleep vs 2AM Blanket Dance",
    teluguTag: "బ్యాచ్ మిడ్‌నైట్ రీల్ ట్రెండ్",
    category: "Batch Template",
    isGame: false,
    players: "4–6 Friends / Roommates",
    difficulty: "Easy",
    bestFor: "Super fast 15s trending filler reel with huge views (72K!)",
    summary:
      "Pure relatable hostel/batch chaos! Put on a trending Telugu midnight beat, drape blankets/dupattas over everyone's heads, and vibe in crazy sync under a bold POV caption.",
    howToPlay: [
      "Grab a colorful blanket, dupatta, or towel for every person.",
      "Line everyone up shoulder-to-shoulder facing a locked tripod.",
      "Start the beat drop and do goofy synchronized shoulder-bounces & head shakes.",
      "Overlay the classic caption: 'POV: Telling everyone we'll sleep by 10pm today / meanwhile us at 2am:'",
    ],
    scoringRule: "No game/score — pure viral relatability & shares to group chats!",
    propsNeeded: [
      "Blankets / bedsheets / dupattas / shawls (1 per person)",
      "Phone + tripod",
      "Room lighting + trending 15s Telugu mass/party audio",
    ],
    editingTips: [
      "Single unedited wide shot works best! Just nail the caption placement above heads.",
      "Keep length strictly 12–15 seconds so people loop it twice.",
    ],
    twistIdea:
      "Telugu caption version: 'Mem okadegara unte inka aroju padkunatte 😂' — instant Telugu hostel/batch shares!",
    qaBank: [
      { id: "r13-q1", question: "Caption Option 1 (Telugu)", answer: "Mem okadegara unte inka aroju padkunatte 😂", clue: "Original viral hook style" },
      { id: "r13-q2", question: "Caption Option 2 (Batch/College)", answer: "POV: రేపు morning 8am exam ఉంది / మన బ్యాచ్ @ 2AM:", clue: "High share rate in college groups" },
    ],
  },
  {
    id: "14_DfeEuXYI6Rt",
    order: 14,
    code: "DfeEuXYI6Rt",
    url: "https://www.instagram.com/p/DfeEuXYI6Rt/",
    previewImage: "/reels/DfeEuXYI6Rt.jpg",
    language: "Telugu",
    creator: "AGNEYA'26",
    durationSec: 32,
    likes: 53379,
    comments: 241,
    title: "Batch Fest / Hostel Madness Montage",
    teluguTag: "బ్యాచ్ మెమోరీస్ మాంటేజ్ టెంప్లేట్",
    category: "Batch Template",
    isGame: false,
    players: "6–12+ Batch Friends",
    difficulty: "Medium",
    bestFor: "Core blueprint for your NEW BATCH VIDEO!",
    summary:
      "A high-energy 30-second batch contest reel mixing silly costumes (sunglasses, towels, shawls), RGB/neon dark-room dance cuts, funny solo cameos, lifting one friend up, and a chaotic group hug finale!",
    howToPlay: [
      "Shoot 6–8 quick 3-second clips with different friends doing funny dramatic entries.",
      "Use funny hostel props: sunglasses, dupattas/towels draped like hero capes, plastic flowers, plates.",
      "Switch on RGB/disco lights (or phone flashlight with colored paper) for the beat-drop section.",
      "End with everyone lifting one friend in the air + chaotic group jump/hug!",
    ],
    scoringRule: "Entry/Memory Reel — optimized for saves, nostalgia & mass shares!",
    propsNeeded: [
      "Cheap funky sunglasses (3–4 pairs)",
      "Colorful towels / shawls / lungis / scarves",
      "RGB LED bulb or phone flashlight party light",
      "High-bass Telugu mass/remix BGM (30s cut)",
    ],
    editingTips: [
      "Cut every clip strictly on the drum beat (1–2s per clip).",
      "Add 0.5s flash or speed-ramp transitions between solo cameos and the full group drop.",
    ],
    twistIdea:
      "Combine this montage with short 3-second clips from your actual **game night** (Reels 04, 07, 11) so the batch video tells a complete story!",
    qaBank: [
      { id: "r14-q1", question: "Opening Hook Shot (0–3s)", answer: "Dramatic slow-mo sunglasses entry with towel cape", clue: "Instant laugh + scroll stopper" },
      { id: "r14-q2", question: "Finale Climax Shot (25–32s)", answer: "Lift one friend up + RGB strobe group dance hug", clue: "Peak energy ending" },
    ],
  },
  {
    id: "15_Dg-EQ6dA9qZ",
    order: 15,
    code: "Dg-EQ6dA9qZ",
    url: "https://www.instagram.com/p/Dg-EQ6dA9qZ/",
    previewImage: "/reels/Dg-EQ6dA9qZ.jpg",
    language: "Hindi",
    creator: "Sevaki",
    durationSec: 27,
    likes: 422,
    comments: 34,
    title: "Fast-Cut Promo / Editing Reference",
    teluguTag: "ఎడిటింగ్ & ప్రోమో రిఫరెన్స్",
    category: "Editing Ref",
    isGame: false,
    players: "1 Host",
    difficulty: "Medium",
    bestFor: "Intro/outro polish style (NOT a game)",
    summary:
      "Clean promotional reel reference showing fast whip-pan/motion-blur transitions, bold yellow-white hook headlines, floating cutout badges (city pins like Hyderabad/Bangalore), and crisp UI callout cards.",
    howToPlay: [
      "Not a party game—use as an editing style reference for announcing your batch event/giveaway/series!",
      "Film 1 host speaking crisp 3–5 second lines across 2–3 different angles/locations.",
      "Overlay bold kinetic keywords, floating cutouts, and a clean outro card.",
    ],
    scoringRule: "Style Reference only — great for Series Promo / Trailer intros.",
    propsNeeded: [
      "Collar/wireless mic",
      "Tripod",
      "Laptop/desk background for clean second angle",
      "Motion blur & UI card assets in CapCut",
    ],
    editingTips: [
      "Use motion-blur whip transitions to jump locations (outdoor → desk).",
      "Limit on-screen headline to 2–3 punchy words in bold yellow + white.",
    ],
    twistIdea:
      "Use this fast-cut style for the **first 4 seconds** announcing 'Batch Game Night — Who knows TFI best?!'",
    qaBank: [
      { id: "r15-q1", question: "Where to reuse this style?", answer: "Series trailer / Batch Game Night teaser / Sponsor shoutout", clue: "High polish intro vibe" },
    ],
  },
];

export const INITIAL_BATCH_TEMPLATE: BatchScene[] = [
  {
    id: "bs-1",
    timeRange: "0:00 – 0:03",
    title: "Pattern-Interrupt Hook (Stop the Scroll!)",
    visualAction:
      "Fast crash-zoom into the wildest fail jump from the Balloon Game or funny sunglasses entry with Telugu caption: 'Manam game aadithe ilaane untundi 😂'",
    audioCue: "Loud record scratch + instant Telugu mass beat hit",
    props: "Sunglasses, colorful shawl/towel",
    inspirationRef: "Reel #04 + #14",
  },
  {
    id: "bs-2",
    timeRange: "0:03 – 0:08",
    title: "Batch Squad Roll Call (Rapid Cuts)",
    visualAction:
      "4–6 rapid 0.8s cuts of each batch friend doing a dramatic hero pose or goofy meme face (sync each cut to the drum beat).",
    audioCue: "High-energy bass drop / Telugu intro BGM",
    props: "Phone tripod, funny props (flower behind ear, plate, scarf)",
    inspirationRef: "Reel #14",
  },
  {
    id: "bs-3",
    timeRange: "0:08 – 0:16",
    title: "Mini-Game Round 1: Heads-Up / Font Guess Chaos",
    visualAction:
      "Quick 2–3 high-laughter clips of friends shouting wrong answers at the 'Guess the Movie by Font' screen or struggling on the snack table challenge.",
    audioCue: "Original loud laugh audio (duck BGM to -18dB) + buzzer ding SFX",
    props: "Desk bell or TV/phone stand + snacks",
    inspirationRef: "Reel #07 + #11",
  },
  {
    id: "bs-4",
    timeRange: "0:16 – 0:23",
    title: "Mini-Game Round 2: Balloon Jump / Dance Relay Fail",
    visualAction:
      "Fast speed-ramp clip of the final Dance Step Relay twist OR a hilarious collision in the Black/Gold/White Balloon Jump game.",
    audioCue: "Original scream/laugh + meme vine boom on the collision",
    props: "3 colored balloons + red floor tape",
    inspirationRef: "Reel #01 + #04",
  },
  {
    id: "bs-5",
    timeRange: "0:23 – 0:28",
    title: "Midnight Batch Vibe (RGB Blanket Drop)",
    visualAction:
      "Dim the lights, turn on RGB bulb/phone strobe, everyone throws blankets/dupattas over their heads and jumps in sync!",
    audioCue: "Full volume Telugu party remix drop",
    props: "Blankets/dupattas, RGB LED light",
    inspirationRef: "Reel #13 + #14",
  },
  {
    id: "bs-6",
    timeRange: "0:28 – 0:34",
    title: "Iconic Batch Hug Finale + Outro Callout",
    visualAction:
      "Everyone lifts one friend up into the air, huge group hug/laugh, freeze-frame on the happiest face + small CTA: 'Part 2 kaavala? Comment! 👇'",
    audioCue: "BGM climax sustain + nostalgic fade-out",
    props: "None — pure energy!",
    inspirationRef: "Reel #14 + #15",
  },
];

export const REEL_CATEGORIES: ("All" | ReelCategory)[] = [
  "All",
  "TFI Movie Quiz",
  "Telugu Music",
  "Physical / Dance",
  "Sports / Draft",
  "Nostalgia",
  "Batch Template",
  "Editing Ref",
];

export const REEL_LANGUAGES: ("All" | ReelLanguage)[] = [
  "All",
  "Telugu",
  "Tamil",
  "Hindi",
  "English",
  "Visual",
];

export function getPropSticker(prop: string): string {
  const p = prop.toLowerCase();
  if (p.includes("bell") || p.includes("buzzer")) return "🔔";
  if (p.includes("balloon")) return "🎈";
  if (p.includes("speaker")) return "🔊";
  if (p.includes("earphone") || p.includes("headphone")) return "🎧";
  if (p.includes("mic")) return "🎤";
  if (p.includes("smart tv") || p.includes("tv")) return "📺";
  if (p.includes("snack") || p.includes("burger") || p.includes("samosa")) return "🍿";
  if (p.includes("sunglass") || p.includes("glass")) return "🕶️";
  if (p.includes("blanket") || p.includes("bedsheet") || p.includes("dupatta") || p.includes("shawl") || p.includes("towel") || p.includes("lungi")) return "🧣";
  if (p.includes("rgb") || p.includes("led") || p.includes("light") || p.includes("disco")) return "💡";
  if (p.includes("tape") || p.includes("chalk") || p.includes("lane")) return "📏";
  if (p.includes("sofa") || p.includes("chair") || p.includes("stool") || p.includes("table") || p.includes("desk")) return "🪑";
  if (p.includes("tripod") || p.includes("stand")) return "📷";
  if (p.includes("poster") || p.includes("png") || p.includes("card") || p.includes("cutout") || p.includes("overlay") || p.includes("graphic") || p.includes("lyric") || p.includes("font")) return "🖼️";
  if (p.includes("phone") || p.includes("tablet")) return "📱";
  if (p.includes("music") || p.includes("playlist") || p.includes("bgm") || p.includes("audio")) return "🎵";
  if (p.includes("terrace") || p.includes("floor") || p.includes("room") || p.includes("wall") || p.includes("background")) return "🏠";
  if (p.includes("zero") || p.includes("none")) return "✨";
  if (p.includes("capcut") || p.includes("template")) return "✂️";
  if (p.includes("meme") || p.includes("sound")) return "😂";
  if (p.includes("cafe") || p.includes("coffee")) return "☕";
  return "🎒";
}
