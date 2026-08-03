const g9Page = document.body.dataset.page;
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const numberText = (value, digits = 2) => Number(value).toFixed(digits);

function activateButtons(root, selector, activeButton) {
  $$(selector, root).forEach((button) => {
    const active = button === activeButton;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });
}

function setupEnergyFlowLab() {
  const lab = $("#energyFlowLab");
  if (!lab) return;
  const cases = {
    flashlight: ["化学能", "手电筒", "光能 + 内能", "电池的化学能转化为光能和内能；散失的内能并没有消失。"],
    kettle: ["电能", "电热水壶", "水的内能 + 环境内能", "水吸收的能量是有效输出；壶体和环境吸收的能量属于散失部分。"],
    motor: ["电能", "电动机", "机械能 + 内能", "电动机把电能主要转化为机械能，同时线圈也会发热。"],
  };
  let mode = "flashlight";
  const slider = $("#energyUsefulSlider", lab);
  function update() {
    const useful = Number(slider.value);
    const info = cases[mode];
    $("#energyInputName", lab).textContent = info[0];
    $("#energyDeviceName", lab).textContent = info[1];
    $("#energyOutputName", lab).textContent = info[2];
    $("#energyUsefulOutput", lab).textContent = `${useful}%`;
    $("#energyUsefulText", lab).textContent = `有效 ${useful} J`;
    $("#energyLossText", lab).textContent = `散失 ${100 - useful} J`;
    $("#energyInputBar", lab).style.height = "100%";
    $("#energyUsefulBar", lab).style.height = `${useful}%`;
    $("#energyLossBar", lab).style.height = `${100 - useful}%`;
    $("#energyFlowFeedback", lab).textContent = info[3];
  }
  $$("[data-energy-case]", lab).forEach((button) => button.addEventListener("click", () => {
    mode = button.dataset.energyCase;
    activateButtons(lab, "[data-energy-case]", button);
    update();
  }));
  slider.addEventListener("input", update);
  update();
}

function setupEngineLab() {
  const lab = $("#engineLab");
  if (!lab) return;
  const strokes = [
    { name: "吸气冲程", valve: "进气门开", energy: "混合物进入", pistonY: 188, gasY: 80, gasHeight: 106, crankAngle: 180, color: "#bfe9ef", intake: true, feedback: "活塞向下，进气门打开，汽油和空气的混合物进入气缸。" },
    { name: "压缩冲程", valve: "两气门关闭", energy: "机械能→内能", pistonY: 98, gasY: 80, gasHeight: 16, crankAngle: 360, color: "#ffd879", feedback: "活塞向上压缩混合物，机械能转化为混合物的内能。" },
    { name: "做功冲程", valve: "两气门关闭", energy: "内能→机械能", pistonY: 188, gasY: 80, gasHeight: 106, crankAngle: 540, color: "#ef816b", spark: true, feedback: "火花塞点火，燃气推动活塞向下，对外做功。" },
    { name: "排气冲程", valve: "排气门开", energy: "废气排出", pistonY: 98, gasY: 80, gasHeight: 16, crankAngle: 720, color: "#cbd8df", exhaust: true, feedback: "活塞向上，排气门打开，废气排出气缸。" },
  ];
  let index = 0;
  function update() {
    const item = strokes[index];
    const radians = (item.crankAngle - 90) * Math.PI / 180;
    const crankX = 470 + Math.cos(radians) * 34;
    const crankY = 190 + Math.sin(radians) * 34;
    $("#strokeLabel", lab).textContent = item.name;
    $("#valveState", lab).textContent = item.valve;
    $("#strokeEnergy", lab).textContent = item.energy;
    $("#enginePiston", lab).setAttribute("y", item.pistonY);
    $("#engineGas", lab).setAttribute("y", item.gasY);
    $("#engineGas", lab).setAttribute("height", item.gasHeight);
    $("#engineGas", lab).style.fill = item.color;
    $("#engineCrankPin", lab).setAttribute("cx", crankX.toFixed(1));
    $("#engineCrankPin", lab).setAttribute("cy", crankY.toFixed(1));
    $("#engineCrankArm", lab).setAttribute("x2", crankX.toFixed(1));
    $("#engineCrankArm", lab).setAttribute("y2", crankY.toFixed(1));
    $("#engineRod", lab).setAttribute("y1", item.pistonY + 22);
    $("#engineRod", lab).setAttribute("x2", crankX.toFixed(1));
    $("#engineRod", lab).setAttribute("y2", crankY.toFixed(1));
    $("#intakeValve", lab).classList.toggle("is-open", Boolean(item.intake));
    $("#exhaustValve", lab).classList.toggle("is-open", Boolean(item.exhaust));
    $("#intakeFlow", lab).toggleAttribute("hidden", !item.intake);
    $("#exhaustFlow", lab).toggleAttribute("hidden", !item.exhaust);
    $("#sparkFlash", lab).toggleAttribute("hidden", !item.spark);
    $("#cycleAngleLabel", lab).textContent = `本循环曲轴转角 ${item.crankAngle}°`;
    $("#engineFeedback", lab).textContent = item.feedback;
  }
  $$("[data-stroke]", lab).forEach((button) => button.addEventListener("click", () => {
    index = Number(button.dataset.stroke);
    activateButtons(lab, "[data-stroke]", button);
    update();
  }));
  update();
}

function setupEfficiencyLab() {
  const lab = $("#efficiencyLab");
  if (!lab) return;
  const mass = $("#fuelMassSlider", lab);
  const efficiency = $("#efficiencySlider", lab);
  function update() {
    const m = Number(mass.value);
    const eta = Number(efficiency.value) / 100;
    const heat = m * 46;
    const work = heat * eta;
    $("#fuelMassOutput", lab).textContent = `${m.toFixed(2)} kg`;
    $("#efficiencyOutput", lab).textContent = `${Math.round(eta * 100)}%`;
    $("#fuelHeatOutput", lab).textContent = `${heat.toFixed(2)} MJ`;
    $("#usefulWorkOutput", lab).textContent = `${work.toFixed(2)} MJ`;
    $("#lostEnergyOutput", lab).textContent = `${(heat - work).toFixed(2)} MJ`;
  }
  mass.addEventListener("input", update);
  efficiency.addEventListener("input", update);
  update();
}

function setupEngineModelLab() {
  const lab = $("#engineModelLab");
  if (!lab) return;
  const slider = $("#steamPowerSlider", lab);
  function update() {
    const power = Number(slider.value);
    const level = power === 0 ? "无" : power < 40 ? "较小" : power < 80 ? "中等" : "较大";
    const speed = power === 0 ? "停止" : power < 40 ? "较慢" : power < 80 ? "中等" : "较快";
    $("#steamPowerOutput", lab).textContent = `${power}%`;
    $("#steamFlowOutput", lab).textContent = level;
    $("#turbineSpeedOutput", lab).textContent = speed;
    $("#steamJets", lab).style.opacity = String(power / 100);
    $("#turbineRotor", lab).style.setProperty("--turbine-duration", `${Math.max(.45, 3.2 - power * .026).toFixed(2)}s`);
    $("#turbineRotor", lab).classList.toggle("is-running", power > 0);
    $("#modelFeedback", lab).textContent = power === 0
      ? "没有持续加热时，不能持续产生蒸汽，叶轮停止。"
      : "加热增强，单位时间产生的蒸汽增多，喷流推动叶轮转得更快；能量由内能转化为机械能。";
  }
  slider.addEventListener("input", update);
  update();
}

function setupVoltmeterLab() {
  const lab = $("#voltmeterLab");
  if (!lab) return;
  let range = 3;
  const slider = $("#voltmeterDivisionSlider", lab);
  const ticks = $("#voltmeterTicks", lab);
  if (!ticks.childElementCount) {
    for (let division = 0; division <= 30; division += 1) {
      const angle = (-55 + division / 30 * 110) * Math.PI / 180;
      const outerRadius = 145;
      const innerRadius = division % 5 === 0 ? 126 : 136;
      const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
      line.setAttribute("x1", (280 + Math.sin(angle) * innerRadius).toFixed(1));
      line.setAttribute("y1", (224 - Math.cos(angle) * innerRadius).toFixed(1));
      line.setAttribute("x2", (280 + Math.sin(angle) * outerRadius).toFixed(1));
      line.setAttribute("y2", (224 - Math.cos(angle) * outerRadius).toFixed(1));
      line.classList.add("meter-tick");
      if (division % 5 === 0) line.classList.add("is-major");
      ticks.append(line);
    }
  }
  function update() {
    const division = Number(slider.value);
    const scale = range / 30;
    const reading = division * scale;
    const angle = (-55 + division / 30 * 110) * Math.PI / 180;
    $("#voltmeterNeedle", lab).setAttribute("x2", (280 + Math.sin(angle) * 104).toFixed(1));
    $("#voltmeterNeedle", lab).setAttribute("y2", (224 - Math.cos(angle) * 104).toFixed(1));
    $("#activeTerminal3", lab).classList.toggle("is-active", range === 3);
    $("#activeTerminal15", lab).classList.toggle("is-active", range === 15);
    $("#voltmeterDivisionOutput", lab).textContent = `${division} 格`;
    $("#voltmeterScaleOutput", lab).textContent = `${scale.toFixed(1)} V`;
    $("#voltmeterReadingOutput", lab).textContent = `${reading.toFixed(1)} V`;
    $("#voltmeterFeedback", lab).textContent = `量程 ${range} V ÷ 30 格 = 每小格 ${scale.toFixed(1)} V，再乘 ${division} 格。`;
  }
  $$("[data-voltage-range]", lab).forEach((button) => button.addEventListener("click", () => {
    range = Number(button.dataset.voltageRange);
    activateButtons(lab, "[data-voltage-range]", button);
    update();
  }));
  slider.addEventListener("input", update);
  update();
}

function setupVoltageLawLab() {
  const lab = $("#voltageLawLab");
  if (!lab) return;
  let mode = "series";
  const source = $("#sourceVoltageSlider", lab);
  const split = $("#voltageSplitSlider", lab);
  function update() {
    const total = Number(source.value);
    const ratio = Number(split.value) / 100;
    const u1 = mode === "series" ? total * ratio : total;
    const u2 = mode === "series" ? total - u1 : total;
    $("#sourceVoltageOutput", lab).textContent = `${total.toFixed(1)} V`;
    $("#voltageSplitOutput", lab).textContent = `${Math.round(ratio * 100)}%`;
    $("#sourceVoltageNode", lab).textContent = `${total.toFixed(1)} V`;
    $("#voltageSeriesGroup", lab).toggleAttribute("hidden", mode !== "series");
    $("#voltageParallelGroup", lab).toggleAttribute("hidden", mode !== "parallel");
    $("#seriesVoltage1", lab).textContent = `U₁=${u1.toFixed(1)} V`;
    $("#seriesVoltage2", lab).textContent = `U₂=${u2.toFixed(1)} V`;
    $("#parallelVoltage1", lab).textContent = `U₁=${u1.toFixed(1)} V`;
    $("#parallelVoltage2", lab).textContent = `U₂=${u2.toFixed(1)} V`;
    $("#voltageLawEquation", lab).textContent = mode === "series"
      ? `${total.toFixed(1)} V = ${u1.toFixed(1)} V + ${u2.toFixed(1)} V`
      : `${total.toFixed(1)} V = ${u1.toFixed(1)} V = ${u2.toFixed(1)} V`;
    $("#voltageLawLabel", lab).textContent = mode === "series" ? "串联：U=U₁+U₂" : "并联：U=U₁=U₂";
    split.disabled = mode === "parallel";
    $("#voltageLawFeedback", lab).textContent = mode === "series"
      ? `${u1.toFixed(1)} V + ${u2.toFixed(1)} V = ${total.toFixed(1)} V。`
      : `两个支路跨接在同一对节点之间，所以两端电压都为 ${total.toFixed(1)} V。`;
  }
  $$("[data-voltage-mode]", lab).forEach((button) => button.addEventListener("click", () => {
    mode = button.dataset.voltageMode;
    activateButtons(lab, "[data-voltage-mode]", button);
    update();
  }));
  source.addEventListener("input", update);
  split.addEventListener("input", update);
  update();
}

function setupResistanceLab() {
  const lab = $("#resistanceLab");
  if (!lab) return;
  const materials = {
    nichrome: ["镍铬合金", 1.1e-6, "#798a98"],
    constantan: ["康铜", 4.9e-7, "#b78a58"],
    copper: ["铜", 1.7e-8, "#cc6f3e"],
  };
  const material = $("#materialSelect", lab);
  const length = $("#wireLengthSlider", lab);
  const area = $("#wireAreaSlider", lab);
  function update() {
    const [name, rho, color] = materials[material.value];
    const l = Number(length.value);
    const a = Number(area.value);
    const resistance = rho * l / (a * 1e-6);
    $("#conductorLabel", lab).textContent = `${name}导线`;
    $("#wireLengthOutput", lab).textContent = `${l.toFixed(1)} m`;
    $("#wireAreaOutput", lab).textContent = `${a.toFixed(2)} mm²`;
    $("#resistanceOutput", lab).textContent = `${resistance.toFixed(resistance < .1 ? 3 : 2)} Ω`;
    $("#conductorWire", lab).style.setProperty("--wire-length", `${32 + l / 2 * 55}%`);
    $("#conductorWire", lab).style.setProperty("--wire-thickness", `${6 + a * 24}px`);
    $("#conductorWire", lab).style.setProperty("--wire-color", color);
    $("#resistanceFeedback", lab).textContent = `本模型用 R=ρL/A 估算：长度增大使电阻增大，横截面积增大使电阻减小。`;
  }
  [material, length, area].forEach((control) => control.addEventListener("input", update));
  update();
}

function setupRheostatLab() {
  const lab = $("#rheostatLab");
  if (!lab) return;
  let mode = "ap";
  const slider = $("#rheostatPositionSlider", lab);
  function update() {
    const position = Number(slider.value);
    const resistance = mode === "ap" ? position / 5 : mode === "bp" ? (100 - position) / 5 : 20;
    const sliderX = 90 + position / 100 * 440;
    $("#rheostatSliderSvg", lab).setAttribute("transform", `translate(${(sliderX - 310).toFixed(1)} 0)`);
    const segment = $("#rheostatActiveSegment", lab);
    segment.setAttribute("x1", mode === "bp" ? sliderX.toFixed(1) : "90");
    segment.setAttribute("x2", mode === "ap" ? sliderX.toFixed(1) : "530");
    $("#rheostatSegmentLabel", lab).textContent = mode === "ab" ? "接入整段 A—B" : `接入 ${mode === "ap" ? "A—P" : "P—B"} 段`;
    $("#rheostatPositionOutput", lab).textContent = `${position}%`;
    $("#rheostatResistanceOutput", lab).textContent = `${resistance.toFixed(1)} Ω`;
    $("#rheostatModeLabel", lab).textContent = mode === "ap" ? "A 与 P 接入" : mode === "bp" ? "B 与 P 接入" : "A 与 B 接入";
    $("#rheostatFeedback", lab).textContent = mode === "ab"
      ? "A、B 接入的是整段电阻丝，滑片没有参与接线，因此不能调节。"
      : `当前接入的是${mode === "ap" ? "A 到 P" : "P 到 B"}之间的电阻丝。`;
  }
  $$("[data-rheostat-mode]", lab).forEach((button) => button.addEventListener("click", () => {
    mode = button.dataset.rheostatMode;
    activateButtons(lab, "[data-rheostat-mode]", button);
    update();
  }));
  slider.addEventListener("input", update);
  update();
}

function setupDimmerLab() {
  const lab = $("#dimmerLab");
  if (!lab) return;
  const slider = $("#dimmerSlider", lab);
  function update() {
    const resistance = Number(slider.value);
    const brightness = .16 + (100 - resistance) / 100 * .78;
    const wiperX = 300 + resistance / 100 * 160;
    $("#dimmerOutput", lab).textContent = `${resistance}%`;
    $("#dimmerSliderArrow", lab).setAttribute("d", `M${wiperX.toFixed(1)} 45V78`);
    $("#dimmerSliderLead", lab).setAttribute("d", `M${wiperX.toFixed(1)} 45H520V230`);
    $("#dimmerActiveSegment", lab).setAttribute("x2", wiperX.toFixed(1));
    $("#dimmerSliderContact", lab).setAttribute("cx", wiperX.toFixed(1));
    $("#dimmerWiperLabel", lab).setAttribute("x", wiperX.toFixed(1));
    $("#dimmerBulb", lab).style.setProperty("--lamp-brightness", brightness.toFixed(2));
    $("#dimmerResistanceTrend", lab).textContent = resistance > 65 ? "较大" : resistance > 30 ? "中等" : "较小";
    $("#dimmerBrightnessTrend", lab).textContent = brightness > .7 ? "较亮" : brightness > .4 ? "中等" : "较暗";
  }
  slider.addEventListener("input", update);
  update();
}

function setupCurrentRelationLab() {
  const lab = $("#currentRelationLab");
  if (!lab) return;
  const resistance = $("#relationResistanceSlider", lab);
  const voltage = $("#relationVoltageSlider", lab);
  function update() {
    const r = Number(resistance.value);
    const u = Number(voltage.value);
    const current = u / r;
    const endCurrent = 6 / r;
    const endY = 280 - endCurrent / 1.2 * 200;
    const pointX = 70 + u / 6 * 400;
    const pointY = 280 - current / 1.2 * 200;
    $("#iuPlot", lab).setAttribute("d", `M70 280L470 ${endY.toFixed(1)}`);
    $("#iuPoint", lab).setAttribute("cx", pointX.toFixed(1));
    $("#iuPoint", lab).setAttribute("cy", pointY.toFixed(1));
    $("#relationResistanceOutput", lab).textContent = `${r} Ω`;
    $("#relationVoltageOutput", lab).textContent = `${u.toFixed(1)} V`;
    $("#relationCurrentOutput", lab).textContent = `${current.toFixed(2)} A`;
    $("#relationFeedback", lab).textContent = `保持 R=${r} Ω 不变，U 增大时 I 按相同比例增大；图线经过原点。`;
  }
  resistance.addEventListener("input", update);
  voltage.addEventListener("input", update);
  update();
}

function setupOhmCalculator() {
  const lab = $("#ohmCalculator");
  if (!lab) return;
  const voltage = $("#ohmVoltageSlider", lab);
  const resistance = $("#ohmResistanceSlider", lab);
  function update() {
    const u = Number(voltage.value);
    const r = Number(resistance.value);
    const i = u / r;
    $("#ohmVoltageOutput", lab).textContent = `${u.toFixed(1)} V`;
    $("#ohmResistanceOutput", lab).textContent = `${r} Ω`;
    $("#ohmVoltageCard", lab).textContent = `${u.toFixed(1)} V`;
    $("#ohmResistanceCard", lab).textContent = `${r} Ω`;
    $("#ohmCurrentCard", lab).textContent = `${i.toFixed(2)} A`;
    $("#ohmFeedback", lab).textContent = `I=U/R=${u.toFixed(1)} V÷${r} Ω=${i.toFixed(2)} A。`;
  }
  voltage.addEventListener("input", update);
  resistance.addEventListener("input", update);
  update();
}

function setupResistanceMeasureLab() {
  const lab = $("#resistanceMeasureLab");
  if (!lab) return;
  const slider = $("#measureVoltageSlider", lab);
  const records = [];
  function currentValues() {
    const voltage = Number(slider.value);
    const current = Math.round(voltage / 12.4 * 100) / 100;
    return [voltage, current, voltage / current];
  }
  function update() {
    const [voltage, current, resistance] = currentValues();
    const wiperRatio = (6 - voltage) / (6 - 1.2);
    const wiperX = 335 + wiperRatio * 115;
    const wiperLeadX = Math.min(500, wiperX + 30);
    $("#measureVoltageOutput", lab).textContent = `${voltage.toFixed(1)} V`;
    $("#measureCurrentOutput", lab).textContent = `${current.toFixed(2)} A`;
    $("#measureResistanceOutput", lab).textContent = `${resistance.toFixed(2)} Ω`;
    $("#measureAmmeterSvg", lab).textContent = `${current.toFixed(2)} A`;
    $("#measureVoltmeterSvg", lab).textContent = `${voltage.toFixed(1)} V`;
    $("#measureRheostatActiveSegment", lab).setAttribute("x2", wiperX.toFixed(1));
    $("#measureRheostatWiper", lab).setAttribute("d", `M530 205H${wiperLeadX.toFixed(1)}L${wiperX.toFixed(1)} 250`);
    $("#measureRheostatContact", lab).setAttribute("cx", wiperX.toFixed(1));
    $("#measureRheostatWiperLabel", lab).setAttribute("x", wiperLeadX.toFixed(1));
    $("#measureCircuitSvg", lab).setAttribute("aria-label", `伏安法电路：滑动变阻器接入 A 端和滑片 P；当前滑片位于电阻丝约 ${Math.round(wiperRatio * 100)}% 处`);
  }
  $("#recordMeasurementButton", lab).addEventListener("click", () => {
    const values = currentValues();
    if (records.some((record) => record[0] === values[0])) {
      $("#measurementFeedback", lab).textContent = "这组电压已经记录，请改变电压后再记录。";
      return;
    }
    if (records.length === 3) records.shift();
    records.push(values);
    $("#measurementRows", lab).innerHTML = records.map((record, index) => `<tr><td>${index + 1}</td><td>${record[0].toFixed(1)}</td><td>${record[1].toFixed(2)}</td><td>${record[2].toFixed(2)}</td></tr>`).join("");
    const average = records.reduce((sum, record) => sum + record[2], 0) / records.length;
    $("#measurementFeedback", lab).textContent = records.length < 3 ? `已记录 ${records.length} 组，再改变电压继续。` : `三次结果有轻微差异，平均值约为 ${average.toFixed(2)} Ω。`;
  });
  slider.addEventListener("input", update);
  update();
}

function setupEquivalentResistanceLab() {
  const lab = $("#equivalentResistanceLab");
  if (!lab) return;
  let mode = "series";
  const r1Control = $("#equivalentR1Slider", lab);
  const r2Control = $("#equivalentR2Slider", lab);
  function update() {
    const r1 = Number(r1Control.value);
    const r2 = Number(r2Control.value);
    const equivalent = mode === "series" ? r1 + r2 : r1 * r2 / (r1 + r2);
    $("#equivalentR1Output", lab).textContent = `${r1} Ω`;
    $("#equivalentR2Output", lab).textContent = `${r2} Ω`;
    $("#seriesR1Label", lab).textContent = `${r1} Ω`;
    $("#seriesR2Label", lab).textContent = `${r2} Ω`;
    $("#parallelR1Label", lab).textContent = `${r1} Ω`;
    $("#parallelR2Label", lab).textContent = `${r2} Ω`;
    $("#parallelI1Label", lab).textContent = `I₁=${(6 / r1).toFixed(2)} A`;
    $("#parallelI2Label", lab).textContent = `I₂=${(6 / r2).toFixed(2)} A`;
    $("#equivalentSeriesGroup", lab).toggleAttribute("hidden", mode !== "series");
    $("#equivalentParallelGroup", lab).toggleAttribute("hidden", mode !== "parallel");
    $("#equivalentSvgResult", lab).textContent = `R等效=${equivalent.toFixed(2)} Ω，I总=${(6 / equivalent).toFixed(2)} A`;
    $("#equivalentResistanceOutput", lab).textContent = `${equivalent.toFixed(2)} Ω`;
    $("#equivalentCurrentOutput", lab).textContent = `${(6 / equivalent).toFixed(2)} A`;
    $("#equivalentModeLabel", lab).textContent = mode === "series" ? "串联电路" : "并联电路";
    $("#equivalentFeedback", lab).textContent = mode === "series"
      ? "串联增加电流经过的总长度，所以等效电阻大于任一分电阻。"
      : "并联增加电流通道，所以等效电阻小于任一支路电阻。";
  }
  $$("[data-equivalent-mode]", lab).forEach((button) => button.addEventListener("click", () => {
    mode = button.dataset.equivalentMode;
    activateButtons(lab, "[data-equivalent-mode]", button);
    update();
  }));
  r1Control.addEventListener("input", update);
  r2Control.addEventListener("input", update);
  update();
}

function setupEnergyMeterLab() {
  const lab = $("#energyMeterLab");
  if (!lab) return;
  const use = $("#energyUseSlider", lab);
  const tariff = $("#tariffSlider", lab);
  function update() {
    const energy = Number(use.value);
    const price = Number(tariff.value);
    $("#meterEndCard", lab).textContent = (1256.4 + energy).toFixed(1);
    $("#meterUsedCard", lab).textContent = energy.toFixed(1);
    $("#energyUseOutput", lab).textContent = `${energy} kW·h`;
    $("#tariffOutput", lab).textContent = `${price.toFixed(2)} 元/(kW·h)`;
    $("#energyJouleOutput", lab).textContent = `${(energy * 3.6).toFixed(0)} MJ`;
    $("#electricityCostOutput", lab).textContent = `${(energy * price).toFixed(2)} 元`;
  }
  use.addEventListener("input", update);
  tariff.addEventListener("input", update);
  update();
}

function setupPowerLab() {
  const lab = $("#powerLab");
  if (!lab) return;
  const current = $("#powerCurrentSlider", lab);
  const time = $("#powerTimeSlider", lab);
  function update() {
    const i = Number(current.value);
    const hours = Number(time.value);
    const power = 220 * i;
    $("#powerCurrentOutput", lab).textContent = `${i.toFixed(1)} A`;
    $("#powerTimeOutput", lab).textContent = `${hours.toFixed(1)} h`;
    $("#powerCurrentCard", lab).textContent = `${i.toFixed(1)} A`;
    $("#powerResultCard", lab).textContent = `${power.toFixed(0)} W`;
    $("#powerEnergyOutput", lab).textContent = `${(power / 1000 * hours).toFixed(2)} kW·h`;
    $("#powerFeedback", lab).textContent = `P=UI=${power.toFixed(0)} W；W=Pt=${(power / 1000 * hours).toFixed(2)} kW·h。`;
  }
  current.addEventListener("input", update);
  time.addEventListener("input", update);
  update();
}

function setupSavingLab() {
  const lab = $("#savingLab");
  if (!lab) return;
  const savings = {
    air: [1.2, "减少空调使用 1 h，每天约节约 1.20 kW·h，是三种方案中影响最大的一项。"],
    light: [.3, "照明时间不变、总功率减半，每天约节约 0.30 kW·h。"],
    standby: [.36, "关闭 20 W 的长期待机负载 18 h，每天约节约 0.36 kW·h。"],
  };
  $$("[data-saving-mode]", lab).forEach((button) => button.addEventListener("click", () => {
    activateButtons(lab, "[data-saving-mode]", button);
    const result = savings[button.dataset.savingMode];
    $("#savingOutput", lab).textContent = `${result[0].toFixed(2)} kW·h`;
    $("#savingFeedback", lab).textContent = result[1];
  }));
  const initial = savings.air;
  $("#savingOutput", lab).textContent = `${initial[0].toFixed(2)} kW·h`;
  $("#savingFeedback", lab).textContent = initial[1];
}

function setupJouleLab() {
  const lab = $("#jouleLab");
  if (!lab) return;
  const current = $("#jouleCurrentSlider", lab);
  const resistance = $("#jouleResistanceSlider", lab);
  const time = $("#jouleTimeSlider", lab);
  function update() {
    const i = Number(current.value);
    const r = Number(resistance.value);
    const seconds = Number(time.value);
    const heat = i * i * r * seconds;
    $("#jouleCurrentOutput", lab).textContent = `${i.toFixed(1)} A`;
    $("#jouleResistanceOutput", lab).textContent = `${r} Ω`;
    $("#jouleTimeOutput", lab).textContent = `${seconds} s`;
    $("#jouleHeatOutput", lab).textContent = `${heat.toFixed(0)} J`;
    $("#heatWire", lab).style.setProperty("--heat-level", Math.min(2.4, .35 + heat / 6000).toFixed(2));
    $("#heatWireDouble", lab).style.setProperty("--heat-level", Math.min(2.8, .55 + heat * 4 / 6000).toFixed(2));
    $("#heatCurrentLabel", lab).textContent = `I=${i.toFixed(1)} A`;
    $("#heatDoubleCurrentLabel", lab).textContent = `2I=${(i * 2).toFixed(1)} A`;
    $("#heatBaseLabel", lab).textContent = `Q=${heat.toFixed(0)} J`;
    $("#heatDoubleLabel", lab).textContent = `4Q=${(heat * 4).toFixed(0)} J`;
    $("#jouleFeedback", lab).textContent = `Q=I²Rt=${i.toFixed(1)}²×${r}×${seconds}=${heat.toFixed(0)} J；电流加倍时热量变为 4 倍。`;
  }
  [current, resistance, time].forEach((control) => control.addEventListener("input", update));
  update();
}

const extendedQuizConfigs = {
  "energy-use": {
    quizId: "chapter14",
    levels: createChapterLayers({ basic: ["e1", "e2", "e9"], application: ["e3", "e4", "e10"], inquiry: ["e5", "e6", "e11"], challenge: ["e7", "e8", "e12"] }),
    answers: { e1: "a", e2: "a", e3: "a", e4: ["9200000", "9.2e6", "9.2×10^6"], e5: ["30", "30%"], e6: "a", e7: ["science", "repeat", "safe"], e8: "a", e9: "a", e10: ["20000000", "2e7", "2.0e7", "2×10^7"], e11: ["mass", "water", "heat"], e12: ["5", "5.0", "5kg"] },
    questionTypes: { e4: "text", e5: "text", e7: "multi", e10: "text", e11: "multi", e12: "text" },
    answerDetails: {
      e10: "W有用=ηQ=25%×8.0×10⁷ J=2.0×10⁷ J。",
      e11: "应知道单位质量燃料完全燃烧放出的热量，因此要记录燃料质量和水的温度变化，并控制被加热水的质量、初温等条件。",
      e12: "燃料需放热 Q=W有用/η=2.3×10⁸ J，m=Q/q=5.0 kg。",
    },
    hints: { e1: "区分能量的形式变化与总量变化。", e2: "热机最后要驱动机械运动。", e3: "燃气直接推动活塞的是哪个冲程？", e4: "Q=mq。", e5: "η=W有用/Q放。", e6: "压缩时气缸密闭，活塞向上。", e7: "模型评价包括科学、重复和安全。", e8: "W有用相同时，η越高所需输入越少。", e9: "热值定义包含单位质量和完全燃烧。", e10: "W有用=ηQ。", e11: "比较时只有燃料种类应不同。", e12: "先由效率求燃料需要释放的热量，再用 m=Q/q。" },
    reviewLinks: {
      ...Object.fromEntries(["e1","e2","e3","e4","e5","e6","e7","e8"].map((key, i) => [key, { href: i < 2 ? "#energy-conservation" : i < 4 ? "#heat-engine" : i < 6 ? "#engine-efficiency" : "#engine-model", label: "回看本章对应互动" }])),
      e9: { href: "#heat-engine", label: "回看燃料热值" }, e10: { href: "#engine-efficiency", label: "回看热机效率" },
      e11: { href: "#engine-model", label: "回看实验评价" }, e12: { href: "#engine-efficiency", label: "回看热值与效率综合计算" },
    },
  },
  "voltage-resistance": {
    quizId: "chapter16",
    levels: createChapterLayers({ basic: ["v1", "v2", "v9"], application: ["v3", "v4", "v10"], inquiry: ["v5", "v6", "v11"], challenge: ["v7", "v8", "v12"] }),
    answers: { v1: "a", v2: ["3.5", "3.5v"], v3: "a", v4: "a", v5: ["material", "length", "temperature"], v6: "a", v7: "a", v8: ["9", "9.0", "9v"], v9: "a", v10: ["6.6", "6.6v"], v11: ["material", "area", "temperature"], v12: "a" },
    questionTypes: { v2: "text", v5: "multi", v8: "text", v10: "text", v11: "multi" },
    answerDetails: {
      v10: "串联电路总电压等于各部分电压之和：U₂=9.0 V-2.4 V=6.6 V。",
      v11: "研究长度的影响时只改变长度，材料、横截面积和温度应相同。",
      v12: "接 A、P 时接入的是 A—P 段；P 向 A 移动，接入电阻变小，电流增大，灯泡变亮。",
    },
    hints: { v1: "电压表测量两端电压。", v2: "U=U1+U2。", v3: "并联支路连接在同一对节点。", v4: "同条件下 R 与 L 成正比。", v5: "只改变横截面积。", v6: "接入的是 A 到 P 的长度。", v7: "先保护电路。", v8: "15 V÷30格=0.5 V/格。", v9: "电压描述电源使电荷定向移动的作用。", v10: "串联电路 U=U₁+U₂。", v11: "控制变量法中只让长度不同。", v12: "灯泡变亮需要电流增大、接入电阻减小。" },
    reviewLinks: {
      ...Object.fromEntries(["v1","v2","v3","v4","v5","v6","v7","v8"].map((key, i) => [key, { href: i < 2 ? "#voltage" : i < 3 ? "#voltage-laws" : i < 5 ? "#resistance" : i < 7 ? "#rheostat" : "#voltage", label: "回看本章对应互动" }])),
      v9: { href: "#voltage", label: "回看电压概念" }, v10: { href: "#voltage-laws", label: "回看串联电压规律" },
      v11: { href: "#resistance", label: "回看影响电阻的因素" }, v12: { href: "#rheostat", label: "回看滑动变阻器接法" },
    },
  },
  "ohms-law": {
    quizId: "chapter17",
    levels: createChapterLayers({ basic: ["o1", "o2", "o6"], application: ["o3", "o4", "o7"], inquiry: ["o5", "o9", "o11"], challenge: ["o8", "o10", "o12"] }),
    answers: { o1: "a", o2: [".3", "0.3", "0.30", "0.3a"], o3: "a", o4: "a", o5: "a", o6: ["30", "30ω", "30Ω"], o7: "a", o8: [".4", "0.4", "0.40", "0.4a"], o9: "a", o10: ["4", "4.0", "4v", "4.0v"], o11: "a", o12: "a" },
    questionTypes: { o2: "text", o6: "text", o8: "text", o10: "text" },
    answerDetails: {
      o5: "电源电压不变不代表定值电阻两端电压会自动不变。更换电阻后，应调节滑动变阻器，使电压表示数恢复到 2.0 V，再记录电流。",
      o8: "断开的 15 Ω 支路原来通过的电流 I=U/R=6 V÷15 Ω=0.40 A，因此干路电流减少 0.40 A。",
      o9: "三组数据的 U/I 均为 10 Ω；在电阻一定时，电流随电压成正比变化。",
      o10: "串联总电阻为 30 Ω，电流 I=6 V÷30 Ω=0.20 A，所以 U₂=IR₂=0.20 A×20 Ω=4.0 V。",
      o11: "由 I=U/R，三次电流分别为 2.0 V÷5 Ω=0.40 A、2.0 V÷10 Ω=0.20 A、2.0 V÷20 Ω=0.10 A。",
      o12: "两支路电流分别为 0.5 A 和 1.0 A，干路电流为 1.5 A，超过 0.6 A，应选择 0—3 A 量程。",
    },
    hints: { o1: "前提是同一导体的状态和电阻不变。", o2: "使用 I=U/R。", o3: "电阻是导体自身的性质。", o4: "电压表测两端电压，电流表测通过电阻的电流。", o5: "控制变量是定值电阻两端的电压，不是电源电压。", o6: "串联电阻相加。", o7: "并联相当于增加电流通道。", o8: "干路电流减少量等于断开支路原来的电流。", o9: "比较三组数据中的 U/I。", o10: "先求串联电流，再求 20 Ω 电阻两端电压。", o11: "对每个电阻分别使用 I=U/R。", o12: "先求干路电流，再与两个量程的上限比较。" },
    reviewLinks: {
      o1: { href: "#current-relation", label: "回看电流与电压关系" },
      o2: { href: "#ohms-law", label: "回看欧姆定律计算" },
      o3: { href: "#ohms-law", label: "回看公式使用边界" },
      o4: { href: "#resistance-measurement", label: "回看伏安法接线" },
      o5: { href: "#current-relation", label: "回看控制变量实验" },
      o6: { href: "#series-parallel-resistance", label: "回看串联等效电阻" },
      o7: { href: "#series-parallel-resistance", label: "回看并联等效电阻" },
      o8: { href: "#series-parallel-resistance", label: "回看并联支路电流" },
      o9: { href: "#current-relation", label: "回看 I-U 图像与数据" },
      o10: { href: "#series-parallel-resistance", label: "回看串联电路计算" },
      o11: { href: "#current-relation", label: "回看电流与电阻关系" },
      o12: { href: "#series-parallel-resistance", label: "回看并联电路计算" },
    },
  },
  "electric-power": {
    quizId: "chapter18",
    levels: createChapterLayers({ basic: ["p1", "p2", "p7"], application: ["p3", "p4", "p6"], inquiry: ["p5", "p9", "p11"], challenge: ["p8", "p10", "p12"] }),
    answers: { p1: "a", p2: ["60", "60.0", "60kwh", "60kw·h"], p3: ["880", "880w"], p4: [".5", "0.5", "0.50", "0.5kwh"], p5: ["meter", "time", "conditions"], p6: "a", p7: "a", p8: ["3000", "3000j"], p9: "a", p10: [".9", "0.9", "0.90", "0.9元"], p11: ["1000", "1000w", "1kw"], p12: ["528000", "5.28e5", "5.28×10^5", "528000j"] },
    questionTypes: { p2: "text", p3: "text", p4: "text", p5: "multi", p8: "text", p10: "text", p11: "text", p12: "text" },
    answerDetails: {
      p5: "要比较真实节电效果，应使用电能表数据和实际使用时间，并尽量保证天气、设定温度、房间等条件接近。",
      p8: "前后两次热量分别为 2²×10×60=2400 J、3²×10×60=5400 J，相差 3000 J。",
      p10: "30 天用电 W=0.010 kW×5 h×30=1.5 kW·h，电费为 1.5×0.60=0.90 元。",
      p11: "消耗电能 W=823.41-823.31=0.10 kW·h，时间 t=6 min=0.10 h，所以 P=W/t=1.0 kW=1000 W。",
      p12: "消耗电能 W=UIt=220×5×600=6.6×10⁵ J，吸热 Q=80%W=5.28×10⁵ J。",
    },
    hints: { p1: "千瓦时是电能单位。", p2: "用月末示数减月初示数。", p3: "正常工作时使用 P=UI。", p4: "先把 1000 W 换成 1 kW。", p5: "比较方案要有真实能耗数据，并控制其他主要条件。", p6: "Q 与 I 的二次方成正比。", p7: "哪种装置主要把电能转化为内能？", p8: "分别用 Q=I²Rt 计算两次热量，再相减。", p9: "额定功率对应额定电压下的正常工作状态。", p10: "先求 30 天用电量，再乘电价。", p11: "用电能表示数差除以工作时间。", p12: "先用 W=UIt 求消耗电能，再乘能量转化效率。" },
    reviewLinks: {
      p1: { href: "#electric-energy", label: "回看电能单位" },
      p2: { href: "#electric-energy", label: "回看电能表读数" },
      p3: { href: "#electric-power", label: "回看电功率计算" },
      p4: { href: "#electric-energy", label: "回看电能计算" },
      p5: { href: "#saving-electricity", label: "回看节电方案" },
      p6: { href: "#joule-law", label: "回看焦耳定律" },
      p7: { href: "#joule-law", label: "回看电热利用" },
      p8: { href: "#joule-law", label: "回看电热影响因素" },
      p9: { href: "#electric-power", label: "回看额定功率" },
      p10: { href: "#saving-electricity", label: "回看用电方案计算" },
      p11: { href: "#electric-energy", label: "回看电能表读数" },
      p12: { href: "#joule-law", label: "回看电热综合计算" },
    },
  },
};

const quizConfig = extendedQuizConfigs[g9Page];
if (quizConfig) setupLayeredQuiz({ formSelector: "#grade9ExtendedQuiz", summarySelector: "#layeredQuizSummary", ...quizConfig });

setupEnergyFlowLab();
setupEngineLab();
setupEfficiencyLab();
setupEngineModelLab();
setupVoltmeterLab();
setupVoltageLawLab();
setupResistanceLab();
setupRheostatLab();
setupDimmerLab();
setupCurrentRelationLab();
setupOhmCalculator();
setupResistanceMeasureLab();
setupEquivalentResistanceLab();
setupEnergyMeterLab();
setupPowerLab();
setupSavingLab();
setupJouleLab();
