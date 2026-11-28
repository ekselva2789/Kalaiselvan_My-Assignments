//Red Bus and Flipkart in Edge and Webkit Browser Instances

/// <reference types="node" />
import  {test, chromium, webkit} from "playwright/test"
test('RedBus Launch', async () => {

const Browser1 = await chromium.launch({headless:false,channel:"msedge"})
//let context1 = await Browser1.newContext()
const edgePage = await Browser1.newPage()

  //Navigate to RedBus in Edge and Flipkart in WebKit simultaneously
    await edgePage.goto('https://redbus.in')
    console.log('Edge Page Title is:', await edgePage.title()); //Verify navigation by lgging the page titles
    console.log('The Edge URL is: '+ edgePage.url())
    await edgePage.waitForTimeout(2000)
})
test('Flipkart Launch', async () => {
const Browser2 = await webkit.launch({headless: false})
//let context2 = await Browser2.newContext()
const webkitPage = await Browser2.newPage()
    await webkitPage.goto('https://flipkart.com')
    console.log('WebKit Page Title is:', await webkitPage.title());
    console.log('The Webkit URL is: '+ webkitPage.url())
    await webkitPage.waitForTimeout(2000)
  })