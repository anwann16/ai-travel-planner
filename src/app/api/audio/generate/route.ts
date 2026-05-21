import { NextRequest, NextResponse } from "next/server";
import { MiMoClient, MODELS, PROMPTS } from "@/lib/mimo-client";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { location, description, voice } = body;

    const client = new MiMoClient();

    // First generate the narration text
    const narrationResponse = await client.chat({
      model: MODELS.REASONING,
      messages: [
        { role: "system", content: PROMPTS.AUDIO_GUIDE },
        {
          role: "user",
          content: `Create an engaging 2-3 minute audio guide narration for: ${location}.
${description ? `Description: ${description}` : ""}

Include:
- Brief historical or cultural context
- Key highlights and what to look for
- Interesting facts or stories
- Practical tips for visitors`,
        },
      ],
      temperature: 0.7,
      max_tokens: 1024,
    });

    const narrationText = narrationResponse.choices[0].message.content;

    // Then convert to audio
    const audioBuffer = await client.tts(narrationText, voice || "alloy");

    return new NextResponse(audioBuffer, {
      headers: {
        "Content-Type": "audio/mpeg",
        "X-Token-Usage-Input": narrationResponse.usage.prompt_tokens.toString(),
        "X-Token-Usage-Output": narrationResponse.usage.completion_tokens.toString(),
      },
    });
  } catch (error) {
    console.error("Audio generation error:", error);
    return NextResponse.json(
      { error: "Failed to generate audio" },
      { status: 500 }
    );
  }
}
