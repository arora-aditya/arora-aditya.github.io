import type { CompanyExperience } from '../types/site';

export const experienceGroups: CompanyExperience[] = [
  {
    id: 'google',
    companyName: 'Google',
    companyWebsite: 'https://google.com',
    overallTimeline: 'Jul 2022 – Present',
    roles: [
      {
        id: 'google-ai-uber-tech-lead',
        title: 'AI Uber Tech Lead',
        timeline: 'May 2026 – Present',
        location: 'Waterloo, ON',
        current: true,
        points: [
          [
            {
              text: 'Leading internal and external AI engineering efforts within Google Cloud FinOps — see ',
            },
            {
              text: "Spend Caps & AI Cost Visibility (Google Cloud Next '26)",
              href: 'https://cloud.google.com/blog/topics/cost-management/introducing-spend-caps-ai-cost-visibility-next26',
            },
            { text: '.' },
          ],
        ],
      },
      {
        id: 'google-tl-cloud-optimization',
        title: 'Technical Lead - Cloud Optimization',
        timeline: 'Dec 2024 – Jun 2026',
        location: 'Waterloo, ON',
        points: [
          'Led engineering efforts as TL of Cost Optimization under Google Cloud FinOps',
        ],
      },
      {
        id: 'google-software-engineer',
        title: 'Software Engineer',
        timeline: 'Jul 2022 – Dec 2024',
        location: 'Waterloo, ON',
        points: [
          'Worked on the Google Cloud - Cost Optimization team',
          'Led multi-quarter transformation of Committed Use Discount recommendations offering by optimizing into a SQL based architecture to improve pipeline run-time by 50%, and cutting resource costs by 60%',
          'Architected, led and implemented release of Committed Use Discount scenario modelling launched at FinOps X San Diego across a team of 5 SWEs',
          'Mitigated 10+ team wide production incidents, and drove postmortem efforts that led to a 10% improvement in data pipeline reliability and runtime',
          "Owned and expanded CUD recommendations offering to non-USD customers, unlocking potential annualized customer savings over $100Ms, while mindful of customers' negotiated contracts, on a large scale Java map-reduce pipeline processing 1 trillion line items daily",
          "Built a single pane of glass view of the team's operational health dashboard including 80+ metrics on SLO/SLA, performance, reliability and production incidents",
          'Organized, directed and tracked team progress as scrum leader for infrastructure data pipelines, driving daily standups, biweekly syncs, demos and retrospectives',
        ],
      },
    ],
  },
  {
    id: 'wish',
    companyName: 'Wish',
    companyWebsite: 'https://wish.com',
    overallTimeline: 'May 2020 – Dec 2021',
    roles: [
      {
        id: 'wish-ml-engineering-intern',
        title: 'ML Engineering Intern',
        timeline: 'Sep 2021 – Dec 2021',
        location: 'San Francisco, CA (Remote)',
        points: [
          'Built a k8s service to predict the lifetime value of ~200M users on a daily basis to be used for return on ad-spend prediction, financial forecasting and A/B test analysis for better user targeting',
          'Onboarded and supported 1 new intern, and 3 full time data scientists and engineers to the team',
          'Setup core ETL infrastructure to enable Spark/Airflow to work with new in-house data lake',
        ],
      },
      {
        id: 'wish-data-scientist-intern',
        title: 'Data Scientist Intern',
        timeline: 'Jan 2021 – Apr 2021',
        location: 'San Francisco, CA (Remote)',
        points: [
          'Built a 94% accurate model to predict the probability of the user refunding an item within 90 days',
          'Reduced refund abuse by 30% by developing a single scoring mechanism for each user to accurately reflect the abuse by them and their linked accounts against Wish refund policies',
          'Improved revenue by 2% by using XGBoost to conduct explainable user segmentation to isolate clusters of users that purchase up to 10x more from user generated content',
        ],
      },
      {
        id: 'wish-software-engineering-intern',
        title: 'Software Engineering Intern',
        timeline: 'May 2020 – Sep 2020',
        location: 'San Francisco, CA (Remote)',
        points: [
          'Improved transaction success by 3% for an annualized improvement in GMV by $15M by setting up remove item retry mechanism for insufficient fund transactions',
          'Improved traceability of fraudulent actors by marking user sessions with a multi-factor authentication session key to log high risk events',
          'Increased average customer satisfaction by 3% by designing a user flow to allow users to change their payment method after placing an order',
          'Setup infrastructure using Pytest fixtures to enable improved testing coverage for key code paths',
          'Reduced fraud through post-purchase address change by incorporating address verification flows',
        ],
      },
    ],
  },
  {
    id: 'uwaterloo-ece',
    companyName: 'ECE, University of Waterloo',
    companyWebsite:
      'https://uwaterloo.ca/electrical-computer-engineering/about/people/dw2wrig',
    overallTimeline: 'May 2021 – Aug 2021',
    roles: [
      {
        id: 'uwaterloo-ece-research-assistant',
        title: 'Software Engineer - Research Assistant',
        timeline: 'May 2021 – Aug 2021',
        location: 'Waterloo, ON',
        points: [
          "Worked under Prof. Derek Wright to build an internal platform using Postgres, Node and React for managing the ECE departments' CEAB requirements",
        ],
      },
    ],
  },
  {
    id: 'sage-co',
    companyName: 'Sage Co',
    companyWebsite: 'https://thesage.co',
    overallTimeline: 'May 2018 – Feb 2021',
    roles: [
      {
        id: 'sage-co-partner-tech-lead',
        title: 'Partner, Technology Lead',
        timeline: 'May 2018 – Feb 2021',
        location: 'Waterloo, ON',
        points: [
          'Designing the online presence and building websites for SMBs in North America (portfolio to date includes community websites, local newspapers, law firms, and small print shops)',
          'Responsible for managing the technical direction of the company, and leading the charge on all things technical',
          'Services include branding, web design & development, custom CMS, website audits, Shopify stores, and SEO optimization',
        ],
      },
    ],
  },
  {
    id: 'kitchenmate',
    companyName: 'KitchenMate',
    companyWebsite: 'https://kitchenmate.com',
    overallTimeline: 'Sep 2019 – Dec 2019',
    roles: [
      {
        id: 'kitchenmate-software-engineering-intern',
        title: 'Software Engineering Intern',
        timeline: 'Sep 2019 – Dec 2019',
        location: 'Toronto, ON',
        points: [
          'Improved legibility and reduced frame jitter by 50% by adding support for on device text and custom animation rendering for new display on proprietary cooker using Python and Pillow',
          'Built a top level overview dashboard with all internal high level KPIs in Metabase/PostgreSQL to allow for effective decision making process on our corporate customers in a single glance',
          'Increased customer food satisfaction by 30% by devising a data driven approach to menu design after analysing dish reviews to isolate metrics that better define the popularity of a dish',
          'Developed over 70 dashboards in Postgres to measure KPIs across the board to promote data driven decision making at all levels of the company',
        ],
      },
    ],
  },
  {
    id: 'draperai-perpetua',
    companyName: 'DraperAI (Perpetua)',
    companyWebsite: 'https://perpetua.io',
    overallTimeline: 'Jan 2019 – Apr 2019',
    roles: [
      {
        id: 'draperai-data-engineering-intern',
        title: 'Data Engineering Intern',
        timeline: 'Jan 2019 – Apr 2019',
        location: 'Waterloo, ON',
        points: [
          'Reduced customer conversion time by 15% by building a tool to entice new customers',
          'Improved bid accuracy by 30% by analyzing and suggesting changes to core bidding algorithm',
          'Found 3 high priority production issues affecting 10% of our marquee customers',
          'Built an internal tool to detect and alert system downtime using SQL and Metabase',
        ],
      },
    ],
  },
  {
    id: 'machine-intelligence-lab',
    companyName: 'Machine Intelligence Lab',
    companyWebsite:
      'https://uwaterloo.ca/centre-pattern-analysis-machine-intelligence/',
    overallTimeline: 'Sep 2018 – Dec 2018',
    roles: [
      {
        id: 'mil-ml-engineer-research-assistant',
        title: 'ML Engineer - Research Assistant',
        timeline: 'Sep 2018 – Dec 2018',
        location: 'Waterloo, ON',
        points: [
          'Built a NLP chatbot in Python and Dialogflow for grocery chain Loblaws under Prof Fakhri Karray to allow customers to ask contextual questions while in store',
          'Ported over existing system from slower excel sheet frameworks to PostgreSQL to improve net performance by 30%',
          'Developed a low latency API endpoint in Python from scratch to serve Loblaws customers',
        ],
      },
    ],
  },
  {
    id: 'lcbo-next',
    companyName: 'LCBO|next',
    overallTimeline: 'May 2018 – Sep 2018',
    roles: [
      {
        id: 'lcbo-next-ds-fullstack-intern',
        title: 'Data Scientist // Full Stack Developer Intern',
        timeline: 'May 2018 – Sep 2018',
        location: 'Kitchener, ON',
        points: [
          "Wrote complete CRUD web apps and REST APIs from scratch with less than 0.1% downtime to serve data to multiple internal applications to serve LCBO's customers",
          'Managed and maintained the sole Kubernetes cluster running an Elasticsearch instance',
          'Implemented an 85% accurate sales forecasting model from scratch to anticipate uptick in sales of products after incorporating the weather forecast',
          "Visualised and analysed sales trends at top retail locations to classify products into priority based classes to support LCBO's retail and supply chain divisions",
        ],
      },
    ],
  },
  {
    id: 'watonomous',
    companyName: 'WATonomous',
    companyWebsite: 'https://watonomous.ca/#/',
    overallTimeline: 'Jan 2018 – May 2018',
    roles: [
      {
        id: 'watonomous-core-perception-member',
        title: 'Core Perception Member',
        timeline: 'Jan 2018 – May 2018',
        location: 'Waterloo, ON',
        points: [
          "Core Member of the perception team as part of GM's AutoDrive Challenge",
          'Implemented a 5% more efficient model to identify lane markings in OpenCV',
          'Improved existing traffic sign detection computer vision models in Tensorflow by 15% using hyperparameter tuning and regularisation',
        ],
      },
    ],
  },
  {
    id: 'waterloop',
    companyName: 'Waterloop',
    companyWebsite: 'https://www.waterloop.ca/',
    overallTimeline: 'Sep 2017 – Mar 2018',
    roles: [
      {
        id: 'waterloop-web-lead',
        title: 'Web Lead',
        timeline: 'Sep 2017 – Mar 2018',
        location: 'Waterloo, ON',
        points: [
          'Redesigned the entire new website as part of revamped branding in Fall 2017 with the help of Embedded JS templating on a Node.js server',
          'Minimized code duplication on the new website using a template engine that allowed for 30% page load boost while making it easier to maintain',
          'Improved page load time by 20% by creating responsive vector images in D3.js instead of using heavier and less efficient frameworks',
          'Implemented an efficient static string method to improve memory management as part of the embedded systems team',
        ],
      },
    ],
  },
  {
    id: 'fino-bank',
    companyName: 'FINO Bank',
    companyWebsite: 'https://www.finobank.com/',
    overallTimeline: 'Summer 2017',
    roles: [
      {
        id: 'fino-bank-software-engineer-intern',
        title: 'Software Engineer Intern',
        timeline: 'Summer 2017',
        location: 'Mumbai, MH',
        points: [
          'Improved efficiency of backend script by 300 times by using hash tables and used this to implement an interactive dashboard to visualise revenue of top merchants and their sales breakdown',
          'Conceptualised, designed and implemented a dashboard to track the performance of new merchants month on month to predict merchants who had a better chance to increase the revenue',
          'Used d3js for the visualisation and Python for the back end.',
        ],
      },
    ],
  },
];
