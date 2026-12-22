# Kate’s Canada preview

This branch is for internal review. Do not merge the demo registration screens into production. The portable preview contains only index.html. Use a commercial web host that permits this use and HTTPS. Do not upload CNAME, the repository, tools or this checklist to that host.

## Catalog review

The [Canadian leaflet 26.2](https://ch.atomy.com/ca/1514) and its [price tables](https://ch.static.atomy.com/2026/11/25/7fc8a2accd2c4269af7f075cde453e94.pdf) are the November 2026 price snapshot. Match by product name and pack. The supplier image URLs and codes came from the provided catalog. Member prices, non-member prices and PV match the leaflet. The scrubber is four pieces. The detergent has different unit descriptions in the two tables. Check the SKU against the Canadian label before release. Do not equate mass and volume.

Run `python3 tools/check_catalog.py` for local validation. The optional `--online` flag reads public product pages and reports any structured offers for review. Never treat a missing offer as in stock. The Canada shop returned 403 during review. Review prices and warehouse availability against the official checkout before release and on each catalog update. Check all ten labels for exact ingredients, materials, precautions and instructions. Check supplement NPNs and authorized claims. General use notes are editorial, not manufacturer instructions. No medical outcomes or exact dosing should be inferred. Remove stale promotional text embedded in supplier imagery if prices change, using approved replacement assets.

Edit the products array, reference table and localPhotos map in index.html together. Regenerate Korean static cards from the initial rendered homeProducts and products grids with no saved items before release. Compare titles, amounts and links in both languages. Saved items now use stable product numbers. Verify Korean defaults, English persistence, direct links, consent and deletion on iOS and Android.

## Launch decisions

- Verify Kate’s authorized invitation, sponsor identity, guest rules and attribution with Atomy Canada. Use an approved referral destination. Test the actual new and existing account journeys. Do not infer a purchase or registration from a click. No credentials or real customer information are needed for the prototype.
- Confirm Kate’s permission for public contact details, portrait, branding and supplied product photos. Obtain Atomy’s Canadian independent member online promotion rules. Review business ranks, eligibility, compensation and required disclosures under current Canadian terms. The comparison photos were removed from this version. Older public commits may still contain those images.
- Review the [Canadian advertising disclosure guidance](https://adstandards.ca/resources/influencer-marketing/) and confirm the final privacy wording, contact handling and retention with the operator. The notice is a draft. Disclose actual hosting providers, log retention and applicable cross-border handling before receiving visitors. Verify [hosting limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits).
- The optional interaction counter is local to the open document. Test it through Privacy & settings. No analytics vendor, tracking pixels, message delivery service or customer database is configured. No event data is sent to Kate. Decide whether aggregate analytics are necessary before adding any provider or persistent identifiers.
- The preview has noindex enabled. Review indexing only after signoff. Real Atomy links leave the preview. The official [registration tutorial](https://ch.atomy.com/ca/1351) is a resource, not a sponsor invitation.
