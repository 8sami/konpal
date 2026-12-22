import { Column, Heading, Text, Button, Background } from "@once-ui-system/core";
import { ParticleFx } from "@once-ui-system/fx";

export default function NotFound() {
  return (
    <Column as="section" fill center padding="24">
      <Column maxWidth="m" radius="xl" padding="xl" overflow="hidden">
        <Background
          position="absolute"
          top="0"
          left="0"
          gradient={{
            display: true,
            x: 0,
            y: "125%",
            colorStart: "accent-solid-strong",
          }}
        />
        <Background
          position="absolute"
          top="0"
          left="0"
          gradient={{
            display: true,
            x: "125%",
            y: "100%",
            width: "150%",
            height: "150%",
            colorStart: "brand-background-strong",
          }}
        />
        <Text marginBottom="s" textVariant="display-strong-xl">
          404
        </Text>
        <Heading marginBottom="8" textVariant="display-default-xs">
          Page Not Found
        </Heading>
        <Text onBackground="neutral-weak" marginBottom="48">
          The page you are looking for does not exist
        </Text>
        <Button variant="primary" href="/">
          Back to home
        </Button>
      </Column>
    </Column>
  );
}
