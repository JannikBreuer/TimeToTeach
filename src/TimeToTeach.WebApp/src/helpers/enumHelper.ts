export type EnumObject = { [key: string]: number | string };

export type EnumObjectEnum<E extends EnumObject> = E extends {
  [key: string]: infer ET | string;
}
  ? ET
  : never;

export function getEnumKeyByValue<E extends EnumObject>(
  enumObject: E,
  enumValue: string | number,
): string {
  return Object.keys(enumObject)[Object.values(enumObject).indexOf(enumValue)];
}

export function getValueByKey<E extends EnumObject, K extends keyof E>(
  enumObject: E,
  enumKey: K,
): E[K] {
  return enumObject[enumKey];
}

export function getEnumValues<E extends EnumObject>(
  enumObject: E,
): EnumObjectEnum<E>[] {
  return Object.keys(enumObject)
    .filter((key) => Number.isNaN(Number(key)))
    .map((key) => enumObject[key] as EnumObjectEnum<E>);
}

export function getEnumKeys<E extends EnumObject>(enumObject: E): string[] {
  return Object.keys(enumObject).filter((x) => !(parseInt(x) >= 0));
}
