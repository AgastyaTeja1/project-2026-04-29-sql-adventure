import type { Puzzle } from '../../types'

export const CHAPTER2_SCHEMA = `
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

export const chapter2Puzzles: Puzzle[] = [
  {
    id: 'c2p1',
    chapterId: 'chapter-2',
    order: 1,
    title: 'Name Your Department',
    narrative:
      "We need to see the full picture. The department IDs are cryptic — I need actual department names alongside each employee. Time to join the data together.",
    task: "Get each employee's name and their department name (not the ID). Call the department name column 'department'. Order by department name, then by employee name.",
    canonicalSolution:
      "SELECT e.name, d.name AS department FROM employees e JOIN departments d ON e.department_id = d.id ORDER BY d.name, e.name",
    isOrdered: true,
    difficulty: 'intermediate',
    hints: [
      { level: 1, text: 'Use JOIN to combine data from two tables. Join on the column that links them.' },
      { level: 2, text: 'employees.department_id links to departments.id. Use table aliases (e, d) to keep it readable.' },
      { level: 3, text: "SELECT e.name, d.name AS department FROM employees e JOIN departments d ON e.department_id = d.id ORDER BY d.name, e.name" },
    ],
    successMessage: "Departments mapped. The Finance and Executive teams stand out.",
    xpReward: 150,
    sqlConcepts: ['JOIN', 'table aliases', 'ON condition'],
  },
  {
    id: 'c2p2',
    chapterId: 'chapter-2',
    order: 2,
    title: 'Transaction Audit',
    narrative:
      "A list of financial transactions has been uncovered. Each transaction is linked to an employee. Show every transaction with the responsible employee's name.",
    task: "Show all transactions with the employee's name. Include: employee name (as 'employee_name'), amount, category, tx_date. Order by tx_date descending.",
    canonicalSolution:
      "SELECT e.name AS employee_name, t.amount, t.category, t.tx_date FROM transactions t JOIN employees e ON t.employee_id = e.id ORDER BY t.tx_date DESC",
    isOrdered: true,
    difficulty: 'intermediate',
    hints: [
      { level: 1, text: 'transactions links to employees via employee_id.' },
      { level: 2, text: 'JOIN transactions to employees. Use aliases for clarity.' },
      { level: 3, text: "SELECT e.name AS employee_name, t.amount, t.category, t.tx_date FROM transactions t JOIN employees e ON t.employee_id = e.id ORDER BY t.tx_date DESC" },
    ],
    successMessage: "The most recent transactions are enormous. Something is very wrong here.",
    xpReward: 175,
    sqlConcepts: ['JOIN', 'multiple columns from joined table'],
  },
  {
    id: 'c2p3',
    chapterId: 'chapter-2',
    order: 3,
    title: 'Everyone Counts',
    narrative:
      "Some employees have zero transactions — they might be clean, or they might have covered their tracks. Show EVERY employee with their transaction count, even those with zero.",
    task: "List all employees with their transaction count (call it 'tx_count'). Include employees with 0 transactions. Order by tx_count descending, then by name.",
    canonicalSolution:
      "SELECT e.name, COUNT(t.id) AS tx_count FROM employees e LEFT JOIN transactions t ON t.employee_id = e.id GROUP BY e.id, e.name ORDER BY tx_count DESC, e.name",
    isOrdered: true,
    difficulty: 'intermediate',
    hints: [
      { level: 1, text: 'Use LEFT JOIN to include all rows from the left table even when there is no match.' },
      { level: 2, text: 'COUNT(t.id) counts non-NULL values — it returns 0 when there are no transactions.' },
      { level: 3, text: "SELECT e.name, COUNT(t.id) AS tx_count FROM employees e LEFT JOIN transactions t ON t.employee_id = e.id GROUP BY e.id, e.name ORDER BY tx_count DESC, e.name" },
    ],
    successMessage: "Alice Chen leads with 5 transactions. Most employees have zero. Focus on Alice.",
    xpReward: 200,
    sqlConcepts: ['LEFT JOIN', 'COUNT with NULL handling', 'GROUP BY'],
  },
  {
    id: 'c2p4',
    chapterId: 'chapter-2',
    order: 4,
    title: 'Big Spenders',
    narrative:
      "Transactions over $50,000 are considered high-risk and should have additional approval. Let's find which employees made these large transactions.",
    task: "Find distinct employees who made at least one transaction over $50,000. Show their name and email. Order by name.",
    canonicalSolution:
      "SELECT DISTINCT e.name, e.email FROM employees e JOIN transactions t ON t.employee_id = e.id WHERE t.amount > 50000 ORDER BY e.name",
    isOrdered: true,
    difficulty: 'intermediate',
    hints: [
      { level: 1, text: 'Join employees and transactions, then filter by amount.' },
      { level: 2, text: 'Use DISTINCT to avoid duplicate employees who have multiple large transactions.' },
      { level: 3, text: "SELECT DISTINCT e.name, e.email FROM employees e JOIN transactions t ON t.employee_id = e.id WHERE t.amount > 50000 ORDER BY e.name" },
    ],
    successMessage: "Alice Chen and Paul Wright. Two players, millions moved. The plot thickens.",
    xpReward: 200,
    sqlConcepts: ['DISTINCT', 'JOIN with WHERE filter'],
  },
  {
    id: 'c2p5',
    chapterId: 'chapter-2',
    order: 5,
    title: 'Clean Hands?',
    narrative:
      "Employees with NO financial transactions could be innocent — or very careful. Either way, we need to verify who has zero transaction history.",
    task: "Find all employees who have made NO transactions. Show their name and job_title. Order by name.",
    canonicalSolution:
      "SELECT e.name, e.job_title FROM employees e LEFT JOIN transactions t ON t.employee_id = e.id WHERE t.id IS NULL ORDER BY e.name",
    isOrdered: true,
    difficulty: 'intermediate',
    hints: [
      { level: 1, text: 'Use LEFT JOIN and then check for NULL in the right table to find non-matching rows.' },
      { level: 2, text: 'If t.id IS NULL after a LEFT JOIN, that employee has no transactions.' },
      { level: 3, text: "SELECT e.name, e.job_title FROM employees e LEFT JOIN transactions t ON t.employee_id = e.id WHERE t.id IS NULL ORDER BY e.name" },
    ],
    successMessage: "15 employees have zero transactions. Their alibis hold for now.",
    xpReward: 225,
    sqlConcepts: ['LEFT JOIN anti-join pattern', 'IS NULL'],
  },
  {
    id: 'c2p6',
    chapterId: 'chapter-2',
    order: 6,
    title: 'Department Totals',
    narrative:
      "We need to see which department has been moving the most money. Large outflows from a specific department are a red flag.",
    task: "Calculate the total transaction amount per department. Show department name and total (call it 'total_amount'). Order by total_amount descending.",
    canonicalSolution:
      "SELECT d.name, SUM(t.amount) AS total_amount FROM departments d JOIN employees e ON e.department_id = d.id JOIN transactions t ON t.employee_id = e.id GROUP BY d.id, d.name ORDER BY total_amount DESC",
    isOrdered: true,
    difficulty: 'intermediate',
    hints: [
      { level: 1, text: 'You need to join 3 tables: departments → employees → transactions.' },
      { level: 2, text: 'Use SUM(t.amount) and GROUP BY department.' },
      { level: 3, text: "SELECT d.name, SUM(t.amount) AS total_amount FROM departments d JOIN employees e ON e.department_id = d.id JOIN transactions t ON t.employee_id = e.id GROUP BY d.id, d.name ORDER BY total_amount DESC" },
    ],
    successMessage: "Finance moved $5 MILLION. Executive approved it. This is the smoking gun.",
    xpReward: 250,
    sqlConcepts: ['multi-table JOIN', 'SUM', 'GROUP BY with aggregation'],
  },
  {
    id: 'c2p7',
    chapterId: 'chapter-2',
    order: 7,
    title: 'Midnight Access',
    narrative:
      "The access logs show someone deleted financial records at 23:58. Accessing critical systems outside business hours is a major red flag. Who was working that late?",
    task: "Find all employees who accessed any system after 22:00 (10 PM). Show employee name, system, action, and log_timestamp. Order by log_timestamp.",
    canonicalSolution:
      "SELECT e.name, a.system, a.action, a.log_timestamp FROM access_logs a JOIN employees e ON a.employee_id = e.id WHERE strftime('%H', a.log_timestamp) >= '22' ORDER BY a.log_timestamp",
    isOrdered: true,
    difficulty: 'advanced',
    hints: [
      { level: 1, text: "SQLite's strftime function can extract parts of a datetime: strftime('%H', timestamp) gives the hour." },
      { level: 2, text: "Compare the extracted hour as a string: strftime('%H', log_timestamp) >= '22'" },
      { level: 3, text: "SELECT e.name, a.system, a.action, a.log_timestamp FROM access_logs a JOIN employees e ON a.employee_id = e.id WHERE strftime('%H', a.log_timestamp) >= '22' ORDER BY a.log_timestamp" },
    ],
    successMessage: "Alice Chen accessed financial records at 22:15, 22:47, then DELETED records at 23:58. Case is cracking!",
    xpReward: 275,
    sqlConcepts: ['strftime', 'datetime filtering', 'JOIN with WHERE'],
  },
  {
    id: 'c2p8',
    chapterId: 'chapter-2',
    order: 8,
    title: 'Wire Transfer Authority',
    narrative:
      "Access to the Wire Transfer System is extremely restricted. We need to know every employee who has touched it — any action counts.",
    task: "Find all distinct employees who accessed the 'Wire Transfer System'. Show their name and job_title. Order by name.",
    canonicalSolution:
      "SELECT DISTINCT e.name, e.job_title FROM employees e WHERE e.id IN (SELECT employee_id FROM access_logs WHERE system = 'Wire Transfer System') ORDER BY e.name",
    isOrdered: true,
    difficulty: 'intermediate',
    hints: [
      { level: 1, text: 'Use a subquery in WHERE with IN to filter employees.' },
      { level: 2, text: "SELECT employee_id FROM access_logs WHERE system = 'Wire Transfer System' gives you the IDs." },
      { level: 3, text: "SELECT DISTINCT e.name, e.job_title FROM employees e WHERE e.id IN (SELECT employee_id FROM access_logs WHERE system = 'Wire Transfer System') ORDER BY e.name" },
    ],
    successMessage: "Only Alice Chen and Jack Turner accessed the Wire Transfer System. The CEO authorized it.",
    xpReward: 250,
    sqlConcepts: ['subquery with IN', 'DISTINCT'],
  },
  {
    id: 'c2p9',
    chapterId: 'chapter-2',
    order: 9,
    title: 'High-Salary Departments',
    narrative:
      "Departments with higher average salaries tend to have more financial authority. Which departments have an average salary exceeding $120,000?",
    task: "Find departments where the average employee salary exceeds $120,000. Show department name and avg_salary (rounded to 2 decimal places). Order by avg_salary descending.",
    canonicalSolution:
      "SELECT d.name, ROUND(AVG(e.salary), 2) AS avg_salary FROM departments d JOIN employees e ON e.department_id = d.id GROUP BY d.id, d.name HAVING AVG(e.salary) > 120000 ORDER BY avg_salary DESC",
    isOrdered: true,
    difficulty: 'intermediate',
    hints: [
      { level: 1, text: 'Use HAVING to filter groups AFTER aggregation — like WHERE but for GROUP BY results.' },
      { level: 2, text: 'ROUND(value, 2) rounds to 2 decimal places.' },
      { level: 3, text: "SELECT d.name, ROUND(AVG(e.salary), 2) AS avg_salary FROM departments d JOIN employees e ON e.department_id = d.id GROUP BY d.id, d.name HAVING AVG(e.salary) > 120000 ORDER BY avg_salary DESC" },
    ],
    successMessage: "Executive ($297,500 avg) and Engineering ($124,571 avg). High authority, high risk.",
    xpReward: 250,
    sqlConcepts: ['HAVING', 'ROUND', 'AVG with filtering'],
  },
  {
    id: 'c2p10',
    chapterId: 'chapter-2',
    order: 10,
    title: 'The Convergence',
    narrative:
      "Detective, the net is closing. We need employees who BOTH initiated large transactions (over $100,000) AND accessed the Wire Transfer System. That's our primary suspect list.",
    task: "Find employees who made at least one transaction over $100,000 AND also accessed the 'Wire Transfer System'. Show their name and job_title. Order by name.",
    canonicalSolution:
      "SELECT DISTINCT e.name, e.job_title FROM employees e WHERE e.id IN (SELECT employee_id FROM transactions WHERE amount > 100000) AND e.id IN (SELECT employee_id FROM access_logs WHERE system = 'Wire Transfer System') ORDER BY e.name",
    isOrdered: true,
    difficulty: 'advanced',
    hints: [
      { level: 1, text: 'Use two IN subqueries combined with AND.' },
      { level: 2, text: 'One subquery for transactions > 100000, another for Wire Transfer System access.' },
      { level: 3, text: "SELECT DISTINCT e.name, e.job_title FROM employees e WHERE e.id IN (SELECT employee_id FROM transactions WHERE amount > 100000) AND e.id IN (SELECT employee_id FROM access_logs WHERE system = 'Wire Transfer System') ORDER BY e.name" },
    ],
    successMessage: "Only Alice Chen. CFO, wire transfer access, $5M moved. Chapter 2 complete — one more chapter to nail the case.",
    xpReward: 300,
    sqlConcepts: ['multiple subqueries', 'AND intersection', 'correlated filtering'],
  },
]
