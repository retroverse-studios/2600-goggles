# How AI is used to make 2600 Goggles

Some people in the Atari 2600 scene would rather not use or support things made with AI. This page is here so they can decide with the facts in front of them. It will be updated as the work goes on.

This is about the front page only. Each tool it links to has a statement of its own.

## What generative AI models did

- **Plan.** Suggested the shape of the page, a list that starts from what the visitor has, and the switch that takes the goggles off.
- **Code.** Wrote the page, its styles, the program that makes the galloping horse, and the tests.
- **Art.** Chose the sunset colours behind the horse. Drew the icon, and wrote out Ode to Joy as music.
- **Trailer.** Made with [Trailerwright](https://github.com/retroverse-studios/trailerwright): models wrote the words and the shot list, painted the pictures between the recorded scenes, made the music and spoke the narration.
- **Text.** Wrote the page's words, the README, the journal and this file.

## What I did

The idea is mine: a world where everything came out of an Atari 2600, with my conversion tools gathered in one place, and a film playing all day for anyone who connects. I decided what to build now and what to list as coming soon. [`JOURNAL.md`](JOURNAL.md) records the decisions as they happen.

## What AI did not make

- The horse. Eadweard Muybridge photographed it in 1878. Picture Cart's converter turned the photographs into 2600 pictures.
- The photo of the Earth, by the crew of Apollo 8 (credit: NASA), and the stills from three old films.
- *Drunken Sailor*, a traditional song. The recording is from our own Two Voices cartridge, which was made with AI help.
- The knowledge of the hardware that all of this rests on.

## How the work is checked

I check the work by using it. I do not review the code line by line; the automated checks below do that job.

`make test` opens the page in Chrome with no window, at desk and phone sizes. It checks that the film plays and pauses, that the goggles come off and go back on and the other pictures change with them, that every picture and inside link is there, that nothing scrolls sideways, and that the page asks no other site for anything.

Mistakes may remain. If you find one, please [open an issue](https://github.com/retroverse-studios/2600-goggles/issues) or send a pull request.

## The project history

Commits a model helped with carry a co-author line, from the first one on. Treat the whole project as made with AI help.

More of this kind of work is at [2600.retroverse.studio](https://2600.retroverse.studio/) and [worlds.retroverse.studio](https://worlds.retroverse.studio/), and the way of working is the subject of the book [*Design the Game, Direct the AI*](https://michael-borck.github.io/design-the-game-direct-ai/).
