export interface Post {
  id: string; // entity key on Arkiv
  author: `0x${string}`; // entity owner
  title: string;
  content: string;
  createdAt: number; // createdAtBlock
  expiresAt: number; // expiresAtBlock
}

export interface Reply {
  id: string; // entity key on Arkiv
  postId: string; // the Post entity key this replies to (replyTo attribute)
  author: `0x${string}`; // entity owner
  content: string;
  createdAt: number; // createdAtBlock
  expiresAt: number; // expiresAtBlock
}
