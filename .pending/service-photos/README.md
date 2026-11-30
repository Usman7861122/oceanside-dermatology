# Service-page photos still to swap (2026-11-30)

115 service-page photo slots still showing clinic/office photos. A relevant Shutterstock
photo is picked for each (svcpicks.txt: slot index, Shutterstock ID, new/reuse).
Shutterstock blocked automated downloads on 2026-11-30, so 108 are still to download.

1. Download the IDs in service-photo-downloads.txt into ~/Downloads (shutterstock_<id>.jpg).
2. node .pending/service-photos/apply.cjs   (places every photo that is in ~/Downloads)
3. python3 .pending/service-photos/alts.py  (sets alt text for placed slots)
4. npm run build, check, commit.
