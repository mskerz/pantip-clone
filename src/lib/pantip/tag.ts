import { PuppeteerLifeCycleEvent } from "puppeteer";
import { getHTML } from ".";
import { TagInfo } from "@/interface/tag";

async function getHTMLTag(tag: string, waitFor?: PuppeteerLifeCycleEvent) {
  const url = `https://pantip.com/tag/${tag}`;

  const $ = await getHTML(url, waitFor);

  return $;
}

export async function getTag(tag: string): Promise<TagInfo > {
  const $ = await getHTMLTag(tag);
  const container = $('.pt-block.pt-block-purple-3 .pt-tagging');

  if (!container.length) return {
    total_thread: 0,
    followers: 0
  };
   const stats = container.find('.row .col-sm-auto.col-9.text-nowrap span');
  const threadsText = stats.eq(0).text().replace(/\D/g, ''); // เอาเฉพาะตัวเลข
  const followersText = stats.eq(1).text().replace(/\D/g, '');

  return {
    total_thread: parseInt(threadsText, 10) || 0,
    followers: parseInt(followersText, 10) || 0,
  };
}
