/* ---------- Install on your computer ----------
   INSTALL_OPTIONS are the tabs on the Install page. CMD() is a command or query with a Copy button. */
const CMD = s => `<pre class="cmd">${esc(s)}</pre>`;
const OS = (...names) => names.map(n => `<span class="os-tag">${n}</span>`).join('');
const MYSQL_SCRIPT = 'downloads/MySQLNorthwindDatabase.sql';
const SQLITE_DB = 'downloads/northwind.db';
const MS_NORTHWIND = 'https://raw.githubusercontent.com/microsoft/sql-server-samples/master/samples/databases/northwind-pubs/instnwnd.sql';

const INSTALL_INTRO = `
<p class="lede">This site runs SQLite in your browser, so you don't need to install anything to do the lessons. To practise on your own computer, set up 🪟 SQL Server (T-SQL), 🐬 MySQL or 🪶 SQLite using one of the guides below. You'll need one of them for the <a href="#/lesson/capstone">capstone project</a>.</p>
<h2 class="dot">Which one to choose</h2>
<p>There are six ways to set up, giving you one of three dialects. <strong>T-SQL is the dialect of Microsoft SQL Server</strong>, so to write T-SQL you install SQL Server; <strong>MySQL</strong> and <strong>SQLite</strong> are each both the dialect and the database. Check it works on your computer, then pick the dialect your course uses:</p>
<div class="tbl-wrap"><table class="mini choose-os"><tr><th>Option</th><th>Dialect</th><th>Windows</th><th>Mac</th><th>You write SQL in</th><th>Northwind</th></tr>
<tr><td><button type="button" class="linkish" data-install-tab="docker-sqlserver" data-testid="choose-docker-sqlserver">SQL Server with Docker</button></td><td>🪟 T-SQL</td><td class="os"><span class="os-yes" aria-label="Yes">✓</span></td><td class="os"><span class="os-yes" aria-label="Yes">✓</span><small>Apple chip: see the guide</small></td><td>VS Code</td><td>Ready to use</td></tr>
<tr><td><button type="button" class="linkish" data-install-tab="windows-sqlserver" data-testid="choose-windows-sqlserver">SQL Server on Windows</button></td><td>🪟 T-SQL</td><td class="os"><span class="os-yes" aria-label="Yes">✓</span></td><td class="os"><span class="os-no" aria-label="No">–</span></td><td>VS Code</td><td>Run a script</td></tr>
<tr><td><button type="button" class="linkish" data-install-tab="windows-mysql" data-testid="choose-windows-mysql">MySQL on Windows</button></td><td>🐬 MySQL</td><td class="os"><span class="os-yes" aria-label="Yes">✓</span></td><td class="os"><span class="os-no" aria-label="No">–</span></td><td>VS Code</td><td>Run a script</td></tr>
<tr><td><button type="button" class="linkish" data-install-tab="mac-mysql" data-testid="choose-mac-mysql">MySQL on Mac</button></td><td>🐬 MySQL</td><td class="os"><span class="os-no" aria-label="No">–</span></td><td class="os"><span class="os-yes" aria-label="Yes">✓</span></td><td>VS Code</td><td>Run a script</td></tr>
<tr><td><button type="button" class="linkish" data-install-tab="docker-mysql" data-testid="choose-docker-mysql">MySQL with Docker</button></td><td>🐬 MySQL</td><td class="os"><span class="os-yes" aria-label="Yes">✓</span></td><td class="os"><span class="os-yes" aria-label="Yes">✓</span></td><td>VS Code</td><td>Run a script</td></tr>
<tr><td><button type="button" class="linkish" data-install-tab="sqlite" data-testid="choose-sqlite">SQLite</button></td><td>🪶 SQLite</td><td class="os"><span class="os-yes" aria-label="Yes">✓</span></td><td class="os"><span class="os-yes" aria-label="Yes">✓</span></td><td>DB Browser for SQLite</td><td>Download the file</td></tr>
</table></div>
<div class="os-summary"><div><b>On Windows</b><span>Everything except the Mac-only MySQL guide. For T-SQL, <em>SQL Server with Docker</em> or <em>SQL Server on Windows</em>; for MySQL, <em>MySQL on Windows</em>.</span></div><div><b>On a Mac</b><span>SQL Server only runs in Docker, so for T-SQL use <em>SQL Server with Docker</em>. For MySQL, <em>MySQL on Mac</em> or <em>MySQL with Docker</em>.</span></div><div><b>Quickest of all</b><span><em>SQLite</em>: one small app and one file, on either system, using the same dialect and Northwind as this site.</span></div></div>
${TIP('<strong>Install the one your trainer has asked you to use</strong>: that\'s the flavour to focus on for your course and the capstone. The SQL you learn here works in all three, and the 🪶 🐬 🪟 notes in each lesson show where they differ.')}`;

/* The VS Code steps every MySQL guide shares: SQLTools with its MySQL driver (Oracle's own VS Code extension was discontinued in 2026). */
const MYSQL_VSCODE = (host, pw) => `
<li><h3>Install VS Code and the MySQL extensions</h3>
<p>Download <a href="https://code.visualstudio.com/" target="_blank" rel="noopener">Visual Studio Code</a> and install it. Open the Extensions view (the four squares on the left, or <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>X</kbd>; <kbd>Cmd</kbd> + <kbd>Shift</kbd> + <kbd>X</kbd> on a Mac) and install both of these, published by <strong>Matheus Teixeira</strong>:</p>
<ul class="plain"><li><strong>SQLTools</strong></li><li><strong>SQLTools MySQL/MariaDB/TiDB</strong> (the driver that lets SQLTools talk to MySQL)</li></ul>
${TIP('Older guides use the <em>MySQL Shell for VS Code</em> extension. Oracle discontinued it in 2026, so use SQLTools instead.')}</li>

<li><h3>Connect to Northwind</h3>
<p>Click the <strong>SQLTools</strong> icon that's appeared on the left (a database cylinder), then <strong>Add New Connection</strong> and choose <strong>MySQL</strong>. Fill in:</p>
<table class="mini"><tr><th>Field</th><th>Enter</th></tr>
<tr><td>Connection name</td><td><code>Northwind</code> (any name you like)</td></tr>
<tr><td>Connect using</td><td>Server and Port</td></tr>
<tr><td>Server Address</td><td><code>${host}</code></td></tr>
<tr><td>Port</td><td><code>3306</code></td></tr>
<tr><td>Database</td><td><code>northwind</code></td></tr>
<tr><td>Username</td><td><code>root</code></td></tr>
<tr><td>Use password</td><td>${pw}</td></tr></table>
<p>Click <strong>Test Connection</strong>. When it says the connection was successful, click <strong>Save Connection</strong>, then <strong>Connect Now</strong>. Northwind's tables appear under the connection in the SQLTools panel.</p></li>

<li><h3>Run your first query</h3>
<p>SQLTools opens a query editor when you connect (or right-click the connection and choose <strong>New SQL File</strong>). Type this, put your cursor on it, then press <kbd>Ctrl</kbd> + <kbd>E</kbd> and then <kbd>Ctrl</kbd> + <kbd>E</kbd> again (<kbd>Cmd</kbd> + <kbd>E</kbd>, <kbd>Cmd</kbd> + <kbd>E</kbd> on a Mac):</p>
${CMD('SELECT CompanyName, City, Country\nFROM Customers\nLIMIT 10;')}
<p>You should see ten customers. This is 🐬 MySQL: the <a href="#/dialects">SQL dialects</a> page lists where it differs from the SQLite on this site.</p>
${TIP('To run a whole file, such as a stored procedure with its <code>DELIMITER</code> lines, select everything (<kbd>Ctrl</kbd> + <kbd>A</kbd>) and press <kbd>Ctrl</kbd> + <kbd>E</kbd>, <kbd>Ctrl</kbd> + <kbd>E</kbd>. If VS Code ever objects to <code>DELIMITER</code>, run that script from the command line instead, the same way you loaded Northwind.')}</li>`;

const MYSQL_TROUBLE = `
<details class="trouble"><summary>"Access denied for user 'root'"</summary>
<p>The password is wrong. It's the root password you chose when installing MySQL; capitals matter. If you've forgotten it, the simplest fix on a practice computer is to uninstall MySQL, delete its data folder, and install it again.</p></details>
<details class="trouble"><summary>"Unknown database 'northwind'"</summary>
<p>Northwind hasn't been loaded yet. Go back to the <strong>Load Northwind</strong> step.</p></details>`;

const INSTALL_OPTIONS = [
  { id:'docker-sqlserver', tab:'🪟 SQL Server with Docker', os:OS('Windows','Mac'), title:'SQL Server with Docker and VS Code',
    summary:'Runs a ready-made SQL Server with Northwind already loaded, inside Docker. You write your queries in VS Code. The steps are the same on Windows and Mac.',
    body:`
<ol class="install-steps">
<li><h3>Install Docker Desktop</h3>
<p>Download Docker Desktop from <a href="https://www.docker.com/products/docker-desktop/" target="_blank" rel="noopener">docker.com</a> and run the installer. On a Mac, choose the version for your chip: <strong>Apple chip</strong> (M1 to M4) or <strong>Intel chip</strong>. To check, open the Apple menu and choose <strong>About This Mac</strong>.</p>
<p>Open Docker Desktop and wait until it says the engine is running. You don't need to sign in.</p>
<details class="trouble"><summary>Windows: Docker won't start</summary>
<ul class="plain"><li><strong>"Virtualization is disabled"</strong>: restart into your computer's firmware settings (Settings → System → Recovery → Advanced start-up → Restart now, then Troubleshoot → Advanced options → UEFI Firmware Settings). Find <em>Virtualization Technology</em> (sometimes <em>Intel VT-x</em> or <em>SVM</em>), set it to <strong>Enabled</strong>, then save and exit.</li>
<li><strong>"WSL needs updating"</strong>: open Command Prompt and run <code>wsl --update</code>, then restart Docker Desktop.</li>
<li><strong>"You are not allowed to use Docker"</strong>: your account isn't in the <em>docker-users</em> group. Open <em>Computer Management</em> as administrator → Local Users and Groups → Groups → docker-users → Add, type your username, then sign out and back in.</li></ul></details>
<details class="trouble"><summary>Mac with an Apple chip: one setting to check</summary>
<p>The Northwind image is built for Intel processors, so Docker runs it through Apple's Rosetta translation. In Docker Desktop, open Settings → General and make sure <strong>Use Rosetta for x86_64/amd64 emulation on Apple Silicon</strong> is ticked (it is by default in recent versions).</p></details></li>

<li><h3>Start the Northwind container</h3>
<p>Open a terminal (Command Prompt or PowerShell on Windows, Terminal on a Mac) and run:</p>
${CMD('docker run -d --name sql -p 1433:1433 kcornwall/sqlnorthwind')}
<p>The first time, Docker downloads the image (about 470 MB). On a Mac with an Apple chip, add <code>--platform linux/amd64</code>:</p>
${CMD('docker run -d --name sql --platform linux/amd64 -p 1433:1433 kcornwall/sqlnorthwind')}
<p>Check it's running. You should see a container called <strong>sql</strong> with the status <em>Up</em>:</p>
${CMD('docker ps')}
<table class="mini"><tr><th>Part of the command</th><th>What it does</th></tr>
<tr><td><code>docker run</code></td><td>Creates and starts a container from an image</td></tr>
<tr><td><code>-d</code></td><td>Runs it in the background</td></tr>
<tr><td><code>--name sql</code></td><td>Calls the container <em>sql</em>, so you can stop and start it by name</td></tr>
<tr><td><code>-p 1433:1433</code></td><td>Connects port 1433 on your computer (SQL Server's standard port) to the container</td></tr>
<tr><td><code>kcornwall/sqlnorthwind</code></td><td>The image: SQL Server with Northwind already installed</td></tr></table></li>

<li><h3>Install VS Code and the SQL Server extension</h3>
<p>Download <a href="https://code.visualstudio.com/" target="_blank" rel="noopener">Visual Studio Code</a> and install it. Then open the Extensions view (the four squares on the left), search for <strong>SQL Server (mssql)</strong> and install the one published by <strong>Microsoft</strong>.</p>
${TIP('Older guides use Azure Data Studio. Microsoft retired it in February 2026 and replaced it with this VS Code extension.')}</li>

<li><h3>Connect to Northwind</h3>
<p>Click the <strong>SQL Server</strong> icon that's appeared on the left, then <strong>Add Connection</strong>, and fill in:</p>
<table class="mini"><tr><th>Field</th><th>Enter</th></tr>
<tr><td>Server name</td><td><code>localhost,1433</code> (with a comma, not a colon)</td></tr>
<tr><td>Authentication type</td><td>SQL Login</td></tr>
<tr><td>User name</td><td><code>sa</code></td></tr>
<tr><td>Password</td><td><code>Passw0rd2018</code> (that's a zero in Passw0rd)</td></tr>
<tr><td>Trust server certificate</td><td><strong>Tick it.</strong> The container uses its own certificate, and without this the connection is refused.</td></tr>
<tr><td>Database</td><td><code>Northwind</code></td></tr></table>
<p>Press <strong>Connect</strong>. Northwind and its tables appear under the connection.</p></li>

<li><h3>Run your first query</h3>
<p>Right-click the connection and choose <strong>New Query</strong>. Type this, then press <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>E</kbd> (<kbd>Cmd</kbd> + <kbd>Shift</kbd> + <kbd>E</kbd> on a Mac) to run it:</p>
${CMD('SELECT TOP 10 CompanyName, City, Country\nFROM Customers;')}
<p>You should see ten customers. This is 🪟 T-SQL, so remember <code>TOP</code> instead of <code>LIMIT</code>: the <a href="#/dialects">SQL dialects</a> page lists the other differences.</p></li>

<li><h3>Stopping, starting and starting again</h3>
<p>The container keeps running until you stop it or restart your computer. Your changes to Northwind are kept until you delete the container.</p>
${CMD('docker stop sql      # stop it\ndocker start sql     # start it again later\ndocker rm -f sql     # delete it, to get a fresh Northwind with docker run')}</li>
</ol>
<details class="trouble"><summary>The container stops straight away on a Mac with an Apple chip</summary>
<p>If <code>docker ps</code> doesn't list <strong>sql</strong>, the older SQL Server inside the Northwind image may not run under Rosetta on your Mac. Use Microsoft's current SQL Server image instead, then load Northwind yourself:</p>
${CMD('docker rm -f sql\ndocker run -d --name sql --platform linux/amd64 -p 1433:1433 -e "ACCEPT_EULA=Y" -e "MSSQL_SA_PASSWORD=Passw0rd2018" mcr.microsoft.com/mssql/server:2022-latest')}
<p>Connect in VS Code as in step 4, but leave Database empty. Then download Microsoft's <a href="${MS_NORTHWIND}" target="_blank" rel="noopener">Northwind script (instnwnd.sql)</a> (if it opens in the browser, save the page as <code>instnwnd.sql</code>), open it in VS Code, and run it with <kbd>Cmd</kbd> + <kbd>Shift</kbd> + <kbd>E</kbd>. Refresh the connection and the Northwind database appears.</p></details>`},

  { id:'windows-sqlserver', tab:'🪟 SQL Server on Windows', os:OS('Windows'), title:'SQL Server on Windows with VS Code',
    summary:'Installs SQL Server Express (free) directly on Windows, with no Docker, then uses VS Code and Microsoft\'s SQL Server extension to write queries.',
    body:`
<ol class="install-steps">
<li><h3>Install SQL Server Express</h3>
<p>Go to <a href="https://www.microsoft.com/sql-server/sql-server-downloads" target="_blank" rel="noopener">Microsoft's SQL Server downloads page</a> and, under <strong>SQL Server 2025 Express</strong>, click <strong>Download now</strong>. Run the file it downloads (<code>SQL2025-SSEI-Expr.exe</code>), choose <strong>Basic</strong>, accept the licence and click <strong>Install</strong>. It takes a few minutes.</p>
<p>When it finishes, the last screen shows <strong>Instance name: SQLEXPRESS</strong>. You'll need that name to connect. Click <strong>Close</strong>; you don't need any of the other buttons.</p>
<details class="trouble"><summary>The installer fails or stops part-way</summary>
<p>On the first screen, choose <strong>Download Media</strong> instead of Basic, pick <strong>Express Core</strong> and download it, then run the downloaded file. Installing from the full download avoids problems fetching files during set-up.</p></details></li>

<li><h3>Install VS Code and the SQL Server extension</h3>
<p>Download <a href="https://code.visualstudio.com/" target="_blank" rel="noopener">Visual Studio Code</a> and install it. Then open the Extensions view (the four squares on the left, or <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>X</kbd>), search for <strong>SQL Server (mssql)</strong> and install the one published by <strong>Microsoft</strong>.</p>
${TIP('Older guides use SQL Server Management Studio (SSMS) or Azure Data Studio. Azure Data Studio was retired in February 2026. SSMS still works and many workplaces use it, so it\'s worth knowing, but you don\'t need it for this course.')}</li>

<li><h3>Connect to SQL Server</h3>
<p>Click the <strong>SQL Server</strong> icon that's appeared on the left, then <strong>+</strong> (Add Connection), and fill in:</p>
<table class="mini"><tr><th>Field</th><th>Enter</th></tr>
<tr><td>Server name</td><td><code>localhost\\SQLEXPRESS</code></td></tr>
<tr><td>Authentication type</td><td>Windows Authentication (you sign in as yourself, so there's no password)</td></tr>
<tr><td>Trust server certificate</td><td><strong>Tick it.</strong> SQL Server Express uses its own certificate, and without this the connection is refused.</td></tr>
<tr><td>Database name</td><td>Leave it empty for now</td></tr></table>
<p>Press <strong>Connect</strong>. The connection appears in the list with <em>Databases</em> underneath.</p></li>

<li><h3>Load Northwind</h3>
<p>Download Microsoft's <a href="${MS_NORTHWIND}" target="_blank" rel="noopener">Northwind script (instnwnd.sql)</a>. If it opens in the browser, press <kbd>Ctrl</kbd> + <kbd>S</kbd> and save it as <code>instnwnd.sql</code>.</p>
<p>In VS Code choose <strong>File → Open File</strong> and open it. Press <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>E</kbd> to run the whole script; if VS Code asks which connection to use, pick the one you just made. When it says the query finished, right-click your connection and choose <strong>Refresh</strong>: <strong>Northwind</strong> appears under <em>Databases</em>.</p></li>

<li><h3>Run your first query</h3>
<p>Right-click the connection and choose <strong>New Query</strong>. Type this, then press <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>E</kbd>:</p>
${CMD('USE Northwind;\nSELECT TOP 10 CompanyName, City, Country\nFROM Customers;')}
<p>You should see ten customers. This is 🪟 T-SQL, so remember <code>TOP</code> instead of <code>LIMIT</code>: the <a href="#/dialects">SQL dialects</a> page lists the other differences.</p></li>
</ol>
<details class="trouble"><summary>"A network-related or instance-specific error occurred"</summary>
<p>SQL Server isn't running, or the server name is wrong. Check the name is <code>localhost\\SQLEXPRESS</code> with a backslash. Then start the service: press <kbd>Windows</kbd> + <kbd>R</kbd>, type <code>services.msc</code> and press Enter, find <strong>SQL Server (SQLEXPRESS)</strong>, right-click it and choose <strong>Start</strong>. Or open Command Prompt as administrator and run:</p>
${CMD('net start MSSQL$SQLEXPRESS')}</details>
<details class="trouble"><summary>"The certificate chain was issued by an authority that is not trusted"</summary>
<p>Edit the connection (right-click → <strong>Edit Connection</strong>) and tick <strong>Trust server certificate</strong>.</p></details>
${TIP('Prefer Docker, or on a Mac? The <strong>🪟 SQL Server with Docker</strong> tab runs SQL Server with Northwind already loaded, also with VS Code.')}`},

  { id:'windows-mysql', tab:'🐬 MySQL on Windows', os:OS('Windows'), title:'MySQL on Windows with VS Code',
    summary:'Installs MySQL Server on Windows, loads Northwind with one command, then uses VS Code and the SQLTools extension to write queries.',
    body:`
<ol class="install-steps">
<li><h3>Install MySQL Server</h3>
<p>Go to <a href="https://dev.mysql.com/downloads/mysql/" target="_blank" rel="noopener">MySQL Community Server</a>, choose the <strong>8.4 LTS</strong> version and <strong>Microsoft Windows</strong>, and download the <strong>Windows (x86, 64-bit), MSI Installer</strong>. On the next page click <em>No thanks, just start my download</em>.</p>
<p>Run it and choose the <strong>Typical</strong> set-up. At the end, leave <strong>Run MySQL Configurator</strong> ticked and click <strong>Finish</strong>. In MySQL Configurator, click <strong>Next</strong> through the screens, keeping the defaults (port <code>3306</code>, and MySQL set to start when Windows starts). When it asks, choose a <strong>root password</strong> and write it down: you'll need it to load Northwind and to connect. Click <strong>Execute</strong> to apply the settings, then <strong>Finish</strong>.</p>
${TIP('Older guides use the all-in-one <em>MySQL Installer</em>. It only ever installed MySQL 8.0, which reached end of life in April 2026, so use the MSI and MySQL Configurator instead.')}</li>

<li><h3>Load Northwind</h3>
<p><a href="${MYSQL_SCRIPT}" download data-testid="download-mysql-northwind">Download the MySQL Northwind script</a> and leave it in your <strong>Downloads</strong> folder. Open <strong>Command Prompt</strong> (search for <em>cmd</em> in the Start menu; use Command Prompt rather than PowerShell for this step) and run these two commands:</p>
${CMD('cd %USERPROFILE%\\Downloads\n"C:\\Program Files\\MySQL\\MySQL Server 8.4\\bin\\mysql.exe" -u root -p < MySQLNorthwindDatabase.sql')}
<p>Type your root password when asked (nothing appears as you type). After a few seconds you're back at the prompt with no message: that means it worked. Northwind is loaded from the command line because the script contains commands, such as <code>DELIMITER</code>, that only MySQL's own command-line tool understands.</p>
<details class="trouble"><summary>"The system cannot find the path specified"</summary>
<p>MySQL may be in a different folder. Open <em>C:\\Program Files\\MySQL</em> in File Explorer and check the name of the <em>MySQL Server</em> folder (for example <em>MySQL Server 9.5</em> if you installed a newer version), then use that name in the command.</p></details>
<details class="trouble"><summary>"Can't connect to MySQL server on 'localhost'"</summary>
<p>The MySQL service isn't running. Press <kbd>Windows</kbd> + <kbd>R</kbd>, type <code>services.msc</code> and press Enter, find <strong>MySQL84</strong>, right-click it and choose <strong>Start</strong>. Or open Command Prompt as administrator and run <code>net start MySQL84</code>.</p></details></li>
${MYSQL_VSCODE('localhost', 'Save as plaintext in settings, then type your root password (fine for a practice database on your own computer), or choose <em>Ask on connect</em>')}
</ol>
${MYSQL_TROUBLE}`},

  { id:'mac-mysql', tab:'🐬 MySQL on Mac', os:OS('Mac'), title:'MySQL on Mac with VS Code',
    summary:'Installs MySQL Server on a Mac, loads Northwind with one command, then uses VS Code and the SQLTools extension to write queries.',
    body:`
<ol class="install-steps">
<li><h3>Install MySQL Server</h3>
<p>Go to <a href="https://dev.mysql.com/downloads/mysql/" target="_blank" rel="noopener">MySQL Community Server</a>, choose the <strong>8.4 LTS</strong> version and <strong>macOS</strong>, and download the <strong>DMG Archive</strong> that matches your Mac: <strong>ARM, 64-bit</strong> for an Apple chip (M1 to M4), or <strong>x86, 64-bit</strong> for an Intel chip. To check, open the Apple menu and choose <strong>About This Mac</strong>. On the next page click <em>No thanks, just start my download</em>.</p>
<p>Open the DMG and run the installer package. When asked, choose <strong>Use Strong Password Encryption</strong>, set a <strong>root password</strong> and write it down: you'll need it to load Northwind and to connect. Leave <strong>Start MySQL Server once the installation is complete</strong> ticked.</p>
<details class="trouble"><summary>"Cannot be opened because it is from an unidentified developer"</summary>
<p>Open <strong>System Settings → Privacy &amp; Security</strong>, scroll down to the message about the installer and click <strong>Open Anyway</strong>, then confirm. (The old shortcut of right-clicking and choosing <em>Open</em> no longer works since macOS Sequoia.)</p></details></li>

<li><h3>Check MySQL is running</h3>
<p>Open <strong>Terminal</strong> (search for it with <kbd>Cmd</kbd> + <kbd>Space</kbd>) and run:</p>
${CMD('sudo /usr/local/mysql/support-files/mysql.server status')}
<p>Type your Mac's password when asked. You should see <strong>SUCCESS! MySQL running</strong>. If it says it isn't running, start it, and make it start whenever your Mac starts:</p>
${CMD('sudo /usr/local/mysql/support-files/mysql.server start\nsudo launchctl load -w /Library/LaunchDaemons/com.oracle.oss.mysql.mysqld.plist')}
<p>You can also start and stop MySQL in <strong>System Settings → MySQL</strong>, at the bottom of the list.</p></li>

<li><h3>Load Northwind</h3>
<p><a href="${MYSQL_SCRIPT}" download data-testid="download-mysql-northwind-mac">Download the MySQL Northwind script</a> and leave it in your <strong>Downloads</strong> folder. In Terminal, run:</p>
${CMD('cd ~/Downloads\n/usr/local/mysql/bin/mysql -u root -p < MySQLNorthwindDatabase.sql')}
<p>Type your MySQL root password when asked (nothing appears as you type). After a few seconds you're back at the prompt with no message: that means it worked. Northwind is loaded from the command line because the script contains commands, such as <code>DELIMITER</code>, that only MySQL's own command-line tool understands.</p></li>
${MYSQL_VSCODE('localhost', 'Save as plaintext in settings, then type your root password (fine for a practice database on your own computer), or choose <em>Ask on connect</em>')}
</ol>
<details class="trouble"><summary>VS Code or Workbench says the server is offline, or "Can't connect to MySQL server"</summary>
<p>MySQL isn't running: your username and password haven't been checked yet. Start it with the commands in step 2, or in System Settings → MySQL. To see whether anything is listening on MySQL's port:</p>
${CMD('sudo lsof -iTCP:3306 -sTCP:LISTEN')}
<p>If you installed MySQL with Homebrew instead, start it with <code>brew services start mysql</code>.</p></details>
${MYSQL_TROUBLE}`},

  { id:'docker-mysql', tab:'🐬 MySQL with Docker', os:OS('Windows','Mac'), title:'MySQL with Docker and VS Code',
    summary:'Runs MySQL inside Docker instead of installing the server. Works natively on Windows and on both kinds of Mac.',
    body:`
<ol class="install-steps">
<li><h3>Install Docker Desktop</h3>
<p>Follow step 1 of the <strong>🪟 SQL Server with Docker</strong> tab.</p></li>
<li><h3>Start a MySQL container</h3>
${CMD('docker run -d --name mysql -p 3306:3306 -e MYSQL_ROOT_PASSWORD=Passw0rd2018 mysql:8.4')}
<p>Check it's running with <code>docker ps</code>. The root password is <code>Passw0rd2018</code>.</p></li>
<li><h3>Load Northwind</h3>
<p><a href="${MYSQL_SCRIPT}" download data-testid="download-mysql-northwind-docker">Download the MySQL Northwind script</a> and leave it in your <strong>Downloads</strong> folder. In a terminal, copy it into the container and run it there (these commands work in PowerShell, Command Prompt and a Mac's Terminal):</p>
${CMD('cd Downloads\ndocker cp MySQLNorthwindDatabase.sql mysql:/tmp/northwind.sql\ndocker exec mysql sh -c "mysql -uroot -pPassw0rd2018 < /tmp/northwind.sql"')}
<p>A warning about using a password on the command line is normal. Anything else that says <em>ERROR</em> means it didn't load.</p></li>
${MYSQL_VSCODE('127.0.0.1', 'Save as plaintext in settings, then type <code>Passw0rd2018</code>')}
<li><h3>Stopping and starting</h3>
${CMD('docker stop mysql\ndocker start mysql')}</li>
</ol>`},
  { id:'sqlite', tab:'🪶 SQLite', os:OS('Windows','Mac'), title:'SQLite with DB Browser for SQLite',
    summary:'The same dialect and the same Northwind database as this site, on your own computer. There\'s no server to install: a SQLite database is a single file.',
    body:`
<ol class="install-steps">
<li><h3>Download Northwind</h3>
<p><a href="${SQLITE_DB}" download data-testid="download-sqlite-northwind">Download northwind.db</a>. It's the exact database this site uses, so every query from the lessons works on it. Save it somewhere easy to find, such as your Documents folder.</p></li>
<li><h3>Install DB Browser for SQLite</h3>
<p>Download <a href="https://sqlitebrowser.org/dl/" target="_blank" rel="noopener">DB Browser for SQLite</a>, a free app for opening SQLite files and running queries, and install it. On Windows, choose the standard installer. On a Mac, choose the download that matches your chip (Apple Silicon or Intel) and drag the app into Applications.</p>
<details class="trouble"><summary>Mac: "cannot be opened because it is from an unidentified developer"</summary>
<p>Right-click (or Control-click) the app and choose <strong>Open</strong>, then confirm. Or go to System Settings → Privacy &amp; Security and click <strong>Open Anyway</strong>.</p></details></li>
<li><h3>Open the database</h3>
<p>Open DB Browser for SQLite, click <strong>Open Database</strong> and choose <code>northwind.db</code>. The <strong>Database Structure</strong> tab lists the tables, and <strong>Browse Data</strong> shows what's in them.</p></li>
<li><h3>Run your first query</h3>
<p>Go to the <strong>Execute SQL</strong> tab, type this and press <kbd>Ctrl</kbd> + <kbd>Enter</kbd> (<kbd>Cmd</kbd> + <kbd>Enter</kbd> on a Mac), or the ▶ button:</p>
${CMD('SELECT CompanyName, City, Country\nFROM Customers\nLIMIT 10;')}
${TIP('DB Browser keeps your changes (from <code>INSERT</code>, <code>UPDATE</code>, <code>CREATE TABLE</code> and so on) waiting until you click <strong>Write Changes</strong>. Close without writing them and they\'re undone, which is handy when you\'re practising.')}</li>
<li><h3>Make sure foreign keys are switched on</h3>
<p>SQLite only checks foreign keys when they're switched on. DB Browser normally does this for you; to check, run:</p>
${CMD('PRAGMA foreign_keys;')}
<p>If it returns <code>0</code>, run <code>PRAGMA foreign_keys = ON;</code>, or tick <strong>Foreign keys</strong> in Preferences → Database.</p></li>
</ol>
<details class="trouble"><summary>Prefer the command line?</summary>
<p>Macs come with SQLite already: open Terminal, go to the folder with the file, and run:</p>
${CMD('sqlite3 northwind.db')}
<p>On Windows, download the <em>sqlite-tools</em> zip for Windows from <a href="https://www.sqlite.org/download.html" target="_blank" rel="noopener">sqlite.org</a>, unzip it, and run <code>sqlite3.exe northwind.db</code> from that folder. Type <code>.tables</code> to list the tables and <code>.quit</code> to leave.</p></details>
<details class="trouble"><summary>Prefer VS Code?</summary>
<p>Install the <strong>SQLite</strong> extension (by alexcvzz) from the Extensions view. Then open the Command Palette (<kbd>Ctrl</kbd> / <kbd>Cmd</kbd> + <kbd>Shift</kbd> + <kbd>P</kbd>), run <strong>SQLite: Open Database</strong>, pick <code>northwind.db</code>, and use <strong>SQLite: New Query</strong> to write and run SQL.</p></details>`}
];
