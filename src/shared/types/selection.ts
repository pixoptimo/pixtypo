export interface TextSelectionInfo {
  hasSelection: boolean;
  isValidText: boolean;
  nodeId?: string;
  characters: string;
  fontFamily: string;
  fontStyle: string;
  fontSize: number;
  lettermark: string; // e.g. "Ag" or first 2 chars
  isMixedFont?: boolean;
  error?: string;
}

export const DEFAULT_MOCK_SELECTION: TextSelectionInfo = {
  hasSelection: true,
  isValidText: true,
  characters: "Hello World",
  fontFamily: "Inter",
  fontStyle: "Regular",
  fontSize: 64,
  lettermark: "Ag",
  isMixedFont: false,
};
