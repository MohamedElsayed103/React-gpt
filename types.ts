
export enum AppMode {
  Chat = 'chat',
  Image = 'image',
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
