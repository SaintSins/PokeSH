export function cleanInput(input: string): string[] {
  const cleaned_input: string[] = input.trim().toLowerCase().split(/\s+/);
  return cleaned_input;
}