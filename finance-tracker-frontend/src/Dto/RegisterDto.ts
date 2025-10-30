export type RegisterDto = {
    firstName: string;
    lastName: string;
    username: string;
    email: string;
    password: string;
    currency: Currency;
};

export type Currency = "MMK" | "USD" | "GBP" | "EUR" | "JPY" | "THB";
export type CurrencyOption = { value: Currency; label: string };
export const currencyOptions: CurrencyOption[] = [
    { value: "MMK", label: "MMK" },
    { value: "USD", label: "USD" },
    { value: "GBP", label: "GBP" },
    { value: "EUR", label: "EUR" },
    { value: "JPY", label: "JPY" },
    { value: "THB", label: "THB" }
];