"""Generate the Botanic Partners wordmark SVGs from open-licence font outlines.

Dev-time tool only; nothing here runs in the site.

Setup (once, outside the repo):
  python3 -m venv /tmp/bp-venv && /tmp/bp-venv/bin/pip install fonttools brotli uharfbuzz
  mkdir /tmp/bp-fonts && cd /tmp/bp-fonts && for p in instrument-sans newsreader archivo source-sans-3; do
    npm pack "@fontsource-variable/$p" && mkdir -p "$p" && tar -xzf fontsource-variable-$p-*.tgz -C "$p"; done

Run from the repo root:
  /tmp/bp-venv/bin/python -I scripts/brand/wordmark.py /tmp/bp-fonts .

Outputs:
  public/brand/<direction>-wordmark.svg, -wordmark-reversed.svg, -mark.svg, -mark-reversed.svg
  components/brand/wordmark-data.ts  (path data for inline React rendering)
"""
import io, json, sys, glob, os
import uharfbuzz as hb
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.recordingPen import DecomposingRecordingPen

PKGS, REPO = sys.argv[1], sys.argv[2]

def ntos(v):
    s = f"{v:.2f}".rstrip("0").rstrip(".")
    return "0" if s in ("-0", "") else s

def find(pattern):
    hits = glob.glob(os.path.join(PKGS, "*", "package", "files", pattern))
    assert hits, pattern
    return hits[0]

_cache = {}
def load(path, axes):
    key = (path, tuple(sorted(axes.items())))
    if key not in _cache:
        f = TTFont(path)
        inst = instancer.instantiateVariableFont(f, axes, inplace=False)
        inst.flavor = None
        buf = io.BytesIO(); inst.save(buf)
        data = buf.getvalue()
        hbfont = hb.Font(hb.Face(hb.Blob(data)))
        _cache[key] = (inst, hbfont)
    return _cache[key]

class Run:
    """A shaped line of text placed at (x, baseline) with a given font size."""
    def __init__(self, path, axes, text, size, tracking=0.0, features=None):
        self.font, self.hb = load(path, axes)
        self.upm = self.font["head"].unitsPerEm
        self.size, self.scale = size, size / self.upm
        self.text, self.tracking = text, tracking  # tracking in em
        buf = hb.Buffer(); buf.add_str(text); buf.guess_segment_properties()
        hb.shape(self.hb, buf, features or {"kern": True, "liga": True})
        order = self.font.getGlyphOrder()
        self.glyphs = []
        x = 0.0
        for info, pos in zip(buf.glyph_infos, buf.glyph_positions):
            self.glyphs.append((order[info.codepoint], x + pos.x_offset, pos.y_offset))
            x += pos.x_advance + tracking * self.upm
        self.advance_units = x - tracking * self.upm  # no trailing tracking
        self.cap = getattr(self.font["OS/2"], "sCapHeight", 0) * self.scale
        self.xh = getattr(self.font["OS/2"], "sxHeight", 0) * self.scale

    @property
    def width(self):
        return self.advance_units * self.scale

    def replace(self, index, glyph_name):
        n, x, y = self.glyphs[index]
        self.glyphs[index] = (glyph_name, x, y)

    def glyph_x(self, index):
        return self.glyphs[index][1] * self.scale

    def path(self, ox, baseline, skip=()):
        gs = self.font.getGlyphSet()
        pen = SVGPathPen(gs, ntos=ntos)
        for i, (name, x, y) in enumerate(self.glyphs):
            if i in skip: continue
            t = TransformPen(pen, (self.scale, 0, 0, -self.scale, ox + x * self.scale, baseline - y * self.scale))
            gs[name].draw(t)
        return pen.getCommands()

    def bounds(self, ox, baseline):
        gs = self.font.getGlyphSet()
        bp = BoundsPen(gs)
        for name, x, y in self.glyphs:
            gs[name].draw(TransformPen(bp, (self.scale, 0, 0, -self.scale, ox + x * self.scale, baseline - y * self.scale)))
        return bp.bounds

    def contour_bounds(self, glyph_name):
        """Bounds (font units) of each contour of a glyph."""
        gs = self.font.getGlyphSet()
        rec = DecomposingRecordingPen(gs); gs[glyph_name].draw(rec)
        out, cur = [], []
        for op, args in rec.value:
            if op == "moveTo": cur = [args[0]]
            elif op in ("lineTo", "qCurveTo", "curveTo"): cur.extend(a for a in args if a is not None)
            elif op in ("closePath", "endPath"):
                xs = [p[0] for p in cur]; ys = [p[1] for p in cur]
                out.append((min(xs), min(ys), max(xs), max(ys))); cur = []
        return out

def rect(x, y, w, h):
    return f"M{ntos(x)} {ntos(y)}H{ntos(x+w)}V{ntos(y+h)}H{ntos(x)}Z"

def poly(pts):
    return "M" + "L".join(f"{ntos(x)} {ntos(y)}" for x, y in pts) + "Z"

def svg(view_w, view_h, layers, colours, title):
    body = "".join(f'<path fill="{colours[role]}" d="{d}"/>' for role, d in layers)
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {ntos(view_w)} {ntos(view_h)}" '
            f'role="img" aria-labelledby="t"><title id="t">{title}</title>{body}</svg>\n')

OUT = {}

# ---------------------------------------------------------------------------
# Ledger: one line, two weights of Instrument Sans. The tittle of the i is a
# square data point in moss.
# ---------------------------------------------------------------------------
def ledger():
    f = find("instrument-sans-latin-standard-normal.woff2")
    cap_target = 30.0
    size = cap_target / 0.72
    a = Run(f, {"wght": 640, "wdth": 100}, "Botanic", size, tracking=-0.012)
    b = Run(f, {"wght": 420, "wdth": 100}, "Partners", size, tracking=-0.006)
    space = 0.24 * size
    pad = 2.0
    baseline = pad + size * 0.98  # room for ascenders
    x0 = pad
    i_index = a.text.index("i")
    # tittle geometry from the regular i
    dot = max(a.contour_bounds("i"), key=lambda c: c[1])
    a.replace(i_index, "dotlessi")
    ix = a.glyph_x(i_index)
    cx = x0 + ix + (dot[0] + dot[2]) / 2 * a.scale
    side = (dot[2] - dot[0]) * a.scale * 1.18
    top = baseline - dot[3] * a.scale - (side - (dot[3]-dot[1]) * a.scale) * 0.2
    ink = a.path(x0, baseline) + b.path(x0 + a.width + space, baseline)
    square = rect(cx - side / 2, top, side, side)
    bx = a.bounds(x0, baseline); bb = b.bounds(x0 + a.width + space, baseline)
    w = bb[2] + pad
    h = max(bx[3], bb[3]) + pad
    OUT["ledger"] = {"viewBox": [0, 0, round(w, 2), round(h, 2)],
                     "layers": [["ink", ink], ["accent", square]]}
    # Mark: lowercase b with the square data point, for favicons
    m = Run(f, {"wght": 640, "wdth": 100}, "b", 40)
    mb = m.bounds(0, 0)
    mw, mh = mb[2] - mb[0], mb[3] - mb[1]
    s = 48.0; ox = (s - mw) / 2 - mb[0] - 4; base = (s + mh) / 2
    dside = side * 40 / size
    OUT["ledger-mark"] = {"viewBox": [0, 0, s, s], "layers": [
        ["ink", m.path(ox, base)],
        ["accent", rect(ox + mb[2] + 2.2, base - dside, dside, dside)]]}

# ---------------------------------------------------------------------------
# Glasshouse: Newsreader display "Botanic", with PARTNERS in tracked Source
# Sans 3 caps justified to the same width. Mark: an arched glasshouse bay
# framing a serif B.
# ---------------------------------------------------------------------------
def glasshouse():
    serif = find("newsreader-latin-standard-normal.woff2")
    sans = find("source-sans-3-latin-wght-normal.woff2")
    size = 36 / 0.67
    a = Run(serif, {"wght": 500, "opsz": 72}, "Botanic", size, tracking=-0.01)
    pad = 2.0
    baseline = pad + a.cap + 1
    ab = a.bounds(pad, baseline)
    target_w = ab[2] - ab[0]
    psize = 12.5
    b = Run(sans, {"wght": 600}, "PARTNERS", psize, tracking=0.26)
    bb0 = b.bounds(0, 0)
    pw = bb0[2] - bb0[0]
    pb_x = ab[0] + (target_w - pw) / 2 - bb0[0]
    pbase = baseline + 0.36 * a.cap + b.cap
    rule_y = pbase - b.cap / 2 - 0.45
    gap = 7.0
    ink = a.path(pad, baseline)
    partners = b.path(pb_x, pbase)
    rule = (rect(ab[0], rule_y, (target_w - pw) / 2 - gap, 0.9)
            + rect(ab[0] + (target_w + pw) / 2 + gap, rule_y, (target_w - pw) / 2 - gap, 0.9))
    w = ab[2] + pad
    h = pbase + pad
    OUT["glasshouse"] = {"viewBox": [0, 0, round(w, 2), round(h, 2)],
                         "layers": [["ink", ink], ["accent", rule], ["ink", partners]]}
    # Mark: arched bay (stroke drawn as an outlined shape) with a B
    s = 48.0
    fw, sw = 30.0, 2.4            # frame outer width, stroke width
    fx = (s - fw) / 2; fy_bottom = 44.0; r = fw / 2; fy_top = 4.0
    def arch(x, y_top, wdt, y_bot):
        rr = wdt / 2
        return (f"M{ntos(x)} {ntos(y_bot)}V{ntos(y_top + rr)}"
                f"A{ntos(rr)} {ntos(rr)} 0 0 1 {ntos(x + wdt)} {ntos(y_top + rr)}V{ntos(y_bot)}Z")
    outer = arch(fx, fy_top, fw, fy_bottom)
    inner = arch(fx + sw, fy_top + sw, fw - 2 * sw, fy_bottom - sw)
    bay = outer + inner  # even-odd fill gives the stroke
    m = Run(serif, {"wght": 560, "opsz": 72}, "B", 23)
    mb = m.bounds(0, 0)
    mx = (s - (mb[2] - mb[0])) / 2 - mb[0]
    mbase = 36.5
    OUT["glasshouse-mark"] = {"viewBox": [0, 0, s, s], "evenodd": True,
                              "layers": [["accent", bay], ["ink", m.path(mx, mbase)]]}

# ---------------------------------------------------------------------------
# Basalt: semi-condensed Archivo caps on one line, with three basalt columns
# stepping up (a nod to the Causeway, and to growth).
# ---------------------------------------------------------------------------
def basalt():
    f = find("archivo-latin-standard-normal.woff2")
    cap = 26.0
    size = cap / 0.686
    a = Run(f, {"wght": 760, "wdth": 82}, "BOTANIC", size, tracking=0.035)
    b = Run(f, {"wght": 430, "wdth": 82}, "PARTNERS", size, tracking=0.035)
    pad = 2.0
    baseline = pad + cap + 0.5
    # three hexagonal basalt columns, packed and stepping up
    def columns(x0, base, w, gap, tall, heights, g=0.7):
        """Faceted hexagonal prisms: a hexagon top face and three visible side faces."""
        ht = w * 0.26  # half-height of the foreshortened hexagon top
        bodies, tops = [], []
        for k, hgt in enumerate(heights):
            x = x0 + k * (w + gap)
            ty = base - (tall - ht) * hgt
            a, b = x + .25 * w, x + .75 * w
            tops.append(poly([(x, ty), (a, ty - ht), (b, ty - ht), (x + w, ty), (b, ty + ht), (a, ty + ht)]))
            bodies.append(poly([(x, ty + g), (a - g / 2, ty + ht + g), (a - g / 2, base), (x, base)]))
            bodies.append(poly([(a + g / 2, ty + ht + g), (b - g / 2, ty + ht + g), (b - g / 2, base), (a + g / 2, base)]))
            bodies.append(poly([(b + g / 2, ty + ht + g), (x + w, ty + g), (x + w, base), (b + g / 2, base)]))
        return "".join(bodies), "".join(tops), 3 * w + 2 * gap
    heights = [0.55, 0.78, 1.0]
    body, tops, mark_w = columns(pad, baseline, 9.6, 1.6, cap + 3.5, heights, g=0.55)
    tx = pad + mark_w + 9.0
    ab = a.bounds(tx, baseline)
    bx = tx + a.width + 0.30 * size
    bb = b.bounds(bx, baseline)
    w = bb[2] + pad
    h = baseline + pad
    OUT["basalt"] = {"viewBox": [0, 0, round(w, 2), round(h, 2)], "layers": [
        ["ink", body], ["accent", tops],
        ["ink", a.path(tx, baseline)], ["muted", b.path(bx, baseline)]]}
    # Mark: the columns alone, larger
    s = 48.0
    cw, cg = 13.0, 1.8
    total = 3 * cw + 2 * cg
    body, tops, _ = columns((s - total) / 2, 44.0, cw, cg, 40.0, heights, g=1.0)
    OUT["basalt-mark"] = {"viewBox": [0, 0, s, s], "layers": [["ink", body], ["accent", tops]]}

ledger(); glasshouse(); basalt()

# Fixed-colour SVG files for download and documents
PALETTES = {
    "ledger": ({"ink": "#111A26", "accent": "#2F5D46", "muted": "#4D5866"},
               {"ink": "#F6F6F3", "accent": "#9CC7A4", "muted": "#AEB7C2"}),
    "glasshouse": ({"ink": "#1E1C17", "accent": "#1F4A3A", "muted": "#5A5446"},
                   {"ink": "#F5F0E6", "accent": "#E3C48F", "muted": "#C3CCBF"}),
    "basalt": ({"ink": "#1C2024", "accent": "#4F7A52", "muted": "#50585F"},
               {"ink": "#EFF0EE", "accent": "#93B894", "muted": "#A9B1B7"}),
}
os.makedirs(os.path.join(REPO, "public", "brand"), exist_ok=True)
for key, data in OUT.items():
    direction = key.split("-")[0]
    light, dark = PALETTES[direction]
    vb = data["viewBox"]
    suffix = "mark" if key.endswith("mark") else "wordmark"
    for variant, cols in (("", light), ("-reversed", dark)):
        doc = svg(vb[2], vb[3], data["layers"], cols, "Botanic Partners")
        if data.get("evenodd"):
            doc = doc.replace("<path ", '<path fill-rule="evenodd" ', 1)
        with open(os.path.join(REPO, "public", "brand", f"{direction}-{suffix}{variant}.svg"), "w") as fh:
            fh.write(doc)

ts = ("// Generated by the wordmark script from open-licence font outlines. Do not edit by hand.\n"
      "// Roles map to CSS variables at render time, so one set of paths serves light and reversed use.\n\n"
      "export type WordmarkRole = \"ink\" | \"accent\" | \"muted\";\n"
      "export type WordmarkData = {\n  viewBox: [number, number, number, number];\n  evenodd?: boolean;\n"
      "  layers: [WordmarkRole, string][];\n};\n\n"
      f"export const wordmarks = {json.dumps(OUT, indent=2)} as const satisfies Record<string, WordmarkData>;\n")
os.makedirs(os.path.join(REPO, "components", "brand"), exist_ok=True)
with open(os.path.join(REPO, "components", "brand", "wordmark-data.ts"), "w") as fh:
    fh.write(ts)
print({k: v["viewBox"] for k, v in OUT.items()})
