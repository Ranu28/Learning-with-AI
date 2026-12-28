# 11. Checks එක්ක smoke test එකක්

> **එක පේළියකින්:** ලොකු test එකකට කලින්, users එක්කෙනෙක් දෙන්නෙක් දාලා, වැදගත් පිටු වැඩද, හරි දේ පෙන්වනවද කියලා බලනවා.

පෙර: [ඔබේ පළවෙනි k6 script එක](10-first-script.md) | [වචන මාලාව](../Terminology.md) | ඊළඟ: [ඇත්තම users වගේ test එකක්](12-realistic-users.md)

## සරල අදහස

ඔබ 200 දෙනෙකුට කෑම හැදුවා. බෙදන්න කලින් එක හැන්දක් රස බලනවා. ලුණු නැත්නම්, ඒක දැනගන්න එක හැන්දක් ඇති. පිඟන් 200ක් බෙදනකම් ඉන්න ඕනේ නෑ.

Smoke test එක තමයි ඒ හැන්ද. Users ගොඩක් එක්ක වේගවත්ද කියලා ඒකෙන් අහන්නේ නෑ. ඒකෙන් අහන්නේ මේක වැඩ කරනවද, මගේ script එක හරිද කියලයි.

## මේක හරි පිටුවද?

Server එකකින් එන හැම උත්තරයක්ම පටන් ගන්නේ **status code** එකකින්:

| Code | තේරුම |
|---|---|
| 200 | හරි |
| 404 | මේ පිටුව නෑ |
| 500 | Server එක ඇතුළේ මොකක් හරි කැඩුණා |
| 503 | Server එකට වැඩ වැඩියි, නැත්නම් දැනට වහලා |

ඒත් code එක විතරක් මදි. Server එකක් 200, ඒ කියන්නේ "ඔක්කොම හරි" කියන ගමන්, පිටුවේ පෙන්වන්නේ "මොකක් හරි වැරදුණා" කියලා වෙන්න පුළුවන්. ඒ නිසා දේවල් දෙකක් බලන්න: code එකත්, පිටුවේ තියෙන වචනත්.

k6 වලදී මේකට කියන්නේ **check** එකක් කියලා. මේ කොටස [smoke.js](../../practice/smoke.js) එකෙන්:

```js
const product = http.get("http://localhost:3000/products/17");
check(product, {
  "product: status is 200": (r) => r.status === 200,
  "product: shows the right tea": (r) => r.body.includes("Ginger Tea 100 g"),
});
```

`r` කියන්නේ server එකෙන් ආපු උත්තරය. `r.status` කියන්නේ code එක. `r.body` කියන්නේ පිටුවේ තියෙන අකුරු.

## Checks වලින් ගණන් කරනවා, thresholds වලින් තීරණය කරනවා

Check එකක් fail වුණාම, k6 ඒක ගණන් කරලා ඉස්සරහට යනවා. Test එක fail වෙන්නේ නෑ. Pass ද, fail ද කියලා පැහැදිලිව දැනගන්න නම්, **threshold** එකක් ඕනේ:

```js
export const options = {
  vus: 2,
  duration: "1m",
  thresholds: {
    checks: ["rate==1"],              // every check must pass
    http_req_duration: ["p(95)<500"], // 95% of answers within 500 ms
  },
};
```

මේකේ thresholds දෙකක් තියෙනවා: හැම check එකක්ම pass වෙන්න ඕනේ, උත්තරවලින් 95%ක් 500 ms ඇතුළත එන්න ඕනේ.

| | Check | Threshold |
|---|---|---|
| අහන ප්‍රශ්නය | මේ එක උත්තරය හරිද? | මුළු test එකම ඇති තරම් හොඳද? |
| උදාහරණය | පිටුවේ "Ginger Tea 100 g" තියෙනවා | උත්තරවලින් 95%ක් 500 ms ඇතුළත |
| Fail වුණාම | k6 ගණන් කරලා ඉස්සරහට යනවා | Test එකම fail කියලා ලකුණු වෙනවා |

**මතක තියාගන්න:** threshold එකක් නැත්නම්, pass එකකුත් නෑ, fail එකකුත් නෑ.

## හොඳ කඩේ test කරමු

```powershell
k6 run smoke.js
```

විනාඩියකට පස්සේ:

```console
  █ THRESHOLDS

    checks
    ✓ 'rate==1' rate=100.00%

    http_req_duration
    ✓ 'p(95)<500' p(95)=27.76ms

  █ TOTAL RESULTS

    ✓ home: status is 200
    ✓ home: shows the welcome text
    ✓ product: status is 200
    ✓ product: shows the right tea
```

## දැන් කඩේ අවුල් කරමු

ඊයේ රෑ කවුරුහරි අලුත් version එකක් දැම්මා කියලා හිතන්න. ඒකේ වැරැද්දක් තියෙනවා. `Ctrl+C` ඔබලා කඩේ නවත්වන්න, අවුල් version එක අරින්න, smoke test එක ආයෙත් කරන්න:

```powershell
node shop.js --problem
```

```console
  █ THRESHOLDS

    checks
    ✗ 'rate==1' rate=75.00%

    http_req_duration
    ✓ 'p(95)<500' p(95)=1.55ms

  █ TOTAL RESULTS

    ✓ home: status is 200
    ✓ home: shows the welcome text
    ✓ product: status is 200
    ✗ product: shows the right tea
      ↳  0% — ✓ 0 / ✗ 60
```

Status code එක තාම 200යි. ප්‍රශ්නය අහු වුණේ පිටුවේ වචන බලපු check එකට විතරයි.

වේගයත් බලන්න. Error page එක ඇත්තම පිටුවට වඩා ගොඩක් **වේගවත්**, මොකද කඩේ දැන් database එකෙන් අහන්නේ නෑ:

![මැනපු වෙලාවල්: හරි product පිටුවට 27 ms යනවා, error එක තියෙන වැරදි පිටුවට 1 ms විතරයි](images/fast-but-wrong.png)

වේගයයි status codes යි විතරක් බැලුවොත්, අවුල් කඩේ හොඳ කඩේට වඩා හොඳට පේනවා.

## Pass ද, fail ද කියලා program එකකට කියන්නේ කොහොමද?

ඔබ සාරාංශය කියවනවා. වෙන programs කියවන්නේ **exit code** එක. ඒක, හැම program එකක්ම නවතිද්දී ඉතුරු කරලා යන ඉලක්කමක්.

```powershell
k6 run smoke.js
$LASTEXITCODE
```

`0` කියන්නේ pass. `99` කියන්නේ threshold එකක් fail. 16 වෙනි පාඩමේදී, පරිගණකයක් මේ ඉලක්කම බලලා තනියෙන්ම තීරණයක් ගන්නවා.

## Smoke test එකක තියෙන්න ඕනේ මොනවද?

- Home, search, pay වගේ, හැම වෙලේම වැඩ කරන්නම ඕනේ පිටු
- Users එක්කෙනෙක් දෙන්නෙක්, විනාඩි 1 ඉඳන් 5 වෙනකම්
- හැම පිටුවකම වචන බලන check එකක්
- අඩුම ගාණේ එක threshold එකක්

අලුත් version එකක් දාපු හැම වෙලේම මේක කරන්න. ලොකු test එකකට කලිනුත් කරන්න.

## ඇත්තටම වුණු සිද්ධියක්

### Steam එකේ වෙන අයගේ පිටු පෙනුණු හැටි (2015)

- **මොකද වුණේ:** Steam කියන්නේ games විකුණන online කඩයක්. 2015 නත්තල් දවසේ ඒකට ගිය සමහර අයට පෙනුණේ *වෙන* අයට හදපු පිටු. උදාහරණයක් විදිහට, වෙන කෙනෙක්ගේ account පිටුව. Users 34,000ක් විතර දෙනෙක්ගේ පිටුවලට මෙහෙම වුණා වෙන්න පුළුවන්.
- **හේතුව:** ඒ වෙලාවේ Steam එකට ප්‍රහාරයක් ඇවිත් තිබුණා. වෙනදාට වඩා ගොඩක් traffic ආවා. Servers බේරගන්න, එයාලත් එක්ක වැඩ කරන සමාගමක් caching දැම්මා. ඒ කියන්නේ, save කරලා තියෙන පිටු පිටපත් යවන එකයි. ඒත් එක setting එකක් වැරදියි. ඒ නිසා login වෙලා හිටපු අයගේ පෞද්ගලික පිටුත් save වුණා. ඒවා වෙන අයට පෙනුණා.
- **ඉගෙන ගන්න දේ:** පිටුව වෙන කෙනෙක්ගේද කියලා, වේගයෙන්වත් status code එකෙන්වත් දැනගන්න බෑ. System එකක් වේගවත් කරන්න මොකක් හරි වෙනස් කළාම, හැම user කෙනෙකුටම තාම *හරි* පිටුව එනවද කියලා බලන්න.
- **මූලාශ්‍රය:** [Valve, Steam එක හදපු සමාගම](https://store.steampowered.com/news/19852/) (ඉංග්‍රීසි)

## ඔබම පරීක්ෂා කරලා බලන්න

1. Check එකකයි threshold එකකයි වෙනස මොකක්ද?
2. Product පිටුවක් 1 ms වලින් එනවා, status එක 200යි. ඒක නරක ආරංචියක් වෙන්න පුළුවන් ඇයි?
3. Smoke test එක කරන්නේ load test එකට පස්සේ නෙවෙයි, කලින්. ඒ ඇයි?

<details>
<summary>උත්තර බලන්න</summary>

1. Check එකකින් බලන්නේ එක උත්තරයක්. Threshold එකකින් මුළු test එකම බලලා, pass ද fail ද කියලා තීරණය කරනවා.
2. ඒක error page එකක් වෙන්න පුළුවන්. Error pages ගොඩක් වෙලාවට ඇත්තම පිටුවලට වඩා වේගවත්. පිටුවේ වචන බලන්න.
3. පිටුවක් හරි script එක හරි කැඩිලා නම්, ලොකු test එකේ ප්‍රතිඵලවලින් වැඩක් නෑ. Smoke test එකෙන් ඒක විනාඩියකින් දැනගන්න පුළුවන්.

</details>
