"""Verify reader journeys using a standalone copy of the website and a real browser."""

import argparse
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import re
from pathlib import Path
import shutil
from tempfile import TemporaryDirectory
from threading import Thread
from urllib.parse import urlencode

from playwright.sync_api import expect, sync_playwright


SITE = Path(__file__).resolve().parents[1] / "site"
CHAPTERS = (
    "page-anatomy", "interface-design", "compare-product-details", "cover-states", "write-brief"
)
COURSE_TERMS = (
    ("为什么一点就跳了另一页", "detail-page", "#session-detail-trigger"),
    ("点一下在原地展开", "inline-expansion", "#session-inline"),
    ("怎么让人一眼看见报名按钮", "visual-hierarchy", "#compare"),
    ("页面右边跟着换", "master-detail", "#compare"),
    ("底部弹层", "bottom-sheet", "#open-ticket"),
)
CONTROL_TERMS = (
    ("文字提示", "tooltip", "#tooltip"),
    ("气泡卡片", "popover", "#popover"),
    ("下拉菜单", "dropdown", "#dropdown"),
    ("无障碍标注", "a11y-label", "#a11y-label"),
    ("标签页", "tabs", "#tabs"),
    ("分段控件", "segmented", "#segmented"),
    ("键盘顺序", "tab-order", "#tab-order"),
    ("步骤条", "stepper", "#stepper"),
    ("进度指示", "progress", "#progress"),
    ("角标", "badge", "#badge"),
)
LAYOUT_EXAMPLES = {
    "layout-board": (
        "hero-module", "stacked-bands", "full-bleed-canvas", "bento-grid", "horizontal-gallery",
        "page-title", "contrast-ratio", "flexbox", "position-types",
    ),
    "desk-layout": (
        "kanban-columns", "timeline-swimlanes", "transparent-nav", "right-rail",
        "expanding-tab", "icon-rail", "quick-actions", "z-index-layer",
    ),
    "list-loading": (
        "infinite-scroll", "virtual-list", "optimistic-update", "debounce-throttle",
        "lazy-load", "first-screen", "http-cache", "cors",
    ),
    "browser-basics": ("semantic-html", "event-bubbling", "storage", "jsbridge"),
}
MOBILE_EXAMPLES = {
    "mobile-footprint": (
        "safe-area", "viewport-meta", "rem-vw-adapt", "hairline", "dpr",
        "touch-target", "thumb-zone", "sticky-footer", "desktop-frame",
    ),
    "mobile-gestures": (
        "rubber-band", "click-penetration", "tap-highlight", "tab-bar", "action-sheet",
        "pull-to-refresh", "swipe-gesture", "long-press", "double-tap-zoom",
    ),
    "mobile-containers": (
        "webview", "status-bar", "immersive", "haptic", "orientation", "share-preview", "offline-state",
    ),
}
MOTION_EXAMPLES = {
    "motion-feedback": (
        "spring", "micro-interaction", "scale-feedback", "press-rebound", "elastic-toggle", "tap-ripple",
        "like-burst", "checkmark-draw", "synced-slider", "number-roll", "icon-morph",
    ),
    "motion-views": (
        "page-transition", "shared-element", "stagger", "scroll-reveal", "parallax", "shimmer",
        "skeleton-handoff", "card-flip-3d", "card-stack-swipe", "sheet-hold",
    ),
    "visual-style": (
        "type-scale", "font-weight", "elevation", "glassmorphism", "grain",
        "vignette", "accent-ratio", "radius-consistency", "surface-hierarchy",
    ),
}
MINI_PROGRAM_EXAMPLES = {
    "mini-program-routes": (
        "mp-subpackage", "mp-page-stack", "mp-lifecycle", "mp-custom-component", "mp-capsule",
    ),
    "mini-program-services": (
        "mp-share", "mp-login", "mp-code", "mp-subscribe-msg", "mp-cloud",
    ),
}


class QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def open_term(page, base, query, term_id):
    page.goto(base + "terms/index.html?" + urlencode({"q": query}))
    result = page.locator(f'#lookup-list [data-id="{term_id}"]')
    result.get_by_role("link", name="读词条").click()
    assert page.url.endswith("id=" + term_id), page.url


def check_term_routes(page, base):
    page.goto(base + "index.html")
    page.locator('.home-paths a[href="terms/index.html"]').click()
    page.locator("#lookup-q").fill("行内展开")
    page.locator("#lookup-q").press("Enter")
    expect(page.locator('#lookup-list [data-id="inline-expansion"]')).to_be_visible()
    for query, term_id, fragment in (*COURSE_TERMS, *CONTROL_TERMS):
        open_term(page, base, query, term_id)
        page.locator("#demo-host a").click()
        assert page.url.endswith(fragment), page.url
        expect(page.locator(fragment)).to_be_visible()
    open_term(page, base, "下边那条挡住按钮了", "safe-area")
    open_term(page, base, "鼠标放上去显示一行字", "tooltip")


def check_term_advice(page, base):
    page.goto(base + "index.html")
    query = page.locator('#home-search-form input[name="q"]')
    query.fill("从右边滑出来")
    query.press("Enter")
    page.locator('#lookup-list [data-id="drawer"]').get_by_role("link", name="读词条").click()
    advice = page.locator("#drawer-advice")
    expect(advice.get_by_role("heading", name="容易踩的坑")).to_be_visible()
    advice.get_by_role("link", name="试背景滚动").click()
    assert page.url.endswith("id=scroll-lock#demo"), page.url
    step = page.locator("#demo [data-step]")
    position = page.locator("#demo .tl-position")
    for _ in range(10):
        step.click()
    expect(position).to_contain_text(re.compile(r"背景已移动 [1-9][0-9]* 像素"))
    page.locator("#demo [data-reset]").click()
    page.locator("#demo [data-lock]").check()
    for _ in range(10):
        step.click()
    expect(position).to_contain_text("场次表已到底")
    expect(position).to_contain_text("背景已移动 0 像素")

    open_term(page, base, "下边那条挡住按钮了", "safe-area")
    advice = page.locator("#term-advice")
    expect(advice.get_by_role("heading", name="底部入口和系统手势区")).to_be_visible()
    advice.get_by_role("link", name="试底部留位").click()
    assert page.url.endswith("examples/mobile-footprint/index.html#sticky-footer"), page.url
    page.locator("#mobile-system-band").check()
    page.locator("#mobile-stick-action").check()
    page.locator("#mobile-inset-action").check()
    expect(page.locator("#mobile-footer-phone")).to_have_attribute("data-inset", "true")

    page.goto(base + "learn/page-anatomy/index.html#breadcrumb")
    advice = page.locator("#an-advice")
    expect(advice.get_by_role("heading", name="容易踩的坑")).to_be_visible()
    old_note = advice.locator("p").inner_text()
    page.locator("#an-jump").select_option("cta")
    expect(advice.locator("p")).not_to_have_text(old_note)
    expect(advice.locator("p")).to_contain_text("报名")
    page.goto(base + "learn/index.html#hero-section")
    expect(page.locator("#viewport-advice")).to_contain_text("两种窗口高度")


def check_home_search(page, base):
    page.goto(base + "index.html")
    query = page.locator('#home-search-form input[name="q"]')
    query.fill("shou")
    location_after_confirm = query.evaluate("""input => {
        input.dispatchEvent(new CompositionEvent('compositionstart', {bubbles: true}));
        input.dispatchEvent(new KeyboardEvent('keydown', {key: 'Enter', isComposing: true, bubbles: true}));
        input.dispatchEvent(new CompositionEvent('compositionend', {bubbles: true}));
        input.form.requestSubmit();
        return new Promise(resolve => requestAnimationFrame(() => resolve(location.href)));
    }""")
    assert location_after_confirm == base + "index.html", location_after_confirm
    query.fill("下边那条挡住按钮了")
    query.press("Enter")
    expect(page.locator('#lookup-list [data-id="safe-area"]')).to_be_visible()


def check_example_routes(page, base, examples):
    for example, terms in examples.items():
        for term in terms:
            page.goto(base + f"terms/entry/index.html?id={term}")
            page.locator("#demo-host a").click()
            assert page.url == base + f"examples/{example}/index.html#{term}", page.url
            expect(page.locator("#" + term)).to_be_visible()


def check_search_route(page, base, query, term, example):
    page.goto(base + "search/index.html?" + urlencode({"q": query}))
    result = page.locator(f'#lookup-list [data-id="{term}"]')
    result.get_by_role("link", name="动手试").click()
    assert page.url == base + f"examples/{example}/index.html#{term}", page.url
    expect(page.locator("#" + term)).to_be_visible()


def check_comparison(page):
    origin = page.url
    page.locator("#session-detail-trigger").click()
    assert page.url.endswith("/session-detail.html"), page.url
    expect(page.locator(".session-facts")).to_contain_text("山页书店二楼")
    page.go_back()
    assert page.url == origin, page.url
    inline = page.locator("#session-inline")
    inline.locator("summary").press("Enter")
    expect(inline.locator("dl")).to_be_visible()
    inline.locator("summary").press("Enter")
    expect(inline.locator("dl")).not_to_be_visible()
    trigger = page.locator("#session-drawer-trigger")
    trigger.click()
    expect(page.locator("#session-drawer")).to_be_visible()
    page.keyboard.press("Escape")
    expect(page.locator("#session-drawer")).not_to_be_visible()
    expect(trigger).to_be_focused()


def check_course(page, base):
    page.goto(base + "index.html")
    page.get_by_role("link", name="从零开始").click()
    page.get_by_role("link", name="开始第 1 课").click()
    for number, chapter in enumerate(CHAPTERS, 1):
        assert page.url.startswith(base + f"learn/{chapter}/index.html"), page.url
        expect(page.locator(".course-trail")).to_contain_text(f"第 {number} 课 / 共 5 课")
        expect(page.locator("#project-output")).to_be_visible()
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), page.url
        if chapter == "compare-product-details":
            check_comparison(page)
        if number < len(CHAPTERS):
            page.locator(".course-after > div a").last.click()

    page.locator("#brief-purpose").fill("我要让第一次进店的读者找到活动。")
    page.reload()
    expect(page.locator("#brief-purpose")).to_have_value("我要让第一次进店的读者找到活动。")
    page.locator("#brief-fill").click()
    page.get_by_role("button", name="生成可复制的需求").click()
    expect(page.locator("#brief-output")).to_have_value(re.compile("我要让.*查看场次.*怎样检查", re.S))
    with page.expect_download() as download:
        page.locator("#brief-download").click()
    assert "我要让第一次进店" in download.value.path().read_text(encoding="utf-8-sig")
    page.locator("#brief-clear").click()
    expect(page.locator("#brief-purpose")).to_have_value("我要让第一次进店的读者找到活动。")
    page.locator("#brief-confirm-clear").click()
    page.reload()
    expect(page.locator("#brief-purpose")).to_have_value("")
    page.locator('a[href="verify.html"]').click()
    expect(page.locator('#verify-checks input[type="checkbox"]')).to_have_count(6)
    with page.expect_popup() as popup:
        page.get_by_role("link", name="打开报名页成品（新标签）").click()
    sample = popup.value
    sample.get_by_role("link", name="报名参加").click()
    sample.locator("#booking-nickname").fill("小山")
    sample.locator("#booking-people").fill("0")
    sample.locator("#booking-submit").click()
    expect(sample.locator("#booking-people-error")).to_have_text("至少报名 1 人")
    expect(sample.locator("#booking-nickname")).to_have_value("小山")
    sample.locator("#booking-people").fill("2")
    sample.locator("#booking-submit").click()
    expect(sample.locator("#booking-status")).to_contain_text("报名成功")
    sample.close()


def check_course_language_practice(page, base):
    exercises = (
        ("describe-region", "我想点阅读安排看到详情再点一下收起来", "page-anatomy"),
        ("layout-width", "电脑两列手机一列怎么写需求", "interface-design"),
        ("choose-interruption", "取消报名要不要弹窗确认", "compare-product-details"),
        ("feedback-compare", "提交失败提示闪一下就找不到了", "cover-states"),
        ("feedback-motion", "提交成功提示要不要加动画", "write-brief"),
    )

    for anchor, query, chapter in exercises:
        page.goto(base + "search/index.html?" + urlencode({"q": query}))
        result = page.locator(f'#lookup-list [data-id="{anchor}"]')
        result.get_by_role("link", name="动手试").click()
        assert page.url == base + f"learn/{chapter}/index.html#{anchor}", page.url
        expect(page.locator(f"#{anchor}")).to_be_visible()
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), page.url

        if anchor == "describe-region":
            page.locator('#describe-region a[href="#card"]').click()
            expect(page.locator("#an-jump")).to_have_value("card")
            toggle = page.locator("#labels-toggle")
            toggle.press("Enter")
            expect(toggle).to_have_attribute("aria-pressed", "false")
            arrangement = page.locator("#card details")
            arrangement.locator("summary").press("Enter")
            expect(arrangement).to_have_js_property("open", True)
            expect(arrangement.locator("p")).to_be_visible()
            arrangement.locator("summary").press("Enter")
            expect(arrangement).to_have_js_property("open", False)

        if anchor == "layout-width":
            first, second = page.locator(".session-layout-list > li").all()
            assert first.bounding_box()["x"] < second.bounding_box()["x"]
            first.locator("summary").press("Enter")
            page.locator('input[name="session-layout-width"][value="wide"]').press("ArrowRight")
            assert first.bounding_box()["x"] == second.bounding_box()["x"]
            assert first.bounding_box()["y"] < second.bounding_box()["y"]
            expect(first.locator("details > p")).to_be_visible()

        if anchor == "choose-interruption":
            page.locator('input[name="session-week"][value="current"]').press("ArrowRight")
            expect(page.locator("#session-week-status")).to_have_text("正在查看下周场次")
            reservation = page.locator("#session-reservation-status")
            expect(reservation).to_contain_text("已留位")
            cancel_booking = page.locator("#session-release-trigger")
            cancel_booking.press("Enter")
            expect(page.locator("#session-release-dialog:modal")).to_be_visible()
            keep = page.locator("#session-keep")
            expect(keep).to_be_focused()
            keep.press("Escape")
            expect(cancel_booking).to_be_focused()
            expect(reservation).to_contain_text("已留位")
            cancel_booking.press("Enter")
            page.locator("#session-release-confirm").press("Enter")
            expect(reservation).to_contain_text("已释放")
            page.locator("#session-release-reset").press("Enter")
            expect(reservation).to_contain_text("已留位")

        if anchor == "feedback-compare":
            submit = page.locator("#feedback-submit")
            submit.press("Enter")
            toast = page.locator("#feedback-toast")
            expect(toast).to_be_visible()
            expect(toast).not_to_be_visible()
            page.locator("#feedback-mode-toast").press("ArrowRight")
            submit.press("Enter")
            number = page.locator("#feedback-count")
            expect(number).to_be_focused()
            expect(page.locator("#feedback-count-error")).to_contain_text("至少报名 1 人")
            expect(page.locator("#feedback-name")).to_have_value("小山")
            number.fill("2")
            submit.press("Enter")
            expect(page.locator("#feedback-success")).to_contain_text("周六 10:30 · 2 人")

    page.emulate_media(reduced_motion="no-preference")
    show_result = page.locator("#brief-motion-show")
    result = page.locator("#brief-motion-result")
    show_result.press("Enter")
    expect(result).to_contain_text("周六 10:30 · 山页书店二楼 · 2 人")
    page.locator('input[name="brief-motion"][value="still"]').press("ArrowRight")
    animations = result.evaluate(
        """node => {
            document.getElementById('brief-motion-show').click();
            return node.getAnimations().length;
        }"""
    )
    assert animations == 1
    expect(page.locator("#brief-motion-mode")).to_contain_text("短过渡")
    page.emulate_media(reduced_motion="reduce")
    show_result.press("Enter")
    assert result.evaluate("node => node.getAnimations().length") == 0
    expect(page.locator("#brief-motion-mode")).to_contain_text("减少动态效果")
    expect(result).to_contain_text("周六 10:30 · 山页书店二楼 · 2 人")


def check_controls(page, base):
    page.goto(base + "index.html")
    page.locator('.home-paths a[href="examples/index.html"]').click()
    page.locator('a[href="book-tools/index.html"]').click()
    star = page.locator("#book-tools-save")
    star.focus()
    expect(page.locator("#book-tools-tip")).to_be_visible()
    page.keyboard.press("Escape")
    expect(page.locator("#book-tools-tip")).not_to_be_visible()
    expect(star).to_be_focused()
    star.press("Enter")
    expect(star).to_have_attribute("aria-pressed", "true")
    expect(page.locator("#book-tools-saved-state")).to_have_text("已收藏")
    rules = page.locator("#book-tools-rules")
    rules.press("Enter")
    expect(page.locator("#book-tools-loan")).to_be_visible()
    page.keyboard.press("Escape")
    expect(rules).to_have_attribute("aria-expanded", "false")
    books = page.locator("#book-tools-list > li")
    first = books.first.inner_text()
    page.locator("#book-tools-sort").select_option("earliest")
    assert books.first.inner_text() != first

    page.goto(base + "examples/book-views/index.html")
    page.locator("#book-tab-intro").press("ArrowRight")
    contents = page.locator("#book-tab-contents")
    expect(contents).to_be_focused()
    contents.press("Enter")
    expect(page.locator("#book-panel-contents")).to_be_visible()
    page.locator('#book-view-times input[value="afternoon"]').check()
    expect(page.locator("#book-time-status")).to_contain_text("共 2 场")
    expect(page.locator("#book-panel-contents")).to_be_visible()
    page.locator("#book-focus-start").click()
    expect(page.locator("#book-seat-name")).to_be_focused()
    page.keyboard.press("Tab")
    expect(page.locator("#book-seat-place")).to_be_focused()
    page.keyboard.press("Tab")
    expect(page.locator("#book-seat-submit")).to_be_focused()

    page.goto(base + "examples/booking-steps/index.html")
    progress = page.locator("#booking-progress")
    next_step = page.locator("#booking-next")
    next_step.click()
    expect(progress).to_have_attribute("value", "0")
    page.locator('[name="booking-session"]').last.check()
    next_step.click()
    expect(progress).to_have_attribute("value", "1")
    party = page.locator("#booking-party")
    party.fill("0")
    next_step.click()
    expect(progress).to_have_attribute("value", "1")
    party.fill("3")
    next_step.click()
    expect(page.locator("#booking-review-session")).to_contain_text("河流来信")
    expect(progress).to_have_attribute("value", "2")
    page.locator("#booking-previous").click()
    expect(party).to_have_value("3")
    next_step.click()
    next_step.click()
    expect(progress).to_have_attribute("value", "3")
    expect(page.locator("#booking-finished-summary")).to_contain_text("3 人")
    page.locator("#pickup-one").click()
    page.locator("#pickup-one").click()
    expect(page.locator("#pickup-count")).not_to_be_visible()
    expect(page.get_by_role("link", name="待取书")).to_be_visible()


def check_browser_basics(page, base):
    page.goto(base + "examples/browser-basics/index.html")
    page.locator('#basics-tags input[value="semantic"]').check()
    expect(page.locator("#basics-semantic nav")).to_be_visible()
    expect(page.locator("#basics-tag-output")).to_contain_text("nav → h3 → p")
    star = page.locator("#basics-star")
    star.press("Enter")
    expect(page.locator("#basics-event-log")).to_contain_text("外层书卡收到同一次点击")
    page.locator("#basics-stop-bubble").check()
    star.press("Enter")
    expect(page.locator("#basics-event-log")).not_to_contain_text("外层书卡")
    preference = page.locator("#basics-pref")
    preference.select_option("城市走读")
    page.locator("#basics-store").click()
    page.locator("#basics-reopen").click()
    expect(preference).to_have_value("城市走读")
    page.locator("#basics-forget").click()
    expect(preference).to_have_value("")
    page.locator("#basics-send").click()
    expect(page.locator("#basics-bridge-log")).to_contain_text("SAMPLE-014")
    page.locator('#basics-host-area input[value="browser"]').check()
    page.locator("#basics-send").click()
    expect(page.locator("#basics-bridge-log")).to_contain_text("手动输入借阅码")


def check_layout_examples(page, base):
    page.goto(base + "examples/layout-board/index.html#bento-grid")
    expect(page.locator("#layout-preview")).to_have_attribute("data-layout", "bento-grid")
    page.locator('#layout-patterns input[value="full-bleed-canvas"]').check()
    expect(page.locator("#layout-preview")).to_have_attribute("data-layout", "full-bleed-canvas")
    page.locator("#gallery-next").click()
    page.wait_for_function("document.getElementById('layout-gallery').scrollLeft > 0")
    page.locator('#title-options input[value="specific"]').check()
    expect(page.locator("#page-title-preview")).to_have_text("《林间手记》共读会")
    score = page.locator("#layout-contrast-score")
    expect(score).to_contain_text("7.35:1")
    page.locator('#contrast-options input[value="#a9b6aa"]').check()
    expect(score).to_contain_text("2.04:1")
    page.locator('#flex-options input[value="narrow"]').check()
    expect(page.locator("#layout-flex-row")).to_have_attribute("data-width", "narrow")
    page.locator('#position-options input[value="fixed"]').check()
    expect(page.frame_locator("#layout-position-frame").locator(".marker")).to_have_css("position", "fixed")

    page.goto(base + "examples/desk-layout/index.html")
    page.locator("#desk-finish").click()
    expect(page.locator('[data-status="done"]')).to_contain_text("校对书单")
    page.locator('input[name="desk-task-view"][value="timeline"]').check()
    expect(page.locator("#desk-timeline")).to_contain_text("校对书单")
    page.locator('input[name="desk-nav-mode"][value="quick-actions"]').check()
    page.locator('#desk-workspace [data-panel="books"]').click()
    page.locator("#desk-add-draft").click()
    expect(page.locator("#desk-action-status")).to_contain_text("「书单」")
    page.locator("#desk-cover-scroll").click()
    expect(page.locator("#desk-cover-state")).to_have_text("顶栏换成实底。")
    page.locator('input[name="desk-layer"][value="detail"]').check()
    expect(page.locator("#desk-stack")).to_have_attribute("data-layer", "detail")

    page.goto(base + "examples/list-loading/index.html")
    page.locator("#infinite-next").click()
    expect(page.locator("#infinite-books > li")).to_have_count(10)
    page.locator("#infinite-next").click()
    expect(page.locator("#infinite-books > li")).to_have_count(15)
    page.locator("#virtual-end").click()
    rows = page.locator("#virtual-books > li")
    expect(rows.last).to_contain_text("1000")
    assert rows.count() < 20
    page.locator("#optimistic-fail").check()
    save = page.locator("#optimistic-save")
    save.click()
    expect(save).to_have_attribute("aria-pressed", "true")
    expect(save).to_have_attribute("aria-pressed", "false")
    page.locator("#timing-burst").click()
    expect(page.locator("#timing-raw")).to_have_text("7 次")
    expect(page.locator("#timing-debounce")).to_have_text("1 次")
    page.locator("#lazy-next").click()
    expect(page.locator("#lazy-status")).to_contain_text("4 / 8")
    page.locator("#first-mode").select_option("together")
    page.locator("#first-run").click()
    expect(page.locator("#first-preview")).to_have_attribute("data-stage", "3")
    page.locator("#cache-read").click()
    expect(page.locator("#cache-route")).to_contain_text("200")
    page.locator("#cache-expire").click()
    page.locator("#cache-read").click()
    expect(page.locator("#cache-route")).to_contain_text("304")
    expect(page.locator("#cors-status")).to_contain_text("浏览器拦截读取")
    page.locator("#cors-policy").select_option("allow")
    expect(page.locator("#cors-status")).to_contain_text("网页可以读取书单")


def check_mobile_containers(page, base):
    page.goto(base + "examples/mobile-containers/index.html")
    preview = page.locator("#mobile-preview")
    page.locator("#mobile-host-app").click()
    expect(preview).to_have_attribute("data-host", "app")
    page.locator("#mobile-hide-page-back").click()
    expect(page.locator("#mobile-page-back")).not_to_be_visible()
    page.locator("#mobile-screen-immersive").click()
    expect(preview).to_have_attribute("data-screen", "immersive")
    expect(page.locator("#mobile-system-bar")).not_to_be_visible()
    page.locator("#mobile-screen-normal").click()
    expect(page.locator("#mobile-system-bar")).to_be_visible()
    page.locator("#haptic-enable").uncheck()
    page.locator("#haptic-tap").press("Enter")
    expect(page.locator("#haptic-tap")).to_have_attribute("aria-pressed", "true")
    session = page.locator("#orientation-session")
    session.select_option("sunday")
    page.locator("#orientation-landscape").check()
    expect(page.locator("#orientation-window")).to_have_attribute("data-orientation", "landscape")
    expect(session).to_have_value("sunday")
    page.locator("#orientation-portrait").check()
    expect(session).to_have_value("sunday")
    page.locator("#share-complete").check()
    expect(page.locator("#share-card-title")).to_be_visible()
    page.locator("#share-basic").check()
    expect(page.locator("#share-card-title")).not_to_be_visible()
    page.locator("#offline-save").click()
    page.locator("#offline-disconnect").check()
    page.locator("#offline-submit").click()
    expect(page.locator("#offline-info")).to_contain_text("林间手记")
    expect(page.locator("#offline-result")).to_contain_text("未提交")
    page.locator("#offline-disconnect").uncheck()
    page.locator("#offline-submit").click()
    expect(page.locator("#offline-result")).to_contain_text("模拟报名成功")


def check_mobile_examples(page, base):
    page.goto(base + "index.html")
    page.locator('.home-paths a[href="examples/index.html"]').click()
    page.locator('a[href="mobile-footprint/index.html"]').click()
    page.locator('input[name="viewport-model"][value="legacy"]').check()
    expect(page.locator("#mobile-sizing-readout")).to_contain_text("980")
    page.locator('input[name="viewport-model"][value="fit"]').check()
    page.locator('input[name="density"][value="3"]').check()
    page.locator('input[name="hairline-mode"][value="thin"]').check()
    expect(page.locator("#mobile-density-readout")).to_contain_text("深色占 1 行")
    assert page.locator("#mobile-ruler-line").bounding_box()["height"] < 0.5
    button = page.locator("#mobile-add-guest")
    small_width = button.bounding_box()["width"]
    page.locator('input[name="hotspot"][value="large"]').check()
    assert button.bounding_box()["width"] > small_width
    button.press("Space")
    expect(page.locator("#mobile-guest-count")).to_contain_text("2 人")
    page.locator("#mobile-stick-action").check()
    page.locator("#mobile-system-band").check()
    page.locator("#mobile-inset-action").check()
    expect(page.locator("#mobile-footer-phone")).to_have_attribute("data-inset", "true")
    page.locator("#mobile-try-signup").click()
    expect(page.locator("#mobile-signup-confirmation")).not_to_be_empty()

    page.goto(base + "examples/mobile-gestures/index.html")
    page.locator('[data-mg-tab="events"]').press("Enter")
    expect(page.locator('[data-mg-tab="events"]')).to_have_attribute("aria-pressed", "true")
    page.locator("#mg-close-poster").click()
    expect(page.locator("#mg-close-status")).to_contain_text("0 次")
    page.locator("#mg-reopen-poster").click()
    page.locator('input[name="mg-close-mode"][value="simulate"]').check()
    page.locator("#mg-close-poster").click()
    expect(page.locator("#mg-close-status")).to_contain_text("1 次")
    page.locator("#mg-bounce").press("Enter")
    expect(page.locator("#mg-new-ticket")).not_to_be_visible()
    page.locator("#mg-refresh").press("Enter")
    expect(page.locator("#mg-new-ticket")).to_be_visible()
    page.locator("#mg-next").click()
    expect(page.locator("#mg-ticket-name")).to_have_text("午后诗会")
    more = page.locator("#mg-more")
    more.press("Enter")
    expect(page.locator("#mg-sheet")).to_be_visible()
    page.keyboard.press("Escape")
    expect(more).to_be_focused()
    page.locator("#mg-map-view").dblclick()
    expect(page.locator("#mg-zoom-status")).to_contain_text("放大")
    page.locator("#mg-zoom").click()
    expect(page.locator("#mg-zoom-status")).to_contain_text("整张图")
    page.locator("#mg-reset").click()
    expect(page.locator("#mg-new-ticket")).not_to_be_visible()


def check_motion_feedback(page, base):
    page.goto(base + "examples/motion-feedback/index.html")
    page.locator('input[name="mf-press-mode"][value="spring"]').check()
    expect(page.locator("#mf-press-stage")).to_have_attribute("data-effect", "spring")
    page.locator("#mf-press").press("Enter")
    expect(page.locator("#mf-press-status")).not_to_have_text("等待试按。")
    page.locator('input[name="mf-save-mode"][value="checkmark-draw"]').check()
    save = page.locator("#mf-save")
    save.press("Enter")
    expect(save).to_have_attribute("aria-pressed", "true")
    expect(page.locator("#mf-save-status")).to_have_text("已收藏")
    save.press("Enter")
    expect(save).to_have_attribute("aria-pressed", "false")
    page.locator("#mf-toggle").press("Space")
    expect(page.locator("#mf-toggle")).to_have_attribute("aria-checked", "true")
    page.locator("#mf-morph").press("Enter")
    expect(page.locator("#mf-morph")).to_have_attribute("aria-expanded", "true")
    guests = page.locator("#mf-range")
    guests.press("End")
    expect(guests).to_have_attribute("aria-valuetext", "6 人")
    page.locator("#mf-submit").click()
    expect(page.locator("#mf-count-status")).to_contain_text("25 人")
    page.locator("#mf-reset-count").click()
    expect(page.locator("#mf-count-status")).to_contain_text("19 人")


def check_motion_views(page, base):
    page.goto(base + "examples/motion-views/index.html")
    page.locator("#transition-mode-shared").check()
    page.locator("#motion-book-toggle").press("Enter")
    expect(page.locator("#motion-book-frame")).to_have_attribute("data-view", "detail")
    expect(page.locator("#motion-book-detail")).to_be_visible()
    page.locator("#motion-book-toggle").press("Enter")
    expect(page.locator("#motion-book-frame")).to_have_attribute("data-view", "list")
    page.locator("#motion-scroll-next").click()
    expect(page.locator("#motion-scroll-reveal")).to_have_attribute("data-revealed", "true")
    page.locator("#motion-wait-start").click()
    stage = page.locator("#motion-wait-stage")
    expect(stage).to_have_attribute("data-state", "loading")
    expect(stage).to_have_attribute("data-state", "ready")
    page.locator("#motion-flip").press("Enter")
    expect(page.locator("#motion-flip-card")).to_have_attribute("data-face", "back")
    page.locator("#motion-stack-next").click()
    expect(page.locator("#motion-stack-status")).to_contain_text("第 2")
    page.locator("#motion-sheet-peek").press("Enter")
    expect(page.locator("#motion-sheet")).to_have_attribute("data-stop", "peek")
    page.locator("#motion-sheet-close").press("Enter")
    expect(page.locator("#motion-sheet")).to_have_attribute("data-stop", "closed")


def check_visual_style(page, base):
    page.goto(base + "examples/visual-style/index.html")
    page.locator('input[name="style-scale"][value="hierarchy"]').check()
    page.locator('input[name="style-weight"][value="bold"]').check()
    type_sample = page.locator("#style-type-sample")
    expect(type_sample).to_have_attribute("data-scale", "hierarchy")
    expect(type_sample).to_have_attribute("data-weight", "bold")
    page.locator('input[name="style-shadow"][value="soft"]').check()
    page.locator('input[name="style-surface"][value="layered"]').check()
    surface = page.locator("#style-surface-sample")
    expect(surface).to_have_attribute("data-shadow", "soft")
    expect(surface).to_have_attribute("data-surface", "layered")
    page.locator("#style-glass-toggle").check()
    expect(page.locator("#style-glass-sample")).to_have_attribute("data-blur", "true")
    page.locator("#style-grain-toggle").check()
    page.locator("#style-vignette-toggle").check()
    cover = page.locator("#style-cover-sample")
    expect(cover).to_have_attribute("data-grain", "true")
    expect(cover).to_have_attribute("data-vignette", "true")
    page.locator('input[name="style-accent"][value="3"]').check()
    page.locator('input[name="style-radius"][value="coherent"]').check()
    accent = page.locator("#style-accent-sample")
    expect(accent).to_have_attribute("data-accent", "3")
    expect(accent).to_have_attribute("data-radius", "coherent")


def check_mini_program_routes(page, base):
    page.goto(base + "index.html")
    page.locator('.home-paths a[href="examples/index.html"]').click()
    page.locator('a[href="mini-program-routes/index.html"]').click()
    filter_select = page.locator("#mini-route-filter")
    filter_select.select_option("saturday")
    package = page.locator("#mini-package-state")
    expect(package).to_have_attribute("data-state", "cold")
    activity = page.locator("#mini-route-woods")
    activity.press("Enter")
    expect(package).to_have_attribute("data-state", "loading")
    expect(package).to_have_attribute("data-state", "ready")
    panel = page.locator("#mini-route-panel")
    expect(panel).to_have_attribute("data-page", "detail")
    page.locator("#mini-route-book").press("Enter")
    expect(panel).to_have_attribute("data-page", "booking")
    expect(page.locator("#mini-route-stack li")).to_have_count(3)
    page.locator("#mini-route-party").select_option("2")
    page.locator("#mini-route-submit").click()
    expect(page.locator("#mini-route-feedback")).to_contain_text("已确认 2 人")
    back = page.locator("#mini-route-back")
    back.press("Enter")
    expect(panel).to_have_attribute("data-page", "detail")
    back.press("Enter")
    expect(filter_select).to_have_value("saturday")
    expect(activity).to_be_focused()
    expect(page.locator("#mini-route-log li").last).to_contain_text("onShow")
    activity.press("Enter")
    expect(page.locator("#mini-package-count")).to_contain_text("加载 1 次")
    expect(page.locator("#mini-package-count")).to_contain_text("复用")
    first_card = page.locator("#mini-component-samples > *").first
    expect(first_card).to_contain_text("林间手记")
    page.locator("#mini-component-swap").click()
    expect(first_card).to_contain_text("河流来信")
    capsule = page.locator("#mini-capsule-frame")
    page.locator("#mini-capsule-reserve").uncheck()
    expect(capsule).to_have_attribute("data-reserve", "false")
    page.locator("#mini-capsule-wide").check()
    expect(capsule).to_have_attribute("data-width", "wide")


def check_mini_program_services(page, base):
    page.goto(base + "examples/mini-program-services/index.html")
    page.locator("#mps-share-select").select_option("pine")
    page.locator("#mps-open-share").press("Enter")
    expect(page.locator("#mps-active-title")).to_contain_text("松林店")
    expect(page.locator("#mps-entry-source")).to_contain_text("分享卡")
    page.locator('[data-mps-code="riverside"]').click()
    expect(page.locator("#mps-active-title")).to_contain_text("河畔店")
    account = page.locator("#mps-open-account")
    account.click()
    page.locator("#mps-cancel-login").click()
    expect(account).to_be_focused()
    expect(page.locator("#mps-login-status")).to_contain_text("仍可浏览原场次")
    account.press("Enter")
    page.locator("#mps-sign-in").press("Enter")
    expect(page.locator("#mps-my-record")).to_be_focused()
    race = page.locator("#mps-race")
    race.click()
    remaining = page.locator("#mps-cloud-capacity")
    expect(remaining).to_have_text("共享余位 0 席")
    expect(page.locator("#mps-result-a")).to_contain_text("报名成功")
    expect(page.locator("#mps-result-b")).to_contain_text("报名未成功")
    page.locator("#mps-sub-decline").click()
    expect(page.locator("#mps-sub-status")).to_contain_text("原有报名仍可查看")
    page.locator("#mps-view-booking").click()
    expect(page.locator("#mps-sub-record")).to_contain_text("报名已确认")
    page.locator("#mps-sub-allow").click()
    expect(page.locator("#mps-sub-status")).to_contain_text("已允许")
    page.locator("#mps-reset").click()
    expect(remaining).to_have_text("共享余位 1 席")
    page.locator("#mps-order").select_option("b")
    race.click()
    expect(page.locator("#mps-result-a")).to_contain_text("报名未成功")
    expect(page.locator("#mps-result-b")).to_contain_text("报名成功")


def check_enlarged_text(browser, base):
    page = browser.new_page(viewport={"width": 320, "height": 850}, reduced_motion="reduce")
    try:
        page.goto(base + "examples/visual-style/index.html")
        default_size = page.evaluate("parseFloat(getComputedStyle(document.documentElement).fontSize)")
        page.add_style_tag(content=":root { font-size: 200% }")
        assert page.evaluate("parseFloat(getComputedStyle(document.documentElement).fontSize)") == default_size * 2
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), page.url
        menu = page.locator(".shell-menu")
        menu.press("Enter")
        expect(page.locator("#site-navigation").get_by_role("link", name="课程路线")).to_be_focused()
        page.keyboard.press("Escape")
        expect(menu).to_be_focused()
        page.goto(base + "learn/write-brief/index.html#feedback-motion")
        page.add_style_tag(content=":root { font-size: 200% }")
        page.locator("#brief-motion-show").press("Enter")
        expect(page.locator("#brief-motion-result")).to_be_visible()
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), page.url
        print(f"{base.split(':', 1)[0]} at 320px: 200% text, menu focus and feedback passed.")
    finally:
        page.close()


def check_project_topic_routes(page, base):
    topics = (
        ("interface-cases", "我想做个能选规格结账的页面", "#commerce"),
        ("workbench-spec", "我想给自己做一个记账工作台", "#workbench-editor"),
        ("video-storyboard", "我想给产品做一条短视频", "#beats"),
    )
    for slug, query, section in topics:
        path = slug + "/index.html"
        page.goto(base + "index.html")
        page.get_by_role("link", name=re.compile("按项目选专题")).click()
        expect(page.locator("#extra-topics")).to_be_visible()
        page.locator(f'.learning-topics a[href="{path}"]').click()
        assert page.url == base + "learn/" + path, page.url
        expect(page.locator(section)).to_be_visible()
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), page.url
        page.goto(base + "search/index.html?" + urlencode({"q": query}))
        result = page.locator(f'#lookup-list [data-id="{slug}"]')
        result.get_by_role("link", name="读专题").click()
        assert page.url == base + "learn/" + path, page.url
        expect(page.locator(section)).to_be_visible()

    page.goto(base + "examples/index.html")
    gallery = page.locator(".res-catalog")
    for slug, _, _ in topics:
        expect(gallery.locator(f'a[href="../learn/{slug}/index.html"]')).to_be_visible()


def check_interface_cases(page, base):
    page.goto(base + "learn/interface-cases/index.html")
    light = page.locator("#case-brand-light")
    light.press("Enter")
    expect(light).to_have_attribute("aria-pressed", "true")
    expect(page.locator("#case-brand-status")).to_contain_text("书页和桌面中间变亮")
    filter_select = page.locator("#case-product-filter")
    filter_select.select_option("wall")
    expect(page.locator("#case-products button")).to_have_count(1)
    page.locator("#case-products button").press("Enter")
    variant = page.locator("#case-variant")
    expect(variant).to_be_focused()
    variant.select_option("dew-1")
    add = page.locator("#case-add")
    expect(add).to_be_disabled()
    filter_select.select_option("desk")
    page.locator("#case-products button").click()
    variant.select_option("twig-1")
    add.click()
    add.click()
    expect(add).to_be_disabled()
    page.locator("#case-checkout").click()
    page.locator('input[name="case-delivery"][value="courier"]').check()
    expect(page.locator("#case-total")).to_have_text("¥450")
    page.locator("#case-confirm").click()
    expect(page.locator("#case-commerce-status")).to_contain_text("共 2 盏")
    expect(page.locator("#case-commerce-status")).to_contain_text("¥450")

    page.locator("#case-chart-kind").select_option("trend")
    expect(page.locator("#case-chart-trend")).to_be_visible()
    expect(page.locator("#case-chart-compare")).not_to_be_visible()
    expect(page.locator("#case-chart-status")).to_contain_text("13")
    start = page.locator("#case-ai-start")
    start.click()
    expect(page.locator("#case-ai-review")).to_be_visible()
    page.locator("#case-ai-stop").click()
    expect(page.locator("#case-ai-status")).to_have_text("已停止")
    page.locator("#case-ai-reset").click()
    start.press("Enter")
    approval = page.locator("#case-ai-approve")
    expect(approval).to_be_focused()
    approval.press("Enter")
    expect(page.locator("#case-ai-result")).to_be_visible()
    expect(page.locator("#case-ai-status")).to_have_text("已完成")
    expect(page.locator("#case-ai-reset")).to_be_focused()
    expect(page.locator("#case-sources details")).to_have_count(5)
    expect(page.locator("#case-sources li > a")).to_have_count(30)


def check_workbench_spec(page, base):
    page.goto(base + "learn/workbench-spec/index.html")
    scenarios = page.locator("#wb-scenario")
    expect(page.locator("#wb-structure option")).to_have_count(11)
    expect(scenarios.locator("option")).to_have_count(16)
    topic = page.locator("#wb-first-screen")
    topic.fill("今天还有三张工单待派。")
    page.locator("#wb-domain-personal").check()
    expect(scenarios.locator("option")).to_have_count(12)
    page.locator("#wb-domain-system").check()
    expect(scenarios.locator("option")).to_have_count(16)
    expect(topic).to_have_value("今天还有三张工单待派。")
    writer = page.locator("#wb-writer")
    writer.fill("")
    page.locator("#wb-fill").click()
    expect(writer).not_to_have_value("")
    expect(topic).to_have_value("今天还有三张工单待派。")
    page.locator("#wb-generate").click()
    result = page.locator("#wb-result")
    expect(result).to_have_value(re.compile(r"今天还有三张工单待派。.*怎样动手检查", re.S))
    with page.expect_download() as download:
        page.locator("#wb-download").click()
    assert download.value.path().read_text(encoding="utf-8-sig") == result.input_value()


def check_video_storyboard(page, base):
    page.goto(base + "learn/video-storyboard/index.html")
    preview = page.locator("#video-preview")
    time_slider = page.locator("#video-time")
    page.locator('button[data-video-time="1800"]').press("Enter")
    expect(time_slider).to_have_value("1800")
    for engine in ("capsule", "data", "particles", "cube"):
        page.locator(f'input[name="video-engine"][value="{engine}"]').check()
        expect(preview).to_have_attribute("data-engine", engine)
        expect(time_slider).to_have_value("1800")
    page.locator('input[name="video-engine"][value="particles"]').check()
    time_slider.fill("2500")
    expect(page.locator("#video-beat-state")).to_contain_text("就位")
    angles = page.locator(".video-album-card").evaluate_all(
        "(cards) => cards.map(card => parseFloat(card.style.getPropertyValue('--album-angle')))"
    )
    assert angles == [0] * 6, angles
    mask_link = page.locator('a[data-video-jump="capsule"]')
    page.locator('details:has(a[data-video-jump="capsule"]) summary').press("Enter")
    mask_link.press("Enter")
    expect(page.locator("#video-viewer")).to_be_focused()
    expect(preview).to_have_attribute("data-engine", "capsule")
    page.locator('input[name="video-engine"][value="cube"]').check()
    time_slider.press("End")
    expect(time_slider).to_have_value("6000")
    expect(page.locator("#video-time-output")).to_contain_text("6.0")
    expect(page.locator("#techniques details.video-tech-card")).to_have_count(32)
    playback = page.locator("#video-play")
    expect(playback).not_to_be_visible()
    page.emulate_media(reduced_motion="no-preference")
    expect(playback).to_be_visible()
    time_slider.press("Home")
    expect(time_slider).to_have_value("0")
    playback.press("Enter")
    expect(playback).to_have_text("暂停播放")
    page.wait_for_function("document.getElementById('video-time').valueAsNumber >= 200")
    playback.press("Enter")
    expect(playback).to_have_text("继续播放")
    paused_time = time_slider.input_value()
    page.evaluate("() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))")
    expect(time_slider).to_have_value(paused_time)


def check_vertical_video(page, base):
    def overlaps(first, second):
        a, b = first.bounding_box(), second.bounding_box()
        return (
            max(a["x"], b["x"]) < min(a["x"] + a["width"], b["x"] + b["width"])
            and max(a["y"], b["y"]) < min(a["y"] + a["height"], b["y"] + b["height"])
        )

    path = "learn/vertical-video/index.html"
    page.goto(base + "index.html")
    page.get_by_role("link", name=re.compile("按项目选专题")).click()
    page.get_by_role("link", name=re.compile("检查竖屏字幕")).click()
    assert page.url == base + path, page.url
    expect(page.locator("#vertical-lab")).to_be_visible()

    query = urlencode({"q": "竖屏字幕被点赞按钮挡住了"})
    page.goto(base + "search/index.html?" + query)
    result = page.locator('#lookup-list [data-id="vertical-video"]')
    result.get_by_role("link", name="读专题").click()
    assert page.url == base + path, page.url
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), page.url

    preview = page.locator("#vertical-preview")
    caption = page.locator("#vertical-caption")
    action = page.locator("#vertical-cta")
    bottom_bar = page.locator(".vertical-platform-bottom")
    right_rail = page.locator(".vertical-platform-rail")
    platform_switch = page.locator("#vertical-platform")
    platform_layer = page.locator("#vertical-platform-layer")
    guide_layer = page.locator("#vertical-guide-layer")
    observation = page.locator("#vertical-observation")
    expect(platform_layer).to_be_visible()
    expect(observation).to_contain_text("挡住")
    expect(caption).to_contain_text("为什么会变色")
    assert overlaps(caption, bottom_bar)
    platform_switch.press("Space")
    expect(platform_layer).not_to_be_visible()
    platform_switch.press("Space")
    page.locator("#vertical-guide").press("Space")
    expect(guide_layer).to_be_visible()
    page.locator('input[name="vertical-placement"][value="edge"]').press("ArrowRight")
    expect(preview).to_have_attribute("data-placement", "safe")
    expect(caption).to_contain_text("为什么会变色")
    assert not overlaps(caption, bottom_bar)

    page.locator('button[data-vertical-beat="detail"]').press("Enter")
    expect(caption).to_contain_text("光泽就变了")
    page.locator('button[data-vertical-beat="close"]').press("Enter")
    expect(action).to_be_visible()
    expect(page.locator("#vertical-transcript")).to_contain_text("02 月白")
    expect(preview).to_have_attribute("data-placement", "safe")
    assert not overlaps(action, right_rail)
    page.locator('input[name="vertical-placement"][value="edge"]').check()
    expect(observation).to_contain_text("挡住")
    assert overlaps(action, right_rail)


def check(browser, base, width):
    context = browser.new_context(viewport={"width": width, "height": 850}, reduced_motion="reduce")
    try:
        page = context.new_page()
        page.set_default_timeout(5000)
        failures = []
        page.on("pageerror", lambda error: failures.append(str(error)))
        page.on("response", lambda response: failures.append(response.url) if response.status >= 400 else None)
        check_home_search(page, base)
        check_term_routes(page, base)
        check_term_advice(page, base)
        check_course(page, base)
        check_course_language_practice(page, base)
        check_controls(page, base)
        check_example_routes(page, base, LAYOUT_EXAMPLES)
        check_layout_examples(page, base)
        check_browser_basics(page, base)
        check_example_routes(page, base, MOBILE_EXAMPLES)
        check_search_route(page, base, "下边那条挡住按钮了", "safe-area", "mobile-footprint")
        check_search_route(page, base, "按久一点弹出", "long-press", "mobile-gestures")
        check_search_route(page, base, "地铁里打不开", "offline-state", "mobile-containers")
        check_mobile_examples(page, base)
        check_mobile_containers(page, base)
        check_example_routes(page, base, MOTION_EXAMPLES)
        check_search_route(page, base, "点了要飞出小点", "like-burst", "motion-feedback")
        check_search_route(page, base, "图片飞过去", "shared-element", "motion-views")
        check_search_route(page, base, "四周暗一点", "vignette", "visual-style")
        check_motion_feedback(page, base)
        check_motion_views(page, base)
        check_visual_style(page, base)
        check_example_routes(page, base, MINI_PROGRAM_EXAMPLES)
        check_search_route(page, base, "返回要点好多次", "mp-page-stack", "mini-program-routes")
        check_search_route(page, base, "扫码进指定页面", "mp-code", "mini-program-services")
        check_mini_program_routes(page, base)
        check_mini_program_services(page, base)
        check_project_topic_routes(page, base)
        check_interface_cases(page, base)
        check_workbench_spec(page, base)
        check_video_storyboard(page, base)
        check_vertical_video(page, base)
        assert not failures, failures
        print(f"{base.split(':', 1)[0]} at {width}px: course, search, booking and example journeys passed.")
    finally:
        context.close()


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--channel", help="Installed Chromium channel, for example msedge.")
    args = parser.parse_args()
    with TemporaryDirectory() as directory, sync_playwright() as playwright:
        shared = Path(directory) / "web-ui-field-guide"
        shutil.copytree(SITE, shared)
        handler = partial(QuietHandler, directory=directory)
        with ThreadingHTTPServer(("127.0.0.1", 0), handler) as server:
            Thread(target=server.serve_forever, daemon=True).start()
            try:
                browser = playwright.chromium.launch(channel=args.channel)
                for base in (shared.as_uri() + "/", f"http://127.0.0.1:{server.server_port}/web-ui-field-guide/"):
                    for width in (390, 1280):
                        check(browser, base, width)
                    check_enlarged_text(browser, base)
                browser.close()
            finally:
                server.shutdown()


if __name__ == "__main__":
    main()
