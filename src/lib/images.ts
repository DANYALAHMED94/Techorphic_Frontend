// Strapi stores the project pictures as multi-megabyte SVGs on Cloudinary. This asks Cloudinary
// for a compressed copy in the best format the browser supports. Other URLs pass through.
export function compressedImage(url: string, width = 1600): string {
  return url.replace(
    /(res\.cloudinary\.com\/[^/]+\/image\/upload\/)(v\d+\/)/,
    `$1f_auto,q_auto,w_${width}/$2`,
  );
}
