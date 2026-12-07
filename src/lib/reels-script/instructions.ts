import "server-only";
export function getReelsInstructions() { return process.env.REELS_SCRIPT_INSTRUCTIONS || ""; }
