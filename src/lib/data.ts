export interface Product {
  id: string;
  title: string;
  cat: string;
  price: number;
  img: string;
  alt: string;
  badge?: string;
  colors: string[];
  sizes: string[];
  oos: string[];
  sku: string;
}

export interface Category {
  id: string;
  name: string;
  img: string;
  count: number;
}

export interface JournalItem {
  id: string;
  tag: string;
  title: string;
  img: string;
  date: string;
  read: string;
}

export interface LookbookImage {
  src: string;
  cap: string;
  cls: string;
}

export interface HeroStory {
  img: string;
  look: string;
  title: string;
  loc: string;
}

const IMG = (id: string) => `/images/${id}.jpg`;

export const PRODUCTS: Product[] = [
  { id: 'p1', title: 'BLOSSOM MONOGRAM TEE', cat: 'TOPS', price: 6900, img: IMG('p01'), alt: IMG('p02'), badge: 'NEW', colors: ['#E8E8E6', '#F2B8C6'], sizes: ['S','M','L','XL'], oos: [], sku: 'SX-T-0101' },
  { id: 'p2', title: 'C.P. FLEECE CARGO SHORT', cat: 'BOTTOMS', price: 8400, img: IMG('p05'), alt: IMG('p06'), badge: 'DROP 03', colors: ['#111'], sizes: ['S','M','L','XL'], oos: ['S'], sku: 'SX-B-0214' },
  { id: 'p3', title: 'USA №3 BAGGY SWEATPANT', cat: 'BOTTOMS', price: 9800, img: IMG('p15'), alt: IMG('p16'), colors: ['#111', '#1a2a5a', '#6B1A1A'], sizes: ['M','L','XL'], oos: ['M'], sku: 'SX-B-0308', badge: 'HOT' },
  { id: 'p4', title: 'CLASSIC BURGUNDY CREW', cat: 'TOPS', price: 5200, img: IMG('p25'), alt: IMG('p26'), colors: ['#8A2B2B', '#111', '#EFEBE4'], sizes: ['S','M','L','XL'], oos: [], sku: 'SX-T-0402' },
  { id: 'p5', title: 'MAISON PARIS INVERTED CREW', cat: 'KNITWEAR', price: 11400, img: IMG('p35'), alt: IMG('p36'), colors: ['#111'], sizes: ['S','M','L'], oos: [], sku: 'SX-K-0511', badge: 'ARCHIVE' },
  { id: 'p6', title: 'LONDON ENGLAND ZIP HOODIE', cat: 'OUTERWEAR', price: 13600, img: IMG('p45'), alt: IMG('p46'), colors: ['#111'], sizes: ['M','L','XL'], oos: ['M','XL'], sku: 'SX-O-0605' },
  { id: 'p7', title: 'BARCELONA JERSEY SET', cat: 'SETS', price: 17200, img: IMG('p10'), alt: IMG('p11'), colors: ['#1a2a5a','#6B1A1A'], sizes: ['S','M','L','XL'], oos: [], sku: 'SX-S-0702', badge: 'FW26' },
  { id: 'p8', title: 'GREY STUDIO CREW', cat: 'TOPS', price: 4900, img: IMG('p50'), alt: IMG('p51'), colors: ['#EFEBE4','#111'], sizes: ['S','M','L','XL','XXL'], oos: [], sku: 'SX-T-0809' },
];

export const CATEGORIES: Category[] = [
  { id: 'c1', name: 'MUJER', img: IMG('p30'), count: 128 },
  { id: 'c2', name: 'HOMBRE', img: IMG('p20'), count: 214 },
  { id: 'c3', name: 'ARCHIVE', img: IMG('p40'), count: 46 },
];

export const JOURNAL: JournalItem[] = [
  { id: 'j1', tag: 'INTERVIEW', title: 'Улицы Токио: архитектура пустых полей', img: IMG('p32'), date: '15.04.26', read: '6 МИН' },
  { id: 'j2', tag: 'LOOKBOOK', title: 'SS26 — между жарой и железобетоном', img: IMG('p08'), date: '02.04.26', read: '2 МИН' },
  { id: 'j3', tag: 'BACKSTAGE', title: 'Backstage: как собрана DROP 03', img: IMG('p12'), date: '28.03.26', read: '9 МИН' },
];

export const LOOKBOOK_IMAGES: LookbookImage[] = [
  { src: IMG('p02'), cap: 'LOOK 01', cls: 'm-a' },
  { src: IMG('p28'), cap: 'LOOK 02', cls: 'm-b' },
  { src: IMG('p42'), cap: 'LOOK 03', cls: 'm-c' },
  { src: IMG('p18'), cap: 'LOOK 04', cls: 'm-d' },
  { src: IMG('p22'), cap: 'LOOK 05', cls: 'm-e' },
  { src: IMG('p38'), cap: 'LOOK 06', cls: 'm-f' },
  { src: IMG('p48'), cap: 'LOOK 07', cls: 'm-g' },
  { src: IMG('p52'), cap: 'LOOK 08', cls: 'm-h' },
  { src: IMG('p33'), cap: 'LOOK 09', cls: 'm-i' },
];

export const HERO_STORIES: HeroStory[] = [
  { img: IMG('p20'), look: '01', title: 'URBAN RITUAL', loc: 'SEOUL' },
  { img: IMG('p30'), look: '02', title: 'CONCRETE BLOOM', loc: 'TOKYO' },
  { img: IMG('p40'), look: '03', title: 'GREY LANGUAGE', loc: 'MOSCOW' },
];
