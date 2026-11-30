# Service-page photos still to swap (2026-11-30)

115 service-page photo slots still showing clinic/office photos. A relevant Shutterstock
photo is picked for each (svcpicks.txt: slot index, Shutterstock ID, new/reuse).
Shutterstock blocked automated downloads on 2026-11-30, so 108 are still to download.

1. Download the IDs in service-photo-downloads.txt into ~/Downloads (shutterstock_<id>.jpg).
2. node .pending/service-photos/apply.cjs   (places every photo that is in ~/Downloads)
3. python3 .pending/service-photos/alts.py  (sets alt text for placed slots)
4. npm run build, check, commit.

## Status 2026-11-30
All 115 service-page slots now hold licensed stock (no clinic photos). Shutterstock's daily limit stopped the last 4 downloads, so these slots use a stand-in photo from a related page for now:
- 7 basal-cell-carcinoma hero: wants 2577652263
- 19 cryosurgery hero: wants 556625269
- 47 ultraclear-laser hero: wants 613503512
- 90 pediatric acne one: wants 625301009
Also needs a fresh pick: 79 cosmetic seborrheic-keratoses hero (1379279480 was revealing), and 21 incision-and-drainage hero (1916686163 shows a syringe; stand-in 2748221725).
To finish: download the wanted IDs, put them back in svcpicks.txt (originals in svcpicks.orig.txt), run `node apply.cjs && python3 alts.py`.
