import type { Module, Badge } from '../types';

export const modules: Module[] = [
  {
    id: 'explore',
    title: 'Explore',
    tagline: 'Discovering HUB Ocean',
    description:
      'Learn how to navigate the HUB Ocean platform, understand its data model, and find the datasets you need for your research.',
    color: 'ocean',
    icon: 'compass',
    estimatedTime: '1.5 hrs',
    lessons: [
      {
        id: 'explore-1',
        title: 'What is HUB Ocean?',
        duration: '8 min',
        xp: 20,
        summary: 'An introduction to the mission, the data platform, and why ocean data matters.',
        body: [
          'HUB Ocean is a data-sharing platform built to unite fragmented ocean data from research institutions, governments, and industry into a single, accessible ecosystem.',
          'The mission is simple: better data leads to better decisions for ocean health. HUB Ocean collects, harmonizes, and publishes datasets ranging from sea temperature and plastic pollution to shipping traffic and marine biodiversity.',
          "In this lesson, you'll get a bird's-eye view of the platform and the kinds of problems it helps researchers, students, and policymakers solve.",
        ],
      },
      {
        id: 'explore-2',
        title: 'Exploring the platform',
        duration: '10 min',
        xp: 20,
        summary: 'A guided tour of the workspace, search tools, and data catalog layout.',
        body: [
          'The HUB Ocean workspace is organized around three core areas: the Data Catalog, the Workbench, and the Community Hub.',
          'The Data Catalog is where every published dataset lives, searchable by theme, geography, and time range. The Workbench is your personal analysis space. The Community Hub connects you with other researchers and published projects.',
          "We'll walk through the top navigation, the global search bar, and how saved views help you get back to the data you use most.",
        ],
      },
      {
        id: 'explore-3',
        title: 'Finding datasets',
        duration: '12 min',
        xp: 25,
        summary: 'Search, filter, and preview strategies to quickly locate relevant ocean datasets.',
        body: [
          "With thousands of datasets in the catalog, precise search matters. You'll learn how to combine keyword search with filters for region, depth, data type, and licensing.",
          'Dataset preview cards give you a fast summary — spatial coverage, update frequency, and data quality score — before you commit to downloading or connecting to a dataset.',
          "We'll also cover saving datasets to a personal collection so your favorite sources are always one click away.",
        ],
      },
      {
        id: 'explore-4',
        title: 'Understanding metadata',
        duration: '10 min',
        xp: 20,
        summary: 'Why metadata is the map to trustworthy data, and how to read it.',
        body: [
          'Metadata tells you who collected the data, how, when, and under what conditions — the difference between data you can trust and data that misleads.',
          "You'll learn to read provenance chains, spatial and temporal resolution, units of measurement, and licensing terms attached to each dataset.",
          'Good metadata literacy is the single most useful skill for working with any open data platform, not just HUB Ocean.',
        ],
      },
    ],
    activities: [
      {
        id: 'explore-quiz',
        title: 'Knowledge Check: Platform Basics',
        description: 'Quick quiz to confirm you understand the HUB Ocean workspace.',
        xp: 30,
        content: {
          kind: 'quiz',
          questions: [
            {
              id: 'q1',
              prompt: 'Which workspace area holds every published dataset in HUB Ocean?',
              options: [
                { id: 'a', label: 'The Workbench' },
                { id: 'b', label: 'The Data Catalog', correct: true },
                { id: 'c', label: 'The Community Hub' },
                { id: 'd', label: 'The Admin Panel' },
              ],
              explanation: 'The Data Catalog is the searchable home for every dataset published on the platform.',
            },
            {
              id: 'q2',
              prompt: 'What does a dataset preview card typically show before you open the full dataset?',
              options: [
                { id: 'a', label: 'Only the file size' },
                { id: 'b', label: 'The author’s personal contact info' },
                { id: 'c', label: 'Spatial coverage, update frequency, and a data quality score', correct: true },
                { id: 'd', label: 'Nothing, previews are unavailable' },
              ],
              explanation: 'Preview cards are designed to give you a fast, trustworthy summary before committing to a dataset.',
            },
            {
              id: 'q3',
              prompt: 'Why is metadata important when choosing a dataset?',
              options: [
                { id: 'a', label: 'It makes the dataset load faster' },
                { id: 'b', label: 'It explains provenance, resolution, and licensing so you can trust the data', correct: true },
                { id: 'c', label: 'It is only relevant to platform administrators' },
                { id: 'd', label: 'It replaces the need for the actual data' },
              ],
              explanation: 'Metadata is what lets you evaluate whether a dataset is fit for your purpose.',
            },
          ],
        },
      },
      {
        id: 'explore-scavenger',
        title: 'Dataset Scavenger Hunt',
        description: 'Track down five real categories of ocean data hiding in the catalog.',
        xp: 40,
        content: {
          kind: 'scavenger',
          items: [
            { id: 's1', name: 'Sea Surface Temperature', hint: 'Measured by satellites daily since 1981', tag: 'Climate' },
            { id: 's2', name: 'Marine Protected Areas', hint: 'Boundaries of ocean conservation zones', tag: 'Policy' },
            { id: 's3', name: 'Plastic Pollution Density', hint: 'Estimated debris concentration by region', tag: 'Pollution' },
            { id: 's4', name: 'Shipping Traffic Density', hint: 'AIS vessel tracking aggregated by lane', tag: 'Industry' },
            { id: 's5', name: 'Coral Reef Health Index', hint: 'Bleaching and biodiversity survey scores', tag: 'Biodiversity' },
          ],
        },
      },
      {
        id: 'explore-reflection',
        title: 'Reflection: Your Research Question',
        description: 'Write a short reflection on what you want to discover with ocean data.',
        xp: 15,
        content: {
          kind: 'reflection',
          prompt: 'What is one ocean-related question you’re curious about, and which dataset category might help answer it?',
          placeholder: 'e.g. I want to understand how shipping lanes overlap with marine protected areas near my coastline...',
        },
      },
    ],
  },
  {
    id: 'analyze',
    title: 'Analyze',
    tagline: 'Working with data',
    description:
      'Move from browsing to doing — visualize datasets, apply basic analysis techniques, and learn to interpret what the data is telling you.',
    color: 'slate',
    icon: 'chart',
    estimatedTime: '2 hrs',
    lessons: [
      {
        id: 'analyze-1',
        title: 'Understanding datasets',
        duration: '10 min',
        xp: 20,
        summary: 'Structure, formats, and how to load a dataset into the Workbench.',
        body: [
          'Ocean datasets typically arrive as time series, spatial grids, or point observations. Recognizing the shape of your data is the first step to analyzing it correctly.',
          "We'll cover common formats you'll meet on the platform — tabular CSV exports, NetCDF grids, and GeoJSON boundaries — and how the Workbench renders each automatically.",
          'By the end of this lesson you’ll be comfortable loading any dataset from the catalog directly into an analysis session.',
        ],
      },
      {
        id: 'analyze-2',
        title: 'Visualizing data',
        duration: '14 min',
        xp: 25,
        summary: 'Turning raw numbers into charts and maps that tell a clear story.',
        body: [
          'A good visualization answers a question at a glance. We’ll compare line charts, bar charts, and heat maps, and when to reach for each.',
          'The Workbench includes a drag-and-drop chart builder — you’ll practice mapping dataset columns to axes, color scales, and groupings.',
          'We’ll also touch on common visualization pitfalls: misleading axes, overplotting, and color choices that hide patterns instead of revealing them.',
        ],
      },
      {
        id: 'analyze-3',
        title: 'Basic analysis concepts',
        duration: '12 min',
        xp: 25,
        summary: 'Trends, averages, anomalies, and correlation — the analyst’s starter toolkit.',
        body: [
          'You don’t need to be a statistician to draw meaningful conclusions from ocean data. This lesson covers the handful of concepts that get you most of the way there.',
          'We’ll define moving averages and anomaly detection using a real sea-temperature series, and show how correlation (and its limits) helps connect two datasets.',
          'These techniques are the same ones used in the Workbench’s built-in "Quick Insights" panel.',
        ],
      },
      {
        id: 'analyze-4',
        title: 'Interpreting results',
        duration: '10 min',
        xp: 20,
        summary: 'Turning a chart into a defensible conclusion — and knowing its limits.',
        body: [
          'Interpretation is where analysis becomes insight. We’ll practice writing a one-paragraph interpretation of a chart, stating both the finding and its confidence level.',
          'You’ll also learn to spot when a dataset can’t support the conclusion you want to draw — a critical skill before sharing results publicly.',
        ],
      },
    ],
    activities: [
      {
        id: 'analyze-challenge',
        title: 'Data Challenge: Sea Temperature Trend',
        description: 'Read a real-shaped chart and answer a question about what it shows.',
        xp: 35,
        content: {
          kind: 'data-challenge',
          chartType: 'area',
          unit: '°C anomaly',
          data: [
            { label: '2016', value: 0.32 },
            { label: '2017', value: 0.38 },
            { label: '2018', value: 0.41 },
            { label: '2019', value: 0.52 },
            { label: '2020', value: 0.58 },
            { label: '2021', value: 0.55 },
            { label: '2022', value: 0.63 },
            { label: '2023', value: 0.71 },
            { label: '2024', value: 0.76 },
          ],
          question: {
            id: 'dc1',
            prompt: 'Based on the chart, which statement best describes the sea surface temperature anomaly from 2016–2024?',
            options: [
              { id: 'a', label: 'It decreased steadily every year' },
              { id: 'b', label: 'It stayed completely flat' },
              { id: 'c', label: 'It shows an overall upward trend with a brief dip in 2021', correct: true },
              { id: 'd', label: 'The data is too noisy to interpret' },
            ],
            explanation: 'The anomaly rises from roughly +0.32°C to +0.76°C over the period, with a small dip in 2021 before continuing upward.',
          },
        },
      },
      {
        id: 'analyze-quiz',
        title: 'Knowledge Check: Analysis Fundamentals',
        description: 'Confirm your grasp of core analysis concepts.',
        xp: 30,
        content: {
          kind: 'quiz',
          questions: [
            {
              id: 'aq1',
              prompt: 'What is a moving average most useful for?',
              options: [
                { id: 'a', label: 'Smoothing short-term noise to reveal a longer-term trend', correct: true },
                { id: 'b', label: 'Increasing the resolution of a dataset' },
                { id: 'c', label: 'Converting units automatically' },
                { id: 'd', label: 'Removing all outliers permanently' },
              ],
              explanation: 'Moving averages smooth fluctuations so the underlying trend becomes visible.',
            },
            {
              id: 'aq2',
              prompt: 'Correlation between two ocean datasets tells you...',
              options: [
                { id: 'a', label: 'That one directly causes the other' },
                { id: 'b', label: 'That they tend to move together, not necessarily that one causes the other', correct: true },
                { id: 'c', label: 'Nothing useful' },
                { id: 'd', label: 'That the datasets share the same file format' },
              ],
              explanation: 'Correlation shows association, not causation — an important distinction when interpreting results.',
            },
          ],
        },
      },
      {
        id: 'analyze-exercise',
        title: 'Interactive Exercise: Build a Quick Insight',
        description: 'Work through a notebook to smooth noisy readings into a clear trend.',
        xp: 25,
        content: {
          kind: 'notebook',
          cells: [
            {
              id: 'nb-intro',
              type: 'markdown',
              source:
                '## Ocean Data Notebook — Sea Surface Temperature\n\nWe loaded a year of monthly readings for one buoy. Let’s see what the raw data looks like, then smooth it to reveal the trend.',
            },
            {
              id: 'nb-load',
              type: 'code',
              source: 'import pandas as pd\n\ndf = pd.read_csv("buoy_monthly.csv")\ndf.head()',
              output: {
                kind: 'table',
                columns: ['', 'month', 'temp'],
                rows: [
                  [0, 'Jan', 14.2],
                  [1, 'Feb', 14.6],
                  [2, 'Mar', 14.1],
                  [3, 'Apr', 14.9],
                  [4, 'May', 14.5],
                ],
              },
            },
            {
              id: 'nb-plot-raw',
              type: 'code',
              source: "df['temp'].plot()",
              output: {
                kind: 'chart',
                color: '#FF8A65',
                data: [
                  { label: 'Jan', value: 14.2 },
                  { label: 'Feb', value: 14.6 },
                  { label: 'Mar', value: 14.1 },
                  { label: 'Apr', value: 14.9 },
                  { label: 'May', value: 14.5 },
                  { label: 'Jun', value: 15.2 },
                  { label: 'Jul', value: 14.8 },
                  { label: 'Aug', value: 15.6 },
                  { label: 'Sep', value: 15.1 },
                  { label: 'Oct', value: 15.9 },
                  { label: 'Nov', value: 15.4 },
                  { label: 'Dec', value: 16.2 },
                ],
              },
            },
            {
              id: 'nb-transition',
              type: 'markdown',
              source:
                'The raw readings jump around month to month. Write code in the cell below to smooth the series with a 3-month rolling average, then run it.',
            },
          ],
          exercise: {
            starterCode: "df['smoothed'] = df['temp']\ndf['smoothed'].plot()",
            solutionPattern: "\\.rolling\\(\\s*3\\s*\\)\\s*\\.\\s*mean\\(\\s*\\)",
            hint: "Use df['temp'].rolling(3).mean() — a 3-month rolling window, averaged.",
            successMessage:
              '`.rolling(3).mean()` averages each point with its two neighbors, smoothing the noise and revealing a steady warming trend.',
            errorMessage: "AttributeError: that call doesn't produce a smoothed trend — try a different method.",
            successChart: {
              color: '#2B5876',
              data: [
                { label: 'Mar', value: 14.3 },
                { label: 'Apr', value: 14.53 },
                { label: 'May', value: 14.5 },
                { label: 'Jun', value: 14.87 },
                { label: 'Jul', value: 14.83 },
                { label: 'Aug', value: 15.2 },
                { label: 'Sep', value: 15.17 },
                { label: 'Oct', value: 15.53 },
                { label: 'Nov', value: 15.47 },
                { label: 'Dec', value: 15.83 },
              ],
            },
          },
        },
      },
    ],
  },
  {
    id: 'contribute',
    title: 'Contribute',
    tagline: 'Creating ocean impact',
    description:
      'Put your skills to work — develop an original idea, select the right datasets, build insights, and share your results with the community.',
    color: 'coral',
    icon: 'sprout',
    estimatedTime: '2.5 hrs',
    lessons: [
      {
        id: 'contribute-1',
        title: 'Developing an idea',
        duration: '10 min',
        xp: 20,
        summary: 'From curiosity to a scoped, answerable research question.',
        body: [
          'Every strong project starts with a question narrow enough to answer with available data, but meaningful enough to matter.',
          'We’ll use a simple framework — Topic → Question → Hypothesis — to move from a broad interest like "ocean plastic" to a specific, testable project idea.',
        ],
      },
      {
        id: 'contribute-2',
        title: 'Selecting datasets',
        duration: '12 min',
        xp: 20,
        summary: 'Matching your question to the right combination of datasets.',
        body: [
          'Most compelling ocean insights come from combining two or more datasets — for example, overlaying shipping density with marine protected area boundaries.',
          'You’ll learn a checklist for evaluating dataset fit: coverage overlap, matching time ranges, and compatible resolution.',
        ],
      },
      {
        id: 'contribute-3',
        title: 'Building insights',
        duration: '14 min',
        xp: 25,
        summary: 'Turning combined datasets into a clear, visual narrative.',
        body: [
          'With your datasets loaded, the next step is building a small set of visuals that build a narrative arc — context, evidence, and takeaway.',
          'We’ll look at example student projects and break down how each chart earns its place in the final story.',
        ],
      },
      {
        id: 'contribute-4',
        title: 'Sharing results',
        duration: '10 min',
        xp: 20,
        summary: 'Publishing your project to the Community Hub and writing a summary that lands.',
        body: [
          'A great project deserves a clear writeup. We’ll cover structuring a project summary: question, method, finding, and limitations.',
          'You’ll also learn the publishing flow — visibility settings, dataset citations, and how peer feedback works on the Community Hub.',
        ],
      },
    ],
    activities: [
      {
        id: 'contribute-assignment',
        title: 'Project Assignment: Ocean Impact Brief',
        description: 'Scope a mini-project using two datasets of your choice.',
        xp: 50,
        content: {
          kind: 'assignment',
          brief:
            'Choose a research question that can be explored with at least two HUB Ocean datasets. Describe the question, the datasets you’ll combine, and the insight you expect to find.',
          deliverables: [
            'A one-sentence research question',
            'Two or more selected datasets with justification',
            'A sketch or description of your primary chart',
            'A short statement of expected insight',
          ],
          datasetOptions: [
            'Sea Surface Temperature',
            'Marine Protected Areas',
            'Plastic Pollution Density',
            'Shipping Traffic Density',
            'Coral Reef Health Index',
            'Fish Stock Assessments',
          ],
        },
      },
      {
        id: 'contribute-peer-review',
        title: 'Peer Review Mockup',
        description: 'See how classmates gave and received feedback on their briefs.',
        xp: 20,
        content: {
          kind: 'peer-review',
          submissions: [
            {
              id: 'p1',
              author: 'Amara O.',
              avatarColor: '#2B5876',
              title: 'Shipping Lanes vs. Marine Protected Areas',
              summary: 'Investigates how much commercial shipping traffic crosses protected zones along the Norwegian coast.',
              stars: 4,
            },
            {
              id: 'p2',
              author: 'Diego R.',
              avatarColor: '#FF8A65',
              title: 'Coral Bleaching and Warming Anomalies',
              summary: 'Compares reef health index scores against sea temperature anomalies across three reef systems.',
              stars: 5,
            },
            {
              id: 'p3',
              author: 'Priya K.',
              avatarColor: '#2FBF85',
              title: 'Plastic Density Near River Mouths',
              summary: 'Maps plastic pollution concentration against major river outflow points globally.',
              stars: 4,
            },
          ],
        },
      },
    ],
  },
];

export const badges: Badge[] = [
  { id: 'first-steps', name: 'First Steps', description: 'Completed your first lesson', icon: 'footprints', moduleId: 'explore' },
  { id: 'navigator', name: 'Navigator', description: 'Finished the Explore module', icon: 'compass', moduleId: 'explore' },
  { id: 'data-diver', name: 'Data Diver', description: 'Completed a data challenge', icon: 'waves', moduleId: 'analyze' },
  { id: 'analyst', name: 'Analyst', description: 'Finished the Analyze module', icon: 'chart', moduleId: 'analyze' },
  { id: 'creator', name: 'Creator', description: 'Submitted an Ocean Impact Brief', icon: 'sprout', moduleId: 'contribute' },
  { id: 'collaborator', name: 'Collaborator', description: 'Gave feedback on a peer project', icon: 'users', moduleId: 'contribute' },
  { id: 'capstone', name: 'Capstone Champion', description: 'Submitted the Final Project', icon: 'trophy', moduleId: 'final' },
  { id: 'ocean-guardian', name: 'Ocean Guardian', description: 'Completed HUB Ocean Academy', icon: 'shield', moduleId: 'completion' },
];
