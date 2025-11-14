import { motion } from 'framer-motion';
export default function ProjectCard({project}){
  return (<motion.div initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} transition={{duration:0.45}} className="glass p-4">
    <h3 className="font-semibold text-white">{project.title}</h3>
    <p className="mt-2 text-sm text-slate-200">{project.description}</p>
    <div className="mt-3 text-xs text-slate-300">Tech: {project.tech}</div>
  </motion.div>);
}
