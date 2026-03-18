
const Page = require('./page')

class LoginPage extends Page {

    get inputUsername() {
        return $('//input[@name="email"]');
    }

    get inputPassword() {
        return $('//input[@name="password"]')
    }

    get btnLogin() {
        return $('//button[@class="btn btn-default btn-lg btn-block effect ladda-button waves-effect"]')
    }

    get alertFailed () { 
        return $('//div[@class="message"]/div[@class="alert alert-danger failed"]')
    }
            
    get alertSuccess () { 
        return $('//div[@class="message"]/div[@class="alert alert-success signup"]')
    }

    get btnSignup() {
        return $('//button[@class="btn btn-outline-primary btn-block form-group effect ladda-sm ladda-button waves-effect"]')
    }

    async login (username, password) {
        await this.inputUsername.setValue(username)
        await this.inputPassword.setValue(password)
        await this.btnLogin.click()
    }

    open() {
        return super.open('login')
    }
}

module.exports = new LoginPage()
