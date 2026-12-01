---
title: Sample Final Exam
type: activity
draft: 0
featured_quicklink: 1
featured_quicklink_order: 2
start_date: 2026-11-23
date: 2026-11-23
---

> Allow about two hours. The exam is closed book, and you may use one page of notes, front and back.
>
> Explain your reasoning and show how you would apply it. Try the questions before opening the answer key.

<!-- .extra-list-spacing -->

1. **Search a project’s codebase for the text `TODO`. Assume your terminal is open at the root of the project.**

   <!-- .list-spaced -->

   - Write a shell command that searches file contents in the project root and its subdirectories for `TODO`.
   - Explain what the command searches, where a teammate should run the command, and why sharing the command makes the search easier to repeat.

   Review these concepts in [Command line and editor, Lab 1](/assignments/lab01).

2. **In Project 1, you’re assigned an issue to add an optional `room_number` property to the `Course` model. Each search result should display the course’s room number when available. If the course has no room number, display “Room TBD.” Describe how you would start, implement, and verify the change.**

   <!-- .list-spaced -->

   - What Git steps would you take before editing the code? Explain why you would create a branch for the room-number change.
   - Identify the part of the app that should store the room number and the part that should decide what text to show in the search results. Explain why each responsibility belongs in the part you chose.
   - Give two examples for your pull request description. Use a course with a room number and a course without a room number. For each course, write what the reviewer should see in the search results.
   - Suppose the search results show “Room TBD” for a course that has a room number. What would you inspect first to find the cause, and why?
   - Another pull request merges into `main` before yours is approved. Explain how you would update your branch with the latest changes from `main`. What would you check before merging your pull request?

   Review these concepts in [Git and GitHub, Lab 2](/assignments/lab02), [Lab 3](/assignments/lab03), and [Project 1](/assignments/project01).

3. **In Project 2, Docker Compose starts three containers on your laptop: a React development server, a FastAPI back end, and a PostgreSQL database. Explain how these pieces work together when a user runs a search.**

   <!-- .list-spaced -->

   - Sketch the browser and the three containers. Draw and label arrows to show which parts communicate during the initial page load and which parts communicate during a search.
   - Once the page loads, where does the React code run? Which part of the app talks to PostgreSQL?
   - How does Compose let the back end reach the database in a separate container? Explain what the shared network provides in your own words.

   Review these concepts in [Docker and Compose, Lab 4](/assignments/lab04).

4. **A fresh checkout works on your machine but fails on a teammate’s machine after they install dependencies. The project committed its package manifest but omitted its lock file.**

   In npm, these files are `package.json` and `package-lock.json`. In Poetry, they’re `pyproject.toml` and `poetry.lock`.

   <!-- .list-spaced -->

   - What information does a lock file provide that a manifest with version ranges leaves open?
   - Explain what you would commit and how teammates or CI should install dependencies from a fresh checkout. Use either npm or Poetry.

   Review these concepts in [Package Managers, Lab 5](/assignments/lab05).

5. **Suppose a shared function in Project 2 filters a list of todos. When a user selects “Incomplete,” the function should return only incomplete todos. After merging a pull request, the team discovers that the function also returns completed todos.**

   <!-- .list-spaced -->

   - Describe how a test could have caught this bug before the pull request was merged. Give an example list of todos, name the filter you would select, and state which todos the function should return. You can answer in words.
   - Give one example of a problem a linter could catch in this function. Explain why the team should run both tests and a linter on pull requests.
   - When should CI run the tests and linter? If the test you described fails on a pull request, what should the team do before merging?

   Review these concepts in [Testing, static analysis, and CI, Lab 6](/assignments/lab06).

6. **Your boss asks you to create a GET route at `/courses` that lets users search by course title, instructor, or both. The course records are stored in your system’s PostgreSQL database. Explain how the route would work.**

   <!-- .list-spaced -->

   - Write an example request URL for a user searching for “Programming” taught by "Walter.” Identify the route path and the two query parameters.
   - Explain how the route reads the query parameters and uses them to query PostgreSQL. What happens if the user provides only one filter? What happens if both filters are present?
   - Why is GET a good choice for this search?

   Review these concepts in [Course search and routing, Lab 7](/assignments/lab07) and [Working with APIs, Lab 10](/assignments/lab10).

7. **Your app needs to load films rated PG. The examples below get the same films. Explain what the ORM does for the developer.**

   Hand-written SQL

   ```sql
   SELECT *
   FROM film
   WHERE rating = 'PG';
   ```

   SQLAlchemy ORM, using the `Film` model mapped to the `film` table and an async session

   ```python
   async def get_pg_films(session):
       stmt = select(Film).where(Film.rating == "PG")
       result = await session.scalars(stmt)
       return result.all()
   ```

   <!-- .list-spaced -->

   - In your own words, what are both examples asking the database to find?
   - With the ORM, Python gets `Film` objects. How would you read the title from a `Film` object so the app can display the title?
   - Why might a Python developer use an ORM? Give one reason they might still want to read or write SQL directly.

   Review these concepts in [SQL and ORMs, Lab 8](/assignments/lab08).

8. **To respond to a client, a route must send two separate API requests and wait for both responses. Request A usually takes two seconds. Request B usually takes one second.**

   <!-- .list-spaced -->

   - When is it useful to run these requests concurrently? When would it make sense for these requests to run sequentially?
   - For each schedule, estimate when both results will be ready and say which request you expect to finish first. You can answer in words.
     - Start request A, wait for its result, then start request B.
     - Start both requests at the same time and wait for both results.

   Review these concepts in [Concurrency, AsyncIO activity](/activities/asyncio) and [Lab 8](/assignments/lab08).

9. **A React component displays “Likes: 0” and has a Like button. Each click should increase the displayed count by one. To do this, the programmer needs to create a state variable.**

   <!-- .list-spaced -->

   - What should the state variable’s initial value be?
   - Describe what should happen from the moment the user clicks Like to the moment the new count appears. You can answer in words.

   Review these concepts in [React components and state, Lab 9](/assignments/lab09).

10. **Your Project 2 page displays items from an API. The Add item form saves a new item successfully. The new item does not appear in the list until the user reloads the page.**

    <!-- .list-spaced -->

    - Why can the database contain the new item while React still displays the old list?
    - Trace the flow from form submission to an updated list. Choose either to fetch the list again after a successful save or to update state from the API response. Explain when the state update should occur and what the user should see if the save fails.

    Review these concepts in [Design systems and external data, Lab 10](/assignments/lab10) and [Project 2](/assignments/project02).

11. **Explain in your own words how a merge, a fast-forward, and a rebase change Git history.**

    <!-- .list-spaced -->

    - If `main` is an ancestor of your branch, what happens when Git fast-forwards `main`?
    - If the branches have diverged, describe what happens to the commits when you merge `main` into your branch and when you rebase your branch onto `main`. How could rebasing affect teammates who use your branch?

    Review these concepts in [Git, Lab 3](/assignments/lab03) and see the [Git workflow diagrams in the Final Exam Study Guide](/activities/final-study-guide#git-workflows).

12. **Consider the following representation of the UNCA class schedule.**

    ```text
    +------------------+       +------------------+
    | classes          |       | locations        |
    +------------------+       +------------------+
    | class_id (PK)    |       | name             |
    | name             |       |                  |
    | location_id (FK) |------>| location_id (PK) |
    +------------------+       +------------------+
    ```

    <!-- .list-spaced -->

    - What is a database join?
    - How are the `classes` and `locations` tables related? Which column from each table would you match in a join?
    - Write a SQL query that returns the class name and location name for each class that has a matching location.

    Review these concepts in [SQL, Lab 8](/assignments/lab08).

13. **A web API and a PostgreSQL database run on the same machine. The API listens on port 8000, and PostgreSQL listens on port 5432. A browser sends a request to the API. To answer the request, the API queries PostgreSQL.**

    <!-- .list-spaced -->

    - What does it mean for a process to listen on a port?
    - For each connection below, identify the client, the service receiving the request, and the destination port.
      - The browser sends a request to the API.
      - The API sends a query to PostgreSQL.
    - How do the two port numbers allow clients to reach different services on the same machine?

    Review these concepts in [Docker and Compose, Lab 4](/assignments/lab04).

14. **A bookstore API uses the path `/books` to list books and add new books to its catalog.**

    <!-- .list-spaced -->

    - Which HTTP method would you use to list all books at `/books`? Why?
    - Which HTTP method would you use to add a new book at `/books`? Where in the request would you send the book’s title?

    Review these concepts in [REST and HTTP, Lab 10](/assignments/lab10).

15. **Explain how PUT and PATCH differ when editing a book at `/books/42`. Assume each book has two editable fields, `title` and `author`.**

    <!-- .list-spaced -->

    - Which method would you use to change only the book’s title? Which fields would you send in the request body?
    - Which method would you use to replace the entire book record? Which fields would you send in the request body?

    Review these concepts in [REST and HTTP, Lab 10](/assignments/lab10).

16. **Explain how a client would remove a book from the bookstore catalog through the API.**

    <!-- .list-spaced -->

    - The book collection is at `/books`. Write the HTTP method and path for deleting the book with ID 42.
    - The server responds with `204 No Content`. What does that tell the client about the deletion? Should the client try to read a JSON response body?

    Review these concepts in [REST and HTTP, Lab 10](/assignments/lab10).

17. **Use HTTP status codes to interpret what happened to a request.**

    <!-- .list-spaced -->

    - After a user submits a form to add a book, the browser receives either `201 Created` or `500 Internal Server Error`. What should the app show the user in each case? Which status code tells the app to add the book to the displayed list?
    - A user opens a saved link to a book and gets `404 Not Found`. What does that response tell the app, and what could the app show the user?

    Review these concepts in [REST and HTTP, Lab 10](/assignments/lab10).

18. **Explain why a browser’s `fetch()` operation is asynchronous.**

    <!-- .list-spaced -->

    - What can the browser do while it waits for the server to respond?
    - Describe the steps for requesting data, reading the JSON response, and updating React state. Explain when the app should show an error.

    Review these concepts in [External data, Lab 10](/assignments/lab10).

19. **Read the React component below. The component displays names in a bulleted list.**

    In the code, `<ul>` marks the whole bulleted list and `<li>` marks one item in the list.

    ```jsx
    function PeopleList() {
      const people = [
        { id: 1, name: "Maya" },
        { id: 2, name: "Luis" },
      ];

      function renderPerson(person) {
        return <li key={person.id}>{person.name}</li>;
      }

      return (
        <ul>
          {people.map(renderPerson)}
        </ul>
      );
    }
    ```

    <!-- .list-spaced -->

    - In `people.map(renderPerson)`, which function does `map` call for each person?
    - Look at the first person in `people`. What name does `renderPerson` put inside the list item for that person?
    - After `map` processes both people, what names appear in the browser, and in what order? Write the names as the user would see them.
    - Now suppose the `people` array is stored in React state. If you want to add a person, why should you give React a new array containing the added person?

    Review these concepts in [React and JavaScript, Lab 9](/assignments/lab09).

20. **What is a side effect in functional programming?**

    <!-- .list-spaced -->

    - Which of these operations have side effects, and why? Returning `price * 1.1`, logging the price, or sending the price to an API.
    - Why is it useful to keep a calculation separate from logging or sending its result?

    Review these concepts in [React and JavaScript, Lab 9](/assignments/lab09) and [Lab 10](/assignments/lab10).

21. **Project 2 uses a React development server locally. In production, `Dockerfile.prod` builds the React app and copies its output into the image that runs FastAPI. Explain how the deployed app serves the page.**

    <!-- .list-spaced -->

    - What is a bundler? Use Vite as an example to explain what happens to your JavaScript files and imports when you build the app.
    - What does the React build produce? Which server sends those files to the browser in production?
    - Where does the React code run after the page loads? Which service handles API requests? Where does PostgreSQL run?

    Review these concepts in [Project 2 Cloud Deployment](/assignments/project02-11-railway).

22. **Your app works locally. On Railway, the page loads, but its browser code still tries to fetch `http://localhost:8000/api/todos`. Project 2’s production build uses `/api/todos` as the request URL. Explain why that URL reaches the deployed API.**

    <!-- .list-spaced -->

    - When someone visits your deployed app, what machine does `localhost` refer to from their browser?
    - Where does the browser send a request to `/api/todos`? Why can the same server handle that request and serve the app’s page?

    Review these concepts in [Project 2 Cloud Deployment](/assignments/project02-11-railway).

23. **Your deployed Project 2 page loads, but loading and saving todos fails. The web service reads `DATABASE_URL` from its environment. Explain how you would check the deployment.**

    <!-- .list-spaced -->

    - Why can the page load even when the app cannot reach PostgreSQL?
    - What should `DATABASE_URL` point to in production? Why set `DATABASE_URL` in the web service’s environment? What could happen if you committed the database URL to GitHub?
    - After making a fix, what steps would you take in the deployed app to verify that the app can save a todo and read the saved todo back?

    Review these concepts in [Project 2 Cloud Deployment](/assignments/project02-11-railway).

24. **In Project 2, you used Docker to set up your local development environment and deploy your application to Railway. Reflect on how Docker and environment variables make it easier to build, run, and deploy software in different environments.**

    <!-- .list-spaced -->

    - If you were setting up your application on a new server without Docker, what software would you need to install and configure manually?
    - How does Docker allow you to automate and reproduce this setup? What information in your project makes this possible?
    - Although Docker helps you reproduce your software environment, some configuration needs to change when you deploy. Explain how `DATABASE_URL` allows your application to connect to different databases without changing your back-end code.

    Review these concepts in [Project 2 Cloud Deployment](/assignments/project02-11-railway).

## Answer key

<details>
<summary>Show sample answers</summary>

Use these points to check your reasoning. A different approach can earn full credit if it addresses the scenario and explains why it works.

1. **Command line.** **Why:** An exact command is easy to share, repeat, or put in a script. **How:** `grep -r 'TODO' .` searches files recursively from the current directory. A teammate can run the same command from their checkout’s root.
2. **Git and GitHub.** Start an issue branch from the latest `main` so the pull request stays focused on the room change. Store an optional room number in `Course`, with a default that lets existing courses omit it, and put the “Room TBD” fallback where the app formats the search results. Show that a course with room `204` displays `204` and a course without a room displays “Room TBD.” If both show the fallback, inspect the `Course` object for the known-room case. If the value is missing there, check where the model is populated. If it is present, check how the results read or format it. Pull the latest `main`, rebase the issue branch onto it, and resolve any conflicts. Update the remote branch with `git push --force-with-lease` if rebasing rewrote commits already pushed. Rerun the room checks and confirm the pull request checks and review requirements are satisfied before merging.
3. **Docker and Compose.** The browser loads the React code from the front-end dev server. React runs in the browser and sends an HTTP request to FastAPI when the user searches. FastAPI queries PostgreSQL and sends the results back to the browser. Compose puts the services on a shared network so the back end can reach the database by its service name. The browser reaches the front end and API through ports published on the laptop.
4. **Package managers.** **Why:** The lock file records exact resolved versions, including transitive dependencies. **How:** For npm, commit `package.json` and `package-lock.json` and install with `npm ci`. For Poetry, commit `pyproject.toml` and `poetry.lock` and install with `poetry install`.
5. **Testing, linting, and CI.** Give the function a completed todo called “Submit assignment” and an incomplete todo called “Read Lab 6.” Select “Incomplete” and check that the function returns only “Read Lab 6.” The test fails if the result also includes “Submit assignment.” A linter can flag an undefined variable in the function. Running both checks helps the team catch incorrect behavior and code issues before merging. CI should run the tests and linter when a pull request is opened and whenever new commits are pushed to it. If the test fails, investigate the failure, fix the bug, and verify that the checks pass before merging.
6. **GET routes and query parameters.** One request is `GET /courses?title=programming&instructor=Walter`. The path is `/courses`. The query parameters are `title` and `instructor`. FastAPI reads the values into optional route parameters. Query PostgreSQL using only the supplied filters. When both are present, keep courses that match both. Return the matching courses. GET fits because the search retrieves information without changing course records.
7. **SQL and ORMs.** Both examples find films rated PG. The ORM turns the Python query into SQL and turns the results into `Film` objects. Python can then read a title with `film.title`. Developers use an ORM so they can work with familiar Python objects and let the ORM handle routine database operations. Reading the SQL can help them see what the database is being asked to do when a query is slow or gives unexpected results.

8. **Concurrency.** **Why:** Independent I/O waits can overlap. If the second request needs a value returned by the first, it must wait for that value. **How:** Sequentially, the two-second request finishes first and both results take about three seconds. If both start together, the one-second request likely finishes first and both results are ready after about two seconds.
9. **React.** Store the like count in state, starting at zero, so React can update what appears on screen when it changes. When the user clicks Like, the click handler uses the state setter to increase the count by one. React renders the component again with the new count.
10. **External data.** **Why:** The rendered list comes from React state. Saving to PostgreSQL changes the database, while the browser still holds its previous list. **How:** Submit the form to the API and check that the request succeeds. Then fetch and store the latest list, or add the returned saved item to state. If saving fails, keep the existing list and show an error so the user can retry.
11. **Git history.** A fast-forward moves the branch pointer to an existing descendant commit. After divergence, a merge can create a commit linking both histories. A rebase replays commits onto a new base, giving the replayed commits new IDs. Rebasing a shared branch can disrupt teammates who already pulled it.
12. **Database joins.** A join combines rows according to a matching condition. Here `classes.location_id` references `locations.location_id`.

    ```sql
    SELECT c.name AS class_name, l.name AS location_name
    FROM classes AS c
    JOIN locations AS l ON c.location_id = l.location_id;
    ```

13. **Ports, processes, and services.** A process is a running program. A service is a capability that one or more processes provide to clients. A listening process waits for requests at a network endpoint and responds as requests arrive. The browser is the API’s client, and the API is PostgreSQL’s client when it queries the database. The server address identifies the machine, and the port directs the connection to the process listening there. In this example, the browser connects to the API on port 8000, and the API connects to PostgreSQL on port 5432.
14. **GET and POST.** Use `GET /books` to retrieve the list of books. Use `POST /books` with a JSON request body containing the book’s title to add a book to the catalog.
15. **PATCH and PUT.** Use `PATCH /books/42` with the new `title` to change only the title. Use `PUT /books/42` with both `title` and `author` to replace the book record, even if the author stays the same.
16. **DELETE.** Use `DELETE /books/42`. `204 No Content` tells the client the deletion succeeded and there is no response body to parse.
17. **Status codes.** For `201 Created`, confirm the save and add the book to the displayed list. For `500 Internal Server Error`, explain that the app could not confirm the save, keep the entered values, and avoid showing the book as saved. For `404 Not Found`, tell the user that the requested book could not be found and offer a link back to the catalog.
18. **Asynchronous fetch.** Waiting for the network can overlap with rendering and handling input. In an async handler, await `fetch(url)`, check `response.ok`, then await `response.json()` and pass the data to the state setter. Show an error if the request fails, the response status indicates failure, or the body cannot be parsed.
19. **Displaying a list in React.** `map` calls `renderPerson` once for each person. For the first person, `renderPerson` creates a list item containing Maya. The browser shows two bullets, Maya first and Luis second. If the list is stored in state, giving React a new array lets React detect the change and display the added person.
20. **Side effects.** Logging and sending data to an API both affect something outside the function’s return value. Returning `price * 1.1` only calculates a result. Separating the calculation makes it easy to test and reuse without repeating the logging or network request.
21. **Production image.** A bundler follows imports and packages the app’s code and dependencies into files the browser can load. Vite handles this during the production build, which produces static HTML, CSS, and JavaScript. FastAPI serves those files from the production app container and handles API requests. The React code runs in the browser after the files load. PostgreSQL runs as a separate Railway service.
22. **Production API requests.** In a visitor’s browser, `localhost` means the visitor’s own machine. A request to `/api/todos` goes to the same origin as the page, using its scheme, host, and port. FastAPI serves the page and handles API requests on that origin.
23. **Database configuration.** FastAPI can serve the built page without querying PostgreSQL. Check the failing API request and the server logs. Verify that the web service’s `DATABASE_URL` points to the Railway PostgreSQL service and is set as an environment variable. The URL includes credentials, so keep it out of GitHub. After the fix, create a todo on the public site and reload the page to see that the saved todo can be read back.
24. **Docker and environment variables.** A manual setup would require Python and the back-end dependencies, Node.js and the front-end dependencies where the React app is built, and access to a configured PostgreSQL database. You would also need to build the front end and configure the server to start FastAPI. The Dockerfiles record the base images, dependency installation, build steps, and startup command. Dependency manifests and lock files describe what to install, and Compose describes how the local services run together. The back end reads `DATABASE_URL` from its environment, so you can supply a connection string for the local PostgreSQL service in development and for the Railway database in production without editing the back-end code.

</details>
