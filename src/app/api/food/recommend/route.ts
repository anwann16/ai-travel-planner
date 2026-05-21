import { NextRequest, NextResponse } from "next/server";
import { MiMoClient, MODELS, PROMPTS, PLUGINS } from "@/lib/mimo-client";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { location, dietary, mealType, budget, preferences } = body;

    const client = new MiMoClient();

    const userPrompt = `Recommend local food and restaurants in ${location}.
Dietary requirements: ${dietary.length > 0 ? dietary.join(", ") : "none"}.
Meal type: ${mealType}.
Budget: ${budget}.
Preferences: ${preferences?.join(", ") || "any"}.

Include:
1. Must-try local dishes with descriptions and price ranges
2. Restaurant recommendations that match dietary needs
3. Cultural dining etiquette tips
4. Useful phrases in the local language for ordering`;

    const response = await client.chat({
      model: MODELS.REASONING,
      messages: [
        { role: "system", content: PROMPTS.FOOD_GUIDE },
        { role: "user", content: userPrompt },
      ],
      temperature: 0.7,
      max_tokens: 3072,
      tools: [PLUGINS.WEB_SEARCH],
    });

    const content = response.choices[0].message.content;

    return NextResponse.json({
      recommendations: content,
      tokenUsage: {
        input: response.usage.prompt_tokens,
        output: response.usage.completion_tokens,
        total: response.usage.total_tokens,
      },
    });
  } catch (error) {
    console.error("Food recommendation error:", error);
    return NextResponse.json(
      { error: "Failed to get food recommendations" },
      { status: 500 }
    );
  }
}
