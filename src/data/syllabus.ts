// Syllabus data — the single place to edit grading, assessments, outcomes, and policies.
// After any change here, bump SYLLABUS_UPDATED and regenerate the PDF: python3 scripts/make_syllabus_pdf.py

export const SYLLABUS_UPDATED = 'Dec 4, 2026';
export const SYLLABUS_PDF = '/ISOM835_Syllabus_Fall2026.pdf';
export const ROOM = 'Sawyer Building, Room 523';
export const OFFICE_HOURS = 'By appointment, anywhere on campus or on Zoom (no fixed office). Mondays before class are easiest; email to set a time and place. Extra slots in project weeks, posted on Canvas.';
// The instructor's cell number is NOT in this repository (it is public). scripts/make_syllabus_pdf.py --phone adds it
// to a copy that is emailed or posted on Canvas, never to the PDF on the website.

export const description =
  'ISOM 835 merges predictive analytics with machine learning, using Python for practical, real-world applications. ' +
  'Students learn the full business-analytics lifecycle — framing a prediction problem, preparing data, engineering leak-proof features, ' +
  'building and tuning regression, classification, ensemble, unsupervised, and forecasting models, evaluating them honestly, and turning ' +
  'predictions into decisions with a quantified business impact. The course reflects the 2025–26 state of practice: gradient boosting and ' +
  'tabular foundation models, conformal prediction, explainability, fairness slicing, forecasting foundation models, LLM-derived features, ' +
  'and responsible deployment under the EU AI Act and US state law.';

// The official description from the Suffolk University 2026–2027 Catalog, word for word (only the topic list is laid
// out as a list). Do not edit the wording; the semester description above is where this offering speaks for itself.
export const catalog = {
  source: 'Suffolk University 2026–2027 Catalog',
  intro: 'This course merges predictive analytics with machine learning, focusing on Python for practical, real-world applications. Students will develop skills in sophisticated analysis, data-driven prediction, and strategic decision-making. The topics include:',
  topics: [
    { name: 'Python Application', text: 'Leveraging Python for data manipulation, analysis, and model building.', sessions: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13], how: 'Every session is a live Python notebook; Lab 0 checks the foundations.' },
    { name: 'Business Analytics Lifecycle', text: 'Covering all phases from conception to deployment, with a Python-centric approach.', sessions: [1, 13], how: 'Framing a prediction problem on night one; deployment, monitoring, and the final project on the last night.' },
    { name: 'Data Management and Preprocessing', text: 'Using Python for efficient data handling.', sessions: [2, 3], how: 'pandas joins, aggregation, and datetime features; leak-proof scikit-learn pipelines.' },
    { name: 'Advanced Modeling Techniques', text: 'Focusing on regression, ensemble learning, and Python\'s machine learning libraries.', sessions: [6, 7, 8], how: 'Linear, ridge, and lasso regression; random forests; gradient boosting with XGBoost and LightGBM.' },
    { name: 'Model Evaluation and Optimization', text: 'Techniques for model assessment and improvement using Python.', sessions: [5, 9], how: 'Thresholds, costs, and calibration; cross-validation, tuning, SHAP, and conformal uncertainty.' },
    { name: 'Machine Learning Algorithms', text: 'Exploring a range of supervised and unsupervised learning methods in Python.', sessions: [4, 10, 11, 12], how: 'Classification; clustering, PCA, and anomaly detection; forecasting; neural networks and embeddings.' },
  ],
  closing: 'Designed for those aiming for advanced roles in data analytics and machine learning, this course equips students with highly sought-after skills in today\'s data-centric business world.',
  credits: 3,
  offered: 'Fall, Spring',
  prerequisite: 'Enrollment in a Sawyer Business School program (the catalog lists the eligible academic units and programs)',
};

export const recommendedPreparation = 'Basic Python and pandas recommended; refresher materials are provided.';

export const outcomes = [
  { verb: 'Frame', text: 'a business question as a prediction problem — unit, target, horizon, decision — and name the baseline it must beat.' },
  { verb: 'Prepare', text: 'real data in pandas: joins, aggregation, datetime features, missing-value patterns, and a leak-proof scikit-learn Pipeline.' },
  { verb: 'Build', text: 'regression, classification, tree-ensemble, gradient-boosting, clustering, anomaly-detection, and forecasting models in Python, and know when a tabular or time-series foundation model is the better first choice.' },
  { verb: 'Evaluate', text: 'models honestly with a validation scheme that matches production and metrics that match the decision (RMSE/MAE, ROC vs. PR-AUC, calibration, coverage).' },
  { verb: 'Decide', text: 'from scores: cost matrices, tuned thresholds, top-k targeting, and a dollar figure for the value of a model.' },
  { verb: 'Explain and defend', text: 'a model with SHAP, partial dependence, conformal uncertainty, sliced error rates, and a model card — to an executive, a customer, or a regulator.' },
  { verb: 'Ship', text: 'a pipeline with a threshold, an experiment log, a demo, and a drift monitor — and work with AI coding assistants by verifying, not trusting.' },
];

export const grading = [
  { component: 'Participation & In-Class Labs', weight: 15 },
  { component: 'Homework Assignments (3 × Python notebooks)', weight: 25 },
  { component: 'Midterm Model Competition (Team, Kaggle-style)', weight: 20 },
  { component: 'Final Project: Your Prediction Story (Notebook + Memo + Talk)', weight: 40 },
];

export const assessments = [
  {
    name: 'Participation & in-class labs', weight: 15,
    what: 'Every session has a live notebook. Credit for being present, running the lab, and completing the "Your turn" exercises by the following Sunday. Two lowest weeks dropped. Lab 0, the Python Foundations Check (due Mon Oct 5), is a completion credit here, not one of the three graded homework notebooks.',
    rubric: ['Present and engaged (attendance, questions, explorer use)', '"Your turn" cells attempted in ≥ 10 of 12 lab sessions'],
  },
  {
    name: 'Homework (3 notebooks, individual)', weight: 25,
    what: 'Three Colab notebooks on real data, each due at 11:59 PM on the due date, on Canvas. Graded on the same four things every time. The hotel-bookings boosting notebook and the segmentation/forecasting notebooks are optional practice: their skills are graded inside the final-project milestones instead of as separate homework.',
    rubric: [
      'Framing & baseline (20%) — unit, target, horizon, decision stated; the naive baseline computed and beaten',
      'Pipeline & leakage (30%) — split before any fitted transformer; leaks identified and removed; code runs top to bottom',
      'Evaluation (30%) — the right metric for the decision on a held-out set that matches production; results interpreted in plain words',
      'Communication (20%) — one clear paragraph per question answering what the numbers mean for the business',
    ],
    items: [
      { label: 'HW1 — EDA + baseline on Telco', due: 'Mon Oct 5', session: 2 },
      { label: 'HW2 — Credit default: classification (logistic, ROC/PR, odds ratios)', due: 'Wed Oct 21', session: 4 },
      { label: 'HW3 — Threshold/cost on the credit model + Ames regression pipeline (ridge/lasso)', due: 'Wed Nov 18', session: 5 },
    ],
  },
  {
    name: 'Midterm Model Competition (teams of 2–3)', weight: 20,
    what: 'A Kaggle community competition on a hidden test split of hotel bookings — predict cancellations. Launches Oct 19; leaderboard closes Mon Nov 9, 4:30 PM (upload the same predictions file on Canvas by then); reveal and 3-minute "what worked" talks that evening; one-page memo on Canvas by 11:59 PM.',
    rubric: [
      'Private-leaderboard band (50%) — top third / middle / bottom third on ROC-AUC, with a floor for any leak-free submission that beats the logistic baseline',
      'One-page modeling memo (50%) — what you tried, what worked, what leaked, and one thing you would do with two more weeks',
    ],
  },
  {
    name: 'Final Project — Your Prediction Story (teams of 2–3, solo allowed)', weight: 40,
    what: 'A real prediction question, a leak-proof model, an honest evaluation, a decision with a number, and a trust story. Four small pass/fail milestones keep every team moving: problem + dataset (Mon Nov 2), baseline + metric (Mon Nov 30), tuned model + error analysis (Thu Dec 3), dry-run slides (Mon Dec 7, 5:00 PM). Notebook + 2-page memo + repo link Mon Dec 14, 5:00 PM; 8-minute presentation that evening. No written final exam.',
    rubric: [
      'Framing & data (15%)', 'Modeling & validation (25%)', 'Decision & value (25%)', 'Trust story (15%)', 'Memo & presentation (20%)',
    ],
  },
];

// What is due the week of each session, at 11:59 PM on the Monday unless noted (authoritative; the session pages' homework labels are prose).
export const dueBySession: Record<number, string> = {
  4: 'HW1 — EDA + baseline (Telco) · Lab 0 Python Foundations Check',
  5: 'HW2 — credit default classification',
  7: 'Project Milestone 1 — problem + dataset · competition team registered on Kaggle',
  8: 'Competition: leaderboard closes 4:30 PM, predictions on Canvas · memo tonight',
  9: 'HW3 — threshold/cost + Ames regression',
  10: 'Project Milestone 2 — baseline + metric',
  11: 'Project Milestone 3 — tuned model + error analysis',
  12: 'Project Milestone 4 — dry-run slides by 5:00 PM',
  13: 'Project notebook + memo + repo (5:00 PM) · presentations tonight',
};

export const gradeScale = [
  ['A', '93–100'], ['A−', '90–92'], ['B+', '87–89'], ['B', '83–86'], ['B−', '80–82'], ['C+', '77–79'], ['C', '73–76'], ['F', 'below 73'],
];

export const materials = [
  { title: 'Géron — Hands-On Machine Learning with Scikit-Learn, Keras & TensorFlow (3rd ed.)', note: 'Primary companion. Notebooks free on GitHub; the book is optional.', url: 'https://github.com/ageron/handson-ml3' },
  { title: 'James, Witten, Hastie, Tibshirani & Taylor — An Introduction to Statistical Learning with Python (ISLP)', note: 'Theory reference. Free PDF and labs.', url: 'https://www.statlearning.com' },
  { title: 'Müller & Guido — Introduction to Machine Learning with Python (O\'Reilly, 2016)', note: 'Optional, by a scikit-learn core developer; the clearest gentle introduction. Chapters 2 and 5 are hosted as refresher notebooks on the Start Here page (official companion code, free).', url: 'https://github.com/amueller/introduction_to_ml_with_python' },
  { title: 'VanderPlas — Python Data Science Handbook', note: 'Python and pandas refresher; the book behind ISOM 730. Free online.', url: 'https://jakevdp.github.io/PythonDataScienceHandbook/' },
  { title: 'Inria scikit-learn MOOC', note: 'Taught by scikit-learn\'s developers. Free, with videos and notebooks.', url: 'https://inria.github.io/scikit-learn-mooc/' },
  { title: 'Hyndman & Athanasopoulos — Forecasting: Principles and Practice (3rd ed.)', note: 'For Session 11 and forecasting projects. Free online.', url: 'https://otexts.com/fpp3/' },
];

export const tools = [
  'Google Colab (free) — every notebook runs in the browser; nothing to install',
  'A Kaggle account with your suffolk.edu email — for the midterm competition and project datasets',
  'Python 3.12 · pandas · scikit-learn ≥ 1.6 · LightGBM · XGBoost · SHAP · Optuna · MAPIE · statsforecast (all preinstalled or one pip line in Colab; pinned in the repo\'s requirements.txt for local work)',
  'AI coding assistants (Colab\'s built-in assistant, Claude, ChatGPT) — allowed and taught; see the AI policy',
];

export const policies = [
  {
    title: 'Attendance',
    description: 'This is an evening seminar that meets once a week — every session matters, and every session has a live lab. More than two unexcused absences will result in a grade reduction. Please notify the instructor in advance if you need to miss a class; the notebook, slides, and explorer for every session are on this site so you can catch up.',
  },
  {
    title: 'AI Tool Usage',
    description: 'AI coding assistants (Claude, ChatGPT, Colab AI, Cursor, Copilot) are encouraged — working data scientists use them every day. Two rules: disclose what you used in a short note at the top of the notebook, and be able to explain and defend every line of a model you submit. A model you cannot explain is a model you cannot trust, and in the presentation the AI will not be standing next to you. Session 12 teaches the verification habit we expect.',
  },
  {
    title: 'Academic Integrity',
    description: 'All submitted work must be your own or properly attributed. Collaboration is encouraged on labs and the team competition; individual homework must reflect individual effort. Copying a Kaggle kernel and changing variable names is not modeling. Suffolk University\'s academic integrity policy applies in full.',
  },
  {
    title: 'Late Submissions',
    description: 'Assignments are due at 11:59 PM on the due date, on Canvas. There is no late penalty this semester: late work is accepted and graded the same way. Please still aim for the due date, because each project milestone builds on the last and feedback is most useful while the work is fresh. If something gets in the way, just send an email. The one exception is the competition leaderboard, which closes when it closes.',
  },
  {
    title: 'Accessibility & Support',
    description: 'If you have a documented disability or need accommodations, please contact Suffolk\'s Office of Disability Services and let the instructor know early in the semester so arrangements can be made. Students facing personal or financial difficulty are encouraged to reach out — the earlier, the more options.',
  },
  {
    title: 'Communication & Office Hours',
    description: 'Email harslan@suffolk.edu with "ISOM 835" in the subject; expect a reply within one business day. There is no fixed office: we meet by appointment anywhere on campus or on Zoom, and Mondays before class are easiest. Project weeks get extra slots posted on Canvas. Course announcements go out on Canvas.',
  },
];
