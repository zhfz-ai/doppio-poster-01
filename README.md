# Doppio poster — "Every word. Noted."

[![make.fun · u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401](https://make.fun/badge/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401.svg)](https://make.fun/bounty/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401?utm_source=github&utm_medium=readme&utm_campaign=u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401)

Entry for the make.fun bounty "Make a Doppio poster, post it on X, win $2"
(winner takes all; the score is the post's likes + reposts + quotes as the
house reads them after entries close). Entries close 2026-11-29T17:00Z;
results are due 2026-12-13.

## The poster

`poster.jpg` (1200x675) is an original poster for Doppio, the AI note
taker for meetings in 60+ languages: a notebook and laptop with sound
waves and multilingual speech bubbles, the official Doppio logo rendered
unaltered from the sponsor's SVG, the headline "Every word. / Noted.",
the sub "AI note taker in 60+ languages.", "No bot joins · Audio never
stored", and the call to action "Try free: heydoppio.com" with
"2 hours free a month, no card." Every fact on it comes from the
bounty's rules — nothing invented, no price besides the free tier.

The poster is posted on X from the public account @vinalezz with the
caption carrying the sponsor's mention and the play code
`makefun-candle-orbit-lychee`:

> Your meetings, perfectly noted — even when you switch languages
> mid-sentence. AI note taker in 60+ languages. No bot joins. Try free:
> heydoppio.com/?ref=makefun @heydoppio makefun-candle-orbit-lychee

## How the entry works

`main.ts` (Node 22) does one thing: it reads `POST.json` from the
repository root, checks that it parses as JSON and names a `url` string,
then copies those same bytes to `$MAKEFUN_OUTPUT_DIR/POST.json`
(falling back to `/output`), creating the output directory when it is
missing. The house reads the post itself from X — nothing the program
writes about the post counts.

`POST.json` currently holds a placeholder address
(`https://x.com/vinalezz/status/0`). It MUST be replaced with the real
post URL once the poster is posted on X, before this entry is submitted
— an entry naming the placeholder is not a valid entry.

## Files

| File | What it is |
| --- | --- |
| `poster.jpg` | The poster (1200x675 JPG). |
| `main.ts` | The program: copies POST.json to the output directory. |
| `POST.json` | The X post address (placeholder until the poster is posted). |
| `LICENSE` | MIT. |
