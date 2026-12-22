# 2600 Goggles

*Imagine everything reached you through an Atari 2600.*

The front page for the RetroVerse Studios tools that take something you already have and turn it into its Atari 2600 version. The tools live in their own repositories; this one holds only the page. It is at <https://2600-goggles.retroverse.studio/>.

| You have | Tool | State |
| --- | --- | --- |
| A photo | [Picture Cart](https://picture-cart.retroverse.studio/) | Live |
| Any file | [Binary to Atari](https://binary-to-atari.retroverse.studio/) | Live |
| A game idea | [Cartwright](https://cartwright.retroverse.studio/) | Live |
| An old game with no title screen | [Title Cart](https://title-cart.retroverse.studio/) | Live |
| A song, or a hum | [Song to Atari](https://song-to-atari.retroverse.studio/) | Live |
| A film clip | [Film to Atari](https://film-to-atari.retroverse.studio/) | Live with eight films, and [your own clip](https://film-to-atari.retroverse.studio/make.html) |
| A terminal window | [The All-Day Picture House](https://picture-house.retroverse.studio/) | Live |

[Two Voices](https://two-voices.retroverse.studio/), the singalong cartridges, is there as an example of what comes out.

## Working on it

`site/` is the whole site, served as it stands. `make serve` shows it, `make test` tries it in Chrome, `make pages` rebuilds the AI statement and journal pages, `make horse` rebuilds the film at the top, and `make pairs` rebuilds the pictures that change when the goggles come off. The [Makefile](Makefile) says what each one needs.

## Credits

The horse is from Eadweard Muybridge's *The Horse in Motion* (1878), in the public domain, from [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:The_Horse_in_Motion_high_res.jpg).

The Earth is [Earthrise](https://images.nasa.gov/details/as08-14-2383), taken by the crew of Apollo 8 in 1968. Credit: NASA, which does not endorse this project. The film stills are from *A Trip to the Moon* (1902), *The Great Train Robbery* (1903) and the Lumière *Serpentine Dance* (about 1899), all in the public domain.

## Who made this, and how

I have followed the Atari 2600 scene for years and I am not an expert on this machine. The people who worked out the hardware, wrote the emulators and shared what they knew are.

The page, its code and its words were written by generative AI models under my direction. [`AI-USE.md`](AI-USE.md) has the details.

## Licence

[MIT](LICENSE). This project is not made or approved by Atari.
