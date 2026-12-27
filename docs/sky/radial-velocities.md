# The stars' radial velocities, star by star

Written by work order 011 from `tools/sky/stars-extra.json`, which `tools/sky/stars.mjs` reads. A radial velocity is how fast a star comes toward us or goes away; over 3,600 years it changes how far the star's own motion carries it across the sky. It is given to every star of V 6.5 or brighter that one km/s would move by 0.2" or more by 1800 BCE, where one could be found: 229 of 273 (and Alpha Centauri's, with its orbit: `docs/sky/README.md` §7).

Gaia gives the velocity only (D96): no place and no motion is taken from it. Credit: ESA, Gaia DPAC; CC BY-NC 3.0 IGO. The last column says how the Gaia source was matched to the Hipparcos star: Gaia DR4 has no list of Hipparcos stars of its own, so DR3's list (`gaiadr3.hipparcos2_best_neighbour`) was carried to DR4 by `gaiadr4.dr3_neighbourhood`, or the star was found by its place. DR3's list is wrong for HIP 71681 and HIP 95447 (it points to stars of magnitude 20.9 and 19.7); HIP 95447 was matched by place instead. All were read from the Gaia archive (gea.esac.esa.int) on 2026-12-27.

| HIP | km/s | ± | Source | Gaia source id, or the table and row | Matched |
|---|---|---|---|---|---|
| 394 | 4.775 | 0.39 | Gaia DR4 | 2876698936572615424 | position only: Hipparcos place carried by its proper motion to the Gaia epoch, nearest source with G < V+1.6 |
| 522 | 5.73 | 0.114 | Gaia DR4 | 4976894960284258048 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 544 | -6.834 | 0.115 | Gaia DR4 | 2860924621205256704 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 910 | 15.022 | 0.116 | Gaia DR4 | 2416611663182821120 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 1499 | -10.128 | 0.125 | Gaia DR4 | 2430102808294101760 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 1599 | 9.399 | 0.114 | Gaia DR4 | 4900108950849461248 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 1803 | -2.544 | 0.116 | Gaia DR4 | 2423493369021649920 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 2021 | 23.085 | 0.0006 | Soubiran C., Jasniewicz G., Chemin L. et al. 2018, A&A 616, A7 (Gaia Data Release 2: The catalogue of radial velocity standard stars) | J/A+A/616/A7/rvstdcat (Mean radial velocities on absolute scale); columns recno, ID, RV, eRV, s_RV, e_RV, Tbase, JDm, N, VC, Source, Flag; https://vizier.cfa.harvard.edu/viz-bin/asu-tsv?-source=J/A%2BA/616/A7&-out.all | by its Hipparcos number |
| 2663 | 29.549 | 0.117 | Gaia DR4 | 5005222984019085312 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 3093 | -33.07 | 0.117 | Gaia DR4 | 2802397960855105920 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 3170 | 2.87 | 0.117 | Gaia DR4 | 4906784051581971200 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 3185 | -46.021 | 1.137 | Gaia DR4 | 2347427402266219008 | position only: Hipparcos place carried by its proper motion to the Gaia epoch, nearest source with G < V+1.6 |
| 3765 | -10.345 | 0.116 | Gaia DR4 | 2552925644460225152 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 3909 | 8.154 | 0.115 | Gaia DR4 | 2473608009504466688 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 5336 | -98.353 | 0.128 | Gaia DR4 | 411413822074322432 | position only: Hipparcos place carried by its proper motion to the Gaia epoch, nearest source with G < V+1.6 |
| 5862 | 11.925 | 0.114 | Gaia DR4 | 4934923028038871296 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 5896 | 5.769 | 0.436 | Gaia DR4 | 4692263148249862016 | position only: Hipparcos place carried by its proper motion to the Gaia epoch, nearest source with G < V+1.6 |
| 7513 | -28.666 | 0.117 | Gaia DR4 | 348020482735930112 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 7751 | 20.052 | 0.115 | Gaia DR4 | 4911306239828325760 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 7918 | 1.014 | 1.051 | Gaia DR4 | 348515297330773120 | position only: Hipparcos place carried by its proper motion to the Gaia epoch, nearest source with G < V+1.6 |
| 7981 | -33.726 | 0.115 | Gaia DR4 | 96331172942614528 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 8102 | -16.597 | 0.0007 | Soubiran C., Jasniewicz G., Chemin L. et al. 2018, A&A 616, A7 (Gaia Data Release 2: The catalogue of radial velocity standard stars) | J/A+A/616/A7/rvstdcat (Mean radial velocities on absolute scale); columns recno, ID, RV, eRV, s_RV, e_RV, Tbase, JDm, N, VC, Source, Flag; https://vizier.cfa.harvard.edu/viz-bin/asu-tsv?-source=J/A%2BA/616/A7&-out.all | by its Hipparcos number |
| 8362 | 2.62 | 0.115 | Gaia DR4 | 512167948043650816 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 9085 | 3.938 | 0.114 | Gaia DR4 | 4937183864463433216 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 10138 | 55.079 | 0.038 | Gaia DR4 | 4937000898856156288 | position only: Hipparcos place carried by its proper motion to the Gaia epoch, nearest source with G < V+1.6 |
| 10644 | -6.596 | 0.121 | Gaia DR4 | 326173044957518080 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 10723 | 25.689 | 0.069 | Gaia DR4 | 2513664248895784192 | position only: Hipparcos place carried by its proper motion to the Gaia epoch, nearest source with G < V+1.6 |
| 10798 | 7.262 | 0.114 | Gaia DR4 | 5117974602912370432 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 12114 | 24.822 | 0.301 | Gaia DR4 | 19316224572460416 | position only: Hipparcos place carried by its proper motion to the Gaia epoch, nearest source with G < V+1.6 |
| 12653 | 16.867 | 0.017 | Gaia DR4 | 4745373133284418816 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 12777 | 24.587 | 0.115 | Gaia DR4 | 438829629114680704 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 12843 | 29.086 | 0.348 | Gaia DR3 | 5129338021224785408 | gaiadr3.hipparcos2_best_neighbour, confirmed by position |
| 13402 | 17.772 | 0.117 | Gaia DR4 | 5160075762132996992 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 14086 | 38.464 | 0.125 | Gaia DR4 | 5071514326764428544 | position only: Hipparcos place carried by its proper motion to the Gaia epoch, nearest source with G < V+1.6 |
| 14632 | 49.581 | 0.115 | Gaia DR4 | 436648129327098496 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 14879 | -16.921 | 0.12 | Gaia DR4 | 5059348952161258624 | position only: Hipparcos place carried by its proper motion to the Gaia epoch, nearest source with G < V+1.6 |
| 15330 | 12.324 | 0.115 | Gaia DR4 | 4722111590409480064 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 15371 | 11.911 | 0.116 | Gaia DR4 | 4722135642226902656 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 15457 | 18.888 | 0.117 | Gaia DR4 | 3269362645115584640 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 15510 | 87.931 | 0.115 | Gaia DR4 | 4847957293278177024 | position only: Hipparcos place carried by its proper motion to the Gaia epoch, nearest source with G < V+1.6 |
| 16245 | 13.011 | 0.117 | Gaia DR4 | 4674061076849768832 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 16537 | 16.376 | 0.0019 | Soubiran C., Jasniewicz G., Chemin L. et al. 2018, A&A 616, A7 (Gaia Data Release 2: The catalogue of radial velocity standard stars) | J/A+A/616/A7/rvstdcat (Mean radial velocities on absolute scale); columns recno, ID, RV, eRV, s_RV, e_RV, Tbase, JDm, N, VC, Source, Flag; https://vizier.cfa.harvard.edu/viz-bin/asu-tsv?-source=J/A%2BA/616/A7&-out.all | by its Hipparcos number |
| 16852 | 28.193 | 0.116 | Gaia DR4 | 3263836568394170880 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 17651 | 6.899 | 0.117 | Gaia DR4 | 5087043657197267200 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 18859 | 17.609 | 0.123 | Gaia DR4 | 3256786534197166208 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 19233 | 27.33 | 0.03 | Gaia DR4 | 4675955810263106432 | position only: Hipparcos place carried by its proper motion to the Gaia epoch, nearest source with G < V+1.6 |
| 19849 | -42.335 | 0.116 | Gaia DR4 | 3195919528989223040 | position only: Hipparcos place carried by its proper motion to the Gaia epoch, nearest source with G < V+1.6 |
| 22263 | 21.663 | 0.115 | Gaia DR4 | 2980492387558410112 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 22336 | 77.133 | 0.114 | Gaia DR4 | 3188395880157173120 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 23311 | 21.421 | 0.117 | Gaia DR4 | 3211461469444773376 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 23835 | 20.666 | 0.118 | Gaia DR4 | 3407611182744289152 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 24786 | 40.476 | 0.114 | Gaia DR4 | 2981583790287411200 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 24813 | 66.59 | 0.116 | Gaia DR4 | 188771135583573504 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 25278 | 37.758 | 0.121 | Gaia DR4 | 3400292798990117888 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 26394 | 10.628 | 0.118 | Gaia DR4 | 4623036865373793408 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 26779 | 0.992 | 0.116 | Gaia DR4 | 263916708025623680 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 27072 | -8.966 | 0.128 | Gaia DR4 | 2964000159821218432 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 27435 | 31.463 | 0.114 | Gaia DR4 | 3023711269067191296 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 27890 | 26.319 | 0.12 | Gaia DR4 | 4756622820871136640 | position only: Hipparcos place carried by its proper motion to the Gaia epoch, nearest source with G < V+1.6 |
| 27913 | -14.551 | 0.097 | Gaia DR4 | 3399063235755057792 | position only: Hipparcos place carried by its proper motion to the Gaia epoch, nearest source with G < V+1.6 |
| 29271 | 36.111 | 0.114 | Gaia DR4 | 5264749303462961280 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 29525 | 5.819 | 0.115 | Gaia DR4 | 3330062833797919744 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 32349 | -8.47 | None | Bond H.E., Schaefer G.H., Gilliland R.L. et al. 2017, ApJ 840, 70 (The Sirius System and its Astrophysical Puzzles), read as arXiv:1703.10625 | text, section "Corrections to J2000"; https://arxiv.org/abs/1703.10625 | by its Hipparcos number |
| 32366 | 28.702 | 0.115 | Gaia DR4 | 5584019442620181760 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=false), confirmed by position |
| 32439 | 15.291 | 0.115 | Gaia DR4 | 1141280704422528128 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 32765 | 20.891 | 0.115 | Gaia DR4 | 5557816190743628416 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 33094 | 72.423 | 0.114 | Gaia DR4 | 5609058277323483392 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 34017 | 24.592 | 0.117 | Gaia DR4 | 887822001246832384 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 34065 | 88.629 | 0.115 | Gaia DR4 | 5559265690666326016 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 37279 | -4.115 | None | Irwin et al. 1992, as used by Bond H.E., Gilliland R.L., Schaefer G.H. et al. 2015, ApJ 813, 106 (Hubble Space Telescope Astrometry of the Procyon System), read as arXiv:1510.00485 | caption of the radial-velocity figure; https://arxiv.org/abs/1510.00485 | by its Hipparcos number |
| 37606 | 25.815 | 0.907 | Gaia DR4 | 5531762678610961664 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 37853 | 104.585 | 0.266 | Gaia DR3 | 5588607120530408832 | position only: Hipparcos place carried by its proper motion to the Gaia epoch, nearest source with G < V+1.6 |
| 38423 | 26.128 | 0.127 | Gaia DR4 | 5593584059914156800 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 38908 | 14.994 | 0.115 | Gaia DR4 | 5291028181119851776 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 39903 | 25.205 | 0.329 | Gaia DR4 | 5289757523635492096 | position only: Hipparcos place carried by its proper motion to the Gaia epoch, nearest source with G < V+1.6 |
| 40693 | 30.028 | 0.115 | Gaia DR4 | 5726982995343100928 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 40843 | 32.824 | 0.117 | Gaia DR4 | 683184784030475520 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 41484 | -32.302 | 0.115 | Gaia DR4 | 918107434852949888 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 41926 | 14.683 | 0.116 | Gaia DR4 | 5640565607657897728 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 43587 | 27.236 | 0.115 | Gaia DR4 | 704967037090946688 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 43726 | 31.932 | 0.115 | Gaia DR4 | 5760701787150565888 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 44075 | 119.446 | 0.115 | Gaia DR4 | 5730371484020807808 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 44127 | 11.599 | 0.676 | Gaia DR4 | 1014058103758571520 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 44248 | 32.346 | 1.257 | Gaia DR3 | 816649002967779584 | position only: Hipparcos place carried by its proper motion to the Gaia epoch, nearest source with G < V+1.6 |
| 45170 | 49.952 | 0.296 | Gaia DR4 | 607464716759460480 | position only: Hipparcos place carried by its proper motion to the Gaia epoch, nearest source with G < V+1.6 |
| 47080 | 14.258 | 0.116 | Gaia DR4 | 798068905726303232 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 47592 | 34.785 | 0.117 | Gaia DR4 | 5663558453071724288 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 49081 | 55.95 | 0.116 | Gaia DR4 | 746545172372256384 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 49769 | 35.929 | 0.024 | Gaia DR4 | 5446332686714616448 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 50075 | 43.934 | 0.114 | Gaia DR4 | 5459060117921483008 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 50384 | 37.199 | 0.117 | Gaia DR4 | 725398123501434496 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 50564 | 6.568 | 0.116 | Gaia DR4 | 624684408880100992 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 51248 | -7.239 | 0.117 | Gaia DR4 | 834571523536798848 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 51459 | 8.628 | 0.116 | Gaia DR4 | 853819947756949120 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 51523 | 21.228 | 0.115 | Gaia DR4 | 5357075947709011456 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 51933 | -6.101 | 0.119 | Gaia DR4 | 3754435186374119424 | position only: Hipparcos place carried by its proper motion to the Gaia epoch, nearest source with G < V+1.6 |
| 53721 | 11.294 | 0.115 | Gaia DR4 | 777254360337133312 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 55846 | 4.103 | 0.116 | Gaia DR4 | 3812355328621651328 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 56242 | -4.797 | 0.117 | Gaia DR4 | 3966121308211393920 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 56452 | -22.063 | 0.115 | Gaia DR4 | 3478127463341507072 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=false), confirmed by position |
| 56809 | -16.953 | 0.122 | Gaia DR4 | 773861404893710208 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=false), confirmed by position |
| 56997 | -5.726 | 0.117 | Gaia DR4 | 4025850731201819392 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 57443 | 17.016 | 0.114 | Gaia DR4 | 5381537023379295232 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 57507 | 14.038 | 0.116 | Gaia DR4 | 3480332916165099904 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 57757 | 4.588 | 0.192 | Gaia DR4 | 3796442680948579328 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 57939 | -98.045 | 0.155 | Gaia DR4 | 4034171629042489088 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 58576 | -0.47 | 0.124 | Gaia DR4 | 3575733210781078016 | position only: Hipparcos place carried by its proper motion to the Gaia epoch, nearest source with G < V+1.6 |
| 58803 | 39.444 | 0.116 | Gaia DR4 | 6148648281576023424 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 59750 | 5.437 | 1.656 | Gaia DR4 | 3581001280225616128 | position only: Hipparcos place carried by its proper motion to the Gaia epoch, nearest source with G < V+1.6 |
| 60417 | 33.666 | 0.114 | Gaia DR4 | 5859393710380907776 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 60729 | 30.531 | 0.114 | Gaia DR4 | 6128366415218881536 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 61174 | -1.164 | 0.135 | Gaia DR3 | 3526420114274019456 | gaiadr3.hipparcos2_best_neighbour, confirmed by position |
| 61317 | 6.319 | 0.113 | Gaia DR4 | 1534011998572555776 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 61941 | -17.4 | 0.848 | Gaia DR4 | 3683687763520080384 | position only: Hipparcos place carried by its proper motion to the Gaia epoch, nearest source with G < V+1.6 |
| 62207 | 80.482 | 0.116 | Gaia DR4 | 1521686782461765888 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 62523 | -9.154 | 0.117 | Gaia DR4 | 3957887649746830976 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 64241 | -16.73 | 5.78 | Gaia DR4 | 3937881211046686464 | position only: Hipparcos place carried by its proper motion to the Gaia epoch, nearest source with G < V+1.6 |
| 64394 | 5.415 | 0.118 | Gaia DR4 | 1460229442589223424 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 64408 | -12.92 | 0.114 | Gaia DR4 | 6141742283401003264 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 64583 | -63.496 | 0.114 | Gaia DR4 | 6062166950467100032 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 64792 | -27.211 | 0.122 | Gaia DR4 | 3732539683617410816 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 64797 | 7.528 | 0.116 | Gaia DR4 | 3936909723803146368 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=false), confirmed by position |
| 64924 | -7.772 | 0.116 | Gaia DR4 | 3507879565090229888 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 65530 | -31.002 | 0.12 | Gaia DR4 | 1665517334465010432 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 65721 | 5.083 | 0.022 | Gaia DR4 | 3740176925743994752 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 67246 | -30.539 | 0.118 | Gaia DR4 | 3721126409323324416 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 67275 | -16.709 | 0.048 | Gaia DR4 | 1244571953471006720 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 67620 | 7.424 | 1.082 | Gaia DR4 | 6190970133395598208 | position only: Hipparcos place carried by its proper motion to the Gaia epoch, nearest source with G < V+1.6 |
| 68184 | -26.646 | 0.116 | Gaia DR4 | 1661568850770761600 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 68682 | -8.097 | 1.024 | Gaia DR4 | 3724242219117947904 | position only: Hipparcos place carried by its proper motion to the Gaia epoch, nearest source with G < V+1.6 |
| 69701 | 11.81 | 0.135 | Gaia DR4 | 3640828731549972480 | position only: Hipparcos place carried by its proper motion to the Gaia epoch, nearest source with G < V+1.6 |
| 69965 | -22.328 | 0.122 | Gaia DR4 | 6270906415441316224 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 70319 | -19.237 | 0.126 | Gaia DR4 | 3654496279558010624 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 70497 | -10.799 | 0.124 | Gaia DR4 | 1604859511344724864 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 71284 | 0.763 | 0.116 | Gaia DR4 | 1284257623084916480 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 71469 | -65.453 | 0.281 | Gaia DR4 | 6323603052823286272 | position only: Hipparcos place carried by its proper motion to the Gaia epoch, nearest source with G < V+1.6 |
| 71530 | -30.547 | 0.116 | Gaia DR4 | 5848156426657892480 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 71908 | 5.306 | 0.611 | Gaia DR4 | 5849837854861497856 | position only: Hipparcos place carried by its proper motion to the Gaia epoch, nearest source with G < V+1.6 |
| 71957 | 3.477 | 0.171 | Gaia DR4 | 6337717036911729024 | position only: Hipparcos place carried by its proper motion to the Gaia epoch, nearest source with G < V+1.6 |
| 72659 | 1.759 | 0.126 | Gaia DR4 | 1237090738916392704 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 72848 | -31.687 | 0.045 | Gaia DR4 | 1236929488664453376 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 73184 | 26.733 | 0.115 | Gaia DR4 | 6232511606838403968 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 73241 | 29.89 | 0.274 | Gaia DR4 | 5901924435040330496 | position only: Hipparcos place carried by its proper motion to the Gaia epoch, nearest source with G < V+1.6 |
| 73695 | -29.146 | 15.811 | Gaia DR4 | 1588936345294751872 | position only: Hipparcos place carried by its proper motion to the Gaia epoch, nearest source with G < V+1.6 |
| 74500 | 5.131 | 0.116 | Gaia DR4 | 6226694571859532800 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 74605 | -48.064 | 0.115 | Gaia DR4 | 1645425614893967744 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 74975 | 54.61 | 0.114 | Gaia DR4 | 4421455530273900032 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 75181 | -68.855 | 0.115 | Gaia DR4 | 5902750168276592256 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 76829 | -4.112 | 0.131 | Gaia DR4 | 5989102478619519616 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 77257 | -66.39 | 0.117 | Gaia DR4 | 4430238051199001216 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 77358 | -6.898 | 0.115 | Gaia DR4 | 6009538585839374336 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 77760 | -55.858 | 0.117 | Gaia DR4 | 1384195086792268800 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 77801 | 35.112 | 0.025 | Gaia DR4 | 1191518146611956096 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 78072 | 6.581 | 0.118 | Gaia DR4 | 1193030490496352768 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 78400 | -20.795 | 0.524 | Gaia DR4 | 6250364583302109312 | position only: Hipparcos place carried by its proper motion to the Gaia epoch, nearest source with G < V+1.6 |
| 78459 | 17.907 | 0.115 | Gaia DR4 | 1323427759184545536 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 78527 | -7.784 | 0.036 | Gaia DR4 | 1623289903206300928 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 79137 | -3.546 | 0.115 | Gaia DR4 | 4450016100717738880 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 79672 | 11.666 | 0.119 | Gaia DR4 | 4345775217221821312 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 80686 | 8.195 | 0.031 | Gaia DR4 | 5808612830236138368 | position only: Hipparcos place carried by its proper motion to the Gaia epoch, nearest source with G < V+1.6 |
| 81300 | -13.033 | 0.114 | Gaia DR4 | 4358031335898505472 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 82860 | -20.81 | 0.078 | Gaia DR4 | 1635375460142367104 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 83601 | -16.864 | 0.117 | Gaia DR4 | 4381502851133968128 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 84405 | 0.379 | 0.121 | Gaia DR4 | 4109030160308320128 | position only, second-nearest source (see notes) |
| 84478 | -0.037 | 0.116 | Gaia DR4 | 4109034455276324608 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 84720 | 25.876 | 0.117 | Gaia DR4 | 5951165616611763456 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 84862 | -78.472 | 0.115 | Gaia DR4 | 1333760419707327744 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 84893 | -8.655 | 0.117 | Gaia DR4 | 4115142207982341504 | position only: Hipparcos place carried by its proper motion to the Gaia epoch, nearest source with G < V+1.6 |
| 85235 | -38.621 | 0.115 | Gaia DR4 | 1637110042813188608 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 86036 | -15.723 | 0.329 | Gaia DR3 | 1439121018358632832 | position only: Hipparcos place carried by its proper motion to the Gaia epoch, nearest source with G < V+1.6 |
| 86201 | -13.686 | 0.042 | Gaia DR4 | 1637717179389828224 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 88601 | -5.515 | 0.242 | Gaia DR4 | 4468557611984384512 | position only: Hipparcos place carried by its proper motion to the Gaia epoch, nearest source with G < V+1.6 |
| 88972 | -19.51 | 0.114 | Gaia DR4 | 4610177733290768896 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 89042 | 30.449 | 0.177 | Gaia DR4 | 6634032740544236032 | position only: Hipparcos place carried by its proper motion to the Gaia epoch, nearest source with G < V+1.6 |
| 89348 | -36.067 | 0.117 | Gaia DR4 | 2161275788716592256 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 89937 | 39.176 | 2.678 | Gaia DR4 | 2266693630693936512 | position only: Hipparcos place carried by its proper motion to the Gaia epoch, nearest source with G < V+1.6 |
| 92043 | 23.265 | 0.116 | Gaia DR4 | 4530744134231683840 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 93017 | -42.575 | 0.233 | Gaia DR3 | 2043885295914531072 | position only: Hipparcos place carried by its proper motion to the Gaia epoch, nearest source with G < V+1.6 |
| 93858 | 59.991 | 0.115 | Gaia DR4 | 6718894388002453120 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 93966 | 14.449 | 0.022 | Gaia DR4 | 4513165073646443008 | position only: Hipparcos place carried by its proper motion to the Gaia epoch, nearest source with G < V+1.6 |
| 94336 | -41.086 | 0.117 | Gaia DR4 | 2132788541955849984 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 95447 | -100.281 | 0.114 | Gaia DR4 | 4315804351350378496 | position only: Hipparcos place carried by its proper motion to the Gaia epoch, nearest source with G < V+1.6 |
| 95492 | -2.194 | 0.114 | Gaia DR4 | 2023112497641814528 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 95501 | -29.942 | 2.279 | Gaia DR4 | 4289041379340453376 | position only: Hipparcos place carried by its proper motion to the Gaia epoch, nearest source with G < V+1.6 |
| 96100 | 26.678 | 0.115 | Gaia DR4 | 2261614264931057664 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 96441 | -27.02 | 0.117 | Gaia DR4 | 2135110401277424384 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 97295 | 4.392 | 0.113 | Gaia DR4 | 2035035223783462400 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 97675 | -0.041 | 0.115 | Gaia DR4 | 4303294039306246656 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 97767 | -20.608 | 0.115 | Gaia DR4 | 4303735493232528640 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 97944 | -5.342 | 0.119 | Gaia DR4 | 6863535898551993472 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 98470 | -7.849 | 0.266 | Gaia DR3 | 6698960688866464768 | gaiadr3.hipparcos2_best_neighbour, confirmed by position |
| 98767 | -45.331 | 0.114 | Gaia DR4 | 2029433521248546304 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 98819 | 5.337 | 0.891 | Gaia DR4 | 1821708351374312064 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 98921 | -25.49 | 0.025 | Gaia DR4 | 2061876742143320064 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=false), confirmed by position |
| 98959 | -10.613 | 0.114 | Gaia DR4 | 6427244702486210816 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 99031 | -33.22 | 0.114 | Gaia DR4 | 2059103120983068160 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 99240 | -21.543 | 0.0014 | Soubiran C., Jasniewicz G., Chemin L. et al. 2018, A&A 616, A7 (Gaia Data Release 2: The catalogue of radial velocity standard stars) | J/A+A/616/A7/rvstdcat (Mean radial velocities on absolute scale); columns recno, ID, RV, eRV, s_RV, e_RV, Tbase, JDm, N, VC, Source, Flag; https://vizier.cfa.harvard.edu/viz-bin/asu-tsv?-source=J/A%2BA/616/A7&-out.all | by its Hipparcos number |
| 99461 | -129.235 | 0.116 | Gaia DR4 | 6697578465310949376 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 99825 | -54.426 | 0.115 | Gaia DR4 | 6847167606385195648 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 100017 | -4.56 | 0.116 | Gaia DR4 | 2246581329639103872 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 101983 | -31.872 | 0.114 | Gaia DR4 | 6454967273273436416 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 101997 | -42.085 | 0.115 | Gaia DR4 | 6854626246593473792 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 102040 | -35.42 | 0.115 | Gaia DR4 | 1814241194252808704 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 102422 | -87.407 | 0.004 | Soubiran C., Jasniewicz G., Chemin L. et al. 2018, A&A 616, A7 (Gaia Data Release 2: The catalogue of radial velocity standard stars) | J/A+A/616/A7/rvstdcat (Mean radial velocities on absolute scale); columns recno, ID, RV, eRV, s_RV, e_RV, Tbase, JDm, N, VC, Source, Flag; https://vizier.cfa.harvard.edu/viz-bin/asu-tsv?-source=J/A%2BA/616/A7&-out.all | by its Hipparcos number |
| 104214 | -65.881 | 0.115 | Gaia DR4 | 1872046609345556480 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 104217 | -64.523 | 0.114 | Gaia DR4 | 1872046574983497216 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 104440 | -10.608 | 1.387 | Gaia DR3 | 6371557530914670976 | position only: Hipparcos place carried by its proper motion to the Gaia epoch, nearest source with G < V+1.6 |
| 104887 | -20.352 | 1.295 | Gaia DR4 | 1964791583379203456 | position only: Hipparcos place carried by its proper motion to the Gaia epoch, nearest source with G < V+1.6 |
| 105858 | -29.625 | 0.115 | Gaia DR4 | 6401464693867773568 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 107350 | -16.997 | 0.115 | Gaia DR4 | 1772187382746856320 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 107649 | -7.532 | 0.113 | Gaia DR4 | 6564091190988411520 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 108870 | -40.172 | 0.119 | Gaia DR4 | 6412595290592307840 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 109176 | -4.119 | 0.185 | Gaia DR4 | 1891598193816300544 | position only: Hipparcos place carried by its proper motion to the Gaia epoch, nearest source with G < V+1.6 |
| 109422 | -16.353 | 0.115 | Gaia DR4 | 6612242034982766848 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 109821 | -19.107 | 0.115 | Gaia DR4 | 6569895822110445440 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 109857 | -1.156 | 0.247 | Gaia DR4 | 2198483880690116480 | position only: Hipparcos place carried by its proper motion to the Gaia epoch, nearest source with G < V+1.6 |
| 110109 | -12.573 | 0.117 | Gaia DR4 | 6508776375901968640 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 110618 | 32.302 | 0.114 | Gaia DR4 | 6382933589314905472 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 110649 | 14.584 | 0.04 | Gaia DR4 | 6408551802222368384 | position only: Hipparcos place carried by its proper motion to the Gaia epoch, nearest source with G < V+1.6 |
| 112117 | 18.682 | 0.115 | Gaia DR4 | 6519024545827374336 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 112447 | -5.704 | 0.116 | Gaia DR4 | 2719475542667772416 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 112935 | 12.044 | 0.116 | Gaia DR4 | 2717930312217660928 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 113283 | 6.793 | 0.116 | Gaia DR4 | 6604147121141267712 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 113357 | -33.234 | 0.116 | Gaia DR4 | 2835207319109249920 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 113445 | -21.251 | 0.137 | Gaia DR4 | 2714667000362479744 | position only: Hipparcos place carried by its proper motion to the Gaia epoch, nearest source with G < V+1.6 |
| 114622 | -18.648 | 0.114 | Gaia DR4 | 2009481748875806976 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 114699 | -31.021 | 0.114 | Gaia DR4 | 6489771832811810432 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=false), confirmed by position |
| 116771 | 5.626 | 0.117 | Gaia DR4 | 2756363608023588864 | gaiadr3.hipparcos2_best_neighbour carried to DR4 by gaiadr4.dr3_neighbourhood (probable_match=true), confirmed by position |
| 117712 | 5.277 | 0.047 | Gaia DR4 | 2232348941893483520 | position only: Hipparcos place carried by its proper motion to the Gaia epoch, nearest source with G < V+1.6 |
