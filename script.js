// Chart integrity lab: illustrative data only
(function () {
  var data = [
    { n: "Paid search", v: 4.1 },
    { n: "Social", v: 3.8 },
    { n: "Bancassurance", v: 4.0 },
    { n: "Brokers", v: 4.4 }
  ];
  var TOP = 4.6, Y0 = 22, PLOT = 170, NS = "http://www.w3.org/2000/svg";
  var svg = document.getElementById("chart");
  var slider = document.getElementById("axis");
  var out = document.getElementById("axis-out");
  var verdict = document.getElementById("verdict");
  if (!svg || !slider) return;

  function el(tag, attrs, text) {
    var e = document.createElementNS(NS, tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (text) e.textContent = text;
    return e;
  }

  var bars = [], labels = [];
  svg.appendChild(el("line", { x1: 10, x2: 410, y1: Y0 + PLOT, y2: Y0 + PLOT, stroke: "#10233a", "stroke-width": 2 }));
  data.forEach(function (d, i) {
    var x = 24 + i * 98;
    var r = el("rect", { x: x, width: 72, rx: 3, fill: "#0e7c86" });
    var t = el("text", { x: x + 36, "text-anchor": "middle", class: "val" }, d.v.toFixed(1) + "%");
    svg.appendChild(r);
    svg.appendChild(t);
    svg.appendChild(el("text", { x: x + 36, y: Y0 + PLOT + 20, "text-anchor": "middle" }, d.n));
    bars.push(r);
    labels.push(t);
  });

  function draw() {
    var m = parseFloat(slider.value);
    out.textContent = m.toFixed(1) + "%";
    data.forEach(function (d, i) {
      var h = Math.max(((d.v - m) / (TOP - m)) * PLOT, 2);
      bars[i].setAttribute("height", h);
      bars[i].setAttribute("y", Y0 + PLOT - h);
      labels[i].setAttribute("y", Y0 + PLOT - h - 6);
    });
    var ratio = (4.4 - m) / (3.8 - m);
    var gap = ((4.4 / 3.8 - 1) * 100).toFixed(0);
    if (m === 0) {
      verdict.className = "verdict";
      verdict.textContent = "Honest baseline. Brokers lead Social by 0.6 points, about " + gap + "% higher. That is a modest gap.";
    } else {
      verdict.className = ratio > 1.3 ? "verdict warn" : "verdict";
      verdict.textContent = "Brokers' bar now looks " + ratio.toFixed(1) + " times taller than Social's, but the real gap is still 0.6 points (about " + gap + "%). Bars should start at zero.";
    }
  }
  slider.addEventListener("input", draw);
  draw();
})();

// Case study filter
(function () {
  var buttons = document.querySelectorAll(".filters button");
  var items = document.querySelectorAll(".work");
  buttons.forEach(function (b) {
    b.addEventListener("click", function () {
      var f = b.getAttribute("data-f");
      buttons.forEach(function (x) { x.classList.toggle("on", x === b); });
      items.forEach(function (w) {
        w.hidden = f !== "all" && w.getAttribute("data-tags").split(" ").indexOf(f) === -1;
      });
    });
  });
})();

// Copy email
(function () {
  var btn = document.getElementById("copy");
  if (!btn) return;
  btn.addEventListener("click", function () {
    var email = btn.getAttribute("data-email");
    var done = function () {
      btn.textContent = "Copied. Talk soon.";
      setTimeout(function () { btn.textContent = "Copy my email"; }, 2200);
    };
    if (navigator.clipboard) {
      navigator.clipboard.writeText(email).then(done, function () { window.location.href = "mailto:" + email; });
    } else {
      window.location.href = "mailto:" + email;
    }
  });
})();
