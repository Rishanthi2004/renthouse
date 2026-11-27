/**
 * Formats an Indian Rupee amount using Indian numbering (e.g. ₹12,000, ₹1,20,000)
 */
export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

/**
 * Normalizes an Instagram Reel URL into an embeddable URL when valid.
 * Example: https://www.instagram.com/reel/ABC123/ -> https://www.instagram.com/reel/ABC123/embed
 */
export function getInstagramEmbedUrl(rawUrl: string): string | null {
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;
  try {
    const parsed = new URL(trimmed);
    if (!parsed.hostname.includes('instagram.com')) return null;
    const match = parsed.pathname.match(/\/(reel|p|tv)\/([^/]+)/i);
    if (!match) return null;
    return `https://www.instagram.com/${match[1]}/${match[2]}/embed`;
  } catch {
    return null;
  }
}

/**
 * Extracts a safe embed URL for YouTube / Matterport / Kuula / Vimeo / direct MP4 tours.
 */
export function getTourVideoEmbedUrl(rawUrl: string): { type: 'iframe' | 'video'; src: string } | null {
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;
  try {
    const url = new URL(trimmed);
    if (trimmed.match(/\.(mp4|webm|ogg)(\?.*)?$/i)) {
      return { type: 'video', src: trimmed };
    }
    if (url.hostname.includes('youtube.com') || url.hostname.includes('youtu.be')) {
      const id = url.hostname.includes('youtu.be')
        ? url.pathname.slice(1)
        : url.searchParams.get('v') || url.pathname.split('/').pop();
      if (id) {
        return { type: 'iframe', src: `https://www.youtube.com/embed/${id}?rel=0` };
      }
    }
    return { type: 'iframe', src: trimmed };
  } catch {
    return null;
  }
}
