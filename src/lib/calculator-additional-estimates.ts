import type { AdditionalCalculatorValue } from '@/components/calculators/AdditionalCalculatorFields';

export type AdditionalCalculatorEstimate = {
  works: number;
  materials: number;
  total: number;
  days: number;
  duration: string;
  details: string[];
};

export type AdditionalRateOption = {
  key: string;
  label: string;
  step?: number;
};

export const additionalCalculatorBasePrices: Record<string, number> = {
  equipmentCrane25tShift: 24000,
  equipmentCrane25tHour: 3500,
  equipmentBackhoeShift: 16000,
  equipmentBackhoeHour: 2400,
  equipmentDumptruck20Shift: 18000,
  equipmentDumptruck20Hour: 2800,
  equipmentManipulatorShift: 20000,
  equipmentManipulatorHour: 3000,
  equipmentShiftDiscount: 0.9,
  equipmentDistrictCentral: 1000,
  equipmentDistrictKirovsky: 2200,
  equipmentDistrictSovetsky: 1800,
  equipmentDistrictLeninsky: 2600,
  equipmentDistrictOktyabrsky: 1700,
  equipmentOutsideBase: 3500,
  equipmentOutsideKm: 85,
  furnitureWorkPerM: 19000,
  furnitureFacadeEggerLdspPerM: 12000,
  furnitureFacadeMdfFilmPerM: 18000,
  furnitureFacadeMdfEnamelPerM: 26000,
  furnitureHardwareStandardPerM: 6500,
  furnitureHardwareBlumPerM: 12000,
  furnitureCountertopLaminatePerM: 7000,
  furnitureCountertopCompactPerM: 12000,
  furnitureCountertopQuartzPerM: 26000,
  fenceCorrugatedPerM2: 1700,
  fenceEuroPicketPerM2: 2300,
  fenceMesh3dPerM2: 1250,
  fenceInstallPerM: 1900,
  fenceSwingGate: 28000,
  fenceSlidingAutomaticGate: 125000,
  fenceGateInstall: 18000,
  fenceWicket: 16000,
  fenceWicketInstall: 6000,
  cleaningMaintenancePerM2: 85,
  cleaningDeepPerM2: 135,
  cleaningPostRenovationPerM2: 190,
  cleaningBathroom: 900,
  cleaningWindows: 2400,
  cleaningFurniture: 3600,
  cleaningCrewHoursPer100M2: 4,
};

const round = (value: number) => Math.max(0, Math.round(value));
const rate = (prices: Record<string, number>, key: string) => Math.max(0, prices[key] ?? additionalCalculatorBasePrices[key] ?? 0);

export function createDefaultAdditionalCalculatorValue(slug: AdditionalCalculatorValue['slug']): AdditionalCalculatorValue {
  switch (slug) {
    case 'spectehnika-omsk':
      return { slug, machine: 'crane25t', quantity: 1, unit: 'shifts', locationMode: 'district', district: 'central', distanceKm: 25 };
    case 'mebel-zakaz':
      return { slug, layout: 'straight', lengthM: 3, facade: 'eggerLdsp', hardware: 'standard', countertop: 'laminate' };
    case 'zabory-vorota':
      return { slug, lengthM: 40, heightM: 1.8, material: 'corrugated', gate: 'swing', wicket: false };
    case 'cleaning-omsk':
      return { slug, cleaningType: 'deep', areaM2: 80, bathrooms: 1, extras: { windows: false, furniture: false } };
  }
}

export function getAdditionalRateOptions(
  slug: AdditionalCalculatorValue['slug'],
  language: 'ru' | 'en',
): AdditionalRateOption[] {
  const labels = {
    ru: {
      equipmentCrane25tShift: 'Автокран 25 т · смена', equipmentCrane25tHour: 'Автокран 25 т · час',
      equipmentBackhoeShift: 'Экскаватор-погрузчик · смена', equipmentBackhoeHour: 'Экскаватор-погрузчик · час',
      equipmentDumptruck20Shift: 'Самосвал 20 т · смена', equipmentDumptruck20Hour: 'Самосвал 20 т · час',
      equipmentManipulatorShift: 'Манипулятор · смена', equipmentManipulatorHour: 'Манипулятор · час',
      equipmentShiftDiscount: 'Коэффициент скидки от 3 смен',
      equipmentDistrictCentral: 'Доставка · Центральный округ', equipmentDistrictKirovsky: 'Доставка · Кировский округ',
      equipmentDistrictSovetsky: 'Доставка · Советский округ', equipmentDistrictLeninsky: 'Доставка · Ленинский округ',
      equipmentDistrictOktyabrsky: 'Доставка · Октябрьский округ', equipmentOutsideBase: 'Выезд за город · база',
      equipmentOutsideKm: 'Выезд за город · километр',
      furnitureWorkPerM: 'Работа и сборка · за погонный метр',
      furnitureFacadeEggerLdspPerM: 'Фасад EGGER ЛДСП · за метр', furnitureFacadeMdfFilmPerM: 'Фасад МДФ плёнка · за метр',
      furnitureFacadeMdfEnamelPerM: 'Фасад МДФ эмаль · за метр', furnitureHardwareStandardPerM: 'Стандартная фурнитура · за метр',
      furnitureHardwareBlumPerM: 'Фурнитура BLUM · за метр', furnitureCountertopLaminatePerM: 'Ламинированная столешница · за метр',
      furnitureCountertopCompactPerM: 'Компакт-плита · за метр', furnitureCountertopQuartzPerM: 'Кварц · за метр',
      fenceCorrugatedPerM2: 'Профнастил · за м²', fenceEuroPicketPerM2: 'Штакетник · за м²',
      fenceMesh3dPerM2: '3D-сетка · за м²', fenceInstallPerM: 'Монтаж ограждения · за метр',
      fenceSwingGate: 'Распашные ворота · комплект', fenceSlidingAutomaticGate: 'Откатные ворота с автоматикой',
      fenceGateInstall: 'Монтаж ворот', fenceWicket: 'Калитка · комплект', fenceWicketInstall: 'Монтаж калитки',
      cleaningMaintenancePerM2: 'Поддерживающая уборка · за м²', cleaningDeepPerM2: 'Генеральная уборка · за м²',
      cleaningPostRenovationPerM2: 'После ремонта · за м²', cleaningBathroom: 'Доплата за санузел',
      cleaningWindows: 'Мытьё окон · доплата', cleaningFurniture: 'Чистка мебели · доплата',
      cleaningCrewHoursPer100M2: 'Время бригады · часов на 100 м²',
    },
    en: {
      equipmentCrane25tShift: '25 t crane · shift', equipmentCrane25tHour: '25 t crane · hour',
      equipmentBackhoeShift: 'Backhoe loader · shift', equipmentBackhoeHour: 'Backhoe loader · hour',
      equipmentDumptruck20Shift: '20 t dump truck · shift', equipmentDumptruck20Hour: '20 t dump truck · hour',
      equipmentManipulatorShift: 'Loader crane · shift', equipmentManipulatorHour: 'Loader crane · hour',
      equipmentShiftDiscount: 'Discount multiplier from 3 shifts',
      equipmentDistrictCentral: 'Delivery · Central district', equipmentDistrictKirovsky: 'Delivery · Kirovsky district',
      equipmentDistrictSovetsky: 'Delivery · Sovetsky district', equipmentDistrictLeninsky: 'Delivery · Leninsky district',
      equipmentDistrictOktyabrsky: 'Delivery · Oktyabrsky district', equipmentOutsideBase: 'Outside-city dispatch · base',
      equipmentOutsideKm: 'Outside-city dispatch · per km',
      furnitureWorkPerM: 'Build and installation · per linear metre',
      furnitureFacadeEggerLdspPerM: 'EGGER chipboard front · per metre', furnitureFacadeMdfFilmPerM: 'Foil MDF front · per metre',
      furnitureFacadeMdfEnamelPerM: 'Enamel MDF front · per metre', furnitureHardwareStandardPerM: 'Standard hardware · per metre',
      furnitureHardwareBlumPerM: 'BLUM hardware · per metre', furnitureCountertopLaminatePerM: 'Laminate worktop · per metre',
      furnitureCountertopCompactPerM: 'Compact laminate · per metre', furnitureCountertopQuartzPerM: 'Quartz · per metre',
      fenceCorrugatedPerM2: 'Corrugated steel · per m²', fenceEuroPicketPerM2: 'Metal picket · per m²',
      fenceMesh3dPerM2: '3D mesh · per m²', fenceInstallPerM: 'Fence installation · per metre',
      fenceSwingGate: 'Swing gate · set', fenceSlidingAutomaticGate: 'Automatic sliding gate',
      fenceGateInstall: 'Gate installation', fenceWicket: 'Wicket · set', fenceWicketInstall: 'Wicket installation',
      cleaningMaintenancePerM2: 'Maintenance cleaning · per m²', cleaningDeepPerM2: 'Deep cleaning · per m²',
      cleaningPostRenovationPerM2: 'Post-renovation cleaning · per m²', cleaningBathroom: 'Bathroom surcharge',
      cleaningWindows: 'Window cleaning · extra', cleaningFurniture: 'Upholstery cleaning · extra',
      cleaningCrewHoursPer100M2: 'Crew time · hours per 100 m²',
    },
  } as const;
  const keys: Record<AdditionalCalculatorValue['slug'], string[]> = {
    'spectehnika-omsk': [
      'equipmentCrane25tShift', 'equipmentCrane25tHour', 'equipmentBackhoeShift', 'equipmentBackhoeHour',
      'equipmentDumptruck20Shift', 'equipmentDumptruck20Hour', 'equipmentManipulatorShift', 'equipmentManipulatorHour',
      'equipmentShiftDiscount', 'equipmentDistrictCentral', 'equipmentDistrictKirovsky', 'equipmentDistrictSovetsky',
      'equipmentDistrictLeninsky', 'equipmentDistrictOktyabrsky', 'equipmentOutsideBase', 'equipmentOutsideKm',
    ],
    'mebel-zakaz': [
      'furnitureWorkPerM', 'furnitureFacadeEggerLdspPerM', 'furnitureFacadeMdfFilmPerM', 'furnitureFacadeMdfEnamelPerM',
      'furnitureHardwareStandardPerM', 'furnitureHardwareBlumPerM', 'furnitureCountertopLaminatePerM',
      'furnitureCountertopCompactPerM', 'furnitureCountertopQuartzPerM',
    ],
    'zabory-vorota': [
      'fenceCorrugatedPerM2', 'fenceEuroPicketPerM2', 'fenceMesh3dPerM2', 'fenceInstallPerM',
      'fenceSwingGate', 'fenceSlidingAutomaticGate', 'fenceGateInstall', 'fenceWicket', 'fenceWicketInstall',
    ],
    'cleaning-omsk': [
      'cleaningMaintenancePerM2', 'cleaningDeepPerM2', 'cleaningPostRenovationPerM2',
      'cleaningBathroom', 'cleaningWindows', 'cleaningFurniture', 'cleaningCrewHoursPer100M2',
    ],
  };
  return keys[slug].map((key) => ({
    key,
    label: labels[language][key as keyof typeof labels.ru],
    step: key === 'equipmentShiftDiscount' ? 0.01 : key === 'cleaningCrewHoursPer100M2' ? 0.5 : 100,
  }));
}

function equipmentRateKey(machine: string, unit: 'shifts' | 'hours') {
  const prefix = machine[0].toUpperCase() + machine.slice(1);
  return `equipment${prefix}${unit === 'shifts' ? 'Shift' : 'Hour'}`;
}

function formatCrewTime(hours: number, language: 'ru' | 'en') {
  const roundedMinutes = Math.max(60, Math.round(hours * 2) * 30);
  const fullHours = Math.floor(roundedMinutes / 60);
  const minutes = roundedMinutes % 60;
  if (language === 'en') return `${fullHours} hr${minutes ? ` ${minutes} min` : ''}`;
  return `${fullHours} ч${minutes ? ` ${minutes} мин` : ''}`;
}

function formatWorkDays(days: number, language: 'ru' | 'en') {
  if (language === 'en') return `${days} working ${days === 1 ? 'day' : 'days'}`;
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

function formatRussianCount(value: number, one: string, few: string, many: string) {
  const lastTwo = value % 100;
  const last = value % 10;
  const suffix = lastTwo >= 11 && lastTwo <= 14 ? many : last === 1 ? one : last >= 2 && last <= 4 ? few : many;
  return `${value} ${suffix}`;
}

export function calculateAdditionalCalculatorEstimate(
  value: AdditionalCalculatorValue,
  prices: Record<string, number>,
  language: 'ru' | 'en',
): AdditionalCalculatorEstimate {
  switch (value.slug) {
    case 'spectehnika-omsk': {
      const rawRental = value.quantity * rate(prices, equipmentRateKey(value.machine, value.unit));
      const discountFactor = value.unit === 'shifts' && value.quantity >= 3 ? rate(prices, 'equipmentShiftDiscount') : 1;
      const works = round(rawRental * discountFactor);
      const materials = value.locationMode === 'district'
        ? rate(prices, `equipmentDistrict${value.district[0].toUpperCase()}${value.district.slice(1)}`)
        : round(rate(prices, 'equipmentOutsideBase') + value.distanceKm * rate(prices, 'equipmentOutsideKm') * 2);
      const machineName = {
        crane25t: { ru: 'автокран 25 т', en: '25 t mobile crane' },
        backhoe: { ru: 'экскаватор-погрузчик', en: 'backhoe loader' },
        dumptruck20: { ru: 'самосвал 20 т', en: '20 t dump truck' },
        manipulator: { ru: 'манипулятор', en: 'loader crane' },
      }[value.machine][language];
      const districtName = {
        central: { ru: 'Центральный', en: 'Central' },
        kirovsky: { ru: 'Кировский', en: 'Kirovsky' },
        sovetsky: { ru: 'Советский', en: 'Sovetsky' },
        leninsky: { ru: 'Ленинский', en: 'Leninsky' },
        oktyabrsky: { ru: 'Октябрьский', en: 'Oktyabrsky' },
      }[value.district][language];
      const location = value.locationMode === 'district'
        ? districtName
        : `${value.distanceKm} ${language === 'ru' ? 'км за городом' : 'km outside Omsk'}`;
      const days = value.unit === 'shifts' ? value.quantity : Math.max(1, Math.ceil(value.quantity / 8));
      const details = [
        `${language === 'ru' ? 'Техника' : 'Equipment'}: ${machineName}`,
        `${language === 'ru' ? 'Аренда' : 'Rental'}: ${value.unit === 'shifts'
          ? language === 'ru' ? formatRussianCount(value.quantity, 'смена', 'смены', 'смен') : `${value.quantity} ${value.quantity === 1 ? 'shift' : 'shifts'}`
          : language === 'ru' ? formatRussianCount(value.quantity, 'час', 'часа', 'часов') : `${value.quantity} ${value.quantity === 1 ? 'hour' : 'hours'}`}`,
        `${language === 'ru' ? 'Место' : 'Location'}: ${location}`,
        ...(discountFactor < 1 ? [`${language === 'ru' ? 'Скидка от 3 смен' : '3+ shift discount'}: ${Math.round((1 - discountFactor) * 100)}%`] : []),
      ];
      return {
        works, materials, total: works + materials,
        days,
        duration: value.unit === 'shifts'
          ? (language === 'ru' ? formatRussianCount(value.quantity, 'смена', 'смены', 'смен') : `${value.quantity} ${value.quantity === 1 ? 'shift' : 'shifts'}`)
          : (language === 'ru' ? `${days} раб. дня` : `${days} working days`),
        details,
      };
    }
    case 'mebel-zakaz': {
      const days = Math.max(7, Math.ceil(value.lengthM * 2 + 5));
      const layoutFactor = { straight: 1, corner: 1.18, uShape: 1.35 }[value.layout];
      const works = round(value.lengthM * rate(prices, 'furnitureWorkPerM') * layoutFactor);
      const materials = round(value.lengthM * (
        rate(prices, `furnitureFacade${value.facade[0].toUpperCase()}${value.facade.slice(1)}PerM`)
        + rate(prices, `furnitureHardware${value.hardware[0].toUpperCase()}${value.hardware.slice(1)}PerM`)
        + rate(prices, `furnitureCountertop${value.countertop[0].toUpperCase()}${value.countertop.slice(1)}PerM`)
      ));
      const labels = {
        ru: { straight: 'прямая', corner: 'угловая', uShape: 'П-образная', eggerLdsp: 'ЛДСП EGGER', mdfFilm: 'МДФ в плёнке', mdfEnamel: 'МДФ эмаль', standard: 'стандартная фурнитура', blum: 'BLUM', laminate: 'ламинат', compact: 'компакт-плита', quartz: 'кварц' },
        en: { straight: 'straight', corner: 'corner', uShape: 'U-shaped', eggerLdsp: 'EGGER chipboard', mdfFilm: 'foil MDF', mdfEnamel: 'enamel MDF', standard: 'standard hardware', blum: 'BLUM', laminate: 'laminate', compact: 'compact laminate', quartz: 'quartz' },
      }[language];
      return {
        works, materials, total: works + materials, days, duration: formatWorkDays(days, language),
        details: [
          `${language === 'ru' ? 'Планировка' : 'Layout'}: ${labels[value.layout]}`,
          `${language === 'ru' ? 'Длина' : 'Length'}: ${value.lengthM} ${language === 'ru' ? 'м' : 'm'}`,
          `${language === 'ru' ? 'Фасад' : 'Front'}: ${labels[value.facade]}`,
          `${language === 'ru' ? 'Фурнитура' : 'Hardware'}: ${labels[value.hardware]}`,
          `${language === 'ru' ? 'Столешница' : 'Worktop'}: ${labels[value.countertop]}`,
        ],
      };
    }
    case 'zabory-vorota': {
      const days = Math.max(2, Math.ceil(value.lengthM / 18));
      const area = value.lengthM * value.heightM;
      const materials = round(area * rate(prices, `fence${value.material[0].toUpperCase()}${value.material.slice(1)}PerM2`)
        + rate(prices, value.gate === 'swing' ? 'fenceSwingGate' : 'fenceSlidingAutomaticGate')
        + (value.wicket ? rate(prices, 'fenceWicket') : 0));
      const works = round(value.lengthM * rate(prices, 'fenceInstallPerM') * (0.75 + value.heightM * 0.25)
        + rate(prices, 'fenceGateInstall')
        + (value.wicket ? rate(prices, 'fenceWicketInstall') : 0));
      const materialLabels = {
        corrugated: { ru: 'профнастил', en: 'corrugated steel' },
        euroPicket: { ru: 'штакетник', en: 'metal picket' },
        mesh3d: { ru: '3D-сетка', en: '3D mesh' },
      };
      return {
        works, materials, total: works + materials, days,
        duration: formatWorkDays(days, language),
        details: [
          `${language === 'ru' ? 'Периметр' : 'Perimeter'}: ${value.lengthM} ${language === 'ru' ? 'м' : 'm'}`,
          `${language === 'ru' ? 'Высота' : 'Height'}: ${value.heightM} ${language === 'ru' ? 'м' : 'm'}`,
          `${language === 'ru' ? 'Материал' : 'Material'}: ${materialLabels[value.material][language]}`,
          `${language === 'ru' ? 'Ворота' : 'Gate'}: ${value.gate === 'swing' ? (language === 'ru' ? 'распашные' : 'swing') : (language === 'ru' ? 'откатные с автоматикой' : 'automatic sliding')}`,
          `${language === 'ru' ? 'Калитка' : 'Wicket'}: ${value.wicket ? (language === 'ru' ? 'да' : 'yes') : (language === 'ru' ? 'нет' : 'no')}`,
        ],
      };
    }
    case 'cleaning-omsk': {
      const rateKey = `cleaning${value.cleaningType[0].toUpperCase()}${value.cleaningType.slice(1)}PerM2`;
      const baseWorks = value.areaM2 * rate(prices, rateKey);
      const bathroomExtra = value.bathrooms * rate(prices, 'cleaningBathroom');
      const windowsExtra = value.extras.windows ? rate(prices, 'cleaningWindows') : 0;
      const furnitureExtra = value.extras.furniture ? rate(prices, 'cleaningFurniture') : 0;
      const works = round(baseWorks + bathroomExtra + windowsExtra + furnitureExtra);
      const cleaningFactor = value.cleaningType === 'postRenovation' ? 1.5 : value.cleaningType === 'deep' ? 1.2 : 1;
      const crewHours = value.areaM2 / 100 * rate(prices, 'cleaningCrewHoursPer100M2') * cleaningFactor
        + value.bathrooms * 0.5 + (value.extras.windows ? 0.75 : 0) + (value.extras.furniture ? 1 : 0);
      const days = Math.max(1, Math.ceil(crewHours / 8));
      const cleaningType = {
        maintenance: { ru: 'поддерживающая', en: 'maintenance' },
        deep: { ru: 'генеральная', en: 'deep clean' },
        postRenovation: { ru: 'после ремонта', en: 'post-renovation' },
      }[value.cleaningType][language];
      return {
        works, materials: 0, total: works, days, duration: formatCrewTime(crewHours, language),
        details: [
          `${language === 'ru' ? 'Уборка' : 'Cleaning'}: ${cleaningType}`,
          `${language === 'ru' ? 'Площадь' : 'Area'}: ${value.areaM2} ${language === 'ru' ? 'м²' : 'm²'}`,
          `${language === 'ru' ? 'Санузлы' : 'Bathrooms'}: ${value.bathrooms}`,
          `${language === 'ru' ? 'Дополнительно' : 'Extras'}: ${[
            ...(value.extras.windows ? [language === 'ru' ? 'мытьё окон' : 'window cleaning'] : []),
            ...(value.extras.furniture ? [language === 'ru' ? 'чистка мягкой мебели' : 'upholstery cleaning'] : []),
          ].join(', ') || '—'}`,
        ],
      };
    }
  }
}
