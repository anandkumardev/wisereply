export default function robots() {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/dashboard", "/saved", "/subscription", "/account"],
      },
    ],
    sitemap: "https://wisereply.site/sitemap.xml",
  };
}
