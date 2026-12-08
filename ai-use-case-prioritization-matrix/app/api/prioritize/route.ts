import Anthropic from '@anthropic-ai/sdk'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const SYSTEM_PROMPT = `You are a senior AI transformation advisor with deep experience helping enterprises prioritize 
AI investments. You give direct, specific advice grounded in the actual scores and data 
provided — not generic recommendations. You understand that sequencing AI investments is as 
important as selecting them, and that quick wins matter enormously for building organizational 
momentum. You know that high-risk use cases in regulated industries (financial services, 
healthcare) require special treatment regardless of their impact score.`

interface IncomingUseCase {
  rank: number
  name: string
  businessImpact: number
  feasibility: number
  risk: number
  strategicAlignment: number
  weightedScore: number
  quadrant: string
  recommendedPhase: number
  proofPoints?: string
  regulatoryNote?: string
}

function buildUserPrompt(useCases: IncomingUseCase[]): string {
  const lines = useCases
    .map(
      (u) =>
        `${u.rank}. ${u.name}\n` +
        `   Scores — Impact: ${u.businessImpact}/5, Feasibility: ${u.feasibility}/5, Risk: ${u.risk}/5 (5 = lowest risk), Strategic Alignment: ${u.strategicAlignment}/5\n` +
        `   Weighted score: ${u.weightedScore.toFixed(2)}/5 · Quadrant: ${u.quadrant} · Recommended Phase: ${u.recommendedPhase}\n` +
        (u.proofPoints ? `   Proof point: ${u.proofPoints}\n` : '') +
        (u.regulatoryNote ? `   Regulatory note: ${u.regulatoryNote}\n` : ''),
    )
    .join('\n')

  return `Here is a portfolio of AI use cases that an enterprise team has scored and ranked. The weighting is Business Impact 35%, Feasibility 25%, Risk 20%, Strategic Alignment 20%. Risk is scored so that a higher number means lower risk.

${lines}

Produce the following, specific to these actual scores and proof points (not generic):

1. overallAssessment: 3-4 sentences. What does this portfolio tell us about the organization's AI opportunity, and what should leadership take away?

2. topThreeRationale: For the top 3 ranked use cases, one paragraph each explaining why it deserves priority, what success looks like, and what the critical dependencies are. Reference the specific scores and proof points.

3. riskFlag: Identify the single highest-risk use case (the lowest risk score) and explain what the organization should know before pursuing it.

Respond with ONLY a JSON object, no markdown fences, with exactly these keys:
{
  "overallAssessment": string,
  "topThreeRationale": [{ "name": string, "rationale": string }],
  "riskFlag": { "name": string, "rationale": string }
}`
}

export async function POST(req: Request) {
  const apiKey = process.env.ANTHROPIC_API_KEY
  if (!apiKey) {
    return new Response(
      'ANTHROPIC_API_KEY is not configured on the server.',
      { status: 500 },
    )
  }

  let useCases: IncomingUseCase[]
  try {
    const body = await req.json()
    useCases = body.useCases
    if (!Array.isArray(useCases) || useCases.length === 0) {
      return new Response('No use cases provided.', { status: 400 })
    }
  } catch {
    return new Response('Invalid request body.', { status: 400 })
  }

  const client = new Anthropic({ apiKey })
  const model = process.env.ANTHROPIC_MODEL || 'claude-sonnet-4-6'

  const encoder = new TextEncoder()
  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      try {
        const messageStream = client.messages.stream({
          model,
          max_tokens: 2048,
          system: SYSTEM_PROMPT,
          messages: [{ role: 'user', content: buildUserPrompt(useCases) }],
        })

        messageStream.on('text', (text) => {
          controller.enqueue(encoder.encode(text))
        })

        await messageStream.finalMessage()
        controller.close()
      } catch (err) {
        const msg =
          err instanceof Error ? err.message : 'Failed to generate recommendations.'
        controller.enqueue(encoder.encode(`\n[error] ${msg}`))
        controller.error(err)
      }
    },
  })

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'no-cache, no-transform',
    },
  })
}
