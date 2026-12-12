import { useCallback, useEffect, useState } from 'react';

/**
 * The scripted run, as a step counter:
 *  0 idle · 1 trigger running · 2 agent reads · 3 agent writes ·
 *  4 stopped on approval · 5 sending · 6 sent.
 * A refusal keeps the counter on 4 and records the decision.
 */
export type Decision = 'approved' | 'refused' | null;
export type NodeState = 'idle' | 'running' | 'waiting' | 'done' | 'refused' | 'skipped';

export const APPROVAL_STEP = 4;
const STEP_MS = 800;

export interface Run {
  step: number;
  decision: Decision;
  start: () => void;
  decide: (decision: 'approved' | 'refused') => void;
}

export function useRun(reducedMotion: boolean): Run {
  const [step, setStep] = useState(0);
  const [decision, setDecision] = useState<Decision>(null);

  // Steps 1-3 and 5 each last a moment; the others wait for the visitor.
  useEffect(() => {
    const advancing = (step >= 1 && step < APPROVAL_STEP) || step === 5;
    if (!advancing) return;
    const timer = window.setTimeout(() => setStep((s) => s + 1), STEP_MS);
    return () => window.clearTimeout(timer);
  }, [step]);

  const start = useCallback(() => setStep((s) => (s === 0 ? (reducedMotion ? APPROVAL_STEP : 1) : s)), [reducedMotion]);

  const decide = useCallback(
    (next: 'approved' | 'refused') => {
      setDecision(next);
      if (next === 'approved') setStep(reducedMotion ? 6 : 5);
    },
    [reducedMotion]
  );

  return { step, decision, start, decide };
}

/** State of the four nodes (trigger, agent, approval, send) at a given moment. */
export function nodeStates(step: number, decision: Decision): [NodeState, NodeState, NodeState, NodeState] {
  const trigger: NodeState = step === 0 ? 'idle' : step === 1 ? 'running' : 'done';
  const agent: NodeState = step < 2 ? 'idle' : step < APPROVAL_STEP ? 'running' : 'done';
  const approval: NodeState =
    step < APPROVAL_STEP ? 'idle' : decision === 'refused' ? 'refused' : decision === 'approved' ? 'done' : 'waiting';
  const send: NodeState = decision === 'refused' ? 'skipped' : step < 5 ? 'idle' : step === 5 ? 'running' : 'done';
  return [trigger, agent, approval, send];
}
