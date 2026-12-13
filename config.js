// The House Menu — settings.
// Paste your Supabase Project URL and Publishable key below (Supabase → Project Settings → API Keys).
// The publishable key is meant to live in web pages: your database rules decide what it can reach,
// and they only answer to the two of you once you're signed in.

window.RECIPE_CONFIG = {
  supabaseUrl: "https://qvqgshmjqnwhioffkgcy.supabase.co",
  supabaseKey: "sb_publishable_RFV-ADZxjfa9_6TeN9lL-w_ms6nrzAX",

  siteName: "The House Menu",
  weekStartsOn: 0,          // 0 = Sunday, 1 = Monday
  importFunction: "import-recipe"
};
