import type { Lesson } from '../../types';
import { SMALLSITE } from '../examples';
import { C } from '../checks';

const lesson: Lesson = {
  id: 35,
  chapter: 5,
  title: 'Odstępy: padding i margin',
  goal: 'Ustaw dla elementu `<section>` `padding: 24px` i `margin: 16px`.',
  info: '`padding` to przestrzeń wewnątrz obramowania, a `margin` — odstęp na zewnątrz elementu.',
  starterHTML: SMALLSITE,
  answerHTML: SMALLSITE,
  starterCSS: `section {
  /* marginesy i odstępy */
}`,
  answerCSS: `section {
  padding: 24px;
  margin: 16px;
}`,
  checks: [
    C.style('section', 'padding-top', '24px', 'Wewnętrzny odstęp 24px'),
    C.style('section', 'margin-top', '16px', 'Zewnętrzny margines 16px'),
  ],
  hints: ['Dopisz `padding: 24px;` oraz `margin: 16px;`.'],
  mode: 'css',
  theory: {
    what: 'Wyobraź sobie element strony jako pudełko z treścią. **`padding`** to wolne miejsce *wewnątrz* pudełka: pomiędzy tekstem a jego ramką. **`margin`** to odstęp *na zewnątrz*: pomiędzy ramką a innymi elementami. Gdy dasz przyciskowi padding, napis odsunie się od jego krawędzi. Gdy dodasz margin, odsuniesz cały przycisk od sąsiadów. Zmieniaj suwaki pod rysunkiem, aby zobaczyć różnicę.',
    example: `article {
  padding: 20px;
  margin: 10px;
}`,
    steps: [
      '`padding` leży między treścią a ramką elementu.',
      '`margin` znajduje się na zewnątrz ramki.',
      'Obie wartości mogą mieć jednostkę `px`, np. `padding: 24px;`.',
    ],
    tip: '`padding: 24px;` ustawia tę samą wartość z czterech stron. Możesz też użyć `padding-top`, `padding-right`, `padding-bottom` lub `padding-left` — analogicznie działa `margin`.',
    extra:
      'Ramka to granica pomiędzy `padding` a `margin`. Spróbuj ustawić najpierw `padding: 0`, a potem `margin: 0` i porównaj wygląd pudełka.',
  },
};

export default lesson;
