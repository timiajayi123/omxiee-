const { loadEnvConfig } = require("@next/env");
const { Client, Databases } = require("node-appwrite");
loadEnvConfig(process.cwd());

const projectId = process.env.APPWRITE_PROJECT_ID || process.env.NEXT_PUBLIC_APPWRITE_PROJECT;
const apiKey = process.env.APPWRITE_API_KEY;
const databaseId = process.env.APPWRITE_DATABASE_ID || process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID;
const collectionId = process.env.APPWRITE_SETTINGS_COLLECTION_ID || process.env.NEXT_PUBLIC_APPWRITE_SETTINGS_COLLECTION_ID || "storefront_settings";
if (!projectId || !apiKey || !databaseId) throw new Error("Missing Appwrite project, API key, or database environment variables.");
const databases = new Databases(new Client().setEndpoint(process.env.NEXT_PUBLIC_APPWRITE_ENDPOINT || "https://fra.cloud.appwrite.io/v1").setProject(projectId).setKey(apiKey));

async function main() {
  try { await databases.getAttribute(databaseId, collectionId, "archiveConfig"); }
  catch (error) {
    if (error.code !== 404) throw error;
    await databases.createStringAttribute(databaseId, collectionId, "archiveConfig", 16384, false, "");
  }
  console.log(`Archive configuration field is ready in ${collectionId}.`);
}
main().catch((error) => { console.error(error.message || error); process.exit(1); });
