const modules = import.meta.glob("./Images/**/*.{png,jpg,jpeg,webp,svg}", {
  eager: true,
  import: "default",
});

/**
 * Resolve a legacy public path (e.g. "/Images/logo.svg") to a bundled asset.
 * Also accepts StaticImageData / already-resolved values.
 */
export function asset(path) {
  if (path == null || typeof path === "object") return path;

  const key = path.startsWith("/") ? `.${path}` : `./${path}`;
  const mod = modules[key];

  if (!mod) {
    throw new Error(`Asset not found: ${path}`);
  }

  return mod;
}
