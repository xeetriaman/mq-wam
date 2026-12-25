// Study topics, in the week order of Macquarie's 2026 unit guides.
// Each topic: [week, title, what to know, job skill to try, link name, link].
// Ticks are saved by position, so add new topics at the end of a list and never reorder.
var PM = "https://opentextbc.ca/projectmanagement/chapter/chapter-", PC = "https://www.probabilitycourse.com/", BR = "https://www.bayesrulesbook.com/chapter-",
  R4 = "https://r4ds.hadley.nz/", SK = "https://scikit-learn.org/stable/modules/", W = "https://en.wikipedia.org/wiki/";
var LEARN = {
  STAT6191: [
    [1, "Probability and sets", "Unions, intersections, conditional probability and independence.", "Work out the chance a customer buys two products, from a small sales table.", "Khan Academy: statistics and probability", "https://www.khanacademy.org/math/statistics-probability"],
    [2, "Random variables", "Discrete or continuous, and how joint, marginal and conditional distributions connect.", "Describe daily shop sales as a random variable and plot it.", "Wikipedia: joint distributions", W + "Joint_probability_distribution"],
    [3, "Common distributions", "When to use binomial, Poisson, normal and exponential, with their mean and variance.", "Pick a distribution for calls per hour at a help desk and say why.", "Probability Course: special distributions", PC + "chapter3/3_1_5_special_discrete_distr.php"],
    [4, "Convergence", "Law of large numbers, central limit theorem and the types of convergence.", "Simulate averages in R and watch them settle as the sample grows.", "Probability Course: convergence", PC + "chapter7/7_2_0_convergence_of_random_variables.php"],
    [5, "Estimators", "Bias, variance, mean squared error, and the method of moments.", "Compare the mean and median as estimates of a typical house price.", "Probability Course: evaluating estimators", PC + "chapter8/8_2_1_evaluating_estimators.php"],
    [6, "Likelihood", "The data are fixed and the parameter varies. Know the log-likelihood and the score.", "Plot the likelihood of a website's sign-up rate from 10 visits.", "Wikipedia: likelihood", W + "Likelihood_function"],
    [7, "Maximum likelihood", "Differentiate the log-likelihood, solve for zero, then use its large-sample properties.", "Estimate a machine's failure rate from its breakdown times.", "Probability Course: maximum likelihood", PC + "chapter8/8_2_3_max_likelihood_estimation.php"],
    [8, "Confidence intervals", "Minimum variance estimators, and what a 95% interval does and does not mean.", "Report an average with its interval in one sentence a manager understands.", "Probability Course: confidence intervals", PC + "chapter8/8_3_0_interval_estimation.php"],
    [9, "Hypothesis tests", "Null and alternative, p-values, type I and II errors, and power.", "Decide whether a new web page really gets more clicks than the old one.", "Probability Course: hypothesis testing", PC + "chapter8/8_4_1_intro.php"],
    [10, "Likelihood ratio tests", "Compare two models by the ratio of their maximised likelihoods.", "Test whether adding one variable improves a simple model.", "Probability Course: likelihood ratio tests", PC + "chapter8/8_4_5_likelihood_ratio_tests.php"],
    [11, "Bayes' theorem", "Prior times likelihood gives the posterior, up to a constant.", "Update the chance that an email is spam after seeing one word.", "Bayes Rules!: Bayes' rule", BR + "2"],
    [12, "Priors and credible intervals", "Conjugate priors, maximum a posteriori estimates, and how credible and confidence intervals differ.", "Combine last year's sales with this month's data into one estimate.", "Probability Course: credible intervals", PC + "chapter9/9_1_9_bayesian_interval_estimation.php"]
  ],
  COMP6179: [
    [1, "R, RStudio, Git and Quarto", "Set up projects, run code, commit changes and render a document.", "Put one small analysis on GitHub with a clear README.", "R for Data Science: introduction", R4 + "intro"],
    [2, "R basics and control flow", "Vectors, lists, functions, if statements and loops.", "Write a function that cleans one messy column.", "Advanced R: control flow", "https://adv-r.hadley.nz/control-flow.html"],
    [3, "Tidy and transform data", "filter, mutate, summarise, group_by, and pivoting between wide and long.", "Turn a messy spreadsheet into one tidy table.", "R for Data Science: tidy data", R4 + "data-tidy"],
    [4, "Charts with ggplot2", "Map variables to position, colour and shape, then layer the chart.", "Make one chart that answers one business question.", "R for Data Science: visualisation", R4 + "data-visualize"],
    [5, "Iteration with purrr", "Use map functions in place of copied code.", "Read 12 monthly files into one table with a single line.", "R for Data Science: iteration", R4 + "iteration"],
    [6, "Databases from R", "Connect with DBI and let dbplyr write the SQL.", "Pull a summary from a database without downloading all of it.", "R for Data Science: databases", R4 + "databases"],
    [7, "Write an R package", "Functions, documentation, tests and package structure.", "Package two functions you reuse, with help pages.", "R Packages: the whole game", "https://r-pkgs.org/whole-game.html"],
    [8, "Markdown", "Headings, lists, links, tables and code blocks.", "Write a README that a new teammate could follow.", "Markdown Guide: basic syntax", "https://www.markdownguide.org/basic-syntax/"],
    [9, "Reproducible reports", "Mix text and code so results update when the data changes.", "Build a monthly report that refreshes in one click.", "R for Data Science: Quarto", R4 + "quarto"],
    [10, "Quarto presentations", "Make slides in revealjs and beamer from the same source.", "Present a project in five slides.", "Quarto: presentations", "https://quarto.org/docs/presentations/"],
    [11, "Storytelling with data", "One message per chart, a clear title, and less clutter.", "Rewrite a chart title so that it states the finding.", "R for Data Science: communication", R4 + "communication"],
    [12, "Web scraping with rvest", "Select page elements, extract the text, and respect site rules.", "Collect a public table and note the site's terms.", "R for Data Science: web scraping", R4 + "webscraping"]
  ],
  COMP6210: [
    [1, "What makes data big", "Volume, velocity and variety, and why one computer isn't enough.", "List what a supermarket collects in one day and how fast.", "IBM: big data", "https://www.ibm.com/think/topics/big-data"],
    [2, "Organising big data", "Relational or NoSQL, and how document databases store records.", "Model a customer and their orders as one MongoDB document.", "MongoDB manual: introduction", "https://www.mongodb.com/docs/manual/introduction/"],
    [3, "Curating big data", "Cleaning, linking and enriching raw data so people can trust it.", "Write five quality checks for a customer table.", "Wikipedia: data curation", W + "Data_curation"],
    [4, "Cloud computing", "Infrastructure, platform and software as a service, and scaling out.", "Explain to a manager when the cloud is cheaper than a server.", "NIST: definition of cloud computing", "https://csrc.nist.gov/pubs/sp/800/145/final"],
    [5, "MapReduce", "Trace the map, shuffle and reduce steps by hand.", "Write word count as map and reduce steps in Python.", "Wikipedia: MapReduce", W + "MapReduce"],
    [6, "Big data platforms", "What Hadoop, Spark and Dask each do.", "Run the same summary in pandas and in Dask.", "Dask: 10-minute guide", "https://docs.dask.org/en/stable/10-minutes-to-dask.html"],
    [7, "High-dimensional data", "Why distance stops being useful as columns grow.", "Drop weak columns and check whether results hold.", "Wikipedia: curse of dimensionality", W + "Curse_of_dimensionality"],
    [8, "Indexing", "How tree indexes such as the R-tree skip most of the data.", "Time a database query before and after adding an index.", "Wikipedia: R-tree", W + "R-tree"],
    [9, "Searching", "Range queries and nearest neighbour search.", "Find the five closest stores to an address.", "Wikipedia: nearest neighbour search", W + "Nearest_neighbor_search"],
    [10, "Divide and conquer", "Split the space, solve each part, then merge across the border.", "Find the closest pair of delivery points.", "Wikipedia: closest pair of points", W + "Closest_pair_of_points_problem"],
    [11, "Grid decomposition", "Cut space into cells so each machine handles a few.", "Group ride pickups into map squares.", "Wikipedia: geohash", W + "Geohash"]
  ],
  COMP6770: [
    [1, "Project management basics", "What a project is, its life cycle, and what makes IT projects different.", "Describe a past group assignment as a project, with a start, a goal and an end.", "Project Management: life cycle", PM + "3-the-project-life-cycle-phases-project-management/"],
    [2, "Scope", "Requirements, scope statement, work breakdown structure and scope creep.", "Break a small website into a work breakdown structure.", "Project Management: scope", PM + "9-scope-planning-project-management/"],
    [3, "Schedule", "Network diagrams, critical path, slack and Gantt charts.", "Find the critical path for a five-task plan by hand.", "Project Management: schedule", PM + "10-project-schedule-planning-project-management/"],
    [4, "Cost", "Estimating methods, budgets and earned value.", "Work out from earned value whether a project is over budget.", "Project Management: budget", PM + "12-budget-planning-project-management/"],
    [5, "Quality", "Planning, assurance and control, and the cost of poor quality.", "Write a checklist for approving a new dashboard.", "Project Management: quality", PM + "14-quality-planning-project-management/"],
    [6, "Integration", "How the plans fit together, and how changes get approved.", "Draft a one-page change request.", "Project Management: planning overview", PM + "8-overview-of-project-planning-project-management/"],
    [7, "People and teams", "Roles, responsibility charts, motivation and conflict.", "Make a responsibility chart for your next group assignment.", "Project Management: resources", PM + "11-resource-planning-project-management/"],
    [8, "Communications", "Who needs what, how often, and by which channel.", "Write a five-line weekly status update.", "Project Management: communications", PM + "15-communications-planning-project-management/"],
    [9, "Risk", "Identify, rank by likelihood and impact, then choose a response.", "Fill in a risk register with five real risks.", "Project Management: risk", PM + "16-risk-management-planning-project-management/"],
    [10, "Procurement", "Build or buy, contract types and choosing a supplier.", "Compare two software quotes on more than price.", "Project Management: procurement", PM + "13-procurement-management-project-management/"],
    [11, "Stakeholders", "Map power and interest, then plan how to keep each group on side.", "Map the stakeholders of a change at your workplace.", "Project Management: stakeholders", PM + "5-project-stakeholders-project-management/"]
  ],
  COMP8107: [
    [1, "Statistical learning", "Prediction or inference, overfitting, and the bias and variance trade-off.", "Explain overfitting to a friend using exam practice as the example.", "Free book: An Introduction to Statistical Learning", "https://www.statlearning.com/"],
    [2, "Linear regression", "Fit, read coefficients, check residuals and spot collinearity.", "Predict rent from size and suburb, then explain one coefficient.", "scikit-learn: linear models", SK + "linear_model.html"],
    [3, "Resampling", "Cross-validation and the bootstrap give honest error estimates.", "Compare two models with 10-fold cross-validation.", "Tidy Modeling with R: resampling", "https://www.tmwr.org/resampling"],
    [4, "Selection and regularisation", "What ridge and lasso do to coefficients, and how to choose the penalty.", "Cut a 30-column model down to the few that matter.", "scikit-learn: ridge and lasso", SK + "linear_model.html#ridge-regression-and-classification"],
    [5, "Exploratory analysis", "Look at spread, gaps, outliers and relationships before modelling.", "Write three findings from a dataset before fitting anything.", "R for Data Science: exploring data", R4 + "EDA"],
    [6, "Logistic regression and metrics", "Odds, thresholds, precision, recall and ROC curves.", "Choose a threshold for a fraud alert and defend it.", "scikit-learn: model metrics", SK + "model_evaluation.html"],
    [7, "Linear discriminant analysis", "Its assumptions, and how it also reduces dimensions.", "Separate customer groups on one 2D plot.", "scikit-learn: LDA and QDA", SK + "lda_qda.html"],
    [8, "QDA and naive Bayes", "When curved boundaries help, and what naive assumes.", "Build a quick text classifier for reviews.", "scikit-learn: naive Bayes", SK + "naive_bayes.html"],
    [10, "Trees and ensembles", "Splits, pruning, bagging, random forests and boosting.", "Beat a simple model with a random forest, and check the gain is real.", "scikit-learn: ensembles", SK + "ensemble.html"],
    [12, "PCA and clustering", "Find structure without labels, and choose the number of groups.", "Segment customers and give each group a plain name.", "scikit-learn: clustering", SK + "clustering.html"]
  ],
  COMP8210: [
    [1, "Big data overview", "The path from collecting data to using it.", "Sketch the data flow behind a food delivery app.", "Free book: Mining of Massive Datasets", "http://www.mmds.org/"],
    [2, "MongoDB", "Documents, collections, queries and aggregation.", "Answer three questions with an aggregation pipeline.", "MongoDB manual", "https://www.mongodb.com/docs/manual/introduction/"],
    [3, "Neo4j graphs", "Nodes, relationships, and when a graph beats tables.", "Draw a social network as nodes and links.", "Neo4j: getting started", "https://neo4j.com/docs/getting-started/"],
    [4, "Cypher queries", "Match patterns, filter and follow paths.", "Find friends of friends in one query.", "Neo4j: Cypher manual", "https://neo4j.com/docs/cypher-manual/current/introduction/"],
    [5, "Snowflake", "Storage kept apart from compute, and virtual warehouses.", "Explain why two teams can query at once without slowing down.", "Snowflake: key concepts", "https://docs.snowflake.com/en/user-guide/intro-key-concepts"],
    [6, "Databricks", "What a lakehouse is, and how raw data becomes ready to use.", "Plan bronze, silver and gold tables for sales data.", "Databricks: lakehouse", "https://docs.databricks.com/aws/en/lakehouse/"],
    [7, "Power BI", "Data model, measures and clear dashboards.", "Build a one-page sales dashboard for your portfolio.", "Microsoft: Power BI overview", "https://learn.microsoft.com/en-us/power-bi/fundamentals/power-bi-overview"],
    [8, "Google data and AI", "What BigQuery does, and how it charges.", "Query a public dataset with SQL.", "Google: BigQuery introduction", "https://cloud.google.com/bigquery/docs/introduction"],
    [9, "AutoML", "What it automates, and what still needs your judgement.", "Compare an AutoML result with a model you built.", "Wikipedia: AutoML", W + "Automated_machine_learning"]
  ],
  COMP8240: [
    [1, "Empirical research", "Form a question, reproduce earlier work and report it honestly.", "Pick one paper with public code and data that you could reproduce.", "The Turing Way: reproducible research", "https://book.the-turing-way.org/"],
    [2, "Cloud and Colab", "Run notebooks on a remote machine and keep results.", "Share a notebook that runs first time for someone else.", "Google Colab", "https://colab.research.google.com/"],
    [3, "LaTeX", "Structure, figures, equations and references.", "Typeset a one-page report with one figure and one citation.", "Learn LaTeX: lesson 1", "https://www.learnlatex.org/en/lesson-01"],
    [4, "Git and the Linux shell", "Branch, commit, merge, and move around by command line.", "Fix a mistake by going back to an earlier commit.", "Software Carpentry: Git", "https://swcarpentry.github.io/git-novice/"],
    [5, "Gather and curate data", "Sources, licences, consent and documentation.", "Write a short data sheet: source, licence, gaps.", "Wikipedia: data curation", W + "Data_curation"],
    [7, "Data analysis in Python", "pandas selection, grouping, joins and plots.", "Answer five questions about one dataset with pandas.", "pandas: tutorials", "https://pandas.pydata.org/docs/getting_started/intro_tutorials/"],
    [8, "Messy data", "Missing values, duplicates, odd formats and noisy text.", "Clean a messy file and log every change.", "pandas: missing data", "https://pandas.pydata.org/docs/user_guide/missing_data.html"],
    [9, "Annotation and surveys", "Clear labelling rules, and agreement between labellers.", "Label 50 comments with a friend and compare answers.", "Label Studio: guide", "https://labelstud.io/guide/"],
    [11, "Information extraction", "Pull names, dates and facts out of text into a table.", "Extract company names from 20 job ads.", "spaCy: linguistic features", "https://spacy.io/usage/linguistic-features"]
  ],
  COMP8770: [
    [1, "The project manager's role", "Types of projects, and why IT projects often fail.", "Read about one failed IT project and name the main cause.", "Project Management: framework", PM + "4-framework-for-project-management-project-management/"],
    [2, "Define the project", "Goal, deliverables, limits and priorities.", "Write a half-page project definition.", "Project Management: scope", PM + "9-scope-planning-project-management/"],
    [3, "Selection, time and cost", "Choose projects, then estimate top down and bottom up.", "Estimate one task both ways and compare.", "Project Management: budget", PM + "12-budget-planning-project-management/"],
    [4, "DSDM and agile", "Fix time and cost, flex features, and use MoSCoW priorities.", "Sort ten features into must, should, could and won't.", "DSDM handbook", "https://www.agilebusiness.org/dsdm-project-framework.html"],
    [5, "Shorten a project", "Crash the critical path, and know the cost of each day saved.", "Find the cheapest way to save two days.", "Wikipedia: critical path method", W + "Critical_path_method"],
    [6, "Risk management", "Assess, respond, plan a fallback and watch for triggers.", "Write a fallback plan for a teammate leaving mid-project.", "Project Management: risk", PM + "16-risk-management-planning-project-management/"],
    [8, "Leadership and teams", "How teams form, handle conflict and make decisions.", "Run a 15-minute meeting with an agenda and actions.", "Project Management: resources", PM + "11-resource-planning-project-management/"],
    [9, "Outsourcing and closure", "Virtual teams, contracts, audits and lessons learned.", "Hold a lessons-learned chat after your next group task.", "Project Management: procurement", PM + "13-procurement-management-project-management/"],
    [10, "Progress and politics", "Track with earned value, and handle competing interests.", "Explain a delay to a sponsor, with a way forward.", "Wikipedia: earned value", W + "Earned_value_management"]
  ],
  COMP8230: [
    [1, "Unstructured data and sensors", "Text, images, audio and signals, and what connected devices collect.", "List the unstructured data your phone makes in a day.", "Wikipedia: Internet of things", W + "Internet_of_things"],
    [2, "Personal health data", "Detect activity from wearables, with privacy in mind.", "Export your step data and find one pattern.", "Wikipedia: activity recognition", W + "Activity_recognition"],
    [3, "Radar sensing", "How radio waves measure distance, speed and breathing.", "Explain why radar can protect privacy better than a camera.", "Wikipedia: radar", W + "Radar"],
    [4, "Indoor positioning", "Track location from WiFi, Bluetooth and other signals.", "Suggest how a store could use it fairly.", "Wikipedia: indoor positioning", W + "Indoor_positioning_system"],
    [5, "Deep learning", "Layers, training, and networks for images and sequences.", "Train a small image classifier in a notebook.", "Free book: Dive into Deep Learning", "https://d2l.ai/chapter_introduction/index.html"],
    [6, "Federated learning", "Train across devices without moving the raw data.", "Explain how a hospital group could use it.", "Wikipedia: federated learning", W + "Federated_learning"],
    [7, "Language models and agents", "How large language models work, and where they go wrong.", "Test one model on ten questions and record its errors.", "Hugging Face: LLM course", "https://huggingface.co/learn/llm-course/chapter1/1"],
    [8, "Multimodal data", "Combine text, images and signals early or late.", "Suggest two data types that together beat either alone.", "Wikipedia: multimodal learning", W + "Multimodal_learning"],
    [9, "Weak supervision", "Learn from cheap, noisy labels when good ones are rare.", "Write three simple rules that label reviews.", "Wikipedia: weak supervision", W + "Weak_supervision"],
    [10, "Multiple instance learning", "Labels belong to a bag of items, and views can be combined.", "Explain how one label per scan can train a model.", "Wikipedia: multiple instance learning", W + "Multiple_instance_learning"]
  ],
  STAT8150: [
    [1, "Bayesian thinking", "Belief, data, updated belief. How it differs from p-values.", "Explain a weather forecast as updated belief.", "Bayes Rules!: chapter 1", BR + "1"],
    [2, "Priors", "Conjugate, improper and Jeffreys priors, and how much they matter.", "Try a weak and a strong prior on the same data.", "Bayes Rules!: conjugate families", BR + "5"],
    [3, "One-parameter models", "Beta-binomial and gamma-Poisson, by hand and in R.", "Estimate a click rate from a small test.", "Bayes Rules!: beta-binomial", BR + "3"],
    [4, "Monte Carlo", "Use random draws to estimate an average or a probability.", "Estimate the chance of going over budget by simulation.", "Bayes Rules!: approximating the posterior", BR + "6"],
    [5, "Normal model", "Learn mean and variance together, then check the fit.", "Predict next month's sales with a range.", "Bayes Rules!: posterior prediction", BR + "8"],
    [6, "Hierarchical models", "Groups share strength, so small groups get steadier estimates.", "Rank stores fairly when some have few sales.", "Bayes Rules!: hierarchical models", BR + "15"],
    [7, "Gibbs sampling", "Sample one parameter at a time, then check it has settled.", "Read a trace plot and say whether to trust it.", "Wikipedia: Gibbs sampling", W + "Gibbs_sampling"],
    [8, "Metropolis sampling", "Propose, accept or reject, and tune the step size.", "Code a tiny sampler in 20 lines of R.", "Bayes Rules!: MCMC under the hood", BR + "7"],
    [9, "Bayesian regression", "Coefficients become distributions, not single numbers.", "Report the chance that an effect is positive.", "Bayes Rules!: normal regression", BR + "9"],
    [10, "Generalised linear models", "Counts and yes or no outcomes, with the right link.", "Model daily complaints with Poisson regression.", "Bayes Rules!: Poisson regression", BR + "12"],
    [11, "Compare models", "Bayes factors, cross-validation and information criteria.", "Choose between two models and explain it simply.", "Bayes Rules!: evaluating models", BR + "10"],
    [12, "Frequentist properties", "How Bayesian answers behave as data grows.", "Check by simulation whether 95% intervals cover 95% of the time.", "Wikipedia: Bernstein–von Mises theorem", W + "Bernstein%E2%80%93von_Mises_theorem"]
  ],
  COMP8851: [
    [2, "Choose a project", "Internship or supervised project, with a goal you can finish in one session.", "Write three project ideas, each with a user and a dataset.", "The Turing Way: project design", "https://book.the-turing-way.org/"],
    [4, "Ethics in IT", "Privacy, consent, bias, and who could be harmed.", "List one harm your project could cause and how to reduce it.", "Australian Computer Society", "https://www.acs.org.au/"],
    [8, "Plan and track the work", "Milestones, version control and a weekly progress note.", "Set up a repo with a plan and a task board.", "Software Carpentry: Git", "https://swcarpentry.github.io/git-novice/"],
    [12, "Present and demo", "Problem, approach, result and next step, in that order.", "Record a three-minute demo and watch it back.", "R for Data Science: communication", R4 + "communication"],
    [13, "Reflect and look ahead", "What you learned, and which careers it points to.", "Turn the project into two resume lines with numbers.", "SEEK: interview advice", "https://www.seek.com.au/career-advice/category/interviews"]
  ]
};
var LIFE = [
  { id: "talk", name: "Communication", icon: "users", topics: [
    [0, "Explain it simply", "Say the point first, then the reason, without jargon.", "Explain one topic from this week to a friend in two minutes.", "Toastmasters: speaking tips", "https://www.toastmasters.org/resources/public-speaking-tips"],
    [0, "Write clear emails", "One purpose, a useful subject line and a clear ask.", "Rewrite an old email in half the words.", "Purdue: writing guide", "https://owl.purdue.edu/owl/general_writing/index.html"],
    [0, "Speak up in meetings", "Prepare one question or one idea beforehand.", "Say one thing in your next group meeting.", "Toastmasters: speaking tips", "https://www.toastmasters.org/resources/public-speaking-tips"]] },
  { id: "jobs", name: "Getting a job", icon: "brief", topics: [
    [0, "Tell a STAR story", "Situation, task, action, result, with a number at the end.", "Write three stories from study or work.", "SEEK: interview advice", "https://www.seek.com.au/career-advice/category/interviews"],
    [0, "Show your work", "A clean project with a README says more than a list of skills.", "Tidy one GitHub project so a stranger can follow it.", "Markdown Guide", "https://www.markdownguide.org/basic-syntax/"],
    [0, "Spot job scams", "Be wary of upfront payments, quick offers and chat-only recruiters.", "Check one job ad against the warning signs.", "Scamwatch: job scams", "https://www.scamwatch.gov.au/types-of-scams/jobs-and-employment-scams"]] },
  { id: "money", name: "Money in Australia", icon: "chart", topics: [
    [0, "Budget on casual pay", "Plan around a quiet week, not your best one.", "List your fixed costs and your lowest recent pay.", "Moneysmart: casual income", "https://moneysmart.gov.au/budgeting/managing-on-a-casual-income"],
    [0, "Understand super", "Your employer usually pays it on top of your wage.", "Log in and check that your last payment arrived.", "Moneysmart: super explained", "https://moneysmart.gov.au/how-super-works/superannuation"],
    [0, "Lodge a tax return", "Use myTax through myGov, and keep receipts for work costs.", "Link myGov to the ATO before July.", "ATO: lodge with myTax", "https://www.ato.gov.au/individuals-and-families/your-tax-return/how-to-lodge-your-tax-return/lodge-your-tax-return-online-with-mytax"]] },
  { id: "work", name: "Work rights and health", icon: "shield", topics: [
    [0, "Know your work rights", "Minimum pay and conditions apply to you on a student visa too.", "Match your pay slip to your hours and rate.", "Fair Work: international students", "https://www.fairwork.gov.au/tools-and-resources/fact-sheets/rights-and-obligations/international-students"],
    [0, "Find health help", "Know where to go for a GP, urgent care or advice.", "Save a nearby GP and your health cover number.", "Healthdirect", "https://www.healthdirect.gov.au/"]] },
  { id: "study", name: "Learning well", icon: "brain", topics: [
    [0, "Space your revision", "Short reviews over days beat one long night.", "Review today's topic again in two days, then in a week.", "Wikipedia: spaced repetition", W + "Spaced_repetition"],
    [0, "Focus in blocks", "Work 25 minutes, rest five, phone in another room.", "Do two blocks today on your hardest topic.", "Wikipedia: Pomodoro technique", W + "Pomodoro_Technique"]] }
];
