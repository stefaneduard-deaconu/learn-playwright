Feature: User login
  Scenario: Successful login with valid credentials
    Given the user is on the login page
    When the user enters valid and valid email and password
    Then the user should see their email and password in the URL