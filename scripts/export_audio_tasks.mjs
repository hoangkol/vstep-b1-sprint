import fs from 'node:fs';
import path from 'node:path';
import { createServer } from 'vite';

const rootDir = path.resolve(import.meta.dirname, '..');
const tmpDir = path.join(rootDir, '.tmp-audio-build');
fs.mkdirSync(tmpDir, { recursive: true });

const server = await createServer({
  root: rootDir,
  server: { middlewareMode: true },
  appType: 'custom',
  logLevel: 'silent',
});

try {
  const { LISTENING_TRACKS } = await server.ssrLoadModule('/src/data/listeningData.ts');
  const { VOCAB_TOPICS } = await server.ssrLoadModule('/src/data/vocabTopicsData.ts');
  const { SPEAKING_PART1_SETS, SPEAKING_PART2_ITEMS, SPEAKING_PART3_ITEMS } =
    await server.ssrLoadModule('/src/data/speakingData.ts');

  const tasks = {
    testCheck: {
      id: 'test-check',
      outRel: 'audio/test-check.mp3',
      voice: 'en-US-JennyNeural',
      text: 'Welcome to the VSTEP B1 Sprint audio check. If you can hear this voice clearly, your speakers or headphones are working properly. Good luck on your exam!',
    },
    listening: LISTENING_TRACKS.map((t) => ({
      id: t.id,
      outRel: `audio/listening/${t.id}.mp3`,
      lines: t.lines,
    })),
    vocab: [],
    speaking: [],
  };

  for (const topic of VOCAB_TOPICS) {
    for (const card of topic.cards) {
      tasks.vocab.push({
        id: card.id,
        outRel: `audio/vocab/${card.id}.mp3`,
        voice: 'en-US-AriaNeural',
        text: card.phrase.replace(/\s*\([^)]*\)/g, '').trim(),
      });
    }
  }

  for (const set of SPEAKING_PART1_SETS) {
    set.topics.forEach((topic, tIdx) => {
      topic.questions.forEach((q, qIdx) => {
        const id = `${set.id}-t${tIdx}-q${qIdx}`;
        tasks.speaking.push({
          id,
          outRel: `audio/speaking/${id}.mp3`,
          voice: 'en-GB-SoniaNeural',
          text: q.question,
        });
      });
    });
  }

  for (const item of SPEAKING_PART2_ITEMS) {
    tasks.speaking.push({
      id: item.id,
      outRel: `audio/speaking/${item.id}.mp3`,
      voice: 'en-US-JennyNeural',
      text: item.situation,
    });
  }

  for (const item of SPEAKING_PART3_ITEMS) {
    tasks.speaking.push({
      id: item.id,
      outRel: `audio/speaking/${item.id}.mp3`,
      voice: 'en-GB-RyanNeural',
      text: item.statement,
    });
    item.followUpQuestions.forEach((fq, fIdx) => {
      const id = `${item.id}-fq${fIdx}`;
      tasks.speaking.push({
        id,
        outRel: `audio/speaking/${id}.mp3`,
        voice: 'en-GB-SoniaNeural',
        text: fq.question,
      });
    });
  }

  fs.writeFileSync(path.join(tmpDir, 'audio_tasks.json'), JSON.stringify(tasks, null, 2), 'utf8');
  console.log(
    `Exported tasks: 1 testCheck, ${tasks.listening.length} listening, ${tasks.vocab.length} vocab, ${tasks.speaking.length} speaking.`
  );
} finally {
  await server.close();
}
