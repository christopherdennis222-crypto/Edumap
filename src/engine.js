const topics = {
  algebra: {
    name: "Algebra",
    prerequisites: ["integers"],
    next: "linear-equations"
  },
  integers: {
    name: "Integers",
    prerequisites: [],
    next: "algebra"
  },
  fractions: {
    name: "Fractions",
    prerequisites: ["integers"],
    next: "rational-numbers"
  },
  "linear-equations": {
    name: "Linear Equations",
    prerequisites: ["algebra"],
    next: null
  },
  "rational-numbers": {
    name: "Rational Numbers",
    prerequisites: ["fractions"],
    next: null
  }
};

const questions = [
  {
    id: 1,
    topic: "integers",
    question: "What is -5 + 8?",
    answer: "3",
    misconception: "You may be confusing addition of negative and positive numbers.",
    explanation: "Start at -5 and move 8 steps to the right. You reach 3."
  },
  {
    id: 2,
    topic: "algebra",
    question: "If x + 5 = 12, what is x?",
    answer: "7",
    misconception: "You may not be applying the inverse operation correctly.",
    explanation: "Subtract 5 from both sides: x = 12 - 5 = 7."
  },
  {
    id: 3,
    topic: "fractions",
    question: "What is 1/2 + 1/2?",
    answer: "1",
    misconception: "You may be adding denominators instead of using equivalent fractions.",
    explanation: "Two halves make one whole."
  },
  {
    id: 4,
    topic: "linear-equations",
    question: "Solve 2x = 14.",
    answer: "7",
    misconception: "You may be confusing multiplication and division.",
    explanation: "Divide both sides by 2. Therefore x = 7."
  },
  {
    id: 5,
    topic: "rational-numbers",
    question: "Which is greater: 1/2 or 1/4?",
    answer: "1/2",
    misconception: "You may be comparing denominators without considering the size of the parts.",
    explanation: "A half is larger than a quarter."
  }
];

function diagnose(answers = []) {
  const results = questions.map(question => {
    const submitted = answers.find(
      a => Number(a.questionId) === question.id
    );

    const correct = String(submitted?.answer ?? "").trim().toLowerCase()
      === question.answer.toLowerCase();

    return {
      questionId: question.id,
      topic: question.topic,
      correct,
      misconception: correct ? null : question.misconception,
      explanation: question.explanation
    };
  });

  const mastery = {};

  for (const [id, topic] of Object.entries(topics)) {
    const topicResults = results.filter(r => r.topic === id);
    const correct = topicResults.filter(r => r.correct).length;

    mastery[id] = {
      topic: topic.name,
      score: topicResults.length
        ? Math.round((correct / topicResults.length) * 100)
        : 0,
      status: correct === topicResults.length
        ? "strong"
        : correct === 0
          ? "needs-support"
          : "developing"
    };
  }

  const gaps = results
    .filter(r => !r.correct)
    .map(r => ({
      topic: topics[r.topic].name,
      misconception: r.misconception,
      explanation: r.explanation
    }));

  const weakTopics = Object.entries(mastery)
    .filter(([, data]) => data.score < 100)
    .map(([id, data]) => ({
      id,
      topic: data.topic,
      score: data.score
    }));

  return {
    totalQuestions: questions.length,
    correctAnswers: results.filter(r => r.correct).length,
    mastery,
    learningGaps: gaps,
    recommendedPath: weakTopics,
    results
  };
}

module.exports = { topics, questions, diagnose };
