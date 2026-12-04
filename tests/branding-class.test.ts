import assert from 'node:assert/strict';
import { isSetupBrandingOrder, SETUP_BRANDING_PRODUCT_IDS } from '../src/lib/branding-class/policy';
assert.deepEqual([...SETUP_BRANDING_PRODUCT_IDS], ['silhang-making']);
assert.equal(isSetupBrandingOrder({product_id:'silhang-making',status:'paid'}),true);
for (const status of ['pending','cancelled','refunded','failed','']) {
 assert.equal(isSetupBrandingOrder({product_id:'silhang-making',status}),false,'unpaid/refunded setup order must be denied');
}
for (const product_id of ['reels-class','consulting-1on1','eazy-boost','higgsfield-class','']) {
 assert.equal(isSetupBrandingOrder({product_id,status:'paid'}),false,'unrelated paid products must not grant access');
}
console.log('Branding course entitlement checks passed.');
