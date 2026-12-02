import type {Locale} from '@/lib/i18n';
import {RO_UI, type UI} from './ro';
import {EN_UI} from './en';
import {ES_UI} from './es';
import {IT_UI} from './it';
import {RU_UI} from './ru';

export type {UI};

const DICTIONARIES: Record<Locale, UI> = {ro: RO_UI, en: EN_UI, es: ES_UI, it: IT_UI, ru: RU_UI};

export function getUI(locale: Locale): UI {
  return DICTIONARIES[locale];
}

/** Înlocuiește {name} într-un text: fill('Cum lucrăm pentru {name}', 'Google Ads'). */
export function fill(text: string, name: string) {
  return text.replace('{name}', name);
}
