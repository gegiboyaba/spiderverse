export interface Character {
  id: string
  name: string
  alias: string
  universe: string
  firstAppearance: string
  powers: string[]
  backstory: string
  color: string
  accentColor: string
}

export const characters: Character[] = [
  {
    id: "peter-parker-616",
    name: "Peter Parker",
    alias: "Spider-Man",
    universe: "Earth-616",
    firstAppearance: "Amazing Fantasy #15 (1962)",
    powers: ["Wall-crawling", "Spider-sense", "Superhuman strength", "Web-shooters", "Enhanced agility"],
    backstory: "Peter Parker was a shy, nerdy high school student living in Queens, New York, with his Aunt May and Uncle Ben. During a science exhibition, Peter was bitten by a radioactive spider, granting him incredible arachnid-like abilities. After initially using his powers for personal gain, Peter's world shattered when his Uncle Ben was killed by a criminal he had failed to stop. This tragedy taught him that 'with great power comes great responsibility,' a motto that would define his heroic career as the Amazing Spider-Man.",
    color: "from-red-600 to-blue-600",
    accentColor: "text-red-500"
  },
  {
    id: "miles-morales",
    name: "Miles Morales",
    alias: "Spider-Man",
    universe: "Earth-1610 / Earth-616",
    firstAppearance: "Ultimate Fallout #4 (2011)",
    powers: ["Venom blast", "Camouflage", "Wall-crawling", "Spider-sense", "Enhanced strength"],
    backstory: "Miles Morales was a Brooklyn teenager who gained spider powers after being bitten by a genetically-enhanced spider stolen from Oscorp by his uncle Aaron Davis, the Prowler. When Peter Parker of his universe died fighting the Green Goblin, Miles took up the mantle of Spider-Man. He struggled with living up to Peter's legacy while developing his own unique abilities, including a bioelectric 'venom blast' and the power to turn invisible. Miles eventually became a core member of the Spider-Verse and a hero in his own right.",
    color: "from-red-600 to-black",
    accentColor: "text-red-400"
  },
  {
    id: "gwen-stacy",
    name: "Gwen Stacy",
    alias: "Spider-Woman / Ghost-Spider",
    universe: "Earth-65",
    firstAppearance: "Edge of Spider-Verse #2 (2014)",
    powers: ["Wall-crawling", "Spider-sense", "Superhuman strength", "Web-shooters", "Enhanced reflexes"],
    backstory: "In Earth-65, Gwen Stacy was the one bitten by the radioactive spider instead of Peter Parker. She became Spider-Woman, balancing her life as a drummer in a rock band called 'The Mary Janes' with her superhero duties. Tragically, her best friend Peter Parker, desperate for power, transformed himself into the Lizard and died in her arms. Blamed for his death, Gwen became a fugitive while continuing to protect her city. She later joined the Web-Warriors and became known as Ghost-Spider.",
    color: "from-cyan-400 to-pink-500",
    accentColor: "text-cyan-400"
  },
  {
    id: "miguel-ohara",
    name: "Miguel O'Hara",
    alias: "Spider-Man 2099",
    universe: "Earth-928",
    firstAppearance: "The Amazing Spider-Man #365 (1992)",
    powers: ["Organic webbing", "Talons", "Enhanced vision", "Accelerated healing", "Venomous fangs"],
    backstory: "Miguel O'Hara was a brilliant geneticist working for the megacorporation Alchemax in the year 2099. When he tried to quit after discovering the company's unethical practices, his boss secretly addicted him to a dangerous drug called Rapture. In an attempt to cure himself using genetic splicing, Miguel's DNA was accidentally rewritten with spider genes. Now possessing organic spider powers, including fangs and talons, Miguel fights against corporate corruption as the Spider-Man of the future.",
    color: "from-blue-600 to-red-600",
    accentColor: "text-blue-400"
  },
  {
    id: "peter-b-parker",
    name: "Peter B. Parker",
    alias: "Spider-Man",
    universe: "Earth-616B",
    firstAppearance: "Spider-Man: Into the Spider-Verse (2018)",
    powers: ["Wall-crawling", "Spider-sense", "Superhuman strength", "Web-shooters", "Years of experience"],
    backstory: "Peter B. Parker is an older, more jaded version of Spider-Man who has been fighting crime for over two decades. After his divorce from Mary Jane and hitting rock bottom, he was pulled into Miles Morales' dimension through a dimensional portal. Initially reluctant and cynical, Peter became Miles' mentor and rediscovered his purpose as a hero. His experience and wisdom, combined with his self-deprecating humor, made him an essential guide for the new generation of Spider-People.",
    color: "from-red-700 to-blue-700",
    accentColor: "text-red-300"
  },
  {
    id: "noir",
    name: "Peter Parker",
    alias: "Spider-Man Noir",
    universe: "Earth-90214",
    firstAppearance: "Spider-Man Noir #1 (2009)",
    powers: ["Wall-crawling", "Spider-sense", "Enhanced strength", "Stealth abilities", "Expert marksman"],
    backstory: "In the dark, Depression-era 1930s of Earth-90214, Peter Parker was raised by his activist Aunt May and Uncle Ben. After witnessing the murder of his uncle by the crime boss known as the Goblin, Peter investigated a warehouse where he was bitten by a mystical spider. Granted dark powers by the spider god Anansi, Peter became Spider-Man Noir, a grim vigilante who operates in the shadows and isn't afraid to use lethal force against the criminals plaguing his city.",
    color: "from-gray-800 to-gray-900",
    accentColor: "text-gray-300"
  },
  {
    id: "peni-parker",
    name: "Peni Parker",
    alias: "SP//dr",
    universe: "Earth-14512",
    firstAppearance: "Edge of Spider-Verse #5 (2014)",
    powers: ["Psychic link with spider", "Mech suit piloting", "Enhanced combat via SP//dr", "Technical genius"],
    backstory: "Peni Parker is a young girl from a futuristic, anime-inspired universe where her father piloted the SP//dr mech suit powered by a radioactive spider. After her father's death, Peni allowed the spider to bite her, forming a psychic bond that enabled her to pilot the suit. She fights crime in Neo-New York alongside her robotic companion, balancing her duties as SP//dr's pilot with being a regular student. Her story blends mecha anime tropes with classic Spider-Man themes.",
    color: "from-pink-500 to-purple-600",
    accentColor: "text-pink-400"
  },
  {
    id: "spider-ham",
    name: "Peter Porker",
    alias: "Spider-Ham",
    universe: "Earth-8311",
    firstAppearance: "Marvel Tails Starring Peter Porker #1 (1983)",
    powers: ["Toon physics", "Wall-crawling", "Spider-sense", "Superhuman strength", "Fourth-wall awareness"],
    backstory: "In the anthropomorphic animal universe of Earth-8311, Peter Porker was actually born as a spider living in the basement of scientist May Porker. When May's atomic-powered hairdryer irradiated Peter, he transformed into an anthropomorphic pig with spider powers. Adopting May as his aunt, Peter became the Spectacular Spider-Ham, fighting villains like Doctor Octopuss and the Green Gobbler while maintaining his fourth-wall-breaking, cartoon-physics-defying sense of humor.",
    color: "from-pink-400 to-blue-400",
    accentColor: "text-pink-300"
  },
  {
    id: "ben-reilly",
    name: "Ben Reilly",
    alias: "Scarlet Spider",
    universe: "Earth-616",
    firstAppearance: "The Amazing Spider-Man #149 (1975)",
    powers: ["Wall-crawling", "Spider-sense", "Superhuman strength", "Web-shooters", "Impact webbing"],
    backstory: "Ben Reilly is a clone of Peter Parker created by the villainous Jackal. After initially believing himself to be the original Peter, Ben discovered the truth and wandered the country for years, taking the name Ben Reilly (combining Uncle Ben's name with Aunt May's maiden name). He eventually returned to New York and became the Scarlet Spider, using a distinctive hoodie costume. Ben's journey explores themes of identity, purpose, and what it means to be a hero when you're a copy of someone else.",
    color: "from-red-600 to-blue-800",
    accentColor: "text-red-400"
  },
  {
    id: "spider-punk",
    name: "Hobie Brown",
    alias: "Spider-Punk",
    universe: "Earth-138",
    firstAppearance: "The Amazing Spider-Man Vol 3 #10 (2014)",
    powers: ["Wall-crawling", "Spider-sense", "Superhuman strength", "Guitar-based sonic attacks", "Revolutionary spirit"],
    backstory: "Hobie Brown hails from an anarchist version of Earth where President Norman Osborn rules as a fascist dictator. After being bitten by a spider contaminated by illegal waste dumping, Hobie gained spider powers and became Spider-Punk, the voice of revolution. He leads a punk rock band and a resistance movement, using his powers and his music to fight against Osborn's oppressive regime. His motto: 'I don't follow anyone's orders, especially not from other dimensions.'",
    color: "from-yellow-500 to-red-600",
    accentColor: "text-yellow-400"
  },
  {
    id: "silk",
    name: "Cindy Moon",
    alias: "Silk",
    universe: "Earth-616",
    firstAppearance: "The Amazing Spider-Man Vol 3 #1 (2014)",
    powers: ["Organic webbing", "Enhanced spider-sense", "Wall-crawling", "Superhuman agility", "Eidetic memory"],
    backstory: "Cindy Moon was bitten by the same radioactive spider that bit Peter Parker at the science exhibition. However, her powers manifested differently—she could produce organic webbing and had an even stronger spider-sense. Fearing the villain Morlun would hunt her, Ezekiel Sims locked Cindy in a bunker for years. When Peter finally freed her, Cindy became Silk, struggling to adapt to a world that had moved on without her while developing a unique psychic connection to Peter.",
    color: "from-red-500 to-white",
    accentColor: "text-red-300"
  },
  {
    id: "spider-woman",
    name: "Jessica Drew",
    alias: "Spider-Woman",
    universe: "Earth-616",
    firstAppearance: "Marvel Spotlight #32 (1977)",
    powers: ["Venom blasts", "Wall-crawling", "Pheromone manipulation", "Flight via glider webs", "Superhuman strength"],
    backstory: "Jessica Drew's origin is complex—as a child dying from radiation poisoning, she was injected with a serum derived from irradiated spider blood and placed in a genetic accelerator. She emerged decades later with incredible powers and no memory of her past. Jessica has worked as a HYDRA agent, S.H.I.E.L.D. operative, and Avenger. Though not related to Spider-Man, she's an integral part of the spider-powered hero community, known for her bio-electric 'venom blasts' and complex spy background.",
    color: "from-yellow-500 to-red-600",
    accentColor: "text-yellow-300"
  }
]

export const multiverseInfo = {
  title: "The Spider-Verse Multiverse",
  description: "The Spider-Verse is the collective term for the infinite realities across the multiverse that contain Spider-totems—individuals with spider-based powers connected to the mystical Web of Life and Destiny.",
  concepts: [
    {
      title: "The Web of Life and Destiny",
      description: "A mystical force that connects all spider-powered beings across the multiverse. This cosmic web is maintained by the Master Weaver and serves as the foundation for all spider-totems' powers."
    },
    {
      title: "Canon Events",
      description: "Pivotal moments that must occur in every Spider-Person's life to maintain the stability of their universe. These include the death of a loved one (usually Uncle Ben), becoming Spider-Man, and saving a police captain."
    },
    {
      title: "The Inheritors",
      description: "A family of vampiric beings who travel the multiverse hunting and feeding on spider-totems. Led by the patriarch Solus, they pose the greatest threat to all Spider-People."
    },
    {
      title: "Dimensional Travel",
      description: "Spider-People can travel between dimensions using various methods, including the Spider-Society's technology, dimensional portals, and the Web of Life itself. However, prolonged stays in other dimensions can cause 'glitching.'"
    },
    {
      title: "The Spider-Society",
      description: "An organization of Spider-People from across the multiverse, led by Miguel O'Hara (Spider-Man 2099). They work to protect the multiverse and ensure canon events occur as they should."
    }
  ]
}
