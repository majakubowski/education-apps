import { useEffect, useRef, useState, type MouseEvent } from 'react';
import type { Lesson } from './lesson';
import { PRYMO_INDEX, PRYMO_LESSONS, renderTheory, VIS } from './reading';

type OpenEditor = (code: string, stdin?: string[]) => void;
declare global {
  interface Window { Prism?: {highlightAllUnder(element: HTMLElement): void} }
}

export function Theory({lesson, onOpen}: {lesson: Lesson; onOpen: OpenEditor}) {
  const content = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);
  const frames = VIS[lesson.visual ?? ''];
  const markup = {__html: renderTheory(lesson)};

  useEffect(() => {
    if (content.current) window.Prism?.highlightAllUnder(content.current);
  }, [lesson]);

  useEffect(() => {
    if (!frames || !content.current) return;
    const panel = content.current;
    const current = frames[step];
    const bars = current.a.map((value, index) => {
      const bar = document.createElement('div');
      bar.className = current.h.includes(index) ? 'sort-bar emph' : 'sort-bar';
      bar.style.height = `${typeof value === 'number' ? Math.max(25, Math.min(105, Math.abs(value) * 8 + 24)) : 28}px`;
      bar.textContent = String(value);
      return bar;
    });
    panel.querySelector('#visualBars')?.replaceChildren(...bars);
    panel.querySelector('#visualCaption')!.textContent = current.t;
    panel.querySelector('#visualCount')!.textContent = `Krok ${step + 1} z ${frames.length}`;
    panel.querySelector<HTMLButtonElement>('[data-vprev]')!.disabled = step === 0;
    panel.querySelector<HTMLButtonElement>('[data-vnext]')!.disabled = step === frames.length - 1;
  }, [frames, step]);

  async function click(event: MouseEvent<HTMLDivElement>) {
    const button = (event.target as Element).closest('button');
    if (!button) return;
    if ('vprev' in button.dataset) setStep(step - 1);
    if ('vnext' in button.dataset) setStep(step + 1);
    if ('runCode' in button.dataset) onOpen(lesson.code);
    if ('copy' in button.dataset) {
      try {
        await navigator.clipboard.writeText(lesson.code);
        button.dataset.copied = '';
        button.setAttribute('aria-label', 'Skopiowano kod');
        setTimeout(() => {
          delete button.dataset.copied;
          button.setAttribute('aria-label', 'Kopiuj kod');
        }, 1300);
      } catch {
        const selection = window.getSelection();
        const range = document.createRange();
        const code = button.closest('.codebox')?.querySelector('code');
        if (selection && code) {
          range.selectNodeContents(code);
          selection.removeAllRanges();
          selection.addRange(range);
        }
      }
    }
  }

  const topic = PRYMO_LESSONS[lesson.id];
  return <>{topic && <p><a className="prymo-link" href={PRYMO_INDEX} target="_blank" rel="noreferrer">Prymo · {topic} ↗</a></p>}
    <div ref={content} onClick={click} dangerouslySetInnerHTML={markup} /></>;
}
