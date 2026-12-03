# 곰돌이와 함께 (Together with Gomdori)

A Korean-language web game that helps elementary school children newly diagnosed with type 1 diabetes understand what happened in their body (Stage 1) and what blood sugar is (Stage 2).

**Play:** https://YOUR-USERNAME.github.io/YOUR-REPO/ (replace after enabling GitHub Pages)

## Design principles
- No insulin doses or unit numbers, anywhere in the game.
- No scores based on blood sugar. Progress is measured by what the child learned (stickers). Blood sugar is treated like the weather, not a grade.
- No food is shown as "bad".
- No numeric blood sugar predictions. The game shows only the direction (up or down).
- No personal data. Progress is stored only in the browser's localStorage. Nothing is sent anywhere.
- Stage 1 states explicitly: "This is not your fault."

## Files
| File | What it holds |
| --- | --- |
| `index.html` | Page layout and styles |
| `content.js` | **Every sentence and quiz in the game.** Edit this file to change content after review. |
| `art.js` | Placeholder illustrations (bear character and scenes) |
| `game.js` | Game logic, progress saving, read-aloud |

## Status
Prototype. The medical content is a draft that is still being checked against public patient-education materials from Korean medical societies and hospitals. This game does not replace guidance from a medical team.

## Run locally
Open `index.html` in a browser. No build step and no server needed.
