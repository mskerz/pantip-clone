import { Reply, Thread, Comment } from "@/interface/pantip";
import { getHTML,getHtmlParserWithCheerio } from ".";
import { CheerioAPI } from "cheerio";
import redis from "../redis";

async function getHTMLThreadTopic(threadId: string) {
  const url = `https://pantip.com/topic/${threadId}`;

  const $ = await getHTML(url);

  return $;
}

async function getThread($: CheerioAPI) {
  const title = $(".display-post-title").text();
  const tags = $(".display-post-tag-wrapper a")
    .map((_, el) => $(el).text().trim())
    .get();
  const body = $(".display-post-story").html() || "";
  const author = await getAuthorThread($);

  return {
    title,
    tags,
    body,
    author,
  };
}
async function getAuthorThread($: CheerioAPI) {


const profileId = $(".display-post-story-footer .display-post-avatar a")
  .attr("href")
  ?.split("/profile/")
  .pop()
  ?.split("#")[0]  // ตัดตรง # ออก
  ?.trim();// output example  https://pantip.com/profile/6748989#topics  = > /6748989
  const imageUrl = $(
    ".display-post-story-footer .display-post-avatar img"
  ).attr("src");
  // /images/unknown-avatar-38x38.png = > https://pantip.com/images/unknown-avatar-38x38.png
  const Avatar = imageUrl === "/images/unknown-avatar-38x38.png" ? "/images/unknown-avatar.png" : imageUrl;
  const name = $(".display-post-avatar-inner .display-post-name.owner")
    .text()
    .trim();
  const timestamp = $(
    ".display-post-story-footer .display-post-timestamp abbr"
  ).attr("data-utime");

  return {
    profileUrl: profileId,
    imageUrl: Avatar,
    name,
    timestamp,
  };
}

async function getThreadPostAction($: CheerioAPI) {
  const likeScore = Number(
    $(".display-post-story-footer .display-post-vote .like-score")
      .first()
      .text()
      .trim()
  );
  const emotionScore = Number(
    $(".display-post-story-footer .display-post-emotion .emotion-score")
      .first()
      .text()
      .trim()
  );
  const givePointText = $(
    ".display-post-story-footer .display-bt-give_point .txt-give-point"
  )
    .first()
    .text()
    .trim();

  return {
    likeScore,
    emotionScore,
    givePointText,
  };
}

export async function getThreadComment($: CheerioAPI): Promise<Comment[]> {
  const comments: Comment[] = [];
  const mainComments = $(
    "#comments-jsrender > .display-post-wrapper.section-comment"
  );

  mainComments.map((_, el) => {
    const commentId = $(el).attr("id") || "";
    const content = $(el).find(".display-post-story").text().trim();
    const commentNumberStr = $(el).find(".display-post-number").text().trim();
    const comment_user_id = $(el).find(".display-post-avatar a").attr("href")?.replace("/profile/", "").trim();
    const username = $(el).find(".display-post-name").first().text().trim();
    const avatar = $(el).find(".display-post-avatar img").attr("src") || "";
    const timestamp =
      $(el).find(".display-post-timestamp abbr").attr("data-utime") || "";
    const likeScore =
      parseInt($(el).find(".display-post-vote .like-score").text().trim()) || 0;
    const replies: Reply[] = [];

    comments.push({
      id: commentId,
      comment_number_str: commentNumberStr,
      content,
      comment_user: {
        id: comment_user_id || "",
        name: username,
        avatar,
      },
      timestamp,
      likeScore,
      replies,
    });
  });
  return comments;
}

export async function fetchPantipThread(threadId: string): Promise<Thread> {
  const $ = await getHTMLThreadTopic(threadId);

  const post = await getThread($);
  const actions = await getThreadPostAction($);
  const comments = await getThreadComment($);

  const totalComment = $("#comments-counts #comment-counter .title")
    .text()
    .trim();
  // totalCommentWrapper = "13 ความคิดเห็น"
  const match = totalComment.match(/\d+/); // ดึงเลขออกมา
  const count = match ? parseInt(match[0], 10) : 0;

  return {
    post,
    actions,
    comments,
    totalComment: count,
  };
}

// server actions

export async function getTitlePage(threadId: string) {
  "use server";
  const titleCacheKey = `title:${threadId}`;
  const titlecache = await redis.getExistValue(titleCacheKey);

  if (titlecache) {
    return titlecache;
  }

  const { post } = await fetchPantipThread(threadId);
  const title = post.title;

  await redis.set({ key: titleCacheKey, value: title, ttl: 60 * 60 * 24 });

  return post.title;
}
