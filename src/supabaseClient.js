// src/supabaseClient.js
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://allnmrzipzegmxrskpgy.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFsbG5tcnppcHplZ214cnNrcGd5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTg5NDU0ODIsImV4cCI6MjA3NDUyMTQ4Mn0.Re74lro5GDHscmLtw-LxWElsOdipZ-LDD6da_BvtyYg';

export const supabase = createClient(supabaseUrl, supabaseKey);
