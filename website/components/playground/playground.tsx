'use client';

import { useEffect, useRef, useState } from 'react';
import { examples } from './examples';
import type { PlaygroundResult } from './playground.worker';

const executionTimeout = 5000;

export function Playground() {
  const [exampleIndex, setExampleIndex] = useState(0);
  const [code, setCode] = useState(examples[0].code);
  const [result, setResult] = useState<PlaygroundResult | null>(null);
  const [running, setRunning] = useState(false);
  const execution = useRef<{ worker: Worker; timeout: ReturnType<typeof setTimeout> } | null>(null);

  function terminate() {
    if (!execution.current) return;
    execution.current.worker.terminate();
    clearTimeout(execution.current.timeout);
    execution.current = null;
  }

  useEffect(() => terminate, []);

  function reset(index = exampleIndex) {
    terminate();
    setRunning(false);
    setExampleIndex(index);
    setCode(examples[index].code);
    setResult(null);
  }

  function run() {
    if (execution.current || !code.trim()) return;
    setRunning(true);
    setResult(null);

    function finish(nextResult: PlaygroundResult) {
      terminate();
      setResult(nextResult);
      setRunning(false);
    }

    try {
      const worker = new Worker(new URL('./playground.worker.ts', import.meta.url), {
        type: 'module',
      });
      const timeout = setTimeout(() => {
        finish({
          output: [],
          error: 'Execution stopped after 5 seconds. Check for loops or slow code.',
        });
      }, executionTimeout);
      execution.current = { worker, timeout };
      worker.onmessage = (event: MessageEvent<PlaygroundResult>) => finish(event.data);
      worker.onerror = (event) => {
        event.preventDefault();
        finish({ output: [], error: event.message || 'Could not start the playground worker.' });
      };
      worker.postMessage(code);
    } catch (error) {
      finish({ output: [], error: error instanceof Error ? error.message : String(error) });
    }
  }

  return (
    <div className="playground not-prose">
      <div className="playground-examples">
        <label htmlFor="playground-example">Example</label>
        <select
          id="playground-example"
          value={exampleIndex}
          onChange={(event) => reset(Number(event.target.value))}
        >
          {examples.map((example, index) => (
            <option key={example.title} value={index}>
              {example.title}
            </option>
          ))}
        </select>
      </div>

      <label className="playground-label" htmlFor="playground-code">
        JavaScript
      </label>
      <textarea
        id="playground-code"
        aria-describedby="playground-help"
        value={code}
        onChange={(event) => setCode(event.target.value)}
        onKeyDown={(event) => {
          if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') {
            event.preventDefault();
            run();
          }
        }}
        spellCheck={false}
        autoCapitalize="off"
        autoCorrect="off"
        rows={14}
      />
      <div className="playground-actions">
        <button
          type="button"
          className="playground-run"
          onClick={run}
          disabled={running || !code.trim()}
        >
          {running ? 'Running…' : 'Run code'}
        </button>
        <button type="button" onClick={() => reset()}>
          Reset example
        </button>
      </div>
      <p id="playground-help" className="playground-help">
        Use console.log() or return a value to see output. Press Ctrl+Enter or ⌘+Enter to run. Each
        run starts fresh and stops after 5 seconds.
      </p>

      <section
        className="playground-output"
        aria-labelledby="playground-output-title"
        aria-busy={running}
      >
        <h2 id="playground-output-title">Output</h2>
        <div role="status" aria-live="polite" aria-atomic="true">
          {running ? (
            <p>Running your code…</p>
          ) : result ? (
            <>
              {result.output.length > 0 && <pre>{result.output.join('\n')}</pre>}
              {result.error && <pre className="playground-error">{result.error}</pre>}
              {result.output.length === 0 && !result.error && (
                <p>Code finished without output. Use console.log() or return a value.</p>
              )}
            </>
          ) : (
            <p>Run the example or edit the code to see results.</p>
          )}
        </div>
      </section>
    </div>
  );
}
