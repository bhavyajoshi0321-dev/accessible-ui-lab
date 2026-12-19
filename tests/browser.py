import os
import sys
from playwright.sync_api import sync_playwright, expect

base = sys.argv[1] if len(sys.argv) > 1 else "http://127.0.0.1:8319/"
with sync_playwright() as p:
    config = {}
    if os.environ.get("LAB_BROWSER"):
        config["executable_path"] = os.environ["LAB_BROWSER"]
    browser = p.chromium.launch(**config)
    for width, height in [(1440, 900), (390, 844), (320, 800)]:
        page = browser.new_page(viewport={"width": width, "height": height})
        issues = []
        page.on("pageerror", lambda error: issues.append(str(error)))
        page.goto(base)
        expect(page.get_by_role("heading", name="The focus round trip")).to_be_visible()
        launcher = page.get_by_role("button", name="Open session notes")
        launcher.focus()
        page.keyboard.press("Enter")
        expect(page.get_by_role("dialog", name="Inside the dialog")).to_be_visible()
        expect(page.get_by_role("button", name="Close notes")).to_be_focused()
        page.keyboard.press("Shift+Tab")
        expect(page.get_by_role("button", name="Finish exercise")).to_be_focused()
        page.keyboard.press("Tab")
        expect(page.get_by_role("button", name="Close notes")).to_be_focused()
        page.keyboard.press("Escape")
        expect(launcher).to_be_focused()
        expect(page.get_by_text("Dialog closed · focus returned to the launcher.")).to_be_visible()
        page.get_by_role("link", name="02 Form errors").click()
        expect(page.get_by_role("heading", name="Errors you can fix")).to_be_focused()
        page.get_by_role("button", name="Check form").click()
        expect(page.get_by_role("group", name="There is a problem")).to_be_focused()
        page.get_by_role("link", name="Enter an email address.", exact=True).click()
        email = page.get_by_role("textbox", name="Email address")
        expect(email).to_be_focused()
        expect(email).to_have_attribute("aria-invalid", "true")
        page.get_by_role("button", name="Use sample").click()
        page.get_by_role("button", name="Check form").click()
        expect(page.get_by_text("Form is valid. Nothing was sent or stored.")).to_be_visible()
        expect(page.locator("#error-summary")).to_be_hidden()
        page.get_by_role("link", name="03 Text contrast").click()
        page.get_by_role("button", name="Before: faint").click()
        expect(page.get_by_text("Below the AA threshold", exact=False)).to_be_visible()
        page.get_by_role("button", name="After: stronger").click()
        expect(page.get_by_text("Meets the AA threshold", exact=False)).to_be_visible()
        page.locator("#fg").fill("#ffffff")
        page.locator("#bg").fill("#000000")
        expect(page.get_by_text("21.00:1", exact=False)).to_be_visible()
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), f"Overflow at {width}"
        assert not issues, issues
        if os.environ.get("LAB_SHOTS"):
            page.get_by_role("link", name="01 Focus return").click()
            page.screenshot(path=os.path.join(os.environ["LAB_SHOTS"], f"lab-{width}.png"), full_page=True)
        page.close()
        print(f"PASS: keyboard, errors, contrast, no page errors or overflow at {width}px")
    browser.close()
