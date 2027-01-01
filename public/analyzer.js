export const SPEAKING_PROMPTS = [
  {
    id: 'otc-1',
    category: 'Science & Tech',
    title: 'The 10-Second Product Pitch',
    prompt: 'Explain a complex technology you use every day to a 10-year-old without using any technical jargon.',
    suggestedSeconds: 60,
    tips: ['Start with a relatable analogy', 'Keep sentences short', 'End with why it matters'],
  },
  {
    id: 'otc-2',
    category: 'Psychology',
    title: 'The Spotlight Effect',
    prompt: 'Why do people overestimate how much others notice their mistakes, and how can understanding this improve public speaking?',
    suggestedSeconds: 90,
    tips: ['Define the concept simply', 'Give a relatable example', 'Highlight the practical takeaway'],
  },
  {
    id: 'otc-3',
    category: 'Economics',
    title: 'Remote Work vs. Office',
    prompt: 'Should companies default to remote work or in-person collaboration? Discuss the economic and productivity trade-offs.',
    suggestedSeconds: 75,
    tips: ['State your stance in the first 10 seconds', 'Give 2 strong reasons', 'Acknowledge one counterargument'],
  },
  {
    id: 'dr-1',
    category: 'Science & Tech',
    title: 'AI in Customer Communication',
    prompt: 'Summarize how AI voice coaches can help professionals improve clarity, pronunciation, and confidence.',
    suggestedSeconds: 90,
    tips: ['Open with a crisp thesis', 'Structure into 3 clear takeaways', 'Avoid filler words between transitions'],
  },
  {
    id: 'dr-2',
    category: 'Communication',
    title: 'Handling Difficult Feedback',
    prompt: 'Tell me about a time you received tough feedback from a manager or customer and how you responded.',
    suggestedSeconds: 90,
    tips: ['Stay objective and positive', 'Show measurable improvement', 'Keep pacing steady around 130-150 WPM'],
  },
  {
    id: 'otc-4',
    category: 'Communication',
    title: 'One Skill Everyone Needs',
    prompt: 'If you could make one communication skill mandatory in every school, what would it be and why?',
    suggestedSeconds: 60,
    tips: ['Hook the listener immediately', 'Paint a quick real-world example', 'Deliver a memorable closing line'],
  },
  {
    id: 'eco-2',
    category: 'Economics',
    title: 'The Attention Economy',
    prompt: 'How do modern apps compete for human attention, and what is the hidden cost to deep thinking?',
    suggestedSeconds: 90,
    tips: ['Frame the core problem clearly', 'Compare short-term vs long-term value', 'Propose one actionable habit'],
  },
  {
    id: 'psy-2',
    category: 'Psychology',
    title: 'Cognitive Load in Presentations',
    prompt: 'Why do audiences forget 80% of a presentation within a day, and how can speakers structure ideas to stick?',
    suggestedSeconds: 90,
    tips: ['Use the Rule of 3', 'Avoid jargon overload', 'End with one memorable sentence'],
  },
  {
    id: 'lead-1',
    category: 'Leadership',
    title: 'Leading Without Authority',
    prompt: 'How do you align a team around an idea when you are not their direct manager?',
    suggestedSeconds: 90,
    tips: ['Focus on shared goals', 'Listen before persuading', 'Propose a small first step'],
  },
  {
    id: 'lead-2',
    category: 'Leadership',
    title: 'Saying No Professionally',
    prompt: 'Explain how to turn down an unrealistic deadline or request while keeping trust strong.',
    suggestedSeconds: 60,
    tips: ['Acknowledge the priority', 'State the constraint clearly', 'Offer an alternative'],
  },
  {
    id: 'life-1',
    category: 'Daily Life',
    title: 'A Habit That Changed Your Routine',
    prompt: 'Describe one daily habit you built and how it improved your focus, health, or communication.',
    suggestedSeconds: 60,
    tips: ['Share the before and after', 'Explain how you stayed consistent', 'Keep your tone conversational'],
  },
  {
    id: 'tech-3',
    category: 'Science & Tech',
    title: 'Voice Interfaces vs. Screens',
    prompt: 'Will voice-first AI replace traditional screens for everyday tasks? Share your perspective.',
    suggestedSeconds: 75,
    tips: ['Compare speed vs privacy', 'Give 1-2 real examples', 'Conclude with a clear prediction'],
  },
];

export const SAMPLE_DEMO_SPEECH = {
  promptTitle: 'AI in Customer Communication',
  durationSeconds: 38,
  transcript:
    "Um, hi everyone, today I want to talk about how AI communication tools is really helping customers speak better. Basically, when a user record their voice, uh, sometimes they does not notice their wrong pronunciation on words like comfortable or entrepreneur or definitely. Like, the speaker might speak very fast and they was making grammar mistakes, you know, like saying he don't know or there is many problems. Actually, if the app can give feedback on what the speaker spoke about and suggest improvements, it will be a huge help for interviews and daily meetings.",
};

const PRONUNCIATION_DICTIONARY = {
  pronunciation: {
    ipa: '/prəˌnʌn.siˈeɪ.ʃən/',
    phonetic: 'pruh-nun-see-AY-shun',
    commonMistake: 'Often mispronounced as "pro-noun-ciation"',
    tip: 'Use "nun" (not "noun") in the second syllable.',
  },
  comfortable: {
    ipa: '/ˈkʌmf.tə.bəl/',
    phonetic: 'KUMF-tuh-bul',
    commonMistake: 'Often over-enunciated as "com-for-ta-ble"',
    tip: 'Blend into 3 syllables: KUMF-tuh-bul.',
  },
  definitely: {
    ipa: '/ˈdef.ɪ.nət.li/',
    phonetic: 'DEF-uh-nit-lee',
    commonMistake: 'Often slurred as "def-in-ate-ly"',
    tip: 'Keep the middle "i" short and crisp.',
  },
  entrepreneur: {
    ipa: '/ˌɒn.trə.prəˈnɜːr/',
    phonetic: 'on-truh-pruh-NUR',
    commonMistake: 'Often mispronounced as "en-tre-pre-noo-er"',
    tip: 'Start with "on" and stress the final "NUR".',
  },
  specific: {
    ipa: '/spəˈsɪf.ɪk/',
    phonetic: 'spuh-SIF-ik',
    commonMistake: 'Sometimes confused with "pacific"',
    tip: 'Start clearly with the "sp" consonant cluster.',
  },
  especially: {
    ipa: '/ɪˈspeʃ.əl.i/',
    phonetic: 'ih-SPESH-uh-lee',
    commonMistake: 'Often mispronounced as "ex-pecially"',
    tip: 'No "k" sound at the start—use "eh-spesh".',
  },
  probably: {
    ipa: '/ˈprɒb.ə.bli/',
    phonetic: 'PROB-uh-blee',
    commonMistake: 'Often slurred into "probly" or "prolly"',
    tip: 'Articulate the middle "b" lightly.',
  },
  environment: {
    ipa: '/ɪnˈvaɪ.rən.mənt/',
    phonetic: 'in-VY-run-munt',
    commonMistake: 'Often drops the first "n" ("enviro-ment")',
    tip: 'Include the subtle "n" before "munt".',
  },
  government: {
    ipa: '/ˈɡʌv.ən.mənt/',
    phonetic: 'GUV-urn-munt',
    commonMistake: 'Often drops the first "n" ("gover-ment")',
    tip: 'Sound out "urn" before "munt".',
  },
  schedule: {
    ipa: '/ˈskedʒ.uːl/',
    phonetic: 'SKEJ-ool',
    commonMistake: 'Inconsistent "sk" vs "sh" blending',
    tip: 'Keep the "j" sound crisp in the middle.',
  },
  colleague: {
    ipa: '/ˈkɒl.iːɡ/',
    phonetic: 'KOL-eeg',
    commonMistake: 'Often confused with "college"',
    tip: 'Long "ee" sound at the end, ending in hard "g".',
  },
  strategy: {
    ipa: '/ˈstræt.ə.dʒi/',
    phonetic: 'STRAT-uh-jee',
    commonMistake: 'Often rushed as "stra-jee"',
    tip: 'Pronounce all 3 syllables clearly.',
  },
  technology: {
    ipa: '/tekˈnɒl.ə.dʒi/',
    phonetic: 'tek-NOL-uh-jee',
    commonMistake: 'Stress placed on first syllable instead of second',
    tip: 'Stress the second syllable: tek-NOL-uh-jee.',
  },
  communication: {
    ipa: '/kəˌmjuː.nɪˈkeɪ.ʃən/',
    phonetic: 'kuh-myoo-ni-KAY-shun',
    commonMistake: 'Dropping the "yoo" glide after "m"',
    tip: 'Say "myoo" clearly and stress "KAY".',
  },
};

const FILLER_WORDS = [
  'um',
  'uh',
  'umm',
  'uhh',
  'like',
  'you know',
  'basically',
  'actually',
  'literally',
  'i mean',
  'sort of',
  'kind of',
];

const GRAMMAR_RULES = [
  {
    pattern: /\b(he|she|it)\s+don't\b/gi,
    replace: (_, subj) => `${subj} doesn't`,
    rule: 'Subject-Verb Agreement',
    explanation: 'Third-person singular subjects (he, she, it) take "doesn\'t", not "don\'t".',
  },
  {
    pattern: /\b(they|we|you)\s+was\b/gi,
    replace: (_, subj) => `${subj} were`,
    rule: 'Subject-Verb Agreement',
    explanation: 'Plural subjects and "you" require "were" instead of "was".',
  },
  {
    pattern: /\b(tools|features|apps|people|customers|users)\s+is\b/gi,
    replace: (_, subj) => `${subj} are`,
    rule: 'Plural Verb Agreement',
    explanation: 'Plural nouns take "are" instead of "is".',
  },
  {
    pattern: /\bthere\s+is\s+(many|several|multiple|a lot of|some)\b/gi,
    replace: (_, quant) => `there are ${quant}`,
    rule: 'Existential Agreement',
    explanation: 'Use "there are" when followed by plural quantifiers like "many" or "several".',
  },
  {
    pattern: /\b(a\s+user|a\s+customer|the\s+speaker|it|she|he)\s+(record|need|want|make|give|provide|identify|suggest)\b/gi,
    replace: (_, subj, verb) => `${subj} ${verb}s`,
    rule: 'Third-Person Singular Verb',
    explanation: 'Singular third-person subjects require an "-s" ending on present-tense verbs.',
  },
  {
    pattern: /\bthey\s+does\s+not\b/gi,
    replace: 'they do not',
    rule: 'Subject-Verb Agreement',
    explanation: '"They" takes "do not" rather than "does not".',
  },
  {
    pattern: /\b(should|could|would|might)\s+of\b/gi,
    replace: (_, modal) => `${modal} have`,
    rule: 'Modal Auxiliary',
    explanation: 'Use "have" (e.g., "should have"), not "of", after modal verbs.',
  },
  {
    pattern: /\balot\b/gi,
    replace: 'a lot',
    rule: 'Spelling & Word Boundary',
    explanation: '"A lot" is always written as two separate words.',
  },
  {
    pattern: /\bmore\s+(better|easier|faster|clearer)\b/gi,
    replace: (_, comp) => comp,
    rule: 'Double Comparative',
    explanation: 'Avoid pairing "more" with "-er" comparatives (just say "better" or "clearer").',
  },
  {
    pattern: /\bi\b/g,
    replace: 'I',
    rule: 'Capitalization',
    explanation: 'The pronoun "I" is always capitalized.',
  },
];

function cleanSpacesAndPunctuation(text) {
  return text
    .replace(/\s+/g, ' ')
    .replace(/\s+([,.!?])/g, '$1')
    .replace(/(^\w|[.!?]\s+\w)/g, (c) => c.toUpperCase())
    .trim();
}

function analyzePronunciation(transcript, wordTimings) {
  const issues = [];
  const seen = new Set();
  const words = transcript.toLowerCase().replace(/[^a-z'\s-]/g, '').split(/\s+/).filter(Boolean);

  for (const wt of wordTimings) {
    const clean = wt.word.toLowerCase().replace(/[^a-z'-]/g, '');
    if (!clean || seen.has(clean)) continue;
    if (wt.confidence > 0 && wt.confidence < 0.78) {
      const dict = PRONUNCIATION_DICTIONARY[clean];
      seen.add(clean);
      issues.push({
        word: clean,
        heardAs: `Low recognition confidence (${Math.round(wt.confidence * 100)}%)`,
        correctPronunciation: dict ? dict.phonetic : clean.toUpperCase(),
        ipa: dict ? dict.ipa : `/${clean}/`,
        reason: dict
          ? `${dict.commonMistake}. ${dict.tip}`
          : 'Speech recognizer flagged unclear articulation or vowel blending on this word.',
        severity: wt.confidence < 0.6 ? 'high' : 'medium',
      });
    }
  }

  for (const w of words) {
    if (seen.has(w)) continue;
    const dict = PRONUNCIATION_DICTIONARY[w];
    if (dict) {
      seen.add(w);
      issues.push({
        word: w,
        heardAs: `Spoken as "${w}" — verify stress & syllables`,
        correctPronunciation: dict.phonetic,
        ipa: dict.ipa,
        reason: `${dict.commonMistake}. Tip: ${dict.tip}`,
        severity: 'medium',
      });
    }
  }

  return issues.slice(0, 8);
}

function analyzeGrammar(transcript) {
  const issues = [];
  let improved = transcript;

  for (const rule of GRAMMAR_RULES) {
    const matches = improved.match(rule.pattern);
    if (matches && matches.length > 0) {
      for (const m of matches.slice(0, 3)) {
        const replaced = m.replace(rule.pattern, rule.replace);
        if (m !== replaced) {
          issues.push({
            original: m,
            corrected: replaced,
            rule: rule.rule,
            explanation: rule.explanation,
          });
        }
      }
      improved = improved.replace(rule.pattern, rule.replace);
    }
  }

  const fillerRegex = new RegExp(
    `\\b(${FILLER_WORDS.map((f) => f.replace(/\s+/g, '\\s+')).join('|')})\\b,?`,
    'gi'
  );
  improved = improved.replace(fillerRegex, '');
  improved = cleanSpacesAndPunctuation(improved);

  return { issues, improved };
}

function analyzeDeliveryMistakes(transcript, wpm) {
  const mistakes = [];
  const lower = transcript.toLowerCase();

  const foundFillers = {};
  for (const filler of FILLER_WORDS) {
    const regex = new RegExp(`\\b${filler.replace(/\s+/g, '\\s+')}\\b`, 'gi');
    const matches = lower.match(regex);
    if (matches && matches.length > 0) {
      foundFillers[filler] = matches.length;
    }
  }
  const totalFillers = Object.values(foundFillers).reduce((a, b) => a + b, 0);
  if (totalFillers > 0) {
    mistakes.push({
      type: 'filler',
      label: 'Filler Words Detected',
      count: totalFillers,
      examples: Object.entries(foundFillers).map(([k, v]) => `"${k}" (${v}x)`),
      advice: 'Replace filler words with a silent 0.5-second pause to sound more authoritative.',
    });
  }

  const repMatches = lower.match(/\b(\w+)\s+\1\b/gi) || [];
  if (repMatches.length > 0) {
    mistakes.push({
      type: 'repetition',
      label: 'Repeated Words',
      count: repMatches.length,
      examples: repMatches.slice(0, 4),
      advice: 'Slow down slightly between clauses so your thoughts stay ahead of your words.',
    });
  }

  if (wpm > 175) {
    mistakes.push({
      type: 'pacing',
      label: 'Speaking Too Fast',
      count: wpm,
      examples: [`${wpm} WPM (ideal: 125–155 WPM)`],
      advice: 'Pause after key points so listeners can absorb your message.',
    });
  } else if (wpm > 0 && wpm < 95) {
    mistakes.push({
      type: 'pacing',
      label: 'Pacing Too Slow / Hesitant',
      count: wpm,
      examples: [`${wpm} WPM (ideal: 125–155 WPM)`],
      advice: 'Connect phrases more fluidly and reduce mid-sentence hesitations.',
    });
  }

  return mistakes;
}

function buildTopicBreakdown(transcript, promptTitle) {
  const sentences = transcript
    .split(/[.!?]+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 10);

  const stopWords = new Set([
    'the', 'and', 'that', 'this', 'with', 'for', 'you', 'your', 'are', 'was',
    'were', 'have', 'has', 'had', 'not', 'but', 'what', 'when', 'how', 'can',
    'will', 'about', 'they', 'their', 'from', 'just', 'like', 'really', 'very',
    'want', 'talk', 'today', 'basically', 'actually', 'know', 'some', 'more',
  ]);

  const freq = {};
  const words = transcript.toLowerCase().replace(/[^a-z\s]/g, '').split(/\s+/);
  for (const w of words) {
    if (w.length > 3 && !stopWords.has(w)) {
      freq[w] = (freq[w] || 0) + 1;
    }
  }
  const keywords = Object.entries(freq)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map(([w]) => w);

  const detectedTopic =
    promptTitle && promptTitle !== 'Free Speak'
      ? promptTitle
      : keywords.length > 0
      ? `Discussion on ${keywords.slice(0, 3).join(', ')}`
      : 'General Communication';

  const keyPointsCovered =
    sentences.length > 0
      ? sentences.slice(0, 4).map((s) => cleanSpacesAndPunctuation(s))
      : ['Short spoken response captured.'];

  const executiveSummary =
    sentences.length > 1
      ? `The speaker addressed "${detectedTopic}", covering ${sentences.length} main thoughts centered around ${keywords.slice(0, 3).join(', ') || 'the core prompt'}.`
      : `The speaker shared a brief statement on "${detectedTopic}".`;

  const strengths = [];
  if (words.length >= 40) strengths.push('Good elaboration and willingness to expand on the topic.');
  if (keywords.length >= 3) strengths.push(`Clear thematic focus around: ${keywords.slice(0, 3).join(', ')}.`);
  if (strengths.length === 0) strengths.push('Concise and direct delivery.');

  return {
    detectedTopic,
    executiveSummary,
    keyPointsCovered,
    keywords,
    toneAndStyle: words.length > 60 ? 'Conversational & Explanatory' : 'Concise & Direct',
    strengths,
  };
}

function buildTopicImprovements(transcript, topicBreakdown) {
  const improvements = [
    {
      title: 'Use the PREP Structure (Point → Reason → Example → Point)',
      description: `When speaking about "${topicBreakdown.detectedTopic}", open with a 1-sentence thesis, back it up with one concrete real-world example, and restate your takeaway at the end.`,
      exampleRewrite: `Key takeaway: "${topicBreakdown.keywords[0] || 'Clear communication'} matters most when..." followed by a specific 15-second story.`,
    },
    {
      title: 'Add Specific Evidence or Numbers',
      description:
        'Listeners remember concrete details far better than general claims. Include a metric, timeframe, or specific customer scenario to make your point persuasive.',
    },
    {
      title: 'Upgrade Weak Transitions',
      description:
        'Replace casual connectors ("basically", "like", "you know") with intentional signposts such as "First,", "For example,", and "As a result,".',
    },
  ];

  if (transcript.split(/\s+/).length < 45) {
    improvements.push({
      title: 'Expand Your Topic Depth',
      description:
        'Your response was brief. Try adding a counter-perspective or addressing "Why does this matter to the audience right now?" to add 20–30 seconds of high-value substance.',
    });
  }

  return improvements;
}

export function analyzeLocally({
  transcript,
  wordTimings = [],
  durationSeconds,
  mode,
  promptTitle,
  audioUrl,
}) {
  const words = transcript.trim().split(/\s+/).filter(Boolean);
  const wordCount = words.length;
  const safeDuration = Math.max(durationSeconds, 1);
  const wordsPerMinute = Math.round((wordCount / safeDuration) * 60);

  const pronunciationIssues = analyzePronunciation(transcript, wordTimings);
  const { issues: grammarIssues, improved: improvedTranscript } = analyzeGrammar(transcript);
  const deliveryMistakes = analyzeDeliveryMistakes(transcript, wordsPerMinute);
  const topicBreakdown = buildTopicBreakdown(transcript, promptTitle);
  const topicImprovements = buildTopicImprovements(transcript, topicBreakdown);

  const fillerCount = deliveryMistakes
    .filter((m) => m.type === 'filler')
    .reduce((acc, m) => acc + m.count, 0);
  const repetitionCount = deliveryMistakes
    .filter((m) => m.type === 'repetition')
    .reduce((acc, m) => acc + m.count, 0);

  // Dynamic Pronunciation Score (uses SpeechRecognition confidence + issue density + articulation depth)
  const validConf = wordTimings.filter((w) => typeof w.confidence === 'number' && w.confidence > 0);
  const avgConfidence = validConf.length
    ? validConf.reduce((sum, w) => sum + w.confidence, 0) / validConf.length
    : 0.88;
  const avgWordLen = wordCount
    ? words.reduce((sum, w) => sum + w.replace(/[^a-zA-Z]/g, '').length, 0) / wordCount
    : 4;
  const pronBase = Math.round(avgConfidence * 100);
  const pronComplexityBonus = Math.min(6, Math.max(0, Math.round((avgWordLen - 4) * 3)));
  const pronunciationScore = Math.max(
    40,
    Math.min(99, pronBase + pronComplexityBonus - pronunciationIssues.length * 6)
  );

  // Dynamic Grammar Score (error density + vocabulary diversity + sentence structure)
  const cleanWords = words.map((w) => w.toLowerCase().replace(/[^a-z]/g, '')).filter(Boolean);
  const uniqueRatio = cleanWords.length ? new Set(cleanWords).size / cleanWords.length : 0.5;
  const grammarDensityPenalty = (grammarIssues.length / Math.max(wordCount, 10)) * 180;
  const lengthAdjustment = wordCount < 15 ? -12 : wordCount < 30 ? -5 : 0;
  const vocabBonus = Math.round(Math.min(8, uniqueRatio * 10));
  const grammarScore = Math.max(
    40,
    Math.min(99, Math.round(90 + vocabBonus + lengthAdjustment - grammarDensityPenalty))
  );

  // Dynamic Clarity & Fluency Score (filler density + pacing + substance)
  const fillerRatioPenalty = (fillerCount / Math.max(wordCount, 10)) * 160;
  const pacePenalty =
    wordsPerMinute > 170
      ? Math.min(18, Math.round((wordsPerMinute - 165) * 0.4))
      : wordsPerMinute < 100
      ? Math.min(18, Math.round((105 - wordsPerMinute) * 0.35))
      : 0;
  const substanceBonus = wordCount >= 50 ? 4 : wordCount >= 25 ? 0 : -10;
  const clarityScore = Math.max(
    40,
    Math.min(
      99,
      Math.round(94 + substanceBonus - fillerRatioPenalty - repetitionCount * 5 - pacePenalty)
    )
  );

  const overallScore = Math.round((pronunciationScore + grammarScore + clarityScore) / 3);

  return {
    id: `rep-${Date.now()}`,
    createdAt: new Date().toISOString(),
    mode,
    promptTitle,
    durationSeconds: safeDuration,
    wordCount,
    wordsPerMinute,
    overallScore,
    clarityScore,
    grammarScore,
    pronunciationScore,
    rawTranscript: transcript.trim(),
    improvedTranscript,
    audioUrl,
    pronunciationIssues,
    grammarIssues,
    deliveryMistakes,
    topicBreakdown,
    topicImprovements,
    analyzedBy: 'local-engine',
  };
}

export async function analyzeWithGemini({
  apiKey,
  transcript,
  audioBase64,
  audioMimeType,
  durationSeconds,
  mode,
  promptTitle,
  audioUrl,
}) {
  const localFallback = analyzeLocally({
    transcript,
    wordTimings: [],
    durationSeconds,
    mode,
    promptTitle,
    audioUrl,
  });

  const systemPrompt = `You are an expert speech, pronunciation, grammar, and communication coach.
Analyze the speaker's submission on the topic "${promptTitle}".
Return ONLY valid JSON matching this exact schema:
{
  "improvedTranscript": "string",
  "pronunciationScore": number,
  "grammarScore": number,
  "clarityScore": number,
  "pronunciationIssues": [{"word": "string", "heardAs": "string", "correctPronunciation": "string", "ipa": "string", "reason": "string", "severity": "high|medium|low"}],
  "grammarIssues": [{"original": "string", "corrected": "string", "rule": "string", "explanation": "string"}],
  "topicBreakdown": {
    "detectedTopic": "string",
    "executiveSummary": "string",
    "keyPointsCovered": ["string"],
    "keywords": ["string"],
    "toneAndStyle": "string",
    "strengths": ["string"]
  },
  "topicImprovements": [{"title": "string", "description": "string", "exampleRewrite": "string"}]
}`;

  const parts = [{ text: `${systemPrompt}\n\nSpeaker Transcript:\n${transcript}` }];

  if (audioBase64 && audioMimeType) {
    parts.push({
      inlineData: {
        mimeType: audioMimeType,
        data: audioBase64,
      },
    });
  }

  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(
      apiKey
    )}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts }],
        generationConfig: { responseMimeType: 'application/json' },
      }),
    }
  );

  if (!response.ok) {
    throw new Error(`Gemini API error (${response.status})`);
  }

  const data = await response.json();
  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) throw new Error('Empty response from Gemini');

  const parsed = JSON.parse(text);
  const pScore = Number(parsed.pronunciationScore ?? localFallback.pronunciationScore);
  const gScore = Number(parsed.grammarScore ?? localFallback.grammarScore);
  const cScore = Number(parsed.clarityScore ?? localFallback.clarityScore);

  return {
    ...localFallback,
    improvedTranscript: parsed.improvedTranscript || localFallback.improvedTranscript,
    pronunciationScore: pScore,
    grammarScore: gScore,
    clarityScore: cScore,
    overallScore: Math.round((pScore + gScore + cScore) / 3),
    pronunciationIssues: parsed.pronunciationIssues || localFallback.pronunciationIssues,
    grammarIssues: parsed.grammarIssues || localFallback.grammarIssues,
    topicBreakdown: parsed.topicBreakdown || localFallback.topicBreakdown,
    topicImprovements: parsed.topicImprovements || localFallback.topicImprovements,
    analyzedBy: 'gemini-ai',
  };
}
