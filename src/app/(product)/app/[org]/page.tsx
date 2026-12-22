import type { IconName } from "@once-ui-system/core";
import { Column, Row, Card, Heading, Text, Grid, Line, Avatar, StatusIndicator, Icon, Schema, Meta } from "@once-ui-system/core";
import { BlobFx } from "@once-ui-system/fx";
import { LineChart, RadialGauge } from "@once-ui-system/core/data";
import { baseURL, product } from "@/resources";
import { orgPath } from "@/lib/orgs/types";
import { sampleDate, sampleDay, sampleMonth } from "./components/sampleDates";
import TableClient from "./components/TableClient";

/**
 * The organization's home. Everything under `/app/[org]` is gated by the
 * layout beside this file, so the page can read the slug as a given — and
 * every in-app link it renders has to carry that slug.
 */
type PageProps = { params: Promise<{ org: string }> };

export async function generateMetadata({ params }: PageProps) {
  const { org } = await params;
  return Meta.generate({
    title: product.dashboard.title,
    description: product.dashboard.description,
    baseURL: baseURL,
    path: orgPath(org),
    image: product.dashboard.image,
    robots: product.dashboard.robots,
  });
}

interface StatCardProps extends React.ComponentProps<typeof Card> {
  title: string;
  value: string;
  change: string;
  positive?: boolean;
  href?: string;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, change, positive = true, href, ...flex }) => (
  <Card href={href} padding="20" gap="8" radius="l" overflow="hidden" fillWidth direction="column" {...flex}>
    <Row vertical="center" gap="12">
      <Row fillWidth textVariant="label-default-s" onBackground="neutral-medium">
        {title}
      </Row>
      <Row gap="8" vertical="center" onBackground={positive ? "success-weak" : "danger-weak"}>
        <Icon size="xs" name={positive ? "trendUp" : "trendDown"}/>
        <Text textVariant="body-default-xs">{change}</Text>
      </Row>
    </Row>
    <Heading as="p" textVariant="display-strong-xs">
      {value}
    </Heading>
    <Text textVariant="body-default-xs" onBackground="neutral-weak">
      vs last month
    </Text>
  </Card>
);

interface ActivityItemProps {
  initials: string;
  name: string;
  action: string;
  time: string;
  icon: IconName;
}

const ActivityItem: React.FC<ActivityItemProps> = ({ initials, name, action, time, icon }) => (
  <Column fillWidth>
    <Row fillWidth horizontal="between" paddingX="24" height="64" vertical="center">
      <Column fillWidth gap="8">
        <Text textVariant="body-default-s">
          {action}
        </Text>
        <Row vertical="center" gap="8" data-scaling="90">
          <Avatar size="xs" value={initials} />
          <Text textVariant="label-default-s">{name}</Text>
          <Text textVariant="label-default-s" onBackground="neutral-weak">
            {time}
          </Text>
        </Row>
      </Column>
      <Icon name={icon} size="xs" onBackground="neutral-weak"/>
    </Row>
    <Line />
  </Column>
);

interface StatusItemProps {
  name: string;
  status: string;
  icon: IconName;
}

const StatusItem: React.FC<StatusItemProps> = ({ name, status, icon }) => (
  <Column fillWidth>
    <Row fillWidth horizontal="between" height="64" vertical="center" paddingX="24">
      <Row vertical="center" gap="12">
        <Icon name={icon} size="xs" onBackground="neutral-weak"/>
        <Text textVariant="body-default-s">
          {name}
        </Text>
      </Row>
      <Row vertical="center" gap="12">
        <Text textVariant="body-default-xs" onBackground="neutral-weak">{status}</Text>
        <StatusIndicator scheme={getStatusVariant(status)}/>
      </Row>
    </Row>
    <Line />
  </Column>
);

const getStatusVariant = (status: string): "green" | "yellow" | "red" | "gray" => {
  switch (status.toLowerCase()) {
    case "on track":
      return "green";
    case "at risk":
      return "red";
    case "delayed":
      return "gray";
    default:
      return "gray";
  }
};

export default async function Dashboard({ params }: PageProps) {
  const { org } = await params;

  return (
    <>
      <Schema
        as="webPage"
        baseURL={baseURL}
        title={product.dashboard.title}
        description={product.dashboard.description}
        path={orgPath(org)}
      />
      <Heading textVariant="display-strong-s">Dashboard</Heading>

      {/* Four across on a wide screen, two by two on a phone: every number shows. */}
      <Grid fillWidth columns="4" m={{ columns: 2 }} gap="8">
          {[
            { title: "Revenue", value: "$24,345", change: "12.5%", positive: true },
            { title: "Visitors", value: "2,345", change: "8.3%", positive: true },
            { title: "Conversion", value: "3.2%", change: "1.8%", positive: false },
            { title: "Session", value: "4m 32s", change: "10.3%", positive: true },
          ].map((stat, index) => (
            <StatCard
              key={index}
              title={stat.title}
              value={stat.value}
              change={stat.change}
              positive={stat.positive}
              href={orgPath(org, "/analytics")}
            />
          ))}
      </Grid>

      <Row fillWidth gap="8" m={{direction: "column"}}>
        <Row flex={3}>
          <LineChart
            data-viz-style="categorical"
            height="24rem"
            border="neutral-medium"
            radius="l"
            axis="both"
            valueFormat={{ style: "currency", currency: "USD", notation: "compact" }}
            title="Revenue growth"
            description={sampleMonth()}
            date={{
              start: sampleDate("2024-12-31"),
              end: sampleDate("2025-01-18"),
              format: "MMM dd",
              selector: true,
              dual: true,
              presets: {
                display: true,
                granularity: "week"
              },
            }}
            grid="y"
            series={[
              { key: "Current period", color: "blue" },
              { key: "Previous period", color: "orange" }
            ]}
            data={[
              { date: sampleDay("2025-01-01"), "Current period": 4654, "Previous period": 1365 },
              { date: sampleDay("2025-01-02"), "Current period": 1575, "Previous period": 3457 },
              { date: sampleDay("2025-01-03"), "Current period": 5557, "Previous period": 4355 },
              { date: sampleDay("2025-01-04"), "Current period": 6525, "Previous period": 5252 },
              { date: sampleDay("2025-01-05"), "Current period": 5534, "Previous period": 6453 },
              { date: sampleDay("2025-01-06"), "Current period": 4375, "Previous period": 3347 },
              { date: sampleDay("2025-01-07"), "Current period": 5456, "Previous period": 2245 },
              { date: sampleDay("2025-01-08"), "Current period": 5425, "Previous period": 2142 },
              { date: sampleDay("2025-01-09"), "Current period": 2412, "Previous period": 1041 },
              { date: sampleDay("2025-01-10"), "Current period": 4375, "Previous period": 1137 },
              { date: sampleDay("2025-01-11"), "Current period": 3345, "Previous period": 7234 },
              { date: sampleDay("2025-01-12"), "Current period": 5123, "Previous period": 1312 },
              { date: sampleDay("2025-01-13"), "Current period": 6912, "Previous period": 4291 },
              { date: sampleDay("2025-01-14"), "Current period": 8654, "Previous period": 3165 },
              { date: sampleDay("2025-01-15"), "Current period": 4234, "Previous period": 2023 },
              { date: sampleDay("2025-01-16"), "Current period": 3423, "Previous period": 1142 },
              { date: sampleDay("2025-01-17"), "Current period": 2312, "Previous period": 231 },
              { date: sampleDay("2025-01-18"), "Current period": 1234, "Previous period": 3423 }
            ]}
          />
        </Row>
        <Column flex={1} radius="l" border="neutral-medium" overflow="hidden">
          <BlobFx data-solid="color" position="absolute" top="0" left="0" fill translateY="60%" />
          <Column fill center gap="8" padding="24">
            <Row textVariant="label-default-xs" onBackground="brand-medium" align="center" marginBottom="12">16d left</Row>
            {/* The gauge scales with the card's width (its width/height only set the viewBox).
                13rem keeps the card inside the chart's 24rem, so both cards share one height. */}
            <Column fillWidth maxWidth="13rem">
              <RadialGauge
                width={200}
                height={200}
                value={42}
                unit="%"
                line={{
                  count: 48,
                  width: 2,
                  length: 18,
                }}
              />
            </Column>
            <Text textVariant="label-default-s" onBackground="neutral-weak" align="center" marginTop="12">Monthly target</Text>
            <Text textVariant="heading-strong-l" align="center">$27,000</Text>
          </Column>
        </Column>
      </Row>

      <Grid columns="2" m={{columns: 1}} gap="m" fillWidth>
        <Column fillWidth border="neutral-medium" radius="l" overflow="hidden" height="20rem">
          <Row vertical="center" horizontal="between" fillWidth paddingLeft="24" paddingRight="12" paddingY="12" gap="m" wrap>
            <Heading as="h2" wrap="nowrap" textVariant="heading-strong-s">
              Project status
            </Heading>
            <Text textVariant="label-default-s" onBackground="neutral-weak">This month</Text>
          </Row>
          
          <Column
            as="section"
            fillWidth
            borderTop="neutral-medium"
            overflowY="auto"
            aria-label="Project status"
            tabIndex={0}
          >
            {([
              { name: "Mobile App Development", status: "At Risk", icon: "code" },
              { name: "Marketing Campaign", status: "On Track", icon: "sparkle" },
              { name: "Database Migration", status: "On Track", icon: "code" },
              { name: "Website Redesign", status: "On Track", icon: "sparkle" },
              { name: "Product Launch", status: "Delayed", icon: "sparkle" },
              { name: "Server Upgrade", status: "Delayed", icon: "code" },
            ] satisfies { name: string; status: string; icon: IconName }[]).map((project, index) => (
              <StatusItem
                key={index}
                name={project.name}
                status={project.status}
                icon={project.icon}
              />
            ))}
          </Column>
        </Column>

        <Column border="neutral-medium" radius="l" fillWidth overflow="hidden" height="20rem">
          <Row fillWidth vertical="center" horizontal="between" paddingLeft="24" paddingRight="12" paddingY="12" gap="16" wrap>
            <Heading as="h2" wrap="nowrap" textVariant="heading-strong-s">
              Recent activity
            </Heading>
          </Row>
          <Column
            as="section"
            fillWidth
            borderTop="neutral-medium"
            overflowY="auto"
            aria-label="Recent activity"
            tabIndex={0}
          >
            {([
              {
                initials: "MC",
                name: "Mia Chen",
                action: "Completed the Website Redesign task",
                time: "2 hours ago",
                icon: "check"
              },
              {
                initials: "AW",
                name: "Adam Wright",
                action: "Commented on Mobile App Development",
                time: "4 hours ago",
                icon: "chat"
              },
              {
                initials: "SR",
                name: "Sofia Rossi",
                action: "Created a new task in Marketing Campaign",
                time: "Yesterday",
                icon: "plus"
              },
              {
                initials: "NP",
                name: "Noah Patel",
                action: "Completed 3 tasks in Product Launch",
                time: "Yesterday",
                icon: "check"
              },
              {
                initials: "MC",
                name: "Mia Chen",
                action: "Created a new task in Marketing Campaign",
                time: "2 days ago",
                icon: "plus"
              },
              {
                initials: "AM",
                name: "Ava Martin",
                action: "Completed 3 tasks in Product Launch",
                time: "4 days ago",
                icon: "check"
              }
            ] satisfies { initials: string; name: string; action: string; time: string; icon: IconName }[]).map((activity, index) => (
              <ActivityItem 
                key={index}
                initials={activity.initials}
                name={activity.name}
                action={activity.action}
                time={activity.time}
                icon={activity.icon}
              />
            ))}
          </Column>
        </Column>
      </Grid>
      
      <TableClient />
    </>
  );
};