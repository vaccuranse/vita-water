# Evidence and research limits — VITA WATER LAB v0.2.1

## Technical basis
- RWSN Afridev documentation: https://www.rural-water-supply.net/en/implementation/public-domain-handpumps/afridev
- Installation and maintenance manual, rev. 2 (2007), sections 7.1.2–7.1.4, PDF copy: https://www.wellwishes.nl/wp-content/uploads/AFRIDEV-Installation-Maintenance-Manual-2007.pdf (printed pp. 45–46).
- Alternate transcription: https://doczz.net/doc/1082736/installation-and-maintenance-manual-for-the-afridev-handpump

The PDF and alternate transcription agree on a restart threshold above five strokes after a half-hour rest and a low-discharge threshold below 10 L for 40 strokes. Their general discharge reference differs (16 L in the PDF, 15 L in the transcription). The app conservatively labels 15 to below 16 L as a reference discrepancy requiring review rather than classifying it as normal or a confirmed fault. Below 15 L but at least 10 L receives a marginal flag. Exact 30 minutes, 60 seconds and 40 strokes are prototype acceptance criteria, not a universal standard. The PDF also describes a separate volume-difference leakage method, not yet implemented. Flow depends on installation and operating conditions; no exact component failure can be inferred from these thresholds alone.

## Existing work and integration
- Field test reliability in Uganda: https://www.sciencedirect.com/science/article/pii/S0048969723002310
- RWSN discussion of repeatability: https://rwsn.blog/2023/04/18/measuring-water-point-functionality-is-trickier-than-youd-think-heres-how-we-tried-to-make-it-more-reliable-in-uganda/
- Uganda water monitoring portal: https://weis.mwe.go.ug/wasmiskpis
- Water Point Data Exchange: https://www.waterpointdata.org/access-data/

VITA is not the first digital water monitoring system. The proposed contribution is a small, free-to-access browser screening tool with transparent rules, locally stored records, and reproducible validation. Interoperability must be agreed with partners, not assumed.

## Status
20 synthetic regression cases passed against the diagnostic engine; inline JavaScript and service worker syntax parsed. Browser interaction, offline behavior on physical devices, mechanic agreement and field impact have not been independently validated. No machine-learning model, water-quality testing, partner commitment, funding or restored water point is claimed.
