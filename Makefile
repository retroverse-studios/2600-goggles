#   make pages    AI-USE.md and JOURNAL.md as pages of the site (needs ../landing-kit and pandoc)
#   make horse    the horse's two film strips (needs ../picture-cart and ImageMagick)
#   make pairs    the pictures that change when the goggles come off (needs ../picture-cart,
#                 ../picture-house and ../film-to-atari with their films, ffmpeg and ImageMagick)
#   make test     tries the page in Chrome with no window (needs ../picture-cart)
#   make serve    look at it at http://localhost:8603
pages:
	node ../landing-kit/pages.mjs
horse:
	node tools/make-horse.mjs
pairs:
	node tools/make-pairs.mjs
test:
	node tools/test-page.mjs
serve:
	python3 -m http.server 8603 -d site
.PHONY: pages horse pairs test serve
