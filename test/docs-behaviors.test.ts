import { expect, it } from 'vite-plus/test';
import { mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import type { Root, Table } from 'mdast';
import remarkBehaviors from '../website/lib/remark-behaviors.js';

const transform = remarkBehaviors({
  featuresDirectory: fileURLToPath(new URL('./features/', import.meta.url)),
});

function render(ids: string): Root {
  const tree: Root = { type: 'root', children: [{ type: 'code', lang: 'behaviors', value: ids }] };
  transform(tree);
  return tree;
}

function bodyOf(id: string) {
  const details = render(id).children[0];
  if (details?.type !== 'blockquote') throw new Error('Missing details');
  const body = details.children[1];
  if (body?.type !== 'blockquote') throw new Error('Missing behavior body');
  return body;
}

function valuesOf(table: Table) {
  return table.children.map((row) =>
    row.children.map((cell) =>
      cell.children
        .map((node) => {
          if (node.type !== 'text') throw new Error('Unexpected table content');
          return node.value;
        })
        .join(''),
    ),
  );
}

it('shows context and exact example rows before the secondary specification', () => {
  const details = render('INT-001').children[0];
  expect(details).toMatchObject({
    data: { hName: 'details', hProperties: { className: ['behavior'] } },
    children: [
      { data: { hName: 'summary' }, children: [{ value: 'Membership includes both endpoints' }] },
      { data: { hName: 'div', hProperties: { className: ['behavior-body'] } } },
    ],
  });
  const body = bodyOf('INT-001');
  expect(body.children.map((node) => node.type)).toEqual([
    'paragraph',
    'paragraph',
    'table',
    'blockquote',
  ]);
  expect(body.children[1]).toMatchObject({
    children: [{ value: 'a PlainTime interval from "10:00" through "12:00"' }],
  });
  const table = body.children[2];
  if (table?.type !== 'table') throw new Error('Missing examples');
  expect(valuesOf(table)).toEqual([
    ['value', 'result'],
    ['09:59:59.999999999', 'false'],
    ['10:00', 'true'],
    ['11:00', 'true'],
    ['12:00', 'true'],
    ['12:00:00.000000001', 'false'],
  ]);
  const specification = body.children[3];
  if (specification?.type !== 'blockquote') throw new Error('Missing specification');
  expect(specification).toMatchObject({
    data: { hName: 'details', hProperties: { className: ['behavior-specification'] } },
    children: [
      {
        data: { hName: 'summary' },
        children: [{ value: 'Specification · ' }, { type: 'inlineCode', value: 'INT-001' }],
      },
      {
        children: [
          { type: 'strong', children: [{ value: 'Given' }] },
          { value: ' a PlainTime interval from "10:00" through "12:00"' },
        ],
      },
      {
        children: [
          { type: 'strong', children: [{ value: 'When' }] },
          { value: ' isWithinInterval is called with PlainTime "<value>"' },
        ],
      },
      {
        children: [
          { type: 'strong', children: [{ value: 'Then' }] },
          { value: ' the result is <result>' },
        ],
      },
      {
        children: [
          {
            type: 'link',
            url: 'https://source.tanstack.com/@frantss/temporal-fns/blob/main/test/features/intervals.feature#L5',
            children: [{ value: 'View source' }],
          },
        ],
      },
    ],
  });
});

it('keeps fixed outcomes visible when the example table lists only inputs', () => {
  const body = bodyOf('INT-007');
  expect(body.children).toContainEqual(
    expect.objectContaining({
      children: [{ type: 'text', value: 'the call throws an invalid-interval error' }],
    }),
  );
  expect(body.children).toContainEqual(
    expect.objectContaining({
      children: [{ type: 'text', value: 'it does not reinterpret the interval as overnight' }],
    }),
  );
});

it('gives ordinary scenarios concrete examples and retains repeated calls in order', () => {
  const table = bodyOf('INT-006').children[0];
  if (table?.type !== 'table') throw new Error('Missing concrete example');
  expect(valuesOf(table)).toEqual([
    ['Step', 'Example'],
    ['Setup', 'PlainDate interval endpoint objects start and end both equal "2026-10-23"'],
    ['Setup', 'distinct input object equal to PlainDate "2026-10-23"'],
    ['Call', 'isWithinInterval is called with the input and interval'],
    ['Expected', 'the result is true'],
    ['Call', 'clamp is called with the input and interval'],
    ['Expected', 'the result is the original input object'],
  ]);
});

it('retains background steps and their tables inside the specification', () => {
  const specification = bodyOf('TYPE-001').children.at(-1);
  if (specification?.type !== 'blockquote') throw new Error('Missing specification');
  expect(specification.children[1]).toMatchObject({ children: [{ value: 'Background:' }] });
  expect(specification.children[2]).toMatchObject({
    children: [
      { type: 'strong', children: [{ value: 'Given' }] },
      { value: ' these representative values in a host whose local zone is UTC:' },
    ],
  });
  expect(specification.children[3]).toMatchObject({ type: 'table' });
});

it('keeps concrete data-table inputs in the primary example', () => {
  const tables = bodyOf('DUR-001').children.filter((node) => node.type === 'table');
  expect(tables).toHaveLength(2);
  expect(valuesOf(tables[1]!)).toEqual([
    [
      'years',
      'months',
      'weeks',
      'days',
      'hours',
      'minutes',
      'seconds',
      'milliseconds',
      'microseconds',
      'nanoseconds',
    ],
    ['1', '2', '3', '4', '25', '90', '7', '8', '9', '10'],
  ]);
});

it('resolves every API docs reference and leaves other code blocks unchanged', () => {
  const directory = new URL('../website/content/docs/api/', import.meta.url);
  let references = 0;
  for (const file of readdirSync(directory).filter((name) => name.endsWith('.md'))) {
    const markdown = readFileSync(new URL(file, directory), 'utf8');
    expect(markdown).not.toMatch(/^Behaviors?: /m);
    for (const block of markdown.matchAll(/```behaviors\n([\s\S]*?)```/g)) {
      const ids = block[1]!.trim().split(/\s+/);
      expect(render(ids.join('\n')).children).toHaveLength(ids.length);
      references += ids.length;
    }
  }
  expect(references).toBeGreaterThan(200);
  const tree: Root = { type: 'root', children: [{ type: 'code', lang: 'ts', value: 'INT-001' }] };
  transform(tree);
  expect(tree.children[0]).toEqual({ type: 'code', lang: 'ts', value: 'INT-001' });
});

it('fails the docs build when a behavior ID cannot be resolved', () => {
  expect(() => render('INT-999')).toThrow('Unknown behavior ID: INT-999');
});

it('tracks feature dependencies and reads changed scenarios without restarting the compiler', () => {
  const directory = mkdtempSync(join(tmpdir(), 'temporal-docs-'));
  const path = join(directory, 'example.feature');
  const source =
    'Feature: Example\n  @case-EX-001\n  Scenario: Original title\n    Then it works\n';
  try {
    writeFileSync(path, source);
    const update = remarkBehaviors({ featuresDirectory: directory });
    const dependencies: string[] = [];
    const file = {
      data: { _compiler: { addDependency: (value: string) => dependencies.push(value) } },
    };
    const first: Root = {
      type: 'root',
      children: [{ type: 'code', lang: 'behaviors', value: 'EX-001' }],
    };
    update(first, file);
    expect(dependencies).toEqual([path]);
    expect(JSON.stringify(first)).toContain('Original title');
    writeFileSync(path, `\n${source.replace('Original title', 'Updated title')}`);
    const second: Root = {
      type: 'root',
      children: [{ type: 'code', lang: 'behaviors', value: 'EX-001' }],
    };
    update(second, file);
    expect(JSON.stringify(second)).toContain('Updated title');
    expect(JSON.stringify(second)).toContain('example.feature#L4');
    expect(JSON.stringify(second)).not.toContain('Original title');
    writeFileSync(path, source + '  @case-EX-001\n  Scenario: Duplicate\n    Then it works\n');
    expect(() =>
      update({ type: 'root', children: [{ type: 'code', lang: 'behaviors', value: 'EX-001' }] }),
    ).toThrow('Duplicate behavior ID: EX-001');
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
});
