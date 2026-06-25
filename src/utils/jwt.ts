// Helper to encode a string to base64url
function base64urlEncode(str: string): string {
  try {
    return btoa(unescape(encodeURIComponent(str)))
      .replace(/\+/g, "-")
      .replace(/\//g, "_")
      .replace(/=+$/, "");
  } catch {
    return "";
  }
}

// Helper to decode base64url to a string
function base64urlDecode(str: string): string {
  try {
    let base64 = str.replace(/-/g, "+").replace(/_/g, "/");
    while (base64.length % 4) {
      base64 += "=";
    }
    return decodeURIComponent(escape(atob(base64)));
  } catch {
    return "";
  }
}

export function signMockJWT(email: string, durationSeconds: number = 86400): string {
  const header = { alg: "HS256", typ: "JWT" };
  const payload = {
    email,
    exp: Math.floor(Date.now() / 1000) + durationSeconds,
  };
  
  const encodedHeader = base64urlEncode(JSON.stringify(header));
  const encodedPayload = base64urlEncode(JSON.stringify(payload));
  // Signature incorporating email and expiry to check integrity
  const signature = base64urlEncode(`mock-secret-${email}-${payload.exp}`);
  
  return `${encodedHeader}.${encodedPayload}.${signature}`;
}

export interface DecodedJWT {
  email: string;
  exp: number;
}

export function decodeMockJWT(token: string): DecodedJWT | null {
  try {
    const parts = token.split(".");
    if (parts.length !== 3) return null;
    
    const payloadStr = base64urlDecode(parts[1]);
    if (!payloadStr) return null;
    
    const payload = JSON.parse(payloadStr);
    
    if (typeof payload.email === "string" && typeof payload.exp === "number") {
      return {
        email: payload.email,
        exp: payload.exp,
      };
    }
    return null;
  } catch {
    return null;
  }
}

export function verifyMockJWT(token: string): boolean {
  const decoded = decodeMockJWT(token);
  if (!decoded) return false;
  
  // Check if token is expired
  const nowInSeconds = Math.floor(Date.now() / 1000);
  if (decoded.exp < nowInSeconds) {
    return false;
  }
  
  // Verify signature matches expected
  const parts = token.split(".");
  const expectedSignature = base64urlEncode(`mock-secret-${decoded.email}-${decoded.exp}`);
  return parts[2] === expectedSignature;
}
