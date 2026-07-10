import dotenv from 'dotenv';
dotenv.config({ path: 'server/.env' });

const u = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
console.log({
  urlPresent: !!u,
  urlPrefix: u.slice(0, 12),
  serviceRolePresent: !!process.env.SUPABASE_SERVICE_ROLE_KEY
});

