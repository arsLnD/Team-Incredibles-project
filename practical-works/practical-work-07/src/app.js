"use strict";
const $ = (s) => document.querySelector(s);
const key = "incredible-644-v1";
const pad = (n) => String(n).padStart(2, "0");
const iso = (d) =>
  [d.getFullYear(), pad(d.getMonth() + 1), pad(d.getDate())].join("-");
const today = iso(new Date()),
  current = today.slice(0, 7);
const last = (m) => new Date(+m.slice(0, 4), +m.slice(5), 0).getDate();
const months = (m) => Number(m.slice(0, 4)) * 12 + Number(m.slice(5, 7));
function advance(date, n = 1, day = +date.slice(-2)) {
  const d = new Date(+date.slice(0, 4), +date.slice(5, 7) - 1 + n, 1);
  d.setDate(Math.min(day, last(iso(d).slice(0, 7))));
  return iso(d);
}
const fmt = (d) =>
  new Date(d + "T12:00").toLocaleDateString("ru", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
const esc = (s) =>
  String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
const rub = (n) =>
  (n / 100).toLocaleString("ru-RU", { maximumFractionDigits: 2 }) + " ₽";
const sum = (a, f = (x) => x.amount) => a.reduce((s, x) => s + f(x), 0);
const colors = [
  "#238773",
  "#516ac0",
  "#d58834",
  "#a15da2",
  "#319db1",
  "#cc6268",
];
function budget(family, demo) {
  const names = family ? ["Елена", "Сергей"] : ["Я"];
  const cats = [
    "Еда",
    "Транспорт",
    "Досуг",
    "Подписки",
    "Другое",
    "Стипендия",
    "Зарплата",
    "Прочие доходы",
  ].map((name, i) => ({ name, income: i > 4, personal: family && i === 2 }));
  const ops = demo
    ? [
        [family ? 50000 : 8000, family ? 6 : 5, "", 0],
        [60, 1, "Проезд", 0],
        [350, 0, "Обед", family ? 1 : 0],
      ].map(([a, cat, note, u]) => ({
        amount: a * 100,
        cat,
        note,
        author: names[u],
        date: today,
      }))
    : [];
  return {
    names,
    user: 0,
    cats,
    ops,
    plan: demo
      ? {
          [current]: {
            income: family ? 5000000 : 800000,
            limits: { 0: 200000, 1: 100000, 2: 80000 },
          },
        }
      : {},
    goals: demo
      ? [
          {
            name: "Ноутбук",
            amount: 6000000,
            saved: 1800000,
            date: advance(today, 6),
          },
        ]
      : [],
    bills: demo
      ? [
          {
            name: "Подписка",
            amount: 29900,
            date:
              current +
              "-" +
              pad(Math.min(last(current), +today.slice(-2) + 2)),
            repeat: 1,
            lead: 2,
          },
        ]
      : [],
  };
}
const init = (demo) => ({
  mode: 0,
  books: [budget(false, demo), budget(true, demo)],
  dark: false,
});
let state = JSON.parse(localStorage.getItem(key)) || init(true),
  b,
  month = current,
  filter = 0,
  edit = -1,
  back = "home",
  preset,
  msg = "";
function save(text = "") {
  localStorage.setItem(key, JSON.stringify(state));
  msg = text;
}
const titles = {
  home: "Главная",
  ops: "Операции",
  form: "Новая операция",
  stats: "Аналитика",
  plan: "Планирование",
  goals: "Цели",
  bills: "Регулярные платежи",
  family: "Семейный бюджет",
  more: "Ещё",
};
const icons = {
  home: "M3 11 12 3 21 11 M5 10V21H19V10 M10 21V15H14V21",
  ops: "M8 5H21M8 12H21M8 19H21M3 5H4M3 12H4M3 19H4",
  stats: "M3 20H21M6 16V10M12 16V4M18 16V7",
  goals:
    "M12 2A10 10 0 1 1 11.99 2M12 6A6 6 0 1 1 11.99 6M12 11A1 1 0 1 1 11.99 11",
  more: "M4 12H5M12 12H13M20 12H21",
};
const row = (x, y) => `<div class="row"><span>${x}</span><b>${y}</b></div>`;
const card = (x, title = "") =>
  `<div class="card">${title ? "<h2>" + title + "</h2>" : ""}${x}</div>`;
const btn = (text, action, cl = "") =>
  `<button type="button" class="${cl}" onclick="${esc(action)}">${text}</button>`;
const bar = (n, color = colors[0]) =>
  `<div class="bar"><i style="width:${Math.min(100, n)}%;background:${color}"></i></div>`;
const actions = (...a) => `<div class="actions">${a.join("")}</div>`;
const stack = (...a) => `<div class="stack">${a.join("")}</div>`;
const grid = (a, b) => `<div class="grid">${stack(a)}${stack(b)}</div>`;
const href = (id, text = titles[id]) =>
  `<a class="btn" href="#${id}">${text}</a>`;
const field = (label, name, value = "", type = "text", extra = "") =>
  `<label>${label}<input required type="${type}" name="${name}" value="${esc(value)}" maxlength="48" ${extra}></label>`;
const money = (label, name, a, min = 0.01) =>
  field(
    label + " (₽)",
    name,
    a == null ? "" : a / 100,
    "number",
    `inputmode="decimal" min="${min}" max="999999999" step=".01"`,
  );
const option = (v, t, yes) =>
  `<option value="${v}" ${yes ? "selected" : ""}>${t}</option>`;
const period = () =>
  `<div class="pair">${btn("‹", "shiftMonth(-1)")}<strong>${new Date(month + "-01T12:00").toLocaleDateString("ru", { month: "long", year: "numeric" })}</strong>${btn("›", "shiftMonth(1)")}</div>`;
function shiftMonth(n) {
  month = advance(month + "-01", n).slice(0, 7);
  render();
}
function total(m) {
  const list = b.ops.filter((o) => o.date.startsWith(m));
  const spent = b.cats.map((c, i) => sum(list.filter((o) => o.cat === i)));
  const income = sum(list.filter((o) => b.cats[o.cat].income)),
    expense = sum(list) - income;
  const plan = b.plan[m] || { income: 0, limits: {} };
  return { income, expense, spent, plan, balance: income - expense };
}
function limits(t) {
  return (
    b.cats
      .map((c, i) => {
        const l = t.plan.limits[i],
          v = t.spent[i],
          p = l ? Math.floor((v * 100) / l) : 0;
        if (c.income || !l) return "";
        return (
          row(esc(c.name), rub(v) + " из " + rub(l)) +
          bar(p, p >= 90 ? "#da7532" : colors[i % 6]) +
          `<small class="${p >= 90 ? "danger" : ""}">${p}% лимита${v > l ? " · Лимит превышен на " + rub(v - l) : p >= 90 ? " · Достигнут порог 90%" : ""}</small>`
        );
      })
      .join("") || "<p>Лимиты пока не заданы</p>"
  );
}
const bills = () =>
  b.bills.slice().sort((x, y) => x.date.localeCompare(y.date));
function due(x) {
  const n = Math.round((Date.parse(x.date) - Date.parse(today)) / 86400000);
  return n < 0
    ? "Срок прошёл"
    : n === 0
      ? "Сегодня"
      : n <= x.lead
        ? "Скоро платёж"
        : "Ближайший платёж";
}
function home() {
  const t = total(current),
    next = bills()[0],
    reserve = sum(b.bills.filter((x) => x.date.slice(0, 7) <= current));
  const free = t.balance - reserve,
    days = last(current) - Number(today.slice(-2)) + 1;
  const hero = `<div class="card hero">Можно потратить сегодня<div class="big">${rub(Math.max(0, Math.floor(free / days)))}</div>${row("Свободно до конца месяца", rub(free))}</div>`;
  const fast = card(
    stack(
      actions(
        btn("+ Расход", "operation(0)", "primary"),
        btn("+ Доход", "operation(1)"),
      ),
      `<div><h2>Частые траты</h2><div class="three templates">${[
        ["Кофе", 250, 0],
        ["Проезд", 60, 1],
        ["Обед", 350, 0],
      ]
        .map(([n, a, c]) =>
          btn(
            n + "<small>" + rub(a * 100) + "</small>",
            `operation(0,-1,${a},${c},'${n}')`,
          ),
        )
        .join("")}</div></div>`,
    ),
    "Быстрое добавление",
  );
  const reminder = next
    ? `<a class="warn" href="#bills">${due(next)}${row(esc(next.name), rub(next.amount))}<small>${fmt(next.date)}</small></a>`
    : href("bills");
  return grid(
    hero + fast + reminder,
    card(
      row("Доходы", rub(t.income)) +
        row("Расходы", rub(t.expense)) +
        row("Остаток", rub(t.balance)) +
        row("Резерв на платежи", rub(reserve)) +
        `<small>Свободную сумму делим на число дней до конца месяца, включая сегодня (${days}).</small>`,
      "Бюджет на месяц",
    ) +
      card(
        limits(t) + "<br>" + href("plan", "Изменить лимиты"),
        "Расходы по категориям",
      ),
  );
}
function historyList(all = false) {
  let date = "";
  return (
    b.ops
      .map((o, i) => ({ ...o, i }))
      .reverse()
      .filter(
        (o) =>
          all ||
          (o.date.startsWith(month) &&
            (!filter || Number(b.cats[o.cat].income) + 1 === filter)),
      )
      .sort((x, y) => y.date.localeCompare(x.date))
      .map((o) => {
        const c = b.cats[o.cat],
          head = date === o.date ? "" : "<small>" + fmt(o.date) + "</small>";
        date = o.date;
        return (
          head +
          btn(
            `<span>${esc(o.note || c.name)}<small>${esc(c.name)}${state.mode ? " · " + esc(o.author) + (c.personal ? " · личная" : " · общая") : ""}</small></span><b class="money ${c.income ? "plus" : ""}">${c.income ? "+" : "−"}${rub(o.amount)} ›</b>`,
            `operation(${+c.income},${o.i})`,
            "item",
          )
        );
      })
      .join("") || "<p>За этот период операций нет</p>"
  );
}
function operations() {
  const t = total(month);
  return grid(
    card(
      stack(
        period(),
        '<div class="three">' +
          ["Все", "Расходы", "Доходы"]
            .map((n, i) =>
              btn(n, `filter=${i};render()`, filter === i ? "selected" : ""),
            )
            .join("") +
          "</div>",
        (filter !== 1 ? row("Доходы", rub(t.income)) : "") +
          (filter !== 2 ? row("Расходы", rub(t.expense)) : ""),
        btn("+ Операция", "operation(0)", "primary"),
      ),
    ),
    card(
      "<small>Нажмите на запись, чтобы изменить или удалить её.</small><br>" +
        historyList(),
      "Журнал",
    ),
  );
}
function operation(income, i = -1, amount, cat, note = "") {
  back = location.hash.slice(1) || "home";
  edit = i;
  preset = {
    income: !!income,
    ...(b.ops[i] || { amount: amount * 100 || null, cat, note, date: today }),
  };
  location.hash = "form";
}
function categories(inc, sel) {
  return b.cats
    .map((c, i) =>
      c.income === inc
        ? `<label class="choice"><input required type="radio" name="cat" value="${i}" ${i === sel ? "checked" : ""}>${esc(c.name)}</label>`
        : "",
    )
    .join("");
}
function form() {
  const o = preset || { income: false, date: today, note: "" };
  return card(`<form id="op">${actions(...["Расход", "Доход"].map((v, i) => `<label class="choice"><input type="radio" name="kind" value="${i}" ${i === +o.income ? "checked" : ""} onchange="$('#cats').innerHTML=categories(!!+this.value)">${v}</label>`))}
 ${money("Сумма", "amount", o.amount)}<div>Категория<div class="actions" id="cats">${categories(o.income, o.cat)}</div></div>
 ${field("Дата", "date", o.date, "date", `min="2000-01-01" max="${today}"`)}
 <label>Комментарий<input name="note" maxlength="60" value="${esc(o.note)}"></label>
 ${actions(`<button class="primary">Сохранить операцию</button>`, href(back, "Отмена"))}
 ${edit >= 0 ? btn("Удалить операцию", "removeOp()", "danger") : ""}</form>`);
}
function removeOp() {
  if (confirm("Удалить эту операцию?")) {
    b.ops.splice(edit, 1);
    save("Операция удалена");
    location.hash = back;
  }
}
function stats() {
  const t = total(month);
  let p = 0,
    legend = "",
    parts = [];
  t.spent.forEach((v, i) => {
    if (!v || b.cats[i].income) return;
    const share = (v / t.expense) * 100,
      color = colors[i % 6];
    parts.push(color + " " + p + "% " + (p + share) + "%");
    p += share;
    legend += row(
      `<i class="dot" style="background:${color}"></i>${esc(b.cats[i].name)} · ${share.toFixed(1)}%`,
      rub(v),
    );
  });
  return grid(
    card(
      period() +
        row("Доходы", rub(t.income)) +
        row("Расходы", rub(t.expense)) +
        row("Фактический остаток", rub(t.balance)),
    ) +
      card(
        parts.length
          ? `<div class="ring" style="background:conic-gradient(${parts.join(",")})"><b>${rub(t.expense)}</b></div>${legend}`
          : "<p>Расходов нет</p>" + btn("+ Расход", "operation(0)"),
        "Структура расходов",
      ),
    card(limits(t) + "<br>" + href("plan", "Посмотреть план"), "План и факт"),
  );
}
function plan() {
  const t = total(month),
    s = sum(Object.values(t.plan.limits), (v) => v);
  return grid(
    card(
      period() +
        row("План доходов", rub(t.plan.income)) +
        row("Лимиты", rub(s)) +
        row("Свободно", rub(t.plan.income - s)) +
        btn("Изменить план", 'modal("income")'),
    ) + card(limits(t), "Порог предупреждения 90%"),
    card(
      "<small>Выберите категорию для изменения названия или лимита.</small>" +
        b.cats
          .map((c, i) =>
            btn(
              "<span>" +
                esc(c.name) +
                "</span><small>" +
                (c.income
                  ? "Доход"
                  : t.plan.limits[i]
                    ? rub(t.plan.limits[i])
                    : "Без лимита") +
                " ›</small>",
              `modal('cat',${i})`,
              "item",
            ),
          )
          .join("") +
        btn("+ Категория", 'modal("cat")', "primary"),
      "Категории",
    ),
  );
}
function goals() {
  return (
    btn("+ Новая цель", 'modal("goal")', "primary") +
    b.goals
      .map((x, i) => {
        const p = Math.floor((x.saved * 100) / x.amount),
          n = Math.max(1, months(x.date) - months(current));
        return card(
          row(esc(x.name), p + "%") +
            bar(p) +
            row("Накоплено", rub(x.saved) + " из " + rub(x.amount)) +
            row("Срок", fmt(x.date)) +
            (p === 100
              ? "<p>Цель достигнута</p>"
              : x.date <= today
                ? "<p>Срок наступил. Измените дату или сумму.</p>"
                : row(
                    "Взнос в месяц",
                    rub(Math.ceil((x.amount - x.saved) / n)),
                  )) +
            btn("Изменить накопления", `modal('goal',${i})`),
        );
      })
      .join("") +
    "<small>Остаток делим на число месяцев до срока, минимум на один. Накопления учитываются отдельно от журнала.</small>"
  );
}
function payments() {
  return (
    btn("+ Запланировать платёж", 'modal("bill")', "primary") +
    card(row("Ближайшие списания", rub(sum(b.bills)))) +
    bills()
      .map((x) => {
        const i = b.bills.indexOf(x);
        return card(
          row(esc(x.name), rub(x.amount)) +
            `<p class="warn">${due(x)} · ${fmt(x.date)}</p><br><small>${x.repeat ? "Ежемесячно" : "Один раз"}. Напоминание за ${x.lead} дн.</small><br>` +
            actions(
              btn("Оплачено", `pay(${i})`, "primary"),
              btn("Изменить", `modal('bill',${i})`),
            ),
        );
      })
      .join("")
  );
}
function pay(i) {
  const x = b.bills[i];
  b.ops.push({
    cat: 3,
    note: x.name,
    amount: x.amount,
    date: today,
    author: b.names[b.user],
  });
  if (x.repeat) x.date = advance(x.date, 1, x.day);
  else b.bills.splice(i, 1);
  save("Платёж добавлен в журнал");
  render();
}
function family() {
  const f = state.books[1];
  return (
    card(
      stack(
        actions(
          ...["Личный", "Семейный"].map((v, i) =>
            btn(
              v,
              `state.mode=${i};month=current;filter=0;save();location.hash='home'`,
              state.mode === i ? "selected" : "",
            ),
          ),
        ),
        "<small>Оба режима работают на этом устройстве. Все участники видят общий журнал, в том числе личные категории.</small>",
      ),
      "Режим бюджета",
    ) +
    card(
      row(
        "Общий остаток за месяц",
        rub(
          f.ops.reduce(
            (n, o) =>
              n +
              (o.date.startsWith(current)
                ? (f.cats[o.cat].income ? 1 : -1) * o.amount
                : 0),
            0,
          ),
        ),
      ) +
        f.names
          .map((n, i) =>
            btn(
              esc(n) + (f.user === i ? " ✓" : ""),
              `state.mode=1;state.books[1].user=${i};save('Выбран автор семейных операций');render()`,
              "item",
            ),
          )
          .join("") +
        btn("+ Добавить участника", 'modal("user")'),
      "Участники (" + f.names.length + ")",
    ) +
    (state.mode ? card(historyList(true), "Общая история") : "")
  );
}
function more() {
  return grid(
    card(stack(href("plan"), href("bills"), href("family")), "Разделы"),
    card(
      stack(
        btn(
          state.dark ? "Светлая тема" : "Тёмная тема",
          "state.dark=!state.dark;save();render()",
        ),
        btn("Скачать журнал CSV", "downloadCSV()"),
        btn("Вернуть учебный пример", "resetData(true)"),
        btn("Очистить все данные", "resetData(false)", "danger"),
        "<small>Вводите только вымышленные данные. Сброс затронет оба бюджета в этом браузере.</small>",
      ),
      "Настройки и данные",
    ),
  );
}
function resetData(demo) {
  if (
    confirm(
      "Заменить данные обоих бюджетов " +
        (demo ? "учебным примером?" : "пустыми журналами?"),
    )
  ) {
    state = init(demo);
    month = current;
    filter = 0;
    save();
    location.hash = "home";
  }
}
function downloadCSV() {
  const quote = (v) =>
    '"' +
    String(v)
      .replace(/^([\s]*[=+@-])/, "'$1")
      .replaceAll('"', '""') +
    '"';
  const rows = [
    ["Дата", "Тип", "Сумма", "Категория", "Комментарий", "Автор"],
    ...b.ops.map((o) => [
      o.date,
      b.cats[o.cat].income ? "Доход" : "Расход",
      (o.amount / 100).toFixed(2).replace(".", ","),
      b.cats[o.cat].name,
      o.note,
      o.author,
    ]),
  ];
  const a = document.createElement("a");
  a.href = URL.createObjectURL(
    new Blob(
      ["\ufeff" + rows.map((r) => r.map(quote).join(";")).join("\r\n")],
      { type: "text/csv;charset=utf-8" },
    ),
  );
  a.download = "Incredible.csv";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
function modal(kind, i = -1) {
  const box = $("dialog"),
    x = ({ cat: b.cats, goal: b.goals, bill: b.bills }[kind] || [])[i] || {},
    p = total(month).plan;
  const name = field(
    kind === "user" ? "Имя" : "Название",
    "name",
    x.name || "",
    "text",
    'pattern=".*\\S.*"',
  );
  const fields = {
    income: money("План доходов", "income", p.income, 0),
    cat:
      name +
      (i < 0
        ? '<label>Тип<select name="income" onchange="this.form.limit.disabled=this.value===\'1\'"><option value="0">Расход</option><option value="1">Доход</option></select></label>'
        : "") +
      (x.income
        ? ""
        : money("Лимит на месяц, 0 без лимита", "limit", p.limits[i] || 0, 0)) +
      (state.mode
        ? '<label>Категория<select name="personal">' +
          option(0, "Общая") +
          option(1, "Личная", x.personal) +
          "</select></label>"
        : ""),
    user: name,
    goal:
      name +
      money("Сумма цели", "amount", x.amount) +
      money("Уже накоплено", "saved", x.saved || 0, 0) +
      field("Срок", "date", x.date || advance(today, 6), "date"),
    bill:
      name +
      money("Сумма", "amount", x.amount) +
      field("Дата", "date", x.date || today, "date") +
      '<label>Повтор<select name="repeat">' +
      option(1, "Ежемесячно") +
      option(0, "Один раз", x.repeat === 0) +
      "</select></label>" +
      field(
        "Напомнить за столько дней",
        "lead",
        x.lead ?? 2,
        "number",
        'min="0" max="31"',
      ),
  };
  box.innerHTML = `<form>${fields[kind]}<p class="danger" role="alert"></p>${actions('<button class="primary">Сохранить</button>', btn("Отмена", "$('dialog').close()"))}${i >= 0 && ["bill", "goal"].includes(kind) ? btn("Удалить", `if(confirm('Удалить запись?')){b.${kind}s.splice(${i},1);save();render()}`, "danger") : ""}</form>`;
  box.querySelector("form").onsubmit = (e) => {
    e.preventDefault();
    const v = Object.fromEntries(new FormData(e.target)),
      name = v.name?.trim(),
      amount = Math.round(v.amount * 100),
      saved = Math.round(v.saved * 100),
      date = v.date;
    const error = (t) => (box.querySelector("p").textContent = t);
    if (kind === "income" || kind === "cat") b.plan[month] = p;
    if (kind === "income") p.income = Math.round(v.income * 100);
    if (kind === "cat") {
      const income = x.income ?? !!+v.income;
      if (
        b.cats.some(
          (c, j) =>
            i !== j &&
            c.name.toLowerCase() === name.toLowerCase() &&
            income === c.income,
        )
      )
        return error("Такая категория уже есть");
      const j = i < 0 ? b.cats.length : i;
      b.cats[j] = { name, income, personal: !!+v.personal };
      if (!income) p.limits[j] = Math.round(v.limit * 100);
    }
    if (kind === "user") {
      const f = state.books[1];
      if (f.names.includes(name)) return error("Такой участник уже есть");
      f.names.push(name);
      state.mode = 1;
      f.user = f.names.length - 1;
    }
    if (kind === "goal") {
      if (saved > amount) return error("Накопления превышают сумму цели");
      b.goals[i < 0 ? b.goals.length : i] = { name, date, amount, saved };
    }
    if (kind === "bill")
      b.bills[i < 0 ? b.bills.length : i] = {
        name,
        date,
        amount,
        repeat: +v.repeat,
        lead: +v.lead,
        day: +date.slice(-2),
      };
    save("Изменения сохранены");
    render();
  };
  box.showModal();
}
const pages = {
  home,
  ops: operations,
  form,
  stats,
  goals,
  more,
  plan,
  bills: payments,
  family,
};
function render() {
  $("dialog").close();
  $("dialog").innerHTML = "";
  b = state.books[state.mode];
  const page = Object.hasOwn(pages, location.hash.slice(1))
    ? location.hash.slice(1)
    : "home";
  if (page !== "form") {
    preset = null;
    edit = -1;
  }
  document.body.classList.toggle("dark", state.dark);
  $("h1").textContent =
    page === "form" && edit >= 0 ? "Изменить операцию" : titles[page];
  $("#mode").textContent = state.mode
    ? "Семейный · " + b.names[b.user] + " ›"
    : "Личный бюджет ›";
  $("nav").innerHTML = Object.entries(icons)
    .map(
      ([id, path]) =>
        `<a href="#${id}" class="${id === (icons[page] ? page : page === "form" ? "ops" : "more") ? "active" : ""}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="${path}"/></svg>${titles[id]}</a>`,
    )
    .join("");
  $("#notice").textContent = msg;
  msg = "";
  $("section").innerHTML = pages[page]();
  if (page === "form")
    $("#op").onsubmit = (e) => {
      e.preventDefault();
      const v = Object.fromEntries(new FormData(e.target));
      const o = {
        cat: +v.cat,
        amount: Math.round(v.amount * 100),
        note: v.note.trim(),
        date: v.date,
        author: b.ops[edit]?.author || b.names[b.user],
      };
      b.ops[edit < 0 ? b.ops.length : edit] = o;
      month = v.date.slice(0, 7);
      filter = 0;
      save("Операция сохранена. Остаток за месяц " + rub(total(month).balance));
      location.hash = back;
    };
}
window.onhashchange = () => {
  render();
  scrollTo(0, 0);
};
if (!localStorage.getItem(key)) save();
render();
