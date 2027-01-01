# Portfolio review · Issue [#1](https://github.com/RyanHailey21/ME_Portfolio/issues/1)

## Review a build

Follow the [setup and verification guide](../README.md#verify-a-change). For visual review, open
`/ME_Portfolio/` and the affected project page.

## Editorial notes

| Finding | Proposed action |
| --- | --- |
| Résumé | Serve only the approved PDF from `public/resume/Ryan_Hailey_CV.pdf`. |
| The ARC Robot Arm project covers the linkage, gripper and shoulder drives. The ARC repository credits Wang et al. for the mechanism inspiration. | Describe Ryan’s design decisions and development tools. Keep the historical URL and model keys. The bench clips do not establish a drive revision, load rating or integrated test. |

## Project editing

Add a `featured` object to the project MDX to select it for the homepage. Set `order`, `outcome` and `alt`. Use an optional card-specific `image` when a detail page's cover is unsuitable. The first selected project supplies the homepage illustration sequence. Keep three or four selections. The project index still uses `sortOrder`.

Provide a `status` for every selection. Use Concept for early work, In development for active builds, Prototype validated for a specific documented test and Completed for a concluded scope. Record the actual result and limits in the narrative. The schema requires linked evidence for Prototype validated.

The `caseStudy` block selects the new layout. Edit the body, source links and figure captions in the MDX. The homepage opens with the gripper and exploded planetary reducer. The case study opens with the assembled arm and shoulder base. The two pairs use the current assembly. Keep earlier build-guide figures separate and ordered by guide step. Each visible model turns at four degrees per second until it gets focus or pointer input. The controls can restart rotation. Reduced motion keeps the camera and drive still until explicitly started. Drag horizontally or use the arrow keys to rotate. Pinch or use the zoom buttons for a closer look. Vertical scrolling stays available over models. Static CAD images and native video controls remain available without JavaScript.

### ARC-07 Planetary

The four `arc-*.glb` previews are derived from the owner-approved December 30 SolidCraft assembly. The arm preview includes all 337 bodies. The other three isolate the gripper, base and one exploded reducer. Only simplified display meshes and rendered posters belong here. The source assembly, printer jobs and test logs stay outside the site.

Export with a 0.085 mm chord tolerance, convert mm to metres with Y up and group by display material. The previews use gltfpack with `-vp 15 -cc -si 0.22 -se 0.001`. Render the static alternatives from the same angles. Check both shoulder drives and the six planets in the reducer. The recorded 14-position CAD sweep checks the 3:1 servo-to-output relationship and selected interferences at discrete poses. It does not establish load capacity or continuous clearance.

The homepage plays a 17-second loop of the arm. Group the meshes by rigid component and material, then rotate each component about its SolidCraft joint. The loop uses sweep positions 0, 1, 2, 12, 13, 12, 8, 9, 10, 7 and 0 (zero-based), with eased transitions. Timing is illustrative. Keep the camera target in metres centered on the full sweep so the extended gripper stays in frame.

### Earlier cycloidal prototypes

The older guide models in `src/assets/models/j65/` come from the Rev M `cad/ARC.sc` and `cad/J65.sc` assemblies in J65-Graphite at commit `1b5d36a`. SolidCraft exported meshes at 0.085 mm chord tolerance. The detail models isolate and separate components for inspection using the assembly recipes as a reference. These meshes are for visual inspection. Use `model` paths relative to `src/assets/models/` without the extension, for example `j65/arm`. List pairs of distinct model keys in `caseStudy.pairs` in homepage order. The case study begins on the second pair when present. Optional `camera.angles` specify azimuth and polar angle in degrees. Use `camera.wideDistance` to adjust the orbit distance in percent on wide displays. gltfpack compressed the geometry with Meshopt. The viewer and the decoder load locally on demand.

The separate `cycle.glb` shows the open Rev M drive. The 40-second animation uses four groups from the CAD assembly. In [the CAD pose checks](https://github.com/RyanHailey21/J65-Graphite/blob/1b5d36a/tools/motion.py), the pin frame is fixed, the crank angle is θ and the load and disc angle is φ = −θ/60. The exported disc already has a 0.6 mm offset, so its translation in the CAD plane is 0.6 × (cos θ − cos φ, sin θ − sin φ) mm. The glTF axes map (x, y, z) to (x, z, −y). The baked clip samples the movement at 60 Hz, with standard glTF interpolation between keyframes. The colored input mark and playback speed are illustration choices. The view omits the front cover and carrier face. It does not establish a physical speed, individual bearing spin, contact forces or load capacity.

The three bench videos in `public/videos/j65/` are silent H.264 excerpts. Each has a local poster and an adjacent motion description. Keep the photo slot for the assembled planetary arm until a matching bench photo is available.

The original guide PNGs under `src/assets/images/projects/j65/` are native CAD illustrations embedded in the [ARC-07 v2 offline guide](https://github.com/RyanHailey21/J65-Graphite/releases/tag/arc-07-guide-v2). The cover supplies `arm`. Steps 7, 9, 15, 16 and 41 supply `rollers`, `disc`, `cover`, `shoulder` and `gripper`. The gold parts identify additions in each step. Keep the original transparent margins when replacing these plates or set `poster.width` and `poster.top` in each figure as percentages of its frame.

## Drone assembly

The drone project and its homepage preview share a `coverModel` entry and a static image.
The source is `Exp. Frame V4 450 mah variant` under Test Frames in Auto Rotor Proj.
Verify all four motor positions, the blue propellers and three orange blades before replacing the mesh.
The other three-motor design and the incomplete frame studies represent different configurations.

Export only the display mesh from Onshape. Preserve the relative positions, align the model with
the viewer's vertical axis, strip embedded CAD metadata and pack the GLB with Meshopt.
Before simplification, collect the boundary segments of each CAD face and remove duplicates.
Keep the boundary curves separate from the shaded surface mesh. Use gltfpack with
`-cc -vp 16 -si 0.01 -se 0.001 -sp -af 0 -ar 16` on the animated fine export, then attach the
simplified outlines as glTF line segments under the same pivot as the matching surfaces.

Viewed from above, the hub, spars, cap and three upper blades turn clockwise together
once per eight-second clip. Each powered propeller and motor bell rotates about its own shaft. Opposite corners
turn together, with adjacent corners turning in reverse. Six propeller revolutions per rotor revolution
make the two motions easy to distinguish. Playback rates and powered propeller directions are illustrative.
The camera turntable and the rotor control operate independently.
For direction changes, edit only the named rotation track in the existing GLB. Check the upper
rotor from above with the camera still. Re-export from Onshape only when the geometry changes.
Keep the full source export outside Git. Regenerate the fallback from the same view and verify both
pages with and without WebGL. See the flight video for physical motion.

## Design and maintenance

Edit the shared palette, typography, spacing, media radius, page widths and Tailwind aliases in `src/styles/global.css`. The archive and homepage use the shared `.picture` preview. Project articles use `src/styles/article.css`. Layouts with assembly models use `src/styles/case-study.css`. Keep project-specific images, framing and evidence in MDX and avoid per-image inline styles.

The four older videos retain their original URLs. Their H.264 streams are stored in fast-start MP4 containers with AAC audio. Each uses a same-path `.jpg` poster and native playback controls.

The shared site uses the Parts composition, Instrument Sans typography and Mechanism palette. The comparison routes have been retired. See [the repository audit](repo-audit.md) for remaining editorial, maintenance and privacy issues. Preserve the existing URLs, including the original drone slug.
