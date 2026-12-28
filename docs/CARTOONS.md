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

# Second set: "Small kindnesses"

Three more films, 35 to 50 seconds each. All rules above apply (hook in 2 seconds, something alive in every shot, acting with anticipation and weight, safe areas, no lettering in images, sound in code), with these changes.

Studied for pacing only: three current friendship and comparison reels. What they teach: one plain device per film (an object that comes back, a favour that comes back, a split screen), no wasted second, a turn in the last quarter, a big readable silhouette at phone size. What we do not take: their faceless white figures, their labels and speech boxes, their characters, places, plots or colours.

The people in these films are ours: rounded, slightly heavy bodies, big coats, small dot eyes, a drawn nose, real eyebrows, different ages and skin tones. They have faces and the faces act. Every recurring person is one vector rig in code, so the design never drifts. Generated images are for places, props and textures. No two of the three films may look alike.

At most one title card per film, live type, one to three words.

## Film 3: `umbrellas`, "Two umbrellas"

Device: a horizontal split screen and one unbroken side-scrolling walk. No cuts until the turn. Both halves are the same street at the same moment, in the same rain. Two neighbours leave the same door, one above, one below, with the same kind of umbrella: yellow above, red below.

Look: two-ink print. Petrol blue and coral on cream paper, coarse halftone in the shadows, misregistered edges, thick soft outline. The yellow and the red of the umbrellas are the only other colours. Rain is drawn as slanted cream strokes.

1. Two identical doors open. Two umbrellas pop open on the same beat. They step out together.
2. Above: he keeps the umbrella low and walks past a wet dog. Below: she tips hers over the dog and gets a wet shoulder. The dog comes along.
3. A busker whose guitar is getting soaked. A child with a paper boat. An old man with a loaf under his coat. Above, each is passed by, and the walker is perfectly dry. Below, each gets a place under the umbrella, and she is pushed further and further out until only her hand is still under it. She is soaked and it is funny, not sad.
4. Both halves reach the bridge. The wind arrives: a slow lean, then a gust. Both umbrellas turn inside out on the same frame and fly off, one yellow, one red, crossing the split line. That is the turn.
5. Above: one person, small, in a wide empty rain. He looks at his hand.
6. Below: a pause. Then the guitar case goes up over her, then the loaf paper, the coat, the paper boat as a hat, the dog leaning on her legs. A roof made of everybody. The busker plays.
7. The people below look up at the dividing line. A hand reaches through it. The line bends, breaks and is gone; the two streets become one picture. He steps in under the roof. The dog shakes and wets everybody.
8. Rain thins. Wide shot, one lump of people crossing the bridge in step. Two umbrellas sail down the river, side by side.

## Film 4: `tugs`, "Two tugs"

Device: one object through a whole life, and a question the viewer keeps asking: who is at the other end? A tin can on a red string that runs out of a window and over the roofs. Two tugs mean "I'm here".

Look: an old city courtyard at dusk, cut open like a doll's house. Deep indigo and plum outside, mustard and amber windows, thick dark-blue outline, grain like a children's lithograph. The string is the only red in the film until the end.

1. Night. A lonely child at a window. A tin can on a red string swings in from the dark and taps the glass.
2. The child tugs twice. Pause. The string tugs back twice. The whole face changes.
3. Years, always the same window and the same framing, match cuts on the can: a fever under blankets, tug tug. A teenager with a slammed door behind, tug tug. A bad letter. A first dance in the kitchen, and this time the good news is sent out, tug tug. A baby, held up to the can. An empty chair at the table. Every time, two tugs come back. Weather, wallpaper and lamp change, the can gets dents and a patch.
4. Old now, same window. Tug tug. Nothing. Again. Nothing. Hold it.
5. Coat on. The old person follows the string: over the roofs, past washing, through an attic, across the square, always the red line ahead.
6. It ends at a window: a can like ours, and tied to the same can, a second string that runs on to the next house. And from there another. Nobody had been at the end. Everybody had been in the middle, passing it on.
7. The knot here has slipped. That is why it went quiet. Old hands tie it again. Two tugs.
8. Pull back over the whole city: window after window lights up along one red line, tug tug running through it like a wave, until it comes round.
9. Back home. Across the courtyard a new child sits alone at a dark window. The old person ties a string to a can, swings it. It taps the glass. (Same framing as the first shot, seen from the other side.)

## Film 5: `walls`, "Over the wall"

Device: a favour that comes back. A small person, a tall person and walls. The film only ever moves from left to right.

Look: daylight, huge flat walls, a lot of empty space. Gouache with dry brush edges: chalk white, pistachio, brick rose, butter yellow, a strip of ultramarine sky. Long blue shadows. Thin people against big shapes, warm brown outline.

1. A very high wall fills the frame. A small child jumps, jumps again. Not even close. From behind the wall: light, gulls, something wonderful.
2. A mother with a big coat puts her bag down and lifts the child on her shoulders. The child looks over. We see only the face, lit from the other side, and the hands telling her what is there. She listens and nods. She asks with her eyes. The child tells it bigger.
3. Next wall, a bit higher, the child a bit older. She stands on her toes. Next: on her bag. Next: on a stack of books. Next: on a chair carried all this way. Each wall has its own colour, season and thing behind it that we only guess from light, sound and what flies over the top: confetti, snow, sparks from a train, paper planes. The coat fades, her back bends, her hair turns grey. The child never notices, being busy looking.
4. The rhythm gets faster, almost a dance.
5. The highest wall. The child is grown and tall and simply looks over it alone, leaning on the top. Behind it: the sea, the same light and gulls as in shot one. A laugh. A turn to tell her.
6. She is far down there now, small, sitting on her bag, waiting to be told, as always.
7. Then the grown child understands. Looks at the wall. At her. In all these years she has never seen a single one.
8. Kneels. She refuses, laughs, looks round if anybody sees. Climbs on. Up, wobbling.
9. For the first time we go over the wall. The sea, all of it, in full width and full colour. Her face. She begins to tell what she sees, with her hands, exactly the way the child did. The grown child below cannot see a thing, listens, and nods.
