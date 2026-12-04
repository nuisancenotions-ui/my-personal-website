CORRECTED RESPONSIVE CSS PACKAGE

This package corrects the previous responsive CSS attempt.

IMPORTANT DIFFERENCE:
- Each original stylesheet is preserved.
- No responsive overrides are applied globally.
- New responsive rules are inside @media blocks only.
- At widths above 1100px, the new rules do not run, so your original
  laptop/desktop layout remains unchanged.
- main.css is copied as supplied, including its existing media queries.
- reset.css is copied unchanged.

HOW TO USE:
1. Back up your current CSS folder.
2. Replace the matching files with these files, or append only the
   newly added RESPONSIVE LAYOUT section to about.css, development.css,
   contact.css, and works.css.
3. For main.css, keep your original file as-is; it already contains
   responsive media queries. Do not replace it unless you want the exact
   copy included here.
4. Correct the viewport meta typo in index/about/development/contact:
   content="width=device-width, initial-scale=1"

The screenshot reference is 1366px wide. The new media queries do not
activate at that width, preserving the original screenshot-scale design.
