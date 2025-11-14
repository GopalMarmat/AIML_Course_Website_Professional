import ModuleCard from '../components/ModuleCard'; import { siteData } from '../data/siteData';
export default function Course(){ return (<div><h2 className="text-2xl font-bold text-white mb-3">Course Modules</h2><p className="text-slate-300 mb-4">Structured, week-by-week modules.</p><div className="space-y-4">{siteData.modules.map(m=>(<ModuleCard key={m.id} module={m}/>))}</div></div>); }
