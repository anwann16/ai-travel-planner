import { NextRequest, NextResponse } from "next/server";
import { MiMoClient, MODELS, PROMPTS } from "@/lib/mimo-client";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { image, context } = body;

    const client = new MiMoClient();

    const response = await client.chat({
      model: MODELS.MULTIMODAL,
      messages: [
        { role: "system", content: PROMPTS.PHOTO_ANALYZER },
        {
          role: "user",
          content: [
            {
              type: "image_url",
              image_url: { url: image },
            },
            {
              type: "text",
              text: context || "Analyze this travel photo. What is this place?",
            },
          ],
        },
      ],
      temperature: 0.5,
      max_tokens: 2048,
    });

    const content = response.choices[0].message.content;

    return NextResponse.json({
      analysis: content,
      tokenUsage: {
        input: response.usage.prompt_tokens,
        output: response.usage.completion_tokens,
        total: response.usage.total_tokens,
      },
    });
  } catch (error) {
    console.error("Photo analysis error:", error);
    return NextResponse.json(
      { error: "Failed to analyze photo" },
      { status: 500 }
    );
  }
}
