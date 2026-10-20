/**
 * "Connect with me" lead form.
 *
 * Leads are saved to the `leads` table in Bhanu's Supabase project
 * ("Website Project"). The publishable key is meant to be public: row level
 * security lets it insert new leads and nothing else, so it can't read,
 * change or delete any lead. Read them in the Supabase dashboard.
 *
 * Set `supabaseUrl` to null to switch submissions off (the form then says
 * nothing was sent).
 */
export const leadForm = {
  supabaseUrl: "https://yahsnwmsgynkqteecece.supabase.co" as string | null,
  publishableKey: "sb_publishable_YKnQgslzZ_Z3rvO-ls_pDw_YmWFil2Q",
  table: "leads",
  reasons: [
    "Hiring for a marketing leadership role",
    "Growth or marketing advisory",
    "Performance marketing or SEO help",
    "Speaking, a podcast or an event",
    "Something else",
  ],
};
