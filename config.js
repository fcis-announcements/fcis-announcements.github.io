// FCIS Announcements: connection settings.
//
// Leave both empty to run in DEMO MODE (sample data, saved only on this device).
// Fill them in to connect to your Supabase database (see SETUP.md, step 3).
//
// Use the "anon" / "publishable" key. It is safe to put in a website.
// NEVER put the "service_role" / "secret" key here.

window.FCIS_CONFIG = {
  supabaseUrl: 'https://jtujnavgkhjhhmspqunx.supabase.co',
  supabaseAnonKey: 'sb_publishable_H_sbVUJFph065yBmumbsVw_cRgKviNa',
  // Public key for push reminders. Safe to share. (The matching PRIVATE key is only in Supabase secrets.)
  // Visitor stats (GoatCounter account name). Dashboard: https://tmcz.goatcounter.com (only you can log in).
  goatcounter: 'tmcz',
  vapidPublicKey:'BH8YJDKD0IZeoPGZYH76dHUxyP_b0hMrDK5d6XWt0pW2TYpp4HFxIuzJ9dhRD0_YMLu7drvgvBGbCV9XlbXi-b4',
};
