import { supabase } from "./supabase.js";
import { generateWorkerQR } from "./utils/generateQR.js";

const test = async () => {
  // get one worker from database
  const { data: worker } = await supabase
    .from("workers")
    .select("*")
    .eq("id", "95e804a1-ab5f-47b1-a8fc-50a552ad011e") // or use any worker name
    .single();

  const qr = await generateWorkerQR(worker);

  console.log(qr); // base64 QR code string
};

test();
