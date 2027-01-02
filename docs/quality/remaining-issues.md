# Remaining issues

1 January 2027, most important first.

## Settled by the owner on 2 January 2027

- This site will replace the one at technoledgeindia.com. That site's addresses get no redirects, so links to them will answer 404 after the move
- The recruitment service is called Workuva
- Anand Thakur is shown as Founder, and Dr. Vikas Dhawan as Chief Operating Officer
- The new wording and photographs are approved
- A test enquiry from the Vercel address was skipped. Send one when the domain moves, as in [launch.md](../launch.md)

## Only the owner can settle

| # | Issue | Why it matters |
|---|---|---|
| 1 | **Figures and office address.** This site says 24+ centres, 10,800+ trained, 200+ partners and Knowledge Park I. The site it replaces says 40+, 1,00,000+, 750+ and Knowledge Park III. [Table](../company-facts.md#conflicts-with-technoledgeindiacom-on-1-january-2027) | Visitors need the right address, and the public figures would drop after the move |
| 2 | Founder's message, education, earlier career, and a portrait wider than 400 px | Nothing else could be sourced |
| 3 | Workuva: who pays for training and lodging? Workux: where is the campus? | Both read as incomplete claims |
| 4 | **Team.** Are Rehan Haque, Satyanshu Srivastava, Shweta Jha, Dr. Sandeep Inamdar and GN Wang still in these roles, and who else should be listed? The owner is checking with the company | They stay as they are until then |
| 5 | Legal review of the three policies | Unchanged from before |

## Not tested

| Item | Status | What is missing |
|---|---|---|
| Real visitors' speed (Core Web Vitals) | BLOCKED | Needs live traffic. Lighthouse is a laboratory test |
| Screen readers | NOT TESTED | A person with NVDA, VoiceOver or TalkBack |
| Safari, and real phones | NOT TESTED | Devices |
| Delivery of a real enquiry | NOT TESTED, on purpose | Send one from the live site |
| Spam protection and statistics | NOT TESTED | They only work on Vercel |

## Small, and known

- Lighthouse gives 96 for best practices on a local copy, because Vercel's statistics script is missing there. See [performance-report.md](performance-report.md)
- One share image serves every page
- Some gallery years end with an empty space
- `public/images/lab`, `public/images/updates` and a few brand files are not used by any page. They were not used before either, and were left alone
