import { NextResponse } from 'next/server';
import { SearchLogPayloadSchema } from '@/lib/log-schema';
import { checkRateLimit } from '@/lib/rate-limit';

const MAX_BODY_BYTES = 2048;

export async function POST(request: Request): Promise<NextResponse> {
  try {
    const contentLength = request.headers.get('content-length');
    if (contentLength && Number(contentLength) > MAX_BODY_BYTES) {
      return NextResponse.json({ error: 'Payload too large' }, { status: 400 });
    }

    const rawBody = await request.text();
    if (Buffer.byteLength(rawBody, 'utf8') > MAX_BODY_BYTES) {
      return NextResponse.json({ error: 'Payload exceeds 2 KB limit' }, { status: 400 });
    }

    let parsedJson: unknown;
    try {
      parsedJson = JSON.parse(rawBody);
    } catch {
      return NextResponse.json({ error: 'Invalid JSON payload' }, { status: 400 });
    }

    const validated = SearchLogPayloadSchema.safeParse(parsedJson);
    if (!validated.success) {
      return NextResponse.json({ error: 'Invalid log payload' }, { status: 400 });
    }

    const data = validated.data;

    // Enforce privacy rule server-side as well
    if (
      typeof data.query === 'string' &&
      (data.query.includes('@') || /\d{8,}/.test(data.query))
    ) {
      return new NextResponse(null, { status: 204 });
    }

    const rate = checkRateLimit(data.sessionId);
    if (!rate.allowed) {
      return NextResponse.json({ error: 'Rate limit exceeded' }, { status: 429 });
    }

    const logEntry = {
      tag: 'search_log',
      ts: new Date().toISOString(),
      type: data.type,
      sessionId: data.sessionId,
      query: data.query ?? null,
      resultCount: data.resultCount ?? null,
      intents: data.intents ?? [],
      route: data.route ?? null,
      position: data.position ?? null,
      latencyMs: data.latencyMs ?? null,
    };

    console.log(JSON.stringify(logEntry));

    return new NextResponse(null, { status: 204 });
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }
}
