import { NextRequest, NextResponse } from "next/server";
import { findAnswer, type Language } from "@/lib/knowledgeBase";
import { detectSkill, executeSkill, formatSkillResponse } from "@/lib/skills";

interface ConversationMessage {
  role: "user" | "assistant";
  content: string;
}

export async function POST(req: NextRequest) {
  try {
    const { messages, language } = await req.json();
    const lang: Language = language || "en";

    const lastMsg = (messages as ConversationMessage[]).filter((m) => m.role === "user").pop()?.content || "";
    const conversationLength = (messages as ConversationMessage[]).filter((m) => m.role === "user").length;

    // 1. Check for skill invocation first (takes priority)
    const skillMatch = detectSkill(lastMsg);
    if (skillMatch) {
      // Simulate API call delay
      await new Promise((resolve) => setTimeout(resolve, 500 + Math.random() * 500));

      const skillResult = executeSkill(skillMatch.skillId, skillMatch.entityId);
      const response = formatSkillResponse(skillResult, lang);

      return NextResponse.json({
        response,
        skillResult,
        matchedKBEntry: null,
        matchedCategory: `Skill: ${skillResult.skillName}`,
      });
    }

    // 2. Fall back to knowledge base
    await new Promise((resolve) => setTimeout(resolve, 300 + Math.random() * 500));

    const { answer, matchedEntry } = findAnswer(lastMsg, lang, conversationLength);

    return NextResponse.json({
      response: answer,
      skillResult: null,
      matchedKBEntry: matchedEntry?.id || null,
      matchedCategory: matchedEntry?.category || null,
    });
  } catch (error: unknown) {
    console.error("Chat API error:", error);
    return NextResponse.json(
      { error: "Failed to generate response" },
      { status: 500 }
    );
  }
}
