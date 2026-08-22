export async function GET(request) {
    const { searchParams } = new URL(request.url);
    const url = searchParams.get('url');
  
    if (!url) {
      return Response.json({ error: 'URL requerida' }, { status: 400 });
    }
  
    try {
      const response = await fetch(
        `https://www.tiktok.com/oembed?url=${encodeURIComponent(url)}`
      );
      const data = await response.json();
      return Response.json(data);
    } catch (error) {
      return Response.json({ error: 'Failed to fetch' }, { status: 500 });
    }
  }