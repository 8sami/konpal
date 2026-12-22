/**
 * The app's feedback board on Chirio (chirio.dev/b/<board>). The dashboard
 * header's Feedback and What's new buttons open a drawer that Chirio's widget
 * fills: a user reports a bug or asks for something, with a screenshot of the
 * page, and reads what's new.
 *
 * Chirio learns who is posting from this server, never from the browser:
 * /api/feedback-token asks Chirio for a short-lived token naming the signed-in
 * user, so their posts carry their name and email. The API key stays here.
 *
 * Env: CHIRIO_API_KEY (without it there are no buttons), CHIRIO_FEEDBACK_BOARD
 * (the board's slug, default "feedback"), CHIRIO_URL (default
 * https://www.chirio.dev).
 */

export function isFeedbackConfigured(): boolean {
  return Boolean(process.env.CHIRIO_API_KEY);
}

export function feedbackBoard(): string {
  return process.env.CHIRIO_FEEDBACK_BOARD || "feedback";
}

export function chirioUrl(): string {
  return (process.env.CHIRIO_URL || "https://www.chirio.dev").replace(/\/+$/, "");
}

/** The public board, for the drawer's open-in-a-tab button. */
export function feedbackBoardUrl(): string {
  return `${chirioUrl()}/b/${encodeURIComponent(feedbackBoard())}`;
}

export interface FeedbackUser {
  id: string;
  name: string;
  email?: string;
  /** An https image URL; Chirio shows it next to the user's posts. */
  avatar?: string;
  /** The user's plan, if the app sells one; paying users are answered first. */
  plan?: string;
  paid?: boolean;
}

/** A token the widget hands to Chirio's form; good for 12 hours on this board. */
export async function mintFeedbackToken(user: FeedbackUser): Promise<string> {
  const response = await fetch(
    `${chirioUrl()}/api/v1/boards/${encodeURIComponent(feedbackBoard())}/identify`,
    {
      method: "POST",
      headers: {
        authorization: `Bearer ${process.env.CHIRIO_API_KEY}`,
        "content-type": "application/json",
      },
      body: JSON.stringify({ user: { ...user, name: user.name.slice(0, 60) } }),
      cache: "no-store",
    },
  );
  const data = (await response.json().catch(() => null)) as {
    token?: string;
    error?: { message?: string };
  } | null;
  if (!response.ok || !data?.token) {
    throw new Error(data?.error?.message ?? `Chirio answered ${response.status}`);
  }
  return data.token;
}
