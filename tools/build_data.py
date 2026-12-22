"""Turn the two College Scorecard downloads into the small files the College Finder uses.

Get both zips from https://collegescorecard.ed.gov/data/ ("Most Recent" institution-level
and field-of-study). Then, from the repo folder:

    python tools/build_data.py INSTITUTION.zip FIELD_OF_STUDY.zip "November 2, 2026" "2025-26"

The last two values are the data release date and the school year its prices cover.
Needs Python 3.9 or newer and nothing else. Do not put the zips in the repo; they are too big.
"""
import csv, io, json, pathlib, re, sys, zipfile
from collections import defaultdict

csv.field_size_limit(10**9)
OUT = pathlib.Path(__file__).resolve().parent.parent / "data"

def rows(path):
    z = zipfile.ZipFile(path)
    name = next(n for n in z.namelist() if n.endswith(".csv") and "__MACOSX" not in n)
    yield from csv.DictReader(io.TextIOWrapper(z.open(name), encoding="utf-8-sig"))

def num(v, scale=1):
    try: return round(float(v) * scale)
    except (TypeError, ValueError): return None        # NA, PS (privacy suppressed), blank

def first(*vals): return next((v for v in vals if v is not None), None)

def url(u):
    u = (u or "").strip()
    if u in ("", "NA", "NULL"): return ""
    if not re.match(r"https?://", u, re.I): u = "https://" + u
    return u if re.match(r"https?://[\w.-]+\.[a-z]{2,}([/:?#].*)?$", u, re.I) else ""

def level(r):
    """4 = mostly bachelor's degrees, 2 = community or two-year college, 1 = trade and certificate."""
    deg, inst = r["PREDDEG"], r["ICLEVEL"]
    if deg == "3" or (deg == "4" and inst == "1"): return 4
    if deg == "1" and inst == "3": return 1
    if inst == "3": return 1
    if deg == "1" and r["CONTROL"] != "1": return 1     # private career schools
    return 2

def setting(v):
    n = num(v)
    return 0 if n is None else 1 if n < 20 else 2 if n < 30 else 3 if n < 40 else 4

FIELDS = ("id name city st level control size setting hbcu gender adm open sat25 sat75 act25 act75 "
          "tin tout books on off oon ofam coa net n1 n2 n3 n4 n5 grad gradPell gradBlack gradHisp keep "
          "earn debt pell ratio web calc").split()

def build(inst, fos, release, year):
    OUT.mkdir(exist_ok=True)
    for old in OUT.glob("programs-*.js"): old.unlink()
    schools = []
    for r in rows(inst):
        if r["CURROPER"] != "1" or not num(r["UGDS"]): continue
        lv = level(r)
        def add(a, b): return None if num(a) is None or num(b) is None else num(a) + num(b)
        def net(k): return first(num(r[f"NPT4{k}_PUB"]), num(r[f"NPT4{k}_PRIV"]), num(r[f"NPT4{k}_PROG"]), num(r[f"NPT4{k}_OTHER"]))
        def rate(k):
            a, b = num(r["C150_4" + k], 100), num(r["C150_L4" + k], 100)
            return first(a, b)
        prog = num(r["TUITIONFEE_PROG"])
        schools.append([
            int(r["UNITID"]), r["INSTNM"].replace(" A & M ", " A&M ").strip(), r["CITY"], r["STABBR"], lv, int(r["CONTROL"]),
            num(r["UGDS"]), setting(r["LOCALE"]), int(r["HBCU"] == "1"),
            1 if r["MENONLY"] == "1" else 2 if r["WOMENONLY"] == "1" else 0,
            num(r["ADM_RATE"], 100), int(r["OPENADMP"] == "1"),
            add(r["SATVR25"], r["SATMT25"]), add(r["SATVR75"], r["SATMT75"]), num(r["ACTCM25"]), num(r["ACTCM75"]),
            first(num(r["TUITIONFEE_IN"]), prog), first(num(r["TUITIONFEE_OUT"]), prog), num(r["BOOKSUPPLY"]),
            num(r["ROOMBOARD_ON"]), num(r["ROOMBOARD_OFF"]), first(num(r["OTHEREXPENSE_ON"]), num(r["OTHEREXPENSE_OFF"])), num(r["OTHEREXPENSE_FAM"]),
            first(num(r["COSTT4_A"]), num(r["COSTT4_P"])),
            net(""), net("1"), net("2"), net("3"), net("4"), net("5"),
            rate(""), rate("_PELL"), rate("_BLACK"), rate("_HISP"),
            first(num(r["RET_FT4"], 100), num(r["RET_FTL4"], 100)),
            num(r["MD_EARN_WNE_P10"]), num(r["GRAD_DEBT_MDN"]), num(r["PCTPELL"], 100), num(r["STUFACR"]),
            url(r["INSTURL"]), url(r["NPCURL"])])
    schools.sort(key=lambda s: s[1])
    at = {s[0]: i for i, s in enumerate(schools)}
    names, national, major, programs = {}, {}, defaultdict(set), defaultdict(lambda: defaultdict(list))
    for r in rows(fos):
        i = at.get(num(r["UNITID"])); cred = r["CREDLEV"]
        if i is None or cred not in "123": continue
        grads = [n for n in (num(r["IPEDSCOUNT1"]), num(r["IPEDSCOUNT2"])) if n is not None]
        if not grads or not max(grads): continue
        cip = r["CIPCODE"]
        names[cip] = r["CIPDESC"].rstrip(". ")
        nat = num(r["EARN_MDN_5YR_NAT"])
        if nat: national[cip + cred] = nat
        major[cip].add(i)
        programs[schools[i][3]][schools[i][0]].append([cip, int(cred), max(grads), num(r["EARN_MDN_5YR"]), num(r["DEBT_ALL_STGP_EVAL_MDN"])])
    dump = lambda o: json.dumps(o, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/")
    def save(name, text): (OUT / name).write_text(text, encoding="utf-8", newline="\n")
    save("colleges.js", f"window.COLLEGE_DATA={dump({'release': release, 'year': year, 'fields': FIELDS})};\nwindow.COLLEGE_DATA.rows=[\n" + ",\n".join(map(dump, schools)) + "\n];\n")
    # Each major lists the schools that award it, as gaps between positions to keep the file small.
    def gaps(s):
        out, last = [], 0
        for i in sorted(s): out.append(i - last); last = i
        return out
    save("majors.js", "window.MAJOR_DATA=" + dump({"names": names, "national": national, "schools": {c: gaps(s) for c, s in sorted(major.items())}}) + ";\n")
    for st, by in programs.items():
        for p in by.values(): p.sort(key=lambda x: (-x[1], -x[2]))
        save(f"programs-{st}.js", f"(window.PROGRAMS=window.PROGRAMS||{{}})[{dump(st)}]=" + dump(by) + ";\n")
    print(len(schools), "schools,", len(names), "majors,", sum(f.stat().st_size for f in OUT.glob("*.js")) // 1024, "KB in", OUT)

if __name__ == "__main__":
    if len(sys.argv) != 5: sys.exit(__doc__)
    build(*sys.argv[1:])
