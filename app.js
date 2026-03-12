(function () {
  const USECASE_STORAGE_KEY = "popgo-usecases-local-v2";
  const TOOLS_STORAGE_KEY = "popgo-tools-local-v1";
  const ADMIN_AUTH_KEY = "popgo-admin-session-v1";
  const ADMIN_USER_ID = "marketing.popgo";
  const ADMIN_PASSWORD = "1234#";
  const ADMIN_AUTH_HASH =
    "9634b18af2c07dbeea71abf88e654381b59685a5626695da53c577c3f74b82a8";
  const STORAGE_VERSION = 4;
  const INDEX_FILTERS = [
    {
      key: "business_types",
      label: "業務の種類",
      order: ["会議", "営業", "マーケ", "経営", "採用", "CS", "社内業務", "新規事業", "情報収集", "開発"]
    },
    {
      key: "workflow_types",
      label: "フローの種類",
      order: ["生成", "分析", "通知", "同期", "Bot", "戦略", "管理"]
    },
    {
      key: "tools",
      label: "活用ツール",
      order: ["ChatGPT", "Gemini", "Claude", "Claude Code", "Codex", "COWORK", "Dify", "Manus", "Genspark", "Perplexity", "Base44", "Lovable", "NotebookLM", "Notion", "Slack", "GAS", "Antigravity", "note MCP", "Google Workspace"]
    }
  ];
  const TAXONOMY_KEYS = INDEX_FILTERS.map((group) => group.key);
  const PAGE_CONFIGS = {
    index: {
      dataset: "usecases",
      searchFields: ["title", "summary", "business_types", "workflow_types", "tools"],
      filters: INDEX_FILTERS,
      editable: true
    },
    tools: {
      dataset: "tools",
      searchFields: ["title", "summary", "categories", "capabilities", "scenarios"],
      filters: [
        {
          key: "categories",
          label: "カテゴリ",
          order: ["対話", "コーディング", "エージェント", "ワークフロー", "リサーチ", "資料作成"]
        },
        {
          key: "capabilities",
          label: "得意なこと",
          order: ["壁打ち", "コード生成", "ドキュメント", "自動化", "調査", "連携", "要約", "設計"]
        },
        {
          key: "scenarios",
          label: "向いている場面",
          order: ["アイデア整理", "実装", "資料作成", "業務自動化", "市場調査", "プロンプト試作", "運用構築"]
        }
      ],
      editable: true
    }
  };

  const BUSINESS_PALETTES = {
    会議: { base: "#ece5d7", accent: "#9b6a47", ink: "#473020" },
    営業: { base: "#f3dfd3", accent: "#b15a3a", ink: "#4c281f" },
    マーケ: { base: "#f0ddd5", accent: "#c16b45", ink: "#4a2e24" },
    経営: { base: "#dde6ec", accent: "#2d5976", ink: "#193242" },
    採用: { base: "#ede4d4", accent: "#9b8342", ink: "#43351d" },
    CS: { base: "#dce9e0", accent: "#577365", ink: "#223a31" },
    社内業務: { base: "#e8e2d8", accent: "#7b6654", ink: "#3a3027" },
    新規事業: { base: "#e6dfd2", accent: "#8d6641", ink: "#372618" },
    情報収集: { base: "#deece8", accent: "#48756e", ink: "#183633" },
    開発: { base: "#dce9ef", accent: "#2a667d", ink: "#163341" },
    default: { base: "#e8e2d8", accent: "#173b59", ink: "#17202a" }
  };

  const TOOL_PALETTES = {
    対話: { base: "#e5ebe6", accent: "#4f7362", ink: "#1c3b31" },
    コーディング: { base: "#dde8ef", accent: "#2a657f", ink: "#173544" },
    エージェント: { base: "#e2e8ed", accent: "#29546f", ink: "#1a3342" },
    ワークフロー: { base: "#ece2d7", accent: "#8d6144", ink: "#39271d" },
    リサーチ: { base: "#ece8d9", accent: "#8e7b41", ink: "#40361f" },
    資料作成: { base: "#f0ddd5", accent: "#ba6648", ink: "#492c23" },
    default: { base: "#e8e2d8", accent: "#173b59", ink: "#17202a" }
  };

  const USECASE_DETAIL_CONTENT = {
    "ai-agent-project-management": {
      eyebrow: "実例ユースケース",
      displayTitle: "AIエージェントのプロジェクト管理",
      titleNoWrap: true,
      lead:
        "Claude Code、Codex、Antigravity のようなAIエージェントがローカルフォルダへ直接アクセスし、資料作成、リサーチ、実装までを一気通貫で進める運用です。MCP 経由で Notion や Slack とも連携し、1つのエージェントから仕事を完結させる使い方が核になります。",
      signalCards: [
        {
          title: "ローカル資産を直接扱う",
          copy:
            "作業フォルダ、仕様書、メモ、既存資料をそのまま読み込み、叩き台を前に進める。"
        },
        {
          title: "外部ツールまでつなぐ",
          copy:
            "MCP や各種連携を通じて Notion、Slack などの外部ツール更新まで一連で処理する。"
        },
        {
          title: "人は判断に集中する",
          copy:
            "人は採否判断と優先順位づけに寄り、前処理と反復作業をエージェントに任せる。"
        }
      ],
      overview: {
        title: "何をしているユースケースか",
        copy:
          "これまで人がツールをまたいでファイルを探し、スクリーンショットやコピペを繰り返しながら進めていた仕事を、AIエージェントがローカル環境上で直接処理する形へ置き換えるユースケースです。単発で質問する使い方ではなく、依頼から成果物更新までをエージェント側に持たせることで、進行速度と再現性を上げます。",
        before: [
          "人がフォルダ確認、コピペ、スクショ共有をしながら前処理を進めていた",
          "資料作成や調査の途中でツールをまたぎ、流れが分断されやすかった",
          "実務を前に進める前段で時間が溶け、判断に使う時間が削られていた"
        ],
        after: [
          "エージェントがローカル資産を直接読んで、調査・資料化・修正を一連で進められる",
          "Notion や Slack まで含めて更新でき、作業が途中で止まりにくい",
          "人は最終判断と優先順位づけに集中しやすくなる"
        ]
      },
      flow: [
        {
          step: "01",
          title: "依頼内容と作業範囲を渡す",
          copy:
            "対象フォルダ、背景、目的、制約、更新してよい範囲を最初に共有する。"
        },
        {
          step: "02",
          title: "ローカル資産を読み込み下準備する",
          copy:
            "資料、メモ、コード、仕様を読み込み、必要な論点整理や調査を先に進める。"
        },
        {
          step: "03",
          title: "成果物と外部更新をまとめて進める",
          copy:
            "資料作成、修正、調査、Notion 更新、Slack 通知などを一連の仕事として処理する。"
        },
        {
          step: "04",
          title: "人がレビューして次へ回す",
          copy:
            "出力を確認して採否判断を行い、追加指示や次タスクへ接続して回していく。"
        }
      ],
      roles: [
        {
          name: "Antigravity",
          title: "論点整理 / リサーチ設計",
          copy:
            "背景整理、論点抽出、必要調査の見取り図を作り、どこから着手すべきかを整える。"
        },
        {
          name: "Codex",
          title: "実装 / 修正 / 検証",
          copy:
            "ローカル環境での変更、差分確認、検証を担い、実務の実行部分を前に進める。"
        },
        {
          name: "Claude Code",
          title: "仕様整理 / 長文処理 / レビュー",
          copy:
            "文脈を保ったまま仕様整理、文章生成、レビュー補助を行い、仕上がりの整合性を上げる。"
        },
        {
          name: "Human",
          title: "優先順位 / 最終判断",
          copy:
            "エージェントの出力を受けて、採否、優先順位、対外判断を最終決定する。"
        }
      ],
      fit: [
        "資料、調査、実装がまたがる横断案件",
        "ローカル資産と外部ツールの両方を触りたい業務",
        "担当者が前処理とレビューを抱え込みやすいプロジェクト"
      ],
      starterScope: [
        "まずは 1つの案件と 1つの作業フォルダだけで始める",
        "成果物更新と Slack / Notion 連携のどちらか一方から入る",
        "人のレビュー基準を明文化して、エージェントへ返す"
      ]
    }
  };

  const USECASE_DETAIL_THEME_BY_ID = {
    "agent-teams-work": "agent-team",
    "note-mcp-article-automation": "content-automation",
    "lp-creation-acceleration": "proposal-generation",
    "proposal-document-production": "proposal-generation",
    "automation-company-system": "system-automation",
    "ai-slack-news-bot": "monitoring-bot",
    "ai-secretary-slack-bot": "assistant-automation",
    "marketing-strategy-automation": "strategy-automation",
    "new-business-planning": "strategy-automation",
    "municipality-slack-notifier": "monitoring-bot",
    "notion-google-tasks-sync": "system-automation",
    "meeting-audio-to-todo": "meeting-ops",
    "sales-memo-to-proposal": "sales-enablement",
    "internal-faq-bot": "knowledge-bot",
    "inquiry-reply-drafting": "knowledge-bot",
    "meeting-agenda-auto-generation": "meeting-ops",
    "one-on-one-followup-generation": "meeting-ops",
    "executive-meeting-homework-tracker": "meeting-ops",
    "sales-meeting-estimate-brief": "sales-enablement",
    "weekly-sales-meeting-digest": "sales-enablement",
    "note-article-content-repurposing": "content-automation",
    "article-refresh-opportunity-finder": "content-automation",
    "competitor-news-slack-digest": "monitoring-bot",
    "grant-public-bid-monitoring": "monitoring-bot",
    "web-research-to-knowledge-base": "research-knowledge",
    "inquiry-routing-assistant": "knowledge-bot",
    "voice-of-customer-insight-mining": "research-knowledge",
    "faq-gap-detector": "knowledge-bot",
    "recruiting-scout-personalizer": "hiring-ops",
    "interview-summary-evaluation-nextstep": "hiring-ops",
    "candidate-comparison-board": "hiring-ops",
    "new-business-interview-hypothesis-map": "strategy-automation",
    "new-business-idea-priority-board": "strategy-automation",
    "trend-monitoring-opportunity-alert": "monitoring-bot",
    "dev-spec-review-bot": "system-automation",
    "claude-in-excel-analysis": "analytics-assistant",
    "claude-in-powerpoint-outline": "proposal-generation"
  };

  const TOOL_ROLE_LIBRARY = {
    "Antigravity": {
      title: "論点整理 / リサーチ設計",
      copy: "目的から逆算して論点を切り出し、必要な調査や整理の順番を設計する。"
    },
    "Codex": {
      title: "実装 / 修正 / 検証",
      copy: "コード変更、差分確認、検証を担い、実務の実行部分を前に進める。"
    },
    "Claude Code": {
      title: "仕様整理 / 実装 / レビュー",
      copy: "文脈を保ちながら仕様、整合性、実装観点を確認し、仕上がりを安定させる。"
    },
    Claude: {
      title: "構成整理 / 長文生成 / 推敲",
      copy: "長文の読解と構成整理を担い、提案や要約の叩き台を整える。"
    },
    ChatGPT: {
      title: "壁打ち / 初稿生成 / 要約",
      copy: "アイデアのたたき台、下書き、要点整理を高速に出し、初速を上げる。"
    },
    Gemini: {
      title: "Google連携 / 情報整理",
      copy: "Google Workspace 周辺の情報をまとめ、既存運用に沿った下書き化を進める。"
    },
    Dify: {
      title: "Bot化 / ワークフロー実装",
      copy: "業務フローを Bot や自動処理として実装し、現場が使える導線にする。"
    },
    Manus: {
      title: "定期実行 / 監視 / 巡回",
      copy: "定期トリガーや巡回タスクを受け持ち、継続的な情報収集を回す。"
    },
    "note MCP": {
      title: "投稿連携 / コンテンツ運用",
      copy: "note の下書き投稿や記事運用をつなぎ、公開準備までを自動化する。"
    },
    Notion: {
      title: "DB管理 / ナレッジ設計",
      copy: "タスクやナレッジを構造化し、後から再利用できる運用基盤を作る。"
    },
    Slack: {
      title: "通知 / 現場導線",
      copy: "現場で使う通知・確認導線を作り、出力をそのまま業務へ接続する。"
    },
    GAS: {
      title: "定期実行 / 同期制御",
      copy: "定期トリガーやAPI連携を担い、ツール間同期と運用を安定化させる。"
    },
    "Google Workspace": {
      title: "メール / カレンダー / 表管理",
      copy: "Gmail、Calendar、スプレッドシートなどの周辺データを実務で扱いやすくする。"
    },
    NotebookLM: {
      title: "資料読解 / 要点抽出",
      copy: "与えた資料だけをもとに、要約、引用、論点抽出を安定して行う。"
    },
    Perplexity: {
      title: "最新情報探索 / ファクト確認",
      copy: "外部情報の探索と裏取りを行い、調査の初速と精度を上げる。"
    },
    Genspark: {
      title: "リサーチ / 叩き台生成",
      copy: "調査結果を整理し、そのまま資料やアウトプットの初稿へつなげる。"
    },
    COWORK: {
      title: "複数AI協調 / 役割分担",
      copy: "複数エージェントを並走させ、チームとして使う運用に落とし込む。"
    },
    Lovable: {
      title: "画面試作 / LP初稿",
      copy: "画面イメージや LP の初稿を短時間で見える形にする。"
    },
    Base44: {
      title: "内部ツール試作 / アプリ化",
      copy: "小さな業務アプリや社内ツールを試作し、現場導入まで近づける。"
    }
  };

  function buildUsecaseDetailContent(usecase) {
    const theme = USECASE_DETAIL_THEME_BY_ID[usecase.id] || inferUsecaseDetailTheme(usecase);
    const explicit = USECASE_DETAIL_CONTENT[usecase.id];
    if (explicit) {
      return finalizeDetailContent(usecase, explicit, theme);
    }

    return finalizeDetailContent(usecase, buildThemeDetail(theme, usecase), theme);
  }

  function finalizeDetailContent(usecase, detail, theme) {
    const support = buildThemeSupport(theme, usecase);

    return {
      eyebrow: detail.eyebrow || "実例ユースケース",
      displayTitle: detail.displayTitle || usecase.title,
      titleNoWrap: Boolean(detail.titleNoWrap),
      lead: detail.lead || usecase.summary,
      signalCards: detail.signalCards || [],
      overview:
        detail.overview ||
        createOverview(
          usecase,
          "現場の定常業務へ組み込める形に落とし込み、人が最終判断に集中しやすくするユースケースです。",
          ["作業が担当者依存になりやすい", "整理と実行の往復に時間がかかる"],
          ["叩き台と判断材料が早く出る", "人は採否判断に時間を使いやすい"]
        ),
      flow: detail.flow || [],
      fit: detail.fit || [],
      avoid: detail.avoid || support.avoid || [],
      outcomes: detail.outcomes || support.outcomes || [],
      diagnostics: detail.diagnostics || support.diagnostics || [],
      starterScope: detail.starterScope || [],
      roles:
        detail.roles && detail.roles.length
          ? detail.roles
          : buildRolesFromTools(usecase.tools || [], detail.humanRole)
    };
  }

  function createOverview(usecase, extraCopy, before, after) {
    return {
      title: "何をしているユースケースか",
      copy: `${usecase.summary} ${extraCopy}`,
      before,
      after
    };
  }

  function buildRolesFromTools(tools, humanRole) {
    const selected = dedupe(tools || []).slice(0, 3);
    const roles = selected.map((name) => {
      const preset = TOOL_ROLE_LIBRARY[name] || {
        title: "実務支援",
        copy: `${name} を使って、整理、生成、更新のいずれかを前に進める。`
      };
      return {
        name,
        title: preset.title,
        copy: preset.copy
      };
    });

    roles.push({
      name: "Human",
      title: humanRole?.title || "優先順位 / 最終判断",
      copy:
        humanRole?.copy ||
        "AIが出した叩き台と選択肢を受けて、採否、優先順位、対外判断を最終決定する。"
    });

    return roles;
  }

  function inferUsecaseDetailTheme(usecase) {
    const business = new Set(usecase.business_types || []);
    const workflow = new Set(usecase.workflow_types || []);

    if (business.has("採用")) return "hiring-ops";
    if (business.has("新規事業") || workflow.has("戦略")) return "strategy-automation";
    if (business.has("会議")) return "meeting-ops";
    if (business.has("CS") || workflow.has("Bot")) return "knowledge-bot";
    if (business.has("情報収集") || workflow.has("通知")) return "monitoring-bot";
    if (workflow.has("同期") || business.has("開発")) return "system-automation";
    if (business.has("営業")) return "sales-enablement";
    return "proposal-generation";
  }

  function buildThemeSupport(theme, usecase) {
    switch (theme) {
      case "agent-team":
        return {
          diagnostics: [
            { label: "導入難易度", value: "高" },
            { label: "定着しやすさ", value: "中" },
            { label: "人の判断", value: "方針と採否" }
          ],
          avoid: [
            "単発の軽作業だけを素早く終わらせたい案件",
            "役割分担を決めずに AI を何となく並べる運用",
            "最終判断まで AI に委ねたいテーマ"
          ],
          outcomes: [
            "比較案と反証が揃い、意思決定前の検討が深くなる",
            "複雑案件でも論点整理の初速が上がる",
            "人は統合判断と優先順位づけに集中しやすくなる"
          ]
        };
      case "content-automation":
        return {
          diagnostics: [
            { label: "導入難易度", value: "中" },
            { label: "定着しやすさ", value: "高" },
            { label: "人の判断", value: "最終編集" }
          ],
          avoid: [
            "ブランドトーンの定義が曖昧なまま量産したい案件",
            "一次情報や確認なしで公開まで自動化したい運用",
            "承認フローを置かずにそのまま配信したいケース"
          ],
          outcomes: [
            "下書きの立ち上がりが早くなり、継続運用しやすくなる",
            "構成や論点のばらつきを減らせる",
            "人は企画と品質調整に時間を回しやすくなる"
          ]
        };
      case "proposal-generation":
        return {
          diagnostics: [
            { label: "導入難易度", value: "中" },
            { label: "定着しやすさ", value: "高" },
            { label: "人の判断", value: "数字と対外表現" }
          ],
          avoid: [
            "提案方針や顧客課題が固まっていないまま一発で完成を求める案件",
            "数字や条件の裏取りなしでそのまま外部提出する運用",
            "レビュー担当を置かずに使うケース"
          ],
          outcomes: [
            "企画書や提案書の初稿スピードが上がる",
            "論点整理と骨子づくりの属人性を減らせる",
            "人は勝ち筋の調整と最終品質に集中できる"
          ]
        };
      case "system-automation":
        return {
          diagnostics: [
            { label: "導入難易度", value: "中" },
            { label: "定着しやすさ", value: "中" },
            { label: "人の判断", value: "例外処理と権限" }
          ],
          avoid: [
            "元データや更新ルールが整理されていないまま同期したい案件",
            "例外運用を考えずに全件自動化したいケース",
            "権限や責任範囲が曖昧なまま導入する運用"
          ],
          outcomes: [
            "ツール間のズレと転記作業を減らせる",
            "運用ルールが明文化され、引き継ぎしやすくなる",
            "人は例外判断と改善に時間を使いやすくなる"
          ]
        };
      case "monitoring-bot":
        return {
          diagnostics: [
            { label: "導入難易度", value: "低" },
            { label: "定着しやすさ", value: "高" },
            { label: "人の判断", value: "重要度の見極め" }
          ],
          avoid: [
            "通知先や見るべき人が決まっていない案件",
            "すべての情報を同じ優先度で流したい運用",
            "参照元の信頼性を確認せずに意思決定へ使うケース"
          ],
          outcomes: [
            "見逃しや情報収集漏れを減らせる",
            "重要度の高い情報だけを拾いやすくなる",
            "定期巡回の習慣化にかかる負荷を下げられる"
          ]
        };
      case "assistant-automation":
        return {
          diagnostics: [
            { label: "導入難易度", value: "中" },
            { label: "定着しやすさ", value: "高" },
            { label: "人の判断", value: "優先順位" }
          ],
          avoid: [
            "優先順位の基準が毎回大きく揺れる案件",
            "個人の判断癖だけで運用したいケース",
            "重要情報の定義を決めずに導入する運用"
          ],
          outcomes: [
            "重要な情報だけを見る習慣を作りやすい",
            "次アクションの整理が早くなる",
            "定例の振り返りと改善提案までつなげやすくなる"
          ]
        };
      case "strategy-automation":
        return {
          diagnostics: [
            { label: "導入難易度", value: "中" },
            { label: "定着しやすさ", value: "中" },
            { label: "人の判断", value: "仮説採否" }
          ],
          avoid: [
            "短期で唯一の正解を出したい案件",
            "現場情報なしで机上だけで結論を出したいケース",
            "仮説検証の往復を持たずに進める運用"
          ],
          outcomes: [
            "論点整理と仮説展開の初速が上がる",
            "比較案と次に聞くべき問いが揃う",
            "経営判断前の材料整理を軽くできる"
          ]
        };
      case "meeting-ops":
        return {
          diagnostics: [
            { label: "導入難易度", value: "低" },
            { label: "定着しやすさ", value: "高" },
            { label: "人の判断", value: "優先順位と温度感" }
          ],
          avoid: [
            "録音や共有ルールが決まっていない会議運用",
            "文脈を残さず TODO だけを切り出したいケース",
            "会議後のレビュー担当を置かない進め方"
          ],
          outcomes: [
            "議事録、TODO、次回論点の整理が速くなる",
            "会議後の抜け漏れを減らせる",
            "人は意思決定と対話の質に集中しやすくなる"
          ]
        };
      case "sales-enablement":
        return {
          diagnostics: [
            { label: "導入難易度", value: "低" },
            { label: "定着しやすさ", value: "高" },
            { label: "人の判断", value: "顧客向け最終調整" }
          ],
          avoid: [
            "提案の勝ち筋が固まっていない案件",
            "商談メモや入力粒度が毎回大きく違う運用",
            "顧客送付前レビューを省きたいケース"
          ],
          outcomes: [
            "商談後の整理と提案準備の初速が上がる",
            "見積や提案骨子の抜け漏れを減らせる",
            "営業は顧客理解とクロージングに集中しやすくなる"
          ]
        };
      case "knowledge-bot":
        return {
          diagnostics: [
            { label: "導入難易度", value: "中" },
            { label: "定着しやすさ", value: "中" },
            { label: "人の判断", value: "最終回答と例外" }
          ],
          avoid: [
            "参照元の品質や更新責任が曖昧な案件",
            "AI 回答をそのまま正解として返したい運用",
            "問い合わせログを改善に活かさないケース"
          ],
          outcomes: [
            "一次回答の速度と一貫性を上げられる",
            "担当振り分けと FAQ 改善を仕組み化しやすい",
            "人は難しい問い合わせと例外判断に集中できる"
          ]
        };
      case "research-knowledge":
        return {
          diagnostics: [
            { label: "導入難易度", value: "低" },
            { label: "定着しやすさ", value: "高" },
            { label: "人の判断", value: "解釈と示唆" }
          ],
          avoid: [
            "出典管理なしで結論だけ急ぎたい案件",
            "調査メモを個人の手元で閉じたままにする運用",
            "次の意思決定へつなげないケース"
          ],
          outcomes: [
            "調査結果の再利用性が上がる",
            "要点抽出と比較整理のスピードが上がる",
            "次に掘るべき問いが見えやすくなる"
          ]
        };
      case "hiring-ops":
        return {
          diagnostics: [
            { label: "導入難易度", value: "中" },
            { label: "定着しやすさ", value: "中" },
            { label: "人の判断", value: "採否と人物評価" }
          ],
          avoid: [
            "評価観点が採用担当ごとに大きく違う案件",
            "候補者体験を見ずに自動化だけを優先する運用",
            "採否判断まで AI に任せたいケース"
          ],
          outcomes: [
            "候補者比較と面接後整理が速くなる",
            "評価コメントの抜け漏れを減らせる",
            "採用チームで同じ観点を持ちやすくなる"
          ]
        };
      case "analytics-assistant":
        return {
          diagnostics: [
            { label: "導入難易度", value: "低" },
            { label: "定着しやすさ", value: "高" },
            { label: "人の判断", value: "示唆の採用" }
          ],
          avoid: [
            "元データの定義が揃っていない案件",
            "数字の背景確認なしで結論を出したいケース",
            "定性解釈を置かずにコメントだけ量産する運用"
          ],
          outcomes: [
            "表の読み解きとコメント作成が速くなる",
            "異常値や差分への気づきが増える",
            "人は次施策の検討に時間を回しやすくなる"
          ]
        };
      default:
        return {
          diagnostics: [
            { label: "導入難易度", value: "中" },
            { label: "定着しやすさ", value: "中" },
            { label: "人の判断", value: "最終確認" }
          ],
          avoid: [
            "入力条件や目的が曖昧なまま始める案件",
            "AI の出力を人が見ずにそのまま使うケース",
            "更新責任を決めずに運用へ入るパターン"
          ],
          outcomes: [
            "叩き台づくりの初速が上がる",
            "作業の抜け漏れを減らせる",
            "人は判断と調整に時間を使いやすくなる"
          ]
        };
    }
  }

  function buildThemeDetail(theme, usecase) {
    switch (theme) {
      case "agent-team":
        return {
          lead: `${usecase.summary} 1人に対して1つのAIを当てるのではなく、役割を分けた複数エージェントへ相談、調査、反証、実行補助を分担させる運用です。`,
          signalCards: [
            { title: "役割を分けて考える", copy: "調査、反証、実行補助をエージェントごとに切り分けて進める。" },
            { title: "並列で検討を回す", copy: "複数の視点から同時に叩き台を出し、比較材料を早く揃える。" },
            { title: "統合判断だけ人が持つ", copy: "採否や優先順位づけは人が行い、前処理と反復はAIに任せる。" }
          ],
          overview: createOverview(
            usecase,
            "複雑な案件でも、1つの視点に寄らずに検討を進められるようにするのが狙いです。",
            [
              "一人の担当者だけで論点整理と判断材料集めを抱えやすい",
              "比較案や反証が弱く、意思決定前の検討が浅くなりやすい",
              "難しいテーマほど途中で止まりやすい"
            ],
            [
              "役割ごとにAIを分けることで検討の抜け漏れを減らせる",
              "複数案と反証を並列で回しやすくなる",
              "人は最終判断に必要な比較材料を受け取りやすい"
            ]
          ),
          flow: [
            { step: "01", title: "テーマと判断基準を決める", copy: "ユーザーが解きたいテーマと採否基準を最初に固定する。" },
            { step: "02", title: "役割ごとに担当AIを割り当てる", copy: "調査、批判、整理、実行補助などをエージェントごとに分担する。" },
            { step: "03", title: "並列で叩き台と反証を出す", copy: "各AIが別視点で案を出し、比較しやすい材料へ整える。" },
            { step: "04", title: "統合して次の打ち手を決める", copy: "人が最終的に方針を選び、次のアクションへつなげる。" }
          ],
          fit: [
            "難易度が高く、論点が多いプロジェクト",
            "比較案や反証を丁寧に出したい意思決定案件",
            "1人の担当者だけで検討を抱え込みやすいチーム"
          ],
          starterScope: [
            "まずは 1テーマだけでエージェント分担を試す",
            "役割は `調査` `批判` `整理` の3つに絞る",
            "人が毎回レビューして、役割定義を調整する"
          ]
        };
      case "content-automation":
        return {
          lead: `${usecase.summary} 素材収集、構成整理、初稿作成、公開準備までを連続した運用にし、コンテンツ制作が単発で止まらない状態を作ります。`,
          signalCards: [
            { title: "素材収集を前倒し", copy: "必要な情報と参考素材を先に揃え、執筆前の詰まりを減らす。" },
            { title: "初稿から公開準備までつなぐ", copy: "記事や派生コンテンツの叩き台を一連で作り、止まりどころを減らす。" },
            { title: "運用を継続しやすくする", copy: "単発制作ではなく、次回も再利用できるフローにする。" }
          ],
          overview: createOverview(
            usecase,
            "制作の前工程から投稿・横展開までを流れで回すことで、継続運用の負荷を下げます。",
            [
              "記事制作が担当者の体力に依存しやすい",
              "初稿は出ても投稿や横展開までつながらない",
              "作った資産が他媒体へ再利用されにくい"
            ],
            [
              "構成から初稿までの立ち上がりが速くなる",
              "投稿準備や再利用まで一気通貫で進めやすい",
              "制作フローを次回も再利用できる"
            ]
          ),
          flow: [
            { step: "01", title: "テーマと対象媒体を決める", copy: "扱うテーマ、読者、掲載先を最初に揃える。" },
            { step: "02", title: "素材と情報を集める", copy: "必要な調査、参考情報、既存資産をまとめる。" },
            { step: "03", title: "初稿と派生案を作る", copy: "本文、見出し、画像指示、派生素材の叩き台を出す。" },
            { step: "04", title: "レビューして公開導線へつなぐ", copy: "人が表現を整え、投稿や横展開へ接続する。" }
          ],
          fit: [
            "記事制作や情報発信を継続したいチーム",
            "既存記事を別媒体へ横展開したい運用",
            "投稿準備までを一気に進めたいマーケ業務"
          ],
          starterScope: [
            "まずは 1媒体、1テーマだけで運用する",
            "対象を `調査` `初稿` `公開準備` の3段に絞る",
            "公開前レビューは必ず人が行う"
          ]
        };
      case "proposal-generation":
        return {
          lead: `${usecase.summary} 構成検討から初稿作成までをAIに寄せ、人は訴求、妥当性、仕上げの判断に集中するためのユースケースです。`,
          signalCards: [
            { title: "白紙から始めない", copy: "目的と相手を入れると、構成案と論点候補を先に出せる。" },
            { title: "初稿速度を上げる", copy: "本文やスライド骨子の叩き台を短時間で作り、修正に時間を回せる。" },
            { title: "レビューを厚くする", copy: "人は訴求、表現、抜け漏れ確認に集中しやすくなる。" }
          ],
          overview: createOverview(
            usecase,
            "白紙から悩む時間を減らし、比較可能な叩き台を複数出せる状態を作ります。",
            [
              "資料初稿に多くの時間がかかる",
              "論点整理や話す順番が担当者依存になる",
              "レビュー前に力尽きやすい"
            ],
            [
              "構成と初稿が早く出るので修正時間を確保できる",
              "相手別に訴求を変えた複数案を出しやすい",
              "人が最終品質に集中できる"
            ]
          ),
          flow: [
            { step: "01", title: "相手と目的を共有する", copy: "誰に何を伝える資料かを先に揃える。" },
            { step: "02", title: "構成と論点を組み立てる", copy: "見出し、順番、訴求軸の叩き台を作る。" },
            { step: "03", title: "本文やスライド骨子を出す", copy: "セクションごとの初稿や補助案をまとめて生成する。" },
            { step: "04", title: "人がレビューして仕上げる", copy: "表現、整合性、説得力を確認して提出用へ整える。" }
          ],
          fit: [
            "提案書、企画書、報告資料を頻繁に作るチーム",
            "構成整理と初稿作成に時間がかかる業務",
            "相手ごとに訴求を変えたい営業・社内資料"
          ],
          starterScope: [
            "まずは 1つの資料タイプだけに絞る",
            "既存テンプレートを前提に構成生成から始める",
            "最終文面と提出判断は人が持つ"
          ]
        };
      case "system-automation":
        return {
          lead: `${usecase.summary} 分断されたデータや作業をつなぎ、同期、Bot、内部ツールとして日常運用に組み込むタイプのユースケースです。`,
          signalCards: [
            { title: "分断をつなぐ", copy: "ツール間の転記や同期を自動化し、情報のずれを減らす。" },
            { title: "現場導線まで作る", copy: "通知やUIまで含めて、実際に使える形へ落とし込む。" },
            { title: "例外判断だけ人が持つ", copy: "定常処理は自動化し、例外時だけ人が判断する。" }
          ],
          overview: createOverview(
            usecase,
            "オペレーションを止めずに回す基盤として、同期、監視、更新の流れを整えます。",
            [
              "同じ情報を複数ツールへ手入力している",
              "更新漏れや同期ズレが起きやすい",
              "既存SaaSだけでは要件に合わない"
            ],
            [
              "更新元と反映先の関係が明確になる",
              "同期やレビューの手数が減る",
              "現場に合わせた運用基盤を作りやすい"
            ]
          ),
          flow: [
            { step: "01", title: "対象データと更新元を決める", copy: "どの情報を、どこから、どこへ流すかを定義する。" },
            { step: "02", title: "連携ルールと例外処理を設計する", copy: "同期条件、更新順、ログの取り方を決める。" },
            { step: "03", title: "自動処理を実装する", copy: "Bot、同期、レビュー支援などを運用可能な形で作る。" },
            { step: "04", title: "監視しながら調整する", copy: "エラーや例外を見ながら閾値や運用ルールを調整する。" }
          ],
          fit: [
            "複数ツールをまたぐ社内オペレーション",
            "二重入力や同期ズレが起きやすい現場",
            "既製品のSaaSだけでは足りない業務"
          ],
          starterScope: [
            "まずは 1つの同期、1つのBot だけに絞る",
            "ログ取得と通知を先に整える",
            "例外時の手動運用ルールを決めてから広げる"
          ]
        };
      case "monitoring-bot":
        return {
          lead: `${usecase.summary} 定期監視、条件判定、通知までを自動化し、人が見に行く負荷と見逃しを減らすユースケースです。`,
          signalCards: [
            { title: "巡回を自動化する", copy: "毎回見に行く作業を定期タスクへ置き換える。" },
            { title: "条件に合う情報だけ出す", copy: "重要度や条件を絞り、通知のノイズを下げる。" },
            { title: "共有まで止めない", copy: "見つけた情報をそのまま Slack などへ流し、行動につなげる。" }
          ],
          overview: createOverview(
            usecase,
            "見つける、選ぶ、知らせるまでを連続処理にすることで、監視業務を継続しやすくします。",
            [
              "人力で見回るため、抜け漏れや見逃しが起きる",
              "重要でない情報まで追ってしまい疲弊する",
              "見つけた情報が共有されず埋もれる"
            ],
            [
              "必要な情報だけを定期的に拾える",
              "通知条件を変えながら精度を上げられる",
              "情報収集が意思決定や営業機会に繋がりやすい"
            ]
          ),
          flow: [
            { step: "01", title: "監視対象と条件を決める", copy: "見るべきソースと通知条件を先に固定する。" },
            { step: "02", title: "巡回と抽出を設定する", copy: "定期的に巡回し、条件に合う情報を拾う。" },
            { step: "03", title: "重要度を判定して整える", copy: "要点整理や簡易要約を付けて共有しやすくする。" },
            { step: "04", title: "通知して次アクションへつなぐ", copy: "Slack やスプレッドシートへ流し、次の行動へ接続する。" }
          ],
          fit: [
            "毎日・毎週の巡回が発生する情報収集業務",
            "営業機会や市場変化の見逃しを減らしたいチーム",
            "Slack 通知や一覧化まで自動でつなぎたい現場"
          ],
          starterScope: [
            "まずは 1ソース、1通知チャネルから始める",
            "通知条件を 2〜3 個に絞る",
            "運用初期は人がノイズ判定を見て閾値を調整する"
          ]
        };
      case "assistant-automation":
        return {
          lead: `${usecase.summary} 日々の予定、メール、タスク、会話などを横断し、次に取るべき行動を前倒しで提示するアシスタント型ユースケースです。`,
          signalCards: [
            { title: "重要情報だけ上げる", copy: "埋もれやすい情報から緊急度の高いものだけを拾う。" },
            { title: "次アクションを提示する", copy: "何を見るべきかだけでなく、何をすべきかまで返す。" },
            { title: "改善傾向まで振り返る", copy: "daily や weekly で行動パターンの傾向を見直せる。" }
          ],
          overview: createOverview(
            usecase,
            "ただ通知するだけでなく、次の行動と振り返りまでつなぐのがポイントです。",
            [
              "重要な連絡や期限が埋もれやすい",
              "次に何を優先すべきかの整理が後手になる",
              "忙しい時ほど振り返りが止まる"
            ],
            [
              "優先度の高い項目だけを前に出せる",
              "行動アドバイスまで一緒に返せる",
              "定期的に改善傾向を見直しやすい"
            ]
          ),
          flow: [
            { step: "01", title: "見るべきデータを集める", copy: "メール、予定、タスク、メモなどの参照元を整理する。" },
            { step: "02", title: "優先度と緊急度を判定する", copy: "次に見るべき項目だけを抽出し、理由も添える。" },
            { step: "03", title: "通知とアクション提案を返す", copy: "Slack などで、何を先にすべきかを伝える。" },
            { step: "04", title: "定期的に傾向を振り返る", copy: "daily や weekly で改善点や行動パターンを整理する。" }
          ],
          fit: [
            "少人数で多くの連絡や予定をさばく人",
            "次アクション整理を前倒ししたい経営者や責任者",
            "信頼維持のために抜け漏れを減らしたいチーム"
          ],
          starterScope: [
            "まずは 1人分のデータだけで始める",
            "通知対象を `期限` `返信` `予定` の3つに絞る",
            "通知の出しすぎを防ぐため、人が頻度を調整する"
          ]
        };
      case "strategy-automation":
        return {
          lead: `${usecase.summary} 市場、競合、顧客、課題の整理から、比較可能な選択肢とロードマップづくりまでを一貫して進めるユースケースです。`,
          signalCards: [
            { title: "調査から施策へつなぐ", copy: "情報収集で止めず、次の打ち手まで落とし込む。" },
            { title: "比較軸を固定化する", copy: "複数案を同じ観点で見比べられる状態を作る。" },
            { title: "判断材料を揃える", copy: "ロードマップや優先順位まで含めて意思決定しやすくする。" }
          ],
          overview: createOverview(
            usecase,
            "分析だけで終わらず、施策と意思決定へつなぐための戦略系ユースケースです。",
            [
              "市場・競合・顧客分析が別々に進み、統合されない",
              "課題整理が人によってぶれやすい",
              "選択肢の比較や優先順位づけに時間がかかる"
            ],
            [
              "分析観点と出力形式を揃えやすい",
              "解決策の比較と優先順位づけがしやすくなる",
              "次の検証や実行計画までつなげやすい"
            ]
          ),
          flow: [
            { step: "01", title: "目的と問いを定義する", copy: "何を判断したい戦略案件かを先に固定する。" },
            { step: "02", title: "市場・競合・顧客を整理する", copy: "外部情報と内部情報を同じ枠組みで分析する。" },
            { step: "03", title: "選択肢と評価軸を出す", copy: "課題、打ち手、比較観点を並べて見比べやすくする。" },
            { step: "04", title: "優先順位とロードマップへ落とす", copy: "人が採否判断し、次の検証や実行順へつなぐ。" }
          ],
          fit: [
            "新規事業やマーケ戦略を整理したい案件",
            "分析から打ち手まで一気通貫で見たいチーム",
            "複数案を比較しながら意思決定したい経営層"
          ],
          starterScope: [
            "まずは 1テーマ、1市場だけで分析を回す",
            "評価軸を 3〜5 個に絞って比較する",
            "最終採否と優先順位は人が持つ"
          ]
        };
      case "meeting-ops":
        return {
          lead: `${usecase.summary} 会議や1on1の会話を、その場限りのメモで終わらせず、要約、宿題、次回準備まで管理するユースケースです。`,
          signalCards: [
            { title: "会話を構造化する", copy: "話した内容から決定事項、懸念、宿題を整理する。" },
            { title: "タスク化まで止めない", copy: "次に誰が何をするかまで落とし込み、後工程を減らす。" },
            { title: "次回の準備を軽くする", copy: "次の会議や1on1へ引き継げる形で残す。" }
          ],
          overview: createOverview(
            usecase,
            "会議後の整理と引き継ぎを軽くし、継続的に見返せる状態を作ります。",
            [
              "議事録やメモが後回しになりやすい",
              "次アクションや宿題の転記漏れが起きる",
              "次回会議の準備が毎回ゼロからになる"
            ],
            [
              "会話から要点とタスクをすぐに整理できる",
              "次回確認事項や宿題管理までつなげられる",
              "継続運用しやすい議事メモ資産が残る"
            ]
          ),
          flow: [
            { step: "01", title: "会話データを受け取る", copy: "音声、録画、メモなどの入力をまとめる。" },
            { step: "02", title: "要点と決定事項を抽出する", copy: "誰が何を話したかより、何を決めたかへ整理する。" },
            { step: "03", title: "宿題と次アクションへ変換する", copy: "担当、期限、確認事項まで含めて実行単位へ落とす。" },
            { step: "04", title: "共有して次回へ引き継ぐ", copy: "Slack やタスク DB へ渡し、次の会議準備に使う。" }
          ],
          fit: [
            "定例会議や1on1が多いチーム",
            "会議後の整理と宿題管理が重い運用",
            "次回までの引き継ぎを標準化したい現場"
          ],
          starterScope: [
            "まずは 1つの会議体だけで運用する",
            "出力を `要約` `宿題` `次回確認事項` の3点に絞る",
            "記録の共有先を 1つに固定する"
          ]
        };
      case "sales-enablement":
        return {
          lead: `${usecase.summary} 商談情報を提案骨子、見積、次回アクションまでつなぎ、営業の初動速度と整理品質を上げるユースケースです。`,
          signalCards: [
            { title: "商談内容を整理する", copy: "会話やメモから、顧客課題と論点を先に揃える。" },
            { title: "提案や見積に変換する", copy: "叩き台や確認不足項目をその場で作り、後工程を減らす。" },
            { title: "次回アクションを明確にする", copy: "顧客への確認事項や社内宿題を整理して追いやすくする。" }
          ],
          overview: createOverview(
            usecase,
            "営業の後工程を軽くし、商談から提案までのリードタイムを短くするのが狙いです。",
            [
              "商談後の整理に時間がかかる",
              "提案論点や見積項目が担当者ごとにぶれる",
              "次回アクションが曖昧なまま止まりやすい"
            ],
            [
              "商談内容が提案骨子へ直結しやすくなる",
              "確認不足や見積の抜け漏れを減らせる",
              "次回接点までのアクション管理がしやすい"
            ]
          ),
          flow: [
            { step: "01", title: "商談情報をまとめる", copy: "音声、議事録、メモなどを入力として揃える。" },
            { step: "02", title: "課題と提案論点を抽出する", copy: "顧客の状況、仮説、確認事項を整理する。" },
            { step: "03", title: "見積や提案骨子へ変換する", copy: "叩き台、項目案、次回確認事項をまとめる。" },
            { step: "04", title: "人が最終調整して送る", copy: "訴求や数字を確認し、顧客向けに仕上げる。" }
          ],
          fit: [
            "商談後の整理と提案準備に時間がかかる営業",
            "見積や提案の初速を上げたいチーム",
            "商談内容の引き継ぎ品質を上げたい組織"
          ],
          starterScope: [
            "まずは 1営業プロセスだけで運用する",
            "入力を商談メモか議事録のどちらかに絞る",
            "顧客送付前は必ず人が最終レビューする"
          ]
        };
      case "knowledge-bot":
        return {
          lead: `${usecase.summary} 問い合わせ対応と社内ナレッジを分断させず、回答、分類、FAQ改善までを一つの運用へ束ねるユースケースです。`,
          signalCards: [
            { title: "探せる状態にする", copy: "質問を自然文で投げるだけで、必要な情報へたどり着きやすくする。" },
            { title: "一次対応を軽くする", copy: "分類や返信下書きをAIに寄せ、現場の負荷を下げる。" },
            { title: "FAQ改善まで回す", copy: "不足している項目を抽出し、ナレッジを育てる。" }
          ],
          overview: createOverview(
            usecase,
            "同じ質問が繰り返される状態を減らし、ナレッジの更新も止まりにくくします。",
            [
              "同じ問い合わせや質問が何度も発生する",
              "情報があっても検索されず、回答が属人化する",
              "FAQ 更新が後回しになりやすい"
            ],
            [
              "質問に対する一次回答速度が上がる",
              "分類や振り分けの手数を減らせる",
              "問い合わせログから FAQ 改善まで回せる"
            ]
          ),
          flow: [
            { step: "01", title: "質問と参照元を整理する", copy: "問い合わせ内容とナレッジソースをまとめる。" },
            { step: "02", title: "検索・分類・下書きを行う", copy: "必要な情報を引き、返信や担当候補を整える。" },
            { step: "03", title: "現場が回答・更新する", copy: "人が最終回答し、必要ならナレッジを更新する。" },
            { step: "04", title: "ログから改善候補を抽出する", copy: "足りないFAQや頻出テーマを継続的に見つける。" }
          ],
          fit: [
            "社内FAQや問い合わせ対応が多いチーム",
            "質問対応が担当者依存になりやすい現場",
            "ナレッジ更新を仕組み化したい組織"
          ],
          starterScope: [
            "まずは 1つの問い合わせ領域だけで始める",
            "参照元は 1〜2個の DB に絞る",
            "AI 回答は下書きまでにして、人が最終承認する"
          ]
        };
      case "research-knowledge":
        return {
          lead: `${usecase.summary} 調べた情報を単発メモで終わらせず、要約、比較、再利用までできるナレッジ資産へ変えるユースケースです。`,
          signalCards: [
            { title: "調査を再利用可能にする", copy: "その場限りの検索結果を後から使える形へ変える。" },
            { title: "要点を圧縮する", copy: "長い資料や外部情報から論点だけを抜き出す。" },
            { title: "意思決定へつなぐ", copy: "集めた情報を比較や改善テーマへ接続する。" }
          ],
          overview: createOverview(
            usecase,
            "情報収集のやりっぱなしを防ぎ、次の調査や判断で再利用できる状態を作ります。",
            [
              "調べた内容が個人メモに閉じやすい",
              "似た調査を何度もやり直してしまう",
              "情報が多い割に意思決定へつながらない"
            ],
            [
              "要点と参照元を整理して蓄積できる",
              "次回以降の調査コストを下げられる",
              "改善課題や示唆へつなげやすくなる"
            ]
          ),
          flow: [
            { step: "01", title: "調査対象と問いを決める", copy: "何を知りたいか、どこまで調べるかを固定する。" },
            { step: "02", title: "情報を集めて要点抽出する", copy: "外部情報や資料を集め、論点ごとに整理する。" },
            { step: "03", title: "ナレッジ形式へまとめる", copy: "後から読める要約、比較メモ、DBへ落とす。" },
            { step: "04", title: "改善や次調査へ接続する", copy: "示唆や追加で見るべきテーマを明確にする。" }
          ],
          fit: [
            "競合調査や市場調査が日常的にあるチーム",
            "調べた情報を社内資産として蓄積したい現場",
            "改善課題や示唆まで整理したい組織"
          ],
          starterScope: [
            "まずは 1テーマ、1ナレッジ置き場だけで始める",
            "出力を `要約` `参照元` `示唆` に絞る",
            "運用初期は人が要点の粒度を調整する"
          ]
        };
      case "hiring-ops":
        return {
          lead: `${usecase.summary} 候補者ごとの情報整理、比較、文面作成を標準化し、採用判断の速度と一貫性を上げるユースケースです。`,
          signalCards: [
            { title: "候補者情報を整理する", copy: "プロフィールや面接内容を横並びで見やすくする。" },
            { title: "判断材料を揃える", copy: "評価コメントや比較表を同じ観点で出しやすくする。" },
            { title: "初動の速度を上げる", copy: "スカウト文や次回判断の叩き台を早く出せる。" }
          ],
          overview: createOverview(
            usecase,
            "採用初動から面接後判断までを標準化し、担当者ごとの差を減らします。",
            [
              "候補者ごとの整理が手作業で重い",
              "評価観点や訴求軸が人によってぶれやすい",
              "比較と判断に時間がかかる"
            ],
            [
              "スカウト、面接整理、比較の初速が上がる",
              "同じ観点で候補者を見比べやすくなる",
              "次回判断やアクションを揃えやすい"
            ]
          ),
          flow: [
            { step: "01", title: "候補者情報を集める", copy: "プロフィール、評価、メモなどをまとめる。" },
            { step: "02", title: "要点と訴求観点を整理する", copy: "魅力、懸念、確認事項を同じ型で出す。" },
            { step: "03", title: "文面や比較表を作る", copy: "スカウト、評価コメント、比較シートの叩き台を作る。" },
            { step: "04", title: "採用判断へつなぐ", copy: "人が最終評価と次回アクションを決める。" }
          ],
          fit: [
            "採用初動を速くしたいチーム",
            "複数候補者の比較を標準化したい現場",
            "面接後の整理と判断材料づくりが重い組織"
          ],
          starterScope: [
            "まずは 1職種だけで導入する",
            "対象を `スカウト` `面接整理` `比較` のどれか 1つに絞る",
            "採否判断は必ず人が最終決定する"
          ]
        };
      case "analytics-assistant":
        return {
          lead: `${usecase.summary} 表や集計を読む手間を減らし、コメント生成や次の分析観点整理までをその場で進めるユースケースです。`,
          signalCards: [
            { title: "表の読み解きを早める", copy: "数字の山から、まず見るべき論点を先に出す。" },
            { title: "コメントを叩き台化する", copy: "異常値、変化、示唆を文章化しやすくする。" },
            { title: "次の分析へつなぐ", copy: "追加で見るべき切り口や確認事項を整理する。" }
          ],
          overview: createOverview(
            usecase,
            "数字そのものより、その数字から何を読むかの時間を短くするのが狙いです。",
            [
              "集計表の読み解きに時間がかかる",
              "コメントや示唆の言語化が遅れる",
              "次に見るべき観点が人によってばらつく"
            ],
            [
              "要点や異常値コメントを早く出せる",
              "説明文や共有用メモを作りやすくなる",
              "次の深掘り観点が整理される"
            ]
          ),
          flow: [
            { step: "01", title: "表と前提条件を渡す", copy: "何の表か、どこを見たいかを先に共有する。" },
            { step: "02", title: "要点と差分を抽出する", copy: "変化、異常値、比較ポイントを洗い出す。" },
            { step: "03", title: "コメントと示唆を作る", copy: "共有用の文章や補足コメントを叩き台化する。" },
            { step: "04", title: "次の分析観点を決める", copy: "追加で確認すべき切り口や施策へ接続する。" }
          ],
          fit: [
            "表や集計コメントを頻繁に作るチーム",
            "Excel ベースの分析共有が多い現場",
            "数字から何を読むかの整理を早めたい業務"
          ],
          starterScope: [
            "まずは 1種類のレポートだけで試す",
            "出力を `要点` `コメント` `次の観点` に絞る",
            "最終的な数値解釈は人が確認する"
          ]
        };
      default:
        return {
          lead: `${usecase.summary} 現場の手作業を叩き台化し、判断材料を前に揃えるためのユースケースです。`,
          signalCards: [
            { title: "前処理を軽くする", copy: "着手前の整理作業を AI に寄せ、初速を上げる。" },
            { title: "叩き台を早く出す", copy: "比較やレビューの起点になる初稿を先に作る。" },
            { title: "人は判断に集中する", copy: "採否や優先順位づけに時間を使いやすくする。" }
          ],
          overview: createOverview(
            usecase,
            "単発の質問で終わらせず、現場フローに組み込んで回す前提の詳細ページです。",
            ["作業の立ち上がりが重い", "整理と実行が担当者依存になりやすい"],
            ["叩き台と判断材料が早く揃う", "人が最終判断へ寄りやすくなる"]
          ),
          flow: [
            { step: "01", title: "入力を揃える", copy: "対象データ、目的、制約を最初に整理する。" },
            { step: "02", title: "AI が論点を整理する", copy: "見るべきポイントと不足情報を先に洗い出す。" },
            { step: "03", title: "叩き台を作る", copy: "資料、要約、タスク、回答案などの初稿を作る。" },
            { step: "04", title: "人が判断して運用へ戻す", copy: "最終調整を行い、次の業務へつなげる。" }
          ],
          fit: ["整理と初稿づくりに時間がかかる業務", "判断前の材料を早く揃えたい案件", "少人数で回している現場"],
          starterScope: ["まずは 1テーマだけに絞る", "出力を 1〜2 種類に限定する", "最終判断は人が持つ"]
        };
    }
  }

  let draftEntryCounter = 0;

  const state = {
    page: null,
    adminAuthenticated: false,
    query: "",
    filters: {},
    baseUsecases: [],
    usecases: [],
    deletedUsecaseIds: [],
    baseTaxonomy: createEmptyTaxonomyForFilters(INDEX_FILTERS),
    taxonomy: createEmptyTaxonomyForFilters(INDEX_FILTERS),
    baseTools: [],
    tools: [],
    deletedToolIds: [],
    baseToolsTaxonomy: createEmptyTaxonomyForFilters(PAGE_CONFIGS.tools.filters),
    toolsTaxonomy: createEmptyTaxonomyForFilters(PAGE_CONFIGS.tools.filters),
    hashAnchorHandled: false,
    modal: {
      type: null,
      itemId: null,
      taxonomyDraft: null
    }
  };

  document.addEventListener("DOMContentLoaded", async () => {
    state.page = document.body.dataset.page;
    state.adminAuthenticated = isAdminAuthenticated();
    bindAdminControls();
    updateAdminToggle();

    try {
      if (state.page === "index" || state.page === "detail" || state.page === "tools") {
        initUsecaseState(await loadDataset("usecases"));
      }

      if (state.page === "index" || state.page === "tools" || state.page === "detail") {
        initToolState(await loadDataset("tools"));
      }

      if (state.page === "index") {
        initListingPage(PAGE_CONFIGS.index);
      } else if (state.page === "tools") {
        initListingPage(PAGE_CONFIGS.tools);
      } else if (state.page === "detail") {
        initDetailPage();
      }
    } catch (error) {
      console.error(error);
      renderErrorState();
    }
  });

  async function loadDataset(datasetName) {
    const runtimeMap = {
      usecases: window.POPGO_USECASES,
      tools: window.POPGO_TOOLS
    };

    const inlineData =
      Array.isArray(runtimeMap[datasetName]) && runtimeMap[datasetName].length > 0
        ? runtimeMap[datasetName]
        : null;

    if (window.location.protocol !== "file:") {
      try {
        const response = await fetch(`./data/${datasetName}.json`);
        if (response.ok) {
          return response.json();
        }
      } catch (error) {
        console.warn(`Falling back to inline ${datasetName} data.`, error);
      }
    }

    if (inlineData) {
      return cloneData(inlineData);
    }

    throw new Error(`Failed to load ${datasetName} dataset.`);
  }

  function initUsecaseState(source) {
    state.baseUsecases = normalizeUsecases(source);
    state.baseTaxonomy = buildBaseTaxonomy(state.baseUsecases, PAGE_CONFIGS.index.filters);

    const restored = restoreStoredEditableState(PAGE_CONFIGS.index, state.baseUsecases, state.baseTaxonomy);
    state.usecases = restored.usecases;
    state.deletedUsecaseIds = restored.deletedIds;
    state.taxonomy = restored.taxonomy;

    if (restored.didMigrate) {
      persistEditableEdits(PAGE_CONFIGS.index);
    }
  }

  function initToolState(source) {
    state.baseTools = normalizeItems(source, PAGE_CONFIGS.tools.filters);
    state.baseToolsTaxonomy = buildBaseTaxonomy(state.baseTools, PAGE_CONFIGS.tools.filters);

    const restored = restoreStoredEditableState(PAGE_CONFIGS.tools, state.baseTools, state.baseToolsTaxonomy);
    state.tools = restored.usecases;
    state.deletedToolIds = restored.deletedIds;
    state.toolsTaxonomy = restored.taxonomy;

    if (restored.didMigrate) {
      persistEditableEdits(PAGE_CONFIGS.tools);
    }
  }

  function getCurrentListingConfig() {
    return state.page === "tools" ? PAGE_CONFIGS.tools : PAGE_CONFIGS.index;
  }

  function initListingPage(config) {
    resetFilterState(config);
    applyUrlState(config);
    closeModal();
    bindListingControls(config);
    renderListing(config);
  }

  function bindAdminControls() {
    const adminToggle = document.getElementById("admin-toggle");
    if (!adminToggle) {
      return;
    }

    adminToggle.addEventListener("click", async () => {
      if (state.adminAuthenticated) {
        setAdminAuthenticated(false);
        return;
      }

      const userId = window.prompt("管理IDを入力してください");
      if (userId === null) {
        return;
      }

      const password = window.prompt("管理パスワードを入力してください");
      if (password === null) {
        return;
      }

      const isValid = await verifyAdminCredentials(userId.trim(), password);
      if (!isValid) {
        window.alert("ログイン情報が正しくありません。");
        return;
      }

      setAdminAuthenticated(true);
    });
  }

  function updateAdminToggle() {
    const adminToggle = document.getElementById("admin-toggle");
    if (!adminToggle) {
      return;
    }

    adminToggle.textContent = state.adminAuthenticated ? "管理終了" : "管理者";
    adminToggle.classList.toggle("is-active", state.adminAuthenticated);
    adminToggle.setAttribute("aria-pressed", state.adminAuthenticated ? "true" : "false");
  }

  function isAdminAuthenticated() {
    try {
      return window.sessionStorage.getItem(ADMIN_AUTH_KEY) === "1";
    } catch (error) {
      return false;
    }
  }

  async function verifyAdminCredentials(userId, password) {
    if (userId === ADMIN_USER_ID && password === ADMIN_PASSWORD) {
      return true;
    }

    const digest = await sha256Hex(`${userId}:${password}`);
    return digest === ADMIN_AUTH_HASH;
  }

  async function sha256Hex(input) {
    if (!window.crypto || !window.crypto.subtle) {
      return input;
    }

    const bytes = new TextEncoder().encode(input);
    const hashBuffer = await window.crypto.subtle.digest("SHA-256", bytes);
    return Array.from(new Uint8Array(hashBuffer))
      .map((value) => value.toString(16).padStart(2, "0"))
      .join("");
  }

  function setAdminAuthenticated(nextValue) {
    state.adminAuthenticated = nextValue;

    try {
      if (nextValue) {
        window.sessionStorage.setItem(ADMIN_AUTH_KEY, "1");
      } else {
        window.sessionStorage.removeItem(ADMIN_AUTH_KEY);
      }
    } catch (error) {
      console.warn("Failed to persist admin session.", error);
    }

    updateAdminToggle();

    if (!nextValue) {
      closeModal();
    }

    if (state.page === "index" || state.page === "tools") {
      renderListing(getCurrentListingConfig());
    }
  }

  function canEdit(config) {
    return Boolean(config && config.editable && state.adminAuthenticated);
  }

  function updateEditableVisibility(config) {
    const openTagManager = document.getElementById("open-tag-manager");
    if (openTagManager) {
      openTagManager.hidden = !canEdit(config);
    }
  }

  function renderHeroStats() {
    if (state.page === "index") {
      setHeroStat("usecases-count", state.usecases.length);
      setHeroStat("tools-count", state.tools.length);
      setHeroStat("business-count", (state.taxonomy.business_types || []).length);
      return;
    }

    if (state.page === "tools") {
      setHeroStat("tools-count", state.tools.length);
      setHeroStat("tool-categories-count", (state.toolsTaxonomy.categories || []).length);
      setHeroStat("linked-usecases-count", state.usecases.length);
    }
  }

  function setHeroStat(key, value) {
    const target = document.querySelector(`[data-stat="${key}"]`);
    if (target) {
      target.textContent = String(value);
    }
  }

  function resetFilterState(config) {
    state.filters = {};
    config.filters.forEach((group) => {
      state.filters[group.key] = new Set();
    });
  }

  function bindListingControls(config) {
    const searchInput = document.getElementById("search-input");
    const clearAllButton = document.getElementById("clear-all");
    const emptyResetButton = document.getElementById("empty-reset");
    const filterGroups = document.getElementById("filter-groups");
    const grid = document.getElementById("usecase-grid");
    const modalRoot = document.getElementById("modal-root");
    const openTagManager = document.getElementById("open-tag-manager");
    const debouncedSearch = debounce(() => renderListing(config), 220);

    if (searchInput) {
      searchInput.value = state.query;
      searchInput.addEventListener("input", (event) => {
        state.query = event.target.value.trim();
        debouncedSearch();
      });
    }

    if (filterGroups) {
      filterGroups.addEventListener("click", (event) => {
        const button = event.target.closest(".filter-chip");
        if (!button) {
          return;
        }

        const groupKey = button.dataset.group;
        const value = button.dataset.value;
        if (!groupKey || !value) {
          return;
        }

        const selected = state.filters[groupKey];
        if (selected.has(value)) {
          selected.delete(value);
        } else {
          selected.add(value);
        }
        renderListing(config);
      });
    }

    [clearAllButton, emptyResetButton].forEach((button) => {
      if (!button) {
        return;
      }

      button.addEventListener("click", () => {
        state.query = "";
        Object.values(state.filters).forEach((set) => set.clear());
        if (searchInput) {
          searchInput.value = "";
        }
        renderListing(config);
      });
    });

    if (openTagManager) {
      openTagManager.addEventListener("click", () => {
        if (!canEdit(config)) {
          return;
        }
        openModal("taxonomy-manager");
      });
    }

    if (grid) {
      grid.addEventListener("click", (event) => {
        if (!canEdit(config)) {
          return;
        }
        const button = event.target.closest("[data-action='open-item-editor']");
        if (!button) {
          return;
        }

        event.preventDefault();
        const itemId = button.dataset.itemId;
        if (itemId) {
          openModal("item-editor", itemId);
        }
      });
    }

    if (modalRoot) {
      modalRoot.addEventListener("click", handleModalAction);
      modalRoot.addEventListener("input", handleModalInput);
      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && state.modal.type) {
          closeModal();
        }
      });
    }
  }

  function renderListing(config) {
    const items = getItemsForConfig(config);
    pruneSelectedFilters(config, items);
    const filtered = filterItems(items, config);
    const grid = document.getElementById("usecase-grid");
    const emptyState = document.getElementById("empty-state");
    const summary = document.getElementById("results-summary");
    const activeSummary = document.getElementById("active-summary");

    updateEditableVisibility(config);
    renderHeroStats();
    renderFilterGroups(config, items);
    updateUrl(config);

    if (summary) {
      summary.textContent = `表示中 ${filtered.length} 件 / 全 ${items.length} 件`;
    }

    if (activeSummary) {
      const tokens = getActiveTokens(config);
      activeSummary.innerHTML = tokens
        .map((token) => `<span class="tag is-soft">${escapeHtml(token)}</span>`)
        .join("");
    }

    if (!grid || !emptyState) {
      return;
    }

    if (!filtered.length) {
      grid.innerHTML = "";
      emptyState.hidden = false;
      return;
    }

    emptyState.hidden = true;
    grid.innerHTML = filtered
      .map((item) =>
        config.dataset === "usecases"
          ? createUsecaseCardMarkup(item, config)
          : createToolCardMarkup(item, config)
      )
      .join("");

    grid.querySelectorAll(".usecase-card").forEach((card, i) => {
      card.style.animationDelay = `${Math.min(i, 10) * 30}ms`;
    });

    syncHashAnchorPosition();
  }

  function syncHashAnchorPosition() {
    if (state.hashAnchorHandled || !window.location.hash) {
      return;
    }

    const targetId = window.location.hash.slice(1);
    const target = targetId ? document.getElementById(targetId) : null;
    if (!target) {
      return;
    }

    state.hashAnchorHandled = true;
    window.requestAnimationFrame(() => {
      const scrollMarginTop = Number.parseFloat(window.getComputedStyle(target).scrollMarginTop) || 0;
      const nextTop = target.getBoundingClientRect().top + window.scrollY - scrollMarginTop;
      window.scrollTo({ top: Math.max(0, nextTop), behavior: "auto" });
    });
  }

  function renderFilterGroups(config, items) {
    const container = document.getElementById("filter-groups");
    if (!container) {
      return;
    }

    container.innerHTML = config.filters
      .map((group) => {
        const values = getFilterValues(config, items, group);
        return `
          <section class="filter-group">
                <div class="filter-group-header">
                  <span class="filter-group-title">${group.label}</span>
                  <span class="filter-chip-count">${values.length}件</span>
                </div>
            <div class="chip-row">
              ${values
                .map((value) => {
                  const isActive = state.filters[group.key].has(value);
                  return `<button class="filter-chip ${isActive ? "is-active" : ""}" type="button" data-group="${group.key}" data-value="${escapeAttribute(value)}" aria-pressed="${String(isActive)}">${escapeHtml(value)}</button>`;
                })
                .join("")}
            </div>
          </section>
        `;
      })
      .join("");
  }

  function createUsecaseCardMarkup(usecase, config) {
    const tags = getUsecaseCardTags(usecase);
    const category = (usecase.business_types || [])[0] || "ユースケース";
    const editable = canEdit(config);

    return `
      <article class="usecase-card">
        <a class="usecase-card-main" href="${escapeAttribute(usecase.detail_url)}" aria-label="${escapeAttribute(usecase.title)} の詳細を見る">
          <div class="card-banner">
            ${renderBanner(usecase, "usecase")}
          </div>
          <div class="card-body">
            <div class="card-meta">
              <span class="tag is-soft">${escapeHtml(category)}</span>
            </div>
            <h2 class="card-title">${escapeHtml(usecase.title)}</h2>
            <p class="card-summary">${escapeHtml(usecase.summary)}</p>
            <div class="tag-list">
              ${tags
                .map((tag, index) => `<span class="${getTagClass(index)}">${escapeHtml(tag)}</span>`)
                .join("")}
            </div>
          </div>
        </a>
        <div class="card-footer">
          ${
            editable
              ? `<button class="card-edit-button" type="button" data-action="open-item-editor" data-item-id="${escapeAttribute(usecase.id)}">タグ編集</button>`
              : `<span></span>`
          }
          <a class="card-detail-link" href="${escapeAttribute(usecase.detail_url)}">詳細へ</a>
        </div>
      </article>
    `;
  }

  function createToolCardMarkup(tool, config) {
    const tags = dedupe([...(tool.capabilities || []), ...(tool.scenarios || []).slice(0, 1)]).slice(0, 4);
    const editable = canEdit(config);
    const relatedHref = `./index.html?tools=${encodeURIComponent(tool.title)}#cards`;

    return `
      <article class="usecase-card tool-card" data-tool-id="${escapeAttribute(tool.id)}">
        <div class="card-banner">
          ${renderBanner(tool, "tool")}
        </div>
        <div class="card-body">
          <h2 class="card-title">${escapeHtml(tool.title)}</h2>
          <p class="card-summary">${escapeHtml(tool.summary)}</p>
          <div class="tag-list">
            ${tags
              .map((tag, index) => `<span class="${getTagClass(index)}">${escapeHtml(tag)}</span>`)
              .join("")}
          </div>
        </div>
        <div class="card-footer">
          ${
            editable
              ? `<button class="card-edit-button" type="button" data-action="open-item-editor" data-item-id="${escapeAttribute(tool.id)}">タグ編集</button>`
              : `<span class="card-footer-spacer" aria-hidden="true"></span>`
          }
          <a class="card-detail-link" href="${escapeAttribute(relatedHref)}">関連事例へ</a>
        </div>
      </article>
    `;
  }

  function renderBanner(item, mode) {
    if (mode === "usecase") {
      return renderUsecaseBanner(item);
    }

    if (item.banner_mode === "image" && item.banner_image) {
      return `<img src="${escapeAttribute(item.banner_image)}" alt="${escapeAttribute(item.banner_label || item.title)} banner" loading="lazy" />`;
    }

    const palette = getPalette(item, mode);
    const leftLabel =
      mode === "tool"
        ? (item.categories || [])[0] || "tool"
        : (item.workflow_types || [])[0] || "usecase";
    const rightTokens =
      mode === "tool" ? (item.capabilities || []).slice(0, 2) : (item.tools || []).slice(0, 2);

    return `
      <div class="banner-generated" style="--banner-base:${palette.base}; --banner-accent:${palette.accent}; --banner-accent-soft:${hexToRgba(palette.accent, 0.24)}; --banner-ink:${palette.ink};">
        <div class="banner-grid"></div>
        <div class="banner-copy">
          <span class="banner-kicker">${escapeHtml(leftLabel)}</span>
          <strong>${escapeHtml(item.banner_label || item.title)}</strong>
          ${
            mode === "tool"
              ? `<p>${escapeHtml((item.scenarios || []).slice(0, 2).join(" / ") || "tool library")}</p>`
              : `<p>${escapeHtml((item.business_types || []).slice(0, 2).join(" / "))}</p>`
          }
        </div>
        ${
          mode === "tool"
            ? ""
            : `<div class="banner-tagline">
                 ${rightTokens.map((token) => `<span>${escapeHtml(token)}</span>`).join("")}
               </div>`
        }
      </div>
    `;
  }

  function renderUsecaseBanner(item) {
    const palette = getPalette(item, "usecase");
    const bannerScale = Number(item.banner_image_scale);
    const bannerScaleStyle =
      Number.isFinite(bannerScale) && bannerScale > 0
        ? `; --banner-scale:${formatCssNumber(bannerScale)}`
        : "";
    const imageMarkup =
      item.banner_mode === "image" && item.banner_image
        ? `<img class="banner-art-image" src="${escapeAttribute(item.banner_image)}" alt="${escapeAttribute(item.banner_label || item.title)} banner" loading="lazy" />`
        : `
            <div class="banner-abstract">
              <span class="banner-abstract-block block-a"></span>
              <span class="banner-abstract-block block-b"></span>
              <span class="banner-abstract-block block-c"></span>
              <span class="banner-abstract-block block-d"></span>
              <span class="banner-abstract-block block-e"></span>
              <span class="banner-abstract-line line-a"></span>
              <span class="banner-abstract-line line-b"></span>
              <span class="banner-abstract-line line-c"></span>
            </div>
          `;

    return `
      <div class="banner-stage banner-stage-usecase" style="--banner-base:${palette.base}; --banner-accent:${palette.accent}; --banner-accent-soft:${hexToRgba(palette.accent, 0.24)}; --banner-ink:${palette.ink}${bannerScaleStyle};">
        <div class="banner-grid"></div>
        <div class="banner-frame">
          ${imageMarkup}
        </div>
      </div>
    `;
  }

  function getDetailImageScale(usecase) {
    const manualScale = Number(usecase.detail_image_scale);
    if (Number.isFinite(manualScale) && manualScale > 0) {
      return manualScale;
    }

    const autoScale = Number(usecase.detail_image_scale_auto);
    if (Number.isFinite(autoScale) && autoScale > 0) {
      return Math.max(1.12, autoScale);
    }

    return 1.25;
  }

  function formatCssNumber(value) {
    return Number(Number(value).toFixed(3)).toString();
  }

  function getDetailBannerAttributes(usecase) {
    return `data-usecase-id="${escapeAttribute(usecase.id)}" style="--detail-image-scale:${formatCssNumber(getDetailImageScale(usecase))};"`;
  }

  function getUsecaseCardTags(usecase) {
    return dedupe([
      ...(usecase.workflow_types || []).slice(0, 2),
      ...(usecase.tools || []).slice(0, 3)
    ]).slice(0, 4);
  }

  function getTagClass(index) {
    return index === 0 ? "tag" : index === 1 ? "tag is-soft" : "tag is-copper";
  }

  function getPalette(item, mode) {
    const key = mode === "tool" ? (item.categories || [])[0] : (item.business_types || [])[0];
    const source = mode === "tool" ? TOOL_PALETTES : BUSINESS_PALETTES;
    return source[key] || source.default;
  }

  function getItemsForConfig(config) {
    return config.dataset === "usecases" ? state.usecases : state.tools;
  }

  function getBaseItemsForConfig(config) {
    return config.dataset === "usecases" ? state.baseUsecases : state.baseTools;
  }

  function setItemsForConfig(config, items) {
    if (config.dataset === "usecases") {
      state.usecases = items;
      return;
    }
    state.tools = items;
  }

  function getTaxonomyForConfig(config) {
    return config.dataset === "usecases" ? state.taxonomy : state.toolsTaxonomy;
  }

  function getBaseTaxonomyForConfig(config) {
    return config.dataset === "usecases" ? state.baseTaxonomy : state.baseToolsTaxonomy;
  }

  function setTaxonomyForConfig(config, taxonomy) {
    if (config.dataset === "usecases") {
      state.taxonomy = taxonomy;
      return;
    }
    state.toolsTaxonomy = taxonomy;
  }

  function filterItems(items, config) {
    return items.filter((item) => {
      const matchesSearch = matchesQuery(item, config.searchFields, state.query);
      const matchesGroups = config.filters.every((group) =>
        matchesArray(item[group.key] || [], state.filters[group.key])
      );
      return matchesSearch && matchesGroups;
    });
  }

  function matchesQuery(item, fields, query) {
    if (!query) {
      return true;
    }

    const haystack = fields
      .flatMap((field) => {
        const value = item[field];
        return Array.isArray(value) ? value : [value];
      })
      .filter(Boolean)
      .join(" ")
      .toLowerCase();

    return haystack.includes(query.toLowerCase());
  }

  function matchesArray(values, selected) {
    return selected.size === 0 || values.some((value) => selected.has(value));
  }

  function getFilterValues(config, items, group) {
    if (config.editable) {
      return cloneData(getTaxonomyForConfig(config)[group.key] || []);
    }
    return getOrderedValuesFromItems(items, group);
  }

  function getOrderedValuesFromItems(items, group) {
    const present = new Set();
    items.forEach((item) => {
      (item[group.key] || []).forEach((value) => present.add(value));
    });

    const ordered = group.order.filter((value) => present.has(value));
    const extras = Array.from(present)
      .filter((value) => !group.order.includes(value))
      .sort((left, right) => left.localeCompare(right, "ja"));

    return [...ordered, ...extras];
  }

  function pruneSelectedFilters(config, items) {
    config.filters.forEach((group) => {
      const available = new Set(getFilterValues(config, items, group));
      const nextSelected = new Set();
      Array.from(state.filters[group.key]).forEach((value) => {
        if (available.has(value)) {
          nextSelected.add(value);
        }
      });
      state.filters[group.key] = nextSelected;
    });
  }

  function applyUrlState(config) {
    const params = new URLSearchParams(window.location.search);
    state.query = params.get("q") || "";

    config.filters.forEach((group) => {
      state.filters[group.key].clear();
      const raw = params.get(group.key);
      if (!raw) {
        return;
      }

      raw
        .split(",")
        .filter(Boolean)
        .forEach((value) => state.filters[group.key].add(decodeURIComponent(value)));
    });
  }

  function updateUrl(config) {
    const params = new URLSearchParams();

    if (state.query) {
      params.set("q", state.query);
    }

    config.filters.forEach((group) => {
      const values = Array.from(state.filters[group.key]);
      if (values.length) {
        params.set(group.key, values.join(","));
      }
    });

    const next = params.toString();
    const hash = window.location.hash || "";
    const target = next ? `${window.location.pathname}?${next}${hash}` : `${window.location.pathname}${hash}`;
    window.history.replaceState({}, "", target);
  }

  function getActiveTokens(config) {
    const tokens = [];
    if (state.query) {
      tokens.push(`検索: ${state.query}`);
    }

    config.filters.forEach((group) => {
      Array.from(state.filters[group.key]).forEach((value) => {
        tokens.push(`${group.label}: ${value}`);
      });
    });

    return tokens;
  }

  function initDetailPage() {
    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");
    if (!id) {
      renderDetailError("ユースケース ID が指定されていません。");
      return;
    }

    const usecase = state.usecases.find((item) => item.id === id);
    if (!usecase) {
      renderDetailError("指定されたユースケースが見つかりません。");
      return;
    }

    document.title = `${usecase.title} | POPGO ユースケース詳細`;

    const root = document.getElementById("detail-root");
    if (!root) {
      return;
    }

    const richDetail = buildUsecaseDetailContent(usecase);
    const descriptionMeta = document.querySelector('meta[name="description"]');
    if (descriptionMeta) {
      descriptionMeta.setAttribute(
        "content",
        `${usecase.title}。${(richDetail?.lead || usecase.summary).slice(0, 120)}`
      );
    }

    if (richDetail) {
      root.innerHTML = createRichDetailMarkup(usecase, richDetail);
      return;
    }

    root.innerHTML = createDefaultDetailMarkup(usecase);
  }

  function createDefaultDetailMarkup(usecase) {
    const detailTags = [
      { title: "業務の種類", values: usecase.business_types },
      { title: "フローの種類", values: usecase.workflow_types },
      { title: "利用ツール", values: usecase.tools },
      { title: "想定課題", values: usecase.pain_points }
    ];

    return `
      <section class="panel detail-card">
        <div class="detail-banner card-banner" ${getDetailBannerAttributes(usecase)}>
          ${renderBanner(usecase, "usecase")}
        </div>
        <div class="detail-copy">
          <p class="section-label">ユースケース詳細</p>
          <h1>${escapeHtml(usecase.title)}</h1>
          <p>${escapeHtml(usecase.summary)}</p>
          <div class="detail-tag-list">
            ${getUsecaseCardTags(usecase)
              .map((tag, index) => `<span class="${getTagClass(index)}">${escapeHtml(tag)}</span>`)
              .join("")}
          </div>
        </div>
      </section>
      <section class="detail-side-grid">
        ${createDetailMetaCardMarkup(usecase, detail, detailTags)}
        <article class="panel detail-placeholder">
          <p class="section-label">準備中</p>
          <h2>詳細ページは次フェーズで拡張します。</h2>
          <p>ここには将来、実務フロー、画面、導入価値、出力例を追加します。</p>
          <ul>
            <li>Dify フローや Notion DB の画面</li>
            <li>入力から出力までの実務フロー</li>
            <li>導入対象と最初の小さな実装範囲</li>
            <li>提案時に話すべき価値と ROI の切り口</li>
          </ul>
        </article>
      </section>
    `;
  }

  function createRichDetailMarkup(usecase, detail) {
    const detailTags = [
      { title: "業務の種類", values: usecase.business_types },
      { title: "フローの種類", values: usecase.workflow_types },
      { title: "利用ツール", values: usecase.tools },
      { title: "想定課題", values: usecase.pain_points }
    ];

    return `
      <section class="panel detail-hero">
        <div class="detail-hero-head">
          <p class="section-label">${escapeHtml(detail.eyebrow || "ユースケース詳細")}</p>
          <h1 class="${detail.titleNoWrap ? "is-nowrap" : ""}">${escapeHtml(detail.displayTitle || usecase.title)}</h1>
        </div>
        <div class="detail-hero-body">
          <div class="detail-banner card-banner" ${getDetailBannerAttributes(usecase)}>
            ${renderBanner(usecase, "usecase")}
          </div>
          <div class="detail-hero-side">
            <p class="detail-lead">${escapeHtml(detail.lead || usecase.summary)}</p>
            <div class="detail-tag-list">
              ${getUsecaseCardTags(usecase)
                .map((tag, index) => `<span class="${getTagClass(index)}">${escapeHtml(tag)}</span>`)
                .join("")}
            </div>
            <div class="detail-signal-grid">
              ${(detail.signalCards || [])
                .map(
                  (card) => `
                    <article class="detail-signal-card">
                      <h3>${escapeHtml(card.title)}</h3>
                      <p>${escapeHtml(card.copy)}</p>
                    </article>
                  `
                )
                .join("")}
            </div>
          </div>
        </div>
      </section>
      <section class="detail-content-grid">
        ${createDetailMetaCardMarkup(usecase, detail, detailTags)}
        <article class="panel detail-section-card">
          <p class="section-label">概要</p>
          <h2>${escapeHtml(detail.overview.title)}</h2>
          <p class="detail-section-copy">${escapeHtml(detail.overview.copy)}</p>
          <div class="detail-compare-grid">
            <article class="detail-note-block">
              <div class="detail-note-head">
                <p class="detail-note-label">導入前</p>
                <p class="detail-note-caption">抱えていた状態</p>
              </div>
              <ul>
                ${(detail.overview.before || []).map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
              </ul>
            </article>
            <article class="detail-note-block is-positive">
              <div class="detail-note-head">
                <p class="detail-note-label">導入後</p>
                <p class="detail-note-caption is-positive">導入後のインパクト</p>
              </div>
              <ul>
                ${(detail.overview.after || []).map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
              </ul>
            </article>
          </div>
        </article>
        <article class="panel detail-section-card detail-workflow-card">
          <p class="section-label">実務フロー</p>
          <h2>実務フロー</h2>
          <div class="detail-flow-grid">
            ${(detail.flow || [])
              .map(
                (item) => `
                  <article class="detail-flow-step">
                    <span class="detail-step-no">${escapeHtml(item.step)}</span>
                    <div class="detail-flow-copy">
                      <h3>${escapeHtml(item.title)}</h3>
                      <p>${escapeHtml(item.copy)}</p>
                    </div>
                  </article>
                `
              )
              .join("")}
          </div>
        </article>
        <article class="panel detail-section-card detail-role-section">
          <p class="section-label">役割分担</p>
          <h2>AIと人の役割分担</h2>
          <div class="detail-role-grid">
            ${(detail.roles || [])
              .map(
                (role) => `
                  <article class="detail-role-card">
                    <span class="detail-role-name">${escapeHtml(role.name)}</span>
                    <h3>${escapeHtml(role.title)}</h3>
                    <p>${escapeHtml(role.copy)}</p>
                  </article>
                `
              )
              .join("")}
          </div>
        </article>
        <article class="panel detail-aside-card">
          <p class="section-label">向いている案件</p>
          <h2>向いている案件</h2>
          <ul>
            ${(detail.fit || []).map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
          </ul>
        </article>
        <article class="panel detail-aside-card">
          <p class="section-label">向いていない案件</p>
          <h2>向いていない案件</h2>
          <ul>
            ${(detail.avoid || []).map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
          </ul>
        </article>
        <article class="panel detail-aside-card">
          <p class="section-label">期待できる変化</p>
          <h2>期待できる変化</h2>
          <ul>
            ${(detail.outcomes || []).map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
          </ul>
        </article>
        <article class="panel detail-aside-card">
          <p class="section-label">最初の導入範囲</p>
          <h2>最初の導入範囲</h2>
          <ul>
            ${(detail.starterScope || []).map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
          </ul>
        </article>
      </section>
    `;
  }

  function createDetailMetaCardMarkup(usecase, detail, detailTags) {
    const diagnostics = detail?.diagnostics || [];
    const availableTools = new Map(
      state.tools.map((tool) => [normalizeComparableValue(tool.title), tool.title])
    );
    const relatedTools = dedupe(usecase.tools || [])
      .map((toolName) => availableTools.get(normalizeComparableValue(toolName)) || null)
      .filter(Boolean);

    return `
      <article class="panel detail-meta-card">
        <p class="section-label">基本情報</p>
        <h2>基本情報</h2>
        <p class="detail-meta-summary">${escapeHtml(usecase.summary)}</p>
        ${
          diagnostics.length
            ? `
              <div class="detail-diagnostic-grid">
                ${diagnostics
                  .map(
                    (item) => `
                      <article class="detail-diagnostic-card">
                        <p class="detail-diagnostic-label">${escapeHtml(item.label)}</p>
                        <strong class="detail-diagnostic-value">${escapeHtml(item.value)}</strong>
                      </article>
                    `
                  )
                  .join("")}
              </div>
            `
            : ""
        }
        ${detailTags
          .map(
            (section) => `
              <p class="tag-section-title">${escapeHtml(section.title)}</p>
              <div class="tag-section-list">
                ${(section.values || [])
                  .map((value, index) => `<span class="${getTagClass(index % 3)}">${escapeHtml(value)}</span>`)
                  .join("")}
              </div>
            `
          )
          .join("")}
        ${
          relatedTools.length
            ? `
              <p class="tag-section-title">関連ツールを見る</p>
              <div class="detail-related-links">
                ${relatedTools
                  .map(
                    (toolName) => `<a class="card-detail-link" href="./tools.html?q=${encodeURIComponent(toolName)}#filters">${escapeHtml(toolName)} を見る</a>`
                  )
                  .join("")}
              </div>
            `
            : ""
        }
      </article>
    `;
  }

  function renderDetailError(message) {
    const root = document.getElementById("detail-root");
    if (!root) {
      return;
    }

    root.innerHTML = `
      <section class="panel detail-error">
        <p class="section-label">見つかりません</p>
        <h1>${escapeHtml(message)}</h1>
        <p>一覧から別のユースケースを選び直してください。</p>
        <a class="back-link" href="./index.html">一覧へ戻る</a>
      </section>
    `;
  }

  function renderErrorState() {
    if (state.page === "detail") {
      renderDetailError("データの読み込みに失敗しました。");
      return;
    }

    const errorState = document.getElementById("error-state");
    if (errorState) {
      errorState.hidden = false;
    }
  }

  function openModal(type, itemId) {
    const config = getCurrentListingConfig();
    if (!canEdit(config)) {
      return;
    }
    state.modal = {
      type,
      itemId: itemId || null,
      taxonomyDraft: type === "taxonomy-manager" ? createTaxonomyDraft(getTaxonomyForConfig(config), config.filters) : null
    };
    renderModal();
  }

  function closeModal() {
    state.modal = {
      type: null,
      itemId: null,
      taxonomyDraft: null
    };

    const modalRoot = document.getElementById("modal-root");
    const modalPanel = document.getElementById("modal-panel");
    if (modalRoot) {
      modalRoot.hidden = true;
    }
    if (modalPanel) {
      modalPanel.innerHTML = "";
    }
  }

  function renderModal() {
    const modalRoot = document.getElementById("modal-root");
    const modalPanel = document.getElementById("modal-panel");
    const config = getCurrentListingConfig();
    if (!modalRoot || !modalPanel) {
      return;
    }

    if (!state.modal.type) {
      modalRoot.hidden = true;
      modalPanel.innerHTML = "";
      return;
    }

    modalRoot.hidden = false;
    modalPanel.innerHTML =
      state.modal.type === "taxonomy-manager"
        ? createTaxonomyManagerMarkup(config)
        : createItemEditorMarkup(config, state.modal.itemId);
  }

  function createItemEditorMarkup(config, itemId) {
    const item = getItemsForConfig(config).find((entry) => entry.id === itemId);
    if (!item) {
      return "";
    }

    const itemLabel = config.dataset === "usecases" ? "このカード" : "このツール";
    const title = config.dataset === "usecases" ? item.title : `${item.title} のタグ`;
    const deleteButton =
      config.dataset === "usecases"
        ? `<button class="modal-danger-button" type="button" data-action="delete-item" data-item-id="${escapeAttribute(item.id)}">このユースケースを削除</button>`
        : "";

    return `
      <header class="modal-header">
        <div>
          <p class="section-label">Tag Editor</p>
          <h2 class="modal-title">${escapeHtml(title)}</h2>
          <p class="modal-copy">${itemLabel}に付与するタグを変更できます。新規タグは taxonomy に追加され、この項目へ即付与されます。</p>
        </div>
        <button class="modal-close" type="button" data-action="close-modal" aria-label="閉じる">×</button>
      </header>
      <div class="modal-sections">
        ${config.filters
          .map((group) => {
            const selected = new Set(item[group.key] || []);
            const values = getTaxonomyForConfig(config)[group.key] || [];
            return `
              <section class="modal-section">
                <div class="modal-section-header">
                  <h3>${group.label}</h3>
                  <span class="filter-chip-count">${values.length}件</span>
                </div>
                <div class="chip-row">
                  ${values
                    .map((value) => {
                      const isSelected = selected.has(value);
                      return `<button class="filter-chip modal-chip ${isSelected ? "is-selected" : ""}" type="button" data-action="toggle-item-tag" data-group="${group.key}" data-value="${escapeAttribute(value)}" data-item-id="${escapeAttribute(item.id)}">${escapeHtml(value)}</button>`;
                    })
                    .join("")}
                </div>
                <div class="modal-add-row">
                  <input type="text" placeholder="新しいタグを作成してこの項目へ付与" data-new-tag-input="${group.key}" />
                  <button class="modal-small-button" type="button" data-action="add-item-tag" data-group="${group.key}" data-item-id="${escapeAttribute(item.id)}">追加して付与</button>
                </div>
              </section>
            `;
          })
          .join("")}
      </div>
      <div class="modal-actions">
        <div class="modal-danger-stack">
          <button class="modal-danger-button" type="button" data-action="reset-item-tags" data-item-id="${escapeAttribute(item.id)}">${itemLabel}のタグを元に戻す</button>
          ${deleteButton}
        </div>
        <div class="control-actions">
          <button class="ghost-button" type="button" data-action="open-taxonomy-manager">タグ全体を編集</button>
          <button class="modal-primary-button" type="button" data-action="close-modal">閉じる</button>
        </div>
      </div>
    `;
  }

  function createTaxonomyManagerMarkup(config) {
    const draft =
      state.modal.taxonomyDraft || createTaxonomyDraft(getTaxonomyForConfig(config), config.filters);

    return `
      <header class="modal-header">
        <div>
          <p class="section-label">Tag Manager</p>
          <h2 class="modal-title">既存タグをまとめて編集する</h2>
          <p class="modal-copy">タグの追加、削除、名前変更をまとめて行えます。保存すると、同じタグを使うユースケースにも一括反映します。</p>
        </div>
        <button class="modal-close" type="button" data-action="close-modal" aria-label="閉じる">×</button>
      </header>
      <div class="modal-sections">
        ${config.filters
          .map((group) => {
            const entries = draft[group.key] || [];
            return `
              <section class="modal-section">
                <div class="modal-section-header">
                  <h3>${group.label}</h3>
                  <span class="filter-chip-count">${entries.length}件</span>
                </div>
                <div class="taxonomy-list">
                  ${
                    entries.length
                      ? entries
                          .map(
                            (entry) => `
                              <div class="taxonomy-row">
                                <input type="text" value="${escapeAttribute(entry.value)}" data-rename-group="${group.key}" data-entry-id="${escapeAttribute(entry.id)}" aria-label="${escapeAttribute(group.label)} のタグ名" />
                                <button class="modal-danger-button modal-delete-button" type="button" data-action="remove-taxonomy-tag" data-group="${group.key}" data-entry-id="${escapeAttribute(entry.id)}">削除</button>
                              </div>
                            `
                          )
                          .join("")
                      : '<p class="taxonomy-empty">タグはまだありません。下から追加できます。</p>'
                  }
                </div>
                <div class="modal-add-row taxonomy-add-row">
                  <input type="text" placeholder="新しいタグを追加" data-new-taxonomy-input="${group.key}" />
                  <button class="modal-small-button" type="button" data-action="add-taxonomy-tag" data-group="${group.key}">タグを追加</button>
                </div>
              </section>
            `;
          })
          .join("")}
      </div>
      <div class="modal-actions">
        <button class="modal-danger-button" type="button" data-action="reset-all-edits">ローカル編集をすべて戻す</button>
        <div class="control-actions">
          <button class="ghost-button" type="button" data-action="close-modal">閉じる</button>
          <button class="modal-primary-button" type="button" data-action="save-taxonomy">タグ名を保存</button>
        </div>
      </div>
    `;
  }

  function handleModalInput(event) {
    const input = event.target.closest("[data-rename-group][data-entry-id]");
    if (!input || state.modal.type !== "taxonomy-manager" || !state.modal.taxonomyDraft) {
      return;
    }

    updateDraftEntryValue(input.dataset.renameGroup, input.dataset.entryId, input.value);
  }

  function handleModalAction(event) {
    const closeTrigger = event.target.closest("[data-close-modal='true']");
    if (closeTrigger) {
      closeModal();
      return;
    }

    const actionTarget = event.target.closest("[data-action]");
    if (!actionTarget) {
      return;
    }

    const action = actionTarget.dataset.action;

    if (action === "close-modal") {
      closeModal();
      return;
    }

    if (action === "open-taxonomy-manager") {
      openModal("taxonomy-manager");
      return;
    }

    if (action === "toggle-item-tag") {
      toggleItemTag(
        actionTarget.dataset.itemId,
        actionTarget.dataset.group,
        actionTarget.dataset.value
      );
      return;
    }

    if (action === "add-item-tag") {
      addItemTag(actionTarget);
      return;
    }

    if (action === "reset-item-tags") {
      resetItemTags(actionTarget.dataset.itemId);
      return;
    }

    if (action === "delete-item") {
      deleteItem(actionTarget.dataset.itemId);
      return;
    }

    if (action === "add-taxonomy-tag") {
      addTaxonomyTag(actionTarget);
      return;
    }

    if (action === "remove-taxonomy-tag") {
      removeTaxonomyTag(actionTarget.dataset.group, actionTarget.dataset.entryId);
      return;
    }

    if (action === "save-taxonomy") {
      saveTaxonomyEdits();
      return;
    }

    if (action === "reset-all-edits") {
      resetAllEdits();
    }
  }

  function toggleItemTag(itemId, groupKey, value) {
    const config = getCurrentListingConfig();
    const items = getItemsForConfig(config);
    const item = items.find((entry) => entry.id === itemId);
    if (!item || !groupKey || !value) {
      return;
    }

    const current = new Set(item[groupKey] || []);
    if (current.has(value)) {
      current.delete(value);
    } else {
      current.add(value);
    }

    item[groupKey] = Array.from(current);
    persistEditableEdits(config);
    renderListing(config);
    renderModal();
  }

  function addItemTag(button) {
    const config = getCurrentListingConfig();
    const groupKey = button.dataset.group;
    const itemId = button.dataset.itemId;
    const wrapper = button.closest(".modal-add-row");
    const input = wrapper ? wrapper.querySelector("input") : null;
    const value = sanitizeTag(input ? input.value : "");

    if (!groupKey || !itemId || !value) {
      return;
    }

    const items = getItemsForConfig(config);
    const taxonomy = getTaxonomyForConfig(config);
    const item = items.find((entry) => entry.id === itemId);
    if (!item) {
      return;
    }

    taxonomy[groupKey] = dedupe([...(taxonomy[groupKey] || []), value]);
    item[groupKey] = dedupe([...(item[groupKey] || []), value]);

    if (input) {
      input.value = "";
    }

    persistEditableEdits(config);
    renderListing(config);
    renderModal();
  }

  function resetItemTags(itemId) {
    const config = getCurrentListingConfig();
    const source = getBaseItemsForConfig(config).find((item) => item.id === itemId);
    const target = getItemsForConfig(config).find((item) => item.id === itemId);
    if (!source || !target) {
      return;
    }

    config.filters.forEach((group) => {
      target[group.key] = cloneData(source[group.key] || []);
    });

    persistEditableEdits(config);
    renderListing(config);
    renderModal();
  }

  function deleteItem(itemId) {
    const config = getCurrentListingConfig();
    if (config.dataset !== "usecases") {
      return;
    }

    const item = getItemsForConfig(config).find((entry) => entry.id === itemId);
    if (!item) {
      return;
    }

    if (!window.confirm(`「${item.title}」を一覧から削除します。ローカル保存の変更です。`)) {
      return;
    }

    const deletedIds = new Set(getDeletedIdsForConfig(config));
    deletedIds.add(itemId);
    setDeletedIdsForConfig(config, Array.from(deletedIds));
    setItemsForConfig(
      config,
      getItemsForConfig(config).filter((entry) => entry.id !== itemId)
    );

    persistEditableEdits(config);
    closeModal();
    renderListing(config);
  }

  function addTaxonomyTag(button) {
    if (!state.modal.taxonomyDraft) {
      return;
    }

    const groupKey = button.dataset.group;
    const wrapper = button.closest(".taxonomy-add-row");
    const input = wrapper ? wrapper.querySelector("input") : null;
    const value = sanitizeTag(input ? input.value : "");

    if (!groupKey || !value) {
      return;
    }

    const exists = (state.modal.taxonomyDraft[groupKey] || []).some(
      (entry) => sanitizeTag(entry.value) === value
    );
    if (exists) {
      if (input) {
        input.value = "";
      }
      return;
    }

    state.modal.taxonomyDraft[groupKey].push(createDraftEntry(value, null));
    if (input) {
      input.value = "";
    }
    renderModal();
  }

  function removeTaxonomyTag(groupKey, entryId) {
    if (!state.modal.taxonomyDraft || !groupKey || !entryId) {
      return;
    }

    state.modal.taxonomyDraft[groupKey] = (state.modal.taxonomyDraft[groupKey] || []).filter(
      (entry) => entry.id !== entryId
    );
    renderModal();
  }

  function saveTaxonomyEdits() {
    const config = getCurrentListingConfig();
    const draft = syncTaxonomyDraftFromModal();
    if (!draft) {
      return;
    }

    const nextTaxonomy = buildTaxonomyFromDraft(draft, config.filters);
    config.filters.forEach((group) => {
      applyTaxonomyGroupChanges(
        config,
        group.key,
        draft[group.key] || [],
        nextTaxonomy[group.key] || []
      );
    });

    setTaxonomyForConfig(config, nextTaxonomy);
    persistEditableEdits(config);
    renderListing(config);
    closeModal();
  }

  function syncTaxonomyDraftFromModal() {
    const draft = state.modal.taxonomyDraft;
    if (!draft) {
      return null;
    }

    const modalPanel = document.getElementById("modal-panel");
    if (!modalPanel) {
      return draft;
    }

    modalPanel.querySelectorAll("[data-rename-group][data-entry-id]").forEach((input) => {
      updateDraftEntryValue(input.dataset.renameGroup, input.dataset.entryId, input.value);
    });

    return draft;
  }

  function applyTaxonomyGroupChanges(config, groupKey, draftEntries, nextValues) {
    const nextAllowed = new Set(nextValues);
    const renameMap = new Map();

    draftEntries.forEach((entry) => {
      const nextValue = sanitizeTag(entry.value);
      if (entry.original && nextValue && entry.original !== nextValue) {
        renameMap.set(entry.original, nextValue);
      }
    });

    getItemsForConfig(config).forEach((item) => {
      const currentValues = normalizeStringArray(item[groupKey]);
      item[groupKey] = dedupe(
        currentValues
          .map((value) => renameMap.get(value) || value)
          .filter((value) => nextAllowed.has(value))
      );
    });

    if (state.filters[groupKey]) {
      const nextSelected = new Set();
      Array.from(state.filters[groupKey]).forEach((value) => {
        const mapped = renameMap.get(value) || value;
        if (nextAllowed.has(mapped)) {
          nextSelected.add(mapped);
        }
      });
      state.filters[groupKey] = nextSelected;
    }
  }

  function resetAllEdits() {
    const config = getCurrentListingConfig();
    if (!window.confirm("ローカルで編集したタグをすべて元に戻します。")) {
      return;
    }

    if (config.dataset === "usecases") {
      state.usecases = cloneData(state.baseUsecases);
      state.deletedUsecaseIds = [];
    } else {
      state.tools = cloneData(state.baseTools);
      state.deletedToolIds = [];
    }
    setTaxonomyForConfig(config, cloneData(getBaseTaxonomyForConfig(config)));
    clearStoredEditableEdits(config);
    closeModal();
    renderListing(config);
  }

  function restoreStoredEditableState(config, baseItems, baseTaxonomy) {
    try {
      const raw = window.localStorage.getItem(getStorageKeyForConfig(config));
      if (!raw) {
        return {
          usecases: cloneData(baseItems),
          deletedIds: [],
          taxonomy: cloneData(baseTaxonomy),
          didMigrate: false
        };
      }

      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        const usecases = mergeStoredItems(baseItems, parsed, config.filters);
        return {
          usecases,
          deletedIds: [],
          taxonomy: buildBaseTaxonomy(usecases, config.filters),
          didMigrate: true
        };
      }

      if (parsed && (parsed.version === 3 || parsed.version === STORAGE_VERSION) && Array.isArray(parsed.usecases)) {
        const deletedIds = normalizeStoredDeletedIds(parsed.deletedIds, baseItems);
        const visibleBaseItems = baseItems.filter((item) => !deletedIds.includes(item.id));
        const usecases = mergeStoredItems(visibleBaseItems, parsed.usecases, config.filters);
        const taxonomy = normalizeStoredTaxonomy(parsed.taxonomy, usecases, baseTaxonomy, config.filters);
        const normalizedStored = {
          version: STORAGE_VERSION,
          usecases,
          deletedIds,
          taxonomy
        };

        return {
          usecases,
          deletedIds,
          taxonomy,
          didMigrate: JSON.stringify(parsed) !== JSON.stringify(normalizedStored)
        };
      }
    } catch (error) {
      console.warn("Failed to restore local edits.", error);
    }

    return {
      usecases: cloneData(baseItems),
      deletedIds: [],
      taxonomy: cloneData(baseTaxonomy),
      didMigrate: false
    };
  }

  function normalizeStoredDeletedIds(candidate, baseItems) {
    const allowedIds = new Set(baseItems.map((item) => item.id));
    return normalizeStringArray(candidate).filter((id) => allowedIds.has(id));
  }

  function mergeStoredItems(baseItems, storedItems, filters) {
    const storedMap = new Map(
      (Array.isArray(storedItems) ? storedItems : []).map((item) => [item.id, item])
    );

    return baseItems.map((baseItem) => {
      const saved = storedMap.get(baseItem.id);
      if (!saved) {
        return cloneData(baseItem);
      }

      const merged = cloneData(baseItem);
      filters.forEach((group) => {
        merged[group.key] = Array.isArray(saved[group.key])
          ? normalizeStringArray(saved[group.key])
          : cloneData(baseItem[group.key] || []);
      });
      return merged;
    });
  }

  function buildBaseTaxonomy(items, filters) {
    const taxonomy = createEmptyTaxonomyForFilters(filters);

    filters.forEach((group) => {
      const extras = collectTagValuesFromItems(items, group.key)
        .filter((value) => !group.order.includes(value))
        .sort((left, right) => left.localeCompare(right, "ja"));

      taxonomy[group.key] = dedupe([...group.order, ...extras]);
    });

    return taxonomy;
  }

  function normalizeStoredTaxonomy(candidate, items, fallbackTaxonomy, filters) {
    const taxonomy = createEmptyTaxonomyForFilters(filters);

    filters.forEach((group) => {
      const stored = normalizeStringArray(candidate && candidate[group.key]);
      const extras = collectTagValuesFromItems(items, group.key).filter(
        (value) => !stored.includes(value)
      );

      taxonomy[group.key] = stored.length
        ? dedupe([...stored, ...extras])
        : dedupe([...(fallbackTaxonomy[group.key] || []), ...extras]);
    });

    return taxonomy;
  }

  function buildTaxonomyFromDraft(draft, filters) {
    const taxonomy = createEmptyTaxonomyForFilters(filters);

    filters.forEach((group) => {
      taxonomy[group.key] = dedupe(
        (draft[group.key] || [])
          .map((entry) => sanitizeTag(entry.value))
          .filter(Boolean)
      );
    });

    return taxonomy;
  }

  function createTaxonomyDraft(taxonomy, filters) {
    const draft = createEmptyTaxonomyForFilters(filters);

    filters.forEach((group) => {
      draft[group.key] = (taxonomy[group.key] || []).map((value) => createDraftEntry(value, value));
    });

    return draft;
  }

  function createDraftEntry(value, original) {
    draftEntryCounter += 1;
    return {
      id: `draft-${draftEntryCounter}`,
      original: original || null,
      value
    };
  }

  function updateDraftEntryValue(groupKey, entryId, nextValue) {
    const entry = findDraftEntry(groupKey, entryId);
    if (!entry) {
      return;
    }
    entry.value = nextValue;
  }

  function findDraftEntry(groupKey, entryId) {
    return (state.modal.taxonomyDraft[groupKey] || []).find((entry) => entry.id === entryId);
  }

  function createEmptyTaxonomyForFilters(filters) {
    return filters.reduce((accumulator, group) => {
      accumulator[group.key] = [];
      return accumulator;
    }, {});
  }

  function createEmptyTaxonomy() {
    return TAXONOMY_KEYS.reduce((accumulator, key) => {
      accumulator[key] = [];
      return accumulator;
    }, {});
  }

  function collectTagValuesFromItems(items, groupKey) {
    const seen = new Set();
    const values = [];

    items.forEach((item) => {
      normalizeStringArray(item[groupKey]).forEach((value) => {
        if (!seen.has(value)) {
          seen.add(value);
          values.push(value);
        }
      });
    });

    return values;
  }

  function normalizeUsecases(usecases) {
    return normalizeItems(usecases, PAGE_CONFIGS.index.filters);
  }

  function normalizeItems(items, filters) {
    return cloneData(items).map((item) => normalizeItem(item, filters));
  }

  function normalizeItem(item, filters) {
    filters.forEach((group) => {
      item[group.key] = normalizeStringArray(item[group.key]);
    });
    return item;
  }

  function normalizeStringArray(values) {
    if (!Array.isArray(values)) {
      return [];
    }
    return dedupe(values.map((value) => sanitizeTag(value)).filter(Boolean));
  }

  function sanitizeTag(value) {
    return String(value || "").trim();
  }

  function normalizeComparableValue(value) {
    return sanitizeTag(value).toLowerCase().replace(/\s+/g, " ");
  }

  function persistEditableEdits(config) {
    try {
      window.localStorage.setItem(
        getStorageKeyForConfig(config),
        JSON.stringify({
          version: STORAGE_VERSION,
          usecases: getItemsForConfig(config),
          deletedIds: getDeletedIdsForConfig(config),
          taxonomy: getTaxonomyForConfig(config)
        })
      );
    } catch (error) {
      console.warn("Failed to persist local edits.", error);
    }
  }

  function clearStoredEditableEdits(config) {
    try {
      window.localStorage.removeItem(getStorageKeyForConfig(config));
    } catch (error) {
      console.warn("Failed to clear local edits.", error);
    }
  }

  function getDeletedIdsForConfig(config) {
    return config.dataset === "usecases" ? state.deletedUsecaseIds : state.deletedToolIds;
  }

  function setDeletedIdsForConfig(config, nextIds) {
    if (config.dataset === "usecases") {
      state.deletedUsecaseIds = normalizeStringArray(nextIds);
      return;
    }
    state.deletedToolIds = normalizeStringArray(nextIds);
  }

  function getStorageKeyForConfig(config) {
    return config.dataset === "usecases" ? USECASE_STORAGE_KEY : TOOLS_STORAGE_KEY;
  }

  function cloneData(value) {
    return JSON.parse(JSON.stringify(value));
  }

  function dedupe(values) {
    return Array.from(new Set(values.filter(Boolean)));
  }

  function debounce(callback, wait) {
    let timeoutId = null;
    return function (...args) {
      window.clearTimeout(timeoutId);
      timeoutId = window.setTimeout(() => callback.apply(this, args), wait);
    };
  }

  function escapeHtml(value) {
    return String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  }

  function escapeAttribute(value) {
    return escapeHtml(value);
  }

  function hexToRgba(hex, alpha) {
    const normalized = hex.replace("#", "");
    const chunkSize = normalized.length === 3 ? 1 : 2;
    const values = normalized.match(new RegExp(`.{1,${chunkSize}}`, "g")) || [];
    const [r, g, b] = values.map((value) =>
      chunkSize === 1 ? parseInt(`${value}${value}`, 16) : parseInt(value, 16)
    );
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }
})();
