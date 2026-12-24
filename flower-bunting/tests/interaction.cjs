const assert=require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports={name:"flower-bunting",run:async(page,downloadFile)=>{await page.locator('#count').fill('8');await page.locator('#motif').selectOption('Triangle');assert.equal(await page.locator('#bunting polygon').count(),8);assert.equal(await page.locator('#summary').textContent(),'8 TRIANGLE FLAGS');}};
