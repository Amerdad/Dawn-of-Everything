export enum NodeType {
  CONCEPT = 'CONCEPT',
  SITE = 'SITE',
  THEME = 'THEME',
  PERSON = 'PERSON'
}

export interface GraphNode {
  id: string;
  label: string;
  type: NodeType;
  description: string; // Short static description
  val: number; // Radius/Importance
}

export interface GraphLink {
  source: string;
  target: string;
  relation: string;
}

export interface GraphData {
  nodes: GraphNode[];
  links: GraphLink[];
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: number;
  isError?: boolean;
}

export enum AppView {
  GRAPH = 'GRAPH',
  TIMELINE = 'TIMELINE',
  FREEDOMS = 'FREEDOMS'
}