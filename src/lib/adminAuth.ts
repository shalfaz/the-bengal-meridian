export const ADMIN_SESSION_COOKIE = "tbm_admin_session";
export const ADMIN_SESSION_TTL_SECONDS = 60 * 60 * 12;

const LOCAL_ADMIN_EMAIL = "editor@localhost";
const LOCAL_ADMIN_PASSWORD = "MeridianLocalDevOnly!2026";
const encoder = new TextEncoder();

interface AdminCredentials {
  email: string;
  password: string;
}

interface SessionPayload {
  email: string;
  expiresAt: number;
  nonce: string;
}

export function getAdminCredentials(): AdminCredentials | null {
  const email = process.env.ADMIN_EMAIL?.trim();
  const password = process.env.ADMIN_PASSWORD;

  if (process.env.NODE_ENV === "production" && (!email || !password)) {
    return null;
  }

  return {
    email: (email || LOCAL_ADMIN_EMAIL).toLowerCase(),
    password: password || LOCAL_ADMIN_PASSWORD,
  };
}

function toBase64Url(bytes: Uint8Array): string {
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromBase64Url(value: string): ArrayBuffer {
  const base64 = value.replace(/-/g, "+").replace(/_/g, "/");
  const binary = atob(base64.padEnd(Math.ceil(base64.length / 4) * 4, "="));
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes.buffer;
}

async function getSigningKey(credentials: AdminCredentials): Promise<CryptoKey> {
  return crypto.subtle.importKey(
    "raw",
    encoder.encode(`${credentials.email}\u0000${credentials.password}`),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign", "verify"]
  );
}

export async function verifyAdminCredentials(
  email: string,
  password: string
): Promise<boolean> {
  const expected = getAdminCredentials();
  if (!expected) return false;

  const [expectedDigest, suppliedDigest] = await Promise.all([
    crypto.subtle.digest(
      "SHA-256",
      encoder.encode(`${expected.email}\u0000${expected.password}`)
    ),
    crypto.subtle.digest(
      "SHA-256",
      encoder.encode(`${email.trim().toLowerCase()}\u0000${password}`)
    ),
  ]);
  const expectedBytes = new Uint8Array(expectedDigest);
  const suppliedBytes = new Uint8Array(suppliedDigest);
  let difference = 0;
  for (let i = 0; i < expectedBytes.length; i += 1) {
    difference |= expectedBytes[i] ^ suppliedBytes[i];
  }
  return difference === 0;
}

export async function createAdminSessionToken(): Promise<string | null> {
  const credentials = getAdminCredentials();
  if (!credentials) return null;

  const payload: SessionPayload = {
    email: credentials.email,
    expiresAt: Date.now() + ADMIN_SESSION_TTL_SECONDS * 1000,
    nonce: toBase64Url(crypto.getRandomValues(new Uint8Array(16))),
  };
  const encodedPayload = toBase64Url(encoder.encode(JSON.stringify(payload)));
  const key = await getSigningKey(credentials);
  const signature = await crypto.subtle.sign(
    "HMAC",
    key,
    encoder.encode(encodedPayload)
  );
  return `${encodedPayload}.${toBase64Url(new Uint8Array(signature))}`;
}

export async function isValidAdminSession(
  token: string | undefined
): Promise<boolean> {
  const credentials = getAdminCredentials();
  if (!credentials || !token) return false;

  try {
    const [encodedPayload, encodedSignature, extra] = token.split(".");
    if (!encodedPayload || !encodedSignature || extra !== undefined) return false;

    const key = await getSigningKey(credentials);
    const signatureIsValid = await crypto.subtle.verify(
      "HMAC",
      key,
      fromBase64Url(encodedSignature),
      encoder.encode(encodedPayload)
    );
    if (!signatureIsValid) return false;

    const payload = JSON.parse(
      new TextDecoder().decode(fromBase64Url(encodedPayload))
    ) as SessionPayload;
    return (
      payload.email === credentials.email &&
      Number.isFinite(payload.expiresAt) &&
      payload.expiresAt > Date.now() &&
      typeof payload.nonce === "string"
    );
  } catch {
    return false;
  }
}
