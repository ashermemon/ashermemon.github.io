export const projects = [
  {
    id: "meal-mash",
    title: "Meal Mash",
    date: "may 2025 - present",
    summary:
      "An app that generates quick and tasty meals with what you already have at home!",
    featured: true,
    tags: { "react native": "blue", figma: "yellow", "app dev": "green" },
    description: [
      "Meal Mash turns whatever's left in your fridge into your next meal. The app aims to both save food from going to waste and save time by generating quick recipes using your ingredients and leftovers. I began development as an assignment for a programming class with a simple prototype, however, since then, I have redesigned and completely reshaped the app! Snap a photo of your pantry and swipe through tasty recipes until you find one you want to make!",
    ],
    links: [
      {
        label: "Try Meal Mash!",
        href: "https://linktr.ee/mealmash",
      },
    ],
    images: [
      { src: "mealmash2.png", aspect: "16/10" },
      { src: "mealmash.png" },
    ],
  },
  {
    id: "eyetype",
    title: "EyeType",
    date: "october 2025 - april 2026",
    summary:
      "Free, eye-tracking-based alternative communication software for individuals with severe motor impairments.",
    featured: true,
    tags: { figma: "yellow", react: "blue", ai: "lavender" },
    description: [
      "EyeType is a web-based augmentative and alternative communication software built for individuals with severe motor impairments including ALS, cerebral palsy, and muscular dystrophy. It uses eye tracking and a fine-tuned LLM to significantly outperform baselines and make communication easier for those with motor impairments. The user simply types the first letter of each word, and the software automatically predicts complete phrases based on the context of the conversation. It is completely free and requires no external hardware.",
    ],
    links: [
      {
        label: "EyeType Github",
        href: "https://github.com/ashermemon/eyetype",
      },
      {
        label: "Try EyeType",
        href: "https://eye-type.vercel.app/",
      },
    ],
    images: [{ src: "eyetype2.png", aspect: "16/10" }, { src: "eyetype.png" }],
  },
  {
    id: "meow-or-never",
    title: "Meow or Never",
    date: "96 hour game jam (july 2026)",
    summary:
      "A game where you rush to deliver a goodbye letter to your cat friend in your makeshift cardboard car! Made solo in 96 hours!",
    tags: { unity: "blue", "game dev": "yellow", blender: "green" },
    description: [
      "A 3D cat driving game I made solo in 96 hours for the GMTK Game Jam 2026.",
      "Two cats named Cloud and Bean are close friends that live in log houses deep in the forest. One day when Bean arrives to their usual hangout spot, Cloud is nowhere to be found. After searching, Bean finds a mysterious sticky note from Cloud: \"I'm sorry I couldn't say goodbye. I'm leaving today at 8am\" Bean realizes that Cloud is moving away with his human and plans to deliver a letter to say goodbye. He writes a letter, makes his own car out of cardboard and sets out to give Cloud his letter and say goodbye! As the time counts down towards Cloud's flight, Bean has to hurry to make it in time while being careful with his fragile cardboard car.",
    ],
    links: [
      {
        label: "Try out the game here!",
        href: "https://ashergamedev.itch.io/meow-or-never",
      },
    ],
    badge: "top 5% gmtk",
    badgeColor: "lavender",
    cover: "meowornever1.png",
    images: [
      { src: "meowornever.png", aspect: "18/10" },
      { src: "meowornever1.png" },
    ],
  },
  {
    id: "otter-nonsense",
    title: "Otter Nonsense",
    date: "24 hour hackathon (october 2026)",
    summary:
      "A chill game where you play as otters and hang out with your friends in an open world!",
    badge: "stormhacks 2026 winner",
    tags: { "three.js": "blue", "game dev": "yellow", blender: "green" },
    description: [
      "Otter Nonsense is a chill multiplayer game where you play as otters and hang out with your friends in an open world. You can dive to collect trinkets and build your collection, uwind by a campfire, or just chat with friends while watch the sunrise! Made in 24 hours.",
      "Winner of the Surge Choice Award at StormHacks (Western Canada's Largest Hackathon)! Awarded to the most inspiring and creative project out of 252 submissions!",
    ],
    links: [
      {
        label: "Try out the game here!",
        href: "https://otternonsense.tech/",
      },
    ],

    images: [{ src: "otternonsense2.png", aspect: "16/10" }],
  },
  {
    id: "blindsight",
    title: "BlindSight",
    date: "36 hour hackathon (september 2026)",
    summary:
      "A haptic object detection belt for the visually impaired accompanied by an assistant mobile app to describe surroundings.",
    tags: { electronics: "blue", ai: "lavender" },
    description: [
      "A haptic object-detection belt for the visually impaired, paired with an assistant mobile app that describes the surroundings. Programmed, designed and built in 36 hours for HackTheNorth 2026!",
      "BlindSight keeps you safe by detecting obstacles and producing dynamic haptic feedback in the direction of the obstacle. You can also ask the assistant mobile app anything about your surroundings and it will reply aloud in a natural voice. Built for safer navigation!",
    ],
    links: [
      {
        label: "BlindSight Devpost",
        href: "https://devpost.com/software/blindsight-cyz7gt",
      },
    ],
    images: [
      { video: "blindsight-turntable", aspect: "16/10", offsetY: "-3%" },
    ],
  },
  {
    id: "duckshot",
    title: "DuckShot",
    date: "2 day game jam (november 2026)",
    summary:
      "A silly target-shooting game where you try to shoot as many rubber ducks as you can in a limited amount of time!",
    tags: { godot: "blue", "game dev": "yellow", blender: "green" },
    description: [
      "DuckShot is a silly target-shooting game where you try to shoot as many rubber ducks as you can in a limited time. Look out for rare silver and gold ducks for extra points! And beware of the explosive dynamite!",
      "I made this game in 2 days for HackClub Haven, an in-person game jam in November 2026. This was my first time using Godot!",
    ],
    links: [
      {
        label: "Try out the game here!",
        href: "https://ashergamedev.itch.io/duckshot",
      },
    ],
    images: [{ src: "duckshot.png", aspect: "16/10" }],
  },
  {
    id: "roy-the-garbage-boy",
    title: "Roy The Garbage Boy",
    date: "2023",
    summary: "A top-down game promoting recycling, built in 4 days.",
    older: true,
    tags: { unity: "lavender", "game jam": "yellow", "c#": "blue" },
    description: [
      "Roy The Garbage Boy is a game made to promote recycling for vsHacks2023 (4-day online hackathon). You play as Roy, a boy who fights vicious trash enemies littered in the beautiful environment around him. Roy recycles the garbage scraps he gets from killing the enemies to upgrade his own gear to continue fighting more trash monsters!",
    ],

    images: [{ src: "roy.png", aspect: "16/10" }, { src: "roy2.png" }],
  },
  {
    id: "city-of-the-cats",
    title: "City of the Cats",
    date: "2023",
    summary: "A cat adventure platformer I developed while learning Unity",
    older: true,
    tags: { unity: "lavender", "c#": "blue", "game dev": "green" },
    description: [
      "City of the Cats is an adventure game where you play as a lost cat trying to save the city from monsters. While exploring, you rescue other cats, avoid enemies and collect cat treats! I made this game to learn Unity and how to make pixel art for the first time!",
    ],

    images: [{ src: "cotc.png" }],
  },
  {
    id: "code-kitty",
    title: "Code Kitty",
    date: "2023",
    summary: "A game that teaches players fundamental programming concepts",
    older: true,
    tags: { unity: "lavender", "c#": "blue", "game dev": "green" },
    description: [
      "Code Kitty is a game about a cat who learns to code through interactive lessons and minigames! It aims to teach players fundamental programming concepts in a fun and engaging format.",
    ],

    images: [
      { src: "codekitty.png", aspect: "16/10" },
      { src: "codekitty2.png", aspect: "16/9" },
    ],
  },
];

export const getProject = (id) => projects.find((project) => project.id === id);
