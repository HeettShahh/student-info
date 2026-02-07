// Smart recommendation engine with AI-ready stubs
// Currently uses keyword/tag matching; can be swapped for real AI calls

export interface MatchScore {
  id: string;
  score: number;
  reasons: string[];
}

// Simple TF-IDF-like keyword matching
function tokenize(text: string): string[] {
  return text.toLowerCase().replace(/[^a-z0-9\s]/g, '').split(/\s+/).filter(Boolean);
}

function cosineSimilarity(a: string[], b: string[]): number {
  const setA = new Set(a);
  const setB = new Set(b);
  const intersection = [...setA].filter(x => setB.has(x));
  if (setA.size === 0 || setB.size === 0) return 0;
  return intersection.length / Math.sqrt(setA.size * setB.size);
}

export function getJobSimilarity(
  sourceJob: { title: string; skills: string[]; description: string },
  candidateJobs: { id: string; title: string; skills: string[]; description: string }[]
): MatchScore[] {
  const sourceTokens = [
    ...tokenize(sourceJob.title),
    ...sourceJob.skills.map(s => s.toLowerCase()),
    ...tokenize(sourceJob.description),
  ];

  return candidateJobs
    .map(job => {
      const jobTokens = [
        ...tokenize(job.title),
        ...job.skills.map(s => s.toLowerCase()),
        ...tokenize(job.description),
      ];
      const score = cosineSimilarity(sourceTokens, jobTokens);
      const matchedSkills = sourceJob.skills.filter(s =>
        job.skills.some(js => js.toLowerCase() === s.toLowerCase())
      );
      const reasons: string[] = [];
      if (matchedSkills.length > 0) reasons.push(`Matching skills: ${matchedSkills.join(', ')}`);
      if (job.title.toLowerCase().includes(sourceJob.title.split(' ')[0].toLowerCase()))
        reasons.push('Similar role');
      return { id: job.id, score, reasons };
    })
    .sort((a, b) => b.score - a.score);
}

export function getCommunityRecommendations(
  userSkills: string[],
  userInterests: string[],
  communities: { id: string; tags: string[]; name: string }[]
): MatchScore[] {
  const userTokens = [...userSkills.map(s => s.toLowerCase()), ...userInterests.map(i => i.toLowerCase())];
  return communities
    .map(c => {
      const cTokens = [...c.tags.map(t => t.toLowerCase()), ...tokenize(c.name)];
      const score = cosineSimilarity(userTokens, cTokens);
      const matched = userSkills.filter(s => c.tags.some(t => t.toLowerCase() === s.toLowerCase()));
      return {
        id: c.id,
        score,
        reasons: matched.length > 0 ? [`Matches your skills: ${matched.join(', ')}`] : ['Related to your interests'],
      };
    })
    .sort((a, b) => b.score - a.score);
}

// AI-ready stub: Replace this with actual API call to Lovable AI
export async function getAIRecommendations(
  _context: { userProfile: any; items: any[]; type: 'jobs' | 'communities' | 'connections' }
): Promise<MatchScore[]> {
  // TODO: Integrate with Lovable AI Gateway
  // const response = await fetch(`${SUPABASE_URL}/functions/v1/recommendations`, {
  //   method: 'POST',
  //   body: JSON.stringify(context),
  // });
  // return response.json();
  console.log('[AI-Ready] Recommendation engine stub called - using local algorithm');
  return [];
}
