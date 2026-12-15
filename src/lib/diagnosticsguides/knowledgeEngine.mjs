// DG-OR03A: server-side registry resolver. Public projection is status-only.
// Do not import this resolver or its source datasets in a browser script.

export function buildKnowledgeIndex(
  library,
  household,
  gaps,
  curricula,
  peer,
  videoArchives
) {
  const byTopic = new Map();
  for (const topic of library.topicRecords) {
    if (
      byTopic.has(topic.key) ||
      topic.key !== `${topic.area}/${topic.category}/${topic.issue}`
    ) {
      throw new Error("Invalid or duplicate knowledge topic");
    }
    byTopic.set(topic.key, {
      routes: new Set(topic.routes),
      resourceIds: new Set(topic.resourceCandidates),
      knowledgeIds: new Set(
        topic.knowledgeCandidates.map(ref => `${ref.dataset}:${ref.id}`)
      ),
      lessonIds: new Set(),
      courseIds: new Set(),
      packIds: new Set(),
      pathwayIds: new Set(),
      videoIds: new Set(topic.videoIds),
    });
  }
  const resourceIds = new Set(library.resources.map(r => r.resourceId));
  const lessonIds = new Set(curricula.flatMap(c => c.lessons.map(l => l.id)));
  const courseIds = new Set(library.courses.map(c => c.id));
  const packIds = new Set(gaps.packs.map(p => p.id));
  const pathwayIds = new Set(peer.pathways.map(p => p.id));
  const videoIds = new Set(videoArchives.flatMap(a => a.videos.map(v => v.id)));
  const requireTopic = key => {
    const entry = byTopic.get(key);
    if (!entry) throw new Error("Unknown knowledge topic: " + key);
    return entry;
  };
  const add = (target, id, known) => {
    if (!known.has(id)) throw new Error("Unknown knowledge reference: " + id);
    target.add(id);
  };
  for (const entry of byTopic.values()) {
    for (const id of entry.resourceIds)
      if (!resourceIds.has(id)) throw new Error("Unknown resource: " + id);
    for (const id of entry.videoIds)
      if (!videoIds.has(id)) throw new Error("Unknown video: " + id);
  }
  for (const record of household.records) {
    const entry = requireTopic(record.topicKey);
    for (const id of record.reuseLessonIds) add(entry.lessonIds, id, lessonIds);
    for (const ref of record.additionalKnowledgeCandidates)
      entry.knowledgeIds.add(`${ref.dataset}:${ref.id}`);
  }
  for (const record of gaps.mappings)
    add(requireTopic(record.topicKey).packIds, record.packId, packIds);
  for (const curriculum of curricula) {
    for (const record of curriculum.mappings) {
      const entry = requireTopic(record.topicKey);
      add(entry.lessonIds, record.lessonId, lessonIds);
      add(entry.courseIds, record.courseId, courseIds);
    }
  }
  for (const record of peer.topicGuidance) {
    const entry = requireTopic(record.topicKey);
    for (const id of record.pathwayIds) add(entry.pathwayIds, id, pathwayIds);
  }
  const byLesson = new Map();
  for (const entry of byTopic.values()) {
    for (const id of entry.lessonIds) {
      if (!byLesson.has(id)) byLesson.set(id, []);
      byLesson.get(id).push(entry);
    }
  }
  for (const archive of videoArchives) {
    for (const video of archive.videos) {
      for (const mapping of video.mappings ?? []) {
        if (!lessonIds.has(mapping.lessonId))
          throw new Error("Unknown video lesson: " + mapping.lessonId);
        for (const entry of byLesson.get(mapping.lessonId) ?? [])
          add(entry.videoIds, video.id, videoIds);
      }
      for (const key of video.householdTopicKeys ?? [])
        add(requireTopic(key).videoIds, video.id, videoIds);
    }
    for (const mapping of archive.householdTopicCandidates ?? []) {
      for (const key of mapping.topicKeys)
        add(requireTopic(key).videoIds, mapping.videoId, videoIds);
    }
    for (const mapping of archive.topicLinks ?? []) {
      for (const id of mapping.videoIds)
        add(requireTopic(mapping.topicKey).videoIds, id, videoIds);
    }
  }
  return byTopic;
}

export function publicAvailability(index) {
  // Phase A is deliberately status-only. No candidate content, IDs, links,
  // scores, assessment answers, or approval bypass can enter the public payload.
  const rows = [];
  for (const [key, entry] of index) {
    const routeStates = {};
    for (const route of entry.routes) {
      const general =
        entry.resourceIds.size +
        entry.knowledgeIds.size +
        entry.lessonIds.size +
        entry.packIds.size;
      const relevant =
        route === "watch-learn"
          ? entry.videoIds.size
          : route === "build-skills"
            ? entry.courseIds.size
            : route === "peer-guidance"
              ? general + entry.pathwayIds.size
              : general;
      routeStates[route] = relevant > 0 ? "review-pending" : "not-connected";
    }
    rows.push([key, routeStates]);
  }
  return Object.fromEntries(rows);
}
