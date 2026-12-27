// Entry for the make.fun bounty "Boost make.fun's newest posts on X".
// The entry itself is the pair of public quote posts on X linked below.

export const bountyUrl =
  "https://make.fun/bounty/boost-x-daily-20261226-2000";

export const quotedPosts = [
  "https://x.com/makefunai/status/2005182727273754792",
  "https://x.com/makefunai/status/2005182725838475730",
] as const;

export const quotePosts = [
  "https://x.com/lnzhngjin294381/status/2137210142391443760",
  "https://x.com/lnzhngjin294381/status/2137210346616332411",
] as const;

console.log("make.fun bounty:", bountyUrl);
console.log("Quoted @makefunai posts:", quotedPosts);
console.log("My quote posts:", quotePosts);
