import { Config } from "@/lib/appwriteConfig";
import { serverDatabase } from "@/lib/serverAppwrite";
export { DEFAULT_ARCHIVE_CONFIG, parseArchiveConfig, type ArchiveConfig, type ArchiveItem } from "@/lib/archiveConfig.shared";
import { parseArchiveConfig, type ArchiveConfig } from "@/lib/archiveConfig.shared";

/* Server-only Appwrite reader. Shared defaults/parser stay browser-safe. */
const LEGACY_DEFAULT_ARCHIVE_CONFIG: ArchiveConfig = {
  brandName: "AFTER HOURS",
  location: "LAGOS / 06°27′N",
  eyebrow: "A CLOTHING PRACTICE / EST. IN BETWEEN",
  headline: "DON’T DRESS",
  headlineItalic: "FOR THE FEED.",
  introduction: "Made for the parts of the day nobody documents properly. Come in. Look around. Touch nothing, or touch everything.",
  roomImage: "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=2200&q=85",
  roomNote: "The room is a way in. Every object is a loose thread into the archive.",
  archiveItems: [
    { no: "001", name: "The Outsider Jacket", date: "14.08.26", status: "RETIRED", image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1200&q=85", biography: "Released 14.08.26. Status: retired. This piece is held in the archive with its first campaign and its life after release." },
    { no: "002", name: "Night Bus Knit", date: "01.09.26", status: "RELEASED", image: "https://images.unsplash.com/photo-1506629905607-d405b7a30db5?auto=format&fit=crop&w=1200&q=85", biography: "Released 01.09.26. Status: released. A uniform for the journey home after the room has emptied." },
    { no: "003", name: "Corridor Trouser", date: "18.10.26", status: "CLASSIFIED", image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1200&q=85", biography: "Released 18.10.26. Status: classified. It stays close until the right place and moment arrive." },
  ],
  fieldTestTitle: "THE SAME PIECE.", fieldTestItalic: "A DIFFERENT HOUR.",
  studioImage: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1600&q=85",
  realLifeImage: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1600&q=85",
  unpostedTitle: "UNPOSTED", unpostedItalic: "STUFF.",
  unpostedCopy: "Bad flash. Good nights. Voice notes left in drafts. The images that made us laugh too much to delete.",
  unpostedImageOne: "https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=900&q=80",
  unpostedImageTwo: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=80",
  secretTitle: "THE NEXT ONE ISN’T ON THE INTERNET.",
  secretMessage: "Find a marked tag, poster, or package in the physical world. Every code opens a different door.",
};

export async function getArchiveConfig(): Promise<ArchiveConfig> {
  try {
    const settings = await serverDatabase.getDocument(Config.databaseId, Config.settingsCollectionId, "global_settings");
    return parseArchiveConfig(settings.archiveConfig);
  } catch { return LEGACY_DEFAULT_ARCHIVE_CONFIG; }
}
