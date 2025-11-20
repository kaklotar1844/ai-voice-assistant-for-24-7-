export enum AgentType {
  FRONT_DESK = 'FRONT_DESK',
  DISPATCH = 'DISPATCH',
}

export interface AgentConfig {
  type: AgentType;
  name: string;
  role: string;
  voiceName: string;
  systemInstruction: string;
  color: string; // Tailwind color class prefix (e.g., 'blue', 'red')
  avatar: string;
}

export interface AudioState {
  isPlaying: boolean;
  isListening: boolean;
  volume: number; // 0 to 1, for visualization
}