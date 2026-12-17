# AA Mac Recorder website

Static landing page source for the public [AA Macorder repository](https://github.com/aleexxflrr-cmd/AAMacorder). The site is published with GitHub Pages from the `main` branch at the repository root.

## Configure PayPal links

Set `monthlyPayPalUrl` and `lifetimePayPalUrl` in `site-config.js` to real checkout URLs. Empty values keep the buttons disabled. Never put PayPal credentials, bot tokens, or API secrets in this public repository.

A checkout link by itself does not issue a license. Payment confirmation must reach a trusted backend before a license is created. The current license API does not expire monthly keys and has no payment webhook, so monthly sales must remain closed until recurring billing, expiry, cancellations, refunds, and license delivery are implemented server-side. Licenses bind to one Mac.

Anime Adventures is a Roblox experience. Roblox's [Community Standards](https://about.roblox.com/community-standards) prohibit using off-platform products to sell in-experience items or enhancements unless authorized by Roblox. This site does not exchange AA Mac Recorder licenses for gamepasses, Robux, or units.

## GitHub Pages

GitHub Pages is enabled for `main` / root. The live site is [https://aleexxflrr-cmd.github.io/AAMacorder/](https://aleexxflrr-cmd.github.io/AAMacorder/). Checkout buttons are placeholders and remain disabled until a supported payment and fulfillment flow is configured.
