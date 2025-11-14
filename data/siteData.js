const siteData = {
  title: "AIML Professional Certification Program",
  name: "Gopal Marmat",
  tagline: "Professional Certification — Advanced Level",
  email: "gopalmarmat82@gmail.com",
  phone: "+91-9172841905",
  location: "Chhatrapati Sambhajinagar, Maharashtra",
  hero: {
    title: "AIML — Artificial Intelligence & Machine Learning",
    subtitle: "Project-driven professional program: from data handling and statistics to deep learning, NLP and generative AI.",
    buttonPrimary: "Explore Course",
    buttonSecondary: "View Projects"
  },
  about: {
    paragraphs: [
      "Artificial Intelligence and Machine Learning (AIML) are at the heart of digital transformation across industries. This program helps learners gain deep understanding, hands-on exposure, and the ability to design deployable intelligent systems.",
      "A blend of theory, mathematics, programming, and project work prepares you for AI/ML roles. You'll learn data handling, statistics, model development, NLP, and generative models, and deploy your work end-to-end."
    ],
    highlights: [
      "Hands-on ML, DL, LLM, and MLOps projects",
      "Industry workflow training (Git, CI/CD, APIs, Deployment)",
      "End-to-end portfolio included"
    ]
  },
  modules: [
    {
      id: 1,
      title: "Python for Data Science",
      duration: "2 Weeks",
      objective: "Build a strong foundation in Python programming — the language that powers AI applications.",
      topics: [
        "Python Syntax, Data Types, Conditional & Looping Constructs",
        "Functions, Modules, and Exception Handling",
        "File Handling (CSV, JSON, Excel)",
        "Data Structures (List, Tuple, Dict, Set)",
        "Object-Oriented Programming (Classes, Inheritance, Polymorphism)",
        "Working with Jupyter Notebook and Google Colab",
        "Exploratory Data Analysis (EDA) and Data Manipulation"
      ],
      projects: [
        "Exploratory analysis on retail data",
        "Data wrangling and feature engineering using Pandas"
      ]
    },
    {
      id: 2,
      title: "Data Science Libraries",
      duration: "0.5 Week",
      objective: "Process, analyze, and visualize data efficiently with Python libraries.",
      topics: [
        "NumPy: arrays, broadcasting, linear algebra",
        "Pandas: DataFrames, groupby, merging, reshaping, missing data handling",
        "Matplotlib & Seaborn: visualizations (histograms, scatter, heatmaps)"
      ],
      projects: [
        "Data analytics report using Pandas and Matplotlib",
        "Visualizing sales patterns and correlation analysis"
      ]
    },
    {
      id: 3,
      title: "Statistics for Data Science",
      duration: "0.5 Week",
      objective: "Statistical and probabilistic foundations for ML models and experimentation.",
      topics: [
        "Descriptive Statistics: central tendency, dispersion, skewness, kurtosis",
        "Inferential Statistics: sampling, estimation, hypothesis testing",
        "Probability Theory: conditional probability, Bayes’ theorem, distributions",
        "Correlation & Regression Analysis",
        "A/B Testing & Experimental Design"
      ],
      projects: [
        "Hypothesis testing for e-commerce conversion rates",
        "Probability analysis of customer churn"
      ]
    },
    {
      id: 4,
      title: "Machine Learning",
      duration: "3 Weeks",
      objective: "Principles and algorithms behind predictive modeling and building evaluation pipelines.",
      topics: [
        "Data preprocessing (encoding, scaling, normalization)",
        "Feature selection and dimensionality reduction",
        "Model evaluation metrics (Accuracy, Precision, Recall, F1, ROC-AUC, RMSE)",
        "Overfitting/Underfitting, Bias-Variance tradeoff",
        "Supervised algorithms: Linear/Logistic Regression, Decision Trees, Random Forests, SVM, kNN, Naive Bayes, Gradient Boosting, XGBoost/LightGBM/CatBoost",
        "Unsupervised algorithms: K-Means, Hierarchical, DBSCAN, PCA, t-SNE"
      ],
      projects: [
        "Loan Default Prediction",
        "House Price Prediction",
        "Market Segmentation using Clustering"
      ]
    },
    {
      id: 5,
      title: "Deep Learning",
      duration: "1 Week",
      objective: "Build and train neural networks using TensorFlow and PyTorch.",
      topics: [
        "ANN, CNN, RNN, LSTM, Transformers",
        "Optimizers and regularization techniques",
        "Transfer learning and fine-tuning",
        "Hands-on model training and evaluation"
      ],
      projects: [
        "Image Classification",
        "Sentiment Analysis",
        "Time Series Forecasting"
      ]
    },
    {
      id: 6,
      title: "Natural Language Processing (NLP)",
      duration: "1 Week",
      objective: "Enable machines to process human language: tokenization, embeddings and transformers.",
      topics: [
        "Tokenization, TF-IDF, Embeddings (Word2Vec, GloVe)",
        "Transformers, NER, POS tagging",
        "Sequence models and attention mechanisms"
      ],
      projects: [
        "Sentiment Analysis",
        "Text Summarization",
        "Chatbot Development"
      ]
    },
    {
      id: 7,
      title: "Generative AI",
      duration: "1 Week",
      objective: "Understand and implement generative models that create new content.",
      topics: [
        "VAE, GANs for image generation",
        "Large Language Models (LLMs): GPT, Claude, Gemini, LLaMA",
        "Prompt Engineering and Responsible AI practices"
      ],
      projects: [
        "Text Generation",
        "AI-driven Image Creation",
        "Q&A Systems with LLMs"
      ]
    }
  ],
  projects: [
    {
      title: "Credit Risk Prediction",
      description: "End-to-end pipeline for predicting loan defaults with feature engineering and model explainability.",
      tech: ["Pandas","Scikit-learn","XGBoost"]
    },
    {
      title: "Image Recognition (Transfer Learning)",
      description: "Build a CNN using transfer learning for efficient image classification.",
      tech: ["TensorFlow","Keras","OpenCV"]
    },
    {
      title: "Text Summarizer",
      description: "Abstractive summarization using transformer-based models and fine-tuning.",
      tech: ["Hugging Face","Transformers","PyTorch"]
    }
  ],
  blogs: [
    { title: "Understanding Transformers", desc: "A practical overview of transformer models and attention." , slug:"understanding-transformers" },
    { title: "Best practices for ML training", desc: "Stabilizing training and improving generalization.", slug:"ml-training-best-practices" }
  ],
  contact: {
    email: "gopalmarmat82@gmail.com",
    phone: "+91-9172841905",
    address: "Chhatrapati Sambhajinagar, Maharashtra"
  },
  tools: ["Python","NumPy","Pandas","Matplotlib","Seaborn","Scikit-learn","TensorFlow","PyTorch","NLTK","SpaCy","Hugging Face","OpenAI API","Git","Jupyter","Colab","LangChain"]
};

export default siteData;
