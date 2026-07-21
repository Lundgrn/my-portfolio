import PageBackground from "../components/PageBackground";

export default function CV() {
  return (
    <main className="relative min-h-screen bg-zinc-50 px-6 py-16 flex flex-col items-center">
      <PageBackground src="/hobbies/linux.svg" alt="Linux" />
      <div className="relative z-10 max-w-2xl w-full mb-6">

          < a href="/"
          className="inline-flex items-center gap-2 text-zinc-600 hover:text-zinc-900 transition-colors text-sm font-medium"
        >
          ← Back home
        </a>
      </div>

      <div className="relative z-10 max-w-2xl w-full font-mono text-sm text-zinc-800 bg-white rounded-xl shadow-sm border border-zinc-200 p-8 overflow-x-auto">
        <p className="text-zinc-500 mb-4">
          andreas@portfolio:~$ tree cv/
        </p>

        <pre className="whitespace-pre leading-6">
{`.
├── education/
│   ├── ec-utbildning-vasteras.txt   (2018 – 2020)
│   │   └── Front End Developer
│   └── it-gymnasiet.txt            (2010 – 2013)
│       └── Multimedia, Electrical Engineering focus
│
├── experience/
│   ├── dstny-for-service-providers.txt   (2021 – present)
│   │   ├── Operations and Support Technician
│   │   └── QA Owner, Analytics product
│   ├── loopia-ab.txt                     (2020 – 2021)
│   │   └── Firstline Support — website & email troubleshooting
│   └── acecom-ab.txt                     (2019 – 2020)
│       ├── Internship (LIA 1 & 2)
│       ├── Worked with Trello, Slack/Teams
│       └── Built an invoice product for a client
│
└── skills/
    ├── languages.txt
    │   └── HTML5, CSS3, JavaScript, TypeScript, PHP, C#
    ├── frameworks.txt
    │   └── ReactJS, AngularJS, Angular 18, VueJS
    ├── platforms.txt
    │   └── Microsoft 365, SharePoint, WordPress, Sitebuilder
    ├── tools.txt
    │   └── Git, GitLab, Bitbucket, Jira, Atlassian
    └── other.txt
        └── PowerShell, Robot Framework, Windows & macOS
`}
        </pre>
      </div>
    </main>
  );
}