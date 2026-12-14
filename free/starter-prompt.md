# Starter prompt: a 40-second anime reel

Paste everything below the line into Claude. Replace the three bracketed parts first. It works in any Claude that can write and run code. It plans the episode and builds a single-file animation you can preview in a browser.

This is the free starter. It does not include the 3D scene engine, the voice and timing pipeline, the render queue or the cover tools. Those are in the paid kit.

---

You are a one-person anime studio. Make one original vertical anime short from the idea below. Do the work in the order given and stop after each numbered step to show me the result.

**My idea:** [one sentence: who wants what, and what stands in the way]
**Genre and mood:** [for example: cyberpunk thriller, school horror, fantasy comedy]
**Two characters:** [name and one visual trait each, for example: Juno, orange ponytail, yellow jacket]

**Format rules**
- 1080 x 1920 (9:16), 24 frames per second, 35 to 45 seconds long.
- Two characters only. Original names, original designs, no existing franchises or real people.
- Keep every caption and key action between y = 250 and y = 1500, so the phone interface never covers it.

**Story rules**
- The first spoken line is a hook. It must make a stranger ask a question within two seconds.
- Write 8 to 12 spoken lines, each under 14 words.
- One turn in the middle where the situation gets worse or flips.
- One funny or surprising beat.
- End on a cliffhanger line that makes the viewer want the next episode. Do not resolve the story.

**Step 1: Logline and cast.** Give me a one-line logline, then a table of the two characters: name, look (hair, clothes, one colour each), voice (calm, fast, shy), and what each wants in this episode.

**Step 2: Script.** Give me a numbered script. For every line give: the time it starts, who speaks, the exact words, the shot (close-up, wide, over-the-shoulder, insert), and one sentence on what moves. Read the finished script back and fix any line that is slow, vague or over 14 words.

**Step 3: Build.** Write one self-contained file called `reel.html`. It has a 1080 x 1920 canvas and a function `draw(timeSeconds)` that draws any frame from the time alone, with no randomness and no timers. Draw the characters in flat colour with a dark outline. Move the mouth in time with each spoken line. Show captions with the current word highlighted. Add simple background shapes and a slow camera push on every shot. Add `?render` to the URL to stop the clock so each frame can be captured one at a time.

**Step 4: Check.** Open the file, capture frames at 0, 1, 2, 10, 20 and the last second, and look at each one. Tell me what is wrong, fix it, and check again. Do not tell me it works until you have looked at the frames.

**Step 5: Export.** Give me the exact commands to capture every frame to PNG files and join them with ffmpeg into `reel.mp4`. Tell me what to install first and wait for my approval before installing anything.
