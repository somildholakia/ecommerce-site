"""FORMA showroom photo, plum visual tokens, and 44px mobile touch checks."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright,expect
base=os.getenv("DEMO_URL","http://127.0.0.1:4336")
proxy=os.getenv("BROWSER_PROXY")
dest=Path(os.getenv("SCREENSHOT_DIR","../forma-visual-artifacts"))
dest.mkdir(exist_ok=True,parents=True)
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=os.getenv("CHROMIUM_BIN"),proxy={"server":proxy} if proxy else None)
    for w,h in [(1440,900),(320,568),(390,844)]:
        touch=w<500
        page=b.new_page(viewport={"width":w,"height":h},has_touch=touch,is_mobile=touch,ignore_https_errors=bool(proxy),reduced_motion="reduce")
        page.set_default_timeout(48000 if proxy else 8000)
        errors=[]
        page.on("pageerror",lambda e:errors.append(str(e)))
        page.goto(base)
        photo=page.locator(".hero-media img")
        photo.evaluate("img=>img.decode()")
        assert photo.evaluate("img=>img.naturalWidth>0")
        headline=page.get_by_role("heading",name="Make room for beautiful things.")
        expect(headline).to_be_visible()
        assert "Georgia" not in headline.evaluate("e=>getComputedStyle(e).fontFamily")
        assert headline.evaluate("e=>Number(getComputedStyle(e).fontWeight)")>=700
        assert page.locator(".hero-media").evaluate("e=>getComputedStyle(e).position")== "absolute"
        assert page.locator(".announce").evaluate("e=>getComputedStyle(e).backgroundColor")== "rgb(55, 29, 52)"
        cta=page.get_by_role("link",name="Explore the collection",exact=True)
        assert cta.bounding_box()["height"]>=44
        assert page.evaluate("document.documentElement.scrollWidth===innerWidth")
        expect(page.locator("#lab-visual, canvas")).to_have_count(0)
        if touch:
            nav=page.get_by_role("navigation",name="Quick shopping")
            box=cta.bounding_box()
            assert box["y"]+box["height"]<nav.bounding_box()["y"]
        page.screenshot(path=dest/f"forma-{w}.png")
        cta.tap() if touch else cta.click()
        expect(page.get_by_role("heading",name="Everyday favorites.")).to_be_visible()
        expect(page.locator("#products article")).to_have_count(16)
        page.get_by_label("Catalog edition").select_option("new")
        expect(page.locator("#products article")).to_have_count(8)
        product=page.get_by_role("button",name="View Alder Writing Desk")
        product.tap() if touch else product.click()
        modal=page.get_by_role("dialog",name="Alder Writing Desk")
        expect(modal).to_contain_text("Alder veneer")
        close=modal.get_by_role("button",name="Close dialog")
        if touch: assert close.bounding_box()["height"]>=44
        close.tap() if touch else close.click()
        expect(product).to_be_focused()
        assert not errors,errors
    print("Verified photo-led plum design, bold sans hierarchy, 44px controls, no 3D, 16-product catalog, focus restoration and true 320/390 touch.")
