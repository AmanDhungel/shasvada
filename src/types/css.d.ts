import "react";

declare module "react" {
  // Allow CSS custom properties such as { "--depth": "28px" } in style objects.
  interface CSSProperties {
    [key: `--${string}`]: string | number | undefined;
  }
}
