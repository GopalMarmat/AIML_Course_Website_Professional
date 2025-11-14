import { motion } from 'framer-motion';
export default function ModuleCard({module}){
  return (<motion.div initial={{opacity:0,y:12}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:0.5}} className="glass p-5">
    <div className="flex items-center justify-between"><h4 className="font-bold text-white">{module.title}</h4><span className="text-sm text-slate-300">{module.duration}</span></div>
    <p className="mt-2 text-slate-200 text-sm">{module.objective}</p>
    <ul className="mt-3 text-sm list-disc ml-5 text-slate-300">{module.topics.map((t,i)=>(<li key={i}>{t}</li>))}</ul>
  </motion.div>);
}
