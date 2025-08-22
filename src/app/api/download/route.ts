import { NextResponse } from 'next/server';

// URL target API SiputZX
const SIPUTZX_API_URL = 'https://dl.siputzx.my.id/';

export async function POST(request: Request) {
  try {
    // Ambil data yang dikirim dari frontend (URL dan mode download)
    const body = await request.json();
    const { url, mode } = body;

    // Pastikan URL dikirimkan
    if (!url) {
      return NextResponse.json({ error: 'URL is required' }, { status: 400 });
    }

    // Siapkan data untuk dikirim ke API SiputZX
    const apiRequestBody = {
      url: url,
      downloadMode: mode === 'audio' ? 'audio' : 'auto', // 'audio' jika mode audio, selain itu 'auto'
      audioFormat: 'mp3', // Selalu minta mp3 untuk audio
    };

    // Kirim request ke API SiputZX
    const response = await fetch(SIPUTZX_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify(apiRequestBody),
    });

    // Jika API SiputZX gagal, teruskan errornya
    if (!response.ok) {
      const errorData = await response.json();
      return NextResponse.json({ error: 'Failed to fetch from downloader API', details: errorData }, { status: response.status });
    }

    // Ambil data JSON dari respons
    const data = await response.json();

    // Kembalikan data sukses ke frontend
    return NextResponse.json(data, { status: 200 });

  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}