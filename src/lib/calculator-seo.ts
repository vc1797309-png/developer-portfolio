import type { CalculatorSlug } from './calculator-routes';

export type CalculatorSeoMetadata = { title: string; description: string };

const metadata: Record<CalculatorSlug, Record<'ru' | 'en', CalculatorSeoMetadata>> = {
  'remont-kvartir': {
    en: {
      title: 'Apartment Renovation Calculator in Omsk — Vladislav Bulov',
      description: 'Estimate apartment renovation in Omsk by property type, area, repair level, bathroom work, and optional services. Review a configurable demonstration price.',
    },
    ru: {
      title: 'Калькулятор ремонта квартир в Омске — Владислав Булов',
      description: 'Выберите тип жилья, площадь, уровень ремонта и дополнительные работы. Калькулятор покажет предварительную смету на ремонт квартиры в Омске.',
    },
  },
  'auto-detailing': {
    en: {
      title: 'Car Detailing & PPF Calculator in Omsk — Vladislav Bulov',
      description: 'Build an adjustable Omsk car detailing estimate by vehicle class, paint protection film, coverage zones, and add-on services. Demo rates can be changed.',
    },
    ru: {
      title: 'Калькулятор детейлинга авто в Омске — Владислав Булов',
      description: 'Выберите класс автомобиля, зоны кузова, тип защитной плёнки и дополнительные услуги, чтобы получить предварительный расчёт детейлинга в Омске.',
    },
  },
  'spectehnika-omsk': {
    en: {
      title: 'Heavy Equipment Rental Calculator in Omsk — Vladislav Bulov',
      description: 'Estimate heavy equipment rental in Omsk by machine type, shifts or hours, city district, or out-of-town distance. Review a clear delivery and dispatch estimate.',
    },
    ru: {
      title: 'Калькулятор спецтехники в Омске — Владислав Булов',
      description: 'Рассчитайте аренду спецтехники в Омске: выберите кран, погрузчик, самосвал или манипулятор, смены либо часы, район города и выезд за его пределы.',
    },
  },
  'mebel-zakaz': {
    en: {
      title: 'Custom Furniture Calculator — Vladislav Bulov',
      description: 'Review an adjustable custom-furniture estimate by straight, corner, or U-shaped layout, run length, facade material, hardware, and countertop type.',
    },
    ru: {
      title: 'Калькулятор мебели на заказ в Омске — Владислав Булов',
      description: 'Получите предварительную смету на мебель: сравните прямую, угловую и П-образную планировки, длину, фасады ЛДСП или МДФ, фурнитуру и столешницу.',
    },
  },
  'zabory-vorota': {
    en: {
      title: 'Fence and Gate Calculator in Omsk — Vladislav Bulov',
      description: 'Estimate fence materials and installation in Omsk by perimeter, height, and panel type. Add swing or automatic sliding gates and a pedestrian wicket.',
    },
    ru: {
      title: 'Калькулятор забора и ворот — Владислав Булов',
      description: 'Получите смету на забор в Омске по периметру, высоте и материалу секций. Добавьте распашные или автоматические ворота, калитку и монтаж.',
    },
  },
  'cleaning-omsk': {
    en: {
      title: 'Omsk Cleaning Service Calculator — Vladislav Bulov',
      description: 'Estimate cleaning in Omsk by service type, floor area, and bathrooms. Add window or upholstery cleaning and review the estimated crew time.',
    },
    ru: {
      title: 'Калькулятор клининга в Омске — Владислав Булов',
      description: 'Рассчитайте стоимость клининга в Омске по типу уборки, площади и числу санузлов. Добавьте мытьё окон или чистку мягкой мебели и оцените время бригады.',
    },
  },
};

export function getCalculatorSeo(language: 'ru' | 'en', slug?: CalculatorSlug): CalculatorSeoMetadata {
  if (slug) return metadata[slug][language];
  return language === 'en'
    ? {
        title: 'Business Calculators for Omsk — Vladislav Bulov',
        description: 'Try six interactive calculators for apartment renovation, car detailing, heavy equipment, custom furniture, fences, and cleaning in Omsk. Demo prices are editable.',
      }
    : {
        title: 'Калькуляторы для бизнеса в Омске — Владислав Булов',
        description: 'Интерактивные калькуляторы для оценки ремонта квартир, детейлинга, аренды спецтехники, мебели, заборов и клининга в Омске. Демонстрационные ставки настраиваются.',
      };
}
