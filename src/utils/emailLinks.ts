export interface MailtoOptions {
  to: string | string[];
  subject?: string;
  body?: string;
}

/**
 * Builds an RFC 6068 mailto: URI so email buttons open directly in the user's
 * default mail application without relying on external webmail handlers.
 */
export function buildMailtoUrl({ to, subject, body }: MailtoOptions): string {
  const recipients = (Array.isArray(to) ? to : [to])
    .map((addr) => addr.trim())
    .filter(Boolean)
    .join(',');

  const queryParts: string[] = [];

  if (subject && subject.trim().length > 0) {
    queryParts.push(`subject=${encodeURIComponent(subject.trim())}`);
  }

  if (body && body.trim().length > 0) {
    queryParts.push(`body=${encodeURIComponent(body)}`);
  }

  return queryParts.length > 0
    ? `mailto:${recipients}?${queryParts.join('&')}`
    : `mailto:${recipients}`;
}
