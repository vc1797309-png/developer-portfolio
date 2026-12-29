import type { ChangeEvent, ReactNode } from 'react';
import './additional-calculator-fields.css';

export type AdditionalCalculatorLanguage = 'ru' | 'en';

export type AdditionalCalculatorValue =
  | {
      slug: 'spectehnika-omsk';
      machine: 'crane25t' | 'backhoe' | 'dumptruck20' | 'manipulator';
      quantity: number;
      unit: 'shifts' | 'hours';
      city: string;
      locationMode: 'city' | 'outside';
      distanceKm: number;
    }
  | {
      slug: 'mebel-zakaz';
      layout: 'straight' | 'corner' | 'uShape';
      lengthM: number;
      facade: 'eggerLdsp' | 'mdfFilm' | 'mdfEnamel';
      hardware: 'standard' | 'blum';
      countertop: 'laminate' | 'compact' | 'quartz';
    }
  | {
      slug: 'zabory-vorota';
      lengthM: number;
      heightM: number;
      material: 'corrugated' | 'euroPicket' | 'mesh3d';
      gate: 'swing' | 'slidingAutomatic';
      wicket: boolean;
    }
  | {
      slug: 'cleaning-omsk';
      cleaningType: 'maintenance' | 'deep' | 'postRenovation';
      city: string;
      locationMode: 'city' | 'outside';
      distanceKm: number;
      areaM2: number;
      bathrooms: number;
      extras: { windows: boolean; furniture: boolean };
    };

type ValueFor<S extends AdditionalCalculatorValue['slug']> = Extract<AdditionalCalculatorValue, { slug: S }>;

export type AdditionalCalculatorFieldsProps = {
  [S in AdditionalCalculatorValue['slug']]: {
    slug: S;
    language: AdditionalCalculatorLanguage;
    value: ValueFor<S>;
    onChange: (nextValue: ValueFor<S>) => void;
  };
}[AdditionalCalculatorValue['slug']];

const text = {
  ru: {
    machine: 'Тип техники',
    crane25t: 'Автокран 25 т',
    backhoe: 'Экскаватор-погрузчик',
    dumptruck20: 'Самосвал 20 т',
    manipulator: 'Манипулятор',
    quantity: 'Количество',
    shifts: 'Смены',
    hours: 'Часы',
    unit: 'Единица аренды',
    city: 'Город',
    locationMode: 'Зона подачи',
    cityZone: 'В пределах города',
    outside: 'За городом',
    distanceKm: 'Расстояние за городом',
    cleaningTravelNote: 'Стоимость выезда за город согласуется отдельно и не включена в эту оценку.',
    km: 'км',
    layout: 'Планировка кухни',
    straight: 'Прямая',
    corner: 'Угловая',
    uShape: 'П-образная',
    lengthM: 'Длина гарнитура',
    facade: 'Фасады',
    eggerLdsp: 'ЛДСП EGGER',
    mdfFilm: 'МДФ в плёнке',
    mdfEnamel: 'МДФ эмаль',
    hardware: 'Фурнитура',
    standard: 'Стандартная',
    blum: 'BLUM',
    countertop: 'Столешница',
    laminate: 'Ламинат',
    compact: 'Компакт-плита',
    quartz: 'Кварцевый агломерат',
    fenceLength: 'Длина ограждения',
    fenceHeight: 'Высота ограждения',
    material: 'Материал секций',
    corrugated: 'Профнастил',
    euroPicket: 'Металлический штакетник',
    mesh3d: '3D-сетка',
    gate: 'Ворота',
    swing: 'Распашные',
    slidingAutomatic: 'Откатные с автоматикой',
    wicket: 'Калитка',
    cleaningType: 'Тип уборки',
    maintenance: 'Поддерживающая',
    deep: 'Генеральная',
    postRenovation: 'После ремонта',
    areaM2: 'Площадь помещения',
    bathrooms: 'Санузлы',
    extras: 'Дополнительные работы',
    windows: 'Мытьё окон',
    furniture: 'Чистка мягкой мебели',
    meters: 'м',
    m2: 'м²',
    count: 'шт.',
    quantityUnit: 'объём',
  },
  en: {
    machine: 'Equipment type',
    crane25t: '25 t mobile crane',
    backhoe: 'Backhoe loader',
    dumptruck20: '20 t dump truck',
    manipulator: 'Loader crane',
    quantity: 'Rental amount',
    shifts: 'Shifts',
    hours: 'Hours',
    unit: 'Rental unit',
    city: 'City',
    locationMode: 'Dispatch zone',
    cityZone: 'Within the city',
    outside: 'Outside the city',
    distanceKm: 'Distance outside the city',
    cleaningTravelNote: 'Out-of-town travel is agreed separately and is not included in this estimate.',
    km: 'km',
    layout: 'Kitchen layout',
    straight: 'Straight',
    corner: 'Corner',
    uShape: 'U-shaped',
    lengthM: 'Cabinet run length',
    facade: 'Front finish',
    eggerLdsp: 'EGGER chipboard',
    mdfFilm: 'Foil-wrapped MDF',
    mdfEnamel: 'Enamel MDF',
    hardware: 'Hardware',
    standard: 'Standard',
    blum: 'BLUM',
    countertop: 'Worktop',
    laminate: 'Laminate',
    compact: 'Compact laminate',
    quartz: 'Quartz composite',
    fenceLength: 'Fence length',
    fenceHeight: 'Fence height',
    material: 'Fence material',
    corrugated: 'Corrugated steel',
    euroPicket: 'Metal picket fence',
    mesh3d: '3D welded mesh',
    gate: 'Gate',
    swing: 'Swing',
    slidingAutomatic: 'Automatic sliding',
    wicket: 'Pedestrian gate',
    cleaningType: 'Cleaning type',
    maintenance: 'Regular maintenance',
    deep: 'Deep clean',
    postRenovation: 'Post-renovation',
    areaM2: 'Floor area',
    bathrooms: 'Bathrooms',
    extras: 'Additional tasks',
    windows: 'Window cleaning',
    furniture: 'Upholstery cleaning',
    meters: 'm',
    m2: 'm²',
    count: 'items',
    quantityUnit: 'amount',
  },
} as const;

type CopyKey = keyof typeof text.ru;
type ChoiceKey = keyof typeof text.ru;

function Section({ title, testId, children }: { title: string; testId: string; children: ReactNode }) {
  return <section className="calc-config-section additional-calc-section" aria-labelledby={`${testId}-title`} data-testid={testId}>
    <h2 className="calc-section-title" id={`${testId}-title`}>{title}</h2>
    {children}
  </section>;
}

function Choices<K extends string>({
  label, options, selected, onSelect, testPrefix, language,
}: {
  label: string;
  options: readonly K[];
  selected: K;
  onSelect: (next: K) => void;
  testPrefix: string;
  language: AdditionalCalculatorLanguage;
}) {
  const copy = text[language] as Record<CopyKey, string>;
  return <div className="calc-choice-grid additional-calc-choice-grid" role="group" aria-label={label}>
    {options.map((option) => (
      <button key={option} type="button" className="calc-choice" aria-pressed={selected === option}
        onClick={() => onSelect(option)} data-testid={`choice-${testPrefix}-${option}`}>
        <span className="calc-choice-mark" aria-hidden="true">{selected === option ? '✓' : ''}</span>
        {copy[option as ChoiceKey]}
      </button>
    ))}
  </div>;
}

function RangeField({
  id, label, value, min, max, step, suffix, onChange, testId, formatValue,
}: {
  id: string;
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  suffix: string;
  onChange: (next: number) => void;
  testId: string;
  formatValue?: (value: number) => string;
}) {
  const display = (amount: number) => formatValue ? formatValue(amount) : `${amount} ${suffix}`;
  return <label className="additional-calc-range-field" htmlFor={id}>
    <span className="calc-inline-row">
      <span className="calc-field-label">{label}</span>
      <output className="calc-range-output" htmlFor={id} data-testid={`text-${testId}`}>{display(value)}</output>
    </span>
    <input id={id} className="calc-range" type="range" min={min} max={max} step={step} value={value}
      onChange={(event: ChangeEvent<HTMLInputElement>) => onChange(Number(event.currentTarget.value))}
      aria-label={label} data-testid={`input-${testId}`} />
    <span className="calc-inline-row calc-field-hint" aria-hidden="true"><span>{display(min)}</span><span>{display(max)}</span></span>
  </label>;
}

function russianCount(value: number, one: string, few: string, many: string) {
  const lastTwo = value % 100;
  const last = value % 10;
  const unit = lastTwo >= 11 && lastTwo <= 14 ? many : last === 1 ? one : last >= 2 && last <= 4 ? few : many;
  return `${value} ${unit}`;
}

function SelectSection<K extends string>({
  title, options, selected, onSelect, testPrefix, language, testId,
}: {
  title: string;
  options: readonly K[];
  selected: K;
  onSelect: (next: K) => void;
  testPrefix: string;
  language: AdditionalCalculatorLanguage;
  testId: string;
}) {
  return <Section title={title} testId={`section-${testId}`}>
    <Choices label={title} options={options} selected={selected} onSelect={onSelect} testPrefix={testPrefix} language={language} />
  </Section>;
}

function EquipmentFields({ value, onChange, language }: {
  value: ValueFor<'spectehnika-omsk'>;
  onChange: (nextValue: ValueFor<'spectehnika-omsk'>) => void;
  language: AdditionalCalculatorLanguage;
}) {
  const copy = text[language];
  return <>
    <Section title={copy.city} testId="section-equipment-city">
      <input className="calc-field" type="text" autoComplete="address-level2" maxLength={60} value={value.city}
        onChange={(event) => onChange({ ...value, city: event.currentTarget.value })}
        aria-label={copy.city} data-testid="input-equipment-city" />
    </Section>
    <SelectSection title={copy.machine} testId="machine" options={['crane25t', 'backhoe', 'dumptruck20', 'manipulator'] as const}
      selected={value.machine} onSelect={(machine) => onChange({ ...value, machine })} testPrefix="equipment-machine" language={language} />
    <Section title={copy.quantity} testId="section-equipment-quantity">
      <RangeField id="additional-equipment-quantity" label={copy.quantity} value={value.quantity} min={1} max={24} step={1}
        suffix={copy[value.unit]} formatValue={(quantity) => language === 'ru'
          ? value.unit === 'shifts'
            ? russianCount(quantity, 'смена', 'смены', 'смен')
            : russianCount(quantity, 'час', 'часа', 'часов')
          : `${quantity} ${value.unit === 'shifts' ? quantity === 1 ? 'shift' : 'shifts' : quantity === 1 ? 'hour' : 'hours'}`}
        onChange={(quantity) => onChange({ ...value, quantity })} testId="equipment-quantity" />
      <div className="additional-calc-subfield">
        <span className="calc-field-label">{copy.unit}</span>
        <Choices label={copy.unit} options={['shifts', 'hours'] as const} selected={value.unit}
          onSelect={(unit) => onChange({ ...value, unit })} testPrefix="equipment-unit" language={language} />
      </div>
    </Section>
    <SelectSection title={copy.locationMode} testId="location-mode" options={['city', 'outside'] as const}
      selected={value.locationMode} onSelect={(locationMode) => onChange({ ...value, locationMode })} testPrefix="equipment-location" language={language} />
    {value.locationMode === 'city' ? (
      <p className="calc-field-hint">{copy.cityZone}</p>
    ) : (
      <Section title={copy.distanceKm} testId="section-equipment-distance">
        <RangeField id="additional-equipment-distance" label={copy.distanceKm} value={value.distanceKm} min={1} max={250} step={1}
          suffix={copy.km} onChange={(distanceKm) => onChange({ ...value, distanceKm })} testId="equipment-distance" />
      </Section>
    )}
  </>;
}

function LayoutDiagram({ layout }: { layout: 'straight' | 'corner' | 'uShape' }) {
  const common = { fill: 'none', stroke: 'currentColor', strokeWidth: 5, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  if (layout === 'straight') return <svg viewBox="0 0 100 62" aria-hidden="true" focusable="false">
    <path d="M16 19h68v24H16z" {...common} />
    <path d="M28 19v24M50 19v24M72 19v24" {...common} strokeWidth="2" />
  </svg>;
  if (layout === 'corner') return <svg viewBox="0 0 100 62" aria-hidden="true" focusable="false">
    <path d="M17 14h25v29h42V20" {...common} />
    <path d="M17 27h25M55 31v12M71 31v12" {...common} strokeWidth="2" />
  </svg>;
  return <svg viewBox="0 0 100 62" aria-hidden="true" focusable="false">
    <path d="M16 16v28h68V16M16 29h22v15M84 29H62v15" {...common} />
    <path d="M27 16v12M73 16v12M38 35v9M62 35v9" {...common} strokeWidth="2" />
  </svg>;
}

function FurnitureFields({ value, onChange, language }: {
  value: ValueFor<'mebel-zakaz'>;
  onChange: (nextValue: ValueFor<'mebel-zakaz'>) => void;
  language: AdditionalCalculatorLanguage;
}) {
  const copy = text[language];
  const layouts = ['straight', 'corner', 'uShape'] as const;
  return <>
    <Section title={copy.layout} testId="section-furniture-layout">
      <div className="additional-calc-layout-grid" role="group" aria-label={copy.layout}>
        {layouts.map((layout) => (
          <button type="button" className="additional-calc-layout" key={layout} aria-pressed={value.layout === layout}
            aria-label={`${copy.layout}: ${copy[layout]}`} onClick={() => onChange({ ...value, layout })}
            data-testid={`choice-furniture-layout-${layout}`}>
            <LayoutDiagram layout={layout} />
            <span>{copy[layout]}</span>
            <span className="additional-calc-layout-check" aria-hidden="true">{value.layout === layout ? '✓' : ''}</span>
          </button>
        ))}
      </div>
    </Section>
    <Section title={copy.lengthM} testId="section-furniture-length">
      <RangeField id="additional-furniture-length" label={copy.lengthM} value={value.lengthM} min={1} max={8} step={0.1}
        suffix={copy.meters} onChange={(lengthM) => onChange({ ...value, lengthM })} testId="furniture-length" />
    </Section>
    <SelectSection title={copy.facade} testId="facade" options={['eggerLdsp', 'mdfFilm', 'mdfEnamel'] as const}
      selected={value.facade} onSelect={(facade) => onChange({ ...value, facade })} testPrefix="furniture-facade" language={language} />
    <SelectSection title={copy.hardware} testId="hardware" options={['standard', 'blum'] as const}
      selected={value.hardware} onSelect={(hardware) => onChange({ ...value, hardware })} testPrefix="furniture-hardware" language={language} />
    <SelectSection title={copy.countertop} testId="countertop" options={['laminate', 'compact', 'quartz'] as const}
      selected={value.countertop} onSelect={(countertop) => onChange({ ...value, countertop })} testPrefix="furniture-countertop" language={language} />
  </>;
}

function FenceFields({ value, onChange, language }: {
  value: ValueFor<'zabory-vorota'>;
  onChange: (nextValue: ValueFor<'zabory-vorota'>) => void;
  language: AdditionalCalculatorLanguage;
}) {
  const copy = text[language];
  return <>
    <Section title={copy.fenceLength} testId="section-fence-length">
      <RangeField id="additional-fence-length" label={copy.fenceLength} value={value.lengthM} min={5} max={300} step={1}
        suffix={copy.meters} onChange={(lengthM) => onChange({ ...value, lengthM })} testId="fence-length" />
    </Section>
    <Section title={copy.fenceHeight} testId="section-fence-height">
      <RangeField id="additional-fence-height" label={copy.fenceHeight} value={value.heightM} min={0.5} max={3} step={0.1}
        suffix={copy.meters} onChange={(heightM) => onChange({ ...value, heightM })} testId="fence-height" />
    </Section>
    <SelectSection title={copy.material} testId="fence-material" options={['corrugated', 'euroPicket', 'mesh3d'] as const}
      selected={value.material} onSelect={(material) => onChange({ ...value, material })} testPrefix="fence-material" language={language} />
    <SelectSection title={copy.gate} testId="fence-gate" options={['swing', 'slidingAutomatic'] as const}
      selected={value.gate} onSelect={(gate) => onChange({ ...value, gate })} testPrefix="fence-gate" language={language} />
    <Section title={copy.wicket} testId="section-fence-wicket">
      <label className="calc-check-row additional-calc-check">
        <input type="checkbox" checked={value.wicket} onChange={(event) => onChange({ ...value, wicket: event.currentTarget.checked })}
          aria-label={copy.wicket} data-testid="input-fence-wicket" />
        {copy.wicket}
      </label>
    </Section>
  </>;
}

function CleaningFields({ value, onChange, language }: {
  value: ValueFor<'cleaning-omsk'>;
  onChange: (nextValue: ValueFor<'cleaning-omsk'>) => void;
  language: AdditionalCalculatorLanguage;
}) {
  const copy = text[language];
  return <>
    <Section title={copy.city} testId="section-cleaning-city">
      <input className="calc-field" type="text" autoComplete="address-level2" maxLength={60} value={value.city}
        onChange={(event) => onChange({ ...value, city: event.currentTarget.value })}
        aria-label={copy.city} data-testid="input-cleaning-city" />
    </Section>
    <SelectSection title={copy.locationMode} testId="cleaning-location" options={['city', 'outside'] as const}
      selected={value.locationMode} onSelect={(locationMode) => onChange({ ...value, locationMode })} testPrefix="cleaning-location" language={language} />
    {value.locationMode === 'outside' && (
      <Section title={copy.distanceKm} testId="section-cleaning-distance">
        <RangeField id="additional-cleaning-distance" label={copy.distanceKm} value={value.distanceKm} min={1} max={250} step={1}
          suffix={copy.km} onChange={(distanceKm) => onChange({ ...value, distanceKm })} testId="cleaning-distance" />
        <p className="calc-field-hint">{copy.cleaningTravelNote}</p>
      </Section>
    )}
    <SelectSection title={copy.cleaningType} testId="cleaning-type" options={['maintenance', 'deep', 'postRenovation'] as const}
      selected={value.cleaningType} onSelect={(cleaningType) => onChange({ ...value, cleaningType })} testPrefix="cleaning-type" language={language} />
    <Section title={copy.areaM2} testId="section-cleaning-area">
      <RangeField id="additional-cleaning-area" label={copy.areaM2} value={value.areaM2} min={20} max={500} step={5}
        suffix={copy.m2} onChange={(areaM2) => onChange({ ...value, areaM2 })} testId="cleaning-area" />
    </Section>
    <Section title={copy.bathrooms} testId="section-cleaning-bathrooms">
      <RangeField id="additional-cleaning-bathrooms" label={copy.bathrooms} value={value.bathrooms} min={0} max={8} step={1}
        suffix={copy.count} onChange={(bathrooms) => onChange({ ...value, bathrooms })} testId="cleaning-bathrooms" />
    </Section>
    <Section title={copy.extras} testId="section-cleaning-extras">
      <div className="additional-calc-check-list">
        <label className="calc-check-row additional-calc-check">
          <input type="checkbox" checked={value.extras.windows}
            onChange={(event) => onChange({ ...value, extras: { ...value.extras, windows: event.currentTarget.checked } })}
            aria-label={copy.windows} data-testid="input-cleaning-windows" />
          {copy.windows}
        </label>
        <label className="calc-check-row additional-calc-check">
          <input type="checkbox" checked={value.extras.furniture}
            onChange={(event) => onChange({ ...value, extras: { ...value.extras, furniture: event.currentTarget.checked } })}
            aria-label={copy.furniture} data-testid="input-cleaning-furniture" />
          {copy.furniture}
        </label>
      </div>
    </Section>
  </>;
}

export function AdditionalCalculatorFields(props: AdditionalCalculatorFieldsProps) {
  const className = 'additional-calc-fields';
  switch (props.slug) {
    case 'spectehnika-omsk':
      return <div className={className} data-testid="fields-spectehnika-omsk"><EquipmentFields value={props.value} onChange={props.onChange} language={props.language} /></div>;
    case 'mebel-zakaz':
      return <div className={className} data-testid="fields-mebel-zakaz"><FurnitureFields value={props.value} onChange={props.onChange} language={props.language} /></div>;
    case 'zabory-vorota':
      return <div className={className} data-testid="fields-zabory-vorota"><FenceFields value={props.value} onChange={props.onChange} language={props.language} /></div>;
    case 'cleaning-omsk':
      return <div className={className} data-testid="fields-cleaning-omsk"><CleaningFields value={props.value} onChange={props.onChange} language={props.language} /></div>;
  }
}
