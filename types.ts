export interface ChatMessage {
  role: 'user' | 'model';
  parts: [{ text: string }];
}

// Defines the global `window.aistudio` object for interacting with the AI Studio environment.
declare global {
  /**
   * Interface for the AI Studio helper functions available on the window object.
   */
  interface AIStudio {
    /**
     * Opens a dialog for the user to select a paid API key.
     */
    openSelectKey: () => Promise<void>;
    /**
     * Checks if the user has selected a paid API key.
     */
    hasSelectedApiKey: () => Promise<boolean>;
  }

  interface Window {
    /**
     * Provides access to AI Studio specific functions, like API key selection.
     * This property is optional to prevent type conflicts in different environments.
     */
    aistudio?: AIStudio;
  }
}
