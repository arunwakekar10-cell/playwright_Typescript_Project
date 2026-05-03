import {test} from '@playwright/test'
import { signInPage } from '../pages/signInPage'

test.describe('Signup test cases',()=>{

let signinpage:signInPage;

test.beforeEach(async ({page})=>{
     signinpage=new signInPage(page);
     await signinpage.navigate();

});

// positive flow
test('user should successfully signup with valid details',async()=>{

  await signinpage.fillForm({
    firstName:'Simon',
    lastName: 'D',
    username:'user'+Math.floor(Math.random()*1000),
    email:`user${Date.now()}@gmail.com`, 
    password:'Pass@1234567'
  });

    await signinpage.termCheckBoxChecked();
    await signinpage.clickOnSubmitBtn();
    await signinpage.successAssert();

});

// duplicate user
test('validate the usr is not duplicate account',async()=>{
await signinpage.fillForm({
    firstName:'Simon',
    lastName: 'D',
    username:'user123',
    email:`simon.d@gmail.com`, 
    password:'Pass@1234567'
  });

    await signinpage.duplicateUserError();
    await signinpage.termCheckBoxChecked();
    await signinpage.clickOnSubmitBtn();
});



test('validate the uesr is not checked checkbox ',async()=>{

    await signinpage.fillForm({
    firstName:'Simon',
    lastName: 'D',
    username:'user'+Math.floor(Math.random()*1000),
    email:`user${Date.now()}@gmail.com`, 
    password:'Pass@1234567'
  });

    
    await signinpage.clickOnSubmitBtn();
    await signinpage.checkBoxError();
});
})