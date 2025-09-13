## **Design Patterns**

**Design patterns** are systematic solutions to common **coding problems**. They help keep your code structured,
efficient, and scalable over time. Think of them as blueprints for building a house; they guide the process to ensure
the result is sturdy and efficient. By using design patterns, your code becomes more maintainable and easier to update
as your project grows.

### "Types of design pattern":

**Structural Patterns**: Focus on organizing code efficiently, ensuring it is maintainable and scalable. An example is
the Page Object Model.
**Behavioral Patterns**: Define how objects interact and communicate within your application, ensuring smooth operation.
**Creational Patterns**: Deal with the efficient creation and management of objects, such as setting up fixtures in
Playwright.

These patterns help solve common problems in software development by providing structured and efficient solutions.

## Fixtures

* Role of Fixtures: Fixtures in Playwright handle essential setup tasks like launching browser instances or initializing
  test data, ensuring stable and consistent test environments.
* Setup and Teardown: The setup phase prepares the test environment, while the teardown phase resets it, ensuring each
  test starts and ends with controlled conditions.
* Lifecycle Management: Fixtures manage resources like browser instances, ensuring tests run in isolated environments
  without interference.

These concepts help make your tests more stable, reliable, and efficient.

Types of Fixtures: Playwright has built-in fixtures for common tasks and custom fixtures for specialized setups.
Benefits: Fixtures provide consistency, modularity, and isolation, ensuring tests are reusable and independent.
Management: Fixtures handle browser contexts, page objects, and data setup, making tests easier to manage and more
reliable.

TODO Stefan, check more in detail the built-in fixtures and custom fixtures in Playwright documentation.

Page: For interacting with web pages.
Browser: Handles the browser instance.
Context: Manages isolated sessions.
Request: Great for API testing without a browser.
Trace: Captures detailed test traces.
Artifacts: Handles screenshots, videos, and more.

## Page Object Model (POM)

* Definition: POM is a design pattern that creates an abstraction layer for web pages, encapsulating page elements and
  actions in dedicated classes.
* Structure: Each web page is represented by a class containing locators and methods for interacting with
* Benefits: POM improves code maintainability, readability, and reusability by separating page structure from test
  logic.
* Implementation: Create a class for each page, define locators as properties, and implement methods for user actions.
* Example: A LoginPage class with methods for entering credentials and submitting the form.

1. POM should not contain business logic. ONLY UI (html) and interactions logic.
2. no complex things such as multiple trials
3. no overloading POMs: have a single page, to be easy to manage and understand
4. no hardcoded values (URLs, credentials, etc) in POMs. Use config files or environment variables, otherwise params
5. Regularly review and update POMs. Outdated POMs can lead to test failures and maintenance challenges.
6. Don't tie a POM to specific URLs. Consider extendable POMs or easy to
7. Straightforward methods specific to UI interactions
8. locators must be public.

## Introduction to behavior driven development (BDD)

Collaboration and Clarity: BDD promotes collaboration between developers, testers, and business stakeholders by using
simple, everyday language to define how the system should behave, ensuring everyone is on the same page.
Focus on Business Needs: BDD shifts the focus from just functionality to business behavior, asking if the system works
the way the business needs it to, rather than just if it works.
Gherkin Language: Scenarios are written in Gherkin, a structured language using keywords like "given", "when", and "
then" to describe system behavior in plain terms. These scenarios become automated tests, aligning documentation and
testing.
Agile Integration: BDD fits well with agile practices like continuous integration and continuous delivery, ensuring that
every release aligns with business expectations and delivers value faster with more confidence.

```
Feature: User Login
Scenario: Successful login wihth valid credentials
GIVEN the user is on the login page
WHEN the user enters a valid username and password
THEN the user should be redirected to the dashboard
```

## Introduction to Data Driven Development (DDD)

Data-driven testing is a method that enhances flexibility and power in your test automation. Here are the key points:

Flexibility and Efficiency: It allows you to use a single test script with different sets of data, reducing the need for
multiple test scripts.
Separation of Logic and Data: The test logic is separated from the data, making it easier to manage and update.
Comprehensive Coverage: By using varied data inputs, it ensures that edge cases are tested, providing thorough coverage.
Scalability: As your application grows, you can simply update the data files, and the same test logic will handle the
new data.

This approach is particularly useful in scenarios like form validation, user authentication, and e-commerce checkout
processes, ensuring your application can handle a wide range of inputs effectively.

To implement data-driven testing, follow these three steps:

1. Prepare Your Test Data: Define all the inputs for your test in a format like JSON or CSV.
2. Write a Generic Test Script: Create a flexible test script that can handle various inputs, acting like a Swiss Army knife for testing.
3. Execute the Test with Different Datasets: Run the test using different data sets to ensure your application performs well across all scenarios.