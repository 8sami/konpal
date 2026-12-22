'use client';

import { Column, Heading, Text, Button } from '@once-ui-system/core';
import { useEffect } from 'react';
import { reportError } from '@/lib/sentry/report';

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    reportError(error);
  }, [error]);

  return (
    <Column fill center>
      <Column maxWidth="s" gap="24" paddingX="l" align="center" horizontal="center">
        <Heading textVariant="display-strong-s">Oh no! It's broken...</Heading>
        <Text wrap="balance" marginBottom="8">
          An error occurred while rendering this page. This is what happened:
        </Text>
        <Text wrap="balance" textVariant="code-default-s" onBackground="brand-medium" marginBottom="24">
          {error.message || 'Unknown error'}
        </Text>
        <Button
          prefixIcon="refresh"
          weight="default"
          data-border="rounded"
          onClick={() => reset()}
        >
          Try again
        </Button>
      </Column>
    </Column>
  );
}
