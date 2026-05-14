export interface UserProfile {
  uid: string;
  username: string;
  displayName: string;
  password?: string;
  bio?: string;
  profileImage?: string;
  bannerImage?: string;
  followersCount: number;
  followingCount: number;
  hypeScore: number;
  badges: string[];
  mood?: string;
  status: 'online' | 'offline' | 'away';
  createdAt: string;
}

export interface Post {
  id: string;
  authorId: string;
  author?: UserProfile;
  content: string;
  images: string[];
  likesCount: number;
  commentsCount: number;
  repostsCount: number;
  hashtags: string[];
  type: 'post' | 'repost';
  createdAt: any;
}

export interface Comment {
  id: string;
  postId: string;
  authorId: string;
  author?: UserProfile;
  content: string;
  createdAt: any;
}

export interface Chat {
  id: string;
  participants: string[];
  participantProfiles?: UserProfile[];
  lastMessage?: Message;
  updatedAt: any;
}

export interface Message {
  id: string;
  chatId?: string;
  roomId?: string;
  senderId: string;
  sender?: UserProfile;
  content: string;
  image?: string;
  read: boolean;
  createdAt: any;
}

export interface Room {
  id: string;
  name: string;
  type: 'study' | 'gaming' | 'music' | 'tech' | 'general';
  description: string;
  icon: string;
  memberCount: number;
  ownerId: string;
  createdAt: any;
}

export interface Notification {
  id: string;
  userId: string;
  type: 'like' | 'follow' | 'comment' | 'mention' | 'message';
  fromUserId: string;
  fromUser?: UserProfile;
  targetId: string;
  read: boolean;
  createdAt: any;
}
