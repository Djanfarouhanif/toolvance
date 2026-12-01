"""Markdown -> safe HTML for content written in the admin (blog posts, skill pages).

The HTML is rendered once on save and stored. It is sanitized with nh3 (an allow-list
HTML sanitizer), so even an admin account cannot inject scripts, iframes, inline
event handlers or javascript: URLs into public pages.
"""

import math
import re

import markdown as md
import nh3

ALLOWED_TAGS = {
    "p", "br", "hr", "h2", "h3", "h4", "strong", "em", "del", "code", "pre", "blockquote",
    "ul", "ol", "li", "a", "img", "table", "thead", "tbody", "tr", "th", "td", "sup", "sub",
}
ALLOWED_ATTRIBUTES = {
    "a": {"href", "title"},
    "img": {"src", "alt", "title", "width", "height"},
    "th": {"align"},
    "td": {"align"},
    "ol": {"start"},
    "code": {"class"},
}
URL_SCHEMES = {"http", "https", "mailto"}

_HEADING_RE = re.compile(r"<(/?)h([1-6])(\b[^>]*)>")


def _shift_headings(html: str) -> str:
    # The page title is the only <h1>: demote content headings by one level (h1->h2 ... h5->h6->h4 cap).
    def repl(m: re.Match) -> str:
        level = min(int(m.group(2)) + 1, 4)
        return f"<{m.group(1)}h{level}{m.group(3)}>"

    return _HEADING_RE.sub(repl, html)


def render_markdown(text: str) -> str:
    html = md.markdown(text or "", extensions=["extra", "sane_lists"], output_format="html")
    html = _shift_headings(html)
    return nh3.clean(
        html,
        tags=ALLOWED_TAGS,
        attributes=ALLOWED_ATTRIBUTES,
        url_schemes=URL_SCHEMES,
        link_rel="noopener noreferrer",
        strip_comments=True,
    )


def reading_minutes(text: str, wpm: int = 230) -> int:
    words = len(re.findall(r"\w+", text or ""))
    return max(1, math.ceil(words / wpm))
