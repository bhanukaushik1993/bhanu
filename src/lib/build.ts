/** True when building plain files (Namecheap export or the shareable preview). */
export const isStaticExport =
  process.env.STATIC_EXPORT === "1" || process.env.STATIC_PREVIEW === "1";
