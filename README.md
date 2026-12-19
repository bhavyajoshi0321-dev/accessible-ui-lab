# Accessible UI Lab

Three short, hands-on frontend exercises by Bhavya Joshi. Each exercise explains an inaccessible **before** state without making users operate a broken control, then offers the actual **after** interaction to test.

[Open the live lab](https://bhavyajoshi0321-dev.github.io/accessible-ui-lab/)

| Exercise | Try it |
| --- | --- |
| Focus return | Open the native modal with Enter, cycle its two actions with Tab or Shift+Tab, press Escape, and check that focus is back at the launcher. |
| Form errors | Submit the empty demo form, follow its summary link to the field, then submit the sample address. No details are stored or transmitted. |
| Text contrast | Switch between presets, then choose your own solid text/background colours. The verdict uses the unrounded contrast ratio. |

This static workshop has no tracking, backend, or third-party assets. The examples are educational, not a conformance audit. Contrast evaluation covers normal text over a flat background. Browser tests exercise keyboard focus, form feedback, and contrast interactions; they do not replace testing with assistive technology and real users.

## Run locally

Serve the repository with `python -m http.server 8319 --bind 127.0.0.1` and open `http://127.0.0.1:8319/`.

```sh
node --test tests/contrast.test.js
pip install -r tests/requirements.txt
python -m playwright install chromium
python tests/browser.py
```

The browser suite checks 1440px, 390px, and 320px viewports in Chromium. It is also run by GitHub Actions. Set `LAB_BROWSER` to an installed Chromium executable if needed.

## Reference material

- [W3C ARIA APG: modal dialogs](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/)
- [W3C WCAG: error identification](https://www.w3.org/WAI/WCAG22/Understanding/error-identification.html)
- [W3C WCAG: minimum contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)
- [GOV.UK Design System: error summary](https://design-system.service.gov.uk/components/error-summary/) informed the summary and field link.
- [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/) informed the paired swatches and numeric result.
