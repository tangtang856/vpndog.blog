/* VPNDOG.BLOG - Lightweight Vanilla JS (No External Frameworks) */
(function () {
  "use strict";

  // 1. Mobile Navigation Toggle
  var menuBtn = document.getElementById("btn-menu");
  var mobileNav = document.getElementById("mobile-nav");
  if (menuBtn && mobileNav) {
    menuBtn.addEventListener("click", function () {
      var expanded = menuBtn.getAttribute("aria-expanded") === "true";
      menuBtn.setAttribute("aria-expanded", String(!expanded));
      mobileNav.classList.toggle("open");
    });
  }

  // 2. Site Search & Contact Panel Toggle (file:// safe)
  var searchBtn = document.getElementById("btn-search");
  var searchPanel = document.getElementById("search-panel");
  var searchInput = document.getElementById("search-input");
  var searchResults = document.getElementById("search-results");
  var contactBtn = document.getElementById("btn-contact");
  var contactPanel = document.getElementById("contact-panel");

  if (contactBtn && contactPanel) {
    contactBtn.addEventListener("click", function () {
      if (searchPanel) searchPanel.classList.remove("open");
      var isOpen = contactPanel.classList.toggle("open");
      contactBtn.setAttribute("aria-expanded", String(isOpen));
    });
  }

  document.querySelectorAll("[data-copy]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var val = btn.getAttribute("data-copy") || "";
      if (!val) return;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(val).then(function () {
          var orig = btn.textContent;
          btn.textContent = "已复制";
          setTimeout(function () { btn.textContent = orig; }, 1500);
        });
      }
    });
  });

  if (searchBtn && searchPanel) {
    searchBtn.addEventListener("click", function () {
      if (contactPanel) contactPanel.classList.remove("open");
      if (contactBtn) contactBtn.setAttribute("aria-expanded", "false");
      var isOpen = searchPanel.classList.toggle("open");
      if (isOpen && searchInput) {
        searchInput.focus();
      }
    });
  }

  function getPrefix() {
    return document.documentElement.getAttribute("data-root-prefix") || "";
  }

  if (searchInput && searchResults) {
    searchInput.addEventListener("input", function () {
      var q = searchInput.value.trim().toLowerCase();
      searchResults.innerHTML = "";
      if (!q) return;

      var items = window.__VPNDOG_SEARCH__ || [];
      var prefix = getPrefix();
      var matches = items.filter(function (item) {
        return (
          item.title.toLowerCase().indexOf(q) !== -1 ||
          item.keywords.toLowerCase().indexOf(q) !== -1 ||
          item.category.toLowerCase().indexOf(q) !== -1
        );
      }).slice(0, 8);

      if (matches.length === 0) {
        searchResults.innerHTML = '<div class="search-item"><strong>未找到匹配内容</strong><span>请尝试搜索“机场推荐”、“性价比”、“Shadowrocket”或“IEPL”。</span></div>';
        return;
      }

      matches.forEach(function (item) {
        var a = document.createElement("a");
        a.className = "search-item";
        a.href = prefix + item.href;
        a.innerHTML =
          "<strong>" + escapeHtml(item.title) + "</strong>" +
          "<span>" + escapeHtml(item.category) + " · " + escapeHtml(item.description) + "</span>";
        searchResults.appendChild(a);
      });
    });
  }

  // 3. Airport Compare Tool
  var compareRoot = document.getElementById("compare-app");
  if (compareRoot && Array.isArray(window.__VPNDOG_AIRPORTS__)) {
    initCompareTool(compareRoot, window.__VPNDOG_AIRPORTS__, getPrefix());
  }

  // 4. Homepage Brand Filter Pills
  var filterBar = document.getElementById("brand-filter-bar");
  var brandGrid = document.getElementById("brand-directory-grid");
  if (filterBar && brandGrid) {
    var pills = filterBar.querySelectorAll(".filter-pill");
    var cards = brandGrid.querySelectorAll("[data-cats]");
    pills.forEach(function (pill) {
      pill.addEventListener("click", function () {
        var cat = pill.getAttribute("data-filter");
        pills.forEach(function (p) { p.classList.remove("active"); });
        pill.classList.add("active");
        cards.forEach(function (card) {
          var cats = (card.getAttribute("data-cats") || "").split(",");
          if (cat === "all" || cats.indexOf(cat) !== -1) {
            card.style.display = "";
          } else {
            card.style.display = "none";
          }
        });
      });
    });
  }

  // 5. Interactive World Node Map on Homepage
  var nodeBar = document.getElementById("node-detail-bar");
  var nodePills = document.querySelectorAll(".node-pill[data-node]");
  var nodePins = document.querySelectorAll(".node-pin[data-node]");
  if (nodeBar && (nodePills.length || nodePins.length)) {
    var nodeData = {
      jp: { text: "<strong>日本节点：</strong>低延迟且兼顾 ChatGPT / Claude 与日区流媒体，综合实用度极高。", href: "blog/japan-node-selection-guide/index.html" },
      us: { text: "<strong>美国节点：</strong>美西延迟更低，对 OpenAI、Gemini 与美区流媒体兼容性最完整。", href: "blog/usa-node-west-vs-east/index.html" },
      sg: { text: "<strong>新加坡节点：</strong>适合东南亚办公、AI 工具与流媒体解锁，优选专线直达避开绕美。", href: "blog/singapore-node-routing-explained/index.html" },
      tw: { text: "<strong>台湾节点：</strong>主要面向台区 Netflix、Disney+ 及繁中流媒体内容访问。", href: "blog/taiwan-node-streaming-guide/index.html" },
      hk: { text: "<strong>香港节点：</strong>物理距离最近、延迟最低的日常主力，但不支持 ChatGPT/Claude。", href: "blog/hongkong-node-pros-cons/index.html" },
      eu: { text: "<strong>欧洲节点：</strong>英/德/荷骨干机房，适合欧洲跨境电商与欧区学术/流媒体业务。", href: "blog/europe-uk-de-nl-nodes/index.html" }
    };
    var selectNode = function (code) {
      var info = nodeData[code];
      if (!info) return;
      nodePills.forEach(function (el) { el.classList.toggle("active", el.getAttribute("data-node") === code); });
      nodePins.forEach(function (el) { el.classList.toggle("active", el.getAttribute("data-node") === code); });
      nodeBar.innerHTML = "<span>" + info.text + '</span><a href="' + getPrefix() + info.href + '">节点解析 →</a>';
    };
    nodePills.forEach(function (el) {
      el.addEventListener("click", function () { selectNode(el.getAttribute("data-node")); });
    });
    nodePins.forEach(function (el) {
      el.addEventListener("click", function () { selectNode(el.getAttribute("data-node")); });
    });
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatPerGb(airport) {
    var monthly = (airport.plans || []).filter(function (p) {
      return p.billingCycle === "monthly" && p.verified && p.monthlyGb > 0 && p.price > 0;
    });
    if (monthly.length === 0) return "尚未核实";
    var best = monthly.reduce(function (min, p) {
      var unit = p.price / p.monthlyGb;
      return unit < min ? unit : min;
    }, Infinity);
    return isFinite(best) ? "约 ¥" + best.toFixed(2) + "/GB" : "尚未核实";
  }

  function initCompareTool(root, airports, prefix) {
    var selectedIds = airports.slice(0, 3).map(function (a) { return a.id; });

    function render() {
      var selected = selectedIds
        .map(function (id) { return airports.find(function (a) { return a.id === id; }); })
        .filter(Boolean);

      var controlsHtml = '<div class="compare-controls">';
      controlsHtml += '<label for="compare-add"><strong>添加对比机场（2–4 家）：</strong></label>';
      controlsHtml += '<select id="compare-add" class="compare-select">';
      controlsHtml += '<option value="">-- 选择要添加的机场 --</option>';
      airports.forEach(function (a) {
        if (selectedIds.indexOf(a.id) === -1) {
          controlsHtml += '<option value="' + escapeHtml(a.id) + '">' + escapeHtml(a.name) + '</option>';
        }
      });
      controlsHtml += "</select>";

      selected.forEach(function (a) {
        controlsHtml +=
          '<span class="compare-chip">' +
          escapeHtml(a.name) +
          ' <button type="button" data-remove="' + escapeHtml(a.id) + '" aria-label="移除 ' + escapeHtml(a.name) + '">×</button>' +
          "</span>";
      });
      controlsHtml += "</div>";

      if (selected.length < 2) {
        root.innerHTML =
          controlsHtml +
          '<div class="empty-state"><p><strong>请至少选择 2 家机场进行横向对比</strong></p><p>从上方下拉框中添加候选机场，系统将自动读取数据库参数并排展示。</p></div>';
        bindEvents();
        return;
      }

      var rows = [
        {
          label: "资料核验状态",
          get: function (a) {
            if (a.testStatus === "tested") return "已完成实测";
            if (a.testStatus === "official-data") return "官方公开资料（未实测）";
            return "尚未核实";
          }
        },
        {
          label: "起步价格",
          get: function (a) {
            return typeof a.startingPrice === "number"
              ? (a.currency || "¥") + a.startingPrice + " / 月起"
              : "尚未核实";
          }
        },
        {
          label: "套餐流量",
          get: function (a) {
            if (!a.plans || a.plans.length === 0) return "尚未核实";
            return a.plans.map(function (p) { return p.name + "（" + p.trafficText + "）"; }).join("<br>");
          }
        },
        {
          label: "每 GB 成本（月付折算）",
          get: function (a) { return formatPerGb(a); }
        },
        {
          label: "节点地区",
          get: function (a) { return a.regions && a.regions.length ? a.regions.join("、") : "尚未核实"; }
        },
        {
          label: "支持协议",
          get: function (a) { return a.protocols && a.protocols.length ? a.protocols.join(" / ") : "尚未核实"; }
        },
        {
          label: "设备限制",
          get: function (a) { return a.deviceLimit || "尚未核实"; }
        },
        {
          label: "AI 服务支持",
          get: function (a) { return a.aiSupport && a.aiSupport.length ? a.aiSupport.join("、") : "尚未核实"; }
        },
        {
          label: "流媒体支持",
          get: function (a) { return a.streamingSupport && a.streamingSupport.length ? a.streamingSupport.join("、") : "尚未核实"; }
        },
        {
          label: "主要优点",
          get: function (a) { return a.advantages && a.advantages.length ? a.advantages.join("；") : "尚未核实"; }
        },
        {
          label: "注意事项 / 缺点",
          get: function (a) { return a.disadvantages && a.disadvantages.length ? a.disadvantages.join("；") : "尚未核实"; }
        },
        {
          label: "详细档案与官网",
          get: function (a) {
            return (
              '<a href="' + prefix + 'airport/' + escapeHtml(a.slug) + '/index.html">资料页</a> · ' +
              '<a href="' + prefix + 'review/' + escapeHtml(a.slug) + '/index.html">独立评测</a>' +
              (a.affiliateUrl ? ' · <a href="' + escapeHtml(a.affiliateUrl) + '" target="_blank" rel="noopener noreferrer nofollow sponsored">前往官网</a>' : "")
            );
          }
        }
      ];

      var tableHtml = '<div class="table-wrap"><table><thead><tr><th>对比维度</th>';
      selected.forEach(function (a) {
        tableHtml += "<th>" + escapeHtml(a.name) + "</th>";
      });
      tableHtml += "</tr></thead><tbody>";

      rows.forEach(function (row) {
        tableHtml += "<tr><td><strong>" + escapeHtml(row.label) + "</strong></td>";
        selected.forEach(function (a) {
          tableHtml += "<td>" + row.get(a) + "</td>";
        });
        tableHtml += "</tr>";
      });

      tableHtml += "</tbody></table></div>";
      root.innerHTML = controlsHtml + tableHtml;
      bindEvents();
    }

    function bindEvents() {
      var select = document.getElementById("compare-add");
      if (select) {
        select.addEventListener("change", function () {
          var val = select.value;
          if (!val) return;
          if (selectedIds.length >= 4) {
            alert("最多同时对比 4 家机场，请先移除一个候选品牌。");
            select.value = "";
            return;
          }
          if (selectedIds.indexOf(val) === -1) {
            selectedIds.push(val);
            render();
          }
        });
      }

      var removeBtns = root.querySelectorAll("[data-remove]");
      removeBtns.forEach(function (btn) {
        btn.addEventListener("click", function () {
          var id = btn.getAttribute("data-remove");
          selectedIds = selectedIds.filter(function (x) { return x !== id; });
          render();
        });
      });
    }

    render();
  }
})();
