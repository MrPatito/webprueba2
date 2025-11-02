import { GEMINI_API_KEY, AI_SYSTEM_INSTRUCTION } from '@/config.js';

const MODEL = 'gemini-2.5-flash';
// Use header x-goog-api-key to avoid CORS/preflight issues and align with docs
const GENERATE_URL = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`;
const STREAM_URL = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:streamGenerateContent?alt=sse`;

/**
 * Normalize messages into Gemini "contents" shape
 * Each item: { role: 'user'|'model', parts: [{ text }] }
 */
function toGeminiContents(messages) {
  const contents = [];
  for (const m of messages) {
    const role = m.role === 'user' ? 'user' : 'model';
    const parts = (m.parts || [])
      .map((p) => ({ text: p?.text ?? '' }))
      .filter((p) => typeof p.text === 'string' && p.text.trim().length > 0);
    // Gemini requires the first turn to be from the user; skip any leading assistant/model message(s)
    if (contents.length === 0 && role !== 'user') continue;
    if (parts.length === 0) continue;
    contents.push({ role, parts });
  }
  return contents;
}

/**
 * Stream a Gemini response and emit text chunks via callbacks.
 * Returns the full concatenated text once the stream finishes.
 */
export async function streamChatbotResponse(messages, { onChunk, onStart, onEnd, onError } = {}) {
  try {
    const contents = toGeminiContents(messages);
    console.log('[AI] stream request', {
      url: STREAM_URL,
      lastMessagePreview: contents[contents.length - 1],
      totalMessages: contents.length,
    });

    const response = await fetch(STREAM_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'text/event-stream',
        'x-goog-api-key': GEMINI_API_KEY,
      },
      body: JSON.stringify({
        contents,
        systemInstruction: {
          role: 'user',
          parts: [{ text: AI_SYSTEM_INSTRUCTION }],
        },
      }),
    });

    if (!response.ok || !response.body) {
      const text = await response.text().catch(() => '');
      throw new Error(`AI stream error: ${response.status} ${response.statusText} ${text}`);
    }

    onStart?.(response);
    console.log('[AI] stream response headers', {
      'content-type': response.headers.get('content-type'),
      'transfer-encoding': response.headers.get('transfer-encoding'),
    });

    const reader = response.body.getReader();
    const decoder = new TextDecoder('utf-8');
    let buffer = '';
    let fullText = '';
    let eventData = ''; // accumulate multi-line SSE data frames
 
    const processJsonLine = (jsonStr) => {
      try {
        const json = JSON.parse(jsonStr);
        if (json.promptFeedback) {
          console.warn('[AI] promptFeedback', json.promptFeedback);
        }
        const candidates = json.candidates || json?.result?.candidates || [];
        if (candidates.length > 0) {
          const parts = candidates[0]?.content?.parts || [];
          let piece = '';
          for (const part of parts) {
            if (typeof part?.text === 'string') piece += part.text;
          }
          if (piece) {
            fullText += piece;
            onChunk?.(piece);
          }
        }
      } catch (e) {
        console.debug('[AI] parse error/non-json frame', jsonStr);
      }
    };
 
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
 
      const chunkText = decoder.decode(value, { stream: true });
      console.debug('[AI] raw chunk bytes', value?.length || 0);
      buffer += chunkText;
 
      // Split into lines; keep blanks to detect SSE event boundaries
      const lines = buffer.split('\n');
      buffer = lines.pop() ?? '';
 
      for (let rawLine of lines) {
        // Remove trailing CR from Windows line endings but keep empties
        const line = rawLine.endsWith('\r') ? rawLine.slice(0, -1) : rawLine;
 
        if (line.startsWith('event:')) {
          // ignore explicit event name lines
          continue;
        }
 
        if (line.startsWith('data:')) {
          const dataPart = line.replace(/^data:\s?/, '');
          if (dataPart === '[DONE]') {
            // sentinel indicating completion
            continue;
          }
          // Accumulate multi-line data frames per SSE spec
          eventData += dataPart;
          continue;
        }
 
        if (line === '') {
          // Blank line denotes end of one SSE event
          if (eventData) {
            processJsonLine(eventData);
            eventData = '';
          }
          continue;
        }
 
        // Fallback for NDJSON (no SSE prefixes)
        const trimmed = line.trim();
        if (trimmed) processJsonLine(trimmed);
      }
    }
 
    // Flush any remaining SSE data
    if (eventData) {
      processJsonLine(eventData);
      eventData = '';
    }
 
    // Try to parse any trailing non-SSE buffer content
    const tail = buffer.trim();
    if (tail && !tail.startsWith('event:')) {
      let t = tail;
      if (t.startsWith('data:')) t = t.replace(/^data:\s*/, '');
      if (t && t !== '[DONE]') processJsonLine(t);
    }

    // If no text was produced by the SSE stream, fall back to non-streaming generate
    if (!fullText) {
      console.warn('[AI] stream produced no text; falling back to non-streaming generate');
      try {
        const fallbackResp = await fetch(GENERATE_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'x-goog-api-key': GEMINI_API_KEY },
          body: JSON.stringify({
            contents,
            systemInstruction: {
              role: 'user',
              parts: [{ text: AI_SYSTEM_INSTRUCTION }],
            },
          }),
        });
        if (fallbackResp.ok) {
          const data = await fallbackResp.json();
          const candidates = data.candidates || [];
          if (candidates.length > 0) {
            const parts = candidates[0]?.content?.parts || [];
            const textOut = parts.map((p) => p?.text ?? '').join('');
            if (textOut) {
              fullText = textOut;
              onChunk?.(textOut);
            }
          }
        } else {
          const t = await fallbackResp.text().catch(() => '');
          console.error('[AI] fallback error', fallbackResp.status, t);
        }
      } catch (e) {
        console.error('[AI] fallback exception', e);
      }
    }

    if (!fullText) {
      console.log('[AI] stream produced no text even after fallback; emitting default message');
      fullText = 'Lo siento, no pude generar una respuesta en este momento.';
      onChunk?.(fullText);
    }
 
    onEnd?.(fullText);
    console.log('[AI] stream complete, total chars', fullText.length);
    return fullText;
  } catch (error) {
    console.error('Error in streamChatbotResponse:', error);
    onError?.(error);
    return 'Lo siento, hubo un error al procesar tu solicitud.';
  }
}

/**
 * Non-streaming fallback for completeness.
 */
export async function getChatbotResponse(messages) {
  try {
    const contents = toGeminiContents(messages);
    const response = await fetch(GENERATE_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': GEMINI_API_KEY },
      body: JSON.stringify({
        contents,
        systemInstruction: {
          role: 'user',
          parts: [{ text: AI_SYSTEM_INSTRUCTION }],
        },
      }),
    });

    if (!response.ok) {
      const text = await response.text().catch(() => '');
      throw new Error(`AI API error: ${response.status} ${response.statusText} ${text}`);
    }

    const data = await response.json();
    const candidates = data.candidates || [];
    if (candidates.length > 0) {
      const parts = candidates[0]?.content?.parts || [];
      const textOut = parts.map((p) => p?.text ?? '').join('');
      return textOut;
    }

    throw new Error('Unexpected AI API response format');
  } catch (error) {
    console.error('Error in getChatbotResponse:', error);
    return 'Lo siento, hubo un error al procesar tu solicitud.';
  }
}