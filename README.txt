NORMA JEAN RASDORF MEMORIAL WEBSITE
====================================
Updated December 26, 2026

This is the complete static memorial website for GitHub Pages.
The homepage uses the new portrait supplied by the family.
The obituary uses the revised text supplied on December 26, 2026.
The original design, navigation, and supporting pages are retained.

PUBLISHING ON GITHUB PAGES
1. Extract the ZIP on your computer.
2. In https://github.com/sx3dreamzzz/njrasdorf, open Add file > Upload files.
3. Select all extracted contents (not the ZIP itself or the outer folder).
   Include the assets folder and its files. Commit to the main branch.
   An empty .nojekyll file is included to bypass Jekyll; if the web upload
   omits it, create that empty file in the repository root.
4. In Settings > Pages, choose Deploy from a branch, main, /(root), Save.
5. Verify the site at https://sx3dreamzzz.github.io/njrasdorf/.
   Do not change GoDaddy DNS before verifying the GitHub site.

CUSTOM DOMAIN
6. Verify ownership of the domain in GitHub account Settings > Pages using
   the exact TXT record GitHub provides. Add njrasdorf.com as the custom
   domain in the repository's Pages settings only when ready to cut over.
   GitHub will add its CNAME file automatically.
7. Follow GitHub's current DNS instructions to point the apex and www
   records to GitHub. Keep unrelated records intact. Wait for validation,
   enable Enforce HTTPS, and test both addresses before removing Netlify.
   https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site

FORMS
GitHub Pages does not process server-side form submissions. The Stay
Connected popup, Guestbook and Memories form are included, but their fields
are disabled with a clear message until private form processing is set up.
Choose a private form/newsletter provider, create separate endpoints for
each submission type, and put only public HTTPS form endpoints in
assets/form-config.js. Test data delivery, consent, deletion/unsubscribe,
spam protection and attachment handling with the provider before launch.
The memory endpoint must support multipart/form-data for optional photos.
Never commit private messages, subscriber addresses, or secret keys
to the public GitHub repository. Sending notification emails requires a
separate email campaign service and consent/unsubscribe support.

Keep Netlify running until the GitHub site and any required forms are ready.
