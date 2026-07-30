import React from "react";
import { Info, Sparkles } from "lucide-react";

export default function PrescriptionHelpPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16 sm:px-6 lg:px-8 space-y-12">
      <div className="space-y-4 text-center">
        <div className="inline-flex items-center space-x-1.5 text-xs font-bold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Optical Education</span>
        </div>
        <h1 className="text-4xl font-extrabold tracking-tight">Prescription Guidance</h1>
        <p className="text-slate-500 max-w-xl mx-auto text-sm leading-relaxed">
          Learn how to read your eye prescription slip and provide accurate parameters to our laboratory opticians.
        </p>
      </div>

      <div className="prose prose-slate dark:prose-invert max-w-none space-y-6 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
        <p>
          eye prescription charts look highly complex with technical terms like OD, OS, SPH, and CYL. At <strong>New Optic Corner</strong>, we make customization extremely simple. Here is a brief guide to reading your prescription chart.
        </p>

        <h3 className="text-lg font-bold text-slate-900 dark:text-slate-50 pt-4">1. What do OD and OS mean?</h3>
        <ul className="list-disc pl-5 space-y-1">
          <li><strong>OD (Oculus Dexter):</strong> Refers to your right eye parameters.</li>
          <li><strong>OS (Oculus Sinister):</strong> Refers to your left eye parameters.</li>
          <li><strong>OU (Oculus Uterque):</strong> Refers to both eyes.</li>
        </ul>

        <h3 className="text-lg font-bold text-slate-900 dark:text-slate-50 pt-4">2. Key Parameters of corrective power</h3>
        <ul className="list-disc pl-5 space-y-2">
          <li><strong>SPH (Sphere):</strong> Indicates the strength of correction needed. Negative values (-) represent nearsightedness (myopia), while positive values (+) represent farsightedness (hyperopia).</li>
          <li><strong>CYL (Cylinder) & AXIS:</strong> If you have astigmatism, these represent the irregular curvature strength and angle orientation of your cornea.</li>
          <li><strong>ADD (Addition):</strong> Primarily used for bifocal or progressive lenses to represent reading magnifier power.</li>
          <li><strong>PD (Pupillary Distance):</strong> The distance (in millimeters) between your pupils. This guarantees the optical center of our lenses sits directly in front of your pupils.</li>
        </ul>

        <h3 className="text-lg font-bold text-slate-900 dark:text-slate-50 pt-4">3. The Easiest Way to Customize</h3>
        <p>
          You do not need to memorize these values! When checking out your power frames on New Optic Corner, simply take a clear photograph of your physician&apos;s prescription slip, write your name on it, and send it to us via Viber or WhatsApp (+977 9863589786). Our optical technicians will transcribe and verify the values with you directly.
        </p>
      </div>

      <div className="border border-blue-100 bg-blue-50/40 dark:bg-slate-900 p-6 rounded-2xl flex items-start space-x-3 text-xs text-blue-800 dark:text-blue-400">
        <Info className="w-5 h-5 shrink-0" />
        <p className="leading-relaxed">
          Need custom fit double-focus bifocals, high-index ultra-thin profiles, photochromics, or anti-radiation options? Message Abdullah Muslim on Viber / WhatsApp with your prescription photo and get live advice.
        </p>
      </div>
    </div>
  );
}
