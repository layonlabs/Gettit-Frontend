export interface AccountDetails {
  name: string;
  email: string;
}

export type AccountDetailsErrors = Partial<Record<keyof AccountDetails, string>>;
