# Repo_Docker_GithubActions_WebdriverIO_Mocha_Javascript

- WebdriverIO
- Mocha
- Allure
- Docker-compose
- Github Actions
- Slack
- Page Object Model

___

## Getting Started

### Prerrequisito

- Node js
- Docker if you want to implement

### Installing

Init WebdriverIO in a folder:

```bash
npm init wdio .
```

#### Configurations

    - On my local machine
	- Mocha
	- Compiler: No
	- Test spaces located for default
	- Autogerate test files: Yes
    - Use Page Object Model
    - Page Objects located for default
	- Reporter: spec (default), allure
    - No addicional plugins
	- Service: selenium-standalone
    - Base url: https://www.phptravels.net/
    - Use npm install: Yes

___

## Running the tests

To start the test, run:

```bash
npm run wdio
```

Or you can start your test suite by using the run command and pointing to the WebdriverIO config:

```bash
npx wdio run ./wdio.conf.js
```

To run specific test files you can add a --spec parameter:

```bash
npx wdio run ./wdio.conf.js --spec loginTest.js
```

Testfile in `/test/specs/.js`

___

## Allure

To generate allure report, first install allure command line:

```bash
npm install -g allure-commandline --save-dev
```

Then run:

```bash
allure generate --clean
```

To open the allure report in our browser, run:

```bash
allure open
```

___

## Docker Compose

To start up, run:

```bash
docker-compose up
```

To stop and removes containers, run:

```bash
docker-compose down
```

#### Docker compose yaml
[`docker-compose.yaml`](docker-compose.yaml)

___

## Github Actions

#### Github actions yaml
[`deployment.yaml`](.github\workflows\deployment.yaml)

