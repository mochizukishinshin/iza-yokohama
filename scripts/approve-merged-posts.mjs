import {execFileSync} from "node:child_process";
import {readFile,writeFile,access} from "node:fs/promises";
import path from "node:path";
const root=path.resolve(import.meta.dirname,"..");
const [merge]=process.argv.slice(2);
if(!/^[0-9a-f]{40}$/.test(merge||""))throw Error("Merge commit SHA required");
const changed=execFileSync("git",["diff","--diff-filter=A","--name-only",merge+"^",merge,"--","content/blog/posts"],{cwd:root,encoding:"utf8"}).trim().split("\n").filter(Boolean);
const today=new Intl.DateTimeFormat("sv-SE",{timeZone:"Asia/Tokyo",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date());
const reviewer=process.env.REVIEWED_BY;
if(!reviewer)throw Error("Missing reviewer");
const categories=new Set(JSON.parse(await readFile(path.join(root,"content/blog/categories.json"),"utf8")).map(c=>c.name));
let approved=0;
for(const p of changed){
 if(!/^content\/blog\/posts\/[a-z0-9-]+\.json$/.test(p))throw Error("Unexpected file "+p);
 const file=path.join(root,p),post=JSON.parse(await readFile(file,"utf8"));
 if(post.status!=="draft")throw Error("Approval PR contains non-draft article "+p);
 if(!post.slug||p!==("content/blog/posts/"+post.slug+".json"))throw Error("Article slug mismatch "+p);
 if(!categories.has(post.category))throw Error("Unknown category "+p);
 for(const key of ["title","description","introduction","image","imageAlt","imageFilename"]){
   if(!post[key]||typeof post[key]!=="string")throw Error("Missing "+key+" in "+p);
 }
 for(const k of ["theme","background","dailyPoints","actions","cautions","summary"]){
  if(typeof post.sections?.[k]!=="string"||post.sections[k].length<20)throw Error("Missing section "+k+" in "+p);
 }
 if(!Array.isArray(post.sources)||post.sources.length===0||post.sources.some(s=>!s.title||!/^https:\/\//.test(s.url)||!/^\d{4}-\d{2}-\d{2}$/.test(s.checkedAt||"")))throw Error("Reviewed sources with checkedAt required "+p);
 if(!post.image.startsWith("/iza-yokohama/assets/")||path.posix.basename(post.image)!==post.imageFilename)throw Error("Invalid image "+p);
 await access(path.join(root,post.image.slice("/iza-yokohama/".length)));
 if(["必ず治る","絶対に改善する","薬は必要ない","病院へ行く必要はない"].some(x=>JSON.stringify(post).includes(x)))throw Error("Prohibited claim "+p);
 if(!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\+09:00$/.test(post.scheduledAt||"")||!Number.isFinite(Date.parse(post.scheduledAt)))throw Error("Invalid scheduledAt "+p);
 post.status="approved";post.reviewedBy=reviewer;post.reviewedAt=today;
 await writeFile(file,JSON.stringify(post,null,2)+"\n");
 console.log("Approved for scheduled publishing: "+post.slug+" at "+post.scheduledAt);
 approved++;
}
if(approved===0)throw Error("No newly added article to approve");
