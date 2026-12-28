// Vietnamese copy lives in the HTML so the site also works without JavaScript.
const english = {
  navigation: "Main navigation",
  language: "Language",
  join: "Join the beta",
  screens: "MVP Orbit views",
  securityTabs: "MVP Orbit security layers",
  trustSwitch: "Preview project trust mode",
  video: "MVP Orbit demo with two Git repositories",
  chapters: "Jump to a chapter",
  viewer: "Screenshot viewer",
  close: "Close screenshot",
  contextImage: "Context preview in New task",
  approvalImage: "A request to edit orbit-web with the Accept once button",
  chatImage: "Test results and new lines of code in Chat",
  resumeImage: "A request for more tests in a reopened Chat session",
  terminalImage: "pnpm test and git diff output for orbit-api in Terminal",
  privacyImage: "File reader hiding the values in service.json in Privacy mode",
  skip: "Skip to content",
  uniqueNav: "Why Orbit",
  securityNav: "Security",
  workflow: "Workflow",
  privacy: "Privacy",
  faq: "FAQ",
  joinShort: "Join",
  terms: "Terms",
  top: "Back to top ↑",
  back: "Back to MVP Orbit",
  indexTitle: "MVP Orbit – Multi-repo desktop workspace with local security for coding agents",
  indexDescription: "Run Codex and Claude Code side by side across independent Git repos without a monorepo. Every new repo opens Restricted, and agents query databases without ever seeing your password.",
  indexPreview: "MVP Orbit showing changes in orbit-api and orbit-web",
  hero: "Many Git repos. Full\u00a0control.",
  intro: "Run Codex and Claude Code side by side across independent repos without a monorepo. Every new repo opens Restricted, and agents query databases without ever seeing your password.",
  signup: "Join the beta",
  exploreSecurity: "Explore Project Trust",
  watch: "Watch 60s demo",
  uniqueTitle: "What other coding-agent apps leave out",
  uniqueBody: "Orbit is not just a chat wrapper around a CLI. It solves four everyday bottlenecks when you hand real repositories and real data to multiple agents.",
  edge1Meta: "Restricted by default",
  edge1Title: "Open unfamiliar repos without silent execution",
  edge1Body: "Every newly attached repo starts Restricted. Git reads disable project hooks and filters; write actions list any hook or program before running. Codex is held to a read-only sandbox asking before every command, Claude Code disables project hooks, and Grok and Antigravity are blocked until you trust the project.",
  edge1Fact: "Revoking trust immediately ends active Codex and Claude sessions.",
  edge2Meta: "Keychain + SQL Log",
  edge2Title: "Let AI query databases without seeing passwords",
  edge2Body: "Credentials stay in macOS Keychain or Windows Credential Manager behind Touch ID or Windows Hello. Orbit opens the connection itself: SELECT runs at once, while INSERT, UPDATE and DELETE always pause on Orbit’s own approval card with a row-change preview — even with Full access on.",
  edge2Fact: "Agent SQL Log keeps 30 days of queries with every value masked.",
  edge3Meta: "No monorepo needed",
  edge3Title: "Two repos, two agents, in-place access control",
  edge3Body: "Each repo keeps its folder and Git history untouched. Run Codex and Claude Code side by side, switch access modes right in the message bar (Ask, Accept edits, Approve for me, Full access), enable Fast per task and switch accounts the moment you hit a limit.",
  edge3Fact: "The backend refuses to start if settings escalated above the access mode shown.",
  edge4Meta: "8 PTY panes + hunk staging",
  edge4Title: "Verify everything inside one desktop workstation",
  edge4Body: "Split up to 8 terminal panes in one tab and right-click to send logs straight to a Chat draft. Stage individual diff blocks with stale-file checks, bundle multi-repo commits in Change sets, test OpenAPI endpoints and preview localhost in a browser isolated from agent data.",
  edge4Fact: "All scanning, security logs and timelines run locally with zero telemetry.",
  secHeading: "Local security built for coding agents",
  secIntro: "Cloning an unfamiliar repo and launching an agent carries real risk — from postinstall scripts and Git hooks to outbound commands. Orbit puts local controls in front before you trust it, completely on-device with zero telemetry.",
  secTab1Title: "1. Project Trust, Restricted by default",
  secTab1Sub: "Disable Git hooks on read, hold Codex to a read-only sandbox, block uncontrollable agents and revoke trust instantly.",
  secTab2Title: "2. Install script scanner & Review Pull",
  secTab2Sub: "Statically scan root package.json scripts before trusting and flag .husky, .mcp.json or agent config changes right after pull.",
  secTab3Title: "3. 10-minute Timeline & Security Center",
  secTab3Sub: "Flag risky approval requests, correlate session signals, review 30-day approval insights and clear local history by category.",
  secHonest: "Honest scope: Trusted confirms you know where a repo came from — it never claims the code is safe. Outbound TCP sampling currently runs on macOS and provides signals for your own review.",
  trustGitReadRestricted: "Project hooks & filters disabled",
  trustGitWriteRestricted: "Lists .husky/pre-commit and asks once",
  trustCodexRestricted: "read-only sandbox · asks before every command",
  trustClaudeRestricted: "Ask rules on acting tools · project hooks off",
  trustOtherRestricted: "Blocked from starting in Restricted repos",
  trustNoteRestricted: "Every newly attached repo — or a different folder swapped into the same path — starts Restricted.",
  scanTitle: "Source control → Security",
  scanStatic: "Static scan · zero execution",
  scanRisk: "Review needed",
  scanPkgBody: "Detected a network download piped directly into a shell in an install lifecycle script. Orbit never executes scripts or uploads file contents.",
  scanPullHead: "Review pull · changed after git pull",
  scanPullCount: "2 items",
  scanPullBody: "Compares startup scripts and tracked hook, MCP, .envrc and agent config entries before and after Orbit Pull or Sync.",
  rtTitle: "Security timeline · 10-minute window",
  rtBadge: "3 correlated signals",
  rtStep1: "Sensitive file read approved",
  rtStep1Sub: "Approved read of an environment config file in the same agent session",
  rtStep2: "Watched config file metadata changed",
  rtStep2Sub: "Observed on .claude/settings.json without reading file contents",
  rtStep3: "Non-443 TCP connection sampled (macOS)",
  rtStep3Sub: "Sampled on the CLI process group — raises a non-blocking notice for your review",
  rtFooter: "Security center gathers warnings across workspaces, shows 30-day Approval insights and lets you clear local history by category.",
  tour: "From request to code changes",
  beforeLocale: "Add a",
  afterLocale: "field to the API and display the language on the profile page.",
  context: "Choose context & access in place",
  contextBody: "Use Preview context to check repo names and paths, turn off shared context for just this task, and choose Ask, Accept edits, Approve for me or Fast right in the message bar.",
  approval: "Approve edits with risk flags",
  approvalBody: "In this example, Auto-approve is off. Codex waits for permission to edit profile.ts. Requests touching sensitive files or the network carry risk flags; you can decline or stop just the web repo.",
  tests: "Check tests & stage diff blocks",
  testsBody: "Inspect the pnpm test output and edited code in Chat. Open Review changes to compare diffs by repo and stage individual blocks before committing.",
  resume: "Reopen Chat with a safe queue",
  resumeBody: "After restarting Orbit, ask for more tests in the same conversation. Queued messages recover in a waiting state so nothing runs on its own.",
  featuresNav: "Features",
  features: "A complete workstation inside Orbit",
  featuresBody: "From agent SQL approvals and Keychain secrets to a Git workbench, API Client and built-in browser — verify every result without juggling five apps.",
  featSql: "Agent SQL approvals & Agent SQL Log",
  featSqlBody: "Let an agent query by key set name without ever seeing the password. SELECT runs at once; write statements always pause on Orbit’s approval card with a row-change preview and Production warnings — even with Full access on. A 30-day log stores every query with values masked.",
  featSqlImage: "Claude Code waiting for approval to run an UPDATE with the Shop database key set",
  featSecrets: "Project key sets & encrypted sharing",
  featSecretsBody: "Group passwords, API keys and key files by Dev, Staging and Production in macOS Keychain or Windows Credential Manager. Viewing requires Touch ID or Windows Hello, copied secrets clear after 45 seconds and sharing uses an encrypted .zip archive.",
  featSecretsImage: "Key sets for demo-shop in Secrets with the password hidden",
  featGit: "Git workbench, block staging & Change sets",
  featGitBody: "Stage or unstage individual diff hunks with stale-file checks. Select several commits to reorder and cherry-pick, resolve conflicts in three panes, isolate branches in worktrees and publish multi-repo batches with Change sets.",
  featGitImage: "Commit history and a diff for orbit-api in the Git workbench",
  featEditor: "Keep code and tests in view",
  featEditorBody: "View a route on the left and its test on the right, and restore the layout when you reopen the workspace. Paste files straight from Finder or File Explorer into the tree, with full Vietnamese IME save support.",
  featEditorImage: "Editor split into two groups with orders.ts and orders.test.ts",
  featDatabase: "Read-only database queries by default",
  featDatabaseBody: "Connect to PostgreSQL, MySQL or SQL Server, write SQL with completion and export results to Excel. Connections in Database view stay read-only by default and completely off-limits to agents.",
  featDatabaseImage: "A PostgreSQL query and its results in Database view",
  featHttp: "Test API requests from cURL & OpenAPI",
  featHttpBody: "Save workspace request groups, switch environments and add response assertions. Import straight from cURL or Swagger/OpenAPI without switching tools.",
  featHttpImage: "A 200 OK response to Get profile in API Client",
  featBrowser: "Built-in browser with isolated agent tabs",
  featBrowserBody: "Open localhost in its own tab on Windows or macOS 14 and later. Agent tabs keep browsing data separate from yours; passwords and payments always wait for you. Sign-in windows and downloads currently work on macOS, and Google sign-in isn’t supported yet.",
  featBrowserImage: "A profile page on localhost in Orbit browser",
  featuresMore: "The beta also includes split terminals up to 8 panes per tab (right-click Add to Chat), Docker log and container controls, and a zoomable message image viewer. SSH/SFTP and Sync & Shared Files are still in progress and haven’t been fully tested with real servers.",
  viewSplit: "Two Chats",
  trial: "Experimental",
  cli: "Four familiar CLIs, one unified picker",
  cliBody: "Choose Agent, Model, Effort and Fast mode in a single picker. When you reach a 5-hour limit, switch to another account for the same agent — Orbit never reads provider login token files. Split up to 8 terminal panes per tab and right-click to send logs into Chat.",
  cliCodex: "Approvals appear in Chat; Restricted repos enforce a read-only sandbox and ask before every command.",
  cliClaude: "Approvals appear in Chat; Restricted repos disable project hooks and ask before acting tools.",
  cliGemini: "Runs over ACP with approvals in Orbit; blocked in Restricted repos pending further verification.",
  cliGrok: "Runs over ACP with Grok’s own approval settings; starts only in Trusted projects.",
  cliCost: "You install each CLI and pay the provider directly. Fast mode defaults off per task so you never trigger higher usage silently.",
  tagline: "A multi-repo desktop workspace with local security for coding agents.",
  footProduct: "Product",
  footDocs: "Information",
  footContact: "Contact",
  play: "Play the demo video",
  other: "Other",
  noCli: "None yet",
  demo: "MVP Orbit in one minute",
  demoBody: "Follow a request across the API and web repos, see how Orbit handles long chats and learn when to use Economy. The video uses sample data, background music, Vietnamese captions and English subtitles.",
  mp4: "Open MP4 video",
  contextTime: "Context",
  approvalTime: "Approval",
  resumeTime: "Reopen Chat",
  performanceTime: "Performance",
  measurement: "How does Orbit measure Chat performance?",
  results: "In a macOS test, we collapsed a group of 1,000 completed commands. Orbit renders those commands only when you expand the group. Across four WKWebView configurations, total synchronous processing time for 50 text inputs fell from 23–36 ms to 10–15 ms.",
  method: "The test used sample data and excluded rendering time and AI response times. Results may vary on your device. To reduce background refreshes, choose Settings → General → Resource usage → Economy.",
  mask: "Hide content while sharing your screen",
  maskBody: "Turn on Privacy in File reader to hide paths and previews. For supported formats, choose Show masked preview to see the file with values obscured.",
  maskScope: "Privacy is off by default and applies only to File reader. Security history, SQL logs and approval insights stay local and can be cleared by category.",
  privacyLink: "Learn about agent data & local security",
  beta: "Try MVP Orbit",
  betaBody: "Start with a sample repo. Direct downloads will be available once testing and signature verification are complete.",
  mac: "Tested locally, pending signing and notarization",
  windows: "Experimental installer",
  linux: "Untested",
  betaTerms: "Beta terms",
  email: "Email for beta access",
  emailError: "Enter a valid email address with an @ sign.",
  os: "Your operating system",
  osError: "Choose your operating system.",
  cliLabel: "CLIs you use",
  cliError: "Choose at least one option.",
  repos: "Git repos you usually open at once",
  reposError: "Choose how many repos you usually open.",
  submit: "Open signup email",
  note: "This opens a draft in your email app. Send it to finish signing up. If it doesn’t open, email",
  questions: "Frequently asked questions",
  source: "The development repo is currently private. You can follow the",
  sourceLink: "landing page on GitHub",
  donations: "We’ll open voluntary contributions for code signing and testing later.",
  faqTrust: "Is it safer to open an unfamiliar repo from the internet?",
  faqTrustBody: "Every newly attached repo starts Restricted: Git reads disable repo hooks and filters, root package.json install scripts are statically scanned, Codex runs in a read-only sandbox asking before every command, and Claude Code disables project hooks. Revoking trust ends active sessions right away. Still, no tool makes every unknown repo completely safe — always review before running commands.",
  faqDb: "Can an agent see my database password when running SQL?",
  faqDbBody: "No. Passwords live in macOS Keychain or Windows Credential Manager and Orbit opens the connection itself. SELECT runs at once, while any write or schema change always pauses on Orbit’s own approval card — even with Full access on — and Agent SQL Log stores 30 days of masked queries. Note that query results returned to the agent are not masked.",
  monorepo: "Do I need to merge my repos into a monorepo?",
  monorepoBody: "No. Each folder keeps its location and Git history when you add it to a workspace. Removing the workspace leaves your files on disk.",
  mock: "Can I try Orbit before installing a CLI?",
  mockBody: "Yes. Choose Mock demo to try approvals and review diffs with two local sample repos.",
  commit: "When does Orbit ask before committing or pushing?",
  commitBody: "Switch access modes right in the message bar: Ask for approval asks for everything, Accept edits approves safe file edits only, and Approve for me still asks before commits, pushes or network commands. Full access requires its own confirmation in a Trusted project.",
  updates: "Does Orbit install updates automatically?",
  updatesBody: "No. By default, you check for updates manually in About. The optional daily check only notifies you when a new version is available.",
  report: "How can I report a bug privately?",
  reportBody: "Send a description by",
  reportLink: "email",
  redact: "Remove API keys, personal paths and customer data first.",
  guide: "Read the guidelines",
  privacyTitle: "Privacy and data shared with AI | MVP Orbit",
  privacyDescription: "Learn about Project Trust, Orbit Security Scanner, what MVP Orbit sends to coding agents, Agent SQL Log and the limits of Privacy during screen sharing.",
  privacyPreview: "Privacy mode in MVP Orbit’s File reader",
  privacyHeading: "Privacy and data access",
  privacyIntro: "This page explains how MVP Orbit handles local data, Project Trust and Security Scanner, what it sends to coding agent CLIs and what Privacy mode can hide during screen sharing.",
  agentData: "1. Data shared with coding agents",
  agentDataBody: "When you use Chat, run a task or start a workflow, the provider may receive your request, the contents of files read by tools and shared context. Before you start, select Preview context to review it. Clear Include shared context in this task to turn it off for that task. Terminal has separate settings. MVP Orbit does not read Codex or Claude login token files or call token refresh APIs.",
  projectTrustHeading: "2. Project Trust and Orbit Security Scanner",
  projectTrustBody: "Every newly attached project starts Restricted until you trust it. Git reads disable repository hooks and filters; before committing, pushing, fetching or pulling in a Restricted project, Orbit lists programs Git may run and asks once. Codex runs with a read-only sandbox and asks before every command; Claude Code disables project hooks and asks before acting tools; Grok and Antigravity do not start in Restricted projects. Revoking trust ends active sessions. Trusted confirms origin only and never guarantees code is safe.",
  scannerPrivacyBody: "Security Scanner statically inspects root package.json install scripts and compares hook, MCP and agent config changes after Orbit Pull or Sync completely on-device, without running code or uploading files. Runtime Security, the 10-minute Security timeline, Security center and 30-day Approval insights store only local classification codes — never command lines or secrets — with zero telemetry. You can preview and clear each historical category in Security center → Local data.",
  access: "3. Agent permissions and database access",
  auto: "You choose the access mode right in the conversation: Ask for approval, Accept edits, Approve for me or Full access. Approve for me is on by default, logs approved actions and still asks before committing, pushing, running network commands, editing sensitive configs or deleting source files. The app refuses to start if settings escalated above the mode shown.",
  full: "Full access is off by default and available only in Trusted projects after a per-agent confirmation. Orbit still asks before writing files outside allowed folders. Grok has its own approval settings. Only you can access connections and passwords in Database view. Orbit never shares them with agents or terminals. Secrets follows separate rules below.",
  secretsAccess: "Secrets is experimental. Agents can only use database key sets you allow per key set or environment (on by default for new Dev and Staging sets, off for Production and imported sets). Orbit makes the connection and never gives key values to the agent. SELECT runs at once; all other SQL waits on Orbit’s own approval card with a row-change preview, even with Full access on. Agent SQL Log keeps 30 days of queries with values, numbers and comments masked to ?. Query results go to the AI provider unmasked, so avoid using it with real personal data.",
  browserAccess: "During a task, an agent can open and use pages in Orbit browser without asking at each step. You enter passwords and payment details yourself. Agent tabs keep separate browsing data from yours. A web page can still contain instructions that influence the agent.",
  limits: "4. Limits of Privacy mode during screen sharing",
  limitsBody: "Privacy is off by default in File reader. When enabled, it hides paths and previews. For supported formats, choose Show masked preview to see a version with values obscured. Check the content before sharing your screen. Privacy cannot hide content you already opened in a terminal outside Orbit or content displayed before you enabled Privacy.",
  privateReports: "5. Private bug reports",
  privateReportsBody: "Keep API keys, personal paths, customer names and screenshots containing real data out of public issues. Report security bugs and incidents involving sensitive data through a private channel before disclosing them publicly.",
  stars: "6. GitHub stars on this website",
  starsBody: "To display the landing page repository’s star count, your browser sends a request to api.github.com. GitHub receives your connection’s IP address. The request excludes cookies, the current page address and data from the app. Your browser caches the count and update time for one hour.",
  termsTitle: "Beta terms | MVP Orbit",
  termsDescription: "Review platform support for macOS, Windows and Linux, your responsibilities when using third-party CLIs and how voluntary contributions work.",
  termsPreview: "A workspace with two Git repos in the MVP Orbit beta",
  termsHeading: "Beta terms and voluntary contributions",
  termsIntro: "MVP Orbit is in early testing. We recommend trying it with a sample repo or a copy of your data before using it on production projects.",
  platforms: "1. Platform support",
  platformsBody: "Our primary test platform is macOS on Apple Silicon. The experimental Windows x64 installer needs further testing on lower-end machines and further checks of the signing process. We haven’t tested Linux yet. Keep your existing source code backup process in place during the beta.",
  thirdParty: "2. Third-party CLIs and accounts",
  thirdPartyBody: "Codex, Claude Code, Antigravity CLI and Grok are independent tools from their respective providers. You are responsible for installation, signing in, following each provider’s terms and paying any charges.",
  support: "3. Voluntary contributions",
  supportBody: "Contributions are entirely voluntary. They help cover signing certificates for macOS and Windows releases and the cost of test devices. A contribution does not create a service contract or guarantee any feature or release date."
}

function localized(vi, en) {
  return document.documentElement.lang === 'en' ? en : vi
}

function setupLanguage() {
  const root = document.documentElement
  const controls = document.querySelectorAll('[data-lang]')
  const bindings = []
  function bind(element, property, key) {
    const original = element[property]
    const translation = english[key] ?? original
    bindings.push(() => { element[property] = localized(original, translation) })
  }
  for (const el of document.querySelectorAll('[data-i18n]')) bind(el, 'textContent', el.dataset.i18n)
  for (const el of document.querySelectorAll('[data-label]')) bind(el, 'ariaLabel', el.dataset.label)
  for (const el of document.querySelectorAll('[data-alt]')) bind(el, 'alt', el.dataset.alt)

  const page = document.querySelector('title').dataset.i18n.replace(/Title$/, '')
  const schema = document.querySelector('[type="application/ld+json"]')
  const data = JSON.parse(schema.textContent)
  const description = document.querySelector('meta[name=description]')
  bind(description, 'content', page + 'Description')
  for (const el of document.querySelectorAll('meta[property="og:image:alt"], meta[name="twitter:image:alt"]')) {
    bind(el, 'content', page + 'Preview')
  }
  const form = document.querySelector('.form')
  if (form) {
    for (const [key, value] of Object.entries({
      fix: 'Please check the highlighted fields ({n}).',
      sending: 'Sending…',
      failed: 'Couldn’t send your request. Your entries are still here. Please try again.',
      sent: 'You’re on the beta list. We’ll email the installer and its SHA-256 checksum when ready.'
    })) {
      const original = form.dataset[key]
      bindings.push(() => { form.dataset[key] = localized(original, value) })
    }
    const mail = form.querySelector('a[href^="mailto:"]')
    const original = mail.href
    bindings.push(() => {
      mail.href = form.action = localized(original, original.split('?')[0] + '?subject=MVP%20Orbit%20beta%20signup')
    })
  }

  function apply(lang) {
    root.lang = lang
    for (const button of controls) button.setAttribute('aria-pressed', button.dataset.lang === lang)
    for (const update of bindings) update()
    for (const el of document.querySelectorAll('meta[property="og:title"], meta[name="twitter:title"]')) el.content = document.title
    for (const el of document.querySelectorAll('meta[property="og:description"], meta[name="twitter:description"]')) el.content = description.content
    document.querySelector('meta[property="og:locale"]').content = localized('vi_VN', 'en_US')
    data.inLanguage = lang
    data.name = document.title
    data.description = description.content
    if (data.mainEntity) data.mainEntity.description = description.content
    schema.textContent = JSON.stringify(data)
    document.dispatchEvent(new Event('orbit-language'))
  }

  for (const button of controls) button.onclick = () => {
    const lang = button.dataset.lang
    if (lang === root.lang) return
    // Keep the visible section in place when the new copy wraps differently.
    const anchor = [...document.querySelectorAll('main section, article > div')]
      .find(el => el.getBoundingClientRect().bottom > innerHeight * .3)
    const top = anchor?.getBoundingClientRect().top
    apply(lang)
    if (anchor && scrollY > 0) window.scrollBy({top: anchor.getBoundingClientRect().top - top, behavior: 'instant'})
    try { localStorage.setItem('orbit.lang', lang) } catch {}
  }
  let saved
  try { saved = localStorage.getItem('orbit.lang') } catch {}
  apply(saved === 'en' ? 'en' : 'vi')
}
