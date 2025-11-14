import BlogCard from '../components/BlogCard';
const posts = [
  {title:'Understanding Transformers', excerpt:'A concise primer on transformer architecture and attention.'},
  {title:'Model Monitoring 101', excerpt:'How to detect data drift and monitor model performance.'},
  {title:'Feature Engineering Tips', excerpt:'Practical techniques to boost model performance.'}
];
export default function Blog(){ return (<div><h2 className="text-2xl font-bold text-white mb-3">Blog</h2><p className="text-slate-300 mb-4">Articles, tutorials, and case-studies.</p><div className="grid md:grid-cols-3 gap-4">{posts.map((p,i)=>(<BlogCard key={i} post={p}/>))}</div></div>); }
