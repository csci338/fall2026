const finalExamStudyMaterials = [
    { title: "Slides", url: "https://docs.google.com/presentation/d/18QGCdGWIedSVcSEI0tXgMHQLx5p8heap/edit?usp=sharing&ouid=113376576186080604800&rtpof=true&sd=true", draft: 0 },
    { title: "Final Exam Study Guide", url: "/activities/final-study-guide", draft: 0 },
    { title: "Sample Final Exam (with answer key)", url: "/activities/sample-final-exam", draft: 0 },
    { title: "React 101", url: "/resources/react-101", draft: 0 },
    { title: "Programming Practice", url: "/resources/programming-readiness-diagnostic", draft: 0 },
    { title: "Quizzes", url: "/quizzes", draft: 0 },
    { title: "Python Practice", url: "/activities/python-practice", draft: 0 },
];

export const baseTopics = [
    {
      id: 1,
      title: "Intro to Software Engineering",
      description: "This unit introduces the idea of software engineering, including how it is similar and different from programming, and a host of considerations for building software that is scalable and maintainable over time.",
      discussionQuestions: [
        { question: "How is software engineering different from programming?" },
        { question: "Is software engineering actually engineering? Why or why not?" },
        { question: "Why not just aim for \"nothing changes\"?" },
        { question: "What is Hyrum's Law?" },
        { question: "How should decisions be made on software engineering teams? Name some better and worse ways of making decisions." },
        { question: "What do we mean by trade-offs?" },
        { question: "What is \"shifting left\"?" },
        { question: "<a href=\"https://docs.google.com/document/d/16npnBF0hLcaisJUbXREidgq1R8W4vJvE/edit?usp=sharing&ouid=113376576186080604800&rtpof=true&sd=true\" target=\"_blank\">Sample command line quiz questions</a>" },
      ],
      meetings: [
        {
          date: "Tu, Aug 18",
          topic: "Intro to the Course",
          description: "This unit introduces the idea of software engineering, including how it is similar and different from programming, and a host of considerations for building software that is scalable and maintainable over time.",
          activities: [
            { title: "Intro to the Course", url: "https://docs.google.com/presentation/d/18NOZfdGIqM70Ar80ltkQITjL8V5upk_z/edit?usp=sharing&ouid=113376576186080604800&rtpof=true&sd=true", draft: 0 },
            { title: "Warm Up", url: "https://docs.google.com/document/d/1rs6sA19DFYhpqCgvhr0Tgeuz05-MaUWx/edit?usp=sharing&ouid=113376576186080604800&rtpof=true&sd=true", draft: 0 },
            // { title: "Programming Readiness Self-Diagnostic", url: "/resources/programming-readiness-diagnostic", draft: 1 },
          ],
        },
        {
          date: "Th, Aug 20",
          topic: "Lab 1 + What is Software Engineering?",
          activities: [
            { title: "What is Software Engineering?", url: "https://docs.google.com/presentation/d/1XMBT31fsWPm0LJoct0pHJbCMm7yHK8yQ/edit?usp=sharing&ouid=113376576186080604800&rtpof=true&sd=true", draft: 0 },
          ],
          readings: [
            { citation: "Preface. Software Engineering at Google", url: "https://abseil.io/resources/swe-book/html/pr01.html" },
            { citation: "Chapter 1. What is Software Engineering?", url: "https://abseil.io/resources/swe-book/html/ch01.html" },
          ],
          optionalReadings: [
            { citation: "Programming Readiness Modules", url: "/resources/programming-readiness-diagnostic" },
            { citation: "Configuring WSL", url: "/resources/wsl" },
            { citation: "Command line cheat sheet", url: "/resources/command-line" },
            { citation: "Configuring zsh/bash", url: "https://shreevatsa.wordpress.com/2008/03/30/zshbash-startup-files-loading-order-bashrc-zshrc-etc/" },
            { citation: "VS Code", url: "/resources/vs-code" },
            { citation: "vim", url: "/resources/vim" },
            { citation: "emacs", url: "/resources/emacs" },
          ],
        },
        {
            date: "Su, Aug 23",
            topic: "Last day to add / drop",
          }
      ],
    },

    {
      id: 2,
      title: "Version Control & Branch Management",
      description: "Version control is perhaps one of the most important topics in software engineering. Version control systems allow teams to collaborate on projects, review one another's code, experiment with new features and ideas, and revert to previous versions when needed. In this unit, we will explore different approaches that teams might take to organize their code repositories. We will also do various hands-on activities so that you can familiarize yourself with bash and git commands.",
      discussionQuestions: [
        { question: "Why is version control important?" },
        { question: "Why is code history important?" },
        { question: "What is the difference between centralized and distributed version control?" },
        { question: "What is the problem with having long-running dev branches? What is the solution?" },
        { question: "What is the one version rule?" },
        { question: "What are the tradeoffs of having a \"monorepo\" versus multiple repos?" },
        { question: "What is the difference between git and GitHub?" },
        { question: "What is the difference between a merge commit and rebasing? What would you want to do one over the other (i.e., what are the the tradeoffs of each)?" },
        { question: "What does the \"origin\" typically refer to?" },
        { question: "What is a public / private key pair?" },
        { question: "What do the following git commands do? <code>clone</code>, <code>status</code>, <code>add</code>, <code>log</code>, <code>commit</code>, <code>push</code>, <code>pull</code>, <code>merge</code>, <code>rebase</code>" },
        { question: "What do the following bash commands do? <code>ls</code>, <code>cat</code>, <code>mv</code>, <code>pwd</code>, <code>cd</code>, <code>rm</code>" },
      ],
      meetings: [
        {
          date: "Tu, Aug 25",
          topic: "Intro to Version Control",
          description: "Version control is perhaps one of the most important topics in software engineering. Version control systems allow teams to collaborate on projects, review one another's code, experiment with new features and ideas, and revert to previous versions when needed. In this unit, we will explore different approaches that teams might take to organize their code repositories. We will also do various hands-on activities so that you can familiarize yourself with bash and git commands.",
          activities: [
            { title: "Intro to Version Control", url: "https://docs.google.com/presentation/d/1t2gwSbh_TPVWOO6z56hC_q8H4hTKrCpj/edit?usp=sharing&ouid=113376576186080604800&rtpof=true&sd=true", draft: 0 },
          ],
          readings: [
            { citation: "Chapter 16. Version Control and Branch Management", url: "https://abseil.io/resources/swe-book/html/ch16.html" },
          ],
        },
        {
          date: "Th, Aug 27",
          topic: "Lab 2: Version Control Part 1",
          activities: [
            { title: "Introduction to Lab 2", url: "https://docs.google.com/presentation/d/1w4f6h1GClFr_CXN9iZ1_Z3XRtxx4DenK/edit?usp=sharing&ouid=113376576186080604800&rtpof=true&sd=true", draft: 0 },
          ],
        },
        {
          date: "Tu, Sep 1",
          topic: "Version Control and Collaborative Workflows",
          activities: [
            { title: "Version Control and Collaborative Workflows", url: "https://docs.google.com/presentation/d/1ELJsUf7EOs2lHrsH2y7TBFRS8H4Zwbpt/edit?usp=sharing&ouid=113376576186080604800&rtpof=true&sd=true", draft: 0 },
          ],
          readings: [
            { citation: "<a href=\"https://en.wikipedia.org/wiki/git\" target=\"_blank\">Git Wikipedia article </a><br>Read the \"History\" and \"Characteristics\" sections." },
          ],
          optionalReadings: [
            { citation: "<a href=\"https://git-scm.com/book/en/v2\" target=\"_blank\">Pro Git book</a><br>The Pro Git book provides some useful context and conceptual models, particularly 2.1-2.5, 3.1-3.1, and 3.6." },
          ],
        },
        {
          date: "Th, Sep 3",
          topic: "Lab 3: Version Control Part 2",
          activities: [
            { title: "More on Git and Collaborative Workflows", url: "https://docs.google.com/presentation/d/1ELJsUf7EOs2lHrsH2y7TBFRS8H4Zwbpt/edit?slide=id.g2fb0684e0f8_0_25", draft: 0 },
          ],
          readings: [
            { citation: "Collaborating with git and GitHub (video)", url: "https://www.youtube.com/watch?v=_wQdY_5Tb5Q" },
          ],
          optionalReadings: [
            { citation: "What is git rebase? (video)", url: "https://www.youtube.com/watch?v=_UZEXUrj-Ds" },
            { citation: "How to rebase + handle merge conflicts", url: "https://www.atlassian.com/git/tutorials/comparing-workflows" },
          ],
        },
      ],
    },

    {
      id: 3,
      title: "Everything As Code (+ Docker)",
      description: "In this unit, we will explore the idea of formalizing your entire software stack using code (e.g. operating system configurations, dependencies, documentation, and more). Even if your team is collaborating on the same codebase, if each team member is developing software with a different compiler, interpreter, language version, operating system, etc., you will likely run into conflicts and inconsistencies. Give this, you will learn about why \"everything as code\" is such an important idea, and some tools and strategies for managing your system stack over time.",
      discussionQuestions: [
        { question: "What were servers \"back in the day\"? What are servers now?" },
        { question: "What kinds of server challenges do administrators need to be able to handle?" },
        { question: "What is virtualization? What is containerization? How are they different?" },
        { question: "What is the difference between declarative and imperative code? What are some examples of each?" },
        { question: "Besides your application's source code, what other kinds of things should you also represent as code?" },
        { question: "What are some of the advantages of putting all aspects of your system in terms of code?" },
        { question: "What is Docker and why is it useful?" },
        { question: <>Be able to explain the following Docker concepts: <em>image</em>, <em>container</em>, <em>volume</em>, <em>bind mount</em></> },
      ],
      meetings: [
        {
          date: "Tu, Sep 8",
          topic: "Version Control Wrap",
          description: "In this unit, we will explore the idea of formalizing your entire software stack using code (e.g. operating system configurations, dependencies, documentation, and more). Even if your team is collaborating on the same codebase, if each team member is developing software with a different compiler, interpreter, language version, operating system, etc., you will likely run into conflicts and inconsistencies. Give this, you will learn about why \"everything as code\" is such an important idea, and some tools and strategies for managing your system stack over time.",
          activities: [
            { title: "Version Control Wrap", url: "https://docs.google.com/presentation/d/1DrAiSZvQ8BOISgJCHgoVWZ6zG5tjNsp1/edit?usp=sharing&ouid=113376576186080604800&rtpof=true&sd=true", draft: 0 },
            { title: "Coding Practice", url: "https://docs.google.com/document/d/1xio34-aAAFzljgeVkWKnbla0nyEzTXIh/edit?usp=sharing&ouid=113376576186080604800&rtpof=true&sd=true", draft: 0 },
          ],
          readings: [
            { citation: "Everything as Code", url: "https://youtu.be/HcmPi7-IVQo" },
            { citation: "Docker Wikipedia article", url: "https://en.wikipedia.org/wiki/Docker_(software)" },
          ],
        },
        {
          date: "Th, Sep 10",
          topic: "Lab 4. Docker",
          activities: [
            { title: "Everything as Code", url: "https://docs.google.com/presentation/d/13Db7iA0bXUVwzW9Ot1uA0Sx0dqGhOs7Q/edit?slide=id.p1#slide=id.p1", draft: 0 },
          ],
          optionalReadings: [
            { citation: "Docker cheat sheet reference", url: "https://docs.docker.com/get-started/docker_cheatsheet.pdf" },
          ],
        },
      ],
    },

    {
      id: 4,
      title: "Package & Dependency Management",
      description: <>When developing software, it is common to rely on dependencies -- code that has been developed by other people. However, <em>your code</em> isn't the only code that changes. Dependencies (and their dependencies, and their dependencies' dependencies) also evolve over time as new features are added and bugs are patched. Given this, in this unit we will examine some tools, approaches, and considerations for managing code dependencies. We will also experiment with a few different dependency management tools, such as npm, poetry, and apt.</>,
      discussionQuestions: [
        { question: "What do we mean by \"dependency management\"?" },
        { question: "What happened in the \"leftpad\" debacle? What happened in the \"everything\" debacle? Why should we care?" },
        { question: "What are the trade-offs associated with relying on dependencies?" },
        { question: "What should you consider before adding a new dependency to your software project?" },
        { question: "What are some challenges with upgrading dependencies?" },
        { question: "What are some dependencies that we have used in this class?" },
        { question: "What are some common features of a good dependency management system?" },
        { question: "What is the purpose of the Poetry lock file and the package.json lock file?" },
        { question: <>Different dependency management systems are used for different parts of the software stack. What are some examples of dependency managers that are used for: <em>operating systems</em>, <em>software languages (e.g., python, node.js, ruby, etc.</em>, <em>server configuration</em>?</> },
      ],
      meetings: [
        {
          date: "Tu, Sep 15",
          topic: "Package & Dependency Management",
          description: <>When developing software, it is common to rely on dependencies -- code that has been developed by other people. However, <em>your code</em> isn't the only code that changes. Dependencies (and their dependencies, and their dependencies' dependencies) also evolve over time as new features are added and bugs are patched. Given this, in this unit we will examine some tools, approaches, and considerations for managing code dependencies. We will also experiment with a few different dependency management tools, such as npm, poetry, and apt.</>,
          activities: [
            { title: "Package & Dependency Management", url: "https://docs.google.com/presentation/d/1QJM7LkReJWKHMZeBJNmQ6hK66miLTjk5/edit?usp=sharing&ouid=113376576186080604800&rtpof=true&sd=true", draft: 0 },
          ],
          readings: [
            { citation: "Chapter 21. Dependency Management", url: "https://abseil.io/resources/swe-book/html/ch21.html" },
            { citation: "How one programmer broke the internet by deleting a tiny piece of code.", url: "https://qz.com/646467/how-one-programmer-broke-the-internet-by-deleting-a-tiny-piece-of-code" },
            { citation: "NPM’s \"everything\" debacle.", url: "https://socket.dev/blog/when-everything-becomes-too-much" },
          ],
          optionalReadings: [
            { citation: "Havoc Pennington's 2017 blog post (Outlines the problems with non-exact dependency resolution)", url: "https://blog.ometer.com/2017/01/10/dear-package-managers-dependency-resolution-results-should-be-in-version-control/" },
            { citation: "Facebook's blog post upon the release of yarn (How did Facebook solve some of the dependency resolution challenges noted in our other readings?)", url: "https://engineering.fb.com/2016/10/11/web/yarn-a-new-package-manager-for-javascript/" },
          ],
        },
        {
          date: "Th, Sep 17",
          topic: "Lab 5. Package Managers"
        },
      ],
    },

    {
      id: 5,
      title: "Testing, Static Analysis, & Continuous Integration (CI)",
      description: "Continuous integration (CI), static analysis, and testing are complementary software development techniques that ensure that teams can deploy software continuously with a high degree of confidence in the quality of their code. In this unit, we will learn about ways you and your team can automate code testing and validation procedures before merging code updates into the main branch. By setting up a few tools up front, you will save time and energy and increase the reliability of your code base.",
      discussionQuestions: [
        { question: "<span class=\"badge\">general</span> What does \"shifting left\" mean?" },
        { question: "<span class=\"badge\">testing</span> What are some of the benefits of automated testing?" },
        { question: "<span class=\"badge\">testing</span> What are some of the limits of automated testing?" },
        { question: "<span class=\"badge\">testing</span> What are the different test \"sizes\"? Why are these distinctions important?" },
        { question: "<span class=\"badge\">testing</span> What is meant by \"nondeterminism\" in testing?" },
        { question: "<span class=\"badge\">testing</span> What are some important qualities of a testing suite?" },
        { question: "<span class=\"badge\">testing</span> What are some considerations that go into writing testable code?" },
        { question: "<span class=\"badge\">testing</span> What is the difference between an interpreted and a compiled language?" },
        { question: "<span class=\"badge\">static analysis</span> What languages are interpreted? What languages are compiled?" },
        { question: "<span class=\"badge\">static analysis</span> What do we mean by \"static\"?" },
        { question: "<span class=\"badge\">static analysis</span> What are some examples of static analysis tools?" },
        { question: "<span class=\"badge\">static analysis</span> What are some of the benefits of doing static analysis?" },
        { question: "<span class=\"badge\">static analysis</span> What are some of the challenges / limitations of static analysis?" },
        { question: "<span class=\"badge\">CI</span> What is continuous integration?" },
        { question: "<span class=\"badge\">CI</span> What are some of the key benefits and headaches (i.e. tradeoffs) of continuous integration?" },
        { question: "<span class=\"badge\">CI</span> Can you still use CI if you're working on a really big feature that’s not ready for prime time?" },
        { question: "<span class=\"badge\">CI</span> What happens in the \"presubmit\" phase?" },
        { question: "<span class=\"badge\">CI</span> What is release candidate testing? How is it similar / different from the \"presubmit\" phase?" },
      ],
      meetings: [
        {
          date: "Tu, Sep 22",
          topic: "Intro to Testing",
          description: "Continuous integration (CI), static analysis, and testing are complementary software development techniques that ensure that teams can deploy software continuously with a high degree of confidence in the quality of their code. In this unit, we will learn about ways you and your team can automate code testing and validation procedures before merging code updates into the main branch. By setting up a few tools up front, you will save time and energy and increase the reliability of your code base.",
          activities: [
            { title: "Intro to Testing", url: "https://docs.google.com/presentation/d/18UuZZ-d-7g_s8hWD0Qa64qBu705SJehp/edit?usp=sharing&ouid=113376576186080604800&rtpof=true&sd=true", draft: 0 },
          ],
          readings: [
            { citation: "High-level overview of unit v. integration testing", url: "https://circleci.com/blog/unit-testing-vs-integration-testing" },
            { citation: "Chapter 11. Testing Overview", url: "https://abseil.io/resources/swe-book/html/ch11.html" },
          ],
        },
        {
          date: "Th, Sep 24",
          topic: "Testing Lab: Rock, Paper, Scissors",
        },
        {
          date: "Tu, Sep 29",
          topic: "Static Analysis & Continuous Integration",
          activities: [
            {
              title: "Static Analysis & Continuous Integration",
              url: "https://docs.google.com/presentation/d/1i696YN2mOISqCLNaTRwBajH1H6zu2JGq/edit?usp=sharing&ouid=113376576186080604800&rtpof=true&sd=true",
              draft: 0,
            }
          ],
          readings: [
            { citation: "Chapter 20. Static Analysis", url: "https://abseil.io/resources/swe-book/html/ch20.html" },
            { citation: "Chapter 23. Continuous Integration", url: "https://abseil.io/resources/swe-book/html/ch23.html" },
          ],
        },
        {
          date: "Th, Oct 1",
          topic: "Testing, Static Analysis, & Continuous Integration (CI)",
          activities: [
            {
              title: "Intro to Project 1 (start at slide 23)",
              url: "https://docs.google.com/presentation/d/1i696YN2mOISqCLNaTRwBajH1H6zu2JGq/edit?usp=sharing&ouid=113376576186080604800&rtpof=true&sd=true",
              draft: 0,
            }
          ],
        }
      ],
    },

    {
      id: 6,
      title: "Midterm Exam Review & Midterm",
      description: "This unit is dedicated to consolidating what we have covered so far. The midterm will draw on the big ideas from the first half of the course, so it is important that you actively study the study questions for each topic, review the assigned readings, and revisit both the programming problems and the git collaborative workflow we practiced in class and labs. Use the mid-semester review session to identify gaps and ask questions before the exam.",
      meetings: [
        {
          date: "Tu, Oct 6",
          topic: "Fall Break",
          holiday: true,
        },
        {
          date: "Th, Oct 8",
          topic: "Mid-Semester Review",
          activities: [
            { title: "Mid-Semester Review", url: "https://docs.google.com/presentation/d/1ZqGsjtky07M_Jzoj1RIFZmNyHO_iBp3z/edit?usp=sharing&ouid=113376576186080604800&rtpof=true&sd=true", draft: 0 },
            { title: "Mid Semester Review Cheat Sheet Activity", url: "https://docs.google.com/document/d/1fjuTb6Oa3q5EDUSeBOnjUa9kNr1st_y5/edit", draft: 0 },
            { title: "Coding Practice for Midterm", url: "/activities/python-practice", draft: 0},
            { title: "Basic Coding Concepts You Should Know (Review)", url: "/resources/programming-readiness-diagnostic", draft: 0}
          ],
          readings: [
            { citation: "Please review all of the readings and study questions assigned thus far, in preparation for the mid-term review." },
          ],
        },
        {
          date: "Tu, Oct 13",
          topic: "Midterm Exam",
        },
        {
          date: "Th, Oct 15",
          topic: "Working with Textual (Midterm Project)"
        },
      ],
    },

    {
      id: 7,
      title: "Back-End: the MVC Design Pattern + AsyncIO",
      description: "As applications grow beyond simple scripts, structure and concurrency become essential. In this unit, we introduce the Model–View–Controller (MVC) design pattern as a way to organize server-side code so that data, presentation, and control logic stay separable and maintainable. We also explore AsyncIO in Python, which helps you write non-blocking back-end code that can handle many concurrent tasks efficiently -- an important foundation for responsive web services.",
      discussionQuestions: [
        { question: "What is a \"concern\" in software design? What does separation of concerns mean?" },
        { question: "What is the Model-View-Controller (MVC) pattern? What does each part do, and what should the Model and View know about each other?" },
        { question: "How can you tell if concerns in a codebase have been mixed together? (Hint: what happens when you add a new field, like a room number?)" },
        { question: "What are the benefits of MVC for testing, for teamwork, and for changing an app over time?" },
        { question: "What is blocking (synchronous) code? What problem does AsyncIO solve?" },
        { question: "What do the <code>async</code> and <code>await</code> keywords do in Python? What is the event loop?" },
        { question: "What is the difference between concurrency and parallelism? When is AsyncIO a good fit, and when is it not?" },
      ],
      meetings: [
        {
          date: "Tu, Oct 20",
          topic: "AsyncIO + MVC",
          activities: [
            { title: "AsyncIO + MVC", url: "https://docs.google.com/presentation/d/1KBBQ-Jnw_2Ux96QiYbb7FyK31IvBuo2H/edit?usp=sharing&ouid=113376576186080604800&rtpof=true&sd=true", draft: 0 },
          ],
          readings: [
            { citation: "Mastering Python's Asyncio: A Practical Guide", url: "https://medium.com/@moraneus/mastering-pythons-asyncio-a-practical-guide-0a673265cf04" },
          ],
          optionalReadings: [
            { citation: "AsyncIO and the Event Loop Explained", url: "https://www.youtube.com/watch?v=RIVcqT2OGPA" },
          ],
        },
        {
          date: "Th, Oct 22",
          topic: "Guest Speaker",
        },
        {
          date: "Tu, Oct 27",
          topic: "MVC + AsyncIO Lab",
          activities: [
            { title: "AsyncIO + MVC", url: "https://docs.google.com/presentation/d/1KBBQ-Jnw_2Ux96QiYbb7FyK31IvBuo2H/edit?usp=sharing&ouid=113376576186080604800&rtpof=true&sd=true", draft: 0 },
          ]
        },
      ],
    },

    {
      id: 8,
      title: "Back-End: Databases & ORMs",
      description: "Most real applications need durable, queryable storage. In this unit, we introduce relational databases and SQL as the foundation for persisting application data, then turn to object-relational mappers (ORMs) such as SQLAlchemy. Understanding how to model data, query it effectively, and bridge between database tables and application objects is critical for building reliable back-end systems.",
      discussionQuestions: [
        { question: "What is a relational database? What are tables, rows, and columns? What are primary keys and foreign keys, and how do they connect tables?" },
        { question: "What is SQL? What do <code>SELECT</code>, <code>FROM</code>, <code>WHERE</code>, <code>ORDER BY</code>, and <code>LIMIT</code> do?" },
        { question: "What is a join? When do you need to join more than two tables (e.g., films, film categories, and categories)?" },
        { question: "What happens if you run an <code>UPDATE</code> or <code>DELETE</code> without a <code>WHERE</code> clause?" },
        { question: "What is an object-relational mapper (ORM)? How do tables and columns map to classes and attributes in SQLAlchemy?" },
        { question: "What are the advantages and disadvantages of using an ORM instead of writing SQL by hand? Why would you still need to know SQL?" },
        { question: "In SQLAlchemy, what is the difference between building a query and executing it? What do <code>add</code>, <code>commit</code>, and <code>refresh</code> do, and why do database calls need <code>await</code>?" },
      ],
      meetings: [
        {
          date: "Th, Oct 29",
          topic: "Intro to Databases & Object-Relational Mappings",
          activities: [
            { title: "Intro to Databases & Object-Relational Mappings", url: "https://docs.google.com/presentation/d/11bZVcRSu-ZPTY5aULwH8L2rIY8jSR7Ts/edit?usp=sharing&ouid=113376576186080604800&rtpof=true&sd=true", draft: 0 },
          ],
          readings: [
            { citation: "<strong>SQL Readings</strong>: Please review the reference materials on SQL: <ul> <li><a href=\"/fall2026/resources/databases\">Database resources page</a></li> <li><a href=\"https://www.postgresql.org/docs/current/tutorial-select.html\" target=\"_blank\">Querying a Table</a></li> <li><a href=\"https://www.postgresql.org/docs/current/tutorial-join.html\" target=\"_blank\">Joins Between Tables</a></li> <li><a href=\"https://www.postgresql.org/docs/current/tutorial-agg.html\" target=\"_blank\">Aggregate Functions</a></li> <li><a href=\"https://www.postgresql.org/docs/current/tutorial-populate.html\" target=\"_blank\">Inserts</a></li> <li><a href=\"https://www.postgresql.org/docs/current/tutorial-update.html\" target=\"_blank\">Updates</a></li> <li><a href=\"https://www.postgresql.org/docs/current/tutorial-delete.html\" target=\"_blank\">Deletions</a></li> </ul>" },
          ],
        },
        {
          date: "Tu, Nov 3",
          topic: "Databases & ORMs Lab",
          readings: [
            { citation: "<strong>Object-Relational Mapping Readings</strong>: <ul> <li><a href=\"https://martinxpn.medium.com/working-with-databases-using-asyncio-in-python-sqlalchemy-example-79-100-days-of-python-1a5cef841803\" target=\"_blank\">High-level walkthrough / overview of SQLAlchemy</a></li> <li><a href=\"https://docs.sqlalchemy.org/en/20/orm/queryguide/index.html\" target=\"_blank\">SQLAlchemy Reference</a></li> </ul>" },
          ],
        },
      ],
    },

    {
      id: 9,
      title: "Challenges in Client-Side Engineering",
      description: <>In this unit, we will explore some software engineering ideas that are specific to client-side engineering. To do this, we're going to learn some HTML, CSS, JavaScript, and React concepts <em>as a means of learning</em> various client-side software engineering principles</>,
      discussionQuestions: [
        { question: "What is front-end engineering? What is UI engineering?" },
        { question: "When did it become a distinct subdiscipline of computer programming?" },
        { question: "What are some of the specific challenges that front-end engineers must navigate?" },
        { question: "What are some common technologies used in front-end engineering?" },
        { question: "What's the best way to get a job in UI engineering?" },
        { question: "Is UI engineering easier than other forms of engineering?" },
        { question: "What is functional programming?" },
        { question: "What is a bundler?" },
        { question: "What are the tradeoffs of using a client-side framework?" },
        { question: "What is the purpose of the <code>package.json</code> and <code>package-lock.json</code> files?" },
      ],
      meetings: [
        {
          date: "Th, Nov 5",
          topic: "Client-Side Engineering (Part I): Intro to Design",
          description: <>In this unit, we will explore some software engineering ideas that are specific to client-side engineering. To do this, we're going to learn some HTML, CSS, JavaScript, and React concepts <em>as a means of learning</em> various client-side software engineering principles</>,
          activities: [
            { title: "Client-Side Engineering (Part I)", url: "https://docs.google.com/presentation/d/1NVsn6rI5zCfbcsvmN7lnl3e8nNtLPy8r/edit?usp=sharing&ouid=113376576186080604800&rtpof=true&sd=true", draft: 0 },
          ],
          readings: [
            { citation: "JavaScript vs Java: Quick Reference (read before class)", url: "/resources/javascript-java-comparison" },
            { citation: "Ask ChatGPT to answer the study questions (Be ready to have a conversation about the discussion questions, including what you learned from ChatGPT (and whether you think ChatGPT got it right).)", url: "https://chat.openai.com/" },
          ],
          optionalReadings: [
            { citation: "Design Systems", url: "/resources/design-systems" },
            { citation: "More JavaScript resources (higher-order array functions, spread & destructuring, fetch/async/await)", url: "https://csci344.github.io/spring2026/resources" },
          ],
        },
        {
          date: "Tu, Nov 10",
          topic: "Client-Side Engineering (Part II): React",
          activities: [
            { title: "React", url: "https://docs.google.com/presentation/d/1Qi-_83nfl74Iu4MTA377vaDJUcp5s7hi/edit?usp=sharing&ouid=113376576186080604800&rtpof=true&sd=true", draft: 0 },
          ],
          optionalReadings: [
            { citation: "React Docs: Thinking in React", url: "https://beta.reactjs.org/learn/thinking-in-react" },
            { citation: "React Docs: Describing the UI", url: "https://react.dev/learn/describing-the-ui" },
            { citation: "How A Small Team of Developers Created React at Facebook (video)", url: "https://www.youtube.com/watch?v=8pDqJVdNa44" },
          ],
        },
        {
          date: "Th, Nov 12",
          topic: "Client-Side Engineering (Part III): Communicating over HTTP",
          activities: [
            { title: "Communicating over HTTP", url: "https://docs.google.com/presentation/d/1HYHdRIMcUCgTvGywiULxLOv2XITYWEfg/edit?usp=sharing&ouid=113376576186080604800&rtpof=true&sd=true", draft: 0 },
          ],
        },
        {
          date: "Tu, Nov 17",
          topic: "Symposium - No Class",
          holiday: true,
        },
        {
          date: "Th, Nov 19",
          topic: "Client-Side Engineering (Part IV): Design Systems & External Data Lab",
        },
      ],
    },

    {
      id: 10,
      title: "Back-End: Scaling Up",
      description: "Once an application works for a small number of users, the next challenge is making it work under growth. In this unit, we examine what it means to scale a back-end system, including strategies for handling more traffic, coordinating services, and thinking about infrastructure that can evolve with demand. These ideas matter as you move from class projects toward production-minded software.",
      meetings: [
        {
          date: "Tu, Nov 24",
          topic: "Scaling an App and Project 2",
          activities: [
            { title: "Scaling an App", url: "https://docs.google.com/presentation/d/1zpnuMgcsSiiCOl3br40uzUgLNzi-PmCY0qLkkQLVdCw/edit?usp=sharing", draft: 0 },
            { title: "Project 2", url: "/assignments/project02", draft: 0 },
          ],
          optionalReadings: [
            { citation: "Kubernetes Basics (Tutorial)", url: "https://kubernetes.io/docs/tutorials/kubernetes-basics/" },
          ],
        },
        {
          date: "Th, Nov 26",
          topic: "Thanksgiving Break",
          holiday: true,
        },
      ],
    },

    {
      id: 13,
      title: "Final Exam",
      description: "",
      meetings: [
        {
          date: "Tu, Dec 1",
          topic: "Course Review for the Final Exam",
          activities: finalExamStudyMaterials,
        },
        {
          date: "Tu, Dec 8",
          topic: "Final Exam",
          activities: finalExamStudyMaterials,
        },
      ],
    },

];
