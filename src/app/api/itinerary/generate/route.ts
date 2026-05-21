import { NextRequest, NextResponse } from "next/server";
import { MiMoClient, MODELS, PROMPTS } from "@/lib/mimo-client";
import type { Trip, ItineraryDay, Activity } from "@/lib/types";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { destination, startDate, endDate, budget, travelers, style, interests, constraints } = body;

    const client = new MiMoClient();

    const userPrompt = `Plan a ${style} trip to ${destination} from ${startDate} to ${endDate} for ${travelers} traveler(s).
Budget: ${budget.amount} ${budget.currency} total.
Interests: ${interests.join(", ")}.
${constraints ? `Constraints: ${constraints.join(", ")}.` : ""}

Generate a complete day-by-day itinerary with:
- Activities with time slots, locations, and estimated costs
- Meal suggestions for breakfast, lunch, dinner
- Travel tips for each day
- Total estimated budget breakdown`;

    const response = await client.chat({
      model: MODELS.REASONING,
      messages: [
        { role: "system", content: PROMPTS.ITINERARY },
        { role: "user", content: userPrompt },
      ],
      temperature: 0.7,
      max_tokens: 8192,
      thinking: { enabled: true },
    });

    const content = response.choices[0].message.content;

    // Parse the itinerary from the response
    const trip: Partial<Trip> = {
      id: `trip_${Date.now()}`,
      destination,
      startDate,
      endDate,
      budget,
      travelers,
      style,
      interests,
      status: "planning",
      createdAt: new Date().toISOString(),
    };

    return NextResponse.json({
      trip,
      itinerary: content,
      tokenUsage: {
        input: response.usage.prompt_tokens,
        output: response.usage.completion_tokens,
        total: response.usage.total_tokens,
      },
    });
  } catch (error) {
    console.error("Itinerary generation error:", error);
    return NextResponse.json(
      { error: "Failed to generate itinerary" },
      { status: 500 }
    );
  }
}
