# College & Money Planner

Free planning tool for Kappa League students and families.
Live at https://college-planning-tool.dlaguideright.org/

Plain HTML, CSS, and JavaScript. There is no build step: push to GitHub and Pages serves it.

| File | What it holds |
| --- | --- |
| `index.html` | Landing page |
| `planner.html` | Page shell for the planner |
| `colleges.html` | College Finder: search, profiles, compare, deadlines |
| `js/deadlines.js` | Application dates and Texan tuition discounts for 46 schools in TX, OK, LA, NM, AR, GA, AL, TN, and DC, typed in by hand. **Update every August.** |
| `js/finder.js` | Finder screens |
| `data/` | College facts, built by the script below. Do not edit by hand |
| `tools/build_data.py` | Rebuilds `data/` from College Scorecard downloads |
| `js/figures.js` | Every price, rate, limit, wage, and deadline. **Update this one.** |
| `js/engine.js` | The math |
| `js/planner.js` | Screens, saving, sharing, printing |
| `css/site.css` | All styling |

## Every time you change a file

Browsers keep old copies of scripts for about 10 minutes, which can mix old and new files. To prevent that, `index.html`, `planner.html`, and `colleges.html` load files with a version on the end, such as `?v=2026-12-21-5`. Before you push, find and replace that version with a new one (today's date works) in all three pages.

## Yearly update

Edit `js/figures.js`, then change `checked` at the top to today's date.

| When | What | Source |
| --- | --- | --- |
| November | Average prices | College Board, Trends in College Pricing |
| November | Tax brackets and standard deduction (add the new year) | irs.gov |
| February | Pell maximum and minimum | fsapartners.ed.gov |
| June | Federal loan rates | fsapartners.ed.gov |
| September | FAFSA cycle and Texas priority date | studentaid.gov |
| December | Minimum wages | dol.gov |

Dollar limits are also written into a few sentences in `js/planner.js` (search for `$5,500`, `$31,000`, and `$65,000`).

## Updating college data

1. From https://collegescorecard.ed.gov/data/ download the most recent institution-level and field-of-study zips. Keep them out of this repo.
2. Run `python tools/build_data.py INSTITUTION.zip FIELD_OF_STUDY.zip "November 2, 2026" "2025-26"` with the new release date and price year.
3. Open `colleges.html`, spot-check a few schools, and push.

## Updating deadlines

Each August, open the `src` link for every school in `js/deadlines.js`, update the dates, test policy, fee, and any `texan` discount, then change `entry` and `checked`. Update the state FAFSA dates (`aid`) from studentaid.gov at the same time.
To add a school, copy a line, change the `id` (the number in its College Finder address, such as `#c=227216`), and fill in the rest.
Link straight to a state or college with `colleges.html#deadlines=OK` or `colleges.html#deadlines=OK-207500`.

## Privacy

Plans are kept in the visitor's own browser. A shared link carries the plan after the `#`, which browsers do not send to the server.
Fonts load from Google Fonts.

Keep the repository's existing `CNAME` file. It connects the custom domain.
