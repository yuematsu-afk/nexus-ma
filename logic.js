(function initializeDiagnosisLogic(global) {
  function getResult(total) {
    if (total <= 5) {
      return {
        level: "低",
        summary: "社長以外にも判断と情報が分散されており、比較的継続性の高い状態です。ただし、点数が高かった領域は緊急時に止まる可能性があります。"
      };
    }

    if (total <= 12) {
      return {
        level: "中",
        summary: "日常業務は回っていても、重要な判断や関係が社長に集中しています。今から一つずつ分散すれば、承継や提携を急いで決める必要はありません。"
      };
    }

    return {
      level: "高",
      summary: "社長の長期不在が、売上、資金、従業員のいずれかに大きく影響する可能性があります。緊急対応と5年後の体制を分けて考えることが重要です。"
    };
  }

  function getPriorityAreas(questions, answers) {
    const scoresByArea = {};
    const countsByArea = {};

    questions.forEach((question, index) => {
      scoresByArea[question.area] = (scoresByArea[question.area] || 0) + answers[index];
      countsByArea[question.area] = (countsByArea[question.area] || 0) + 1;
    });

    const normalized = Object.entries(scoresByArea)
      .map(([area, score]) => [area, score / (countsByArea[area] * 2)]);
    const highest = Math.max(...normalized.map((entry) => entry[1]));

    if (highest === 0) {
      return [];
    }

    return normalized
      .filter((entry) => entry[1] === highest)
      .map((entry) => entry[0]);
  }

  function getPriorityArea(questions, answers) {
    return getPriorityAreas(questions, answers)[0] || null;
  }

  function getAssessment(questions, answers) {
    const total = answers.reduce((sum, score) => sum + score, 0);
    const baseResult = getResult(total);
    const scoresByArea = {};
    const countsByArea = {};

    questions.forEach((question, index) => {
      scoresByArea[question.area] = (scoresByArea[question.area] || 0) + answers[index];
      countsByArea[question.area] = (countsByArea[question.area] || 0) + 1;
    });

    const highestConcentration = Math.max(
      ...Object.entries(scoresByArea).map(([area, score]) => score / (countsByArea[area] * 2))
    );

    if (baseResult.level === "低" && highestConcentration >= 0.75) {
      return {
        level: "中",
        summary: "全体の点数は低い一方、特定の領域が社長に集中しています。その領域が止まると会社全体へ影響するため、先に分散することが重要です。",
        total,
        concentrationAdjusted: true
      };
    }

    return {
      ...baseResult,
      total,
      concentrationAdjusted: false
    };
  }

  global.DIAGNOSIS_LOGIC = {
    getResult,
    getAssessment,
    getPriorityAreas,
    getPriorityArea
  };
})(typeof window === "undefined" ? globalThis : window);
