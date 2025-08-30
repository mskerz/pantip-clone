export interface ThreadFilter {
    name: string;
    link: ThreadFilterKey;
}


export type ThreadFilterKey =  "#topics" | "#comments" | "#bookmarks" | "#following" | "#follower"