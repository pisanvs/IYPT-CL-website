import { PREDICTION_FORM_ACTION, PREDICTION_ENTRIES } from './predictionForm';

export interface PredictionInput {
  name: string;
  school: string;
  teamCode?: string;
  prediction: string;
}

export type PredictionEntries = Record<keyof PredictionInput, string>;

export function buildPredictionParams(
  input: PredictionInput,
  entries: PredictionEntries,
): URLSearchParams {
  const params = new URLSearchParams();
  params.append(entries.name, input.name);
  params.append(entries.school, input.school);
  params.append(entries.teamCode, input.teamCode ?? '');
  params.append(entries.prediction, input.prediction);
  return params;
}

export async function submitPrediction(input: PredictionInput): Promise<void> {
  const params = buildPredictionParams(input, PREDICTION_ENTRIES);
  await fetch(PREDICTION_FORM_ACTION, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: params.toString(),
    mode: 'no-cors',
  });
}
