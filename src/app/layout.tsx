import type { Metadata, Viewport } from "next";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import { SiteContentProvider } from "@/components/SiteContentProvider";
import { getSiteContent } from "@/lib/contentStore";

export const dynamic = "force-dynamic";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export async function generateMetadata(): Promise<Metadata> {
  const content = await getSiteContent();
  return {
    metadataBase: new URL(
      process.env.NEXT_PUBLIC_SITE_URL || "https://evioncharging.com"
    ),
    title: content.brand.siteTitle,
    description: content.brand.siteDescription,
    keywords: [
      "EV charging Kerala",
      "electric car charging franchise",
      "Evion charging",
      "EV franchise Kerala",
      "Ather style EV charging",
      "Kochi EV charger",
      "DC fast charger franchise",
      "highway EV charging station",
    ],
    authors: [{ name: "Evion Power Solutions Pvt. Ltd." }],
    openGraph: {
      title: content.brand.siteTitle,
      description: content.brand.siteDescription,
      images: [content.about.heroImageUrl || "/images/evion-station-family-hub.jpg"],
    },
  };
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const initialContent = await getSiteContent();

  return (
    <html lang="en" className="antialiased" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  const strip = () => {
                    document.querySelectorAll('[fdprocessedid]').forEach(el => el.removeAttribute('fdprocessedid'));
                  };
                  strip();
                  if (typeof MutationObserver !== 'undefined') {
                    const observer = new MutationObserver(strip);
                    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['fdprocessedid'], subtree: true });
                    setTimeout(() => observer.disconnect(), 2500);
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body
        className="min-h-screen bg-white text-neutral-900 flex flex-col font-sans selection:bg-[#00b4d8] selection:text-white relative"
        suppressHydrationWarning
      >
        {/* Global Tactile Paper Texture Layers across Entire Website */}
        <div
          className="fixed inset-0 pointer-events-none z-[99999] opacity-[0.24] bg-repeat"
          style={{
            backgroundImage: "url('/images/paper-texture.png')",
            backgroundSize: "360px auto",
            mixBlendMode: "multiply",
            pointerEvents: "none",
          }}
          aria-hidden="true"
        />
        <div
          className="fixed inset-0 pointer-events-none z-[99999] opacity-[0.14] bg-repeat"
          style={{
            backgroundImage: "url('/images/paper-texture.png')",
            backgroundSize: "360px auto",
            mixBlendMode: "overlay",
            pointerEvents: "none",
          }}
          aria-hidden="true"
        />
        <SiteContentProvider initialContent={initialContent}>
          <SmoothScroll>{children}</SmoothScroll>
        </SiteContentProvider>
      </body>
    </html>
  );
}
