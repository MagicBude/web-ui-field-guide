"""Build the offline website catalog from the formal site's authored lessons and vocabulary."""

import json
from pathlib import Path


SITE = Path(__file__).resolve().parents[1] / "site"
DATA = SITE / "data"
ANATOMY = "learn/page-anatomy/index.html"
LABS = {
    "hover-state": "把指针移到书名上，再移走，观察链接的下划线。",
    "active-state": "按住预订按钮，再松手，比较按住与操作完成两种反馈。",
    "focus-visible": "用 Tab 在三本书之间移动，注意焦点外框的位置。",
    "disabled-state": "先选择日期，再检查预约按钮是否可用。",
    "scroll-lock": "在两层滚动区域中滑到内层末尾，然后切换背景锁定。",
    "keyboard-push": "打开模拟手机键盘，比较按钮被遮住和跟着上移时的区别。",
    "truncate": "先读两行简介，再展开全文，观察后面的内容如何移动。",
}


def load(filename):
    return json.loads((DATA / filename).read_text(encoding="utf-8-sig"))


def dictionary(visual_terms):
    vocabulary = load("vocabulary.json")
    writing = load("terms-web.json")
    supplement = load("terms-supplement.json")
    if writing.keys() & supplement.keys():
        raise ValueError("Overlapping editorial entries")
    writing.update(supplement)
    term_ids = {item["id"] for item in vocabulary}
    if len(term_ids) != len(vocabulary):
        raise ValueError("Duplicate vocabulary term ID")
    if visual_terms.keys() - term_ids:
        raise ValueError(f"Unknown terms in visual examples: {visual_terms.keys() - term_ids}")
    if writing.keys() != term_ids:
        raise ValueError(f"Unmatched vocabulary or manuscript IDs: {writing.keys() ^ term_ids}")
    for item in vocabulary:
        term_id = item["id"]
        summary, prompt = writing[term_id]
        if not summary.strip() or not prompt.strip() or set(item["related"]) - term_ids:
            raise ValueError(f"Incomplete term: {term_id}")
        url = f"terms/entry/index.html?id={term_id}"
        if term_id == "drawer":
            url = "terms/drawer/index.html"
        record = dict(item, type="term", summary=summary, prompt=prompt, url=url)
        if term_id in LABS:
            record.update(demo=LABS[term_id], media=url + "#demo")
        if term_id in visual_terms:
            record.update(visual_terms[term_id])
        if term_id == "drawer":
            record.update(figure=True, media=url + "#diagram", demoUrl=url + "#try",
                          demo="选一款型号打开侧面板，关闭后接着看下一款。")
        yield record


def main():
    examples = []
    visual_terms = {
        term_id: dict(demo=record["instruction"], demoTitle=record["title"], demoUrl=record["url"])
        for term_id, record in load("linked-demos.json").items()
    }
    for example in load("visual-examples.json"):
        url = f"examples/{example['id']}/index.html"
        for term_id, observation in example.pop("terms").items():
            if term_id in visual_terms:
                raise ValueError(f"Multiple primary visual examples for {term_id}")
            visual_terms[term_id] = dict(demo=observation, demoTitle=example["title"],
                                         demoUrl=f"{url}#{term_id}")
        examples.append(dict(example, type="example", url=url))
    if visual_terms.keys() & (LABS.keys() | {"drawer"}):
        raise ValueError("A dedicated term lab is also registered as a linked demo")
    for term_id, record in visual_terms.items():
        if not all(value.strip() for value in record.values()):
            raise ValueError(f"Incomplete linked demo for {term_id}")
    terms = {item["id"]: item for item in dictionary(visual_terms)}
    regions = []
    for area in load("areas.json"):
        region = dict(area, type="term", group="structure",
                      url=f"{ANATOMY}#{area['id']}", action="在整页中找位置")
        if area["id"] in terms:
            existing = terms.pop(area["id"])
            region["aliases"] = list(dict.fromkeys(region["aliases"] + existing["aliases"]))
            region["phrases"] = list(dict.fromkeys(region["phrases"] + existing["phrases"]))
        regions.append(region)
    records = load("lessons.json") + examples + regions + list(terms.values())
    keys = [(item["type"], item["id"]) for item in records]
    if len(keys) != len(set(keys)):
        raise ValueError("Duplicate catalog identity")
    term_records = {item["id"]: item for item in records if item["type"] == "term"}
    pitfalls = load("term-pitfalls.json")
    for term_id, warning in pitfalls.items():
        if term_id not in term_records or not isinstance(warning, str) or not warning.strip():
            raise ValueError(f"Invalid term pitfall: {term_id}")
        term_records[term_id]["pitfall"] = warning
    for checklist in load("term-checklists.json"):
        topic_ids = checklist.pop("terms")
        if len(topic_ids) < 2 or len(topic_ids) != len(set(topic_ids)) or set(topic_ids) - term_records.keys():
            raise ValueError(f"Invalid checklist terms: {topic_ids}")
        if not all(checklist[field].strip() for field in ("title", "instruction", "url", "label")):
            raise ValueError(f"Incomplete checklist: {topic_ids}")
        for term_id in topic_ids:
            term_records[term_id].setdefault("checklists", []).append(checklist)
    for item in records:
        destinations = [item[field] for field in ("url", "media", "demoUrl") if field in item]
        destinations += [checklist["url"] for checklist in item.get("checklists", [])]
        for destination in destinations:
            path = destination.split("#")[0].split("?")[0]
            if Path(path).is_absolute() or ".." in Path(path).parts or ":" in path:
                raise ValueError(f"Invalid site destination: {destination}")
    rows = ",\n".join("  " + json.dumps(item, ensure_ascii=False, separators=(",", ":")) for item in records)
    output = "// Generated by tools/build-prototype-index.py from site/data/.\n"
    (DATA / "catalog.js").write_text(output + "window.FIELD_GUIDE_CATALOG = [\n" + rows +
                                     "\n];\n", encoding="utf-8", newline="\n")
    print(f"{len(records)} website entries, including {len(regions)} page regions.")
    observed = sum(bool(item.get("demo") or item.get("action")) for item in term_records.values())
    print(f"{observed}/{len(term_records)} terms have a demo or annotated activity.")
    print(f"{len(pitfalls)}/{len(term_records)} terms have a pitfall to check.")


if __name__ == "__main__":
    main()
