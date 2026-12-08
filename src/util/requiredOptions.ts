export function assertRequiredOptions(name: string, args: readonly unknown[], requiredCount: number): void {
  for (let index = 0; index < requiredCount; index++) {
    const value = args[index];
    if (value === undefined || value === null || (typeof value === "string" && value.trim() === "")) {
      throw new TypeError(`{ RealmApi.js : Missing Options } "${name}"`);
    }
  }
}
