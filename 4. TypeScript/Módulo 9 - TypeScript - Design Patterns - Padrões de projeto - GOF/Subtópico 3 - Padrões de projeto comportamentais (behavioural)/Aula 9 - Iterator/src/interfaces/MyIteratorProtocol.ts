export interface MyIteratorProtocol<
  T = unknown,
  TReturn = any,
  TNext = undefined,
> extends Iterator<T, TReturn, TNext> {
  reset(): void;
}

