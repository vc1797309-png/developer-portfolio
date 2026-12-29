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
      title: 'Heavy Equipment Rental Calculator — Vladislav Bulov',
      description: 'Estimate heavy equipment rental by machine type, shifts or hours, city, and dispatch zone. Review a clear, configurable delivery estimate.',
    },
    ru: {
      title: 'Калькулятор аренды спецтехники — Владислав Булов',
      description: 'Выберите вид техники, смены или часы аренды, город и зону подачи. Получите предварительную оценку аренды и выезда за пределы города.',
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
      title: 'Cleaning Service Calculator — Vladislav Bulov',
      description: 'Estimate cleaning by service area, city, cleaning type, floor area, and bathrooms. Add window or upholstery cleaning and review estimated crew time.',
    },
    ru: {
      title: 'Калькулятор стоимости клининга — Владислав Булов',
      description: 'Рассчитайте стоимость клининга по городу и зоне выезда, типу уборки, площади и числу санузлов. Добавьте дополнительные услуги и оцените время бригады.',
    },
  },
};

export function getCalculatorSeo(language: 'ru' | 'en', slug?: CalculatorSlug): CalculatorSeoMetadata {
  if (slug) return metadata[slug][language];
  return language === 'en'
    ? {
      title: 'Business Project Calculators — Vladislav Bulov',
      description: 'Try six interactive calculators for renovation, car detailing, heavy equipment, custom furniture, fences, and cleaning. Demo prices are editable.',
      }
    : {
      title: 'Калькуляторы для оценки бизнес-проектов — Владислав Булов',
      description: 'Интерактивные калькуляторы для оценки ремонта, детейлинга, аренды спецтехники, мебели, заборов и клининга. Демонстрационные ставки можно настроить.',
      };
}
