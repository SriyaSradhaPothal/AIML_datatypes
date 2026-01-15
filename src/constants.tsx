
import React from 'react';
import { TaskStep, Dataset, InterviewQuestion } from './types';

export const INITIAL_STEPS: TaskStep[] = [
  {
    id: 'step-1',
    title: 'Load Dataset',
    description: 'Load the dataset using Pandas and display first/last records.',
    codeSnippet: `import pandas as pd\n\n# Load titanic dataset\ndf = pd.read_csv('titanic.csv')\n\n# Show head and tail\nprint(df.head())\nprint(df.tail())`,
    isCompleted: false
  },
  {
    id: 'step-2',
    title: 'Feature Identification',
    description: 'Identify numerical, categorical, ordinal, and binary features.',
    codeSnippet: `# Example manual classification\n# Numerical: Age, Fare\n# Categorical: Sex, Embarked\n# Binary: Survived\n# Ordinal: Pclass`,
    isCompleted: false
  },
  {
    id: 'step-3',
    title: 'Statistical Summary',
    description: 'Use df.info() and df.describe() for data understanding.',
    codeSnippet: `df.info()\nprint(df.describe())`,
    isCompleted: false
  },
  {
    id: 'step-4',
    title: 'Unique Values Distribution',
    description: 'Check unique values in categorical columns.',
    codeSnippet: `for col in df.select_dtypes(include=['object']).columns:\n    print(f"{col}: {df[col].unique()}")`,
    isCompleted: false
  },
  {
    id: 'step-5',
    title: 'ML Suitability',
    description: 'Identify target variable and input features.',
    codeSnippet: `target = 'Survived'\nfeatures = df.drop(columns=['Survived', 'PassengerId', 'Name', 'Ticket', 'Cabin'])`,
    isCompleted: false
  }
];

export const DATASETS: Dataset[] = [
  {
    name: 'Titanic Dataset',
    description: 'The legendary Titanic shipwreck survivors prediction dataset.',
    suitability: 'Highly suitable for binary classification tasks. Contains missing values in Age and Cabin, requiring preprocessing.',
    targetVariable: 'Survived (Binary)',
    columns: [
      { name: 'Survived', type: 'Binary', description: 'Survival status (0=No, 1=Yes)', sampleValues: [0, 1] },
      { name: 'Pclass', type: 'Ordinal', description: 'Passenger class (1, 2, 3)', sampleValues: [1, 2, 3] },
      { name: 'Age', type: 'Numerical', description: 'Passenger age in years', sampleValues: [22, 38, 26, 35] },
      { name: 'Sex', type: 'Categorical', description: 'Passenger gender', sampleValues: ['male', 'female'] }
    ]
  },
  {
    name: 'Students Performance',
    description: 'Factors affecting students\' performance in exams.',
    suitability: 'Great for regression (predicting scores) or classification (grading). Feature set is mostly categorical.',
    targetVariable: 'Math/Reading/Writing Score (Numerical)',
    columns: [
      { name: 'gender', type: 'Categorical', description: 'Gender of student', sampleValues: ['female', 'male'] },
      { name: 'parental level of education', type: 'Ordinal', description: 'Education of parents', sampleValues: ["master's degree", "bachelor's degree"] },
      { name: 'lunch', type: 'Categorical', description: 'Type of lunch', sampleValues: ['standard', 'free/reduced'] },
      { name: 'test preparation course', type: 'Binary', description: 'Course completion status', sampleValues: ['none', 'completed'] }
    ]
  }
];

export const INTERVIEW_QUESTIONS: InterviewQuestion[] = [
  {
    id: 1,
    question: "Difference between numerical and categorical data?",
    idealAnswer: "Numerical data represents measurable quantities (numbers) that can be added or averaged (e.g., age, height). Categorical data represents labels or groups (e.g., gender, country) and cannot be measured mathematically in the same way."
  },
  {
    id: 2,
    question: "What is a target variable?",
    idealAnswer: "The target variable (or dependent variable) is the specific outcome or feature you are trying to predict or explain using the other features in your dataset."
  },
  {
    id: 3,
    question: "Why is data understanding important before modeling?",
    idealAnswer: "It allows us to identify missing values, outliers, and incorrect data types. Modeling without understanding leads to 'Garbage In, Garbage Out'."
  },
  {
    id: 4,
    question: "What is data imbalance?",
    idealAnswer: "Data imbalance occurs when the classes in the target variable are not represented equally (e.g., 99% of transactions are legitimate and only 1% are fraud)."
  }
];
