import { defineConfig } from "drizzle-kit";

export default defineConfig({
  dialect: "postgresql",
  schema: "./configs/schema.js",
  dbCredentials: {
    url:'postgresql://neondb_owner:npg_s8fuRBtPyv4i@ep-polished-haze-ab78hyd2-pooler.eu-west-2.aws.neon.tech/AI-STUDY-MATERIAL-GEN?sslmode=require&channel_binding=require'
  }

});
