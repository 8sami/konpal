"use client";

import { useOrg } from "@/components/OrgProvider";
import { DEMO_ORG_SLUG } from "@/lib/orgs/types";
import { Avatar, NavItem, useNavStyle, WorkspaceSwitcher } from "@once-ui-system/core";
import dynamic from "next/dynamic";
import { useState } from "react";

// The new-organization form loads the first time someone asks for it, not
// with every dashboard page.
const NewOrgDialog = dynamic(() => import("./NewOrgDialog").then((mod) => mod.NewOrgDialog));

const ROLES = { owner: "Owner", admin: "Admin", member: "Member" } as const;

const initial = (name: string) => (name.trim().charAt(0) || "?").toUpperCase();

/**
 * The workspace switcher, on core's WorkspaceSwitcher: the current workspace
 * pinned, each with the person's role in it, a search once the list is long
 * and New organization at the foot. What differs between apps built on this
 * shell is the routing, which `select` owns.
 *
 * It sits at the top of the sidebar (`rail`) and in the phone's top bar. In
 * the folded rail it is a Nav row the rail clips to the workspace's mark,
 * which still opens the list beside it; with the sidebar open it is core's
 * bordered button, at size "s" (32px) like the compact rows under it. On a
 * phone the list is a sheet from the bottom.
 */
export function WorkspaceMenu({
  rail = false,
}: {
  /** In the sidebar: a Nav row while folded, the bordered button while open. */
  rail?: boolean;
} = {}) {
  const { collapsed } = useNavStyle();
  const folded = rail && collapsed;
  const { organizations, selected, slug, select, loading } = useOrg();
  const [newOrgOpen, setNewOrgOpen] = useState(false);
  const [newOrgAsked, setNewOrgAsked] = useState(false);
  // The URL segment decides the tenant, not `selected`, which is null until
  // /api/orgs comes back and stays null in demo mode.
  const current = slug ?? DEMO_ORG_SLUG;
  const name = selected?.name || current;
  const items = organizations.length
    ? organizations.map((organization) => ({
        value: organization.slug,
        label: organization.name,
        description: organization.personal ? "Personal" : ROLES[organization.role],
        keywords: [organization.slug],
      }))
    : loading
      ? []
      : [{ value: current, label: name }];

  return (
    <>
      <WorkspaceSwitcher
        items={items}
        value={current}
        onValueChange={select}
        loading={loading}
        // 32px, to sit with the compact Nav rows around it.
        size="s"
        onCreate={() => {
          setNewOrgAsked(true);
          setNewOrgOpen(true);
        }}
        trigger={
          folded ? (
            <NavItem label={name} prefix={<Avatar size="xs" value={initial(name)} />} />
          ) : undefined
        }
        labels={{ empty: "No workspaces yet", create: "New organization" }}
      />
      {newOrgAsked && <NewOrgDialog open={newOrgOpen} onClose={() => setNewOrgOpen(false)} />}
    </>
  );
}
