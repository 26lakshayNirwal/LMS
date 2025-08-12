import { serve } from "inngest/next";
import { helloWorld } from "@/inngest/functions.js";
import { inngest } from "@/inngest/client";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Create an API that serves Inngest functions
export const { GET, POST, PUT } = serve({
  client: inngest,
  functions: [helloWorld],
});
