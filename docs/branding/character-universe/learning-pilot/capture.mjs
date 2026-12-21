// Compare the built Brand Kit 2.0 pilot and two learning builds entirely offline.
import { createRequire } from "node:module";
import { existsSync } from "node:fs";
import { resolve, sep } from "node:path";
import assert from "node:assert/strict";
import sharp from "sharp";
const {chromium} = createRequire(import.meta.url)(process.env.PLAYWRIGHT_PATH || "playwright");
const here=import.meta.dirname;
const repo=resolve(here,"../../..");
const site=resolve(process.argv[2] || resolve(repo,"../ny-eng-wt-brand-v2/dist"));
const learn=resolve(repo,"apps/learn/dist");
const examples=[
  ["board","/en/course/drive-the-decision/board-meeting-burn-rate/",".bk2-scn-hero"],
  ["library","/en/courses/",".bk2-feature"],
  ["course","/en/course/drive-the-decision/",".bk2-intro"],
  ["message","/sample?shipment",".listening-focus"],
  ["team","/lesson",".team-grid"],
  ["call","/drill?set=conversation",".cinema.dana"],
  ["home","/",".cinema.landing"],
  ["simulate","/simulate",".cinema.intro"],
  ["sales","/sample",".cinema.ben"],
];
const art={
  "/review/board.webp":resolve(repo,"src/assets/images/brand-v2/scenarios/board-meeting.webp"),
  "/review/dana.webp":resolve(repo,"apps/learn/src/features/studio/portraits/dana.webp")
};
// Run only in the comparison browser. Leave the other worktree and public pages intact.
async function preview(node) {
  async function image(id) {
    const img=new Image();
    img.src="/review/"+id+".webp";
    img.alt="";
    await img.decode();
    return img;
  }
  const figure=node.querySelector(".bk2-stage .bk2-photo");
  if(figure) {
    const scene=await image("board");
    scene.alt="Dana raises her hand to ask a question as Marco turns to listen.";
    figure.classList.remove("bk2-photo--toned");
    figure.replaceChildren(scene);
    const card=node.querySelector(".bk2-stage__card");
    if(innerWidth<1000 && node.classList.contains("bk2-scn-hero")) {
      scene.style.objectPosition="center 8%";
      card.style.marginTop="-2rem";
    } else if(innerWidth>=1000) {
      const stage=figure.parentElement;
      const minimum=card.offsetHeight-figure.offsetWidth*.35;
      stage.style.paddingBottom=Math.max(minimum,parseFloat(getComputedStyle(stage).paddingBottom))+"px";
    }
  }
  const portrait=await image("dana");
  portrait.style.cssText="width:100%;height:100%;object-fit:cover;object-position:50% 17%";
  node.querySelector(".bk2-persona__avatar").replaceChildren(portrait);
}
async function playback(page) {
  const button=page.getByRole("button",{name:/Play message from Dana/});
  await button.focus();
  await page.keyboard.press("Enter");
  await page.waitForFunction(()=>document.querySelector(".voice-message audio")?.currentTime>0.05);
  await page.getByRole("button",{name:"Stop audio"}).click();
  await page.locator(".answer-tile").first().click();
  await page.locator(".lesson-check").click();
  await page.getByRole("button",{name:"Try again"}).click();
  await page.getByRole("button",{name:"Show answer"}).click();
  await page.getByRole("button",{name:"Finish challenge"}).waitFor();
}
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH});
try {
 for(const [name,url,selector] of examples) {
  const web=url.startsWith("/en/");
  // The optional earlier concept needs the original Brand Kit 2.0 build.
  if(web && !process.argv[2]) continue;
  const page=await browser.newPage({reducedMotion:"reduce",serviceWorkers:"block"});
  page.setDefaultTimeout(6000);
  let root;
  await page.route("**/*",route=>{
    const {origin,pathname}=new URL(route.request().url());
    if(origin!=="https://review.invalid" || route.request().method()!=="GET") return route.abort();
    const doc=pathname===url.split("?")[0];
    const path=doc?(web?pathname+"index.html":"/index.html"):pathname;
    const file=resolve(root,"."+decodeURIComponent(path));
    if(Object.hasOwn(art,path)) return route.fulfill({path:art[path]});
    return file.startsWith(root+sep)&&existsSync(file)?route.fulfill({path:file}):route.abort();
  });
  for(const [size,width,height] of [["desktop",1440,900],["phone",390,844],["small",320,700],["tablet",768,1024],["compact",1024,768]]) {
    await page.setViewportSize({width,height});
    let original;
    for(const variant of ["existing","illustrated"]) {
      const pilot=variant==="illustrated";
      root=web?site:pilot?resolve(learn,"character-pilot"):learn;
      await page.goto("https://review.invalid"+url);
      const section=page.locator(selector).first();
      await section.waitFor();
      await page.evaluate(()=>document.fonts.ready);
      if(web&&pilot) {
        await page.addStyleTag({content:".bk2-stage *,.bk2-stage { transition:none!important }"});
        await section.evaluate(preview);
      }
      const copy=await section.innerText();
      assert(copy.includes(web?"runway":name==="home"?"English":name==="sales"?"Ben":"Dana"),copy);
      if(!pilot) original=copy;
      else assert.equal(copy,original);
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),name+" overflow "+width);
      if(name==="message") {
        const avatar=page.locator(".speaker-crop");
        const bg=await avatar.evaluate(el=>getComputedStyle(el).backgroundSize);
        assert.equal(bg==="cover",pilot);
        await page.waitForFunction(()=>document.querySelector(".voice-message audio")?.readyState>=1);
      }
      if(name==="team") {
        await section.evaluate(node=>Promise.all([...node.querySelectorAll("img")].map(i=>i.decode())));
        assert(await section.evaluate((node,expected)=>[...node.querySelectorAll("img")].every(img=>(img.naturalWidth===376 && img.naturalHeight===1016)===expected),pilot));
        if(pilot && size==="phone"){
          for(const b of await section.getByRole("button").all()){
            await b.focus();
            await page.keyboard.press("Enter");
            await page.waitForFunction(()=>[...document.querySelectorAll("audio")].some(a=>a.currentTime>0 && !a.paused));
            await b.click();
          }
          await page.evaluate(()=>{document.activeElement.blur();scrollTo(0,0)});
        }
      }
      if(pilot&&web) {
        const card=await section.locator(".bk2-persona__avatar img").boundingBox();
        assert.equal(card.width,44);
        if(name!=="library"){
          const photo=await section.locator(".bk2-stage .bk2-photo").boundingBox();
          const overlay=await section.locator(".bk2-stage__card").boundingBox();
          assert(overlay.y-photo.y>photo.width*.29,"Quote overlaps faces at "+width);
        }
      }
      if(["desktop","phone"].includes(size)&&!["home","simulate","sales"].includes(name)){
        const bytes=name==="library"?await section.screenshot({animations:"disabled"}):
          await page.screenshot({fullPage:true,animations:"disabled",clip:{x:0,y:0,width,height:Math.ceil(await section.evaluate(el=>el.getBoundingClientRect().bottom+scrollY))}});
        await sharp(bytes).webp({quality:92}).toFile(resolve(here,"screens",[name,size,variant].join("-")+".webp"));
      }
      if(name==="message"&&pilot) await playback(page);
    }
    console.log(name,width,"OK");
  }
  await page.close();
 }
}finally{await browser.close()}
