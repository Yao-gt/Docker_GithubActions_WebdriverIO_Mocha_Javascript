
const Page = require('./page')

class MainPage extends Page {
    
    get logo() {
        return $('//div[@class="logo"]/a[@class=" waves-effect"]')
    }

    get accountDropdown() {
        return $('//button[contains(.,"Account")]')
    }
    
    async logout() {
        await this.accountDropdown.click()
        const accountDropdownItem = (item) => { 
            return  `//ul[@class="dropdown-menu show"]/li/a[contains(.,"${item}")]`
        }
        await $(accountDropdownItem("Logout")).click()
        //await accountDropdownItem("Logout").click() 
    }

}

module.exports = new MainPage()
