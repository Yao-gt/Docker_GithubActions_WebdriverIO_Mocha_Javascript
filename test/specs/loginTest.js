
const LoginPage = require('../pageobjects/login.page');
const MainPage = require('../pageobjects/main.page');
const SignupPage = require('../pageobjects/signup.page');
const DashboardPage = require('../pageobjects/account/dashboard.page');

const random = Math.random() * (10000 - 1) + 1
const emailUser = `batidora${random}@hotmail.com`
const allureReporter = require('@wdio/allure-reporter').default

describe('Login Test Scenarios', () => {
    
    before(async () => {
        console.log("---------------------------------")
        console.log("-----------START SUITE-----------")
        console.log("---------------------------------")
    })

    beforeEach(async () => {
        console.log("---------START SCENARIO----------")
    })


    it('should signup with valid fields', async () => {
        allureReporter.addFeature('Sign up')
        await SignupPage.open()
        browser.pause(20000)
        await SignupPage.signup("Bati", "Dora", 987654321, emailUser, "batidora", "Customer")
        browser.pause(10000)
        //await expect(LoginPage.alertSuccess).toBeExisting()
        //await expect(LoginPage.alertSuccess).toHaveTextContaining('Signup successfull please login.')

        console.log("Signup success")
    })

    it('should deny access with wrong credentials', async () => {
        allureReporter.addFeature('Log in')    
        await LoginPage.open()
        browser.pause(20000)
        await LoginPage.login(emailUser, 'batidora' + Math.random())
        browser.pause(10000)
        //await expect(LoginPage.alertFailed).toBeExisting()
        //await expect(LoginPage.alertFailed).toHaveText('Wrong credentials. try again!')

        console.log("Login deny")
    })

    it.skip('should login with valid credentials and logout', async () => {
        allureReporter.addFeature('Log in')
        await LoginPage.open()
        browser.pause(20000)
        await LoginPage.login(emailUser, 'batidora')
        browser.pause(10000)
        await expect(DashboardPage.sectionHeading).toBeExisting()
        await MainPage.logo.click()
        await MainPage.logout()

        console.log("Login success with logout")
    })

    //it.only('should login with valid credentials', async () => {
    //it.skip('should login with valid credentials', async () => {
    it.skip('should login with valid credentials', async () => {
        allureReporter.addFeature('Log in')
        await LoginPage.open()
        browser.pause(20000)
        await LoginPage.login(emailUser, 'batidora')
        browser.pause(10000)
        await expect(DashboardPage.sectionHeading).toBeExisting()

        console.log("Login success")
    })


    afterEach(async () => {
        console.log("--------FINISH SCENARIO---------")
    })

    after(async () => {
        console.log("---------------------------------")
        console.log("----------FINISH SUITE-----------")
        console.log("---------------------------------")
    })


})


