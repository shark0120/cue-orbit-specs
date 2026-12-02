# Cue Orbit

**See where the next beat lands.**

Cue Orbit is designed for musicians and music learners who cannot hear a metronome click. Looking down at a phone can interrupt the sightline between a musician, their hands and another player.

Four numbered lights form a diamond in the practice space. Beat one has a double rim. A white bead travels toward an outlined landing site, giving each beat both a location and an arrival time. Pinch a tempo button to speed up or slow down in five-BPM steps while the bead completes its journey. Position, shape and motion carry the count alongside color.

To bring the group in at a chosen moment, set the tempo and briefly pinch **Count in**. The next landing stays at one for two preparation beats. The white bead approaches during the last beat, and the gold center marks the entrance. [Watch the judging film](Cue-Orbit-judging-demo.mp4)

## What we learned

An instantaneous blink gives a musician little time to prepare. Showing the route to the next beat makes the interval visible. Our timing test found that subtracting the start time could put an exact boundary on the previous beat. We corrected the rounding and checked 240 consecutive boundaries. How well the cue reads during a real rehearsal still needs testing with musicians.

## Build and reuse disclosure

Codex authored the clock, trajectory, marker geometry, controller, workbench, tests and submission drafts during this round. The project uses the official SPECS Base Template, its rendering assets, InteractionKit, UIKit, Icons and Motion. The vertex-color material and shader come from CLAD's mesh-building skill. The planning draft uses the official Devpost Learn template. See the notices directory. The metronome uses no microphone or third-party music.

**Native testing.** The saved Lens compiled and reopened in Lens Studio 5.25.1. We used the SPECS 27 Interactive Preview and CLAD's MCP interaction tools to exercise the two controls, verify both speed boundaries and run a LEAF regression scenario. At the minimum and maximum, the affected button displays MIN or MAX and pauses input until the player reverses direction. The submission movie contains the actual native preview and English captions. We have not tested physical glasses or conducted a musician study.

CLAD provisioned the LEAF, Bitmoji 3D and preview-agent dependencies for native tests. The boundary behavior uses the public UIKit inactive property. [Upstream source, license and scope](../evidence/upstream.md)
