export interface TitleMenuOption {
  readonly id: 'newGame' | 'continue';
  readonly label: string;
  readonly enabled: boolean;
}

export const defaultTitleMenuOptions: readonly TitleMenuOption[] = [
  { id: 'newGame', label: 'New Game', enabled: true },
  { id: 'continue', label: 'Continue', enabled: false }
];
