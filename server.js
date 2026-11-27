// server.js
// Main entry point for the Resident Evil Universe website

require("dotenv").config();

const express = require("express");
const path = require("path");
const connectDB = require("./config/db");
const Game = require("./models/game");
const Character = require("./models/character");

const app = express();

// ─── Middleware ───────────────────────────────────────────────────────────────
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// ─── View Engine ─────────────────────────────────────────────────────────────
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// ─── Static Files ─────────────────────────────────────────────────────────────
app.use(express.static(path.join(__dirname, "public")));

// ─── Seed Data ───────────────────────────────────────────────────────────────
const seedGames = [
  {
    title: "Resident Evil",
    description:
      "S.T.A.R.S. members investigate a mansion filled with zombies and bio-weapons. The game that started the survival horror genre.",
    releaseYear: 1996,
    image: "/images/re1.jpeg",
  },
  {
    title: "Resident Evil 2",
    description:
      "Leon Kennedy and Claire Redfield fight to survive a zombie outbreak that has consumed Raccoon City overnight.",
    releaseYear: 1998,
    image: "/images/re2.jpeg",
  },
  {
    title: "Resident Evil 3: Nemesis",
    description:
      "Jill Valentine races to escape Raccoon City while being relentlessly hunted by the unstoppable bio-weapon known as Nemesis.",
    releaseYear: 1999,
    image: "/images/re3.jpeg",
  },
  {
    title: "Resident Evil Code: Veronica",
    description:
      "Claire Redfield is captured and imprisoned on a remote island controlled by the twisted Ashford family and their sinister experiments.",
    releaseYear: 2000,
    image: "/images/recodeveronica.jpeg",
  },
  {
    title: "Resident Evil 4",
    description:
      "Leon S. Kennedy is sent to rural Spain to rescue the President's daughter from a dangerous cult infected with a mind-controlling parasite.",
    releaseYear: 2005,
    image: "/images/re4.jpeg",
  },
  {
    title: "Resident Evil 5",
    description:
      "Chris Redfield and his partner Sheva Alomar infiltrate a bioterrorism operation in Africa and uncover a shocking conspiracy from the past.",
    releaseYear: 2009,
    image: "/images/re5.jpeg",
  },
  {
    title: "Resident Evil 6",
    description:
      "Multiple storylines collide as Leon, Chris, and newcomer Jake Muller battle a global bioterrorism threat across four interconnected campaigns.",
    releaseYear: 2012,
    image: "/images/re6.jpeg",
  },
  {
    title: "Resident Evil 7: Biohazard",
    description:
      "Ethan Winters searches for his missing wife in a decrepit Louisiana plantation ruled by the terrifying, infected Baker family.",
    releaseYear: 2017,
    image: "/images/re7.jpeg",
  },
  {
    title: "Resident Evil Village",
    description:
      "Ethan Winters must navigate a mysterious European village filled with monstrous creatures to rescue his kidnapped daughter Rose.",
    releaseYear: 2021,
    image: "/images/re8.jpeg",
  },
  {
    title: "Resident Evil Requiem",
    description:
      "Released February 27, 2026. The ninth mainline entry stars FBI analyst Grace Ashcroft and Leon S. Kennedy confronting a terrifying new bioweapon threat.",
    releaseYear: 2026,
    image: "/images/re9.jpeg",
  },
];

const seedCharacters = [
  {
    name: "Jill Valentine",
    game: "Resident Evil & RE3: Nemesis",
    image: "/images/jill.jpeg",
  },
  {
    name: "Chris Redfield",
    game: "Resident Evil & RE5",
    image: "/images/chris.jpeg",
  },
  {
    name: "Leon S. Kennedy",
    game: "Resident Evil 2 & RE4",
    image: "/images/leon.jpeg",
  },
  {
    name: "Claire Redfield",
    game: "Resident Evil 2",
    image: "/images/claire.jpeg",
  },
  {
    name: "Albert Wesker",
    game: "Resident Evil & RE5",
    image: "/images/wesker.jpeg",
  },
  {
    name: "Ada Wong",
    game: "Resident Evil 2 & RE4",
    image: "/images/ada.jpeg",
  },
  {
    name: "Ethan Winters",
    game: "RE7: Biohazard & Village",
    image: "/images/ethan.jpeg",
  },
  {
    name: "Nemesis",
    game: "Resident Evil 3: Nemesis",
    image: "/images/nemesis.jpeg",
  },
  {
    name: "Grace Ashcroft",
    game: "Resident Evil Requiem",
    image: "/images/grace.jpeg",
  },
  {
    name: "Rebecca Chambers",
    game: "Resident Evil",
    image: "/images/rebecca.jpeg",
  },
  {
    name: "Barry Burton",
    game: "Resident Evil",
    image: "/images/barry.jpeg",
  },
  {
    name: "Sherry Birkin",
    game: "Resident Evil 2",
    image: "/images/sherry.jpeg",
  },
  {
    name: "Carlos Oliveira",
    game: "Resident Evil 3: Nemesis",
    image: "/images/carlos.jpeg",
  },
  {
    name: "Steve Burnside",
    game: "Resident Evil Code: Veronica",
    image: "/images/steve.jpeg",
  },
  {
    name: "Alexia Ashford",
    game: "Resident Evil Code: Veronica",
    image: "/images/alexia.jpeg",
  },
  {
    name: "Ashley Graham",
    game: "Resident Evil 4",
    image: "/images/ashley.jpeg",
  },
  {
    name: "Luis Sera",
    game: "Resident Evil 4",
    image: "/images/luis.jpeg",
  },
  {
    name: "Sheva Alomar",
    game: "Resident Evil 5",
    image: "/images/sheva.jpeg",
  },
  {
    name: "Jake Muller",
    game: "Resident Evil 6",
    image: "/images/jake.jpeg",
  },
  {
    name: "Mia Winters",
    game: "Resident Evil 7: Biohazard",
    image: "/images/mia.jpeg",
  },
  {
    name: "Lady Dimitrescu",
    game: "Resident Evil Village",
    image: "/images/dimitrescu.jpeg",
  },
  {
    name: "Karl Heisenberg",
    game: "Resident Evil Village",
    image: "/images/heisenberg.jpeg",
  },
  {
    name: "Mother Miranda",
    game: "Resident Evil Village",
    image: "/images/miranda.jpeg",
  },
];

// ═══════════════════════════════════════════════════════════════════════════════
// PUBLIC ROUTES
// ═══════════════════════════════════════════════════════════════════════════════

// GET / — Home page
app.get("/", async (req, res) => {
  try {
    const games = await Game.find().sort({ releaseYear: 1 });
    const characters = await Character.find();
    res.render("index", { games, characters });
  } catch (error) {
    console.log("Error loading homepage:", error.message);
    res.status(500).send("Unable to load games");
  }
});

// ═══════════════════════════════════════════════════════════════════════════════
// CHARACTERS ADMIN ROUTES  (/characters-admin)
// ═══════════════════════════════════════════════════════════════════════════════

// GET /characters-admin — Show all characters + add form
app.get("/characters-admin", async (req, res) => {
  try {
    const characters = await Character.find();
    // Render with blank form values and no error
    res.render("characters-admin", {
      characters,
      error: null,
      formData: { name: "", game: "", image: "" },
    });
  } catch (error) {
    console.log("Error loading admin page:", error.message);
    res.status(500).send("Unable to load admin page");
  }
});

// POST /characters-admin/add — Add a new character
app.post("/characters-admin/add", async (req, res) => {
  // Trim all inputs
  const name  = (req.body.name  || "").trim();
  const game  = (req.body.game  || "").trim();
  const image = (req.body.image || "").trim();

  // Server-side validation
  if (!name || !game || !image) {
    const characters = await Character.find();
    return res.render("characters-admin", {
      characters,
      error: "All fields (Name, Game, Image) are required.",
      formData: { name, game, image },
    });
  }

  try {
    await Character.create({ name, game, image });
    res.redirect("/characters-admin");
  } catch (error) {
    console.log("Error adding character:", error.message);
    const characters = await Character.find();
    res.render("characters-admin", {
      characters,
      error: "Could not add character. Please try again.",
      formData: { name, game, image },
    });
  }
});

// GET /characters-admin/edit/:id — Show edit form for one character
app.get("/characters-admin/edit/:id", async (req, res) => {
  try {
    const character = await Character.findById(req.params.id);
    if (!character) {
      return res.status(404).send("Character not found");
    }
    res.render("edit-character", { character, error: null });
  } catch (error) {
    console.log("Error loading edit page:", error.message);
    res.status(500).send("Unable to load edit page");
  }
});

// POST /characters-admin/edit/:id — Update a character
app.post("/characters-admin/edit/:id", async (req, res) => {
  const name  = (req.body.name  || "").trim();
  const game  = (req.body.game  || "").trim();
  const image = (req.body.image || "").trim();

  // Server-side validation
  if (!name || !game || !image) {
    const character = await Character.findById(req.params.id);
    return res.render("edit-character", {
      character: { ...character.toObject(), name, game, image },
      error: "All fields (Name, Game, Image) are required.",
    });
  }

  try {
    await Character.findByIdAndUpdate(req.params.id, { name, game, image });
    res.redirect("/characters-admin");
  } catch (error) {
    console.log("Error updating character:", error.message);
    res.status(500).send("Unable to update character");
  }
});

// POST /characters-admin/delete/:id — Delete a character
app.post("/characters-admin/delete/:id", async (req, res) => {
  try {
    await Character.findByIdAndDelete(req.params.id);
    res.redirect("/characters-admin");
  } catch (error) {
    console.log("Error deleting character:", error.message);
    res.status(500).send("Unable to delete character");
  }
});

// ═══════════════════════════════════════════════════════════════════════════════
// START SERVER
// ═══════════════════════════════════════════════════════════════════════════════
async function startServer() {
  try {
    // 1. Connect to MongoDB
    await connectDB();

    // 2. Insert any missing game by title and update image paths of existing records
    for (const gameData of seedGames) {
      await Game.updateOne(
        { title: gameData.title },
        {
          $set: {
            image: gameData.image,
            description: gameData.description,
            releaseYear: gameData.releaseYear,
          },
          $setOnInsert: { title: gameData.title },
        },
        { upsert: true }
      );
    }
    console.log("Games seed check complete!");

    // 3. Insert any missing character by name and update image paths of existing records
    for (const charData of seedCharacters) {
      await Character.updateOne(
        { name: charData.name },
        {
          $set: { image: charData.image },
          $setOnInsert: {
            name: charData.name,
            game: charData.game,
          },
        },
        { upsert: true }
      );
    }
    console.log("Characters seed check complete!");

    // 4. Start listening
    const PORT = process.env.PORT || 3000;
    app.listen(PORT, () => {
      console.log("========================================");
      console.log("        RESIDENT EVIL UNIVERSE          ");
      console.log("========================================");
      console.log(`Website running at http://localhost:${PORT}`);
    });
  } catch (error) {
    console.log("Failed to start server:", error.message);
    process.exit(1);
  }
}

startServer();
