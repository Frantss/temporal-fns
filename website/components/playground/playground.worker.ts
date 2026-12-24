import 'temporal-polyfill/global';
import * as functions from '../../../dist/index.js';
import * as calendar from '../../../dist/calendar.js';

export type PlaygroundResult = { output: string[]; error?: string };

const maximumLines = 100;
const maximumLineLength = 10000;

function display(value: unknown): string {
  if (typeof value === 'string') return value;
  if (value instanceof Error) return `${value.name}: ${value.message}`;
  try {
    return (
      JSON.stringify(
        value,
        (_, item: unknown) => (typeof item === 'bigint' ? `${item}n` : item),
        2,
      ) ?? String(value)
    );
  } catch {
    return String(value);
  }
}

self.addEventListener('message', async (event: MessageEvent<string>) => {
  const output: string[] = [];
  function log(...values: unknown[]) {
    if (output.length > maximumLines) return;
    if (output.length === maximumLines) {
      output.push('Output limited to 100 entries.');
      return;
    }
    const line = values.map(display).join(' ');
    output.push(
      line.length > maximumLineLength ? `${line.slice(0, maximumLineLength)}… [truncated]` : line,
    );
  }

  const scope = { ...functions, calendar, console: { log, info: log, warn: log, error: log } };
  const result: PlaygroundResult = { output };
  try {
    // Editable JavaScript runs in a disposable worker that the page can terminate.
    // oxlint-disable-next-line typescript/no-implied-eval
    const execute = new Function(
      ...Object.keys(scope),
      `"use strict"; return (async () => {\n${event.data}\n})();`,
    ) as (...values: unknown[]) => Promise<unknown>;
    const value = await execute(...Object.values(scope));
    if (value !== undefined) log(value);
  } catch (error) {
    result.error = display(error);
  }
  self.postMessage(result);
});
