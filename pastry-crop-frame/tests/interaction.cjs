const assert=require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports={name:"pastry-crop-frame",run:async(page,downloadFile)=>{await page.locator('#ratio').selectOption('3/4');await page.locator('#zoom').fill('150');await page.locator('#x').fill('20');assert.equal(await page.locator('#photo').evaluate(e=>e.style.transform),'scale(1.5)');assert.equal(JSON.parse(await downloadFile('Export crop','pastry-crop.json')).x,20);}};
