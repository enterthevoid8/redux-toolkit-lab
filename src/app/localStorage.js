const STORAGE_KEY = 'redux-toolkit-lab-state';

export function loadState() {
  try {
    const serializedState = localStorage.getItem(STORAGE_KEY);
    if (!serializedState) return undefined;
    return JSON.parse(serializedState);
  } catch {
    return undefined;
  }
}

export function saveState(state) {
  try {
    const stateToSave = {
      cart: state.cart,
      auth: state.auth,
      ui: state.ui,
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(stateToSave));
  } catch {
    // Ignore storage write errors for demo apps.
  }
}
