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
| The check | `node tools/sky/check.mjs`: 97 lines, every one inside its tolerance; it fails on each of three wrong inputs (§6) |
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

**The moon's phase and age.** The lit share comes from the angle at the moon between the town and the sun, both as the town sees them without the air. (The disc is shaded from the directions as drawn, lifted by the air, so near the horizon the two differ by a trace.) The age is the time since the new moon before, found on the model itself. The Date row's words are fixed words of the interface: "new moon", "waxing crescent", "first quarter", "waxing gibbous", "full moon", "waning gibbous", "last quarter", "waning crescent", and "n days old".

**Nothing allocates in a frame.** Every function fills arrays made once. The sky is computed again only when the year, the day or the hour has moved; the stars' own motion is redone only when the instant has moved by more than 90 days.

**One function for a later events order:** `skyBodies(jd, upTo)` in `sky.js` gives the places of the sun, the moon and the planets at an instant (a Julian date of TT), with `skyHorizon` for the view from the town; `skySet(year, day, hour)` is the page's own way in.

## 3. Sources

One row for each source the build rests on, for the check before merging. "Read" is where and when the lane or one of its two research agents read it. Files fetched are in `tools/sky/cache/` (ignored by git).

| # | Source | What was used from it | Where it was read | When |
|---|---|---|---|---|
| 1 | NASA JPL DE441 ephemeris, through JPL Horizons | The positions the model is fitted to (1850 to 1450 BCE), and every reference answer of the check: 400 instants from the Earth's centre, 120 from the town, the equinoxes, the calendar | The Horizons API, `https://ssd.jpl.nasa.gov/api/horizons.api`; the requests are in `tools/sky/fetch.mjs` and `tools/sky/lib.mjs` | 2026-12-26 and 27 |
| 2 | JPL Horizons manual | DE441's span: "The JPL DE-441 solar system solution [1] is the basis of planetary barycenter motion data over the interval from 13201 B.C. to A.D. 17191; Horizons currently makes available only the sub-interval from 9999 BC to A.D. 9999". Its stated accuracy: "Uncertainties in major planet ephemerides range from meter to 1000+ km in the state-of-the-art JPL/DE441 ephemeris". **It gives no figure for ancient dates.** | `https://ssd.jpl.nasa.gov/horizons/manual.html`, "Solar System Model" and "Statement of Ephemeris Limitations" | 2026-12-27 |
| 3 | Park, Folkner, Williams and Boggs 2021, AJ 161, 105 | "DE441 assumes no damping between the lunar liquid core and the solid mantle, which avoids a divergence when integrated backward in time. Therefore, DE441 is less accurate than DE440 for the current century, but covers a much longer duration of years −13,200 to +17,191". "DE441 is recommended for analyzing historical data earlier than the modern range data". **No figure for the moon's error in antiquity was found in it.** | The journal's open-access page, abstract and p. 2 | 2026-12-27 |
| 4 | The clock error ΔT as Horizons keeps it | The curve the page uses, 65.8 + 31.4576 × ((year − 1825.44) / 100)² seconds, read from Horizons' own answers (the difference between its TT and UT at the check's instants); it agrees with them to 0.024 s. The manual prints another: "9999 BC to 721 BC 65.62 + 31.351922682 * T^2 UT1 cent. since JD1825", which gives 136 s less than Horizons' own answers in 1628 BCE (149 s in 1800, 126 s in 1500). The page follows the answers, so that it and its reference keep one clock; the difference is far inside the uncertainty of row 5. The manual also says: "At 3000 B.C., the uncertainty in UT is about 4 hours." | Horizons' answers; the manual, "Universal Time (TDB -> UT Conversion)" | 2026-12-26 and 27 |
| 5 | ΔT's uncertainty | One standard error: 2,931 s at 1800 BCE, 2,314 s at 1628 BCE, 1,897 s at 1500 BCE (Huber's figure) | `docs/research/verification/T9.md`, as T9's check confirmed it | checked by T9's check |
| 6 | Morrison, Stephenson, Hohenkerk and Zawilski 2021 (the 2020 addendum), and HM Nautical Almanac Office's list | Not used in the model. Read for comparison: the list gives ΔT 41,040 ± 1,080 s for −1800, 38,880 ± 1,080 for −1700, 36,720 ± 720 for −1600 and 34,920 ± 720 for −1500, and calls its ± an "error estimate" (± 0.2 hours at −1600, for values "extrapolated backwards"), with no level of confidence. **The addendum's main text could not be read** (the publisher refused the request); its abstract and supplement were, and give no formula before −720 | `https://hpiers.obspm.fr/eoppc/series/longterm/hmnao_a_2021.eop` (the IERS copy of the list) | 2026-12-27 |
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
| 19 | Bond et al. 2017, ApJ 840, 70; Bond et al. 2015, ApJ 813, 106 | The radial velocity of the centre of mass of Sirius, −8.47 km/s (the paper's −7.70 corrected, as the paper does, for the gravitational redshift of Sirius A), and of Procyon, −4.115 km/s (Irwin et al. 1992, as used by Bond et al. 2015; that paper was not opened) | arXiv:1703.10625 and arXiv:1510.00485 (the papers' source text) | 2026-12-27 |
| 20 | Akeson, Beichman, Kervella, Fomalont and Benedict 2021, AJ 162, 14 | α Centauri's centre of mass: its place, own motion, parallax and radial velocity at J2019.5 (§7) | arXiv:2104.10086 (the paper's source text), its two tables | 2026-12-27 |
| 21 | The Tycho-2 Catalogue (Høg et al. 2000, A&A 355, L27), CDS I/259 | The place and own motion of three stars Hipparcos gives none for (D101; §7) | `https://vizier.cfa.harvard.edu/ftp/cats/I/259/`, `tyc2.dat` and its ReadMe ("License: CC-BY-NC-3.0 IGO") | 2026-12-27 |
| 22 | The galactic frame | The galactic pole at 192.85948°, +27.12825° (ICRS) and the node at 32.93192°: "regarded as exact" | ERFA's `icrs2g.c`, Note 1; the Hipparcos Catalogue, vol. 1, §1.5.3, pp. 91 to 92 | 2026-12-27 |
| 23 | The sun's colour index, B−V = 0.653 ± 0.005 | Which star colour is drawn white (0.65) | Ramírez et al. 2012, ApJ 752, 5 (arXiv:1204.0828, abstract) | 2026-12-27 |
| 24 | Research lane T9, as checked | The second set of answers of the check: the seasons of 1628 BCE, the sunrise directions, the obliquity, the pole among the stars, an eclipse of the moon (from NASA's canon), the equation of time, the pole's distance from four stars, the own motion of three stars, HIP 30438's height | `docs/research/verification/T9.md` §3 | checked by T9's check |
| 25 | The CDS's terms | "The Data Sets must be cited in any work or product that uses them … at least: 'CDS/SIMBAD', 'CDS/VizieR', 'CDS/Aladin'." "Datasets subject to a specific licence from the data Contributor are distributed in accordance with the licence rights." | `https://cds.unistra.fr/legals/` (updated 7 January 2026). The older "Rules of usage of VizieR data" page no longer exists at its address | 2026-12-27 |
| 26 | JPL's terms | A citation is asked for: "Giorgini, JD and JPL Solar System Dynamics Group, NASA/JPL Horizons On-Line Ephemeris System, < https://ssd.jpl.nasa.gov/horizons/ >, data retrieved YYYY-MON-DD." (the manual). The other page asks for "NASA/JPL Solar System Dynamics. Data retrieved on (Downloaded Year, Month, Date). (Title of the Page). https://ssd.jpl.nasa.gov". **No licence statement for ephemeris data was found.** | `https://ssd.jpl.nasa.gov/about/` and the Horizons manual, "Acknowledgements" | 2026-12-27 |
| 27 | The sun's radius, 695,700 km | The size of the sun's disc (added with D102) | IAU 2015 Resolution B3, `https://arxiv.org/abs/1510.07674`: the nominal solar radius is "6.957 × 10⁸ m". Its notes call it a rounded value of the measured radius at the sun's visible surface, 695,658 ± 140 km | 2026-12-27, by the integrator |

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

**The two forms of a date.** `dev.sky()` in the development page, and the tools, print both: the proleptic Julian calendar date with its time in TT and in UT, and the seasonal date the page shows. The released page shows the seasonal date and the moon only (D76; `docs/WORLD_CLOCK.md` §6). For example, the world opens on day 66 ("25 May"), which is 9 June 1628 BCE by the Julian calendar. **A day must be a whole number for the sky to be one moment's:** while the date glides the day is a fraction, and then the sun keeps its hour while the moon and the planets are already on their way to the next day. The page opened on day 65.9 until the integrator's mend of 2026-12-27, which put the moon 1.4° from its place on day 66.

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

Two standard errors, taken as twice the mean, move the moon 49.9′, 39.6′ and 32.4′ in the three years. The moon's disc is about 31′ wide. The sun's own small figure is the change of its declination in those minutes. These agree with the integrator's estimate in the order (the moon about 20′ and the stars about 1.6′ in 1628 BCE).

**The day the count begins on.** In a few years the spring equinox falls close to a local midnight, and there the clock error can also carry day 0, and every date counted from it, to the calendar day before or after. The same tool counts them: one standard error does it in 9 of the 301 years one way and 7 the other, two in 19 and 16 (`docs/sky/data/clock.txt` lists them). In such a year the moon of a date moves by a day of its path, 10° to 13°. **1628 BCE is not one of them,** at one or at two standard errors. For the others, the grades below hold for the day as the page counts it.

**The Earth's turning used far from its own years.** To find which instant an hour is, the page uses today's formula for the Earth's rotation with a precession polynomial made for the present. Against Horizons, which carries the Earth's axis back another way, every body's height and compass direction from the town differ by about 1.0′ (§6, part 2), the same for all. Because the hour is tied to the sun, this moves nothing a viewer sees but the instant, by about 4 seconds, in which the moon goes about 2″.

**The grades, by D75** (the standard's §3, "For a computed sky"). These are the lane's reading, for the integrator to confirm:

| | Grade | Why |
|---|---|---|
| The sun's place at an hour | A | It does not depend on ΔT (0.4′, the change of its declination, cannot be seen). The model is within 2.4″ of DE441 |
| The moon's phase and age on a day | A | One standard error of ΔT is 39 minutes of the moon's month: 0.03 of a day of age |
| The moon's place at an hour | **B** | One standard error moves it two thirds of its own width; the eye sees that |
| The stars' pattern, the pole, which stars rise at all | A | They do not depend on ΔT. The stars' own motions are measured (§7) |
| The stars and planets against the horizon at an hour | A, with the figure stated | 1′ to 2′ (Mercury up to 4.6′): about what the sharpest eye can tell; on a screen 800 pixels high one pixel is about 3′, so only Mercury at its worst passes one |
| The planets' places among the stars on a day | A | Within 14″ of DE441. ΔT moves them among the stars far less than it moves the moon: under 1′ for each on an average day, by the table's figures; Mercury at its worst by up to 4.3′ in 1800 BCE (Astra 6.3's review compared the directions) |
| Every colour, brightness and size; the Milky Way; the moon's markings; the air | C | Made by eye (§12) |

**One thing the rule's words do not fit.** Grade A asks for "a published model whose stated error for the date is below what the eye can tell". The model here is the lane's own fit to DE441, and neither JPL's manual nor the DE441 paper states an error for these years (§3, rows 2 and 3). What can be stated is how far the fit is from DE441 (14″ at worst), not how far DE441 is from the true sky of 1628 BCE. For the moon, the position along its path in antiquity is tied to the same tidal slowing that ΔT comes from, so the moon's B covers it. **For the moon a source does state an error:** JPL's report on DE430 and DE431 (Folkner et al. 2014, IPN Progress Report 42-196, p. 3) gives a "28 m/century² along-track uncertainty", about 37 km or 20″ along its path by 1628 BCE. That is DE431's figure; none was found for DE441, and none in figures for the planets. **Ruled by the integrator, 2026-12-27: the A grades above stand,** because the one stated error is a third of what the eye can tell, and the fit is within 14″ of DE441; that no figure is published for the planets is said here.

**A second figure for the uncertainty.** HM Nautical Almanac Office's 2021 list gives ± 720 s at −1600 where Huber's figure is 2,314 s, and calls it an "error estimate" without a level of confidence (§3, row 6). The page's sentence and the grades use Huber's, as T9's check confirmed it. If the smaller figure were a standard error, the moon's shift would be about 6′, a fifth of its width, and its grade might be A.

## 6. The check

`node tools/sky/check.mjs` imports the page's own source files and runs their functions. It exits 0 only when every line is inside its tolerance. Its whole output is `docs/sky/data/check.txt` (97 lines, all "ok"). The reference answers are in `tools/sky/reference/` (from `tools/sky/fetch.mjs`).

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
| 4.5 | 920 | 11,496 | 15,328 |
| 5.0 | 1,626 | 20,174 | 26,900 |
| 5.5 | 2,849 | 35,201 | 46,936 |
| 6.0 | 5,042 | 62,006 | 82,676 |
| **6.5** | **8,872** | **108,356** | **144,476** |
| 7.0 | 15,539 | 188,431 | 251,244 |
| 7.5 | 25,715 | 309,163 | 412,220 |
| 8.0 | 41,396 | 494,132 | 658,844 |
| 9 | 83,339 | 981,979 | 1,309,308 |
| 10 | 107,885 | 1,268,449 | 1,691,268 |
| 11 | 115,281 | 1,356,237 | 1,808,316 |
| 12 | 117,464 | 1,382,936 | 1,843,916 |
| 14.08 (the catalogue's end) | 117,957 | 1,388,973 | 1,851,964 |

(The table counts the Hipparcos stars with a place and a motion, 117,955 of the catalogue's 118,218 entries, with α Centauri as one point and the three Tycho-2 stars added.) **The limit built is 6.5**, the usual figure for the faintest star the eye sees under a dark sky; it is one number, `--limit`, and the lane proposes it. The page has **8,872 stars**: 108,356 bytes packed, 144,476 in the page. The tool writes the same file twice (`shasum -a 256`: `1fbce024cc222011bb0304a8e32a0840de08ebd562f4668aa08b63d7777eec6d` both times).

**How a star gets to the year shown**, and what each step is worth:

1. **Its own motion, star by star, in the tool.** Each star is carried from the catalogue's epoch (J1991.25) through space in a straight line, with its parallax and, where known, its radial velocity (the Hipparcos Catalogue, vol. 1, §1.5.5). The largest: Groombridge 1830 moves 7.17° between 1800 BCE and 2027, 61 Cygni 5.22°, α Centauri 3.69°. 7,127 of the 8,872 stars move 4″ or more within the 300 years shown; for those the page holds the step across the span and follows it to the year; the other 1,745 are held still. The packing's worst error is 2.1″.
2. **Precession and nutation, one rotation for all the stars.** The sky's pole stood 20.69° from today's in 1800 BCE, 19.80° in 1628 BCE and 19.13° in 1500 BCE (from the check's pole figures in §6). This is by far the largest step: it is why the stars near the pole and the stars that rise at all are not today's.
3. **The Earth's turning and the latitude, in the same rotation**, so the stars turn with the hour and the date.
4. **The air**, star by star where it is drawn: lifted near the horizon, dimmed and reddened (§10).

**Radial velocities.** 273 of the stars are moved 0.2″ or more by each km/s of radial velocity by 1800 BCE. 229 have one: 214 from Gaia DR4, 8 from Gaia DR3, 5 from Soubiran et al. 2018, and Sirius and Procyon by way of Bond et al. 2017 and 2015. They are listed star by star, with each source, in **`docs/sky/radial-velocities.md`** (from `tools/sky/stars-extra.json`). No place and no motion is taken from Gaia (D96).

- **The order's list of 27, worked out again** with 1800 BCE as the far end: every one of the 27 has a velocity. Of the 14 "not in Gaia's third release", six are in the fourth release (HIP 15510, 5336, 19849, 10138, 12114, 95447), HIP 37853 is in the third after all (104.585 ± 0.266 km/s), five come from Soubiran et al. (HIP 8102, 2021, 99240, 16537, 102422), and two are α Centauri. One star is added to the list: Sirius, whose pair's velocity moves it 63″.
- **44 stars have none.** For 41 of them a value exists in a compilation (Gontcharov 2006, CDS III/252) that the lane's agent found and did not use, because the lane did not read that compilation's terms; by those values the most any of them is off is 54″ (HIP 81693), so all are under 1′. For HIP 84709 and HIP 2762 another compilation, XHIP (CDS V/137D), has a value, which was not used either (it states no permission); the second would move its star 3″. The last is ξ Ursae Majoris (HIP 55203, below): Tycho-2 gives it no parallax, without which a radial velocity does nothing, and D96 takes none from Gaia. By Gaia DR4's velocities of its two stars that leaves it about 17″ off in 1628 BCE. These stars are carried as if their radial velocity were zero.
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

The light (V) of the three is the Hipparcos Catalogue's own. They are carried without parallax and without radial velocity, since Tycho-2 gives neither. Each row as read is in `tools/sky/stars-extra.json`. **The first two are close pairs, and a motion measured over some decades holds part of their circling:** set against their centres of mass by Gaia DR4, HIP 55203 may be about 1′ to 1.7′ off in 1628 BCE and HIP 78727 about 1′ (estimates of the check of the sources, not published figures); HIP 31067 about 5″. The credit for Tycho-2 is written as "Credit: ESA": ESA's table names the Hipparcos mission, and Tycho-2 is a product of it, but the table does not name Tycho-2 itself, so that reading is the lane's.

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

Made in code, not a photograph of the sky and not a map of it (liberty S-L10, grade C). It is placed by real coordinates: it lies along the galactic equator, and is brightest and widest toward the galactic centre.

**Its clouds** (D102, 2026-12-27; the lane's first band was a smooth fog with one soft dark lane, and Chad chose this one, in its softer strength). Nine bright clouds and sixteen clouds of dust are placed by eye, each by a longitude, a latitude, a radius and a strength (`MWB`, `MWD` in `shaders.js`), after ESO's panorama of the whole Milky Way: **eso0932a, <https://www.eso.org/public/images/eso0932a/>, credit ESO/S. Brunier**, under CC BY 4.0 by ESO's own terms (<https://www.eso.org/public/outreach/copyright/>, read 2026-12-27: free to use and adapt with a clear, visible credit, saying what was changed). What was changed: everything. The clouds are redrawn as soft round shapes, and their torn edges, the threads of dust and all the fine detail are noise. No part of the photograph is in the page or in this repository. The places were judged by an AI agent's eye and measured by nobody.

**It is drawn once**, when the page opens, into a strip of the sky 27 degrees either side of the galactic equator (`tMw`: 4096 by 576 texels on High, 2048 by 288 on Low; 9 MB and 2 MB of the GPU's memory). Drawing it anew for every pixel of every frame costs too much (§14). Only the grain, the stars at the edge of sight, is made as the page runs, and it fades to its own mean where a pixel is wider than a grain. The strip and the version drawn anew for every pixel were compared on five night pictures: the mean difference was 0.03 to 0.14 of 255 levels, and at most 0.01% of the pixels differed by more than 8.

**The frame** is the one the Hipparcos Catalogue defines (vol. 1, §1.5.3, pp. 91 to 92): "the north galactic pole is here defined by the following celestial coordinates in the ICRS system: αG = 192.°859 48, δG = +27.°128 25", with the node at 32.°931 92; "The angles αG, δG and lΩ are to be regarded as exact quantities." The same pages say: "Currently no definition of this relation has been sanctioned by the IAU." The three rows in `shaders.js` (`GX`, `GY`, `GZ`) are ERFA's `icrs2g.c` matrix; the check parses them out of the shader and compares the pole and the centre (266.40499°, −28.93617°) with the definition.

It turns with the stars, is hidden by the moon's whole disc, is dimmed by the air toward the horizon, is not drawn below the horizon, and fades out before the stars do as the sun comes up.

## 10. How it is drawn

- **The stars and the planets** are points of light, one small square each, drawn in one call right after the sky and before the land, so the land hides them. Each star's direction is turned into the town's sky by one rotation in the vertex shader, lifted by the air (Sæmundsson's formula), and dimmed and reddened by the page's own air along its path (`airS`: the page's air taken as three even layers). A star is not drawn below the sea's horizon as the camera's height puts it, behind the moon, or under water. The sea reflects no star and no moon (S-L4).
- **Brightness** follows the catalogue's magnitude through the page's exposure. A star or planet brighter than the screen can show grows and glows a little instead, and in a window 800 pixels high stays smaller than the moon at its true size (S-L8). The stars fade in as the sun goes from 1° above the horizon to 9° below it.
- **The size of the sun and the moon** (D102, S-L13). Both discs are drawn at 1, 2 or 4 times their true width, as computed for the instant from their distances (about half a degree); the page opens at 4. One number, `discs` in `main.js`, sets both half-widths in `setSun()`: the moon's in `UB[111]`, the sun's in `UB[124]`. It moves neither body, and the light on the land and the sea stays the true sun's. The sun's disc keeps the same brightness at every size. As they rise and set both keep the light of a body on the horizon until the sea or the land hides them: a disc drawn larger still shows when its middle has gone under.
- **The moon** is a ball lit from the sun's side (each pixel is the mean of sixteen points, so that a thin crescent is not lost at the true size), with its dark plains as eleven soft patches (S-L5). By night it is drawn as if the exposure stopped opening early: at 1.5 for a disc of 4 times, 3 for 2 times and 6 for true size, where the night's own is 56 (`MOONL` over `discs`). So the large disc shows its markings, and the small one, which cannot, still outshines the stars. It turns with the pole of the ecliptic, which its own north lies near.
- **The night stays as light as it was** (D76): the exposure and the night's three colours are unchanged.

**Where the values are, for the order that builds on this** (026, the air). `skySet(year, day, hour)` in `sky.js` fills arrays made once, indexed 0 the sun, 1 the moon, 2 to 6 Mercury to Saturn: `SKW` (the direction in the world, three numbers each, already lifted by the air), `SKALT` and `SKAZ` (height and compass direction in radians), `SKGEO` (the height without the air), `SKD` (the distance in au) and `SKMAG` (the planets' magnitudes). The moon's phase is in `SK`: `SK.lit` (the lit share of its disc, 0 to 1), `SK.elong` (its angle from the sun), `SK.ph` (the phase angle the Date row is named from), `SK.age` (days since the new moon) and `SK.wax`. The page computes no brightness for the moon: its disc is drawn as sunlit rock at a fifth of the sunlight, and at less by night (`UB[112]` to `UB[114]` in `setSun()`), figures chosen by eye (S-L5).

`struct G` in `shaders.js` grew from 96 floats to 128. The new members: `s0`, `s1`, `s2` (the three rows of the turn from the stars' frame to the world's; their fourth numbers are the stars' brightness scale, the exposure and the Milky Way's brightness), `mo` (the moon's direction and the half-width of its disc as drawn), `mc` (the moon's colour through the air, and its lit share), `ms` (the way from the moon to the sun), `ep` (the pole of the ecliptic) and `x1` (the half-width of the sun's disc as drawn, and the disc's light). `setSun()` in `main.js` writes them.

**16-bit floats.** Every value written to a float target stays under 65,504:

| What | Where it is held |
|---|---|
| The sky, with the sun's disc, the moon and the Milky Way | `fin()` in `shaders.js` holds every colour the sky pass writes at 60 |
| The sun's disc | 45 times the sunlight, held at 60 by `fin()` as before D102 |
| The moon | 0.66 (a fifth of the sunlight) by day at the middle of the full disc, less by night, and at most twice that at a lit edge, before the exposure |
| A star or a planet | Held under 30 in `vsS`; one brighter grows in size instead |
| The Milky Way | Its brightness is `MILKY` (0.07) over the exposure, far under the ceiling, and inside `fin()` |

**`#diag`.** The screen has seven bands; the list of names beside `DG` in `main.js` says what each shows. The first six are as before (as it was, as it is now, the scene alone, the sky painted pink, the sky's colours only, the faults). The seventh is new: **the moon, the stars, the planets and the Milky Way alone**, without the air's colours. The stars' pass draws nothing in bands 4 and 5, so those still show the sky alone. One still at noon and one at night are in `.harness/views/011/diag/` (`diag-noon.jpg`, `diag-night.jpg`); both show every band drawn.

**Detail levels.** The sky is the same on High and Low: the same 8,872 stars and the same moon; the Milky Way's strip is half as wide and half as high on Low (§9). §14 has what it costs on each.

## 11. The date's text, the controls and the states

**The Date row** keeps its seasonal date and adds the moon (D76): for example "Moon: full moon, 15 days old". The words are built from the model's numbers and are written when a glide of the date or the hour has ended.

**The sentences of the page this order added or changed**, word for word (`source/template.html`, the about text `#x`):

1. Changed. Before: "The date is a seasonal one: a day counted from the spring equinox and named as today's calendar names that time of year, not a date in any calendar of the time; the sun, the ground and the plants follow it." Now: "The date is a seasonal one: a day counted from the spring equinox and named as today's calendar names that time of year, not a date in any calendar of the time; the sun, the moon, the planets, the stars, the ground and the plants follow it."
2. New: "The sky is computed, not observed: a model works out where the sun, the moon, the five planets the eye can see and 8,872 stars stood for this place, year, day and hour."
3. New: "For the sun, the moon and the planets its answers lie within about an arcminute of NASA JPL's (the DE441 ephemeris), about as fine as the eye can tell, and the stars are carried back from the Hipparcos catalogue by their own measured motions (three it gives no motion for, from the Tycho-2 catalogue)."
4. New: "How far the Earth had turned by a given moment that long ago is known only to about forty minutes of time: the sun keeps its hour here whatever that is, but the moon could stand two thirds of its own width from where it is drawn, and the stars and planets a few arcminutes."
5. New: "The moon's markings, the Milky Way's clouds, the colours, size and twinkle of the stars and planets, and a night far brighter than the eye would see it are made by eye; the moon lights nothing yet, and an eclipse the model computes is not shown."
6. New, among the data notices: "Stars: the Hipparcos Catalogue (ESA, 1997), and three stars from the Tycho-2 Catalogue (Høg et al. 2000). Credit: ESA. Radial velocities of 222 of the stars: Gaia. Credit: ESA, Gaia DPAC. All three are licensed CC BY-NC 3.0 IGO (https://creativecommons.org/licenses/by-nc/3.0/igo/), for non-commercial use, and are changed here. The star data is not under the engine's MIT licence."
7. New, in the Date row: "Moon: " followed by the phase and the age, in the fixed words of §2.

8. Changed and new with D102 (2026-12-27). In sentence 4, "two thirds of its own width" is now "two thirds of its true width". Sentence 5 now reads: "The sun and the moon are drawn larger than life: four times as wide when the page first opens, or twice as wide or at their true size, as you choose (the Sun and moon row above). A screen squeezes a wide view into a small space, so at their true size they look several times smaller here than in life. Where they stand, and how much of the moon is lit, stay as computed. The Milky Way lies along its real line in the sky, and its clouds are placed by eye after a photograph of the whole of it. The moon's markings and brightness, the colours, size and twinkle of the stars and planets, and a night far brighter than the eye would see it are made by eye; the moon lights nothing yet, and an eclipse the model computes is not shown."
9. New with D102, among the data notices: "Milky Way: its clouds are placed by eye after the panorama eso0932a (https://www.eso.org/public/images/eso0932a/). Credit: ESO/S. Brunier, licensed CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/); redrawn here in code, and no part of the photograph is in the page."
10. New with D102, a row of the menu: "Sun and moon", with "True size", "2 times" and "4 times". The choice is kept in the browser (`theraDiscs`) for the next visit.

No other sentence of the page was changed. The key list `#k` is unchanged: neither this order nor D102 adds a key.

**A fault found and mended that was there before this order:** on days 346 to 364 the date's name had no month ("19 " for 19 March). It now reads "19 Mar".

**In the development page:** `dev.sky()` returns the instant in both forms of the date, the clock error, the place, the height and compass direction of the sun, the moon and each planet, each planet's magnitude, the moon's lit share and age, and the number of stars; `dev.state()` shows it. `dev.year(y)`, `dev.day(d, now)` and `dev.hour(h)` pin an instant; `dev.gaze(compass, height)` and `dev.lookAt('moon')` turn the camera.

**The table of states.** Forty-eight cells: eight states of the page by six ways the sky can be asked to change (the sixth, the size of the discs, came with D102). `node tools/sky/states.mjs` drives every one in the development page (about a minute; the change is made by its key, or by its button or slider when the menu is open) and judges the page's answers before, during and after; it exits 0 only if all forty-eight hold, and writes them to `docs/sky/data/states.json`. **It reads numbers and looks at no picture.** (The lane's first script, `tools/sky/states-steps.json`, took the pictures its agent looked at, but tried only some of the cells, though this record said all: Astra 6.3's review found that, and the integrator wrote this script on 2026-12-27.)

What each way of changing must hold, in every row: 

| The change | What must hold |
|---|---|
| the hour (T, the menu) | The hour glides, forwards in time, and comes to rest at the named moment asked for |
| the date (`]`, the slider, the four marks) | The day asked for, that many days on; the Date row's moon follows; the hour stays at its named moment. The four marks come to days 0, 94, 186 and 274 in 1628 BCE |
| the year (`dev.year` only) | The sky of twelve years before; the hour stays at its named moment; on the way back, the same sky to the last figure |
| the layer (K, the menu) | Nothing in the sky moves |
| the dig (R, the menu) | Nothing in the sky moves. Asked for behind the menu, the dig waits until the viewer is back |
| the size of the discs (the menu's row) | Both discs take the new width at once, before a frame is drawn, and the choice is kept; nothing in the sky moves; and after a jump of the hour the moon's light is the new hour's |

| The state | What is its own |
|---|---|
| by day, in the air | No star shows |
| at night, in the air | The sky turns about the pole with the hour |
| on foot in the town | As in the air; the walls and roofs hide what is behind them |
| under water | No star, planet or moon is drawn: the water's own shader has no moon in it |
| the menu open | The world goes on behind the menu. The moon's words are written when a glide ends |
| while a glide of the hour is running | The sky is computed for every frame's hour, and the second change is taken up on the way |
| at the seam of the year (day 364) | The sky steps back a year (§4) |
| the sun or the moon on the horizon | The sun or the moon within 0.05° of it at the start |

**The seam at midnight.** The hour runs from 24 to 0 and the date does not go on by a day. So when a glide passes midnight (Night to Dawn), the sky steps back to the morning of the same date: the stars by about a degree, the moon by about a day of its path, 10° to 13°, for the remaining second or so of the glide. Each end of the glide is right for its own date and hour. This is part of liberty S-L3.

**Two faults the script found, mended:** the missing month name above, and `dev.sky().held`, which stayed false for a year outside the span.

## 12. Liberties

New with this order; S-L5, S-L8 and S-L10 reworded and S-L13 added with D102 (2026-12-27). The integrator enters them in `docs/HISTORICAL_STANDARD.md` §6. All are grade C.

| # | Liberty | Why | Where |
|---|---|---|---|
| S-L1 | **One observer for the whole island.** The sky is computed for the centre of the excavated plan, 20 m up, wherever the camera stands or flies. | The sky differs by a few arcminutes across the island; the moon by less than its own error. The sea's horizon does drop as the camera rises. | `SK_LAT`, `SK_LON`, `SK_H` in `sky.js` |
| S-L2 | **The air lifts every body by one formula for standard air**, the same on every day and at every hour, and by a fixed amount below 1° under the horizon. | The real lift at the horizon changes with the weather by several arcminutes, and no weather of 1628 BCE is known. | `skRefr()` in `sky.js`; `vsS` in `shaders.js` |
| S-L3 | **The year has 365 days, and at its seam the sky steps back a year**: the moon and the planets jump between day 364 and day 0. | The page's date is a day of one year (D33), so that the ground and the plants need no calendar. A year that ran on would need the year control that work order 018 builds. | `skyYear()`, `skyInstant()` in `sky.js` |
| S-L4 | **The moon lights nothing, and the sea reflects no moon and no star.** The land, the sea, the town and the plants keep the night light they had, and the moon does not brighten the sky either: the stars and the Milky Way show as strongly beside a full moon as with none. | The air and its light are work order 026. | `shaders.js` |
| S-L5 | **The moon's face is made by eye**: eleven soft dark patches placed where its large plains lie, from no map; its brightness and colour are chosen so that it reads against the page's night, and by night it is held down so that the screen can show its markings, less so when the disc is drawn smaller. | No image file may be carried (engine law 2). | `MARE`, `moon()` in `shaders.js` |
| S-L6 | **The model's eclipses are not shown.** When the model puts the new moon across the sun or the full moon in the Earth's shadow, the day does not darken, the moon is not reddened and the sun's disc is not covered. | Which of them could be seen from Thera depends on the clock error, and events are an order of their own. | `shaders.js` |
| S-L7 | **The colours of the stars and the planets.** A star's colour comes from its catalogue colour index, drawn at half strength, with a star of the sun's own index (0.65) white; the planets' five colours are chosen by eye. | The eye sees little colour in faint points; a screen shows more than the eye would if the full colour were used. | `skyStars()` in `sky.js`; `PLANETS` in `main.js` |
| S-L8 | **The stars' and planets' size, brightness scale and fading.** Each is a point a few pixels wide; one too bright for the screen grows and glows a little instead of getting brighter, and in a window 800 pixels high stays narrower than the moon at its true size (the brightest planet is some 4 to 5 pixels across there and the true moon 6; in a window much lower than that it can look as wide); the scale from magnitude to light is set so that the faintest stars just show against the page's bright night; they fade in by hand between the sun 1° up and 9° down. | A screen cannot show the range between Sirius and a sixth-magnitude star, and the night is drawn far brighter than it is (T-L17). | `vsS`, `fsS` in `shaders.js`; `STAR_M`, `STAR_D` in `main.js` |
| S-L9 | **The stars twinkle**, more the lower they stand. | By eye. | `fsS` in `shaders.js` |
| S-L10 | **The Milky Way** lies along the real galactic equator. Its bright clouds and its clouds of dust are placed by eye after ESO's panorama of the whole Milky Way (eso0932a, ESO/S. Brunier, CC BY 4.0), not measured from it; their edges, their threads and all the fine detail are noise; its brightness and colour are chosen by eye. | No image file may be carried; D76 chose a band by real coordinates and D102 this one, in its softer strength. | `W_MILKY`, `milky()` in `shaders.js`; `MILKY` in `main.js` |
| S-L11 | **The planets' light is today's formulas**, Mars without its turning, its seasons and its dust; all five are points with no disc and no phase. | The formulas are fitted to modern observations; nothing says the planets were different. | `skMag()` in `sky.js` |
| S-L12 | **The air dims and reddens the stars by the page's own air**, taken as three even layers along the line of sight. | The page's haze is itself chosen by eye (T-L11); 026 builds the air. | `airS()` in `shaders.js` |
| S-L13 | **The sun and the moon are drawn larger than life**: 4 times as wide when the page first opens; the visitor can choose true size, 2 times or 4 times. Where they stand and how much of the moon is lit stay as computed, and the light on the land and the sea does not change; the moon's own brightness by night does (S-L5). At 4 times the sun's upper edge goes under some four to five minutes later than it should, the moon hides stars up to about a degree from its middle, and the two can seem to touch while they are about two degrees apart (D108; work order 032 mends it for eclipses). | A screen squeezes a view of about 100 degrees into a small space: at true size the moon is some 6 pixels wide in a window 800 high, several times smaller than it looks in life, and its face could not be seen. | `SIZES`, `discs`, `setDiscs()` in `main.js`; `moon()` and the sky's `fs` in `shaders.js` |

**Standing rows this order touches** (wording for the integrator to copy):

- **T-L9, reworded.** "The world opens in late May (day 66 from the spring equinox), in local solar time, with the sun due south at 12. The season is open between spring and early summer (T3). The sun's place, and the Earth's tilt with it, come from the sky's model (`docs/sky/README.md`)."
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
| D102: the sun and the moon at true size, 2 times or 4 times, opening at 4; the softer Milky Way; the page says so | §9, §10, §11 (sentences 8 to 10), S-L10 and S-L13; `Sun and moon` in the menu |
| D101: the four stars Hipparcos has no solution for | Three added from Tycho-2; the fourth is fainter than the limit and stays out (§7) |
| D73: no chooser page | None built |

## 14. Measurements

Every time is one Mac's (headless Chrome 159 on the Mac's own GPU, which reports itself as Apple, Metal 3; a window 1600 pixels wide), taken on 2026-12-27. "Before" is the branch's base (`f6c4af5`), built as a development page in a scratch folder; "after" is this branch. Each set was run more than once. The display paces the page at 60 frames a second, so a mean frame of 16.67 ms means the page kept the display's pace, and the engine's own GPU figure is the only number that moves between runs. Work order 010 found that figure reads about 1.7 times the real cost and wanders by a few milliseconds from run to run; it is given here for comparison only.

**The nine views** (`node checks/views.mjs --views 9 --min-fps 55 --min-scale 60`), the afternoon the world opens on:

| Run | Result | Frames a second | Render size | Worst frame | GPU figure, the nine views |
|---|---|---|---|---|---|
| Before, run 1 | PASS | 60 at every view | 100% | 16.7 to 16.8 ms | 4.65 to 12.39 ms |
| Before, run 2 | PASS | 60 at every view | 100% | 16.7 to 16.8 ms | 5.37 to 13.11 ms |
| After Part A | PASS | 60 at every view | 100% | 16.8 ms | 5.11 to 13.30 ms |
| After Parts B and D | PASS | 60 at every view | 100% | 16.7 to 16.8 ms | 9.57 to 14.09 ms |
| After, the page as committed, run 1 | PASS | 60 at every view | 100% | 16.7 to 16.8 ms | 4.52 to 11.53 ms |
| After, the page as committed, run 2 | PASS | 60 at every view | 100% | 16.7 to 16.8 ms | 4.46 to 13.63 ms |

The run after Parts B and D read higher at every view than the runs on either side of it, on a page that draws the same sky as the last two. Another project's headless browser was open on this Mac all day and may have been drawing then; nothing here shows it. The pictures of before and of the first run after are side by side in the Thera Views artifact, with six of the night and twilight stills.

**Night and twilight** (`node tools/sky/night.mjs`; `docs/sky/data/night-*.json`): views 1, 3 and 9, at Dawn, Dusk and Night, on High, Medium and Low. Before, the page had no moon, so the two baseline runs are of the day the world opens on (27 readings each). After, each run takes a night with a full moon (day 80) and one with none (day 66): 54 readings each, 108 in all. No reading is missing.

| Level | Set | Readings | Lowest frames a second | Longest mean frame | Longest single frame | Frames over 33 ms | Render size | GPU figure: lowest, middle, highest |
|---|---|---|---|---|---|---|---|---|
| High | before | 18 | 60 | 16.67 ms | 20.4 ms | 0 | 100% | 8.0, 10.7, 11.5 ms |
| High | after | 36 | 60 | 16.68 ms | 23.0 ms | 0 | 100% | 7.2, 10.5, 12.4 ms |
| Medium | before | 18 | 60 | 16.67 ms | 18.7 ms | 0 | 100% | 7.3, 10.0, 12.7 ms |
| Medium | after | 36 | 60 | 16.67 ms | 18.9 ms | 0 | 100% | 6.5, 10.1, 12.6 ms |
| Low | before | 18 | 60 | 16.68 ms | 23.6 ms | 0 | 100% | 4.0, 5.4, 7.0 ms |
| Low | after | 36 | 59.7 | 16.75 ms | 33.2 ms | 1 | 100% | 4.1, 5.5, 7.4 ms |

Against the floor (55 frames a second, 60% of the width): every one of the 108 readings is above it, at full size. One reading had one long frame: Low, full moon, view 1, Dusk, in the second run, one frame of 33.2 ms (59.7 frames a second for that reading). The same cell in the first run had no frame over 17.8 ms. It did not come back and nothing here says what caused it.

Against 010's headroom: 010 measured the afternoon only and gives no figure for the night. The night's own cost, measured 010's way (frames drawn as fast as the browser can, `--disable-frame-rate-limit --disable-gpu-vsync`, the mean frame), is in the next table: 4.6 ms a frame at view 9 and 6.8 ms at view 1 on High, which leaves about 10 to 12 ms of the 16.67 ms a frame at 60 a second.

**What the new drawing costs by itself** (`tools/sky/cost-steps.json`; `docs/sky/data/cost-uncapped.json`, `cost-paced.json`): High, day 66 at 23:30, no moon, the whole Milky Way up. `dev.skyParts` leaves the stars' pass undrawn, or the stars' pass and the Milky Way. Three runs of four seconds each, frames as fast as the browser can draw them; the mean frame in ms:

| View | The whole sky | Without the stars and planets | Without the stars, the planets and the Milky Way |
|---|---|---|---|
| 9 (the town) | 4.53, 4.59, 4.68 (mean 4.60) | 4.67, 4.70, 4.60 (mean 4.66) | 4.56, 4.59, 4.61 (mean 4.59) |
| 1 (from the sea) | 6.86, 6.74, 6.76 (mean 6.79) | 6.96, 6.74, 7.06 (mean 6.92) | 6.71, 7.01, 6.69 (mean 6.80) |

The three columns differ by less than one run differs from the next (about 0.1 to 0.3 ms). So the stars' pass (up to 8,877 small squares in one call) and the Milky Way cost less than this measure can resolve. That is no upper bound on the cost: only that it is lost in a wander of 0.1 to 0.3 ms. The timestamp queries give no figure for the stars' pass by itself, because it is drawn inside the scene's pass; at the display's pace the engine's GPU figure for the whole frame was 8.1 ms with the whole sky, 8.1 ms without the stars and 7.8 ms without the stars and the Milky Way at view 9, and 11.5, 11.6 and 11.5 ms at view 1 (the mean of three runs each), again inside its own wander. The moon and the sun's disc are part of the sky's own shader and were not switched off.

**The Milky Way of D102** (2026-12-27, by the integrator). The first way of timing, whole frames with and without it, could not settle it: runs differed by more than the cost. So each version's `milky()` was timed by itself: the function as it stands in the source, looking straight at the galactic centre, 1600 by 900 pixels into a 16-bit float target, 120 full pictures to a submission, the versions taking turns, 13 submissions each, the whole run twice, no other headless browser open. The middle value, in ms for one full picture (an empty shader takes 0.04):

| Version | Run 1 | Run 2 |
|---|---|---|
| The lane's first band | 0.61 | 0.62 |
| D102's clouds, drawn anew for every pixel (the trial) | 1.72 | 1.74 |
| D102's clouds from the strip drawn once, as built | 0.33 | 0.34 |

Drawing the strip (4096 by 576) takes about 9 ms, once, when the page opens. So the new Milky Way costs about half of what the old one did. This is one Mac's GPU; no phone and no iPad has been timed. The nine views after D102: PASS at 60 frames a second and full size at every view, longest frame 16.8 ms. Night and twilight after D102 (`docs/sky/data/night-d102.json`: a full moon, views 1, 3 and 9 at Dawn, Dusk and Night on High, Medium and Low): 27 readings, none missing, each at 60 frames a second and full size; the longest single frame was 17.8 ms on High and on Medium and 26.3 ms on Low. Another project's browser was open on this Mac during both. The night runs were taken before the mends that followed the review of D102; those add nothing to what a frame draws.

**What the model costs the processor** (`tools/sky/model-cost-steps.json`; `docs/sky/data/model-cost.json`): `setSun()` called over and over on the development page, timed with the page's clock. Setting the whole sky again for a new hour (the sun, the moon and the five planets from the model, the light, the shadow's matrices): 0.079, 0.075 and 0.072 ms a call (300 calls each). Setting it for a date half a year away, which also redoes the own motion of 7,127 stars and sends them to the GPU: 0.88, 0.85 and 0.83 ms a call (40 calls each). In a glide of the hour the first happens once a frame; the second happens only when the date has moved by more than 90 days since the stars were last placed.

**010's headroom tool, before and after** (`node tools/measure/headroom.mjs --run 1 --levels high --views 1,5,9`, the afternoon, layers Inferred; `docs/sky/data/headroom-before/`, `headroom-after/`). The mean frame in ms with frames drawn as fast as the browser can, at full size (1600×812) and at 60% of the width:

| View | Size | Before | Before, again | After | After, again |
|---|---|---|---|---|---|
| 1 | full | 6.53 | 6.73 | 6.53 | 6.46 |
| 1 | 60% | 4.06 | 3.98 | 3.89 | 3.91 |
| 5 | full | 6.70 | 6.73 | 6.43 | 6.50 |
| 5 | 60% | 3.79 | 3.78 | 3.65 | 3.57 |
| 9 | full | 5.38 | 4.67 | 4.77 | 4.59 |
| 9 | 60% | 3.06 | 3.21 | 3.12 | 3.15 |

The afternoon costs the same after as before, inside the run-to-run difference: the headroom 010 reported is not spent by this order. Both runs logged no problem.

**A glide of the hour** (`tools/sky/glide-steps.json`; `docs/sky/data/glide-before.json`, `glide-after.json`): view 9, High, seven seconds (420 frames) each, three runs each. "Sunset and moonrise" is day 80 from Golden to Night (the full moon rises as the sun sets); "moonrise" is day 87 from Night to Dawn; the third, Noon to Afternoon, has no rising or setting.

| Glide | Set | Mean frame | Longest frame, the three runs | Frames over 33 ms | Frames over 25 ms |
|---|---|---|---|---|---|
| Sunset and moonrise | before | 16.67 ms | 18.7, 18.7, 17.7 ms | 0 | 0 |
| Sunset and moonrise | after | 16.67 ms | 17.7, 17.7, 17.7 ms | 0 | 0 |
| Moonrise | before | 16.67 ms | 18.9, 17.7, 17.7 ms | 0 | 0 |
| Moonrise | after | 16.67 ms | 17.8, 17.7, 17.7 ms | 0 | 0 |
| Noon to Afternoon | before | 16.66 ms | 18.7, 17.6, 17.7 ms | 0 | 0 |
| Noon to Afternoon | after | 16.67 ms | 17.7, 17.7, 18.5 ms | 0 | 0 |

In a glide the model is computed again in every frame. No frame ran long.

**The JavaScript heap** (`tools/sky/heap-steps.json`, the `heap` step of `tools/town/shot.mjs`: bytes in use after a forced collection; `docs/sky/data/heap-before.json`, `heap-after.json`). Four rounds, each a glide through the six named hours of a day and then twenty changes of date:

| Reading | Before | After |
|---|---|---|
| Start | 1,402,788 | 1,562,704 |
| After a day's glide, round 1 | 1,524,844 | 1,823,600 |
| After twenty changes of date, round 1 | 1,591,280 | 1,873,216 |
| After a day's glide, round 2 | 1,590,380 | 1,876,448 |
| After twenty changes of date, round 2 | 1,599,272 | 1,892,904 |
| After a day's glide, round 3 | 1,603,808 | 1,896,740 |
| After twenty changes of date, round 3 | 1,629,700 | 1,927,620 |
| After a day's glide, round 4 | 1,630,356 | 1,929,252 |
| After twenty changes of date, round 4 | 1,616,308 | 1,915,504 |

The sky's own arrays and the unpacked catalogue add about 160 kB at the start. The first round adds more after (311 kB) than before (188 kB). From the end of round 1 to the end of round 4 the heap moves by +42 kB after and +25 kB before, and in both it falls in the last round. So there is no growth that follows the number of glides or changes of date; the page's heap wanders by tens of kilobytes with or without the sky. What the first round's extra 120 kB is was not traced (the page's code compiled on first use is the likely part, and that is a guess).

**The page's size** (`cd source && npm run size`):

| | Before | After |
|---|---|---|
| `index.html` | 213,932 bytes (208.9 kB; 116.2 kB gzipped) | 405,318 bytes (395.8 kB; 239.4 kB gzipped) |
| Shaders | 44,782 | 51,882 |
| Engine code (the sky's model and the catalogue are counted here) | 56,980 | 239,749 |
| Menu and styles | 15,082 | 16,616 |

The catalogue alone: 8,872 stars in 108,356 bytes packed, 144,476 characters in the page as base64 (`source/src/stars-data.js` is 152,849 bytes on disk with its header). The model's fitted series (`sky-model.js`) is 31,410 bytes of source and the sky's code (`sky.js`) 22,596 before the build shortens them. The page has no size budget (D62).

**The page's own reading, `#measure`** (work order 010): `node tools/measure/states.mjs --only s1,s5-hidden,s10,s12`, run on the page as committed with its data written outside the repository (so that 010's record is not rewritten by this lane): "every run showed what the table says", exit 0.

## 15. What was tested, who looked, and what is not known

**Tested by script.**

- The model against JPL Horizons: `node tools/sky/check.mjs` (§6), PASS, and FAIL on each of three wrong inputs.
- The stars: the same check's fifth section (`tools/sky/stars-check.mjs`, §7), and the star tool run twice to the same checksum (`1fbce024…ec6d` since the integrator's mends), again on the last state of the branch.
- The gate, `checks/build.sh`: PASS at 405,318 bytes.
- The views check: PASS before (twice) and after each part.
- The forty-eight states of §11: `node tools/sky/states.mjs`, PASS.
- The timings of §14.
- With D102 (2026-12-27), run again by the integrator: the gate, the model's check, the forty-eight states, the finger controls (`tools/touch/check.mjs`), the nine views and the `#measure` states. The table of states also guards three faults: the moon's light one change behind, a size that does not change at once, and a moon that goes dark when its middle meets the horizon.

**The cross-maker review of D102** (Astra 6.3 at high, 2026-12-27, of `0305f25`) asked for fixes before the merge, and the integrator made them: the moon went dark when its middle reached the horizon; the Milky Way's clouds broke along the line opposite the galactic centre; `#measure` took over the visitor's disc size, and now always runs at 4 times; the sun's radius had no source (row 27); and five sentences said more than the code or the evidence does.

**The cross-maker review** (Astra 6.3 at high, 2026-12-27, of the lane's last commit) asked for changes before the merge and the integrator made them: the four marks of the Date row now stand on the days the model has the sun there; a named moment stays with the sun when the year changes; the moon was also drawn at the point of the sky opposite to it; the check now sets the page's year, day and hour whole against Horizons (it could not have noticed noon drawn as midnight); the wrong-year run now makes the mistake it names; the lit share is the town's; `dev.leave('sky')` leaves the stars out too; and ERFA's notice is carried (`docs/sky/ERFA-LICENSE.txt`, and at the head of the page). Ruled, not changed: during a glide of the date the day is a fraction (§4), and the seam at midnight (§11).

**Who looked at the pictures.** Chad looked at the lane's sky on two review pages on 2026-12-27 and chose the changes in D102. The integrator (Claude Opus 5.6) looked at D102 as built: the moon full, thin and rising, and the sun by day, low and setting, at each size, the Milky Way over the town and toward its centre, the menu, and the nine views. Nobody has looked on a phone or an iPad. The agent that built the lane's sky (Claude Fable 5.2, in the lane's session) looked at:

- the nine views of the last run, of which view 1 at full size;
- of the 56 stills (`.harness/views/011/stills/`, listed with their instants in `docs/sky/data/stills.json`), these eleven: 1628 BCE summer, view 9: twilight, night with a full moon, night with no moon, dawn; 1628 BCE summer, view 3: night with a full moon; 1628 BCE winter, view 9: noon, twilight, night with no moon; 1800 BCE summer, view 9: night with a full moon; 1800 BCE summer, view 3: Golden; 1500 BCE winter, view 9: dusk. The other 45 were taken and not looked at;
- the two `#diag` stills, at noon and at night (`.harness/views/011/diag/`), every one of the seven bands drawn;
- three pictures of the states run (the night sky with the moon and Mars, the moon seen from under water, the sun behind the ridge) and one of the cost test with the stars and the Milky Way off.

What the agent saw, as far as a look goes: stars as small points of several colours, thinning toward the horizon; the Milky Way as a pale band; one or two brighter points at dusk where the model puts planets; the land dark and readable at night; no black sky, no bright square, no band across the sky. That is a look for faults, not a judgement of the picture, and no star field was compared by eye against a chart: the stars' places are checked by number (§7).

**Not checked by anyone but an AI agent.** The sources in §3 were read by agents (the lane's, and two research agents it started); the check of the table of sources before the merge is the integrator's. No astronomer and no archaeologist has checked this sky.

**Known gaps.**

- **No phone and no iPad.** Every picture and every timing is one Mac's.
- **The moon brightens nothing, the sky included** (S-L4): the stars and the Milky Way show as strongly beside a full moon as with none, and the land is as bright. Work order 026 builds the air.
- **44 stars lack a radial velocity** that would move them by 0.2″ or more for each km/s (§7; `radial-velocities.md`). A catalogue that has 41 of them was found and not used: it states no terms, and silence is not permission.
- **One star Hipparcos has no solution for stays out** (HIP 115125, fainter than the limit; §7).
- **The clock error** cannot be removed (§5).
- **The views check sees only the afternoon.** Night and twilight are timed by `tools/sky/night.mjs`, which is in no gate.
- **One long frame** (33.2 ms) in 108 night readings, not explained (§14).
- **The stills are of the development page** and carry its small label in the lower right corner. The released page was pictured by the views check only, in the afternoon.
- **The stars' pass was not timed by itself on the GPU**; its cost is inferred from frames with and without it (§14).
- **The seam of the year, the horizon as the camera's height changes, and the moon's markings** are approximations (§4, §10, S-L3, S-L5).
- **No eclipse, no event, no name and no label** (S-L6; the order's scope).
