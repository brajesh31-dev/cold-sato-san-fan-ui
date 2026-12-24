const assert=require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports={name:"polaroid-caption",run:async(page,downloadFile)=>{await page.locator('#caption').fill('Sweet afternoon');assert.equal(await page.locator('#caption-out').textContent(),'Sweet afternoon');await page.locator('#align').selectOption('right');assert.equal(await page.locator('#print').evaluate(e=>e.style.textAlign),'right');}};
