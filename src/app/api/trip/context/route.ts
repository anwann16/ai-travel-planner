import { NextRequest, NextResponse } from "next/server";
import { MiMoClient, MODELS, PROMPTS } from "@/lib/mimo-client";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { tripId, query, history } = body;

    const client = new MiMoClient();

    // Build conversation with full context (up to 1M tokens)
    const messages: { role: "system" | "user" | "assistant"; content: string }[] = [
      { role: "system", content: PROMPTS.TRIP_MEMORY },
    ];

    // Add conversation history
    if (history && Array.isArray(history)) {
      for (const msg of history.slice(-50)) {
        // Last 50 messages for context
        messages.push({
          role: msg.role,
          content: msg.content,
        });
      }
    }

    // Add current query
    messages.push({ role: "user", content: query });

    const response = await client.chat({
      model: MODELS.REASONING,
      messages,
      temperature: 0.6,
      max_tokens: 2048,
    });

    const content = response.choices[0].message.content;

    return NextResponse.json({
      answer: content,
      tokenUsage: {
        input: response.usage.prompt_tokens,
        output: response.usage.completion_tokens,
        total: response.usage.total_tokens,
      },
    });
  } catch (error) {
    console.error("Trip context error:", error);
    return NextResponse.json(
      { error: "Failed to process trip context" },
      { status: 500 }
    );
  }
}
