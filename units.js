// What each unit teaches, for the Units tab. Topics, classes, software and books: Macquarie's 2026 unit guides
// (2027 guides weren't out in December 2026). Aims, outcomes, assessments and entry rules: the 2027 Handbook.
// weeks: [week (0 if the guide gives none), topic, what it covers, matching lessons in learn.js by position]. tasks follow the order in UNITS.
var TEACH = {
  COMP6210: {
    guide: "Session 1, 2026",
    teach: "How to store, process and search data that is too big for one computer. You learn MapReduce and use it to build data processing methods. The 2027 version puts more weight on data streams and on using data responsibly.",
    fresh: "Data streaming is now part of the learning outcomes, along with ethics and security when you store data. The two assignments have new names, but the tasks and weights are the same. The 2026 weekly list has no streaming week, so expect the 2027 list to change.",
    classes: "2-hour lecture and 2-hour workshop each week. Workshops started in week 1 in Session 1, 2026.",
    weeks: [
      [1,"Data and big data","Volume, velocity and variety, structured and unstructured data, and why one machine isn't enough.",[0]],
      [2,"Organising big data","Relational and NoSQL databases, documents and collections in MongoDB, and splitting data across machines.",[1]],
      [3,"Curating big data","Cleaning, matching, linking and enriching raw data, with a record of where it came from.",[2]],
      [4,"Processing: cloud computing","Service models, virtual machines, scaling out and paying for what you use.",[3]],
      [5,"Processing: MapReduce","Map, shuffle and reduce, combiners, joins and handling uneven keys.",[4]],
      [6,"Big data platforms (guest lecture)","How industry uses platforms such as Hadoop. The guest decides the exact content.",[5]],
      [7,"High-dimensional data","The curse of dimensionality, choosing features and reducing dimensions.",[6]],
      [8,"Indexing big data","Tree and spatial indexes, and how they avoid reading everything.",[7]],
      [9,"Searching big data","Range queries, nearest neighbours and approximate search.",[8]],
      [10,"Multidimensional divide and conquer","Splitting space, solving each part, and merging across the border.",[9]],
      [11,"Grid decomposition","Dividing space into cells, copying border points and balancing work.",[10]],
      [12,"Advanced topic (guest lecture)","Not named in the guide. Data streams would fit the new outcomes, so prepare them early.",[11]],
      [13,"Unit review","Summary of the whole unit and exam preparation.",[]]
    ],
    tasks: [
      "You design and explain scalable algorithms, for example with Hadoop and MapReduce.",
      "Group work: write a project plan, build big data algorithms and present the results.",
      "Formal exam on the whole unit."
    ],
    can: ["Explain the main big data concepts and techniques","Store large and streaming data with ethics and security in mind","Apply MapReduce to big data problems","Handle high-dimensional and streaming data"],
    tools: "Python 3.9 (Anaconda), Java 8, MongoDB, Studio 3T, Hadoop and Dask",
    books: ["Mining of Massive Datasets (Leskovec, Rajaraman and Ullman), free online","Database Systems: Design, Implementation and Management, chapter 14 (Coronel and Morris)"],
    rule: "You need COMP6200 first."
  },
  COMP6770: {
    guide: "Session 1, 2026",
    teach: "How IT projects are planned, tracked and measured, with a focus on quality, estimation and risk. It also covers running IT systems: change, configuration, people, hardware and capacity.",
    fresh: "No changes in the 2027 Handbook. The 2026 guide says the material was updated from 2025, and one lecturer now teaches the whole unit.",
    classes: "2-hour lecture and 1-hour practical each week. Practicals start in week 2.",
    weeks: [
      [1,"Introduction and the IT context","What a project is, the manager's role, project life cycles and what makes IT projects different. Textbook chapters 1 and 2.",[0]],
      [2,"Scope management","Requirements, scope statement, work breakdown structure and scope control. Practical: MS Project part 1. Chapter 5.",[1]],
      [3,"Time and schedule management","Dependencies, network diagrams, critical path and Gantt charts. Practical: MS Project part 2. Chapter 6.",[2]],
      [4,"Cost management","Estimating, budgets and earned value. Practical: MS Project part 3. Chapter 7.",[3]],
      [5,"Quality management","Quality planning, assurance, control and testing. Practical: Google Code. Chapter 8.",[4]],
      [6,"Management process and integration","Process groups, project charter, management plan and change control. Practical: GitHub. Chapters 3 and 4.",[5]],
      [7,"Human resource management","Roles, motivation, team building and conflict. Practical: JIRA and TRAC. Chapter 9.",[6]],
      [8,"Communications management","Communication plans, reports and meetings. Practicals move to group assignment time. Chapter 10.",[7]],
      [9,"Risk management","Risk registers, probability and impact, and responses. Chapter 11.",[8]],
      [10,"Procurement management","Make or buy, contract types and choosing suppliers. Chapter 12.",[9]],
      [11,"Stakeholder management","Finding stakeholders, power and interest, and engagement plans. Chapter 13.",[10]],
      [12,"Guest lecture","Industry speaker. No practical this week.",[]],
      [13,"Revision","Review of all lecture material. No practical this week.",[]]
    ],
    tasks: [
      "Plan a current IT project: Gantt chart, network diagram, resources, scope, success measures and risks, in a short management plan.",
      "Group work: study a failed system, then write a better plan with its context, benefits, sustainability and risks.",
      "Formal exam on the lecture content."
    ],
    can: ["Plan, track and measure IT projects, including quality, estimates and risk","Explain change, configuration, people, hardware and capacity management","Explain the CIO's role in recommending IT investment","Show leadership, communication and critical thinking"],
    tools: "MS Project, MS Word and MS PowerPoint, with GitHub, JIRA and TRAC in practicals",
    books: ["Information Technology Project Management, 9th edition (Kathy Schwalbe)"],
    rule: "No prerequisite. You need this unit before COMP8770."
  },
  STAT6191: {
    guide: "Session 1, 2026",
    teach: "How to draw conclusions about a whole population from a sample. It starts with probability, moves to classical estimation and testing, then introduces the Bayesian approach.",
    fresh: "No changes in the 2027 Handbook, and none planned in the 2026 guide.",
    classes: "1-hour lecture each week and a 2-hour SGTA class from week 2.",
    weeks: [
      [1,"Introduction, probability and sets","What inference is for, probability rules and basic set theory.",[0]],
      [2,"Random variables","Discrete and continuous distributions, joint, marginal and conditional probability, and independence.",[1]],
      [3,"Common distributions and moments","Binomial, Poisson, normal and others, with expectation, variance and other moments.",[2]],
      [4,"Sequences and convergence","Law of large numbers, central limit theorem and the types of convergence.",[3]],
      [5,"Models, sampling and estimation","Statistical models, properties of estimators and first methods such as moments.",[4]],
      [6,"Introduction to likelihood","The likelihood function, log-likelihood, score and information.",[5]],
      [7,"Maximum likelihood","Finding the estimate, computing it, its properties and inference with it.",[6]],
      [8,"Better estimators and intervals","Minimum variance estimators and confidence intervals.",[7]],
      [9,"Standard hypothesis testing","Null and alternative, errors, power and p-values.",[8]],
      [10,"Likelihood-based testing","Likelihood ratio tests and related methods.",[9]],
      [11,"The Bayesian paradigm","Bayes' theorem and drawing conclusions from a posterior.",[10]],
      [12,"Priors and credible intervals","Choosing priors, conjugate priors, maximum a posteriori estimates and credible intervals.",[11]]
    ],
    tasks: [
      "Take-home problems you do alone, using lecture concepts and SGTA skills.",
      "A written report that applies statistical methods to a simulation-based problem.",
      "Formal exam on the whole unit."
    ],
    can: ["Use probability theory for inference","Estimate parameters, test hypotheses and build confidence regions","Use likelihood-based methods","Use basic Bayesian methods","Analyse data with statistical software"],
    tools: "R, RStudio and Quarto",
    books: ["All of Statistics (Larry Wasserman)","Statistical Inference, 2nd edition (Casella and Berger)"],
    rule: "You need STAT6190 first."
  },
  COMP6179: {
    guide: "Session 1, 2026",
    teach: "The full data workflow in R: getting data in, cleaning it, charting it and reporting it. You also use databases and SQL. Most classes and assessments happen in a computer lab.",
    fresh: "No changes in the 2027 Handbook.",
    classes: "1-hour workshop each week, recorded lectures to watch first, and a 2-hour SGTA class from week 2 (from the Session 2, 2026 guide).",
    weeks: [
      [1,"Your toolkit","Setting up R, RStudio, Git and Quarto, and working in projects.",[0]],
      [2,"Basics and flow control","Vectors, lists, data frames, functions, conditions and loops.",[1]],
      [3,"Tidy and transform data","Summarising, reshaping and joining tables with the tidyverse.",[2]],
      [4,"Charts with ggplot2","Layers, scales, facets and choosing the right chart.",[3]],
      [5,"Iteration with purrr","Map functions and handling errors across many files or groups.",[4]],
      [6,"Databases","Connecting with DBI, writing queries with dbplyr and understanding the SQL.",[5]],
      [7,"Writing R packages","Structure, documentation, tests and sharing your functions.",[6]],
      [8,"Introduction to Markdown","Headings, lists, links, tables and code blocks.",[7]],
      [9,"Reproducible reports","Quarto reports that mix text, code and results.",[8]],
      [10,"Quarto presentations","Slides with beamer (PDF) and revealjs (web).",[9]],
      [11,"Storytelling with data","Shaping charts and text around one clear message.",[10]],
      [12,"Web scraping","Collecting data from web pages with rvest.",[11]],
      [13,"Looking beyond the course","Where to go next with statistical technologies.",[]]
    ],
    tasks: [
      "Explore and process data, showing the main steps of a basic data science workflow.",
      "Data visualisation, building R packages and a reproducible workflow.",
      "Solve set statistical challenges with suitable methods and software."
    ],
    can: ["Turn statistical thinking into code","Write SQL to manage and retrieve data","Import, clean and transform real data in R","Make clear charts for different audiences","Follow good project practice"],
    tools: "R, RStudio, Git, Quarto and LaTeX. Bring a laptop.",
    books: ["R for Data Science, 2nd edition, free online","Hands-On Programming with R","ggplot2: Elegant Graphics for Data Analysis","R Packages, 2nd edition"],
    rule: "STAT6190 must be done before or at the same time."
  },
  COMP8107: {
    guide: "Session 2, 2026",
    teach: "Statistical learning from start to finish: build, test and improve prediction models in R with tidy tools. It covers regression, classification, trees and boosting, then finding structure without labels.",
    fresh: "No changes in the 2027 Handbook. It is also listed for both sessions in 2027.",
    classes: "2-hour lecture each week and a 1-hour SGTA class from week 2.",
    weeks: [
      [1,"Introduction to statistical learning","Prediction and inference, empirical risk, and the bias and variance trade-off.",[0]],
      [2,"Linear methods for regression","Fitting, interpreting and checking linear models.",[1]],
      [3,"Resampling and model selection","Cross-validation, the bootstrap and choosing between models.",[2]],
      [4,"Variable selection and regularisation","Subset selection, ridge and lasso.",[3]],
      [5,"Exploratory data analysis","Looking at data before modelling, plus questions on the assignment.",[4]],
      [6,"Logistic regression and metrics","From probabilities to decisions: thresholds, precision, recall and ROC curves.",[5]],
      [7,"Linear discriminant analysis","Linear decision rules and using them to reduce dimensions.",[6]],
      [8,"QDA and naive Bayes","Curved boundaries and the independence assumption.",[7]],
      [9,"QDA and naive Bayes, continued","More practice, plus questions on the case study.",[7]],
      [10,"Trees and ensembles","Decision trees, bagging, random forests and boosting.",[8]],
      [11,"Trees and ensembles, continued","Tuning and comparing ensemble models.",[8]],
      [12,"PCA and clustering","Principal components, k-means and hierarchical clustering.",[9]]
    ],
    tasks: [
      "A written report on a statistical learning problem.",
      "Turn real data into a magazine-style article for readers without a technical background.",
      "Formal exam on the whole unit."
    ],
    can: ["Explain empirical risk in regression and classification","Use resampling to build models","Spot and fix overfitting with regularisation and tuning","Use random forests and boosting","Use clustering and dimension reduction"],
    tools: "R, RStudio, Quarto, LaTeX, the tidyverse and tidymodels",
    books: ["An Introduction to Statistical Learning, 2nd edition, free online","The Elements of Statistical Learning, 2nd edition","Tidy Modeling with R"],
    rule: "You need STAT6191 first (or an equivalent the Handbook lists)."
  },
  COMP8210: {
    guide: "Session 2, 2026",
    teach: "The special technologies behind big data: databases for documents and graphs, cloud platforms, dashboards and automated machine learning. It is hands-on, with tools used in industry.",
    fresh: "No changes in the 2027 Handbook. The 2026 guide had four weeks on Fujitsu AutoML, taught as one block.",
    classes: "2-hour lecture, 2-hour practical and 1-hour SGTA each week, starting in week 1.",
    weeks: [
      [1,"Introduction to big data","The path from collecting data to using it, and the tools at each step.",[0]],
      [2,"NoSQL: MongoDB","Documents, collections, queries, aggregation and indexes.",[1]],
      [3,"Graph database: Neo4j, part 1","Nodes, relationships and modelling connected data.",[2]],
      [4,"Graph database: Neo4j, part 2","Cypher patterns, paths and recommendations.",[3]],
      [5,"Data lakes: Snowflake","Storage apart from compute, virtual warehouses and controlling cost.",[4]],
      [6,"Data lakes: Databricks","The lakehouse, Spark, and bronze, silver and gold layers.",[5]],
      [7,"Analysis and charts with Power BI","Data models, measures and dashboards.",[6]],
      [8,"Google Data and AI","Google's cloud tools for data and AI, such as BigQuery.",[7]],
      [9,"Fujitsu AutoML","Automated machine learning: what it does and how to check its results.",[8]],
      [10,"Fujitsu AutoML, continued","Hands-on work with the platform.",[8]],
      [11,"Fujitsu AutoML, continued","Hands-on work with the platform.",[8]],
      [12,"Fujitsu AutoML, continued","Hands-on work with the platform.",[8]]
    ],
    tasks: [
      "Index, search and process high-dimensional data. The 2026 guide lists it as supervised.",
      "A report on a major problem that uses big data technologies.",
      "Analyse big data. The 2026 guide lists it as supervised."
    ],
    can: ["Use standard and advanced big data methods with skill","Work with new tools and applications","Describe current technology and where it is heading","Think critically about effects on business and society","Communicate clearly"],
    tools: "MongoDB, Studio 3T, Neo4j, Hadoop, Java 8 and Python 3.8 (Anaconda), plus the cloud platforms above",
    books: ["Social Data Analytics (Beheshti and others)","Mining of Massive Datasets, free online","Database Systems, chapter 14 (Coronel and Morris)"],
    rule: "You need COMP6210 first."
  },
  COMP8240: {
    guide: "Session 2, 2026",
    teach: "How research with data is done properly. You choose published work, reproduce it with the original data, then test whether it still works on new data. The weekly topics are the tools you need for this.",
    fresh: "No changes in the 2027 Handbook. Since 2025 there are three assessments and every project is individual. New material covers up-to-date methods, such as data annotation.",
    classes: "2-hour lecture each week and a 1-hour practical from week 2.",
    weeks: [
      [1,"Empirical research","What makes a study sound, and discussion of possible projects.",[0]],
      [2,"Cloud, virtual machines and Colab","Running work on remote machines, plus project discussion.",[1]],
      [3,"LaTeX and typesetting","Writing papers with figures, equations and references, plus project discussion.",[2]],
      [4,"Version control and the Linux shell","Git, GitHub and command line basics.",[3]],
      [5,"Gathering and curating data","Finding, collecting and documenting data.",[4]],
      [6,"Project proposal feedback","Comments on your proposal. A good time to fix the scope.",[]],
      [7,"Data analysis in Python","Working with tables, summaries and charts.",[5]],
      [8,"Microblogging and messy data","Social media text, noise, missing values and cleaning.",[6]],
      [9,"Annotation and surveys","Labelling data, measuring agreement and writing good questions.",[7]],
      [10,"Project update feedback","Comments on your progress presentation.",[]],
      [11,"Databases and information extraction","Pulling facts out of text and storing them.",[8]],
      [12,"Additional topics","Chosen to suit that year's projects.",[]],
      [13,"Final report preparation","Structuring and finishing the report.",[]]
    ],
    tasks: [
      "Introduce the work you'll reproduce, the data, the background and your plan.",
      "A video on what you've done so far, with a detailed walk through your code.",
      "The complete project: goals, data, method and results, with any code you wrote."
    ],
    can: ["Define and manage an empirical research project","Use programming for collecting, cleaning and analysing data","Prepare research documents well","Argue clearly in writing and speech","Apply research ethics, including open data"],
    tools: "Python, Jupyter, Google Colab, GitHub and Codespaces, and LaTeX",
    books: ["No set textbook. The free Software Carpentry course is used as extra reading."],
    rule: "You need COMP6200 or COMP6210 first."
  },
  COMP8770: {
    guide: "Session 2, 2026",
    teach: "Three themes: managing IT projects, agile development, and risk based on the ISO 31000 standard. You learn to plan with software, win client approval and handle people and politics.",
    fresh: "No content changes in the 2027 Handbook. It is listed for both Session 1 and Session 2 in 2027, so your Session 2 plan fits. The 2026 guide mentions new assessments and a new teaching team.",
    classes: "2-hour lecture and 2-hour workshop each week. Practicals start in week 3.",
    weeks: [
      [1,"Course structure and project types","How the unit works, kinds of projects and the manager's role. Textbook chapter 1.",[0]],
      [2,"Project definition and ProjectLibre","Objectives, scope, priorities and work breakdown. Chapters 3 and 4.",[1]],
      [3,"Selection, estimates and stakeholders","Choosing projects, estimating time and cost, sponsors and stakeholders. Chapters 2, 5 and 10.",[2]],
      [4,"Introduction to DSDM","Agile delivery with fixed time and flexible features. Reading: DSDM Handbook.",[3]],
      [5,"Reducing project duration","Crashing, fast tracking and their costs. Chapter 9.",[4]],
      [6,"Risk management, part 1","Finding, assessing and responding to risks. Chapter 7.",[5]],
      [7,"Risk management, part 2","Managing risk with the ISO 31000 standard.",[5]],
      [8,"Leadership, communication and teams","Leading people and building strong teams. Chapters 10 and 11.",[6]],
      [9,"Virtual teams, outsourcing, audit and closure","Working at a distance, contracts, reviews and finishing well. Chapters 12 and 14.",[7]],
      [10,"Plan structure, progress and politics","Tracking progress, evaluation and organisational politics. Chapters 6, 10, 12 and 13.",[8]],
      [11,"Group assignment review","Lecture time to prepare the group presentation.",[]],
      [12,"Group presentations","You present to the \"client\".",[]],
      [13,"Exam revision","Revision, and any presentations left over.",[]]
    ],
    tasks: [
      "Work out resources, critical path, schedule and cost for projects, with risks and ways to reduce them.",
      "Group presentation to win a client's approval, with recommendations and a risk management plan.",
      "Formal exam on the lecture content."
    ],
    can: ["Build and manage a plan with a critical path and resources","Judge agile methods and use the right parts","Analyse risk and write an ISO 31000 plan","Manage stakeholder expectations","Handle teams and organisational politics"],
    tools: "ProjectLibre, MS Word, MS Excel and MS PowerPoint. The Handbook also mentions MS Project.",
    books: ["Project Management: The Managerial Process, 8th edition (Larson and Gray), which you are expected to buy","Radical Project Management (Rob Thomsett), recommended"],
    rule: "You need COMP6770 first."
  },
  COMP8230: {
    guide: "Session 1, 2026",
    teach: "Finding useful patterns in text, graphs, audio, video and sensor data. The 2026 version uses the Internet of Things and health sensing as its main examples, then moves to modern AI methods.",
    fresh: "The 2027 Handbook makes the literature review a group task and adds slides and a video presentation. Working well in a group is now a learning outcome.",
    classes: "2-hour lecture and 1-hour workshop each week, from week 1. Workshops use groups of up to four.",
    weeks: [
      [1,"Unstructured data in the Internet of Things","Types of unstructured data and what connected devices collect.",[0]],
      [2,"Personal health data","Wearables, activity recognition and privacy.",[1]],
      [3,"Millimetre wave radar","Sensing movement and health without cameras.",[2]],
      [4,"Localisation and tracking","Finding and following position from wireless signals.",[3]],
      [5,"Deep learning","Neural networks for images, sequences and signals.",[4]],
      [6,"Federated learning","Training across devices while the data stay private.",[5]],
      [7,"Large language models and agents","How they work, AI agents and effects on society.",[6]],
      [8,"Data fusion and multimodal models","Combining different types of data.",[7]],
      [9,"Weakly supervised learning","Learning from cheap or imperfect labels.",[8]],
      [10,"Multiple instance learning","Learning when only a group of items has a label.",[9]],
      [11,"Bags with multiple views","Combining several descriptions of grouped data.",[9]],
      [12,"Advanced topic","Not named in the guide.",[]],
      [13,"Unit review","Summary of the whole unit.",[]]
    ],
    tasks: [
      "Choose methods for a given problem, plan how to explore it and write a report.",
      "A report and presentation on how industry uses unstructured data mining.",
      "Group review of research on one unit topic, with slides and a video."
    ],
    can: ["Explain the main concepts and algorithms","Choose the right method for a real problem","Explain how data mining supports decisions","Present and analyse results","Work well in a group"],
    tools: "The guide names no required software",
    books: ["No set textbook. Readings come with the lectures."],
    rule: "You need COMP6200 first."
  },
  STAT8150: {
    guide: "Session 1, 2026",
    teach: "Bayesian analysis from the basics to full regression models, and how it differs from classical statistics. There is a strong focus on computing, including Gibbs and Metropolis sampling.",
    fresh: "No content changes in the 2027 Handbook. The assessments were simplified in 2026: two reports became one, worth 20%. It is also listed online for Session 1.",
    classes: "2-hour lecture each week and SGTA classes from week 2.",
    weeks: [
      [1,"Introduction to Bayesian analysis","Prior, data and posterior, and the difference from classical methods.",[0]],
      [2,"Setting priors","Conjugate, improper and Jeffreys priors.",[1]],
      [3,"One-parameter models","Binomial and Poisson models, posteriors and inference.",[2]],
      [4,"Monte Carlo methods","Using simulation to estimate averages and probabilities.",[3]],
      [5,"Multi-parameter models","The normal model, inference for mean and variance, and posterior predictive checks.",[4]],
      [6,"Hierarchical modelling","Sharing information between groups.",[5]],
      [7,"MCMC, part 1","Gibbs sampling and checking convergence.",[6]],
      [8,"MCMC, part 2","Metropolis sampling and tuning.",[7]],
      [9,"Bayesian linear regression","Regression with priors and full uncertainty.",[8]],
      [10,"Bayesian generalised linear models","Counts and yes or no outcomes.",[9]],
      [11,"Model comparison","Bayes factors, cross-validation and information criteria.",[10]],
      [12,"Frequentist properties","How Bayesian methods behave over repeated samples.",[11]]
    ],
    tasks: [
      "A report on a Bayesian analysis that shows you understand priors, posteriors and what they mean.",
      "A recorded presentation that applies Bayesian methods to real data.",
      "Formal exam on the whole unit."
    ],
    can: ["Explain Bayesian ideas to people who aren't experts","Build one-parameter and multi-parameter models","Do Bayesian estimation and testing","Use modern software to support real decisions"],
    tools: "R and RStudio",
    books: ["A First Course in Bayesian Statistical Methods (Peter Hoff)","A Student's Guide to Bayesian Statistics (Ben Lambert)","Statistical Rethinking (Richard McElreath)","Bayesian Data Analysis, 3rd edition (Gelman and others)"],
    rule: "You need STAT6191 first (or an equivalent the Handbook lists)."
  },
  COMP8851: {
    guide: "Session 1, 2026",
    teach: "Your final project, worth 20 credit points. You either do an internship with a company or a project supervised by a lecturer. You plan it, build it, consider its ethics, then report and present.",
    fresh: "The entry rule is easier in 2027: 30 credit points of 8000-level COMP units, down from 40.",
    classes: "No weekly content. Internships have a weekly consultation and internal projects have a weekly lecture for support.",
    note: "There is no weekly topic list, so these are the main stages of the project.",
    weeks: [
      [1,"Get started","Internal project: hear about the projects and choose. In Session 2, 2026 students listed up to three choices. Internship: the company signs the form and you start work there in person.",[0]],
      [4,"Project initiation","Present your purpose, goals and first plan, early enough to get useful feedback. The week is approximate.",[0,1]],
      [8,"Planning and development","Present your detailed plan and progress so far. The week is approximate.",[2]],
      [13,"Project completion","Individual report and in-person presentation, with a demo where it fits. The week is approximate.",[3,4]]
    ],
    tasks: [
      "An overview of the project: purpose, goals and first plan.",
      "Your detailed plan and development to date, in a format that suits the project.",
      "An individual report and an in-person presentation, with a demonstration where it fits."
    ],
    can: ["Judge what you gained from the project","Consider ethics in IT work","Use what you learned in earlier units","Explore career options"],
    tools: "Depends on your project. Work is submitted through iLearn.",
    books: ["No set textbook."],
    rule: "You need 30 credit points of 8000-level COMP units first."
  },
  COMP6350: {
    guide: "Session 2, 2026",
    teach: "How modern databases work and how to build them. You design a database, create it, and write SQL for business problems using MySQL.",
    fresh: "No changes in the 2027 Handbook, and none planned in the 2026 guide.",
    classes: "2-hour lecture and 2-hour workshop each week, from week 1.",
    note: "The public guide has no weekly list. The schedule is in iLearn. These are the topics the official description covers.",
    weeks: [
      [0,"Relational model","Tables, keys, relationships and rules that keep data correct.",[]],
      [0,"Database design","Modelling a business, drawing the design and organising tables well.",[]],
      [0,"SQL","Creating tables, querying, joining, grouping and changing data.",[]],
      [0,"Programming with databases","Using SQL inside programs and database applications.",[]],
      [0,"Client and server systems","The parts of a database management system and how they work together.",[]]
    ],
    tasks: [
      "Individual work: design and build a database for a given field.",
      "Group work: improve a database design and its implementation.",
      "Formal exam on the whole unit."
    ],
    can: ["Program database tasks in SQL","Use professional database tools","Explain how database systems work","Design and build small database applications"],
    tools: "MySQL Community Server and MySQL Workbench",
    books: ["Database Systems, 6th edition (Connolly and Begg)"],
    rule: "No prerequisite."
  },
  STAT6190: {
    guide: "Session 1, 2026",
    teach: "A broad start in statistics with R: summarising data, probability, regression, hypothesis tests and analysis of variance, with reports you can reproduce.",
    fresh: "No changes in the 2027 Handbook. The final take-home assignment was replaced by an in-class data analysis with a realistic client scenario.",
    classes: "2-hour workshop and 2-hour SGTA class each week. You read the material before class.",
    weeks: [
      [1,"Statistical learning and R","Research questions, populations, samples, data types and summaries.",[]],
      [2,"Random variables and distributions","Normal and binomial distributions.",[]],
      [3,"Statistical inference","Sampling distributions and the idea of a hypothesis test.",[]],
      [4,"Multiple regression","How to write and run a model.",[]],
      [5,"Multiple regression, continued","Assumptions, transformations and predictions.",[]],
      [6,"Review","Revision before the break.",[]],
      [7,"Types of tests","Parametric and non-parametric hypothesis tests.",[]],
      [8,"One continuous variable","One-sample t-test and Wilcoxon signed-rank test.",[]],
      [9,"One categorical variable","Chi-squared goodness of fit test.",[]],
      [10,"Two categorical variables","Chi-squared test of independence and Fisher's exact test.",[]],
      [11,"Comparing groups","Two-sample t-test, one-way ANOVA, Tukey's HSD, Mann-Whitney U and Kruskal-Wallis tests.",[]],
      [12,"Comparing groups, continued","More practice with the same tests.",[]],
      [13,"Two factors","Two-way ANOVA.",[]]
    ],
    tasks: [
      "Analyse and solve set problems, under supervision.",
      "Act as a consultant: analyse a client's data and write a reproducible report in class."
    ],
    can: ["Solve problems with probability and sampling","Build and check linear models","Choose the right test","Summarise data with numbers and charts","Write reproducible reports"],
    tools: "R and RStudio",
    books: ["Introduction to the Practice of Statistics (David Moore)"],
    rule: "No prerequisite."
  },
  COMP6010: {
    guide: "Session 1, 2026",
    teach: "Programming from the beginning: how programs run, variables, conditions, loops, functions, collections and files.",
    fresh: "The 2027 outcomes add ethical programming and responsible use of computing resources.",
    classes: "A lecture and an SGTA class each week, from week 1.",
    weeks: [
      [1,"Introduction, variables and expressions","How a program runs and how it stores values.",[]],
      [2,"Variables and operators","Arithmetic, comparison and logic.",[]],
      [3,"Conditions and strings","Making decisions and working with text.",[]],
      [4,"Loops","Repeating work with for and while.",[]],
      [5,"Functions","Splitting a program into reusable parts.",[]],
      [6,"Lists","Storing and using many values.",[]],
      [7,"Lists and unit testing","More with lists, and checking that code works.",[]],
      [8,"Dictionaries","Storing values by key.",[]],
      [9,"Dictionaries, continued","Solving larger problems with dictionaries.",[]],
      [10,"Classes","Grouping data and behaviour together.",[]],
      [11,"Files, input and output","Reading and writing files.",[]],
      [12,"Programming practices","Clean, readable and tested code.",[]],
      [13,"Revision","Preparing for the module quiz.",[]]
    ],
    tasks: [
      "Supervised coding test on the first half of the unit.",
      "Solve a real-life problem with what you've learned.",
      "Supervised coding quiz on the whole unit."
    ],
    can: ["Use variables, operators, logic and control structures","Use functions and collections","Turn algorithms into programs","Test, debug and program responsibly","Solve problems with algorithms"],
    tools: "The guide names no required software",
    books: ["The guide names no textbook"],
    rule: "No prerequisite."
  },
  COMP6200: {
    guide: "Session 2, 2026",
    teach: "The core tools of data science: charts, prediction models, regression, classification and clustering, and how to judge results on real data.",
    fresh: "The 2027 outcomes add ethical considerations. The 2026 guide says some content was being refined to make it clearer.",
    classes: "2-hour lecture and 2-hour practical most weeks, from week 1.",
    note: "The public guide has no weekly list. The schedule is in iLearn. These are the topics the official description covers.",
    weeks: [
      [0,"Showing data","Charts and summaries that help you understand a dataset.",[]],
      [0,"Prediction models","Building models that predict a value or a category.",[]],
      [0,"Evaluation","Testing models fairly and comparing them.",[]],
      [0,"Regression","Predicting numbers.",[]],
      [0,"Classification","Predicting categories.",[]],
      [0,"Clustering","Finding groups without labels.",[]]
    ],
    tasks: [
      "Analyse datasets with Python and machine learning, and report your findings.",
      "Process and analyse data with Python and basic statistics.",
      "Formal exam on the whole unit."
    ],
    can: ["Choose the right analysis for a problem","Interpret and summarise results","Present findings in speech and writing","Discuss wider effects, including ethics"],
    tools: "Python and Orange",
    books: ["The guide names no textbook"],
    rule: "No prerequisite."
  }
};
