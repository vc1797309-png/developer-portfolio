import { useMemo, useState, type FormEvent, type ReactNode } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { portfolioCopy } from '@/lib/portfolio-copy';
import { MAX_URL, TELEGRAM_URL } from '@/lib/contact-links';
import { LeadConfirmationDialog } from '@/components/lead-confirmation-dialog';
import type { BvOsLeadReceipt, BvOsMessenger, BvOsCalculatorData } from '@/lib/bvOsClient';
import type { CalculatorSlug } from '@/lib/calculator-routes';
import {
  additionalCalculatorBasePrices,
  calculateAdditionalCalculatorEstimate,
  createDefaultAdditionalCalculatorValue,
  getAdditionalRateOptions,
} from '@/lib/calculator-additional-estimates';
import { AdditionalCalculatorFields, type AdditionalCalculatorValue } from './AdditionalCalculatorFields';
import './calculators.css';

type Language = 'ru' | 'en';
type Mode = 'client' | 'admin' | 'embed';
type RepairKind = 'cosmetic' | 'capital' | 'designer';
type PropertyKind = 'secondary' | 'cottage' | 'newbuild';
type VehicleClass = 'compact' | 'sedan' | 'crossover' | 'suv';
type FilmKind = 'gloss' | 'matte' | 'selfHealing';
type CarZone = 'hood' | 'bumper' | 'fenders' | 'headlights' | 'roof' | 'doors';
type PriceOverrides = Record<string, number>;

export type InquiryValues = {
  name: string;
  contact: string;
  preferredMessenger: BvOsMessenger;
  consent: boolean;
  summary: string;
  calculatorData: BvOsCalculatorData;
};
export type EstimateSnapshot = {
  title: string;
  companyName: string;
  currency: 'RUB' | 'USD';
  rows: { label: string; value: number | string }[];
  total: number;
  duration?: string;
  summary: string;
};
export type CalculatorToolPageProps = {
  language: Language;
  slug: CalculatorSlug;
  hrefFor: (path: string) => string;
  onInquiry: (values: InquiryValues) => Promise<BvOsLeadReceipt>;
  onDownloadPdf: (snapshot: EstimateSnapshot) => Promise<void>;
};

const labels = {
  ru: {
    back: 'Все калькуляторы', demo: 'Все суммы — настраиваемые демонстрационные оценки, не оферта и не фиксированная цена.',
    clientMode: 'Глазами клиента', adminMode: 'Настройка прайса (админка)', embedMode: 'Код для вставки',
    works: 'Работы', materials: 'Материалы', duration: 'Срок', total: 'Итого',
    estimate: 'Предварительная смета', pdf: 'Скачать PDF', inquiryTitle: 'Обсудить проект',
    inquiryCopy: 'Оставьте контакты — текущая конфигурация будет приложена к обращению.',
    name: 'Имя', contact: 'Телефон или ник в мессенджере', messenger: 'Предпочтительный способ связи',
    consent: 'Согласен(на) на обработку персональных данных для ответа на обращение.',
    privacyLead: 'Перед отправкой вы передаёте имя, контакт и параметры расчёта. Подробнее — в',
    privacy: 'политике конфиденциальности', send: 'Отправить обращение', sending: 'Отправка…',
    success: 'Обращение отправлено. Спасибо, я свяжусь с вами.', error: 'Не удалось отправить обращение. Проверьте данные и попробуйте ещё раз.',
    pdfSuccess: 'PDF подготовлен.', pdfError: 'Не удалось подготовить PDF. Попробуйте ещё раз.',
    consentError: 'Подтвердите согласие, чтобы отправить персональные данные.',
    company: 'Название компании', save: 'Настройки применяются локально к этой демонстрации.',
    reset: 'Сбросить цены', embedTitle: 'Вставка калькулятора на сайт', embedCopy: 'Код iframe использует текущий маршрут. На целевом сайте проверьте политику безопасности и разрешённые источники.',
    copy: 'Скопировать код', copied: 'Код скопирован', copyError: 'Не удалось скопировать автоматически. Выделите код и скопируйте вручную.',
    requestAdaptation: 'Заказать адаптацию под мой сайт',
    categoryProperty: 'Объект', area: 'Площадь', m2: 'м²', repair: 'Тип ремонта', bathroom: 'Санузел под ключ',
    optional: 'Дополнительные услуги', underfloor: 'Тёплый пол', ceilings: 'Натяжные потолки', electrical: 'Электрика',
    secondary: 'Вторичка', cottage: 'Коттедж', newbuild: 'Новостройка', cosmetic: 'Косметический', capital: 'Капитальный', designer: 'Дизайнерский',
    class: 'Класс автомобиля', zonesTitle: 'Зоны оклейки', zonesHint: 'Выберите элементы кузова кликом или клавишей Enter / пробел.',
    package: 'Готовый пакет', riskPackage: 'Зоны риска', fullPackage: 'Весь кузов', customPackage: 'Выбор зон',
    film: 'Тип плёнки', gloss: 'Глянцевая', matte: 'Матовая', selfHealing: 'Самовосстанавливающаяся',
    addOns: 'Дополнительно', ceramic: 'Керамическое покрытие', glass: 'Защита стёкол', edge: 'Подворот кромок',
    compact: 'Компактный', sedan: 'Седан', crossover: 'Кроссовер', suv: 'Внедорожник',
    demoLabel: 'Демонстрационный расчёт', embedLang: 'Язык интерфейса',
    currencyNote: 'Для английской версии используется условный курс 95 ₽ за $1, он не обновляется автоматически.',
  },
  en: {
    back: 'All calculators', demo: 'All amounts are configurable demonstration estimates, not an offer or fixed price.',
    clientMode: 'Customer view', adminMode: 'Pricing setup', embedMode: 'Embed code',
    works: 'Work', materials: 'Materials', duration: 'Duration', total: 'Total',
    estimate: 'Preliminary estimate', pdf: 'Download PDF', inquiryTitle: 'Discuss your project',
    inquiryCopy: 'Leave your contact details; the current configuration will be included with your inquiry.',
    name: 'Name', contact: 'Phone or messenger username', messenger: 'Preferred contact method',
    consent: 'I agree to the processing of my personal data so you can respond to my inquiry.',
    privacyLead: 'Before sending, you share your name, contact details, and estimate settings. Details are in the',
    privacy: 'privacy policy', send: 'Send inquiry', sending: 'Sending…',
    success: 'Inquiry sent. Thank you — I will be in touch.', error: 'The inquiry could not be sent. Check your details and try again.',
    pdfSuccess: 'PDF is ready.', pdfError: 'Could not prepare the PDF. Please try again.',
    consentError: 'Please provide consent before sending personal data.',
    company: 'Company name', save: 'Settings apply locally to this demonstration.',
    reset: 'Reset prices', embedTitle: 'Embed this calculator', embedCopy: 'The iframe uses the current route. Check your target site security policy and allowed origins.',
    copy: 'Copy code', copied: 'Code copied', copyError: 'Automatic copy failed. Select and copy the code manually.',
    requestAdaptation: 'Request adaptation for my website',
    categoryProperty: 'Property', area: 'Area', m2: 'm²', repair: 'Repair type', bathroom: 'Bathroom renovation',
    optional: 'Optional services', underfloor: 'Underfloor heating', ceilings: 'Stretch ceiling', electrical: 'Electrical work',
    secondary: 'Resale property', cottage: 'Cottage', newbuild: 'New build', cosmetic: 'Cosmetic', capital: 'Capital', designer: 'Design-led',
    class: 'Vehicle class', zonesTitle: 'Film coverage zones', zonesHint: 'Select body panels by click or press Enter / Space.',
    package: 'Ready-made package', riskPackage: 'Risk zones', fullPackage: 'Full body', customPackage: 'Custom selection',
    film: 'Film type', gloss: 'Gloss', matte: 'Matte', selfHealing: 'Self-healing',
    addOns: 'Add-ons', ceramic: 'Ceramic coating', glass: 'Glass protection', edge: 'Wrapped panel edges',
    compact: 'Compact', sedan: 'Sedan', crossover: 'Crossover', suv: 'SUV',
    demoLabel: 'Demonstration estimate', embedLang: 'Interface language',
    currencyNote: 'The English version uses a fixed illustrative rate of RUB 95 per USD 1; it is not updated automatically.',
  },
} as const;

const DEMO_RUB_PER_USD = 95;
const basePrices: PriceOverrides = {
  rateCosmetic: 4900, rateCapital: 8200, rateDesigner: 11400, materialRate: 2600,
  bathroom: 48500, underfloorRate: 950, ceilingRate: 900, electricalRate: 1350,
  carCompact: 165000, carSedan: 190000, carCrossover: 225000, carSuv: 265000,
  filmGloss: 1, filmMatte: 1.18, filmSelfHealing: 1.36,
  zoneHood: 35000, zoneBumper: 25000, zoneFenders: 26000, zoneHeadlights: 12000, zoneRoof: 40000, zoneDoors: 55000,
  addonCeramic: 18000, addonGlass: 9500, addonEdge: 11000,
  ...additionalCalculatorBasePrices,
};

const zoneNames: Record<CarZone, Record<Language, string>> = {
  hood: { ru: 'Капот', en: 'Hood' }, bumper: { ru: 'Бампер', en: 'Bumper' },
  fenders: { ru: 'Крылья', en: 'Fenders' }, headlights: { ru: 'Фары', en: 'Headlights' },
  roof: { ru: 'Крыша', en: 'Roof' }, doors: { ru: 'Двери', en: 'Doors' },
};
const allZones: CarZone[] = ['hood', 'bumper', 'fenders', 'headlights', 'roof', 'doors'];
const riskZones: CarZone[] = ['hood', 'bumper', 'fenders', 'headlights'];
const initialZoneSet = (items: CarZone[]) => new Set<CarZone>(items);
const displayAmount = (value: number, language: Language) =>
  language === 'ru' ? value : Math.round(value / DEMO_RUB_PER_USD);

function normalizeAdminRates(rows: (string | number | undefined)[][]) {
  return rows.map(([key, label, step, max]) => ({
    key: String(key),
    label: String(label),
    step: typeof step === 'number' ? step : undefined,
    max: typeof max === 'number' ? max : undefined,
  }));
}

const formatMoney = (value: number, language: Language) => new Intl.NumberFormat(
  language === 'ru' ? 'ru-RU' : 'en-US',
  { style: 'currency', currency: language === 'ru' ? 'RUB' : 'USD', maximumFractionDigits: 0 },
).format(displayAmount(value, language));

function displayRate(key: string, value: number, language: Language) {
  if (language === 'ru' || key.startsWith('film') || key === 'equipmentShiftDiscount' || key === 'cleaningCrewHoursPer100M2') return value;
  return displayAmount(value, language);
}

function storeRate(key: string, value: number, language: Language) {
  if (language === 'ru' || key.startsWith('film') || key === 'equipmentShiftDiscount' || key === 'cleaningCrewHoursPer100M2') return value;
  return value * DEMO_RUB_PER_USD;
}

function formatDuration(days: number, language: Language) {
  if (language === 'en') return `${days} working days`;
  const lastTwo = days % 100;
  const last = days % 10;
  const unit = lastTwo >= 11 && lastTwo <= 14
    ? 'рабочих дней'
    : last === 1
      ? 'рабочий день'
      : last >= 2 && last <= 4
        ? 'рабочих дня'
        : 'рабочих дней';
  return `${days} ${unit}`;
}

function ChoiceButton({ selected, onClick, children, testId }: { selected: boolean; onClick: () => void; children: ReactNode; testId: string }) {
  return <button type="button" className="calc-choice" aria-pressed={selected} onClick={onClick} data-testid={testId}>
    <span className="calc-choice-mark" aria-hidden="true">{selected ? '✓' : ''}</span>{children}
  </button>;
}

function CarMap({ selected, onToggle, language }: { selected: Set<CarZone>; onToggle: (zone: CarZone) => void; language: Language }) {
  const zone = (key: CarZone, labelX: number, labelY: number, shape: ReactNode) => (
    <g className={`calc-car-zone${selected.has(key) ? ' selected' : ''}`} role="button" tabIndex={0}
      aria-label={`${zoneNames[key][language]}${selected.has(key) ? language === 'ru' ? ', выбрано' : ', selected' : ''}`}
      aria-pressed={selected.has(key)} data-testid={`zone-${key}`}
      onClick={() => onToggle(key)}
      onKeyDown={(event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); onToggle(key); } }}>
      {shape}<text className="calc-zone-label" x={labelX} y={labelY}>{zoneNames[key][language]}</text>
    </g>
  );

  return <svg className="calc-car-svg" viewBox="0 0 360 230" role="group" aria-label={language === 'ru' ? 'Схема автомобиля сверху' : 'Top-down vehicle diagram'}>
    <path className="calc-vehicle" d="M108 18 Q180 1 252 18 L282 47 Q302 61 302 92 L302 169 Q301 194 277 207 Q180 226 83 207 Q59 194 58 169 L58 92 Q58 61 78 47 Z" />
    <path className="calc-vehicle" d="M116 55 Q180 42 244 55 L260 83 L260 145 Q180 158 100 145 L100 83 Z" />
    {zone('hood', 180, 39, <rect x="127" y="18" width="106" height="29" rx="8" />)}
    {zone('bumper', 180, 192, <path d="M88 182 Q180 197 272 182 L258 205 Q180 222 102 205 Z" />)}
    {zone('fenders', 79, 94, <><path d="M61 70 Q82 57 96 72 L94 128 Q80 141 61 128 Z" /><path d="M264 72 Q278 57 299 70 L299 128 Q280 141 266 128 Z" /></>)}
    {zone('headlights', 180, 55, <><rect x="91" y="56" width="36" height="10" rx="4" /><rect x="233" y="56" width="36" height="10" rx="4" /></>)}
    {zone('roof', 180, 104, <rect x="133" y="82" width="94" height="44" rx="13" />)}
    {zone('doors', 180, 144, <><rect x="102" y="130" width="66" height="21" rx="4" /><rect x="192" y="130" width="66" height="21" rx="4" /></>)}
  </svg>;
}

export function CalculatorToolPage({ language, slug, hrefFor, onInquiry, onDownloadPdf }: CalculatorToolPageProps) {
  const copy = labels[language];
  const privacyCopy = portfolioCopy[language].contact.privacyPolicy;
  const isRenovation = slug === 'remont-kvartir';
  const isDetailing = slug === 'auto-detailing';
  const isAdditionalCalculator = !isRenovation && !isDetailing;
  const titleBySlug: Record<CalculatorSlug, Record<Language, string>> = {
    'remont-kvartir': { ru: 'Ремонт квартир под ключ', en: 'Turnkey apartment renovation' },
    'auto-detailing': { ru: 'Детейлинг и оклейка авто плёнкой', en: 'Car detailing and paint protection film' },
    'spectehnika-omsk': { ru: 'Аренда спецтехники в Омске', en: 'Heavy equipment rental in Omsk' },
    'mebel-zakaz': { ru: 'Мебель на заказ', en: 'Custom furniture' },
    'zabory-vorota': { ru: 'Заборы и автоматические ворота', en: 'Fences and gates' },
    'cleaning-omsk': { ru: 'Клининг в Омске', en: 'Cleaning service in Omsk' },
  };
  const title = titleBySlug[slug][language];
  const showMaterials = slug !== 'cleaning-omsk';
  const materialsLabel = slug === 'spectehnika-omsk'
    ? (language === 'ru' ? 'Подача и доставка техники' : 'Equipment dispatch and delivery')
    : slug === 'mebel-zakaz'
      ? (language === 'ru' ? 'Фасады, фурнитура и столешница' : 'Fronts, hardware, and worktop')
      : copy.materials;
  const estimateTimeLabel = slug === 'cleaning-omsk'
    ? (language === 'ru' ? 'Время бригады' : 'Crew time')
    : copy.duration;
  const [mode, setMode] = useState<Mode>('client');
  const [companyName, setCompanyName] = useState(language === 'ru' ? 'Демонстрационная компания' : 'Demo company');
  const [priceOverrides, setPriceOverrides] = useState<PriceOverrides>({ ...basePrices });
  const [property, setProperty] = useState<PropertyKind>('secondary');
  const [area, setArea] = useState(64);
  const [repair, setRepair] = useState<RepairKind>('capital');
  const [bathroom, setBathroom] = useState(true);
  const [remontExtras, setRemontExtras] = useState({ underfloor: false, ceilings: false, electrical: false });
  const [vehicle, setVehicle] = useState<VehicleClass>('crossover');
  const [zones, setZones] = useState<Set<CarZone>>(initialZoneSet(riskZones));
  const [film, setFilm] = useState<FilmKind>('selfHealing');
  const [addons, setAddons] = useState({ ceramic: false, glass: false, edge: false });
  const additionalSlug: AdditionalCalculatorValue['slug'] = isAdditionalCalculator ? slug as AdditionalCalculatorValue['slug'] : 'spectehnika-omsk';
  const [additionalValue, setAdditionalValue] = useState<AdditionalCalculatorValue>(() => createDefaultAdditionalCalculatorValue(additionalSlug));
  const [customer, setCustomer] = useState({
    name: '',
    contact: '',
    preferredMessenger: 'telegram' as BvOsMessenger,
    consent: false,
  });
  const [submitState, setSubmitState] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [receipt, setReceipt] = useState<BvOsLeadReceipt | null>(null);
  const [pdfState, setPdfState] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [formError, setFormError] = useState('');
  const [copyStatus, setCopyStatus] = useState('');
  const [privacyOpen, setPrivacyOpen] = useState(false);

  const estimate = useMemo(() => {
    if (isRenovation) {
      const workRate = priceOverrides[`rate${repair[0].toUpperCase()}${repair.slice(1)}`] ?? basePrices.rateCapital;
      const propertyFactor: Record<PropertyKind, number> = { secondary: 1, cottage: 1.12, newbuild: 0.93 };
      const works = Math.round(area * workRate * propertyFactor[property]);
      const materials = Math.round(area * priceOverrides.materialRate * propertyFactor[property]);
      const extras = (bathroom ? priceOverrides.bathroom : 0)
        + (remontExtras.underfloor ? area * priceOverrides.underfloorRate : 0)
        + (remontExtras.ceilings ? area * priceOverrides.ceilingRate : 0)
        + (remontExtras.electrical ? area * priceOverrides.electricalRate : 0);
      const days = Math.max(10, Math.round(area * (repair === 'designer' ? 0.72 : repair === 'capital' ? 0.54 : 0.32)));
      return { works: works + extras, materials, days, duration: formatDuration(days, language), total: works + materials + extras, details: [] };
    }
    if (!isDetailing) return calculateAdditionalCalculatorEstimate(additionalValue, priceOverrides, language);
    const classPrice = priceOverrides[`car${vehicle[0].toUpperCase()}${vehicle.slice(1)}`] ?? basePrices.carCrossover;
    const zoneSum = [...zones].reduce((sum, zoneKey) => sum + priceOverrides[`zone${zoneKey[0].toUpperCase()}${zoneKey.slice(1)}`], 0);
    const isFullCoverage = allZones.every((zoneKey) => zones.has(zoneKey));
    const isRiskPackage = riskZones.length === zones.size && riskZones.every((zoneKey) => zones.has(zoneKey));
    const packageBase = isFullCoverage
      ? classPrice
      : isRiskPackage
        ? Math.round(classPrice * 0.58)
        : zoneSum;
    const zoneAdjusted = Math.round(packageBase * priceOverrides[`film${film[0].toUpperCase()}${film.slice(1)}`]);
    const extras = (addons.ceramic ? priceOverrides.addonCeramic : 0) + (addons.glass ? priceOverrides.addonGlass : 0) + (addons.edge ? priceOverrides.addonEdge : 0);
    const materialShare = Math.round(zoneAdjusted * 0.62);
    const days = Math.max(1, Math.ceil(zones.size / 2));
    return { works: zoneAdjusted - materialShare + extras, materials: materialShare, days, duration: formatDuration(days, language), total: zoneAdjusted + extras, details: [] };
  }, [isRenovation, isDetailing, area, repair, property, bathroom, remontExtras, priceOverrides, vehicle, zones, film, addons, additionalValue, language]);

  const configurationSummary = useMemo(() => {
    const lines = [
      `${title}`,
      `${copy.demoLabel}: ${formatMoney(estimate.total, language)}`,
      `${copy.works}: ${formatMoney(estimate.works, language)}`,
      ...(showMaterials ? [`${materialsLabel}: ${formatMoney(estimate.materials, language)}`] : []),
      `${estimateTimeLabel}: ${estimate.duration}`,
    ];
    if (isRenovation) {
      lines.push(`${copy.categoryProperty}: ${copy[property]}; ${copy.area}: ${area} ${copy.m2}; ${copy.repair}: ${copy[repair]}`);
       lines.push(`${copy.bathroom}: ${bathroom ? (language === 'ru' ? 'да' : 'yes') : (language === 'ru' ? 'нет' : 'no')}`);
      const extras = Object.entries(remontExtras).filter(([, enabled]) => enabled).map(([key]) => copy[key as keyof typeof copy]);
      lines.push(`${copy.optional}: ${extras.length ? extras.join(', ') : '—'}`);
    } else if (isDetailing) {
      lines.push(`${copy.class}: ${copy[vehicle]}; ${copy.film}: ${copy[film]}`);
      lines.push(`${copy.zonesTitle}: ${[...zones].map((zoneKey) => zoneNames[zoneKey][language]).join(', ') || '—'}`);
      lines.push(`${copy.addOns}: ${Object.entries(addons).filter(([, enabled]) => enabled).map(([key]) => copy[key as keyof typeof copy]).join(', ') || '—'}`);
    } else lines.push(...estimate.details);
    return lines.join('\n');
  }, [title, copy, estimate, language, isRenovation, isDetailing, property, area, repair, bathroom, remontExtras, vehicle, film, zones, addons, showMaterials, estimateTimeLabel]);

  const embedUrl = typeof window === 'undefined'
    ? ''
    : (() => {
        const url = new URL(window.location.href);
        url.searchParams.set('embed', '1');
        return url.toString();
      })();
  const embedCode = `<iframe src="${embedUrl}" title="${title}" width="100%" height="820" loading="lazy" style="border:0;max-width:100%;"></iframe>`;

  const toggleAddon = (key: keyof typeof addons) => setAddons((current) => ({ ...current, [key]: !current[key] }));
  const toggleRemontExtra = (key: keyof typeof remontExtras) => setRemontExtras((current) => ({ ...current, [key]: !current[key] }));
  const submitInquiry = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError('');
    setSubmitState('idle');
    if (!customer.consent) {
      setFormError(copy.consentError);
      setSubmitState('error');
      return;
    }
    if (customer.name.trim().length < 2 || customer.contact.trim().length < 3) {
      setFormError(copy.error);
      setSubmitState('error');
      return;
    }
    setSubmitState('sending');
    try {
      const modules = isAdditionalCalculator
        ? additionalValue.slug === 'spectehnika-omsk'
          ? [`${additionalValue.machine}`, `${additionalValue.quantity} ${additionalValue.unit}`, additionalValue.locationMode === 'outside' ? `${additionalValue.distanceKm} км за городом` : additionalValue.district]
          : additionalValue.slug === 'mebel-zakaz'
            ? [additionalValue.layout, `${additionalValue.lengthM} м`, additionalValue.facade, additionalValue.hardware, additionalValue.countertop]
            : additionalValue.slug === 'zabory-vorota'
              ? [`${additionalValue.lengthM} м`, `${additionalValue.heightM} м`, additionalValue.material, additionalValue.gate, ...(additionalValue.wicket ? ['калитка'] : [])]
              : [additionalValue.cleaningType, `${additionalValue.areaM2} м²`, `${additionalValue.bathrooms} санузл(а)`, ...(additionalValue.extras.windows ? ['мытьё окон'] : []), ...(additionalValue.extras.furniture ? ['чистка мебели'] : [])]
        : configurationSummary.split('\n').slice(4);
      const calculatorData: BvOsCalculatorData = {
        projectType: slug,
        modules,
        materialsOption: showMaterials ? materialsLabel : (language === 'ru' ? 'Не требуется' : 'Not applicable'),
        estimatedPrice: estimate.total,
        estimatedDays: estimate.days,
      };
      const submittedReceipt = await onInquiry({
        name: customer.name.trim(),
        contact: customer.contact.trim(),
        preferredMessenger: customer.preferredMessenger,
        consent: customer.consent,
        summary: configurationSummary,
        calculatorData,
      });
      setReceipt(submittedReceipt);
      setSubmitState('success');
      setCustomer({ name: '', contact: '', preferredMessenger: 'telegram', consent: false });
    } catch {
      setSubmitState('error');
      setFormError(copy.error);
    }
  };
  const downloadPdf = async () => {
    setPdfState('sending');
    try {
      await onDownloadPdf({
        title,
        companyName,
        currency: language === 'ru' ? 'RUB' : 'USD',
        rows: [
          { label: copy.works, value: displayAmount(estimate.works, language) },
          ...(showMaterials ? [{ label: materialsLabel, value: displayAmount(estimate.materials, language) }] : []),
          { label: estimateTimeLabel, value: estimate.duration },
          { label: copy.total, value: displayAmount(estimate.total, language) },
        ],
        total: displayAmount(estimate.total, language),
        duration: estimate.duration,
        summary: configurationSummary,
      });
      setPdfState('success');
    } catch {
      setPdfState('error');
    }
  };
  const copyEmbed = async () => {
    try {
      await navigator.clipboard.writeText(embedCode);
      setCopyStatus(copy.copied);
    } catch {
      setCopyStatus(copy.copyError);
    }
  };
  const updatePrice = (key: string, value: number) => setPriceOverrides((current) => ({ ...current, [key]: Math.max(0, value) }));
  const renderAdditionalFields = () => {
    switch (slug) {
      case 'spectehnika-omsk':
        return additionalValue.slug === slug
          ? <AdditionalCalculatorFields slug={slug} language={language} value={additionalValue} onChange={(nextValue) => setAdditionalValue(nextValue)} />
          : null;
      case 'mebel-zakaz':
        return additionalValue.slug === slug
          ? <AdditionalCalculatorFields slug={slug} language={language} value={additionalValue} onChange={(nextValue) => setAdditionalValue(nextValue)} />
          : null;
      case 'zabory-vorota':
        return additionalValue.slug === slug
          ? <AdditionalCalculatorFields slug={slug} language={language} value={additionalValue} onChange={(nextValue) => setAdditionalValue(nextValue)} />
          : null;
      case 'cleaning-omsk':
        return additionalValue.slug === slug
          ? <AdditionalCalculatorFields slug={slug} language={language} value={additionalValue} onChange={(nextValue) => setAdditionalValue(nextValue)} />
          : null;
      default:
        return null;
    }
  };
  const additionalAdminRates = isAdditionalCalculator
    ? getAdditionalRateOptions(slug as AdditionalCalculatorValue['slug'], language).map(({ key, label, step }) => [key, label, step, key === 'equipmentShiftDiscount' ? 1 : undefined])
    : [];

  return (
    <main className="calc-page calc-workbench">
      <div className="calc-shell">
        <a className="calc-back" href={hrefFor('/calculators')} data-testid="link-calculators-back"><span aria-hidden="true">←</span>{copy.back}</a>
        <header className="calc-tool-header">
          <div><p className="calc-eyebrow">{companyName}</p><h1 className="calc-heading">{title}</h1></div>
          <aside className="calc-demo-notice">{copy.demo} {copy.currencyNote}</aside>
        </header>
        <div className="calc-mode-tabs" role="tablist" aria-label={language === 'ru' ? 'Режим калькулятора' : 'Calculator mode'}>
          {(['client', 'admin', 'embed'] as Mode[]).map((item) => (
            <button type="button" role="tab" aria-selected={mode === item} className="calc-mode-tab" key={item}
              onClick={() => setMode(item)} data-testid={`tab-mode-${item}`}>
              {copy[item === 'client' ? 'clientMode' : item === 'admin' ? 'adminMode' : 'embedMode']}
            </button>
          ))}
        </div>

        {mode === 'client' && <>
          <div className="calc-workbench-grid">
            <section className="calc-panel calc-config-panel" aria-label={title}>
      {isRenovation ? (
                <>
                  <div className="calc-config-section">
                    <h2 className="calc-section-title">{copy.categoryProperty}</h2>
                    <div className="calc-choice-grid" style={{ marginTop: 13 }}>
                      {(['newbuild', 'secondary', 'cottage'] as PropertyKind[]).map((item) => (
                        <ChoiceButton key={item} selected={property === item} onClick={() => setProperty(item)} testId={`choice-property-${item}`}>{copy[item]}</ChoiceButton>
                      ))}
                    </div>
                  </div>
                  <div className="calc-config-section">
                    <div className="calc-inline-row"><label className="calc-field-label" htmlFor="calc-area">{copy.area}</label><output className="calc-range-output" htmlFor="calc-area" data-testid="text-area">{area} {copy.m2}</output></div>
                    <input id="calc-area" className="calc-range" type="range" min="20" max="200" step="1" value={area}
                      onChange={(event) => setArea(Number(event.currentTarget.value))} data-testid="input-area" />
                    <div className="calc-inline-row calc-field-hint"><span>20 {copy.m2}</span><span>200 {copy.m2}</span></div>
                  </div>
                  <div className="calc-config-section">
                    <h2 className="calc-section-title">{copy.repair}</h2>
                    <div className="calc-choice-grid" style={{ marginTop: 13 }}>
                      {(['cosmetic', 'capital', 'designer'] as RepairKind[]).map((item) => (
                        <ChoiceButton key={item} selected={repair === item} onClick={() => setRepair(item)} testId={`choice-repair-${item}`}>{copy[item]}</ChoiceButton>
                      ))}
                    </div>
                  </div>
                  <div className="calc-config-section">
                    <label className="calc-check-row"><input type="checkbox" checked={bathroom} onChange={(event) => setBathroom(event.currentTarget.checked)} data-testid="input-bathroom" />{copy.bathroom}</label>
                  </div>
                  <div className="calc-config-section">
                    <h2 className="calc-section-title">{copy.optional}</h2>
                    <div className="calc-addons" style={{ marginTop: 15 }}>
                      {(['underfloor', 'ceilings', 'electrical'] as (keyof typeof remontExtras)[]).map((key) => (
                        <label className="calc-check-row" key={key}><input type="checkbox" checked={remontExtras[key]} onChange={() => toggleRemontExtra(key)} data-testid={`input-extra-${key}`} />{copy[key]}</label>
                      ))}
                    </div>
                  </div>
                </>
              ) : isDetailing ? (
                <>
                  <div className="calc-config-section">
                    <h2 className="calc-section-title">{copy.class}</h2>
                    <div className="calc-choice-grid" style={{ marginTop: 13 }}>
                      {(['compact', 'sedan', 'crossover', 'suv'] as VehicleClass[]).map((item) => (
                        <ChoiceButton key={item} selected={vehicle === item} onClick={() => setVehicle(item)} testId={`choice-vehicle-${item}`}>{copy[item]}</ChoiceButton>
                      ))}
                    </div>
                  </div>
                  <div className="calc-config-section">
                    <h2 className="calc-section-title">{copy.package}</h2>
                    <div className="calc-choice-grid" style={{ marginTop: 13 }}>
                      <ChoiceButton selected={zones.size === riskZones.length && riskZones.every((zoneKey) => zones.has(zoneKey))} onClick={() => setZones(initialZoneSet(riskZones))} testId="choice-package-risk">{copy.riskPackage}</ChoiceButton>
                      <ChoiceButton selected={allZones.every((zoneKey) => zones.has(zoneKey))} onClick={() => setZones(initialZoneSet(allZones))} testId="choice-package-full">{copy.fullPackage}</ChoiceButton>
                    </div>
                    <div className="calc-zones">
                      <p className="calc-zones-title"><span>{copy.zonesTitle}</span><span>{zones.size}</span></p>
                      <p className="calc-zones-hint">{copy.zonesHint}</p>
                      <CarMap selected={zones} language={language} onToggle={(zoneKey) => setZones((current) => {
                        const next = new Set(current);
                        if (next.has(zoneKey)) next.delete(zoneKey); else next.add(zoneKey);
                        return next;
                      })} />
                      <p className="calc-field-hint">{copy.customPackage}: {[...zones].map((zoneKey) => zoneNames[zoneKey][language]).join(', ') || '—'}</p>
                    </div>
                  </div>
                  <div className="calc-config-section">
                    <h2 className="calc-section-title">{copy.film}</h2>
                    <div className="calc-choice-grid" style={{ marginTop: 13 }}>
                      {(['gloss', 'matte', 'selfHealing'] as FilmKind[]).map((item) => (
                        <ChoiceButton key={item} selected={film === item} onClick={() => setFilm(item)} testId={`choice-film-${item}`}>{copy[item]}</ChoiceButton>
                      ))}
                    </div>
                  </div>
                  <div className="calc-config-section">
                    <h2 className="calc-section-title">{copy.addOns}</h2>
                    <div className="calc-addons" style={{ marginTop: 15 }}>
                      {(['ceramic', 'glass', 'edge'] as (keyof typeof addons)[]).map((key) => (
                        <label className="calc-check-row" key={key}><input type="checkbox" checked={addons[key]} onChange={() => toggleAddon(key)} data-testid={`input-addon-${key}`} />{copy[key]}</label>
                      ))}
                    </div>
                  </div>
                </>
              ) : renderAdditionalFields()}
            </section>

            <aside className="calc-panel calc-estimate" aria-live="polite" data-testid="status-estimate">
              <div className="calc-estimate-head">
                <h2 className="calc-estimate-title">{copy.estimate}</h2>
                <p className="calc-estimate-demo">{copy.demoLabel} · {companyName}</p>
              </div>
              <div className="calc-estimate-rows">
                <div className="calc-estimate-row"><span>{copy.works}</span><strong>{formatMoney(estimate.works, language)}</strong></div>
                {showMaterials && <div className="calc-estimate-row"><span>{materialsLabel}</span><strong>{formatMoney(estimate.materials, language)}</strong></div>}
                <div className="calc-estimate-row"><span>{estimateTimeLabel}</span><strong>{estimate.duration}</strong></div>
              </div>
              <div className="calc-estimate-total"><span>{copy.total}</span><strong>{formatMoney(estimate.total, language)}</strong></div>
              <div className="calc-estimate-actions">
                <button type="button" className="calc-button" onClick={downloadPdf} disabled={pdfState === 'sending'} data-testid="button-download-pdf">
                  {pdfState === 'sending' ? language === 'ru' ? 'Подготовка…' : 'Preparing…' : copy.pdf}
                </button>
                {pdfState === 'success' && <p className="calc-form-message success" role="status" data-testid="status-pdf-success">{copy.pdfSuccess}</p>}
                {pdfState === 'error' && <p className="calc-form-message error" role="alert" data-testid="status-pdf-error">{copy.pdfError}</p>}
              </div>
            </aside>
          </div>

          <form className="calc-panel calc-form-panel" onSubmit={submitInquiry}>
            <h2 className="calc-section-title">{copy.inquiryTitle}</h2>
            <p className="calc-section-copy">{copy.inquiryCopy}</p>
            <div className="calc-form-grid">
              <label><span className="calc-field-label">{copy.name}</span><input className="calc-field" type="text" name="name" autoComplete="name" minLength={2} required value={customer.name}
                onChange={(event) => setCustomer((current) => ({ ...current, name: event.currentTarget.value }))} data-testid="input-inquiry-name" /></label>
              <label><span className="calc-field-label">{copy.contact}</span><input className="calc-field" type="text" name="contact" autoComplete="tel" minLength={3} maxLength={120} required value={customer.contact}
                onChange={(event) => setCustomer((current) => ({ ...current, contact: event.currentTarget.value }))} data-testid="input-inquiry-contact" /></label>
              <label><span className="calc-field-label">{copy.messenger}</span><select className="calc-field" name="preferredMessenger" value={customer.preferredMessenger}
                onChange={(event) => setCustomer((current) => ({ ...current, preferredMessenger: event.currentTarget.value as BvOsMessenger }))} data-testid="select-inquiry-messenger">
                <option value="telegram">Telegram</option><option value="max">MAX</option><option value="whatsapp">WhatsApp</option><option value="phone">{language === 'ru' ? 'Телефон' : 'Phone'}</option>
              </select></label>
              <label className="calc-check-row calc-form-field-full"><input type="checkbox" checked={customer.consent} onChange={(event) => setCustomer((current) => ({ ...current, consent: event.currentTarget.checked }))} data-testid="input-inquiry-consent" />{copy.consent}</label>
            </div>
            <p className="calc-privacy">
              {copy.privacyLead}{' '}
              <a
                href="#privacy-policy"
                onClick={(event) => {
                  event.preventDefault();
                  setPrivacyOpen(true);
                }}
                data-testid="link-privacy-policy"
              >
                {copy.privacy}
              </a>.
            </p>
            <div className="calc-actions-inline">
              <button className="calc-button calc-button-primary" type="submit" disabled={submitState === 'sending'} data-testid="button-submit-inquiry">{submitState === 'sending' ? copy.sending : copy.send}</button>
            </div>
            {formError && <p className="calc-form-message error" role="alert" data-testid="status-inquiry-error">{formError}</p>}
            {submitState === 'success' && <p className="calc-form-message success" role="status" data-testid="status-inquiry-success">{copy.success}</p>}
            {submitState === 'error' && <div className="calc-actions-inline" role="group" aria-label={language === 'ru' ? 'Быстрая связь' : 'Contact directly'}>
              <a className="calc-button calc-button-primary" href={TELEGRAM_URL} target="_blank" rel="noopener noreferrer">Telegram</a>
              <a className="calc-button" href={MAX_URL} target="_blank" rel="noopener noreferrer">MAX</a>
            </div>}
          </form>
        </>}

        {mode === 'admin' && <section className="calc-panel calc-admin-panel">
          <p className="calc-eyebrow">{copy.adminMode}</p>
          <h2 className="calc-section-title">{copy.company}</h2>
          <input className="calc-field" style={{ marginTop: 12 }} value={companyName} onChange={(event) => setCompanyName(event.currentTarget.value)} aria-label={copy.company} data-testid="input-company-name" />
          <p className="calc-section-copy">{copy.save}</p>
          <h3 className="calc-section-title" style={{ marginTop: 28 }}>{language === 'ru' ? 'Демо-ставки' : 'Demo rates'}</h3>
          <div className="calc-admin-grid">
            {normalizeAdminRates(isRenovation ? [
              ['rateCosmetic', language === 'ru' ? 'Косметический ремонт · за м²' : 'Cosmetic work · per m²'],
              ['rateCapital', language === 'ru' ? 'Капитальный ремонт · за м²' : 'Capital work · per m²'],
              ['rateDesigner', language === 'ru' ? 'Дизайнерский ремонт · за м²' : 'Design-led work · per m²'],
              ['materialRate', language === 'ru' ? 'Материалы · за м²' : 'Materials · per m²'],
              ['bathroom', language === 'ru' ? 'Санузел под ключ' : 'Bathroom renovation'],
              ['underfloorRate', language === 'ru' ? 'Тёплый пол · за м²' : 'Underfloor heating · per m²'],
              ['ceilingRate', language === 'ru' ? 'Натяжные потолки · за м²' : 'Stretch ceiling · per m²'],
              ['electricalRate', language === 'ru' ? 'Электрика · за м²' : 'Electrical work · per m²'],
            ] : isDetailing ? [
              ['carCompact', language === 'ru' ? 'Компактный автомобиль' : 'Compact vehicle'],
              ['carSedan', language === 'ru' ? 'Седан' : 'Sedan'],
              ['carCrossover', language === 'ru' ? 'Кроссовер' : 'Crossover'],
              ['carSuv', language === 'ru' ? 'Внедорожник' : 'SUV'],
              ['filmGloss', language === 'ru' ? 'Коэффициент: глянец' : 'Multiplier: gloss'],
              ['filmMatte', language === 'ru' ? 'Коэффициент: матовая' : 'Multiplier: matte'],
              ['filmSelfHealing', language === 'ru' ? 'Коэффициент: самовосстановление' : 'Multiplier: self-healing'],
              ['addonCeramic', language === 'ru' ? 'Керамика' : 'Ceramic coating'],
              ['addonGlass', language === 'ru' ? 'Защита стёкол' : 'Glass protection'],
              ['addonEdge', language === 'ru' ? 'Подворот кромок' : 'Wrapped panel edges'],
              ...allZones.map((zoneKey) => [`zone${zoneKey[0].toUpperCase()}${zoneKey.slice(1)}`, `${zoneNames[zoneKey][language]} · ${language === 'ru' ? 'зона' : 'zone'}`]),
            ] : additionalAdminRates).map(({ key, label, step: rateStep, max: rateMax }) => (
              <div className="calc-admin-rate" key={key}>
                <label htmlFor={`rate-${key}`}>{label}</label>
                <input id={`rate-${key}`} className="calc-field" type="number" min="0" max={rateMax} step={rateStep ?? (key.startsWith('film') ? '0.01' : '100')}
                  value={displayRate(key, priceOverrides[key], language)} onChange={(event) => updatePrice(key, storeRate(key, Number(event.currentTarget.value), language))} data-testid={`input-price-${key}`} />
              </div>
            ))}
          </div>
          <div className="calc-actions-inline">
            <button type="button" className="calc-button" onClick={() => setPriceOverrides({ ...basePrices })} data-testid="button-reset-prices">{copy.reset}</button>
          </div>
        </section>}

        {mode === 'embed' && <section className="calc-panel calc-embed-panel">
          <p className="calc-eyebrow">{copy.embedMode}</p>
          <h2 className="calc-section-title">{copy.embedTitle}</h2>
          <p className="calc-section-copy">{copy.embedCopy}</p>
          <label className="calc-field-label" htmlFor="calc-embed-code" style={{ marginTop: 23 }}>{copy.embedLang}</label>
          <textarea id="calc-embed-code" className="calc-code" readOnly value={embedCode} onFocus={(event) => event.currentTarget.select()} data-testid="text-embed-code" />
          <div className="calc-actions-inline">
            <button type="button" className="calc-button calc-button-primary" onClick={copyEmbed} data-testid="button-copy-embed">{copy.copy}</button>
            <a className="calc-button" href={hrefFor('/#contact')} data-testid="link-request-adaptation">{copy.requestAdaptation}</a>
          </div>
          {copyStatus && <p className="calc-form-message" role="status" data-testid="status-embed-copy">{copyStatus}</p>}
        </section>}
      </div>
      <Dialog open={privacyOpen} onOpenChange={setPrivacyOpen}>
        <DialogContent className="calculator-privacy-dialog" data-testid="dialog-calculator-privacy">
          <DialogHeader>
            <DialogTitle>{privacyCopy.title}</DialogTitle>
            <DialogDescription>{privacyCopy.intro}</DialogDescription>
          </DialogHeader>
          <div className="calculator-privacy-content">
            {privacyCopy.sections.map((section) => (
              <section key={section.title}>
                <h3>{section.title}</h3>
                <p>{section.body}</p>
              </section>
            ))}
          </div>
        </DialogContent>
      </Dialog>
      {receipt && <LeadConfirmationDialog
        language={language}
        leadNumber={receipt.leadNumber}
        estimatedResponseTime={receipt.estimatedResponseTime}
        open
        onOpenChange={(open) => { if (!open) setReceipt(null); }}
      />}
    </main>
  );
}
