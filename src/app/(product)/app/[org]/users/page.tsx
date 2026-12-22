import { Heading, Meta, Row, Schema } from "@once-ui-system/core";
import { DemoNotice } from "@/components/DemoNotice";
import { isAuthConfigured } from "@/lib/auth/config";
import TableClient from "./components/TableClient";
import { baseURL, product } from "@/resources";
import { orgPath } from "@/lib/orgs/types";

type PageProps = { params: Promise<{ org: string }> };

export async function generateMetadata({ params }: PageProps) {
  const { org } = await params;
  return Meta.generate({
    title: product.users.title,
    description: product.users.description,
    baseURL: baseURL,
    path: orgPath(org, "/users"),
    image: product.users.image,
    robots: product.users.robots,
  });
}

export default async function Users({ params }: PageProps) {
  const { org } = await params;

  return (
    <>
    <Schema
        as="webPage"
        baseURL={baseURL}
        title={product.users.title}
        description={product.users.description}
        path={orgPath(org, "/users")}
      />
        <Row vertical="center" gap="12" wrap>
          <Heading textVariant="display-strong-s">Users</Heading>
          {!isAuthConfigured() && (
            <DemoNotice label="Sample data">
              These members are examples. Role changes and invitations aren&apos;t saved.
            </DemoNotice>
          )}
        </Row>
        <TableClient />
    </>
  )
}
