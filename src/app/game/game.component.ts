import { Component, signal, inject, HostListener } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { GameService, FeedbackType } from '../services/game.service';

const ROWS = 6;
const COLS = 5;

const KEYBOARD_ROW1 = 'qwertyuiop';
const KEYBOARD_ROW2 = 'asdfghjkl';
const KEYBOARD_ROW3 = 'zxcvbnm';

@Component({
  selector: 'app-game',
  standalone: true,
  templateUrl: './game.component.html',
  styleUrl: './game.component.scss',
})
export class GameComponent {
  private gameService = inject(GameService);

  currentGuess = signal('');
  attempts = signal<{ word: string; feedback: FeedbackType[] }[]>([]);
  gameOver = signal<'win' | 'lose' | null>(null);
  errorMessage = signal('');
  loading = signal(false);
  /** null = palavra do dia; número = palavra aleatória (modo "mudar palavra") */
  seed = signal<number | null>(null);

  maxAttempts = ROWS;
  cols = COLS;

  keyboardRows = [KEYBOARD_ROW1, KEYBOARD_ROW2, KEYBOARD_ROW3];

  letterStates = signal<Record<string, FeedbackType>>({});

  rowsArray = Array.from({ length: ROWS }, (_, i) => i);
  colsArray = Array.from({ length: COLS }, (_, i) => i);

  getLetter(rowIndex: number, colIndex: number): string {
    const att = this.attempts()[rowIndex];
    if (att) return att.word[colIndex] ?? '';
    if (rowIndex === this.attempts().length) {
      const cur = this.currentGuess();
      return cur[colIndex] ?? '';
    }
    return '';
  }

  getFeedback(rowIndex: number, colIndex: number): FeedbackType | null {
    const att = this.attempts()[rowIndex];
    return att?.feedback[colIndex] ?? null;
  }

  getKeyState(key: string): FeedbackType | null {
    return this.letterStates()[key.toLowerCase()] ?? null;
  }

  async addLetter(letter: string) {
    this.errorMessage.set('');
    const cur = this.currentGuess();
    if (cur.length >= COLS || this.gameOver()) return;
    this.currentGuess.set(cur + letter.toLowerCase());
  }

  async removeLetter() {
    this.errorMessage.set('');
    const cur = this.currentGuess();
    if (cur.length === 0) return;
    this.currentGuess.set(cur.slice(0, -1));
  }

  async changeWord() {
    this.errorMessage.set('');
    try {
      const res = await firstValueFrom(this.gameService.getRandomSeed()).catch(() => null);
      if (!res) {
        this.errorMessage.set('Erro ao buscar nova palavra. Confira se o backend está rodando.');
        return;
      }
      this.seed.set(res.seed);
      this.attempts.set([]);
      this.currentGuess.set('');
      this.gameOver.set(null);
      this.letterStates.set({});
    } catch {
      this.errorMessage.set('Erro ao mudar a palavra.');
    }
  }

  async submitGuess() {
    const cur = this.currentGuess().trim().toLowerCase();
    if (cur.length !== COLS) {
      this.errorMessage.set('Digite 5 letras.');
      return;
    }
    if (this.gameOver() || this.loading()) return;

    this.loading.set(true);
    this.errorMessage.set('');

    try {
      const res = await firstValueFrom(this.gameService.checkGuess(cur, this.seed())).catch(() => null);
      if (!res) {
        this.errorMessage.set('Erro ao verificar. Confira se o backend está rodando.');
        return;
      }

      if (!res.valid) {
        this.errorMessage.set('Palavra não encontrada no dicionário.');
        this.loading.set(false);
        return;
      }

      const feedback = res.feedback ?? [];
      this.attempts.update((prev) => [...prev, { word: cur, feedback }]);

      const states = { ...this.letterStates() };
      for (let i = 0; i < COLS; i++) {
        const k = cur[i];
        const f = feedback[i];
        if (!states[k] || (f === 'correct') || (f === 'present' && states[k] !== 'correct')) {
          states[k] = f;
        }
      }
      this.letterStates.set(states);

      this.currentGuess.set('');

      if (res.win) {
        this.gameOver.set('win');
      } else if (this.attempts().length >= ROWS) {
        this.gameOver.set('lose');
      }
    } catch (e) {
      this.errorMessage.set('Erro ao verificar. Confira se o backend está rodando.');
    } finally {
      this.loading.set(false);
    }
  }

  @HostListener('document:keydown', ['$event'])
  onKeyDown(e: KeyboardEvent) {
    if (this.gameOver()) return;
    if (e.key.length === 1 && e.key.match(/[a-záàâãéêíóôõúç]/i)) {
      e.preventDefault();
      this.addLetter(e.key);
    } else if (e.key === 'Backspace') {
      e.preventDefault();
      this.removeLetter();
    } else if (e.key === 'Enter') {
      e.preventDefault();
      this.submitGuess();
    }
  }
}
