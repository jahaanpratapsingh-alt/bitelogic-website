# BiteLogic website photography sources

Checked 10 December 2026. These are real stock photographs used as illustrative hospitality imagery, not customer testimonials, endorsements, or photographs of BiteLogic client deployments. No generative image creation or generative edits were performed.

## Included files

| File | Photographer / source | Original asset page | Delivered dimensions | Suggested use |
| --- | --- | --- | --- | --- |
| `public/photos/restaurant-service.jpg` | Anil Sharma / Pexels | https://www.pexels.com/photo/waiter-serving-plated-food-and-beverage-indoors-30622044/ | 1600 × 1067 | Service and restaurant introduction; warm dark surroundings, server to the right |
| `public/photos/barista-coffee.jpg` | Mizuno K / Pexels | https://www.pexels.com/photo/close-up-of-barista-hands-preparing-coffee-13735956/ | 1000 × 1500 | Café or loyalty panel; close-up of hands and coffee |
| `public/photos/open-kitchen.jpg` | Quang Nguyen Vinh / Pexels | https://www.pexels.com/photo/a-waitress-putting-silverware-on-the-countertop-12387884/ | 1600 × 1068 | Kitchen workflow or operations; broad service-counter composition |
| `public/photos/chef-at-work.jpg` | Muhammad Rahiman Abdulmanab / Unsplash | https://unsplash.com/photos/chef-preparing-food-in-a-dimly-lit-kitchen-sthiQQhmljg | 1600 × 1067 | Kitchen/management hero; genuine warm amber kitchen photograph |

The images were downloaded through their official image hosts, then uploaded through the Adobe connector's documented upload route. Adobe Photoshop `image_crop_and_resize` prepared each final JPEG at the dimensions above. All four results were inspected using Adobe's image preview tool before downloading and installing them. Local dimension checks found that the open-kitchen output is 1600 × 1068 (the tool metadata reported 1067); the one-pixel proportional-rounding difference is preserved. Service, open kitchen and coffee were proportional resizes; the chef image received a minimal 11-pixel horizontal crop before resizing to the requested 3:2 format. No generative fill, expansion, synthetic people or local pixel editing was used. Responsive CSS object-fit/object-position handles final page presentation.

The source images remain available at their original provider pages. Processing asset IDs in the user's Adobe account are:

- Service input: `urn:aaid:sc:AP:7e066791-a6cf-4a6d-9a64-d5abaa01a7bc`
- Chef input: `urn:aaid:sc:AP:9c9ea174-0d08-4c8c-b33f-43d54a54f78f`
- Open kitchen input: `urn:aaid:sc:AP:e48013c8-c791-4298-8984-b49a2eeda7fc`
- Coffee input: `urn:aaid:sc:AP:2bab2c2f-ec50-4bbc-bf87-a1144da03452`

## License and provenance

Pexels license: https://www.pexels.com/license/

The Pexels license allows website and marketing use. Credit is appreciated but not required. Do not imply endorsement by the people or businesses shown, or present them in a negative/offensive context. Do not use these stock photos as trademarks or standalone stock redistribution.

Unsplash license: https://unsplash.com/license

The Unsplash license permits free commercial use. Credit is appreciated but not required. The original asset page labels this image free under that license.

Authenticity evidence: the selected pages identify the images as photographs and name their photographers. The service image has Canon EOS 5D Mark IV metadata and a June 2023 capture date. The barista image has Sony ILCE-7M3 metadata and an August 2021 capture date. The Unsplash image lists a NORITSU KOKI film-processing source. Both providers' current policies prohibit generative AI contributions:

- https://help.pexels.com/hc/en-us/articles/27453505326873-Can-I-upload-generative-AI-photos-and-videos-to-Pexels
- https://help.unsplash.com/en/articles/2534415-unsplash-submission-guidelines

These are sourced photographic assets, with no per-image forensic certification implied.

## Adobe search status

Adobe was initialized and searched first as requested. The user's Creative Cloud restaurant-photo search returned no matching files. Adobe Stock returned free collection photographic candidates with `isGenTech: false`, including:

- `628200890` — Chef in restaurant kitchen at stove and pan cooking flambe on food — 9504 × 5408, pricing free.
- `244660144` — Chef cooking food in the kitchen, Chef preparing food — 3734 × 1875, pricing free.
- `220396085` — cooking food, profession and people concept - happy male chef cook with pot and frying pan at restaurant kitchen — 3968 × 2549, pricing free.

No Adobe Stock asset was licensed. The Adobe Stock skill requires explicit user approval of exact asset IDs before licensing, even when a search result is marked free. The included photographs were sourced from Pexels/Unsplash and processed with Adobe Photoshop, as recorded above. Do not represent them as Adobe Stock photography.
