async page => {
  await page.route('**/credit/packages', route => route.fulfill({json:{data:[{id:'test-small',name:'Starter Pack',credits:50,price:99,isActive:true},{id:'test-medium',name:'Practice Pack',credits:150,price:249,isActive:true},{id:'test-large',name:'Exam Ready',credits:500,price:699,isActive:true}]}}));
  await page.setViewportSize({width:1440,height:900});
  await page.getByRole('button',{name:'Top-up Credits',exact:true}).click();
  await page.getByRole('button',{name:/Starter Pack/}).waitFor();
  await page.screenshot({path:'.tmp/credit-topup-functional-20261113/desktop.png'});
  await page.getByRole('button',{name:/Starter Pack/}).hover();
  await page.screenshot({path:'.tmp/credit-topup-functional-20261113/desktop-hover.png'});
  await page.setViewportSize({width:768,height:900});
  await page.screenshot({path:'.tmp/credit-topup-functional-20261113/tablet.png'});
  await page.setViewportSize({width:375,height:812});
  await page.screenshot({path:'.tmp/credit-topup-functional-20261113/mobile.png'});
  await page.getByRole('button',{name:'Close credit top-up'}).focus();
  await page.keyboard.press('Shift+Tab');
  console.log('Focus after Shift+Tab:', await page.evaluate(()=>document.activeElement?.outerHTML));
  await page.getByRole('button',{name:/Starter Pack/}).click();
  await page.screenshot({path:'.tmp/credit-topup-functional-20261113/mobile-checkout.png'});
  await page.setViewportSize({width:320,height:568});
  await page.screenshot({path:'.tmp/credit-topup-functional-20261113/narrow-checkout.png'});
}
