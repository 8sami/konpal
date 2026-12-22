import { Banner as AnnouncementBanner } from "@once-ui-system/blocks";

// A one-line announcement above the header, for a launch or a real offer.
// While it is null the bar is not shown. Change `key` with each new
// announcement: a visitor who closed the last one sees the next. Example:
//   const announcement = {
//     key: "teams-launch",
//     text: "Teams, roles and billing are here.",
//     link: { label: "See what's new", href: "/changelog" },
//   };
type Announcement = { key: string; text: string; link?: { label: string; href: string } };
const announcement = null as Announcement | null;

export const Banner = (flex: React.ComponentProps<typeof AnnouncementBanner>) => {
  if (!announcement) return null;

  return (
    <AnnouncementBanner
      variant="mesh"
      dismissKey={announcement.key}
      link={announcement.link}
      {...flex}
    >
      {announcement.text}
    </AnnouncementBanner>
  );
};
