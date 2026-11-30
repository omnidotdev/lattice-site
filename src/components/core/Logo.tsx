import app from "@/lib/config/app.config";

/**
 * Logo lockup: the product's catalog mark, synced into `public/brand` with
 * `bun brand:sync` (the same asset as the favicon), plus the wordmark.
 */
const Logo = () => (
  <span className="flex items-center gap-2.5 font-semibold tracking-tight">
    <img
      src="/brand/mark.svg"
      alt=""
      aria-hidden
      width={24}
      height={24}
      className="size-6 shrink-0"
    />
    <span>{app.name}</span>
  </span>
);

export default Logo;
