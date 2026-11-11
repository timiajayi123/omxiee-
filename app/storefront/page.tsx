import {
  getCachedStorefrontCategories,
  getCachedStorefrontProducts,
} from "@/lib/cachedCatalog";
import StorefrontShopClient from "@/app/storefront/StorefrontShopClient";
import { Metadata } from "next";
import { getStorefrontMedia } from "@/lib/storefrontMedia";

export const metadata: Metadata = {
  title: "Shop",
  description:
    "Shop YOUR BRAND streetwear, clothing, and accessories. Explore current drops and new pieces from Lagos, Nigeria.",
  alternates: { canonical: "/storefront" },
  openGraph: { url: "/storefront" },
};

export const revalidate = 900;

export default async function StorefrontShopPage() {
  try {
    const [products, categories, media] = await Promise.all([
      getCachedStorefrontProducts(),
      getCachedStorefrontCategories(),
      getStorefrontMedia(),
    ]);

    // Filter out coming soon products for the main shop
    const activeProducts = products.filter((p: any) => !p.comingSoon);

    return (
      <div className="bg-black text-white min-h-screen pt-12 pb-12">
        <div className="container mx-auto px-4">
          <StorefrontShopClient
            products={activeProducts}
            categories={categories}
            backgroundType={media.shopBackgroundType}
            backgroundVideoUrl={media.shopVideoUrl}
            backgroundPosterUrl={media.shopPosterUrl}
            backgroundImageUrl={media.shopImageUrl}
          />
        </div>
      </div>
    );
  } catch (err) {
    console.error("Failed to load Your Brand shop:", err);
    return (
      <div className="bg-black min-h-screen flex flex-col items-center justify-center p-6 text-white font-mono uppercase tracking-widest">
        System Error: Failed to acquire assets.
      </div>
    );
  }
}
