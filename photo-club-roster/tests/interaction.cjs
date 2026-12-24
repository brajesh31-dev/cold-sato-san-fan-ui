const assert=require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports={name:"photo-club-roster",run:async(page,downloadFile)=>{await page.locator('#assign').click();await page.locator('#member').selectOption('Sota');await page.locator('#assign').click();assert.equal(await page.locator('#summary').textContent(),'1 ASSIGNED');await page.locator('#role').selectOption('Caption writer');await page.locator('#assign').click();assert.equal(await page.locator('#summary').textContent(),'2 ASSIGNED');}};
