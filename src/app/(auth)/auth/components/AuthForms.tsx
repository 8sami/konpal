"use client";

import { AUTH_SETUP_HINT, isAuthConfigured } from "@/lib/auth/config";
import { Button, Column, Row, SmartLink, Text } from "@once-ui-system/core";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { AuthCard } from "./AuthCard";
import { ForgotPasswordForm } from "./ForgotPasswordForm";
import { LoginForm } from "./LogInForm";
import { SignUpForm } from "./SignUpForm";

const COPY = {
  login: { title: "Welcome back", description: "Log in to your account to continue." },
  signup: { title: "Create your account", description: "Start building with Stack in under a minute." },
  "forgot-password": {
    title: "Reset your password",
    description: "Enter your email and we'll send you a link to set a new one.",
  },
};

function AuthInner() {
  const [state, setState] = useState("login");
  const searchParams = useSearchParams();

  useEffect(() => {
    // `?view=sign-up` is the shared sign-up link every app's CTAs use
    // (blocks' authHref); `?state=` is this form's own.
    const VIEWS: Record<string, string> = { "sign-up": "signup", "sign-in": "login" };
    const view = searchParams.get("view");
    const qp = searchParams.get("state") ?? (view ? VIEWS[view] : null);
    if (!qp) return;
    const allowed = new Set(["login", "signup", "forgot-password"]);
    if (allowed.has(qp)) {
      setState(qp);
    }
  }, [searchParams]);

  const copy = COPY[state as keyof typeof COPY] ?? COPY.login;

  if (!isAuthConfigured()) {
    return (
      <AuthCard
        title="Welcome to Stack"
        description={AUTH_SETUP_HINT}
      >
        <Button fillWidth label="Explore the demo" arrowIcon href="/app" />
      </AuthCard>
    );
  }

  return (
    <AuthCard
      title={copy.title}
      description={copy.description}
      footer={
        <Column gap="16" horizontal="center">
          {state === "login" ? (
            <Row gap="4" vertical="center" horizontal="center" textVariant="body-default-s" onBackground="neutral-medium">
              Don't have an account?
              <SmartLink href="?state=signup">Sign up</SmartLink>
            </Row>
          ) : (
            <Row gap="4" vertical="center" horizontal="center" textVariant="body-default-s" onBackground="neutral-medium">
              Already have an account?
              <SmartLink href="?state=login">Log in</SmartLink>
            </Row>
          )}
          <Row fillWidth horizontal="center" gap="8">
            <SmartLink href="/terms-of-use">
              <Text textVariant="body-default-xs" align="center" onBackground="neutral-weak">
                Terms of Use
              </Text>
            </SmartLink>
            <Text textVariant="body-default-xs" onBackground="neutral-weak">
              •
            </Text>
            <SmartLink href="/privacy-policy">
              <Text textVariant="body-default-xs" align="center" onBackground="neutral-weak">
                Privacy Policy
              </Text>
            </SmartLink>
          </Row>
        </Column>
      }
    >
      {state === "login" && <LoginForm />}
      {state === "signup" && <SignUpForm />}
      {state === "forgot-password" && <ForgotPasswordForm />}
    </AuthCard>
  );
}

export function AuthForms() {
  return (
    <Suspense>
      <AuthInner />
    </Suspense>
  );
}
