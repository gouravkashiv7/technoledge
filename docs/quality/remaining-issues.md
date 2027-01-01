# Remaining issues

1 January 2027, most important first.

## Only the owner can settle

| # | Issue | Why it matters |
|---|---|---|
| 1 | **technoledgeindia.com serves a different, newer website.** It is not built from this repository. Pages such as `/centre-of-excellence` answer 404 there | If this site replaces it, its pages need redirects. If not, this site's canonical addresses point to missing pages |
| 2 | **The two sites disagree:** 24+ or 40+ centres, 10,800+ or 1,00,000+ trained, 200+ or 750+ partners, two office addresses, Workeva or Workuva. [Table](../company-facts.md#conflicts-with-technoledgeindiacom-on-1-january-2027) | A careful buyer will compare them |
| 3 | **The chief executive.** Should Anand Thakur be shown as Founder, Founder & CEO, or Founder & Director? | The page says "Founder", the only title every source supports |
| 4 | Founder's portrait, message, education and earlier career | The portrait is 400 px wide, and nothing else could be sourced |
| 5 | Is Dr. Vikas Dhawan still Chief Operating Officer? | The press names a person of that name in another post |
| 6 | New wording: vision, mission and values, the About introduction, the Careers areas, the longer articles | [content-audit.md](content-audit.md) has the earlier text |
| 7 | Workeva: who pays for training and lodging? Workux: where is the campus? | Both read as incomplete claims |
| 8 | Consent of the people in the new photographs, and permission for each logo | The open item in [integration-plan.md](../integration-plan.md) now covers 8 more pictures |
| 9 | Legal review of the three policies | Unchanged from before |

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
