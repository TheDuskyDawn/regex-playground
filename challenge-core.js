(function(root){
"use strict";
const LEVELS=["Beginner","Intermediate","Advanced"];
function getLevelStats(challenges,solved,level){
 const items=challenges.filter(item=>item.level===level);
 const done=items.filter(item=>solved.has(item.id)).length;
 return {total:items.length,done,complete:items.length>0&&done===items.length};
}
function isLevelUnlocked(challenges,solved,level){
 const index=LEVELS.indexOf(level);
 if(index<0)return false;
 if(index===0)return true;
 return getLevelStats(challenges,solved,LEVELS[index-1]).complete;
}
function getUnlockedLevels(challenges,solved){
 return LEVELS.filter(level=>isLevelUnlocked(challenges,solved,level));
}
const api={LEVELS,getLevelStats,isLevelUnlocked,getUnlockedLevels};
root.RegexChallengeCore=api;
if(typeof module!=="undefined"&&module.exports)module.exports=api;
})(typeof window!=="undefined"?window:globalThis);
