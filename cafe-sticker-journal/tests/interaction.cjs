const assert=require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports={name:"cafe-sticker-journal",run:async(page,downloadFile)=>{await page.locator('#save').click();await page.locator('#search').fill('window');assert.equal(await page.locator('#summary').textContent(),'0/1 NOTES');assert.equal(JSON.parse(await downloadFile('Export journal','cafe-sticker-journal.json'))[0].caption,'A quiet cafe.');}};
