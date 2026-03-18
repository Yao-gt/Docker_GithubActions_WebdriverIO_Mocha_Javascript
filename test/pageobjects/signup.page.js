
const Page = require('./page')

class SignupPage extends Page {

    get inputFirstName() {
        return $('//input[@name="first_name"]');
    }

    get inputLastName() {
        return $('//input[@name="last_name"]')
    }

    get inputPhone() {
        return $('//input[@name="phone"]');
    }

    get inputEmail() {
        return $('//input[@name="email"]');
    }

    get inputPassword() {
        return $('//input[@name="password"]')
    }    

    get dropdownAccountType() {
        return $('//span[@class="select2-selection select2-selection--single"]')
    }

    get btnLogin() {
        return $('//a[@class="btn btn-block btn-outline-primary effect ladda-sm ladda-button waves-effect"]')
    }

    get btnSignup() {
        return $('//button[@class="btn btn-default btn-lg btn-block effect ladda-button waves-effect"]')
    }

    get btnCookieStop() {
        return $('//button[@id="cookie_stop"]')
    }

    async signup (firstname, lastname, phone, email, password, accounttype) {
        await this.inputFirstName.setValue(firstname)
        await this.inputLastName.setValue(lastname)
        await this.inputPhone.setValue(phone)
        await this.inputEmail.setValue(email)
        await this.inputPassword.setValue(password)
        await this.dropdownAccountType.click()
        const optionDropdownAccountType = (type) => { 
            return  `//ul[@class="select2-results__options"]/li[contains(.,"${type}")]`
        }
        await $(optionDropdownAccountType(accounttype)).click()
        browser.pause(3000)
        //let elem = await this.btnCookieStop
        //let isExisting = await elem.isExisting()
        //console.log(isExisting)
        //if (isExisting) 
        await this.btnCookieStop.click()
        await this.btnSignup.click()
    }

    open() {
        return super.open('signup')
    }
}

module.exports = new SignupPage()