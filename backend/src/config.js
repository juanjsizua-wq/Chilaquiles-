import dotenv from 'dotenv';
dotenv.config();

export const port = process.env.PORT || 3000;
export const SUPABASE_URL = process.env.SUPABASE_URL || '';
export const SUPABASE_KEY = process.env.SUPABASE_KEY || '';
export const RESEND_API_KEY = process.env.RESEND_API_KEY || '';
export const PAYMENT_CLIENT_ID = process.env.PAYMENT_CLIENT_ID || '';
export const PAYMENT_CLIENT_SECRET = process.env.PAYMENT_CLIENT_SECRET || '';

export default { port, SUPABASE_URL, SUPABASE_KEY, RESEND_API_KEY, PAYMENT_CLIENT_ID };
