/**
 * Object status types that map to UI5 Tag design values.
 */
export type ObjectStatusType =
  'positive' | 'negative' | 'critical' | 'information' | 'none';

export interface StatusInfo {
  label?: string;
  status?: ObjectStatusType;
  glyph?: string;
  items: StatusItem[];
}

export interface StatusItem {
  header: string;
  content: string;
  status: ObjectStatusType;
  glyph: string;
}
