const diagnostics = {
  company: {
    label: "기업 준비도",
    totalLabel: "/ 70",
    areas: [
      {
        name: "경영진 리더십",
        questions: [
          "경영진이 AI 도입 필요성과 기대 효과를 명확히 공유하고 있다.",
          "AI 도입을 위한 의사결정 책임자와 추진 체계가 정해져 있다.",
        ],
      },
      {
        name: "데이터 현황",
        questions: [
          "업무 데이터가 파일, 시스템, 설비 등에서 꾸준히 축적되고 있다.",
          "데이터 품질, 접근 권한, 활용 가능 범위를 어느 정도 파악하고 있다.",
        ],
      },
      {
        name: "IT 인프라",
        questions: [
          "AI 도구나 분석 환경을 사용할 수 있는 기본 IT 인프라가 갖춰져 있다.",
          "보안, 계정, 클라우드, 협업 도구 운영 기준이 마련되어 있다.",
        ],
      },
      {
        name: "조직 문화",
        questions: [
          "현업 부서가 AI 활용 아이디어와 개선 과제를 제안할 수 있다.",
          "새로운 디지털 도구를 실험하고 학습하는 분위기가 있다.",
        ],
      },
      {
        name: "예산과 투자",
        questions: [
          "AI 도입과 직무 훈련에 투입할 시간과 예산을 검토하고 있다.",
          "훈련 이후 실제 업무 적용까지 이어질 실행 자원을 확보할 수 있다.",
        ],
      },
      {
        name: "업무 프로세스",
        questions: [
          "반복 업무, 예측 업무, 품질 관리 등 AI 적용 후보 과제가 정리되어 있다.",
          "업무 흐름과 성과 지표가 문서화되어 개선 효과를 측정할 수 있다.",
        ],
      },
      {
        name: "외부 협력",
        questions: [
          "외부 전문가, 교육기관, 솔루션 기업과 협력할 준비가 되어 있다.",
          "컨설팅 결과를 내부 교육과 후속 프로젝트로 연결할 수 있다.",
        ],
      },
    ],
    levels: [
      {
        min: 0,
        title: "AI 초기",
        description: "AI 활용 의지는 있으나 데이터, 인프라, 추진 체계를 먼저 정리해야 합니다.",
        recommendation: "사전 방문 상담으로 AI 적용 후보 과제와 데이터 보유 현황을 함께 정리하는 것이 좋습니다.",
      },
      {
        min: 36,
        title: "AI 준비",
        description: "기본 조건은 갖춰지고 있습니다. 우선순위가 높은 현장 과제를 고르는 단계입니다.",
        recommendation: "AI 훈련 코치와 함께 1~2개 핵심 과제를 선정하고 PBL 훈련 로드맵을 설계하세요.",
      },
      {
        min: 50,
        title: "AI 성장",
        description: "데이터와 조직 기반이 있어 실제 업무 적용형 훈련으로 확장하기 좋습니다.",
        recommendation: "품질, 공정, 예측 등 성과 측정이 가능한 과제를 중심으로 실무 프로젝트를 시작하세요.",
      },
      {
        min: 62,
        title: "AI 선도",
        description: "AI 활용 체계가 성숙합니다. 내부 확산과 자체 훈련 과정 설계에 집중할 수 있습니다.",
        recommendation: "S-OJT와 자체훈련 연계를 통해 AI 활용 역량을 조직 전반으로 확산하세요.",
      },
    ],
  },
  personal: {
    label: "개인 역량",
    totalLabel: "/ 50",
    areas: [
      {
        name: "AI 기본 이해",
        questions: [
          "AI, 생성형 AI, 머신러닝의 차이와 활용 가능성을 설명할 수 있다.",
          "AI 결과물을 업무에 적용할 때의 한계와 주의점을 알고 있다.",
        ],
      },
      {
        name: "AI 도구 활용",
        questions: [
          "문서 작성, 요약, 검색, 분석 등에 AI 도구를 사용해 본 경험이 있다.",
          "프롬프트를 수정하며 원하는 결과에 가깝게 개선할 수 있다.",
        ],
      },
      {
        name: "데이터 이해",
        questions: [
          "엑셀, 시스템, 설비 데이터 등 업무 데이터를 정리하고 해석할 수 있다.",
          "데이터 오류, 누락, 이상치를 발견하고 원인을 확인할 수 있다.",
        ],
      },
      {
        name: "직무 적용",
        questions: [
          "내 업무에서 AI가 줄일 수 있는 반복 작업이나 의사결정 지점을 찾을 수 있다.",
          "AI 도구 사용 결과를 동료와 공유하고 업무 방식에 반영할 수 있다.",
        ],
      },
      {
        name: "확산과 혁신",
        questions: [
          "AI 활용 사례를 팀 내 표준 업무나 교육 콘텐츠로 정리할 수 있다.",
          "새로운 AI 활용 아이디어를 실험하고 성과를 측정할 수 있다.",
        ],
      },
    ],
    levels: [
      {
        min: 0,
        title: "Lv.1 인식",
        description: "AI의 개념과 업무 활용 가능성을 익히는 단계입니다.",
        recommendation: "AI 기본 이해와 생성형 AI 도구 실습부터 시작하세요.",
      },
      {
        min: 26,
        title: "Lv.2 이해",
        description: "AI 도구를 경험했으며 업무 적용 과제를 찾기 시작할 수 있습니다.",
        recommendation: "직무별 프롬프트 실습과 데이터 이해 훈련을 함께 진행하세요.",
      },
      {
        min: 36,
        title: "Lv.3 활용",
        description: "AI 도구를 실무에 적용하고 개선 효과를 확인할 수 있습니다.",
        recommendation: "팀 단위 PBL 과제로 반복 업무 자동화나 분석 과제를 수행하세요.",
      },
      {
        min: 45,
        title: "Lv.4 혁신",
        description: "AI 활용을 팀과 조직으로 확산할 수 있는 수준입니다.",
        recommendation: "내부 강사, 현업 챔피언 역할을 맡아 자체훈련 체계로 확장하세요.",
      },
    ],
  },
};

const state = {
  activeTab: "company",
  answers: {
    company: {},
    personal: {},
  },
  results: {},
  latestResult: null,
};

const form = document.querySelector("#diagnosisForm");
const segments = document.querySelectorAll(".segment");
const resetButton = document.querySelector("#resetDiagnosis");
const scoreValue = document.querySelector("#scoreValue");
const scoreTotal = document.querySelector("#scoreTotal");
const scoreMeter = document.querySelector("#scoreMeter");
const levelTitle = document.querySelector("#levelTitle");
const levelDescription = document.querySelector("#levelDescription");
const weakAreas = document.querySelector("#weakAreas");
const recommendation = document.querySelector("#recommendation");
const diagnosisSummary = document.querySelector("#diagnosisSummary");
const applyForm = document.querySelector("#applyForm");
const formStatus = document.querySelector("#formStatus");
const header = document.querySelector(".site-header");

function getQuestions(type) {
  return diagnostics[type].areas.flatMap((area, areaIndex) =>
    area.questions.map((question, questionIndex) => ({
      areaName: area.name,
      areaIndex,
      id: `${type}-${areaIndex}-${questionIndex}`,
      question,
    })),
  );
}

function getMaxScore(type) {
  return getQuestions(type).length * 5;
}

function getSelectedLevel(type, score) {
  return diagnostics[type].levels.reduce((selected, level) => {
    return score >= level.min ? level : selected;
  }, diagnostics[type].levels[0]);
}

function renderQuestions() {
  const type = state.activeTab;
  const config = diagnostics[type];
  const answers = state.answers[type];

  form.innerHTML = config.areas
    .map((area, areaIndex) => {
      const score = area.questions.reduce((sum, _question, questionIndex) => {
        return sum + Number(answers[`${areaIndex}-${questionIndex}`] || 0);
      }, 0);
      const max = area.questions.length * 5;
      const questionRows = area.questions
        .map((question, questionIndex) => {
          const key = `${areaIndex}-${questionIndex}`;
          const name = `${type}-${key}`;
          const selected = Number(answers[key] || 0);
          const scale = [1, 2, 3, 4, 5]
            .map((value) => {
              const checked = selected === value ? "checked" : "";
              return `
                <label>
                  <input type="radio" name="${name}" value="${value}" data-key="${key}" ${checked} />
                  <span>${value}</span>
                </label>
              `;
            })
            .join("");

          return `
            <div class="question-row">
              <p>${question}</p>
              <div class="scale" aria-label="${question} 점수 선택">
                ${scale}
              </div>
            </div>
          `;
        })
        .join("");

      return `
        <section class="area-group" aria-labelledby="${type}-area-${areaIndex}">
          <div class="area-title">
            <h3 id="${type}-area-${areaIndex}">${area.name}</h3>
            <span>${score} / ${max}</span>
          </div>
          ${questionRows}
        </section>
      `;
    })
    .join("");

  scoreTotal.textContent = config.totalLabel;
  calculateResult();
}

function calculateAreaScores(type) {
  const answers = state.answers[type];
  return diagnostics[type].areas.map((area, areaIndex) => {
    const score = area.questions.reduce((sum, _question, questionIndex) => {
      return sum + Number(answers[`${areaIndex}-${questionIndex}`] || 0);
    }, 0);
    const max = area.questions.length * 5;
    return {
      name: area.name,
      score,
      max,
      ratio: max ? score / max : 0,
    };
  });
}

function calculateResult() {
  const type = state.activeTab;
  const answers = state.answers[type];
  const questions = getQuestions(type);
  const answeredCount = Object.keys(answers).length;
  const score = Object.values(answers).reduce((sum, value) => sum + Number(value), 0);
  const maxScore = getMaxScore(type);
  const percent = maxScore ? Math.round((score / maxScore) * 100) : 0;
  const level = getSelectedLevel(type, score);
  const areaScores = calculateAreaScores(type);
  const weak = areaScores
    .filter((area) => area.score > 0)
    .sort((a, b) => a.ratio - b.ratio)
    .slice(0, 3);

  scoreValue.textContent = String(score);
  scoreTotal.textContent = `/ ${maxScore}`;
  scoreMeter.style.width = `${percent}%`;

  if (answeredCount === 0) {
    levelTitle.textContent = "문항을 선택해 주세요";
    levelDescription.textContent = "응답이 쌓이면 맞춤형 추천이 표시됩니다.";
    weakAreas.innerHTML = "<li>아직 계산할 응답이 없습니다.</li>";
    recommendation.textContent = "진단 완료 후 상담 신청서에 결과 요약이 자동 반영됩니다.";
    delete state.results[type];
    state.latestResult = null;
    updateDiagnosisSummary();
    return;
  }

  levelTitle.textContent = level.title;
  levelDescription.textContent = `${level.description} (${answeredCount}/${questions.length}문항 응답)`;
  weakAreas.innerHTML = weak.length
    ? weak.map((area) => `<li>${area.name}: ${area.score}/${area.max}</li>`).join("")
    : "<li>응답을 더 선택하면 우선 영역이 표시됩니다.</li>";
  recommendation.textContent = level.recommendation;

  state.results[type] = {
    type,
    label: diagnostics[type].label,
    score,
    maxScore,
    levelTitle: level.title,
    weakAreas: weak.map((area) => area.name),
    recommendation: level.recommendation,
  };
  state.latestResult = state.results[type];

  updateDiagnosisSummary();
}

function updateDiagnosisSummary() {
  const results = ["company", "personal"].map((type) => state.results[type]).filter(Boolean);

  if (!results.length) {
    diagnosisSummary.textContent = "아직 반영된 진단 결과가 없습니다.";
    return;
  }

  diagnosisSummary.innerHTML = results
    .map((result) => {
      const weakText = result.weakAreas.length ? result.weakAreas.join(", ") : "추가 응답 필요";
      return `
        <div class="summary-line">
          <strong>${result.label}: ${result.levelTitle}</strong>
          <span>${result.score}/${result.maxScore}점 · 우선 점검: ${weakText}</span>
        </div>
      `;
    })
    .join("");
}

function setActiveTab(type) {
  state.activeTab = type;
  segments.forEach((segment) => {
    const isActive = segment.dataset.tab === type;
    segment.classList.toggle("is-active", isActive);
    segment.setAttribute("aria-selected", String(isActive));
  });
  renderQuestions();
}

function resetActiveDiagnosis() {
  state.answers[state.activeTab] = {};
  renderQuestions();
}

function getDiagnosisPayload() {
  const results = ["company", "personal"].map((type) => state.results[type]).filter(Boolean);
  const resultText = results.length ? results.map(formatDiagnosisResult).join(" / ") : "진단 결과 미반영";
  const byType = Object.fromEntries(results.map((result) => [result.type, formatDiagnosisResult(result)]));

  return {
    summary: resultText,
    company: byType.company || "",
    personal: byType.personal || "",
    results,
  };
}

function formatDiagnosisResult(result) {
  const weakText = result.weakAreas.length ? result.weakAreas.join(", ") : "추가 응답 필요";
  return `${result.label} ${result.levelTitle}, ${result.score}/${result.maxScore}점, 우선 점검: ${weakText}`;
}

function getSubmitEndpoint() {
  const isLocal = ["localhost", "127.0.0.1"].includes(window.location.hostname);
  return isLocal ? "https://ax-test-omega.vercel.app/api/submit" : "/api/submit";
}

function buildApplicationPayload(formData) {
  return {
    companyName: formData.get("companyName"),
    managerName: formData.get("managerName"),
    phone: formData.get("phone"),
    industry: formData.get("industry"),
    employees: formData.get("employees"),
    interest: formData.get("interest"),
    message: formData.get("message"),
    diagnosis: getDiagnosisPayload(),
  };
}

async function submitApplication(payload) {
  const response = await fetch(getSubmitEndpoint(), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const data = await response.json().catch(() => ({}));

  if (!response.ok || !data.ok) {
    const error = new Error(data.message || "상담 신청 저장에 실패했습니다.");
    error.code = data.code;
    throw error;
  }

  return data;
}

form.addEventListener("change", (event) => {
  const input = event.target;
  if (!(input instanceof HTMLInputElement) || input.type !== "radio") {
    return;
  }

  state.answers[state.activeTab][input.dataset.key] = Number(input.value);
  renderQuestions();
});

segments.forEach((segment) => {
  segment.addEventListener("click", () => setActiveTab(segment.dataset.tab));
});

resetButton.addEventListener("click", resetActiveDiagnosis);

applyForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const formData = new FormData(applyForm);
  const payload = buildApplicationPayload(formData);
  const submitButton = applyForm.querySelector('button[type="submit"]');
  const originalButtonText = submitButton.textContent;

  formStatus.dataset.state = "pending";
  formStatus.textContent = "상담 신청 내용을 저장하고 있습니다.";
  submitButton.disabled = true;
  submitButton.textContent = "저장 중";

  try {
    await submitApplication(payload);
    formStatus.dataset.state = "success";
    formStatus.textContent = "상담 신청이 저장되었습니다. 담당자가 확인 후 연락드리겠습니다.";
    applyForm.reset();
  } catch (error) {
    formStatus.dataset.state = "error";
    formStatus.textContent =
      error.code === "CONFIG_MISSING"
        ? "스프레드시트 연동 설정이 필요합니다. 관리자에게 문의해 주세요."
        : "저장 중 문제가 생겼습니다. 잠시 후 다시 시도해 주세요.";
    console.error(error);
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = originalButtonText;
  }
});

window.addEventListener("scroll", () => {
  header.dataset.elevated = String(window.scrollY > 8);
});

function initHeroCanvas() {
  const canvas = document.querySelector("#signalCanvas");
  const context = canvas.getContext("2d");
  const nodes = [];
  const nodeCount = 54;
  let width = 0;
  let height = 0;
  let animationFrame = 0;

  function resize() {
    const ratio = window.devicePixelRatio || 1;
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = Math.floor(width * ratio);
    canvas.height = Math.floor(height * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
  }

  function seedNodes() {
    nodes.length = 0;
    for (let index = 0; index < nodeCount; index += 1) {
      nodes.push({
        x: width * (0.44 + Math.random() * 0.56),
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.28,
        size: 1.6 + Math.random() * 3.2,
        hue: Math.random() > 0.55 ? "cyan" : "green",
      });
    }
  }

  function drawDashboard(time) {
    const panelWidth = Math.min(360, width * 0.32);
    const panelHeight = Math.min(300, height * 0.5);
    const x = width - panelWidth - 72;
    const y = height * 0.23;

    if (width < 760) {
      return;
    }

    context.save();
    context.globalAlpha = 0.72;
    context.fillStyle = "rgba(255,255,255,0.08)";
    context.strokeStyle = "rgba(255,255,255,0.18)";
    context.lineWidth = 1;
    roundRect(context, x, y, panelWidth, panelHeight, 8);
    context.fill();
    context.stroke();

    const rows = [0.72, 0.48, 0.84, 0.58];
    rows.forEach((ratio, index) => {
      const rowY = y + 42 + index * 52;
      context.fillStyle = "rgba(255,255,255,0.22)";
      roundRect(context, x + 28, rowY, panelWidth - 56, 8, 4);
      context.fill();
      const pulse = Math.sin(time / 700 + index) * 0.04;
      context.fillStyle = index % 2 ? "rgba(5,150,105,0.86)" : "rgba(8,167,198,0.9)";
      roundRect(context, x + 28, rowY, (panelWidth - 56) * Math.max(0.18, ratio + pulse), 8, 4);
      context.fill();
    });

    context.fillStyle = "rgba(255,255,255,0.72)";
    context.font = "700 13px Arial";
    context.fillText("AI Readiness Signal", x + 28, y + 26);
    context.restore();
  }

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function draw(time) {
    context.clearRect(0, 0, width, height);
    context.fillStyle = "#0a1931";
    context.fillRect(0, 0, width, height);

    for (const node of nodes) {
      node.x += node.vx;
      node.y += node.vy;

      if (node.x < width * 0.4 || node.x > width + 40) {
        node.vx *= -1;
      }
      if (node.y < -40 || node.y > height + 40) {
        node.vy *= -1;
      }
    }

    for (let i = 0; i < nodes.length; i += 1) {
      for (let j = i + 1; j < nodes.length; j += 1) {
        const a = nodes[i];
        const b = nodes[j];
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        if (distance < 150) {
          context.strokeStyle = `rgba(125, 211, 252, ${0.16 * (1 - distance / 150)})`;
          context.lineWidth = 1;
          context.beginPath();
          context.moveTo(a.x, a.y);
          context.lineTo(b.x, b.y);
          context.stroke();
        }
      }
    }

    for (const node of nodes) {
      const alpha = 0.65 + Math.sin(time / 600 + node.x) * 0.2;
      context.fillStyle = node.hue === "cyan" ? `rgba(34, 211, 238, ${alpha})` : `rgba(52, 211, 153, ${alpha})`;
      context.beginPath();
      context.arc(node.x, node.y, node.size, 0, Math.PI * 2);
      context.fill();
    }

    drawDashboard(time);
    animationFrame = window.requestAnimationFrame(draw);
  }

  resize();
  seedNodes();
  draw(0);

  window.addEventListener("resize", () => {
    window.cancelAnimationFrame(animationFrame);
    resize();
    seedNodes();
    draw(0);
  });
}

renderQuestions();
initHeroCanvas();
