import { Page,Locator,expect } from "@playwright/test";




type SignupData = {
  firstName: string;
  lastName: string;
  username: string;
  email: string;
  password: string;
  confirmPassword?: string;
};
export class signInPage{
    readonly page:Page;
    readonly firstName:Locator;
    readonly lastName:Locator;
    readonly username:Locator;
    readonly email:Locator;
    readonly password:Locator;
    readonly confirmPassword:Locator;
    readonly termCheckBox:Locator;
    readonly callCheckBox:Locator;
    readonly submitBtn:Locator;
    readonly userError:Locator;
    readonly consentError:Locator;


    constructor(page:Page){
        this.page=page;
        this.firstName=page.getByTestId('text-input-First Name');
        this.lastName=page.getByTestId('text-input-Last Name');
        this.username=page.getByTestId('text-input-Username');
        this.email=page.getByTestId('email-input-Email');
        this.password=page.getByTestId('password-input-Password');
        this.confirmPassword=page.getByTestId('password-input-Password Confirmation');
        this.termCheckBox=page.getByTestId('consentedToTerms');
        this.callCheckBox=page.getByTestId('consentedToCallMessage');
        this.submitBtn=page.getByRole('button',{name:'Create Account'});
        this.userError=page.getByText('Username is already taken');
        this.consentError=page.getByText('Please provide your consent to continue');
    }


    async navigate(){
        await this.page.goto('https://app.playonereal.com/agent-signup',{waitUntil:'domcontentloaded'});
    }

    async fillForm(data:SignupData){
       await this.firstName.fill(data.firstName);
       await this.lastName.fill(data.lastName);
       await this.username.fill(data.username);
       await this.email.fill(data.email);
       await this.password.fill(data.password);
       await this.confirmPassword.fill(data.confirmPassword ?? data.password);
    }

    async termCheckBoxChecked(){
        await this.termCheckBox.check();
        await expect(this.termCheckBox).toBeChecked();

        await this.callCheckBox.check();
        await expect(this.callCheckBox).toBeChecked();
    }

    async clickOnSubmitBtn(){
        await this.submitBtn.click();
    }

    //Assertions

    async successAssert(){
        await this.page.waitForURL(/agent-onboarding/,{timeout:15000});
        await expect(this.page).toHaveURL(/agent-onboarding/);
    }

    async duplicateUserError(){
        await expect(this.userError).toBeVisible();
    }

    async checkBoxError(){
        await expect(this.consentError).toHaveCount(2);
    }


}