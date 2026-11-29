import type { Lesson } from '../../types';
import { C } from '../checks';

const lesson: Lesson = {
  id: 9,
  chapter: 1,
  title: 'Wyróżnianie słów',
  goal: 'W akapicie użyj `<strong>` do wyróżnienia słowa „ważne” oraz `<em>` do wyróżnienia słowa „ciekawe”.',
  info: '`strong` podkreśla wagę informacji, a `em` nadaje akcent. To coś więcej niż sam wygląd pogrubienia lub kursywy.',
  starterHTML: '<p>To jest ważne i ciekawe ćwiczenie.</p>',
  answerHTML: '<p>To jest <strong>ważne</strong> i <em>ciekawe</em> ćwiczenie.</p>',
  starterCSS: '',
  answerCSS: '',
  checks: [
    C.text('p strong', 'ważne', 'Słowo ważne w strong'),
    C.text('p em', 'ciekawe', 'Słowo ciekawe w em'),
  ],
  hints: ['Otocz słowo znacznikami, np. `<strong>ważne</strong>`.'],
  mode: 'html',
  theory: {
    what: 'Niektóre słowa wymagają podkreślenia znaczenia. `strong` sygnalizuje ważną informację, a `em` akcent wypowiedzi. Przeglądarki zazwyczaj pokazują je pogrubieniem lub kursywą, ale ich podstawową rolą jest znaczenie tekstu.',
    example: `<p>To jest <strong>ważne</strong>
i <em>ciekawe</em> ćwiczenie.</p>`,
    steps: [
      'Otwórz `strong` tuż przed ważnym słowem i zamknij zaraz po nim.',
      '`em` działa podobnie, ale zaznacza akcent.',
      'Możesz używać tych znaczników wewnątrz akapitu.',
    ],
    tip: 'Dla samej zmiany koloru lub wielkości czcionki użyjemy później CSS.',
    extra: '',
  },
};

export default lesson;
