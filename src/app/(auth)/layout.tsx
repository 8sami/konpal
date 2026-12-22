import { Column } from "@once-ui-system/core";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <Column as="main" id="main" fillWidth horizontal="center" flex={1} padding="8">
      {children}
    </Column>
  );
}