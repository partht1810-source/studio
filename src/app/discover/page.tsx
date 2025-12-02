import { AiAssistant } from "@/components/assistant/ai-assistant";
import { Sparkles } from "lucide-react";

export default function DiscoverPage() {
  return (
    <div className="container mx-auto py-8 px-4 md:px-6 h-full flex flex-col items-center justify-center">
      <div className="w-full max-w-2xl text-center">
        <Sparkles className="mx-auto h-16 w-16 text-primary animate-pulse" />
        <h1 className="font-headline text-5xl mt-4 mb-2">AI Assistant</h1>
        <p className="text-muted-foreground text-lg mb-8">
          Tell me what you're in the mood for, and I'll find the perfect tracks.
        </p>
        <AiAssistant />
      </div>
    </div>
  );
}
