/* 横向对比工具逻辑：从 window.SITE_AIRPORTS 读取统一数据，支持 2–4 家对比 */
(function () {
  var data = window.SITE_AIRPORTS || [];
  var picker = document.getElementById("compare-picker");
  var tableContainer = document.getElementById("compare-result");
  var countHint = document.getElementById("compare-count-hint");
  var presetBtns = document.querySelectorAll("[data-preset]");
  var rootPrefix = document.body.getAttribute("data-root") || "..";

  if (!picker || !tableContainer || !data.length) return;

  var selectedIds = ["breezenet", "feimaoyun", "yinxingren"];

  function resolvePath(rel) {
    return rootPrefix.replace(/\/+$/, "") + "/" + rel.replace(/^\/+/, "");
  }

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatPerGB(airport) {
    var plans = airport.plans || [];
    if (!plans.length) return "尚未核实";
    return plans
      .map(function (p) {
        if (typeof p.dataGB === "number" && p.dataGB > 0) {
          var effectiveGB = p.dataGB / (p.multiplier || 1);
          var perGB = (p.price / effectiveGB).toFixed(3);
          return p.name + "（" + p.billingLabel + "）：¥" + perGB + "/GB";
        }
        return p.name + "：尚未核实";
      })
      .join("；");
  }

  function toggleSelection(id) {
    var idx = selectedIds.indexOf(id);
    if (idx !== -1) {
      selectedIds.splice(idx, 1);
    } else {
      if (selectedIds.length >= 4) {
        selectedIds.shift();
      }
      selectedIds.push(id);
    }
    render();
  }

  function renderPicker() {
    picker.innerHTML = data
      .map(function (item) {
        var active = selectedIds.indexOf(item.id) !== -1;
        return (
          '<button type="button" class="compare-chip" data-id="' +
          esc(item.id) +
          '" aria-pressed="' +
          active +
          '">' +
          (active ? "✓ " : "+ ") +
          esc(item.name) +
          "</button>"
        );
      })
      .join("");

    picker.querySelectorAll(".compare-chip").forEach(function (btn) {
      btn.addEventListener("click", function () {
        toggleSelection(btn.getAttribute("data-id"));
      });
    });
  }

  function renderTable() {
    var chosen = selectedIds
      .map(function (id) {
        return data.find(function (a) {
          return a.id === id;
        });
      })
      .filter(Boolean);

    if (countHint) {
      countHint.textContent = "已选择 " + chosen.length + " 家（建议选择 2–4 家进行横向对照，共收录 " + data.length + " 家）";
    }

    if (chosen.length === 0) {
      tableContainer.innerHTML =
        '<div class="empty-state"><h3>尚未选择对比对象</h3><p>请在上方点击任意 2–4 个品牌按钮，即可立即生成详细参数对比表。</p></div>';
      return;
    }

    if (chosen.length === 1) {
      tableContainer.innerHTML =
        '<div class="empty-state"><h3>已选择 1 家：' +
        esc(chosen[0].name) +
        '</h3><p>请再至少添加 1 家候选品牌（最多支持 4 家），以展开横向参数比较。</p></div>';
      return;
    }

    var rows = [
      {
        label: "核验状态",
        fn: function (a) {
          return '<span class="badge badge-warn">' + esc(a.testStatusLabel) + "</span>";
        }
      },
      {
        label: "线路类型",
        fn: function (a) {
          return esc(a.lineType);
        }
      },
      {
        label: "起步/参考价格",
        fn: function (a) {
          return esc(a.priceNote);
        }
      },
      {
        label: "套餐与流量",
        fn: function (a) {
          return esc(a.trafficSummary);
        }
      },
      {
        label: "每 GB 成本核算",
        fn: function (a) {
          return esc(formatPerGB(a));
        }
      },
      {
        label: "节点地区",
        fn: function (a) {
          return esc((a.regions || []).join("、"));
        }
      },
      {
        label: "支持协议",
        fn: function (a) {
          return esc((a.protocols || []).join(" / "));
        }
      },
      {
        label: "设备限制",
        fn: function (a) {
          return esc(a.deviceLimit || "尚未核实");
        }
      },
      {
        label: "AI 工具支持",
        fn: function (a) {
          return esc((a.aiSupport || ["尚未核实"]).join("；"));
        }
      },
      {
        label: "流媒体解锁",
        fn: function (a) {
          return esc((a.streamingSupport || ["尚未核实"]).join("；"));
        }
      },
      {
        label: "主要优点",
        fn: function (a) {
          return (
            "<ul>" +
            (a.advantages || [])
              .map(function (v) {
                return "<li>" + esc(v) + "</li>";
              })
              .join("") +
            "</ul>"
          );
        }
      },
      {
        label: "注意点 / 缺点",
        fn: function (a) {
          return (
            "<ul>" +
            (a.disadvantages || [])
              .map(function (v) {
                return "<li>" + esc(v) + "</li>";
              })
              .join("") +
            "</ul>"
          );
        }
      },
      {
        label: "评测与官网直达",
        fn: function (a) {
          return (
            '<div style="display:flex;flex-wrap:wrap;gap:6px;">' +
            '<a class="btn btn-secondary" href="' +
            resolvePath("review/" + a.slug + "/index.html") +
            '">阅读评测</a>' +
            (a.affiliateUrl
              ? '<a class="btn btn-primary" href="' +
                esc(a.affiliateUrl) +
                '" target="_blank" rel="noopener noreferrer nofollow">直达官网 ↗</a>'
              : "") +
            "</div>"
          );
        }
      }
    ];

    var headHtml =
      "<tr><th>对比维度</th>" +
      chosen
        .map(function (a) {
          return (
            '<th>' +
            esc(a.name) +
            ' <button type="button" class="modal-close" data-remove="' +
            esc(a.id) +
            '" aria-label="移除 ' +
            esc(a.name) +
            '">移除</button></th>'
          );
        })
        .join("") +
      "</tr>";

    var bodyHtml = rows
      .map(function (row) {
        return (
          "<tr><th>" +
          esc(row.label) +
          "</th>" +
          chosen
            .map(function (a) {
              return "<td>" + row.fn(a) + "</td>";
            })
            .join("") +
          "</tr>"
        );
      })
      .join("");

    tableContainer.innerHTML =
      '<div class="table-wrap"><table><thead>' +
      headHtml +
      "</thead><tbody>" +
      bodyHtml +
      "</tbody></table></div>";

    tableContainer.querySelectorAll("[data-remove]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        toggleSelection(btn.getAttribute("data-remove"));
      });
    });
  }

  function render() {
    renderPicker();
    renderTable();
  }

  presetBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var list = (btn.getAttribute("data-preset") || "").split(",").filter(Boolean);
      if (list.length >= 2) {
        selectedIds = list.slice(0, 4);
        render();
      }
    });
  });

  render();
})();
