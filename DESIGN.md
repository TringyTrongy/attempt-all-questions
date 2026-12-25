---
name: Attempt All Questions
description: An exam paper on grey newsprint, marked in red as it is answered.
colors:
  paper: "#e6e9e6"
  ink: "#17191d"
  pen-red: "#c8102e"
  link-blue: "#1c3f9e"
  margin-pink: "#d4707f"
  pen-red-on-ink: "#ff9aa8"
  hover-grey: "#d3dad9"
  hover-ink: "#3a3f47"
  row-rule: "#9aa19f"
typography:
  display:
    fontFamily: "Tiro, 'Noto Serif', 'Nirmala UI', serif"
    fontSize: "clamp(2.3rem, 7.1vw, 6rem)"
    fontWeight: 400
    lineHeight: 1
  headline:
    fontFamily: "Tiro, 'Noto Serif', 'Nirmala UI', serif"
    fontSize: "1.7rem"
    fontWeight: 400
  title:
    fontFamily: "Tiro, 'Noto Serif', 'Nirmala UI', serif"
    fontSize: "1.5rem"
    fontWeight: 400
    lineHeight: 1.3
  body:
    fontFamily: "Tiro, 'Noto Serif', 'Nirmala UI', serif"
    fontSize: "1.1875rem"
    fontWeight: 400
    lineHeight: 1.5
  margin-note:
    fontFamily: "Tiro, 'Noto Serif', 'Nirmala UI', serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.45
  score:
    fontFamily: "Kalam, cursive"
    fontSize: "6.5rem"
    fontWeight: 700
    lineHeight: 1
  remark:
    fontFamily: "Kalam, cursive"
    fontSize: "1.9rem"
    fontWeight: 700
    lineHeight: 1.25
  tab-mark:
    fontFamily: "Kalam, cursive"
    fontSize: "1.3rem"
    fontWeight: 700
    lineHeight: 1
rounded:
  none: "0"
components:
  set-tab:
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0 1rem"
    height: "2.9rem"
    width: "6.4rem"
  set-tab-hover:
    backgroundColor: "{colors.hover-grey}"
  set-tab-current:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  option:
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.none}"
    padding: "0.55rem 0.6rem"
    height: "2.9rem"
  option-hover:
    backgroundColor: "{colors.hover-grey}"
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.none}"
    padding: "0 1.4rem"
    height: "3.1rem"
  button-primary-hover:
    backgroundColor: "{colors.hover-ink}"
  button-secondary:
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0 1.4rem"
    height: "3.1rem"
  button-secondary-hover:
    backgroundColor: "{colors.hover-grey}"
---

# Design System: Attempt All Questions

## Overview

**Creative North Star: "The Marked Answer Paper"**

The page is an exam paper and then the same paper handed back. Before an answer it is print: grey newsprint, black serif, double rules, a pink margin line. After an answer the examiner has been over it with a red pen and written in the right margin. The paper is strict and the examiner is dry.

The system is flat and square. Structure comes from rules, columns and alignment. Colour is rationed by who is speaking: the printer uses ink, the examiner uses red, a link is blue, and pictures arrive only once a question has been answered.

**Key Characteristics:**
- A printed paper with a marking margin, one question to a row.
- One serif for everything printed, one handwriting face for marks.
- Hand-drawn SVG ticks, crosses and rings that draw themselves once.
- No radius, no shadow, no gradient.

## Colors

Grey paper and near-black ink, with one red and one blue that each have a single job.

### Primary
- **Examiner's Red** (pen-red): ticks, crosses, the ring round the right letter, the line through a wrong answer, the marks on the set tabs, the total and the full-paper remark.
- **Red on Ink** (pen-red-on-ink): the same pen on the filled, current set tab, where the darker red would not read.

### Secondary
- **Link Blue** (link-blue): text links. They turn ink on hover.

### Neutral
- **Newsprint** (paper): the only page background, also the text on ink fills and the browser theme colour.
- **Ink** (ink): text, rules, borders, filled controls and the focus outline.
- **Margin Pink** (margin-pink): the vertical margin line beside the questions.
- **Hover Grey** (hover-grey): the wash under a hovered option, tab or outlined button.
- **Hover Ink** (hover-ink): the hovered filled button.
- **Row Rule** (row-rule): the hairline between questions on narrow screens.

### Named Rules
**The Red Pen Rule.** Red is only the examiner's. Never use it for decoration, headings, buttons or errors in the interface.

**The Blue Link Rule.** Blue means a link and nothing else. Set tabs are links drawn as controls, so they stay ink.

**The Answer First Rule.** Picture colour appears only after its question is answered.

## Typography

**Paper Font:** Tiro Telugu, Latin subset, roman and italic (with Noto Serif, Nirmala UI, serif)
**Pen Font:** Kalam 700 (with cursive)

**Character:** A sober book serif that reads as print, against a handwriting face that reads as someone marking it. Fonts are self-hosted WOFF2 with `font-display: swap`. Indian scripts fall through to the fallbacks.

### Hierarchy
- **Display** (400, uppercase, centred, balanced): the paper's title, once.
- **Headline** (400): section headings.
- **Title** (400, hanging question number): each question. 1.375rem on narrow screens.
- **Body** (400): rules, options, prose. 1.125rem on narrow screens.
- **Margin note** (400): the reason and the link beside an answered question; also the footer size.
- **Italic** (400): the subtitle, the "1 mark" note and the progress line.
- **Score, remark, tab mark** (Kalam 700, red): marks and the final verdict.

### Named Rules
**The Two Hands Rule.** Marks and the examiner's verdict are in Kalam. Printed matter and the explanations are in Tiro. Headings are never bold.

## Layout

One centred column, 76rem at most, padded `clamp(1.1rem, 4vw, 3.4rem)` at the sides. It runs header, paper, marks obtained, syllabus, footer.

The header is a two-column grid: time at the left, maximum marks at the right, everything else spanning and centred. The numbered rules sit in a 36rem measure.

The paper is two columns per question: the question and its options, then a marking margin of `min(23rem, 34%)`. A 2px pink line runs down the boundary. Options sit two by two. The margin keeps a 12rem minimum height so answering does not collapse the row.

The syllabus is a multi-column list (up to four, 13rem each). Prose stays within 44rem to 48rem.

**Narrow screens (820px and below):** the margin line goes, each question stacks with its marking underneath and indented to the text, options become one column, the four set tabs share one row, and a hairline separates questions.

## Elevation & Depth

Flat. There are no shadows and no raised surfaces. Separation is by 3px double ink rules between major parts, hairlines between rows, and the hover wash for state.

## Shapes

Square corners everywhere. Controls are outlined with a 1.5px ink border; the score sits on a 1.5px ink line. The only curves are the pen's: round-capped, round-jointed red strokes. Tick and cross are 4.5 units wide; the ring is a thinner, open, slightly irregular loop at a constant 2.4px that overlaps the option letter.

## Components

### Buttons
Printed boxes, not app buttons.
- **Primary** (next set): ink fill, paper text. Hover lightens to Hover Ink.
- **Secondary** (copy, write again): 1.5px ink outline, no fill. Hover washes grey.
- **Focus:** 3px ink outline, offset 2px, on every control and link.
- **Feedback:** the copy button's own label reports success or failure.

### Set tabs
Four outlined links. The current set is filled ink. A finished set shows its mark beside the name in Kalam red. Hover washes only the tabs that are not current.

### Question and options
- **Unanswered:** lettered options with no borders; hover washes the row. The margin reads "1 mark" in italic at the right.
- **Answered:** the right letter is ringed; a wrong choice is struck through with a 2px red line. Options stay focusable, are marked `aria-disabled`, take the default cursor and no hover.
- **Words for marks:** screen-reader text states right, wrong and the correct letter, so colour and drawing are never the only signal.

### The marking margin
The signature. A large tick or cross floats at the top left, then a 640 by 336 picture at full margin width, then the reason and a "Try it" link.

### Marks obtained
A centred block closed by double rules. The total is a large red Kalam figure above a short ink line, followed by "out of 7". The progress line is italic ink until the paper is full, when it becomes the red remark and the actions appear.

### Motion
Only the pen moves. A newly marked stroke draws in 0.32s on `cubic-bezier(.3,.7,.3,1)`; the cross's second stroke starts at 0.24s and the ring at 0.45s. Marks restored from a reload or a tab change appear already drawn. Under reduced motion everything appears at once and scrolling is instant.

## Do's and Don'ts

### Do:
- **Do** keep new marking, pictures and reasons in the right margin, leaving only the ring and strike-through on the option itself.
- **Do** separate parts with rules and space.
- **Do** keep controls at least 2.75rem tall.
- **Do** pair every mark with words a screen reader can say.

### Don't:
- **Don't** add radius, shadows, gradients or cards.
- **Don't** use red for anything the examiner did not write, or blue for anything that is not a link.
- **Don't** set printed text or explanations in Kalam, or embolden headings.
- **Don't** animate anything but the pen.
- **Don't** show a picture before its question is answered.
