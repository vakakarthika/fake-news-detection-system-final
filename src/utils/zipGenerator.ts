export async function downloadProjectZip() {
  try {
    // Primary method: fetch full archive directly from server endpoint
    const response = await fetch('/api/download-project-zip');
    if (response.ok) {
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'fake-news-detection-system-updated.zip';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);
      return { success: true, method: 'server' };
    }
  } catch (err) {
    console.warn('Server zip download endpoint failed, trying direct static link:', err);
  }

  // Direct static download fallback
  try {
    const a = document.createElement('a');
    a.href = '/fake-news-detection-system-updated.zip';
    a.download = 'fake-news-detection-system-updated.zip';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    return { success: true, method: 'static' };
  } catch (e) {
    console.error('All download methods failed:', e);
    return { success: false, method: 'failed' };
  }
}
