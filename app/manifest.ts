import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
      name: "Andromeda - Social App",
      short_name: "Andromeda",
      description:
         "A modern social media platform to connect, share, and interact.",
      start_url: "/",
      display: "standalone",
      background_color: "#000000",
      theme_color: "#000000",
      icons: [
         {
         src: "/icon.png",
         sizes: "512x512",
         type: "image/png",
         },
      ],
  };
}