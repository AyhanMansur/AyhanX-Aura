(() => {
  const ALL = ["IRR", "USD", "EUR", "GBP", "SEK"],
    CUR = ["IRR"],
    IS = ["Received", "Pending", "Partially Paid", "Cancelled"],
    PS = ["Planning", "In Progress", "Completed", "Cancelled"],
    XC = ["Hosting", "Domains", "Software", "Tools", "Other"],
    KEY = "ledger.v1";
  const NAV = [
    ["overview", "نمای کلی", 0],
    ["income", "درآمدها", 0],
    ["expenses", "هزینه‌ها", 0],
    ["clients", "مشتریان", 1],
    ["projects", "پروژه‌ها", 0],
    ["transactions", "تراکنش‌ها", 1],
    ["analytics", "گزارش‌ها", 1],
    ["settings", "تنظیمات", 1],
  ];
  const IC = {
    overview:
      '<rect x="3" y="3" width="7" height="9" rx="1.8"/><rect x="14" y="3" width="7" height="5" rx="1.8"/><rect x="14" y="12" width="7" height="9" rx="1.8"/><rect x="3" y="16" width="7" height="5" rx="1.8"/>',
    income:
      '<path d="M12 3v12m0 0l-4-4m4 4l4-4"/><path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/>',
    expenses:
      '<path d="M12 15V3m0 0L8 7m4-4l4 4"/><path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/>',
    clients:
      '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14.2a6.5 6.5 0 0 1 3.5 5.8"/>',
    projects:
      '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
    transactions:
      '<path d="M4 8h15m0 0l-3-3m3 3l-3 3"/><path d="M20 16H5m0 0l3-3m-3 3l3 3"/>',
    analytics: '<path d="M5 20v-8M12 20V5M19 20v-5"/>',
    settings:
      '<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>',
    more: '<circle cx="5" cy="12" r="1.7" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.7" fill="currentColor" stroke="none"/><circle cx="19" cy="12" r="1.7" fill="currentColor" stroke="none"/>',
  };
  const ico = (k) =>
    `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${IC[k]}</svg>`;
  const T = {
    Received: "دریافت‌شده",
    Pending: "در انتظار پرداخت",
    "Partially Paid": "پرداخت جزئی",
    Cancelled: "لغوشده",
    Planning: "برنامه‌ریزی",
    "In Progress": "در حال انجام",
    Completed: "تکمیل‌شده",
    Paid: "پرداخت‌شده",
    Partial: "پرداخت جزئی",
    Unpaid: "پرداخت‌نشده",
    Hosting: "هاست",
    Domains: "دامنه",
    Software: "نرم‌افزار",
    Tools: "ابزار",
    Other: "سایر",
    Income: "درآمد",
    Expense: "هزینه",
    IRR: "ریال",
  };
  const L = (s) => T[s] || s;
  const $ = (s) => document.querySelector(s);
  const esc = (s) =>
    String(s ?? "").replace(
      /[&<>"']/g,
      (c) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[c],
    );
  const r2 = (n) => Math.round((n + Number.EPSILON) * 100) / 100;
  /* numbers: Persian digits, ریال without decimals; legacy currencies keep their own code */
  const nfI = new Intl.NumberFormat("fa-IR", { maximumFractionDigits: 0 }),
    nfD = new Intl.NumberFormat("fa-IR", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }),
    nfA = new Intl.NumberFormat("fa-IR"),
    nfY = new Intl.NumberFormat("fa-IR", { useGrouping: false }),
    nf2 = new Intl.NumberFormat("fa-IR", {
      minimumIntegerDigits: 2,
      useGrouping: false,
    });
  const fa = (n) => nfA.format(n),
    fy = (n) => nfY.format(n),
    pc = (n) => fa(n) + "٪";
  const fmt = (n, c) =>
    (c === "IRR" ? nfI : nfD).format(Object.is(n, -0) ? 0 : n) +
    " " +
    (c === "IRR" ? "ریال" : c);
  const nz = (s) =>
    s
      .replace(/[۰-۹]/g, (d) => "۰۱۲۳۴۵۶۷۸۹".indexOf(d))
      .replace(/[٠-٩]/g, (d) => "٠١٢٣٤٥٦٧٨٩".indexOf(d))
      .replace(/[٬,\s]/g, "")
      .replace(/٫/g, ".");
  /* Jalali calendar: data stays ISO (Gregorian) internally; display and monthly grouping are Jalali */
  const JM = [
    "فروردین",
    "اردیبهشت",
    "خرداد",
    "تیر",
    "مرداد",
    "شهریور",
    "مهر",
    "آبان",
    "آذر",
    "دی",
    "بهمن",
    "اسفند",
  ];
  const jf = new Intl.DateTimeFormat("en-u-ca-persian-nu-latn", {
      year: "numeric",
      month: "numeric",
      day: "numeric",
      timeZone: "UTC",
    }),
    jc = new Map();
  const jp = (s) => {
    s = String(s || "").slice(0, 10);
    if (jc.has(s)) return jc.get(s);
    let r = { y: 0, m: 0, d: 0 };
    try {
      const o = {};
      jf.formatToParts(new Date(s + "T12:00:00Z")).forEach(
        (p) => (o[p.type] = p.value),
      );
      r = { y: +o.year, m: +o.month, d: +o.day };
    } catch {}
    jc.set(s, r);
    return r;
  };
  const jm = (s) => {
      const j = jp(s);
      return j.y + "-" + String(j.m).padStart(2, "0");
    },
    jy = (s) => String(jp(s).y);
  const dfa = (s) => {
    const j = jp(s);
    return j.y ? fy(j.y) + "/" + nf2.format(j.m) + "/" + nf2.format(j.d) : "—";
  };
  const jfull = (s) => {
    const j = jp(s);
    return j.y ? `${fy(j.d)} ${JM[j.m - 1]} ${fy(j.y)}` : "";
  };
  const ymd = (x) =>
    x.getFullYear() +
    "-" +
    String(x.getMonth() + 1).padStart(2, "0") +
    "-" +
    String(x.getDate()).padStart(2, "0");
  const today = () => ymd(new Date());
  const dm = (o, d) => {
    const x = new Date();
    x.setDate(1);
    x.setMonth(x.getMonth() + o);
    x.setDate(d);
    return ymd(x);
  };
  const ym = (o) => {
    const j = jp(today()),
      t = j.y * 12 + j.m - 1 + o;
    return Math.floor(t / 12) + "-" + String((t % 12) + 1).padStart(2, "0");
  };
  const mlab = (m) => JM[+m.split("-")[1] - 1];
  const uid = () =>
    Math.random().toString(36).slice(2, 9) + Date.now().toString(36);
  let S,
    view = "overview",
    mem = false,
    ui = {
      cur: "",
      tx: {
        q: "",
        type: "",
        status: "",
        cur: "",
        from: "",
        to: "",
        sort: "date-desc",
      },
    };

  /* ---------- data layer ---------- */
  const empty = () => ({
    v: 1,
    clients: [],
    projects: [],
    income: [],
    expenses: [],
  });
  function clean(d) {
    if (!d || typeof d !== "object") throw new Error("bad");
    const a = (k) =>
      Array.isArray(d[k])
        ? d[k].filter((x) => x && typeof x === "object" && x.id)
        : [];
    const n = (x) => (Number.isFinite(+x) ? +x : 0),
      dt = (x) => String(x || "").slice(0, 10),
      cu = (x) => (ALL.includes(x.currency) ? x.currency : "IRR");
    return {
      v: 1,
      clients: a("clients"),
      projects: a("projects").map((x) => ({
        ...x,
        currency: cu(x),
        price: n(x.price),
        status: PS.includes(x.status) ? x.status : "Planning",
      })),
      income: a("income").map((x) => ({
        ...x,
        currency: cu(x),
        amount: n(x.amount),
        paid: n(x.paid),
        date: dt(x.date),
        status: IS.includes(x.status) ? x.status : "Pending",
      })),
      expenses: a("expenses").map((x) => ({
        ...x,
        currency: cu(x),
        amount: n(x.amount),
        date: dt(x.date),
        category: XC.includes(x.category) ? x.category : "Other",
      })),
    };
  }
  function load() {
    try {
      const r = localStorage.getItem(KEY);
      if (!r) return empty();
      try {
        return clean(JSON.parse(r));
      } catch {
        localStorage.setItem(KEY + ".corrupt", r);
        setTimeout(
          () =>
            toast(
              "اطلاعات ذخیره‌شده خوانده نشد. یک نسخه از آن نگه‌داری شد و برنامه با داده‌ی خالی شروع به کار کرد.",
              "er",
            ),
          0,
        );
        return empty();
      }
    } catch {
      mem = true;
      setTimeout(
        () =>
          toast(
            "حافظه‌ی مرورگر در دسترس نیست. با بستن این صفحه اطلاعات از بین می‌رود.",
            "er",
          ),
        0,
      );
      return empty();
    }
  }
  /* ---------- server sync ---------- */
  const PWK = KEY + ".pw";
  let pushT, synced = false;
  const hdr = () => ({ "X-Access-Password": localStorage.getItem(PWK) || "" });
  function push() {
    if (!synced) return;
    clearTimeout(pushT);
    pushT = setTimeout(() => {
      fetch("/api/data", { method: "PUT", headers: { ...hdr(), "Content-Type": "application/json" }, body: JSON.stringify(S), keepalive: true })
        .then((r) => { if (!r.ok) toast("ذخیره روی سرور ممکن نشد.", "er"); })
        .catch(() => toast("ذخیره روی سرور ممکن نشد.", "er"));
    }, 600);
  }
  async function pull() {
    for (let i = 0; i < 3; i++) {
      let r;
      try { r = await fetch("/api/data", { headers: hdr(), cache: "no-store" }); } catch { return; }
      if (r.status === 401) {
        const hadPw = !!localStorage.getItem(PWK);
        const p = await askPassword(hadPw ? "رمز نادرست است. دوباره تلاش کنید." : "");
        if (p === null) return;
        localStorage.setItem(PWK, p);
        continue;
      }
      if (r.status === 204) { synced = true; push(); return; }
      if (r.ok) {
        try { S = clean(await r.json()); } catch { return; }
        synced = true;
        try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {}
        render();
      }
      return;
    }
  }
  function askPassword(errMsg = "") {
    const el = $("#login");
    const inp = $("#lpw");
    const err = $("#ler");
    const card = el.querySelector(".login-card");
    el.hidden = false;
    inp.type = "password";
    inp.value = "";
    err.textContent = errMsg;
    if (errMsg) {
      card.classList.remove("shake");
      void card.offsetWidth;
      card.classList.add("shake");
    }
    inp.focus();
    const fail = (msg) => {
      err.textContent = msg;
      card.classList.remove("shake");
      void card.offsetWidth;
      card.classList.add("shake");
    };
    $("#ltoggle").onclick = () => {
      inp.type = inp.type === "password" ? "text" : "password";
      inp.focus();
    };
    return new Promise((resolve) => {
      const done = (ok) => {
        el.hidden = true;
        $("#lf").onsubmit = null;
        $("#ltoggle").onclick = null;
        resolve(ok ? inp.value : null);
      };
      $("#lf").onsubmit = (e) => {
        e.preventDefault();
        if (!inp.value) {
          fail("رمز را وارد کنید");
          return;
        }
        done(true);
      };
      inp.onkeydown = (e) => {
        if (e.key === "Escape") done(false);
      };
    });
  }
  function save() {
    if (mem) return;
    try {
      localStorage.setItem(KEY, JSON.stringify(S));
      push();
    } catch {
      mem = true;
      toast("ذخیره در حافظه‌ی مرورگر ممکن نشد.", "er");
    }
  }

  /* ---------- calculations ---------- */
  const recv = (i) =>
    i.status === "Received"
      ? i.amount
      : i.status === "Partially Paid"
        ? Math.min(i.paid || 0, i.amount)
        : 0;
  const pend = (i) => (i.status === "Cancelled" ? 0 : r2(i.amount - recv(i)));
  function sumBy(arr, fn) {
    const m = {};
    arr.forEach((x) => {
      m[x.currency] = r2((m[x.currency] || 0) + fn(x));
    });
    return m;
  }
  function totals() {
    const t = {},
      g = (c) =>
        (t[c] ??= { billed: 0, received: 0, pending: 0, expenses: 0, net: 0 });
    S.income.forEach((i) => {
      if (i.status === "Cancelled") return;
      const o = g(i.currency);
      o.billed = r2(o.billed + i.amount);
      o.received = r2(o.received + recv(i));
      o.pending = r2(o.pending + pend(i));
    });
    S.expenses.forEach((e) => {
      const o = g(e.currency);
      o.expenses = r2(o.expenses + e.amount);
    });
    Object.values(t).forEach((o) => (o.net = r2(o.received - o.expenses)));
    return t;
  }
  const pick = (t, k) =>
    Object.fromEntries(Object.entries(t).map(([c, o]) => [c, o[k]]));
  const curs = () => {
    const s = new Set([...S.income, ...S.expenses].map((x) => x.currency));
    const l = ALL.filter((c) => s.has(c));
    return l.length ? l : ["IRR"];
  };
  const legacy = () =>
    ALL.slice(1).filter((c) =>
      [...S.income, ...S.expenses, ...S.projects].some((x) => x.currency === c),
    );
  const curSel = () => {
    const l = curs();
    if (!l.includes(ui.cur)) ui.cur = l[0];
    return ui.cur;
  };
  const nm = (k, id) => {
    const x = S[k].find((y) => y.id === id);
    return x ? x.name || x.title : "";
  };
  function payStatus(p) {
    const r = r2(
      S.income
        .filter((i) => i.projectId === p.id && i.currency === p.currency)
        .reduce((s, i) => s + recv(i), 0),
    );
    return [
      r >= p.price && p.price > 0 ? "Paid" : r > 0 ? "Partial" : "Unpaid",
      r >= p.price && p.price > 0 ? "ok" : r > 0 ? "wn" : "mu",
      r,
    ];
  }
  const txs = () => [
    ...S.income.map((i) => ({
      id: i.id,
      k: "income",
      type: "Income",
      title: i.title,
      clientId: i.clientId,
      projectId: i.projectId,
      amount: i.amount,
      currency: i.currency,
      date: i.date,
      status: i.status,
    })),
    ...S.expenses.map((e) => ({
      id: e.id,
      k: "expenses",
      type: "Expense",
      title: e.title,
      clientId: "",
      projectId: e.projectId,
      amount: e.amount,
      currency: e.currency,
      date: e.date,
      status: "Paid",
    })),
  ];
  const months = (n) => Array.from({ length: n }, (_, i) => ym(i - n + 1));
  const byM = (arr, fn, c, m) =>
    r2(
      arr
        .filter((x) => x.currency === c && jm(x.date) === m)
        .reduce((s, x) => s + fn(x), 0),
    );

  /* ---------- schemas ---------- */
  const E = {
    income: {
      label: "درآمد",
      no: "درآمدی",
      f: [
        { n: "title", l: "عنوان", t: "text", req: 1 },
        { n: "amount", l: "مبلغ", t: "num", req: 1 },
        { n: "currency", l: "واحد پول", t: "sel", o: CUR },
        { n: "date", l: "تاریخ پرداخت", t: "date", req: 1 },
        { n: "clientId", l: "مشتری", t: "ref", r: "clients" },
        { n: "projectId", l: "پروژه", t: "ref", r: "projects" },
        { n: "status", l: "وضعیت", t: "sel", o: IS },
        {
          n: "paid",
          l: "مبلغ دریافت‌شده تا اینجا (فقط برای پرداخت جزئی)",
          t: "num",
        },
        { n: "notes", l: "توضیحات", t: "area" },
      ],
      def: () => ({ currency: "IRR", date: today(), status: "Pending" }),
      chk: (v) => {
        const e = {};
        if (!(v.amount > 0)) e.amount = "مبلغی بزرگ‌تر از صفر وارد کنید";
        if (v.status === "Partially Paid" && !(v.paid > 0 && v.paid < v.amount))
          e.paid = "مبلغی بزرگ‌تر از صفر و کمتر از کل مبلغ وارد کنید";
        return e;
      },
    },
    expenses: {
      label: "هزینه",
      no: "هزینه‌ای",
      f: [
        { n: "title", l: "شرح", t: "text", req: 1 },
        { n: "category", l: "دسته‌بندی", t: "sel", o: XC },
        { n: "amount", l: "مبلغ", t: "num", req: 1 },
        { n: "currency", l: "واحد پول", t: "sel", o: CUR },
        { n: "date", l: "تاریخ هزینه", t: "date", req: 1 },
        { n: "projectId", l: "پروژه (اختیاری)", t: "ref", r: "projects" },
        { n: "notes", l: "یادداشت", t: "area" },
      ],
      def: () => ({ currency: "IRR", date: today(), category: "Hosting" }),
      chk: (v) =>
        v.amount > 0 ? {} : { amount: "مبلغی بزرگ‌تر از صفر وارد کنید" },
    },
    clients: {
      label: "مشتری",
      no: "مشتری‌ای",
      f: [
        { n: "name", l: "نام مشتری", t: "text", req: 1 },
        { n: "email", l: "ایمیل", t: "text" },
        { n: "phone", l: "تلفن", t: "text" },
        { n: "notes", l: "یادداشت", t: "area" },
      ],
      def: () => ({}),
      chk: (v) =>
        v.email && !/^\S+@\S+\.\S+$/.test(v.email)
          ? { email: "ایمیل معتبر وارد کنید" }
          : {},
    },
    projects: {
      label: "پروژه",
      no: "پروژه‌ای",
      f: [
        { n: "name", l: "نام پروژه", t: "text", req: 1 },
        { n: "clientId", l: "مشتری", t: "ref", r: "clients" },
        { n: "desc", l: "توضیحات", t: "area" },
        { n: "price", l: "مبلغ توافقی", t: "num", req: 1 },
        { n: "currency", l: "واحد پول", t: "sel", o: CUR },
        { n: "start", l: "تاریخ شروع", t: "date" },
        { n: "deadline", l: "مهلت تحویل", t: "date" },
        { n: "status", l: "وضعیت", t: "sel", o: PS },
      ],
      def: () => ({ currency: "IRR", status: "Planning", start: today() }),
      chk: (v) => {
        const e = {};
        if (!(v.price > 0)) e.price = "مبلغی بزرگ‌تر از صفر وارد کنید";
        if (v.start && v.deadline && v.deadline < v.start)
          e.deadline = "مهلت تحویل قبل از تاریخ شروع است";
        return e;
      },
    },
  };

  /* ---------- ui helpers ---------- */
  function toast(m, t = "") {
    const e = document.createElement("div");
    e.className = "toast " + t;
    e.textContent = m;
    $("#toasts").append(e);
    setTimeout(() => e.remove(), 3500);
  }
  const ask = (m, y = "حذف") =>
    new Promise((r) => {
      const d = $("#cf");
      d.innerHTML = `<form method="dialog"><h2>تأیید لازم است</h2><p>${esc(m)}</p><div class="acts"><button class="btn" value="no">انصراف</button><button class="btn dg" value="yes">${y}</button></div></form>`;
      d.returnValue = "no";
      d.addEventListener("close", () => r(d.returnValue === "yes"), {
        once: true,
      });
      d.showModal();
    });
  const mm = (m) => {
    const e = Object.entries(m).sort(
      (a, b) => ALL.indexOf(a[0]) - ALL.indexOf(b[0]),
    );
    return e.length
      ? e.map(([c, a]) => `<div>${fmt(a, c)}</div>`).join("")
      : `<div>${fmt(0, curs()[0])}</div>`;
  };
  const badge = (s) =>
    `<span class="b ${{ Received: "ok", Paid: "ok", Completed: "ok", "Partially Paid": "wn", Partial: "wn", "In Progress": "wn", Pending: "mu", Planning: "mu", Unpaid: "mu", Cancelled: "er" }[s] || "mu"}">${esc(L(s))}</span>`;
  function empt(msg, k) {
    return `<div class="empty"><p>${msg}</p>${k ? `<button class="btn pr" data-a="add" data-k="${k}">افزودن ${E[k].label}</button>` : ""}</div>`;
  }
  function table(cols, rows, k) {
    if (!rows.length)
      return empt(`هنوز ${E[k].no} ثبت نشده است. برای شروع یکی اضافه کنید.`, k);
    return `<div class="scroll"><table><thead><tr>${cols.map((c) => `<th class="${c.c || ""}">${c.h}</th>`).join("")}<th></th></tr></thead><tbody>${rows.map((r) => `<tr>${cols.map((c) => `<td class="${c.c || ""}">${c.f(r)}</td>`).join("")}<td class="a"><button class="btn sm" data-a="edit" data-k="${k}" data-id="${r.id}">ویرایش</button><button class="btn sm" data-a="del" data-k="${k}" data-id="${r.id}" aria-label="حذف ${esc(r.name || r.title)}">حذف</button></td></tr>`).join("")}</tbody></table></div>`;
  }
  const head = (t, k) =>
    `<div class="head"><h1>${t}</h1>${k ? `<button class="btn pr" data-a="add" data-k="${k}">افزودن ${E[k].label}</button>` : ""}</div>`;
  const metric = (l, m, s = "") =>
    `<div class="pn met"><div class="l">${l}</div><div class="v">${mm(m)}</div>${s ? `<div class="s">${s}</div>` : ""}</div>`;
  const curPick = () =>
    curs().length > 1
      ? `<select class="cs" data-sel="cur" aria-label="واحد پول نمودارها">${curs()
          .map(
            (c) =>
              `<option value="${c}" ${c === curSel() ? "selected" : ""}>${c === "IRR" ? "ریال" : c}</option>`,
          )
          .join("")}</select>`
      : "";
  const cname = (c) => (c === "IRR" ? "ریال" : c);

  function vbars(labels, series, c, msg) {
    if (!labels.length || !series.some((s) => s.v.some((x) => x > 0)))
      return msg
        ? empt(msg)
        : empt(
            "هنوز درآمدی ثبت نشده است. اولین درآمد خود را ثبت کنید تا روند ماهانه را ببینید.",
            "income",
          );
    const n = labels.length,
      W = innerWidth < 600 ? 360 : 600,
      H = 230,
      b = 56,
      t = 14,
      max = Math.max(...series.flatMap((s) => s.v)),
      bw = W / n,
      w = (bw * 0.7) / series.length;
    let o = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="نمودار میله‌ای (${cname(c)}): ${series.map((s) => s.n).join(" و ")}">`;
    for (let i = 0; i <= 3; i++) {
      const y = t + ((H - b - t) * i) / 3;
      o += `<line class="gl" x1="0" x2="${W}" y1="${y}" y2="${y}"/>`;
    }
    o += `<text x="${W - 2}" y="10" text-anchor="end">${fmt(max, c)}</text>`;
    labels.forEach((l, i) => {
      const p = n - 1 - i,
        cx = p * bw + bw / 2;
      series.forEach((s, j) => {
        const h = ((H - b - t) * s.v[i]) / max;
        o += `<rect class="${s.c}" x="${p * bw + bw * 0.15 + (series.length - 1 - j) * w}" y="${H - b - h}" width="${w}" height="${h}" rx="2"><title>${l} · ${s.n}: ${fmt(s.v[i], c)}</title></rect>`;
      });
      o += `<text transform="rotate(-40 ${cx} ${H - b + 12})" x="${cx}" y="${H - b + 12}" text-anchor="end">${l}</text>`;
    });
    return (
      o +
      `</svg><div class="lg">${series.map((s) => `<span><i style="background:${s.c === "c1" ? "var(--ac)" : "#58606b"}"></i>${s.n}</span>`).join("")}</div>`
    );
  }
  function hbars(items, c) {
    items = items
      .filter((x) => x.v > 0)
      .sort((a, b) => b.v - a.v)
      .slice(0, 8);
    if (!items.length)
      return empt(`هنوز درآمد دریافت‌شده‌ای (${cname(c)}) ثبت نشده است.`);
    const max = items[0].v;
    return items
      .map(
        (x) =>
          `<div class="bar"><span class="t" title="${esc(x.n)}">${esc(x.n)}</span><span class="tr"><i style="width:${(x.v / max) * 100}%"></i></span><span class="vv">${fmt(x.v, c)}</span></div>`,
      )
      .join("");
  }

  /* ---------- views ---------- */
  const V = {
    overview() {
      const t = totals(),
        c = curs(),
        cm = ym(0),
        pm = ym(-1),
        sel = curSel();
      const rm = (m) =>
        sumBy(
          S.income.filter((i) => jm(i.date) === m),
          recv,
        );
      const a = rm(cm),
        b = rm(pm);
      const cmp = c
        .map((k) => {
          const x = a[k] || 0,
            y = b[k] || 0;
          return `<div class="row"><span>${fmt(x, k)}</span><span class="mu">ماه قبل: ${fmt(y, k)}</span><span class="${x >= y ? "ok" : "er"}">${y ? (x >= y ? "+" : "") + pc(Math.round(((x - y) / y) * 100)) : x > 0 ? "جدید" : pc(0)}</span></div>`;
        })
        .join("");
      const ms = months(12);
      const rt = txs()
        .sort((x, y) => y.date.localeCompare(x.date))
        .slice(0, 6);
      const rp = [...S.projects]
        .sort((x, y) => (y.created || 0) - (x.created || 0))
        .slice(0, 5);
      const lg = legacy();
      return (
        head("نمای کلی") +
        (lg.length
          ? `<div class="pn note"><span>بخشی از اطلاعات شما به ارزی غیر از ریال ثبت شده است (${lg.join("، ")}). این مبالغ تبدیل نشده‌اند و جداگانه نمایش داده می‌شوند.</span><button class="btn" data-a="nav" data-v="settings">تعیین تکلیف</button></div>`
          : "") +
        `<div class="grid g5">${metric("مجموع درآمد", pick(t, "billed"), "مجموع صورتحساب‌ها بدون موارد لغوشده") + metric("دریافت‌شده", pick(t, "received")) + metric("در انتظار پرداخت", pick(t, "pending")) + metric("مجموع هزینه‌ها", pick(t, "expenses")) + metric("سود خالص", pick(t, "net"), "دریافتی منهای هزینه‌ها")}</div>
  <div class="grid g2"><div class="pn"><h2>مقایسه این ماه با ماه گذشته (دریافتی)</h2>${cmp}</div>
  <div class="pn"><div class="head" style="margin:0 0 8px"><h2 style="margin:0">درآمد ماهانه</h2>${curPick()}</div>${vbars(ms.map(mlab), [{ n: "دریافتی", c: "c1", v: ms.map((m) => byM(S.income, recv, sel, m)) }], sel)}</div></div>
  <div class="grid g2"><div class="pn"><h2>آخرین تراکنش‌ها</h2>${rt.length ? `<div class="scroll"><table class="cp"><tbody>${rt.map((x) => `<tr><td>${dfa(x.date)}</td><td class="w">${esc(x.title)}</td><td class="n">${x.type === "Expense" ? "−" : ""}${fmt(x.amount, x.currency)}</td><td>${badge(x.status)}</td></tr>`).join("")}</tbody></table></div>` : empt("هنوز تراکنشی ثبت نشده است.")}</div>
  <div class="pn"><h2>آخرین پروژه‌ها</h2>${rp.length ? `<div class="scroll"><table class="cp"><tbody>${rp.map((p) => `<tr><td class="w">${esc(p.name)}<div class="mu">${esc(nm("clients", p.clientId) || "بدون مشتری")}</div></td><td class="n">${fmt(p.price, p.currency)}</td><td>${badge(p.status)}</td></tr>`).join("")}</tbody></table></div>` : empt("هنوز پروژه‌ای ثبت نشده است.")}</div></div>`
      );
    },
    income() {
      const rows = [...S.income].sort((a, b) => b.date.localeCompare(a.date));
      return (
        head("درآمدها", "income") +
        `<div class="pn">${table(
          [
            { h: "تاریخ", f: (r) => dfa(r.date) },
            { h: "عنوان", c: "w", f: (r) => esc(r.title) },
            { h: "مشتری", f: (r) => esc(nm("clients", r.clientId) || "—") },
            { h: "پروژه", f: (r) => esc(nm("projects", r.projectId) || "—") },
            { h: "مبلغ", c: "n", f: (r) => fmt(r.amount, r.currency) },
            { h: "دریافت‌شده", c: "n", f: (r) => fmt(recv(r), r.currency) },
            { h: "وضعیت", f: (r) => badge(r.status) },
          ],
          rows,
          "income",
        )}</div>`
      );
    },
    expenses() {
      const rows = [...S.expenses].sort((a, b) => b.date.localeCompare(a.date));
      return (
        head("هزینه‌ها", "expenses") +
        (rows.length
          ? `<div class="grid g5">${metric(
              "مجموع هزینه‌ها",
              sumBy(S.expenses, (e) => e.amount),
            )}</div>`
          : "") +
        `<div class="pn">${table(
          [
            { h: "تاریخ", f: (r) => dfa(r.date) },
            { h: "شرح", c: "w", f: (r) => esc(r.title) },
            { h: "دسته‌بندی", f: (r) => esc(L(r.category)) },
            { h: "پروژه", f: (r) => esc(nm("projects", r.projectId) || "—") },
            { h: "مبلغ", c: "n", f: (r) => fmt(r.amount, r.currency) },
          ],
          rows,
          "expenses",
        )}</div>`
      );
    },
    clients() {
      return (
        head("مشتریان", "clients") +
        `<div class="pn">${table(
          [
            {
              h: "مشتری",
              c: "w",
              f: (r) =>
                `<strong>${esc(r.name)}</strong><div class="mu">${esc([r.email, r.phone].filter(Boolean).join(" · "))}</div>${r.notes ? `<div class="mu">${esc(r.notes)}</div>` : ""}`,
            },
            {
              h: "پروژه‌ها",
              c: "w",
              f: (r) =>
                esc(
                  S.projects
                    .filter((p) => p.clientId === r.id)
                    .map((p) => p.name)
                    .join("، ") || "—",
                ),
            },
            {
              h: "درآمد کسب‌شده",
              f: (r) =>
                mm(
                  sumBy(
                    S.income.filter((i) => i.clientId === r.id),
                    recv,
                  ),
                ),
            },
            {
              h: "مانده‌ی طلب",
              f: (r) =>
                mm(
                  sumBy(
                    S.income.filter((i) => i.clientId === r.id),
                    pend,
                  ),
                ),
            },
          ],
          S.clients,
          "clients",
        )}</div>`
      );
    },
    projects() {
      return (
        head("پروژه‌ها", "projects") +
        `<div class="pn">${table(
          [
            {
              h: "پروژه",
              c: "w",
              f: (r) =>
                `<strong>${esc(r.name)}</strong><div class="mu">${esc(r.desc || "")}</div>`,
            },
            { h: "مشتری", f: (r) => esc(nm("clients", r.clientId) || "—") },
            { h: "مبلغ توافقی", c: "n", f: (r) => fmt(r.price, r.currency) },
            { h: "مهلت تحویل", f: (r) => (r.deadline ? dfa(r.deadline) : "—") },
            { h: "وضعیت", f: (r) => badge(r.status) },
            {
              h: "پرداخت",
              f: (r) => {
                const [s, , got] = payStatus(r);
                return `${badge(s)} <span class="mu">${fmt(got, r.currency)}</span>`;
              },
            },
          ],
          S.projects,
          "projects",
        )}</div>`
      );
    },
    transactions() {
      const q = ui.tx,
        ops = (a, sel) =>
          a
            .map(
              ([v, l]) =>
                `<option value="${v}" ${sel === v ? "selected" : ""}>${l}</option>`,
            )
            .join("");
      return (
        head("تراکنش‌ها") +
        `<div class="pn"><div class="tools" id="txf"><input type="search" data-tx="q" placeholder="جستجو در عنوان، مشتری یا پروژه" aria-label="جستجو" value="${esc(q.q)}">
  <select data-tx="type" aria-label="نوع">${ops(
    [
      ["", "همه‌ی انواع"],
      ["Income", "درآمد"],
      ["Expense", "هزینه"],
    ],
    q.type,
  )}</select>
  <select data-tx="status" aria-label="وضعیت">${ops([["", "همه‌ی وضعیت‌ها"], ...[...IS, "Paid"].map((s) => [s, L(s)])], q.status)}</select>
  ${legacy().length ? `<select data-tx="cur" aria-label="واحد پول">${ops([["", "همه‌ی ارزها"], ...ALL.filter((c) => c === "IRR" || legacy().includes(c)).map((c) => [c, cname(c)])], q.cur)}</select>` : ""}
  <input type="date" data-tx="from" aria-label="از تاریخ" value="${q.from}"><input type="date" data-tx="to" aria-label="تا تاریخ" value="${q.to}">
  <select data-tx="sort" aria-label="مرتب‌سازی">${ops(
    [
      ["date-desc", "جدیدترین"],
      ["date-asc", "قدیمی‌ترین"],
      ["amt-desc", "بیشترین مبلغ"],
      ["amt-asc", "کمترین مبلغ"],
    ],
    q.sort,
  )}</select></div><div id="txb"></div></div>`
      );
    },
    analytics() {
      const c = curSel(),
        t = totals()[c] || { billed: 0, received: 0, expenses: 0, net: 0 },
        ms = months(12),
        rate = t.billed ? Math.round((t.received / t.billed) * 100) : 0;
      const yrs = [
        ...new Set(
          [...S.income, ...S.expenses]
            .filter((x) => x.currency === c)
            .map((x) => jy(x.date)),
        ),
      ].sort();
      const inc = S.income.filter((i) => i.currency === c);
      return `<div class="head"><h1>تحلیل و گزارش‌ها</h1>${curPick()}</div><p class="mu" style="margin-top:-8px">ارقام این صفحه فقط برای ${cname(c)} است؛ ارزهای مختلف هرگز تبدیل یا با هم جمع نمی‌شوند.</p>
  <div class="grid g5">${metric("دریافت‌شده", { [c]: t.received }) + metric("مجموع هزینه‌ها", { [c]: t.expenses }) + metric("سود خالص", { [c]: t.net })}
  <div class="pn met"><div class="l">درصد تکمیل پرداخت</div><div class="v">${pc(rate)}</div><div class="s">سهم دریافتی از کل صورتحساب‌ها (بدون لغوشده‌ها)</div></div></div>
  <div class="grid g2"><div class="pn"><h2>درآمد ماهانه</h2>${vbars(ms.map(mlab), [{ n: "دریافتی", c: "c1", v: ms.map((m) => byM(S.income, recv, c, m)) }], c)}</div>
  <div class="pn"><h2>درآمد سالانه</h2>${vbars(yrs.map(fy), [{ n: "دریافتی", c: "c1", v: yrs.map((y) => r2(inc.reduce((s, i) => s + (jy(i.date) === y ? recv(i) : 0), 0))) }], c)}</div></div>
  <div class="grid g2"><div class="pn"><h2>درآمد و هزینه</h2>${vbars(
    ms.map(mlab),
    [
      { n: "درآمد", c: "c1", v: ms.map((m) => byM(S.income, recv, c, m)) },
      {
        n: "هزینه",
        c: "c2",
        v: ms.map((m) => byM(S.expenses, (e) => e.amount, c, m)),
      },
    ],
    c,
  )}</div>
  <div class="pn"><h2>سود خالص ماهانه</h2>${vbars(ms.map(mlab), [{ n: "سود خالص (حداقل صفر)", c: "c1", v: ms.map((m) => Math.max(0, r2(byM(S.income, recv, c, m) - byM(S.expenses, (e) => e.amount, c, m)))) }], c, "هنوز ماه سودآوری ثبت نشده است. وقتی درآمد دریافتی از هزینه‌ها بیشتر شود، سود خالص اینجا نمایش داده می‌شود.")}<p class="mu" style="font-size:12px">ماه‌های زیان‌ده در نمودار خالی نمایش داده می‌شوند. سود خالص کل: ${fmt(t.net, c)}.</p></div></div>
  <div class="grid g2"><div class="pn"><h2>مشتریان برتر بر اساس درآمد</h2>${hbars(
    S.clients.map((k) => ({
      n: k.name,
      v: r2(
        inc.filter((i) => i.clientId === k.id).reduce((s, i) => s + recv(i), 0),
      ),
    })),
    c,
  )}</div>
  <div class="pn"><h2>درآمد پروژه‌ها</h2>${hbars(
    S.projects.map((p) => ({
      n: p.name,
      v: r2(
        inc
          .filter((i) => i.projectId === p.id)
          .reduce((s, i) => s + recv(i), 0),
      ),
    })),
    c,
  )}</div></div>`;
    },
    settings() {
      const n =
          S.income.length +
          S.expenses.length +
          S.clients.length +
          S.projects.length,
        lg = legacy();
      const dm_ = [
        ...S.income,
        ...S.expenses,
        ...S.clients,
        ...S.projects,
      ].some((x) => x.demo);
      const cnt = (c) =>
        [...S.income, ...S.expenses, ...S.projects].filter(
          (x) => x.currency === c,
        ).length;
      return (
        head("تنظیمات") +
        `<div class="pn">
  <div class="set"><div><strong>محل ذخیره‌سازی</strong><p>${mem ? "حافظه‌ی مرورگر در دسترس نیست و اطلاعات فقط تا بسته شدن این صفحه می‌ماند." : "اطلاعات روی سرور ذخیره و بین دستگاه‌ها همگام می‌شود (یک نسخه‌ی محلی هم در مرورگر نگه داشته می‌شود). پشتیبان‌گیری مرتب توصیه می‌شود."}</p></div></div>
  <div class="set"><div><strong>واحد پول</strong><p>واحد پول برنامه ریال ایران است و هیچ تبدیلی به تومان یا ارز دیگر انجام نمی‌شود.</p></div></div>
  ${lg.length ? `<div class="set"><div><strong>رکوردهای غیر ریالی</strong><p>${lg.map((c) => `${c}: ${fa(cnt(c))} رکورد`).join("، ")}. این رکوردها بدون تبدیل و دست‌نخورده نگه داشته شده‌اند و در گزارش‌ها جداگانه می‌آیند. برای تعیین تکلیف، ابتدا نسخه‌ی پشتیبان بگیرید؛ سپس هر رکورد را باز کنید، مبلغ ریالی را خودتان وارد کنید و واحد پول را روی ریال بگذارید.</p></div><button class="btn" data-a="legacy">نمایش در تراکنش‌ها</button></div>` : ""}
  <div class="set"><div><strong>دریافت نسخه‌ی پشتیبان</strong><p>همه‌ی اطلاعات را به‌صورت JSON دریافت کنید.</p></div><button class="btn" data-a="export">دریافت</button></div>
  <div class="set" style="display:block"><strong>بازگردانی نسخه‌ی پشتیبان</strong><p class="mu" style="margin:2px 0 10px;font-size:13px">فایل JSON را انتخاب کنید یا محتوای آن را جای‌گذاری کنید. با این کار همه‌ی اطلاعات فعلی جایگزین می‌شود.</p>
   <input type="file" accept=".json,application/json" id="impf" aria-label="فایل پشتیبان"><textarea class="big" id="imp" dir="ltr" aria-label="محتوای JSON پشتیبان" placeholder="JSON پشتیبان را اینجا جای‌گذاری کنید" style="margin-top:8px"></textarea><div class="acts"><button class="btn pr" data-a="import">بازگردانی</button></div></div>
  <div class="set"><div><strong>داده‌ی نمونه</strong><p>چند مشتری، پروژه و پرداخت نمونه اضافه می‌کند تا برنامه را امتحان کنید. بعداً می‌توانید حذفشان کنید.</p></div><div>${dm_ ? '<button class="btn" data-a="undemo">حذف داده‌ی نمونه</button>' : '<button class="btn" data-a="demo">افزودن داده‌ی نمونه</button>'}</div></div>
  <div class="set"><div><strong>قفل کردن</strong><p>رمز را پاک می‌کند و صفحه را قفل می‌کند تا ورود دوباره لازم شود.</p></div><button class="btn" data-a="lock">قفل</button></div>
  <div class="set"><div><strong>حذف همه‌ی اطلاعات</strong><p>${fa(n)} رکورد ذخیره شده است. این کار قابل بازگشت نیست.</p></div><button class="btn dg" data-a="clear">حذف همه</button></div></div>`
      );
    },
  };

  function txBody() {
    const q = ui.tx,
      s = q.q.toLowerCase();
    let r = txs().filter(
      (x) =>
        (!q.type || x.type === q.type) &&
        (!q.status || x.status === q.status) &&
        (!q.cur || x.currency === q.cur) &&
        (!q.from || x.date >= q.from) &&
        (!q.to || x.date <= q.to) &&
        (!s ||
          [x.title, nm("clients", x.clientId), nm("projects", x.projectId)]
            .join(" ")
            .toLowerCase()
            .includes(s)),
    );
    const [k, d] = q.sort.split("-");
    r.sort(
      (a, b) =>
        (k === "date" ? a.date.localeCompare(b.date) : a.amount - b.amount) *
        (d === "asc" ? 1 : -1),
    );
    $("#txb").innerHTML = r.length
      ? `<div class="scroll"><table><thead><tr><th>تاریخ</th><th>عنوان</th><th>نوع</th><th>مشتری</th><th>پروژه</th><th class="n">مبلغ</th><th>وضعیت</th></tr></thead><tbody>${r.map((x) => `<tr><td>${dfa(x.date)}</td><td class="w">${esc(x.title)}</td><td>${L(x.type)}</td><td>${esc(nm("clients", x.clientId) || "—")}</td><td>${esc(nm("projects", x.projectId) || "—")}</td><td class="n">${x.type === "Expense" ? "−" : ""}${fmt(x.amount, x.currency)}</td><td>${badge(x.status)}</td></tr>`).join("")}</tbody></table></div><p class="mu" style="font-size:12px">${fa(r.length)} تراکنش. مبالغ با ارز اصلی خودشان نمایش داده می‌شوند.</p>`
      : empt(
          txs().length
            ? "هیچ تراکنشی با این فیلترها پیدا نشد."
            : "هنوز تراکنشی ثبت نشده است. درآمد یا هزینه اضافه کنید تا اینجا ببینید.",
        );
  }

  /* ---------- render + events ---------- */
  function render() {
    syncNav();
    const el = $("#main");
    el.classList.remove("anim");
    void el.offsetWidth;
    el.classList.add("anim");
    el.innerHTML = V[view]();
    if (view === "transactions") txBody();
  }
  function buildNav() {
    $("#nav").innerHTML =
      `<span class="ind" aria-hidden="true"></span><span class="nb">دفتر درآمد</span>` +
      NAV.map(
        ([k, l, s]) =>
          `<button class="ni${s ? " sec" : ""}" data-a="nav" data-v="${k}">${ico(k)}<span>${l}</span></button>`,
      ).join("") +
      `<button class="ni moreb" data-a="more" aria-haspopup="menu" aria-expanded="false" aria-controls="more">${ico("more")}<span>بیشتر</span></button>`;
    $("#more").innerHTML = NAV.filter((n) => n[2])
      .map(
        ([k, l]) =>
          `<button class="pi" role="menuitem" data-a="nav" data-v="${k}">${ico(k)}<span>${l}</span></button>`,
      )
      .join("");
  }
  function syncNav() {
    const nav = $("#nav"),
      ind = nav.querySelector(".ind");
    document.querySelectorAll("[data-a=nav][data-v]").forEach((b) => {
      if (b.dataset.v === view) b.setAttribute("aria-current", "page");
      else b.removeAttribute("aria-current");
    });
    const mb = nav.querySelector(".moreb");
    let t = nav.querySelector(`.ni[data-v="${view}"]`);
    if (!t || !t.offsetParent) {
      t = mb;
      if (mb.offsetParent) mb.setAttribute("aria-current", "true");
      else mb.removeAttribute("aria-current");
    } else mb.removeAttribute("aria-current");
    if (t && t.offsetParent) {
      ind.style.width = t.offsetWidth + "px";
      ind.style.transform = `translateX(${t.offsetLeft}px)`;
    }
  }
  const openMore = () => {
    $("#more").classList.add("open");
    $(".moreb").setAttribute("aria-expanded", "true");
    requestAnimationFrame(() =>
      ($("#more [aria-current]") || $("#more .pi")).focus(),
    );
  };
  const closeMore = () => {
    $("#more").classList.remove("open");
    $(".moreb").setAttribute("aria-expanded", "false");
  };
  function go(v) {
    view = v;
    closeMore();
    render();
    window.scrollTo(0, 0);
  }

  function fld(f, v) {
    const val = v[f.n] ?? "",
      id = "f-" + f.n;
    let c;
    if (f.t === "sel") {
      const o =
        f.n === "currency" && val && !f.o.includes(val) ? [...f.o, val] : f.o;
      c = `<select id="${id}" name="${f.n}">${o.map((x) => `<option value="${x}" ${x === val ? "selected" : ""}>${f.n === "currency" ? cname(x) : L(x)}</option>`).join("")}</select>`;
    } else if (f.t === "ref")
      c = `<select id="${id}" name="${f.n}"><option value="">هیچ‌کدام</option>${S[f.r].map((x) => `<option value="${x.id}" ${x.id === val ? "selected" : ""}>${esc(x.name || x.title)}</option>`).join("")}</select>`;
    else if (f.t === "area")
      c = `<textarea id="${id}" name="${f.n}" rows="3">${esc(val)}</textarea>`;
    else
      c = `<input id="${id}" name="${f.n}" ${f.t === "num" ? 'type="text" class="num" inputmode="decimal" autocomplete="off"' : `type="${f.t === "date" ? "date" : "text"}"`} value="${esc(val)}" ${f.req ? 'aria-required="true"' : ""} aria-describedby="e-${f.n}">`;
    return `<div class="fld"><label for="${id}">${f.l}${f.req ? " *" : ""}</label>${c}${f.t === "date" ? `<small class="hint" id="h-${f.n}">${val ? jfull(val) : ""}</small>` : ""}<small class="err" id="e-${f.n}" role="alert"></small></div>`;
  }
  function openForm(k, id) {
    const D = E[k],
      rec = id ? S[k].find((x) => x.id === id) : D.def();
    const F = D.f.filter(
      (f) => f.n !== "currency" || (rec.currency && rec.currency !== "IRR"),
    );
    $("#dlg").innerHTML =
      `<form id="ef" novalidate data-k="${k}" data-id="${id || ""}"><h2 id="dt">${id ? "ویرایش" : "افزودن"} ${D.label}</h2>${F.map((f) => fld(f, rec)).join("")}<div class="acts"><button type="button" class="btn" data-a="close">انصراف</button><button class="btn pr">ذخیره</button></div></form>`;
    $("#dlg").showModal();
  }
  function submitForm(f) {
    const k = f.dataset.k,
      id = f.dataset.id,
      D = E[k],
      fd = new FormData(f),
      F = D.f.filter((x) => f.elements[x.n]),
      v = {},
      er = {};
    F.forEach((x) => {
      const y = (fd.get(x.n) ?? "").toString().trim();
      v[x.n] = x.t === "num" && y !== "" ? +nz(y) : y;
    });
    if (!v.currency) v.currency = "IRR";
    F.forEach((x) => {
      const y = v[x.n];
      if (x.req && y === "") er[x.n] = "این فیلد الزامی است";
      else if (x.t === "num" && y !== "" && (!Number.isFinite(y) || y < 0))
        er[x.n] = "یک عدد معتبر (۰ یا بیشتر) وارد کنید";
      else if (
        x.t === "num" &&
        y !== "" &&
        v.currency === "IRR" &&
        !Number.isInteger(y)
      )
        er[x.n] = "مبلغ ریالی باید عدد صحیح باشد";
      else if (x.t === "date" && y && !/^\d{4}-\d\d-\d\d$/.test(y))
        er[x.n] = "تاریخ معتبر وارد کنید";
    });
    F.forEach((x) => {
      if (x.t === "num" && v[x.n] === "") v[x.n] = 0;
    });
    if (!Object.keys(er).length) Object.assign(er, D.chk(v));
    F.forEach((x) => {
      $("#e-" + x.n).textContent = er[x.n] || "";
    });
    const first = F.find((x) => er[x.n]);
    if (first) {
      $("#f-" + first.n).focus();
      return;
    }
    if (k === "income") {
      if (v.projectId && !v.clientId)
        v.clientId =
          S.projects.find((p) => p.id === v.projectId)?.clientId || "";
      v.paid = v.status === "Partially Paid" ? v.paid : 0;
    }
    if (id)
      Object.assign(
        S[k].find((x) => x.id === id),
        v,
      );
    else S[k].push({ id: uid(), created: Date.now(), ...v });
    save();
    $("#dlg").close();
    render();
    toast(id ? "تغییرات ذخیره شد" : D.label + " اضافه شد");
  }
  async function del(k, id) {
    const r = S[k].find((x) => x.id === id);
    if (!r) return;
    const extra =
      k === "clients" || k === "projects"
        ? " رکوردهای مرتبط حفظ می‌شوند، اما دیگر به آن متصل نخواهند بود."
        : "";
    if (
      !(await ask(
        `«${r.name || r.title}» حذف شود؟ این کار قابل بازگشت نیست.${extra}`,
      ))
    )
      return;
    S[k] = S[k].filter((x) => x.id !== id);
    if (k === "clients")
      [...S.income, ...S.projects].forEach((x) => {
        if (x.clientId === id) x.clientId = "";
      });
    if (k === "projects")
      [...S.income, ...S.expenses].forEach((x) => {
        if (x.projectId === id) x.projectId = "";
      });
    save();
    render();
    toast("حذف شد");
  }
  function demo() {
    const D = (o) => ({ demo: true, created: Date.now() - o }),
      M = 1e6;
    [
      ["d1", "استودیو نورا", "hello@nora.example", "09120000000"],
      ["d2", "شرکت آرمان", "info@arman.example", "09350000000"],
      ["d3", "فروشگاه پارس", "team@pars.example", ""],
    ].forEach(([id, name, email, phone], i) =>
      S.clients.push({ id, name, email, phone, notes: "", ...D(i) }),
    );
    [
      ["dp1", "طراحی سایت شرکتی", "d1", 480 * M, "Completed"],
      ["dp2", "فروشگاه اینترنتی", "d2", 620 * M, "In Progress"],
      ["dp3", "بازطراحی نمونه‌کار", "d3", 220 * M, "In Progress"],
      ["dp4", "صفحه‌ی فرود", "d1", 150 * M, "Planning"],
    ].forEach(([id, name, clientId, price, status], i) =>
      S.projects.push({
        id,
        name,
        clientId,
        price,
        currency: "IRR",
        status,
        desc: "",
        start: dm(-5, 3),
        deadline: dm(1, 20),
        ...D(i + 10),
      }),
    );
    [
      ["طراحی سایت – پیش‌پرداخت", 240 * M, -4, 5, "d1", "dp1", "Received"],
      ["طراحی سایت – تسویه", 240 * M, -2, 12, "d1", "dp1", "Received"],
      ["فروشگاه – مرحله‌ی اول", 200 * M, -3, 8, "d2", "dp2", "Received"],
      [
        "فروشگاه – مرحله‌ی دوم",
        200 * M,
        -1,
        10,
        "d2",
        "dp2",
        "Partially Paid",
        80 * M,
      ],
      ["فروشگاه – مرحله‌ی سوم", 220 * M, 0, 2, "d2", "dp2", "Pending"],
      ["نمونه‌کار – پیش‌پرداخت", 80 * M, -1, 15, "d3", "dp3", "Received"],
      ["نمونه‌کار – پرداخت دوم", 70 * M, 0, 1, "d3", "dp3", "Pending"],
      ["صفحه‌ی فرود – پیش‌پرداخت", 50 * M, 0, 1, "d1", "dp4", "Received"],
      ["نگهداری (لغوشده)", 30 * M, -2, 20, "d1", "", "Cancelled"],
    ].forEach(([title, amount, o, d, clientId, projectId, status, paid], i) =>
      S.income.push({
        id: "di" + i,
        title,
        amount,
        currency: "IRR",
        date: dm(o, d),
        clientId,
        projectId,
        status,
        paid: paid || 0,
        notes: "",
        ...D(i + 20),
      }),
    );
    [
      ["هاست سالانه", 24 * M, "Hosting", -4, 2, ""],
      ["تمدید دامنه", 4.8 * M, "Domains", -3, 9, ""],
      ["لایسنس ابزار طراحی", 2.9 * M, "Software", -1, 4, ""],
      ["دستگاه‌های تست", 18 * M, "Tools", -2, 18, "dp2"],
      ["عکس‌های استوک", 3.5 * M, "Other", 0, 1, "dp3"],
    ].forEach(([title, amount, category, o, d, projectId], i) =>
      S.expenses.push({
        id: "de" + i,
        title,
        amount: Math.round(amount),
        currency: "IRR",
        category,
        date: dm(o, d),
        projectId,
        notes: "",
        ...D(i + 30),
      }),
    );
  }

  document.addEventListener("click", async (e) => {
    if (!e.target.closest("#more,.moreb")) closeMore();
    const b = e.target.closest("[data-a]");
    if (!b) return;
    const a = b.dataset.a,
      k = b.dataset.k,
      id = b.dataset.id;
    if (a === "nav") go(b.dataset.v);
    else if (a === "more")
      $("#more").classList.contains("open") ? closeMore() : openMore();
    else if (a === "add") openForm(k);
    else if (a === "edit") openForm(k, id);
    else if (a === "del") del(k, id);
    else if (a === "close") $("#dlg").close();
    else if (a === "legacy") {
      ui.tx.cur = legacy()[0];
      go("transactions");
    } else if (a === "demo") {
      demo();
      save();
      render();
      toast("داده‌ی نمونه اضافه شد");
    } else if (a === "undemo") {
      if (
        await ask(
          "همه‌ی رکوردهای نمونه حذف شوند؟ رکوردهای خودتان باقی می‌مانند.",
          "حذف",
        )
      ) {
        ["clients", "projects", "income", "expenses"].forEach(
          (x) => (S[x] = S[x].filter((y) => !y.demo)),
        );
        save();
        render();
        toast("داده‌ی نمونه حذف شد");
      }
    } else if (a === "lock") {
      localStorage.removeItem(PWK);
      synced = false;
      askPassword().then((p) => {
        if (p !== null) localStorage.setItem(PWK, p);
        pull();
      });
    } else if (a === "clear") {
      if (
        await ask(
          "همه‌ی مشتریان، پروژه‌ها، درآمدها و هزینه‌ها حذف شوند؟ این کار قابل بازگشت نیست. اگر ممکن است به آن‌ها نیاز داشته باشید، ابتدا نسخه‌ی پشتیبان بگیرید.",
          "حذف همه",
        )
      ) {
        S = empty();
        save();
        render();
        toast("همه‌ی اطلاعات حذف شد");
      }
    } else if (a === "export") {
      $("#dlg").innerHTML =
        `<h2 id="dt">دریافت نسخه‌ی پشتیبان</h2><p class="mu" style="margin-top:0">این JSON را کپی کنید و جای امنی نگه دارید. دریافت فایل ممکن است در بعضی نمایش‌های جاسازی‌شده مسدود باشد.</p><textarea class="big" id="exp" dir="ltr" readonly aria-label="JSON پشتیبان">${esc(JSON.stringify(S, null, 2))}</textarea><div class="acts"><button class="btn" data-a="close">بستن</button><button class="btn" data-a="dl">دریافت فایل</button><button class="btn pr" data-a="copy">کپی</button></div>`;
      $("#dlg").showModal();
    } else if (a === "copy") {
      const t = $("#exp");
      try {
        await navigator.clipboard.writeText(t.value);
        toast("در کلیپ‌بورد کپی شد");
      } catch {
        t.select();
        toast("متن را به‌صورت دستی انتخاب و کپی کنید", "er");
      }
    } else if (a === "dl") {
      const l = document.createElement("a");
      l.href = URL.createObjectURL(
        new Blob([$("#exp").value], { type: "application/json" }),
      );
      l.download = "ledger-backup-" + today() + ".json";
      l.click();
      setTimeout(() => URL.revokeObjectURL(l.href), 1000);
    } else if (a === "import") {
      let d;
      try {
        d = clean(JSON.parse($("#imp").value));
      } catch {
        toast(
          "این فایل پشتیبان معتبر نیست. JSON را بررسی کنید و دوباره تلاش کنید.",
          "er",
        );
        return;
      }
      if (
        await ask(
          `اطلاعات فعلی با ${fa(d.income.length)} درآمد، ${fa(d.expenses.length)} هزینه، ${fa(d.clients.length)} مشتری و ${fa(d.projects.length)} پروژه جایگزین شود؟`,
          "جایگزین کن",
        )
      ) {
        S = d;
        save();
        render();
        toast("نسخه‌ی پشتیبان بازگردانی شد");
      }
    }
  });
  document.addEventListener("submit", (e) => {
    if (e.target.id === "ef") {
      e.preventDefault();
      submitForm(e.target);
    }
  });
  document.addEventListener("input", (e) => {
    const t = e.target;
    if (t.dataset.tx) {
      ui.tx[t.dataset.tx] = t.value;
      txBody();
    } else if (t.type === "date" && t.form && t.form.id === "ef") {
      const h = $("#h-" + t.name);
      if (h) h.textContent = t.value ? jfull(t.value) : "";
    }
  });
  document.addEventListener("change", async (e) => {
    if (e.target.dataset.sel === "cur") {
      ui.cur = e.target.value;
      render();
    }
    if (e.target.id === "impf" && e.target.files[0]) {
      try {
        $("#imp").value = await e.target.files[0].text();
      } catch {
        toast("خواندن فایل ممکن نشد", "er");
      }
    }
  });

  $("#nav").addEventListener("keydown", (e) => {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key)) return;
    const it = [...$("#nav").querySelectorAll(".ni")].filter(
        (x) => x.offsetParent,
      ),
      i = it.indexOf(document.activeElement);
    if (i < 0) return;
    e.preventDefault();
    it[
      e.key === "Home"
        ? 0
        : e.key === "End"
          ? it.length - 1
          : (i + (e.key === "ArrowLeft" ? 1 : -1) + it.length) % it.length
    ].focus();
  });
  $("#more").addEventListener("keydown", (e) => {
    if (e.key !== "ArrowUp" && e.key !== "ArrowDown") return;
    const it = [...$("#more").querySelectorAll(".pi")],
      i = it.indexOf(document.activeElement);
    e.preventDefault();
    it[(i + (e.key === "ArrowDown" ? 1 : -1) + it.length) % it.length].focus();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && $("#more").classList.contains("open")) {
      closeMore();
      $(".moreb").focus();
    }
  });
  let sm = innerWidth < 600;
  addEventListener("resize", () => {
    if (innerWidth >= 900) closeMore();
    if (innerWidth < 600 !== sm) {
      sm = innerWidth < 600;
      render();
    } else syncNav();
  });
  S = load();
  buildNav();
  render();
  pull();
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => {
    syncNav();
    requestAnimationFrame(() => $("#nav").classList.add("ready"));
  });
})();
