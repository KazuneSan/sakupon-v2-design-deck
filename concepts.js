const pages = {
  start: "初回体験",
  input: "資料を追加",
  result: "SQL結果",
  review: "定義のレビュー",
  theme: "設定 / 表示",
};
const formats = {
  ddl: {
    title: "注文テーブルの構造を一つ",
    detail: "知りたい項目が入っているテーブルの列名と型から始めます。",
    example: "CREATE TABLE orders (\n  order_date DATE,\n  team VARCHAR,\n  amount DECIMAL(12, 2),\n  refunded BOOLEAN\n);",
  },
  sql: {
    title: "似た集計に使っているSQLを一件",
    detail: "利用が許可された列名と集計条件の例を選びます。",
    example: "SELECT team, SUM(amount) AS sales\nFROM orders\nWHERE refunded = FALSE\nGROUP BY team;",
  },
  definition: {
    title: "売上の定義から、質問に関係する段落",
    detail: "何を売上に含めるか、除外条件があれば合わせて渡します。",
    example: "売上はチーム別に注文金額を合計する。\n返品済みの注文は、売上の集計から除く。",
  },
};
const content = document.querySelector("#concepts");
const root = document.documentElement;
const detail = document.querySelector("#detail-dialog");
const systemTheme = matchMedia("(prefers-color-scheme: dark)");
const generate = document.querySelector("#generate-sample");
const samplePeriod = document.querySelector("#sample-period");
const sql = document.querySelector("#generated-sql");
const defaultSql = sql.textContent.trim();
let format = "ddl";
let themePreference = "light";
let includeReturns = false;

function showConcept() {
  const key = location.hash.slice(1);
  const page = Object.hasOwn(pages, key) ? key : "start";
  for (const section of content.querySelectorAll(".concept")) section.hidden = section.id !== page;
  for (const link of document.querySelectorAll(".demo-nav a, .side-links a, .side-bottom a")) {
    if (link.hash === "#" + page) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  }
  document.querySelector("#breadcrumb").textContent = pages[page];
  document.querySelector(".compact-menu").open = false;
  window.scrollTo(0, 0);
}

function updateChoice(group, selected) {
  for (const button of document.querySelectorAll(group)) button.setAttribute("aria-pressed", String(button === selected));
}

addEventListener("hashchange", showConcept);
showConcept();

document.querySelector("#apply-sample").addEventListener("click", event => {
  document.querySelector("#sample-status").textContent = "サンプル資料2件を選択済み";
  document.querySelector("#sample-clarification").hidden = false;
  event.currentTarget.disabled = true;
  samplePeriod.focus();
});
samplePeriod.addEventListener("change", () => { generate.disabled = !samplePeriod.checked; });
generate.addEventListener("click", () => { document.querySelector("#sample-output").hidden = false; });

for (const button of document.querySelectorAll("[data-kind]")) {
  button.addEventListener("click", () => {
    format = button.dataset.kind;
    const item = formats[format];
    document.querySelector("#file-title").textContent = item.title;
    document.querySelector("#file-description").textContent = item.detail;
    document.querySelector("#file-example").textContent = item.example;
    updateChoice("[data-kind]", button);
  });
}

const dialogText = {
  terms: ["利用規約", "正式文書へのリンク位置を示すプレビューです。"],
  privacy: ["プライバシーポリシー", "正式文書へのリンク位置を示すプレビューです。"],
  table: ["注文テーブルの定義", "チーム名は orders.team、注文日は orders.order_date を使います。"],
  source: ["売上の定義", "チーム別に注文金額を合計します。既定の集計は返品済みの注文を除きます。"],
};
document.addEventListener("click", event => {
  const trigger = event.target.closest("[data-dialog]");
  if (!trigger) return;
  const key = trigger.dataset.dialog;
  const [title, message] = key === "preview"
    ? ["送信内容の確認", formats[format].title + "\n" + formats[format].example + "\n\nここではサンプルを表示しています。"]
    : dialogText[key];
  document.querySelector("#dialog-title").textContent = title;
  document.querySelector("#dialog-body").textContent = message;
  detail.showModal();
});

document.querySelector("#adjust-result").addEventListener("click", event => {
  includeReturns = !includeReturns;
  document.querySelector("#returns-label").textContent = includeReturns ? "返品済みの注文を含む（今回のみ）" : "返品済みの注文を除外";
  sql.textContent = includeReturns ? defaultSql.replace("\n  AND refunded = FALSE", "") : defaultSql;
  event.currentTarget.textContent = includeReturns ? "既定の条件に戻す" : "返品の扱いを変更";
  document.querySelector("#copy-status").textContent = "";
});
document.querySelector("#copy-sql").addEventListener("click", async () => {
  const status = document.querySelector("#copy-status");
  try {
    await navigator.clipboard.writeText(sql.textContent.trim());
    status.textContent = "コピーしました";
  } catch {
    status.textContent = "SQLを選択してコピーできます";
  }
});

function decideReview(adopt) {
  document.querySelector("#review-status").textContent = adopt ? "採用済み" : "見送り";
  document.querySelector("#approve").disabled = true;
  document.querySelector("#reject").disabled = true;
}
document.querySelector("#approve").addEventListener("click", () => decideReview(true));
document.querySelector("#reject").addEventListener("click", () => decideReview(false));

function updateTheme() {
  root.dataset.theme = themePreference === "system" ? (systemTheme.matches ? "dark" : "light") : themePreference;
}
for (const button of document.querySelectorAll("[data-theme-choice]")) {
  button.addEventListener("click", () => {
    themePreference = button.dataset.themeChoice;
    updateChoice("[data-theme-choice]", button);
    updateTheme();
  });
}
systemTheme.addEventListener("change", updateTheme);
for (const button of document.querySelectorAll("[data-sidebar-choice]")) {
  button.addEventListener("click", () => {
    root.dataset.sidebar = button.dataset.sidebarChoice;
    updateChoice("[data-sidebar-choice]", button);
  });
}
document.querySelector("#icon-toggle").addEventListener("click", event => {
  const button = event.currentTarget;
  const show = button.getAttribute("aria-pressed") !== "true";
  root.dataset.icons = show ? "shown" : "hidden";
  button.setAttribute("aria-pressed", String(show));
});
