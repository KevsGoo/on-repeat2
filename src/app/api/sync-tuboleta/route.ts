import { NextResponse } from 'next/server';
import { initializeApp, getApps, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import chromium from '@sparticuz/chromium';
import puppeteer from 'puppeteer-core';

if (!getApps().length) {
  initializeApp({
    credential: cert(JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT!)),
  });
}

const db = getFirestore();

export async function POST() {
  let browser = null;
  try {
    browser = await puppeteer.launch({
      args: chromium.args,
      executablePath: await chromium.executablePath(),
      headless: true,
    });

    const page = await browser.newPage();
    await page.setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36');
    await page.goto('https://www.tuboleta.com/eventos', { waitUntil: 'networkidle2', timeout: 30000 });
    await new Promise(r => setTimeout(r, 3000));

    const eventos = await page.evaluate(() => {
      const items: any[] = [];
      const cards = document.querySelectorAll('[class*="event"], [class*="Event"], [class*="card"], [class*="Card"]');
      cards.forEach((card) => {
        const nombre = card.querySelector('h1, h2, h3, h4, [class*="title"], [class*="name"]')?.textContent?.trim();
        const fecha = card.querySelector('[class*="date"], [class*="fecha"], time')?.textContent?.trim();
        const lugar = card.querySelector('[class*="venue"], [class*="lugar"], [class*="location"]')?.textContent?.trim();
        if (nombre && nombre.length > 3) {
          items.push({ nombre, fecha: fecha || 'Por confirmar', lugar: lugar || 'Colombia' });
        }
      });
      return items;
    });

    if (eventos.length === 0) {
      return NextResponse.json({ success: false, message: '❌ No se encontraron eventos en Tu Boleta' });
    }

    const batch = db.batch();
    for (let i = 0; i < Math.min(eventos.length, 30); i++) {
      const evento = eventos[i];
      const ref = db.collection('eventos').doc(`tb_${i}_${Date.now()}`);
      batch.set(ref, {
        ...evento,
        artista: evento.nombre,
        hora: 'Por confirmar',
        genero: 'Urbano',
        lat: 4.7110,
        lng: -74.0721,
        source: 'tuboleta',
      }, { merge: true });
    }
    await batch.commit();

    return NextResponse.json({
      success: true,
      message: `✅ ${Math.min(eventos.length, 30)} eventos sincronizados de Tu Boleta`,
    });

  } catch (error) {
    return NextResponse.json({ success: false, error: String(error) }, { status: 500 });
  } finally {
    if (browser) await browser.close();
  }
}