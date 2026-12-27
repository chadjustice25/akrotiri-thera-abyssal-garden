# The headroom tables

Made by `node tools/measure/tables.mjs` from `docs/measure/data/headroom-run*-*.json` (work order 010, Part B). Do not edit by hand. `docs/measure/README.md` says how the runs were made and how to read them.

One Mac (Google Chrome 159.0.8154.113, headless, the adapter the views check uses), window 1600x900: the canvas is 1600 by 812, drawn at full size (1,299,200 pixels) and at 60% of the width (960 by 488, 468,480 pixels). High: 3 runs (2026-12-26 23:31, 2026-12-27 00:38, 2026-12-27 01:14 UTC); Medium: 5 runs (2026-12-26 23:41, 2026-12-27 00:48, 2026-12-27 01:24, 2026-12-27 01:47, 2026-12-27 01:58 UTC); Low: 3 runs (2026-12-26 23:52, 2026-12-27 00:59, 2026-12-27 01:35 UTC). Each cell was measured for 1500 ms. All times are milliseconds. Every figure is the median of the runs; "±" is half the distance between the highest and the lowest run.

## In short

For each detail level and layer: the engine's own GPU figure with the frame rate at the display's pace ("figure"), 16.7 ms less it ("left"), and the length of a frame with the frame rate uncapped ("cost"), at full size and at 60%. The last column is 13.6 ms, the figure above which the page's scaler lowers the size, less the figure at 60%: the room in the figure before the scaler would take a view under the views check's floor.

**High, Inferred**

| view | figure, full size | left | cost, full size | figure, 60% | left | cost, 60% | 13.6 less the figure at 60% |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | 12.9 ±0.6 | 3.7 | 7.0 ±0.1 | 6.5 ±0.5 | 10.1 | 4.0 ±0.1 | 7.1 |
| 2 | 9.3 ±0.7 | 7.4 | 5.3 ±0.5 | 5.2 ±0.3 | 11.4 | 2.9 ±0.0 | 8.4 |
| 3 | 11.1 ±0.3 | 5.5 | 6.2 ±0.4 | 5.7 ±0.3 | 11.0 | 3.4 ±0.1 | 7.9 |
| 4 | 8.9 ±0.2 | 7.7 | 5.3 ±0.1 | 5.3 ±0.4 | 11.4 | 2.9 ±0.1 | 8.3 |
| 5 | 12.4 ±0.4 | 4.3 | 6.8 ±0.3 | 6.7 ±0.4 | 10.0 | 3.7 ±0.1 | 6.9 |
| 6 | 10.5 ±0.3 | 6.2 | 6.5 ±0.7 | 5.7 ±0.1 | 11.0 | 3.2 ±0.1 | 7.9 |
| 7 | 5.1 ±0.2 | 11.6 | 3.4 ±0.3 | 4.1 ±0.1 | 12.5 | 2.3 ±0.0 | 9.5 |
| 8 | 4.7 ±0.1 | 12.0 | 3.1 ±0.1 | 4.1 ±0.2 | 12.6 | 2.2 ±0.0 | 9.5 |
| 9 | 7.7 ±0.5 | 8.9 | 4.7 ±0.2 | 5.8 ±0.2 | 10.8 | 3.1 ±0.1 | 7.8 |

**High, Found**

| view | figure, full size | left | cost, full size | figure, 60% | left | cost, 60% | 13.6 less the figure at 60% |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | 12.0 ±0.9 | 4.7 | 7.4 ±0.3 | 6.6 ±0.2 | 10.1 | 3.8 ±0.1 | 7.0 |
| 2 | 8.4 ±0.7 | 8.3 | 5.2 ±0.2 | 4.4 ±0.3 | 12.3 | 2.6 ±0.0 | 9.2 |
| 3 | 10.4 ±0.4 | 6.2 | 6.9 ±0.5 | 5.2 ±0.2 | 11.4 | 3.0 ±0.1 | 8.4 |
| 4 | 7.8 ±0.1 | 8.9 | 5.8 ±0.6 | 4.4 ±0.2 | 12.3 | 2.6 ±0.1 | 9.2 |
| 5 | 11.6 ±0.1 | 5.1 | 7.6 ±1.3 | 6.1 ±0.3 | 10.6 | 3.3 ±0.1 | 7.5 |
| 6 | 9.5 ±0.2 | 7.2 | 6.2 ±0.4 | 5.0 ±0.1 | 11.7 | 3.0 ±0.0 | 8.6 |
| 7 | 5.1 ±0.2 | 11.6 | 3.4 ±0.2 | 3.7 ±0.0 | 13.0 | 2.0 ±0.0 | 9.9 |
| 8 | 5.0 ±0.3 | 11.7 | 3.1 ±0.2 | 3.6 ±0.1 | 13.1 | 2.0 ±0.0 | 10.0 |
| 9 | 9.9 ±0.4 | 6.7 | 5.3 ±0.3 | 5.4 ±0.2 | 11.2 | 3.2 ±0.1 | 8.2 |

**Medium, Inferred**

| view | figure, full size | left | cost, full size | figure, 60% | left | cost, 60% | 13.6 less the figure at 60% |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | 10.9 ±1.5 | 5.8 | 6.6 ±1.6 | 7.3 ±0.4 | 9.4 | 4.8 ±3.9 | 6.3 |
| 2 | 9.2 ±2.4 | 7.5 | 5.1 ±6.1 | 5.5 ±0.3 | 11.2 | 4.2 ±1.0 | 8.1 |
| 3 | 11.3 ±2.3 | 5.3 | 5.9 ±0.3 | 5.9 ±0.6 | 10.8 | 3.5 ±1.4 | 7.7 |
| 4 | 9.3 ±0.6 | 7.4 | 5.2 ±3.0 | 5.5 ±0.6 | 11.1 | 3.1 ±1.2 | 8.1 |
| 5 | 10.8 ±0.8 | 5.8 | 6.8 ±2.1 | 6.7 ±0.4 | 10.0 | 3.9 ±0.9 | 6.9 |
| 6 | 10.0 ±0.7 | 6.6 | 6.2 ±3.9 | 6.0 ±0.3 | 10.7 | 3.3 ±0.1 | 7.6 |
| 7 | 5.5 ±0.4 | 11.1 | 3.8 ±4.4 | 4.1 ±0.6 | 12.5 | 2.3 ±0.1 | 9.5 |
| 8 | 5.3 ±0.3 | 11.4 | 3.2 ±1.6 | 4.2 ±4.4 | 12.5 | 2.3 ±0.0 | 9.4 |
| 9 | 8.6 ±0.3 | 8.0 | 4.8 ±2.9 | 5.7 ±0.1 | 11.0 | 3.1 ±0.1 | 7.9 |

**Medium, Found**

| view | figure, full size | left | cost, full size | figure, 60% | left | cost, 60% | 13.6 less the figure at 60% |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | 11.0 ±2.2 | 5.6 | 7.9 ±1.1 | 6.4 ±0.3 | 10.3 | 5.4 ±2.5 | 7.2 |
| 2 | 8.4 ±2.3 | 8.3 | 4.8 ±4.0 | 4.5 ±0.3 | 12.2 | 2.9 ±1.5 | 9.1 |
| 3 | 10.5 ±2.1 | 6.2 | 6.7 ±3.0 | 5.0 ±0.4 | 11.6 | 3.0 ±1.4 | 8.6 |
| 4 | 8.5 ±0.5 | 8.2 | 5.1 ±3.8 | 4.6 ±0.3 | 12.1 | 2.7 ±2.1 | 9.0 |
| 5 | 11.4 ±2.3 | 5.2 | 7.2 ±4.2 | 6.1 ±2.4 | 10.6 | 3.5 ±0.1 | 7.5 |
| 6 | 8.8 ±1.2 | 7.9 | 6.2 ±3.1 | 5.3 ±2.3 | 11.3 | 3.0 ±0.2 | 8.3 |
| 7 | 5.7 ±1.1 | 10.9 | 3.5 ±2.5 | 3.6 ±3.2 | 13.0 | 2.1 ±0.1 | 10.0 |
| 8 | 4.9 ±0.6 | 11.8 | 3.1 ±1.8 | 3.5 ±1.2 | 13.2 | 2.0 ±1.6 | 10.1 |
| 9 | 10.7 ±1.2 | 6.0 | 5.3 ±1.3 | 5.6 ±2.3 | 11.1 | 3.1 ±1.0 | 8.0 |

**Low, Inferred**

| view | figure, full size | left | cost, full size | figure, 60% | left | cost, 60% | 13.6 less the figure at 60% |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | 5.5 ±0.3 | 11.2 | 3.0 ±0.1 | 3.4 ±0.1 | 13.3 | 1.9 ±0.0 | 10.2 |
| 2 | 5.1 ±0.1 | 11.5 | 2.8 ±0.2 | 3.3 ±0.0 | 13.3 | 1.8 ±0.1 | 10.3 |
| 3 | 6.7 ±0.1 | 10.0 | 3.7 ±0.2 | 3.4 ±0.1 | 13.2 | 2.0 ±0.0 | 10.2 |
| 4 | 4.7 ±0.0 | 11.9 | 2.7 ±0.1 | 3.2 ±0.4 | 13.5 | 1.7 ±0.1 | 10.4 |
| 5 | 5.1 ±0.1 | 11.6 | 3.0 ±0.1 | 3.2 ±0.1 | 13.5 | 1.8 ±0.1 | 10.4 |
| 6 | 5.4 ±0.2 | 11.2 | 3.1 ±0.0 | 3.2 ±0.1 | 13.4 | 1.8 ±0.0 | 10.4 |
| 7 | 3.8 ±0.1 | 12.9 | 2.2 ±0.1 | 2.5 ±0.0 | 14.2 | 1.4 ±0.1 | 11.1 |
| 8 | 3.2 ±0.1 | 13.5 | 1.9 ±0.1 | 2.5 ±0.0 | 14.1 | 1.5 ±0.1 | 11.1 |
| 9 | 4.5 ±0.2 | 12.2 | 2.5 ±0.1 | 3.2 ±0.1 | 13.5 | 1.7 ±0.1 | 10.4 |

**Low, Found**

| view | figure, full size | left | cost, full size | figure, 60% | left | cost, 60% | 13.6 less the figure at 60% |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | 4.9 ±0.1 | 11.7 | 2.7 ±0.2 | 2.7 ±0.4 | 13.9 | 1.6 ±0.0 | 10.9 |
| 2 | 3.8 ±0.1 | 12.9 | 2.2 ±0.2 | 2.2 ±0.0 | 14.4 | 1.3 ±0.0 | 11.4 |
| 3 | 5.9 ±0.3 | 10.7 | 3.5 ±0.2 | 3.0 ±0.1 | 13.7 | 1.8 ±0.0 | 10.6 |
| 4 | 3.4 ±0.1 | 13.2 | 2.2 ±0.1 | 2.2 ±0.4 | 14.5 | 1.3 ±0.1 | 11.4 |
| 5 | 4.6 ±0.0 | 12.1 | 2.7 ±0.0 | 2.6 ±0.1 | 14.0 | 1.6 ±0.0 | 10.9 |
| 6 | 4.8 ±0.1 | 11.9 | 2.8 ±0.0 | 2.6 ±0.0 | 14.1 | 1.5 ±0.1 | 11.0 |
| 7 | 3.0 ±0.0 | 13.6 | 1.9 ±0.1 | 2.0 ±0.0 | 14.7 | 1.2 ±0.0 | 11.6 |
| 8 | 2.7 ±0.1 | 13.9 | 1.7 ±0.0 | 1.8 ±0.1 | 14.9 | 1.2 ±0.0 | 11.8 |
| 9 | 4.4 ±0.1 | 12.3 | 2.7 ±0.0 | 2.5 ±0.1 | 14.2 | 1.5 ±0.0 | 11.1 |

## High detail

### High: the engine's GPU figure at the display's pace, and 16.7 less it

What the stats line shows as "GPU", measured with the frame rate at the display's 60 a second. "left" is 16.7 ms less the figure.

| view | Inferred, full size | left | Inferred, 60% | left | Found, full size | left | Found, 60% | left |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | 12.9 ±0.6 | 3.7 | 6.5 ±0.5 | 10.1 | 12.0 ±0.9 | 4.7 | 6.6 ±0.2 | 10.1 |
| 2 | 9.3 ±0.7 | 7.4 | 5.2 ±0.3 | 11.4 | 8.4 ±0.7 | 8.3 | 4.4 ±0.3 | 12.3 |
| 3 | 11.1 ±0.3 | 5.5 | 5.7 ±0.3 | 11.0 | 10.4 ±0.4 | 6.2 | 5.2 ±0.2 | 11.4 |
| 4 | 8.9 ±0.2 | 7.7 | 5.3 ±0.4 | 11.4 | 7.8 ±0.1 | 8.9 | 4.4 ±0.2 | 12.3 |
| 5 | 12.4 ±0.4 | 4.3 | 6.7 ±0.4 | 10.0 | 11.6 ±0.1 | 5.1 | 6.1 ±0.3 | 10.6 |
| 6 | 10.5 ±0.3 | 6.2 | 5.7 ±0.1 | 11.0 | 9.5 ±0.2 | 7.2 | 5.0 ±0.1 | 11.7 |
| 7 | 5.1 ±0.2 | 11.6 | 4.1 ±0.1 | 12.5 | 5.1 ±0.2 | 11.6 | 3.7 ±0.0 | 13.0 |
| 8 | 4.7 ±0.1 | 12.0 | 4.1 ±0.2 | 12.6 | 5.0 ±0.3 | 11.7 | 3.6 ±0.1 | 13.1 |
| 9 | 7.7 ±0.5 | 8.9 | 5.8 ±0.2 | 10.8 | 9.9 ±0.4 | 6.7 | 5.4 ±0.2 | 11.2 |

### High: what a frame costs, the frame rate uncapped

The length of a frame when the browser draws as fast as it can (the mean frame of each run). "left" is 16.7 ms less it.

| view | Inferred, full size | left | Inferred, 60% | left | Found, full size | left | Found, 60% | left |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | 7.0 ±0.1 | 9.7 | 4.0 ±0.1 | 12.7 | 7.4 ±0.3 | 9.3 | 3.8 ±0.1 | 12.9 |
| 2 | 5.3 ±0.5 | 11.4 | 2.9 ±0.0 | 13.8 | 5.2 ±0.2 | 11.5 | 2.6 ±0.0 | 14.1 |
| 3 | 6.2 ±0.4 | 10.5 | 3.4 ±0.1 | 13.3 | 6.9 ±0.5 | 9.8 | 3.0 ±0.1 | 13.7 |
| 4 | 5.3 ±0.1 | 11.4 | 2.9 ±0.1 | 13.8 | 5.8 ±0.6 | 10.9 | 2.6 ±0.1 | 14.1 |
| 5 | 6.8 ±0.3 | 9.8 | 3.7 ±0.1 | 13.0 | 7.6 ±1.3 | 9.1 | 3.3 ±0.1 | 13.4 |
| 6 | 6.5 ±0.7 | 10.1 | 3.2 ±0.1 | 13.5 | 6.2 ±0.4 | 10.5 | 3.0 ±0.0 | 13.7 |
| 7 | 3.4 ±0.3 | 13.3 | 2.3 ±0.0 | 14.4 | 3.4 ±0.2 | 13.2 | 2.0 ±0.0 | 14.6 |
| 8 | 3.1 ±0.1 | 13.6 | 2.2 ±0.0 | 14.5 | 3.1 ±0.2 | 13.6 | 2.0 ±0.0 | 14.7 |
| 9 | 4.7 ±0.2 | 12.0 | 3.1 ±0.1 | 13.6 | 5.3 ±0.3 | 11.3 | 3.2 ±0.1 | 13.5 |

### High: pass by pass at the display's pace, Inferred, full size

Each column is what the group adds to the frame: its finish less the finish of the group before it, counted from the frame's beginning. "before the scene" is the water texture, the sky table and the placing of the plants together. "whole" is the frame from its first timestamp to its last; "less the engine's" is that whole less the engine's own figure for the same cell, measured just before it with the engine's two timestamps: in each run the columns before it add up to the whole by construction (their medians over the runs, shown here, need not quite), so this is the check that the wider timestamps measure the same frame. "own times added" is the sum of every group's own time from its beginning to its end, which is not the whole (see the record). A share at or under 0.10 ms is at or under the step Chrome rounds a timestamp to, and is marked "≤ step".

| view | before the scene | scene | light shafts | bloom | composite | whole | less the engine's | own times added |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | 0.52 | 11.66 | 0.17 | 0.24 | 0.28 | 12.86 ±1.0 | -0.07 | 44.44 |
| 2 | 0.54 | 7.82 | 0.31 | 0.25 | 0.28 | 9.25 ±0.9 | -0.01 | 29.29 |
| 3 | 0.53 | 10.33 | 0.24 | 0.21 | 0.25 | 11.54 ±0.7 | +0.39 | 39.65 |
| 4 | 0.54 | 7.44 | 0.22 | 0.27 | 0.32 | 8.79 ±0.2 | -0.15 | 26.12 |
| 5 | 0.52 | 10.47 | 0.23 | 0.25 | 0.28 | 11.61 ±1.0 | -0.75 | 39.47 |
| 6 | 0.52 | 7.54 | 1.44 | 0.41 | 0.51 | 10.10 ±0.3 | -0.38 | 29.53 |
| 7 | 0.55 | 3.98 | 0.23 | 0.25 | 0.32 | 5.52 ±0.2 | +0.44 | 13.76 |
| 8 | 0.57 | 3.50 | 0.28 | 0.29 | 0.37 | 5.11 ±0.2 | +0.42 | 12.06 |
| 9 | 0.55 | 6.54 | 0.19 | 0.22 | 0.27 | 7.76 ±0.8 | +0.03 | 22.38 |

### High: pass by pass at the display's pace, Inferred, 60%

Each column is what the group adds to the frame: its finish less the finish of the group before it, counted from the frame's beginning. "before the scene" is the water texture, the sky table and the placing of the plants together. "whole" is the frame from its first timestamp to its last; "less the engine's" is that whole less the engine's own figure for the same cell, measured just before it with the engine's two timestamps: in each run the columns before it add up to the whole by construction (their medians over the runs, shown here, need not quite), so this is the check that the wider timestamps measure the same frame. "own times added" is the sum of every group's own time from its beginning to its end, which is not the whole (see the record). A share at or under 0.10 ms is at or under the step Chrome rounds a timestamp to, and is marked "≤ step".

| view | before the scene | scene | light shafts | bloom | composite | whole | less the engine's | own times added |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | 0.50 | 6.15 | ≤ step | 0.13 | ≤ step | 6.94 ±0.4 | +0.41 | 21.79 |
| 2 | 0.52 | 4.44 | ≤ step | 0.13 | 0.12 | 5.26 ±0.2 | +0.03 | 14.07 |
| 3 | 0.50 | 4.85 | ≤ step | 0.12 | ≤ step | 5.64 ±0.3 | -0.02 | 17.86 |
| 4 | 0.53 | 4.44 | ≤ step | 0.13 | ≤ step | 5.26 ±0.3 | 0.00 | 14.12 |
| 5 | 0.53 | 5.90 | 0.11 | 0.17 | 0.17 | 6.68 ±0.2 | -0.02 | 19.75 |
| 6 | 0.52 | 4.20 | 0.75 | 0.15 | 0.14 | 5.76 ±0.1 | +0.06 | 15.07 |
| 7 | 0.55 | 3.15 | 0.13 | 0.16 | 0.18 | 4.17 ±0.0 | +0.04 | 9.82 |
| 8 | 0.54 | 2.94 | 0.14 | 0.14 | 0.13 | 3.97 ±0.2 | -0.09 | 9.37 |
| 9 | 0.54 | 4.71 | 0.12 | 0.16 | 0.15 | 5.69 ±0.2 | -0.15 | 14.98 |

### High: inside the scene pass by difference, Inferred, full size, uncapped

"frame" is the frame as it is (the mean of its two measurements in the cell). Each kind's column is the frame as it is less the frame with that kind left out of the scene pass: what the frame gains when the kind is drawn. "twice" is the second measurement of the frame as it is less the first, the largest of the runs: the noise of the cell. A kind's cost is a number only where every run's difference is larger than that run's own "twice" and the runs agree on its sign; otherwise it reads "inside the noise". "shadow maps" is the frame with both shadow maps drawn in every frame, as while the hour or the date moves, less the frame as it is.

| view | frame | town | plants | sea | land | sky | twice | shadow maps |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | 6.76 | inside the noise | inside the noise | inside the noise | +2.28 | +2.15 | -0.56 | inside the noise |
| 2 | 5.08 | inside the noise | inside the noise | inside the noise | +1.55 | inside the noise | -1.40 | inside the noise |
| 3 | 6.26 | inside the noise | -0.74 | -1.16 | +2.26 | +1.57 | +0.67 | inside the noise |
| 4 | 5.34 | inside the noise | inside the noise | inside the noise | +0.57 | +1.01 | -0.76 | inside the noise |
| 5 | 6.88 | -0.17 | inside the noise | inside the noise | +2.02 | +2.27 | +0.15 | inside the noise |
| 6 | 6.24 | inside the noise | inside the noise | inside the noise | inside the noise | inside the noise | -1.19 | inside the noise |
| 7 | 3.28 | -0.53 | -1.35 | inside the noise | +0.73 | +0.33 | -0.21 | inside the noise |
| 8 | 3.04 | -0.98 | -1.39 | +0.25 | +0.60 | inside the noise | +0.19 | +0.46 |
| 9 | 4.51 | -0.47 | -2.07 | inside the noise | +0.71 | +0.51 | -0.41 | inside the noise |

### High: inside the scene pass by difference, Inferred, 60%, uncapped

"frame" is the frame as it is (the mean of its two measurements in the cell). Each kind's column is the frame as it is less the frame with that kind left out of the scene pass: what the frame gains when the kind is drawn. "twice" is the second measurement of the frame as it is less the first, the largest of the runs: the noise of the cell. A kind's cost is a number only where every run's difference is larger than that run's own "twice" and the runs agree on its sign; otherwise it reads "inside the noise".

| view | frame | town | plants | sea | land | sky | twice |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | 3.97 | inside the noise | +0.12 | +0.57 | +1.79 | +0.29 | +0.16 |
| 2 | 2.92 | inside the noise | inside the noise | +0.25 | +0.67 | inside the noise | -0.16 |
| 3 | 3.21 | inside the noise | inside the noise | +0.69 | +1.22 | inside the noise | -0.34 |
| 4 | 2.94 | inside the noise | inside the noise | +0.24 | +0.81 | inside the noise | +0.11 |
| 5 | 3.64 | inside the noise | inside the noise | +0.68 | +1.67 | inside the noise | -0.34 |
| 6 | 3.22 | inside the noise | inside the noise | +0.36 | +0.48 | +0.15 | +0.17 |
| 7 | 2.32 | -0.37 | inside the noise | +0.31 | +0.79 | inside the noise | -0.07 |
| 8 | 2.18 | -0.45 | -0.16 | +0.23 | +0.71 | inside the noise | +0.06 |
| 9 | 3.09 | inside the noise | -0.18 | inside the noise | +0.84 | inside the noise | +0.28 |

### High: the cost against the pixel count, views 1 and 9, Inferred

The render scale held at 40%, 60%, 80% and 100% of the canvas's width: 207,360, 468,480, 832,000 and 1,299,200 pixels.

| view | reading | 40% | 60% | 80% | 100% |
| --- | ---: | ---: | ---: | ---: | ---: |
| 1 | the engine's whole frame, paced | 4.91 ±0.1 | 6.88 ±0.2 | 9.41 ±0.2 | 10.65 ±0.8 |
| 1 | a frame, uncapped | 2.97 ±0.1 | 3.84 ±0.0 | 4.75 ±0.1 | 5.64 ±0.1 |
| 9 | the engine's whole frame, paced | 5.11 ±0.1 | 5.80 ±0.1 | 7.05 ±0.2 | 8.33 ±0.1 |
| 9 | a frame, uncapped | 4.17 ±0.2 | 3.06 ±0.1 | 3.67 ±0.1 | 4.25 ±0.1 |

### High: the JavaScript's own time for a frame

The page's frame() from its first line to its last, at the display's pace, full size. Over all 132 paced cells: median 0.18 ms, lowest 0.12, highest 0.38. (Uncapped, the page's script waits inside the frame for the GPU, so its time there is not the script's own.)

| layer | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Inferred | 0.18 | 0.17 | 0.14 | 0.16 | 0.16 | 0.18 | 0.18 | 0.18 | 0.17 |
| Found | 0.17 | 0.16 | 0.17 | 0.15 | 0.16 | 0.17 | 0.15 | 0.25 | 0.15 |

## Medium detail

### Medium: the engine's GPU figure at the display's pace, and 16.7 less it

What the stats line shows as "GPU", measured with the frame rate at the display's 60 a second. "left" is 16.7 ms less the figure.

| view | Inferred, full size | left | Inferred, 60% | left | Found, full size | left | Found, 60% | left |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | 10.9 ±1.5 | 5.8 | 7.3 ±0.4 | 9.4 | 11.0 ±2.2 | 5.6 | 6.4 ±0.3 | 10.3 |
| 2 | 9.2 ±2.4 | 7.5 | 5.5 ±0.3 | 11.2 | 8.4 ±2.3 | 8.3 | 4.5 ±0.3 | 12.2 |
| 3 | 11.3 ±2.3 | 5.3 | 5.9 ±0.6 | 10.8 | 10.5 ±2.1 | 6.2 | 5.0 ±0.4 | 11.6 |
| 4 | 9.3 ±0.6 | 7.4 | 5.5 ±0.6 | 11.1 | 8.5 ±0.5 | 8.2 | 4.6 ±0.3 | 12.1 |
| 5 | 10.8 ±0.8 | 5.8 | 6.7 ±0.4 | 10.0 | 11.4 ±2.3 | 5.2 | 6.1 ±2.4 | 10.6 |
| 6 | 10.0 ±0.7 | 6.6 | 6.0 ±0.3 | 10.7 | 8.8 ±1.2 | 7.9 | 5.3 ±2.3 | 11.3 |
| 7 | 5.5 ±0.4 | 11.1 | 4.1 ±0.6 | 12.5 | 5.7 ±1.1 | 10.9 | 3.6 ±3.2 | 13.0 |
| 8 | 5.3 ±0.3 | 11.4 | 4.2 ±4.4 | 12.5 | 4.9 ±0.6 | 11.8 | 3.5 ±1.2 | 13.2 |
| 9 | 8.6 ±0.3 | 8.0 | 5.7 ±0.1 | 11.0 | 10.7 ±1.2 | 6.0 | 5.6 ±2.3 | 11.1 |

### Medium: what a frame costs, the frame rate uncapped

The length of a frame when the browser draws as fast as it can (the mean frame of each run). "left" is 16.7 ms less it.

| view | Inferred, full size | left | Inferred, 60% | left | Found, full size | left | Found, 60% | left |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | 6.6 ±1.6 | 10.1 | 4.8 ±3.9 | 11.8 | 7.9 ±1.1 | 8.8 | 5.4 ±2.5 | 11.3 |
| 2 | 5.1 ±6.1 | 11.6 | 4.2 ±1.0 | 12.5 | 4.8 ±4.0 | 11.9 | 2.9 ±1.5 | 13.7 |
| 3 | 5.9 ±0.3 | 10.8 | 3.5 ±1.4 | 13.2 | 6.7 ±3.0 | 10.0 | 3.0 ±1.4 | 13.6 |
| 4 | 5.2 ±3.0 | 11.5 | 3.1 ±1.2 | 13.6 | 5.1 ±3.8 | 11.6 | 2.7 ±2.1 | 14.0 |
| 5 | 6.8 ±2.1 | 9.9 | 3.9 ±0.9 | 12.8 | 7.2 ±4.2 | 9.5 | 3.5 ±0.1 | 13.2 |
| 6 | 6.2 ±3.9 | 10.4 | 3.3 ±0.1 | 13.4 | 6.2 ±3.1 | 10.5 | 3.0 ±0.2 | 13.6 |
| 7 | 3.8 ±4.4 | 12.9 | 2.3 ±0.1 | 14.4 | 3.5 ±2.5 | 13.1 | 2.1 ±0.1 | 14.6 |
| 8 | 3.2 ±1.6 | 13.5 | 2.3 ±0.0 | 14.4 | 3.1 ±1.8 | 13.5 | 2.0 ±1.6 | 14.6 |
| 9 | 4.8 ±2.9 | 11.9 | 3.1 ±0.1 | 13.5 | 5.3 ±1.3 | 11.4 | 3.1 ±1.0 | 13.5 |

### Medium: pass by pass at the display's pace, Inferred, full size

Each column is what the group adds to the frame: its finish less the finish of the group before it, counted from the frame's beginning. "before the scene" is the water texture, the sky table and the placing of the plants together. "whole" is the frame from its first timestamp to its last; "less the engine's" is that whole less the engine's own figure for the same cell, measured just before it with the engine's two timestamps: in each run the columns before it add up to the whole by construction (their medians over the runs, shown here, need not quite), so this is the check that the wider timestamps measure the same frame. "own times added" is the sum of every group's own time from its beginning to its end, which is not the whole (see the record). A share at or under 0.10 ms is at or under the step Chrome rounds a timestamp to, and is marked "≤ step".

| view | before the scene | scene | light shafts | bloom | composite | whole | less the engine's | own times added |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | 0.54 | 9.76 | 0.25 | 0.29 | 0.37 | 11.50 ±1.5 | +0.63 | 35.15 |
| 2 | 0.54 | 7.51 | 0.33 | 0.35 | 0.44 | 9.22 ±2.7 | +0.07 | 26.53 |
| 3 | 0.52 | 9.60 | 0.35 | 0.30 | 0.39 | 11.16 ±1.5 | -0.16 | 35.81 |
| 4 | 0.57 | 7.68 | 0.28 | 0.31 | 0.41 | 9.25 ±0.5 | -0.00 | 27.02 |
| 5 | 0.55 | 9.38 | 0.26 | 0.29 | 0.34 | 10.77 ±1.9 | -0.07 | 34.83 |
| 6 | 0.54 | 7.47 | 1.42 | 0.33 | 0.53 | 10.41 ±0.8 | +0.37 | 30.41 |
| 7 | 0.54 | 4.15 | 0.34 | 0.31 | 0.42 | 5.86 ±0.3 | +0.33 | 14.41 |
| 8 | 0.55 | 3.66 | 0.32 | 0.30 | 0.42 | 5.38 ±0.5 | +0.08 | 12.44 |
| 9 | 0.55 | 6.82 | 0.28 | 0.31 | 0.43 | 8.45 ±0.2 | -0.19 | 24.54 |

### Medium: pass by pass at the display's pace, Inferred, 60%

Each column is what the group adds to the frame: its finish less the finish of the group before it, counted from the frame's beginning. "before the scene" is the water texture, the sky table and the placing of the plants together. "whole" is the frame from its first timestamp to its last; "less the engine's" is that whole less the engine's own figure for the same cell, measured just before it with the engine's two timestamps: in each run the columns before it add up to the whole by construction (their medians over the runs, shown here, need not quite), so this is the check that the wider timestamps measure the same frame. "own times added" is the sum of every group's own time from its beginning to its end, which is not the whole (see the record). A share at or under 0.10 ms is at or under the step Chrome rounds a timestamp to, and is marked "≤ step".

| view | before the scene | scene | light shafts | bloom | composite | whole | less the engine's | own times added |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | 0.54 | 6.29 | 0.11 | 0.16 | 0.16 | 7.41 ±0.3 | +0.12 | 22.07 |
| 2 | 0.54 | 4.55 | 0.12 | 0.17 | 0.16 | 5.53 ±0.6 | +0.03 | 13.97 |
| 3 | 0.52 | 4.85 | 0.15 | 0.16 | 0.14 | 5.89 ±0.6 | 0.00 | 17.93 |
| 4 | 0.54 | 4.40 | ≤ step | 0.16 | 0.14 | 5.30 ±0.3 | -0.25 | 14.00 |
| 5 | 0.53 | 5.69 | 0.12 | 0.19 | 0.16 | 6.69 ±0.2 | +0.04 | 19.93 |
| 6 | 0.53 | 4.23 | 0.78 | 0.19 | 0.22 | 5.99 ±1.1 | +0.01 | 16.38 |
| 7 | 0.55 | 3.07 | 0.13 | 0.16 | 0.18 | 4.11 ±3.0 | -0.01 | 9.47 |
| 8 | 0.63 | 2.95 | 0.17 | 0.17 | 0.18 | 4.21 ±2.4 | +0.05 | 9.90 |
| 9 | 0.54 | 4.66 | 0.12 | 0.16 | 0.17 | 5.67 ±2.5 | +0.00 | 14.89 |

### Medium: inside the scene pass by difference, Inferred, full size, uncapped

"frame" is the frame as it is (the mean of its two measurements in the cell). Each kind's column is the frame as it is less the frame with that kind left out of the scene pass: what the frame gains when the kind is drawn. "twice" is the second measurement of the frame as it is less the first, the largest of the runs: the noise of the cell. A kind's cost is a number only where every run's difference is larger than that run's own "twice" and the runs agree on its sign; otherwise it reads "inside the noise". "shadow maps" is the frame with both shadow maps drawn in every frame, as while the hour or the date moves, less the frame as it is.

| view | frame | town | plants | sea | land | sky | twice | shadow maps |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | 6.55 | inside the noise | inside the noise | inside the noise | inside the noise | inside the noise | +1.46 | inside the noise |
| 2 | 4.90 | inside the noise | inside the noise | inside the noise | +1.41 | +1.04 | -5.23 | inside the noise |
| 3 | 5.96 | inside the noise | inside the noise | inside the noise | inside the noise | inside the noise | +6.84 | inside the noise |
| 4 | 5.27 | inside the noise | inside the noise | inside the noise | inside the noise | +1.30 | +2.13 | inside the noise |
| 5 | 6.78 | inside the noise | inside the noise | inside the noise | inside the noise | inside the noise | +2.35 | inside the noise |
| 6 | 6.05 | inside the noise | inside the noise | inside the noise | inside the noise | +1.18 | -0.52 | inside the noise |
| 7 | 3.64 | inside the noise | inside the noise | inside the noise | inside the noise | inside the noise | -4.42 | inside the noise |
| 8 | 3.13 | inside the noise | -1.68 | inside the noise | inside the noise | inside the noise | +1.22 | inside the noise |
| 9 | 5.03 | inside the noise | inside the noise | inside the noise | inside the noise | inside the noise | -3.60 | inside the noise |

### Medium: inside the scene pass by difference, Inferred, 60%, uncapped

"frame" is the frame as it is (the mean of its two measurements in the cell). Each kind's column is the frame as it is less the frame with that kind left out of the scene pass: what the frame gains when the kind is drawn. "twice" is the second measurement of the frame as it is less the first, the largest of the runs: the noise of the cell. A kind's cost is a number only where every run's difference is larger than that run's own "twice" and the runs agree on its sign; otherwise it reads "inside the noise".

| view | frame | town | plants | sea | land | sky | twice |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | 4.64 | inside the noise | inside the noise | inside the noise | inside the noise | inside the noise | -6.59 |
| 2 | 3.89 | inside the noise | inside the noise | inside the noise | inside the noise | inside the noise | -2.02 |
| 3 | 3.38 | inside the noise | inside the noise | inside the noise | inside the noise | inside the noise | -0.29 |
| 4 | 3.12 | inside the noise | inside the noise | inside the noise | inside the noise | inside the noise | -2.44 |
| 5 | 3.95 | inside the noise | inside the noise | inside the noise | +1.85 | inside the noise | -1.84 |
| 6 | 3.28 | inside the noise | inside the noise | +0.48 | +0.42 | inside the noise | -0.20 |
| 7 | 2.32 | -0.38 | inside the noise | +0.24 | +0.72 | inside the noise | +0.08 |
| 8 | 2.30 | inside the noise | inside the noise | inside the noise | inside the noise | inside the noise | +1.76 |
| 9 | 3.21 | inside the noise | inside the noise | inside the noise | +0.95 | inside the noise | +1.35 |

### Medium: the cost against the pixel count, views 1 and 9, Inferred

The render scale held at 40%, 60%, 80% and 100% of the canvas's width: 207,360, 468,480, 832,000 and 1,299,200 pixels.

| view | reading | 40% | 60% | 80% | 100% |
| --- | ---: | ---: | ---: | ---: | ---: |
| 1 | the engine's whole frame, paced | 5.01 ±0.4 | 7.04 ±0.3 | 9.48 ±0.3 | 11.63 ±1.0 |
| 1 | a frame, uncapped | 3.06 ±1.7 | 3.88 ±0.9 | 4.82 ±1.1 | 5.40 ±2.1 |
| 9 | the engine's whole frame, paced | 5.14 ±0.3 | 5.72 ±2.1 | 6.87 ±2.1 | 8.10 ±0.5 |
| 9 | a frame, uncapped | 4.87 ±3.8 | 3.27 ±1.2 | 3.79 ±0.7 | 4.42 ±0.2 |

### Medium: the JavaScript's own time for a frame

The page's frame() from its first line to its last, at the display's pace, full size. Over all 220 paced cells: median 0.28 ms, lowest 0.13, highest 0.41. (Uncapped, the page's script waits inside the frame for the GPU, so its time there is not the script's own.)

| layer | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Inferred | 0.34 | 0.27 | 0.26 | 0.28 | 0.24 | 0.24 | 0.23 | 0.27 | 0.31 |
| Found | 0.26 | 0.26 | 0.25 | 0.27 | 0.23 | 0.26 | 0.16 | 0.27 | 0.27 |

## Low detail

### Low: the engine's GPU figure at the display's pace, and 16.7 less it

What the stats line shows as "GPU", measured with the frame rate at the display's 60 a second. "left" is 16.7 ms less the figure.

| view | Inferred, full size | left | Inferred, 60% | left | Found, full size | left | Found, 60% | left |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | 5.5 ±0.3 | 11.2 | 3.4 ±0.1 | 13.3 | 4.9 ±0.1 | 11.7 | 2.7 ±0.4 | 13.9 |
| 2 | 5.1 ±0.1 | 11.5 | 3.3 ±0.0 | 13.3 | 3.8 ±0.1 | 12.9 | 2.2 ±0.0 | 14.4 |
| 3 | 6.7 ±0.1 | 10.0 | 3.4 ±0.1 | 13.2 | 5.9 ±0.3 | 10.7 | 3.0 ±0.1 | 13.7 |
| 4 | 4.7 ±0.0 | 11.9 | 3.2 ±0.4 | 13.5 | 3.4 ±0.1 | 13.2 | 2.2 ±0.4 | 14.5 |
| 5 | 5.1 ±0.1 | 11.6 | 3.2 ±0.1 | 13.5 | 4.6 ±0.0 | 12.1 | 2.6 ±0.1 | 14.0 |
| 6 | 5.4 ±0.2 | 11.2 | 3.2 ±0.1 | 13.4 | 4.8 ±0.1 | 11.9 | 2.6 ±0.0 | 14.1 |
| 7 | 3.8 ±0.1 | 12.9 | 2.5 ±0.0 | 14.2 | 3.0 ±0.0 | 13.6 | 2.0 ±0.0 | 14.7 |
| 8 | 3.2 ±0.1 | 13.5 | 2.5 ±0.0 | 14.1 | 2.7 ±0.1 | 13.9 | 1.8 ±0.1 | 14.9 |
| 9 | 4.5 ±0.2 | 12.2 | 3.2 ±0.1 | 13.5 | 4.4 ±0.1 | 12.3 | 2.5 ±0.1 | 14.2 |

### Low: what a frame costs, the frame rate uncapped

The length of a frame when the browser draws as fast as it can (the mean frame of each run). "left" is 16.7 ms less it.

| view | Inferred, full size | left | Inferred, 60% | left | Found, full size | left | Found, 60% | left |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | 3.0 ±0.1 | 13.7 | 1.9 ±0.0 | 14.7 | 2.7 ±0.2 | 13.9 | 1.6 ±0.0 | 15.1 |
| 2 | 2.8 ±0.2 | 13.9 | 1.8 ±0.1 | 14.9 | 2.2 ±0.2 | 14.5 | 1.3 ±0.0 | 15.4 |
| 3 | 3.7 ±0.2 | 13.0 | 2.0 ±0.0 | 14.7 | 3.5 ±0.2 | 13.2 | 1.8 ±0.0 | 14.9 |
| 4 | 2.7 ±0.1 | 13.9 | 1.7 ±0.1 | 14.9 | 2.2 ±0.1 | 14.4 | 1.3 ±0.1 | 15.4 |
| 5 | 3.0 ±0.1 | 13.7 | 1.8 ±0.1 | 14.8 | 2.7 ±0.0 | 13.9 | 1.6 ±0.0 | 15.1 |
| 6 | 3.1 ±0.0 | 13.6 | 1.8 ±0.0 | 14.8 | 2.8 ±0.0 | 13.8 | 1.5 ±0.1 | 15.2 |
| 7 | 2.2 ±0.1 | 14.5 | 1.4 ±0.1 | 15.2 | 1.9 ±0.1 | 14.7 | 1.2 ±0.0 | 15.5 |
| 8 | 1.9 ±0.1 | 14.7 | 1.5 ±0.1 | 15.2 | 1.7 ±0.0 | 15.0 | 1.2 ±0.0 | 15.5 |
| 9 | 2.5 ±0.1 | 14.1 | 1.7 ±0.1 | 14.9 | 2.7 ±0.0 | 14.0 | 1.5 ±0.0 | 15.2 |

### Low: pass by pass at the display's pace, Inferred, full size

Each column is what the group adds to the frame: its finish less the finish of the group before it, counted from the frame's beginning. "before the scene" is the water texture, the sky table and the placing of the plants together. "whole" is the frame from its first timestamp to its last; "less the engine's" is that whole less the engine's own figure for the same cell, measured just before it with the engine's two timestamps: in each run the columns before it add up to the whole by construction (their medians over the runs, shown here, need not quite), so this is the check that the wider timestamps measure the same frame. "own times added" is the sum of every group's own time from its beginning to its end, which is not the whole (see the record). A share at or under 0.10 ms is at or under the step Chrome rounds a timestamp to, and is marked "≤ step".

| view | before the scene | scene | light shafts | bloom | composite | whole | less the engine's | own times added |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | 0.52 | 4.39 | ≤ step | 0.21 | 0.24 | 5.44 ±0.2 | -0.03 | 15.08 |
| 2 | 0.54 | 3.84 | 0.13 | 0.30 | 0.32 | 5.14 ±0.1 | +0.02 | 13.21 |
| 3 | 0.54 | 5.53 | 0.11 | 0.25 | 0.28 | 6.68 ±0.1 | -0.02 | 21.68 |
| 4 | 0.52 | 3.67 | ≤ step | 0.22 | 0.23 | 4.74 ±0.1 | +0.01 | 12.17 |
| 5 | 0.51 | 4.07 | ≤ step | 0.22 | 0.23 | 5.12 ±0.1 | +0.01 | 14.15 |
| 6 | 0.54 | 3.74 | 0.53 | 0.31 | 0.33 | 5.46 ±0.2 | +0.02 | 14.28 |
| 7 | 0.54 | 2.53 | ≤ step | 0.24 | 0.26 | 3.67 ±0.1 | -0.12 | 8.58 |
| 8 | 0.55 | 2.14 | ≤ step | 0.25 | 0.26 | 3.30 ±0.1 | +0.13 | 6.74 |
| 9 | 0.53 | 3.15 | ≤ step | 0.24 | 0.26 | 4.28 ±0.2 | -0.20 | 10.29 |

### Low: pass by pass at the display's pace, Inferred, 60%

Each column is what the group adds to the frame: its finish less the finish of the group before it, counted from the frame's beginning. "before the scene" is the water texture, the sky table and the placing of the plants together. "whole" is the frame from its first timestamp to its last; "less the engine's" is that whole less the engine's own figure for the same cell, measured just before it with the engine's two timestamps: in each run the columns before it add up to the whole by construction (their medians over the runs, shown here, need not quite), so this is the check that the wider timestamps measure the same frame. "own times added" is the sum of every group's own time from its beginning to its end, which is not the whole (see the record). A share at or under 0.10 ms is at or under the step Chrome rounds a timestamp to, and is marked "≤ step".

| view | before the scene | scene | light shafts | bloom | composite | whole | less the engine's | own times added |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | 0.55 | 2.52 | ≤ step | 0.15 | ≤ step | 3.42 ±1.4 | +0.01 | 7.88 |
| 2 | 0.55 | 2.46 | ≤ step | 0.15 | 0.11 | 3.34 ±0.0 | +0.01 | 6.80 |
| 3 | 0.53 | 2.65 | ≤ step | 0.14 | ≤ step | 3.49 ±0.1 | +0.07 | 9.05 |
| 4 | 0.54 | 2.26 | ≤ step | 0.16 | ≤ step | 3.11 ±0.0 | -0.06 | 6.41 |
| 5 | 0.56 | 2.32 | ≤ step | 0.16 | ≤ step | 3.19 ±0.2 | +0.01 | 7.20 |
| 6 | 0.55 | 2.16 | 0.23 | 0.17 | 0.13 | 3.25 ±0.0 | +0.01 | 6.78 |
| 7 | 0.57 | 1.67 | ≤ step | 0.13 | ≤ step | 2.52 ±0.0 | +0.01 | 4.63 |
| 8 | 0.55 | 1.67 | ≤ step | 0.14 | ≤ step | 2.50 ±0.1 | -0.02 | 4.50 |
| 9 | 0.57 | 2.28 | ≤ step | 0.16 | ≤ step | 3.17 ±0.1 | -0.01 | 6.59 |

### Low: inside the scene pass by difference, Inferred, full size, uncapped

"frame" is the frame as it is (the mean of its two measurements in the cell). Each kind's column is the frame as it is less the frame with that kind left out of the scene pass: what the frame gains when the kind is drawn. "twice" is the second measurement of the frame as it is less the first, the largest of the runs: the noise of the cell. A kind's cost is a number only where every run's difference is larger than that run's own "twice" and the runs agree on its sign; otherwise it reads "inside the noise". "shadow maps" is the frame with both shadow maps drawn in every frame, as while the hour or the date moves, less the frame as it is.

| view | frame | town | plants | sea | land | sky | twice | shadow maps |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | 2.96 | inside the noise | inside the noise | +0.54 | +1.14 | inside the noise | +0.37 | +0.18 |
| 2 | 2.68 | inside the noise | inside the noise | inside the noise | +0.58 | inside the noise | -0.27 | inside the noise |
| 3 | 3.60 | +0.22 | inside the noise | +0.59 | +1.25 | inside the noise | -0.17 | inside the noise |
| 4 | 2.71 | inside the noise | inside the noise | +0.16 | +0.55 | +0.14 | -0.12 | inside the noise |
| 5 | 3.01 | +0.18 | +0.06 | +0.50 | +1.11 | +0.18 | -0.01 | +0.19 |
| 6 | 3.04 | +0.15 | +0.09 | +0.48 | +0.66 | +0.17 | -0.04 | +0.18 |
| 7 | 2.17 | -0.51 | -0.15 | inside the noise | +0.31 | inside the noise | -0.10 | +0.25 |
| 8 | 1.92 | -0.61 | inside the noise | inside the noise | +0.22 | inside the noise | +0.08 | +0.28 |
| 9 | 2.53 | -0.58 | -0.29 | +0.20 | +0.43 | inside the noise | +0.17 | +0.26 |

### Low: inside the scene pass by difference, Inferred, 60%, uncapped

"frame" is the frame as it is (the mean of its two measurements in the cell). Each kind's column is the frame as it is less the frame with that kind left out of the scene pass: what the frame gains when the kind is drawn. "twice" is the second measurement of the frame as it is less the first, the largest of the runs: the noise of the cell. A kind's cost is a number only where every run's difference is larger than that run's own "twice" and the runs agree on its sign; otherwise it reads "inside the noise".

| view | frame | town | plants | sea | land | sky | twice |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | 1.92 | +0.18 | inside the noise | +0.46 | +0.56 | inside the noise | -0.10 |
| 2 | 1.79 | +0.22 | +0.20 | +0.17 | +0.35 | inside the noise | -0.07 |
| 3 | 2.00 | +0.21 | inside the noise | +0.52 | +0.67 | inside the noise | +0.12 |
| 4 | 1.74 | +0.26 | +0.11 | inside the noise | +0.38 | inside the noise | +0.10 |
| 5 | 1.82 | +0.24 | inside the noise | +0.40 | +0.48 | inside the noise | +0.06 |
| 6 | 1.83 | +0.20 | inside the noise | +0.35 | +0.33 | inside the noise | -0.09 |
| 7 | 1.45 | inside the noise | inside the noise | inside the noise | inside the noise | inside the noise | +0.20 |
| 8 | 1.45 | inside the noise | +0.13 | +0.14 | +0.13 | inside the noise | -0.17 |
| 9 | 1.76 | inside the noise | inside the noise | +0.17 | +0.36 | inside the noise | +0.08 |

### Low: the cost against the pixel count, views 1 and 9, Inferred

The render scale held at 40%, 60%, 80% and 100% of the canvas's width: 207,360, 468,480, 832,000 and 1,299,200 pixels.

| view | reading | 40% | 60% | 80% | 100% |
| --- | ---: | ---: | ---: | ---: | ---: |
| 1 | the engine's whole frame, paced | 2.66 ±0.0 | 3.44 ±0.0 | 4.33 ±0.0 | 5.68 ±0.5 |
| 1 | a frame, uncapped | 1.47 ±0.0 | 1.89 ±0.1 | 2.41 ±0.1 | 3.19 ±0.0 |
| 9 | the engine's whole frame, paced | 2.72 ±0.0 | 3.15 ±0.0 | 3.85 ±0.0 | 4.53 ±0.0 |
| 9 | a frame, uncapped | 1.49 ±0.0 | 1.72 ±0.0 | 2.03 ±0.1 | 2.42 ±0.1 |

### Low: the JavaScript's own time for a frame

The page's frame() from its first line to its last, at the display's pace, full size. Over all 132 paced cells: median 0.26 ms, lowest 0.06, highest 0.35. (Uncapped, the page's script waits inside the frame for the GPU, so its time there is not the script's own.)

| layer | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Inferred | 0.14 | 0.26 | 0.24 | 0.15 | 0.13 | 0.16 | 0.20 | 0.20 | 0.18 |
| Found | 0.26 | 0.22 | 0.14 | 0.14 | 0.12 | 0.15 | 0.15 | 0.29 | 0.31 |

## Cells whose runs are more than a millisecond apart

Whole-frame cells only: the engine's figure, the whole frame by the wider timestamps, the uncapped frame and the sweeps. The shares of single passes and the cells with a kind left out are not checked here.

- High, paced v1 s1 Inferred engine, engine GPU: 12.93, 13.20, 11.95 ms
- High, paced v1 s1 Found engine, engine GPU: 12.01, 13.12, 11.25 ms
- High, paced v2 s1 Inferred engine, engine GPU: 9.26, 9.87, 8.41 ms
- High, paced v2 s1 Found engine, engine GPU: 8.40, 9.28, 7.78 ms
- High, paced v9 s1 Inferred engine, engine GPU: 7.73, 8.13, 7.08 ms
- High, uncapped v4 s1 Found passes, uncapped frame: 5.79, 6.29, 5.15 ms
- High, uncapped v5 s1 Found passes, uncapped frame: 7.61, 9.74, 7.15 ms
- High, uncapped v6 s1 Inferred passes, uncapped frame: 6.53, 6.84, 5.36 ms
- High, paced v1 s1 Inferred passes, whole frame by the wider timestamps: 12.86, 13.23, 11.13 ms
- High, paced v2 s1 Inferred passes, whole frame by the wider timestamps: 9.25, 10.29, 8.48 ms
- High, paced v3 s1 Inferred passes, whole frame by the wider timestamps: 11.54, 12.10, 10.76 ms
- High, paced v5 s1 Inferred passes, whole frame by the wider timestamps: 12.40, 10.33, 11.61 ms
- High, paced v9 s1 Inferred passes, whole frame by the wider timestamps: 7.76, 8.44, 6.89 ms
- High, paced sweep v1 s1, whole frame (sweep): 10.65, 12.19, 10.53 ms
- Medium, paced v1 s1 Inferred engine, engine GPU: 12.25, 11.60, 10.87, 9.30, 10.74 ms
- Medium, paced v1 s1 Found engine, engine GPU: 11.61, 12.12, 10.32, 7.68, 11.02 ms
- Medium, paced v2 s1 Inferred engine, engine GPU: 9.00, 10.38, 10.91, 6.18, 9.15 ms
- Medium, paced v2 s1 Found engine, engine GPU: 8.32, 8.65, 10.07, 5.53, 8.41 ms
- Medium, paced v3 s1 Inferred engine, engine GPU: 11.19, 11.32, 12.87, 8.17, 11.34 ms
- Medium, paced v3 s0.6 Inferred engine, engine GPU: 5.68, 5.92, 4.95, 5.89, 6.15 ms
- Medium, paced v3 s1 Found engine, engine GPU: 10.50, 10.76, 10.65, 6.61, 10.05 ms
- Medium, paced v4 s1 Inferred engine, engine GPU: 9.26, 9.25, 9.52, 8.33, 9.19 ms
- Medium, paced v4 s0.6 Inferred engine, engine GPU: 5.55, 5.39, 5.03, 5.89, 6.15 ms
- Medium, paced v4 s1 Found engine, engine GPU: 8.46, 8.51, 8.54, 7.99, 7.50 ms
- Medium, paced v5 s1 Inferred engine, engine GPU: 10.78, 12.05, 11.03, 10.84, 10.42 ms
- Medium, paced v5 s1 Found engine, engine GPU: 10.94, 11.57, 11.45, 7.06, 11.50 ms
- Medium, paced v5 s0.6 Found engine, engine GPU: 10.43, 6.15, 5.64, 5.97, 6.09 ms
- Medium, paced v6 s1 Inferred engine, engine GPU: 10.04, 10.93, 10.57, 9.59, 9.62 ms
- Medium, paced v6 s1 Found engine, engine GPU: 8.77, 10.17, 10.12, 8.64, 7.75 ms
- Medium, paced v6 s0.6 Found engine, engine GPU: 9.70, 5.26, 5.36, 5.35, 5.18 ms
- Medium, paced v7 s0.6 Inferred engine, engine GPU: 5.28, 4.05, 4.13, 4.11, 4.12 ms
- Medium, paced v7 s1 Found engine, engine GPU: 5.68, 5.78, 5.73, 3.55, 5.81 ms
- Medium, paced v7 s0.6 Found engine, engine GPU: 9.80, 3.48, 3.51, 3.97, 3.63 ms
- Medium, paced v8 s0.6 Inferred engine, engine GPU: 12.81, 4.16, 4.05, 4.65, 4.03 ms
- Medium, paced v8 s1 Found engine, engine GPU: 5.27, 4.89, 4.19, 4.66, 5.32 ms
- Medium, paced v8 s0.6 Found engine, engine GPU: 5.83, 3.47, 3.44, 3.36, 3.48 ms
- Medium, paced v9 s1 Found engine, engine GPU: 10.81, 10.77, 10.70, 10.03, 8.35 ms
- Medium, paced v9 s0.6 Found engine, engine GPU: 10.23, 5.60, 5.58, 5.56, 5.58 ms
- Medium, uncapped v1 s1 Inferred passes, uncapped frame: 8.97, 5.82, 6.90, 6.35, 6.56 ms
- Medium, uncapped v1 s0.6 Inferred passes, uncapped frame: 11.81, 5.45, 4.02, 4.83, 3.96 ms
- Medium, uncapped v1 s1 Found passes, uncapped frame: 8.06, 9.09, 7.86, 6.84, 6.88 ms
- Medium, uncapped v1 s0.6 Found passes, uncapped frame: 8.79, 5.38, 3.87, 5.39, 3.80 ms
- Medium, uncapped v2 s1 Inferred passes, uncapped frame: 16.88, 13.04, 4.73, 5.03, 5.06 ms
- Medium, uncapped v2 s0.6 Inferred passes, uncapped frame: 4.58, 5.02, 3.14, 4.17, 3.10 ms
- Medium, uncapped v2 s1 Found passes, uncapped frame: 12.48, 11.42, 4.78, 4.79, 4.39 ms
- Medium, uncapped v2 s0.6 Found passes, uncapped frame: 4.64, 2.60, 2.92, 5.61, 2.69 ms
- Medium, uncapped v3 s0.6 Inferred passes, uncapped frame: 3.56, 3.27, 3.50, 6.05, 3.40 ms
- Medium, uncapped v3 s1 Found passes, uncapped frame: 9.88, 11.57, 6.71, 5.51, 5.59 ms
- Medium, uncapped v3 s0.6 Found passes, uncapped frame: 2.98, 3.05, 3.08, 5.71, 3.04 ms
- Medium, uncapped v4 s1 Inferred passes, uncapped frame: 10.84, 9.64, 5.17, 4.94, 5.15 ms
- Medium, uncapped v4 s0.6 Inferred passes, uncapped frame: 2.96, 2.96, 3.07, 5.42, 3.15 ms
- Medium, uncapped v4 s1 Found passes, uncapped frame: 11.93, 6.94, 5.02, 4.38, 5.10 ms
- Medium, uncapped v4 s0.6 Found passes, uncapped frame: 2.60, 2.63, 2.68, 6.75, 2.75 ms
- Medium, uncapped v5 s1 Inferred passes, uncapped frame: 6.99, 10.05, 5.92, 6.43, 6.76 ms
- Medium, uncapped v5 s0.6 Inferred passes, uncapped frame: 3.66, 3.68, 3.85, 5.40, 4.11 ms
- Medium, uncapped v5 s1 Found passes, uncapped frame: 7.54, 15.44, 7.05, 7.12, 7.16 ms
- Medium, uncapped v6 s1 Inferred passes, uncapped frame: 13.36, 8.90, 5.59, 6.20, 6.22 ms
- Medium, uncapped v6 s1 Found passes, uncapped frame: 11.52, 6.76, 5.42, 6.13, 6.18 ms
- Medium, uncapped v7 s1 Inferred passes, uncapped frame: 5.74, 12.44, 3.80, 3.55, 3.70 ms
- Medium, uncapped v7 s1 Found passes, uncapped frame: 5.09, 8.44, 3.44, 3.52, 3.45 ms
- Medium, uncapped v8 s1 Inferred passes, uncapped frame: 6.21, 3.43, 3.21, 3.13, 3.11 ms
- Medium, uncapped v8 s1 Found passes, uncapped frame: 6.62, 3.76, 3.13, 3.04, 2.93 ms
- Medium, uncapped v8 s0.6 Found passes, uncapped frame: 1.98, 1.98, 2.02, 5.22, 2.05 ms
- Medium, uncapped v9 s1 Inferred passes, uncapped frame: 4.74, 10.35, 5.27, 4.56, 4.77 ms
- Medium, uncapped v9 s1 Found passes, uncapped frame: 5.43, 7.73, 5.28, 5.07, 5.24 ms
- Medium, uncapped v9 s0.6 Found passes, uncapped frame: 3.12, 3.07, 3.04, 5.10, 3.23 ms
- Medium, paced v1 s1 Inferred passes, whole frame by the wider timestamps: 12.31, 12.01, 11.18, 9.27, 11.50 ms
- Medium, paced v2 s1 Inferred passes, whole frame by the wider timestamps: 9.22, 10.26, 9.44, 4.95, 9.19 ms
- Medium, paced v3 s1 Inferred passes, whole frame by the wider timestamps: 11.16, 10.86, 11.44, 8.37, 11.19 ms
- Medium, paced v5 s1 Inferred passes, whole frame by the wider timestamps: 10.77, 11.78, 10.38, 7.98, 11.30 ms
- Medium, paced v6 s1 Inferred passes, whole frame by the wider timestamps: 10.63, 10.41, 11.11, 10.21, 9.53 ms
- Medium, paced v2 s0.6 Inferred passes, whole frame by the wider timestamps: 5.53, 5.51, 6.50, 5.37, 5.94 ms
- Medium, paced v3 s0.6 Inferred passes, whole frame by the wider timestamps: 5.55, 5.89, 5.03, 6.01, 6.30 ms
- Medium, paced v6 s0.6 Inferred passes, whole frame by the wider timestamps: 8.17, 5.99, 5.99, 6.85, 5.89 ms
- Medium, paced v7 s0.6 Inferred passes, whole frame by the wider timestamps: 10.02, 4.06, 4.13, 4.10, 4.11 ms
- Medium, paced v8 s0.6 Inferred passes, whole frame by the wider timestamps: 8.47, 4.28, 3.62, 4.21, 4.07 ms
- Medium, paced v9 s0.6 Inferred passes, whole frame by the wider timestamps: 10.57, 5.67, 5.51, 5.65, 5.71 ms
- Medium, paced sweep v1 s1, whole frame (sweep): 11.63, 11.83, 12.61, 10.65, 10.95 ms
- Medium, uncapped sweep v1 s0.4, uncapped frame (sweep): 2.72, 2.90, 3.06, 6.14, 3.06 ms
- Medium, uncapped sweep v1 s0.6, uncapped frame (sweep): 3.88, 3.83, 3.87, 5.56, 3.98 ms
- Medium, uncapped sweep v1 s0.8, uncapped frame (sweep): 4.80, 4.67, 5.06, 6.93, 4.82 ms
- Medium, uncapped sweep v1 s1, uncapped frame (sweep): 5.39, 5.08, 5.40, 9.26, 5.85 ms
- Medium, paced sweep v9 s0.6, whole frame (sweep): 5.80, 9.88, 5.68, 5.62, 5.72 ms
- Medium, paced sweep v9 s0.8, whole frame (sweep): 7.05, 10.91, 6.87, 6.77, 6.84 ms
- Medium, uncapped sweep v9 s0.4, uncapped frame (sweep): 4.57, 4.43, 5.26, 11.96, 4.87 ms
- Medium, uncapped sweep v9 s0.6, uncapped frame (sweep): 3.30, 3.07, 3.27, 5.42, 3.20 ms
- Medium, uncapped sweep v9 s0.8, uncapped frame (sweep): 3.68, 3.70, 3.83, 5.00, 3.79 ms
- Low, paced v1 s0.6 Inferred passes, whole frame by the wider timestamps: 3.42, 3.33, 6.03 ms
- Low, paced sweep v1 s1, whole frame (sweep): 5.68, 4.61, 5.70 ms

## Problems the page logged during the runs

None.
