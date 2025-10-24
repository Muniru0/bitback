import { Request } from "express";

// Supabase's returned user shape:
interface SupabaseUser {
  id: string;
  email?: string;
  aud?: string;
  role?: string;
  [key: string]: any; // allow for any custom user metadata
}

export interface AuthRequest extends Request {
  user: SupabaseUser;
}
