import type { Puzzle } from '../../types'

export const CHAPTER1_SCHEMA = `
CREATE TABLE departments (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  budget REAL,
  floor_number INTEGER
);

INSERT INTO departments VALUES
  (1, 'Engineering', 1500000, 4),
  (2, 'Marketing', 800000, 3),
  (3, 'Finance', 600000, 2),
  (4, 'HR', 400000, 1),
  (5, 'Executive', 2000000, 5);

CREATE TABLE employees (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  department_id INTEGER REFERENCES departments(id),
  job_title TEXT,
  salary REAL,
  hire_date TEXT,
  status TEXT DEFAULT 'active'
);

INSERT INTO employees VALUES
  (1, 'Alice Chen', 'alice.chen@datacorp.com', 3, 'CFO', 185000, '2018-03-15', 'active'),
  (2, 'Bob Martinez', 'bob.m@datacorp.com', 1, 'Senior Engineer', 145000, '2019-07-22', 'active'),
  (3, 'Carol White', 'carol.w@datacorp.com', 2, 'Marketing Director', 135000, '2019-11-05', 'active'),
  (4, 'David Kim', 'david.k@datacorp.com', 3, 'Financial Analyst', 92000, '2020-02-14', 'active'),
  (5, 'Emma Johnson', 'emma.j@datacorp.com', 1, 'Software Engineer', 128000, '2020-05-30', 'active'),
  (6, 'Frank Liu', 'frank.l@datacorp.com', 3, 'Accountant', 78000, '2020-09-12', 'active'),
  (7, 'Grace Park', 'grace.p@datacorp.com', 4, 'HR Manager', 95000, '2021-01-08', 'active'),
  (8, 'Henry Walsh', 'henry.w@datacorp.com', 1, 'DevOps Engineer', 132000, '2021-03-20', 'active'),
  (9, 'Iris Patel', 'iris.p@datacorp.com', 2, 'Content Strategist', 85000, '2021-06-15', 'active'),
  (10, 'Jack Turner', 'jack.t@datacorp.com', 5, 'CEO', 320000, '2017-01-01', 'active'),
  (11, 'Karen Nguyen', 'karen.n@datacorp.com', 3, 'Senior Accountant', 98000, '2021-09-01', 'active'),
  (12, 'Liam Brooks', 'liam.b@datacorp.com', 1, 'Junior Engineer', 95000, '2022-01-10', 'active'),
  (13, 'Maya Singh', 'maya.s@datacorp.com', 2, 'SEO Specialist', 72000, '2022-03-15', 'active'),
  (14, 'Nathan Cole', 'nathan.c@datacorp.com', 4, 'HR Coordinator', 65000, '2022-06-01', 'active'),
  (15, 'Olivia Ross', 'olivia.r@datacorp.com', 1, 'Backend Engineer', 118000, '2022-08-22', 'active'),
  (16, 'Paul Wright', 'paul.w@datacorp.com', 5, 'COO', 275000, '2018-07-01', 'active'),
  (17, 'Quinn Davis', 'quinn.d@datacorp.com', 3, 'Junior Analyst', 68000, '2022-11-14', 'active'),
  (18, 'Rachel Green', 'rachel.g@datacorp.com', 2, 'Brand Manager', 105000, '2023-02-01', 'active'),
  (19, 'Sam Torres', 'sam.t@datacorp.com', 1, 'Frontend Engineer', 112000, '2023-04-15', 'active'),
  (20, 'Michael Brown', 'michael.b@datacorp.com', 1, 'ML Engineer', 142000, '2022-12-01', 'active');
`

export const chapter1Puzzles: Puzzle[] = [
  {
    id: 'c1p1',
    chapterId: 'chapter-1',
    order: 1,
    title: 'Meet the Suspects',
    narrative:
      "Detective, DataCorp's CFO just reported $5 million missing from the accounts. You've been granted emergency access to their employee database. First — let's see who we're dealing with.",
    task: 'Retrieve the complete employee roster. Select ALL columns from the employees table.',
    canonicalSolution: 'SELECT * FROM employees',
    isOrdered: false,
    difficulty: 'beginner',
    hints: [
      { level: 1, text: 'Use SELECT to retrieve data from a table.' },
      { level: 2, text: 'The asterisk (*) selects all columns.' },
      { level: 3, text: 'SELECT * FROM employees' },
    ],
    successMessage:
      '20 suspects identified. The investigation begins. Time to narrow down the list.',
    xpReward: 50,
    sqlConcepts: ['SELECT', 'FROM'],
  },
  {
    id: 'c1p2',
    chapterId: 'chapter-1',
    order: 2,
    title: 'Contact List',
    narrative:
      "Good work. Now I need a clean contact list to reach employees for questioning. We don't need all their personal details — just names and emails.",
    task: 'Select only the name and email columns from the employees table.',
    canonicalSolution: 'SELECT name, email FROM employees',
    isOrdered: false,
    difficulty: 'beginner',
    hints: [
      { level: 1, text: 'Instead of *, you can list specific column names separated by commas.' },
      { level: 2, text: 'SELECT column1, column2 FROM table' },
      { level: 3, text: 'SELECT name, email FROM employees' },
    ],
    successMessage: 'Contact list compiled. 20 employees ready to be interviewed.',
    xpReward: 50,
    sqlConcepts: ['SELECT specific columns'],
  },
  {
    id: 'c1p3',
    chapterId: 'chapter-1',
    order: 3,
    title: 'Active Personnel',
    narrative:
      "One employee was recently terminated — they'll have less access now, but they're still a person of interest. For now, let's focus on the currently active staff.",
    task: "Find all employees where status is 'active'. Return all their columns.",
    canonicalSolution: "SELECT * FROM employees WHERE status = 'active'",
    isOrdered: false,
    difficulty: 'beginner',
    hints: [
      { level: 1, text: 'Use WHERE to filter rows based on a condition.' },
      { level: 2, text: "Strings in SQL are wrapped in single quotes: 'active'" },
      { level: 3, text: "SELECT * FROM employees WHERE status = 'active'" },
    ],
    successMessage: '19 active employees. One was recently let go — keep that in mind.',
    xpReward: 75,
    sqlConcepts: ['WHERE', 'string comparison'],
  },
  {
    id: 'c1p4',
    chapterId: 'chapter-1',
    order: 4,
    title: 'Finance Under the Microscope',
    narrative:
      "The missing money was routed through Finance accounts. The Finance department has department_id = 3. Every person there needs to be investigated.",
    task: 'Find all employees in the Finance department (department_id = 3). Return all columns.',
    canonicalSolution: 'SELECT * FROM employees WHERE department_id = 3',
    isOrdered: false,
    difficulty: 'beginner',
    hints: [
      { level: 1, text: 'Use WHERE to filter by department_id.' },
      { level: 2, text: 'For numeric comparisons, no quotes are needed.' },
      { level: 3, text: 'SELECT * FROM employees WHERE department_id = 3' },
    ],
    successMessage: '5 Finance employees found. One of them might know more than they let on.',
    xpReward: 75,
    sqlConcepts: ['WHERE', 'numeric comparison'],
  },
  {
    id: 'c1p5',
    chapterId: 'chapter-1',
    order: 5,
    title: 'Follow the Money',
    narrative:
      "In financial crimes, the highest earners often have the most to gain — and the most access. Let's see who's at the top of the pay scale.",
    task: 'List employee names and salaries, sorted from highest salary to lowest.',
    canonicalSolution: 'SELECT name, salary FROM employees ORDER BY salary DESC',
    isOrdered: true,
    difficulty: 'beginner',
    hints: [
      { level: 1, text: 'Use ORDER BY to sort results.' },
      { level: 2, text: 'DESC means descending (highest first). ASC means ascending.' },
      { level: 3, text: 'SELECT name, salary FROM employees ORDER BY salary DESC' },
    ],
    successMessage: 'Jack Turner tops the chart at $320K. That executive lifestyle needs funding.',
    xpReward: 100,
    sqlConcepts: ['ORDER BY', 'DESC'],
  },
  {
    id: 'c1p6',
    chapterId: 'chapter-1',
    order: 6,
    title: 'Pattern Match',
    narrative:
      "An anonymous tip came in: \"Check the M's.\" Someone with a name starting with 'M' was seen accessing a server room at midnight. Find them.",
    task: "Find all employees whose name starts with the letter 'M'. Return all columns.",
    canonicalSolution: "SELECT * FROM employees WHERE name LIKE 'M%'",
    isOrdered: false,
    difficulty: 'beginner',
    hints: [
      { level: 1, text: 'Use LIKE for pattern matching with text.' },
      { level: 2, text: "The % wildcard matches any sequence of characters. 'M%' means starts with M." },
      { level: 3, text: "SELECT * FROM employees WHERE name LIKE 'M%'" },
    ],
    successMessage: "Two suspects: Maya Singh and Michael Brown. The net is tightening.",
    xpReward: 100,
    sqlConcepts: ['LIKE', 'wildcards', 'pattern matching'],
  },
  {
    id: 'c1p7',
    chapterId: 'chapter-1',
    order: 7,
    title: 'New Hires',
    narrative:
      "The CFO suspects an inside job. Insider attacks often come from newer employees who haven't built loyalty yet. Let's look at employees hired after January 1st, 2022.",
    task: "Find employees hired after '2022-01-01'. Show their name and hire_date, sorted by hire_date ascending.",
    canonicalSolution:
      "SELECT name, hire_date FROM employees WHERE hire_date > '2022-01-01' ORDER BY hire_date",
    isOrdered: true,
    difficulty: 'intermediate',
    hints: [
      { level: 1, text: 'Dates in SQLite are stored as text in YYYY-MM-DD format and can be compared with > < = operators.' },
      { level: 2, text: "Use WHERE hire_date > '2022-01-01' to filter by date." },
      { level: 3, text: "SELECT name, hire_date FROM employees WHERE hire_date > '2022-01-01' ORDER BY hire_date" },
    ],
    successMessage: '8 newer employees identified. Fresh faces, but are their hands clean?',
    xpReward: 125,
    sqlConcepts: ['date comparison', 'ORDER BY ASC'],
  },
  {
    id: 'c1p8',
    chapterId: 'chapter-1',
    order: 8,
    title: 'Department Census',
    narrative:
      "I need a headcount per department to understand the organizational structure. Large departments can hide activity better. Which departments have the most staff?",
    task: 'Count the number of employees in each department. Show department_id and the count (call it headcount), ordered by department_id.',
    canonicalSolution:
      'SELECT department_id, COUNT(*) AS headcount FROM employees GROUP BY department_id ORDER BY department_id',
    isOrdered: true,
    difficulty: 'intermediate',
    hints: [
      { level: 1, text: 'Use GROUP BY to group rows, and COUNT(*) to count rows per group.' },
      { level: 2, text: 'Use AS to give your count column an alias: COUNT(*) AS headcount' },
      { level: 3, text: 'SELECT department_id, COUNT(*) AS headcount FROM employees GROUP BY department_id ORDER BY department_id' },
    ],
    successMessage: 'Engineering has 7 employees. Finance has 5. Both worth watching.',
    xpReward: 150,
    sqlConcepts: ['GROUP BY', 'COUNT', 'AS alias'],
  },
  {
    id: 'c1p9',
    chapterId: 'chapter-1',
    order: 9,
    title: 'The Inner Circle',
    narrative:
      "High-level access to financial systems is usually restricted to top earners. Who are the three highest-paid employees? These are the most likely suspects with system access.",
    task: 'Find the 3 highest-paid employees. Show their name and salary.',
    canonicalSolution: 'SELECT name, salary FROM employees ORDER BY salary DESC LIMIT 3',
    isOrdered: true,
    difficulty: 'intermediate',
    hints: [
      { level: 1, text: 'Use LIMIT to restrict the number of rows returned.' },
      { level: 2, text: 'Combine ORDER BY DESC with LIMIT to get the top N.' },
      { level: 3, text: 'SELECT name, salary FROM employees ORDER BY salary DESC LIMIT 3' },
    ],
    successMessage: 'Jack Turner ($320K), Paul Wright ($275K), Alice Chen ($185K). The executive tier.',
    xpReward: 150,
    sqlConcepts: ['LIMIT', 'ORDER BY + LIMIT pattern'],
  },
  {
    id: 'c1p10',
    chapterId: 'chapter-1',
    order: 10,
    title: 'Above Average',
    narrative:
      "Embezzlement often involves people who have financial authority. Employees earning above the company average typically have elevated access privileges. Find them all.",
    task: 'Find all employees earning above the company average salary. Show name and salary, sorted by salary descending.',
    canonicalSolution:
      'SELECT name, salary FROM employees WHERE salary > (SELECT AVG(salary) FROM employees) ORDER BY salary DESC',
    isOrdered: true,
    difficulty: 'intermediate',
    hints: [
      { level: 1, text: 'Use a subquery inside WHERE to compute the average first.' },
      {
        level: 2,
        text: 'AVG(salary) calculates the average. Wrap it in a subquery: (SELECT AVG(salary) FROM employees)',
      },
      {
        level: 3,
        text: 'SELECT name, salary FROM employees WHERE salary > (SELECT AVG(salary) FROM employees) ORDER BY salary DESC',
      },
    ],
    successMessage:
      "Chapter 1 complete! 10 suspects earn above average. You've cracked the basics — now follow the money.",
    xpReward: 200,
    sqlConcepts: ['subqueries', 'AVG', 'scalar subquery'],
  },
]
