# Classroom Activities

Open `index.html` in any browser. Every page works straight from the folder (double-click) and from GitHub Pages, with no server and no internet needed.

## What's where

- `index.html`: the landing page with every activity
- `games/`: the maths games (Brainy Fish, Addition Paths, Clear the Board, Hit a Winner, Lucky 7, Make 10, Tradesmen, 25 Hold'em, Greedy Pig, Make 100, Multo, The Nasty Game, Prison Break, Pumpkin Patch, Same Sum, Top and Bottom, Beat the Teacher, Place Value Blocks)
- `activities/`: Card Flipper, Number Machine, Group Creator and Item Sorter (rebuilt from `myEngine`), and the Hundreds Chart
- `assets/`: compressed pictures (WebP), sounds, self-hosted fonts, and `kit.css` / `kit.js` (shared styles and dice used by the newer games)

## Linking to one version of a game

Add the version name after a `#`, for example `games/lucky-7.html#counting-back` or `games/clear-the-board.html#three-dice`. The version buttons on the landing page use these links.

## Item Sorter files

Use **Make your own** in Item Sorter, or open a `.json` file in the same format as the old `myEngine/activities` files:

```json
{
  "title": "States of Matter",
  "categories": ["Solid", "Liquid", "Gas"],
  "items": [
    { "type": "text", "content": "Ice", "answer": "Solid" },
    { "type": "image", "content": "https://example.com/steam.png", "answer": "Gas" }
  ]
}
```

## Saved data

Group Creator class lists and your own sorts are saved in the browser on that computer (localStorage). Group Creator still reads the list saved by the old myEngine version.
