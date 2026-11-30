<div align="center">
  <img src="./assets/logo.png" width="100" />

  <h1 align="center">Lattice Site</h1>

[Website](https://lattice.omni.dev) | [Docs](https://docs.omni.dev/products/lattice) | [Discord](https://discord.gg/omnidotdev) | [X](https://x.com/omnidotdev) | [Threads](https://www.threads.com/@omnidotdev)

</div>

Marketing site for [Lattice](https://github.com/omnidotdev/lattice), the Rust federation gateway that unifies your GraphQL and REST services into one graph. Live at [lattice.omni.dev](https://lattice.omni.dev).

## Development

```bash
bun install
bun dev
```

## Brand Kit

The logo, favicons, and app icons come from the Omni product catalog, not hand-kept files. `bun brand:sync` pulls the kit for the `productId` in `src/lib/config/app.config.ts` into `public/brand/` (and copies the favicon to `public/favicon.ico`). Commit the result, and run it again whenever the catalog logo changes:

```bash
bun brand:sync
```

## License

The code in this repository is licensed under Apache 2.0, &copy; [Omni LLC](https://omni.dev). See [LICENSE.md](LICENSE.md) for more information.
