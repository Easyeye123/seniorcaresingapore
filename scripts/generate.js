// Static-site generator for Senior Care Singapore. Produces a complete
// deploy-ready tree under dist/ with one index.html per route, sitemap.xml,
// robots.txt and a favicon.

import { mkdirSync, writeFileSync, rmSync, existsSync, cpSync, readFileSync } from "node:fs";
import { dirname, resolve, join } from "node:path";
import { fileURLToPath } from "node:url";

import { site } from "../src/data/site.js";
import { services, blog } from "../src/data/pages.js";
import { logoSvg } from "../src/components/illustrations.js";

import homePage from "../src/pages/home.js";
import aboutPage from "../src/pages/about.js";
import contactPage from "../src/pages/contact.js";
import servicesIndexPage from "../src/pages/services-index.js";
import blogIndexPage from "../src/pages/blog-index.js";
import serviceDetailPage from "../src/pages/service-detail.js";

import rampBlog from "../src/pages/blog/ramp-calculation.js";
import accessibleToiletBlog from "../src/pages/blog/accessible-toilet.js";
import dementiaBathroomBlog from "../src/pages/blog/dementia-bathroom.js";
import strokeHomeBlog from "../src/pages/blog/stroke-disability-home.js";
import wcStrokeBlog from "../src/pages/blog/wc-types-stroke.js";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, "..");
const DIST = join(ROOT, "dist");

function emit(routePath, html) {
  const dir = join(DIST, routePath);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "index.html"), makePreviewSafeHtml(routePath, html), "utf8");
}

function relativePrefix(routePath = "") {
  const trimmed = String(routePath || "").replace(/^\/+|\/+$/g, "");
  if (!trimmed) return "./";
  return "../".repeat(trimmed.split("/").filter(Boolean).length);
}

function makePreviewSafeHtml(routePath, html) {
  const prefix = relativePrefix(routePath);
  return html.replace(/\b(href|src)="\/([^"]*)"/g, (match, attr, target) => {
    // Keep fragment-only, protocol-relative, and external-looking URLs untouched.
    if (target.startsWith("/") || target.startsWith("#")) return match;
    if (target === "") return `${attr}="${prefix}"`;
    return `${attr}="${prefix}${target}"`;
  });
}

function copyStatic() {
  // CSS — copy to dist/assets/site.css
  const css = readFileSync(join(ROOT, "src/styles/site.css"), "utf8");
  mkdirSync(join(DIST, "assets"), { recursive: true });
  writeFileSync(join(DIST, "assets/site.css"), css);

  // Favicon (SVG)
  writeFileSync(join(DIST, "favicon.svg"), logoSvg);

  // Project images and extracted portfolio assets.
  const publicDir = join(ROOT, "public");
  if (existsSync(publicDir)) {
    cpSync(publicDir, DIST, { recursive: true });
  }

  // OG image — reuse hero SVG style
  writeFileSync(
    join(DIST, "og-image.svg"),
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630"><defs><linearGradient id="g" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#2c5f8a"/><stop offset="1" stop-color="#4d8fbc"/></linearGradient></defs><rect width="1200" height="630" fill="url(#g)"/><text x="80" y="280" font-family="Helvetica,Arial,sans-serif" font-size="68" font-weight="700" fill="#fff">Senior Care Singapore</text><text x="80" y="340" font-family="Helvetica,Arial,sans-serif" font-size="34" fill="#dde7f1">Bathroom safety · Home accessibility · Mobility aids</text><text x="80" y="540" font-family="Helvetica,Arial,sans-serif" font-size="24" fill="#cdd6e1">seniorcaresingapore.com · +65 6968 3098</text></svg>`
  );
}

function emitSitemap(urls) {
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) =>
      `  <url><loc>${site.url}${u.path}</loc><lastmod>${u.lastmod}</lastmod><changefreq>${u.changefreq}</changefreq><priority>${u.priority}</priority></url>`
  )
  .join("\n")}
</urlset>`;
  writeFileSync(join(DIST, "sitemap.xml"), xml);
}

function emitRobots() {
  writeFileSync(
    join(DIST, "robots.txt"),
    `User-agent: *
Allow: /
Sitemap: ${site.url}/sitemap.xml
`
  );
}

function emitFallback404() {
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"/><title>Page not found · Senior Care Singapore</title><meta name="robots" content="noindex"/><link rel="stylesheet" href="/assets/site.css"/></head><body><main class="container" style="padding:64px 0;text-align:center"><h1>Page not found</h1><p>The page you were looking for is not here. <a href="/">Go to the homepage</a> or browse our <a href="/services/">services</a> and <a href="/blog/">resources</a>.</p></main></body></html>`;
  writeFileSync(join(DIST, "404.html"), makePreviewSafeHtml("", html));
}

function run() {
  // Wipe and recreate dist.
  if (existsSync(DIST)) rmSync(DIST, { recursive: true, force: true });
  mkdirSync(DIST, { recursive: true });

  copyStatic();

  const today = new Date().toISOString().slice(0, 10);
  const urls = [];

  // Homepage
  emit("", homePage());
  urls.push({ path: "/", lastmod: today, changefreq: "monthly", priority: "1.0" });

  // Static top-level pages
  emit("about", aboutPage());
  urls.push({ path: "/about/", lastmod: today, changefreq: "yearly", priority: "0.6" });
  emit("contact", contactPage());
  urls.push({ path: "/contact/", lastmod: today, changefreq: "yearly", priority: "0.8" });

  // Services index + detail
  emit("services", servicesIndexPage());
  urls.push({ path: "/services/", lastmod: today, changefreq: "monthly", priority: "0.9" });
  for (const s of services) {
    emit(join("services", s.slug), serviceDetailPage(s));
    urls.push({ path: `/services/${s.slug}/`, lastmod: today, changefreq: "monthly", priority: "0.8" });
  }

  // Blog index + posts
  emit("blog", blogIndexPage());
  urls.push({ path: "/blog/", lastmod: today, changefreq: "monthly", priority: "0.8" });

  const blogBuilders = {
    "ramp-calculation-wheelchair-senior-care": rampBlog,
    "accessibility-toilet-design-considerations": accessibleToiletBlog,
    "dementia-bathroom-design": dementiaBathroomBlog,
    "stroke-disability-living-quarters-design": strokeHomeBlog,
    "wc-types-and-aids-for-stroke-patients": wcStrokeBlog,
  };
  for (const post of blog) {
    const builder = blogBuilders[post.slug];
    if (!builder) {
      console.warn(`No builder for blog slug: ${post.slug}`);
      continue;
    }
    emit(join("blog", post.slug), builder(post));
    urls.push({ path: `/blog/${post.slug}/`, lastmod: post.date, changefreq: "yearly", priority: "0.7" });
  }

  emitSitemap(urls);
  emitRobots();
  emitFallback404();

  // .htaccess for cPanel — friendly URLs and clean 404
  writeFileSync(
    join(DIST, ".htaccess"),
    `# Senior Care Singapore - Apache (cPanel) configuration
Options -MultiViews
RewriteEngine On

# Serve gzipped where available
<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/css application/javascript application/xml application/json image/svg+xml
</IfModule>

# Long cache for hashed assets
<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresByType text/css "access plus 7 days"
  ExpiresByType application/javascript "access plus 7 days"
  ExpiresByType image/svg+xml "access plus 30 days"
  ExpiresByType image/png "access plus 30 days"
  ExpiresByType image/jpeg "access plus 30 days"
</IfModule>

# Pretty URLs: redirect /page.html to /page/
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule ^([^.]+?)/?$ $1/index.html [L]

ErrorDocument 404 /404.html
`
  );

  console.log(`Generated ${urls.length} routes into ${DIST}`);
}

run();
