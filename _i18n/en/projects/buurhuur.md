## Useful things, closer to home

How often do you need a drill, a tent or a projector? Chances are someone nearby has one sitting in a cupboard.

BuurHuur is a Dutch-language prototype that lets neighbours rent things from one another. You can list your own items and manage requests in the same place.

## More than a catalogue

- **Find an item.** Browse cards or a compact list, search by title, filter by category, and compare daily prices.
- **Manage what you offer.** Create and edit listings, upload images, and pause or reactivate items whenever you like.
- **Keep requests organised.** Request dates, include a message, and follow incoming and outgoing requests. Owners can accept or decline; renters can cancel pending requests.
- **Sign in without a password.** Click the single-use link in your email to sign in.

Owners and renters arrange payment and collection themselves. This version handles requests and leaves availability checks to the owner.

## A connected Java application

The application combines Vaadin's server-side UI with Spring Boot, Spring Security, and PostgreSQL. Shared services connect the catalogue, ownership checks, and request states, while Liquibase manages the database schema.

The layout, categories and status labels work the same way on desktop and mobile. We created the sample requests in the app using fictional accounts and original illustrations.
