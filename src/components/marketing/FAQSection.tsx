import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { motion } from 'motion/react';

const faqs = [
  {
    q: "How does CareBridge AI work without internet?",
    a: "We use EdgeAI models and a local sync core. Initial instruction sets and general health guides are downloaded to the device's persistent storage, allowing the symptom checker and first-aid guides to function fully offline."
  },
  {
    q: "Is it a replacement for a doctor?",
    a: "Absolutely not. CareBridge AI is a guidance and triage tool designed to bridge the gap between initial symptoms and professional help. It helps users understand risk and directs them to the nearest available human healthcare professional."
  },
  {
    q: "What languages are supported?",
    a: "We currently support 100+ languages and dialects, including Arabic, Hindi, Swahili, Spanish, French, and regional dialects specifically in East Africa and South Asia."
  },
  {
    q: "How is data privacy handled?",
    a: "Privacy is paramount. In offline mode, data never leaves your device. In online mode, we use industry-standard encryption for syncing, and all AI processing is handled pseudonymized."
  },
  {
    q: "Can NGOs white-label the platform?",
    a: "Yes. We offer an Enterprise SDK for humanitarian organizations to integrate CareBridge features into their own field tools with custom local clinical data."
  }
];

export function FAQSection() {
  return (
    <section id="faq" className="py-32 bg-gray-50">
      <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20">
        <div className="space-y-8">
            <h2 className="text-5xl md:text-7xl font-black font-heading text-gray-900 tracking-tighter leading-none">
              Questions? <br /> <span className="text-teal-600">Answers.</span>
            </h2>
            <p className="text-xl text-gray-500 font-medium max-w-md">
              Everything you need to know about the platform, the technology, and our mission.
            </p>
            <motion.div 
               animate={{ rotate: [0, 5, 0] }}
               transition={{ duration: 6, repeat: Infinity }}
               className="w-32 h-32 bg-teal-100 rounded-[2rem] flex items-center justify-center text-teal-600 border border-teal-200"
            >
               <span className="text-4xl font-black font-heading">?</span>
            </motion.div>
        </div>
        
        <div className="bg-white p-6 md:p-12 rounded-[3rem] shadow-sm border border-gray-100">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, i) => (
              <AccordionItem key={i} value={`item-${i}`} className="border-b border-gray-100 py-4 last:border-0 hover:border-teal-200 transition-colors">
                <AccordionTrigger className="text-left font-black font-heading text-lg tracking-tight uppercase hover:text-teal-600 transition-colors py-4">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-gray-500 font-medium leading-relaxed pb-6 text-base">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
