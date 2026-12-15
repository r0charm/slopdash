declare function load(): Promise<number>;

export function kind(n: number): string {
  let out = "";
  switch (n) {
    case 1:
      out = "one";
    case 2:
      const label = "two";
      out = label;
      break;
    default:
      out = "many";
  }
  return out;
}

export function fail(): never {
  throw "bad input";
}

export const rejected = Promise.reject("nope");

export async function safe(): Promise<number> {
  try {
    return load();
  } catch {
    return 0;
  }
}

export const handler: Function = () => 1;

export async function wrapped(): Promise<number> {
  return Promise.resolve(1);
}
