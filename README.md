# Weekly hiring report

Who is hiring, what jobs pay and how many are remote, counted every week from more than 300,000 open jobs that employers publish on their own career sites.

**Read the report:** https://arivers81z.github.io/weekly-hiring-report/

- Employers with the most new jobs this week
- Published US pay for about 30 roles, by level
- Remote and hybrid share by role
- Open jobs by US state and country

The numbers are free to reuse with a link to the report (CC BY 4.0). Download them as CSV or JSON from the report page. `data/history.json` keeps the weekly totals.

## How it works

`build.mjs` reads one file of totals, writes plain HTML pages and needs no packages. A GitHub Action runs it every Monday. How the jobs are counted, and what is left out, is explained on the report's "How we count" page.

The individual job postings are available through the [Career Site Jobs API](https://apify.com/midas-tools/career-site-jobs-api) by the same makers.

Place names: GeoNames, CC BY 4.0.
