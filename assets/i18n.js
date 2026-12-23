// Vietnamese copy lives in the HTML so the site also works without JavaScript.
const english = {
  navigation: "Main navigation",
  language: "Language",
  join: "Join the beta",
  screens: "MVP Orbit views",
  video: "MVP Orbit demo with two Git repositories",
  chapters: "Jump to a chapter",
  viewer: "Screenshot viewer",
  close: "Close screenshot",
  contextImage: "Context preview in New task",
  approvalImage: "A request to edit orbit-web with the Accept once button",
  chatImage: "Test results and new lines of code in Chat",
  resumeImage: "A request for more tests in a reopened Chat session",
  terminalImage: "The web and API projects in MVP Orbit’s Terminals view",
  privacyImage: "File reader with paths and content hidden in Privacy mode",
  skip: "Skip to content",
  workflow: "Workflow",
  privacy: "Privacy",
  faq: "FAQ",
  joinShort: "Join",
  terms: "Terms",
  top: "Back to top ↑",
  back: "Back to MVP Orbit",
  indexTitle: "MVP Orbit – A desktop app for multiple Git repositories",
  indexDescription: "Open multiple Git repos in one workspace, assign tasks to coding agents and review diffs by repo. Watch 60s demo and join the beta.",
  indexPreview: "MVP Orbit showing changes in orbit-api and orbit-web",
  hero: "One task, many\u00a0Git\u00a0repos.",
  intro: "Open your API and web repos in the same MVP Orbit workspace. Give AI a task and review changes in each repo from your desktop.",
  signup: "Join the beta",
  watch: "Watch 60s demo",
  tour: "From request to code changes",
  beforeLocale: "Add a",
  afterLocale: "field to the API and display the language on the profile page.",
  context: "Choose what to share",
  contextBody: "Use Preview context to check repo names and paths. You can turn off shared context for just this task.",
  approval: "Approve file edits",
  approvalBody: "In this example, Auto-approve is off. Codex waits for permission to edit profile.ts. You can decline the edit or stop work on just the web repo.",
  tests: "Check the test results",
  testsBody: "Inspect the pnpm test output and the edited code in Chat. Open Review changes to compare diffs for each repo before committing.",
  resume: "Pick up where you left off",
  resumeBody: "When you reopen Orbit, ask for more tests for the locale field in the same conversation.",
  featuresNav: "Features",
  features: "Check the results in Orbit",
  featuresBody: "Read code, run queries and call APIs without switching apps.",
  featSplit: "Run two Chats side by side",
  featSplitBody: "Let Codex work on the API while Claude Code checks it in a second Chat. If you reach a usage limit, switch to another account for the same agent with a handoff note you review first.",
  featSplitImage: "Codex and Claude Code Chats side by side",
  featEditor: "Keep code and tests in view",
  featEditorBody: "Split the editor into two tab groups, with a route on the left and its test on the right. Orbit restores the layout when you reopen the workspace. You can also paste files from your computer into Explorer.",
  featEditorImage: "Editor split into two groups with profile.ts and profile.test.ts",
  featGit: "Browse Git history and cherry-pick",
  featGitBody: "Select several commits, arrange their order and cherry-pick them onto the current branch. Preview a merge before running it and resolve conflicts in three panes. Each branch can have its own worktree.",
  featGitImage: "Commit history and a diff for orbit-api in the Git workbench",
  featDatabase: "Query your database",
  featDatabaseBody: "Connect to SQL Server, PostgreSQL or MySQL, write SQL with completion and export results to Excel. Connections are read-only by default. Orbit never shares your connections or passwords with agents.",
  featDatabaseImage: "A PostgreSQL query and its results in Database view",
  featHttp: "Test API requests",
  featHttpBody: "Save requests in groups, switch environments and add checks for each response. Import requests from cURL or an OpenAPI file.",
  featHttpImage: "A 200 OK response to Get profile in API Client",
  featBrowser: "Preview web pages in Orbit",
  featBrowserBody: "Open localhost or any website in its own tab. Orbit browser requires Windows or macOS 14 and later. Sign-in windows and file downloads currently work only on macOS. Google sign-in isn’t supported yet.",
  featBrowserImage: "A profile page on localhost in Orbit browser",
  featuresMore: "The beta also includes a Docker view for reading logs and restarting containers. SSH/SFTP and Sync & Shared Files are still in progress and haven’t been fully tested with real servers.",
  demo: "MVP Orbit in one minute",
  demoBody: "Follow a request across the API and web repos, see how Orbit handles long chats and learn when to use Economy. The video uses sample data, background music, Vietnamese captions and English subtitles.",
  mp4: "Open MP4 video",
  contextTime: "00:15 Context",
  approvalTime: "00:25 Approval",
  resumeTime: "00:38 Reopen Chat",
  performanceTime: "00:44 Performance",
  measurement: "How does Orbit measure Chat performance?",
  results: "In a macOS test, we collapsed a group of 1,000 completed commands. Orbit renders those commands only when you expand the group. Across four WKWebView configurations, total synchronous processing time for 50 text inputs fell from 23–36 ms to 10–15 ms.",
  method: "The test used sample data and excluded rendering time and AI response times. Results may vary on your device. To reduce background refreshes, choose Settings → General → Resource usage → Economy.",
  cli: "Use your preferred CLI",
  cliBody: "Open a separate terminal for each repo. Run Codex, Claude Code, Antigravity CLI or Grok with the account you already use on your machine.",
  cliCost: "You install each CLI and pay the provider directly for usage.",
  mask: "Hide content while sharing your screen",
  maskBody: "Turn on Privacy in File reader to hide paths and previews. For supported formats, choose Show masked preview to see the file with values obscured.",
  maskScope: "Privacy is off by default and applies only to File reader.",
  privacyLink: "See what data agents receive",
  beta: "Try MVP Orbit",
  betaBody: "Start with a sample repo. Direct downloads will be available once testing and signature verification are complete.",
  mac: "Tested locally, pending signing and notarization",
  windows: "Experimental installer",
  linux: "Untested",
  betaTerms: "Beta terms",
  email: "Email for beta access",
  emailError: "Enter a valid email address with an @ sign.",
  os: "Operating system",
  osError: "Specify macOS Apple Silicon or Windows x64.",
  cliLabel: "Installed CLI",
  cliError: "Enter the CLI you want to try, such as Codex, Claude Code or Mock.",
  repos: "How many Git repos do you usually open at once?",
  reposError: "Enter the number of repos you work with at once, such as 2 or 3.",
  submit: "Open signup email",
  note: "This opens a draft in your email app. Send it to finish signing up. If it doesn’t open, email",
  questions: "Frequently asked questions",
  source: "The development repo is currently private. You can follow the",
  sourceLink: "landing page on GitHub",
  donations: "We’ll open voluntary contributions for code signing and testing later.",
  monorepo: "Do I need to merge my repos into a monorepo?",
  monorepoBody: "No. Each folder keeps its location and Git history when you add it to a workspace. Removing the workspace leaves your files on disk.",
  mock: "Can I try Orbit before installing a CLI?",
  mockBody: "Yes. Choose Mock demo to try approvals and review diffs with two local sample repos.",
  commit: "When does Orbit ask before committing or pushing?",
  commitBody: "With Auto-approve, Orbit still asks before a commit or push. Full access approves both automatically. Grok has its own approval settings.",
  updates: "Does Orbit install updates automatically?",
  updatesBody: "No. By default, you check for updates manually in About. The optional daily check only notifies you when a new version is available.",
  report: "How can I report a bug privately?",
  reportBody: "Send a description by",
  reportLink: "email",
  redact: "Remove API keys, personal paths and customer data first.",
  guide: "Read the guidelines",
  privacyTitle: "Privacy and data shared with AI | MVP Orbit",
  privacyDescription: "Learn what MVP Orbit sends to coding agents, how to disable shared context, what each agent can access and the limits of Privacy during screen sharing.",
  privacyPreview: "Privacy mode in MVP Orbit’s File reader",
  privacyHeading: "Privacy and data access",
  privacyIntro: "This page explains how MVP Orbit handles local data, what it sends to coding agent CLIs and what Privacy mode can hide during screen sharing.",
  agentData: "1. Data shared with coding agents",
  agentDataBody: "When you use Chat, run a task or start a workflow, the provider may receive your request, the contents of files read by tools and shared context. Before you start, select Preview context to review it. Clear Include shared context in this task to turn it off for that task. Terminal has separate settings. MVP Orbit does not read Codex or Claude login token files or call token refresh APIs.",
  access: "2. Agent permissions and database access",
  auto: "Auto-approve is on by default and logs actions it approves. Read tools can open files in the task folder, including files containing credentials. With Auto-approve, Orbit still asks before committing, pushing, deploying or deleting important data.",
  full: "Full access is off by default. If you enable it for an agent, Orbit also automatically approves that agent’s commit and push requests. It still asks before each file write outside the allowed folders. Grok has its own approval settings. Only you can access connections and passwords in Database view. Orbit never shares them with agents or terminals.",
  browserAccess: "During a task, an agent can open and use pages in Orbit browser without asking at each step. You enter passwords and payment details yourself. Agent tabs keep separate browsing data from yours. A web page can still contain instructions that influence the agent.",
  limits: "3. Limits of Privacy mode during screen sharing",
  limitsBody: "Privacy is off by default in File reader. When enabled, it hides paths and previews. For supported formats, choose Show masked preview to see a version with values obscured. Check the content before sharing your screen. Privacy cannot hide content you already opened in a terminal outside Orbit or content displayed before you enabled Privacy.",
  privateReports: "4. Private bug reports",
  privateReportsBody: "Keep API keys, personal paths, customer names and screenshots containing real data out of public issues. Report security bugs and incidents involving sensitive data through a private channel before disclosing them publicly.",
  stars: "5. GitHub stars on this website",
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
