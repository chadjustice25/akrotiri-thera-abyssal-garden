# Check of work order 011's sources (the sky)

Check of the sources in `docs/sky/README.md` §3 and `docs/sky/radial-velocities.md` (work order 011, built and written by Claude Fable 5.2), by a separate Claude agent (Opus 5.6) on 2026-12-27. It asks one question of each row: does the source say what the record says, and does the code use it that way? File and line numbers are those of the branch `task/011-the-sky` on that day. "README" below is `docs/sky/README.md` unless the root one is named.

**Verdict: sound, with one number to change in the sky itself.** Of the 26 rows, **22 are confirmed, 3 corrected, 1 not verifiable at its source** (its content is confirmed second-hand). The five items "from the lane's own knowledge" are all confirmed. Of the 229 radial velocities, 228 are confirmed and 1 is corrected (Sirius). The other corrections are to the record's words.

## 1. Corrections that need a mend on the branch

**1. Sirius's radial velocity is the uncorrected one. It should be −8.47 km/s, not −7.70.**
- Where: `tools/sky/stars-extra.json` line 505; `docs/sky/radial-velocities.md` line 71; README line 68. `tools/sky/reference/stars.json` line 77, `source/src/stars-data.js` and `index.html` follow when the tools are run again.
- Bond et al. 2017 (arXiv:1703.10625, "Corrections to J2000"): "…to determine a system velocity of −7.70 km/s … To obtain the true radial component of the space motion we must correct this for the gravitational redshift of Sirius A, yielding −8.47 km/s." The sentence is already quoted in the entry's own `row` field (line 510).
- README line 230 says the velocity moves Sirius 63″. That is the effect of −8.47 (63.2″); −7.70 gives 57.5″. So that sentence is right once the number is changed.
- Size: 5.6″ in 1800 BCE, 5.1″ in 1628 BCE. The eye cannot see it.

**2. The clock-error curve is not the one the manual prints.** README line 53 (row 4) sets the two side by side as one curve.
- The page's curve, 65.8 + 31.4576 × ((year − 1825.44)/100)², does match Horizons' **answers**: I asked for its TT − UT from JD 600000.5 to 1400000.5, and the difference is 0.002 to 0.006 s inside the span and at most 0.03 s outside it.
- The manual's **printed** formula, "65.62 + 31.351922682 * T^2", gives less than those answers: by 149 s at 1800 BCE, 136 s at 1628 and 126 s at 1500.
- The record should say that the two differ, and that the page follows the answers. The code is right. The difference is far inside Huber's 2,314 s.

**3. A source does state an error for the moon.** README line 144 says that neither JPL's manual nor the DE441 paper states an error for these years. That is true of those two. But JPL's report on DE430 and DE431 (Folkner et al. 2014, IPN Progress Report 42-196, p. 3) says:
- "For the Moon, the uncertainty given for the tidal acceleration causes a 28 m/century² along-track uncertainty".
- The tidal acceleration it gives for DE431 is −25.80 ± 0.03″/century², and "the uncertainties reflect an uncertainty in extrapolating the lunar position beyond the span of the fit".
- By 1628 BCE that comes to about 37 km, or 20″ along the moon's path (my arithmetic; T9's C1 has the same). It is below what the eye can tell.
- It is DE431's figure, not DE441's; I found none stated for DE441.
- For the planets the report gives no figure, only that errors along the track "increase at least linearly with time".
- The record should cite this. Whether it answers the grade A question is the integrator's to decide.

**4. The count of stars without a radial velocity leaves out ξ Ursae Majoris (HIP 55203).** `tools/sky/stars.mjs` line 76 gives the added stars a parallax of 0, so its own test (line 136) cannot see this one.
- With its motion (0.745″ a year) and a parallax of about 0.116″, each km/s moves it 1.3″ by 1800 BCE, six times the lane's threshold of 0.2″.
- README line 228 and `radial-velocities.md` line 3: **273** stars, not 272. README lines 231 and 529: **44** without a velocity, not 43.
- README line 262 should say what this costs. Gaia DR4 gives the two components −17.14 ± 1.38 and −12.05 ± 1.22 km/s. At about −15 the missing term is **17″ in 1628 BCE**, 19″ in 1800.
- D96 allows a velocity from Gaia but no parallax, and the velocity does nothing without one. Whether to add both is a question for the integrator.
- For HIP 78727 the missing terms are worth about 1″, and for HIP 31067 0.1″.

**5. "For 42 of them a value exists in Gontcharov 2006" should be 41, and HIP 2762 does have a published value.** README lines 231 and 529.
- III/252 has no row for HIP 84709. The lane's file `paper_rv_optional.json` holds for it only the velocity of its companion GJ 667C, from Nidever et al. 2002. XHIP (CDS V/137D) has 0.00 ± 3.70 km/s, from Kharchenko et al. 2007.
- For HIP 2762 the README says no value was found. XHIP has **10.37 ± 0.40 km/s**, quality A, citing 2004MNRAS.349.1069K. It would move the star 3″. XHIP's table is in the lane's own cache (`xhip_rv.tsv`).
- The statement that all are under 1′ stands. The largest by Gontcharov's values is HIP 81693, 53″.

**6. The record does not say how far off the two close pairs of D101 may be.** README lines 257 and 258 give only Tycho-2's formal errors (4 and 1.5 mas a year). The real uncertainty is about **1′ to 1.7′ for HIP 55203** and **about 1′ for HIP 78727** in 1628 BCE (§3 below). Both are within the 5′ the lane allowed for other pairs, so they can stay, but they belong with that table's figures.

**7. Two attributions.**
- README line 68 and `radial-velocities.md`, HIP 37279: Procyon's −4.115 km/s is not Bond et al.'s own measurement. The paper says "We have applied I92's gamma-velocity of −4.115 km/s", which is Irwin et al. 1992. Write "Irwin et al. 1992, as used by Bond et al. 2015". The number is right.
- README line 75 (row 26): the Giorgini citation is in the Horizons manual only. The other page named, `ssd.jpl.nasa.gov/about/`, asks for a different one: "NASA/JPL Solar System Dynamics. Data retrieved on (Downloaded Year, Month, Date). (Title of the Page). https://ssd.jpl.nasa.gov".

**8. The CDS's own credit is not in the page.** The CDS asks that data sets be cited "in any work or product that uses them", with "at least … 'CDS/VizieR'" (row 25).
- The head of `source/src/stars-data.js` does so, but the build strips it: the built `index.html` contains neither "CDS" nor "VizieR".
- Mend: `source/template.html` line 236, add "through CDS/VizieR" after the catalogues. In the same sentence "Gaia" could name its releases, DR4 and DR3.
- The root `README.md` "Credits and licences" has no entry for the star data yet. The integrator adds it at the merge.

**9. HM Nautical Almanac Office does say a little about its ±.** README lines 55 and 146. The office's page (`astro.ukho.gov.uk/nao/lvm/`, read in the Internet Archive's copy of 2023-01-03) heads the column "Error estimate ε" and gives −1600 as 10.2 ± 0.2 **hours**, for values "extrapolated backwards by integration using the long term lod function". The ± 720 s is that rounded 0.2 h. No confidence level is stated. It should not be read as one standard error, and Huber's figure should stay.

## 2. The rows

| # | Source | Verdict | What was found |
|---|---|---|---|
| 1 | DE441 through Horizons | **Confirmed** | Horizons' answers name DE441 as their source. My own test at 40 random instants of 1800 to 1500 BCE, from the Earth's centre: the page's model is off by at most 2.2″ (sun), 3.4″ (moon), 3.1″ (Mercury), 11.5″ (Venus), 10.9″ (Mars), 1.5″ (Jupiter), 1.9″ (Saturn). All are inside the record's 14″ |
| 2 | Horizons manual | **Confirmed** | All quotations word for word. No figure for ancient dates |
| 3 | Park et al. 2021 | **Confirmed** | All quotations. The paper also says DE441 is "more accurate over longer past time spans". See correction 3 for §5, which builds on this row |
| 4 | ΔT as Horizons keeps it | **Corrected** | Correction 2. The "4 hours" quotation is right |
| 5 | Huber's 1σ | **Confirmed** | By T9's check: 2,931 / 2,314 / 1,897 s |
| 6 | Morrison et al. 2021; HMNAO | **Confirmed** | All four values and their ± in the IERS copy. Correction 9 adds what ± is called |
| 7 | Long-term precession | **Confirmed** | `LTP_E`, `LTP_Q`, `LTP_EP`, `LTP_QP` compared by script with ERFA's `ltpecl.c` and `ltpequ.c`: 126 numbers, no difference. The matrix is built as in `ltp.c` |
| 8 | IAU 1980 nutation | **Confirmed** | The four terms are those of `nut80.c` and are its four largest in longitude. The moon's starting arguments in `tools/sky/fit.mjs` line 122 match too. The code leaves out the terms' slow change; the largest is worth 0.6″ in 1628 BCE |
| 9 | Earth rotation, sidereal time, obliquity | **Confirmed** | All numbers of `era00.c`, `gmst06.c`; 84381.406″ in `obl06.c` |
| 10 | Refraction (Sæmundsson) | **Not verifiable at the source** | The original could not be opened. Confirmed second-hand: Jenkins (arXiv:1208.1043, p. 11, Eq. 19) has the formula and "accurate to within 0.07′ for all values of α". `sky.js` line 117 and `shaders.js` line 912 use it as given, on the true height. The conditions 1010 mb and 10 °C were found only in software, not in a paper |
| 11 | The moon's radius | **Confirmed** | 1737.4 km on both pages, ± 0.1 on JPL's |
| 12 | Mallama and Hilton 2018 | **Confirmed** | Every coefficient of Eqs 2, 3, 4, 6, 8 and 10. The code keeps to the ranges: Venus changes formula at 163.7°, and the rings' tilt is taken as the paper says. Mercury was observed from 2.1° to 169.5°, Mars to 50°, Jupiter to 12°, Saturn to 6.5° and a tilt of 27°. The two terms left out for Mars vary by 0.11 and 0.15 (Table 3) |
| 13 | Saturn's pole | **Confirmed** | Horizons at JD 2341000.5, 2451545.0 and 2520000.5 agrees with the formula to 0.00001°. Horizons answers nothing for Saturn before 1749 CE, so its use in 1628 BCE extends the straight line |
| 14 | Hipparcos, I/239 | **Confirmed** | Downloaded: 118,218 rows, the same sha256. Fields and epoch as the ReadMe says. Running `stars.mjs` again gives `stars-data.js` byte for byte |
| 15 | Hipparcos vol. 1 | **Confirmed** | Eq. 1.5.26 is what the tool does, with 4.740 470 446 of Table 1.2.2 |
| 16 | ESA's terms | **Confirmed** | Word for word. See §4 |
| 17 | Gaia DR4 and DR3 | **Confirmed** | **All 222**, not a sample, compared with ESA's archive: 214 DR4 and 8 DR3 velocities and their errors, 0 differences. The fastest stars are among them. For some pairs the velocity is one component's; the farthest place match is HIP 84405, 5.0″ |
| 18 | Soubiran et al. 2018 | **Confirmed** | The five velocities and errors match the table: 23.085, −16.597, 16.376, −21.543, −87.407 km/s for HIP 2021, 8102, 16537, 99240, 102422 |
| 19 | Bond et al. 2017, 2015 | **Corrected** | Corrections 1 and 7 |
| 20 | Akeson et al. 2021 | **Confirmed** | Place, motion, parallax, velocity and epoch all match. Recomputed: 3.692° from 1800 BCE to 2027; 12.5′ and 14.8′ by Hipparcos' motions alone; 0.93′ against Kervella et al. 2016; joined light −0.28 and 0.749. The paper corrects only star B for redshift, taking A's as zero |
| 21 | Tycho-2 | **Confirmed** | The rows, places, epoch (J2000, ICRS) and motions match, and so does the ReadMe's line "License: CC-BY-NC-3.0 IGO". See §3, and corrections 4 and 6 |
| 22 | The galactic frame | **Confirmed** | Pole and node in both sources; "regarded as exact" in both. The matrix in `shaders.js` lines 873 to 875 is `icrs2g.c`'s |
| 23 | The sun's B−V | **Confirmed** | 0.653 ± 0.005 in the abstract |
| 24 | Lane T9 | **Confirmed** | By `T9.md`, not opened again |
| 25 | The CDS's terms | **Confirmed** | Both quotations; "Last updated January 7, 2026"; the older page answers 404 |
| 26 | JPL's terms | **Corrected** | Correction 7. No licence statement for ephemeris data was found: confirmed |

**From the lane's own knowledge: all five confirmed.**

| Item | Checked at |
|---|---|
| The au, 149,597,870.7 km | IAU 2012 Resolution B2, and JPL's constants page |
| Light time, 499.004783836 s | JPL's constants page |
| WGS 84: 6,378.137 km, 1/298.257223563 | ERFA's `eform.c` (the defining agency's site refused the request) |
| The moon's month, 29.530589 days | Computed from `nut80.c`'s elongation rate; NASA's Moon Fact Sheet has 29.53 |
| The Julian calendar | The page's day numbers for two dates agree with Horizons' |

## 3. The stars of D101

| HIP | The right row? | Whose place and motion? | How far wrong in 1628 BCE |
|---|---|---|---|
| 55203 | Yes. TYC 2520-2634-1 and -2, both flagged P | **The pair's light centre.** The ReadMe says P means "the photocentre of two Tycho-2 entries" | **About 1′ to 1.7′** |
| 78727 | Yes. No other entry lies within 30″ | **The close pair A and B as one star.** The wide third star is not in it | **About 1′** |
| 31067 | Yes, 0.6″ from the printed place | A single star | About 5″ (Gaia DR4's motion differs by 1.4 mas a year) |

**How the pairs were judged.** The place itself is good: today the light centre is within about 0.1″ of the centre of mass. The motion is the risk, because over a few decades it holds part of the pair's circling. I compared it with the motion of the centre of mass worked out from Gaia DR4's two components, in two ways, for a range of mass shares.
- HIP 55203 (orbit 59.9 years): the difference is 12 to 28 mas a year, or 43″ to 100″. The missing velocity can add up to 17″.
- HIP 78727 (orbit 45.9 years): 14 to 21 mas a year, or 50″ to 75″.

These are my estimates, not published figures. I read no measured mass ratio at a source for either pair.

**HIP 115125 is rightly left out.** Tycho-2 has it at VT 6.972 and BT 7.914, so V 6.89 by the ReadMe's rule, fainter than 6.5. It carries flag X (no mean place or motion). Gaia DR4 has G 7.38. The 5.19 that Hipparcos prints does not fit that star alone. HIP 115126 (V 5.20) has a full solution and is drawn.

## 4. Licences

**ESA's words are as quoted**, and the ESA page for the Hipparcos catalogues says the same: they "are distributed under the CC BY-NC 3.0 IGO licence", with "Credit: ESA". For Gaia it is "Credit: ESA, Gaia DPAC".

**CC BY-NC 3.0 IGO's conditions are met.**

| Condition | Head of `stars-data.js` | The page's text (`template.html` line 236) |
|---|---|---|
| The licence or its address, §4(a) | Yes | Yes |
| Credit and title of the work, §4(c) | Yes | Yes; Gaia's release is not named (correction 8) |
| A note that changes were made, §3 | Yes, a full list | Yes: "and are changed here" |
| Not for commercial use, §4(b) | Said | Said |

**"Credit: ESA" for Tycho-2** is reasonable, but ESA does not state it. The ReadMe gives the same licence and "Mission_Name: Hipparcos". Neither ESA's table nor its Tycho-2 page gives a credit line for it. The record already says this reading is the lane's own (README line 262), and that is right.

**Gontcharov 2006: no terms of its own could be read.**
- The ReadMe of III/252 states no licence, copyright or terms.
- VizieR's answer points for rights to `cds.unistra.fr/vizier-org/licences_vizier.html`, which is gone. The Internet Archive's copy of 2024-03-13 said: "The data retrieved with VizieR are free of usage in a scientific context; however … the original authors and publication references including the publisher have to be explicitely cited". It sent the reader to the ReadMe for a copyright and, failing that, to the journal's policy.
- The CDS's present terms say users "must comply with the User licence specific to each Dataset". The catalogue's citation page answers 404.
- So a general rule for scientific use once existed and has been withdrawn, and the present rule points to a licence that is not stated. **This is not a clear permission. Leaving the data out was right.** The author or the journal would have to be asked.

## 5. What could not be verified

- **Sæmundsson 1986** (row 10): the text and its conditions of pressure and temperature. Tried: the scan, web searches, papers and software that cite it.
- **What confidence HMNAO's ± stands for.** Tried: the office's own page (its live copy answers 503), its tables, the 2020 addendum's supplement and a 2026 supplement by the same authors. All say "error estimate" and no more. The addendum's main text is closed (403), and no open copy was found.
- **DE441's error for the planets about 1600 BCE.** No published figure was found, in Park et al. 2021, Folkner et al. 2014 or the Horizons manual.
- **Irwin et al. 1992**, the origin of Procyon's velocity, was not opened. Bond et al. 2015 does not mention a redshift correction for it.
- **The papers behind rows 7 and 18** (Vondrák et al. 2011, Soubiran et al. 2018) were not opened; ERFA's code and the CDS table were.
- **Not checked, as outside the rows:** the README's table of other bright pairs (γ Virginis to γ Centauri), Green 1992, and the drawing itself.
