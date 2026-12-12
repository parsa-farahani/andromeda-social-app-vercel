import type { Metadata } from "next";
import "@/styles/globals.css";
import { cn } from "@/utils/shadcn/utils";
import { geist, geistPixel } from "@/utils/fonts";
import { Toaster } from "@/components/ui/toast";
import { SidebarProvider } from "@/components/ui/sidebar";
import { Suspense } from "react";
import SidebarWrapper from "@/components/modules/AppSidebar/SidebarWrapper";
import SidebarSkeleton from "@/components/modules/AppSidebar/SidebarSkeleton";



export const metadata: Metadata = {

  metadataBase: new URL(
    "https://andromeda-social-app-vercel-tau.vercel.app"
  ),

  title: {
    default: "Andromeda - Social App",
    template: "%s | Andromeda",
  },

  description: "Andromeda is a modern social media platform where users can share posts, interact with others and build their community.",

  applicationName: "Andromeda",

  authors: [
    {
      name: "Parsa Farahani",
    },
  ],

  // creator: "Andromeda",
  // publisher: "Andromeda",

  category: "social networking",

  keywords: [
    "Andromeda",
    "Social Media",
    "Social Network",
    "Social App",
    "Online Community",
    "Share Posts",
    "Connect with People",
  ],

  alternates: {
    canonical: "/",
  },

  robots: {
    index: false,
    follow: true,
    googleBot: {
      index: false,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    }
  },

  verification: {
    google: "JFzbwzRJyoKY_H1RQ6jYaXMza_lZh0NOBE-V5NAmGD0",
  },

  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "Andromeda",
    title: "Andromeda - Social App",
    description:
      "Connect with people, share your thoughts, and build your online community with Andromeda.",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "Andromeda - Social App",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Andromeda - Social App",
    description:
      "Connect with people, share your thoughts, and build your online community with Andromeda.",
    images: ["/opengraph-image.png"],
  },

  icons: {
    icon: "/favicon.ico",
    apple: "/apple-icon.png",
  },

};


export default function RootLayout({ children }: LayoutProps<"/">) {

  
  return (
    <html
      lang="en"
      className={cn("h-full", "antialiased", "font-sans", geistPixel.variable, geist.variable)}
    >
      <body className="dark min-h-full flex flex-col">


        
        {/* <SidebarProvider>
          
          <Suspense
            fallback={<SidebarSkeleton />}
          >
            <SidebarWrapper />
          </Suspense>
        </SidebarProvider> */}
        <div className="w-full" >
          {
            children
          }
        </div>


        <Toaster />
      </body>
    </html>
  );
}
