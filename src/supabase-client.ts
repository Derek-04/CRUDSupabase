import { createClient } from "@supabase/supabase-js";

export const supabase = createClient(
  "https://dnyviayvkvmjxtzcomld.supabase.co",
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRueXZpYXl2a3Ztanh0emNvbWxkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjA3NDMwODUsImV4cCI6MjA3NjMxOTA4NX0.rZYyyGLIAUpm4FMa8XX-Fq5r1AVD7EBTUlxLgtxJHUY"
);
