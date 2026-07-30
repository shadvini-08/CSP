/**
 * CloudCompass AI Frontend API Service Layer
 */

export interface AnalyzePayload {
  workloadType?: string;
  requirements?: Record<string, unknown>;
}

export interface AnalyzeResponse {
  message: string;
  timestamp?: string;
}

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:3000';

/**
 * Triggers architectural analysis on the SAM backend.
 * @param payload Optional workload requirements payload
 * @returns Promise<AnalyzeResponse>
 */
export async function analyzeArchitecture(payload: AnalyzePayload = {}): Promise<AnalyzeResponse> {
  const url = `${API_BASE_URL}/analyze`;

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      let errorMessage = `API error: HTTP ${response.status} ${response.statusText}`;
      try {
        const errorJson = await response.json();
        if (errorJson.message) errorMessage = errorJson.message;
        if (errorJson.error) errorMessage = errorJson.error;
      } catch {
        // Fallback to HTTP error status string if body is non-JSON
      }
      throw new Error(errorMessage);
    }

    const data: AnalyzeResponse = await response.json();
    return data;
  } catch (error: unknown) {
    if (error instanceof Error) {
      throw error;
    }
    throw new Error('An unexpected error occurred while communicating with CloudCompass API.');
  }
}
