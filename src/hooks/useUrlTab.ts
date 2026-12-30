import { useRouter } from 'next/router';

export function useUrlTab(initial: string): [string, (value: string) => void] {
  const router = useRouter();
  const fromUrl = router.query.tab;
  const tab = typeof fromUrl === 'string' ? fromUrl : initial;

  const setUrlTab = (value: string): void => {
    if (value === tab) return;
    router.replace(
      { pathname: router.pathname, query: { ...router.query, tab: value } },
      undefined,
      { shallow: true, scroll: false }
    );
  };

  return [tab, setUrlTab];
}
