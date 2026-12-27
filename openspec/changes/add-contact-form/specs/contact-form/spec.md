## ADDED Requirements

### Requirement: Visitors can send a message
The website SHALL offer a contact form in English and Dutch on the homepage and the cybersecurity service pages, asking for name, email address, and message, with optional company and phone number.

#### Scenario: Dutch submission succeeds
- **WHEN** a visitor on a `/nl/` page submits valid details
- **THEN** Code Solutions receives an email that replies to the visitor
- **AND** the page shows a Dutch confirmation and clears the form

#### Scenario: English submission fails
- **WHEN** delivery fails on an English page
- **THEN** the page shows an English error with the email address
- **AND** the entered details remain in the form

#### Scenario: Keyboard and mobile use
- **WHEN** a visitor uses only a keyboard or a 390px-wide screen
- **THEN** every field and the submit button is reachable, labelled, and usable without horizontal scrolling

### Requirement: Campaign origin is visible
The form SHALL include the UTM source, campaign, and content of the current URL in the email.

#### Scenario: Visit from an advert
- **WHEN** a visitor submits the form on a URL with UTM parameters
- **THEN** the email shows their values as the source

### Requirement: Abuse is limited
The Worker MUST only accept submissions from the website's origin, MUST limit repeated submissions, and MUST only send to the configured address.

#### Scenario: Hidden field is filled in
- **WHEN** a submission contains a value for the hidden field
- **THEN** the Worker sends no email

### Requirement: Data processing is explained
The website SHALL link to a privacy policy from the form and the footer in both languages, and links MUST keep the deployment prefix.

#### Scenario: Prefixed deployment
- **WHEN** the site is built with a nonempty base URL
- **THEN** the privacy links in both languages include that prefix

### Requirement: The form requires a configured endpoint
The website MUST NOT render the form while no endpoint is configured.

#### Scenario: Endpoint is empty
- **WHEN** `contact-form-endpoint` is empty
- **THEN** the contact section shows only the existing email links
