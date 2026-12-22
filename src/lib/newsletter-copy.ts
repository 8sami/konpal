/**
 * The sentence a person agrees to when they tick the newsletter box at sign-up
 * or switch it on in Account settings. Aveiro stores it with the address as the
 * record of consent, so change it here and both places change together.
 */
export const NEWSLETTER_CONSENT = "Send me product news by email. I can unsubscribe at any time.";

/**
 * Set while the sign-up box is ticked, for this browser session only. Once the
 * account's address is confirmed, the dashboard subscribes it and clears the
 * cookie, so an address joins the list only from the inbox that confirmed it.
 */
export const NEWSLETTER_OPT_IN_COOKIE = "newsletter_opt_in";
