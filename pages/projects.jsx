import ProjectCard from '../components/ProjectCard';
const projects = [
  {title:'Credit Risk Prediction', description:'Tabular ML pipeline with feature engineering and explainability.', tech:'Pandas, XGBoost'},
  {title:'Image Classifier', description:'Transfer learning with efficient architectures and augmentation.', tech:'TensorFlow, Keras'},
  {title:'Text Summarizer', description:'Fine-tuned transformer-based abstractive summarization.', tech:'Hugging Face'}
];
export default function Projects(){ return (<div><h2 className="text-2xl font-bold text-white mb-3">Projects</h2><p className="text-slate-300 mb-4">Hands-on capstone & sample projects.</p><div className="card-grid">{projects.map((p,i)=>(<ProjectCard key={i} project={p}/>))}</div></div>); }
