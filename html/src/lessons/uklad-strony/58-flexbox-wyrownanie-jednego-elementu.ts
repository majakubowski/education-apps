import type { Lesson } from '../../types';
import { C } from '../checks';

const ALIGN_HTML = `<div class="pudelka">
  <div>A</div>
  <div class="wyjatek">B</div>
  <div>C</div>
</div>
<style>
  .pudelka { height: 150px; border: 2px dashed #8796ce; }
  .pudelka > div { padding: 14px 20px; background: #e6edff; border-radius: 8px; }
  .pudelka > .wyjatek { background: #dcf5ed; }
</style>`;

const ALIGN_START = '.pudelka {\n  display: flex;\n  gap: 12px;\n}';

const lesson: Lesson = {
  id: 58,
  chapter: 6,
  title: 'Flexbox — wyrównanie jednego elementu',
  goal: 'Użyj `align-items: center` na `.pudelka`, a potem ustaw `align-self: flex-end` na `.wyjatek`. Pudełka A i C mają być pośrodku wysokości, a B przy dolnej krawędzi.',
  info: 'W rzędzie Flexboxa oś poprzeczna biegnie pionowo. `align-items` ustawia wyrównanie wszystkich dzieci, a `align-self` pozwala ustawić wybrane dziecko osobno.',
  starterHTML: ALIGN_HTML,
  answerHTML: ALIGN_HTML,
  starterCSS: ALIGN_START,
  answerCSS:
    ALIGN_START.replace('  gap:', '  align-items: center;\n  gap:') +
    '\n.wyjatek {\n  align-self: flex-end;\n}',
  checks: [
    C.style('.pudelka', 'display', 'flex', 'Kontener używa Flexboxa'),
    C.style('.pudelka', 'flex-direction', 'row', 'Pudełka są ustawione w rzędzie'),
    C.style('.pudelka', 'align-items', 'center', 'Pudełka są domyślnie wyśrodkowane'),
    C.style('.wyjatek', 'align-self', ['flex-end', 'flow-end'], 'Pudełko B jest na końcu osi poprzecznej'),
  ],
  hints: ['Właściwość `align-self` wpisz w regule dziecka, czyli `.wyjatek`.'],
  mode: 'css',
  checkWidths: [],
  theory: {
    what: 'W rzędzie Flexboxa oś poprzeczna biegnie pionowo. `align-items` ustawia wyrównanie wszystkich dzieci, a `align-self` pozwala ustawić wybrane dziecko osobno.',
    example: `.pudelka {
  display: flex;
  align-items: center;
  gap: 12px;
}
.wyjatek {
  align-self: flex-end;
}`,
    steps: [
      'Najpierw wyśrodkuj wszystkie pudełka.',
      'Dodaj osobną regułę dla `.wyjatek`.',
      'Zmień kierunek na `column` w podglądzie i zobacz, jak obraca się oś. Przed sprawdzeniem wróć do rzędu.',
    ],
    tip: 'Właściwość `align-self` wpisz w regule dziecka, czyli `.wyjatek`.',
    extra: '',
  },
};

export default lesson;
