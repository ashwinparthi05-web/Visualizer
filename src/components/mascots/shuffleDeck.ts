function shuffleArray<T>(input: readonly T[]): T[] {
  const arr = input.slice();
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
  return arr;
}

/**
 * Shuffle-bag deck with a rolling exclusion window so consecutive draws
 * never repeat `lastId` or any of the last `historyLimit` drawn items.
 */
export class ShuffleHistoryDeck<T> {
  private readonly items: readonly T[];
  private readonly historyLimit: number;
  private bag: T[] = [];
  private history: T[] = [];

  constructor(items: readonly T[], historyLimit = 4) {
    if (items.length === 0) {
      throw new Error('ShuffleHistoryDeck requires at least one item.');
    }
    this.items = items.slice();
    this.historyLimit = Math.min(Math.max(0, historyLimit), Math.max(0, this.items.length - 1));
    this.bag = shuffleArray(this.items);
  }

  private isExcluded(candidate: T): boolean {
    return this.history.includes(candidate);
  }

  private refillBag(): void {
    const candidates = this.items.filter((item) => !this.isExcluded(item));
    const pool = candidates.length > 0 ? candidates : this.items;
    this.bag = shuffleArray(pool);
  }

  private record(chosen: T): T {
    if (this.historyLimit > 0) {
      this.history.push(chosen);
      while (this.history.length > this.historyLimit) {
        this.history.shift();
      }
    }
    return chosen;
  }

  draw(preferred?: T): T {
    if (
      preferred !== undefined &&
      this.items.includes(preferred) &&
      !this.isExcluded(preferred)
    ) {
      const idx = this.bag.indexOf(preferred);
      if (idx !== -1) {
        this.bag.splice(idx, 1);
      }
      return this.record(preferred);
    }

    let pickIdx = this.bag.findIndex((item) => !this.isExcluded(item));
    if (pickIdx === -1) {
      this.refillBag();
      pickIdx = this.bag.findIndex((item) => !this.isExcluded(item));
    }

    const chosen =
      pickIdx !== -1 ? this.bag.splice(pickIdx, 1)[0] : this.items[0];
    return this.record(chosen);
  }

  getHistory(): readonly T[] {
    return this.history.slice();
  }

  reset(): void {
    this.history = [];
    this.bag = shuffleArray(this.items);
  }
}
