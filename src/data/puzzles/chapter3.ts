import type { Puzzle } from '../../types'

export const CHAPTER3_SCHEMA = `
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

CREATE TABLE transactions (
  id INTEGER PRIMARY KEY,
  employee_id INTEGER REFERENCES employees(id),
  amount REAL NOT NULL,
  category TEXT NOT NULL,
  description TEXT,
  tx_date TEXT NOT NULL,
  approved_by INTEGER REFERENCES employees(id)
);

INSERT INTO transactions VALUES
  (1, 1, 125000, 'Vendor Payment', 'Q1 consulting contract', '2023-01-15', 10),
  (2, 4, 8500, 'Software License', 'Analytics tool renewal', '2023-02-01', 1),
  (3, 11, 45000, 'Equipment', 'Server hardware upgrade', '2023-02-14', 1),
  (4, 6, 3200, 'Office Supplies', 'Printer and supplies', '2023-02-20', 11),
  (5, 1, 780000, 'Acquisition', 'Offshore shell company payment', '2023-03-05', 10),
  (6, 16, 95000, 'Consulting', 'Strategic advisory Q1', '2023-03-10', 10),
  (7, 4, 12000, 'Travel', 'Business trip expenses', '2023-03-22', 1),
  (8, 17, 4500, 'Training', 'CPA certification course', '2023-04-01', 11),
  (9, 1, 2100000, 'Capital Transfer', 'International wire - offshore', '2023-04-10', 10),
  (10, 11, 18000, 'Audit Services', 'External audit Q1', '2023-04-15', 1),
  (11, 6, 7800, 'Maintenance', 'Office renovation partial', '2023-05-01', 11),
  (12, 16, 55000, 'Marketing', 'Brand campaign Q2', '2023-05-12', 10),
  (13, 4, 9200, 'Software', 'ERP module upgrade', '2023-05-20', 1),
  (14, 17, 3100, 'Supplies', 'Stationery and misc', '2023-06-01', 11),
  (15, 1, 1950000, 'Capital Transfer', 'Final offshore transfer', '2023-06-15', 10);

CREATE TABLE access_logs (
  id INTEGER PRIMARY KEY,
  employee_id INTEGER REFERENCES employees(id),
  system TEXT NOT NULL,
  action TEXT NOT NULL,
  log_timestamp TEXT NOT NULL,
  ip_address TEXT
);

INSERT INTO access_logs VALUES
  (1, 1, 'Financial Records', 'READ', '2023-06-14 22:15:00', '192.168.1.45'),
  (2, 1, 'Financial Records', 'WRITE', '2023-06-14 22:47:00', '192.168.1.45'),
  (3, 10, 'Financial Records', 'APPROVE', '2023-06-14 23:01:00', '10.0.0.1'),
  (4, 4, 'Financial Records', 'READ', '2023-06-15 09:30:00', '192.168.1.88'),
  (5, 11, 'Financial Records', 'READ', '2023-06-15 09:45:00', '192.168.1.90'),
  (6, 1, 'Wire Transfer System', 'EXECUTE', '2023-06-15 10:02:00', '192.168.1.45'),
  (7, 10, 'Wire Transfer System', 'APPROVE', '2023-06-15 10:05:00', '10.0.0.1'),
  (8, 2, 'Code Repository', 'PUSH', '2023-06-15 10:30:00', '192.168.1.22'),
  (9, 5, 'Code Repository', 'MERGE', '2023-06-15 11:00:00', '192.168.1.55'),
  (10, 6, 'Accounting System', 'WRITE', '2023-06-15 14:00:00', '192.168.1.66'),
  (11, 11, 'Accounting System', 'WRITE', '2023-06-15 14:30:00', '192.168.1.90'),
  (12, 1, 'Financial Records', 'DELETE', '2023-06-15 23:58:00', '10.0.0.99'),
  (13, 16, 'Executive Dashboard', 'READ', '2023-06-16 08:00:00', '10.0.0.2'),
  (14, 17, 'Accounting System', 'READ', '2023-06-16 09:15:00', '192.168.1.77'),
  (15, 4, 'Wire Transfer System', 'READ', '2023-06-16 10:00:00', '192.168.1.88');
`

export const chapter3Puzzles: Puzzle[] = [
  {
    id: 'c3p1',
    chapterId: 'chapter-3',
    order: 1,
    title: 'Salary Rankings',
    narrative:
      "We need to rank ALL employees by salary to understand the power hierarchy. Window functions let us rank without losing any rows.",
    task: "Rank all employees by salary (highest = rank 1). Show name, salary, and salary_rank using ROW_NUMBER(). Order by salary_rank.",
    canonicalSolution:
      "SELECT name, salary, ROW_NUMBER() OVER (ORDER BY salary DESC) AS salary_rank FROM employees ORDER BY salary_rank",
    isOrdered: true,
    difficulty: 'advanced',
    hints: [
      { level: 1, text: 'Window functions use OVER() to define the window. ROW_NUMBER() gives unique sequential numbers.' },
      { level: 2, text: 'ROW_NUMBER() OVER (ORDER BY salary DESC) assigns rank 1 to the highest salary.' },
      { level: 3, text: "SELECT name, salary, ROW_NUMBER() OVER (ORDER BY salary DESC) AS salary_rank FROM employees ORDER BY salary_rank" },
    ],
    successMessage: "Jack Turner is #1. Window functions give us a whole new view.",
    xpReward: 300,
    sqlConcepts: ['window functions', 'ROW_NUMBER', 'OVER'],
  },
  {
    id: 'c3p2',
    chapterId: 'chapter-3',
    order: 2,
    title: 'Top Earner Per Department',
    narrative:
      "In each department, the top earner has the most authority. We need the #1 earner in every department — this time using RANK() partitioned by department.",
    task: "Show only the top earner in each department. Use RANK() partitioned by department. Show department_id, name, salary, and rank. Include only rank = 1 rows. Order by department_id.",
    canonicalSolution:
      "SELECT department_id, name, salary, rank FROM (SELECT department_id, name, salary, RANK() OVER (PARTITION BY department_id ORDER BY salary DESC) AS rank FROM employees) WHERE rank = 1 ORDER BY department_id",
    isOrdered: true,
    difficulty: 'advanced',
    hints: [
      { level: 1, text: 'PARTITION BY divides rows into groups for the window function.' },
      { level: 2, text: 'RANK() OVER (PARTITION BY department_id ORDER BY salary DESC) ranks within each department.' },
      { level: 3, text: "SELECT department_id, name, salary, rank FROM (SELECT department_id, name, salary, RANK() OVER (PARTITION BY department_id ORDER BY salary DESC) AS rank FROM employees) WHERE rank = 1 ORDER BY department_id" },
    ],
    successMessage: "5 department leaders identified. Every one of them has elevated access.",
    xpReward: 325,
    sqlConcepts: ['RANK', 'PARTITION BY', 'subquery with window function'],
  },
  {
    id: 'c3p3',
    chapterId: 'chapter-3',
    order: 3,
    title: 'Running Total',
    narrative:
      "The transactions show a disturbing pattern. Calculate a running total to see how the stolen amount accumulated over time.",
    task: "Show each transaction's tx_date, amount, and a running total (called 'running_total') of all amounts ordered by tx_date. Include only transactions by employee_id = 1 (Alice Chen). Order by tx_date.",
    canonicalSolution:
      "SELECT tx_date, amount, SUM(amount) OVER (ORDER BY tx_date ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS running_total FROM transactions WHERE employee_id = 1 ORDER BY tx_date",
    isOrdered: true,
    difficulty: 'advanced',
    hints: [
      { level: 1, text: 'Use SUM() as a window function with ORDER BY to get a running total.' },
      { level: 2, text: 'SUM(amount) OVER (ORDER BY tx_date) gives the cumulative sum.' },
      { level: 3, text: "SELECT tx_date, amount, SUM(amount) OVER (ORDER BY tx_date ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS running_total FROM transactions WHERE employee_id = 1 ORDER BY tx_date" },
    ],
    successMessage: "$125K → $905K → $3M → $4.95M. The evidence of systematic theft is undeniable.",
    xpReward: 350,
    sqlConcepts: ['SUM as window function', 'ROWS BETWEEN', 'running total pattern'],
  },
  {
    id: 'c3p4',
    chapterId: 'chapter-3',
    order: 4,
    title: 'Suspicious Categories',
    narrative:
      "Let's classify transactions by risk level. Small amounts might be cover, but 'Capital Transfer' and 'Acquisition' are always high risk.",
    task: "Categorize each transaction: 'HIGH RISK' if amount > 500000 or category = 'Capital Transfer', 'MEDIUM RISK' if amount > 10000, otherwise 'LOW RISK'. Show description, amount, category, and risk_level. Order by amount DESC.",
    canonicalSolution:
      "SELECT description, amount, category, CASE WHEN amount > 500000 OR category = 'Capital Transfer' THEN 'HIGH RISK' WHEN amount > 10000 THEN 'MEDIUM RISK' ELSE 'LOW RISK' END AS risk_level FROM transactions ORDER BY amount DESC",
    isOrdered: true,
    difficulty: 'intermediate',
    hints: [
      { level: 1, text: 'Use CASE WHEN ... THEN ... WHEN ... THEN ... ELSE ... END to create conditional labels.' },
      { level: 2, text: "CASE WHEN amount > 500000 OR category = 'Capital Transfer' THEN 'HIGH RISK'..." },
      { level: 3, text: "SELECT description, amount, category, CASE WHEN amount > 500000 OR category = 'Capital Transfer' THEN 'HIGH RISK' WHEN amount > 10000 THEN 'MEDIUM RISK' ELSE 'LOW RISK' END AS risk_level FROM transactions ORDER BY amount DESC" },
    ],
    successMessage: "5 HIGH RISK transactions totaling over $5M. All approved by the same person.",
    xpReward: 275,
    sqlConcepts: ['CASE WHEN', 'conditional expressions', 'OR in conditions'],
  },
  {
    id: 'c3p5',
    chapterId: 'chapter-3',
    order: 5,
    title: 'Email Domain Analysis',
    narrative:
      "Our forensics team says some transactions were initiated from external email accounts. Let's extract email domains to check for anomalies.",
    task: "Extract the email domain from each employee's email (everything after '@'). Show name, email, and domain. Order by domain, then name.",
    canonicalSolution:
      "SELECT name, email, substr(email, instr(email, '@') + 1) AS domain FROM employees ORDER BY domain, name",
    isOrdered: true,
    difficulty: 'intermediate',
    hints: [
      { level: 1, text: 'SQLite has substr() to extract a substring, and instr() to find a character position.' },
      { level: 2, text: "instr(email, '@') gives the position of @. substr(email, pos + 1) gets everything after it." },
      { level: 3, text: "SELECT name, email, substr(email, instr(email, '@') + 1) AS domain FROM employees ORDER BY domain, name" },
    ],
    successMessage: "All emails from datacorp.com — except the external IP from last night. That's the smoking gun.",
    xpReward: 275,
    sqlConcepts: ['substr', 'instr', 'string functions'],
  },
  {
    id: 'c3p6',
    chapterId: 'chapter-3',
    order: 6,
    title: 'Years of Service',
    narrative:
      "Long-tenured employees know the system better than anyone. Calculate each employee's years of service — the veteran insiders are the most capable of hiding evidence.",
    task: "Calculate years of service for each employee (from hire_date to '2024-01-01'). Show name, hire_date, and years_of_service (as integer). Order by years_of_service DESC.",
    canonicalSolution:
      "SELECT name, hire_date, CAST((julianday('2024-01-01') - julianday(hire_date)) / 365 AS INTEGER) AS years_of_service FROM employees ORDER BY years_of_service DESC",
    isOrdered: true,
    difficulty: 'advanced',
    hints: [
      { level: 1, text: "SQLite's julianday() converts dates to Julian day numbers for arithmetic." },
      { level: 2, text: "(julianday('2024-01-01') - julianday(hire_date)) / 365 gives approximate years." },
      { level: 3, text: "SELECT name, hire_date, CAST((julianday('2024-01-01') - julianday(hire_date)) / 365 AS INTEGER) AS years_of_service FROM employees ORDER BY years_of_service DESC" },
    ],
    successMessage: "Jack Turner: 7 years. Alice Chen: 5 years. Long enough to know every loophole.",
    xpReward: 300,
    sqlConcepts: ['julianday', 'date arithmetic', 'CAST'],
  },
  {
    id: 'c3p7',
    chapterId: 'chapter-3',
    order: 7,
    title: 'CTE Investigation',
    narrative:
      "Common Table Expressions (CTEs) let us build complex queries step by step. Use a CTE to find the average transaction amount, then identify which transactions are 3x above that average.",
    task: "Using a CTE named 'avg_tx', calculate the average transaction amount. Then find all transactions where amount > 3 * avg_amount. Show description, amount, and category. Order by amount DESC.",
    canonicalSolution:
      "WITH avg_tx AS (SELECT AVG(amount) AS avg_amount FROM transactions) SELECT t.description, t.amount, t.category FROM transactions t, avg_tx WHERE t.amount > 3 * avg_tx.avg_amount ORDER BY t.amount DESC",
    isOrdered: true,
    difficulty: 'advanced',
    hints: [
      { level: 1, text: 'WITH cte_name AS (SELECT ...) defines a CTE. Then reference it in the main query.' },
      { level: 2, text: 'WITH avg_tx AS (SELECT AVG(amount) AS avg_amount FROM transactions) gives you a reusable result.' },
      { level: 3, text: "WITH avg_tx AS (SELECT AVG(amount) AS avg_amount FROM transactions) SELECT t.description, t.amount, t.category FROM transactions t, avg_tx WHERE t.amount > 3 * avg_tx.avg_amount ORDER BY t.amount DESC" },
    ],
    successMessage: "3 transactions are 3x above average. All classified as 'Capital Transfer'. This is the embezzlement.",
    xpReward: 350,
    sqlConcepts: ['CTE', 'WITH clause', 'cross-join with single-row CTE'],
  },
  {
    id: 'c3p8',
    chapterId: 'chapter-3',
    order: 8,
    title: 'The Approval Chain',
    narrative:
      "Every large transaction needs approval. Who approved Alice Chen's suspicious transfers? And who approved THOSE approvals? Use a self-join to trace the approval chain.",
    task: "Show Alice Chen's transactions with the approver's name (call it 'approved_by_name'). Show transaction description, amount, and approved_by_name. Order by amount DESC.",
    canonicalSolution:
      "SELECT t.description, t.amount, approver.name AS approved_by_name FROM transactions t JOIN employees initiator ON t.employee_id = initiator.id JOIN employees approver ON t.approved_by = approver.id WHERE initiator.name = 'Alice Chen' ORDER BY t.amount DESC",
    isOrdered: true,
    difficulty: 'advanced',
    hints: [
      { level: 1, text: 'You need to join the employees table TWICE — once for the initiator, once for the approver.' },
      { level: 2, text: "JOIN employees initiator ON t.employee_id = initiator.id — then JOIN employees approver ON t.approved_by = approver.id" },
      { level: 3, text: "SELECT t.description, t.amount, approver.name AS approved_by_name FROM transactions t JOIN employees initiator ON t.employee_id = initiator.id JOIN employees approver ON t.approved_by = approver.id WHERE initiator.name = 'Alice Chen' ORDER BY t.amount DESC" },
    ],
    successMessage: "Every single one of Alice's transactions was approved by Jack Turner (the CEO). This is a conspiracy.",
    xpReward: 375,
    sqlConcepts: ['self-join', 'joining same table twice', 'join on different columns'],
  },
  {
    id: 'c3p9',
    chapterId: 'chapter-3',
    order: 9,
    title: 'The Full Profile',
    narrative:
      "Build the complete criminal profile. For each suspect (employee_id 1 and 10), show a summary using advanced aggregation. The final confrontation is near.",
    task: "For employees with id IN (1, 10): show their name, total_transactions (count), total_amount (sum of their transactions, or 0 if none), and max_single_tx. Order by total_amount DESC.",
    canonicalSolution:
      "SELECT e.name, COUNT(t.id) AS total_transactions, COALESCE(SUM(t.amount), 0) AS total_amount, COALESCE(MAX(t.amount), 0) AS max_single_tx FROM employees e LEFT JOIN transactions t ON t.employee_id = e.id WHERE e.id IN (1, 10) GROUP BY e.id, e.name ORDER BY total_amount DESC",
    isOrdered: true,
    difficulty: 'advanced',
    hints: [
      { level: 1, text: 'Use LEFT JOIN so employees with 0 transactions still appear. Use COALESCE to handle NULLs.' },
      { level: 2, text: 'COALESCE(SUM(t.amount), 0) returns 0 when there are no transactions (SUM returns NULL).' },
      { level: 3, text: "SELECT e.name, COUNT(t.id) AS total_transactions, COALESCE(SUM(t.amount), 0) AS total_amount, COALESCE(MAX(t.amount), 0) AS max_single_tx FROM employees e LEFT JOIN transactions t ON t.employee_id = e.id WHERE e.id IN (1, 10) GROUP BY e.id, e.name ORDER BY total_amount DESC" },
    ],
    successMessage: "Alice: $4.96M moved in 5 transactions. Jack: $0 directly (he approved everything). Classic conspiracy.",
    xpReward: 375,
    sqlConcepts: ['COALESCE', 'LEFT JOIN aggregation', 'IN filter'],
  },
  {
    id: 'c3p10',
    chapterId: 'chapter-3',
    order: 10,
    title: 'Case Closed',
    narrative:
      "This is it, Detective. The final query. Produce the complete evidence report: every suspicious action by employee id 1 (Alice Chen) — transactions, system access, and her manager. The DA needs everything in one result.",
    task: "Create a unified evidence report for Alice Chen (id = 1). Using UNION ALL, combine: (1) rows from transactions with action_type='TRANSACTION', description, and amount as value; (2) rows from access_logs with action_type='SYSTEM_ACCESS', action as description, and 0 as value. Add employee name from a CTE. Order by action_type, value DESC.",
    canonicalSolution:
      "WITH alice AS (SELECT id, name FROM employees WHERE id = 1) SELECT alice.name, 'TRANSACTION' AS action_type, t.description, t.amount AS value FROM transactions t, alice WHERE t.employee_id = alice.id UNION ALL SELECT alice.name, 'SYSTEM_ACCESS' AS action_type, a.action AS description, 0 AS value FROM access_logs a, alice WHERE a.employee_id = alice.id ORDER BY action_type, value DESC",
    isOrdered: true,
    difficulty: 'advanced',
    hints: [
      { level: 1, text: 'UNION ALL combines result sets from multiple SELECT statements. Column counts and types must match.' },
      { level: 2, text: 'Define Alice in a CTE, then use it in both parts of the UNION ALL.' },
      { level: 3, text: "WITH alice AS (SELECT id, name FROM employees WHERE id = 1) SELECT alice.name, 'TRANSACTION' AS action_type, t.description, t.amount AS value FROM transactions t, alice WHERE t.employee_id = alice.id UNION ALL SELECT alice.name, 'SYSTEM_ACCESS' AS action_type, a.action AS description, 0 AS value FROM access_logs a, alice WHERE a.employee_id = alice.id ORDER BY action_type, value DESC" },
    ],
    successMessage: "🎉 CASE CLOSED! Alice Chen and Jack Turner embezzled $4,960,000 using 5 transactions and 4 system access events. SQL skills: LEGENDARY. You've completed SQL Adventure!",
    xpReward: 500,
    sqlConcepts: ['UNION ALL', 'CTE', 'combining multiple queries', 'cross-join with CTE'],
  },
]
