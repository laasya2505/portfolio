export const name = 'Durga Sreelaasya Vemula'

export const contacts = [
  ['dvemula@umd.edu', 'mailto:dvemula@umd.edu', 'email'],
  ['+1 (240) 791-6259', 'tel:+12407916259', 'phone'],
  ['LinkedIn', 'https://www.linkedin.com/in/laasya-vemula-793378228/', 'linkedin'],
  ['GitHub', 'https://github.com/laasya2505', 'github'],
]

export const education = [
  ['University of Maryland, College Park', 'M.S. in Data Science', 'Aug 2026 – May 2028 (expected)'],
  ['Chaitanya Bharathi Institute of Technology', 'B.E. in Artificial Intelligence and Data Science · GPA 9.17/10', 'Nov 2021 – May 2025'],
]

export const skills = [
  ['Languages & web', 'Python, Java, JavaScript, TypeScript, R, SQL, HTML, CSS'],
  ['Machine learning & data science', 'PyTorch, TensorFlow, Keras, scikit-learn, pandas, NumPy, Deep Learning, NLP, Data Mining, Statistical Modeling, Data Cleaning, Exploratory Data Analysis'],
  ['Generative AI', 'LLMs, RAG, CrewAI, LangChain, LangGraph, Agentic Chunking, Prompt Engineering'],
  ['Backend & data systems', 'FastAPI, Node.js, Express.js, REST APIs, PostgreSQL, Supabase, Redis'],
  ['Cloud & engineering', 'AWS, Docker, Git, GitHub, CI/CD, Railway, New Relic, Jira, Postman, Claude Code, Jupyter Notebook, Data Structures and Algorithms'],
  ['Visualization & reporting', 'Matplotlib, Seaborn, Power BI, Microsoft Excel, Data Visualization'],
]

export const activities = [
  ['Graduate Student Employee · ADS, University of Maryland', 'Help exams run smoothly for students with approved accommodations. Proctor exams, handle deliveries, and support day-to-day office operations.'],
  ['Head of Hospitality and Logistics · CBITMUN', 'Led scheduling, registration, and on-site operations for more than 300 participants. Coordinated across teams and resolved time-sensitive issues during the event.'],
  ['Coordinator · CBIT Open Source Community', 'Mentored students through machine learning and Flask bootcamps and organized hackathons.'],
]

export const hackathons = [
  ['Amazon Machine Learning Challenge 2023', 'Led a four-person team that built a model for product-length prediction and ranked 137th among 4,000 teams.'],
  ['Smart India Hackathon', 'Worked in a six-person team on a medicinal leaf identification app and contributed to its CNN classifier.'],
]

export const experience = [
  {
    organization: 'EkamApps',
    title: 'AI Software Engineer',
    period: 'Sep 2025 – Jun 2026',
    summary: 'Built AI workflows for document verification and business opportunity discovery.',
    projects: [
      {
        title: 'turrant.ai',
        url: 'https://turrant.ai/',
        summary: 'Built an AI-powered document intelligence and verification platform using Python, FastAPI, CrewAI, Google Document AI, and PostgreSQL. Combined deterministic rules, fuzzy matching, and embedding-based similarity for anomaly detection, reducing processing time by 80% and detecting 96% of mismatches.',
        highlights: [
          'The platform collects documents through WhatsApp, email, and a customer portal, then extracts key fields and flags discrepancies for review.',
          'Teams can configure document intake, verification rules, and approval routing in a visual workflow builder, with digital signatures and an audit trail.',
          'These workflows support use cases such as identity verification, employee onboarding, and insurance claims.',
        ],
        stack: ['Python', 'FastAPI', 'CrewAI', 'Google Document AI', 'PostgreSQL'],
      },
      {
        title: 'GrowthLadder',
        url: 'https://growthladder.ai/',
        highlights: [
          'Developed GrowthLadder.ai, an AI-powered business intelligence platform, scaling automated data ingestion from 8 sources to 614 Australian and New Zealand council websites using Playwright, PyMuPDF, pdfplumber, and Gemini Vision to extract structured information from unstructured documents.',
          'Built a RAG chatbot using agentic document chunking, OpenAI embeddings, Claude, and Supabase pgvector. Implemented top-k semantic retrieval and vector similarity search to generate contextual responses.',
          'Collaborated with engineers using Git to debug API integrations, optimize backend workflows, and maintain clean, reusable code in an Agile startup environment.',
        ],
        stackGroups: [
          ['Frontend', ['HTML5', 'CSS3', 'JavaScript (ES6+)']],
          ['Backend', ['Node.js', 'Express.js']],
          ['Database', ['PostgreSQL (Supabase)']],
          ['AI/ML', ['GPT-4o-mini', 'Gemini', 'Typesense']],
          ['Infra', ['Railway', 'Redis', 'Bull queues']],
          ['Integrations', ['Slack', 'Google Sheets', 'SendGrid']],
        ],
      },
    ],
  },
  {
    organization: 'VoopsAI',
    title: 'Python Engineer Intern',
    period: 'Feb 2025 – Aug 2025',
    highlights: [
      'Developed AI-powered backend services using Python, FastAPI, Redis, Celery, Docker, GPT-4, and REST APIs, automating 85% of video production workflows.',
      'Integrated MoviePy and Deepgram for media processing and subtitle synchronization, achieving 95% subtitle accuracy and saving 8.5 hours per project.',
    ],
    stack: ['Python', 'FastAPI', 'Redis', 'Celery', 'Docker', 'GPT-4', 'REST APIs', 'MoviePy', 'Deepgram'],
  },
]

export const projects = [
  {
    title: 'Retail Stockout Prediction',
    summary: 'Used morning sales and stockout history to predict which perishable groceries would sell out from noon to 6 PM. Gradient boosting ranked products by risk for each store and day. In evaluation, the highest-risk 19.18% of records accounted for 40.52% of stockouts.',
    stack: ['Python', 'scikit-learn', 'Logistic Regression', 'Gradient Boosting'],
    url: 'https://kalsin98.github.io/DATA602_Predicting_Perishable_Grocery_Stockouts/',
    repository: 'https://github.com/kalsin98/DATA602_Predicting_Perishable_Grocery_Stockouts',
  },
  {
    title: 'Radiology Vision-Language Model Fine-Tuning',
    summary: 'Adapted CLIP with LoRA to explore classification of 14 chest X-ray findings. The Streamlit research demo combines predictions across image preprocessing variants and text prompts, visualizes confidence and uncertainty, and exports structured reports.',
    stack: ['Python', 'PyTorch', 'Hugging Face Transformers', 'CLIP', 'LoRA', 'Streamlit'],
    publication: 'radiology',
    repository: 'https://github.com/laasya2505/parameter-efficient-fine-tuning-of-vlm',
  },
  {
    title: 'Product Combo Identification',
    summary: 'Turned online retail invoices into shopping baskets and used Apriori to discover groups of two to five products that customers frequently bought together. Visualized association rules to surface opportunities for product bundles, cross-selling, and promotions.',
    stack: ['R', 'arules', 'Apriori', 'Association Rule Mining'],
    publication: 'product-combo',
    repository: 'https://github.com/laasya2505/product-combo-identification',
  },
  {
    title: 'Medical Diagnoser',
    summary: 'Compared LSTM, GRU, bidirectional RNN, and BERT models in a multi-task NLP experiment using patient-reported symptom descriptions. Each model predicted separate disease and prescription labels, and the project visualized test-set accuracy for both tasks.',
    stack: ['Python', 'Keras', 'scikit-learn', 'LSTM', 'GRU', 'Bidirectional RNN', 'BERT'],
    repository: 'https://github.com/laasya2505/medical-diagnoser',
  },
  {
    title: 'Monthly Expense Tracker',
    summary: 'Built a desktop app for recording and managing monthly expenses. Users can add, edit, or delete purchases in a table backed by SQLite, with spending totals and remaining budget recalculated as records change.',
    stack: ['Python', 'Tkinter', 'SQLite'],
    repository: 'https://github.com/laasya2505/expense-tracker',
  },
  {
    title: 'Player Re-identification',
    summary: 'Built a soccer video tracker that pairs YOLOv11 detections with motion prediction and visual features to recover player IDs when they re-enter the frame. On a 15-second test clip, the tracker recovered 25 identities, a 65.79% re-identification rate.',
    stack: ['Python', 'YOLOv11', 'Ultralytics', 'OpenCV', 'PyTorch', 'NumPy', 'SciPy'],
    repository: 'https://github.com/laasya2505/player-reidentification',
  },
]

export const publications = [
  {
    id: 'radiology',
    paperUrl: 'https://drive.google.com/file/d/1rpq_7NEnpPz2icqmi-PKzqfXJKGh5xyF/view',
    title: 'Parameter Efficient Fine-Tuning of Vision Language Models using Radiology Images',
    venue: 'International Conference on Integrating Cognitive Science and Computational Intelligence',
    date: 'April 2025',
    summary: 'This study explored how to adapt a general-purpose vision-language model to radiology with fewer trainable parameters. It used low-rank adaptation (LoRA) to fine-tune CLIP for classifying 14 thoracic pathologies in chest X-rays. A Streamlit research demo visualized prediction confidence and generated structured reports.',
  },
  {
    id: 'product-combo',
    paperUrl: 'https://drive.google.com/file/d/1lGAITODilnYaACyzh-0X_dhq7nHR-Jx6/view',
    title: 'Product Combo Identification',
    venue: 'International Conference on Innovative Computing Technologies',
    date: 'December 2024',
    summary: 'This study examined which products customers tend to buy together in an online retail dataset. It grouped items by invoice and used Apriori to find recurring combinations of two to five products. The resulting association rules helped identify candidates for bundles, cross-selling, and promotions.',
  },
]
