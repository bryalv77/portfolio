import { useRouter } from 'next/router';

export function useUrlParam(name: string, initial: string): [string, (value: string) => void] {
  const router = useRouter();
  const fromUrl = router.query[name];
  const value = typeof fromUrl === 'string' ? fromUrl : initial;

  const setUrlValue = (next: string): void => {
    if (next === value) return;
    router.replace(
      { pathname: router.pathname, query: { ...router.query, [name]: next } },
      undefined,
      { shallow: true, scroll: false }
    );
  };

  return [value, setUrlValue];
}
