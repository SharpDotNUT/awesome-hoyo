export interface NavItem {
  id: string;
  name: string;
  'name-en'?: string;
  desc: string;
  top?: boolean;
  url?: string;
  os: boolean;
  repo?: string;
  alive: boolean;
}
