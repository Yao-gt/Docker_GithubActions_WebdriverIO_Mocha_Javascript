
const Page = require('../page')

class DashboardPage extends Page {

    get sectionHeading() {
        return $('//h2[@class="sec__title font-size-30 text-white"]')
    }

    open() {
        return super.open('account/dashboard')
    }
}

module.exports = new DashboardPage()
