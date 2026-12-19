"""
tools/docx_to_spec.py — turn an original name-change .docx into a doc-engine template (.ts)

    python tools/docx_to_spec.py <original.docx> <output.ts> <FunctionBaseName> "<Title>"
    python tools/docx_to_spec.py --all <folder with major_template/, minor_template/, religion_template/>

It reads the real formatting of the Word file (style inheritance, theme fonts, list
numbering, indents, tab stops, spacing) and writes a DocSpec that
src/templates/docspec/renderer.ts renders to .docx and print HTML.

Placeholder words in the original (OLD_NAME, WIFE_OF, ...) become {{OLD_NAME}} tokens.
Requires: pip install python-docx
"""
import json
import os
import re
import sys

import docx
from docx.oxml.ns import qn

# Every placeholder used by the PHP site (routes/documents.php -> replacements)
TOKENS = [
    'OLD_NAME', 'NEW_NAME', 'UPDATE_RELATION', 'FATHER-SPOUSE_NAME', 'WIFE_OF', 'SPOUSE_NAME1',
    'UPDATE_ADDRESS', 'GENDER_UPDATE', 'CAST_UPDATE', 'PHONE_UPDATE', 'EMAIL_UPDATE',
    'NUM_DATE', 'ALPHA_DATE', 'WITNESS_NAME1', 'WITNESS_ADDRESS1', 'WITNESS_PHONE1',
    'WITNESS_NAME2', 'WITNESS_ADDRESS2', 'WITNESS_PHONE2', 'FATHER-MOTHER_NAME',
    'SON-DAUGHTER', 'UPDATE_AGE', 'CHILD_DOB', 'BIRTH_PLACE', 'HE_SHE',
]
TOKEN_RE = re.compile('|'.join(re.escape(t) for t in sorted(TOKENS, key=len, reverse=True)))

W = lambda tag: qn('w:' + tag)


def onoff(el):
    """w:b / w:i style toggle -> True/False/None"""
    if el is None:
        return None
    v = el.get(W('val'))
    return v not in ('0', 'false', 'off')


def ival(el, attr='val'):
    if el is None:
        return None
    v = el.get(W(attr))
    return int(v) if v not in (None, '') else None


class Resolver:
    def __init__(self, d):
        self.d = d
        st = d.styles.element
        self.styles = {s.get(W('styleId')): s for s in st.findall(W('style'))}
        self.default_para = next((s.get(W('styleId')) for s in st.findall(W('style'))
                                  if s.get(W('type')) == 'paragraph' and s.get(W('default')) in ('1', 'true')), None)
        dd = st.find(W('docDefaults'))
        self.def_rpr = dd.find(W('rPrDefault') + '/' + W('rPr')) if dd is not None else None
        self.def_ppr = dd.find(W('pPrDefault') + '/' + W('pPr')) if dd is not None else None
        self.theme = self._theme_fonts()
        self.numbering = self._numbering()

    # ── theme fonts ──
    def _theme_fonts(self):
        fonts = {'minor': 'Calibri', 'major': 'Calibri Light'}
        try:
            for rel in self.d.part.rels.values():
                if rel.reltype.endswith('/theme'):
                    x = rel.target_part.blob.decode('utf8')
                    for kind in ('major', 'minor'):
                        m = re.search(r'<a:%sFont>\s*<a:latin typeface="([^"]*)"' % kind, x)
                        if m and m.group(1):
                            fonts[kind] = m.group(1)
        except Exception:
            pass
        return fonts

    # ── numbering definitions ──
    def _numbering(self):
        try:
            el = self.d.part.numbering_part.element
        except Exception:
            return {'abs': {}, 'num': {}}
        absn = {}
        for a in el.findall(W('abstractNum')):
            lv = {}
            for l in a.findall(W('lvl')):
                lv[int(l.get(W('ilvl')))] = l
            absn[a.get(W('abstractNumId'))] = lv
        nums = {}
        for n in el.findall(W('num')):
            over = {}
            for o in n.findall(W('lvlOverride')):
                so = o.find(W('startOverride'))
                if so is not None:
                    over[int(o.get(W('ilvl')))] = int(so.get(W('val')))
            nums[n.get(W('numId'))] = (n.find(W('abstractNumId')).get(W('val')), over)
        return {'abs': absn, 'num': nums}

    def style_chain(self, sid):
        chain = []
        while sid and sid in self.styles and sid not in chain:
            chain.append(sid)
            b = self.styles[sid].find(W('basedOn'))
            sid = b.get(W('val')) if b is not None else None
        return [self.styles[s] for s in reversed(chain)]

    # ── run properties ──
    def apply_rpr(self, acc, rpr):
        if rpr is None:
            return
        for tag, key in (('b', 'b'), ('i', 'i'), ('caps', 'caps')):
            v = onoff(rpr.find(W(tag)))
            if v is not None:
                acc[key] = v
        u = rpr.find(W('u'))
        if u is not None and u.get(W('val')) is not None:  # <w:u w:color=".."/> alone draws nothing
            acc['u'] = u.get(W('val')) != 'none'
        sz = ival(rpr.find(W('sz')))
        if sz:
            acc['size'] = sz
        f = rpr.find(W('rFonts'))
        if f is not None:
            if f.get(W('ascii')):
                acc['font'] = f.get(W('ascii'))
            elif f.get(W('asciiTheme')):
                acc['font'] = self.theme['major' if 'major' in f.get(W('asciiTheme')) else 'minor']
            elif f.get(W('hAnsi')):
                acc['font'] = f.get(W('hAnsi'))
        va = rpr.find(W('vertAlign'))
        if va is not None:
            acc['sup'] = va.get(W('val')) == 'superscript'
            acc['sub'] = va.get(W('val')) == 'subscript'
        cs = ival(rpr.find(W('spacing')))
        if cs is not None:
            # ignore invisible letter-spacing tweaks (<= 1pt) left over from PDF conversions
            acc['cs'] = cs if abs(cs) > 20 else 0
        wscale = ival(rpr.find(W('w')))
        if wscale is not None:
            acc['w'] = wscale

    def run_props(self, p_el, r_el, para_style_chain):
        acc = {'b': False, 'i': False, 'u': False, 'caps': False, 'size': 20, 'font': self.theme['minor'], 'sup': False, 'sub': False, 'cs': 0, 'w': 100}
        self.apply_rpr(acc, self.def_rpr)
        for s in para_style_chain:
            self.apply_rpr(acc, s.find(W('rPr')))
        if r_el is not None:
            rpr = r_el.find(W('rPr'))
            if rpr is not None:
                rs = rpr.find(W('rStyle'))
                if rs is not None:
                    for s in self.style_chain(rs.get(W('val'))):
                        self.apply_rpr(acc, s.find(W('rPr')))
                self.apply_rpr(acc, rpr)
        return acc

    # ── paragraph properties ──
    def apply_ppr(self, acc, ppr):
        if ppr is None:
            return
        jc = ppr.find(W('jc'))
        if jc is not None:
            v = jc.get(W('val'))
            acc['align'] = {'start': 'left', 'end': 'right', 'distribute': 'both'}.get(v, v)
        ind = ppr.find(W('ind'))
        if ind is not None:
            for a, k in (('left', 'left'), ('start', 'left'), ('right', 'right'), ('end', 'right')):
                v = ival(ind, a)
                if v is not None:
                    acc[k] = v
            fl, hg = ival(ind, 'firstLine'), ival(ind, 'hanging')
            # leftChars/firstLineChars are ignored on purpose: Word also writes the same indent in
            # twips at the paragraph's font size, which is what Word displays.
            if fl is not None:
                acc['firstLine'], acc['hanging'] = fl, 0
            if hg is not None:
                acc['hanging'], acc['firstLine'] = hg, 0
        sp = ppr.find(W('spacing'))
        if sp is not None:
            for a in ('before', 'after', 'line'):
                v = ival(sp, a)
                if v is not None:
                    acc[a] = v
                    if a == 'before':
                        acc['_autoBefore'] = False
            if sp.get(W('lineRule')):
                acc['rule'] = sp.get(W('lineRule'))
            elif sp.get(W('line')):
                acc['rule'] = 'auto'
            if onoff(sp.find(W('x'))) is None:
                if sp.get(W('beforeAutospacing')) in ('1', 'true'):
                    acc['before'] = 280
                    acc['_autoBefore'] = True
                elif sp.get(W('beforeAutospacing')) in ('0', 'false') and sp.get(W('before')) is None:
                    acc['_autoBefore'] = False
                if sp.get(W('afterAutospacing')) in ('1', 'true'):
                    acc['after'] = 280
        cs = ppr.find(W('contextualSpacing'))
        if cs is not None:
            acc['contextual'] = onoff(cs)
        tabs = ppr.find(W('tabs'))
        if tabs is not None:
            for t in tabs.findall(W('tab')):
                pos = ival(t, 'pos')
                val = t.get(W('val'))
                acc['tabs'] = [x for x in acc['tabs'] if x['pos'] != pos]
                if val != 'clear':
                    tab = {'pos': pos, 'type': {'start': 'left', 'end': 'right'}.get(val, val)}
                    if t.get(W('leader')) and t.get(W('leader')) != 'none':
                        tab['leader'] = t.get(W('leader'))
                    acc['tabs'].append(tab)
        np = ppr.find(W('numPr'))
        if np is not None:
            nid = np.find(W('numId'))
            il = np.find(W('ilvl'))
            if nid is not None:
                acc['numId'] = nid.get(W('val'))
            if il is not None:
                acc['ilvl'] = int(il.get(W('val')))

    def para_props(self, p_el):
        acc = {'align': 'left', 'left': 0, 'right': 0, 'firstLine': 0, 'hanging': 0,
               'before': 0, 'after': 0, 'line': 240, 'rule': 'auto', 'tabs': [], 'contextual': False,
               'numId': None, 'ilvl': 0}
        self.apply_ppr(acc, self.def_ppr)
        ppr = p_el.find(W('pPr'))
        ps = ppr.find(W('pStyle')) if ppr is not None else None
        sid = ps.get(W('val')) if ps is not None else self.default_para
        chain = self.style_chain(sid)
        num_from_style = None
        for s in chain:
            before = acc.get('numId')
            self.apply_ppr(acc, s.find(W('pPr')))
            if acc.get('numId') != before:
                num_from_style = acc.get('numId')
        # numbering level indentation sits between style and direct formatting
        direct = {}
        if ppr is not None:
            probe = {'tabs': [], 'numId': None, 'ilvl': None}
            self.apply_ppr(probe, ppr)
            direct = probe
            if probe.get('numId') is not None:
                acc['numId'] = probe['numId']
            if probe.get('ilvl') is not None:
                acc['ilvl'] = probe['ilvl']
        lvl = self.level(acc)
        if lvl is not None:
            self.apply_ppr(acc, lvl.find(W('pPr')))
        if ppr is not None:
            self.apply_ppr(acc, ppr)
        acc['_style'] = sid
        acc['_chain'] = chain
        acc['_lvl'] = lvl
        return acc

    def level(self, acc):
        nid = acc.get('numId')
        if not nid or nid == '0' or nid not in self.numbering['num']:
            return None
        absid, _ = self.numbering['num'][nid]
        return self.numbering['abs'].get(absid, {}).get(acc.get('ilvl') or 0)


ROMAN = [(1000, 'm'), (900, 'cm'), (500, 'd'), (400, 'cd'), (100, 'c'), (90, 'xc'), (50, 'l'), (40, 'xl'), (10, 'x'), (9, 'ix'), (5, 'v'), (4, 'iv'), (1, 'i')]


def roman(n):
    out = ''
    for v, s in ROMAN:
        while n >= v:
            out += s
            n -= v
    return out


def fmt_num(n, fmt):
    if fmt == 'lowerRoman':
        return roman(n)
    if fmt == 'upperRoman':
        return roman(n).upper()
    if fmt == 'lowerLetter':
        return chr(96 + ((n - 1) % 26) + 1)
    if fmt == 'upperLetter':
        return chr(64 + ((n - 1) % 26) + 1)
    return str(n)


BULLETS = {'\uf0b7': '•', '\uf0a7': '▪', '\uf0d8': '➢', '\uf076': '❖', '\uf0fc': '✓', 'o': 'o', '\uf0a8': '▪'}


def para_chars(p_el):
    """Yield (char, run_element) pairs, tabs as \\t and breaks as \\n."""
    for child in p_el.iter():
        if child.tag == W('r'):
            for c in child:
                if c.tag == W('t'):
                    for ch in (c.text or ''):
                        yield ch, child
                elif c.tag == W('tab'):
                    yield '\t', child
                elif c.tag in (W('br'), W('cr')):
                    if c.get(W('type')) == 'page':
                        yield '\f', child
                    else:
                        yield '\n', child
                elif c.tag == W('noBreakHyphen'):
                    yield '-', child
                elif c.tag == W('sym'):
                    yield chr(int(c.get(W('char')), 16)) if c.get(W('char')) else '', child


def extract(path):
    d = docx.Document(path)
    R = Resolver(d)
    sec = d.sections[0]
    page = {
        'width': sec.page_width.twips if sec.page_width else 11906,
        'height': sec.page_height.twips if sec.page_height else 16838,
        'top': sec.top_margin.twips, 'right': sec.right_margin.twips,
        'bottom': sec.bottom_margin.twips, 'left': sec.left_margin.twips,
    }
    counters = {}
    paras = []
    body = d.element.body
    p_elems = [c for c in body if c.tag == W('p')]

    for p_el in p_elems:
        pp = R.para_props(p_el)
        chain = pp['_chain']
        # paragraph mark properties
        ppr = p_el.find(W('pPr'))
        mark = R.run_props(p_el, None, chain)
        if ppr is not None and ppr.find(W('rPr')) is not None:
            R.apply_rpr(mark, ppr.find(W('rPr')))

        chars = []
        for ch, r_el in para_chars(p_el):
            chars.append((ch, R.run_props(p_el, r_el, chain)))

        # list label
        label = None
        lvl = pp['_lvl']
        if lvl is not None:
            nid, il = pp['numId'], pp['ilvl'] or 0
            absid, over = R.numbering['num'][nid]
            key = absid
            cnt = counters.setdefault(key, {})
            start = over.get(il, ival(lvl.find(W('start'))) or 1)
            cnt[il] = cnt.get(il, start - 1) + 1
            for deeper in [k for k in cnt if k > il]:
                del cnt[deeper]
            fmt = lvl.find(W('numFmt')).get(W('val')) if lvl.find(W('numFmt')) is not None else 'decimal'
            txt = lvl.find(W('lvlText')).get(W('val')) if lvl.find(W('lvlText')) is not None else ''
            if fmt == 'bullet':
                text = BULLETS.get(txt, '•')
            elif fmt == 'none':
                text = txt
            else:
                lvls = R.numbering['abs'][absid]

                def rep(m):
                    k = int(m.group(1)) - 1
                    lf = lvls.get(k).find(W('numFmt')).get(W('val')) if lvls.get(k) is not None and lvls.get(k).find(W('numFmt')) is not None else 'decimal'
                    return fmt_num(cnt.get(k, 1), lf)
                text = re.sub(r'%(\d)', rep, txt)
            lp = dict(mark)
            R.apply_rpr(lp, lvl.find(W('rPr')))
            if fmt == 'bullet':
                lp['font'] = mark['font']
            if lvl.find(W('rPr')) is None or lvl.find(W('rPr')).find(W('u')) is None:
                lp['u'] = False  # Word/LibreOffice don't underline the number from the paragraph mark
            suff = lvl.find(W('suff'))
            label = {'text': text, 'props': lp, 'suff': suff.get(W('val')) if suff is not None else 'tab'}

        paras.append({'pp': pp, 'mark': mark, 'chars': chars, 'label': label})

    # Word ignores automatic "space before" on the first paragraph of the document
    if paras and paras[0]['pp'].get('_autoBefore'):
        paras[0]['pp']['before'] = 0

    # contextual spacing: drop spacing between paragraphs of the same style
    for i, p in enumerate(paras):
        if p['pp']['contextual']:
            if i > 0 and paras[i - 1]['pp']['_style'] == p['pp']['_style']:
                p['pp']['before'] = 0
            if i + 1 < len(paras) and paras[i + 1]['pp']['_style'] == p['pp']['_style']:
                p['pp']['after'] = 0
    return page, paras, R


# ──────────────────────────────────────────────────────────────────────────────
# TypeScript output
# ──────────────────────────────────────────────────────────────────────────────

def tokenise(chars):
    """Replace placeholder words with {{KEY}} (formatting of the token's first char)."""
    text = ''.join(c for c, _ in chars)
    out = []
    i = 0
    for m in TOKEN_RE.finditer(text):
        out.extend(chars[i:m.start()])
        props = chars[m.start()][1]
        for ch in '{{' + m.group(0) + '}}':
            out.append((ch, props))
        i = m.end()
    out.extend(chars[i:])
    return out


def group(chars):
    runs = []
    for ch, pr in chars:
        k = (pr['b'], pr['i'], pr['u'], pr['caps'], pr['size'], pr['font'], pr['sup'], pr['sub'], pr['cs'], pr['w'])
        if runs and runs[-1][0] == k:
            runs[-1][1].append(ch)
        else:
            runs.append((k, [ch], pr))
    return [(''.join(cs), pr) for _, cs, pr in runs]


def js(s):
    return json.dumps(s, ensure_ascii=False).replace('\\f', '')


def run_ts(text, pr, psize, dfont):
    fmt = ''.join(f for f, on in (('b', pr['b']), ('i', pr['i']), ('u', pr['u']), ('c', pr['caps']), ('^', pr['sup']), ('_', pr['sub'])) if on)
    extra = []
    if pr['size'] != psize:
        extra.append('size: %d' % pr['size'])
    if pr['font'] != dfont:
        extra.append('font: %s' % js(pr['font']))
    if pr['cs']:
        extra.append('cs: %d' % pr['cs'])
    if pr['w'] != 100:
        extra.append('scale: %d' % pr['w'])
    args = [js(text)]
    if fmt or extra:
        args.append(js(fmt))
    if extra:
        args.append('{ ' + ', '.join(extra) + ' }')
    return 'R(' + ', '.join(args) + ')'


def to_ts(path, base, title):
    page, paras, R = extract(path)
    # document font = most common font across all characters
    from collections import Counter
    fc = Counter(pr['font'] for p in paras for _, pr in p['chars'])
    fc.update(p['mark']['font'] for p in paras if not p['chars'])
    dfont = fc.most_common(1)[0][0] if fc else 'Calibri'

    lines = []
    for p in paras:
        pp = p['pp']
        chars = tokenise(p['chars'])
        sc = Counter(pr['size'] for _, pr in chars)
        psize = sc.most_common(1)[0][0] if sc else p['mark']['size']
        opts = ['size: %d' % psize]
        if p['mark']['size'] != psize:
            opts.append('mark: %d' % p['mark']['size'])
        if not chars and p['mark']['font'] != dfont:
            opts.append('font: %s' % js(p['mark']['font']))
        if pp['align'] != 'left':
            opts.append("align: '%s'" % pp['align'])
        for k in ('left', 'right', 'firstLine', 'hanging', 'before', 'after'):
            if pp[k]:
                opts.append('%s: %d' % (k, pp[k]))
        if pp['line'] != 240 or pp['rule'] != 'auto':
            opts.append('line: %d' % pp['line'])
        if pp['rule'] != 'auto':
            opts.append("rule: '%s'" % pp['rule'])
        if pp['tabs']:
            opts.append('tabs: [' + ', '.join(
                "{ pos: %d, type: '%s'%s }" % (t['pos'], t['type'], (", leader: '%s'" % t['leader']) if t.get('leader') else '')
                for t in sorted(pp['tabs'], key=lambda t: t['pos'])) + ']')
        if p['label']:
            lb = p['label']
            lpr = lb['props']
            lfmt = ''.join(f for f, on in (('b', lpr['b']), ('i', lpr['i']), ('u', lpr['u'])) if on)
            lo = ['text: %s' % js(lb['text'])]
            if lfmt:
                lo.append('fmt: %s' % js(lfmt))
            if lpr['size'] != psize:
                lo.append('size: %d' % lpr['size'])
            if lpr['font'] != dfont:
                lo.append('font: %s' % js(lpr['font']))
            if lb['suff'] != 'tab':
                lo.append("suff: '%s'" % lb['suff'])
            opts.append('label: { ' + ', '.join(lo) + ' }')
        runs = [run_ts(t, pr, psize, dfont) for t, pr in group(chars) if t.replace('\f', '')]
        pagebreak = any(c == '\f' for c, _ in chars)
        if pagebreak:
            lines.append('    PAGEBREAK(),')
        lines.append('    P({ %s }, [%s]),' % (', '.join(opts), ', '.join(runs)))

    rel = os.path.basename(path)
    return f"""// Generated from the original "{rel}" by tools/docx_to_spec.py.
// Wording and formatting live in SPEC below; edit them here or regenerate from the .docx.
// {{{{KEY}}}} tokens are replaced by the form values sent by the PHP site.
// Units: size = half-points (28 = 14pt); left/right/firstLine/hanging/before/after/line/pos = twips (1440 = 1 inch).
import type {{ Document }} from 'docx';
import type {{ NormalizedData }} from '{'../' * (base['depth'])}registry.js';
import {{ DocSpec, P, R, PAGEBREAK }} from '{'../' * (base['depth'])}docspec/spec.js';
import {{ renderSpecDocx, renderSpecHtml }} from '{'../' * (base['depth'])}docspec/renderer.js';

const SPEC: DocSpec = {{
  title: {js(title)},
  font: {js(dfont)},
  page: {{ width: {page['width']}, height: {page['height']}, top: {page['top']}, right: {page['right']}, bottom: {page['bottom']}, left: {page['left']} }},
  paras: [
{chr(10).join(lines)}
  ],
}};

export function generate{base['name']}Docx(data: NormalizedData): Document {{
  return renderSpecDocx(SPEC, data);
}}

export function generate{base['name']}Html(data: NormalizedData): string {{
  return renderSpecHtml(SPEC, data);
}}
"""


# original file (relative to the docx folder) -> (ts path under src/templates, function base name, title)
MAP = [
    ('major_template/affidavit.docx', 'major/affidavit.ts', 'Affidavit', 'Affidavit (Major)'),
    ('major_template/UNDERTAKING.docx', 'major/undertaking.ts', 'Undertaking', 'Undertaking (Major)'),
    ('major_template/WITNESS.docx', 'major/witness.ts', 'Witness', 'Witness (Major)'),
    ('major_template/CD.docx', 'major/cd.ts', 'Cd', 'CD (Major)'),
    ('major_template/CD CERTIFICATE.docx', 'major/cdCertificate.ts', 'CdCertificate', 'CD Certificate (Major)'),
    ('major_template/requestletter.docx', 'major/requestLetter.ts', 'RequestLetter', 'Request Letter (Major)'),
    ('major_template/unmarried_template/AFFIDAVIT.docx', 'major/unmarried/affidavit.ts', 'UnmarriedAffidavit', 'Affidavit (Major, Unmarried)'),
    ('major_template/unmarried_template/UNDERTAKING.docx', 'major/unmarried/undertaking.ts', 'UnmarriedUndertaking', 'Undertaking (Major, Unmarried)'),
    ('major_template/unmarried_template/WITNESS.docx', 'major/unmarried/witness.ts', 'UnmarriedWitness', 'Witness (Major, Unmarried)'),
    ('major_template/unmarried_template/CD.docx', 'major/unmarried/cd.ts', 'UnmarriedCd', 'CD (Major, Unmarried)'),
    ('major_template/unmarried_template/CD  CERTIFICATE.docx', 'major/unmarried/cdCertificate.ts', 'UnmarriedCdCertificate', 'CD Certificate (Major, Unmarried)'),
    ('major_template/unmarried_template/requestletter.docx', 'major/unmarried/requestLetter.ts', 'UnmarriedRequestLetter', 'Request Letter (Major, Unmarried)'),
    ('minor_template/AFFIDAVIT.docx', 'minor/affidavit.ts', 'MinorAffidavit', 'Affidavit (Minor)'),
    ('minor_template/UNDERTAKING.docx', 'minor/undertaking.ts', 'MinorUndertaking', 'Undertaking (Minor)'),
    ('minor_template/WITNESS.docx', 'minor/witness.ts', 'MinorWitness', 'Witness (Minor)'),
    ('minor_template/CD.docx', 'minor/cd.ts', 'MinorCd', 'CD (Minor)'),
    ('minor_template/CD  CERTIFICATE.docx', 'minor/cdCertificate.ts', 'MinorCdCertificate', 'CD Certificate (Minor)'),
    ('minor_template/requestletter.docx', 'minor/requestLetter.ts', 'MinorRequestLetter', 'Request Letter (Minor)'),
    ('minor_template/selfAttestation.docx', 'minor/selfAttestation.ts', 'MinorSelfAttestation', 'Self Attestation (Minor)'),
    ('religion_template/affidavit.docx', 'religion/affidavit.ts', 'ReligionAffidavit', 'Affidavit (Religion)'),
    ('religion_template/undertaking.docx', 'religion/undertaking.ts', 'ReligionUndertaking', 'Undertaking (Religion)'),
    ('religion_template/WITNESS.docx', 'religion/witness.ts', 'ReligionWitness', 'Witness (Religion)'),
    ('religion_template/CD.docx', 'religion/cd.ts', 'ReligionCd', 'CD (Religion)'),
    ('religion_template/cd certificate.docx', 'religion/cdCertificate.ts', 'ReligionCdCertificate', 'CD Certificate (Religion)'),
    ('religion_template/requestletter.docx', 'religion/requestLetter.ts', 'ReligionRequestLetter', 'Request Letter (Religion)'),
    ('religion_template/unmarried_template/affidavit.docx', 'religion/unmarried/affidavit.ts', 'ReligionUnmarriedAffidavit', 'Affidavit (Religion, Unmarried)'),
    ('religion_template/unmarried_template/undertaking.docx', 'religion/unmarried/undertaking.ts', 'ReligionUnmarriedUndertaking', 'Undertaking (Religion, Unmarried)'),
    ('religion_template/unmarried_template/WITNESS.docx', 'religion/unmarried/witness.ts', 'ReligionUnmarriedWitness', 'Witness (Religion, Unmarried)'),
    ('religion_template/unmarried_template/CD.docx', 'religion/unmarried/cd.ts', 'ReligionUnmarriedCd', 'CD (Religion, Unmarried)'),
    ('religion_template/unmarried_template/cd certificate.docx', 'religion/unmarried/cdCertificate.ts', 'ReligionUnmarriedCdCertificate', 'CD Certificate (Religion, Unmarried)'),
    ('religion_template/unmarried_template/requestletter.docx', 'religion/unmarried/requestLetter.ts', 'ReligionUnmarriedRequestLetter', 'Request Letter (Religion, Unmarried)'),
]


def main():
    if len(sys.argv) >= 3 and sys.argv[1] == '--all':
        src = sys.argv[2]
        here = os.path.dirname(os.path.abspath(__file__))
        tdir = os.path.join(here, '..', 'src', 'templates')
        for orig, ts, name, title in MAP:
            out = os.path.join(tdir, ts)
            depth = ts.count('/')
            code = to_ts(os.path.join(src, orig), {'name': name, 'depth': depth}, title)
            with open(out, 'w', encoding='utf-8', newline='\n') as f:
                f.write(code)
            print('wrote', ts)
        return
    if len(sys.argv) != 5:
        print(__doc__)
        sys.exit(1)
    path, out, name, title = sys.argv[1:]
    depth = int(os.environ.get('SPEC_DEPTH', '1'))
    with open(out, 'w', encoding='utf-8', newline='\n') as f:
        f.write(to_ts(path, {'name': name, 'depth': depth}, title))


if __name__ == '__main__':
    main()
