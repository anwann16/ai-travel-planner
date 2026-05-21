import { NextRequest, NextResponse } from "next/server";
import { MiMoClient, MODELS, PROMPTS, PLUGINS } from "@/lib/mimo-client";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { type, query, budget } = body;

    const client = new MiMoClient();

    let searchPrompt = "";
    if (type === "flight") {
      searchPrompt = `Find current flight prices from ${query.origin} to ${query.destination} on ${query.departDate}${query.returnDate ? ` returning ${query.returnDate}` : ""} for ${query.passengers} passenger(s).${budget ? ` Budget: max ${budget.max} ${budget.currency}.` : ""}`;
    } else if (type === "hotel") {
      searchPrompt = `Find current hotel prices in ${query.destination} for ${query.checkIn} to ${query.checkOut}, ${query.rooms} room(s).${budget ? ` Budget: max ${budget.max} ${budget.currency} per night.` : ""}`;
    } else {
      searchPrompt = `Find current prices for: ${query.name} in ${query.location} on ${query.date}.${budget ? ` Budget: max ${budget.max} ${budget.currency}.` : ""}`;
    }

    const response = await client.chat({
      model: MODELS.WEB_SEARCH,
      messages: [
        { role: "system", content: PROMPTS.PRICE_FINDER },
        { role: "user", content: searchPrompt },
      ],
      temperature: 0.3,
      max_tokens: 2048,
      tools: [PLUGINS.WEB_SEARCH],
    });

    const content = response.choices[0].message.content;

    return NextResponse.json({
      results: content,
      tokenUsage: {
        input: response.usage.prompt_tokens,
        output: response.usage.completion_tokens,
        total: response.usage.total_tokens,
      },
    });
  } catch (error) {
    console.error("Price search error:", error);
    return NextResponse.json(
      { error: "Failed to search prices" },
      { status: 500 }
    );
  }
}
