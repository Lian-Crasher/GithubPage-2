const temperatureSlider = document.querySelector("#temperatureSlider");
const temperatureOutput = document.querySelector("#temperatureOutput");
const temperatureFeedback = document.querySelector("#temperatureFeedback");
const thermoMercury = document.querySelector("#thermoMercury");
const stateButtons = document.querySelectorAll("[data-state]");
const stateResult = document.querySelector("#stateResult");
const stateTransitionRows = document.querySelectorAll(".phase-transition[data-from]");
const graphButtons = document.querySelectorAll("[data-graph]");
const graphCanvas = document.querySelector("#graphCanvas");
const graphFeedback = document.querySelector("#graphFeedback");
const boilingOrderList = document.querySelector("#boilingOrderList");
const checkBoilingOrderButton = document.querySelector("#checkBoilingOrder");
const boilingOrderFeedback = document.querySelector("#boilingOrderFeedback");
const temperatureViewButtons = document.querySelectorAll("[data-temperature-view]");
const temperatureViewFeedback = document.querySelector("#temperatureViewFeedback");
const waterCycleButtons = document.querySelectorAll("[data-water-cycle]");
const waterCycleResult = document.querySelector("#waterCycleResult");
const boilingOrderAnswer = ["lamp", "thermometer", "heat", "record", "conclusion"];

function setWaterCycleScenario(scenario) {
  const messages = {
    evaporation: "液态水变成水蒸气是汽化，需要吸热。水蒸气是看不见的气体。",
    cloud: "水蒸气遇冷变成小水滴是液化，会放热。云中的小水滴不是水蒸气。",
    ice: "水蒸气直接变成小冰晶是凝华，会放热；如果先变成水滴再结冰，则还经历了液化和凝固。",
  };

  waterCycleButtons.forEach((button) => {
    setButtonPressedState(button, button.dataset.waterCycle === scenario);
  });
  waterCycleResult.textContent = messages[scenario];
}

function updateTemperature() {
  const temperature = Number(temperatureSlider.value);
  temperatureOutput.textContent = `${temperature} °C`;
  thermoMercury.style.height = `${Math.max(6, temperature)}%`;
  if (temperature >= 90) {
    temperatureFeedback.textContent = "接近沸腾时要特别注意安全；读数仍要等示数稳定。";
  } else if (temperature <= 10) {
    temperatureFeedback.textContent = "低温读数同样要看清分度值，玻璃泡要完全接触被测液体。";
  } else {
    temperatureFeedback.textContent = "等示数稳定后再读数，视线与温度计内液柱上表面相平。";
  }
}

function chooseTemperatureView(button) {
  temperatureViewButtons.forEach((viewButton) => {
    setButtonPressedState(viewButton, viewButton === button);
  });

  if (button.dataset.temperatureView === "level") {
    temperatureViewFeedback.textContent = "判断正确：视线与液柱上表面相平，能减少读数偏差。";
  } else {
    temperatureViewFeedback.textContent = "再调整视线：从上方或下方斜看都会产生偏差，读数时要和液柱上表面相平。";
  }
}

function setState(state) {
  const messages = {
    solid: "固态出发：固态变液态是熔化，吸热；固态直接变气态是升华，也吸热，例如樟脑片变小。",
    liquid: "液态出发：液态变固态是凝固，放热；液态变气态是汽化，吸热，包括蒸发和沸腾。",
    gas: "气态出发：气态变液态是液化，放热；气态直接变固态是凝华，也放热，霜和雾凇常与它有关。",
  };
  stateButtons.forEach((button) => {
    setButtonPressedState(button, button.dataset.state === state);
  });
  stateTransitionRows.forEach((row) => {
    row.classList.toggle("is-highlighted", row.dataset.from === state);
  });
  stateResult.textContent = messages[state];
}

function drawGraph(type = "crystal") {
  const { ctx, width, height } = prepareHiDPICanvas(graphCanvas);
  const plot = {
    left: 62,
    right: width - 30,
    top: 28,
    bottom: height - 52,
  };
  const dataSets = {
    crystal: {
      color: "#0b7c72",
      points: [[0, 28], [2, 42], [4, 48], [7, 48], [9, 60], [10, 68]],
      text: "晶体熔化时有水平平台：继续吸热，但温度暂时保持不变。",
      minY: 20,
      maxY: 80,
    },
    wax: {
      color: "#ef6f61",
      points: [[0, 25], [2, 33], [4, 42], [6, 51], [8, 61], [10, 72]],
      text: "非晶体熔化没有固定熔点，吸热过程中温度持续升高。",
      minY: 20,
      maxY: 80,
    },
    boil: {
      color: "#1aa6b7",
      points: [[0, 90], [1, 94], [2, 97], [3, 100], [6, 100], [10, 100]],
      text: "水沸腾后温度保持在沸点附近，但仍要持续吸热才能维持沸腾。",
      minY: 88,
      maxY: 104,
    },
  };
  const current = dataSets[type];

  graphButtons.forEach((button) => {
    setButtonPressedState(button, button.dataset.graph === type);
  });

  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = "#f7fcff";
  ctx.fillRect(0, 0, width, height);
  ctx.strokeStyle = "#d7e8ef";
  ctx.lineWidth = 1;
  for (let i = 0; i <= 5; i += 1) {
    const x = plot.left + (plot.right - plot.left) * i / 5;
    const y = plot.bottom - (plot.bottom - plot.top) * i / 5;
    ctx.beginPath();
    ctx.moveTo(x, plot.top);
    ctx.lineTo(x, plot.bottom);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(plot.left, y);
    ctx.lineTo(plot.right, y);
    ctx.stroke();
  }

  ctx.strokeStyle = "#526b7d";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(plot.left, plot.top);
  ctx.lineTo(plot.left, plot.bottom);
  ctx.lineTo(plot.right, plot.bottom);
  ctx.stroke();

  ctx.fillStyle = "#5f6f82";
  ctx.font = "700 16px -apple-system, BlinkMacSystemFont, sans-serif";
  ctx.fillText("温度", 16, 36);
  ctx.fillText("时间", plot.right - 36, height - 16);

  const toX = (time) => plot.left + (plot.right - plot.left) * time / 10;
  const toY = (temp) => plot.bottom - (plot.bottom - plot.top) * (temp - current.minY) / (current.maxY - current.minY);

  ctx.strokeStyle = current.color;
  ctx.lineWidth = 5;
  ctx.beginPath();
  current.points.forEach(([time, temp], index) => {
    const x = toX(time);
    const y = toY(temp);
    if (index === 0) {
      ctx.moveTo(x, y);
    } else {
      ctx.lineTo(x, y);
    }
  });
  ctx.stroke();

  ctx.fillStyle = current.color;
  current.points.forEach(([time, temp]) => {
    ctx.beginPath();
    ctx.arc(toX(time), toY(temp), 6, 0, Math.PI * 2);
    ctx.fill();
  });

  graphFeedback.textContent = current.text;
}

function updateBoilingOrderControls() {
  if (!boilingOrderList) return;

  const items = Array.from(boilingOrderList.children);
  items.forEach((item, index) => {
    item.querySelector(".order-index").textContent = index + 1;
    item.querySelector('[data-move="up"]').disabled = index === 0;
    item.querySelector('[data-move="down"]').disabled = index === items.length - 1;
  });
}

function moveBoilingStep(item, direction) {
  if (!boilingOrderList || !item) return;

  if (direction === "up" && item.previousElementSibling) {
    boilingOrderList.insertBefore(item, item.previousElementSibling);
  }

  if (direction === "down" && item.nextElementSibling) {
    boilingOrderList.insertBefore(item.nextElementSibling, item);
  }

  updateBoilingOrderControls();
  boilingOrderFeedback.textContent = "顺序已调整。检查前先想一想：哪些器材位置必须先确定？";
}

function checkBoilingOrder() {
  const current = Array.from(boilingOrderList.children).map((item) => item.dataset.step);
  const wrongIndexes = current
    .map((step, index) => step === boilingOrderAnswer[index] ? null : index + 1)
    .filter(Boolean);

  if (!wrongIndexes.length) {
    boilingOrderFeedback.textContent = "排序正确：先按酒精灯外焰确定装置，再放温度计，加热记录，最后根据温度平台和气泡现象下结论。";
    return;
  }

  boilingOrderFeedback.textContent = `还要调整第 ${wrongIndexes.join("、")} 步。关键是先搭好装置，再加热观察，最后分析数据和现象。`;
}

setupLayeredQuiz({
  formSelector: "#statesQuiz",
  resultSelector: "#statesQuizResult",
  quizId: "chapter3",
  levels: createChapterLayers({
    basic: ["p1", "p3", "p6"],
    application: ["p5", "p8", "p9"],
    inquiry: ["p2", "p4", "p7"],
    challenge: ["p10", "p11"],
  }),
  answers: {
    p1: "a",
    p2: "b",
    p3: "a",
    p4: "a",
    p5: "a",
    p6: "a",
    p7: ["lamp", "beaker", "thermometer"],
    p8: "a",
    p9: { dew: "liquefaction", clothes: "sublimation", iron: "solidification" },
    p10: ["melting-point", "absorbing"],
    p11: ["dew", "frost", "dry-ice"],
  },
  questionTypes: {
    p7: "order",
    p9: "match",
    p10: "multi",
    p11: "multi",
  },
  answerDetails: {
    p7: "实验逻辑：酒精灯高度不易调，先定热源，再让烧杯处在外焰加热位置，最后让温度计玻璃泡浸入水中且不碰底和壁。",
    p9: "先判断物质变化前后的状态：气变液是液化，固体直接变气是升华，液变固是凝固。",
    p10: "晶体熔化时继续吸热，但温度保持在熔点；平台对应的 60 ℃ 是熔点。",
    p11: "熔化、汽化、升华吸热；凝固、液化、凝华放热。",
  },
  hints: {
    p1: "第 1 题回看“温度”：温度表示物体的冷热程度。",
    p2: "第 2 题回看“温度计的使用”：读数时视线要与温度计内液柱上表面相平。",
    p3: "第 3 题回看“熔化和凝固”：固态冰变液态水是熔化。",
    p4: "第 4 题回看“水的沸腾”：沸腾后继续吸热，温度保持在沸点附近。",
    p5: "第 5 题回看“蒸发”：蒸发是汽化的一种形式，汽化吸热。",
    p6: "第 6 题回看“升华和凝华”：霜通常是水蒸气凝华形成。",
    p7: "第 7 题回看“水的沸腾实验”：先定酒精灯，再按外焰高度安装陶土网和烧杯，最后悬挂温度计。",
    p8: "第 8 题回看“热胀冷缩”：同长同升温时，线膨胀系数越大，伸长量越大。",
    p9: "判断物态变化时，先写出变化前后的物态。",
    p10: "温度不变不等于停止吸热，晶体熔化阶段会出现吸热平台。",
    p11: "从更聚集的状态变得更自由通常吸热，反向变化通常放热。",
  },
  reviewLinks: {
    p1: { href: "#temperature", label: "回看温度概念" },
    p2: { href: "#temperature-reading-practice", label: "练习温度计读数" },
    p3: { href: "#state-change", label: "回看物态变化" },
    p4: { href: "#boiling-exam", label: "回看水的沸腾" },
    p5: { href: "#state-change", label: "回看汽化吸热" },
    p6: { href: "#state-change", label: "回看升华和凝华" },
    p7: { href: "#boiling-exam", label: "回看沸腾实验" },
    p8: { href: "#thermal-expansion", label: "回看热胀冷缩" },
    p9: { href: "#state-change", label: "回看六种物态变化" },
    p10: { href: "#state-change", label: "回看熔化图像" },
    p11: { href: "#state-change", label: "回看吸热与放热" },
  },
  badges: (score) => score >= 7 ? "第三章掌握很稳" : score >= 5 ? "第三章基本过关" : "建议回看物态变化地图",
  successMessage: "很好。你已经能把温度、状态变化、吸热放热和生活现象联系起来。",
});

setupQuiz({
  formSelector: "#halfQuiz",
  resultSelector: "#halfQuizResult",
  quizId: "half",
  diagnosticLevels: [
    { id: "basic", title: "基础", description: "参照物、图像、声学与温度概念需要巩固", questionKeys: ["h1", "h3", "h4", "h5", "h7", "h9"], passScore: 5 },
    { id: "application", title: "应用", description: "速度、回声计算和晶体图像需要巩固", questionKeys: ["h2", "h6", "h8"], passScore: 2 },
  ],
  answers: {
    h1: "a",
    h2: ["5", "5m/s", "5米每秒"],
    h3: "a",
    h4: "a",
    h5: "a",
    h6: ["68", "68m", "68米"],
    h7: "a",
    h8: "a",
    h9: "a",
  },
  questionTypes: { h2: "text", h6: "text" },
  answerDetails: {
    h2: "平均速度 v = s/t = 60 m ÷ 12 s = 5 m/s。",
    h6: "0.40 s 是声音往返山崖的总时间，单程距离 s = vt/2 = 340 m/s × 0.40 s ÷ 2 = 68 m。",
    h8: "晶体熔化时继续吸热，但温度保持在熔点；60 ℃ 的平台对应熔化过程。",
  },
  hints: {
    h1: "第 1 题先选参照物：同学相对公交车的位置没有变化。",
    h2: "第 2 题用平均速度公式 v = s/t。",
    h3: "第 3 题中路程没有继续增加，说明物体处于静止状态。",
    h4: "第 4 题中空气越少，声音越弱，说明声音传播需要介质。",
    h5: "第 5 题中振动越快，频率越高，音调越高。",
    h6: "第 6 题的 0.40 s 是声波往返时间，计算单程距离时要除以 2。",
    h7: "第 7 题读数基准是温度计内液柱的上表面。",
    h8: "第 8 题温度不变不等于停止吸热；晶体熔化时会出现平台。",
    h9: "第 9 题气态水蒸气变成液态小水滴，属于液化。",
  },
  reviewLinks: {
      h1: { href: "chapter1-motion.html#motion", label: "回看参照物" },
    h2: { href: "chapter1-motion.html#speed", label: "回看平均速度" },
    h3: { href: "chapter1-motion.html#motion-graph", label: "回看 s-t 图像" },
    h4: { href: "chapter2-sound.html#sound-origin", label: "回看声音传播" },
    h5: { href: "chapter2-sound.html#sound-origin", label: "回看音调与频率" },
      h6: { href: "chapter2-sound.html#sound-range", label: "回看回声测距" },
    h7: { href: "#temperature", label: "回看温度计读数" },
    h8: { href: "#graph-lab", label: "回看晶体熔化图像" },
    h9: { href: "#state-change", label: "回看液化" },
  },
  badges: (score) => score >= 8 ? "前三章预习很稳" : score >= 6 ? "前三章基本过关" : "建议按错题回看",
  successMessage: "很好。你已经能把运动测量、声音传播和物态变化的核心规律联系起来。",
});

temperatureSlider.addEventListener("input", updateTemperature);
temperatureViewButtons.forEach((button) => {
  button.addEventListener("click", () => chooseTemperatureView(button));
});
stateButtons.forEach((button) => {
  button.addEventListener("click", () => setState(button.dataset.state));
});
graphButtons.forEach((button) => {
  button.addEventListener("click", () => drawGraph(button.dataset.graph));
});
waterCycleButtons.forEach((button) => {
  button.addEventListener("click", () => setWaterCycleScenario(button.dataset.waterCycle));
});
boilingOrderList?.addEventListener("click", (event) => {
  const button = event.target.closest("[data-move]");
  if (!button) return;
  moveBoilingStep(button.closest("li"), button.dataset.move);
});
checkBoilingOrderButton?.addEventListener("click", checkBoilingOrder);

updateTemperature();
setState("solid");
drawGraph();
updateBoilingOrderControls();
setWaterCycleScenario("evaporation");
