import type { Lesson } from '../../types';
import { C } from '../checks';

const lesson: Lesson = {
  id: 27,
  chapter: 4,
  title: 'Adres e-mail',
  goal: 'Dodaj pole `<input>` typu `email` z etykietą „E-mail” i `id="email"`.',
  info: '`type="email"` informuje przeglądarkę, jakiego rodzaju danych się spodziewać i włącza podstawowe sprawdzanie adresu.',
  starterHTML: `<form>
  <!-- Pole email -->
</form>`,
  answerHTML: `<form>
  <label for="email">E-mail</label>
  <input id="email" type="email">
</form>`,
  starterCSS: '',
  answerCSS: '',
  checks: [
    C.attr('form input', 'type', 'email', 'Typ pola email'),
    C.attr('form input', 'id', 'email', 'Id pola email'),
    C.attr('form label', 'for', 'email', 'Label powiązany z polem'),
    C.text('label', 'E-mail', 'Widoczny opis E-mail'),
  ],
  hints: ['Napisz `<input id="email" type="email">`.'],
  mode: 'html',
  theory: {
    what: 'HTML oferuje różne typy pól. `type="email"` jest przeznaczony do adresów e-mail i może uruchamiać ich podstawową kontrolę przy wysyłaniu formularza. `type="text"` to po prostu zwykły tekst.',
    example: `<label for="mail">Adres e-mail</label>
<input id="mail" name="email" type="email">`,
    steps: [
      'Typ pola wpisujesz w atrybucie `type`.',
      'Wartości atrybutów zapisuj w cudzysłowach.',
      'Pole e-mail powinno mieć zrozumiałą etykietę.',
    ],
    tip: 'Sam typ `email` nie gwarantuje, że adres istnieje. Prawdziwe aplikacje muszą również sprawdzać dane na serwerze.',
    extra: '',
  },
};

export default lesson;
