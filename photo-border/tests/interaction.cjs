const assert=require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports={name:"photo-border",run:async(page,downloadFile)=>{await page.locator('#width').fill('20');await page.locator('#radius').fill('30');assert.equal(await page.locator('#border').evaluate(e=>e.style.borderWidth),'20px');assert.equal(await page.locator('#border').evaluate(e=>e.style.borderRadius),'30px');}};
