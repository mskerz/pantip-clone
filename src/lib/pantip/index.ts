import puppeteer, { PuppeteerLifeCycleEvent } from "puppeteer";
import { load } from "cheerio";

  export async function getBrowser() {
  // Launch the browser and open a new blank page
  const browser = await puppeteer.launch({
    timeout: 60000,
    headless: true,
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  });
  const page = await browser.newPage();

  return { browser, page };
}

export async function getHTML(url: string, waitFor?: PuppeteerLifeCycleEvent ) {

  const { browser, page } = await getBrowser();

  await page.goto(url, { waitUntil:  waitFor, timeout: 60000 });
  await page.setRequestInterception(true);
  page.on("request", (request) => {
    const resourceType = request.resourceType();
    const blockedResources = ["image", "stylesheet", "font", "media"];
    if (blockedResources.includes(resourceType)) {
      request.abort();
    } else {
      request.continue();
    }
  });
  const html = await page.content();

  const $ = load(html);
  await browser.close();

  return $;
}



export async function getHtmlParserWithCheerio(url:string ){
    const response = await fetch(url,{
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/58.0.3029.110 Safari/537.3"
      }
    });
    const html = await response.text();
    return load(html);
}
