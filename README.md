# Attempt All Questions

An exam paper about things you've seen all your life. Why does a vada have a hole? What makes the plink when a drop hits a puddle? Seven questions, one mark each, no negative marking.

**[Start writing](https://tringytrongy.github.io/attempt-all-questions/)**

![Answers on an exam paper are ticked and crossed in red pen, with a picture and a reason under each.](media/attempt-all-questions.gif)

There are four sets of seven. Every answer links to a page where you can try it yourself, and together the four sets cover all 28 pages I built in one night with Claude Code.

You can link to a set: add `#a`, `#b`, `#c` or `#d`.

## How it works

`src/paper.js` holds the questions, the marking and the examiner's remarks. The tests check that each set has seven questions, each build appears once, no letter is right too often, and every picture and link is there.

Plain HTML, CSS and JavaScript, with no build step. `npm start` serves it and `npm test` runs the tests.

## Limits

- Where an answer says "my model" or "my calculation", it comes from a simulation with numbers I chose. The README of each page says which, and lists its sources.
- Your answers stay in this browser tab and are not sent anywhere. Close the tab and you get a fresh paper.
- I wrote the wrong options for fun. Some of them may be a little bit right.

Built with Claude Code. Fonts: Tiro Telugu and Kalam, both under the Open Font License. Code: MIT.
