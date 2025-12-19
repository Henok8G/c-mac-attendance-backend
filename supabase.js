import { createClient } from "@supabase/supabase-js";
import dotenv from "dotenv";

dotenv.config();

export const supabase = createClient(
  process.env.SUPABASE_URL='https://cbzcpenchqrzjxgwimib.supabase.co',
  process.env.SUPABASE_SERVICE_KEY='sb_secret_Qb-vWBgjLUa9bCxd3PleXQ_SFNzh3-r'
);
