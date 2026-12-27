# Quantpip, version 1

Next.js with a static export. There are no server features.

| To change | Edit |
| --- | --- |
| Prices, terms, company details, FAQ, guides, legal text | `lib/site.ts` |
| Homepage | `app/page.tsx` |
| Colors, type and layout | `app/site.css` |
| Opening section | `components/rail/` (3D, drawn with three.js) |
| Prices in the top strip | `components/Ticker.tsx` (live from TradingView) |
| Client quotes | `quotes` in `lib/site.ts` |
| What the forms ask for | `lib/forms.ts` (not connected to anything yet) |

Everything in `lib/site.ts` is sample content. Replace it before launch, and have a lawyer write the legal pages.

```sh
npm install
npm run dev
```

## The three versions

| Branch | Look | Address |
| --- | --- | --- |
| `main` | Blue, coins rolling on a rail | https://qbm3.github.io/quantpip/ |
| `quantpip-test1` | Green, photo carousel | https://qbm3.github.io/quantpip/quantpip-test1/ |
| `quantpip-test2` | Mint pastel and black, phones and globe | https://qbm3.github.io/quantpip/quantpip-test2/ |

A push to any of them updates its address.

## Credits

Photos from [Unsplash](https://unsplash.com/license), used without color changes or overlays: Ninthgrid, Windows, Christina @ wocintechchat.com. The 3D market pictures were made for this site.
