
import { User } from '../types';

/**
 * Decodes a Google ID Token (JWT) to extract user profile data.
 * In a real production app, this token would be verified on the backend.
 */
export const decodeGoogleToken = (token: string): User | null => {
  try {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split('')
        .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join('')
    );

    const payload = JSON.parse(jsonPayload);
    return {
      name: payload.name,
      email: payload.email,
      picture: payload.picture,
    };
  } catch (error) {
    console.error('Failed to decode Google Token:', error);
    return null;
  }
};
