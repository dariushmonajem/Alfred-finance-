// Category keys match the backend (GET /api/meta). Colours come from the theme tokens.
export type CategoryKey = 'daily' | 'services' | 'transport' | 'other' | 'income';

export const CATEGORY_LABEL: Record<CategoryKey, string> = {
  daily: 'خرید روزانه',
  services: 'خدمات',
  transport: 'حمل و نقل',
  other: 'سایر',
  income: 'درآمد',
};

// CSS variable names, usable in inline styles and SVG: style={{ color: CATEGORY_COLOR.daily }}
export const CATEGORY_COLOR: Record<CategoryKey, string> = {
  daily: 'var(--color-cat-daily)',
  services: 'var(--color-cat-services)',
  transport: 'var(--color-cat-transport)',
  other: 'var(--color-cat-other)',
  income: 'var(--color-success)',
};
