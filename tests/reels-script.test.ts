import assert from 'node:assert/strict';
import { parseInput } from '../src/lib/reels-script/input';
const answers={shop:'이지브로우',goal:'상담 예약',target:'40대 직장인',problem:'아침 화장이 오래 걸려요',solution:'매일 준비를 간편하게',questions:'통증은? 유지기간은? 비용은?',cta:'상담 링크 클릭'};
assert.equal(parseInput({answers,action:'hooks'}).answers.goal,answers.goal);
assert.equal(parseInput({answers,action:'script',hook:'아침 준비, 왜 길까요?'}).hook,'아침 준비, 왜 길까요?');
for(const value of [null,{}, {answers:{...answers,target:''},action:'hooks'},{answers:{...answers,goal:'x'.repeat(1201)},action:'hooks'},{answers,action:'arbitrary'},{answers,action:'script',hook:''}])assert.throws(()=>parseInput(value));
console.log('PASS: required customer facts, input size, action and hook selection validation');
