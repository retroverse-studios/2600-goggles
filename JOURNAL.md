# Journal

What was asked, what came back, what was turned down and why, in the order it happened. Newest at the bottom. Michael's words are shortened and tidied. "The model" is the generative AI model in the session.

## 2026-12-22, session 1: the idea and the page

### 1. A world where everything came out of a 2600

Michael had Binary to Atari, Picture Cart and Cartwright, with Song to Atari on the way, and asked whether they should share a landing page: a world where all output came from an Atari 2600. He also wanted to show a film on the console without an ARM chip in the cartridge, and remembered the telnet address that played Star Wars in text.

The model said yes to the page, and suggested arranging it by what the visitor has (a photo, a song, a film) and not by tool. It suggested the name 2600 Goggles, from Michael's own words.

### 2. Two films, not one

Michael asked about using MovieCart, by Lodef Mode, instead of starting again: is its GPL 2 licence good or bad, and should we fork it? He also asked for a film streaming all day from his own server.

The model looked at the repository. MovieCart is active, with a new version in December 2025 and a fix in January 2026. It needs its own cartridge hardware, and a 30-second film in its format is about 4.5 MB, too big for an ordinary cartridge file. The encoder's main source file carries a second licence that allows its use only with TouchDesigner. So: no fork. The model's plan for Film to Atari was our own converter that can save both an ordinary cartridge and a MovieCart file.

### 3. The page

The top of the page is Muybridge's galloping horse, cut from the 1878 plate and converted by Picture Cart's own code. Four treatments were compared. The 96-wide picture was sharper but small on the screen; the 40-wide one filled it and still read as a horse. Grey looked dull, so the sky became a sunset in bands, one of the console's best-known tricks.

Taking the goggles off changes the whole page, not only the film.

### 4. The model's mistakes

- It said earlier in the day that it could not tell which chip MovieCart uses. The repository says: a Microchip dsPIC33.
- Its first run of the horse program failed because the shell passed two settings as one.

### 5. Publishing, and films get their own session

Michael chose to publish, and to build Film to Atari on MovieCart: the hard work is done, and that is how open source works. So MovieCart files come first and an ordinary cartridge later. The converter will still be our own, because of the encoder's second licence. That work moves to a session of its own.

### 6. The ordinary cartridge after all

Michael asked whether MovieCart is hardware. It is: a cartridge with a card slot and a small processor that feeds the console. The model should have said what that meant for his own consoles before he chose. It then suggested an ordinary cartridge first. Michael agreed and saw a simpler way: Picture Cart already converts one picture, so convert the film frame by frame and join them, with no MovieCart at all. That is now the plan.

### 7. Film to Atari and the picture house open

Film to Atari was built in a session of its own and went live with the horse playing from a cartridge; that session changed its card here. The All-Day Picture House was built the same day, runs on Michael's own server, and now has a section of its own with the line to type.

### 8. Look, watch, listen first

Michael asked for the picture house to come above Cartwright and Title Cart: looking, watching and listening are what the page is about, and those two belong but matter less here. The songs moved up as well, and the two workshop tools have a section of their own below.

### 9. Song to Atari goes live

Song to Atari was built in a session of its own, and Michael put it live. It moves from "Coming soon" to the top of the listening section, above Two Voices. Film to Atari stays under "Coming soon" while he works on how its films look; its card now says that six films play.

### 10. Film to Atari joins the watching section

Michael said Film to Atari is live. It has six films to watch or save, so it moved up beside the picture house, and "Coming soon" is gone from the page. Converting a visitor's own clip is not built yet, and the page says it comes later.

### 11. Switchbox Radio, with a note

Michael asked for the radio station to be on the page too, with a note that it plays more than Atari sound. It has a line at the end of the listening section.

### 12. A review: your own things first

Michael asked for a review of the page. The model found that the best offer, bringing something of your own, was hard to find: two of the four converters were further down. Michael agreed to its list. The four now sit together at the top, with a button that goes to them. Watching and listening are for enjoying what is already made. Sections are named after what they hold. The caption no longer says 40 blocks is all the console can draw, since Film to Atari draws 96. The tools now link back here.

### 13. The goggles work on the other pictures

The last idea from the review: taking the goggles off now changes six more pictures into what they came from. The Earth is NASA's photo, the outlaw, the dancer and the moon are the film frames, the coloured dots are the photo of the horse, and the song is written music. A second button follows the visitor down the page.

Picture Cart's lighthouse gave way to the Earth, which is a real photo and what Picture Cart now opens with. The Earth took three tries: stretched, then small and grey, then close up in 40 blocks. The test caught the second button failing on a phone after a fast scroll.

## 2026-12-23, the trailer

Made with Trailerwright by recording this page, the converter pages and the cartridges they make. The paintings, music and voice were made with generative AI models. A button beside the first one plays it where the horse is.
