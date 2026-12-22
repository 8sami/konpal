"use client";

import { requestPasswordReset } from "@/lib/auth/client";
import {
  Button,
  Column,
  Input,
  Row,
  Spinner,
  Text,
} from "@once-ui-system/core";
import { useState } from "react";

export function ForgotPasswordForm({
  ...props
}: React.ComponentPropsWithoutRef<"div">) {
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      // The email links to /auth/update-password. On Supabase that URL must be
      // in the project's redirect URLs (Authentication, URL configuration).
      const failed = await requestPasswordReset(email);
      if (failed) throw new Error(failed);
      setSuccess(true);
    } catch (error: unknown) {
      setError(error instanceof Error ? error.message : "An error occurred");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Column fillWidth {...props}>
      {success ? (
        <Row fillWidth horizontal="center">
          <Text textVariant="body-default-s" align="center" onBackground="neutral-medium">
            If you registered using your email and password, you will receive a
            password reset email.
          </Text>
        </Row>
      ) : (
        <Column fillWidth>
          <form onSubmit={handleForgotPassword}>
            <Column fillWidth gap="4">
              <Input
                id="email"
                type="email"
                label="Email address"
                required
                value={email}
                errorMessage={error}
                onChange={(e) => setEmail(e.target.value)}
              />
              <Row fillWidth paddingTop="20">
                <Button fillWidth type="submit" disabled={isLoading}>
                  {isLoading ? <Spinner /> : "Send reset link"}
                </Button>
              </Row>
            </Column>
          </form>
        </Column>
      )}
    </Column>
  );
}
