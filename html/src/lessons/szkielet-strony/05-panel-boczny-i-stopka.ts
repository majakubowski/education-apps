import type { Lesson } from '../../types';
import { C } from '../checks';

const lesson: Lesson = {
  id: 5,
  chapter: 0,
  title: 'Panel boczny i stopka',
  goal: 'Dodaj `<aside>` z tekstem „Ciekawostki” oraz `<footer>` z napisem „Mój blog”. Umieść je po elemencie `<main>`.',
  info: '`aside` zwykle uzupełnia treść główną, a `footer` może zawierać autora, prawa autorskie lub dodatkowe informacje.',
  starterHTML: `<header><h1>Mój blog</h1></header>
<main><article><h2>Aktualności</h2><p>Pierwszy wpis.</p></article></main>
<!-- Dodaj aside i footer -->`,
  answerHTML: `<header><h1>Mój blog</h1></header>
<main><article><h2>Aktualności</h2><p>Pierwszy wpis.</p></article></main>
<aside>Ciekawostki</aside>
<footer>Mój blog</footer>`,
  starterCSS: '',
  answerCSS: '',
  checks: [
    C.text('aside', 'Ciekawostki', 'Aside z napisem Ciekawostki'),
    C.text('footer', 'Mój blog', 'Footer z napisem Mój blog'),
    C.order('main', 'aside', 'Aside za main'),
    C.order('aside', 'footer', 'Footer za aside'),
  ],
  hints: ['Skorzystaj z `<aside>Ciekawostki</aside>`.'],
  mode: 'html',
  theory: {
    what: 'Po `main` często pojawia się `aside`, czyli dodatkowy panel z informacjami powiązanymi z treścią, oraz `footer`, czyli stopka. Są to znaczniki semantyczne: podpowiadają, jakie znaczenie ma treść, ale nie narzucają jej wyglądu.',
    example: `<main>
  <p>Główna treść</p>
</main>
<aside>Ciekawostki</aside>
<footer>Autor: Ola</footer>`,
    steps: [
      '`aside` pasuje np. do ciekawostek lub linków dodatkowych.',
      '`footer` może zawierać autora, kontakt lub datę aktualizacji.',
      'Kolejność znaczników w kodzie ma znaczenie przy wyświetlaniu treści.',
    ],
    tip: 'Do umieszczania panelu z boku wykorzystamy później CSS Grid lub Flexbox.',
    extra: '',
  },
};

export default lesson;
