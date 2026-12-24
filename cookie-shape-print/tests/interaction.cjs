const assert=require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports={name:"cookie-shape-print",run:async(page,downloadFile)=>{await page.locator('#shape').selectOption('Star');await page.locator('#count').fill('5');assert.equal(await page.locator('#cookies polygon').count(),5);assert.equal(await page.locator('#summary').textContent(),'5 STAR STICKERS');}};
