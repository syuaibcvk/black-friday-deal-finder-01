# Sale Signal — Black Friday Deal Finder

![make.fun](https://make.fun/badge/black-friday-deal-finder-01.svg)
![rank](https://make.fun/badge/black-friday-deal-finder-01/syuaibcvk/black-friday-deal-finder-01/rank.svg)
![reward](https://make.fun/badge/black-friday-deal-finder-01/syuaibcvk/black-friday-deal-finder-01/reward.svg)

An entry in make.fun's [Black Friday deal finder bounty](https://make.fun/c/black-friday-deal-finder-01).

Sale Signal is a static Black Friday and Cyber Monday deal finder. Every deal
was found and price-checked against a named source, and each card shows the
sale price, the usual price it is measured against, the discount, when the
price was read, where it was read, and an honest verdict on whether the deal
is a true low, a strong price, a fair cut, or a routine sale.

## Run it

Serve the `app/` folder with any static file server, for example:

    node serve.ts

then open http://localhost:8080.

## Hand in

    mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

copies `app/` and `screenshots/` to the output directory and writes
`dossier.json` with the vendored make.fun library.

## License

MIT. See LICENSE.
