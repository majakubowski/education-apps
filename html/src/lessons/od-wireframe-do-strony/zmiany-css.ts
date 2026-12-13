interface Rule {
  header: string;
  declarations: string[];
  nested: Rule[];
}

function readRules(css: string) {
  const root: Rule = { header: '', declarations: [], nested: [] };
  const stack = [root];
  // Czytamy wyłącznie arkusze projektu. Ich wartości nie zawierają klamer ani średników.
  const source = css.replace(/\/\*[\s\S]*?\*\//g, '');
  for (const [, text, end] of source.matchAll(/([^{};]*)([{};])/g)) {
    const current = stack.at(-1);
    if (end === '}') {
      stack.pop();
    } else if (end === '{') {
      const rule: Rule = { header: text.trim(), declarations: [], nested: [] };
      current.nested.push(rule);
      stack.push(rule);
    } else if (text.trim()) {
      current.declarations.push(text.trim());
    }
  }
  return root.nested;
}

function selectorsFor(header: string, parents: string[]) {
  // W selektorach tych arkuszy przecinek występuje tylko jako separator listy.
  const selectors = header.split(',').map(selector => selector.trim());
  return parents.length
    ? parents.flatMap(parent => selectors.map(selector =>
      selector.includes('&') ? selector.replaceAll('&', parent) : parent + ' ' + selector,
    ))
    : selectors;
}

function declarationKey(context: string, selector: string, declaration: string) {
  return context + '\n' + selector + '\n' + declaration.split(':', 1)[0].trim();
}

function normalized(declaration: string) {
  return declaration.replace(/\s+/g, ' ');
}

export function compareCSSWith(previousCSS: string) {
  const previous = new Map<string, string>();

  function collect(rules: Rule[], parents: string[] = [], context = '') {
    for (const rule of rules) {
      if (rule.header.startsWith('@media')) {
        collect(rule.nested, parents, context + '\n' + rule.header);
        continue;
      }
      const selectors = selectorsFor(rule.header, parents);
      for (const declaration of rule.declarations) {
        for (const selector of selectors) {
          previous.set(declarationKey(context, selector, declaration), declaration);
        }
      }
      collect(rule.nested, selectors, context);
    }
  }

  function renderChanges(rules: Rule[], parents: string[] = [], context = ''): string[] {
    return rules.flatMap(rule => {
      if (rule.header.startsWith('@media')) {
        const contents = renderChanges(rule.nested, parents, context + '\n' + rule.header);
        return contents.length ? [formatBlock(rule.header, contents)] : [];
      }
      const selectors = selectorsFor(rule.header, parents);
      const declarations = rule.declarations.filter(declaration => selectors.some(selector =>
        normalized(previous.get(declarationKey(context, selector, declaration)) ?? '') !== normalized(declaration),
      ));
      const nested = renderChanges(rule.nested, selectors, context);
      const contents = [...declarations.map(declaration => declaration + ';'), ...nested];
      return contents.length ? [formatBlock(rule.header, contents)] : [];
    });
  }

  collect(readRules(previousCSS));
  return (css: string) => renderChanges(readRules(css)).join('\n\n');
}

export function previewCSSByStep(previousCSS: string, fragments: string[], fullCSS: string) {
  const declarationSteps = new Map<string, number>();
  const selectorSteps = new Map<string, number>();
  const mediaSteps = new Map<string, number>();
  const last = fragments.length - 1;
  const previous = readRules(previousCSS);

  function indexRules(rules: Rule[], step: number, parents: string[] = [], context = '') {
    for (const rule of rules) {
      if (rule.header.startsWith('@media')) {
        const media = context + '\n' + rule.header;
        mediaSteps.set(media, step);
        indexRules(rule.nested, step, parents, media);
        continue;
      }
      const selectors = selectorsFor(rule.header, parents);
      for (const selector of selectors) {
        const key = context + '\n' + selector;
        if (rule.declarations.length && !selectorSteps.has(key)) selectorSteps.set(key, step);
        for (const declaration of rule.declarations) {
          const key = declarationKey(context, selector, declaration);
          if (!declarationSteps.has(key)) declarationSteps.set(key, step);
        }
      }
      indexRules(rule.nested, step, selectors, context);
    }
  }

  function earlierRules(rules: Rule[], step: number, parents: string[] = [], context = ''): string[] {
    return rules.flatMap(rule => {
      if (rule.header.startsWith('@media')) {
        const media = context + '\n' + rule.header;
        const contents = earlierRules(rule.nested, step, parents, media);
        return contents.length ? [formatBlock(rule.header, contents)] : [];
      }
      const selectors = selectorsFor(rule.header, parents);
      const retained = selectors.flatMap(selector => {
        // W etapie 3 etykieta kategorii znalazła się pod selektorem .news.
        const currentSelector = selector === '.category' && selectorSteps.has(context + '\n.news .category')
          ? '.news .category' : selector;
        const selectorStep = selectorSteps.get(context + '\n' + currentSelector);
        const declarations = rule.declarations.filter(declaration => {
          const replacement = declarationSteps.get(declarationKey(context, currentSelector, declaration))
            ?? selectorStep ?? mediaSteps.get(context) ?? last;
          return replacement > step;
        });
        return declarations.length ? [formatBlock(selector, declarations.map(declaration => declaration + ';'))] : [];
      });
      return [...retained, ...earlierRules(rule.nested, step, selectors, context)];
    });
  }

  fragments.forEach((fragment, step) => indexRules(readRules(fragment), step));
  const previousMedia = previous.filter(rule => rule.header.startsWith('@media'));
  const previousBase = previous.filter(rule => !rule.header.startsWith('@media'));

  return fragments.map((_, step) => step === last ? fullCSS : [
    ...earlierRules(previousBase, step),
    ...fragments.slice(0, step + 1),
    ...earlierRules(previousMedia, step),
  ].join('\n\n'));
}

function formatBlock(header: string, lines: string[]) {
  const contents = lines.join('\n').replace(/^/gm, '  ');
  return `${header} {\n${contents}\n}`;
}
