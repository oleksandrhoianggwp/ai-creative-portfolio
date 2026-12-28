# AI cartoons: director's brief

Two silent vertical cartoons for the Creator room. 1080x1920, 24 fps, 40 to 50 seconds each. The series is called **Through their eyes**: the same moment seen by a person and by an animal.

The format is the current Reels one: a thick outline, simple shapes, no dialogue, one object that carries the story, one twist. Learn from the genre's pacing. Do not copy anybody's characters, scenes or style.

## Rules for both

- The first 2 seconds must raise a question without words.
- Shots last 1.5 to 4 seconds. 14 to 20 shots per film. Vary size: wide, medium, close, point of view.
- Something alive moves in every shot: breath, blink, ear, tail, leaves, light. No frozen slide with a slow zoom. No shot that is only a pan over a picture.
- Characters act. Anticipation before a move, overlap after it, weight on landing. Animate poses on twos (12 poses a second), camera and particles on ones.
- The animal keeps exactly the same design in every shot.
- No lettering inside generated images. At most two short title cards in the film, set as live type. No watermark.
- Keep faces, paws and any title out of the top 220 px and the bottom 400 px, where the Reels interface sits.
- No gore, no weapons, no brand names, nobody real.
- Sound is synthesised in `sound(s)`, see `studio/cartoons/synth.mjs`: a small musical theme that returns at the end, plus foley hitting the exact frame of each action. Sparse beats busy.

## How to build it

- Backgrounds and complex character poses are generated with Codex (built-in image generation, ChatGPT plan, no API key), at most 14 images per film. Same style sentence at the start of every prompt. Make a character reference first and pass it as `reference` in every later shot.
- Parts that have to bend or blink (tail, eyelids, pupils, legs, shadows, grass) are drawn as SVG over the plate or as cut-out parts, in the same outline weight and colours, so nobody can tell which is which.
- For cut-outs ask for a flat pure green background and key it out with sharp into `studio/images/web/<name>.webp` with alpha. Check the edge at full size: no green fringe.
- Use depth: background, middle, character and foreground on separate layers with parallax.

## Film 1: `cat`, "Night shift"

A tuxedo cat, black with a white chest and four white paws, slightly too round. A grown-up asleep in bed. A small flat at night.

What the person sees: a cat staring at an empty corner, knocking a glass over, sprinting through the hall at 3 am. What the cat sees: soft ink-black shadow creatures with pale eyes, creeping towards the bed. He is on guard, and nobody knows.

Two looks, switched on a hard cut. **Person:** dim warm lamp light, brown and plum, ordinary, a little boring. **Cat:** the picture sits inside a wide slit-pupil shape that opens and narrows, colours fall to blues and yellows, the dark becomes bright and readable, every small sound has a visible ripple.

1. Person's view. Cat sits with his back to us and stares into an empty corner. Nothing there. Clock says 3:12.
2. Close on his eyes. Pupils widen. The corner is reflected in them, and it is not empty.
3. Cat's view. The shadow peels off the corner. Two pale eyes open.
4. It moves to the bed. The cat follows, one paw after the other.
5. It reaches for the sleeper's hand hanging off the bed. The cat sees the glass on the table. He pushes it. Slowly. Looking at the shadow.
6. Smash. The shadow flinches and shrinks. Cut to the person's view: broken glass, a cat, a tired person sitting up. The person sighs and lies down again.
7. More shadows in the hall. The chase: the famous 3 am sprint, sofa, wall, corner, shadows scattering. Cut once to the person's view: only a cat running in circles.
8. The last shadow is big. It fills the doorway. The cat is very small. He sits down between it and the bed.
9. The sleeper's hand drops, half asleep, and lands on the cat's head. Warm light spreads from the hand. The big shadow leans back, thins out and is gone.
10. Morning, person's view. Floor swept, cat asleep on his back, all four paws up. The person whispers without words and covers him with a corner of the blanket.
11. Night again. 3:12. He opens one eye. The corner. He gets up. Cut. (The last frame matches the first, so the film loops.)

## Film 2: `squirrel`, "Forgotten"

A red squirrel with one bent ear tip. A park, one old bench, autumn to autumn over many years.

How she sees: a very wide curved world, everything near is huge, people are slow giants moving like weather, and an acorn shines like the only gold on earth.

Look: flat gouache shapes with a thick dark-russet outline and paper grain. Autumn orange, moss, cold pink sky. Winter is blue-grey and empty. No resemblance to the cat film.

1. One acorn, huge, gold, in the grass. A giant shoe comes down in slow motion beside it.
2. Her view: the shoe, the sky, the giants. She times it, dashes between two steps, takes the acorn.
3. She sits up and checks left, right. Nobody. She buries it, pats the ground, puts one leaf on top, moves the leaf slightly, satisfied.
4. In her head, a map: the park from above, a cross on the spot. Then many crosses. She is proud.
5. She turns round, a leaf falls past her nose, and one by one all the crosses blow off the map.
6. Winter. Hungry. She digs. Nothing. She digs again. The holes make a long line in the snow. Hold on a small animal in a big white park.
7. An old person on the bench sees her, opens a paper bag and puts one nut on the snow. She takes it. They sit at two ends of the bench.
8. Spring. In the forgotten place, under one flat leaf, something green pushes up.
9. Years in one unbroken shot. The camera holds still: sapling, young tree, oak. Seasons flick past. The bench ages. The person on it is there, then is not there, then a child sits in the same place.
10. Autumn. Another young squirrel, same bent ear tip, sits on the branch of that oak. An acorn drops past her.
11. It lands in the grass, huge, gold. A giant shoe comes down beside it. (Last frame matches the first.)
