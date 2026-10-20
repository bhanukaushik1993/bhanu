export type ToolReview = {
  slug: string;
  name: string;
  category: string;
  /** first-hand: I used it on real work. desk-research: reviewed from docs/demos only. */
  method: "first-hand" | "desk-research";
  verdict: string;
  testedOn?: string; // actual date tested
  published: boolean;
};

/** Empty until real reviews exist. Never add a review that wasn't actually done. */
export const toolReviews: ToolReview[] = [];
export const publishedReviews = toolReviews.filter((t) => t.published);
