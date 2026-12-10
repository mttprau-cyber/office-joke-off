# The One-Sentence Office Joke-Off

One original office-life joke, written as a single sentence.

## The joke

> Our daily stand-up is fifteen minutes of nine grown adults taking turns saying 'same as yesterday' like hostages reading a prepared statement.

142 characters.

## Intent

The setup is the most relatable ritual in modern office life — the daily stand-up
where everyone reports the same status as the day before. Calling the attendees
"grown adults" sharpens the absurdity before the turn: these are adults, yet each
one delivers the same line like a hostage reading a prepared statement. The laugh
comes from recognising your own meeting in the image — the same words, the same
flat delivery, nobody saying what they actually think.

## Run

Requires Node 22.18 or later:

```sh
node --experimental-strip-types main.ts
```

(On Node 22.18+ plain `node main.ts` also works.) The program writes the joke to
`/output/entry.txt`, creating `/output` if needed.
