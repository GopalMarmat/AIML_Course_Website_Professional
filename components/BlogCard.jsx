import Link from 'next/link';
export default function BlogCard({blog}){ if(!blog) return null; return (<div className="p-6 bg-white/6 rounded-xl"><h3 className="text-xl font-bold text-white">{blog.title}</h3><p className="text-gray-300 mt-2">{blog.desc}</p><Link href={'/blog/'+(blog.slug||'')} className="text-primary mt-3 block">Read more →</Link></div>); }
