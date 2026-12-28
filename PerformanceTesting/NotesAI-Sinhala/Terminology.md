# වචන මාලාව

වචනවල කෙටි, සරල තේරුම් ඉංග්‍රීසි අකුරු පිළිවෙළට තියෙනවා. හොයන්න `Ctrl+F` ඔබන්න, නැත්නම් අකුරක් තෝරන්න:

[A](#a) | [B](#b) | [C](#c) | [D](#d) | [E](#e) | [G](#g) | [H](#h) | [I](#i) | [K](#k) | [L](#l) | [M](#m) | [N](#n) | [O](#o) | [P](#p) | [Q](#q) | [R](#r) | [S](#s) | [T](#t) | [U](#u) | [V](#v) | [W](#w)

[මුල් පිටුව](README.md)

## මුලින්ම මේ වචන ඉගෙන ගන්න

| වචනය | සරල තේරුම |
|---|---|
| **Response time (ප්‍රතිචාර කාලය)** | සම්පූර්ණ උත්තරය එනකම් user කෙනෙක් බලාගෙන ඉන්න වෙලාව |
| **Throughput** | තත්පරයකට ඉවර කරන වැඩ ප්‍රමාණය |
| **Concurrent users** | System එක එකවර පාවිච්චි කරන අය |
| **Error rate** | Fail වෙන requests වල ප්‍රතිශතය |
| **Percentile (p95, p99)** | Requests වලින් 95%ක් නැත්නම් 99%ක් ඉවර වෙන්න ගිය වෙලාව |
| **Virtual user** | Testing tool එකෙන් හදන බොරු user කෙනෙක් |
| **Think time** | කෙනෙක් කියවද්දී නැත්නම් type කරද්දී ගන්න විරාමය |
| **Ramp-up** | Users ටිකෙන් ටික එකතු කරන එක |
| **Bottleneck** | හෙමින්ම වැඩ කරන කොටස. අනිත් ඔක්කොම සීමා වෙන්නේ ඒකෙන්. |
| **Baseline** | පස්සේ එන ප්‍රතිඵල සසඳන්න save කරලා තියාගන්න ප්‍රතිඵල |

## A

| වචනය | සරල තේරුම | තව කියවන්න |
|---|---|---|
| **API** | Programs එකිනෙකා එක්ක කතා කරන ක්‍රමයක් | |
| **Arrival rate** | තත්පරයකට අලුතින් එන users නැත්නම් requests ගාණ | [4 වෙනි පාඩම](<1. Fundamentals of Performance Testing/04-workload-modelling.md>) |
| **Auto-scaling** | Load එක වෙනස් වෙද්දී servers ඉබේම එකතු වෙන, අයින් වෙන එක | [3 වෙනි පාඩම](<1. Fundamentals of Performance Testing/03-types-of-performance-tests.md#spike-testing>) |
| **Availability** | Service එකක් වැඩ කරන කාලයේ ප්‍රතිශතය, 99.9% වගේ | [5 වෙනි පාඩම](<1. Fundamentals of Performance Testing/05-goals-sli-slo-sla.md>) |
| **Average (සාමාන්‍යය)** | ගණන් ඔක්කොම එකතු කරලා, ගණන් කීයක් තියෙනවද කියන එකෙන් බෙදපුවාම එන ගාණ. හරිම ලොකු, හරිම පොඩි ගණන් ඒකෙන් හැංගෙනවා. | [2 වෙනි පාඩම](<1. Fundamentals of Performance Testing/02-key-metrics.md>) |

## B

| වචනය | සරල තේරුම | තව කියවන්න |
|---|---|---|
| **Baseline** | පස්සේ එන ප්‍රතිඵල සසඳන්න save කරලා තියාගන්න ප්‍රතිඵල | [6 වෙනි පාඩම](<1. Fundamentals of Performance Testing/06-testing-process.md>) |
| **Bottleneck** | හෙමින්ම වැඩ කරන කොටස. මුළු system එකම සීමා වෙන්නේ ඒකෙන්. | [7 වෙනි පාඩම](<1. Fundamentals of Performance Testing/07-bottlenecks-and-results.md>) |
| **Breakpoint test** | හරියටම සීමාව හොයාගන්න, system එක fail වෙනකම් load එක වැඩි කරන test එකක් | [3 වෙනි පාඩම](<1. Fundamentals of Performance Testing/03-types-of-performance-tests.md#breakpoint-testing>) |

## C

| වචනය | සරල තේරුම | තව කියවන්න |
|---|---|---|
| **Cache** | ළඟදී පාවිච්චි කරපු data තියාගන්න වේගවත් තැනක්. එතකොට එකම වැඩේ ආයෙ ආයෙත් කරන්න ඕනේ නෑ. | |
| **Capacity (ධාරිතාව)** | ඉලක්ක කැඩෙන්නේ නැතුව system එකකට දරන්න පුළුවන් උපරිම load එක | [1 වෙනි පාඩම](<1. Fundamentals of Performance Testing/01-what-is-performance-testing.md>) |
| **Cascading failure** | එක කොටසක් fail වෙලා, ඒකෙන් අනිත් කොටසුත් fail වෙන එක. Dominoes එකින් එක වැටෙනවා වගේ. | |
| **Check** | එක උත්තරයක් හරිද කියලා බලන පොඩි test එකක්. උදාහරණයක් විදිහට, පිටුවේ මිල තියෙනවද කියලා බලන එක. Pass වෙන checks ගාණ k6 එකෙන් ගණන් කරනවා. | [11 වෙනි පාඩම](<2. First Tests with k6/11-smoke-test.md>) |
| **CI (continuous integration)** | හැම වෙනසකටම පස්සේ ඔබේ tests තනියෙන්ම run කරන service එකක් | [16 වෙනි පාඩම](<2. First Tests with k6/16-run-automatically.md>) |
| **Closed workload** | Users ගාණ ස්ථිරයි. හැම කෙනෙක්ම උත්තරය එනකම් ඉඳලා ඊළඟ request එක යවනවා. | [4 වෙනි පාඩම](<1. Fundamentals of Performance Testing/04-workload-modelling.md>) |
| **Cold cache** | හිස් cache එකක්, restart එකකට පස්සේ වගේ. මුල්ම requests වලට වැඩි වෙලාවක් යනවා. | [4 වෙනි පාඩම](<1. Fundamentals of Performance Testing/04-workload-modelling.md#slack-සහ-අවුරුද්දේ-පළවෙනි-වැඩ-දවස-2021>) |
| **Concurrent users** | System එක එකවර පාවිච්චි කරන අය | [2 වෙනි පාඩම](<1. Fundamentals of Performance Testing/02-key-metrics.md>) |
| **Connection pool** | කලින්ම සූදානම් කරලා තියෙන, සීමිත database connections ගාණක්. හැම request එකක්ම පාවිච්චි කරන්නේ ඒවා. ඔක්කොම පාවිච්චි වෙනවා නම්, අනිත් ඒවාට ඉන්න වෙනවා. | [7 වෙනි පාඩම](<1. Fundamentals of Performance Testing/07-bottlenecks-and-results.md>) |
| **Coordinated omission** | මනිද්දී වෙන වැරැද්දක්. System එක හෙමින් වුණාම tool එක යවන requests අඩු වෙනවා. ඒ නිසා නරකම වෙලාවල් කවදාවත් ලියවෙන්නේ නෑ. | [4 වෙනි පාඩම](<1. Fundamentals of Performance Testing/04-workload-modelling.md>) |
| **Correlation** | එක උත්තරයකින් ගත්ත දෙයක්, උදාහරණයක් විදිහට link එකක් හරි order අංකයක් හරි, ඊළඟ request එකේ පාවිච්චි කරන එක | [12 වෙනි පාඩම](<2. First Tests with k6/12-realistic-users.md>) |
| **CPU** | පරිගණකයේ ගණනය කිරීම් කරන කොටස | |

## D

| වචනය | සරල තේරුම | තව කියවන්න |
|---|---|---|
| **DNS** | අන්තර්ජාලයේ telephone directory එක වගේ. නමක් දුන්නාම, පරිගණක පාවිච්චි කරන ලිපිනය දෙනවා. | [7 වෙනි පාඩම](<1. Fundamentals of Performance Testing/07-bottlenecks-and-results.md>) |
| **Downtime** | Service එක වැඩ කරන්නේ නැති වෙලාව | [5 වෙනි පාඩම](<1. Fundamentals of Performance Testing/05-goals-sli-slo-sla.md>) |
| **Dropped iteration** | k6 එකට පටන් ගන්න ඕනේ වුණත්, නිදහස් virtual user කෙනෙක් නැති නිසා පටන් ගන්න බැරි වුණු visit එකක් | [15 වෙනි පාඩම](<2. First Tests with k6/15-find-the-limit.md>) |

## E

| වචනය | සරල තේරුම | තව කියවන්න |
|---|---|---|
| **Endurance test** | Soak test එකට කියන තව නමක් | [3 වෙනි පාඩම](<1. Fundamentals of Performance Testing/03-types-of-performance-tests.md#soak-testing-endurance-testing>) |
| **Environment** | Software එක වැඩ කරන සම්පූර්ණ පරිසරය: servers, settings සහ data | [6 වෙනි පාඩම](<1. Fundamentals of Performance Testing/06-testing-process.md>) |
| **Error rate** | Fail වෙන requests වල ප්‍රතිශතය | [2 වෙනි පාඩම](<1. Fundamentals of Performance Testing/02-key-metrics.md>) |
| **Executor** | Load එක හදන විදිහ තීරණය කරන k6 setting එක. උදාහරණයක් විදිහට, ස්ථිර users ගාණක්ද, නැත්නම් තත්පරයකට අලුත් visits ස්ථිර ගාණක්ද කියලා. | [15 වෙනි පාඩම](<2. First Tests with k6/15-find-the-limit.md>) |
| **Exit code** | Program එකක් නවතිද්දී ඉතුරු කරලා යන ඉලක්කමක්. 0 කියන්නේ ඔක්කොම හරි කියන එක. | [16 වෙනි පාඩම](<2. First Tests with k6/16-run-automatically.md>) |

## G

| වචනය | සරල තේරුම | තව කියවන්න |
|---|---|---|
| **Game day** | ලොකු දවසකට, නැත්නම් ප්‍රශ්නයකට සූදානම් වෙන්න, කලින්ම සැලසුම් කරලා කරන පෙරහුරුවක් | [3 වෙනි පාඩම](<1. Fundamentals of Performance Testing/03-types-of-performance-tests.md#හොඳ-උදාහරණයක්-hotstar-live-cricket-2019>) |
| **GitHub Actions** | GitHub එකේ තියෙන CI service එක. Workflow file එකක තියෙන පියවර, අලුත් පරිගණකයක run කරනවා. | [16 වෙනි පාඩම](<2. First Tests with k6/16-run-automatically.md>) |
| **Graceful degradation** | වැදගත් දේවල් දිගටම වැඩ කරන්න, එච්චර වැදගත් නැති features off කරන එක | [3 වෙනි පාඩම](<1. Fundamentals of Performance Testing/03-types-of-performance-tests.md#හොඳ-උදාහරණයක්-hotstar-live-cricket-2019>) |

## H

| වචනය | සරල තේරුම | තව කියවන්න |
|---|---|---|
| **Headroom** | හිතපු නැති දේවල් වෙයි කියලා ඉතුරු කරලා තියන capacity එක | [15 වෙනි පාඩම](<2. First Tests with k6/15-find-the-limit.md>) |
| **Horizontal scaling** | Machines තව එකතු කරන එක (scale out) | [3 වෙනි පාඩම](<1. Fundamentals of Performance Testing/03-types-of-performance-tests.md#scalability-testing>) |

## I

| වචනය | සරල තේරුම | තව කියවන්න |
|---|---|---|
| **Index (database)** | පොතක අන්තිමට තියෙන index එක වගේ. ඔක්කොම කියවන්නේ නැතුව data හොයාගන්න පුළුවන්. | [7 වෙනි පාඩම](<1. Fundamentals of Performance Testing/07-bottlenecks-and-results.md>) |
| **Iteration** | එක virtual user කෙනෙක් test script එක මුල ඉඳන් අගටම එක පාරක් කරන එක | [10 වෙනි පාඩම](<2. First Tests with k6/10-first-script.md>) |

## K

| වචනය | සරල තේරුම | තව කියවන්න |
|---|---|---|
| **k6** | Users ගොඩක් වගේ රඟපාන, නොමිලේ ගන්න පුළුවන් tool එකක්. ඒකේ tests ලියන්නේ JavaScript වලින්. | [9 වෙනි පාඩම](<2. First Tests with k6/09-get-ready.md>) |
| **Knee** | Response time එක ඉක්මනට වැඩි වෙන්න පටන් ගන්න තැන | [7 වෙනි පාඩම](<1. Fundamentals of Performance Testing/07-bottlenecks-and-results.md>) |

## L

| වචනය | සරල තේරුම | තව කියවන්න |
|---|---|---|
| **Latency** | උත්තරයේ පළවෙනි කෑල්ල එනකම් යන වෙලාව. සමහර tools වල තේරුම වෙනස්. | [2 වෙනි පාඩම](<1. Fundamentals of Performance Testing/02-key-metrics.md>) |
| **Little's Law** | ඇතුළේ ඉන්න අය = එන වේගය × එක්කෙනෙක් ඉන්න වෙලාව | [4 වෙනි පාඩම](<1. Fundamentals of Performance Testing/04-workload-modelling.md>) |
| **Load** | System එකට කරන්න දෙන වැඩ ප්‍රමාණය | |
| **Load balancer** | එන requests, servers කිහිපයක් අතරේ බෙදලා දෙන කොටස | [7 වෙනි පාඩම](<1. Fundamentals of Performance Testing/07-bottlenecks-and-results.md>) |
| **Load generator** | බොරු users හදන machine එක නැත්නම් tool එක | [8 වෙනි පාඩම](<1. Fundamentals of Performance Testing/08-common-mistakes-and-checklist.md>) |
| **Load test** | බලාපොරොත්තු වෙන සාමාන්‍ය users ගාණෙනුයි peak එකෙනුයි test කරන එක | [3 වෙනි පාඩම](<1. Fundamentals of Performance Testing/03-types-of-performance-tests.md#load-testing>) |
| **localhost** | හැම වෙලේම "මේ පරිගණකය" කියන තේරුම තියෙන නමක් | [9 වෙනි පාඩම](<2. First Tests with k6/09-get-ready.md>) |

## M

| වචනය | සරල තේරුම | තව කියවන්න |
|---|---|---|
| **Median** | හරි මැද තියෙන ගාණ. p50 කියන්නෙත් මේකටමයි. | [2 වෙනි පාඩම](<1. Fundamentals of Performance Testing/02-key-metrics.md>) |
| **Memory leak** | Program එකක් දිගටම memory අරගෙන, ආපහු දෙන්නේ නැති එක | [3 වෙනි පාඩම](<1. Fundamentals of Performance Testing/03-types-of-performance-tests.md#soak-testing-endurance-testing>) |
| **Metric (මිනුම)** | ඉලක්කමකින් මනින දෙයක් | [2 වෙනි පාඩම](<1. Fundamentals of Performance Testing/02-key-metrics.md>) |
| **Millisecond, ms (මිලි තත්පරය)** | තත්පරයකින් දාහෙන් පංගුවක් | |
| **Monitoring** | System එක වැඩ කරද්දී ඒකේ තත්ත්වය දිගටම බලාගෙන ඉන්න එක | [6 වෙනි පාඩම](<1. Fundamentals of Performance Testing/06-testing-process.md>) |

## N

| වචනය | සරල තේරුම | තව කියවන්න |
|---|---|---|
| **Node.js** | Browser එකෙන් පිටත JavaScript run කරන program එකක්. පුහුණු කඩේට මේක ඕනේ. | [9 වෙනි පාඩම](<2. First Tests with k6/09-get-ready.md>) |
| **Non-functional requirement (NFR)** | System එක කරන්නේ *මොකක්ද* කියලා නෙවෙයි, ඒක *කොච්චර හොඳට* කරන්න ඕනෙද කියන නීතියක්. වේගය, ආරක්ෂාව වගේ. | [5 වෙනි පාඩම](<1. Fundamentals of Performance Testing/05-goals-sli-slo-sla.md>) |

## O

| වචනය | සරල තේරුම | තව කියවන්න |
|---|---|---|
| **Open workload** | System එක කොච්චර හෙමින් වුණත්, අලුත් users දිගටම එනවා | [4 වෙනි පාඩම](<1. Fundamentals of Performance Testing/04-workload-modelling.md>) |
| **Outage** | Service එකක් නැවතිලා තියෙන කාලයක් | |

## P

| වචනය | සරල තේරුම | තව කියවන්න |
|---|---|---|
| **p50, p95, p99** | Requests වලින් 50%ක්, 95%ක් නැත්නම් 99%ක් ඉවර වෙන්න ගිය වෙලාව | [2 වෙනි පාඩම](<1. Fundamentals of Performance Testing/02-key-metrics.md>) |
| **Pacing** | එක iteration එකක් පටන් ගත්ත වෙලාවේ ඉඳන් ඊළඟ එක පටන් ගන්නකම් තියන ස්ථිර කාලයක්. Load එක පාලනය කරන්න පාවිච්චි කරනවා. | |
| **Peak load** | ඔබ බලාපොරොත්තු වෙන කාර්යබහුලම මට්ටම | [3 වෙනි පාඩම](<1. Fundamentals of Performance Testing/03-types-of-performance-tests.md#load-testing>) |
| **Percentile** | p50, p95, p99 බලන්න | [2 වෙනි පාඩම](<1. Fundamentals of Performance Testing/02-key-metrics.md>) |
| **Postmortem** | වැරදුණේ මොකක්ද, ආයෙත් එහෙම වෙන එක නවත්වන්නේ කොහොමද කියලා ලියපු විස්තරයක් | |
| **Production** | ඇත්තම users පාවිච්චි කරන system එක | [6 වෙනි පාඩම](<1. Fundamentals of Performance Testing/06-testing-process.md>) |
| **Profiling** | වැඩියෙන්ම වෙලාව නැත්නම් memory යන්නේ code එකේ මොන කොටස්වලටද කියලා මනින එක | [7 වෙනි පාඩම](<1. Fundamentals of Performance Testing/07-bottlenecks-and-results.md>) |

## Q

| වචනය | සරල තේරුම | තව කියවන්න |
|---|---|---|
| **Query** | Database එකකින් අහන ප්‍රශ්නයක් | |
| **Queue (පෝලිම)** | තමන්ගේ වාරය එනකම් බලාගෙන ඉන්න requests | [1 වෙනි පාඩම](<1. Fundamentals of Performance Testing/01-what-is-performance-testing.md>) |

## R

| වචනය | සරල තේරුම | තව කියවන්න |
|---|---|---|
| **Ramp-down** | Test එක ඉවර වෙද්දී users ටිකෙන් ටික අයින් කරන එක | [13 වෙනි පාඩම](<2. First Tests with k6/13-load-test.md>) |
| **Ramp-up** | Test එක පටන් ගද්දී users ටිකෙන් ටික එකතු කරන එක | [4 වෙනි පාඩම](<1. Fundamentals of Performance Testing/04-workload-modelling.md>) |
| **Regression** | කලින් හොඳට තිබිලා, වෙනසක් කළාට පස්සේ නරක් වුණු දෙයක් | [16 වෙනි පාඩම](<2. First Tests with k6/16-run-automatically.md>) |
| **Release** | Users ලාට දෙන, system එකක අලුත් version එකක් | [16 වෙනි පාඩම](<2. First Tests with k6/16-run-automatically.md>) |
| **Request (ඉල්ලීම)** | මොකක් හරි කරන්න කියලා system එකකට යවන එක පණිවිඩයක් | |
| **Resource usage** | CPU, memory, disk සහ network කොච්චර පාවිච්චි වෙනවද කියන එක | [2 වෙනි පාඩම](<1. Fundamentals of Performance Testing/02-key-metrics.md>) |
| **Response time (ප්‍රතිචාර කාලය)** | Request එක යවපු වෙලාවේ ඉඳන් සම්පූර්ණ උත්තරය එනකම් යන කාලය | [2 වෙනි පාඩම](<1. Fundamentals of Performance Testing/02-key-metrics.md>) |
| **RPS** | Requests per second, ඒ කියන්නේ තත්පරයට requests ගාණ. Throughput මනින ක්‍රමයක්. | [2 වෙනි පාඩම](<1. Fundamentals of Performance Testing/02-key-metrics.md>) |

## S

| වචනය | සරල තේරුම | තව කියවන්න |
|---|---|---|
| **Saturation** | Resource එකක් සම්පූර්ණයෙන්ම පිරිලා, ඒ නිසා අලුත් වැඩවලට ඉන්න වෙනවා | [7 වෙනි පාඩම](<1. Fundamentals of Performance Testing/07-bottlenecks-and-results.md>) |
| **Scalability** | Resources එකතු කරලා වැඩි load එකක් දරන්න පුළුවන් බව | [3 වෙනි පාඩම](<1. Fundamentals of Performance Testing/03-types-of-performance-tests.md#scalability-testing>) |
| **Script** | හැම virtual user කෙනෙක්ම කරන්න ඕනේ දේ ලියලා තියෙන file එක | [10 වෙනි පාඩම](<2. First Tests with k6/10-first-script.md>) |
| **Server** | Requests වලට උත්තර දෙන පරිගණකයක් | |
| **SLA** | පාරිභෝගිකයන්ට දෙන පොරොන්දුවක්, කැඩුවොත් දඩයක් තියෙනවා | [5 වෙනි පාඩම](<1. Fundamentals of Performance Testing/05-goals-sli-slo-sla.md>) |
| **SLI** | ඔබ ඇත්තටම මැනපු ගාණ | [5 වෙනි පාඩම](<1. Fundamentals of Performance Testing/05-goals-sli-slo-sla.md>) |
| **SLO** | ඔබම ඔබට දාගත්ත ඉලක්කය | [5 වෙනි පාඩම](<1. Fundamentals of Performance Testing/05-goals-sli-slo-sla.md>) |
| **Smoke test** | මූලික දේවල් වැඩ කරනවද බලන හරිම පොඩි test එකක් | [3 වෙනි පාඩම](<1. Fundamentals of Performance Testing/03-types-of-performance-tests.md#smoke-testing>) |
| **Soak test** | හෙමින් ලොකු වෙන ප්‍රශ්න හොයාගන්න, පැය ගාණක් සාමාන්‍ය load එක දෙන test එකක් | [3 වෙනි පාඩම](<1. Fundamentals of Performance Testing/03-types-of-performance-tests.md#soak-testing-endurance-testing>) |
| **Spike test** | Users ගාණ එකපාරටම ගොඩක් වැඩි කරන test එකක් | [3 වෙනි පාඩම](<1. Fundamentals of Performance Testing/03-types-of-performance-tests.md#spike-testing>) |
| **Stage** | Load test එකක එක කොටසක්. උදාහරණයක් විදිහට, තත්පර 30කින් users 60ට යන එක. | [13 වෙනි පාඩම](<2. First Tests with k6/13-load-test.md>) |
| **Status code** | හැම උත්තරයක්ම පටන් ගන්න ඉලක්කම: 200 කියන්නේ හරි, 404 කියන්නේ පිටුව නෑ, 503 කියන්නේ වැඩ වැඩියි | [11 වෙනි පාඩම](<2. First Tests with k6/11-smoke-test.md>) |
| **Steady state** | Test එකේ load එක වෙනස් වෙන්නේ නැති කොටස. මනින්න ඕනේ මෙතනදී. | [6 වෙනි පාඩම](<1. Fundamentals of Performance Testing/06-testing-process.md>) |
| **Stress test** | System එක හැසිරෙන හැටි බලන්න, බලාපොරොත්තු වෙන peak එකට වඩා load එකක් දෙන test එකක් | [3 වෙනි පාඩම](<1. Fundamentals of Performance Testing/03-types-of-performance-tests.md#stress-testing>) |

## T

| වචනය | සරල තේරුම | තව කියවන්න |
|---|---|---|
| **Tag** | ප්‍රතිඵල පිටුවෙන් පිටුවට වෙන් කරලා බලන්න, request එකකට දාන නමක් | [12 වෙනි පාඩම](<2. First Tests with k6/12-realistic-users.md>) |
| **Tail latency** | හෙමින්ම එන requests ටික, p99 එකටත් එහා තියෙන ඒවා වගේ | [2 වෙනි පාඩම](<1. Fundamentals of Performance Testing/02-key-metrics.md>) |
| **Terminal** | Commands type කරන window එක | [9 වෙනි පාඩම](<2. First Tests with k6/09-get-ready.md>) |
| **Test data** | Virtual users පාවිච්චි කරන වචන, බඩු සහ accounts | [12 වෙනි පාඩම](<2. First Tests with k6/12-realistic-users.md>) |
| **Think time** | කෙනෙක් කියවද්දී නැත්නම් type කරද්දී ගන්න විරාමය | [4 වෙනි පාඩම](<1. Fundamentals of Performance Testing/04-workload-modelling.md>) |
| **Thread** | Program එකක් ඇතුළේ ඉන්න එක වැඩකාරයෙක් වගේ. Threads වැඩි වුණාම දේවල් ගොඩක් එකවර කරන්න පුළුවන්, ඒත් ඒකටත් සීමාවක් තියෙනවා. | [3 වෙනි පාඩම](<1. Fundamentals of Performance Testing/03-types-of-performance-tests.md#aws-kinesis-outage-එක-2020>) |
| **Threshold** | Pass ද, fail ද කියලා තීරණය කරන්න test tool එකේ දාන සීමාවක් | [11 වෙනි පාඩම](<2. First Tests with k6/11-smoke-test.md>) |
| **Throughput** | තත්පරයකට ඉවර කරන වැඩ ප්‍රමාණය | [2 වෙනි පාඩම](<1. Fundamentals of Performance Testing/02-key-metrics.md>) |
| **Thundering herd** | හරිම ලොකු requests ගාණක් එකම මොහොතේ කඩාගෙන එන එක | [7 වෙනි පාඩම](<1. Fundamentals of Performance Testing/07-bottlenecks-and-results.md#robinhood-සහ-thundering-herd-2020>) |
| **Timeout** | ඕනෑවට වඩා වෙලා බලාගෙන ඉඳලා අතහරින එක | |
| **Transaction** | එකට මනින පියවර කිහිපයක්, login වෙන එක නැත්නම් checkout කරන එක වගේ | |
| **TTFB** | Time to first byte. උත්තරයේ පළවෙනි කෑල්ල එනකම් යන වෙලාව. | [2 වෙනි පාඩම](<1. Fundamentals of Performance Testing/02-key-metrics.md>) |

## U

| වචනය | සරල තේරුම | තව කියවන්න |
|---|---|---|
| **Uptime** | Service එක වැඩ කරන වෙලාව | [5 වෙනි පාඩම](<1. Fundamentals of Performance Testing/05-goals-sli-slo-sla.md>) |

## V

| වචනය | සරල තේරුම | තව කියවන්න |
|---|---|---|
| **Vertical scaling** | තව ලොකු machine එකක් පාවිච්චි කරන එක (scale up) | [3 වෙනි පාඩම](<1. Fundamentals of Performance Testing/03-types-of-performance-tests.md#scalability-testing>) |
| **Virtual user (VU)** | Testing tool එකෙන් හදන බොරු user කෙනෙක් | [4 වෙනි පාඩම](<1. Fundamentals of Performance Testing/04-workload-modelling.md>) |
| **Volume test** | Data ගොඩක් එක්ක කරන test එකක් | [3 වෙනි පාඩම](<1. Fundamentals of Performance Testing/03-types-of-performance-tests.md#volume-testing>) |

## W

| වචනය | සරල තේරුම | තව කියවන්න |
|---|---|---|
| **Warm-up** | මනින්න කලින් caches පිරෙන්න දෙන, මුලින්ම තියෙන කෙටි කාලයක් | |
| **Web dashboard** | k6 test එකක් යද්දී, ඒකේ charts පෙන්වන පිටුවක් | [14 වෙනි පාඩම](<2. First Tests with k6/14-read-the-results.md>) |
| **Workflow** | CI service එකක් කරන්න ඕනේ පියවර ලියලා තියෙන file එකක් | [16 වෙනි පාඩම](<2. First Tests with k6/16-run-automatically.md>) |
| **Workload model** | System එක පාවිච්චි කරන්නේ කවුද, එයාලා කරන්නේ මොනවද, කොච්චර නිතරද කියන විස්තරය | [4 වෙනි පාඩම](<1. Fundamentals of Performance Testing/04-workload-modelling.md>) |
