export interface Options {
  option: Option[] | null,
}

export interface Option {
  id: number,
  name: string,
  value: string | number | undefined,
  description: string | null,
}
