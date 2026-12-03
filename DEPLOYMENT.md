# Update the production site

Use the supplied production ZIP, or build the site with `npm run build` and zip the contents of `dist/`. The archive should contain `index.html`, `assets/`, `team.html`, `project/`, `robots.txt`, and `sitemap.xml` at its top level.

## Publish the generated files

1. In cPanel, open **Domains** and find the **Document Root** for `pandemoniumvisuals.com`. Open that directory in **File Manager**. [Namecheap File Manager guide](https://www.namecheap.com/support/knowledgebase/article.aspx/9700/29/how-to-use-file-manager-in-cpanel/)
2. In **Settings**, enable **Show Hidden Files (dotfiles)**. Create a backup folder outside the document root. Copy `index.html`, `assets/`, `team.html`, `project/`, `robots.txt`, `sitemap.xml`, and `.htaccess` into it where they exist.
3. Upload the ZIP to your cPanel home directory, outside the document root. Select it and click **Extract**. Set the destination to the domain's document root. The new `index.html` should sit beside `assets/`, `project/`, and `team.html` in that directory.
4. Keep the older hashed files in `assets/` for rollback. If extraction skips the existing `index.html`, extract into a temporary folder and move the new `index.html` into the document root after backing up the original.

## Set the route rules

Open the document-root `.htaccess` file in **File Manager**. Enable hidden files if `.htaccess` is missing from the listing. Replace its old React catch-all, which looks like this, with the complete file below. Keep any other rules that cPanel or the host added above it.

```apache
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule . /index.html [L]
```

The server already redirects `http://` to `https://`, so this file only adds the `www` redirect and the route rules. Start with the temporary `302` redirects shown here.

```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /

  # Send the bare domain to the canonical www address.
  RewriteCond %{HTTP_HOST} ^pandemoniumvisuals\.com(?::[0-9]+)?$ [NC]
  RewriteRule ^ https://www.pandemoniumvisuals.com%{REQUEST_URI} [R=302,L,NE]

  # Preserve the historic ISC URL and choose one canonical spelling.
  RewriteRule ^project/Isc/?$ /project/ISC [R=302,L,NE]

  # Redirect alternate URLs to their canonical paths.
  RewriteRule ^(team|project/[A-Za-z0-9]+)/$ /$1 [R=302,L,NE]
  RewriteCond %{THE_REQUEST} \s/+index\.html(?:[?\s]) [NC]
  RewriteRule ^index\.html$ / [R=302,L,NE]
  RewriteCond %{THE_REQUEST} \s/+[^?\s]+\.html(?:[?\s]) [NC]
  RewriteRule ^(team|project/[A-Za-z0-9]+)\.html$ /$1 [R=302,L,NE]

  # Serve the generated HTML for known public routes.
  RewriteCond %{DOCUMENT_ROOT}/$1.html -f
  RewriteRule ^(team|project/[A-Za-z0-9]+)$ $1.html [L]
</IfModule>
```

This file lets the web server serve a generated page when it exists. It leaves `assets`, `robots.txt`, and `sitemap.xml` as real files. A nonexistent URL returns the server's normal `404` response.

## Check the release

Open the following URLs in a private browser window. The project and team pages should show their own content at the URLs below.

```text
https://www.pandemoniumvisuals.com/
https://www.pandemoniumvisuals.com/team
https://www.pandemoniumvisuals.com/project/Sony
https://www.pandemoniumvisuals.com/project/ISC
https://www.pandemoniumvisuals.com/project/Isc
https://www.pandemoniumvisuals.com/robots.txt
https://www.pandemoniumvisuals.com/sitemap.xml
```

`/project/Isc` should redirect to `/project/ISC`. The bare domain `https://pandemoniumvisuals.com/` should redirect to the `www` address. The last two URLs should show the crawler rules and the XML sitemap.

You can also run these checks locally:

```bash
curl -fsS https://www.pandemoniumvisuals.com/project/Sony | grep -o '<title>[^<]*</title>'
curl -fsS https://www.pandemoniumvisuals.com/robots.txt
curl -fsS https://www.pandemoniumvisuals.com/sitemap.xml
curl -sS -o /dev/null -w '%{http_code}\n' https://www.pandemoniumvisuals.com/this-page-does-not-exist
```

The first command should print the Sony-specific title. The last command should print `404`. After all checks pass, replace every `R=302` with `R=301` in `.htaccess` to make the redirects permanent.

## Roll back

Restore the backed-up `index.html`, `.htaccess`, and any backed-up crawl files or route files. Remove any new `team.html`, `project/`, `robots.txt`, `sitemap.xml`, or `.htaccess` entries that had no counterpart in the backup. Refresh the homepage and a project page to confirm that the previous site is back.
