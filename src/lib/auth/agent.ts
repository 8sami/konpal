import { AsyncLocalStorage } from "node:async_hooks";

/**
 * Who is acting while an assistant calls one of the app's tools (server-only).
 *
 * The MCP slice's connector (src/app/api/connector) checks the OAuth access
 * token, then runs the call inside `runAsAgent`. While it runs, both auth
 * providers' `getSessionUser()` and `requireUserAndService()` answer with the
 * person who approved the assistant, so every org guard, query and email works
 * exactly as when that person clicks in the app: same membership checks, same
 * roles, nothing reachable that they could not reach themselves.
 *
 * Outside a tool call there is no agent and nothing here changes anything.
 */
export interface AgentUser {
  id: string;
  email: string | null;
  emailConfirmed: boolean;
}

export interface AgentContext {
  /** The person who approved the assistant (the access token's subject). */
  user: AgentUser;
  /** The OAuth client acting for them. */
  clientId: string;
}

const store = new AsyncLocalStorage<AgentContext>();

export const runAsAgent = <T>(ctx: AgentContext, fn: () => Promise<T>): Promise<T> =>
  store.run(ctx, fn);

/** The assistant acting in this call, or null for a person in the app. */
export const currentAgent = (): AgentContext | null => store.getStore() ?? null;
