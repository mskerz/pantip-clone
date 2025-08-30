import { Profile } from "@/interface/profile";
import { getHTML } from ".";
import redis from "../redis";
import { UserTopic } from "@/interface/pantip";
import { PuppeteerLifeCycleEvent } from "puppeteer";

async function getHTMLProfile(uid: string, waitFor?: PuppeteerLifeCycleEvent) {
  const url = `https://pantip.com/profile/${uid}#topics`;

  const $ = await getHTML(url, waitFor);

  return $;
}

export async function getProfile(uid: string): Promise<Profile> {
  const $ = await getHTMLProfile(uid,"domcontentloaded");

  const avatar = $(".b-block-content img.big-avatar").attr("src") || "";
  const name = $(".b-block-title h3").text().replace(/\s+/g, " ").trim();

  const followers = parseInt(
    $(".pt-profile-follow-section .pt-profile-follow-text-section")
      .eq(0)
      .find("span")
      .eq(1)
      .text()
      .trim() || "0",
    10
  );

  const following = parseInt(
    $(".pt-profile-follow-section .pt-profile-follow-text-section")
      .eq(1)
      .find("span")
      .eq(1)
      .text()
      .trim() || "0",
    10
  );

  return {
    id: uid,
    name,
    avatar,
    followers,
    following,
  };
}

export async function getTabbarLabelProfile() {
  const $ = await getHTMLProfile("6748989");

  const tabs = $("ul.b-block-tabbar li a[data-name]") // เลือกเฉพาะ <a> ที่มี data-name
    .map((i, el) => {
      return {
        name: $(el).attr("data-name"),
        link: $(el).attr("href"),
      };
    })
    .get(); // แปลง Cheerio object → Array

  return tabs;
}

export async function getUserTopics(uid: string): Promise<UserTopic[]> {
  const $ = await getHTMLProfile(uid,"networkidle2");
  const topics: UserTopic[] = [];

  $("#show_lists_topic .post-item").each((_, el) => {
    const titleEl = $(el).find(".post-item-title a");
    const url = titleEl.attr("href") || "";
    const topicIdMatch = url.match(/\/topic\/(\d+)/);
    const topicId = topicIdMatch ? topicIdMatch[1] : "";

    const title = titleEl.text().trim();
    const author = $(el).find(".by-name").text().trim();
    const timestamp = $(el).find(".timestamp abbr").attr("data-utime") || "";
    const commentsText = $(el).find(".post-item-status-i").text().trim();
    const totalComment = parseInt(commentsText) || 0;

    const tags: string[] = [];
    $(el)
      .find(".post-item-footer .tag-title em")
      .each((_, tagEl) => {
        tags.push($(tagEl).text().trim());
      });

    topics.push({
      threadId: topicId,
      title,
      author: {
        name: author,
      },
      timestamp,
      totalComment,
      tags,
    });
  });


  console.log(topics);

  return topics;
}

// server action

export async function getNameUser(uid: string) {
  "use server";
  const nameCacheKey = `name:${uid}`;
  const nameCache = await redis.get(nameCacheKey);

  if (nameCache) {
    return nameCache;
  }

  const { name } = await getProfile(uid);

  await redis.set ({ key: nameCacheKey, value: name, ttl: 60 * 60 * 24 * 7 }); // cache 7 days

  return name;
}
