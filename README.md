# AA Mac Recorder website

A static landing page intended for GitHub Pages. It has no third-party runtime dependencies. Google Fonts are an optional visual enhancement; system font fallbacks are included.

## Configure purchase links

Edit `site-config.js` and set the real URLs for the checkout methods you support:

- `monthlyPayPalUrl`
- `lifetimePayPalUrl`

Unset URLs keep their buttons disabled. Never put PayPal credentials, bot tokens, or API secrets in this public site. A public URL alone does not grant a license: payment confirmation needs to reach a trusted backend, which then issues a license.

Monthly pricing is displayed as `$4 / month`, but this project’s current license API does not expire monthly keys and has no payment webhook. Do not enable a monthly checkout until recurring billing, expiry, cancellations, refunds, and license delivery have been implemented server-side. The current licenses bind to one Mac.

Anime Adventures is a Roblox experience. Roblox's Creator Terms/Community Standards prohibit using off-platform products to sell in-experience items or enhancements unless authorized by Roblox. The site keeps that option unavailable and does not exchange an AA Mac Recorder license for gamepasses, Robux, or units. See [Roblox Community Standards](https://en.help.roblox.com/hc/en-us/articles/203313410-Roblox-Community-Standards) and [subscription guidance](https://create.roblox.com/docs/production/monetization/subscriptions).

## Publish with GitHub Pages

Create a public repository, add the contents of `website/` at its root (or configure Pages to publish the `website` directory from the main branch), then enable Pages in repository settings. Before launch, configure checkout and download URLs and make sure license fulfillment is available to buyers.
