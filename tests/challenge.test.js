const test=require("node:test");
const assert=require("node:assert/strict");
const challenges=require("../challenge-data.js");
const core=require("../challenge-core.js");

test("challenge library has four tasks in each progressive tier",()=>{
 for(const level of core.LEVELS){
  assert.equal(challenges.filter(x=>x.level===level).length,4,level+" should contain four challenges");
 }
 assert.equal(new Set(challenges.map(x=>x.id)).size,challenges.length,"challenge ids must be unique");
});

test("every reference solution passes all positive and negative cases",()=>{
 for(const c of challenges){
  const regex=new RegExp(c.solution,c.flags);
  for(const sample of c.positive){
   regex.lastIndex=0;
   assert.equal(regex.test(sample),true,c.id+" should match: "+JSON.stringify(sample));
  }
  for(const sample of c.negative){
   regex.lastIndex=0;
   assert.equal(regex.test(sample),false,c.id+" should reject: "+JSON.stringify(sample));
  }
 }
});

test("only Beginner starts unlocked",()=>{
 const solved=new Set();
 assert.deepEqual(core.getUnlockedLevels(challenges,solved),["Beginner"]);
});

test("Intermediate unlocks only after every Beginner challenge is solved",()=>{
 const solved=new Set(challenges.filter(x=>x.level==="Beginner").slice(0,3).map(x=>x.id));
 assert.equal(core.isLevelUnlocked(challenges,solved,"Intermediate"),false);
 solved.add(challenges.find(x=>x.level==="Beginner"&&!solved.has(x.id)).id);
 assert.equal(core.isLevelUnlocked(challenges,solved,"Intermediate"),true);
 assert.equal(core.isLevelUnlocked(challenges,solved,"Advanced"),false);
});

test("Advanced unlocks after every Intermediate challenge is solved",()=>{
 const solved=new Set(challenges.filter(x=>x.level!=="Advanced").map(x=>x.id));
 assert.equal(core.isLevelUnlocked(challenges,solved,"Advanced"),true);
});

test("level progress reports completed and total counts",()=>{
 const solved=new Set(challenges.filter(x=>x.level==="Beginner").slice(0,2).map(x=>x.id));
 assert.deepEqual(core.getLevelStats(challenges,solved,"Beginner"),{total:4,done:2,complete:false});
});
