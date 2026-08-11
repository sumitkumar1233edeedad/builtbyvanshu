import GlassHero from "@/components/glass-hero";
import SectionHeading from '@/components/SectionHeading';

const LEARNING = ["Deep Learning", "NLP", "Computer Vision", "Model Deployment"];

const PROJECT_GROUPS = [
  {
    title: "Full-stack web apps",
    projects: [
      {
        name: "Marrow",
        description: "A full-stack Django blog app with user authentication and profiles, a writer dashboard, topic-based browsing (design, coding, etc.), and image-rich article publishing.",
        stack: ["Django", "Python", "SQLite", "Render"],
        demo: "https://marrow-blog.onrender.com",
        repo: "https://github.com/sumitkumar1233edeedad/Marrow-blog",
      },
      {
        name: "StudySpark",
        description: "A Django-powered collaborative learning platform where users create study rooms, discuss topics, and interact through real-time conversations.",
        stack: ["Django", "DRF", "SQLite", "Render"],
        demo: "https://studyspark-2zuu.onrender.com",
        repo: "https://github.com/sumitkumar1233edeedad/StudySpark",
      },
      {
        name: "LungVision AI",
        description: "A Django-powered chest X-ray classifier that detects signs of pneumonia using a custom-trained TensorFlow/Keras CNN model.",
        stack: ["Django", "TensorFlow", "Keras", "Render"],
        demo: "https://lungvision-ai-f1jr.onrender.com/",
        repo: "https://github.com/sumitkumar1233edeedad/lungvision-ai",
      },
      {
        name: "IgnisGuard AI",
        description: "A real-time fire and smoke detection system powered by a custom-trained YOLOv8 model with a Django web backend.",
        stack: ["Django", "YOLOv8", "PyTorch", "Render"],
        demo: "https://ignisguard-ai.onrender.com",
        repo: "https://github.com/sumitkumar1233edeedad/IgnisGuard-AI",
      },
      {
        name: "Nexamind AI",
        description: "An AI-powered platform for exam preparation and learning assistance.",
        stack: ["Django", "Python", "AI/ML", "Render"],
        demo: "https://nexamind-ai-z53s.onrender.com",
        repo: "https://github.com/sumitkumar1233edeedad/nexamind-ai",
      },
    ],
  },
  {
    title: "NLP tools",
    projects: [
      {
        name: "CodeAlpha FAQChatbot",
        description: "A Django-powered rule-based FAQ chatbot that matches user questions to a curated dataset using NLTK preprocessing and TF-IDF + cosine similarity — no external API or paid LLM required.",
        stack: ["Django", "NLTK", "scikit-learn", "Render"],
        demo: "https://codealpha-faqchatbot-hq7d.onrender.com",
        repo: "https://github.com/sumitkumar1233edeedad/CodeAlpha_FAQChatbot",
      },
      {
        name: "Spam SMS Classifier",
        description: "NLP pipeline using a TF-IDF vectorizer and Naive Bayes, achieving 97%+ accuracy.",
        stack: ["NLTK", "TF-IDF", "Streamlit"],
        demo: "https://spam-sms-classifier-using-nlp.streamlit.app/",
        repo: "https://github.com/sumitkumar1233edeedad/Spam-SMS-Classifier-using-NLP",
      },
      {
        name: "CodeAlpha Smart Translator",
        description: "A Django-powered language translation tool that translates text between multiple languages instantly using the Google Translate engine via deep-translator.",
        stack: ["Django", "deep-translator", "SQLite", "Render"],
        demo: "https://smart-translator-wax6.onrender.com/",
        repo: "https://github.com/sumitkumar1233edeedad/CodeAlpha_smart-translator",
      },
    ],
  },
  {
    title: "Computer vision",
    projects: [
      {
        name: "Fruit Classification System",
        description: "Deep learning model for robust multiclass fruit identification via a computer vision pipeline.",
        stack: ["TensorFlow", "PyTorch", "Streamlit"],
        demo: "https://fruit-classification-tensorflow.streamlit.app",
        repo: "https://github.com/sumitkumar1233edeedad/fruit-classification-pytorch",
      },
      {
        name: "Handwritten Digit Recognition",
        description: "CNN trained on MNIST with real-time canvas drawing input.",
        stack: ["PyTorch", "OpenCV", "Streamlit"],
        demo: "https://handwritten-digit-detector.streamlit.app/",
        repo: "https://github.com/sumitkumar1233edeedad/Handwritten-Digit-Recognition-using-CNN",
      },
      {
        name: "AI-Based Live Emotion Detection",
        description: "Real-time facial emotion recognition detecting 7 emotions live via webcam using CNN + OpenCV.",
        stack: ["TensorFlow", "OpenCV", "DeepFace"],
        demo: "#",
        repo: "https://github.com/sumitkumar1233edeedad/AI-Based-Live-Emotion-Detection",
      },
    ],
  },
  {
    title: "Applied ML — healthcare & tabular data",
    projects: [
      {
        name: "Student Performance Predictor",
        description: "Predicts academic outcomes using 10+ socio-academic features.",
        stack: ["scikit-learn", "Streamlit"],
        demo: "https://student-performance-prediction-vanshu.streamlit.app/",
        repo: "https://github.com/sumitkumar1233edeedad/Student-Performance-Prediction",
      },
      {
        name: "Heart Disease Prediction",
        description: "Ensemble ML model predicting cardiovascular risk from clinical features.",
        stack: ["scikit-learn", "Pandas", "Streamlit"],
        demo: "https://ml-heart-diagnosis-system.streamlit.app/",
        repo: "https://github.com/sumitkumar1233edeedad/ml-heart-diagnosis-system",
      },
      {
        name: "Diabetes Prediction",
        description: "Clinical risk classifier trained on the Pima Indian dataset using 8 biomarkers.",
        stack: ["scikit-learn", "Streamlit"],
        demo: "https://clinical-diabetes-predictor.streamlit.app/",
        repo: "https://github.com/sumitkumar1233edeedad/-Diabetes-Prediction-using-Machine-Learning",
      },
      {
        name: "House Price Prediction",
        description: "Regression model with feature engineering and a live price-estimate UI.",
        stack: ["XGBoost", "Pandas", "Streamlit"],
        demo: "https://house-price-predictors.streamlit.app/",
        repo: "https://github.com/sumitkumar1233edeedad/-House-Price-Prediction-using-Machine-Learning",
      },
      {
        name: "Kidney Failure Detection",
        description: "ML pipeline detecting Chronic Kidney Disease from 24 clinical features (UCI dataset), built with Polars for data processing and scikit-learn for classification.",
        stack: ["scikit-learn", "Polars", "Streamlit"],
        demo: "https://kidney-failure-detection-vanxy.streamlit.app",
        repo: "https://github.com/sumitkumar1233edeedad/kidney-failure-detection",
      },
    ],
  },
];

// Updated to use string arrays for simpler rendering
const RESEARCH_INTERESTS = [
  "Efficient Deep Learning — model compression, quantization, and distillation for edge devices",
  "Natural Language Processing — representation learning, few-shot prompting, and domain adaptation for low-resource languages",
  "Computer Vision — anomaly detection, semantic segmentation, and real-time object detection in dynamic environments",
  "ML Systems & MLOps — model deployment pipelines, continuous evaluation, monitoring drift, and reproducible workflows"
];

const RESEARCH_ENGAGEMENTS = [
  "CS231n: Convolutional Neural Networks for Visual Recognition — Self-study & implementation",
  "Kaggle Competitions — Active participant in tabular and NLP competitions",
  "Papers with Code — Research tracker & implementer"
];

const NOTES: { title: string; blurb: string; date: string }[] = [];

export default function Page() {
  return (
    <>
      <div id="top">
        <GlassHero />
      </div>

      <section id="about" className="section-shell" aria-labelledby="about-heading">
        <p className="eyebrow mb-4">About</p>
        <h2
          id="about-heading"
          className="font-display mb-6 max-w-2xl text-3xl font-medium tracking-tight text-[var(--color-ink)] sm:text-4xl"
        >
          A student building toward AI/ML research.
        </h2>
        <p className="max-w-2xl text-base leading-relaxed text-[var(--color-steel)] sm:text-lg">
          I&rsquo;m currently learning deep learning, NLP, computer vision, and
          model deployment — building small, complete projects instead of
          waiting until I feel ready. The long-term goal is a research role at
          a top AI lab; the short-term goal is to understand one more layer of
          the stack every month. I build in public because writing something
          down is the fastest way to find out if I actually understand it.
        </p>
        <ul className="mt-8 flex flex-wrap gap-2.5">
          {LEARNING.map((item) => (
            <li
              key={item}
              className="font-mono rounded-full border border-[var(--color-ink)]/12 px-4 py-2 text-xs tracking-wide text-[var(--color-ink)]/70"
            >
              {item}
            </li>
          ))}
        </ul>
      </section>

      <section id="projects" className="section-shell" aria-labelledby="projects-heading">
        <p className="eyebrow mb-4">Projects</p>
        <h2
          id="projects-heading"
          className="font-display mb-10 max-w-2xl text-3xl font-medium tracking-tight text-[var(--color-ink)] sm:text-4xl"
        >
          Shipped work, grouped by theme.
        </h2>

        <div className="flex flex-col gap-12">
          {PROJECT_GROUPS.map((group) => (
            <div key={group.title}>
              <h3 className="font-mono mb-4 text-xs uppercase tracking-[0.14em] text-[var(--color-steel)]">
                {group.title}
              </h3>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {group.projects.map((project) => (
                  <article
                    key={project.name}
                    className="card-focus rounded-2xl border border-[var(--color-ink)]/10 bg-[var(--color-mist)]/40 p-5"
                  >
                    <h4 className="font-display mb-1.5 text-lg font-medium text-[var(--color-ink)]">
                      {project.name}
                    </h4>
                    <p className="mb-4 text-sm leading-relaxed text-[var(--color-steel)]">
                      {project.description}
                    </p>
                    <ul className="mb-4 flex flex-wrap gap-1.5">
                      {project.stack.map((tag) => (
                        <li
                          key={tag}
                          className="font-mono rounded-full bg-[var(--color-ink)]/6 px-2.5 py-1 text-[0.65rem] tracking-wide text-[var(--color-ink)]/65"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>
                    <div className="flex gap-4 text-sm font-medium">
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noreferrer"
                        className="flex min-h-[44px] items-center text-[var(--color-signal)] underline-offset-4 hover:underline"
                      >
                        Live demo
                      </a>
                      <a
                        href={project.repo}
                        target="_blank"
                        rel="noreferrer"
                        className="flex min-h-[44px] items-center text-[var(--color-ink)]/70 underline-offset-4 hover:underline"
                      >
                        Source
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="research" className="section-shell" aria-labelledby="research-heading">
        <p className="eyebrow mb-4">Research</p>
        <h2
          id="research-heading"
          className="font-display mb-6 max-w-2xl text-3xl font-medium tracking-tight text-[var(--color-ink)] sm:text-4xl"
        >
          What I&rsquo;m curious about.
        </h2>
        <ul className="mb-10 max-w-2xl space-y-3">
          {RESEARCH_INTERESTS.map((item) => (
            <li
              key={item}
              className="text-base leading-relaxed text-[var(--color-steel)] sm:text-lg"
            >
              {item}
            </li>
          ))}
        </ul>
        <h3 className="font-mono mb-4 text-xs uppercase tracking-[0.14em] text-[var(--color-steel)]">
          Currently engaging with
        </h3>
        <ul className="space-y-2">
          {RESEARCH_ENGAGEMENTS.map((item) => (
            <li key={item} className="text-sm text-[var(--color-ink)]/75">
              {item}
            </li>
          ))}
        </ul>
      </section>

      {/* Notes Section */}
      <section
        id="notes"
        className="section-shell"
        aria-labelledby="notes-heading"
      >
        <SectionHeading
          id="notes-heading"
          eyebrow="Notes"
          title="Learning in public."
        />
        
        {/* Resume Download Link */}
        <div className="mb-8">
          <a
            href="/resume.pdf"
            download
            className="inline-flex items-center gap-2 text-sm font-medium text-[var(--color-accent)] hover:underline"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            Download Resume
          </a>
        </div>
        
        {NOTES.length === 0 ? (
          <p className="text-base text-[var(--color-steel)]">Notes coming soon.</p>
        ) : (
          <ul className="space-y-6">
            {NOTES.map((note) => (
              <li key={note.title}>
                <p className="font-mono mb-1 text-xs tracking-wide text-[var(--color-steel)]">
                  {note.date}
                </p>
                <h3 className="font-display text-lg font-medium text-[var(--color-ink)]">
                  {note.title}
                </h3>
                <p className="text-sm text-[var(--color-steel)]">{note.blurb}</p>
              </li>
            ))}
          </ul>
        )}
      </section>
      {/* Footer Section */}
<footer className="border-t border-[var(--color-ink)]/10 py-12 mt-16">
  <div className="container mx-auto px-4 max-w-6xl">
    <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
      <p className="text-sm text-[var(--color-steel)]">
        &copy; {new Date().getFullYear()} Sumit Kumar. Built with Next.js &amp; Tailwind CSS.
      </p>
      
      <div className="flex gap-6">
        <a
          href="https://github.com/sumitkumar1233edeedad"
          target="_blank"
          rel="noreferrer"
          className="text-sm text-[var(--color-steel)] hover:text-[var(--color-ink)] transition-colors"
          aria-label="GitHub"
        >
          GitHub
        </a>
        <a
          href="https://www.linkedin.com/in/sumit-kumar-ml"
          target="_blank"
          rel="noreferrer"
          className="text-sm text-[var(--color-steel)] hover:text-[var(--color-ink)] transition-colors"
          aria-label="LinkedIn"
        >
          LinkedIn
        </a>
        <a
          href="https://x.com/SUMITKU41602326"  
          target="_blank"
          rel="noreferrer"
          className="text-sm text-[var(--color-steel)] hover:text-[var(--color-ink)] transition-colors"
          aria-label="Twitter"
        >
          Twitter
        </a>
        <a
          href="mailto:sumitsohal963@gmail.com"  
          className="text-sm text-[var(--color-steel)] hover:text-[var(--color-ink)] transition-colors"
          aria-label="Email"
        >
          Email
        </a>
      </div>
      
      <a
        href="#top"
        className="text-sm text-[var(--color-steel)] hover:text-[var(--color-ink)] transition-colors"
        aria-label="Back to top"
      >
        Back to top &uarr;
      </a>
    </div>
  </div>
</footer>
    </>
  );
}