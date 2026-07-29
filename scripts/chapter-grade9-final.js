const finalPage = document.body.dataset.page;
const $f = (selector, root = document) => root.querySelector(selector);
const $$f = (selector, root = document) => [...root.querySelectorAll(selector)];

function activateFinalButtons(root, selector, activeButton) {
  $$f(selector, root).forEach((button) => {
    const active = button === activeButton;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });
}

function setupLoadSafetyLab() {
  const lab = $f("#loadSafetyLab");
  if (!lab) return;
  const breaker = 20;
  const appliances = { light: 120, fridge: 200, kettle: 1800, heater: 2200, air: 2600 };
  function update() {
    const selected = $$f("[data-load]:checked", lab);
    const power = selected.reduce((sum, input) => sum + appliances[input.dataset.load], 0);
    const current = power / 220;
    const overload = current > breaker;
    $f("#loadPower", lab).textContent = `${power} W`;
    $f("#loadCurrent", lab).textContent = `${current.toFixed(1)} A`;
    $f("#breakerState", lab).textContent = overload ? "过载，应断开" : "未过载";
    $f("#breakerState", lab).dataset.state = overload ? "danger" : "safe";
    $f("#loadGauge", lab).style.width = `${Math.min(100, current / breaker * 100)}%`;
    $f("#loadFeedback", lab).textContent = overload
      ? `总电流 ${current.toFixed(1)} A 已超过 20 A 额定电流。并联用电器越多，总电流越大。`
      : `I=P/U=${power}÷220≈${current.toFixed(1)} A，仍低于 20 A 额定电流。`;
  }
  $$f("[data-load]", lab).forEach((input) => input.addEventListener("change", update));
  update();
}

function setupHomeWiringLab() {
  const lab = $f("#homeWiringLab");
  if (!lab) return;
  let mode = "correct";
  function update() {
    const correct = mode === "correct";
    $f("#correctWiringGroup", lab).toggleAttribute("hidden", !correct);
    $f("#wrongWiringGroup", lab).toggleAttribute("hidden", correct);
    $f("#homeWiringLabel", lab).textContent = correct ? "开关接在火线上" : "错误：开关接在零线上";
    $f("#homeWiringFeedback", lab).textContent = correct
      ? "开关断开后，灯具与火线分离；三孔插座正面看是左 N、右 L、上 PE，保护接地线连接金属外壳。"
      : "灯虽然熄灭，但灯座仍可能与火线相连，检修时存在触电风险；三孔插座仍应保持左 N、右 L、上 PE。";
    $f("#homeCircuitSvg", lab).dataset.mode = mode;
  }
  $$f("[data-wiring-mode]", lab).forEach((button) => button.addEventListener("click", () => {
    mode = button.dataset.wiringMode;
    activateFinalButtons(lab, "[data-wiring-mode]", button);
    update();
  }));
  update();
}

function setupBranchPlanner() {
  const lab = $f("#branchPlanner");
  if (!lab) return;
  const rows = $$f("[data-branch-row]", lab);
  const allowed = { "1.5": 28, "2.5": 37, "4": 47, "6": 68 };
  function update() {
    let totalPower = 0;
    let unsafeCount = 0;
    rows.forEach((row) => {
      const power = Number(row.dataset.power);
      const current = power / 220;
      const wire = $f("[data-branch-wire]", row);
      const safe = current <= allowed[wire.value];
      totalPower += power;
      unsafeCount += safe ? 0 : 1;
      $f("[data-branch-current]", row).textContent = `${current.toFixed(1)} A`;
      const state = $f("[data-branch-state]", row);
      state.textContent = safe ? "容量满足" : "容量不足";
      state.dataset.state = safe ? "safe" : "danger";
    });
    $f("#branchPower", lab).textContent = `${totalPower} W`;
    $f("#branchCurrent", lab).textContent = `${(totalPower / 220).toFixed(1)} A`;
    $f("#branchResult", lab).textContent = unsafeCount
      ? `有 ${unsafeCount} 条支路需要调整`
      : "各支路容量均满足教材模型";
    $f("#branchResult", lab).dataset.state = unsafeCount ? "danger" : "safe";
    $f("#branchFeedback", lab).textContent = "先分别比较每条支路的工作电流与教材表格中的安全电流，再把支路电流相加得到干路总电流。实际导线和保护装置必须由专业人员按安装条件选择。";
  }
  $$f("[data-branch-wire]", lab).forEach((control) => control.addEventListener("change", update));
  update();
}

function setupMagneticFieldLab() {
  const lab = $f("#magneticFieldLab");
  if (!lab) return;
  const slider = $f("#compassPositionSlider", lab);
  const path = $f("#compassFieldPath", lab);
  const compass = $f("#compassGroup", lab);
  function update() {
    const position = Number(slider.value);
    const length = path.getTotalLength();
    const distance = length * position / 100;
    const point = path.getPointAtLength(distance);
    const before = path.getPointAtLength(Math.max(0, distance - 1));
    const after = path.getPointAtLength(Math.min(length, distance + 1));
    const tangentAngle = Math.atan2(after.y - before.y, after.x - before.x) * 180 / Math.PI;
    compass.setAttribute("transform", `translate(${point.x} ${point.y}) rotate(${tangentAngle + 90})`);
    $f("#compassPositionOutput", lab).textContent = `${position}%`;
    $f("#magneticFeedback", lab).textContent = "小磁针的 N 极始终沿该点磁感线的切线方向；从磁体外部看，方向由 N 极指向 S 极。";
  }
  slider.addEventListener("input", update);
  update();
}

function setupSolenoidLab() {
  const lab = $f("#solenoidLab");
  if (!lab) return;
  let direction = 1;
  const current = $f("#solenoidCurrentSlider", lab);
  const turns = $f("#solenoidTurnsSlider", lab);
  function update() {
    const i = Number(current.value);
    const n = Number(turns.value);
    const strength = i * n;
    $f("#solenoidCurrentOutput", lab).textContent = `${i.toFixed(1)} A`;
    $f("#solenoidTurnsOutput", lab).textContent = `${n} 匝`;
    $f("#solenoidStrength", lab).textContent = strength < 120 ? "较弱" : strength < 260 ? "中等" : "较强";
    $f("#solenoidLeftPole", lab).textContent = direction > 0 ? "S" : "N";
    $f("#solenoidRightPole", lab).textContent = direction > 0 ? "N" : "S";
    $f("#solenoidCurrentLoopArrow", lab).textContent = direction > 0 ? "↻" : "↺";
    $f("#solenoidArrow", lab).textContent = direction > 0 ? "内部 B →" : "← 内部 B";
    $f("#solenoidCurrentHint", lab).textContent = direction > 0
      ? "电流顺时针"
      : "电流逆时针";
    $f("#solenoidStage", lab).setAttribute(
      "aria-label",
      `从左端看电流${direction > 0 ? "顺时针" : "逆时针"}，左端为${direction > 0 ? "S" : "N"}极，右端为${direction > 0 ? "N" : "S"}极，内部磁场向${direction > 0 ? "右" : "左"}`
    );
    $f("#solenoidFeedback", lab).textContent = `${direction > 0 ? "左端电流顺时针，所以左端为 S 极。" : "左端电流逆时针，所以左端为 N 极。"} 电流和线圈匝数共同影响磁性强弱，模型指标 I×N=${strength.toFixed(0)}。`;
  }
  $$f("[data-current-direction]", lab).forEach((button) => button.addEventListener("click", () => {
    direction = Number(button.dataset.currentDirection);
    activateFinalButtons(lab, "[data-current-direction]", button);
    update();
  }));
  [current, turns].forEach((control) => control.addEventListener("input", update));
  update();
}

function setupRelayLab() {
  const lab = $f("#relayLab");
  if (!lab) return;
  const control = $f("#relayControlSlider", lab);
  function update() {
    const current = Number(control.value);
    const closed = current >= .3;
    $f("#relayControlOutput", lab).textContent = `${current.toFixed(2)} A`;
    $f("#relayCircuitSvg", lab).classList.toggle("is-closed", closed);
    $f("#relayContactArm", lab).setAttribute("d", closed ? "M430 102L490 102" : "M430 102L480 82");
    $f("#relayLamp", lab).classList.toggle("is-on", closed);
    $f("#relayState", lab).textContent = closed ? "触点闭合，工作电路接通" : "磁性不足，工作电路断开";
    $f("#relayFeedback", lab).textContent = closed
      ? "低压控制电路使电磁铁吸下衔铁，从而接通另一条工作电路。"
      : "控制电流太小时电磁铁磁性较弱，衔铁不会被吸下。";
  }
  control.addEventListener("input", update);
  update();
}

function setupMotorLab() {
  const lab = $f("#motorLab");
  if (!lab) return;
  let current = 1;
  let field = 1;
  function update() {
    const direction = current * field;
    $f("#motorCurrentLeft", lab).textContent = current > 0 ? "⊙" : "⊗";
    $f("#motorCurrentRight", lab).textContent = current > 0 ? "⊗" : "⊙";
    $f("#motorForceLeft", lab).textContent = direction > 0 ? "↑" : "↓";
    $f("#motorForceRight", lab).textContent = direction > 0 ? "↓" : "↑";
    $f("#motorFieldAxis", lab).textContent = field > 0 ? "B →" : "← B";
    $f("#motorRotationArrow", lab).textContent = direction > 0 ? "↻" : "↺";
    $f("#motorCurrentLeft", lab).setAttribute("aria-label", current > 0 ? "左侧电流垂直纸面向外" : "左侧电流垂直纸面向里");
    $f("#motorCurrentRight", lab).setAttribute("aria-label", current > 0 ? "右侧电流垂直纸面向里" : "右侧电流垂直纸面向外");
    $f("#motorForceLeft", lab).setAttribute("aria-label", direction > 0 ? "左侧受力向上" : "左侧受力向下");
    $f("#motorForceRight", lab).setAttribute("aria-label", direction > 0 ? "右侧受力向下" : "右侧受力向上");
    $f("#motorCoil", lab).setAttribute(
      "aria-label",
      `磁场${field > 0 ? "从左到右" : "从右到左"}，左侧导线电流${current > 0 ? "向外" : "向里"}且受力${direction > 0 ? "向上" : "向下"}，右侧导线电流${current > 0 ? "向里" : "向外"}且受力${direction > 0 ? "向下" : "向上"}，线圈${direction > 0 ? "顺时针" : "逆时针"}转动`
    );
    $f("#motorDirection", lab).textContent = direction > 0 ? "顺时针转动" : "逆时针转动";
    $f("#motorFeedback", lab).textContent = "反转电流时，电流符号和受力方向都改变；只反转磁场时，电流符号不变，但受力方向改变；两者同时反转，受力和转动方向不变。";
  }
  $$f("[data-motor-current]", lab).forEach((button) => button.addEventListener("click", () => {
    current = Number(button.dataset.motorCurrent);
    activateFinalButtons(lab, "[data-motor-current]", button);
    update();
  }));
  $$f("[data-motor-field]", lab).forEach((button) => button.addEventListener("click", () => {
    field = Number(button.dataset.motorField);
    activateFinalButtons(lab, "[data-motor-field]", button);
    update();
  }));
  update();
}

function setupMotorBuildLab() {
  const lab = $f("#motorBuildLab");
  if (!lab) return;
  const checks = $$f("[data-motor-part]", lab);
  function update() {
    const ready = checks.every((input) => input.checked);
    $f("#buildCoil", lab).classList.toggle("is-spinning", ready);
    $f("#motorBuildState", lab).textContent = ready ? "线圈可持续转动" : "继续完成结构检查";
    $f("#motorBuildFeedback", lab).textContent = ready
      ? "一端全刮保证导电，另一端只刮同侧半周，使电流每半周通断一次，线圈依靠惯性越过平衡位置。"
      : "磁场、导电支架、线圈平衡和正确刮除绝缘漆缺一不可；课堂实验只使用低压电源。";
  }
  checks.forEach((input) => input.addEventListener("change", update));
  update();
}

function setupInductionLab() {
  const lab = $f("#inductionLab");
  if (!lab) return;
  let field = 1;
  const speed = $f("#inductionSpeedSlider", lab);
  function update() {
    const velocity = Number(speed.value);
    const value = velocity * field;
    const fieldDirection = field > 0 ? "垂直纸面向里" : "垂直纸面向外";
    const motionDirection = velocity === 0 ? "静止" : velocity > 0 ? "向右" : "向左";
    $f("#inductionSpeedOutput", lab).textContent = velocity === 0
      ? "静止"
      : `${velocity > 0 ? "向右" : "向左"} ${Math.abs(velocity)} 档`;
    $$f("#inductionFieldPlane i", lab).forEach((symbol) => {
      symbol.textContent = field > 0 ? "⊗" : "⊙";
    });
    $f("#inductionStage", lab).style.setProperty("--conductor-shift", `${velocity * 14}px`);
    $f("#inductionMotionIndicator", lab).textContent = velocity === 0
      ? "静止"
      : `${velocity > 0 ? "→" : "←"} v`;
    $f("#galvanometerNeedle", lab).style.transform = `rotate(${value * 8}deg)`;
    $f("#inductionValue", lab).textContent = value === 0 ? "0" : `${value > 0 ? "+" : "−"}${Math.abs(value)}`;
    $f("#inductionStage", lab).setAttribute(
      "aria-label",
      `磁场${fieldDirection}，竖直导体 AB ${motionDirection}，电流计示数${value === 0 ? "为零" : value > 0 ? "向正方向偏转" : "向负方向偏转"}`
    );
    $f("#inductionFeedback", lab).textContent = velocity === 0
      ? `导体静止，没有切割${fieldDirection}的磁感线，闭合电路中没有感应电流。`
      : `竖直导体向${velocity > 0 ? "右" : "左"}运动，切割${fieldDirection}的磁感线；运动方向或磁场方向反向，感应电流方向随之反向。`;
  }
  $$f("[data-induction-field]", lab).forEach((button) => button.addEventListener("click", () => {
    field = Number(button.dataset.inductionField);
    activateFinalButtons(lab, "[data-induction-field]", button);
    update();
  }));
  speed.addEventListener("input", update);
  update();
}

function setupWaveLab() {
  const lab = $f("#waveLab");
  if (!lab) return;
  const frequency = $f("#frequencySlider", lab);
  function formatWavelength(value) {
    if (value >= 1) return `${value.toFixed(value < 10 ? 2 : 0)} m`;
    if (value >= 1e-3) return `${(value * 1e3).toFixed(2)} mm`;
    if (value >= 1e-6) return `${(value * 1e6).toFixed(2)} μm`;
    if (value >= 1e-9) return `${(value * 1e9).toFixed(2)} nm`;
    return `${(value * 1e12).toFixed(2)} pm`;
  }
  function update() {
    const exponent = Number(frequency.value);
    const f = 10 ** exponent;
    const wavelength = 3e8 / f;
    const position = (exponent - 4) / 16 * 100;
    $f("#frequencyOutput", lab).textContent = `${f.toExponential(1)} Hz`;
    $f("#frequencyOutputCard", lab).textContent = `${f.toExponential(1)} Hz`;
    $f("#wavelengthOutput", lab).textContent = formatWavelength(wavelength);
    $f("#spectrumMarker", lab).style.left = `${position}%`;
    $f("#waveFeedback", lab).textContent = `真空中 c=λf≈3.0×10⁸ m/s。频率升高时，波长相应变短。`;
  }
  frequency.addEventListener("input", update);
  update();
}

function setupCommunicationLab() {
  const lab = $f("#communicationLab");
  if (!lab) return;
  const channels = { 88: "校园广播", 96: "音乐节目", 104: "新闻节目" };
  const tuner = $f("#tuningSlider", lab);
  function update() {
    const value = Number(tuner.value);
    const nearest = Object.keys(channels).map(Number).sort((a, b) => Math.abs(value - a) - Math.abs(value - b))[0];
    const locked = Math.abs(value - nearest) <= .4;
    $f("#tuningOutput", lab).textContent = `${value.toFixed(1)} MHz`;
    $f("#signalState", lab).textContent = locked ? `已选中：${channels[nearest]}` : "未调谐：噪声较强";
    $f("#signalWave", lab).dataset.locked = String(locked);
    $f("#communicationFeedback", lab).textContent = locked
      ? "接收天线收到许多信号，调谐电路选出目标频率，再经解调和放大还原声音。"
      : "频率没有对准目标电台时，接收机不能清晰选出所需信号。";
  }
  tuner.addEventListener("input", update);
  update();
}

function setupLinkLab() {
  const lab = $f("#linkLab");
  if (!lab) return;
  let mode = "satellite";
  function update() {
    $f("#satelliteLink", lab).hidden = mode !== "satellite";
    $f("#fiberLink", lab).toggleAttribute("hidden", mode !== "fiber");
    $f("#linkMetric", lab).textContent = mode === "satellite" ? "覆盖广 · 需中继" : "容量大 · 损耗低";
    $f("#linkFeedback", lab).textContent = mode === "satellite"
      ? "微波近似沿直线传播，远距离通信可利用通信卫星转发。"
      : "光在纤芯与包层界面多次全反射，沿光纤传送调制后的信息。";
  }
  $$f("[data-link-mode]", lab).forEach((button) => button.addEventListener("click", () => {
    mode = button.dataset.linkMode;
    activateFinalButtons(lab, "[data-link-mode]", button);
    update();
  }));
  update();
}

function setupEnergyMixLab() {
  const lab = $f("#energyMixLab");
  if (!lab) return;
  const data = {
    coal: ["煤", "一次能源 · 不可再生", "不可再生", "便于储运和调度", "燃烧排放压力较大", "资源与污染"],
    gas: ["天然气", "一次能源 · 不可再生", "不可再生", "便于调节供能", "燃烧仍会排放温室气体", "资源与排放"],
    solar: ["太阳能", "一次能源 · 可再生", "可再生", "受昼夜和天气影响", "运行阶段排放较低", "间歇性与储能"],
    electricity: ["电能", "二次能源", "取决于一次能源", "便于输送和使用", "取决于发电结构", "追溯上游来源"],
  };
  function update(key) {
    const item = data[key];
    $f("#energyName", lab).textContent = item[0];
    $f("#energyClass", lab).textContent = item[1];
    $f("#renewabilityMetric", lab).textContent = item[2];
    $f("#stabilityMetric", lab).textContent = item[3];
    $f("#impactMetric", lab).textContent = item[4];
    $f("#judgementMetric", lab).textContent = item[5];
    $f("#energyMixFeedback", lab).textContent = key === "electricity"
      ? "电能本身是二次能源，环境影响取决于发电所使用的一次能源和转化效率。"
      : "评价能源不能只看是否可再生，还要综合资源、环境、稳定性和转换效率。";
  }
  $$f("[data-energy-source]", lab).forEach((button) => button.addEventListener("click", () => {
    activateFinalButtons(lab, "[data-energy-source]", button);
    update(button.dataset.energySource);
  }));
  update("coal");
}

function setupNewEnergyLab() {
  const lab = $f("#newEnergyLab");
  if (!lab) return;
  const data = {
    fission: ["核裂变", "重核分裂释放能量；核电站利用可控链式反应发电。", "已规模利用", "安全与核废料管理"],
    fusion: ["核聚变", "轻核在极高温等条件下结合并释放能量。", "仍在研究", "不能写成已商业普及"],
    solar: ["太阳能", "集热器可获得内能，光伏电池可把太阳能直接转化为电能。", "可再生", "受昼夜和天气影响"],
    wind: ["风能", "风轮带动发电机，将风的机械能转化为电能。", "可再生", "出力随风况变化"],
    ocean: ["海洋能", "潮汐、波浪等携带机械能，可在适宜地点带动发电机。", "可再生", "受地点与海况限制"],
  };
  function update(key) {
    const item = data[key];
    $f("#newEnergyTitle", lab).textContent = item[0];
    $f("#newEnergyDescription", lab).textContent = item[1];
    $f("#newEnergyStatus", lab).textContent = item[2];
    $f("#newEnergyLimit", lab).textContent = item[3];
    $f("#newEnergyStage", lab).dataset.mode = key;
  }
  $$f("[data-new-energy]", lab).forEach((button) => button.addEventListener("click", () => {
    activateFinalButtons(lab, "[data-new-energy]", button);
    update(button.dataset.newEnergy);
  }));
  update("fission");
}

function setupSavingPlanLab() {
  const lab = $f("#savingPlanLab");
  if (!lab) return;
  const rows = $$f("[data-plan-row]", lab);
  const days = $f("#planDaysSlider", lab);
  function update() {
    let baseline = 0;
    let improved = 0;
    rows.forEach((row) => {
      const power = Number(row.dataset.power);
      const before = $f("[data-plan-before]", row);
      const after = $f("[data-plan-after]", row);
      baseline += power * Number(before.value);
      improved += power * Number(after.value);
      $f("[data-plan-before-output]", row).textContent = `${before.value} h`;
      $f("[data-plan-after-output]", row).textContent = `${after.value} h`;
    });
    const saved = baseline - improved;
    const annual = saved * Number(days.value);
    const isSaving = saved >= 0;
    $f("#planDaysOutput", lab).textContent = `${days.value} 天`;
    $f("#planBaseline", lab).textContent = `${baseline.toFixed(2)} kW·h`;
    $f("#planImproved", lab).textContent = `${improved.toFixed(2)} kW·h`;
    $f("#planSaving", lab).textContent = `${saved.toFixed(2)} kW·h`;
    $f("#planYearSaving", lab).textContent = `${Math.round(annual)} kW·h`;
    $f("#savingPlanFeedback", lab).textContent = isSaving
      ? "估算值来自你设置的改进前、计划使用时间和执行天数。实施后还要用真实电表数据验证，并记录天气、人数等条件。"
      : "当前计划比基线用电更多。节能方案应先找出增加的项目，再评估是否有合理的生活需求。";
  }
  $$f("input", lab).forEach((control) => control.addEventListener("input", update));
  update();
}

function setupFinalLiveRegions() {
  $$f(".g9-sim .feedback, .g9-sim .state-result").forEach((element) => {
    element.setAttribute("aria-live", "polite");
    element.setAttribute("aria-atomic", "true");
  });
}

const finalReviewLink = (href) => ({ href, label: "回看本章互动" });

const finalQuizConfigs = {
  "home-electricity": {
    quizId: "chapter19",
    levels: createChapterLayers({ basic: ["h1", "h2", "h9"], application: ["h3", "h6", "h10"], inquiry: ["h4", "h7", "h11"], challenge: ["h5", "h8", "h12"] }),
    answers: { h1: "a", h2: "a", h3: ["10", "10a"], h4: "a", h5: ["power", "time", "branch"], h6: "a", h7: "a", h8: "a", h9: "a", h10: ["15", "15.0", "15a"], h11: "a", h12: "a" },
    questionTypes: { h3: "text", h5: "multi", h10: "text" },
    answerDetails: {
      h10: "总功率 P=2200 W+1100 W=3300 W，I=P/U=3300 W÷220 V=15 A。",
      h11: "先断电并隔离负载，再检查线路、逐个接入，能缩小故障范围并减少危险。",
      h12: "总功率为 3800 W，I=P/U≈17.3 A，超过 16 A，不应同时使用。",
    },
    hints: { h1: "开关要切断带电导线。", h2: "保护接地用于金属外壳。", h3: "I=P/U。", h4: "并联负载使干路电流增加。", h5: "设计要知道总负荷和分支。", h6: "试电笔中有大电阻限流。", h7: "先保证自身安全并切断电源。", h8: "先算 I=P/U，再与 20 A 比较。", h9: "漏电保护关注火线和零线电流是否平衡。", h10: "先求两个用电器的总功率。", h11: "定位故障要先隔离负载并保证安全。", h12: "先算总功率对应的干路电流，再与 16 A 比较。" },
    reviewLinks: {
      h1: finalReviewLink("#household-circuit"), h2: finalReviewLink("#household-circuit"),
      h3: finalReviewLink("#safety"), h4: finalReviewLink("#safety"),
      h5: finalReviewLink("#circuit-design"), h6: finalReviewLink("#household-circuit"),
      h7: finalReviewLink("#safety"), h8: finalReviewLink("#safety"),
      h9: finalReviewLink("#safety"), h10: finalReviewLink("#circuit-design"),
      h11: finalReviewLink("#safety"), h12: finalReviewLink("#circuit-design"),
    },
  },
  electromagnetism: {
    quizId: "chapter20",
    levels: createChapterLayers({ basic: ["m1", "m2", "m9"], application: ["m3", "m5", "m10"], inquiry: ["m6", "m7", "m11"], challenge: ["m4", "m8", "m12"] }),
    answers: { m1: "a", m2: "a", m3: "a", m4: "a", m5: ["current", "turns"], m6: "a", m7: "a", m8: "a", m9: "a", m10: "a", m11: ["magnet", "conductor", "direction"], m12: "a" },
    questionTypes: { m5: "multi", m11: "multi" },
    answerDetails: {
      m10: "通电导线受力方向与电流方向、磁场方向都有关；只反转电流，受力和运动方向反转。",
      m11: "研究速度的影响时只改变运动速度，磁场、导体和运动方向等条件应相同。",
      m12: "继电器用较小的控制电流改变电磁铁磁性，再由触点控制另一工作电路。",
    },
    hints: { m1: "磁体外部磁感线方向。", m2: "奥斯特实验证明电流周围有磁场。", m3: "极性由电流方向决定。", m4: "受力方向同时由电流和磁场决定。", m5: "电磁铁磁性与电流和匝数有关。", m6: "继电器有控制与工作两条电路。", m7: "感应电流需要闭合电路和切割磁感线。", m8: "发电机把输入的机械能转化为电能。", m9: "磁场方向就是小磁针 N 极静止时所指方向。", m10: "只改变电流方向，受力方向随之反转。", m11: "控制变量法中只改变运动速度。", m12: "区分继电器的控制电路与工作电路。" },
    reviewLinks: {
      m1: finalReviewLink("#magnetism"), m2: finalReviewLink("#current-magnetism"),
      m3: finalReviewLink("#current-magnetism"), m4: finalReviewLink("#motor"),
      m5: finalReviewLink("#electromagnet"), m6: finalReviewLink("#electromagnet"),
      m7: finalReviewLink("#induction"), m8: finalReviewLink("#induction"),
      m9: finalReviewLink("#magnetism"), m10: finalReviewLink("#motor"),
      m11: finalReviewLink("#induction"), m12: finalReviewLink("#electromagnet"),
    },
  },
  "em-waves": {
    quizId: "chapter21",
    levels: createChapterLayers({ basic: ["w1", "w3", "w9"], application: ["w2", "w4", "w10"], inquiry: ["w5", "w6", "w11"], challenge: ["w7", "w8", "w12"] }),
    answers: { w1: "a", w2: ["3", "3m"], w3: "a", w4: "a", w5: ["antenna", "tune", "demodulate"], w6: "a", w7: "a", w8: "a", w9: "a", w10: ["2", "2.0", "2m"], w11: ["station", "place", "device"], w12: [".24", "0.24", "0.240", "0.24s"] },
    questionTypes: { w2: "text", w5: "multi", w10: "text", w11: "multi", w12: "text" },
    answerDetails: {
      w10: "λ=c/f=3.0×10⁸ m/s÷1.5×10⁸ Hz=2.0 m。",
      w11: "研究天线方向时只改变天线方向，电台、地点和接收设备应保持相同。",
      w12: "7.2×10⁴ km=7.2×10⁷ m，t=s/v=7.2×10⁷÷3.0×10⁸=0.24 s。",
    },
    hints: { w1: "电磁波不需要介质。", w2: "λ=c/f。", w3: "调制把信息加载到高频信号。", w4: "手机既发射也接收。", w5: "接收过程需天线、调谐、解调。", w6: "微波近似直线传播。", w7: "光纤利用全反射。", w8: "分别用 λ=c/f 计算两列波。", w9: "真空中各种电磁波速度相同。", w10: "使用 λ=c/f。", w11: "控制变量法中只改变天线方向。", w12: "先把千米换算为米，再用 t=s/v。" },
    reviewLinks: {
      w1: finalReviewLink("#wave-ocean"), w2: finalReviewLink("#wave-ocean"),
      w3: finalReviewLink("#broadcast-mobile"), w4: finalReviewLink("#broadcast-mobile"),
      w5: finalReviewLink("#broadcast-mobile"), w6: finalReviewLink("#satellite-fiber"),
      w7: finalReviewLink("#satellite-fiber"), w8: finalReviewLink("#wave-ocean"),
      w9: finalReviewLink("#wave-ocean"), w10: finalReviewLink("#wave-ocean"),
      w11: finalReviewLink("#broadcast-mobile"), w12: finalReviewLink("#satellite-fiber"),
    },
  },
  "sustainable-energy": {
    quizId: "chapter22",
    levels: createChapterLayers({ basic: ["s1", "s2", "s9"], application: ["s3", "s4", "s10"], inquiry: ["s5", "s6", "s11"], challenge: ["s7", "s8", "s12"] }),
    answers: { s1: "a", s2: "a", s3: "a", s4: "a", s5: ["meter", "time", "power"], s6: "a", s7: ["fission", "control"], s8: "a", s9: "a", s10: "a", s11: ["days", "people", "weather"], s12: "a" },
    questionTypes: { s5: "multi", s7: "multi", s11: "multi" },
    answerDetails: {
      s10: "光伏电池把太阳辐射能直接转化为电能，不需要先把水加热。",
      s11: "比较前后用电量时，需要让统计周期和使用需求尽量可比，并记录天气等重要影响因素。",
      s12: "风、光可以互补，但都具有波动性；储能或可调节电源有助于维持稳定供电。",
    },
    hints: { s1: "电能通常由其他一次能源转化而来。", s2: "煤在短时间内不能再生。", s3: "太阳能和风能具有间歇性。", s4: "当前核电站利用裂变。", s5: "建议必须有基线数据。", s6: "先处理能耗大的项目。", s7: "反应堆利用可控裂变链式反应。", s8: "评价方案还要核查技术成熟度和实施条件。", s9: "天然气直接来自自然界，短期内不能再生。", s10: "注意光伏与太阳能集热的区别。", s11: "前后比较要让统计条件尽量一致。", s12: "稳定供电需要考虑风、光出力的波动。" },
    reviewLinks: {
      s1: finalReviewLink("#energy-status"), s2: finalReviewLink("#energy-status"),
      s3: finalReviewLink("#new-energy"), s4: finalReviewLink("#new-energy"),
      s5: finalReviewLink("#saving-plan"), s6: finalReviewLink("#saving-plan"),
      s7: finalReviewLink("#new-energy"), s8: finalReviewLink("#new-energy"),
      s9: finalReviewLink("#energy-status"), s10: finalReviewLink("#new-energy"),
      s11: finalReviewLink("#saving-plan"), s12: finalReviewLink("#new-energy"),
    },
  },
};

const finalQuizConfig = finalQuizConfigs[finalPage];
if (finalQuizConfig) {
  setupLayeredQuiz({
    formSelector: "#grade9FinalQuiz",
    summarySelector: "#layeredQuizSummary",
    ...finalQuizConfig,
  });
}

setupLoadSafetyLab();
setupHomeWiringLab();
setupBranchPlanner();
setupMagneticFieldLab();
setupSolenoidLab();
setupRelayLab();
setupMotorLab();
setupMotorBuildLab();
setupInductionLab();
setupWaveLab();
setupCommunicationLab();
setupLinkLab();
setupEnergyMixLab();
setupNewEnergyLab();
setupSavingPlanLab();
setupFinalLiveRegions();
