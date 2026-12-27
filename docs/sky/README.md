# The sky

Written for work order 011 (`docs/tasks/011-the-sky.md`) on 2026-12-27, by the lane that built it (Claude Fable 5.2). The decisions behind it are D33, D34, D37, D75, D76, D91 (4), D96 and D101.

**What this is.** The page's sun, moon, five planets and stars are no longer drawn by rule or by dice. A model puts each where it stood for one place (the town), a year between 1800 and 1500 BCE, a day counted from the spring equinox and an hour of local solar time. It is a computation, not an observation: nobody recorded this sky. The Milky Way, the moon's markings, every colour and every brightness are made by eye and are liberties (§12).

**What it is not.** No eclipse, rising or other event is shown, listed or named. No star, planet or month has an ancient name. The moon lights nothing. The air is the page's own of before (work order 026 builds the air). **No iPad and no phone has seen this sky**, and no astronomer and no archaeologist has checked it. Every picture named here was looked at by the building agent only.

## 1. In short

| | |
|---|---|
| Sun, moon, Mercury, Venus, Mars, Jupiter, Saturn | Series fitted by this order to NASA JPL's DE441 ephemeris for 1850 to 1450 BCE. Against JPL Horizons at 400 instants the fit never sampled, the worst error in direction is 2.4″ for the sun, 5.0″ for the moon and 13.6″ for the worst planet (§6) |
| Stars | 8,872 stars of magnitude 6.5 or brighter: 8,868 from the Hipparcos Catalogue, α Centauri as one point at its pair's centre of mass, and three from Tycho-2 (D101). Each is carried through space by its own motion to the year shown (§7) |
| The place | 36.35170° N, 25.40345° E: the centre of the excavated plan (§4) |
| The hour | Local solar time: the sun is due south at 12 (D91 (4)) |
| The clock error | About 37,555 s in 1628 BCE, known to about 2,314 s (39 minutes). At a given hour it moves the moon about 20′, two thirds of its own width, and the stars and planets 1′ to 2′ (§5) |
| The check | `node tools/sky/check.mjs`: 84 lines, every one inside its tolerance; it fails on each of three wrong inputs (§6) |
| In the page | `source/src/sky.js` (the model), `sky-model.js` (the fitted numbers), `stars-data.js` (the stars), and the drawing in `shaders.js` and `main.js` |

## 2. What is computed, and how

**The sun and the planets.** Each is an ellipse whose six elements drift evenly with time (the form of Standish and Williams's approximate positions; none of their numbers is used), fitted here by least squares to DE441, plus a series of periodic terms for what the ellipse leaves. The sun is the Earth's path turned round; its series also has the moon's arguments, because the Earth circles the centre of mass it shares with the moon. Uranus and Neptune are fitted only as arguments for the others' terms and are not drawn.

**The moon.** Series alone, in the moon's four arguments (its elongation from the sun, the sun's anomaly, its own anomaly, its distance from its node), in the mean ecliptic of the date. The arguments start from the IAU 1980 expressions and are fitted too, because those were made for the present.

**The fit** is `tools/sky/fit.mjs`. It reads positions that `tools/sky/fetch.mjs` took from JPL Horizons into the tools' cache (ignored by git) and writes `source/src/sky-model.js`. Nothing of DE441 is carried but the fitted numbers. It is the lane's own fit, not a published theory: its only claim to be right is the check (§6), which measures it against Horizons at instants and hours the fit never sampled, and against numbers that do not come from Horizons.

**From the solar system to the town's sky**, in `sky.js`:

1. The light's travel time and the Earth's own speed (aberration), for the sun and each planet.
2. Precession: the long-term model of Vondrák, Capitaine and Wallace (2011), with the numbers of ERFA's code. The usual short-term formulas are not valid 3,600 years back.
3. Nutation: the four largest terms of the IAU 1980 series (the moon's node, and the sun's and the moon's longitudes).
4. The observer: on the WGS 84 ellipsoid at the town, so the moon is seen from Akrotiri and not from the Earth's centre (that moves it by up to about a degree).
5. The Earth's turning: taken from the sun, not from a clock (§4).
6. The air's lift near the horizon: Sæmundsson's formula. Below 1° under the horizon the lift is held at its value there.

**The moon's phase and age.** The lit share comes from the angle at the moon between the town and the sun. The age is the time since the new moon before, found on the model itself. The Date row's words are fixed words of the interface: "new moon", "waxing crescent", "first quarter", "waxing gibbous", "full moon", "waning gibbous", "last quarter", "waning crescent", and "n days old".

**Nothing allocates in a frame.** Every function fills arrays made once. The sky is computed again only when the year, the day or the hour has moved; the stars' own motion is redone only when the instant has moved by more than 90 days.

**One function for a later events order:** `skyBodies(jd, upTo)` in `sky.js` gives the places of the sun, the moon and the planets at an instant (a Julian date of TT), with `skyHorizon` for the view from the town; `skySet(year, day, hour)` is the page's own way in.

## 3. Sources

One row for each source the build rests on, for the check before merging. "Read" is where and when the lane or one of its two research agents read it. Files fetched are in `tools/sky/cache/` (ignored by git).

| # | Source | What was used from it | Where it was read | When |
|---|---|---|---|---|
| 1 | NASA JPL DE441 ephemeris, through JPL Horizons | The positions the model is fitted to (1850 to 1450 BCE), and every reference answer of the check: 400 instants from the Earth's centre, 120 from the town, the equinoxes, the calendar | The Horizons API, `https://ssd.jpl.nasa.gov/api/horizons.api`; the requests are in `tools/sky/fetch.mjs` and `tools/sky/lib.mjs` | 2026-12-26 and 27 |
| 2 | JPL Horizons manual | DE441's span: "The JPL DE-441 solar system solution [1] is the basis of planetary barycenter motion data over the interval from 13201 B.C. to A.D. 17191; Horizons currently makes available only the sub-interval from 9999 BC to A.D. 9999". Its stated accuracy: "Uncertainties in major planet ephemerides range from meter to 1000+ km in the state-of-the-art JPL/DE441 ephemeris". **It gives no figure for ancient dates.** | `https://ssd.jpl.nasa.gov/horizons/manual.html`, "Solar System Model" and "Statement of Ephemeris Limitations" | 2026-12-27 |
| 3 | Park, Folkner, Williams and Boggs 2021, AJ 161, 105 | "DE441 assumes no damping between the lunar liquid core and the solid mantle, which avoids a divergence when integrated backward in time. Therefore, DE441 is less accurate than DE440 for the current century, but covers a much longer duration of years −13,200 to +17,191". "DE441 is recommended for analyzing historical data earlier than the modern range data". **No figure for the moon's error in antiquity was found in it.** | The journal's open-access page, abstract and p. 2 | 2026-12-27 |
| 4 | The clock error ΔT as Horizons keeps it | The curve the page uses, 65.8 + 31.4576 × ((year − 1825.44) / 100)² seconds, read from Horizons' own answers (the difference between its TT and UT at the check's instants); it agrees with them to 0.024 s. The manual prints the curve as "9999 BC to 721 BC 65.62 + 31.351922682 * T^2 UT1 cent. since JD1825", and says: "At 3000 B.C., the uncertainty in UT is about 4 hours." | Horizons' answers; the manual, "Universal Time (TDB -> UT Conversion)" | 2026-12-26 and 27 |
| 5 | ΔT's uncertainty | One standard error: 2,931 s at 1800 BCE, 2,314 s at 1628 BCE, 1,897 s at 1500 BCE (Huber's figure) | `docs/research/verification/T9.md`, as T9's check confirmed it | checked by T9's check |
| 6 | Morrison, Stephenson, Hohenkerk and Zawilski 2021 (the 2020 addendum), and HM Nautical Almanac Office's list | Not used in the model. Read for comparison: the list gives ΔT 41,040 ± 1,080 s for −1800, 38,880 ± 1,080 for −1700, 36,720 ± 720 for −1600 and 34,920 ± 720 for −1500, and does not say what confidence its ± is. **The addendum's main text could not be read** (the publisher refused the request); its abstract and supplement were, and give no formula before −720 | `https://hpiers.obspm.fr/eoppc/series/longterm/hmnao_a_2021.eop` (the IERS copy of the list) | 2026-12-27 |
| 7 | Vondrák, Capitaine and Wallace 2011, A&A 534, A22: long-term precession | The periodic and polynomial terms of the pole of the ecliptic and the pole of the equator | ERFA's `ltpecl.c`, `ltpequ.c`, `ltp.c` (`https://github.com/liberfa/erfa`, `src/`); the paper itself was not read | 2026-12-26 |
| 8 | IAU 1980 nutation | Its four largest terms, and the starting values of the moon's arguments | ERFA's `nut80.c` | 2026-12-26 |
| 9 | Earth rotation angle (IAU 2000) and the precession in right ascension (IAU 2006) | The Earth's turning at a UT, used to find which instant an hour is (§4), and by the check; the obliquity at J2000, 84381.406″ | ERFA's `era00.c`, `gmst06.c`, `obl06.c` | 2026-12-26 |
| 10 | Sæmundsson 1986, Sky and Telescope 72, 70: refraction | The lift 1.02′ / tan(h + 10.3° / (h + 5.11°)) for a true height h | **Not read at the source** (the scan was refused). Read as quoted by Jenkins 2013, Eur. J. Phys. 34, 633 (arXiv:1208.1043, p. 11, Eq. 19): "Sæmundsson proposed a simple formula for the apparent shift in altitude, Δα, as a function of the true altitude α, accurate to within 0.07′ for all values of α". Its conditions (1010 mb, 10 °C) were found second-hand only | 2026-12-27 |
| 11 | The moon's mean radius, 1737.4 km | The size of the moon's disc | NSSDCA Moon Fact Sheet ("Volumetric mean radius (km)" 1737.4), `https://nssdc.gsfc.nasa.gov/planetary/factsheet/moonfact.html`; JPL, `https://ssd.jpl.nasa.gov/sats/phys_par/` ("Mean Radius (km)" 1737.4 ± 0.1) | 2026-12-27 |
| 12 | Mallama and Hilton 2018, Astronomy and Computing 25, 10 | The planets' magnitudes: equations 2 (Mercury), 3 and 4 (Venus), 6 without its two last terms (Mars), 8 (Jupiter), 10 (Saturn with its rings) | arXiv:1808.01973, pp. 11 to 18 | 2026-12-27 |
| 13 | Saturn's pole | 40.589° and 83.537° (right ascension and declination in the ICRF at J2000), less 0.036° and 0.004° a century | JPL Horizons' answers for Saturn (its quantity 32, the pole) | 2026-12-27 |
| 14 | The Hipparcos Catalogue (ESA 1997, ESA SP-1200), CDS I/239, `hip_main.dat` | Each star's place (ICRS, epoch J1991.25), own motion, parallax, V magnitude and colour index B−V: fields H1, H5, H8, H9, H11, H12, H13, H37 | `https://vizier.cfa.harvard.edu/ftp/cats/I/239/` (the CfA mirror of the CDS; the CDS's own servers did not answer): 118,218 rows, sha256 `58ceabb104d647160d9437ce6e513a02a036bb4ad9f8879a5a22fd52943616e0` | 2026-12-27 |
| 15 | The Hipparcos Catalogue, vol. 1 | §1.5.5: how a star is carried through space in a straight line; §1.5.3: the galactic frame (§9) | `https://www.cosmos.esa.int/documents/532822/552851/vol1_all.pdf` | 2026-12-27 |
| 16 | ESA's terms for Hipparcos and Gaia | §7, word for word | `https://www.cosmos.esa.int/web/esdc/terms-and-conditions`; `https://www.cosmos.esa.int/web/gaia-users/license`; the ReadMe of I/239 | 2026-12-27 |
| 17 | Gaia DR4 (214 stars) and DR3 (8 stars) | Radial velocities only (D96) | The Gaia archive, `https://gea.esac.esa.int/tap-server/tap`; star by star in `docs/sky/radial-velocities.md` | 2026-12-27 |
| 18 | Soubiran et al. 2018, A&A 616, A7 | Radial velocities of HIP 2021, 8102, 16537, 99240, 102422 | Its table at the CDS (J/A+A/616/A7, `rvstdcat`), through the CfA mirror; the paper itself was not read | 2026-12-27 |
| 19 | Bond et al. 2017, ApJ 840, 70; Bond et al. 2015, ApJ 813, 106 | The radial velocity of the centre of mass of Sirius (−7.70 km/s) and of Procyon (−4.115 km/s) | arXiv:1703.10625 and arXiv:1510.00485 (the papers' source text) | 2026-12-27 |
| 20 | Akeson, Beichman, Kervella, Fomalont and Benedict 2021, AJ 162, 14 | α Centauri's centre of mass: its place, own motion, parallax and radial velocity at J2019.5 (§7) | arXiv:2104.10086 (the paper's source text), its two tables | 2026-12-27 |
| 21 | The Tycho-2 Catalogue (Høg et al. 2000, A&A 355, L27), CDS I/259 | The place and own motion of three stars Hipparcos gives none for (D101; §7) | `https://vizier.cfa.harvard.edu/ftp/cats/I/259/`, `tyc2.dat` and its ReadMe ("License: CC-BY-NC-3.0 IGO") | 2026-12-27 |
| 22 | The galactic frame | The galactic pole at 192.85948°, +27.12825° (ICRS) and the node at 32.93192°: "regarded as exact" | ERFA's `icrs2g.c`, Note 1; the Hipparcos Catalogue, vol. 1, §1.5.3, pp. 91 to 92 | 2026-12-27 |
| 23 | The sun's colour index, B−V = 0.653 ± 0.005 | Which star colour is drawn white (0.65) | Ramírez et al. 2012, ApJ 752, 5 (arXiv:1204.0828, abstract) | 2026-12-27 |
| 24 | Research lane T9, as checked | The second set of answers of the check: the seasons of 1628 BCE, the sunrise directions, the obliquity, the pole among the stars, an eclipse of the moon (from NASA's canon), the equation of time, the pole's distance from four stars, the own motion of three stars, HIP 30438's height | `docs/research/verification/T9.md` §3 | checked by T9's check |
| 25 | The CDS's terms | "The Data Sets must be cited in any work or product that uses them … at least: 'CDS/SIMBAD', 'CDS/VizieR', 'CDS/Aladin'." "Datasets subject to a specific licence from the data Contributor are distributed in accordance with the licence rights." | `https://cds.unistra.fr/legals/` (updated 7 January 2026). The older "Rules of usage of VizieR data" page no longer exists at its address | 2026-12-27 |
| 26 | JPL's terms | A citation is asked for: "Giorgini, JD and JPL Solar System Dynamics Group, NASA/JPL Horizons On-Line Ephemeris System, < https://ssd.jpl.nasa.gov/horizons/ >, data retrieved YYYY-MON-DD." **No licence statement for ephemeris data was found.** | `https://ssd.jpl.nasa.gov/about/` and the Horizons manual, "Acknowledgements" | 2026-12-27 |

**Written from the lane's own knowledge and not read at a source in this order** (for the check before merging): the astronomical unit, 149,597,870.7 km; light's time over it, 499.004783836 s; the WGS 84 ellipsoid, 6,378.137 km and 1 / 298.257223563; the mean length of the moon's month, 29.530589 days, used only as the first step of a search that ends on the model itself; the ratios of the Julian calendar.

**Read and not used:** Green 1992 (International Comet Quarterly 14, 55) gives 0.28 magnitudes of dimming for each air mass on an average night at sea level. The page dims the stars with its own air instead (§10), which has not been compared with that figure.

## 4. The place, the instant and the date

**The place.** The observer stands at the centre of the drawn walls of the excavated plan: 36.35170° N, 25.40345° E, in the world's metres x −139, z 5914 (`docs/town/README.md` §1), 20 m above the ellipsoid. The sky is the same wherever the camera goes.

- **A point of the order's code map is wrong.** It says to check this against `TNX`, `TNZ` in `world.js`. Those are (−12, 5744): the middle of the whole built town with its rebuilt outskirts, which is 36.35324° N, 25.40487° E by the four numbers of `tools/terrain/lib.mjs`. That is 212 m from the plan's centre (127 m east and 170 m north), about 6″ of latitude. The sky uses the plan's centre, as the order says; `dev.sky().place` prints both.
- **T9's point** (36.3517° N, 25.4035° E) is 4.5 m east of it.
- **The grid's north is true north.** The world's x is longitude and its z is latitude, each times a fixed number of metres (`tools/terrain/lib.mjs`), so a line of constant x is a meridian. Nothing is turned.

**The year** is the page's own value, `F[YEAR]` in `main.js`, which `setYear(y)` sets and `dev.year(y)` calls. The released page has no control for it (D76). The sky is fitted and checked for 1800 to 1500 BCE; a year outside is held at the nearer end, and `dev.sky().held` says so.

**The day** is counted from the spring equinox of the year shown, now the equinox the model computes: the instant at which the sun's apparent longitude of the date is zero. Day 0 is the local day that equinox falls in. In 1628 BCE the equinox is 4 April 23:59 TT by the Julian calendar, 0.2 minutes from Horizons' own. The ground and the plants are not moved: they count the same days.

**The hour is local solar time** (D91 (4)): the sun is due south at 12. So the Earth's turning is not taken from a clock but from the sun: the local sidereal time is the sun's right ascension plus the hour's angle. The sun's uneven pace through the year (it runs up to 18.5 minutes behind an even clock in mid-February and 11.8 ahead in early June, in 1628 BCE) is taken up in *which instant* an hour is, where nobody sees it; the sun stands where its hour says, to 0.14 seconds of time.

**The instant** is found by `skyInstant(year, day, hour)` in `sky.js`: a Julian date of Terrestrial Time. To know how far the moon and the planets have gone by that hour, the model needs to know which instant it is, and that needs the clock error (§5).

**The two forms of a date.** `dev.sky()` in the development page, and the tools, print both: the proleptic Julian calendar date with its time in TT and in UT, and the seasonal date the page shows. The released page shows the seasonal date and the moon only (D76; `docs/WORLD_CLOCK.md` §6). For example, the world opens on day 65.9 ("25 May"), which is 9 June 1628 BCE by the Julian calendar.

**The page's year runs from spring to spring, and the Julian year from January.** The winter solstice the page shows in "1628 BCE" (day 274) falls in early January of 1627 BCE by the Julian count. T9's December solstice "of 1628 BCE" (3 January 1628) is the one before the page's year begins; the check compares that one.

**The seam of the year.** The page's year has 365 days and the true year about 365.24. After day 364 the page goes back to day 0 of the same year, not on to the next year. So at the seam the sky steps back a year: the sun moves by a quarter of a day of its path, which is not seen, but the moon and the planets jump to where they were a year before. In 1628 BCE the moon is a waxing crescent four days old at the end of day 364 and a waning moon 23 days old on day 0. This is liberty S-L3.

## 5. The clock error, and what it does

How far the Earth had turned by a given instant 3,600 years ago is not known exactly, because the day has been slowly lengthening at a rate that is itself uncertain. The difference between an even clock (TT) and the turning Earth (UT) is ΔT.

| Year | ΔT as the page has it | One standard error (Huber, as T9's check confirmed) |
|---|---|---|
| 1800 BCE | 41,384 s (11.5 hours) | 2,931 s (49 minutes) |
| 1628 BCE | 37,555 s (10.4 hours) | 2,314 s (39 minutes) |
| 1500 BCE | 34,826 s (9.7 hours) | 1,897 s (32 minutes) |

**What it does here.** The hour is tied to the sun, so the sun stands where its hour says whatever ΔT is. ΔT decides only which instant that hour is. If the Earth had turned more or less than assumed, the same sun-hour at Akrotiri came earlier or later, and everything that moves against the sun had gone less or more of its way: the moon most, the planets a little, and the stars because the sun they are timed by has moved among them.

`node tools/sky/clock.mjs` measures it: it asks the page's own model for the sky at the same year, day and hour twice, once with ΔT one standard error larger, over 365 days and 8 hours each, and prints how far each body moved against the horizon.

| One standard error moves | 1800 BCE: mean, most | 1628 BCE: mean, most | 1500 BCE: mean, most |
|---|---|---|---|
| the sun | 0.53′, 0.84′ | 0.42′, 0.66′ | 0.35′, 0.54′ |
| the moon | 24.97′, 29.75′ (0.80 of its disc) | 19.78′, 23.64′ (0.64 of its disc) | 16.21′, 19.11′ (0.52 of its disc) |
| Mercury | 1.78′, 4.63′ | 1.47′, 3.71′ | 1.20′, 2.92′ |
| Venus | 0.85′, 1.17′ | 0.83′, 2.34′ | 0.67′, 2.03′ |
| Mars | 0.66′, 0.99′ | 0.94′, 1.90′ | 0.87′, 1.67′ |
| Jupiter | 1.66′, 2.22′ | 1.33′, 1.82′ | 1.20′, 1.49′ |
| Saturn | 1.94′, 2.28′ | 1.46′, 1.70′ | 1.14′, 1.43′ |
| the stars | 2.01′, 2.25′ | 1.59′, 1.78′ | 1.30′, 1.46′ |

Two standard errors move the moon 49.9′, 39.6′ and 32.4′ in the three years. The moon's disc is about 31′ wide. The sun's own small figure is the change of its declination in those minutes. These agree with the integrator's estimate in the order (the moon about 20′ and the stars about 1.6′ in 1628 BCE).

**The Earth's turning used far from its own years.** To find which instant an hour is, the page uses today's formula for the Earth's rotation with a precession polynomial made for the present. Against Horizons, which carries the Earth's axis back another way, every body's height and compass direction from the town differ by about 1.0′ (§6, part 2), the same for all. Because the hour is tied to the sun, this moves nothing a viewer sees but the instant, by about 4 seconds, in which the moon goes about 2″.

**The grades, by D75** (the standard's §3, "For a computed sky"). These are the lane's reading, for the integrator to confirm:

| | Grade | Why |
|---|---|---|
| The sun's place at an hour | A | It does not depend on ΔT (0.4′, the change of its declination, cannot be seen). The model is within 2.4″ of DE441 |
| The moon's phase and age on a day | A | One standard error of ΔT is 39 minutes of the moon's month: 0.03 of a day of age |
| The moon's place at an hour | **B** | One standard error moves it two thirds of its own width; the eye sees that |
| The stars' pattern, the pole, which stars rise at all | A | They do not depend on ΔT. The stars' own motions are measured (§7) |
| The stars and planets against the horizon at an hour | A, with the figure stated | 1′ to 2′ (Mercury up to 4.6′): about what the sharpest eye can tell, and less than one pixel of this page (about 3′) |
| The planets' places among the stars on a day | A | Within 14″ of DE441. ΔT moves them among the stars far less than it moves the moon: by the table's figures less the stars' own, which is under 3′ for Mercury at most and under 1′ for the others on an average day |
| Every colour, brightness and size; the Milky Way; the moon's markings; the air | C | Made by eye (§12) |

**One thing the rule's words do not fit.** Grade A asks for "a published model whose stated error for the date is below what the eye can tell". The model here is the lane's own fit to DE441, and neither JPL's manual nor the DE441 paper states an error for these years (§3, rows 2 and 3). What can be stated is how far the fit is from DE441 (14″ at worst), not how far DE441 is from the true sky of 1628 BCE. For the moon, the position along its path in antiquity is tied to the same tidal slowing that ΔT comes from, so the moon's B covers it. This is a question for the integrator (the Result, questions).

**A second figure for the uncertainty.** HM Nautical Almanac Office's 2021 list gives ± 720 s at −1600 where Huber's figure is 2,314 s, and does not say what its ± means (§3, row 6). The page's sentence and the grades use Huber's, as T9's check confirmed it. If the smaller figure were a standard error, the moon's shift would be about 6′, a fifth of its width, and its grade might be A.

## 6. The check

`node tools/sky/check.mjs` imports the page's own source files and runs their functions. It exits 0 only when every line is inside its tolerance. Its whole output is `docs/sky/data/check.txt` (84 lines, all "ok"). The reference answers are in `tools/sky/reference/` (from `tools/sky/fetch.mjs`).

**1. Against JPL Horizons (DE441): the direction from the Earth's centre, at 400 instants across 1800 to 1499 BCE that the fit never sampled.**

| Body | Direction: worst (rms) | Allowed | Distance: worst | Allowed |
|---|---|---|---|---|
| Sun | 2.4″ (1.2″) | 10″ | 4.1 parts in a million | 10 |
| Moon | 5.0″ (1.7″) | 30″ | 16.7 | 100 |
| Mercury | 3.7″ (1.2″) | 30″ | 8.1 | 100 |
| Venus | 13.6″ (2.5″) | 30″ | 38.9 | 100 |
| Mars | 13.5″ (2.1″) | 30″ | 48.3 | 100 |
| Jupiter | 3.0″ (1.0″) | 30″ | 11.6 | 100 |
| Saturn | 3.7″ (1.0″) | 30″ | 15.9 | 100 |

The tolerances: the sharpest eye tells about 1′ (60″), and a pixel of the page is about 3′. 30″ is half of the first; the sun's 10″ keeps the equinox, and so the day's zero, within a few minutes.

**2. Against JPL Horizons: as seen from Akrotiri, at 120 instants of UT** (the clock, the Earth's turning, the place). The clock error against Horizons' own: 0.024 s (allowed 1 s). Height and compass direction without the air, worst: sun 1.01′, moon 1.03′, Mercury 1.02′, Venus 1.18′, Mars 1.03′, Jupiter 1.00′, Saturn 0.98′ (allowed 1.5′; the moon 2′). The moon's place among the stars as seen from the town: 23.9″ (allowed 40″). The 1′ is the same for every body and is explained in §5.

**3. The year and the calendar.** The spring equinox against Horizons: 0.33 minutes in 1800 BCE, 0.19 in 1628 BCE, 0.43 in 1500 BCE (allowed 3). The Julian calendar against Horizons' own date for a day, and to a date and back. The sun's hour angle at the instant given for an hour: 0.14 s at worst (allowed 5 s).

**4. Against T9's checked numbers, which do not come from Horizons** (`docs/research/verification/T9.md` §3):

- The four seasons of 1628 BCE, each within 1.1 minutes of T9's (allowed 1.5). T9's are counted from the mean equinox; with nutation the model's are 7 minutes later, and the check prints both.
- The mean obliquity at 1800, 1628 and 1500 BCE: within 0.013″ of 23.90253°, 23.88417° and 23.87027°. The pole of the date among the stars of J2000: within 0.12″.
- Sunrise over a sea horizon: 59.11° from north at the June solstice (T9: 59.1°), 119.48° at the December solstice, 89.39° at the spring equinox, each within 0.008°.
- The total eclipse of the moon of 9 January 1629 BCE, 08:05:14 dynamical time, from NASA's canon: at that instant the model's moon is 0.15° from the point opposite the sun, inside the Earth's shadow. The model's nearest approach is 4.40 minutes after the canon's instant; DE441's own is 4.45 minutes after. So the model follows DE441 to 0.05 minutes, and the canon's older theory of the moon differs from DE441 by 4.4 minutes.
- The sun's uneven pace: slowest −18.5 minutes on 15 February (T9: −18.5, 16 February), fastest +11.8 on 3 June (T9: +11.9, 4 June).

**5. The stars** and **6. the planets' light** are in §7 and §8.

**Fed wrong inputs on purpose, it fails each time** (the outputs are kept beside the passing one):

| Wrong input | Command | Result | Kept in |
|---|---|---|---|
| A latitude one degree off | `node tools/sky/check.mjs --wrong lat` | exit 1, "FAIL sky: 12 line(s) outside tolerance" | `docs/sky/data/check-wrong-lat.txt` |
| The clock error left out | `node tools/sky/check.mjs --wrong clock` | exit 1, "FAIL sky: 9 line(s) outside tolerance" | `docs/sky/data/check-wrong-clock.txt` |
| A year off by one (BCE against astronomical numbering) | `node tools/sky/check.mjs --wrong year` | exit 1, "FAIL sky: 10 line(s) outside tolerance" | `docs/sky/data/check-wrong-year.txt` |

**What the check found in the order's own figures.** T9b #136's 07:26 for the December solstice is a slip of one year, as the order says. The integrator's note that T9's seasons are in UT at the canon's ΔT holds; they are also from the mean equinox, which the order does not say.

## 7. The stars

**The terms, as the lane read them on 2026-12-27.** They are the same words the order quotes; nothing differs.

- `https://www.cosmos.esa.int/web/esdc/terms-and-conditions`: "Data hosted in the ESA Space Science Archives are distributed under the CC BY-NC 3.0 IGO licence." "Prior to any commercial use by the User of any Data or Data Product, including any use or application that directly or indirectly generates a financial gain, a detailed request for authorisation/licence shall be made by the User by sending email to data.licences@esa.int." Its table of credit lines has "Hipparcos Credit: ESA" and "Gaia All Credit: ESA, Gaia DPAC".
- `https://www.cosmos.esa.int/web/gaia-users/license`: "Gaia data are distributed under the CC BY-NC 3.0 IGO license. For details and guidelines concerning commercial use of the Gaia data, please see the Terms and Conditions for the use of data in the ESA space science archives."
- The ReadMe of I/239 (Hipparcos) and of I/259 (Tycho-2): "License: CC-BY-NC-3.0 IGO".

So the star data is for non-commercial use, and the rest of the repository is not under that limit. `source/src/stars-data.js` is a file of its own; its head carries the licence, both credit lines, what was taken from which source, and that it was changed. The page's about text carries the credits (§11).

**The limit and the count.** `node tools/sky/stars.mjs --table` prints what each limit keeps and costs:

| V no fainter than | Stars | Bytes packed | Bytes in the page (base64) |
|---|---|---|---|
| 4.0 | 518 | 6,474 | 8,632 |
| 4.5 | 919 | 11,483 | 15,312 |
| 5.0 | 1,625 | 20,161 | 26,884 |
| 5.5 | 2,848 | 35,188 | 46,920 |
| 6.0 | 5,041 | 61,993 | 82,660 |
| **6.5** | **8,870** | **108,330** | **144,440** |
| 7.0 | 15,537 | 188,405 | 251,208 |
| 7.5 | 25,713 | 309,137 | 412,184 |
| 8.0 | 41,394 | 494,106 | 658,808 |
| 9 | 83,337 | | |
| 10 | 107,883 | | |
| 11 | 115,279 | | |
| 12 | 117,462 | | |
| 14.08 (the catalogue's end) | 117,955 | 1,388,947 | |

(The table counts Hipparcos stars with a place and a motion: 117,955 of the catalogue's 118,218 entries.) **The limit built is 6.5**, the usual figure for the faintest star the eye sees under a dark sky; it is one number, `--limit`, and the lane proposes it. With α Centauri as one point and three stars added, the page has **8,872 stars**: 108,356 bytes packed, 144,476 in the page. The tool writes the same file twice (`shasum -a 256`: `68f1366be132c3445c5f148ddf015b85750d19171e304b5b2ebe2959eeec6d96` both times).

**How a star gets to the year shown**, and what each step is worth:

1. **Its own motion, star by star, in the tool.** Each star is carried from the catalogue's epoch (J1991.25) through space in a straight line, with its parallax and, where known, its radial velocity (the Hipparcos Catalogue, vol. 1, §1.5.5). The largest: Groombridge 1830 moves 7.17° between 1800 BCE and 2027, 61 Cygni 5.22°, α Centauri 3.69°. 7,127 of the 8,872 stars move 4″ or more within the 300 years shown; for those the page holds the step across the span and follows it to the year; the other 1,745 are held still. The packing's worst error is 2.1″.
2. **Precession and nutation, one rotation for all the stars.** The sky's pole stood 20.69° from today's in 1800 BCE, 19.80° in 1628 BCE and 19.13° in 1500 BCE (from the check's pole figures in §6). This is by far the largest step: it is why the stars near the pole and the stars that rise at all are not today's.
3. **The Earth's turning and the latitude, in the same rotation**, so the stars turn with the hour and the date.
4. **The air**, star by star where it is drawn: lifted near the horizon, dimmed and reddened (§10).

**Radial velocities.** 272 of the stars are moved 0.2″ or more by each km/s of radial velocity by 1800 BCE. 229 have one: 214 from Gaia DR4, 8 from Gaia DR3, 5 from Soubiran et al. 2018, and Sirius and Procyon from Bond et al. 2017 and 2015. They are listed star by star, with each source, in **`docs/sky/radial-velocities.md`** (from `tools/sky/stars-extra.json`). No place and no motion is taken from Gaia (D96).

- **The order's list of 27, worked out again** with 1800 BCE as the far end: every one of the 27 has a velocity. Of the 14 "not in Gaia's third release", six are in the fourth release (HIP 15510, 5336, 19849, 10138, 12114, 95447), HIP 37853 is in the third after all (104.585 ± 0.266 km/s), five come from Soubiran et al. (HIP 8102, 2021, 99240, 16537, 102422), and two are α Centauri. One star is added to the list: Sirius, whose pair's velocity moves it 63″.
- **43 stars have none.** For 42 of them a value exists in a compilation (Gontcharov 2006, CDS III/252) that the lane's agent found and did not use, because the lane did not read that compilation's terms; by those values the most any of them is off is 54″ (HIP 81693), so all are under 1′. For HIP 2762 no value was found; it would need more than 200 km/s to move 1′. These stars are carried as if their radial velocity were zero.
- **Two of Gaia's matches need care.** Gaia DR3's own list of Hipparcos stars points HIP 71681 and HIP 95447 at faint stars; HIP 95447 was matched by its place instead. HIP 73695's velocity has an error of 15.8 km/s (worth 8″) and is used.

**α Centauri, the pair.** The two stars (HIP 71683 and 71681) are drawn as one point at their centre of mass, with their joined light (V −0.28, B−V 0.749, from the two Hipparcos magnitudes). The centre's place, own motion, parallax and radial velocity are Akeson et al. 2021's, for the epoch J2019.5: 219.85892215°, −60.83163195° (ICRS); −3639.95 and +700.40 mas a year; 750.81 mas; −22.3796 km/s. The tool carries the centre through space from that epoch. The check: its own motion from 1800 BCE to 2027 is 3.692° (T9: 3.70° for the brighter star by the catalogue). Carried by the Hipparcos motions alone, the two stars would be 12.5′ and 14.8′ out of place in 1628 BCE (the research agent's figures). Another published motion for the centre (Kervella et al. 2016) differs by 17.4 mas a year, which is 0.9′ in 1628 BCE: that is the size of what is not known here.

**Other pairs brighter than magnitude 3** whose catalogue motion has some of their circling in it. The research agent screened all 172 Hipparcos entries brighter than V 3.0 against published orbits and other catalogues. **None but α Centauri is off by more than 5′**, so all are left as the catalogue has them:

| Star | HIP | V | Off by, by 1800 BCE | How firm |
|---|---|---|---|---|
| γ Virginis | 61941 | 2.74 | 4.3′ | the agent's estimate from the orbit and a mass ratio from the stars' light |
| Castor | 36850 | 1.58 | 3.6′ | a published motion of the centre of mass (Torres et al. 2022, ApJ 941, 8) |
| ζ Sagittarii | 93506 | 2.60 | 3.0′ to 3.4′ | estimate |
| α Phoenicis | 2081 | 2.40 | 3.1′ to 3.3′ | difference between catalogues |
| γ Geminorum | 31681 | 1.93 | 3.2′ | difference between catalogues |
| ζ Herculis | 81693 | 2.81 | 2.9′ to 3.1′ | estimate |
| Dubhe | 54061 | 1.81 | 2.3′ | difference between catalogues |
| Sirius | 32349 | −1.44 | 1.2′ to 1.3′ | difference between catalogues |
| δ Velorum | 42913 | 1.93 | 0.9′ to 1.2′ | estimate |
| γ Centauri | 61932 | 2.20 | about 1.0′ | estimate |

These figures are the agent's and were not checked by the lane. Its files, with each orbit and source, are in `tools/sky/cache/rv/pairs.json` (ignored by git).

**The four stars Hipparcos has no solution for (D101).** Four entries of V 6.5 or brighter have a magnitude and no place or motion in the catalogue. Chad allowed another published source that gives clear permission. Tycho-2 states "License: CC-BY-NC-3.0 IGO" in its ReadMe and belongs to the same ESA mission.

| HIP | V | What was done | Source row |
|---|---|---|---|
| 55203 (ξ Ursae Majoris) | 3.79 | **Added**, as one point: Tycho-2's place and own motion of the photocentre of its two entries, 169.54548201°, +31.52919433° (J2000), −453.7 and −591.4 mas a year (errors 4.4 and 4.1) | TYC 2520-2634-1 and -2, flag P |
| 78727 (ξ Scorpii) | 4.16 | **Added**: 241.09222735°, −11.37310381°, −71.5 and −34.5 mas a year (errors 1.4 and 1.6). It is 8.2″ from the place Hipparcos prints, and its light (VT 4.363) fits no other star there | TYC 5619-1257-1 |
| 31067 | 6.18 | **Added**: 97.79163270°, +16.93863443°, −12.2 and −46.4 mas a year (errors 0.8 and 0.8). Hipparcos gives no colour index, so the colour is Tycho-2's by its own rule, B−V = 0.850 (BT − VT) = 1.135 | TYC 1332-286-1 |
| 115125 (94 Aquarii) | 5.19 as printed | **Left out, and nothing is missing.** Tycho-2 has this star at VT 6.972 (V 6.89 by its rule), fainter than the limit, with no motion. The bright star of the pair, 13.6″ away, is HIP 115126 (V 5.20) and is in the sky from Hipparcos | TYC 5827-1270-1, flag X |

The light (V) of the three is the Hipparcos Catalogue's own. They are carried without parallax and without radial velocity, since Tycho-2 gives neither. Each row as read is in `tools/sky/stars-extra.json`. The credit for Tycho-2 is written as "Credit: ESA": ESA's table names the Hipparcos mission, and Tycho-2 is a product of it, but the table does not name Tycho-2 itself, so that reading is the lane's.

**The stars in the check** (part 5 of `docs/sky/data/check.txt`):

| Line | Result | Allowed |
|---|---|---|
| Stars packed, kept by the tool, and read back by the page | 8,872, 8,872, 8,872 | equal |
| The three fastest (Groombridge 1830, 61 Cygni A and B) against a second way of working it out, worst of three years | 2.07″, 2.04″, 1.98″ | 3″ |
| The three Tycho-2 stars against a second way | 0.04″, 0.04″, 0.02″ | 3″ |
| The sky's pole stands as high as the latitude, due north | 0.000″ | 1″ |
| The pole in 1628 BCE from HR 5139, κ Draconis, α Draconis, β Ursae Minoris | 1.100°, 5.077°, 6.576°, 7.085°: T9's figures exactly | 0.01° |
| HIP 30438 at its highest in 1628 BCE | 0.450° below the horizon (T9: 0.45°) | 0.02° |
| Own motion 1800 BCE to 2027: α Centauri, 61 Cygni A, Groombridge 1830 | 3.692°, 5.218°, 7.169° (T9: 3.70°, 5.22°, 7.17°) | 0.02°, 0.01°, 0.01° |
| The Milky Way's pole, centre and frame against the definition | 0.000″ | 0.01″ |

Before the radial velocities were in, the three own-motion lines failed (3.94°, 5.60° and 7.46°): the check notices their absence.

## 8. The planets

Mercury, Venus, Mars, Jupiter and Saturn are drawn where the model puts them (§2, §6), as points of light.

**Their brightness** is Mallama and Hilton's (2018) formulas, from each planet's distance from the sun and from the Earth and the angle at the planet between the two; for Saturn also the tilt of its rings, from Saturn's pole (§3, row 13). Mars is given without the two terms for its turning and its seasons, which are worth 0.11 and 0.15 of a magnitude at most by the same paper, and without dust storms. Saturn's ring tilt is held at 27°, where the paper's formula ends.

**Checked against JPL Horizons** (part 6 of the check). Horizons gives magnitudes for Mercury and Venus in these years, and for Mars, Jupiter and Saturn only from 1600 or 1749 CE on. So Mercury and Venus are checked in 1800 to 1500 BCE, and the other three formulas on Horizons' geometry for 2000 to 2032, with the page's own geometry for the years shown checked in part 1.

| Line | Result | Allowed |
|---|---|---|
| The angle at the planet, Mercury to Saturn | 0.012°, 0.010°, 0.007°, 0.003°, 0.004° | 0.02° |
| Mercury's and Venus's magnitude (where the planet is less than 160° round from full) | 0.002, 0.001 | 0.02 |
| Mars's formula | 0.094 | 0.2 (the two terms left out) |
| Jupiter's, Saturn's with its rings | 0.001, 0.001 | 0.01, 0.03 |
| Saturn's pole | 0.000° | 0.001° |

**Their grades** are in §5. Their colours are chosen by eye (S-L7).

## 9. The Milky Way

A band made in code, not a photograph of the sky and not a map of it (liberty S-L10, grade C). It is placed by real coordinates: it lies along the galactic equator, and is brightest and widest toward the galactic centre. Its clouds and its dark lane are noise.

**The frame** is the one the Hipparcos Catalogue defines (vol. 1, §1.5.3, pp. 91 to 92): "the north galactic pole is here defined by the following celestial coordinates in the ICRS system: αG = 192.°859 48, δG = +27.°128 25", with the node at 32.°931 92; "The angles αG, δG and lΩ are to be regarded as exact quantities." The same pages say: "Currently no definition of this relation has been sanctioned by the IAU." The three rows in `shaders.js` (`GX`, `GY`, `GZ`) are ERFA's `icrs2g.c` matrix; the check parses them out of the shader and compares the pole and the centre (266.40499°, −28.93617°) with the definition.

It turns with the stars, is dimmed by the air toward the horizon, is not drawn below the horizon, and fades out before the stars do as the sun comes up.

## 10. How it is drawn

- **The stars and the planets** are points of light, one small square each, drawn in one call right after the sky and before the land, so the land hides them. Each star's direction is turned into the town's sky by one rotation in the vertex shader, lifted by the air (Sæmundsson's formula), and dimmed and reddened by the page's own air along its path (`airS`: the page's air taken as three even layers). A star is not drawn below the sea's horizon as the camera's height puts it, behind the moon, or under water. The sea reflects no star and no moon (S-L4).
- **Brightness** follows the catalogue's magnitude through the page's exposure. A star brighter than the screen can show grows a little instead (S-L8). The stars fade in as the sun goes from 1° above the horizon to 9° below it.
- **The moon** is a ball lit from the sun's side at its true size (about half a degree), with its dark plains as eleven soft patches (S-L5). It turns with the pole of the ecliptic, which its own north lies near.
- **The night stays as light as it was** (D76): the exposure and the night's three colours are unchanged.

**16-bit floats.** Every value written to a float target stays under 65,504:

| What | Where it is held |
|---|---|
| The sky, with the sun's disc, the moon and the Milky Way | `fin()` in `shaders.js` holds every colour the sky pass writes at 60 |
| The moon | Never brighter than 0.66 (a fifth of the sunlight) before the exposure |
| A star or a planet | Held under 30 in `vsS`; one brighter grows in size instead |
| The Milky Way | Its brightness is `MILKY` (0.05) over the exposure, far under the ceiling, and inside `fin()` |

**`#diag`.** The screen has seven bands; the list of names beside `DG` in `main.js` says what each shows. The first six are as before (as it was, as it is now, the scene alone, the sky painted pink, the sky's colours only, the faults). The seventh is new: **the moon, the stars, the planets and the Milky Way alone**, without the air's colours. The stars' pass draws nothing in bands 4 and 5, so those still show the sky alone. One still at noon and one at night are in `.harness/views/011/diag/` (`diag-noon.jpg`, `diag-night.jpg`); both show every band drawn.

**Detail levels.** The sky is the same on High, Medium and Low: the same 8,872 stars, the same moon and Milky Way. No level gives anything up in the sky. §14 has what it costs on each.

## 11. The date's text, the controls and the states

**The Date row** keeps its seasonal date and adds the moon (D76): for example "Moon: full moon, 15 days old". The words are built from the model's numbers and are written when a glide of the date or the hour has ended.

**The sentences of the page this order added or changed**, word for word (`source/template.html`, the about text `#x`):

1. Changed. Before: "The date is a seasonal one: a day counted from the spring equinox and named as today's calendar names that time of year, not a date in any calendar of the time; the sun, the ground and the plants follow it." Now: "The date is a seasonal one: a day counted from the spring equinox and named as today's calendar names that time of year, not a date in any calendar of the time; the sun, the moon, the planets, the stars, the ground and the plants follow it."
2. New: "The sky is computed, not observed: a model puts the sun, the moon, the five planets the eye can see and 8,872 stars where they stood for this place, year, day and hour."
3. New: "For the sun, the moon and the planets its answers lie within about an arcminute of NASA JPL's (the DE441 ephemeris), about as fine as the eye can tell, and the stars are carried back from the Hipparcos catalogue by their own measured motions (three it gives no motion for, from the Tycho-2 catalogue)."
4. New: "How far the Earth had turned by a given moment that long ago is known only to about forty minutes of time: the sun keeps its hour here whatever that is, but the moon could stand two thirds of its own width from where it is drawn, and the stars and planets a few arcminutes."
5. New: "The moon's markings, the Milky Way's clouds, the colours, size and twinkle of the stars and planets, and a night far brighter than the eye would see it are made by eye; the moon lights nothing yet, and an eclipse the model computes is not shown."
6. New, among the data notices: "Stars: the Hipparcos Catalogue (ESA, 1997), and three stars from the Tycho-2 Catalogue (Høg et al. 2000). Credit: ESA. Radial velocities of 222 of the stars: Gaia. Credit: ESA, Gaia DPAC. All three are licensed CC BY-NC 3.0 IGO (https://creativecommons.org/licenses/by-nc/3.0/igo/), for non-commercial use, and are changed here. The star data is not under the engine's MIT licence."
7. New, in the Date row: "Moon: " followed by the phase and the age, in the fixed words of §2.

No other sentence of the page was changed. The key list `#k` is unchanged: this order adds no key.

**A fault found and mended that was there before this order:** on days 346 to 364 the date's name had no month ("19 " for 19 March). It now reads "19 Mar".

**In the development page:** `dev.sky()` returns the instant in both forms of the date, the clock error, the place, the height and compass direction of the sun, the moon and each planet, each planet's magnitude, the moon's lit share and age, and the number of stars; `dev.state()` shows it. `dev.year(y)`, `dev.day(d, now)` and `dev.hour(h)` pin an instant; `dev.gaze(compass, height)` and `dev.lookAt('moon')` turn the camera.

**The table of states.** Every cell was scripted (`tools/sky/states-steps.json`, run by `tools/town/shot.mjs`; what the page answered is `docs/sky/data/states.json`, and the pictures are in `.harness/views/011/states/`). The pictures were looked at by the building agent only, and not every one of them: the cells marked ◦ were read from the page's answers alone.

| | the hour changes (T, the menu) | the date changes (slider, marks, `[` `]`) | the year changes (`dev.year` only) | the layer changes | the dig plays |
|---|---|---|---|---|---|
| **by day, in the air** | The sun glides to the new moment, forwards in time. The moon, if up, moves with it; no star shows | The sun's height changes; the moon's phase and place jump to the new day's (full moon on day 80, last quarter on day 87); the Date row's moon text follows | ◦ The year glides at 12 years a second and the sky is computed for each whole year it passes, so the moon and the planets jump from year to year until it stops. A year outside 1800 to 1500 BCE is held at the end, and `held` says so | ◦ Nothing in the sky changes | ◦ Nothing in the sky changes |
| **at night, in the air** | The stars, the moon and the planets turn about the pole with the hour. The glide always runs forwards in time, so from Night to Dawn the sky turns through the rest of the night | The stars step on by about a degree a day; the moon jumps to its new phase and place | ◦ As by day; the stars' own motion is redone and the pole shifts by a little for each year | ◦ Nothing in the sky changes | ◦ Nothing in the sky changes |
| **on foot in the town** | As in the air; the walls and roofs hide what is behind them | As in the air | ◦ As in the air | ◦ Nothing in the sky changes | ◦ Nothing in the sky changes |
| **under water** | The stars and the planets are not drawn. Looking up at night, the moon shows through the surface as a blurred light; the water is as dark as it was | ◦ As above; no star | ◦ As above; no star | ◦ Nothing | ◦ Nothing |
| **the menu open** | The world goes on behind the menu and the sky follows | The slider moves the date and the sky follows; the Date row's moon text is written when the glide ends (it showed the old text 0.3 s after the slider, and the new one once the glide ended) | ◦ As in the air | ◦ Nothing | ◦ Nothing |
| **while a glide of the hour or the date is still running** | ◦ The sky is computed for every frame's hour; the Date row's moon text waits for the end of the glide | ◦ The day is a fraction while it glides: the instant moves evenly and the sun stays at its hour. The moon text waits | ◦ The sky steps a whole year at a time | ◦ Nothing | ◦ Nothing |
| **at the seam of the year (day 364 to day 0)** | ◦ As on any day | ◦ The date's name runs on (19 March, 20 March). The sky steps back a year: the moon goes from four days old to 23 days old, and the planets jump (§4). A glide across it passes the jump in under a quarter of a second | ◦ As on any day | ◦ Nothing | ◦ Nothing |
| **at an hour when the sun or the moon is on the horizon** | The sun, lifted by the air, sinks behind the land's or the sea's edge; no star is seen yet (they fade in between the sun 1° up and 9° down). On day 80 the full moon comes up opposite twenty minutes later | ◦ The named moments keep their sun heights, so Dawn and Dusk stay at the same light | ◦ As on any day | ◦ Nothing | ◦ Nothing |

**Two faults the script found, mended:** the missing month name above, and `dev.sky().held`, which stayed false for a year outside the span.

## 12. Liberties

New with this order. The integrator enters them in `docs/HISTORICAL_STANDARD.md` §6. All are grade C.

| # | Liberty | Why | Where |
|---|---|---|---|
| S-L1 | **One observer for the whole island.** The sky is computed for the centre of the excavated plan, 20 m up, wherever the camera stands or flies. | The sky differs by a few arcminutes across the island; the moon by less than its own error. The sea's horizon does drop as the camera rises. | `SK_LAT`, `SK_LON`, `SK_H` in `sky.js` |
| S-L2 | **The air lifts every body by one formula for standard air**, the same on every day and at every hour, and by a fixed amount below 1° under the horizon. | The real lift at the horizon changes with the weather by several arcminutes, and no weather of 1628 BCE is known. | `skRefr()` in `sky.js`; `vsS` in `shaders.js` |
| S-L3 | **The year has 365 days, and at its seam the sky steps back a year**: the moon and the planets jump between day 364 and day 0. | The page's date is a day of one year (D33), so that the ground and the plants need no calendar. A year that ran on would need the year control that work order 018 builds. | `skyYear()`, `skyInstant()` in `sky.js` |
| S-L4 | **The moon lights nothing, and the sea reflects no moon and no star.** The land, the sea, the town and the plants keep the night light they had. | The air and its light are work order 026. | `shaders.js` |
| S-L5 | **The moon's face is made by eye**: eleven soft dark patches placed where its large plains lie, from no map; its brightness and colour are chosen so that it reads against the page's night. | No image file may be carried (engine law 2). | `MARE`, `moon()` in `shaders.js` |
| S-L6 | **The model's eclipses are not shown.** When the model puts the new moon across the sun or the full moon in the Earth's shadow, the day does not darken, the moon is not reddened and the sun's disc is not covered. | Which of them could be seen from Thera depends on the clock error, and events are an order of their own. | `shaders.js` |
| S-L7 | **The colours of the stars and the planets.** A star's colour comes from its catalogue colour index, drawn at half strength, with a star of the sun's own index (0.65) white; the planets' five colours are chosen by eye. | The eye sees little colour in faint points; a screen shows more than the eye would if the full colour were used. | `skyStars()` in `sky.js`; `PLANETS` in `main.js` |
| S-L8 | **The stars' and planets' size, brightness scale and fading.** Each is a point a few pixels wide; one too bright for the screen grows instead of getting brighter; the scale from magnitude to light is set so that the faintest stars just show against the page's bright night; they fade in by hand between the sun 1° up and 9° down. | A screen cannot show the range between Sirius and a sixth-magnitude star, and the night is drawn far brighter than it is (T-L17). | `vsS`, `fsS` in `shaders.js`; `STAR_M`, `STAR_D` in `main.js` |
| S-L9 | **The stars twinkle**, more the lower they stand. | By eye. | `fsS` in `shaders.js` |
| S-L10 | **The Milky Way** is a band of noise along the real galactic equator, brightest toward the real galactic centre. Its clouds and its dark lane are invented. | No image file may be carried; D76 chose this. | `milky()` in `shaders.js` |
| S-L11 | **The planets' light is today's formulas**, Mars without its turning, its seasons and its dust; all five are points with no disc and no phase. | The formulas are fitted to modern observations; nothing says the planets were different. | `skMag()` in `sky.js` |
| S-L12 | **The air dims and reddens the stars by the page's own air**, taken as three even layers along the line of sight. | The page's haze is itself chosen by eye (T-L11); 026 builds the air. | `airS()` in `shaders.js` |

**Standing rows this order touches** (wording for the integrator to copy):

- **T-L9, reworded.** "The world opens in late May (day 65.9 from the spring equinox), in local solar time, with the sun due south at 12. The season is open between spring and early summer (T3). The sun's place, and the Earth's tilt with it, come from the sky's model (`docs/sky/README.md`)."
- **T-L12, ended.** The stars are the catalogue's, and there is a moon.
- **L-L4, ended.** The sun's place is computed for the date; `declAt()` is gone.
- **T-L17, proposed first half.** "The night is shown far brighter than the eye would see it: the land, the sea and the town are lit by three fixed colours whatever the moon does, so that the island can be read at night. The stars, the planets, the moon and the Milky Way are drawn to read against that night, not at their true brightness beside it (S-L5, S-L8)." Its second half (the water) is unchanged.

## 13. Chad's answers, as built

| Decision | As built |
|---|---|
| D76: years about 1800 to 1500 BCE | Fitted for 1850 to 1450 BCE, checked for 1800 to 1500 BCE; a year outside is held |
| D76: a check against JPL Horizons | §6 |
| D76: a night readable to the eye; T-L17 reworded, not ended | The night's light is unchanged; the wording is in §12 |
| D76: the Milky Way by real coordinates | §9 |
| D76: the date's season with the moon's phase | The Date row; no Julian date in the released page |
| D76: no year control here | None; the year is `F[YEAR]`, set by `setYear(y)` |
| D91 (4): the hour is local solar time | §4 |
| D96: Hipparcos; Gaia for radial velocities only; papers for the rest; α Centauri as a pair | §7 |
| D101: the four stars Hipparcos has no solution for | Three added from Tycho-2; the fourth is fainter than the limit and stays out (§7) |
| D73: no chooser page | None built |
