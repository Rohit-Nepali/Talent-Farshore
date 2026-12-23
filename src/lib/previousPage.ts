/** Whether the browser's Back would leave this page for another one, on this site or the one that linked here. */
export function hasPreviousPage(): boolean {
  // Not yet in every browser. It only knows about pages of this site.
  const { navigation } = window as { navigation?: { canGoBack: boolean } };
  if (!navigation) return window.history.length > 1;
  return navigation.canGoBack || (document.referrer !== "" && window.history.length > 1);
}
