"use client";

import { signUp } from "@/lib/auth/client";
import { nextFromLocation } from "@/lib/auth/next";
import {
  Button,
  Column,
  Form,
  Input,
  Spinner,
} from "@once-ui-system/core";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { NewsletterOptIn } from "./NewsletterOptIn";

export function SignUpForm({ ...props }: React.ComponentPropsWithoutRef<"div">) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      const failed = await signUp(email, password, nextFromLocation());
      if (failed) throw new Error(failed);
      router.push(nextFromLocation());
    } catch (error: unknown) {
      setError(error instanceof Error ? error.message : "An error occurred");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Column fillWidth {...props}>
      <form onSubmit={handleSignUp}>
        <Column fillWidth gap="20">
          <Form density="stacked">
            <Input
              id="email"
              type="email"
              label="Email address"
              required
              error={error ? true : undefined}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <Input
              id="password"
              label="Password"
              required
              value={password}
              errorMessage={error}
              onChange={(e) => setPassword(e.target.value)}
              type="password"
            />
          </Form>
          <NewsletterOptIn />
          <Button fillWidth type="submit" disabled={isLoading}>
            {isLoading ? <Spinner /> : "Create account"}
          </Button>
        </Column>
      </form>
    </Column>
  );
}
