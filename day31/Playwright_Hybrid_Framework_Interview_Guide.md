# Playwright Hybrid Automation Framework

## Framework Architecture, Implementation Walkthrough and Interview Preparation

**Technology stack:** Playwright, TypeScript, Cucumber, Playwright Test,
Excel test data, Faker, GitHub Actions\
**Application used in the project:** Leaftaps CRM / SFA

------------------------------------------------------------------------

## 1. Executive overview

The uploaded project is a hybrid automation framework that supports two
test-execution approaches:

1.  **Cucumber BDD** --- feature files written in Gherkin are connected
    to TypeScript step definitions.
2.  **Playwright Test** --- native Playwright spec files use the
    Playwright Test runner and its fixture mechanism.

Both approaches reuse common framework components, including page
objects, PageManager, business flows, test-data utilities, configuration
and assertions. The key architectural idea is that there are two
execution layers but a shared automation implementation.

### Interview-ready explanation

> I have developed a hybrid automation framework using Playwright with
> TypeScript. It supports both Cucumber BDD execution and native
> Playwright Test execution. Both approaches reuse the same page
> objects, PageManager, business flows and test-data utilities. This
> avoids duplicating the core automation logic and gives us flexibility
> to use business-readable BDD scenarios as well as code-driven tests.

## 2. Framework architecture

The framework can be understood in four layers:

  -----------------------------------------------------------------------
  Layer                   Main components         Responsibility
  ----------------------- ----------------------- -----------------------
  Execution layer         Cucumber feature files  Defines and runs test
                          and step definitions;   scenarios
                          Playwright spec files   
                          and fixtures            

  Shared framework layer  PageManager, page       Implements reusable UI
                          classes, BasePage,      and business operations
                          business flows          

  Supporting utilities    Configuration, Excel    Supplies common
                          test data, Faker,       services to tests
                          logger, assertions      

  Application and         Leaftaps CRM/SFA,       System under test,
  delivery                reports, GitHub Actions evidence and CI
                                                  execution
  -----------------------------------------------------------------------

### Interview-ready explanation

> We separated test execution from the reusable automation
> implementation. Cucumber and Playwright Test are the two execution
> options. They both use the same shared page and business layers, which
> improves consistency and reduces duplicated code.

## 3. Project structure and folder responsibilities

The following is a conceptual view of the important project structure.
Generated files, dependencies and report outputs are not part of the
core framework design.

``` text
PlaywrightFrameworkWithCucumber/
├── .github/
│   └── workflows/
│       └── playwright.yml
├── .vscode/
├── docs/
├── env/
│   ├── .env.qa
│   └── .env.staging
├── scripts/
│   ├── clean-reports.ts
│   ├── create-test-data.ts
│   ├── generate-report.ts
│   └── run-tests.ts
├── src/
│   ├── config.ts
│   ├── flows/
│   │   └── crmFlows.ts
│   ├── pages/
│   │   ├── BasePage.ts
│   │   ├── PageManager.ts
│   │   ├── LoginPage.ts
│   │   ├── HeaderComponent.ts
│   │   ├── CreateLeadPage.ts
│   │   ├── ViewLeadPage.ts
│   │   ├── EditLeadPage.ts
│   │   └── FindLeadsPage.ts
│   └── utils/
│       ├── expect.ts
│       ├── logger.ts
│       └── testData.ts
├── test-data/
│   └── LeaftapsTestData.xlsx
├── tests/
│   ├── cucumber/
│   │   ├── features/
│   │   ├── steps/
│   │   └── support/
│   └── playwright/
│       ├── fixtures.ts
│       └── specs/
├── cucumber.js
├── playwright.config.ts
├── package.json
├── package-lock.json
├── tsconfig.json
└── .gitignore
```

### 3.1 `src` --- core framework implementation

The `src` folder contains reusable framework code. It is not intended to
hold individual test scenarios.

### 3.2 `src/pages` --- Page Object Model

The project maintains separate page/component classes:

  -----------------------------------------------------------------------
  File                                Responsibility
  ----------------------------------- -----------------------------------
  `BasePage.ts`                       Common reusable browser actions and
                                      assertion helpers

  `LoginPage.ts`                      Login page locators and
                                      login-related methods

  `HeaderComponent.ts`                Application header and navigation
                                      actions

  `CreateLeadPage.ts`                 Lead creation actions and
                                      validations

  `ViewLeadPage.ts`                   Viewing and validating lead details

  `EditLeadPage.ts`                   Editing lead details

  `FindLeadsPage.ts`                  Searching for leads

  `PageManager.ts`                    Creates and exposes page objects
                                      centrally
  -----------------------------------------------------------------------

### What is Page Object Model?

Page Object Model is a design pattern in which page-specific locators
and actions are maintained in separate classes. Test files or step
definitions call those methods instead of repeatedly writing locators
and browser actions.

**Interview answer:**

> We use Page Object Model to separate page-level implementation from
> test logic. Each page has a dedicated class containing its locators
> and related actions. For example, LoginPage contains login-related
> locators and methods, while CreateLeadPage contains lead creation
> functionality. If a locator changes, we can update the relevant page
> class rather than changing every test that uses it.

### 3.3 `BasePage.ts` --- common browser actions

The page classes inherit common functionality from BasePage. The
uploaded implementation includes reusable operations such as click,
fill, double-click, hover, check, uncheck, select, upload, drag and
drop, alert handling, new-tab handling, text retrieval and
visibility/text assertions.

Illustrative example:

``` typescript
export abstract class BasePage {
    constructor(protected readonly page: Page) {}

    // Common page actions are implemented here.
}
```

**Why use BasePage?**

-   Avoids repeating common browser actions in every page class.
-   Provides consistent implementation of common interactions.
-   Makes maintenance easier when shared behaviour needs to change.

**Interview answer:**

> We created BasePage as a common parent for our page classes. It
> contains reusable browser actions that are required across multiple
> pages. Individual page classes inherit these methods, which reduces
> duplication and keeps page-specific code focused on that page's
> functionality.

**Follow-up: Why is it abstract?**

> It is intended to act as a common base for concrete page classes
> rather than as a page that we instantiate directly. The page classes
> inherit its shared functionality.

### 3.4 `PageManager.ts` --- centralized page-object access

PageManager creates the page objects using the same Playwright `Page`
and exposes them as properties.

Illustrative example:

``` typescript
export class PageManager {
    readonly loginPage: LoginPage;
    readonly header: HeaderComponent;
    readonly createLeadPage: CreateLeadPage;
    readonly viewLeadPage: ViewLeadPage;
    readonly editLeadPage: EditLeadPage;
    readonly findLeadsPage: FindLeadsPage;

    constructor(page: Page) {
        this.loginPage = new LoginPage(page);
        this.header = new HeaderComponent(page);
        this.createLeadPage = new CreateLeadPage(page);
        this.viewLeadPage = new ViewLeadPage(page);
        this.editLeadPage = new EditLeadPage(page);
        this.findLeadsPage = new FindLeadsPage(page);
    }
}
```

**Why use PageManager?**

Without a manager, each test or step could repeatedly instantiate
individual page classes. PageManager centralizes their creation and
provides one access point.

**Interview answer:**

> We implemented PageManager to centralize the creation and management
> of page objects. Once we create a PageManager with the current
> Playwright page, we can access the required page through properties
> such as `pages.loginPage` or `pages.createLeadPage`. It improves
> organization and avoids repeated object creation code across tests.

PageManager is a framework-level page-object management class; it is not
a built-in Playwright feature.

### 3.5 `src/flows/crmFlows.ts` --- reusable business flows

The project contains reusable workflows such as `loginToCrm()` and
`createLead()`. A flow can combine several page-level operations into
one business operation.

**Interview answer:**

> We maintain business flows separately from page classes. A page class
> represents actions on a particular page, whereas a flow combines
> actions across one or more pages to complete a business operation. For
> example, the login flow opens the application, enters credentials,
> validates login and navigates to CRM. The same flow can be reused by
> Cucumber steps and Playwright tests.

### 3.6 `src/utils` --- common utilities

  -----------------------------------------------------------------------
  File                                Responsibility
  ----------------------------------- -----------------------------------
  `expect.ts`                         Centralized Playwright assertion
                                      configuration

  `logger.ts`                         Logging at different levels and
                                      writing execution logs

  `testData.ts`                       Excel reading, test-data lookup,
                                      random-data replacement and secret
                                      masking
  -----------------------------------------------------------------------

The custom `expect` utility centralizes assertion timeout configuration.
The logger supports levels such as debug, info, warning and error. The
test-data utility reads workbook data and provides helper functions for
test execution.

## 4. Test execution layer

The `tests` folder contains two separate execution approaches.

### 4.1 Cucumber BDD

The Cucumber implementation is organized into three main areas:

-   `features` --- Gherkin scenarios.
-   `steps` --- TypeScript step definitions.
-   `support` --- hooks and custom World implementation.

#### Feature files

Feature files describe application behaviour using Gherkin keywords such
as Given, When, Then, And and But.

Illustrative example:

``` gherkin
Scenario: Create a lead and find it
  Given the user is logged in to CRM as "sales"
  And test data "TC_LEAD_001" is loaded from sheet "Leads"
  When the user creates a lead from the test data
  Then the lead can be found by its ID
```

**Interview answer:**

> Feature files describe test scenarios in a business-readable format.
> They express the expected behaviour without exposing the low-level
> Playwright implementation.

#### Step definitions

Step definitions connect Gherkin statements to TypeScript code. The
project has common, login and lead step-definition files.

Illustrative example:

``` typescript
When(
  'the user creates a lead from the test data',
  async function (this: CustomWorld) {
    this.leadId = await createLead(
      this.pages,
      this.testData
    );
  }
);
```

**Interview answer:**

> Step definitions act as the bridge between feature files and
> automation code. Cucumber matches a Gherkin step with its
> corresponding TypeScript definition, and that definition calls the
> required page method or reusable business flow.

### 4.2 Native Playwright Test

The project also has Playwright spec files under
`tests/playwright/specs`, along with a custom fixtures file.

Illustrative example:

``` typescript
test('Create a lead and find it',
  async ({ pages, header, findLeadPage }) => {
    const leadId = await createLead(
      pages,
      getTestData('Leads', 'TC_LEAD_001')
    );

    await header.openFindLeads();
    await findLeadPage.searchById(leadId);
    await findLeadPage.expectSingleResult(leadId);
  }
);
```

Use the actual fixture and page-property names from the relevant project
file when copying code into a presentation or interview demonstration.

**Interview answer:**

> Along with BDD execution, our framework supports native Playwright
> Test execution. We use spec files and custom fixtures to inject
> reusable page objects. Both execution approaches use the same shared
> page classes, flows and test-data utilities.

## 5. Cucumber hooks --- browser and scenario lifecycle

File: `tests/cucumber/support/hooks.ts`

The project implements these hooks:

  -----------------------------------------------------------------------
  Hook                                Responsibility in this framework
  ----------------------------------- -----------------------------------
  `BeforeAll`                         Creates output folders and launches
                                      the selected browser

  `Before`                            Creates a new browser context and
                                      page for each scenario, configures
                                      timeouts and starts tracing when
                                      enabled

  `AfterStep`                         Attaches a screenshot after each
                                      step when screenshot mode is
                                      enabled

  `After`                             Handles failure screenshot, trace
                                      and video evidence, then closes the
                                      context

  `AfterAll`                          Closes the browser
  -----------------------------------------------------------------------

### Execution sequence

``` text
BeforeAll
  └── Create output folders and launch browser

Before — for each scenario
  ├── Create browser context
  ├── Configure timeouts
  ├── Start tracing when enabled
  ├── Create page
  └── Create PageManager

Execute scenario steps
  └── AfterStep — screenshot when enabled

After — for each scenario
  ├── Capture failure screenshot when configured
  ├── Save or stop trace according to evidence settings
  ├── Close context
  └── Attach or remove video according to settings

AfterAll
  └── Close browser
```

**Interview answer:**

> We use Cucumber hooks to manage browser lifecycle and scenario setup
> and cleanup. BeforeAll launches the browser once for the Cucumber run.
> Before creates a fresh browser context and page for each scenario.
> AfterStep can capture screenshots, while After handles failure
> evidence and closes the context. AfterAll closes the browser.

### Browser, BrowserContext and Page

  -----------------------------------------------------------------------
  Object                              Simple explanation
  ----------------------------------- -----------------------------------
  Browser                             The launched browser
                                      process/instance

  BrowserContext                      An isolated browser session with
                                      its own cookies and storage

  Page                                A tab or page inside a browser
                                      context
  -----------------------------------------------------------------------

The Cucumber hooks reuse the launched browser but create a fresh context
and page for each scenario. This helps isolate scenario sessions.

## 6. Custom World --- scenario-level state

File: `tests/cucumber/support/world.ts`

The project defines `CustomWorld`, which extends Cucumber's `World`. It
stores scenario-level references and values such as:

-   Browser
-   BrowserContext
-   Page
-   PageManager
-   Excel test-data row
-   Lead ID generated during the scenario

Example:

``` typescript
export class CustomWorld extends World {
    browser!: Browser;
    context!: BrowserContext;
    page!: Page;
    pages!: PageManager;

    testData: TestDataRow = {};
    leadId = '';
}
```

### Why is Custom World required?

Consider a scenario that creates a lead in one step and searches for it
in another. The generated lead ID must be available to subsequent steps.
The step can store it in `this.leadId`, and later steps can read the
same property.

**Interview answer:**

> We implemented Custom World to maintain scenario-level context in
> Cucumber. It stores the page objects, test data and values generated
> during a scenario, such as a lead ID. Cucumber creates a new World
> instance for each scenario, so this data is scoped to that scenario
> and can be shared across its steps.

**Remember:** Hooks manage lifecycle; World maintains scenario context.

## 7. Playwright fixtures --- dependency management

File: `tests/playwright/fixtures.ts`

The project extends Playwright's base test object using
`base.extend<MyFixtures>()`. It defines a `userRole` option and a
`pages` fixture. The pages fixture creates PageManager and optionally
performs login when a role is supplied.

Illustrative example:

``` typescript
export const test = base.extend<MyFixtures>({
  userRole: ['', { option: true }],

  pages: async ({ page, userRole }, use) => {
    const pages = new PageManager(page);

    if (userRole) {
      await test.step(
        `Login as "${userRole}"`,
        () => loginToCrm(pages, userRole)
      );
    }

    await use(pages);
  }
});
```

### What does `await use(pages)` mean?

The fixture calls `use()` to provide the prepared PageManager to the
test. Playwright controls the fixture lifecycle and resumes fixture
teardown after the test has finished.

### Function vs fixture

  -----------------------------------------------------------------------
  Normal function                     Playwright fixture
  ----------------------------------- -----------------------------------
  Called explicitly by code           Requested through the test's
                                      fixture parameters

  Reuse depends on how the function   Managed by Playwright Test
  is called                           

  No automatic fixture setup/teardown Supports setup, provision and
  lifecycle                           teardown

  Returns values using normal         Provides dependencies through
  function semantics                  `use()`
  -----------------------------------------------------------------------

**Interview answer:**

> A normal function is invoked explicitly. A Playwright fixture is
> managed by the Playwright Test runner and provides dependencies to
> tests. In our framework, the pages fixture creates PageManager,
> optionally performs login and provides it to the test using
> `await use(pages)`.

The `pages` fixture shown in the uploaded code uses the default test
scope; it is not explicitly configured as worker-scoped.

## 8. Data-driven testing --- Excel and Faker

Workbook: `test-data/LeaftapsTestData.xlsx`

The workbook is organized into sheets for:

  Sheet            Purpose
  ---------------- --------------------------------------
  ReadMe           Workbook guidance
  Users            User roles and credentials
  Login            Login scenarios and expected results
  Leads            Lead management data
  LeadValidation   Negative validation scenarios

The test-data utility uses the XLSX library to read worksheet rows and
retrieve data by sheet and test-case ID.

Illustrative usage:

``` typescript
const data = getTestData('Leads', 'TC_LEAD_001');
```

The Playwright fixtures/specs also expose helpers such as `testCases()`
and `useTestData()` to create tests from runnable rows and attach masked
data to reports.

The utility includes capabilities such as:

-   Reading Excel worksheets.
-   Retrieving rows by test-case ID.
-   Skipping rows configured not to execute.
-   Replacing random-data tokens.
-   Generating dynamic values using Faker.
-   Masking sensitive values before attaching test data to reports.

**What is data-driven testing?**

> Data-driven testing means executing the same test logic with different
> input data and expected results. We maintain test data separately in
> Excel, and our utility retrieves the required row using the test-case
> ID. This allows us to add or modify data without rewriting the core
> test logic.

## 9. Configuration and environment management

Important files:

-   `src/config.ts`
-   `env/.env.qa`
-   `env/.env.staging`
-   `playwright.config.ts`
-   `cucumber.js`

The project centralizes configuration such as application URL, browser
selection, headless mode, slow motion, viewport, timeouts, evidence
settings and test-data paths.

The environment-specific dotenv files allow the framework to load
settings for different environments.

### Why centralize configuration?

> We maintain configuration separately from test implementation. This
> allows the same automation code to run against different environments
> by changing environment values rather than modifying test files. We
> also centralize browser settings, timeouts and evidence options.

### `cucumber.js` vs `playwright.config.ts`

  -----------------------------------------------------------------------
  File                                Responsibility
  ----------------------------------- -----------------------------------
  `cucumber.js`                       Cucumber feature paths, step
                                      definitions, support files, tags,
                                      retries and parallel execution
                                      settings

  `playwright.config.ts`              Playwright Test test directory,
                                      projects, workers, retries,
                                      reporters and browser options

  `src/config.ts`                     Shared application and framework
                                      configuration
  -----------------------------------------------------------------------

These are separate runner configurations. Do not describe them as one
shared runner configuration.

## 10. Reporting, screenshots, video and tracing

The framework has reporting and evidence mechanisms for both execution
approaches.

### Cucumber

The Cucumber execution/reporting scripts generate JSON and HTML
reporting outputs. The project uses `multiple-cucumber-html-reporter`
for the HTML dashboard. Hooks can attach screenshots, trace references
and video evidence.

### Playwright Test

The Playwright configuration supports reporters such as list, HTML,
JUnit and JSON, along with browser evidence settings.

### Logging

The logger utility supports levels such as debug, info, warning and
error and writes execution information to the configured log output.

**Interview answer:**

> We use reporting and logging to make execution results and failures
> easier to investigate. The framework generates reports for the
> relevant runner and captures evidence such as screenshots, traces and
> videos according to configuration. Our logger provides execution
> messages at different levels and writes them to a log file.

## 11. CI/CD --- GitHub Actions

Workflow file: `.github/workflows/playwright.yml`

The workflow integrates automation execution with GitHub Actions. The
project workflow supports configured triggers, manual execution inputs,
dependency installation, browser setup, test execution and report
artifact upload.

**Interview answer:**

> We integrated the framework with GitHub Actions to run automation as
> part of our CI workflow. The workflow installs dependencies and the
> required browsers, executes the selected automation suite and uploads
> reports as artifacts so the team can review the results.

When describing triggers, branches, inputs and commands in an interview,
refer to the actual workflow YAML rather than assuming every possible
trigger is configured.

## 12. End-to-end Cucumber execution flow

``` text
npm test
   |
   v
scripts/run-tests.ts
   |
   v
cucumber.js
   |
   v
Feature file
   |
   v
Cucumber hooks
   |
   ├── BeforeAll: launch browser
   └── Before: create context, page and PageManager
   |
   v
Custom World
   |
   v
Step definitions
   |
   v
Reusable business flow
   |
   v
PageManager
   |
   v
Page Object class
   |
   v
BasePage reusable methods
   |
   v
Playwright browser interaction
   |
   v
Leaftaps application
   |
   v
Assertions and validations
   |
   v
After / AfterAll hooks
   |
   v
Evidence and reports
```

### How to explain the execution flow

1.  The npm script starts the Cucumber execution script.
2.  Cucumber reads its configuration and loads feature, step and support
    files.
3.  The hooks launch the browser and prepare a new context and page for
    each scenario.
4.  Custom World stores the scenario's page references and test data.
5.  Cucumber matches each Gherkin step with a TypeScript step
    definition.
6.  The step definition calls a reusable flow or page method.
7.  PageManager provides access to the relevant page object.
8.  The page object uses its own locators and inherited BasePage
    methods.
9.  Playwright performs the browser interaction and assertions validate
    the result.
10. Hooks handle cleanup and evidence, and the reporting scripts
    generate the report.

## 13. How both runners reuse the same framework

  Cucumber BDD        Shared implementation   Playwright Test
  ------------------- ----------------------- -----------------------------
  Feature files       Page objects            Spec files
  Step definitions    PageManager             Custom fixtures
  Hooks and World     Business flows          Playwright runner lifecycle
  Gherkin scenarios   Test-data utilities     Data-driven specs

### Interview answer

> We do not maintain two completely separate automation implementations.
> We maintain two execution layers, but both reuse the same page
> objects, PageManager, business flows and test-data utilities. This
> means a shared locator or business-flow update can benefit both
> execution approaches.

## 14. Common interview questions and suggested answers

### Q1. What is a hybrid automation framework?

> A hybrid framework combines multiple automation approaches or design
> patterns. In our project, we support BDD-based execution using
> Cucumber and code-driven execution using Playwright Test, while
> sharing the common automation implementation.

### Q2. Why did you choose Playwright?

> Playwright provides reliable browser automation, auto-waiting,
> browser-context isolation, cross-browser capabilities, tracing and
> debugging support. It also integrates well with TypeScript and the
> Playwright Test runner.

### Q3. Why TypeScript?

> TypeScript adds static typing to JavaScript. It helps identify
> type-related issues during development, improves code navigation and
> makes larger automation projects easier to maintain.

### Q4. What is the difference between BasePage and PageManager?

> BasePage provides common browser actions inherited by page classes.
> PageManager creates and organizes page objects and provides
> centralized access to them.

### Q5. Why do you have a flows folder?

> Page classes provide page-level operations. Business flows combine
> multiple page-level operations to complete a workflow. Keeping flows
> separate allows the same business operation to be reused by both
> Cucumber and Playwright Test.

### Q6. What is the difference between Hooks and World?

> Hooks manage the lifecycle of a scenario, including browser setup and
> cleanup. World stores scenario-specific context and values that need
> to be shared across steps.

### Q7. What is the difference between a fixture and a normal function?

> A normal function is called explicitly. A fixture is managed by
> Playwright Test and provides dependencies to tests through its fixture
> mechanism, including setup and teardown handling.

### Q8. How do you manage test data?

> We use an Excel workbook with separate sheets for different
> functionalities. The test-data utility retrieves rows by test-case ID,
> and we use Faker for dynamic data generation. Sensitive values are
> masked before report attachment.

### Q9. How do you handle failures?

> We use Playwright assertions with centralized timeout configuration.
> Cucumber hooks capture configured failure evidence such as
> screenshots, traces and videos. Reports and logs help us investigate
> the failure.

### Q10. How do you support multiple environments?

> We load environment-specific values through dotenv files and
> centralize them in the configuration module. The same test
> implementation can then run against the selected environment.

### Q11. How do you execute only smoke tests?

Use the smoke-test scripts defined in `package.json`. The uploaded
project includes separate Cucumber and Playwright smoke execution
scripts. Verify their exact script names in `package.json` before
quoting them.

### Q12. How do you execute tests in parallel?

> Cucumber and Playwright Test have separate parallel execution
> configurations. Cucumber uses its worker configuration, while
> Playwright Test uses its own worker settings. Test data and
> application accounts must be designed to avoid collisions when tests
> run concurrently.

### Q13. How is CI/CD implemented?

> GitHub Actions runs the configured automation workflow, installs
> dependencies and browsers, executes the selected suite and uploads
> reports as artifacts.

## 15. Technical observations to be prepared for

These points are important because interview answers should match the
actual implementation.

1.  **Browser configuration:** Cucumber hooks explicitly select
    Chromium, Firefox, WebKit, Chrome or Edge based on the configured
    browser value. The current Playwright configuration has its own
    project/browser setup. Do not assume both runners dynamically select
    browsers in exactly the same way.
2.  **Separate lifecycle management:** Cucumber hooks manage the
    Cucumber browser lifecycle. Playwright Test manages its own fixtures
    and browser lifecycle. They are independent mechanisms.
3.  **Parallel execution:** The runners have separate worker settings.
    Parallel execution requires careful test-data and account isolation.
4.  **Generated reports:** Reports and evidence are execution outputs,
    not core source-code modules.
5.  **Dependencies:** `node_modules` should generally not be committed
    to Git. Keep the lockfile and restore dependencies using `npm ci`.
6.  **Test data:** Understand the purpose of each workbook sheet and how
    the code retrieves a row. Be ready to explain how the framework
    avoids data collisions during parallel runs.

## 16. Two-minute framework explanation for an interview

> I have developed a hybrid automation framework using Playwright with
> TypeScript.
>
> The framework supports two execution approaches: Cucumber BDD and
> native Playwright Test. We follow the Page Object Model to separate
> application locators and actions from test implementation.
>
> We maintain individual page classes for functionalities such as login,
> lead creation, editing and searching. We have a BasePage class for
> common browser actions and a PageManager to centralize page-object
> creation and access.
>
> We also maintain a separate flows folder for reusable business
> workflows, such as login and lead creation. These flows can be reused
> by both Cucumber step definitions and Playwright spec files.
>
> For Cucumber, we use feature files, step definitions, hooks and a
> custom World class. Hooks manage browser lifecycle, while World
> maintains scenario-level data. For Playwright Test, we use custom
> fixtures to inject reusable page objects and dependencies.
>
> We have integrated Excel-based data-driven testing using the XLSX
> library and use Faker for dynamic data generation. Configuration is
> centralized to support environment-specific execution, browser
> settings and timeouts.
>
> Finally, we have reporting, logging, screenshots, video and tracing
> support, and we integrate the framework with GitHub Actions for CI
> execution.
>
> The main advantage is that we can support both BDD and code-driven
> test execution while reusing the same core automation components.

## 17. Interview preparation checklist

Use this checklist to practise the framework in a logical order:

-   [ ] Framework architecture and why it is hybrid
-   [ ] Page Object Model and BasePage
-   [ ] PageManager and object creation
-   [ ] Business flows and reusable workflows
-   [ ] Cucumber feature files and step definitions
-   [ ] Hooks and execution lifecycle
-   [ ] Custom World and scenario-level data
-   [ ] Playwright fixtures and `base.extend()`
-   [ ] Excel-based data-driven testing
-   [ ] Faker and dynamic test data
-   [ ] Configuration and environment management
-   [ ] Assertions, logging and reporting
-   [ ] Screenshots, video and trace
-   [ ] Parallel execution and test isolation
-   [ ] GitHub Actions and CI/CD

## 18. How to answer architecture questions confidently

For every important file or component, prepare four points:

1.  **What is it?** Define the component in simple terms.
2.  **Why did we implement it?** Explain the problem it solves.
3.  **How does it work in this project?** Refer to the actual code and
    execution flow.
4.  **What is the benefit?** Explain maintainability, reusability,
    isolation or readability.

**Final advice:** Do not memorize the framework explanation word for
word. Be able to trace one real scenario---from the feature/spec file,
through the step definition or fixture, business flow, PageManager and
page object, to the browser action and final assertion. That
demonstrates genuine framework understanding.
