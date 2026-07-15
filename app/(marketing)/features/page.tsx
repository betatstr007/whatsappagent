import { Bot, MessageSquare, Users, BarChart3, Workflow, ShieldCheck, Zap, ArrowRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";

const features = [
  {
    title: "Smart Chatbot Builder",
    description: "Design automated conversation flows with our visual builder. No coding required to create complex customer journeys.",
    icon: <Bot className="w-8 h-8 text-blue-400" />,
    gradient: "from-blue-500/20 to-cyan-500/20",
    border: "border-blue-500/30"
  },
  {
    title: "Bulk Campaigns",
    description: "Send personalized messages to thousands of contacts at once with high delivery rates and dynamic variables.",
    icon: <Zap className="w-8 h-8 text-purple-400" />,
    gradient: "from-purple-500/20 to-fuchsia-500/20",
    border: "border-purple-500/30"
  },
  {
    title: "Shared Team Inbox",
    description: "Collaborate with your team in real-time. Assign chats, add internal notes, and never miss a customer query.",
    icon: <Users className="w-8 h-8 text-emerald-400" />,
    gradient: "from-emerald-500/20 to-teal-500/20",
    border: "border-emerald-500/30"
  },
  {
    title: "Advanced Analytics",
    description: "Track campaign performance, agent response times, and customer engagement metrics in real-time dashboards.",
    icon: <BarChart3 className="w-8 h-8 text-orange-400" />,
    gradient: "from-orange-500/20 to-amber-500/20",
    border: "border-orange-500/30"
  },
  {
    title: "API & Integrations",
    description: "Connect ViralSpike with your existing CRM, ecommerce platform, or custom backend using our robust API.",
    icon: <Workflow className="w-8 h-8 text-pink-400" />,
    gradient: "from-pink-500/20 to-rose-500/20",
    border: "border-pink-500/30"
  },
  {
    title: "Enterprise Security",
    description: "Bank-grade encryption, role-based access control, and comprehensive audit logs keep your data safe.",
    icon: <ShieldCheck className="w-8 h-8 text-indigo-400" />,
    gradient: "from-indigo-500/20 to-violet-500/20",
    border: "border-indigo-500/30"
  }
];

export default function FeaturesPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 selection:bg-blue-500/30">
      {/* Background Effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-blue-500/10 blur-[120px] rounded-full mix-blend-screen" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-purple-500/10 blur-[120px] rounded-full mix-blend-screen" />
      </div>

      <div className="relative z-10">
        {/* Hero Section */}
        <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium mb-8">
            <Zap className="w-4 h-4" />
            <span>Powerful Features</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-200 to-slate-400">
            Everything you need to scale <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">WhatsApp marketing</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-10">
            Automate conversations, manage customer support, and drive sales with our comprehensive suite of WhatsApp Business tools.
          </p>
        </section>

        {/* Features Grid */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div 
                key={index}
                className={`relative group rounded-3xl p-8 bg-slate-900/50 backdrop-blur-xl border ${feature.border} hover:bg-slate-800/50 transition-all duration-300 overflow-hidden`}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                <div className="relative z-10">
                  <div className="mb-6 inline-block p-4 rounded-2xl bg-slate-950/50 shadow-inner">
                    {feature.icon}
                  </div>
                  <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
                  <p className="text-slate-400 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Deep Dive Section */}
        <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Visually build automated workflows in minutes
              </h2>
              <p className="text-slate-400 text-lg mb-8">
                Our drag-and-drop builder makes it incredibly easy to design complex conversational flows. No coding experience needed.
              </p>
              <ul className="space-y-4 mb-10">
                {['Drag-and-drop interface', 'Conditional logic & routing', 'Variable substitution', 'Webhook integration'].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-slate-300">
                    <CheckCircle2 className="w-5 h-5 text-blue-400 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Link href="/signup" className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-medium transition-colors">
                Start Building <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="lg:w-1/2 relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/20 to-purple-500/20 blur-3xl rounded-full" />
              <div className="relative bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-2xl overflow-hidden backdrop-blur-sm">
                 <div className="flex items-center gap-2 mb-4 px-2">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                 </div>
                 {/* Fake UI mockup */}
                 <div className="bg-slate-950 rounded-xl border border-slate-800 p-6 flex flex-col gap-4">
                    <div className="bg-blue-900/30 border border-blue-500/30 rounded-lg p-4 w-3/4">
                       <p className="text-sm text-blue-200">Hi! Welcome to our store. What are you looking for?</p>
                    </div>
                    <div className="flex gap-2 w-3/4">
                       <div className="bg-slate-800 rounded-lg px-3 py-2 text-xs text-slate-300">Products</div>
                       <div className="bg-slate-800 rounded-lg px-3 py-2 text-xs text-slate-300">Support</div>
                    </div>
                    <div className="bg-purple-900/30 border border-purple-500/30 rounded-lg p-4 w-3/4 self-end">
                       <p className="text-sm text-purple-200">I need help with my recent order.</p>
                    </div>
                 </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
