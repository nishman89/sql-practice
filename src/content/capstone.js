/* ---------- Capstone project ----------
   From the Sparta Global "SQL Project v3" brief. Done in the learner's own SQL Server, MySQL or SQLite, not in this site.
   Expected results come from the project's answer sheet (checked against Northwind). Model answers stay with trainers. */
const CAP_Q = (n, task, check, revise) => `<li class="cap-q" data-testid="capstone-q-${n.replace('.','-')}"><div class="cap-n">${n}</div><div><p>${task}</p>${check?`<div class="cap-check"><b>Check your answer</b>${check}</div>`:''}${revise?`<p class="cap-revise">Revise: ${revise}</p>`:''}</div></li>`;
const REV = (id, title) => `<a href="#/lesson/${id}">${title}</a>`;

const CAPSTONE_HTML = `
<p class="lede">Bring everything together on a real database: design and build tables of your own, then answer business questions about Northwind. This project is done in <strong>your own copy of SQL Server, MySQL or SQLite</strong>, not in this website.</p>

<section class="cap-before" data-testid="capstone-before">
  <h2>Before you start</h2>
  <p>You'll need SQL Server, MySQL or SQLite on your computer, with the Northwind database loaded. If you haven't done that yet, follow one of the <a href="#/install" data-testid="capstone-install-link">Install on your computer</a> guides first:</p>
  <ul class="plain">
    <li><strong>🪟 SQL Server with Docker and VS Code</strong>: Windows or Mac, with Northwind ready to use</li>
    <li><strong>🪟 SQL Server on Windows</strong> with SSMS</li>
    <li><strong>🐬 MySQL</strong> on Windows or Mac with MySQL Workbench, or in Docker</li>
    <li><strong>🪶 SQLite</strong> with DB Browser for SQLite: the quickest set-up, using the same Northwind as this site</li>
  </ul>
  <p>You're ready when this query returns ten customers in your own tool:</p>
  ${DIFF({sqlite:'SELECT CompanyName, City FROM Customers LIMIT 10;', mysql:'USE northwind;\nSELECT CompanyName, City FROM Customers LIMIT 10;', tsql:'USE Northwind;\nSELECT TOP 10 CompanyName, City FROM Customers;'})}
  ${TIP('Ask your trainer whether your course uses SQL Server, MySQL or SQLite. Any of them is fine for this project, but use the same one throughout. In SQLite, one question (2.9) works a little differently, as it explains.')}
</section>

<h2 class="dot">What you'll hand in</h2>
<table class="mini"><tr><th>File</th><th>Contains</th></tr>
<tr><td><code>exercise1.sql</code></td><td>Your <code>CREATE TABLE</code> and <code>INSERT</code> statements for exercise 1</td></tr>
<tr><td><code>exercise1-erd.png</code> (or PDF)</td><td>Your ERD for question 1.3, with a few sentences explaining your design</td></tr>
<tr><td><code>exercise2.sql</code></td><td>One query per question in exercise 2, each with a comment above it, such as <code>-- Question 2.1</code></td></tr>
<tr><td><code>exercise3.sql</code> (optional)</td><td>Your answers to the optional stretch questions in exercise 3, in the same style</td></tr>
<tr><td><code>exercise4.sql</code> (optional)</td><td>Your answers to the optional advanced exercise 4, in the same style</td></tr></table>
<p>Your trainer will tell you how to submit them, for example in a GitHub repository. Make sure every script runs from top to bottom without errors.</p>

<h2 class="dot">Exercise 1: Spartans and courses</h2>
<p class="cap-when">Do this after <strong>Unit 1: Foundations</strong>.</p>
<ol class="cap-list">
${CAP_Q('1.1', 'Write the SQL statements to create two tables:<br><strong>Course</strong>: the courses at Sparta Global, with a course ID (for example <code>TECH 200</code>), course name (for example <em>C# Development</em>), trainer and start date. Add any other columns you think are useful.<br><strong>Spartan</strong>: fictional Spartans, with an ID, title, first name, middle name (optional) and last name, plus a <strong>foreign key</strong> to the Course table. Add any other columns you think are useful.', 'Each table has a primary key, sensible data types, <code>NOT NULL</code> on the columns that must have a value, and the foreign key from Spartan to Course.', `${REV('build','Creating tables')}, ${REV('datatypes','Data types')}`)}
${CAP_Q('1.2', 'Write the SQL statements to add some fictional Spartans and courses to your tables.', 'Add at least three courses and enough Spartans that every course has someone on it. Run <code>SELECT * FROM</code> each table to check, and try adding a Spartan on a course that doesn\'t exist: your foreign key should stop it. (In SQLite, run <code>PRAGMA foreign_keys = ON;</code> first if it doesn\'t.)', REV('changedata','Inserting, updating and deleting data'))}
${CAP_Q('1.3', 'A real academy has many trainers and many courses, each course runs many times (an <em>instance</em> of a course, such as the October intake), and each instance can be taught by several trainers. How could your database be improved to model this? Draw an <strong>ERD</strong> of your design.', 'Use crow\'s foot notation. Where two things have a many-to-many relationship, such as course instances and trainers, you\'ll need a junction table in between. The easiest way is the <a href="#/erd-maker" data-testid="capstone-erd-maker">ERD maker</a> on this site: write the <code>CREATE TABLE</code> statements for your design, arrange the tables and download the diagram. You can also use <a href="https://app.diagrams.net/" target="_blank" rel="noopener">draw.io</a>, Lucidchart or paper.', REV('erd','Entity relationship diagrams'))}
</ol>

<h2 class="dot">Exercise 2: Northwind queries</h2>
<p class="cap-when">Do this after <strong>Unit 6: Going further</strong>.</p>
<ol class="cap-list">
${CAP_Q('2.1', 'List all customers in either Paris or London. Include the customer ID, company name and address fields (address, city, postal code and country).', '<strong>8 rows</strong>, from AROUT (Around the Horn, London) to SPECD (Spécialités du monde, Paris).', `${REV('operators','Operators')} (IN)`)}
${CAP_Q('2.2', 'List all products stored in bottles.', '<strong>12 rows</strong>, starting with Chang (24 - 12 oz bottles) and Aniseed Syrup (12 - 550 ml bottles). Look closely at Chartreuse verte: "750 cc per bottle".', REV('wildcards','Wildcards'))}
${CAP_Q('2.3', 'Repeat question 2.2, but add the supplier\'s name and country.', '<strong>12 rows</strong>. Chang and Aniseed Syrup are both from Exotic Liquids, UK.', REV('innerjoin','Inner joins'))}
${CAP_Q('2.4', 'Show how many products there are in each category. Include the category name, and list the category with the most products first.', '<strong>8 rows</strong>: Confections 13, then Beverages, Condiments and Seafood with 12 each, Dairy Products 10, Grains/Cereals 7, Meat/Poultry 6 and Produce 5.', `${REV('groupby','GROUP BY')}, ${REV('innerjoin','Inner joins')}`)}
${CAP_Q('2.5', 'List all UK employees, joining their title of courtesy, first name and last name into one column. Also include their city.', '<strong>4 rows</strong>: Mr. Steven Buchanan, Mr. Michael Suyama, Mr. Robert King and Ms. Anne Dodsworth, all in London.', REV('concat','Concatenation'))}
${CAP_Q('2.6', 'Count how many orders have a freight amount greater than 100.00 and either USA or UK as the ship country.', '<strong>49</strong>.', `${REV('aggregates','Aggregate functions')}, ${REV('operators','Operators')}`)}
${CAP_Q('2.7', 'Find the order line in Order Details with the highest discount <em>amount</em> (unit price × quantity × discount). Show the order ID of the order it belongs to, and the discount amount.', 'Two order lines tie on <strong>$2,108.00</strong>: orders <strong>10353</strong> and <strong>10372</strong>. Show both. (Don\'t sort by the discount <em>rate</em>: 154 lines tie at 25%.)', `${REV('arithmetic','Arithmetic operators')}, ${REV('distinct','Removing duplicates and limiting results')}`)}
${CAP_Q('2.8', 'Create a view that lists every employee and who they report to. Then query the view.', '<strong>9 rows</strong>. Five people report to Andrew Fuller and three to Steven Buchanan. Andrew Fuller reports to nobody, so if he\'s missing, think about which kind of join keeps him. Sort the rows in the query that reads the view: SQL Server doesn\'t allow <code>ORDER BY</code> inside a view.', `${REV('views','Views')}, ${REV('leftjoin','Left joins')}`)}
${CAP_Q('2.9', '<strong>🪟 SQL Server or 🐬 MySQL:</strong> create a stored procedure called <code>CustomerTotalFreightAmount</code> that takes a customer ID as a parameter and returns that customer\'s total freight amount (from the Orders table). Run it for customer <code>ALFKI</code>.<br><strong>🪶 SQLite</strong> has no stored procedures, so instead create a view called <code>CustomerTotalFreightAmount</code> that shows each customer ID with its total freight, then query it for <code>ALFKI</code>. Add a comment explaining how a stored procedure would do the same job differently.', 'A total of <strong>225.58</strong>. To see what you made: in SSMS, expand Northwind → Programmability → Stored Procedures; in VS Code, refresh the connection; in MySQL Workbench, expand northwind → Stored Procedures in the Schemas panel; in DB Browser for SQLite, look under Views on the Database Structure tab.', `${REV('procedures','Stored procedures')}, ${REV('views','Views')}`)}
${CAP_Q('2.10', 'Create an index called <code>idx_orders_shipcountry</code> on the ShipCountry column of Orders. Then show the query plan for <code>SELECT OrderID, ShipCountry FROM Orders WHERE ShipCountry = \'UK\'</code> and check the index is used.', 'The plan uses <strong>idx_orders_shipcountry</strong>. In 🪶 SQLite, <code>EXPLAIN QUERY PLAN</code> shows <em>SEARCH Orders USING COVERING INDEX idx_orders_shipcountry</em>; in 🐬 MySQL, <code>EXPLAIN</code> shows it in the <em>key</em> column; in 🪟 SQL Server, the execution plan shows an <em>Index Seek</em> on it. In a comment, say why searching with the index is faster than scanning the table.', REV('indexes','Indexes'))}
</ol>

<h2 class="dot">Exercise 3: Stretch questions (optional)</h2>
<p class="cap-when">Do this after <strong>Unit 6: Going further</strong>.</p>
<div class="cap-optional" data-testid="capstone-stretch"><b>Optional extra practice.</b> These questions cover topics from Units 2 to 6 that exercise 2 doesn't test: <code>HAVING</code>, subqueries, <code>CASE</code>, missing values, dates and text, joining three or more tables, <code>DISTINCT</code> and paging through results. They're recommended for everyone who wants more practice, but they aren't needed to complete the project. Each one works in SQLite, MySQL and SQL Server; the reminders at the end of this page show where the dialects differ.</div>
<ol class="cap-list">
${CAP_Q('3.1', 'Find the categories whose average product price is more than 30.00. For each, show the category name, how many products it has, its cheapest and most expensive price, and its average price rounded to 2 decimal places. List the highest average first.', '<strong>3 rows</strong>: Meat/Poultry (6 products, 7.45 to 123.79, average <strong>54.01</strong>), Beverages (12 products, 4.50 to 263.50, average 37.98) and Produce (5 products, 10.00 to 53.00, average 32.37). If you get 8 rows, think about the difference between <code>WHERE</code> and <code>HAVING</code>.', `${REV('having','HAVING')}, ${REV('aggregates','Aggregate functions')}, ${REV('arithmetic','Arithmetic operators')}`)}
${CAP_Q('3.2', 'List the products that cost more than the average price of all products, most expensive first. Show the product name and unit price. Don\'t type the average in: work it out inside your query.', '<strong>25 rows</strong> (the average is 28.87). Côte de Blaye is first at <strong>263.50</strong>, and Uncle Bob\'s Organic Dried Pears is last at 30.00.', REV('subwhere','Subqueries in WHERE'))}
${CAP_Q('3.3', 'Which customers have never placed an order? Show the customer ID and company name. Try to solve it two different ways.', '<strong>2 rows</strong>: <strong>FISSA</strong> (FISSA Fabrica Inter. Salchichas S.A.) and <strong>PARIS</strong> (Paris spécialités). <code>NOT EXISTS</code>, <code>NOT IN</code> and a <code>LEFT JOIN</code> that keeps only the unmatched rows all work.', `${REV('exists','EXISTS and NOT EXISTS')}, ${REV('leftjoin','Left joins')}`)}
${CAP_Q('3.4', 'For each employee, show their full name, how many orders they handled, and what percentage of all orders that is, rounded to 1 decimal place. Most orders first.', '<strong>9 rows</strong>. Margaret Peacock is first with <strong>156 orders, 18.8%</strong>; Steven Buchanan is last with 42 orders, 5.1%. If every percentage is a whole number or 0, see the reminder about dividing whole numbers below.', `${REV('subfrom','Subqueries in FROM and SELECT')}, ${REV('arithmetic','Arithmetic operators')}`)}
${CAP_Q('3.5', 'Give every product a stock status: <em>Out of stock</em> when it has no units in stock, <em>Reorder</em> when its units in stock are below its reorder level, and <em>In stock</em> otherwise. Then count how many products have each status.', '<strong>3 rows</strong>: In stock <strong>55</strong>, Reorder 17 and Out of stock 5. The order of the <code>WHEN</code>s matters: a product with no stock is also below its reorder level.', `${REV('case','CASE statements')}, ${REV('groupby','GROUP BY')}`)}
${CAP_Q('3.6', 'List the customers in Germany with their fax number, showing <em>No fax</em> where the fax number is missing. Then, in a second query, count how many customers in the whole table have no fax number.', '<strong>11 rows</strong>, three of which show <em>No fax</em>: Königlich Essen, Morgenstern Gesundkost and QUICK-Stop. In the whole table, <strong>22</strong> customers have no fax. (<code>= NULL</code> finds nothing: use <code>IS NULL</code>.)', REV('nulls','Working with NULL values'))}
${CAP_Q('3.7', 'List every different product that customer ALFKI has ever ordered, with its category name. Show each product only once, in alphabetical order.', '<strong>11 rows</strong>, from Aniseed Syrup (Condiments) to Vegie-spread (Condiments). You\'ll need four tables: Orders, Order Details, Products and Categories. If a product appears twice, you\'ve forgotten <code>DISTINCT</code>.', `${REV('multijoin','Table aliases and multiple joins')}, ${REV('distinct','Removing duplicates and limiting results')}`)}
${CAP_Q('3.8', 'For each year, show how many orders were placed and how many different customers placed them.', '<strong>3 rows</strong>: 1996, <strong>152 orders from 67 customers</strong>; 1997, 408 from 86; 1998, 270 from 81.', `${REV('datesstrings','Date and string functions')}, ${REV('distinct','Removing duplicates and limiting results')}`)}
${CAP_Q('3.9', 'Of the orders placed between 1 January and 31 March 1998, list those that were shipped after their required date. Show the order ID, the required and shipped dates, and how many days late it shipped, the latest first.', '<strong>8 rows</strong>. Order <strong>10970</strong> is the latest, shipped <strong>17 days</strong> late; order 10816 was only 1 day late.', `${REV('datesstrings','Date and string functions')}, ${REV('operators','Operators')}`)}
${CAP_Q('3.10', 'A website lists customers ten to a page, sorted by country and then by company name. Show the company name and country of the customers on page 3.', '<strong>10 rows</strong>, from Vaffeljernet (Denmark) to La maison d\'Asie (France). Page 3 starts after the first 20 rows.', `${REV('sorting','Sorting data')}, ${REV('distinct','Removing duplicates and limiting results')}`)}
${CAP_Q('3.11', 'List the customers whose company name has <em>a</em> as its second letter, apart from those in the USA. Show the company name, and the first three letters of the country in capitals (for example ARG for Argentina).', '<strong>15 rows</strong>, from Cactus Comidas para llevar (ARG) to Wartian Herkku (FIN). Without the USA filter there would be 18. Remember that <code>_</code> matches exactly one character.', `${REV('wildcards','Wildcards')}, ${REV('datesstrings','Date and string functions')}`)}
</ol>

<h2 class="dot">Exercise 4: Advanced topics (optional)</h2>
<p class="cap-when">Do this after <strong>Unit 7: Advanced topics</strong>.</p>
<div class="cap-optional" data-testid="capstone-optional"><b>Optional, and aimed at data engineers.</b> Recommended if you\'re heading into a data engineering role, or want to practise the advanced topics: window functions, <code>WITH</code>, temporary tables and pivoting. It isn't needed to complete the project. You'll need MySQL 8 or later, SQL Server 2012 or later, or SQLite 3.25 or later; every install guide gives you one of these. Revenue means <code>UnitPrice × Quantity × (1 − Discount)</code> from Order Details.</div>
<ol class="cap-list">
${CAP_Q('4.1', 'For each category, find its best-selling product by revenue. Show the category name, product name and revenue.', '<strong>8 rows</strong>, one per category. For example, Beverages: Côte de Blaye with <strong>141,396.73</strong>; Seafood: Carnarvon Tigers with 29,171.88.', `${REV('ranking','Ranking functions')}, ${REV('cte','Common table expressions')}`)}
${CAP_Q('4.2', 'Show the total sales for each month of 1997, with a running total.', '<strong>12 rows</strong>. January is <strong>61,258.07</strong>, February 38,483.64 (running total 99,741.71), and the running total reaches <strong>617,085.20</strong> in December.', `${REV('frames','Window frames')}, ${REV('datesstrings','Date and string functions')}`)}
${CAP_Q('4.3', 'Show the number of orders placed in each month of 1997, and the change from the month before.', '<strong>12 rows</strong>. January has 33 orders (no previous month), February 29 (<strong>−4</strong>), and December 48 (<strong>+14</strong>), the biggest jump.', REV('leadlag','Comparing rows'))}
${CAP_Q('4.4', 'Using a common table expression or a temporary table, list the customers whose total spend is above the average customer\'s total spend, highest first.', '<strong>30 customers</strong> (the average is 14,222.39). QUICK-Stop is first with <strong>110,277.30</strong>, then Ernst Handel and Save-a-lot Markets.', `${REV('cte','Common table expressions')}, ${REV('temptables','Temporary tables')}`)}
${CAP_Q('4.5', 'Pivot the number of orders each shipper carried into one column per year: shipper name, then 1996, 1997 and 1998.', '<strong>3 rows</strong>: Federal Shipping 58, 122, 75; Speedy Express 38, 133, 78; United Package 56, 153, 117.', REV('pivot','Pivoting'))}
</ol>

<h2 class="dot">MySQL and T-SQL reminders</h2>
<p>The differences between 🪶 SQLite, 🐬 MySQL and 🪟 T-SQL that matter most for this project:</p>
${DIFF({title:'Joining text (2.5, 2.8)', common:"CONCAT(FirstName, ' ', LastName)", otherTitle:'Each dialect\'s shortcut', sqlite:"FirstName || ' ' || LastName", mysql:'~None: use CONCAT()', tsql:"FirstName + ' ' + LastName"})}
${DIFF({title:'Returning the top rows, including ties (2.7)', sqlite:'ORDER BY … DESC\nLIMIT 2', mysql:'ORDER BY … DESC\nLIMIT 2', tsql:'SELECT TOP 1 WITH TIES …\nORDER BY … DESC', note:'T-SQL\'s <code>WITH TIES</code> keeps every row that ties for last place, so you don\'t have to know there are two.'})}
${DIFF({title:'Table names with spaces (2.7)', sqlite:'"Order Details"', mysql:'`Order Details`', tsql:'[Order Details]'})}
${DIFF({title:'Showing money (2.7)', sqlite:"printf('$%,.2f', amount)", mysql:"CONCAT('$', FORMAT(amount, 2))", tsql:"FORMAT(amount, 'C')"})}
${DIFF({title:'Creating and running a stored procedure (2.9)', sqlite:'-- No stored procedures: use a view\nCREATE VIEW name AS\nSELECT CustomerID, SUM(Freight) AS TotalFreight\nFROM Orders GROUP BY CustomerID;\n\nSELECT * FROM name WHERE CustomerID = \'ALFKI\';', mysql:'DELIMITER //\nCREATE PROCEDURE name(IN p_CustomerID CHAR(5))\nBEGIN\n    …\nEND //\nDELIMITER ;\n\nCALL name(\'ALFKI\');', tsql:'CREATE PROCEDURE name\n    @CustomerID NCHAR(5)\nAS\nBEGIN\n    …\nEND;\n\nEXEC name @CustomerID = \'ALFKI\';'})}
${DIFF({title:'Query plans (2.10)', sqlite:'EXPLAIN QUERY PLAN SELECT …;', mysql:'EXPLAIN SELECT …;', tsql:'-- Turn on the execution plan (SSMS: Ctrl + M), then run the query'})}
${DIFF({title:'Missing values (3.6)', common:"COALESCE(Fax, 'No fax')", otherTitle:'Each dialect\'s two-argument shortcut', sqlite:"IFNULL(Fax, 'No fax')", mysql:"IFNULL(Fax, 'No fax')", tsql:"ISNULL(Fax, 'No fax')"})}
${DIFF({title:'Dividing whole numbers (3.4)', sqlite:'COUNT(*) * 100.0 / total   -- 18.79…\nCOUNT(*) * 100 / total     -- 18', mysql:'COUNT(*) * 100 / total     -- 18.7952', tsql:'COUNT(*) * 100.0 / total   -- 18.79…\nCOUNT(*) * 100 / total     -- 18', note:'In SQLite and SQL Server, a whole number divided by a whole number gives a whole number. Multiply by <code>100.0</code> rather than <code>100</code> to keep the decimals.'})}
${DIFF({title:'Days between two dates (3.9)', sqlite:'julianday(ShippedDate) - julianday(RequiredDate)', mysql:'DATEDIFF(ShippedDate, RequiredDate)', tsql:'DATEDIFF(day, RequiredDate, ShippedDate)'})}
${DIFF({title:'Paging through results (3.10)', sqlite:'ORDER BY Country, CompanyName\nLIMIT 10 OFFSET 20', mysql:'ORDER BY Country, CompanyName\nLIMIT 10 OFFSET 20', tsql:'ORDER BY Country, CompanyName\nOFFSET 20 ROWS FETCH NEXT 10 ROWS ONLY'})}
${DIFF({title:'Part of a string (3.11)', common:'UPPER(SUBSTRING(Country, 1, 3))', otherTitle:'Shorter forms', sqlite:'upper(substr(Country, 1, 3))', mysql:'UPPER(LEFT(Country, 3))', tsql:'UPPER(LEFT(Country, 3))', note:'SQLite has understood <code>SUBSTRING</code> since version 3.34; in older versions use <code>substr</code>.'})}
${DIFF({title:'Years and months (3.8, 4.2, 4.3)', sqlite:"strftime('%Y', OrderDate) = '1997'\nstrftime('%m', OrderDate)", mysql:'YEAR(OrderDate) = 1997\nMONTH(OrderDate)', tsql:'YEAR(OrderDate) = 1997\nMONTH(OrderDate)'})}
${TIP('A view can\'t contain <code>ORDER BY</code> in SQL Server (SQLite and MySQL allow it). Put the <code>ORDER BY</code> in the query that selects from the view instead, and it works everywhere.')}
<p class="small">Model answers are held by your trainer.</p>`;

/* [id, label, optional?]. Optional tasks (exercises 3 and 4) don't count towards completing the project. */
const CAPSTONE_TASKS = [
  ['setup','My SQL Server, MySQL or SQLite runs, with Northwind loaded'],
  ['1.1','1.1 Course and Spartan tables created'],
  ['1.2','1.2 Courses and Spartans added'],
  ['1.3','1.3 ERD of the improved design drawn and explained'],
  ['2.1','2.1 Customers in Paris or London'],['2.2','2.2 Products in bottles'],['2.3','2.3 Bottles with supplier and country'],
  ['2.4','2.4 Products per category'],['2.5','2.5 UK employees'],['2.6','2.6 Orders over 100 to the USA or UK'],
  ['2.7','2.7 Highest discount amount'],['2.8','2.8 Employees view'],['2.9','2.9 CustomerTotalFreightAmount procedure'],
  ['2.10','2.10 Index on ShipCountry'],
  ['3.1','3.1 Categories averaging over 30.00',true],['3.2','3.2 Products above the average price',true],['3.3','3.3 Customers with no orders',true],
  ['3.4','3.4 Each employee\'s share of orders',true],['3.5','3.5 Stock status with CASE',true],['3.6','3.6 Missing fax numbers',true],
  ['3.7','3.7 Products ALFKI has ordered',true],['3.8','3.8 Orders and customers per year',true],['3.9','3.9 Late orders in early 1998',true],
  ['3.10','3.10 Page 3 of customers',true],['3.11','3.11 Second letter a, outside the USA',true],
  ['4.1','4.1 Best-selling product per category',true],['4.2','4.2 Monthly sales with a running total',true],['4.3','4.3 Orders per month and the change',true],
  ['4.4','4.4 Customers above average spend',true],['4.5','4.5 Orders per shipper per year',true],
  ['submit','Scripts and ERD handed in']
];
