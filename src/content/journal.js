// Publish one entry per month. The homepage puts the newest month first.
// Items can have any label, with an optional link and a note in your own words.
export const monthlyNotes = [
  {
    month: "2026-12",
    title: "What happens on the next pass?",
    intro: "I’ve been reading about looped transformers. What caught my attention was how much a model can do by running the same layers again with the same weights.",
    items: [
      {
        label: "Reading",
        title: "What a looped transformer actually does inside its loop",
        url: "https://drhb.github.io/blog/posts/looped-transformers/",
        note: "I liked the three-table lookup example. You can see what the model would answer if it stopped after each pass. It made me wonder how a model could learn when it’s done.",
      },
      {
        label: "Research",
        title: "Looped Weight-Space Programming",
        url: "https://mbzuai-oryx.github.io/LoopedWSP/",
        note: "Claude struggled to find the shortest path through a maze, then wrote the weights for a small transformer that could. The interactive demo lets you watch the search spread from the goal, one cell at a time.",
      },
    ],
  },
  /*
  {
    month: "2026-12",
    title: "A title for the month",
    intro: "An optional short introduction.",
    items: [
      {
        label: "Trying",
        title: "Something new I tried",
        note: "What I tried and what surprised me.",
      },
      {
        label: "Reading",
        title: "Title of an article",
        url: "https://example.com/article",
        note: "What stuck with me or what I disagreed with.",
      },
    ],
  },
  */
];

export const interests = ["Hockey", "Golf", "Endurance running", "Rock music"];

// Optional. Shown when Spotify has no track to share.
export const listeningPick = null;
// Example: { title: "Album or track", artist: "Artist", url: "https://open.spotify.com/..." }
