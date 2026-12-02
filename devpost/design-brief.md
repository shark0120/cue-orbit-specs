---
status: draft
---
# Design brief · Cue Orbit

## The one spatial moment
A musician who cannot hear a metronome is rehearsing a four-count phrase. Above the practice space, a moving bead shows where and when the next beat will land. The musician can keep both hands playing between tempo changes.

## Why it belongs on glasses
The light shares the musician's sightline with their hands, instrument and other players. It stays in the practice space when the musician turns their head. Looking down at a phone would interrupt that sightline.

## Product or overlay
A self-contained spatial instrument. No real-world object recognition, microphone, or preview stand-in is needed.

## Where things live
Four numbered landing sites form a diamond about 22 cm wide centered 100 cm forward and 4 cm below initial eye level (defaults). Beat one has a second ring. The next site has an outer mint ring and the bead travels toward it in depth. Two tempo controls sit below the orbit.

## Hands and input
Pinch the slower or faster button once for a 5 BPM change (default). Use a simulated pinch in Interactive Preview. Standard UIKit button hover/press feedback. Both targets are 8 × 5 cm (default). No voice input.

## When things show
The clock starts at 90 BPM (default) on launch. The four landing sites, moving bead and speed remain visible during practice. The next ring advances on each beat. The two controls stay available below the path. Looking away leaves the space clear.

## Done criteria
1. Watch four beats, including the return to the double-ring downbeat, with audio muted.
2. Point to the next landing site before the bead arrives, including beat four to one.
3. Click faster once in Interactive Preview. Read 95 BPM. Click slower once and read 90 BPM. The bead continues its current journey.
4. Walk sideways in preview. The orbit should stay put. The bezel, bead and controls should remain distinguishable at the starting pose.
5. Reopen the project, observe the first bar, then repeat both inputs with no runtime errors.

## Out of scope
Listening to music, identifying instruments, following a real performer, saving room anchors, and claiming synchronisation with a live band.

## Risks and open questions
Light visibility under bright room lighting, physical hand tracking and rehearsal comfort need user testing. Initial layout and tempo range (40–180 BPM) are implementation defaults. The creator supplied the audience, predictive light cue and pinch interaction in the assignment. This draft uses the installed official plan-lens template and references. The saved Lens has been verified through CLAD and the live Lens Studio MCP. Creator sign-off on these defaults is pending.


## Build notes for CLAD
- Build for SPECS so it runs and can be demonstrated in Lens Studio's preview. No SPECS device is available.
- Use Spectacles Interaction Kit (SIK) and UI Kit for all interactions, so they work with the mouse in Interactive Preview and with LEAF.
- Build any stand-in exactly as described above, and keep it obvious in the scene.
- Use real-world scale in centimeters. Keep content inside the user's view during the main task.
- The display is additive: black renders as transparent. Don't rely on black or very dark content to be seen; keep text light and readable from where the user stands.
- Get the basic flow working first, then add detail.
- Write LEAF scenarios for each done criterion, run them in preview, and report which pass. Say which criteria have no test.
- Don't record, identify, or follow people.

## After the build: judge it
This part is for you, after CLAD finishes.

1. **Does it work?** Ask your agent which LEAF tests passed and which done criteria have no test.
2. **Walk around it.** Open the preview in Interactive Preview. Use WASD to move, Q and E to go down and up, and right-drag (or hold Shift) to look around. Clicking acts as a pinch. Stand where a user would and look at the task.
3. **Ask the three questions.**
   - Does it use what I'm looking at?
   - Does it put something in my space, where it belongs?
   - Does it free my hands or let me keep my eyes up?
   - Would it be just as good on a phone? If so, what would make it need the glasses?
4. **Check comfort.**
   - Everything I need is in view while I do the task. Nothing sits at the edges, behind me, or stuck to my face.
   - Every control is within reach of someone standing there.
   - Text reads easily from where I stand. No dark UI disappearing.
   - Things show when needed and get out of the way.
5. **Label what you know.** Write "logic proven" next to anything the tests and preview show working, and "feel unproven" next to anything only real glasses could tell you (comfort over time, real hand tracking, real recognition).
6. **Fix with design notes, not code.** Tell your agent what to change in design terms, for example: "Move the step card 15 cm lower and next to the pan. Make the Next button twice as big. Re-run the tests." If a fix takes under a minute, like nudging a panel, do it yourself in the scene.
7. **Submit.** Record a video under 3 minutes of your Lens in the preview, public on YouTube. Make your repo public with your Lens Studio project and this `devpost/` folder. Details are on the hackathon site: https://learn-specs.devpost.com/resources
