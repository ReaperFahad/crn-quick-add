/*
 * CRN Quick Add
 *
 * Fills the "Enter CRNs" tab of a Banner 9 "Register for Classes" page:
 * types each CRN, presses "Add to Summary", waits until it lands, and,
 * if asked, presses Submit once at the end.
 *
 * It runs only inside the page you click it on. It sends nothing anywhere
 * and reads nothing but that page.
 *
 * index.html turns this function into the bookmark button with
 * crnQuickAdd.toString(), so the function must stand alone: no names from
 * outside it, no line comments inside it, and a semicolon after every
 * statement.
 */
async function crnQuickAdd(options) {
  'use strict';
  const opts = options || {};
  const lang = opts.lang === 'ar' ? 'ar' : 'en';
  const crns = Array.from(new Set((opts.crns || []).map(c => String(c).trim()))).filter(c => /^\d{3,8}$/.test(c));
  const autoSubmit = opts.submit !== false;

  const T = {
    en: {
      title: 'CRN Quick Add',
      none: 'This button has no CRNs in it. Make a new one on the CRN Quick Add page.',
      start: 'Adding {n} CRNs…',
      noBox: 'Can\u2019t find the CRN box. Open Register for Classes, then the Enter CRNs tab, and click again.',
      added: '{crn} added',
      unsure: '{crn}: no sign it was added. Check the summary.',
      check: 'Done adding. Check the summary, then press Submit yourself.',
      nothing: 'Nothing was added, so Submit was not pressed.',
      submitting: 'Pressing Submit…',
      submitted: 'Submit pressed. Read the Status column in the summary: any errors show there.',
      noSubmit: 'Couldn\u2019t find Submit. Press it yourself.',
      close: 'Close'
    },
    ar: {
      title: 'إضافة CRN السريعة',
      none: 'لا توجد أرقام CRN في هذا الزر. اصنع زرًا جديدًا من صفحة إضافة CRN السريعة.',
      start: 'جارٍ إضافة {n} من أرقام CRN…',
      noBox: 'لم أجد خانة CRN. افتح «التسجيل في المقررات» ثم تبويب «أدخل الأرقام المرجعية للمقررات» واضغط الزر مرة أخرى.',
      added: 'أُضيف {crn}',
      unsure: '{crn}: لم يظهر أنه أُضيف. تحقّق من الملخص.',
      check: 'انتهت الإضافة. راجع الملخص ثم اضغط «تنفيذ» بنفسك.',
      nothing: 'لم تُضف أي مادة، لذلك لم يُضغط «تنفيذ».',
      submitting: 'جارٍ الضغط على «تنفيذ»…',
      submitted: 'تم الضغط على «تنفيذ». اقرأ عمود «الحالة» في الملخص: الأخطاء تظهر هناك.',
      noSubmit: 'لم أجد زر «تنفيذ». اضغطه بنفسك.',
      close: 'إغلاق'
    }
  }[lang];

  if (window.__crnQuickAddBusy) { return; }
  window.__crnQuickAddBusy = true;

  const old = document.getElementById('crn-quick-add-status');
  if (old) { old.remove(); }
  const box = document.createElement('div');
  box.id = 'crn-quick-add-status';
  box.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
  box.setAttribute('role', 'status');
  box.style.cssText = 'position:fixed;top:12px;' + (lang === 'ar' ? 'left' : 'right') + ':12px;z-index:2147483647;' +
    'width:320px;max-width:calc(100vw - 24px);padding:12px 14px;background:#fff;color:#1a1a1a;' +
    'border:1px solid #c9ced6;border-radius:10px;box-shadow:0 8px 28px rgba(0,0,0,.2);' +
    'font:14px/1.55 "Segoe UI",Tahoma,system-ui,Arial,sans-serif;text-align:start;';
  const head = document.createElement('div');
  head.style.cssText = 'display:flex;justify-content:space-between;align-items:center;font-weight:700;margin-bottom:6px;';
  head.textContent = T.title;
  const x = document.createElement('button');
  x.type = 'button';
  x.textContent = '\u00d7';
  x.setAttribute('aria-label', T.close);
  x.style.cssText = 'border:0;background:none;font-size:20px;line-height:1;cursor:pointer;color:#555;padding:0 2px;';
  x.onclick = () => box.remove();
  head.appendChild(x);
  const list = document.createElement('div');
  box.appendChild(head);
  box.appendChild(list);
  document.body.appendChild(box);
  const say = (text, kind) => {
    const line = document.createElement('div');
    line.textContent = text;
    line.style.color = { ok: '#137333', warn: '#9a5b00', bad: '#c5221f' }[kind] || '#1a1a1a';
    list.appendChild(line);
  };

  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const waitFor = async (test, ms) => {
    const end = Date.now() + ms;
    for (;;) {
      const got = test();
      if (got) { return got; }
      if (Date.now() > end) { return null; }
      await sleep(100);
    }
  };
  const shown = el => {
    if (!el || !el.isConnected) { return false; }
    const s = getComputedStyle(el);
    const r = el.getBoundingClientRect();
    return s.display !== 'none' && s.visibility !== 'hidden' && r.width > 0 && r.height > 0;
  };
  const usable = el => shown(el) && !el.disabled && el.getAttribute('aria-disabled') !== 'true';
  const text = el => String(el.value || el.textContent || '').trim();
  const label = el => [text(el), el.getAttribute('aria-label'), el.title, el.id, el.name].join(' ').toLowerCase();
  const NEVER = /sign ?out|log ?out|الخروج|cancel|إلغاء|الغاء|drop|إسقاط|اسقاط|حذف|remove|delete|clear|مسح|plan|خطة|another|أخرى|اخرى|آخر/i;
  const buttons = root => Array.from(root.querySelectorAll('button, input[type="button"], input[type="submit"]'))
    .filter(b => usable(b) && !box.contains(b) && !NEVER.test(label(b)));

  const scope = () => document.getElementById('tabs-enterCRN') || document;
  const crnBox = () => {
    const boxes = Array.from(scope().querySelectorAll('input[type="text"], input[type="tel"], input[type="number"], input:not([type])'))
      .filter(e => /crn/i.test([e.placeholder, e.name, e.id, e.getAttribute('aria-label')].join(' ')) && usable(e) && !e.readOnly);
    return boxes.find(e => e.value.trim() === '') || boxes[0] || null;
  };
  const addButton = () => {
    const known = document.getElementById('addCRNbutton');
    if (usable(known)) { return known; }
    const all = buttons(scope());
    return all.find(b => /summary|ملخص/.test(label(b))) || all.find(b => /add|إضافة|اضافة|أضف|اضف/.test(label(b))) || null;
  };
  const submitButton = () => {
    const known = document.getElementById('saveButton');
    if (known) { return usable(known) ? known : null; }
    const all = buttons(document);
    return all.find(b => /\bsubmit\b|تنفيذ|إرسال|ارسال/.test(label(b))) ||
      all.find(b => /\bsave\b|حفظ/.test(label(b))) ||
      all.find(b => text(b) === 'تسجيل') || null;
  };
  const setValue = (el, value) => {
    const d = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value');
    if (d && d.set) { d.set.call(el, value); } else { el.value = value; }
    el.dispatchEvent(new Event('input', { bubbles: true }));
    el.dispatchEvent(new Event('change', { bubbles: true }));
  };
  const countOnPage = crn => Array.from(document.body.getElementsByTagName('*'))
    .filter(e => e.childElementCount === 0 && !box.contains(e) && (e.textContent || '').trim() === crn).length;

  try {
    if (!crns.length) { say(T.none, 'bad'); return; }
    say(T.start.replace('{n}', crns.length));

    const tab = document.getElementById('enterCRNs-tab');
    if (tab) { tab.click(); }
    if (!(await waitFor(crnBox, 5000))) { say(T.noBox, 'bad'); return; }

    const added = [];
    let unsure = 0;
    for (const crn of crns) {
      const input = await waitFor(crnBox, 4000);
      if (!input) { say(T.noBox, 'bad'); break; }
      const before = countOnPage(crn);
      setValue(input, '');
      input.focus();
      setValue(input, crn);
      const add = addButton();
      if (add) {
        add.click();
      } else {
        input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', code: 'Enter', bubbles: true }));
        input.dispatchEvent(new KeyboardEvent('keyup', { key: 'Enter', code: 'Enter', bubbles: true }));
      }
      const ok = await waitFor(() => !input.isConnected || input.value.trim() === '' || countOnPage(crn) > before, 6000);
      if (ok) {
        added.push(crn);
        say(T.added.replace('{crn}', crn), 'ok');
      } else {
        unsure += 1;
        say(T.unsure.replace('{crn}', crn), 'warn');
        if (input.isConnected && input.value.trim() === crn) { setValue(input, ''); }
      }
    }

    if (!autoSubmit) { say(T.check); return; }
    if (!added.length) { say(T.nothing, 'bad'); return; }

    await waitFor(() => added.every(c => countOnPage(c) > 0), 8000);
    await sleep(300);
    say(T.submitting);
    const submit = await waitFor(submitButton, 8000);
    if (!submit) { say(T.noSubmit, 'bad'); return; }
    submit.click();
    say(T.submitted, unsure ? 'warn' : 'ok');
  } finally {
    window.__crnQuickAddBusy = false;
  }
}
