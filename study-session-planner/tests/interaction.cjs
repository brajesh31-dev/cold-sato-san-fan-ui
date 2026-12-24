const assert=require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports={name:"study-session-planner",run:async(page,downloadFile)=>{await page.locator('#add').click();assert.equal(await page.locator('#summary').textContent(),'20/60 MINUTES');await page.locator('#budget').fill('15');assert.equal(await page.locator('#summary').textContent(),'20/15 MINUTES · OVER');}};
