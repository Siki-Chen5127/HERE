import { createServer } from 'node:http';
import { createReadStream } from 'node:fs';
import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));
const port = Number(process.argv[2] || 8765);
const CAMPUS_NEAR_RADIUS_METERS = 2500;
const CAMPUS_BUFFER_RADIUS_METERS = 50;
const versions = JSON.parse(await readFile(new URL('./versions.json', import.meta.url), 'utf8'));
const directoryByLegacyVersion = new Map(
  versions.map((entry) => [entry.legacy, entry.directory]),
);
const firstVersionDirectory = versions[0]?.directory || 'v1';
let amapWebKeyPromise;
const mime = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.json': 'application/json',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
  '.webp': 'image/webp', '.svg': 'image/svg+xml', '.ttf': 'font/ttf',
  '.woff': 'font/woff', '.woff2': 'font/woff2', '.wasm': 'application/wasm',
};

function readEnvValue(text, name) {
  const match = text.match(new RegExp(`^${name}\\s*=\\s*(.+)$`, 'm'));
  return match ? match[1].trim().replace(/^['"]|['"]$/g, '') : '';
}

function getAmapWebKey() {
  if (!amapWebKeyPromise) {
    amapWebKeyPromise = (async () => {
      const fromEnvironment = process.env.EXPO_PUBLIC_AMAP_WEB_KEY?.trim();
      if (fromEnvironment) return fromEnvironment;
      const candidates = [
        '../../mobile/.env.local',
        '../../mobile/.env.production.local',
        '../../mobile/.env.development.local',
      ];
      for (const relativePath of candidates) {
        try {
          const contents = await readFile(path.resolve(root, relativePath), 'utf8');
          const value = readEnvValue(contents, 'EXPO_PUBLIC_AMAP_WEB_KEY');
          if (value) return value;
        } catch {
          // Try the next local environment file.
        }
      }
      return '';
    })();
  }
  return amapWebKeyPromise;
}

async function handleCampusNearby(requestUrl, res) {
  const latitude = Number(requestUrl.searchParams.get('lat'));
  const longitude = Number(requestUrl.searchParams.get('lng'));
  const respond = (payload) => {
    res.writeHead(200, {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    });
    res.end(JSON.stringify(payload));
  };

  if (
    !Number.isFinite(latitude) ||
    !Number.isFinite(longitude) ||
    latitude < -90 ||
    latitude > 90 ||
    longitude < -180 ||
    longitude > 180
  ) {
    res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({ found: false, reason: 'invalid-coordinates' }));
    return;
  }

  try {
    const key = await getAmapWebKey();
    if (!key) {
      respond({ found: false, reason: 'not-configured' });
      return;
    }
    const endpoint = new URL('https://restapi.amap.com/v3/place/around');
    endpoint.searchParams.set('key', key);
    endpoint.searchParams.set('location', `${longitude},${latitude}`);
    endpoint.searchParams.set('types', '141201');
    endpoint.searchParams.set('radius', '5000');
    endpoint.searchParams.set('sortrule', 'distance');
    endpoint.searchParams.set('offset', '12');
    endpoint.searchParams.set('page', '1');
    endpoint.searchParams.set('extensions', 'base');
    endpoint.searchParams.set('output', 'json');

    const upstream = await fetch(endpoint, { signal: AbortSignal.timeout(6000) });
    if (!upstream.ok) {
      respond({ found: false, reason: 'lookup-unavailable' });
      return;
    }
    const data = await upstream.json();
    const pois = Array.isArray(data.pois) ? data.pois : [];
    const nearest = pois
      .map((poi) => ({
        name: String(poi.name || '').trim(),
        distanceMeters: Number(poi.distance),
      }))
      .filter((poi) => poi.name && Number.isFinite(poi.distanceMeters))
      .sort((left, right) => left.distanceMeters - right.distanceMeters)[0];

    if (!nearest) {
      respond({ found: false, reason: 'no-campus-nearby' });
      return;
    }
    respond({
      found: true,
      nearCampus: nearest.distanceMeters <= CAMPUS_NEAR_RADIUS_METERS,
      name: nearest.name,
      distanceMeters: nearest.distanceMeters,
      radiusMeters: CAMPUS_NEAR_RADIUS_METERS,
    });
  } catch {
    respond({ found: false, reason: 'lookup-unavailable' });
  }
}

async function handleCampusContext(requestUrl, res) {
  const latitude = Number(requestUrl.searchParams.get('lat'));
  const longitude = Number(requestUrl.searchParams.get('lng'));
  const respond = (payload) => {
    res.writeHead(200, {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    });
    res.end(JSON.stringify(payload));
  };

  if (
    !Number.isFinite(latitude) ||
    !Number.isFinite(longitude) ||
    latitude < -90 ||
    latitude > 90 ||
    longitude < -180 ||
    longitude > 180
  ) {
    res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({ found: false, reason: 'invalid-coordinates' }));
    return;
  }

  try {
    const key = await getAmapWebKey();
    if (!key) {
      respond({ found: false, reason: 'not-configured' });
      return;
    }

    const regeoEndpoint = new URL('https://restapi.amap.com/v3/geocode/regeo');
    regeoEndpoint.searchParams.set('key', key);
    regeoEndpoint.searchParams.set('location', `${longitude},${latitude}`);
    regeoEndpoint.searchParams.set('extensions', 'all');
    regeoEndpoint.searchParams.set('radius', '1000');
    regeoEndpoint.searchParams.set('output', 'json');

    const regeoResponse = await fetch(regeoEndpoint, {
      signal: AbortSignal.timeout(6000),
    });
    if (regeoResponse.ok) {
      const regeoData = await regeoResponse.json();
      const aois = Array.isArray(regeoData.regeocode?.aois)
        ? regeoData.regeocode.aois
        : [];
      const campusAois = aois
        .filter((aoi) => String(aoi.type || '').startsWith('141201'))
        .map((aoi) => ({
          name: String(aoi.name || '').trim(),
          distanceMeters: Number(aoi.distance),
          areaSquareMeters: Number(aoi.area) || 0,
        }))
        .filter(
          (aoi) =>
            aoi.name &&
            Number.isFinite(aoi.distanceMeters) &&
            aoi.distanceMeters >= 0,
        );

      if (campusAois.length) {
        const inRangeCampus = campusAois
          .filter((aoi) => aoi.distanceMeters <= CAMPUS_BUFFER_RADIUS_METERS)
          .sort((left, right) => right.areaSquareMeters - left.areaSquareMeters)[0];
        const selected =
          inRangeCampus ||
          [...campusAois].sort(
            (left, right) => left.distanceMeters - right.distanceMeters,
          )[0];
        const nearCampus = selected.distanceMeters <= CAMPUS_BUFFER_RADIUS_METERS;
        const insideCampus = selected.distanceMeters <= 0.5;
        respond({
          found: true,
          nearCampus,
          insideCampus,
          zone: insideCampus ? 'inside' : nearCampus ? 'buffer' : 'outside',
          name: selected.name,
          distanceMeters: selected.distanceMeters,
          bufferMeters: CAMPUS_BUFFER_RADIUS_METERS,
          source: 'aoi',
        });
        return;
      }
    }

    const placeEndpoint = new URL('https://restapi.amap.com/v3/place/around');
    placeEndpoint.searchParams.set('key', key);
    placeEndpoint.searchParams.set('location', `${longitude},${latitude}`);
    placeEndpoint.searchParams.set('types', '141201');
    placeEndpoint.searchParams.set('radius', '5000');
    placeEndpoint.searchParams.set('sortrule', 'distance');
    placeEndpoint.searchParams.set('offset', '12');
    placeEndpoint.searchParams.set('page', '1');
    placeEndpoint.searchParams.set('extensions', 'base');
    placeEndpoint.searchParams.set('output', 'json');

    const placeResponse = await fetch(placeEndpoint, {
      signal: AbortSignal.timeout(6000),
    });
    if (!placeResponse.ok) {
      respond({ found: false, reason: 'lookup-unavailable' });
      return;
    }
    const placeData = await placeResponse.json();
    const nearestCampus = (Array.isArray(placeData.pois) ? placeData.pois : [])
      .map((poi) => ({
        name: String(poi.name || '').trim(),
        distanceMeters: Number(poi.distance),
      }))
      .filter(
        (poi) => poi.name && Number.isFinite(poi.distanceMeters),
      )
      .sort((left, right) => left.distanceMeters - right.distanceMeters)[0];

    respond({
      found: Boolean(nearestCampus),
      nearCampus: false,
      insideCampus: false,
      zone: 'outside',
      name: nearestCampus?.name || null,
      distanceMeters: nearestCampus?.distanceMeters ?? null,
      bufferMeters: CAMPUS_BUFFER_RADIUS_METERS,
      source: nearestCampus ? 'poi' : 'none',
    });
  } catch {
    respond({ found: false, reason: 'lookup-unavailable' });
  }
}

createServer(async (req, res) => {
  try {
    const requestUrl = new URL(req.url, 'http://127.0.0.1');
    let pathname = decodeURIComponent(requestUrl.pathname);
    if (pathname === '/api/amap/campus-nearby') {
      if (req.method !== 'GET') {
        res.writeHead(405, { Allow: 'GET' }).end();
        return;
      }
      await handleCampusNearby(requestUrl, res);
      return;
    }
    if (pathname === '/api/amap/campus-context') {
      if (req.method !== 'GET') {
        res.writeHead(405, { Allow: 'GET' }).end();
        return;
      }
      await handleCampusContext(requestUrl, res);
      return;
    }
    const legacyVersion = pathname.match(/^\/(v(?:[1-9]|1[0-9]|20))(?=\/|$)(.*)$/);
    if (legacyVersion && directoryByLegacyVersion.has(legacyVersion[1])) {
      const suffix = legacyVersion[2] || '/';
      res.writeHead(308, {
        Location: `/${directoryByLegacyVersion.get(legacyVersion[1])}${suffix}`,
      }).end();
      return;
    }
    if (pathname.startsWith('/personal-safety-check-in/student/')) {
      pathname = pathname.replace(
        '/personal-safety-check-in/student/',
        `/${firstVersionDirectory}/student/`,
      );
    }
    const local = path.resolve(root, '.' + pathname);
    const relative = path.relative(root, local);
    if (relative.startsWith('..' + path.sep) || relative === '..' || path.isAbsolute(relative)) {
      res.writeHead(404).end();
      return;
    }
    const metadata = await stat(local);
    if (metadata.isDirectory() && !pathname.endsWith('/')) {
      res.writeHead(308, { Location: pathname + '/' }).end();
      return;
    }
    const file = metadata.isDirectory() ? path.join(local, 'index.html') : local;
    const info = await stat(file);
    if (!info.isFile()) {
      res.writeHead(404).end();
      return;
    }
    const isolatedStudent = /^\/v\d+-\d{8}-\d{6}-[^/]+\/student\//.test(pathname);
    res.writeHead(200, {
      'Content-Type': mime[path.extname(file)] || 'application/octet-stream',
      'Content-Length': info.size,
      'Cache-Control': 'no-store',
      ...(isolatedStudent ? {
        'Cross-Origin-Opener-Policy': 'same-origin',
        'Cross-Origin-Embedder-Policy': 'credentialless',
      } : {}),
    });
    if (req.method === 'HEAD') {
      res.end();
      return;
    }
    createReadStream(file).on('error', () => res.destroy()).pipe(res);
  } catch {
    res.writeHead(404).end('Not found');
  }
}).listen(port, '127.0.0.1', () => console.log(`HERE 预览 http://127.0.0.1:${port}/`));
