"use client";

import { useActionState, useEffect, useRef } from "react";
import { getMusicSuggestion, type FormState } from "@/app/actions";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { CornerDownLeft, Sparkles, LoaderCircle } from "lucide-react";
import { useFormStatus } from "react-dom";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Separator } from "../ui/separator";

const initialState: FormState = {
  prompt: undefined,
  suggestion: undefined,
  error: undefined,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button
      type="submit"
      size="icon"
      className="absolute right-1 top-1 h-8 w-8"
      aria-label="Submit"
      disabled={pending}
    >
      {pending ? (
        <LoaderCircle className="animate-spin" />
      ) : (
        <CornerDownLeft />
      )}
    </Button>
  );
}

export function AiAssistant() {
  const [state, formAction] = useActionState(getMusicSuggestion, initialState);
  const formRef = useRef<HTMLFormElement>(null);
  
  useEffect(() => {
    if(!state.error && !state.suggestion) return;
    formRef.current?.reset();
  }, [state]);

  return (
    <div className="space-y-6">
      <form ref={formRef} action={formAction} className="relative">
        <Input
          name="prompt"
          placeholder="e.g., 'chill electronic music for studying'"
          className="pr-12 h-10 text-base"
        />
        <SubmitButton />
      </form>

      {state.error && <p className="text-destructive text-sm">{state.error}</p>}

      {state.suggestion && (
        <Card className="bg-muted/30 border-primary/20 text-left animate-in fade-in-50 slide-in-from-bottom-5 duration-500">
          <CardHeader>
            <CardTitle className="text-lg font-medium flex items-center gap-2">
              <Sparkles className="text-primary w-5 h-5" />
              Here's what I found for "{state.prompt}"
            </CardTitle>
          </CardHeader>
          <Separator className="mx-6 w-auto bg-primary/20" />
          <CardContent className="pt-6">
            <div className="prose prose-invert prose-sm max-w-none text-foreground whitespace-pre-wrap">
              {state.suggestion}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
