import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const KEY = "admin-challenge-pass";
const ANSWER = "chinese";

const alreadyPassed = () => {
  try {
    return sessionStorage.getItem(KEY) === "1";
  } catch {
    return false;
  }
};

// A question only the owner can answer, asked once per browser session before
// the analytics are shown, on top of the admin sign-in.
export default function AdminChallenge({ children }) {
  const [passed, setPassed] = useState(alreadyPassed);
  const [answer, setAnswer] = useState("");
  const [error, setError] = useState(null);

  const submit = (event) => {
    event.preventDefault();
    if (answer.trim().toLowerCase() !== ANSWER) {
      setError("That is not the answer.");
      setAnswer("");
      return;
    }
    try {
      sessionStorage.setItem(KEY, "1");
    } catch {
      // storage unavailable: the question is simply asked again next time
    }
    setError(null);
    setPassed(true);
  };

  if (passed) return children;

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-6 font-body">
      <form onSubmit={submit} className="w-full max-w-sm rounded-2xl border border-border bg-card p-8">
        <h1 className="font-heading text-2xl">One question first</h1>
        <p className="mt-2 text-sm text-muted-foreground">Answer to open the analytics.</p>
        <div className="mt-6 space-y-2">
          <Label htmlFor="admin-answer">What am I?</Label>
          <Input
            id="admin-answer"
            value={answer}
            onChange={(event) => setAnswer(event.target.value)}
            className="h-12"
            autoFocus
            autoComplete="off"
            required
          />
        </div>
        {error && <p className="mt-3 text-sm text-destructive">{error}</p>}
        <Button type="submit" className="mt-5 h-12 w-full font-medium">
          Unlock
        </Button>
      </form>
    </div>
  );
}