import { readFileSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { AstBuilder, GherkinClassicTokenMatcher, Parser } from '@cucumber/gherkin';
import { IdGenerator } from '@cucumber/messages';
import type { Background, Scenario, Step, TableRow } from '@cucumber/messages';
import type { BlockContent, Paragraph, Root, Table, Text } from 'mdast';

type Behavior = {
  scenario: Scenario;
  background?: Background;
  source: string;
};

const text = (value: string): Text => ({ type: 'text', value });
function paragraph(value: string, className?: string): Paragraph {
  const node: Paragraph = { type: 'paragraph', children: [text(value)] };
  if (className) node.data = { hProperties: { className: [className] } };
  return node;
}

function table(rows: readonly (readonly string[])[]): Table {
  return {
    type: 'table',
    children: rows.map((row) => ({
      type: 'tableRow',
      children: row.map((value) => ({ type: 'tableCell', children: [text(value)] })),
    })),
  };
}

function gherkinTable(rows: readonly TableRow[]): Table {
  return table(rows.map((row) => row.cells.map((cell) => cell.value)));
}

function exampleContent(scenario: Scenario): BlockContent[] {
  let label = 'Setup';
  const steps = scenario.steps.map((step) => {
    if (step.keywordType === 'Context') label = 'Setup';
    if (step.keywordType === 'Action') label = 'Call';
    if (step.keywordType === 'Outcome') label = 'Expected';
    return { step, label };
  });
  if (scenario.examples.length === 0) {
    const content: BlockContent[] = [
      table([['Step', 'Example'], ...steps.map(({ step, label }) => [label, step.text])]),
    ];
    for (const { step } of steps) {
      if (step.dataTable) {
        content.push(paragraph(step.text, 'behavior-label'), gherkinTable(step.dataTable.rows));
      }
    }
    return content;
  }

  const content: BlockContent[] = [];
  const fixedSteps = steps.filter(({ step }) => !/<[^>]+>/.test(step.text));
  const context = fixedSteps.filter(({ label }) => label === 'Setup');
  if (context.length > 0) {
    content.push(paragraph('Context', 'behavior-label'));
    content.push(...context.map(({ step }) => paragraph(step.text)));
  }
  for (const examples of scenario.examples) {
    if (examples.name) content.push(paragraph(examples.name, 'behavior-label'));
    if (examples.description) content.push(paragraph(examples.description.trim()));
    if (examples.tableHeader) {
      content.push(gherkinTable([examples.tableHeader, ...examples.tableBody]));
    }
  }
  const outcomes = fixedSteps.filter(({ label }) => label === 'Expected');
  if (outcomes.length > 0) {
    content.push(paragraph('Expected', 'behavior-label'));
    content.push(...outcomes.map(({ step }) => paragraph(step.text)));
  }
  return content;
}

function stepsContent(steps: readonly Step[]): BlockContent[] {
  return steps.flatMap((step): BlockContent[] => {
    const content: BlockContent[] = [
      {
        type: 'paragraph',
        data: { hProperties: { className: ['behavior-step'] } },
        children: [
          { type: 'strong', children: [text(step.keyword.trim())] },
          text(` ${step.text}`),
        ],
      },
    ];
    if (step.dataTable) content.push(gherkinTable(step.dataTable.rows));
    if (step.docString) {
      content.push({ type: 'code', lang: step.docString.mediaType, value: step.docString.content });
    }
    return content;
  });
}

function renderBehavior(id: string, { scenario, background, source }: Behavior): BlockContent {
  const content: BlockContent[] = [];
  if (scenario.description) content.push(paragraph(scenario.description.trim()));
  content.push(...exampleContent(scenario));
  const specification: BlockContent[] = [];
  if (background) {
    specification.push(
      paragraph(`${background.keyword}: ${background.name}`.trim(), 'behavior-label'),
    );
    if (background.description) specification.push(paragraph(background.description.trim()));
    specification.push(...stepsContent(background.steps));
  }
  specification.push(...stepsContent(scenario.steps));
  specification.push({
    type: 'paragraph',
    data: { hProperties: { className: ['behavior-source'] } },
    children: [{ type: 'link', url: source, children: [text('View source')] }],
  });
  content.push({
    type: 'blockquote',
    data: { hName: 'details', hProperties: { className: ['behavior-specification'] } },
    children: [
      {
        type: 'paragraph',
        data: { hName: 'summary' },
        children: [text('Specification · '), { type: 'inlineCode', value: id }],
      },
      ...specification,
    ],
  });
  return {
    type: 'blockquote',
    data: { hName: 'details', hProperties: { className: ['behavior'] } },
    children: [
      {
        type: 'paragraph',
        data: { hName: 'summary' },
        children: [text(scenario.name)],
      },
      {
        type: 'blockquote',
        data: { hName: 'div', hProperties: { className: ['behavior-body'] } },
        children: content,
      },
    ],
  };
}

function loadBehaviors(featuresDirectory: string, addDependency?: (file: string) => void) {
  const parser = new Parser(
    new AstBuilder(IdGenerator.incrementing()),
    new GherkinClassicTokenMatcher(),
  );
  const behaviors = new Map<string, Behavior>();
  for (const file of readdirSync(featuresDirectory)
    .filter((name) => name.endsWith('.feature'))
    .sort()) {
    const path = resolve(featuresDirectory, file);
    addDependency?.(path);
    const feature = parser.parse(readFileSync(path, 'utf8')).feature;
    if (!feature) continue;
    const background = feature.children.find((child) => child.background)?.background;
    for (const child of feature.children) {
      if (!child.scenario) continue;
      const scenario = child.scenario;
      const tags = scenario.tags.filter((tag) => tag.name.startsWith('@case-'));
      if (tags.length !== 1) throw new Error(`${file}: ${scenario.name} needs one @case- tag`);
      const id = tags[0]!.name.slice('@case-'.length);
      if (behaviors.has(id)) throw new Error(`Duplicate behavior ID: ${id}`);
      behaviors.set(id, {
        scenario,
        background,
        source: `https://source.tanstack.com/@frantss/temporal-fns/blob/main/test/features/${file}#L${scenario.location.line}`,
      });
    }
  }
  return behaviors;
}

export default function remarkBehaviors({ featuresDirectory }: { featuresDirectory: string }) {
  return (
    tree: Root,
    file?: { data: { _compiler?: { addDependency: (file: string) => void } } },
  ) => {
    if (!tree.children.some((node) => node.type === 'code' && node.lang === 'behaviors')) return;
    const behaviors = loadBehaviors(featuresDirectory, (path) =>
      file?.data._compiler?.addDependency(path),
    );
    tree.children = tree.children.flatMap((node) => {
      if (node.type !== 'code' || node.lang !== 'behaviors') return [node];
      const ids = node.value.trim().split(/\s+/);
      return ids.map((id) => {
        const behavior = behaviors.get(id);
        if (!behavior) throw new Error(`Unknown behavior ID: ${id}`);
        return renderBehavior(id, behavior);
      });
    });
  };
}
