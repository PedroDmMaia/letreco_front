import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { API_URL } from '../env';

const API = `${API_URL}/game`;

export type FeedbackType = 'correct' | 'present' | 'absent';

export interface CheckResponse {
  valid: boolean;
  feedback?: FeedbackType[];
  win?: boolean;
}

@Injectable({ providedIn: 'root' })
export class GameService {
  private http = inject(HttpClient);

  validateWord(word: string) {
    return this.http.post<{ valid: boolean }>(`${API}/validate`, { word: word.trim() });
  }

  getRandomSeed() {
    return this.http.get<{ seed: number }>(`${API}/random-seed`);
  }

  checkGuess(guess: string, seed?: number | null) {
    const body: { guess: string; seed?: number } = { guess: guess.trim() };
    if (seed != null) body.seed = seed;
    return this.http.post<CheckResponse>(`${API}/check`, body);
  }
}
