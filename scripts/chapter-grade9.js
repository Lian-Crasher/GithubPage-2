const grade9QuizConfigs = {
  "internal-energy": {
    quizId: "chapter13",
    levels: createChapterLayers({
      basic: ["i1", "i2", "i3"],
      application: ["i4", "i5", "i6"],
      inquiry: ["i7", "i8", "i9"],
      challenge: ["i10", "i11", "i12"],
    }),
    answers: {
      i1: "a",
      i2: "a",
      i3: "a",
      i4: ["42000", "4.2e4", "4.2×10^4", "42000j", "42000焦"],
      i5: "a",
      i6: "a",
      i7: ["mass", "heater", "initial"],
      i8: ["prepare", "heat", "compare"],
      i9: "a",
      i10: ["442000", "4.42e5", "4.42×10^5", "442000j", "442000焦"],
      i11: ["40", "40℃", "40°c"],
      i12: ["2000000", "2e6", "2.0e6", "2×10^6", "2000000j", "2000000焦"],
    },
    questionTypes: {
      i4: "text",
      i7: "multi",
      i8: "order",
      i10: "text",
      i11: "text",
      i12: "text",
    },
    answerDetails: {
      i4: "Q = cmΔt = 4.2×10³ J/(kg·℃) × 2 kg × 5 ℃ = 4.2×10⁴ J。",
      i7: "转换法比较吸热能力时，应尽量保证质量、初温和加热条件相同；相同体积不能保证质量相同。",
      i8: "先控制变量，再在相同加热条件下记录数据，最后比较温度变化。",
      i9: "相同质量、相同加热功率下，图线越陡表示相同时间升温越多，因此比热容越小。",
      i10: "水吸热 Q水=4.2×10³×2.0×50=4.2×10⁵ J；铝锅吸热 Q锅=0.88×10³×0.50×50=2.2×10⁴ J；Q总=4.42×10⁵ J。",
      i11: "同种物质混合且忽略热损失，热水放热等于冷水吸热：0.50(80-t)=1.0(t-20)，解得 t=40 ℃。",
      i12: "水吸热 Q=cmΔt=4.2×10³×10×40=1.68×10⁶ J；效率为 84%，所以 W=Q/0.84=2.0×10⁶ J。",
    },
    hints: {
      i1: "内能不是热量；热量只描述能量在热传递过程中的转移。",
      i2: "摩擦时需要克服摩擦力做功。",
      i3: "比热容的定义要同时说明质量、温度变化和吸收热量。",
      i4: "先求温度变化量 25 ℃ - 20 ℃，再代入 Q=cmΔt。",
      i5: "由 Δt=Q/(cm) 判断：c 越小，温度变化越大。",
      i6: "压缩空气时，活塞对空气做功。",
      i7: "比较实验一次只能突出物质种类这一变量。",
      i8: "控制变量、采集证据、比较结果是实验的基本顺序。",
      i9: "图线斜率表示单位时间内温度变化的快慢。",
      i10: "锅和水温度变化相同，但质量和比热容不同，应分别计算吸热后相加。",
      i11: "热水降低的温度与冷水升高的温度不同，列出“放热=吸热”。",
      i12: "先算水吸收的有用热量，再用 W=Q/η 求消耗的电能。",
    },
    reviewLinks: {
      i1: { href: "#change-internal-energy", label: "回看温度、热量和内能" },
      i2: { href: "#change-internal-energy", label: "回看改变内能的方式" },
      i3: { href: "#specific-heat", label: "回看比热容定义" },
      i4: { href: "#specific-heat", label: "回看热量计算" },
      i5: { href: "#specific-heat", label: "回看比热容比较" },
      i6: { href: "#change-internal-energy", label: "回看做功改变内能" },
      i7: { href: "#specific-heat", label: "回看比较吸热能力实验" },
      i8: { href: "#specific-heat", label: "回看实验步骤" },
      i9: { href: "#specific-heat", label: "回看温度—时间图像" },
      i10: { href: "#specific-heat", label: "回看多个物体的吸热计算" },
      i11: { href: "#specific-heat", label: "回看热量平衡" },
      i12: { href: "#specific-heat", label: "回看热量计算与效率" },
    },
  },
  circuits: {
    quizId: "chapter15",
    levels: createChapterLayers({
      basic: ["c1", "c2", "c3"],
      application: ["c4", "c5", "c6"],
      inquiry: ["c7", "c8", "c9"],
      challenge: ["c10", "c11", "c12"],
    }),
    answers: {
      c1: "a",
      c2: "a",
      c3: "a",
      c4: ["0.24", "0.24a", "240ma"],
      c5: ["0.42", "0.42a", "420ma"],
      c6: "a",
      c7: ["open", "range", "polarity"],
      c8: ["connect", "close", "read"],
      c9: ["parallel", "independent"],
      c10: "a",
      c11: [".8", "0.8", "0.80", "0.8a"],
      c12: "a",
    },
    questionTypes: {
      c4: "text",
      c5: "text",
      c7: "multi",
      c8: "order",
      c9: "multi",
      c11: "text",
    },
    answerDetails: {
      c4: "串联电路中各处电流相等，所以 I₂=I₁=0.24 A。",
      c5: "并联电路中 I=I₁+I₂，因此 I₂=0.70 A-0.28 A=0.42 A。",
      c7: "开关断开可以避免连接过程中误通电；量程和极性决定能否安全、正确读数。电流表不能直接接到电源两极。",
      c8: "先断电连接并检查，再通电，最后根据量程和分度值读数。",
      c9: "断开一条支路而另一灯仍亮，说明两灯位于互不依赖的并联支路。",
      c10: "“任意一种成功即可”是逻辑上的“或”，两开关应并联；任一支路接通，电动机所在回路即可工作。",
      c11: "并联电路干路电流等于各支路电流之和：I=0.35 A+0.45 A=0.80 A。",
      c12: "两个条件必须同时满足是逻辑上的“与”，两个开关应串联。",
    },
    hints: {
      c1: "电源提供电能，用电器消耗电能，开关控制通断，导线形成路径。",
      c2: "规定方向与正电荷定向移动方向相同。",
      c3: "判断连接方式要追踪分支点与汇合点之间的路径。",
      c4: "串联电路只有一条路径。",
      c5: "干路电流等于各支路电流之和。",
      c6: "电流表内阻很小，必须串联使用并注意极性。",
      c7: "从安全连接、量程和正负接线柱三个方面检查。",
      c8: "实验电路应先断电连接，检查后再闭合开关。",
      c9: "一条支路断开不影响另一支路，是并联电路的重要特征。",
      c10: "比较“两个条件都满足”和“任意一个条件满足”的差别。",
      c11: "并联电路干路电流等于各支路电流之和。",
      c12: "“同时满足”意味着任一开关断开，设备都不能工作。",
    },
    reviewLinks: {
      c1: { href: "#complete-circuit", label: "回看电路组成" },
      c2: { href: "#complete-circuit", label: "回看电流方向" },
      c3: { href: "#series-parallel", label: "回看串并联判断" },
      c4: { href: "#current-laws", label: "回看串联电流规律" },
      c5: { href: "#current-laws", label: "回看并联电流规律" },
      c6: { href: "#current-measurement", label: "回看电流表接法" },
      c7: { href: "#current-measurement", label: "回看电流表检查" },
      c8: { href: "#current-measurement", label: "回看测量步骤" },
      c9: { href: "#series-parallel", label: "回看支路独立工作" },
      c10: { href: "#series-parallel", label: "回看并联控制逻辑" },
      c11: { href: "#current-laws", label: "回看并联电流规律" },
      c12: { href: "#series-parallel", label: "回看串联控制逻辑" },
    },
  },
};

function setupSpecificHeatLab() {
  const lab = document.querySelector("#specificHeatLab");
  if (!lab) return;

  const massSlider = lab.querySelector("#thermalMassSlider");
  const timeSlider = lab.querySelector("#thermalTimeSlider");
  const waterCurve = lab.querySelector("#waterCurve");
  const oilCurve = lab.querySelector("#oilCurve");
  const waterMarker = lab.querySelector("#waterMarker");
  const oilMarker = lab.querySelector("#oilMarker");
  const guide = lab.querySelector("#thermalTimeGuide");
  const power = 240;
  const initialTemperature = 20;
  const heatCapacities = { water: 4200, oil: 2000 };
  const chart = { left: 74, bottom: 298, width: 516, height: 256, maxTime: 120, maxTemperature: 100 };

  function xForTime(time) {
    return chart.left + (time / chart.maxTime) * chart.width;
  }

  function yForTemperature(temperature) {
    const ratio = (temperature - initialTemperature) / (chart.maxTemperature - initialTemperature);
    return chart.bottom - Math.max(0, Math.min(1, ratio)) * chart.height;
  }

  function temperatureAt(time, mass, capacity) {
    return initialTemperature + (power * time) / (mass * capacity);
  }

  function createCurve(mass, capacity) {
    const points = [];
    for (let time = 0; time <= chart.maxTime; time += 5) {
      points.push(`${time ? "L" : "M"}${xForTime(time).toFixed(1)} ${yForTemperature(temperatureAt(time, mass, capacity)).toFixed(1)}`);
    }
    return points.join(" ");
  }

  function update() {
    const mass = Number(massSlider.value);
    const time = Number(timeSlider.value);
    const waterTemperature = temperatureAt(time, mass, heatCapacities.water);
    const oilTemperature = temperatureAt(time, mass, heatCapacities.oil);
    const markerX = xForTime(time);

    waterCurve.setAttribute("d", createCurve(mass, heatCapacities.water));
    oilCurve.setAttribute("d", createCurve(mass, heatCapacities.oil));
    waterMarker.setAttribute("cx", markerX);
    waterMarker.setAttribute("cy", yForTemperature(waterTemperature));
    oilMarker.setAttribute("cx", markerX);
    oilMarker.setAttribute("cy", yForTemperature(oilTemperature));
    guide.setAttribute("x1", markerX);
    guide.setAttribute("x2", markerX);

    lab.querySelector("#thermalMassOutput").textContent = `${mass.toFixed(2)} kg`;
    lab.querySelector("#thermalTimeOutput").textContent = `${time} s`;
    lab.querySelector("#waterTemperatureOutput").textContent = `${waterTemperature.toFixed(1)} ℃`;
    lab.querySelector("#oilTemperatureOutput").textContent = `${oilTemperature.toFixed(1)} ℃`;
    lab.querySelector("#thermalHeatOutput").textContent = `${(power * time / 1000).toFixed(1)} kJ`;

    const feedback = time === 0
      ? "两杯初温相同。拖动加热时间，观察相同吸热条件下两条图线怎样分开。"
      : "质量和吸热相同时，食用油的比热容较小，因此温度升高更多。";
    lab.querySelector("#thermalFeedback").textContent = feedback;
  }

  massSlider.addEventListener("input", update);
  timeSlider.addEventListener("input", update);
  update();
}

function setupMolecularMotionLab() {
  const lab = document.querySelector("#molecularMotionLab");
  if (!lab) return;

  const slider = lab.querySelector("#molecularTemperatureSlider");
  const timeSlider = lab.querySelector("#molecularTimeSlider");
  const field = lab.querySelector("#temperatureParticleField");
  const particles = [...field.querySelectorAll("i")];
  const startPositions = [
    [12, 22], [22, 42], [31, 68], [15, 76], [28, 28], [20, 60],
    [69, 22], [80, 42], [90, 68], [72, 76], [85, 28], [78, 60],
  ];
  const mixedPositions = [
    [14, 22], [42, 44], [71, 70], [88, 28], [55, 76], [28, 62],
    [84, 64], [61, 25], [35, 72], [12, 48], [49, 30], [75, 50],
  ];

  function update() {
    const temperature = Number(slider.value);
    const time = Number(timeSlider.value);
    const ratio = (temperature - 10) / 80;
    const duration = 3.8 - ratio * 3.2;
    const level = temperature <= 30 ? "较缓慢" : temperature <= 60 ? "较快" : "很剧烈";
    const diffusion = temperature <= 30 ? "较慢" : temperature <= 60 ? "较快" : "很快";
    const diffusionFactor = 0.25 + ratio * 0.75;
    const mixProgress = Math.min(1, time / 10 * diffusionFactor * 1.6);
    const mixLabel = mixProgress === 0
      ? "尚未混合"
      : mixProgress < 0.35
        ? "开始混合"
        : mixProgress < 0.7
          ? "部分混合"
          : mixProgress < 0.95
            ? "大体混合"
            : "充分混合";

    field.style.setProperty("--particle-duration", `${duration.toFixed(2)}s`);
    field.dataset.motionLevel = temperature <= 30 ? "low" : temperature <= 60 ? "medium" : "high";
    particles.forEach((particle, index) => {
      const [startX, startY] = startPositions[index];
      const [mixedX, mixedY] = mixedPositions[index];
      particle.style.left = `${startX + (mixedX - startX) * mixProgress}%`;
      particle.style.top = `${startY + (mixedY - startY) * mixProgress}%`;
    });
    field.querySelectorAll(".diffusion-side-label").forEach((label) => {
      label.style.opacity = `${Math.max(0, 1 - mixProgress * 1.8)}`;
    });
    lab.querySelector("#molecularTemperatureOutput").textContent = `${temperature} ℃`;
    lab.querySelector("#molecularTimeOutput").textContent = `${time} s`;
    lab.querySelector("#molecularSpeedOutput").textContent = level;
    lab.querySelector("#diffusionSpeedOutput").textContent = diffusion;
    lab.querySelector("#diffusionMixOutput").textContent = mixLabel;
    lab.querySelector("#molecularMotionFeedback").textContent = time === 0
      ? "两种气体起初分居两侧。增加观察时间，比较不同温度下的混合程度。"
      : temperature <= 30
        ? `温度较低时扩散较慢；观察${time}秒后，两种气体处于“${mixLabel}”状态。`
        : temperature <= 60
          ? `保持观察时间不变并升高温度，分子热运动更剧烈，混合程度会增大。`
          : `高温下扩散更快；观察${time}秒后，两种气体处于“${mixLabel}”状态。`;
    field.setAttribute("aria-label", `温度为${temperature}摄氏度，观察${time}秒，两种气体${mixLabel}，分子热运动${level}`);
  }

  slider.addEventListener("input", update);
  timeSlider.addEventListener("input", update);
  update();
}

function setupInternalEnergyLab() {
  const lab = document.querySelector("#internalEnergyLab");
  if (!lab) return;

  const stage = lab.querySelector("#energyProcessStage");
  const slider = lab.querySelector("#energyChangeSlider");
  let mode = "heating";

  const modeCopy = {
    heating: {
      source: "热源",
      process: "热传递",
      energy: "增加",
      temperature: "升高",
      feedback: "发生热传递时，能量从高温物体转移给气体，气体内能增加。",
    },
    compression: {
      source: "活塞",
      process: "压缩做功",
      energy: "增加",
      temperature: "升高",
      feedback: "活塞对气体做功，机械能转化为气体的内能；快速压缩时温度升高。",
    },
    expansion: {
      source: "外界",
      process: "膨胀做功",
      energy: "减小",
      temperature: "降低",
      feedback: "气体推动活塞对外做功。按绝热理想过程观察时，气体内能减小、温度降低。",
    },
  };

  function update() {
    const operationLevel = Number(slider.value);
    const amount = operationLevel * 25;
    const levelLabels = ["未进行", "较弱", "中等", "较强", "很强"];
    const levelLabel = levelLabels[operationLevel];
    const copy = modeCopy[mode];
    const energy = mode === "expansion" ? 55 - amount * 0.4 : 55 + amount * 0.4;
    const pistonTop = mode === "compression" ? 30 + amount * 0.62 : mode === "expansion" ? 30 - amount * 0.16 : 30;
    const duration = mode === "expansion" ? 2.7 + amount * 0.018 : 2.7 - amount * 0.018;

    stage.dataset.energyMode = mode;
    stage.style.setProperty("--piston-top", `${pistonTop.toFixed(0)}px`);
    stage.style.setProperty("--gas-duration", `${Math.max(0.65, duration).toFixed(2)}s`);
    lab.querySelector("#energySourceIcon").textContent = copy.source;
    lab.querySelector("#energyChangeOutput").textContent = levelLabel;
    lab.querySelector("#internalEnergyBar").style.width = `${Math.max(15, Math.min(95, energy))}%`;
    lab.querySelector("#internalEnergyTrend").textContent = amount === 0 ? "不变" : copy.energy;
    lab.querySelector("#temperatureTrend").textContent = amount === 0 ? "不变" : copy.temperature;
    lab.querySelector("#internalEnergyFeedback").textContent = amount === 0
      ? `尚未进行${copy.process}，模型中的气体内能暂不改变。`
      : copy.feedback;
    lab.querySelector("#internalEnergyMeter").setAttribute("aria-label", amount === 0
      ? "气体相对内能处于初始状态"
      : `气体相对内能${copy.energy}，竖线表示初始状态`);
    stage.setAttribute("aria-label", amount === 0
      ? `尚未进行${copy.process}，气体内能不变`
      : `${copy.process}操作程度${levelLabel}，气体内能${copy.energy}，温度${copy.temperature}`);

    lab.querySelectorAll("[data-energy-mode]").forEach((button) => {
      setButtonPressedState(button, button.dataset.energyMode === mode);
    });
  }

  lab.querySelectorAll("[data-energy-mode]").forEach((button) => {
    button.addEventListener("click", () => {
      mode = button.dataset.energyMode;
      update();
    });
  });
  slider.addEventListener("input", update);
  update();
}

function setupChargeLab() {
  const lab = document.querySelector("#chargeLab");
  if (!lab) return;

  const stage = lab.querySelector("#chargeStage");
  const pairs = {
    "positive-positive": { left: "+", right: "+", relation: "repel", result: "相互排斥", detail: "两个物体都带正电，属于同种电荷，因此相互排斥。" },
    "positive-negative": { left: "+", right: "−", relation: "attract", result: "相互吸引", detail: "两个物体分别带正电和负电，属于异种电荷，因此相互吸引。" },
    "negative-negative": { left: "−", right: "−", relation: "repel", result: "相互排斥", detail: "两个物体都带负电，属于同种电荷，因此相互排斥。" },
  };
  let pair = "positive-positive";

  function update() {
    const current = pairs[pair];
    const leftCharge = lab.querySelector("#leftCharge");
    const rightCharge = lab.querySelector("#rightCharge");
    leftCharge.textContent = current.left;
    rightCharge.textContent = current.right;
    leftCharge.classList.toggle("is-positive", current.left === "+");
    rightCharge.classList.toggle("is-positive", current.right === "+");
    stage.dataset.chargeRelation = current.relation;
    lab.querySelector("#chargeRelationOutput").textContent = current.result;
    lab.querySelector("#chargeFeedback").textContent = current.detail;
    stage.setAttribute("aria-label", `${current.left === "+" ? "正" : "负"}电荷和${current.right === "+" ? "正" : "负"}电荷${current.result}`);
    lab.querySelectorAll("[data-charge-pair]").forEach((button) => {
      setButtonPressedState(button, button.dataset.chargePair === pair);
    });
  }

  lab.querySelectorAll("[data-charge-pair]").forEach((button) => {
    button.addEventListener("click", () => {
      pair = button.dataset.chargePair;
      update();
    });
  });
  update();
}

function setupBasicCircuitLab() {
  const lab = document.querySelector("#basicCircuitLab");
  if (!lab) return;

  const stage = lab.querySelector("#basicCircuitStage");
  const states = {
    closed: {
      lamp: "发光",
      risk: "正常",
      feedback: "开关闭合且电流经过灯泡，形成通路，灯泡发光。",
      label: "开关闭合形成通路，小灯泡发光",
    },
    open: {
      lamp: "熄灭",
      risk: "正常",
      feedback: "开关断开，电路中没有持续电流，属于断路，灯泡熄灭。",
      label: "开关断开形成断路，电路中没有持续电流，小灯泡熄灭",
    },
    short: {
      lamp: "熄灭",
      risk: "危险",
      feedback: "导线绕过灯泡直接连接电源两极，形成电源短路；电流可能很大，必须立即断开。",
      label: "导线绕过灯泡形成电源短路，小灯泡熄灭，电源存在危险",
    },
  };
  let state = "closed";

  function update() {
    const current = states[state];
    stage.dataset.circuitState = state;
    stage.setAttribute("aria-label", current.label);
    lab.querySelector("#basicLampOutput").textContent = current.lamp;
    lab.querySelector("#basicRiskOutput").textContent = current.risk;
    lab.querySelector("#basicCircuitFeedback").textContent = current.feedback;
    lab.querySelectorAll("[data-basic-state]").forEach((button) => {
      setButtonPressedState(button, button.dataset.basicState === state);
    });
  }

  lab.querySelectorAll("[data-basic-state]").forEach((button) => {
    button.addEventListener("click", () => {
      state = button.dataset.basicState;
      update();
    });
  });
  update();
}

function setupAmmeterLab() {
  const lab = document.querySelector("#ammeterLab");
  if (!lab) return;

  const stage = lab.querySelector("#ammeterStage");
  const slider = lab.querySelector("#ammeterDivisionSlider");
  const polarity = lab.querySelector("#ammeterPolarityToggle");
  const needle = lab.querySelector("#ammeterNeedle");
  const reverseMark = lab.querySelector("#ammeterReverseMark");
  const ticks = lab.querySelector("#ammeterTicks");
  let range = 0.6;

  for (let division = 0; division <= 30; division += 1) {
    const angle = (180 - division / 30 * 180) * Math.PI / 180;
    const outerRadius = 180;
    const innerRadius = division % 5 === 0 ? 154 : 164;
    const tick = document.createElementNS("http://www.w3.org/2000/svg", "line");
    tick.setAttribute("x1", (260 + innerRadius * Math.cos(angle)).toFixed(1));
    tick.setAttribute("y1", (230 - innerRadius * Math.sin(angle)).toFixed(1));
    tick.setAttribute("x2", (260 + outerRadius * Math.cos(angle)).toFixed(1));
    tick.setAttribute("y2", (230 - outerRadius * Math.sin(angle)).toFixed(1));
    tick.classList.toggle("is-major", division % 5 === 0);
    ticks.append(tick);
  }

  function update() {
    const division = Number(slider.value);
    const divisionValue = range / 30;
    const reading = division * divisionValue;
    const correctPolarity = polarity.checked;
    const angle = (180 - (division / 30) * 180) * Math.PI / 180;
    const reverseAngle = 194 * Math.PI / 180;
    const needleX = 260 + 145 * Math.cos(correctPolarity ? angle : reverseAngle);
    const needleY = 230 - 145 * Math.sin(correctPolarity ? angle : reverseAngle);

    needle.setAttribute("x2", needleX.toFixed(1));
    needle.setAttribute("y2", needleY.toFixed(1));
    lab.querySelector("#ammeterMidLabel").textContent = (range / 2).toFixed(range < 1 ? 1 : 1);
    lab.querySelector("#ammeterMaxLabel").textContent = range.toFixed(range < 1 ? 1 : 0);
    lab.querySelector("#ammeterDivisionOutput").textContent = `第 ${division} 小格`;
    lab.querySelector("#ammeterDivisionValue").textContent = `${divisionValue.toFixed(range < 1 ? 2 : 1)} A`;
    lab.querySelector("#ammeterReadingOutput").textContent = correctPolarity ? `${reading.toFixed(2)} A` : "反向偏转";
    lab.querySelector("#ammeterFeedback").textContent = correctPolarity
      ? `读数=${division}格×${divisionValue.toFixed(range < 1 ? 2 : 1)} A/格=${reading.toFixed(2)} A。`
      : "正、负接线柱接反，指针反向偏转，不能按当前刻度正常读数；应立即断开并改正接线。";
    stage.classList.toggle("is-reversed", !correctPolarity);
    reverseMark.toggleAttribute("hidden", correctPolarity);
    stage.setAttribute("aria-label", correctPolarity
      ? `电流表使用0到${range}安量程，指针指在第${division}小格，读数${reading.toFixed(2)}安`
      : `电流表正负接线柱接反，指针反向偏转`);
    lab.querySelectorAll("[data-ammeter-range]").forEach((button) => {
      setButtonPressedState(button, Number(button.dataset.ammeterRange) === range);
    });
  }

  lab.querySelectorAll("[data-ammeter-range]").forEach((button) => {
    button.addEventListener("click", () => {
      range = Number(button.dataset.ammeterRange);
      update();
    });
  });
  slider.addEventListener("input", update);
  polarity.addEventListener("change", update);
  update();
}

function setupCurrentLawLab() {
  const lab = document.querySelector("#currentLawLab");
  if (!lab) return;

  const firstSlider = lab.querySelector("#currentOneSlider");
  const secondSlider = lab.querySelector("#currentTwoSlider");
  const secondControl = lab.querySelector("#currentTwoControl");
  const bars = lab.querySelector("#currentFlowBars");
  let mode = "series";

  function setBar(selector, value, maximum) {
    lab.querySelector(selector).style.height = `${Math.max(10, value / maximum * 100)}%`;
  }

  function update() {
    const first = Number(firstSlider.value);
    const second = Number(secondSlider.value);
    const isSeries = mode === "series";
    const main = isSeries ? first : first + second;
    const secondReading = isSeries ? first : second;
    const maximum = isSeries ? 0.6 : 1.2;

    secondControl.hidden = isSeries;
    lab.querySelector("#currentOneLabel").textContent = isSeries ? "电路电流 I" : "支路电流 I₁";
    lab.querySelector("#currentOneOutput").textContent = `${first.toFixed(2)} A`;
    lab.querySelector("#currentTwoOutput").textContent = `${second.toFixed(2)} A`;
    lab.querySelector("#mainLawOutput").textContent = `${main.toFixed(2)} A`;
    lab.querySelector("#firstLawOutput").textContent = `${first.toFixed(2)} A`;
    lab.querySelector("#secondLawOutput").textContent = `${secondReading.toFixed(2)} A`;
    setBar("#mainCurrentBar", main, maximum);
    setBar("#firstCurrentBar", first, maximum);
    setBar("#secondCurrentBar", secondReading, maximum);
    bars.dataset.lawMode = mode;

    if (isSeries) {
      lab.querySelector("#currentLawFormula").textContent = "I = I₁ = I₂";
      lab.querySelector("#currentLawExplanation").textContent = "串联只有一条电流路径。";
      lab.querySelector("#currentLawFeedback").textContent = "改变电流，三个测量位置的示例读数始终相等。";
      bars.setAttribute("aria-label", `串联电路中I、I1、I2都等于${first.toFixed(2)}安`);
    } else {
      lab.querySelector("#currentLawFormula").textContent = "I = I₁ + I₂";
      lab.querySelector("#currentLawExplanation").textContent = "并联电路在分支处分流，在汇合处合流。";
      lab.querySelector("#currentLawFeedback").textContent = `干路电流 I=${first.toFixed(2)} A+${second.toFixed(2)} A=${main.toFixed(2)} A。`;
      bars.setAttribute("aria-label", `并联电路中支路电流I1为${first.toFixed(2)}安，I2为${second.toFixed(2)}安，干路电流I为${main.toFixed(2)}安`);
    }
    lab.querySelectorAll("[data-current-law-mode]").forEach((button) => {
      setButtonPressedState(button, button.dataset.currentLawMode === mode);
    });
  }

  lab.querySelectorAll("[data-current-law-mode]").forEach((button) => {
    button.addEventListener("click", () => {
      mode = button.dataset.currentLawMode;
      update();
    });
  });
  firstSlider.addEventListener("input", update);
  secondSlider.addEventListener("input", update);
  update();
}

function setupCircuitLab() {
  const lab = document.querySelector("#circuitLab");
  if (!lab) return;

  const diagram = lab.querySelector("#circuitDiagram");
  const seriesGroup = lab.querySelector("#seriesCircuitGroup");
  const parallelGroup = lab.querySelector("#parallelCircuitGroup");
  const switchToggle = lab.querySelector("#circuitSwitchToggle");
  const faultToggle = lab.querySelector("#lampFaultToggle");
  let mode = "series";

  function setButtonStates() {
    lab.querySelectorAll("[data-circuit-mode]").forEach((button) => {
      setButtonPressedState(button, button.dataset.circuitMode === mode);
    });
  }

  function update() {
    const closed = switchToggle.checked;
    const fault = faultToggle.checked;
    const isSeries = mode === "series";
    const circuitWorks = closed && !fault;
    const lamp1On = circuitWorks;
    const lamp2On = closed && (isSeries ? !fault : true);
    const seriesCurrent = closed && !fault ? 0.20 : 0;
    const branch1Current = closed && !isSeries && !fault ? 0.30 : isSeries ? seriesCurrent : 0;
    const branch2Current = closed && !isSeries ? 0.30 : isSeries ? seriesCurrent : 0;
    const mainCurrent = isSeries ? seriesCurrent : branch1Current + branch2Current;

    seriesGroup.toggleAttribute("hidden", !isSeries);
    parallelGroup.toggleAttribute("hidden", isSeries);

    const activeSwitchBlade = lab.querySelector(isSeries ? "#seriesSwitchBlade" : "#parallelSwitchBlade");
    activeSwitchBlade.setAttribute("y2", closed ? (isSeries ? "92" : "86") : (isSeries ? "58" : "52"));

    ["#seriesLamp1", "#parallelLamp1"].forEach((selector) => {
      const lamp = lab.querySelector(selector);
      lamp.classList.toggle("is-on", lamp1On);
      lamp.classList.toggle("is-fault", fault);
    });
    ["#seriesLamp2", "#parallelLamp2"].forEach((selector) => {
      lab.querySelector(selector).classList.toggle("is-on", lamp2On);
    });
    lab.querySelector("#seriesL1Break").toggleAttribute("hidden", !(isSeries && fault));
    lab.querySelector("#parallelL1Break").toggleAttribute("hidden", !(!isSeries && fault));
    lab.querySelector("#seriesCurrentArrows").toggleAttribute("hidden", !(isSeries && mainCurrent > 0));
    lab.querySelector("#parallelMainArrows").toggleAttribute("hidden", !(!isSeries && mainCurrent > 0));
    lab.querySelector("#parallelL1Arrows").toggleAttribute("hidden", !(!isSeries && branch1Current > 0));
    lab.querySelector("#parallelL2Arrows").toggleAttribute("hidden", !(!isSeries && branch2Current > 0));

    const modeLabel = isSeries ? "串联" : "并联";
    const stateLabel = !closed ? "总开关断开" : fault ? "L1 灯丝断路" : "通路";
    lab.querySelector("#circuitStateOutput").textContent = `${modeLabel} · ${stateLabel}`;
    lab.querySelector("#mainCurrentOutput").textContent = `${mainCurrent.toFixed(2)} A`;
    lab.querySelector("#lamp1CurrentOutput").textContent = `${branch1Current.toFixed(2)} A`;
    lab.querySelector("#lamp2CurrentOutput").textContent = `${branch2Current.toFixed(2)} A`;
    lab.querySelector("#lamp1CurrentLabel").textContent = isSeries ? "通过 L1" : "L1 支路 I₁";
    lab.querySelector("#lamp2CurrentLabel").textContent = isSeries ? "通过 L2" : "L2 支路 I₂";
    lab.querySelector("#lamp1StateOutput").textContent = lamp1On ? "发光" : "熄灭";
    lab.querySelector("#lamp2StateOutput").textContent = lamp2On ? "发光" : "熄灭";

    let feedback = `${modeLabel}电路当前是通路。`;
    if (!closed) {
      feedback = "总开关断开，电路中没有持续电流，两灯都熄灭。";
    } else if (fault && isSeries) {
      feedback = "串联电路只有一条路径；L1 灯丝断路后，整条路径中都没有电流。";
    } else if (fault) {
      feedback = "并联电路各支路相对独立；L1 灯丝断路后 I₁=0，L2 支路仍有 I₂=0.30 A，干路 I=I₁+I₂=0.30 A。";
    } else if (isSeries) {
      feedback = "串联电路只有一条路径；任意一处断开，两灯都熄灭。";
    } else {
      feedback = "并联电路有两条灯泡支路；示例读数满足 I=I₁+I₂=0.30 A+0.30 A=0.60 A。";
    }
    lab.querySelector("#circuitFeedback").textContent = feedback;
    diagram.setAttribute("aria-label", `${modeLabel}电路，${stateLabel}，干路电流${mainCurrent.toFixed(2)}安，通过L1的电流${branch1Current.toFixed(2)}安，L1${lamp1On ? "发光" : "熄灭"}，通过L2的电流${branch2Current.toFixed(2)}安，L2${lamp2On ? "发光" : "熄灭"}`);
    setButtonStates();
  }

  lab.querySelectorAll("[data-circuit-mode]").forEach((button) => {
    button.addEventListener("click", () => {
      mode = button.dataset.circuitMode;
      update();
    });
  });
  switchToggle.addEventListener("change", update);
  faultToggle.addEventListener("change", update);
  update();
}

const grade9Page = document.body.dataset.page;
const grade9QuizConfig = grade9QuizConfigs[grade9Page];
if (grade9QuizConfig) {
  setupLayeredQuiz({
    formSelector: "#grade9Quiz",
    summarySelector: "#layeredQuizSummary",
    ...grade9QuizConfig,
  });
}

setupMolecularMotionLab();
setupInternalEnergyLab();
setupSpecificHeatLab();
setupChargeLab();
setupBasicCircuitLab();
setupCircuitLab();
setupAmmeterLab();
setupCurrentLawLab();
