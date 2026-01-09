import { Asset } from 'expo-asset';
import * as FileSystem from 'expo-file-system/legacy';
import { ImageSourcePropType } from 'react-native';

export type IssuerRecord = {
  imageNumber: number;
  name: string;
  ticker: string;
  headline: string;
  tag: string;
  bio: string;
  price: number;
};

let cachedIssuers: IssuerRecord[] | null = null;

const issuerImages: Record<number, ImageSourcePropType> = {
  1: require('../assets/1.png'),
  2: require('../assets/2.png'),
  3: require('../assets/3.png'),
  4: require('../assets/4.png'),
  5: require('../assets/5.png'),
  6: require('../assets/6.png'),
  7: require('../assets/7.png'),
  8: require('../assets/8.png'),
  9: require('../assets/9.png'),
  10: require('../assets/10.png'),
  11: require('../assets/11.png'),
  12: require('../assets/12.png'),
  13: require('../assets/13.png'),
  14: require('../assets/14.png'),
  15: require('../assets/15.png'),
  16: require('../assets/16.png'),
  17: require('../assets/17.png'),
  18: require('../assets/18.png'),
  19: require('../assets/19.png'),
  20: require('../assets/20.png'),
  21: require('../assets/21.png'),
  22: require('../assets/22.png'),
  23: require('../assets/23.png'),
  24: require('../assets/24.png'),
  25: require('../assets/25.png'),
  26: require('../assets/26.png'),
  27: require('../assets/27.png'),
  28: require('../assets/28.png'),
  29: require('../assets/29.png'),
  30: require('../assets/30.png'),
};

function normalizeTicker(value: string) {
  return value.trim();
}

async function readDataFile() {
  const asset = Asset.fromModule(require('../assets/data.txt'));
  await asset.downloadAsync();

  const assetUri = asset.localUri ?? asset.uri;
  if (!assetUri) {
    throw new Error('Unable to resolve data.txt asset URI.');
  }

  if (assetUri.startsWith('http')) {
    const response = await fetch(assetUri);
    if (!response.ok) {
      throw new Error(`Failed to fetch data.txt (${response.status})`);
    }
    return response.text();
  }

  return FileSystem.readAsStringAsync(assetUri, {
    encoding: 'utf8',
  });
}

function parseIssuers(raw: string): IssuerRecord[] {
  const lines = raw
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);

  const [, ...rows] = lines; // skip header row

  return rows
    .map((line) => {
      const parts = line.split('|');
      if (parts.length < 7) {
        return null;
      }

      const [imageNumber, name, ticker, headline, tag, bio, priceText] = parts.map((part) => part.trim());
      const price = Number.parseFloat(priceText) || 0;

      if (!name || !ticker) {
        return null;
      }

      return {
        imageNumber: Number.parseInt(imageNumber, 10) || 0,
        name,
        ticker: normalizeTicker(ticker),
        headline: headline ?? '',
        tag: tag ?? '',
        bio: bio ?? '',
        price,
      } as IssuerRecord;
    })
    .filter(Boolean) as IssuerRecord[];
}

export async function loadIssuers(): Promise<IssuerRecord[]> {
  if (cachedIssuers) {
    return cachedIssuers;
  }

  const raw = await readDataFile();
  cachedIssuers = parseIssuers(raw);
  return cachedIssuers;
}

export async function getIssuerByTicker(ticker: string) {
  const issuers = await loadIssuers();
  const normalizedTicker = normalizeTicker(ticker).toLowerCase();
  return issuers.find((issuer) => issuer.ticker.toLowerCase() === normalizedTicker);
}

export function formatPrice(value: number) {
  return `$${value.toFixed(2)}`;
}

export function deriveChangePercent(ticker: string) {
  const seed = ticker.split('').reduce((total, char) => total + char.charCodeAt(0), 0);
  return ((seed % 21) - 10) / 2; // deterministic range: -5% to +5%
}

export function formatChange(change: number) {
  const sign = change >= 0 ? '+' : '';
  return `${sign}${change.toFixed(2)}%`;
}

export function getIssuerImageSource(imageNumber?: number): ImageSourcePropType | undefined {
  if (!imageNumber) return undefined;
  return issuerImages[imageNumber];
}
