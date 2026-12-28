# Performance Testing පාඩම්

අලුතින්ම පටන් ගන්න අයට, සරල සිංහලෙන් ලියපු පාඩම්. ඇත්තටම වුණු සිද්ධිත්, පින්තූරත්, ඔබටම කරලා බලන්න පුළුවන් tests ත් තියෙනවා.

**වීඩියෝ එක්ක ලස්සන පිටුවක බලන්න කැමතිද?** ඔබේ browser එකෙන් [html/index.html](html/index.html) අරින්න.

**වචනයක තේරුම හොයනවද?** කෙලින්ම [වචන මාලාවට](Terminology.md) යන්න.

## 1 වෙනි කොටස: මූලික කරුණු

මේවා පිළිවෙළට කියවන්න. හැම පාඩමකටම ඊට කලින් පාඩම ඕනේ වෙනවා.

| # | පාඩම | කියවපුවාම උත්තර දෙන්න පුළුවන් ප්‍රශ්නය |
|---|---|---|
| 1 | [Performance testing කියන්නේ මොකක්ද?](<1. Fundamentals of Performance Testing/01-what-is-performance-testing.md>) | "වැඩ කරනවා" කියන එක විතරක් මදි ඇයි? |
| 2 | [වැදගත් මිනුම්](<1. Fundamentals of Performance Testing/02-key-metrics.md>) | Response time, throughput සහ p95 කියන්නේ මොනවද? |
| 3 | [Performance test වර්ග](<1. Fundamentals of Performance Testing/03-types-of-performance-tests.md>) | මට ඕනේ මොන test එකද: smoke, load, stress, spike, නැත්නම් soak ද? |
| 4 | [Workload modelling](<1. Fundamentals of Performance Testing/04-workload-modelling.md>) | මගේ test එකට users කී දෙනෙක් ඕනෙද? |
| 5 | [ඉලක්ක: SLI, SLO සහ SLA](<1. Fundamentals of Performance Testing/05-goals-sli-slo-sla.md>) | "ඇති තරම් වේගවත්" කියන්නේ මොකක්ද? |
| 6 | [Performance test එකක් කරන පියවර](<1. Fundamentals of Performance Testing/06-testing-process.md>) | මුල ඉඳන් අගටම කරන පියවර මොනවද? |
| 7 | [Bottlenecks සහ ප්‍රතිඵල කියවන හැටි](<1. Fundamentals of Performance Testing/07-bottlenecks-and-results.md>) | මේක හෙමින් ඇයි, බලන්න ඕනේ කොහෙද? |
| 8 | [ගොඩක් අය කරන වැරදි සහ checklist එක](<1. Fundamentals of Performance Testing/08-common-mistakes-and-checklist.md>) | Test එකකට කලින්, අතරතුර සහ පස්සේ බලන්න ඕනේ මොනවද? |

**වෙලාව මදිද?** මුලින්ම 1, 2 සහ 3 පාඩම් කියවන්න.

## 2 වෙනි කොටස: k6 එක්ක පළවෙනි tests

දැන් ඔබම කරලා බලන වෙලාව. ඒකට Node.js සහ k6 තියෙන පරිගණකයක් ඕනේ. k6 install කරන හැටි 9 වෙනි පාඩමේ තියෙනවා. Practice files ඔක්කොම තියෙන්නේ [practice](../practice/shop.js) folder එකේ.

| # | පාඩම | කියවපුවාම උත්තර දෙන්න පුළුවන් ප්‍රශ්නය |
|---|---|---|
| 9 | [ලෑස්ති වෙමු: k6 සහ පුහුණු තේ කඩේ](<2. First Tests with k6/09-get-ready.md>) | ඇත්තම system එකකට හානියක් නොකර පටන් ගන්නේ කොහොමද? |
| 10 | [ඔබේ පළවෙනි k6 script එක](<2. First Tests with k6/10-first-script.md>) | Test script එකක් පේන්නේ කොහොමද? |
| 11 | [Checks එක්ක smoke test එකක්](<2. First Tests with k6/11-smoke-test.md>) | මේක හරි පිටුවද, නැත්නම් වේගවත් error page එකක් විතරද? |
| 12 | [ඇත්තම users වගේ test එකක්](<2. First Tests with k6/12-realistic-users.md>) | ඇත්තට සමාන visit එකක් හදන්නේ කොහොමද? |
| 13 | [ඔබේ පළවෙනි load test එක](<2. First Tests with k6/13-load-test.md>) | කාර්යබහුලම පැයට system එක ඔරොත්තු දෙනවද? |
| 14 | [ප්‍රතිඵල කියවන හැටි](<2. First Tests with k6/14-read-the-results.md>) | මුලින්ම බලන්න ඕනේ මොන ඉලක්කම්ද? |
| 15 | [සීමාව හොයලා, හෙමින් කොටස හදමු](<2. First Tests with k6/15-find-the-limit.md>) | කොච්චරක් වැඩිද, හදන්න ඕනේ මොකක්ද? |
| 16 | [Tests තනියෙන්ම run වෙන්න හදමු](<2. First Tests with k6/16-run-automatically.md>) | හෙමින් version එකක් users ලාට කලින් හොයාගන්නේ කොහොමද? |

## ඇත්තටම වුණු සිද්ධි

| සිද්ධිය | ඉගෙන ගන්න දේ |
|---|---|
| [Google පිටුවක තත්පර භාගයක ප්‍රමාදය, 2006](<1. Fundamentals of Performance Testing/01-what-is-performance-testing.md#google-පිටුවක-තත්පර-භාගයක-ප්‍රමාදය-2006>) | පොඩි ප්‍රමාදයකටත් මිනිස්සු යනවා |
| [Amazon Prime Day, 2018](<1. Fundamentals of Performance Testing/01-what-is-performance-testing.md#amazon-prime-day-දවසේ-කඩා-වැටුණු-හැටි-2018>) | එන්න ඉන්න සෙනඟ ප්‍රමාණයෙන්ම test කරන්න |
| [Google සහ හෙමින් එන 1%, 2013](<1. Fundamentals of Performance Testing/02-key-metrics.md#google-සහ-හෙමින්-එන-1-2013>) | p99 වැදගත් ඇයි |
| [GTA Online loading, 2021](<1. Fundamentals of Performance Testing/02-key-metrics.md#gta-online-සහ-විනාඩි-හයේ-loading-screen-එක-2021>) | එක user කෙනෙක් හිටියත් හෙමින් |
| [Cloudflare, 2019](<1. Fundamentals of Performance Testing/03-types-of-performance-tests.md#cloudflare-outage-එක-2019>) | Smoke test එකකින් CPU එකත් බලන්න ඕනේ |
| [HealthCare.gov, 2013](<1. Fundamentals of Performance Testing/03-types-of-performance-tests.md#healthcaregov-පටන්-ගත්ත-දවස-2013>) | කලින්ම load test කරන්න |
| [Pokémon GO, 2016](<1. Fundamentals of Performance Testing/03-types-of-performance-tests.md#pokémon-go-පටන්-ගත්ත-දවස-2016>) | Stress: නරකම අවස්ථාවත් අනුමානයක් විතරයි |
| [Coinbase, 2022](<1. Fundamentals of Performance Testing/03-types-of-performance-tests.md#coinbase-super-bowl-දැන්වීම-2022>) | Spike: හැමෝම එකවර එනවා |
| [Hotstar, 2019](<1. Fundamentals of Performance Testing/03-types-of-performance-tests.md#හොඳ-උදාහරණයක්-hotstar-live-cricket-2019>) | Spike එකකට හොඳට සූදානම් වුණු හැටි |
| [Boeing 787, 2015](<1. Fundamentals of Performance Testing/03-types-of-performance-tests.md#boeing-787-සහ-දවස්-248ක-සීමාව-2015>) | Soak: කාලයක් ගියාම විතරක් එන ප්‍රශ්න |
| [Patriot මිසයිල පද්ධතිය, 1991](<1. Fundamentals of Performance Testing/03-types-of-performance-tests.md#patriot-මිසයිල-පද්ධතිය-1991>) | Soak: පුංචි වැරදි එකතු වෙලා ලොකු වෙනවා |
| [COVID-19 ප්‍රතිඵල, 2020](<1. Fundamentals of Performance Testing/03-types-of-performance-tests.md#එංගලන්තයේ-නැති-වුණු-covid-19-ප්‍රතිඵල-2020>) | Volume: හැංගිලා තියෙන size සීමා |
| [Basecamp, 2018](<1. Fundamentals of Performance Testing/03-types-of-performance-tests.md#basecamp-එකේ-අංක-ඉවර-වුණු-හැටි-2018>) | Volume: අංක ඉවර වෙනවා |
| [AWS Kinesis, 2020](<1. Fundamentals of Performance Testing/03-types-of-performance-tests.md#aws-kinesis-outage-එක-2020>) | Servers එකතු කරලත් outage එකක් වෙන්න පුළුවන් |
| [Shopify, 2025](<1. Fundamentals of Performance Testing/03-types-of-performance-tests.md#හොඳ-උදාහරණයක්-shopify-සහ-black-friday-2025>) | මාස ගාණකට කලින්ම සීමාව හොයාගන්න |
| [Ticketmaster, 2022](<1. Fundamentals of Performance Testing/04-workload-modelling.md#ticketmaster-සහ-taylor-swift-tickets-2022>) | ආරාධනා නැති අයත් එනවා |
| [Slack, 2021](<1. Fundamentals of Performance Testing/04-workload-modelling.md#slack-සහ-අවුරුද්දේ-පළවෙනි-වැඩ-දවස-2021>) | Users ගාණ එකම වුණත් load එක වැඩි වෙන්න පුළුවන් |
| [GitHub, 2022](<1. Fundamentals of Performance Testing/07-bottlenecks-and-results.md#github-database-එකට-බර-වැඩි-වුණු-හැටි-2022>) | හැමෝම පාවිච්චි කරන එක database එකකින් ඔක්කොම නවතින්න පුළුවන් |
| [Robinhood, 2020](<1. Fundamentals of Performance Testing/07-bottlenecks-and-results.md#robinhood-සහ-thundering-herd-2020>) | උදව් කරන services මුලින්ම කැඩෙන්න පුළුවන් |
| [Disney+, 2019](<1. Fundamentals of Performance Testing/08-common-mistakes-and-checklist.md#disney-පටන්-ගත්ත-දවස-2019>) | ඇත්තම හේතුව හොයන්න |
| [Hawaii මිසයිල අනතුරු ඇඟවීම, 2018](<2. First Tests with k6/09-get-ready.md#hawaii-සහ-මිසයිල-අනතුරු-ඇඟවීම-2018>) | Test එකයි live එකයි වෙනස බැලුව ගමන් පේන්න ඕනේ |
| [Mars Climate Orbiter, 1999](<2. First Tests with k6/10-first-script.md#අඟහරු-ළඟට-ගිය-යානය-සහ-වැරදි-ඒකකය-1999>) | හැම ඉලක්කමකම ඒකකය බලන්න |
| [Steam නත්තල් දවසේ, 2015](<2. First Tests with k6/11-smoke-test.md#steam-එකේ-වෙන-අයගේ-පිටු-පෙනුණු-හැටි-2015>) | වේගවත් පිටුව වැරදි පිටුව වෙන්න පුළුවන් |
| [Instagram සහ Justin Bieber, 2015](<2. First Tests with k6/12-realistic-users.md#instagram-සහ-justin-bieber-2015>) | Traffic එක හැමෝටම සමානව බෙදෙන්නේ නෑ |
| [Roblox, 2021](<2. First Tests with k6/12-realistic-users.md#roblox-ගාණ-හරි-ඒත්-mix-එක-වෙනස්-2021>) | ගාණ විතරක් නෙවෙයි, mix එකත් වැදගත් |
| [ඕස්ට්‍රේලියාවේ සංගණනය, 2016](<2. First Tests with k6/13-load-test.md#ඕස්ට්‍රේලියාවේ-සංගණනය-නැවතුණු-හැටි-2016>) | නරක දවසත් පුහුණු වෙන්න |
| [GitLab, 2019](<2. First Tests with k6/14-read-the-results.md#gitlab-සහ-හැම-විනාඩියකම-මුල්-තත්පර-දහය-2019>) | Average එකකින් කෙටි peak එකක් හැංගෙන්න පුළුවන් |
| [GOV.UK emails, 2018](<2. First Tests with k6/15-find-the-limit.md#හොඳ-උදාහරණයක්-govuk-එකේ-emails-test-කරපු-හැටි-2018>) | වෙලාව අනුමාන කරන්න එපා, මනින්න |
| [Meta, 2024](<2. First Tests with k6/16-run-automatically.md#හොඳ-උදාහරණයක්-meta-හරිම-පුංචි-ප්‍රමාද-හොයාගන්න-හැටි-2024>) | ප්‍රමාදයක් පුංචි කාලෙදීම හොයාගන්න |

## මේ පාඩම් ගැන

- පින්තූරයි animations යි VS Code එකේ බලන්න, file එකක් ඇරලා `Ctrl+Shift+V` ඔබන්න.
- හැම සිද්ධියකටම මූලාශ්‍රයක් තියෙනවා. "ඉගෙන ගන්න දේ" කියන කොටස ලිව්වේ මේ පාඩම්වලටයි. ඒවා සමාගම් කියපු දේවල් නෙවෙයි.
- වීඩියෝවල තියෙන්නේ පරිගණකයකින් හදපු කටහඬක්. ඒක හදලා තියෙන්නේ අශෝක වීරවර්ධන (Ashoka Weerawardhana) මහතාගේ හඬ පටිගත කරලා. කටහඬේ නම [Sinhala TTS Piper Version 1](https://huggingface.co/intellisr/sinhala-tts-piper-v1). ඒක හැදුවේ Intellisr සහ Access to Success Organization (GPL-3.0).
- 1 වෙනි කොටසේ charts වල තියෙන්නේ අදහස් පැහැදිලි කරන්න පරිගණකයෙන් හදපු ගණන්, නැත්නම් උදාහරණ ගණන්. ඒවා මේ සමාගම්වලින් ගත්ත මිනුම් නෙවෙයි.
- 2 වෙනි කොටසේ ප්‍රතිඵල ඇත්තයි. අපි හැම test එකක්ම 2026 දෙසැම්බර් 28 වෙනිදා, k6 2.4.0 සහ පුහුණු කඩේ එක්ක Windows laptop එකක run කළා. පරිගණකයෙන් හදපු charts දෙකෙයි animation එකෙයි ඒ බව ලියලා තියෙනවා.
