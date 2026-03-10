(function () {
  const USECASE_STORAGE_KEY = "popgo-usecases-local-v2";
  const TOOLS_STORAGE_KEY = "popgo-tools-local-v1";
  const STORAGE_VERSION = 3;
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
      eyebrow: "Actual Use Case",
      displayTitle: "AIエージェントのプロジェクト管理",
      lead:
        "AIを相談相手として単発で使うのではなく、論点整理、タスク設計、レビューまでを担う推進役として配置する運用。人は優先順位と最終判断に集中し、前処理と反復をAIに持たせるのが核です。",
      signalCards: [
        {
          title: "論点整理を前倒し",
          copy:
            "会議やチャットの断片から、次に考えるべき論点と判断軸を先に整える。"
        },
        {
          title: "タスク化までつなぐ",
          copy:
            "議論の途中で止めず、実行単位のタスクと担当・次アクションまで落とし込む。"
        },
        {
          title: "レビューを反復する",
          copy:
            "初稿や実装案に対して、複数の視点からレビューと修正を高速で回す。"
        }
      ],
      overview: {
        title: "何をしているユースケースか",
        copy:
          "プロジェクトの進行で詰まりやすいのは、実装そのものよりも、その前後にある論点整理、優先順位づけ、レビュー、次アクション整理です。このユースケースでは `Antigravity` `Codex` `Claude Code` を役割分担させ、進行設計から実行補助までをAIチームで回します。",
        before: [
          "PMや責任者が論点整理、依頼文作成、レビューを一人で抱えやすい",
          "会議後に次アクションが曖昧になり、手戻りが増える",
          "複数案の比較や反証に時間がかかり、判断が遅れる"
        ],
        after: [
          "AIが論点候補、進め方、レビュー観点を先に出し、人は採否判断に寄れる",
          "会話からタスク化までの往復が短くなり、進行の停滞が減る",
          "単発回答ではなく、継続的に文脈を持ってプロジェクトを前に進められる"
        ]
      },
      flow: [
        {
          step: "01",
          title: "ゴールと制約を置く",
          copy:
            "背景、目的、制約、判断基準を最初に共有し、何を前に進める案件かを定義する。"
        },
        {
          step: "02",
          title: "論点と作業順を分解する",
          copy:
            "AIが論点マップ、優先順位、依存関係を整理し、次に着手する単位へ分割する。"
        },
        {
          step: "03",
          title: "実行補助と初稿生成を回す",
          copy:
            "コード、仕様、文書、リサーチメモなどを AI が叩き台として作り、人が判断する。"
        },
        {
          step: "04",
          title: "レビューして次の一手へ更新する",
          copy:
            "レビュー結果を反映し、未解決論点と次アクションを更新して、プロジェクトを継続的に回す。"
        }
      ],
      roles: [
        {
          name: "Antigravity",
          title: "進行設計 / 論点分解",
          copy:
            "ゴールから逆算して論点と判断軸を整理し、どの順番で考えると前に進むかを設計する。"
        },
        {
          name: "Codex",
          title: "実装 / 検証 / 変更案",
          copy:
            "コマンド実行、コード修正、検証、差分確認を担い、作業を前に進める。"
        },
        {
          name: "Claude Code",
          title: "仕様整理 / レビュー",
          copy:
            "文脈を保ちながら仕様、整合性、リスクを確認し、レビュー観点を補強する。"
        },
        {
          name: "Human",
          title: "優先順位 / 最終判断",
          copy:
            "AIが出した選択肢を受けて、採否、優先順位、対外判断を最終決定する。"
        }
      ],
      outputs: [
        {
          title: "論点マップ",
          copy:
            "何を先に決めるべきか、どこが未解決かをひと目で見られる整理メモ。"
        },
        {
          title: "タスク一覧",
          copy:
            "次アクション、担当、前提条件を含んだ実行単位のタスクリスト。"
        },
        {
          title: "レビューコメント",
          copy:
            "仕様、実装、文章の弱点や抜け漏れを返すレビュー観点のセット。"
        },
        {
          title: "決定事項ログ",
          copy:
            "何を決めたか、保留は何か、次に確認する論点は何かを残す記録。"
        }
      ],
      fit: [
        "責任者が少人数で、進行整理とレビューを兼務している案件",
        "仕様、資料、実装がまたがり、論点整理で止まりやすいプロジェクト",
        "会議後の次アクションが曖昧になりやすいチーム"
      ],
      starterScope: [
        "まずは 1 プロジェクトだけに限定して運用する",
        "対象を `議論整理` `タスク化` `レビュー` の3点に絞る",
        "毎週の定例で AI 出力を見直し、粒度を調整する"
      ],
      talkingPoints: [
        "AIを相談相手ではなく、実務を前に進める推進役として使う事例です。",
        "人がゼロから整理する前工程を AI に寄せることで、判断速度を上げます。",
        "単体AIではなく、役割分担させることで整理と反証の質を上げています。"
      ]
    }
  };

  let draftEntryCounter = 0;

  const state = {
    page: null,
    query: "",
    filters: {},
    baseUsecases: [],
    usecases: [],
    baseTaxonomy: createEmptyTaxonomyForFilters(INDEX_FILTERS),
    taxonomy: createEmptyTaxonomyForFilters(INDEX_FILTERS),
    baseTools: [],
    tools: [],
    baseToolsTaxonomy: createEmptyTaxonomyForFilters(PAGE_CONFIGS.tools.filters),
    toolsTaxonomy: createEmptyTaxonomyForFilters(PAGE_CONFIGS.tools.filters),
    modal: {
      type: null,
      itemId: null,
      taxonomyDraft: null
    }
  };

  document.addEventListener("DOMContentLoaded", async () => {
    state.page = document.body.dataset.page;

    try {
      if (state.page === "index" || state.page === "detail") {
        initUsecaseState(await loadDataset("usecases"));
      }

      if (state.page === "tools") {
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

    if (openTagManager && config.editable) {
      openTagManager.addEventListener("click", () => {
        openModal("taxonomy-manager");
      });
    }

    if (grid && config.editable) {
      grid.addEventListener("click", (event) => {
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

    if (modalRoot && config.editable) {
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
              <span class="filter-chip-count">${values.length} tags</span>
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
        ${
          config.editable
            ? `
              <div class="card-footer">
                <button class="card-edit-button" type="button" data-action="open-item-editor" data-item-id="${escapeAttribute(usecase.id)}">
                  タグ編集
                </button>
                <a class="card-detail-link" href="${escapeAttribute(usecase.detail_url)}">詳細へ</a>
              </div>
            `
            : ""
        }
      </article>
    `;
  }

  function createToolCardMarkup(tool, config) {
    const tags = dedupe([...(tool.capabilities || []), ...(tool.scenarios || []).slice(0, 1)]).slice(0, 4);

    return `
      <article class="usecase-card tool-card">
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
        ${
          config.editable
            ? `
              <div class="card-footer">
                <button class="card-edit-button" type="button" data-action="open-item-editor" data-item-id="${escapeAttribute(tool.id)}">
                  タグ編集
                </button>
              </div>
            `
            : ""
        }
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
      <div class="banner-stage banner-stage-usecase" style="--banner-base:${palette.base}; --banner-accent:${palette.accent}; --banner-accent-soft:${hexToRgba(palette.accent, 0.24)}; --banner-ink:${palette.ink};">
        <div class="banner-grid"></div>
        <div class="banner-frame">
          ${imageMarkup}
        </div>
      </div>
    `;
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
    const target = next ? `${window.location.pathname}?${next}` : window.location.pathname;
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

    const richDetail = USECASE_DETAIL_CONTENT[usecase.id];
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
        <div class="detail-banner card-banner">
          ${renderBanner(usecase, "usecase")}
        </div>
        <div class="detail-copy">
          <p class="section-label">Use Case Detail</p>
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
        ${createDetailMetaCardMarkup(usecase, detailTags)}
        <article class="panel detail-placeholder">
          <p class="section-label">Coming Soon</p>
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
          <p class="section-label">${escapeHtml(detail.eyebrow || "Use Case Detail")}</p>
          <h1>${escapeHtml(detail.displayTitle || usecase.title)}</h1>
        </div>
        <div class="detail-hero-body">
          <div class="detail-banner card-banner">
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
        ${createDetailMetaCardMarkup(usecase, detailTags)}
        <article class="panel detail-section-card">
          <p class="section-label">Overview</p>
          <h2>${escapeHtml(detail.overview.title)}</h2>
          <p class="detail-section-copy">${escapeHtml(detail.overview.copy)}</p>
          <div class="detail-compare-grid">
            <article class="detail-note-block">
              <p class="detail-note-label">Before</p>
              <ul>
                ${(detail.overview.before || []).map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
              </ul>
            </article>
            <article class="detail-note-block is-positive">
              <p class="detail-note-label">After</p>
              <ul>
                ${(detail.overview.after || []).map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
              </ul>
            </article>
          </div>
        </article>
        <article class="panel detail-section-card detail-workflow-card">
          <p class="section-label">Workflow</p>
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
        <article class="panel detail-aside-card">
          <p class="section-label">Fit</p>
          <h2>向いている案件</h2>
          <ul>
            ${(detail.fit || []).map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
          </ul>
        </article>
        <article class="panel detail-aside-card">
          <p class="section-label">Starter Scope</p>
          <h2>最初の導入範囲</h2>
          <ul>
            ${(detail.starterScope || []).map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
          </ul>
        </article>
        <article class="panel detail-section-card">
          <p class="section-label">Agent Design</p>
          <h2>エージェント構成</h2>
          <div class="detail-role-grid">
            ${(detail.roles || [])
              .map(
                (item) => `
                  <article class="detail-role-card">
                    <p class="detail-role-name">${escapeHtml(item.name)}</p>
                    <h3>${escapeHtml(item.title)}</h3>
                    <p>${escapeHtml(item.copy)}</p>
                  </article>
                `
              )
              .join("")}
          </div>
        </article>
      </section>
    `;
  }

  function createDetailMetaCardMarkup(usecase, detailTags) {
    return `
      <article class="panel detail-meta-card">
        <p class="section-label">Meta</p>
        <h2>基本情報</h2>
        <p class="detail-meta-summary">${escapeHtml(usecase.summary)}</p>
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
        <p class="section-label">Not Found</p>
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
                  <span class="filter-chip-count">${values.length} tags</span>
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
        <button class="modal-danger-button" type="button" data-action="reset-item-tags" data-item-id="${escapeAttribute(item.id)}">${itemLabel}のタグを元に戻す</button>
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
                  <span class="filter-chip-count">${entries.length} tags</span>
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
    } else {
      state.tools = cloneData(state.baseTools);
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
          taxonomy: cloneData(baseTaxonomy),
          didMigrate: false
        };
      }

      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        const usecases = mergeStoredItems(baseItems, parsed, config.filters);
        return {
          usecases,
          taxonomy: buildBaseTaxonomy(usecases, config.filters),
          didMigrate: true
        };
      }

      if (parsed && parsed.version === STORAGE_VERSION && Array.isArray(parsed.usecases)) {
        const usecases = mergeStoredItems(baseItems, parsed.usecases, config.filters);
        const taxonomy = normalizeStoredTaxonomy(parsed.taxonomy, usecases, baseTaxonomy, config.filters);
        const normalizedStored = {
          version: STORAGE_VERSION,
          usecases,
          taxonomy
        };

        return {
          usecases,
          taxonomy,
          didMigrate: JSON.stringify(parsed) !== JSON.stringify(normalizedStored)
        };
      }
    } catch (error) {
      console.warn("Failed to restore local edits.", error);
    }

    return {
      usecases: cloneData(baseItems),
      taxonomy: cloneData(baseTaxonomy),
      didMigrate: false
    };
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

  function persistEditableEdits(config) {
    try {
      window.localStorage.setItem(
        getStorageKeyForConfig(config),
        JSON.stringify({
          version: STORAGE_VERSION,
          usecases: getItemsForConfig(config),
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
