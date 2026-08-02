import { define } from "../utils.ts";

const siteTitle = "MBTQ Fresh";
const siteDescription =
  "Fresh-first, framework-agnostic starter for accessible product interfaces on Deno with a sleek landing page and SEO-ready app shell.";
const siteUrl = "https://mbtquniverse.com";
const socialTitle = "MBTQ Fresh - Fresh-first and framework-agnostic";
const structuredData = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: siteTitle,
  description: siteDescription,
  applicationCategory: "DeveloperApplication",
  operatingSystem: "Web",
  url: siteUrl,
  creator: {
    "@type": "Organization",
    name: "MBTQ Community",
    url: siteUrl,
  },
  accessibilityFeature: [
    "highContrastDisplay",
    "readingOrder",
    "visualInterface",
    "fullKeyboardControl",
  ],
  keywords: [
    "fresh",
    "framework-agnostic",
    "accessibility-first",
    "deno",
    "preact",
    "landing page",
  ],
};

export default define.page(function App({ Component, state }) {
  const title = state.title ? `${state.title} | ${siteTitle}` : siteTitle;

  return (
    <html lang="en">
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>{title}</title>
        <meta name="description" content={siteDescription} />
        <meta name="robots" content="index, follow" />
        <meta name="author" content="MBTQ Community" />
        <meta name="application-name" content={siteTitle} />
        <meta name="theme-color" content="#8b5cf6" />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content={siteTitle} />
        <meta property="og:title" content={socialTitle} />
        <meta property="og:description" content={siteDescription} />
        <meta property="og:url" content={siteUrl} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={socialTitle} />
        <meta name="twitter:description" content={siteDescription} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <link rel="stylesheet" href="/styles.css" />
      </head>
      <body>
        <Component />
      </body>
    </html>
  );
});
