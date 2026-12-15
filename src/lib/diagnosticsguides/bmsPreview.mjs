// DG-OR03C: deliberately preview-only projection; no production publication or graded certification.
export function makeBmsPreview(curricula, courses, language, enabled) {
  if (enabled !== true) return null;
  if (language !== "en" && language !== "de")
    throw new Error("Unsupported BMS language");
  const courseMap = new Map(courses.map(c => [c.topicKey, c.id]));
  const lessons = new Map();
  const topics = Object.create(null);
  const text = value => {
    if (
      !value ||
      typeof value[language] !== "string" ||
      !value[language].trim()
    )
      throw new Error("Missing BMS translation");
    return value[language];
  };
  for (const family of curricula) {
    const familyLessons = new Map(family.lessons.map(l => [l.id, l]));
    for (const lesson of family.lessons) {
      if (lessons.has(lesson.id)) throw new Error("Duplicate BMS lesson");
      const a = lesson.assessment;
      if (
        a.kind !== "single-choice-formative" ||
        a.options.length < 2 ||
        new Set(a.options.map(o => o.id)).size !== a.options.length ||
        !a.options.some(o => o.id === a.correctOptionId) ||
        lesson.practice.submission !== "none" ||
        lesson.credit !== "none" ||
        lesson.requiresAccount !== false
      )
        throw new Error("Unexpected BMS lesson policy");
      // Opaque option IDs prevent the original source label 'correct' from
      // appearing on the option; feedback is deliberately client-side.
      const offset = lessons.size % a.options.length;
      const options = [
        ...a.options.slice(offset),
        ...a.options.slice(0, offset),
      ];
      lessons.set(lesson.id, {
        title: text(lesson.title),
        minutes: lesson.estimatedMinutes,
        learn: text(lesson.learn),
        practice: text(lesson.practice.instructions),
        selfCheck: text(lesson.practice.selfCheck),
        assessment: {
          question: text(a.question),
          options: options.map((o, i) => ({
            id: "option-" + i,
            label: text(o.label),
          })),
          correctOptionId:
            "option-" + options.findIndex(o => o.id === a.correctOptionId),
          explanation: text(a.explanation),
        },
      });
    }
    for (const mapping of family.mappings) {
      const lesson = familyLessons.get(mapping.lessonId);
      if (
        Object.hasOwn(topics, mapping.topicKey) ||
        !lesson ||
        !lesson.topicKeys.includes(mapping.topicKey) ||
        courseMap.get(mapping.topicKey) !== mapping.courseId ||
        lesson.assessment.id !== mapping.assessmentId
      ) {
        throw new Error("Invalid BMS mapping: " + mapping.topicKey);
      }
      topics[mapping.topicKey] = mapping.lessonId;
    }
  }
  if (Object.keys(topics).length !== courseMap.size)
    throw new Error("Missing BMS topic mapping");
  return { topics, lessons: Object.fromEntries(lessons) };
}

export function checkBmsAnswer(assessment, optionId) {
  if (!assessment || !assessment.options.some(o => o.id === optionId))
    return "unanswered";
  return optionId === assessment.correctOptionId ? "correct" : "retry";
}
