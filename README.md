# CRN Quick Add

**[العربية](#ar)**

> Free, made by a student. **[Following me on GitHub](https://github.com/ReaperFahad) supports me.**

One click adds all your CRNs on a Banner 9 **Register for Classes** page, and presses Submit for you.

## [Open CRN Quick Add](https://reaperfahad.github.io/crn-quick-add/)

Free, nothing to install, works on a computer (Chrome, Edge, Brave, Firefox).

---

## How to use it

### Step 1: Make your button (once, 2 minutes)

1. Open **[the CRN Quick Add page](https://reaperfahad.github.io/crn-quick-add/)**.
2. Type your CRNs in the box, with spaces or commas between them. Each one shows up as a bubble underneath; check they are right.
3. Leave **Press Submit for me after adding them** ticked.
4. Hold the blue **Add my CRNs** button and drop it on your **bookmarks bar**, the strip under the address bar.
   - Can't see the bookmarks bar? Press `Ctrl` + `Shift` + `B` (Mac: `Cmd` + `Shift` + `B`).
   - Clicking the button on that page does nothing. It has to be dragged.

<img src="docs/page-en.png" width="560" alt="Type your CRNs, then drag the blue Add my CRNs button to the bookmarks bar">

Your CRNs are now inside that bookmark. The page also remembers them on your device, so you can come back and change them.

### Step 2: Practise (if your registration page is open)

Do this once so registration day holds no surprises.

1. On the CRN Quick Add page, **untick** Press Submit. The button turns into **Practice run**: drag it to the bookmarks bar too.
2. Log in to your university's registration, open **Register for Classes**, pick a term, and click the **Enter CRNs** tab.
3. Click **Practice run** in your bookmarks bar. Your CRNs appear in the summary one by one, and a small box in the corner shows each one.
4. Nothing is registered, because Submit was not pressed. Press **Remove** on the rows, or just close the page.
5. Delete **Practice run** from the bookmarks bar (right-click it, then Delete), so only the real button is left.

If the registration page isn't open to you yet, skip this step.

### Step 3: Registration day

1. Log in **a few minutes early**. Open **Register for Classes**, choose the term, and go to the **Enter CRNs** tab.
2. The moment registration opens, click **Add my CRNs** in your bookmarks bar, **once**.
3. Watch the box in the corner:

   <img src="docs/status-en.png" width="350" alt="The status box: each CRN added, then Submit pressed">

4. When it says *Submit pressed*, the page shows **Saved successfully** at the top. Read the **Status** column in the summary: every course should say **Registered**. A closed section or a time clash shows there: pick another section and add it by hand.

Here is a real registration page after one click, in Arabic (the student's details are hidden):

<img src="docs/real-page-ar.png" width="800" alt="A real registration page after one click: the Enter CRNs tab, the Add my CRNs bookmark, the Saved successfully message, and every course Registered">

1. The **Enter CRNs** tab (أدخل الأرقام المرجعية للمقررات). Open it first.
2. Your **Add my CRNs** bookmark (أضف موادي in Arabic). Click it once: it adds every CRN and presses Submit (تنفيذ) by itself.
3. **Saved successfully** (تم الحفظ بنجاح).
4. The **Status** column (الحالة): every course says **Registered** (مسجل).

Click it once and let it finish. A second click while it is working is ignored.

---

## What the box says

| Message | What it means | What to do |
| --- | --- | --- |
| 20145 added | The CRN went into the summary. | Nothing. |
| 20145: no sign it was added | The page didn't take it: a wrong CRN, a course you already have, or the page was slow. | Read the page's own error message, check the number, and add it by hand. |
| Can't find the CRN box | You're not on the **Enter CRNs** tab, or the page hasn't finished loading. | Open the tab, wait a second, click again. |
| Nothing was added, so Submit was not pressed | None of the CRNs went in. | Check your numbers on the CRN Quick Add page. |
| Couldn't find Submit | The page looks different from what it expects. | Press Submit yourself. |
| *(no box appears at all)* | The bookmark didn't run, or you clicked it on another page. | Make sure you're on the registration page, or use the paste method below. |

## Questions

**My CRNs changed.** Open the page, fix them, delete your old bookmark and drag a new one. The CRNs live inside the bookmark, so the old one still has the old numbers.

**I can't drag the button.** Under the button, open **Can't drag it? Paste the code instead** and press **Copy code**. On the registration page press `F12`, open the **Console** tab, paste, and press `Enter`. The first time, Chrome asks you to type `allow pasting` first.

**My friend takes the same sections.** On the page, press **Copy link with my CRNs** and send that link. It opens with your CRNs already filled in.

**Does it work on a phone?** No, only on a computer.

**Does it work at my university?** It is made for Banner 9 registration pages, the ones with an **Enter CRNs** tab (in Arabic: أدخل الأرقام المرجعية للمقررات). If yours is different, try a practice run first.

**Is it allowed?** It presses the same buttons you would, once per click, and never refreshes or retries on its own. Still, check your university's rules on registration tools before you use it.

## Is it safe?

- The button runs only in your browser, on the page you click it on. It sends nothing anywhere and collects nothing.
- Your CRNs are saved on your own device only. The page counts visits and buttons made (no cookies, never your CRNs), so I can see how many people it helps.
- All the code that runs is in [quick-add.js](quick-add.js), under 200 lines. Read it, or ask someone you trust to.
- It never presses Sign out, Remove, Drop or Cancel, and it doesn't press Submit if nothing was added.
- **Get the button from [the page](https://reaperfahad.github.io/crn-quick-add/) only.** Never paste registration code that a stranger sends you: fake copies could steal your login.

## Sharing it

Send friends **the page link**, not your bookmark. Everyone types their own CRNs.

```
https://reaperfahad.github.io/crn-quick-add/
```

---

<a name="ar"></a>

<div dir="rtl">

# إضافة CRN السريعة

> مجاني ومن صنع طالب. **[متابعتك لي على GitHub](https://github.com/ReaperFahad) تدعمني.**

ضغطة واحدة تضيف كل أرقام CRN في صفحة **التسجيل في المقررات** في نظام Banner 9، وتضغط **تنفيذ** عنك.

## [افتح إضافة CRN السريعة](https://reaperfahad.github.io/crn-quick-add/)

مجاني، لا يحتاج تثبيت، ويعمل على الكمبيوتر (Chrome وEdge وBrave وFirefox).

---

## طريقة الاستخدام

### الخطوة 1: اصنع زرّك (مرة واحدة، دقيقتان)

1. افتح **[صفحة إضافة CRN السريعة](https://reaperfahad.github.io/crn-quick-add/)**.
2. اكتب أرقام CRN في الخانة، وافصل بينها بمسافة أو فاصلة. يظهر كل رقم في فقاعة تحتها؛ تأكد أنها صحيحة.
3. اترك خيار **اضغط «تنفيذ» عني بعد إضافتها** مفعّلًا.
4. اضغط على الزر الأزرق **أضف موادي** مع الاستمرار، ثم أفلته على **شريط الإشارات المرجعية** تحت شريط العنوان.
   - الشريط غير ظاهر؟ اضغط <span dir="ltr">`Ctrl` + `Shift` + `B`</span> (ماك: <span dir="ltr">`Cmd` + `Shift` + `B`</span>).
   - الضغط على الزر داخل تلك الصفحة لا يفعل شيئًا، يجب سحبه.

<img src="docs/page-ar.png" width="560" alt="اكتب أرقام CRN ثم اسحب الزر الأزرق أضف موادي إلى شريط الإشارات المرجعية">

صارت أرقامك داخل هذه الإشارة. والصفحة تتذكرها على جهازك أيضًا، فتستطيع الرجوع وتعديلها.

### الخطوة 2: جرّبه (إن كانت صفحة التسجيل مفتوحة)

افعلها مرة واحدة حتى لا تتفاجأ يوم التسجيل.

1. في صفحة إضافة CRN السريعة، **أزل علامة** اضغط «تنفيذ». يصير اسم الزر **تجربة**: اسحبه أيضًا إلى شريط الإشارات.
2. سجّل الدخول إلى نظام التسجيل في جامعتك، وافتح **التسجيل في المقررات**، واختر الفصل، ثم تبويب **أدخل الأرقام المرجعية للمقررات**.
3. اضغط **تجربة** في شريط الإشارات. تظهر أرقامك في الملخص واحدًا تلو الآخر، ومربع صغير في الزاوية يعرض كل رقم.
4. لم يُسجَّل شيء لأن «تنفيذ» لم يُضغط. أزل الصفوف من الملخص، أو أغلق الصفحة فقط.
5. احذف **تجربة** من شريط الإشارات (زر الفأرة الأيمن ثم حذف) حتى يبقى الزر الحقيقي وحده.

إن لم تكن صفحة التسجيل مفتوحة لك بعد، تخطَّ هذه الخطوة.

### الخطوة 3: يوم التسجيل

1. سجّل الدخول **قبل الموعد بدقائق**. افتح **التسجيل في المقررات**، واختر الفصل، ثم تبويب **أدخل الأرقام المرجعية للمقررات**.
2. لحظة فتح التسجيل، اضغط **أضف موادي** في شريط الإشارات، **مرة واحدة**.
3. راقب المربع في الزاوية:

   <img src="docs/status-ar.png" width="350" alt="مربع الحالة: كل رقم أُضيف ثم الضغط على تنفيذ">

4. عندما يظهر *تم الضغط على «تنفيذ»*، تظهر في أعلى الصفحة رسالة **تم الحفظ بنجاح**. اقرأ عمود **الحالة** في الملخص: كل مادة يجب أن تكون **مسجل**. الشعبة المغلقة أو تعارض الوقت يظهر هناك: اختر شعبة أخرى وأضفها بنفسك.

هكذا تبدو صفحة التسجيل الحقيقية بعد ضغطة واحدة (بيانات الطالب مخفية):

<img src="docs/real-page-ar.png" width="800" alt="صفحة تسجيل حقيقية بعد ضغطة واحدة: تبويب أدخل الأرقام المرجعية، إشارة أضف موادي، رسالة تم الحفظ بنجاح، وكل مادة مسجل">

1. تبويب **أدخل الأرقام المرجعية للمقررات**: افتحه أولًا.
2. إشارة **أضف موادي** في شريط الإشارات: اضغطها مرة واحدة، فتضيف كل الأرقام وتضغط «تنفيذ» وحدها.
3. رسالة **تم الحفظ بنجاح**.
4. عمود **الحالة**: كل مادة **مسجل**.

اضغطه مرة واحدة واتركه ينتهي. الضغطة الثانية أثناء عمله تُتجاهل.

---

## ماذا يعني كلام المربع

| الرسالة | معناها | ماذا تفعل |
| --- | --- | --- |
| أُضيف 20145 | دخل الرقم في الملخص. | لا شيء. |
| 20145: لم يظهر أنه أُضيف | الصفحة لم تقبله: رقم خاطئ، أو مادة مسجّلة عندك، أو الصفحة بطيئة. | اقرأ رسالة الخطأ في الصفحة، وتحقّق من الرقم، وأضفه بنفسك. |
| لم أجد خانة CRN | لست في تبويب **أدخل الأرقام المرجعية للمقررات**، أو الصفحة لم تكتمل. | افتح التبويب، انتظر ثانية، واضغط مرة أخرى. |
| لم تُضف أي مادة، لذلك لم يُضغط «تنفيذ» | لم يدخل أي رقم. | راجع أرقامك في صفحة إضافة CRN السريعة. |
| لم أجد زر «تنفيذ» | الصفحة مختلفة عن المتوقع. | اضغط «تنفيذ» بنفسك. |
| *(لا يظهر أي مربع)* | الإشارة لم تعمل، أو ضغطتها في صفحة أخرى. | تأكد أنك في صفحة التسجيل، أو استخدم طريقة اللصق في الأسفل. |

## أسئلة

**تغيّرت أرقامي.** افتح الصفحة، وعدّلها، واحذف الإشارة القديمة واسحب واحدة جديدة. الأرقام محفوظة داخل الإشارة، فالقديمة ما زالت بالأرقام القديمة.

**لا أستطيع سحب الزر.** تحت الزر افتح **لا تستطيع السحب؟ الصق الكود بدلًا من ذلك** واضغط **انسخ الكود**. في صفحة التسجيل اضغط `F12`، وافتح تبويب **Console**، والصق، ثم اضغط `Enter`. في المرة الأولى يطلب منك Chrome كتابة `allow pasting` أولًا.

**صديقي يأخذ نفس الشعب.** في الصفحة اضغط **انسخ رابطًا فيه أرقامي** وأرسل الرابط. يفتح وأرقامك مكتوبة فيه.

**هل يعمل على الجوال؟** لا، على الكمبيوتر فقط.

**هل يعمل في جامعتي؟** مصمم لصفحات تسجيل Banner 9، التي فيها تبويب **أدخل الأرقام المرجعية للمقررات** (أو Enter CRNs بالإنجليزية). إن كانت صفحتك مختلفة، جرّبه أولًا.

**هل هو مسموح؟** يضغط نفس الأزرار التي تضغطها أنت، مرة واحدة لكل ضغطة، ولا يحدّث الصفحة أو يعيد المحاولة وحده. ومع ذلك راجع أنظمة جامعتك بشأن أدوات التسجيل قبل استخدامه.

## هل هو آمن؟

- الزر يعمل داخل متصفحك فقط، في الصفحة التي تضغطه فيها. لا يرسل شيئًا لأي جهة ولا يجمع أي بيانات.
- أرقامك محفوظة على جهازك فقط. الصفحة تحسب الزيارات وعدد الأزرار المصنوعة (بلا كوكيز ودون أرقامك أبدًا)، لأعرف كم شخصًا استفاد منها.
- كل الكود الذي يعمل موجود في [quick-add.js](quick-add.js)، أقل من 200 سطر. اقرأه أو اطلب من شخص تثق به أن يقرأه.
- لا يضغط أبدًا تسجيل الخروج أو الحذف أو الإسقاط أو الإلغاء، ولا يضغط «تنفيذ» إذا لم يُضف شيء.
- **خذ الزر من [الصفحة](https://reaperfahad.github.io/crn-quick-add/) فقط.** لا تلصق أبدًا كود تسجيل يرسله لك شخص لا تعرفه: النسخ المزيّفة قد تسرق بيانات دخولك.

## شاركه

أرسل لأصدقائك **رابط الصفحة**، لا إشارتك المرجعية. كل شخص يكتب أرقامه.

```
https://reaperfahad.github.io/crn-quick-add/
```

</div>

---

## For developers

| File | What it is |
| --- | --- |
| `quick-add.js` | The code that runs on the registration page. The page turns it into the bookmark with `toString()`, so it must stand alone. |
| `index.html` | The page people open: CRNs in, bookmark out. Arabic and English. Served by GitHub Pages. |
| `test/mock-banner.html` | A stand-in registration page with the traps the script must avoid (Sign out before Submit, Remove buttons, a rejected CRN). |
| `test/check.cjs` | Makes a bookmark on `index.html` and runs it on the stand-in page. |
| `docs/` | The pictures in this README. |

```
npm install
npx playwright install chromium   # first time only
npm test
```

Found a Banner page it doesn't work on? Open an issue with the browser, the step where it stopped, and what the status box said. Never include your student ID, password, or screenshots that show them.

Not made by, or linked to, any university or Ellucian. MIT licence.
