const assert=require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports={name:"pastry-box-count",run:async(page,downloadFile)=>{assert.equal(await page.locator('#result').textContent(),'3 boxes');await page.locator('#count').fill('12');assert.equal(await page.locator('#spaces').textContent(),'0 spare spaces');await page.locator('#cap').fill('0');assert.equal(await page.locator('#summary').textContent(),'INVALID');}};
