# Money Tracker

A simple, mobile-friendly money tracker built with Java, Spring Boot, Spring Data JPA and MySQL.
Track credit and debit entries and always see your available balance.

## Features
- Single mobile page: available balance, add amount (+ / −) with an optional note, and a call-history style transaction list
- Transaction filter: All, Credit, Debit (All by default)
- Available balance is always calculated from the database (credit − debit)
- A debit cannot be more than the available balance
- Delete a wrong entry (blocked if it would make the balance negative)

## Tech Stack
Java 17, Spring Boot 3, Spring Data JPA / Hibernate, MySQL, Maven, HTML, CSS, JavaScript

## Web application (WAR)
The project is packaged as a WAR, so it runs in two ways:
- **Embedded server:** `mvn spring-boot:run` then open http://localhost:8080
- **External Tomcat 10.1+:** `mvn clean package`, copy `target/money-tracker.war` to Tomcat `webapps/`, then open http://localhost:8080/money-tracker/ (in Eclipse: Run As > Run on Server)

## Run locally
1. Install Java 17 and MySQL
2. Set your MySQL password in `src/main/resources/application.properties`
3. Run `mvn spring-boot:run` (or run `MoneyTrackerApplication` from your IDE)
4. Open http://localhost:8080

To open it on your phone, connect the phone to the same Wi-Fi and open `http://<your-computer-ip>:8080`.

## API
| Method | Endpoint | Description |
|---|---|---|
| GET | /api/summary | incoming, outgoing, balance |
| GET | /api/entries?type=IN or OUT | list entries (all if no type) |
| POST | /api/entries | add `{ "type": "IN", "amount": 30000, "note": "Sales" }` |
| DELETE | /api/entries/{id} | delete an entry |

## Android app
An offline Android version (Capacitor, data stored on the phone) is in a separate project.

## Screenshots
Add your screenshots here.
"# Money-Tracker-WebApplication" 
"# Money-Tracker-WebApplication" 
