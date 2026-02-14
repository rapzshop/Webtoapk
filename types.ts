
export interface AppConfig {
  name: string;
  shortName: string;
  description: string;
  themeColor: string;
  backgroundColor: string;
  display: 'standalone' | 'fullscreen' | 'minimal-ui';
  orientation: 'any' | 'portrait' | 'landscape';
  url: string;
  htmlContent: string;
  inputType: 'url' | 'html';
  iconUrl?: string;
}

export interface AISuggestion {
  name: string;
  description: string;
  themeColor: string;
  iconConcept: string;
}
