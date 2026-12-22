"use client";

import { Avatar, Column, Heading, Row, Table, type TableColumn, Tag, Text } from "@once-ui-system/core";
import { sampleDay } from "./sampleDates";

/** "Dec 8", the way the rest of the dashboard writes a day. */
function formatDay(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" });
}

const ordersData = [
  {
    id: "#1024",
    customer: { name: "Mia Chen", initials: "MC" },
    date: sampleDay("2025-01-18"),
    total: "$129.00",
    shipping: "Shipped",
    method: "UPS Ground",
  },
  {
    id: "#1023",
    customer: { name: "Noah Patel", initials: "NP" },
    date: sampleDay("2025-01-17"),
    total: "$349.00",
    shipping: "Processing",
    method: "DHL Express",
  },
  {
    id: "#1022",
    customer: { name: "Sofia Rossi", initials: "SR" },
    date: sampleDay("2025-01-16"),
    total: "$79.00",
    shipping: "Delivered",
    method: "USPS",
  },
  {
    id: "#1021",
    customer: { name: "Liam Kim", initials: "LK" },
    date: sampleDay("2025-01-15"),
    total: "$559.00",
    shipping: "Cancelled",
    method: "—",
  },
  {
    id: "#1020",
    customer: { name: "Ava Martin", initials: "AM" },
    date: sampleDay("2025-01-14"),
    total: "$219.00",
    shipping: "Pending",
    method: "FedEx",
  },
];

type Order = (typeof ordersData)[number];

/** A status reads at a glance: done green, moving blue, waiting yellow, stopped red. */
const SHIPPING_TONE: Record<string, "success" | "info" | "warning" | "danger" | "neutral"> = {
  Delivered: "success",
  Shipped: "info",
  Processing: "info",
  Pending: "warning",
  Cancelled: "danger",
};

const orderColumns: TableColumn<Order>[] = [
  {
    key: "id",
    header: "Order",
    sortable: true,
    cell: (item) => <Text textVariant="label-default-s">{item.id}</Text>,
  },
  {
    key: "customer",
    header: "Customer",
    cell: (item) => (
      <Row gap="12" vertical="center">
        <Avatar size="xs" value={item.customer.initials} />
        <Text textVariant="label-default-s">{item.customer.name}</Text>
      </Row>
    ),
  },
  {
    key: "date",
    header: "Date",
    sortable: true,
    cell: (item) => (
      <Text textVariant="label-default-s" onBackground="neutral-weak">
        {formatDay(item.date)}
      </Text>
    ),
  },
  {
    key: "shipping",
    header: "Shipping",
    cell: (item) => (
      <Row gap="8" vertical="center">
        <Tag size="s" tone={SHIPPING_TONE[item.shipping] ?? "neutral"} label={item.shipping} />
        <Text textVariant="body-default-xs" onBackground="neutral-weak" wrap="nowrap">
          {item.method}
        </Text>
      </Row>
    ),
  },
  {
    key: "total",
    header: "Total",
    align: "right",
    cell: (item) => <Text textVariant="label-default-s">{item.total}</Text>,
  },
];

/** The overview's sample orders on core's Table: search, sort and row selection. */
export default function TableClient() {
  return (
    <Column fillWidth gap="16">
      <Heading as="h2" textVariant="heading-strong-s" id="orders-heading">
        Orders & Shipping
      </Heading>
      <Table
        aria-labelledby="orders-heading"
        columns={orderColumns}
        rows={ordersData}
        getRowId={(order) => order.id}
        getRowLabel={(order) => `Order ${order.id}`}
        selectable
        searchable
        matchSearch={(item, q) =>
          [item.id, item.customer.name, formatDay(item.date), item.total, item.shipping, item.method].some(
            (v) => v.toLowerCase().includes(q.toLowerCase()),
          )
        }
      />
    </Column>
  );
}
