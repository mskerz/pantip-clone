export interface Thread{
    post: PostMetadata;
    actions: ThreadPostAction;
    totalComment?: number;
    comments?: Comment[];
}

export interface ThreadTopic{
  post: PostMetadata;
  actions: ThreadPostAction;
}

export interface PostMetadata{
    title: string;
    tags: string[];
    body: string;
    author: {
      imageUrl: string | undefined;
      profileUrl: string | undefined;
      name: string | undefined;
      timestamp: string | undefined;
    }
    
}

export interface ThreadPostAction{
    likeScore: number;
    emotionScore: number;
    givePointText: string;
}

export interface Reply {
  id: string;
  content: string;
  username: string;
  avatar: string;
  timestamp: string;
  likeScore: number;
}

export interface Comment {
  id: string;
  comment_number_str?: string;
  content: string;
  comment_user: {
    id: string;
    name: string;
    avatar: string;
  };
  timestamp: string;
  likeScore: number;
  replies?: Reply[]; // reply ซ้อนอยู่ใน comment
}

export interface UserTopic {
  threadId: string;
  title: string;
  author?: {
    name: string;
  };
  timestamp: string;
  tags?: string[];
  totalComment?: number;

}


