const requirements = [
  { title: "資料を渡すだけで、自然言語からSQLを作れる", detail: "まずサンプルで、資料を渡して質問するところまで体験する。", issues: [1, 2] },
  { title: "使うほど社内ナレッジが溜まる", detail: "回答や訂正を共有できる定義につなげ、次回の聞き直しを減らす。", issues: [2, 3, 4] },
  { title: "使い慣れたSaaSのように操作できる", detail: "基本操作の配置・順序・反応に、普段の操作経験を活かせる。", issues: [5] },
];

// 各Issueの after に { src, caption } を追加する。競合事例は research に記録する。
const issues = [
  {
    title: "資料を渡すとSQLを作れることを体験する",
    component: "A オンボーディング",
    task: "サンプルのDDLや定義書を渡し、自然言語で依頼してSQLを得る",
    asIs: {
      title: "サンプルを渡して登録する練習がある",
      detail: "現行ツアーではサンプルSQLを渡し、定義の確認と追加を練習できる。練習ツアー自体は、自然言語で質問してSQLを得るところまでつながっていない。",
    },
    toBe: {
      title: "少しの資料で質問できると実感する",
      detail: "用意されたDDLや定義書を渡し、「先月の売上を出して」と聞く。資料の内容が使われたと分かるSQLがその場で見える。",
    },
    requirement: "サンプル資料を渡す、AIの確認に答える、SQLを得る流れを一続きにする。画面ごとの操作はIssue 05の基準で確認する。",
    acceptance: "初見の人がサンプル資料を渡し、自分で質問してSQLを得られる。何を渡せば始められるかを説明できる。",
    subIssues: [{ label: "育て方の案内", text: "まず一つの用途から始め、チームの回答で定義を増やしていくイメージを伝える（Issue 04）。" }],
    before: { src: "media/before-1.webp", caption: "オンボーディングツアーの開始画面" },
    after: { src: "media/after-1.webp", caption: "資料を選び、質問からSQLを得る", preview: "start" },
    research: "案内を読んだ直後に、入力と質問を試せるか",
  },
  {
    title: "自社資料を安心して渡せる",
    component: "B-1 ナレッジ入力 + C SQL生成",
    task: "手元のDDLと既存SQLを渡し、自社データについて質問する",
    asIs: {
      title: "案内はあるが、手元の資料で判断が要る",
      detail: "現行ツアーには情報の取り扱いと入力禁止事項がある。ツアー内の利用規約とプライバシーポリシーはPoCドラフトの表記。",
    },
    toBe: {
      title: "送ってよい範囲と、最初に必要な量が分かる",
      detail: "調べたいテーマに絞り、DDL一つやSQL例一件から用意できる。入力前に、送る内容と取り扱いを確かめられる。",
    },
    requirement: "入力欄のそばで資料の例と取り扱いを確認できる。読み取った定義と要確認の箇所を示し、同じPJの質問欄へつなぐ。",
    acceptance: "担当者が送信前に正式文書を開き、入力できる情報と送信後の扱いを確認できる。最小限の資料で依頼に沿うSQLを得られる。",
    subIssues: [
      { label: "入力の可否", text: "入力可否の例、利用目的、送信・保存・参照範囲を入力前に確認できる。記載は実際の運用と一致させる。" },
      { label: "種類と粒度", text: "一つの質問に必要なDDL、SQL例、定義書の範囲を、具体例から判断できる。" },
      { label: "規約とプラポリ", text: "実際の運用に沿った正式な利用規約・プライバシーポリシーを整備し、入力画面の案内から送信前に開けるようにする。" },
    ],
    before: { src: "media/before-2.webp", caption: "テーブル定義のAI入力画面" },
    after: { src: "media/after-2.webp", caption: "資料の例と送信前の案内", preview: "input" },
    research: "何を渡すか、どこまでを見せるかを選ぶ画面",
  },
  {
    title: "出力結果の信頼性を検証できる",
    component: "C SQL生成",
    task: "生成された売上SQLで、返品の扱いを確認して必要なら直す",
    asIs: {
      title: "検証に使える要素はすでにある",
      detail: "結果カードにはSQL、ロジックの説明、前提、注意、参照ナレッジがある。SQLの構文などはエンジンが検証し、業務条件は利用者が画面で確かめる。",
    },
    toBe: {
      title: "採用された条件を確認してから使える",
      detail: "SQLを読めなくても、返品を含むかとその根拠が分かる。条件が意図と違えば会話から直せる。",
    },
    requirement: "現行カードで、結論を左右する条件から根拠にたどれるか、修正の入口が見つかるかを先に評価する。",
    acceptance: "SQLを読まない利用者が、返品の扱いと参照した定義を説明し、条件を変えたSQLを会話から得られる。",
    subIssues: [{ label: "追加の判断", text: "条件と根拠の対応を見つけにくい場合に、条件の横に根拠を置く案を検討する。実行結果の確認は利用者の実行環境で行う。" }],
    before: { src: "media/before-3.webp", caption: "会話内のSQL結果と集計前提" },
    after: { src: "media/after-3.webp", caption: "集計条件・根拠と生成SQL", preview: "result" },
    research: "生成SQLと、適用した定義・参照先を確かめる操作",
  },
  {
    title: "チームで定義を育て、確認を減らす",
    component: "C SQL生成 + B-2 ナレッジ整理",
    task: "返品の扱いをPJの定義に反映し、別の人が次の依頼で使う",
    asIs: {
      title: "会話での確認とナレッジの整理は実装済み",
      detail: "確認回答は会話に記録され、登録済みの定義は整理提案を審査できる。会話の回答から再利用候補を作る機能は現行コードでは未実装。",
    },
    toBe: {
      title: "普段の質問が、次の人の助けになる",
      detail: "チームの誰かが答えた「返品を除く」を候補にする。レビューで採用すると、同じPJで次に質問する人にもその定義が使われる。",
    },
    requirement: "会話の回答を候補にする入口を追加する。元の会話と既存定義との差をレビューで示し、採用後に生成へ反映する。",
    acceptance: "別の人が同じPJで売上を依頼したとき、返品の扱いを聞き直さず、採用した定義に沿うSQLを得られる。",
    subIssues: [{ label: "初回での理解", text: "Issue 01では、最初から全社の定義を揃える負担がなく、チームで少しずつ育てられることを伝える。" }],
    before: { src: "media/before-4.webp", caption: "ナレッジの整理提案画面" },
    after: { src: "media/after-4.webp", caption: "元の会話と定義変更のレビュー", preview: "review" },
    research: "履歴を見直し、根拠を確かめて再利用できる状態にする操作",
  },
  {
    title: "全体のUIテーマと、使い慣れた操作",
    component: "Issue 01〜04に共通する評価軸",
    task: "表示設定を開き、配色とナビゲーションを切り替える",
    asIs: {
      title: "表示変更とメニューの折りたたみがある",
      detail: "現行画面にはテーマの切り替えとメニューの折りたたみがある。それぞれの入口や、画面間で文字と操作の規則が揃っているかを評価する。",
    },
    toBe: {
      title: "作業に集中でき、好みの見え方を選べる",
      detail: "同じ読みやすさと操作感でIssue 01〜04を使える。依頼チケットを待っていた人が、データを自分で取りに行くときの頼れる相棒。",
    },
    requirement: "まずライトで使える画面を標準にし、ダークと端末連動を選べるようにする。入力やレビューも共通の操作感で揃える。",
    acceptance: "初見の人が表示設定を自力で開き、配色やサイドバーを切り替えたあとも、SQLとナレッジの入口を見つけられる。",
    subIssues: [
      { label: "フォント案", text: "英数はInterを優先、日本語はOS標準。見出し28px、本文14pxを目安にし、SQLは等幅で表示する。" },
      { label: "ナビと設定案", text: "左のサイドバーはアイコン＋ラベルを初期案とし、非表示時はヘッダーのメニューを使う。表示設定はヘッダーからも開ける。" },
      { label: "ブランド仮説", text: "初回はキャラクターで親しみを持てるようにする。日常の業務画面は静かな配色と余白で整える。" },
    ],
    before: { src: "media/before-5.webp", caption: "現行の配色切り替えとメニュー" },
    after: { src: "media/after-5.webp", caption: "ライト基準の表示設定", preview: "theme" },
    research: "現在地を保ったまま作業先を切り替える操作と、根拠からレビューに入る操作",
  },
];

const ramp = "https://ramp.com/vendors/categories/data-warehouses";
const googleDemo = "https://cloud.google.com/blog/products/data-analytics/conversational-analytics-in-bigquery-now-ga";
const genieMonitor = "https://docs.databricks.com/aws/en/genie-agents/monitor";
const genieChat = "https://docs.databricks.com/aws/en/genie-agents/talk-to-genie";
const fabricGuide = "https://learn.microsoft.com/en-us/fabric/data-science/how-to-create-data-agent";
const competitors = {
  genie: {
    name: "Databricks Genie",
    description: "Databricks上のデータに自然言語で質問し、SQLで集計する対話型分析機能。",
    metric: { label: "本番利用", value: "数千社", scope: "Genie全体 / 2026年11月", url: "https://www.databricks.com/blog/new-genie-autonomous-ai-complex-enterprise-work", source: "Databricks公式" },
  },
  bigquery: {
    name: "BigQuery Conversational Analytics",
    description: "BigQueryデータを自然言語で分析し、クエリを実行して表やグラフを返す機能。",
    metric: { label: "観測導入率", value: "6%", scope: "BigQuery / 米国Ramp・DWH / 2026年12月", url: ramp, source: "Ramp Rate" },
  },
  snowflake: {
    name: "Snowflake Cortex Analyst",
    description: "Snowflake上の業務定義を使い、自然言語の質問をSQLに変換するサービス。",
    metric: { label: "観測導入率", value: "67%", scope: "Snowflake / 米国Ramp・DWH / 2026年12月", url: ramp, source: "Ramp Rate" },
  },
  redshift: {
    name: "Amazon Redshift / Amazon Q",
    description: "Redshiftのクエリエディタ内で、自然言語からSQLを作る支援機能。",
    metric: { label: "観測導入率", value: "22%", scope: "Redshift / 米国Ramp・DWH / 2026年12月", url: ramp, source: "Ramp Rate" },
  },
  fabric: {
    name: "Microsoft Fabric Data Agent",
    description: "登録済みデータに自然言語で質問し、SQLなどを生成・実行する機能。",
    metric: { label: "有料顧客", value: "4.4万超", scope: "Fabric全体 / FY2027 Q1", url: "https://www.microsoft.com/en-us/investor/events/fy-2027/earnings-fy-2027-q1", source: "Microsoft決算" },
  },
  slack: {
    name: "Slack",
    description: "チャンネルを中心とするチームのコミュニケーションツール。",
    metric: { label: "利用組織", value: "20万超", scope: "Slack全体 / 公式公表値", url: "https://slack.com/resources/using-slack/why-cutting-edge-companies-use-slack", source: "Slack公式" },
  },
  github: {
    name: "GitHub",
    description: "コードの管理、変更レビュー、開発の共同作業を支えるプラットフォーム。",
    metric: { label: "開発者数", value: "2.25億超", scope: "GitHub全体 / 2026年9月", url: "https://github.blog/news-insights/octoverse/octoverse-commits-pushes-reach-new-highs-in-2026-as-developers-build-with-agents/", source: "GitHub Octoverse" },
  },
};

const research = [
  [
    { company: "genie", image: "genie-start", caption: "質問例が出る会話の開始画面", url: genieMonitor + "#test-your-genie-agent", pattern: "質問例を選ぶと、同じ画面ですぐ会話が始まる。" },
    { company: "bigquery", image: "bigquery-start", caption: "資料の設定と質問のプレビュー", url: googleDemo, pattern: "追加した知識ソースの横で、質問を試せる。" },
    { company: "redshift", image: "redshift-notebook", caption: "サンプルで質問してSQLを得る", url: "https://aws.amazon.com/blogs/big-data/write-queries-faster-with-amazon-q-generative-sql-for-amazon-redshift/", pattern: "自然言語の依頼と生成SQLを一緒にノートブックへ渡す。" },
  ],
  [
    { company: "snowflake", image: "snowflake-autopilot", caption: "資料の種類とSQL入力を並べる", url: "https://github.com/Snowflake-Labs/sfquickstarts/blob/master/site/sfguides/src/best-practices-semantic-views-cortex-analyst/best-practices-semantic-views-cortex-analyst.md", pattern: "SQLやTableauなど、渡せる資料と入力例が先に分かる。" },
    { company: "fabric", image: "fabric-examples", caption: "質問と参考SQLの登録", url: fabricGuide + "#provide-example-queries", pattern: "データソースごとに、質問と参考SQLを一組で入力する。" },
    { company: "fabric", image: "fabric-permissions", caption: "共有時の権限選択", url: "https://learn.microsoft.com/en-us/fabric/data-science/data-agent-sharing", pattern: "共有する際に、閲覧と編集の範囲を選べる。" },
  ],
  [
    { company: "genie", image: "genie-reason", caption: "質問の解釈、参照データ、集計手順", url: genieChat + "#review-a-response", pattern: "解釈した条件と、どのデータを読んだかを開ける。" },
    { company: "bigquery", image: "bigquery-source", caption: "会話の回答から参照SQLを開く", url: googleDemo, pattern: "回答の参照リンクから、使った検証済みSQLをたどる。" },
    { company: "fabric", image: "fabric-steps", caption: "回答から処理手順を展開", url: fabricGuide, pattern: "必要に応じて処理手順と生成コードを確認する。" },
  ],
  [
    { company: "genie", image: "genie-review", caption: "元のSQLを見ながら候補を審査", url: "https://docs.databricks.com/aws/en/genie-agents/set-up#review-query-suggestions", pattern: "候補の根拠を確認し、採用・却下をその場で決める。" },
    { company: "genie", image: "genie-monitor", caption: "質問、評価、レビュー依頼の一覧", url: genieMonitor + "#monitor-the-agent", pattern: "レビュー対象を絞り込み、元の会話を開いて確認する。" },
    { company: "snowflake", image: "snowflake-query", caption: "検証済みSQLと試し打ちのチャット", url: "https://www.snowflake.com/en/developers/guides/extracting-insights-from-video-with-multimodal-ai-analysis/", pattern: "登録した質問・SQLの組を、同じ画面で試せる。" },
  ],
  [
    { company: "slack", image: "slack-switch", caption: "ワークスペース切り替えの公式図", url: "https://slack.com/help/articles/1500002200741-Switch-between-workspaces", pattern: "今いるワークスペースから、次の行き先を選べる。" },
    { company: "github", image: "github-review", caption: "変更差分からレビューを開く", url: "https://docs.github.com/en/pull-requests/how-tos/review-pull-requests/approving-a-pull-request-with-required-reviews", pattern: "確認している内容の近くにレビュー開始ボタンを置く。" },
  ],
];

const deck = document.querySelector("#deck");
const overview = document.querySelector("#overview");
const zoom = document.querySelector("#zoom");
const previous = document.querySelector("#previous");
const next = document.querySelector("#next");
const fullscreen = document.querySelector("#fullscreen");
const slideIndex = document.querySelector("#slide-index");
const slides = [];
let current = 0;

const issueNumber = index => String(index + 1).padStart(2, "0");
const byIssue = index => `issue-${index + 1}`;

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  }[character]));
}

function addSlide(id, title, label, layout, content) {
  const slide = document.createElement("section");
  slide.id = id;
  slide.className = `slide ${layout}`;
  slide.hidden = true;
  slide.setAttribute("aria-label", title);
  slide.innerHTML = content;
  deck.append(slide);
  slides.push({ slide, title, label });
}

function screen(capture, emptyText) {
  if (!capture?.src) return `<div class="screen empty"><span>${emptyText}</span></div>`;
  const src = escapeHtml(capture.src);
  const caption = escapeHtml(capture.caption);
  return `<button type="button" class="screen captured" data-zoom="${src}" data-caption="${caption}" aria-label="${caption}を拡大">
    <img src="${src}" alt="${caption}" decoding="async"><span class="enlarge" aria-hidden="true">拡大 ↗</span>
  </button>`;
}

function referenceCard(reference) {
  const { image, caption, pattern, url, company } = reference;
  const { name, description, metric } = competitors[company];
  return `<article class="reference">
    <h3>${escapeHtml(name)}</h3>
    <p class="reference-product">${escapeHtml(description)}</p>
    ${screen({ src: `media/research/${image}.webp`, caption }, "競合キャプチャ")}
    <p class="reference-caption"><a href="${escapeHtml(url)}">${escapeHtml(caption)} ↗</a></p>
    <dl class="facts">
      <div><dt>${metric.label}</dt><dd><strong>${metric.value}</strong> <a href="${metric.url}">${metric.source} ↗</a><span class="metric-scope">${metric.scope}</span></dd></div>
      <div><dt>着目した操作</dt><dd>${escapeHtml(pattern)}</dd></div>
    </dl>
  </article>`;
}

addSlide("cover", "SAKUPON v2 UI/UX デザインレビュー", "表紙", "cover", `
  <div class="cover-art"></div>
  <div class="cover-copy">
    <p class="eyebrow">チームレビュー用ドラフト</p>
    <h1>SAKUPON <span>v2</span></h1>
    <p class="cover-subtitle">UI/UX デザインレビュー</p>
    <p class="cover-summary">デザイン要件と5つのIssue</p>
    <a class="cover-start" href="#requirements">デザイン要件を見る <span aria-hidden="true">→</span></a>
  </div>
`);

addSlide("requirements", "デザインが満たす3つの要件", "デザイン要件", "requirements", `
  <div class="slide-head"><h2>デザインが満たす3つの要件</h2></div>
  <ol class="requirements-list">
    ${requirements.map((item, index) => `<li>
      <span class="req-num">${issueNumber(index)}</span>
      <div><h3>${item.title}</h3><p>${item.detail}</p></div>
    </li>`).join("")}
  </ol>
`);

addSlide("issue-map", "デザイン要件と5つのIssue", "Issue一覧", "issue-map", `
  <div class="slide-head"><h2>デザイン要件と5つのIssue</h2></div>
  <table class="map">
    <thead><tr><th scope="col">解く課題</th><th scope="col">初回のSQL生成</th><th scope="col">ナレッジの蓄積</th><th scope="col">使い慣れた操作</th></tr></thead>
    <tbody>${issues.map((issue, index) => `<tr>
      <th scope="row"><a href="#${byIssue(index)}-brief"><span class="code">${issueNumber(index)}</span>${issue.title}<span class="map-arrow" aria-hidden="true">↗</span></a></th>
      ${requirements.map(requirement => `<td>${requirement.issues.includes(index + 1) ? '<span class="match" aria-label="関連あり">●</span>' : '<span class="muted" aria-label="主な関連なし">—</span>'}</td>`).join("")}
    </tr>`).join("")}</tbody>
  </table>
  <p class="map-note">Issue 01〜04は体験ごとの課題。Issue 05は全体の評価軸。Issue 04の育て方はIssue 01でも伝えます。</p>
`);

issues.forEach((issue, index) => {
  const id = byIssue(index);
  const label = `Issue ${issueNumber(index)}`;
  const references = research[index];
  addSlide(`${id}-brief`, issue.title, `${label} · 課題と完了条件`, "issue-brief", `
    <div class="slide-head"><p class="eyebrow">${label} / ${issue.component}</p><h2>${issue.title}</h2></div>
    <div class="issue-states">
      <div class="issue-state">
        <p class="state-label">As-Is <span>現状と課題</span></p>
        <h3>${issue.asIs.title}</h3>
        <p class="state-detail">${issue.asIs.detail}</p>
      </div>
      <span class="compare-arrow" aria-hidden="true">→</span>
      <div class="issue-state target-state">
        <p class="state-label">To-Be <span>解決後</span></p>
        <h3>${issue.toBe.title}</h3>
        <p class="state-detail">${issue.toBe.detail}</p>
      </div>
    </div>
    <dl class="issue-criteria">
      <div><dt>デザイン要件</dt><dd>${issue.requirement}</dd></div>
      ${issue.subIssues.map(item => `<div class="sub-issue"><dt>${item.label}</dt><dd>${item.text}</dd></div>`).join("")}
      <div><dt>完了条件</dt><dd>${issue.acceptance}</dd></div>
    </dl>
  `);
  addSlide(id, issue.title, `${label} · Before / After`, "comparison", `
    <div class="slide-head"><p class="eyebrow">${label} / ${issue.component}</p><h2>${issue.title}</h2><p class="task">${issue.task}</p></div>
    <div class="compare">
      <figure><figcaption><span>Before</span><span>${escapeHtml(issue.before?.caption || "現行画面")}</span></figcaption>${screen(issue.before, "現行キャプチャ")}</figure>
      <span class="compare-arrow" aria-hidden="true">→</span>
      <figure><figcaption><span>After</span><span>${escapeHtml(issue.after?.caption || "提案画面")}</span></figcaption>${screen(issue.after, "提案キャプチャ")}</figure>
    </div>
    <div class="comparison-footer">
      <p class="capture-note">架空データを使用。Beforeは現行画面、Afterは提案モックです。</p>
      <a class="preview-link" href="concepts.html#${escapeHtml(issue.after.preview)}" target="_blank" rel="noopener">操作プレビューを開く ↗</a>
    </div>
  `);
  const researchTitle = index === 4 ? "他のSaaSの操作例" : "競合の機能と操作例";
  addSlide(`${id}-research`, `${researchTitle} / ${issue.title}`, `${label} · ${researchTitle}`, "research", `
    <div class="slide-head"><p class="eyebrow">${label} / ${issue.title}</p><h2>${researchTitle}</h2><p class="task">${issue.research}</p></div>
    <div class="references${references.length === 2 ? " two-references" : ""}">${references.map(referenceCard).join("")}</div>
    <p class="research-note">画面は公式資料から取得。${references.some(item => competitors[item.company].metric.url === ramp) ? "観測導入率は米国Rampで過去12か月にDWHを購入した事業者のうち、その製品を購入した割合。" : "公表値の対象は各カードに記載。"}</p>
  `);
});

function showSlide({ focus = false } = {}) {
  const index = slides.findIndex(({ slide }) => "#" + slide.id === location.hash);
  current = Math.max(0, index);
  const active = slides[current];

  slides.forEach(({ slide }, position) => {
    slide.hidden = position !== current;
    const indexLink = slideIndex.children[position].firstElementChild;
    if (position === current) indexLink.setAttribute("aria-current", "page");
    else indexLink.removeAttribute("aria-current");
  });

  previous.disabled = current === 0;
  next.disabled = current === slides.length - 1;
  document.querySelector("#section-label").textContent = active.label;
  document.querySelector("#counter").textContent = `${issueNumber(current)} / ${slides.length}`;
  document.querySelector(".progress span").style.width = `${(current + 1) / slides.length * 100}%`;
  document.querySelector("#announcement").textContent = `${current + 1} / ${slides.length}、${active.title}`;
  if (focus) {
    const heading = active.slide.querySelector("h1, h2");
    heading.tabIndex = -1;
    heading.focus({ preventScroll: true });
  }
  window.scrollTo(0, 0);
}

function goTo(index) {
  if (index < 0 || index >= slides.length || index === current) return;
  location.hash = slides[index].slide.id;
}

slides.forEach(({ slide, title, label }, index) => {
  const item = document.createElement("li");
  item.innerHTML = `<a href="#${slide.id}"><span class="code">${issueNumber(index)}</span><span>${escapeHtml(title)}</span><small>${escapeHtml(label)}</small></a>`;
  slideIndex.append(item);
});

previous.addEventListener("click", () => goTo(current - 1));
next.addEventListener("click", () => goTo(current + 1));
document.querySelector("#open-overview").addEventListener("click", () => {
  overview.showModal();
  slideIndex.children[current].firstElementChild.focus();
});
slideIndex.addEventListener("click", event => {
  if (event.target.closest("a")) overview.close();
});

deck.addEventListener("click", event => {
  const trigger = event.target.closest("[data-zoom]");
  if (!trigger) return;
  document.querySelector("#zoom-title").textContent = trigger.dataset.caption;
  const image = zoom.querySelector("img");
  image.src = trigger.dataset.zoom;
  image.alt = trigger.dataset.caption;
  zoom.showModal();
});

if (!document.fullscreenEnabled) fullscreen.hidden = true;
fullscreen.addEventListener("click", async () => {
  if (document.fullscreenElement) await document.exitFullscreen();
  else await document.documentElement.requestFullscreen();
});
document.addEventListener("fullscreenchange", () => {
  fullscreen.textContent = document.fullscreenElement ? "全画面を終了" : "全画面";
});

document.addEventListener("keydown", event => {
  if (document.querySelector("dialog[open]") || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  if (event.target.closest("input, textarea, select, [contenteditable]")) return;
  if (event.key === " " && event.target.closest("button, a")) return;
  const destination = {
    ArrowRight: current + 1, PageDown: current + 1, " ": current + 1,
    ArrowLeft: current - 1, PageUp: current - 1, Home: 0, End: slides.length - 1,
  }[event.key];
  if (destination === undefined) return;
  event.preventDefault();
  goTo(destination);
});
window.addEventListener("hashchange", () => showSlide({ focus: true }));
showSlide();
